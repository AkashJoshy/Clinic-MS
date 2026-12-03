import type {
  DoctorClinicTokenSlotProps,
  TokenSlotStatus,
} from "../types/doctor-clinic-token-slot.types.ts";

export class DoctorClinicTokenSlot {
  constructor(
    public id: string | null,
    public doctorClinicTokenId: string,
    public patientId: string | null,
    public tokenNumber: number,
    public status: TokenSlotStatus,
    public heldUntil: Date | null,
    public appointmentId: string | null,
    public paymentId: string | null,
    public createdAt: Date | null,
    public updatedAt: Date | null,
  ) {}

  static create(
    props: Partial<DoctorClinicTokenSlotProps>,
  ): DoctorClinicTokenSlot {
    return new DoctorClinicTokenSlot(
      props.id ?? null,
      props.doctorClinicTokenId ?? "",
      props.patientId ?? null,
      props.tokenNumber ?? 0,
      props.status ?? "AVAILABLE",
      props.heldUntil ?? null,
      props.appointmentId ?? null,
      props.paymentId ?? null,
      props.createdAt ?? null,
      props.updatedAt ?? null,
    );
  }

  isAvailable(): boolean {
    if (this.status === "AVAILABLE") return true;
    if (this.status === "HELD" && this.isHoldExpired()) return true;
    return false;
  }

  isHeld(): boolean {
    return (
      this.status === "HELD" &&
      this.heldUntil !== null &&
      this.heldUntil > new Date()
    );
  }

  isHoldExpired(): boolean {
    return (
      this.status === "HELD" &&
      (this.heldUntil === null || this.heldUntil <= new Date())
    );
  }

  isBooked(): boolean {
    return this.status === "BOOKED";
  }

  hold(patientId: string, holdDurationMinutes: number = 5): void {
    if (!this.isAvailable()) {
      throw new Error(`Token slot #${this.tokenNumber} is not available for holding`);
    }

    this.patientId = patientId;
    this.status = "HELD";
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + holdDurationMinutes);
    this.heldUntil = expiry;
  }

  book(appointmentId: string, paymentId?: string | null): void {
    if (this.status !== "HELD" && this.status !== "AVAILABLE") {
      throw new Error(`Cannot book token slot in status ${this.status}`);
    }

    this.status = "BOOKED";
    this.heldUntil = null;
    this.appointmentId = appointmentId;
    if (paymentId !== undefined) {
      this.paymentId = paymentId;
    }
  }

  releaseHold(): void {
    if (this.status === "HELD") {
      this.status = "AVAILABLE";
      this.heldUntil = null;
      this.patientId = null;
    }
  }

  cancel(): void {
    this.status = "CANCELLED";
    this.heldUntil = null;
  }
}
