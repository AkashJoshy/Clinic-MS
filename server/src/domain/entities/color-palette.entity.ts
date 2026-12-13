import { BadRequestError } from "../errors/bad-request.error.ts";
import { ConflictError } from "../errors/conflict.error.ts";
import type {
  ColorPaletteProps,
  PaletteColors,
  UpdatePaletteProps,
} from "../types/color-palette.types.ts";

export class ColorPalette {
  constructor(
    public readonly id: string | null,
    public name: string,
    public colors: PaletteColors,
    public isActive: boolean,
    public isDefault: boolean,
    public readonly createdAt: Date | null,
    public updatedAt: Date | null,
  ) {}

  static create(props: ColorPaletteProps): ColorPalette {
    return new ColorPalette(
      props.id ?? null,
      props.name,
      { ...props.colors },
      props.isActive,
      props.isDefault,
      props.createdAt,
      props.updatedAt,
    );
  }

  static createActive(
    props: Omit<ColorPaletteProps, "isActive" | "isDefault">,
  ): ColorPalette {
    return ColorPalette.create({ ...props, isActive: true, isDefault: false });
  }

  static createInactive(
    props: Omit<ColorPaletteProps, "isActive" | "isDefault">,
  ): ColorPalette {
    return ColorPalette.create({ ...props, isActive: false, isDefault: false });
  }

  updateDetails(data: UpdatePaletteProps): void {
    if (data.name !== undefined) {
      this.name = data.name;
    }

    if (data.colors !== undefined) {
      this.colors = { ...data.colors };
    }
  }

  activate(): void {
    if (this.isActive) {
      throw new ConflictError("Color palette is already active");
    }

    this.isActive = true;
  }

  deactivate(): void {
    if (!this.isActive) {
      throw new ConflictError("Color palette is already inactive");
    }

    this.isActive = false;
  }

  makeDefault() {
    if (this.isDefault) {
      throw new ConflictError("Color palette is already default");
    }

    this.isDefault = true;
  }

  isDefaultpalette() {
    if (this.isDefault) {
      throw new BadRequestError(
        "The default color palette cannot be deactivated. Please assign another palette as the default first.",
      );
    }
  }
  
}
