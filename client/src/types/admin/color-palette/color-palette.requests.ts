import type { ColorPalette } from "./color-palette.types";

export type CreateColorPalettePayload = Omit<ColorPalette, "id">;

export type EditColorPalettePayload = Pick<ColorPalette, "id"> &
  Partial<Omit<ColorPalette, "id">>;
