import { model } from "mongoose";
import { PaymentSchema } from "./payment.schema.ts";
import type { IPayment } from "./payment.types.ts";
import { MODEL_NAMES } from "../model-names.ts";

export const PaymentModel = model<IPayment>(MODEL_NAMES.PAYMENT, PaymentSchema);
