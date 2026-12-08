export const PAYMENT_STATUS = [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
  "PARTIALLY_REFUNDED",
] as const;

export const PAYMENT_SOURCE = ["WALLET", "RAZORPAY"] as const;

export const PAYMENT_PURPOSE = [
  "APPOINTMENT",
  "SUBSCRIPTION",
  "WALLET_TOPUP",
] as const;
