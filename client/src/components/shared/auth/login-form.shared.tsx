import { Button } from "../../ui/button";
import FormFields from "../form-fields.shared";
import { loginSchema, type LoginFormData } from "@/schemas/auth.schema";
import { LOGIN_FORM_INPUTS } from "@/data/auth-form-inputs.data";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthMutate } from "@/hooks/use-auth-mutate.hook";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { usePlatformConfig } from "@/hooks/use-platform-config.hook";
import { getContrastTextColor } from "@/helpers/color-palette.helper";
import type { LoginFormProps } from "@/types/shared/auth.types";

const LoginForm = ({ portal, role, fn, to }: LoginFormProps) => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      role: role,
    },
  });

  const { websiteName, primaryColor } = usePlatformConfig();

  const navigateToForgotPasswordPage =
    role === "PATIENT"
      ? "/forgot-password"
      : role === "ADMIN"
        ? "/admin/forgot-password"
        : "/doctor/forgot-password";

  const { isPending, mutateAsync } = useAuthMutate(fn, {
    onSuccess: (data) => {
      if (role === "DOCTOR" && data?.data?.token) {
        const expiryTime =
          Date.now() + import.meta.env.VITE_COOLDOWN_SECOND * 1000;
        localStorage.setItem(
          `otpResendExpiry_${data.data.role}_${data.data.email}`,
          expiryTime.toString(),
        );
        navigate(`/doctor/verify-email?token=${data.data?.token}`, {
          state: {
            email: data?.data?.email,
          },
        });
      } else {
        navigate(to);
      }
    },
    onError: (error: any) => {
      if (role === "DOCTOR") {
        const status = error.data?.status?.toLowerCase() || "";
        const message = error.message?.toLowerCase() || "";

        if (status === "pending" || message.includes("under review")) {
          toast.dismiss();
          navigate("/doctor-registration-pending");
          return;
        }

        if (status === "rejected" || message.includes("rejected")) {
          toast.dismiss();
          navigate("/doctor-registration-rejected");
          return;
        }
      }
    },
  });

  const [searchParams] = useSearchParams();
  const message = searchParams.get("message");
  useEffect(() => {
    if (message) {
      toast.error(message);
      navigate(window.location.pathname, { replace: true });
      if (
        message === "Account not found. Redirecting to signup..." ||
        message.includes("signup")
      ) {
        navigate("/admin");
      }
    }
  }, [message]);

  return (
    <div>
      <span
        className={`font-bold text-white mt-5 p-1 flex justify-end w-35 bg-primary rounded ml-auto mr-2 px-4 py-1.5`}
      >
        {portal}
        {" Portal"}
      </span>
      <div className="flex w-full items-center justify-center p-6 sm:p-12 bg-gray-50">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          <div className="w-8.5 h-8.5 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <span className="text-white text-lg">✦</span>
          </div>
          <h2 className="text-2xl font-bold mb-2 text-primary">
            {websiteName}
          </h2>

          <form
            onSubmit={handleSubmit(async (data) => {
              await mutateAsync(data);
            })}
            className="space-y-4 mt-10"
          >
            <FormFields<LoginFormData>
              fields={LOGIN_FORM_INPUTS}
              register={register}
              errors={errors}
              control={control}
            />

            <p className="flex justify-between text-sm text-gray-500">
              <span>Remember me</span>
              <span>
                <Link to={navigateToForgotPasswordPage}>Forgot password?</Link>
              </span>
            </p>

            <Button
              type="submit"
              disabled={isPending}
              className="w-full"
              style={{ color: getContrastTextColor(primaryColor) }}
            >
              {!isPending ? "Sign In" : "Signing in..."}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
