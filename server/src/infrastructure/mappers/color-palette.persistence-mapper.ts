import { Types } from "mongoose";
import type { IColorPalette } from "../models/color-palette/color-palette.types.ts";
import { ColorPalette } from "../../domain/entities/color-palette.entity.ts";

export class ColorPalettePersistenceMapper {
  static toDomain(doc: IColorPalette): ColorPalette {
    return ColorPalette.create({
      id: doc._id?.toString() ?? null,
      name: doc.name,
      colors: { ...doc.colors },
      isActive: doc.isActive,
      isDefault: doc.isDefault,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: ColorPalette): Partial<IColorPalette> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      name: entity.name,
      colors: { ...entity.colors },
      isActive: entity.isActive,
      isDefault: entity.isDefault,
      createdAt: entity.createdAt ?? null,
      updatedAt: entity.updatedAt ?? null,
    };
  }
}
