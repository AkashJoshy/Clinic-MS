import { Types } from "mongoose";

import { DoctorClinic } from "../../domain/entities/doctor-clinic.entity.ts";
import type { IDoctorClinic } from "../models/doctor-clinic/doctor.clinic.types.ts";

export class DoctorClinicPersistenceMapper {
  static toDomain(doc: IDoctorClinic): DoctorClinic {
    return DoctorClinic.create({
      id: doc._id?.toString() ?? null,
      clinicId: doc.clinicId?.toString() ?? null,
      doctorId: doc.doctorId?.toString() ?? null,

      consultationFee: doc.consultationFee,
      mode: doc.mode,

      weeklySchedule: Object.values(doc.weeklySchedule).map((schedule) => ({
        dayOfWeek: schedule.dayOfWeek,
        shifts: schedule.shifts.map((shift) => ({
          startTime: shift.startTime,
          endTime: shift.endTime,
          mode: shift.mode,
        })),
      })),

      exceptions: doc.exceptions
        ? {
            breaks: (doc.exceptions.breaks ?? []).map((br) => ({
              label: br.label.trim(),
              startTime: br.startTime,
              endTime: br.endTime,
            })),

            blackouts: (doc.exceptions.blackouts ?? []).map((blackout) => ({
              reason: blackout.reason.trim(),
              startDate: blackout.startDate,
              endDate: blackout.endDate,
            })),

            holidays: (doc.exceptions.holidays ?? []).map((holiday) => ({
              reason: holiday.reason,
              startDate: holiday.startDate,
              endDate: holiday.endDate,
            })),

            overrides: (doc.exceptions.overrides ?? []).map((override) => ({
              date: override.date,
              startTime: override.startTime,
              endTime: override.endTime,
            })),
          }
        : {
            breaks: [],
            holidays: [],
            blackouts: [],
            overrides: [],
          },

      slotRules: doc.slotRules,
      timeZone: doc.timeZone,
      isActive: doc.isActive,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: DoctorClinic,
  ): Partial<IDoctorClinic> {
    return {
      clinicId: entity.clinicId
        ? new Types.ObjectId(entity.clinicId)
        : null,

      doctorId: entity.doctorId
        ? new Types.ObjectId(entity.doctorId)
        : null,

      consultationFee: entity.consultationFee,
      mode: entity.mode,

      weeklySchedule: Object.values(entity.weeklySchedule).map(
        (schedule) => ({
          dayOfWeek: schedule.dayOfWeek,
          shifts: schedule.shifts.map((shift) => ({
            startTime: shift.startTime,
            endTime: shift.endTime,
            mode: shift.mode,
          })),
        }),
      ),

      exceptions: entity.exceptions
        ? {
            breaks: (entity.exceptions.breaks ?? []).map((br) => ({
              label: br.label,
              startTime: br.startTime,
              endTime: br.endTime,
            })),

            blackouts: (entity.exceptions.blackouts ?? []).map((blackout) => ({
              reason: blackout.reason,
              startDate: blackout.startDate,
              endDate: blackout.endDate,
            })),

            holidays: (entity.exceptions.holidays ?? []).map((holiday) => ({
              reason: holiday.reason,
              startDate: holiday.startDate,
              endDate: holiday.endDate,
            })),

            overrides: (entity.exceptions.overrides ?? []).map((override) => ({
              date: override.date,
              startTime: override.startTime,
              endTime: override.endTime,
            })),
          }
        : {
            breaks: [],
            holidays: [],
            blackouts: [],
            overrides: [],
          },

      slotRules: entity.slotRules,
      timeZone: entity.timeZone,
      isActive: entity.isActive,

      ...(entity.createdAt && { createdAt: entity.createdAt }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt }),
    };
  }
}