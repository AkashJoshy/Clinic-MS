import api from "@/api/axios";
import { ROLE_VALUES } from "@/constants/role.constants";
import { ENDPOINTS } from "../endpoints";
import type { AdminUserDetailsForm } from "@/schemas/admin/admin.schema";
import type { AddressForm } from "@/schemas/patient/address.schema";
import { handleServiceError } from "../service-error-handler";

export const updateAdminUserDetails = async (payload: AdminUserDetailsForm) => {
  try {
    const res = await api.patch(ENDPOINTS.ADMIN.UPDATE_USER_DETAILS, payload, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateAdminAddress = async (payload: AddressForm) => {
  try {
    const { ownerId, ...data } = payload;
    const res = await api.put(ENDPOINTS.ADMIN.UPDATE_ADDRESS(ownerId), data, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
