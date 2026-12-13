import type { ColorPaletteResponseDto } from "../../../../dto/color-palette.dto.ts";

export interface IMakeDefaultColorPaletteUseCase {
  execute(id: string): Promise<ColorPaletteResponseDto>;
}
