import type {
  BuySubscriptionWithWalletPayload,
  CancelSubscriptionPayload,
  CreateSubscriptionRazorpayOrderPayload,
  GetSubscriptionHistoryQueryParams,
  VerifySubscriptionRazorpayPayload,
} from "@/types/doctor/subscription/doctor-subscription.requests";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";

export const fetchSubscriptionOverview = async () => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.SUBSCRIPTION_OVERVIEW, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchSubscriptionHistory = async (
  params: GetSubscriptionHistoryQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.SUBSCRIPTION_HISTORY, {
      params,
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const buySubscriptionWithWallet = async (
  payload: BuySubscriptionWithWalletPayload,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.DOCTOR.BUY_SUBSCRIPTION_WITH_WALLET,
      payload,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const buySubscriptionWithRazorpay = async (
  payload: CreateSubscriptionRazorpayOrderPayload,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.DOCTOR.BUY_SUBSCRIPTION_WITH_RAZORPAY,
      payload,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const verifySubscriptionRazorpay = async (
  payload: VerifySubscriptionRazorpayPayload,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.DOCTOR.VERIFY_SUBSCRIPTION_RAZORPAY,
      payload,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const cancelSubscription = async (
  payload: CancelSubscriptionPayload,
) => {
  try {
    const { planId, ...rest } = payload;
    const res = await api.patch(
      ENDPOINTS.DOCTOR.CANCEL_SUBSCRIPTION(planId),
      rest,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getSubscriptionUpgardeOptions = async (doctorId: string) => {
  try {
    const res = await api.get(
      ENDPOINTS.DOCTOR.SUBSCRIPTION_UPGRADE_OPTIONS(doctorId),
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
