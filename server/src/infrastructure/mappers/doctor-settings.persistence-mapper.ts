import { Types } from "mongoose";

import { DoctorSettings } from "../../domain/entities/doctor-settings.entity.ts";
import type { IDoctorSettings } from "../models/doctor-settings/doctor-settings.types.ts";

export class DoctorSettingsPersistenceMapper {
  static toDomain(doc: IDoctorSettings): DoctorSettings {
    return DoctorSettings.create({
      id: doc._id?.toString() ?? null,
      doctorId: doc.doctorId.toString(),
      profile: doc.profile,
      appearance: doc.appearance,
      notifications: doc.notifications,
      security: doc.security,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: DoctorSettings): Partial<IDoctorSettings> {
    return {
      doctorId: new Types.ObjectId(entity.doctorId!),
      profile: entity.profile,
      appearance: entity.appearance,
      notifications: entity.notifications,
      security: entity.security,
    };
  }
}
