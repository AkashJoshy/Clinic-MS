import { BadRequestError } from "../errors/bad-request.error.ts";
import type {
  PaymentProps,
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "../types/payment.types.ts";

export class Payment {
  constructor(
    public id: string | null,
    public userId: string,
    public purpose: PaymentPurpose,
    public referenceId: string,
    public source: PaymentSource,
    public amount: number,
    public refundedAmount: number,
    public currency: string,
    public status: PaymentStatus,
    public orderId: string | null,
    public transactionId: string | null,
    public paidAt: Date | null,
    public failedAt: Date | null,
    public refundedAt: Date | null,
    public readonly createdAt: Date | null,
    public updatedAt: Date | null,
  ) {}

  static create(data: PaymentProps): Payment {
    return new Payment(
      data.id,
      data.userId,
      data.purpose,
      data.referenceId,
      data.source,
      data.amount,
      data.refundedAmount,
      data.currency,
      data.status,
      data.orderId,
      data.transactionId,
      data.paidAt,
      data.failedAt,
      data.refundedAt,
      data.createdAt,
      data.updatedAt,
    );
  }

  private static createAppointment(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ) {
    return {
      ...data,
      purpose: "APPOINTMENT" as const,
    };
  }

  private static createSubscription(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ) {
    return {
      ...data,
      purpose: "SUBSCRIPTION" as const,
    };
  }

  private static createWalletTopUp(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ) {
    return {
      ...data,
      purpose: "WALLET_TOPUP" as const,
    };
  }

  private static createWithRazorPay(
    data: Omit<PaymentProps, "source" | "status">,
  ): Payment {
    return this.create({
      ...data,
      source: "RAZORPAY",
      status: "PENDING",
    });
  }

  private static createWithWallet(
    data: Omit<PaymentProps, "source" | "status">,
  ): Payment {
    return this.create({
      ...data,
      source: "WALLET",
      status: "PAID",
    });
  }

  static createForAppointmentUsingRazorpay(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ): Payment {
    return this.createWithRazorPay({
      ...this.createAppointment(data),
    });
  }

  static createForAppointmentUsingWallet(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ): Payment {
    return this.createWithWallet({
      ...this.createAppointment(data),
    });
  }

  static createForSubscriptionUsingRazorpay(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ): Payment {
    return this.createWithRazorPay({
      ...this.createSubscription(data),
    });
  }

  static createForSubscriptionUsingWallet(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ): Payment {
    return this.createWithWallet({
      ...this.createSubscription(data),
    });
  }

  static createForWalletTopUpUsingRazorpay(
    data: Omit<PaymentProps, "purpose" | "source" | "status">,
  ): Payment {
    return this.createWithRazorPay({
      ...this.createWalletTopUp(data),
    });
  }

  confirmPaid(transactionId?: string, at: Date = new Date()): void {
    if (this.status !== "PENDING") {
      throw new BadRequestError(
        `Cannot confirm payment with status ${this.status}`,
      );
    }

    this.status = "PAID";
    if (transactionId) this.transactionId = transactionId;
    this.paidAt = at;
    this.updatedAt = at;
  }

  fail(at: Date = new Date()): void {
    if (this.status !== "PENDING") {
      throw new BadRequestError(
        `Cannot fail payment with status ${this.status}`,
      );
    }

    this.status = "FAILED";
    this.failedAt = at;
    this.updatedAt = at;
  }

  partiallyRefund(refundAmount: number, at: Date = new Date()): void {
    if (this.status !== "PAID" && this.status !== "PARTIALLY_REFUNDED") {
      throw new BadRequestError(
        `Cannot partially refund payment with status ${this.status}`,
      );
    }

    if (!Number.isFinite(refundAmount) || refundAmount <= 0) {
      throw new BadRequestError("Refund amount must be greater than zero");
    }

    const normalizedRefundAmount =
      Math.round((refundAmount + Number.EPSILON) * 100) / 100;

    const remainingAmount =
      Math.round((this.amount - this.refundedAmount + Number.EPSILON) * 100) /
      100;

    if (normalizedRefundAmount > remainingAmount) {
      throw new BadRequestError(
        "Refund amount cannot exceed the remaining refundable amount",
      );
    }

    this.refundedAmount =
      Math.round(
        (this.refundedAmount + normalizedRefundAmount + Number.EPSILON) * 100,
      ) / 100;

    this.refundedAt = at;
    this.updatedAt = at;

    if (this.refundedAmount === this.amount) {
      this.status = "REFUNDED";
      return;
    }

    this.status = "PARTIALLY_REFUNDED";
  }

  doRefund(at: Date = new Date()): void {
    if (this.status !== "PAID" && this.status !== "PARTIALLY_REFUNDED") {
      throw new BadRequestError(
        `Cannot refund payment with status ${this.status}`,
      );
    }

    this.refundedAmount = this.amount;
    this.status = "REFUNDED";
    this.refundedAt = at;
    this.updatedAt = at;
  }
}
