import { BadRequestError } from "../errors/bad-request.error.ts";
import type {
  AppointmentPaymentStatus,
  AppointmentProps,
  AppointmentPaymentSource,
  AppointmentStatus,
} from "../types/appointment.types.ts";
import type { ServiceMode } from "../types/shared.types.ts";

export class Appointment {
  constructor(
    public id: string | null,
    public appointmentNumber: string,
    public readonly patientId: string,
    public readonly doctorId: string,
    public readonly clinicId: string,
    public readonly doctorClinicId: string,
    public doctorClinicTokenId: string | null,
    public doctorClinicTokenSlotId: string | null,
    public readonly tokenNumber: number,
    public readonly date: string,
    public readonly mode: ServiceMode,
    public readonly consultationFee: number,
    public readonly currency: string,
    public status: AppointmentStatus,
    public paymentStatus: AppointmentPaymentStatus,
    public paymentSource: AppointmentPaymentSource,
    public orderId: string | null,
    public paymentId: string | null,
    public reason: string | null,
    public notes: string | null,
    public cancelledAt: Date | null,
    public cancellationReason: string | null,
    public completedAt: Date | null,
    public readonly createdAt: Date | null,
    public updatedAt: Date | null,
  ) {}

  static create(props: Partial<AppointmentProps>): Appointment {
    if (!props.patientId) {
      throw new Error("Patient ID is required");
    }

    if (!props.doctorId) {
      throw new Error("Doctor ID is required");
    }

    if (!props.clinicId) {
      throw new Error("Clinic ID is required");
    }

    if (!props.doctorClinicId) {
      throw new Error("DoctorClinic ID is required");
    }

    if (!props.date) {
      throw new Error("Appointment date is required");
    }

    if (props.consultationFee !== undefined && props.consultationFee < 0) {
      throw new Error("Consultation fee cannot be negative");
    }

    return new Appointment(
      props.id ?? null,
      props.appointmentNumber!,
      props.patientId,
      props.doctorId,
      props.clinicId,
      props.doctorClinicId,
      props.doctorClinicTokenId ?? null,
      props.doctorClinicTokenSlotId ?? null,
      props.tokenNumber ?? 0,
      props.date,
      props.mode ?? "ONLINE",
      props.consultationFee ?? 0,
      props.currency ?? "INR",
      props.status ?? "PENDING",
      props.paymentStatus ?? "PENDING",
      props.paymentSource!,
      props.orderId ?? null,
      props.paymentId ?? null,
      props.reason ?? null,
      props.notes ?? null,
      props.cancelledAt ?? null,
      props.cancellationReason ?? null,
      props.completedAt ?? null,
      props.createdAt ?? null,
      props.updatedAt ?? null,
    );
  }

  isPending(): boolean {
    return this.status === "PENDING";
  }

  isConfirmed(): boolean {
    return this.status === "CONFIRMED";
  }

  isPaid(): boolean {
    return this.paymentStatus === "PAID";
  }

  isCancelled(): boolean {
    return this.status === "CANCELLED";
  }

  confirm(paymentId?: string | null): void {
    const allowedStatuses: AppointmentStatus[] = ["PENDING", "PENDING_PAYMENT"];

    if (!allowedStatuses.includes(this.status)) {
      throw new BadRequestError("Only pending appointments can be confirmed");
    }

    this.paymentStatus = "PAID";
    if (paymentId !== undefined) {
      this.paymentId = paymentId;
    }
  }

  confirmByDoctor(): void {
    if (this.status !== "PENDING_CONFIRMATION") {
      throw new Error(
        "Only appointments awaiting doctor confirmation can be confirmed",
      );
    }

    this.status = "CONFIRMED";
  }

  reject(reason?: string | null): void {
    if (this.status !== "PENDING_CONFIRMATION") {
      throw new Error(
        "Only appointments awaiting doctor confirmation can be rejected",
      );
    }

    const trimmedReason = reason?.trim();
    this.status = "CANCELLED";
    this.cancelledAt = new Date();
    this.cancellationReason = trimmedReason
      ? `Rejected by doctor: ${trimmedReason}`
      : "Rejected by doctor";
  }

  failPayment(): void {
    if (this.status !== "PENDING") {
      throw new Error(
        "Only pending appointments can be marked as payment failed",
      );
    }

    this.paymentStatus = "FAILED";
    this.status = "CANCELLED";
    this.cancelledAt = new Date();
    this.cancellationReason = "Payment failed";
  }

  cancel(reason?: string | null): void {
    if (this.status === "COMPLETED" || this.status === "CANCELLED") {
      throw new Error(`Cannot cancel appointment in status ${this.status}`);
    }

    this.status = "CANCELLED";
    this.cancelledAt = new Date();
    this.cancellationReason = reason ?? null;
  }

  complete(): void {
    if (this.status !== "CONFIRMED") {
      throw new Error("Only confirmed appointments can be completed");
    }

    this.status = "COMPLETED";
    this.completedAt = new Date();
  }

  makePendingPayment(): void {
    if (this.paymentSource !== "RAZORPAY") {
      throw new BadRequestError(
        "Pending payment is only available for Razorpay payments",
      );
    }

    if (this.status !== "PENDING_PAYMENT") {
      throw new BadRequestError(
        `Cannot initiate payment for appointment in status ${this.status}`,
      );
    }

    if (this.paymentStatus !== "PENDING") {
      throw new BadRequestError(
        "Only appointments with pending payment can enter pending payment status",
      );
    }

    this.status = "PENDING_PAYMENT";
  }

  confirmPendingPayment(isAutoConfirm: boolean): void {
    console.log(`Status of the Appointment: `);
    console.log(this.status);

    if (this.status !== "PENDING_PAYMENT") {
      throw new BadRequestError(
        "Only appointments awaiting payment can move to payment confirmation",
      );
    }

    if (this.paymentStatus !== "PAID") {
      throw new BadRequestError(
        "Payment must be completed before appointment confirmation",
      );
    }

    if (!isAutoConfirm) this.status = "PENDING_CONFIRMATION";
    else this.status = "CONFIRMED";
  }

  markNoShow(): void {
    if (this.status !== "CONFIRMED") {
      throw new Error("Only confirmed appointments can be marked as no-show");
    }

    this.status = "NO_SHOW";
  }
  
}
