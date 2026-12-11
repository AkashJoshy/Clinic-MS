import { Appointment } from "../../../../domain/entities/appointment.entity.ts";
import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import { ValidationError } from "../../../../domain/errors/validation.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorClinicTokenRepository } from "../../../../domain/repositories/i-doctor-clinic-token.repository.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IPaymentRepository } from "../../../../domain/repositories/i-payment.repository.ts";
import type { IUserRepository } from "../../../../domain/repositories/i-user.repository.ts";
import type { IPaymentGatewayService } from "../../../../domain/services/i-payment-gateway.service.ts";
import type {
  VerifyAppointmentPaymentDto,
  VerifyAppointmentPaymentResponseDto,
} from "../../../dto/appointment.dto.ts";
import type { IVerifyAppointmentPaymentUseCase } from "../../../interfaces/repositories/patient/appointment/i-verify-appointment-payment.usecase.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class VerifyAppointmentPaymentUseCase implements IVerifyAppointmentPaymentUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
    private readonly _doctorClinicTokenRepository: IDoctorClinicTokenRepository,
    private readonly _doctorClinicTokenSlotRepository: IDoctorClinicTokenSlotRepository,
    private readonly _paymentRepository: IPaymentRepository,
    private readonly _paymentGatewayService: IPaymentGatewayService,
  ) {}

  async execute(
    data: VerifyAppointmentPaymentDto,
  ): Promise<VerifyAppointmentPaymentResponseDto> {
    const {
      userId,
      status,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      doctorId,
      doctorClinicId,
      patientId,
      date,
      tokenNumber,
      mode,
      reason,
      notes,
    } = data;

    const user = await this._userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError("User");
    }

    const verifiedPaymentDetails =
      await this._paymentGatewayService.verifyPayment({
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      });

    if (!verifiedPaymentDetails.verified) {
      throw new ValidationError(
        "Payment verification failed. The payment signature is invalid",
      );
    }

    let appointment =
      await this._appointmentRepository.findByOrderId(razorpay_order_id);

    if (appointment && appointment.isPaid()) {
      throw new BadRequestError(
        "This appointment payment has already been completed",
      );
    }

    const doctorClinic = await this._doctorClinicRepository.findById(
      doctorClinicId!,
    );

    if (!doctorClinic || !doctorClinic.clinicId) {
      throw new NotFoundError("Doctor Clinic");
    }

    if (!appointment && doctorClinicId && patientId && date) {
      const parsedTokenNumber = Number(tokenNumber) || 0;
      const doctorClinicToken =
        await this._doctorClinicTokenRepository.findByDoctorClinicAndDate(
          doctorClinicId,
          date,
        );

      const tokenSlot =
        doctorClinicToken?.id && parsedTokenNumber > 0
          ? await this._doctorClinicTokenSlotRepository.findByTokenIdAndNumber(
              doctorClinicToken.id,
              parsedTokenNumber,
            )
          : null;

      const code = await this._appointmentRepository.getAppointmentNumber();

      const appointmentNumber =
        process.env.APPOINTMENT_ACKNOWLEDGEMENT_MODEL + "-" + code;

      appointment = AppointmentMapper.toDomainForRazorpay(
        appointmentNumber,
        doctorClinic,
        patientId,
        doctorClinicToken!,
        mode!,
        date,
        parsedTokenNumber,
        tokenSlot?.id!,
        doctorClinic.consultationFee,
        razorpay_order_id,
        "INR",
        reason,
        notes,
      );
    }

    //
    if (!appointment || !appointment.id) {
      throw new NotFoundError("Appointment");
    }

    const appointmentPayment = await this._paymentRepository.findByOrderId(
      verifiedPaymentDetails.razorpayOrderId,
    );

    if (!appointmentPayment || !appointmentPayment.id) {
      throw new BadRequestError("Payment details missing");
    }

    if (status === "SUCCESS") {
      console.log(`Appointment in the verify-order: `);
      console.log(appointment);

      appointment.confirm(razorpay_payment_id);

      const isAutoComfirm = doctorClinic.slotRules.autoConfirmBookings;
      appointment.confirmPendingPayment(isAutoComfirm);

      const updatedAppointment =
        await this._appointmentRepository.findByIdAndUpdate(appointment.id, {
          status: appointment.status,
          paymentStatus: appointment.paymentStatus,
          paymentId: appointment.paymentId,
        });

      if (!updatedAppointment) {
        throw new NotFoundError("Appointment");
      }

      if (appointment.doctorClinicTokenSlotId) {
        await this._doctorClinicTokenSlotRepository.confirmBooking(
          appointment.doctorClinicTokenSlotId,
          appointment.id,
          razorpay_payment_id,
        );
      }

      appointmentPayment.confirmPaid();

      await this._paymentRepository.findByIdAndUpdate(appointmentPayment?.id, {
        paidAt: appointmentPayment?.paidAt,
        status: appointmentPayment?.status,
      });

      return AppointmentMapper.toVerifyPaymentSuccessResponse(
        appointment,
        razorpay_payment_id,
        verifiedPaymentDetails.razorpayOrderId,
      );
    } else {
      appointment.failPayment();

      await this._appointmentRepository.findByIdAndUpdate(appointment.id, {
        status: appointment.status,
        paymentStatus: appointment.paymentStatus,
        cancelledAt: appointment.cancelledAt,
        cancellationReason: appointment.cancellationReason,
      });

      appointmentPayment.fail();

      await this._paymentRepository.findByIdAndUpdate(appointmentPayment?.id, {
        failedAt: appointmentPayment?.failedAt,
        status: appointmentPayment?.status,
      });

      return AppointmentMapper.toVerifyPaymentFailedResponse(
        appointment,
        razorpay_payment_id,
        verifiedPaymentDetails.razorpayOrderId,
      );
    }
  }
}
