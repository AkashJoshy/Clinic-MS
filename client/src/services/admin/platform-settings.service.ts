import api from "@/api/axios";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type { UpdatePlatformSettingsPayload } from "@/types/admin/platform-settings/platform-settings.requests";

export const getPlatformSettings = async () => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.PLATFORM_SETTINGS, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updatePlatformSettings = async (
  payload: UpdatePlatformSettingsPayload,
) => {
  try {
    const res = await api.patch(ENDPOINTS.ADMIN.PLATFORM_SETTINGS, payload, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
