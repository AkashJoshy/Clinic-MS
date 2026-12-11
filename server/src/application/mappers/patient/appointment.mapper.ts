import { Appointment } from "../../../domain/entities/appointment.entity.ts";
import type { DoctorClinicToken } from "../../../domain/entities/doctor-clinic-token.entity.ts";
import type { AppointmentPaymentStatus, AppointmentStatus } from "../../../domain/types/appointment.types.ts";
import type { BasePatient } from "../../../domain/types/patient.types.ts";
import type { PaginationMetaData, ServiceMode } from "../../../domain/types/shared.types.ts";
import type {
  CreateAppointmentOrderResponseDto,
  PatientAppointmentDto,
  VerifyAppointmentPaymentResponseDto,
} from "../../dto/appointment.dto.ts";
import type { SafeClinic } from "../../dto/clinic.dto.ts";
import type { SafeDoctorClinic } from "../../dto/doctor-clinic.dto.ts";
import type { SafeDoctor } from "../../dto/doctor.dto.ts";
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
        status: "PENDING_PAYMENT",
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
      status: AppointmentStatus,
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
      status: appointment?.status,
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
      status: "PENDING",
      paymentId,
      orderId,
    };
  }

  static toAppointmentList(
    appt: Appointment,
    patient?: BasePatient,
    doctor?: SafeDoctor,
    clinic?: SafeClinic,
  ) {
    return {
      id: appt.id,
      appointmentNumber: appt.appointmentNumber,
      patientId: appt.patientId,
      doctorId: appt.doctorId,
      clinicId: appt.clinicId,
      doctorClinicId: appt.doctorClinicId,
      doctorClinicTokenId: appt.doctorClinicTokenId,
      doctorClinicTokenSlotId: appt.doctorClinicTokenSlotId,
      tokenNumber: appt.tokenNumber,
      date: appt.date,
      mode: appt.mode,
      consultationFee: appt.consultationFee,
      currency: appt.currency,
      status: appt.status,
      paymentStatus: appt.paymentStatus,
      paymentSource: appt.paymentSource,
      orderId: appt.orderId,
      paymentId: appt.paymentId,
      reason: appt.reason,
      notes: appt.notes,
      cancelledAt: appt.cancelledAt,
      cancellationReason: appt.cancellationReason,
      completedAt: appt.completedAt,
      createdAt: appt.createdAt,
      updatedAt: appt.updatedAt,
      patientName: patient?.displayName,
      doctorName: doctor?.displayName,
      doctorSpecialization: doctor?.specialization,
      doctorProfilePicture: doctor?.profilePicture?.url,
      clinicName: clinic?.name,
    };
  }

  static toAppointmentListResponse(
    upgradedAppointments: PatientAppointmentDto[],
    appointmentMetData: PaginationMetaData,
    overallAppointments: Appointment[]
  ) {
    return {
      data: upgradedAppointments,
      total: appointmentMetData.total,
      page: appointmentMetData.page,
      limit: appointmentMetData.limit,
      totalPages: appointmentMetData.totalPages,
      hasNextPage: appointmentMetData.hasNextPage,
      hasPreviousPage: appointmentMetData.hasPreviousPage,
      statusCounts: {
        all: overallAppointments.length,
        pending: overallAppointments.filter((appt) => appt.status === "PENDING")
          .length,
        cancelled: overallAppointments.filter((appt) => appt.status === "CANCELLED")
          .length,
        expired: overallAppointments.filter((appt) => appt.status === "EXPIRED")
          .length,
      },
    }
  }

  static toAppointmentDetails(
    appointment: PatientAppointmentDto,
    patient: BasePatient,
    doctor: SafeDoctor | null,
    clinic: SafeClinic | null,
    tokenSlotHeldUntil?: Date | null
  ) {
    return {
      id: appointment.id,
      appointmentNumber: appointment.appointmentNumber,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      clinicId: appointment.clinicId,
      doctorClinicId: appointment.doctorClinicId,
      doctorClinicTokenId: appointment.doctorClinicTokenId,
      doctorClinicTokenSlotId: appointment.doctorClinicTokenSlotId,
      tokenNumber: appointment.tokenNumber,
      date: appointment.date,
      mode: appointment.mode,
      consultationFee: appointment.consultationFee,
      currency: appointment.currency,
      status: appointment.status,
      paymentStatus: appointment.paymentStatus,
      paymentSource: appointment.paymentSource,
      orderId: appointment.orderId,
      paymentId: appointment.paymentId,
      reason: appointment.reason,
      notes: appointment.notes,
      cancelledAt: appointment.cancelledAt,
      cancellationReason: appointment.cancellationReason,
      completedAt: appointment.completedAt,
      createdAt: appointment.createdAt,
      updatedAt: appointment.updatedAt,
      patientName: patient.displayName,
      patientNumber: patient.patientNumber,
      patientGender: patient.gender,
      patientRelation: patient.relation,
      doctorName: doctor?.displayName,
      doctorSpecialization: doctor?.specialization ?? undefined,
      doctorProfilePicture: doctor?.profilePicture?.url,
      doctorExperienceYears: doctor?.experienceYears,
      doctorAverageRating: doctor?.averageRating,
      doctorTotalReviews: doctor?.totalReviews,
      doctorGender: doctor?.gender,
      clinicName: clinic?.name,
      clinicAbout: clinic?.about,
      clinicAltPhone: clinic?.altPhone ?? null,
      slotHeldUntil: tokenSlotHeldUntil ?? null,
    }
  }

}
