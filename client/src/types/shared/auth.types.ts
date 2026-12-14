import type { ClipboardEvent, KeyboardEvent, RefObject } from "react";
import type { RegisterUser, User, UserWithTheme } from "./user.types";
import type { Doctor, DoctorInfo } from "../doctor/doctor.types";
import type { ROLE_VALUES } from "@/constants/role.constants";
import type { PatientProfile } from "../patient/profile.types";

export type AuthProvider = "LOCAL" | "GOOGLE";
export type GoogleAuthMode = "signup" | "login";
export type Role = "PATIENT" | "DOCTOR" | "ADMIN";
export type RouteRoleProps =
  (typeof ROLE_VALUES.lower)[keyof typeof ROLE_VALUES.lower];

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterUserDto extends RegisterUser {}

export interface TokenPair {
  access: string;
  refresh: string;
}

export interface Tokens {
  patient: string | null;
  admin: string | null;
  doctor: string | null;
}

export interface Users {
  patient: UserWithTheme | null;
  admin: UserWithTheme | null;
  doctor: UserWithTheme | null;
}

export interface PlatformData {
  platformName: string;
  primaryColor: string;
  isMaintenanceMode: boolean;
}

export interface AuthStateDTO {
  tokens: Tokens;
  users: Users;
  doctor: DoctorInfo | null;
  patients: PatientProfile[] | [];
  activePatient: PatientProfile | null;
  isAuthenticated: boolean;
  platform: PlatformData;
  isLoading: boolean;
  error: string | null;
  _hasHydrated: boolean;
}

export type EmailDto = {
  email: string;
};
export type ForgotPasswordDto = EmailDto & {
  role: Role;
};

export interface OtpDetails {
  backRoute: string;
  title: string;
  description: string;
  isResend: boolean;
}

export interface OtpFormProps {
  otpDetails: OtpDetails;
  otpEmail: string;
  className?: string;
  role: Role;
  backRoute: string;
}

export interface UseOtpdetails {
  otp: string[];
  otpValue: string;
  handleChange: (index: number, value: string) => void;
  handleResend: () => void;
  handlePaste: (e: ClipboardEvent<HTMLInputElement>) => void;
  inputs: RefObject<(HTMLInputElement | null)[]>;
  handleKeyDown: (index: number, e: KeyboardEvent<HTMLInputElement>) => void;
  resendCooldown: number;
  isComplete: boolean;
}

export type OtpDto = { token: string };
export type ResendOtpDto = OtpDto;
export type VerifyOtpDto = OtpDto & { otp: string };
export type ResetPasswordDto = OtpDto & {
  confirmPassword: string;
  password: string;
  role: Role;
};

export type ChangePasswordDto = {
  userId: string;
  newPassword: string;
  currentpassword: string;
};

export type LoginFormProps = {
  portal: "Admin" | "Clinic" | "Doctor";
  role: "ADMIN" | "CLINIC" | "DOCTOR" | "PATIENT";
  fn: (data: LoginDto) => Promise<any>;
  to: string;
};



export interface LogoutData {
  logout: keyof Tokens;
  path: string;
}
