import mongoose from "mongoose";
import type { IAppointment } from "../models/appointment/appointment.types.ts";
import { Appointment } from "../../domain/entities/appointment.entity.ts";

export class AppointmentPersistenceMapper {
  static toDomain(doc: IAppointment): Appointment {
    return Appointment.create({
      id: doc._id?.toString() ?? null,
      appointmentNumber: doc.appointmentNumber,
      patientId: doc.patientId.toString(),
      doctorId: doc.doctorId.toString(),
      clinicId: doc.clinicId.toString(),
      doctorClinicId: doc.doctorClinicId.toString(),
      doctorClinicTokenId: doc.doctorClinicTokenId?.toString() ?? null,
      doctorClinicTokenSlotId: doc.doctorClinicTokenSlotId?.toString() ?? null,
      tokenNumber: doc.tokenNumber,
      date: doc.date,
      mode: doc.mode,
      consultationFee: doc.consultationFee,
      currency: doc.currency,
      status: doc.status,
      paymentStatus: doc.paymentStatus,
      paymentSource: doc.paymentSource,
      orderId: doc.orderId ?? null,
      paymentId: doc.paymentId ?? null,
      reason: doc.reason ?? null,
      notes: doc.notes ?? null,
      cancelledAt: doc.cancelledAt ?? null,
      cancellationReason: doc.cancellationReason ?? null,
      completedAt: doc.completedAt ?? null,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Appointment): Partial<IAppointment> {
    return {
      appointmentNumber: entity.appointmentNumber,
      patientId: new mongoose.Types.ObjectId(entity.patientId),
      doctorId: new mongoose.Types.ObjectId(entity.doctorId),
      clinicId: new mongoose.Types.ObjectId(entity.clinicId),
      doctorClinicId: new mongoose.Types.ObjectId(entity.doctorClinicId),
      doctorClinicTokenId: entity.doctorClinicTokenId
        ? new mongoose.Types.ObjectId(entity.doctorClinicTokenId)
        : null,
      doctorClinicTokenSlotId: entity.doctorClinicTokenSlotId
        ? new mongoose.Types.ObjectId(entity.doctorClinicTokenSlotId)
        : null,
      tokenNumber: entity.tokenNumber,
      date: entity.date,
      mode: entity.mode,
      consultationFee: entity.consultationFee,
      currency: entity.currency,
      status: entity.status,
      paymentStatus: entity.paymentStatus,
      paymentSource: entity.paymentSource,
      orderId: entity.orderId,
      paymentId: entity.paymentId,
      reason: entity.reason,
      notes: entity.notes,
      cancelledAt: entity.cancelledAt,
      cancellationReason: entity.cancellationReason,
      completedAt: entity.completedAt,
      ...(entity.createdAt && { createdAt: entity.createdAt }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt }),
    };
  }
}
