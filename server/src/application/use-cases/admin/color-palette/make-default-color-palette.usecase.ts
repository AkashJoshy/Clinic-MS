import { ConflictError } from "../../../../domain/errors/conflict.error.ts";
import { DatabaseError } from "../../../../domain/errors/database.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IColorPaletteRepository } from "../../../../domain/repositories/i-color-palette.repository.ts";
import type { ColorPaletteResponseDto } from "../../../dto/color-palette.dto.ts";
import type { IMakeDefaultColorPaletteUseCase } from "../../../interfaces/repositories/admin/color-palette/i-make-default-color-palette.usecase.ts";

export class MakeDefaultColorPaletteUseCase implements IMakeDefaultColorPaletteUseCase {
  constructor(
    private readonly _colorPaletteRepository: IColorPaletteRepository,
  ) {}

  async execute(id: string): Promise<ColorPaletteResponseDto> {
    const palette = await this._colorPaletteRepository.findById(id);

    if (!palette || !palette.id) {
      throw new NotFoundError("Color palette");
    }

    const existingDefault =
      await this._colorPaletteRepository.findDefaultPalette();

    if (existingDefault && existingDefault.id !== id) {
      throw new ConflictError("Only one Color Palette can be default");
    }

    if (palette.isDefault) {
      throw new ConflictError("Only one Color Palette can be default");
    }

    const updatedPalette = await this._colorPaletteRepository.findByIdAndUpdate(
      id,
      { isDefault: true },
    );

    if (!updatedPalette || !updatedPalette.id) {
      throw new DatabaseError("Error while setting default color palette");
    }

    const { activate, createdAt, deactivate, updateDetails, ...rest } =
      updatedPalette;

    return rest;
  }
}
