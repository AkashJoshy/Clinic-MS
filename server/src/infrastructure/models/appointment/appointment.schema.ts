import { Schema } from "mongoose";
import type { IAppointment } from "./appointment.types.ts";
import { SERVICE_MODE } from "../../../domain/constants/shared.constants.ts";
import {
  APPOINTMENT_PAYMENT_SOURCE,
  APPOINTMENT_PAYMENT_STATUS,
  APPOINTMENT_STATUS,
} from "../../../domain/constants/status.constants.ts";

export const AppointmentSchema = new Schema<IAppointment>(
  {
    appointmentNumber: {
      type: String,
      required: true,
      unique: true
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
      index: true,
    },
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },
    clinicId: {
      type: Schema.Types.ObjectId,
      ref: "Clinic",
      required: true,
      index: true,
    },
    doctorClinicId: {
      type: Schema.Types.ObjectId,
      ref: "DoctorClinic",
      required: true,
      index: true,
    },
    doctorClinicTokenId: {
      type: Schema.Types.ObjectId,
      ref: "DoctorClinicToken",
      default: null,
    },
    doctorClinicTokenSlotId: {
      type: Schema.Types.ObjectId,
      ref: "DoctorClinicTokenSlot",
      default: null,
    },
    tokenNumber: {
      type: Number,
      required: true,
      min: 0,
    },
    date: {
      type: String,
      required: true,
      index: true,
    },
    mode: {
      type: String,
      enum: SERVICE_MODE,
      required: true,
    },
    consultationFee: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      required: true,
      default: "INR",
    },
    status: {
      type: String,
      enum: APPOINTMENT_STATUS,
      required: true,
      default: "PENDING",
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: APPOINTMENT_PAYMENT_STATUS,
      required: true,
      default: "PENDING",
      index: true,
    },
    paymentSource: {
      type: String,
      enum: APPOINTMENT_PAYMENT_SOURCE,
      required: true
    },
    orderId: {
      type: String,
      default: null,
      index: true,
    },
    paymentId: {
      type: String,
      default: null,
    },
    reason: {
      type: String,
      default: null,
    },
    notes: {
      type: String,
      default: null,
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
    cancellationReason: {
      type: String,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

AppointmentSchema.index({ doctorClinicId: 1, date: 1, tokenNumber: 1 });
AppointmentSchema.index({ patientId: 1, createdAt: -1 });
