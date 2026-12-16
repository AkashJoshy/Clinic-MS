import type { RegisterUser } from "../shared/user.types";
import type { EmailData, OtpData, Role } from "./auth.types";

export interface LoginPayload {
  email: string;
  password: string;
}

export type ForgotPasswordPayload = EmailData & {
  role: Role;
};

export type ResetPasswordPayload = OtpData & {
  confirmPassword: string;
  password: string;
  role: Role;
};

export type ChangePasswordPayload = {
  userId: string;
  newPassword: string;
  currentpassword: string;
};

export interface RegisterUserPayload extends RegisterUser {}

export type VerifyOtpPayload = OtpData & { otp: string };

export type ResendOtpPayload = OtpData



