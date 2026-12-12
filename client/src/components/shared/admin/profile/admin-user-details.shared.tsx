import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Lock, Pencil, UserRound, X } from "lucide-react";
import { useMutate } from "@/hooks/use-mutate.hook";
import { showNoChangesToast } from "./admin-profile.shared";
import { updateAdminUserDetails } from "@/services/admin.service";
import { adminUserDetailsSchema } from "@/schemas/admin/profile.schema";
import type { AdminUserDetailsForm } from "@/schemas/admin/admin.schema";
import type { AdminUserDetailsCardProps } from "@/types/admin/profile.types";

const AdminUserDetailsCard: React.FC<AdminUserDetailsCardProps> = ({
  admin,
  isDark,
  primaryColor,
  palette,
  onUpdateAdmin,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminUserDetailsForm>({
    resolver: zodResolver(adminUserDetailsSchema),
    defaultValues: {
      fullName: admin.fullName ?? "",
      phone: admin.phone ?? "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    reset({
      fullName: admin.fullName ?? "",
      phone: admin.phone ?? "",
    });
  }, [admin.fullName, admin.phone, reset]);

  const { mutate, isPending } = useMutate(updateAdminUserDetails, {
    onSuccess: (response) => {
      const updatedUser = response?.data;

      onUpdateAdmin({
        fullName: updatedUser?.fullName ?? undefined,
        phone: updatedUser?.phone ?? undefined,
        updatedAt: updatedUser?.updatedAt ?? new Date(),
      });

      setIsEditing(false);
    },
  });

  const startEdit = () => {
    reset({
      fullName: admin.fullName ?? "",
      phone: admin.phone ?? "",
    });
    setIsEditing(true);
  };

  const cancelEdit = () => {
    reset({
      fullName: admin.fullName ?? "",
      phone: admin.phone ?? "",
    });
    setIsEditing(false);
  };

  const onSubmit = handleSubmit((formData) => {
    const trimmedName = formData.fullName.trim();
    const trimmedPhone = formData.phone.trim();

    if (
      trimmedName === (admin.fullName ?? "").trim() &&
      trimmedPhone === (admin.phone ?? "").trim()
    ) {
      showNoChangesToast();
      setIsEditing(false);
      return;
    }

    mutate({
      fullName: trimmedName,
      phone: trimmedPhone,
    });
  });

  return (
    <div
      className={`w-full min-w-0 rounded-2xl p-4 sm:p-5 lg:p-6 ${palette.cardBg}`}
      style={palette.primaryCssVar}
    >
      <div
        className={`mb-5 flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between ${palette.divider}`}
      >
        <div className="min-w-0">
          <h3
            className={`flex items-center gap-2 text-sm font-semibold sm:text-base ${palette.heading}`}
          >
            <UserRound
              className="h-4.5 w-4.5 shrink-0"
              style={{ color: primaryColor }}
            />
            User Details
          </h3>

          <p className={`mt-0.5 text-xs ${palette.muted}`}>
            Manage your administrator name and contact phone number
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={startEdit}
            className={`flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:w-auto ${
              isDark ? "hover:bg-white/5" : "hover:bg-slate-100"
            }`}
            style={{
              backgroundColor: palette.primaryTint,
              color: primaryColor,
            }}
          >
            <Pencil size={13} />
            Edit Details
          </button>
        ) : (
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap">
            <button
              type="button"
              onClick={cancelEdit}
              disabled={isPending}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed sm:flex-none ${
                isDark
                  ? "text-[#8b9ab0] hover:bg-white/5 hover:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <X size={13} />
              Cancel
            </button>

            <button
              type="submit"
              form="admin-user-details-form"
              disabled={isPending}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed sm:flex-none"
              style={{
                backgroundColor: isPending ? palette.primaryTint : primaryColor,
                color: isPending ? primaryColor : palette.buttonText,
                opacity: isPending ? 0.7 : 1,
              }}
            >
              {isPending ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Check size={13} />
              )}
              {isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {!isEditing ? (
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <div className={`min-w-0 rounded-xl p-3 sm:p-4 ${palette.subCardBg}`}>
            <span className={`text-xs font-medium ${palette.muted}`}>
              Full Name
            </span>

            <p
              className={`mt-1 break-words text-sm font-semibold ${palette.heading}`}
            >
              {admin.fullName || "—"}
            </p>
          </div>

          <div className={`min-w-0 rounded-xl p-3 sm:p-4 ${palette.subCardBg}`}>
            <span className={`text-xs font-medium ${palette.muted}`}>
              Phone Number
            </span>

            <p
              className={`mt-1 break-words text-sm font-semibold ${palette.heading}`}
            >
              {admin.phone || "Not provided"}
            </p>
          </div>

          <div
            className={`min-w-0 rounded-xl p-3 sm:col-span-2 sm:p-4 ${palette.subCardBg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`text-xs font-medium ${palette.muted}`}>
                Email Address
              </span>

              <span
                className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${palette.muted}`}
              >
                <Lock className="h-3 w-3" />
                Read-only
              </span>
            </div>
            <p
              className={`mt-1 w-full min-w-0 truncate text-sm font-semibold ${palette.heading}`}
              title={admin.email || "—"}
            >
              {admin.email || "—"}
            </p>
          </div>
        </div>
      ) : (
        <form
          id="admin-user-details-form"
          onSubmit={onSubmit}
          className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="min-w-0">
            <label htmlFor="admin-fullName" className={palette.label}>
              Full Name
            </label>

            <input
              id="admin-fullName"
              type="text"
              placeholder="Enter full name"
              {...register("fullName")}
              className={`${palette.input} w-full min-w-0`}
            />

            {errors.fullName && (
              <p className="mt-1 text-xs text-red-500">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="admin-phone" className={palette.label}>
              Phone Number
            </label>

            <input
              id="admin-phone"
              type="tel"
              placeholder="10-digit mobile number"
              {...register("phone")}
              className={`${palette.input} w-full min-w-0`}
            />

            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="min-w-0 sm:col-span-2">
            <label htmlFor="admin-email" className={palette.label}>
              Email Address (Managed by System)
            </label>

            <input
              id="admin-email"
              type="email"
              value={admin.email ?? ""}
              disabled
              readOnly
              className={`${palette.disabledInput} w-full min-w-0`}
            />
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminUserDetailsCard;
