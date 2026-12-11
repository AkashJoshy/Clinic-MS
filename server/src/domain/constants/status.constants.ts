export const APPROVAL_STATUS = ["PENDING", "APPROVED", "REJECTED"] as const;

export const ENTITY_STATUS = ["ACTIVE", "INACTIVE"] as const;

export const BILLING_CYCLE = ["MONTHLY", "QUARTERLY", "YEARLY", "LIFETIME"] as const

export const DOCTOR_STATUS = [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "SUSPENDED",
] as const;

export const SLOT_STATUS = [
  "AVAILABLE",
  "BOOKED",
  "BLOCKED",
  "EXPIRED",
  "CANCELLED",
  "EXCEEDED",
  "REPLACEABLE",
] as const;

export const TOKEN_SLOT_STATUS = [
  "AVAILABLE",
  "HELD",
  "BOOKED",
  "EXPIRED",
  "CANCELLED",
] as const;

export const APPOINTMENT_STATUS = [
  "PENDING",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
  "EXPIRED",
  "PENDING_PAYMENT",
  "PENDING_CONFIRMATION"
] as const;

export const APPOINTMENT_PAYMENT_STATUS = [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
] as const;

export const APPOINTMENT_PAYMENT_SOURCE = [
  "WALLET",
  "RAZORPAY",
  "BANK_TRANSFER",
  "SYSTEM"
] as const;


