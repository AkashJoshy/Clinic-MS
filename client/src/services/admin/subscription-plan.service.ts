import api from "@/api/axios";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import type {
  CreateSubscriptionPlanPayload,
  EditSubscriptionPlanPayload,
  GetSubscriptionPlansQueryParams,
  UpdateSubscriptionPlanStatusPayload,
} from "@/types/admin/subscription-plan/subscription-plan.requests";
import { handleServiceError } from "../service-error-handler";

export const createNewSubscriptionPlan = async (
  payload: CreateSubscriptionPlanPayload,
) => {
  try {
    const res = await api.post(ENDPOINTS.ADMIN.SUBSCRIPTION, payload, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getAllSubscriptionPlans = async (
  params?: GetSubscriptionPlansQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.SUBSCRIPTION, {
      params,
      paramsSerializer: {
        indexes: null,
      },
      authRole: ROLE_VALUES.lower.ADMIN,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const editSubscriptionPlan = async (
  payload: EditSubscriptionPlanPayload,
) => {
  try {
    const { id, ...planData } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.UPDATE_SUBSCRIPTION(id),
      planData,
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateSubscriptionPlanStatus = async (
  subscriptionData: UpdateSubscriptionPlanStatusPayload,
) => {
  try {
    const { id, status } = subscriptionData;
    const res = await api.patch(
      ENDPOINTS.ADMIN.UPDATE_SUBSCRIPTION_STATUS(id),
      {
        status,
      },
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};