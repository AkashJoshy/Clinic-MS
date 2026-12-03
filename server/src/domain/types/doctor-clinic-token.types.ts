export interface DoctorClinicTokenProps {
  id: string | null;
  doctorId: string;
  doctorClinicId: string;
  clinicId: string;
  date: string;
  lastTokenNumber: number;
  maxTokenNumber: number;
  createdAt: Date | null;
  updatedAt: Date | null;
}
