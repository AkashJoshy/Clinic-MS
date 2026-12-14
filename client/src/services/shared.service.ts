import type {
  CreateWalletTopUpOrderParams,
  GetWalletTransactionsParams,
  verifyPaymentMutationParams,
  WalletOwnerParams,
} from "@/types/shared/wallet.types";
import api from "../api/interceptors";
import { ENDPOINTS } from "./endpoints";
import type {
  OpenRazorpayCheckoutOptions,
  RazorpayOptions,
  RazorpayPaymentResponse,
} from "@/types/razorpay";

export const getAllDepartments = async () => {
  try {
    const res = await api.get(ENDPOINTS.COMMON.DEPARTMENTS);
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const fetchWallet = async (walletData: WalletOwnerParams) => {
  try {
    const { id, ownerRole } = walletData;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET(id), {
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const getWalletBalance = async (walletData: WalletOwnerParams) => {
  try {
    const { id, ownerRole } = walletData;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET_BALANCE(id), {
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const fetchWalletTransactions = async (
  walletData: GetWalletTransactionsParams,
) => {
  try {
    const { id, ownerRole, ...params } = walletData;
    const res = await api.get(ENDPOINTS.COMMON.GET_WALLET_TRANSACTIONS(id), {
      params,
      authRole: ownerRole,
    });

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const createWalletTopUpOrder = async (
  data: CreateWalletTopUpOrderParams,
) => {
  try {
    const { amount, authRole, transactionType } = data;

    const res = await api.post(
      ENDPOINTS.COMMON.CREATE_WALLET_TOPUP_ORDER,
      { amount, transactionType },
      { authRole },
    );

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpayScript = (): Promise<boolean> => {
  if (typeof window !== "undefined" && typeof window.Razorpay === "function") {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_SCRIPT_URL}"]`,
    );

    if (existingScript) {
      if (typeof window.Razorpay === "function") {
        resolve(true);
        return;
      }

      const handleLoad = () => resolve(typeof window.Razorpay === "function");
      const handleError = () => resolve(false);

      existingScript.addEventListener("load", handleLoad, { once: true });
      existingScript.addEventListener("error", handleError, { once: true });

      // Fallback in case the existing script already finished loading/failing before listeners attached
      setTimeout(() => {
        if (typeof window.Razorpay === "function") {
          resolve(true);
        } else {
          // Retry injecting a fresh script tag if the initial one failed
          existingScript.remove();
          const retryScript = document.createElement("script");
          retryScript.src = RAZORPAY_SCRIPT_URL;
          retryScript.async = true;
          retryScript.onload = () =>
            resolve(typeof window.Razorpay === "function");
          retryScript.onerror = () => resolve(false);
          document.head.appendChild(retryScript);
        }
      }, 1500);
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(typeof window.Razorpay === "function");
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
};

export const openRazorpayCheckout = async ({
  order,
  description = "Patient Wallet Top-up",
  onSuccess,
  onFailure,
  onDismiss,
}: OpenRazorpayCheckoutOptions): Promise<void> => {
  const isLoaded = await loadRazorpayScript();

  if (!isLoaded || typeof window.Razorpay !== "function") {
    onFailure?.({
      description:
        "Razorpay checkout failed to load. Please check your internet connection or disable ad-blockers and try again.",
    });
    return;
  }

  const razorpay = new window.Razorpay({
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    name: import.meta.env.VITE_WEBSITE_NAME || "Healthixia Care",
    description,
    order_id: order.orderId,
    handler: (response: RazorpayPaymentResponse) => {
      onSuccess(response);
    },
    modal: {
      ondismiss: () => {
        onDismiss?.();
      },
    },
    prefill: {
      name: import.meta.env.VITE_PLATFORM_OWNER,
      email: import.meta.env.VITE_PLATFORM_MAIL,
      contact: "",
    },
    notes: {
      purpose: "WALLET_TOP_UP",
    },
    theme: {
      color: "#1DC465",
      backdrop_color: "rgba(13, 26, 39, 0.75)",
    },
  });

  razorpay.on("payment.failed", (response) => {
    onFailure?.(response.error);
  });

  razorpay.open();
};

export const verifyPaymentMutation = async (
  data: verifyPaymentMutationParams,
) => {
  try {
    const { orderDetails, authRole, status } = data;
    const res = await api.post(
      ENDPOINTS.COMMON.VERIFY_WALLET_TOPUP_ORDER,
      { orderDetails, status },
      { authRole },
    );

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const fetchPlatformData = async () => {
  try {
    const res = await api.get(ENDPOINTS.COMMON.PLATFORM_DATA, {
      // authRole: ownerRole,
    });

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};
