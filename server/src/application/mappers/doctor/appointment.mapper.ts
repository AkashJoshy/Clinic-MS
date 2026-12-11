import type { Appointment } from "../../../domain/entities/appointment.entity.ts";
import type { BasePatient } from "../../../domain/types/patient.types.ts";
import type { PaginationMetaData } from "../../../domain/types/shared.types.ts";
import type {
  DoctorAppointmentDto,
  DoctorAppointmentResponseDto,
} from "../../dto/appointment.dto.ts";
import type { SafeClinic } from "../../dto/clinic.dto.ts";

export class DoctorAppointmentMapper {
  static toAppointmentList(
    appt: Appointment,
    patient?: BasePatient,
    clinic?: SafeClinic,
  ): DoctorAppointmentDto {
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
      patientNumber: patient?.patientNumber,
      patientProfilePicture: patient?.imageUrl?.url || undefined,
      patientGender: patient?.gender,
      patientRelation: patient?.relation,
      clinicName: clinic?.name,
    };
  }

  static toAppointmentListResponse(
    appointments: DoctorAppointmentDto[],
    meta: PaginationMetaData,
    overallAppointments: Appointment[],
  ): DoctorAppointmentResponseDto {
    return {
      data: appointments,
      total: meta.total,
      page: meta.page,
      limit: meta.limit,
      totalPages: meta.totalPages,
      hasNextPage: meta.hasNextPage,
      hasPreviousPage: meta.hasPreviousPage,
      statusCounts: {
        all: overallAppointments.length,
        confirmed: overallAppointments.filter(
          (appt) => appt.status === "CONFIRMED",
        ).length,
        pending: overallAppointments.filter((appt) => appt.status === "PENDING")
          .length,
        completed: overallAppointments.filter(
          (appt) => appt.status === "COMPLETED",
        ).length,
        cancelled: overallAppointments.filter(
          (appt) => appt.status === "CANCELLED",
        ).length,
        expired: overallAppointments.filter((appt) => appt.status === "EXPIRED")
          .length,
      },
    };
  }
}
