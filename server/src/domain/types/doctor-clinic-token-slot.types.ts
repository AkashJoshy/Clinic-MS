export type TokenSlotStatus =
  | "AVAILABLE"
  | "HELD"
  | "BOOKED"
  | "EXPIRED"
  | "CANCELLED";

export interface DoctorClinicTokenSlotProps {
  id: string | null;
  doctorClinicTokenId: string;
  patientId: string | null;
  tokenNumber: number;
  status: TokenSlotStatus;
  heldUntil: Date | null;
  appointmentId: string | null;
  paymentId: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
