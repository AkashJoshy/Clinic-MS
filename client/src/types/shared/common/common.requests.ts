import type { RazorpayOrder, RazorpayPaymentResponse } from "@/types/razorpay";

export interface ProfileAddressPayload {
  ownerId: string;
  addressLine: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
}

export interface OpenRazorpayCheckoutOptionsPayload {
  order: RazorpayOrder;
  description?: string;
  onSuccess: (response: RazorpayPaymentResponse) => void;
  onFailure?: (error: unknown) => void;
  onDismiss?: () => void;
}