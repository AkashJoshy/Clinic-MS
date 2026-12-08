import { Schema } from "mongoose";
import type { IPayment } from "./payment.types.ts";
import {
  PAYMENT_PURPOSE,
  PAYMENT_SOURCE,
  PAYMENT_STATUS,
} from "../../../domain/constants/payment.constants.ts";

export const PaymentSchema = new Schema<IPayment>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    purpose: {
      type: String,
      enum: PAYMENT_PURPOSE,
      required: true,
    },
    referenceId: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      enum: PAYMENT_SOURCE,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    refundedAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    currency: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      default: "INR",
    },
    status: {
      type: String,
      enum: PAYMENT_STATUS,
      required: true,
      default: "PENDING",
    },
    orderId: {
      type: String,
      default: null,
    },
    transactionId: {
      type: String,
      default: null,
    },
    paidAt: {
      type: Date,
      default: null,
    },
    failedAt: {
      type: Date,
      default: null,
    },

    refundedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

PaymentSchema.index({ referenceId: 1, purpose: 1 });

PaymentSchema.index(
  { orderId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      orderId: { $type: "string" },
    },
  },
);

PaymentSchema.index(
  { transactionId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      transactionId: { $type: "string" },
    },
  },
);

PaymentSchema.index({ userId: 1, status: 1 });
PaymentSchema.index({ userId: 1, purpose: 1 });
PaymentSchema.index({ userId: 1, source: 1 });
