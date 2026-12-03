import { Appointment } from "../../../domain/entities/appointment.entity.ts";
import type { DoctorClinicToken } from "../../../domain/entities/doctor-clinic-token.entity.ts";
import type { AppointmentPaymentStatus } from "../../../domain/types/appointment.types.ts";
import type { ServiceMode } from "../../../domain/types/shared.types.ts";
import type { CreateAppointmentOrderResponseDto, VerifyAppointmentPaymentResponseDto } from "../../dto/appointment.dto.ts";
import type { SafeDoctorClinic } from "../../dto/doctor-clinic.dto.ts";
import type { TopupOrderResponseDto } from "../../dto/wallet.dto.ts";

export class AppointmentMapper {
  static toDomainForRazorpay(
    appointmentNumber: string,
    doctorClinic: SafeDoctorClinic,
    patientId: string,
    doctorClinicToken: DoctorClinicToken,
    mode: ServiceMode,
    date: string,
    parsedTokenNumber: number,
    tokenSlotId: string | null,
    amount: number,
    orderId: TopupOrderResponseDto["orderId"],
    currency: TopupOrderResponseDto["currency"],
    reason?: string,
    notes?: string,
  ) {
    return this.toDomain(
      appointmentNumber,
      doctorClinic,
      patientId,
      doctorClinicToken,
      mode,
      date,
      parsedTokenNumber,
      tokenSlotId,
      amount,
      currency,
      {
        status: "PENDING",
        paymentStatus: "PENDING",
        source: "RAZORPAY",
        orderId: orderId,
      },
      reason,
      notes,
    );
  }

  static toDomainForWallet(
    appointmentNumber: string,
    doctorClinic: SafeDoctorClinic,
    patientId: string,
    doctorClinicToken: DoctorClinicToken,
    mode: ServiceMode,
    date: string,
    parsedTokenNumber: number,
    tokenSlotId: string | null,
    amount: number,
    currency: string,
    reason?: string,
    notes?: string,
  ) {
    return this.toDomain(
      appointmentNumber,
      doctorClinic,
      patientId,
      doctorClinicToken,
      mode,
      date,
      parsedTokenNumber,
      tokenSlotId,
      amount,
      currency,
      {
        status: "CONFIRMED",
        paymentStatus: "PAID",
        source: "WALLET",
        orderId: null,
      },
      reason,
      notes,
    );
  }

  private static toDomain(
    appointmentNumber: string,
    doctorClinic: SafeDoctorClinic,
    patientId: string,
    doctorClinicToken: DoctorClinicToken,
    mode: ServiceMode,
    date: string,
    parsedTokenNumber: number,
    tokenSlotId: string | null,
    amount: number,
    currency: string,
    payment: {
      status: "PENDING" | "CONFIRMED";
      paymentStatus: AppointmentPaymentStatus;
      source: "WALLET" | "RAZORPAY";
      orderId: string | null;
    },
    reason?: string,
    notes?: string,
  ) {
    return Appointment.create({
      appointmentNumber,
      patientId,
      doctorId: doctorClinic.doctorId!,
      clinicId: doctorClinic.clinicId!,
      doctorClinicId: doctorClinic.id!,
      doctorClinicTokenId: doctorClinicToken?.id ?? null,
      doctorClinicTokenSlotId: tokenSlotId ?? null,
      tokenNumber: parsedTokenNumber,
      date,
      mode: mode ?? "ONLINE",
      consultationFee: amount,
      currency,
      status: payment.status,
      paymentStatus: payment.paymentStatus,
      paymentSource: payment.source,
      orderId: payment.orderId,
      reason: reason ?? null,
      notes: notes ?? null,
    });
  }

  static toCreateOrderResponse(
    order: TopupOrderResponseDto,
  ): CreateAppointmentOrderResponseDto {
    return {
      amount: order.amount,
      currency: order.currency,
      orderId: order.orderId,
      status: order.status,
    };
  }


  static toVerifyPaymentSuccessResponse(
  appointment: Appointment,
  paymentId: string,
  orderId: string,
): VerifyAppointmentPaymentResponseDto {
  return {
    appointmentId: appointment.id!,
    tokenNumber: appointment.tokenNumber,
    status: "CONFIRMED",
    paymentId,
    orderId,
  };
}

static toVerifyPaymentFailedResponse(
  appointment: Appointment,
  paymentId: string,
  orderId: string,
): VerifyAppointmentPaymentResponseDto {
  return {
    appointmentId: appointment.id!,
    tokenNumber: appointment.tokenNumber,
    status: "FAILED",
    paymentId,
    orderId,
  };
}

}
