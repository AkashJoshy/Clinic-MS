import api from "@/api/axios";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type {
  CreateColorPalettePayload,
  EditColorPalettePayload,
} from "@/types/admin/color-palette/color-palette.requests";

export const createColorPalette = async (
  payload: CreateColorPalettePayload,
) => {
  try {
    const res = await api.post(ENDPOINTS.ADMIN.CREATE_COLOR_PALETTE, payload, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getAllColorPalettes = async () => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.GET_ALL_COLOR_PALETTES, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const editColorPalette = async (payload: EditColorPalettePayload) => {
  try {
    const { id, ...rest } = payload;
    const res = await api.patch(ENDPOINTS.ADMIN.EDIT_COLOR_PALETTE(id!), rest, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const toggleColorPaletteStatus = async (id: string) => {
  try {
    const res = await api.patch(
      ENDPOINTS.ADMIN.TOGGLE_COLOR_PALETTE(id!),
      {},
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const makeDefaultColorPalette = async (id: string) => {
  try {
    console.log(`Id of the ColorPalette" ${id}`);
    const res = await api.patch(
      ENDPOINTS.ADMIN.MAKE_DEFAULT_COLOR_PALETTE(id),
      {},
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
