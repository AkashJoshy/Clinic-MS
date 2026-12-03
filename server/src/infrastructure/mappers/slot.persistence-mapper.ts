import { Types } from "mongoose";
import { Slot } from "../../domain/entities/slot.entity.ts";
import type { ISlot } from "../models/slot/slot.types.ts";

export class SlotPersistenceMapper {
  static toDomain(doc: ISlot): Slot {
    return Slot.create({
      id: doc._id?.toString() ?? null,
      doctorId: doc.doctorId.toString(),
      clinicId: doc.clinicId.toString(),
      doctorClinicId: doc.doctorClinicId.toString(),
      date: doc.date,
      startTime: doc.startTime,
      endTime: doc.endTime,
      mode: doc.mode,
      status: doc.status,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Slot): Partial<ISlot> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      doctorId: new Types.ObjectId(entity.doctorId),
      clinicId: new Types.ObjectId(entity.clinicId),
      doctorClinicId: new Types.ObjectId(entity.doctorClinicId),
      date: entity.date,
      startTime: entity.startTime,
      endTime: entity.endTime,
      mode: entity.mode,
      status: entity.status,
      ...(entity.createdAt && {createdAt: entity.createdAt ?? null}),
      ...(entity.updatedAt && {updatedAt: entity.updatedAt ?? null}),
    };
  }
}