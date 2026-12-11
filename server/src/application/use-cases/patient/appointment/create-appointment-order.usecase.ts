import { Appointment } from "../../../../domain/entities/appointment.entity.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import { ValidationError } from "../../../../domain/errors/validation.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorClinicTokenRepository } from "../../../../domain/repositories/i-doctor-clinic-token.repository.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IUserRepository } from "../../../../domain/repositories/i-user.repository.ts";
import type { IPaymentGatewayService } from "../../../../domain/services/i-payment-gateway.service.ts";
import type {
  CreateAppointmentOrderDto,
  CreateAppointmentOrderResponseDto,
} from "../../../dto/appointment.dto.ts";
import type { ICreateAppointmentOrderUseCase } from "../../../interfaces/repositories/patient/appointment/i-create-appointment-order.usecase.ts";
import type { IPaymentCreationService } from "../../../interfaces/services/payment/i-payment-creation.service.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class CreateAppointmentOrderUseCase implements ICreateAppointmentOrderUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
    private readonly _doctorClinicTokenRepository: IDoctorClinicTokenRepository,
    private readonly _doctorClinicTokenSlotRepository: IDoctorClinicTokenSlotRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _paymentGatewayService: IPaymentGatewayService,
    private readonly _paymentCreationService: IPaymentCreationService,
  ) {}

  async execute(
    data: CreateAppointmentOrderDto,
  ): Promise<CreateAppointmentOrderResponseDto> {
    const {
      userId,
      doctorId,
      doctorClinicId,
      patientId,
      date,
      tokenNumber,
      mode,
      reason,
      notes,
      amount,
    } = data;

    const user = await this._userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError("User");
    }

    const doctor = await this._doctorRepository.findById(doctorId);
    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }

    if (!amount || amount <= 0) {
      throw new ValidationError("Amount should be greater than 0");
    }

    const code = await this._appointmentRepository.getAppointmentNumber();

    const appointmentNumber =
      process.env.APPOINTMENT_ACKNOWLEDGEMENT_MODEL + "-" + code;

    const updatedAmount = Math.round(amount * 100);
    const receipt = `${Date.now()}_apt_${userId}`;
    const purpose = "APPOINTMENT_BOOKING";

    const order = await this._paymentGatewayService.createOrder({
      ownerId: userId,
      amount: updatedAmount,
      receipt,
      purpose,
    });

    if (doctorClinicId && patientId && date) {
      const doctorClinic =
        await this._doctorClinicRepository.findById(doctorClinicId);

      if (doctorClinic && doctorClinic.clinicId) {
        const parsedTokenNumber = Number(tokenNumber) || 0;
        const doctorClinicToken =
          await this._doctorClinicTokenRepository.findByDoctorClinicAndDate(
            doctorClinicId,
            date,
          );

        if (!doctorClinicToken || !doctorClinicToken.id) {
          throw new NotFoundError("Token");
        }

        const tokenSlot =
          doctorClinicToken.id && parsedTokenNumber > 0
            ? await this._doctorClinicTokenSlotRepository.findByTokenIdAndNumber(
                doctorClinicToken.id,
                parsedTokenNumber,
              )
            : null;

        if (!tokenSlot) {
          throw new NotFoundError("Token Slot");
        }



        const appointment = AppointmentMapper.toDomainForRazorpay(
          appointmentNumber,
          doctorClinic,
          patientId,
          doctorClinicToken,
          mode!,
          date,
          parsedTokenNumber,
          tokenSlot.id!,
          amount,
          order.orderId,
          order.currency,
          reason,
          notes,
        );

        console.log(`Appointment: `)
        console.log(appointment)

        appointment.makePendingPayment()

        const newAppointment =
          await this._appointmentRepository.save(appointment);

        await this._paymentCreationService.executeAppointment({
          amount: data.amount,
          currency: order.currency,
          orderId: order.orderId,
          referenceId: newAppointment?.id!,
          userId: user?.id!,
        })
        
      }
    }

    return AppointmentMapper.toCreateOrderResponse(order);
  }
}
