import React, { useEffect } from "react";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { LoginFormData } from "@/schemas/auth.schema";
import { loginSchema } from "@/schemas/auth.schema";
import { LOGIN_FORM_INPUTS } from "@/data/auth-form-inputs.data";
import { FcGoogle } from "react-icons/fc";
import FormFields from "../shared/form-fields.shared";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { initiateGoogleAuth, loginUser } from "@/services/auth.service";
import { toast } from "react-hot-toast";
import { useAuthMutate } from "@/hooks/use-auth-mutate.hook";
import { useAuthStore } from "@/store";
import type { GoogleAuthMode } from "@/types/shared/auth.types";
import { DEFAULT_PLATFORM_NAME } from "@/constants/role.constants";
import { getContrastTextColor } from "@/helpers/color-palette.helper";

const PatientLoginForm = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      role: "PATIENT",
    },
  });

  const navigate = useNavigate();

  const { mutateAsync, isPending } = useAuthMutate(loginUser, {
    onSuccess: (data) => {
      if (data.data.token && data.data.role && data.data.email) {
        const expiryTime =
          Date.now() + import.meta.env.VITE_COOLDOWN_SECOND * 1000;

        localStorage.setItem(
          `otpResendExpiry_${data.data.role}_${data.data.email}`,
          expiryTime.toString(),
        );

        navigate(`/verify-email?token=${data.data.token}`, {
          state: {
            email: data.data.email,
          },
        });
      } else {
        navigate("/patient/dashboard");
      }
    },
  });

  const login = useAuthStore((state) => state.login);
  const platformdetails = useAuthStore((state) => state.platform);
  const { primaryColor } = platformdetails;

  const handleGoogleLogin = async (mode: GoogleAuthMode) => {
    await initiateGoogleAuth(mode);
  };

  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const role = searchParams.get("role");
  const user = searchParams.get("user");
  const message = searchParams.get("message");

  useEffect(() => {
    if (message) {
      toast.error(message);
      navigate("/login", { replace: true });

      if (
        message === "Account not found. Redirecting to signup..." ||
        message.includes("signup")
      ) {
        navigate("/signup");
      }
    }

    if (token && role && user) {
      const parsedUser = JSON.parse(user);
      login(token, parsedUser, parsedUser.role.toLowerCase());
    }
  }, [message, user, token]);

  const websiteName = platformdetails.platformName || DEFAULT_PLATFORM_NAME;

  return (
    <div className="flex w-full md:w-1/2 items-center justify-center p-6 sm:p-12 bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">Welcome Back</h2>

        <p className="text-gray-500 mb-6 text-sm">
          Sign in to access your Health dashboard
        </p>

        <form
          onSubmit={handleSubmit(async (data) => {
            try {
              await mutateAsync(data);
            } catch (error) {}
          })}
          className="space-y-4"
        >
          <FormFields<LoginFormData>
            fields={LOGIN_FORM_INPUTS}
            register={register}
            errors={errors}
            control={control}
            isDark={false}
          />

          <input type="hidden" {...register("role")} />

          <p className="flex justify-between text-sm text-gray-500">
            <span>Remember me</span>
            <Link to={"/forgot-password"}>
              <span className="cursor-pointer">Forgot password?</span>
            </Link>
          </p>

          <Button
            type="submit"
            disabled={isPending}
            className="w-full"
            style={{
              backgroundColor: primaryColor,
              color: getContrastTextColor(primaryColor),
            }}
          >
            {!isPending ? "Sign In" : "Signing in..."}
          </Button>
        </form>

        <h4 className="text-sm text-gray-500 mt-6 text-center">Or</h4>

        <div
          className="flex items-center justify-center gap-2 w-full px-4 py-2 hover:bg-primary-50 border border-gray-300 rounded-lg cursor-pointer transition"
          onClick={() => handleGoogleLogin("login")}
        >
          <FcGoogle size={20} />
          <span className="text-gray-700 font-medium">Sign in with Google</span>
        </div>

        <p className="text-sm text-gray-500 mt-6 text-center">
          New to {websiteName}?{" "}
          <Link to={"/signup"}>
            <span
              className="hover:underline cursor-pointer"
              style={{ color: primaryColor }}
            >
              Create Account
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PatientLoginForm;
