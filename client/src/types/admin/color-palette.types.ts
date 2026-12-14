import type { CALENDAR_STATUSES } from "@/constants/color-palette.constant";
import type { ColorPaletteFormData } from "@/schemas/admin/admin.schema";

export type PaletteColors = Record<CalendarStatus, string>;

export interface ColorPalette {
  id: string;
  name: string;
  colors: PaletteColors;
  isActive: boolean;
  isDefault?: boolean;
}

export type CalendarStatus = (typeof CALENDAR_STATUSES)[number];

export interface ColorPaletteCardProps {
  palette: ColorPalette;
  isDark: boolean;
  onEdit: (palette: ColorPalette) => void;
  onDelete: (palette: ColorPalette) => void;
  onMakeDefault: (paletteId: ColorPalette["id"]) => void;
  isMakingDefault?: boolean;
}

export interface ColorPalettePreviewProps {
  colors: PaletteColors;
  isDark: boolean;
  compact?: boolean;
}

export interface ColorPaletteFormModalProps {
  isOpen: boolean;
  isDark: boolean;
  initialData: ColorPalette | null;
  onClose: () => void;
  onSubmit: (data: ColorPaletteFormData) => void;
}