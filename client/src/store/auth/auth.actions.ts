import type { User, UserWithTheme } from "@/types/shared/user.types";
import type {
  PlatformData,
  RouteRoleProps,
  TokenPair,
  Tokens,
} from "@/types/shared/auth.types";
import type { PatientProfile } from "@/types/patient/patient.types";
import type { DoctorInfo } from "@/types/doctor/doctor.types";

export interface AuthActions {
  setHasHydrated: (val: boolean) => void;
  login: (token: string, user: User, role: keyof Tokens) => void;
  logout: (role: keyof Tokens) => void;
  setError: (error: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setUser: (user: User, role: RouteRoleProps) => void;
  setDoctor: (doctor: DoctorInfo) => void;
  updateToken: (accessToken: string, role: keyof Tokens) => void;
  updateUser: (partial: Partial<UserWithTheme>, role: RouteRoleProps) => void;
  updateDoctor: (doctor: Partial<DoctorInfo>) => void;
  updatePatients: (patient: PatientProfile) => void;
  updatePlatform: (partial: Partial<PlatformData>) => void;
  setPatients: (patients: PatientProfile[]) => void;
  setActivePatient: (patient: PatientProfile) => void;
  updateActivePatient: (partial: Partial<PatientProfile>) => void;
}
