import mongoose from "mongoose";
import { Appointment } from "../../domain/entities/appointment.entity.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IAppointmentRepository } from "../../domain/repositories/i-appointment.repository.ts";
import type { IAppointment } from "../models/appointment/appointment.types.ts";
import { AppointmentModel } from "../models/appointment/appointment.model.ts";
import { CounterModel } from "../models/counter/counter.model.ts";
import { AppointmentPersistenceMapper } from "../mappers/appointment.persistence-mapper.ts";

export class AppointmentRepository
  extends BaseRepository<Appointment, IAppointment>
  implements IAppointmentRepository
{
  constructor() {
    super(AppointmentModel);
  }

  async getAppointmentNumber(): Promise<number> {
    const counter = await CounterModel.findOneAndUpdate(
      {
        name: "appointmentNumber",
      },
      {
        $inc: { value: 1 },
      },
      {
        returnDocument: "after",
        upsert: true,
      },
    );

    if (!counter) {
      throw new Error("Failed to generate appointment number");
    }

    return counter.value;
  }

  async findByOrderId(orderId: string): Promise<Appointment | null> {
    const doc = await AppointmentModel.findOne({ orderId }).lean();
    return doc ? this.toDomain(doc) : null;
  }

  async findByPatientId(patientId: string): Promise<Appointment[]> {
    const docs = await AppointmentModel.find({
      patientId: new mongoose.Types.ObjectId(patientId),
    })
      .sort({ createdAt: -1 })
      .lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByDoctorAndDate(
    doctorId: string,
    date: string,
  ): Promise<Appointment[]> {
    const docs = await AppointmentModel.find({
      doctorId: new mongoose.Types.ObjectId(doctorId),
      date,
    })
      .sort({ tokenNumber: 1 })
      .lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  protected toDomain(doc: IAppointment): Appointment {
    return AppointmentPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Appointment): Partial<IAppointment> {
    return AppointmentPersistenceMapper.toPersistence(entity);
  }
}
