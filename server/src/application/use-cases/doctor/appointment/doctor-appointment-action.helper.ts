import mongoose from "mongoose";
import type { Appointment } from "../../../../domain/entities/appointment.entity.ts";
import type { Doctor } from "../../../../domain/entities/doctor.entity.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { PatientAppointmentDetailsResponseDto } from "../../../dto/appointment.dto.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export async function findDoctorOwnedAppointment(
  userId: string,
  appointmentId: string,
  doctorRepository: IDoctorRepository,
  appointmentRepository: IAppointmentRepository,
): Promise<{ doctor: Doctor; appointment: Appointment }> {
  if (!appointmentId || !mongoose.Types.ObjectId.isValid(appointmentId)) {
    throw new NotFoundError("Appointment");
  }

  const [doctor, appointment] = await Promise.all([
    doctorRepository.findOneBy({ userId }),
    appointmentRepository.findById(appointmentId),
  ]);

  if (!doctor || !doctor.id || !appointment || appointment.doctorId !== doctor.id) {
    throw new NotFoundError("Appointment");
  }

  return { doctor, appointment };
}

export async function releaseAppointmentTokenSlot(
  appointment: Appointment,
  tokenSlotRepository: IDoctorClinicTokenSlotRepository,
): Promise<void> {
  if (!appointment.doctorClinicTokenSlotId) {
    return;
  }

  await tokenSlotRepository.updateOneById(appointment.doctorClinicTokenSlotId, {
    status: "AVAILABLE",
    patientId: null,
    appointmentId: null,
    paymentId: null,
    heldUntil: null,
  });
}

export async function buildDoctorAppointmentDetailsResponse(
  appointment: Appointment,
  doctor: Doctor,
  patientRepository: IPatientRepository,
  clinicRepository: IClinicRepository,
  tokenSlotRepository: IDoctorClinicTokenSlotRepository,
): Promise<PatientAppointmentDetailsResponseDto> {
  const [patient, clinic, tokenSlot] = await Promise.all([
    patientRepository.findById(appointment.patientId),
    clinicRepository.findById(appointment.clinicId),
    appointment.doctorClinicTokenSlotId
      ? tokenSlotRepository.findById(appointment.doctorClinicTokenSlotId)
      : Promise.resolve(null),
  ]);

  if (!patient) {
    throw new NotFoundError("Patient");
  }

  return AppointmentMapper.toAppointmentDetails(
    appointment,
    patient,
    doctor,
    clinic,
    tokenSlot?.heldUntil ?? null,
  );
}
