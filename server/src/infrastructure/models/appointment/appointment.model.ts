import { model, type Model } from "mongoose";
import { AppointmentSchema } from "./appointment.schema.ts";
import type { IAppointment } from "./appointment.types.ts";
import { MODEL_NAMES } from "../model-names.ts";

export const AppointmentModel: Model<IAppointment> = model<IAppointment>(
  MODEL_NAMES.APPOINTMENT,
  AppointmentSchema,
);
