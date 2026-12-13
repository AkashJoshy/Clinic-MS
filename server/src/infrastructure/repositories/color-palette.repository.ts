import { Schema, Types } from "mongoose";
import { ColorPalette } from "../../domain/entities/color-palette.entity.ts";
import type { IColorPaletteRepository } from "../../domain/repositories/i-color-palette.repository.ts";
import { ColorPaletteModel } from "../models/color-palette/color-palette.model.ts";
import type { IColorPalette } from "../models/color-palette/color-palette.types.ts";
import { BaseRepository } from "./base/base.repository.ts";
import { ColorPalettePersistenceMapper } from "../mappers/color-palette.persistence-mapper.ts";

export class ColorPaletteRepository
  extends BaseRepository<ColorPalette, IColorPalette>
  implements IColorPaletteRepository
{
  constructor() {
    super(ColorPaletteModel);
  }

  protected toDomain(doc: IColorPalette): ColorPalette {
    return ColorPalettePersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: ColorPalette): Partial<IColorPalette> {
    return ColorPalettePersistenceMapper.toPersistence(entity);
  }

  async findAll(): Promise<ColorPalette[]> {
    const docs = await ColorPaletteModel.find().lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  async findActivePalettes(): Promise<ColorPalette[]> {
    const docs = await ColorPaletteModel.find({ isActive: true }).lean();

    return docs.map((doc) => this.toDomain(doc));
  }

  async findDefaultPalette(): Promise<ColorPalette | null> {
    const doc = await ColorPaletteModel.findOne({ isDefault: true }).lean();

    return doc ? this.toDomain(doc) : null;
  }

  async existsByPaletteName(name: string): Promise<boolean> {
    const exists = await ColorPaletteModel.exists({ name }).lean();

    return exists !== null;
  }
}
