import mongoose, { Document } from "mongoose";
import { DoctorClinicTokenSlot } from "../../domain/entities/doctor-clinic-token-slot.entity.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorClinicTokenSlot } from "../models/doctor-clinic-token-slot/doctor-clinic-token-slot.types.ts";
import { DoctorClinicTokenSlotModel } from "../models/doctor-clinic-token-slot/doctor-clinic-token-slot.model.ts";
import { DoctorClinicTokenSlotPersistenceMapper } from "../mappers/doctor-clinic-token-slot.persistence-mapper.ts";

export class DoctorClinicTokenSlotRepository
  extends BaseRepository<DoctorClinicTokenSlot, IDoctorClinicTokenSlot>
  implements IDoctorClinicTokenSlotRepository
{
  constructor() {
    super(DoctorClinicTokenSlotModel);
  }

  async isPatientLimit(patientId: string): Promise<boolean> {
    let now = new Date()

    const slots = await DoctorClinicTokenSlotModel.find({
      patientId,
      createdAt: now
    }).lean()

    if (slots.length < 2) return false

    return true
  }

  async findByTokenId(
    doctorClinicTokenId: string,
  ): Promise<DoctorClinicTokenSlot[]> {
    const docs = await DoctorClinicTokenSlotModel.find({
      doctorClinicTokenId: new mongoose.Types.ObjectId(doctorClinicTokenId),
    })
      .sort({ tokenNumber: 1 })
      .lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByTokenIdAndNumber(
    doctorClinicTokenId: string,
    tokenNumber: number,
  ): Promise<DoctorClinicTokenSlot | null> {
    const doc = await DoctorClinicTokenSlotModel.findOne({
      doctorClinicTokenId: new mongoose.Types.ObjectId(doctorClinicTokenId),
      tokenNumber,
    }).lean();

    return doc ? this.toDomain(doc) : null;
  }

  async findHeldSlotsByPatient(
    patientId: string,
  ): Promise<DoctorClinicTokenSlot[]> {
    const now = new Date();
    const docs = await DoctorClinicTokenSlotModel.find({
      patientId: new mongoose.Types.ObjectId(patientId),
      status: "HELD",
      heldUntil: { $gt: now },
    }).lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  async holdSlot(
    doctorClinicTokenId: string,
    tokenNumber: number,
    patientId: string,
    heldUntil: Date,
  ): Promise<DoctorClinicTokenSlot | null> {
    const now = new Date();

    try {
      const doc = await DoctorClinicTokenSlotModel.findOneAndUpdate(
        {
          doctorClinicTokenId: new mongoose.Types.ObjectId(doctorClinicTokenId),
          tokenNumber,
          $or: [
            { status: "AVAILABLE" },
            {
              status: "HELD",
              heldUntil: { $lte: now },
            },
          ],
        },
        {
          $set: {
            patientId: new mongoose.Types.ObjectId(patientId),
            status: "HELD",
            heldUntil,
          },
          $setOnInsert: {
            appointmentId: null,
            paymentId: null,
          },
        },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true,
        },
      ).lean();

      return doc ? this.toDomain(doc) : null;
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === 11000) {
        const existingDoc = await DoctorClinicTokenSlotModel.findOne({
          doctorClinicTokenId: new mongoose.Types.ObjectId(doctorClinicTokenId),
          tokenNumber,
        }).lean();

        if (!existingDoc) {
          return null;
        }

        const isSamePatient = existingDoc.patientId?.toString() === patientId;

        const isActiveHold =
          existingDoc.status === "HELD" &&
          existingDoc.heldUntil !== null &&
          existingDoc.heldUntil.getTime() > now.getTime();

        if (isSamePatient && isActiveHold) {
          return this.toDomain(existingDoc);
        }

        return null;
      }

      throw error;
    }
  }

  async confirmBooking(
    id: string,
    appointmentId: string,
    paymentId?: string | null,
  ): Promise<DoctorClinicTokenSlot | null> {
    const updateData: Record<string, any> = {
      status: "BOOKED",
      heldUntil: null,
      appointmentId: new mongoose.Types.ObjectId(appointmentId),
    };

    if (paymentId !== undefined) {
      updateData.paymentId = paymentId;
    }

    const doc = await DoctorClinicTokenSlotModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { returnDocument: "after", runValidators: true },
    ).lean();

    return doc ? this.toDomain(doc) : null;
  }

  async releaseExpiredHolds(doctorClinicTokenId?: string): Promise<number> {
    const now = new Date();
    const filter: Record<string, any> = {
      status: "HELD",
      heldUntil: { $lte: now },
    };

    if (doctorClinicTokenId) {
      filter.doctorClinicTokenId = new mongoose.Types.ObjectId(
        doctorClinicTokenId,
      );
    }

    const result = await DoctorClinicTokenSlotModel.updateMany(filter, {
      $set: {
        status: "AVAILABLE",
        heldUntil: null,
        patientId: null,
      },
    });

    return result.modifiedCount;
  }

  protected toDomain(doc: IDoctorClinicTokenSlot): DoctorClinicTokenSlot {
    return DoctorClinicTokenSlotPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: DoctorClinicTokenSlot,
  ): Partial<IDoctorClinicTokenSlot> {
    return DoctorClinicTokenSlotPersistenceMapper.toPersistence(entity);
  }
}
