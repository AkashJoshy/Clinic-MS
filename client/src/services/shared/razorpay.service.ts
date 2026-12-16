import type { RazorpayPaymentResponse } from "@/types/razorpay";
import type { OpenRazorpayCheckoutOptionsPayload } from "@/types/shared/common";

const RAZORPAY_SCRIPT_URL = import.meta.env.VITE_RAZORPAY_SCRIPT_URL;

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

      setTimeout(() => {
        if (typeof window.Razorpay === "function") {
          resolve(true);
        } else {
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
}: OpenRazorpayCheckoutOptionsPayload): Promise<void> => {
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
