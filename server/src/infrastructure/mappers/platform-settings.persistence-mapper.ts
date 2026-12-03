import { Types } from "mongoose";
import { PlatformSettings } from "../../domain/entities/platform-settings.entity.ts";
import type { IPlatformSettings } from "../models/platform-settings/platform-settings.types.ts";

export class PlatformSettingsPersistenceMapper {
  static toDomain(doc: IPlatformSettings): PlatformSettings {
    return PlatformSettings.create({
      id: doc._id.toString(),
      general: doc.general,
      business: doc.business,
      system: doc.system,
      settingsVersion: doc.settingsVersion,
      createdBy: doc.createdBy?.toString() ?? null,
      updatedBy: doc.updatedBy?.toString() ?? null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(entity: PlatformSettings): Partial<IPlatformSettings> {
    return {
      type: entity.type,
      general: entity.general,
      business: entity.business,
      system: entity.system,
      settingsVersion: entity.settingsVersion,
      createdBy: entity.createdBy ? new Types.ObjectId(entity.createdBy) : null,
      updatedBy: entity.updatedBy ? new Types.ObjectId(entity.updatedBy) : null,
    };
  }
}
