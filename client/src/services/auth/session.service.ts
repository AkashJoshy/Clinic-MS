import api from "@/api/interceptors";
import type { RouteRoleProps } from "@/types/auth/auth.types";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";

export const refreshAccessToken = async (role: RouteRoleProps) => {
  try {
    const res = await api.post(
      ENDPOINTS.AUTH.REFRESH_TOKEN,
      {},
      {
        authRole: role,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const logoutUser = async (role: RouteRoleProps) => {
  try {
    const res = await api.post(
      ENDPOINTS.AUTH.LOGOUT,
      {
        role,
      },
      {
        authRole: role,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
