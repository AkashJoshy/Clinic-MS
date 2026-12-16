import api from "@/api/axios";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";

export const departmentDistribution = async () => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DEPARTMENT_DISTRIBUTION, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const dashboardStats = async () => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DASHBOARD_STATS, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
