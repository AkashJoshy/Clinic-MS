import type { Appointment } from "../entities/appointment.entity.ts";
import type { IBaseRepository } from "./i-base.repository.ts";
import type { IAppointment } from "../../infrastructure/models/appointment/appointment.types.ts";

export interface IAppointmentRepository
  extends IBaseRepository<Appointment, IAppointment> {
  getAppointmentNumber(): Promise<number>
  findByOrderId(orderId: string): Promise<Appointment | null>;
  findByPatientId(patientId: string): Promise<Appointment[]>;
  findByDoctorAndDate(doctorId: string, date: string): Promise<Appointment[]>;
}
