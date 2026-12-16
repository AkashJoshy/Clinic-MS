import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";
import type { CreateWalletTopUpOrderPayload, GetWalletTransactionsParams, verifyPaymentMutationPayload, WalletOwnerPayload } from "@/types/shared/wallet/wallet.requests";

export const fetchWallet = async (payload: WalletOwnerPayload) => {
  try {
    const { id, ownerRole } = payload;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET(id), {
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getWalletBalance = async (payload: WalletOwnerPayload) => {
  try {
    const { id, ownerRole } = payload;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET_BALANCE(id), {
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchWalletTransactions = async (
  payload: GetWalletTransactionsParams,
) => {
  try {
    const { id, ownerRole, ...params } = payload;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET_TRANSACTIONS(id), {
      params,
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const createWalletTopUpOrder = async (
  payload: CreateWalletTopUpOrderPayload,
) => {
  try {
    const { amount, authRole, transactionType } = payload;

    const res = await api.post(
      ENDPOINTS.COMMON.CREATE_WALLET_TOPUP_ORDER,
      { amount, transactionType },
      { authRole },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const verifyPaymentMutation = async (
  payload: verifyPaymentMutationPayload,
) => {
  try {
    const { orderDetails, authRole, status } = payload;
    const res = await api.post(
      ENDPOINTS.COMMON.VERIFY_WALLET_TOPUP_ORDER,
      { orderDetails, status },
      { authRole },
    );

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
