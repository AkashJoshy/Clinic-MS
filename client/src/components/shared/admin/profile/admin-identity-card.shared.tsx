import React, { useMemo } from "react";
import {
  BadgeCheck,
  KeyRound,
  Mail,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getInitials } from "./admin-profile.shared";
import type { AdminIdentityCardProps } from "@/types/admin/profile.types";

const AdminIdentityCard: React.FC<AdminIdentityCardProps> = ({
  admin,
  isDark,
  primaryColor,
  palette,
}) => {
  const initials = useMemo(() => getInitials(admin.fullName), [admin.fullName]);

  const isActive = admin.isActive && !admin.isBlocked;

  return (
    <div
      className={`w-full min-w-0 overflow-hidden rounded-2xl ${palette.cardBg}`}
    >
      <div
        className="relative h-20 xs:h-24 sm:h-28 w-full"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, color-mix(in srgb, ${primaryColor} 60%, #0f172a) 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_60%)]" />
      </div>

      <div className="px-4 pb-5 sm:px-5 sm:pb-6 lg:px-6">

        <div className="-mt-10 mb-4 flex min-w-0 items-end justify-between gap-3 sm:-mt-12">
          <div
            className={`relative flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border-4 text-xl font-bold tracking-tight shadow-md sm:h-22 sm:w-22 sm:text-2xl ${
              isDark
                ? "border-[#0d1a27] bg-[#101f2e] text-white"
                : "border-white bg-slate-900 text-white"
            }`}
          >
            <span>{initials}</span>

            <span
              className={`absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 sm:h-4 sm:w-4 ${
                isDark ? "border-[#0d1a27]" : "border-white"
              } ${isActive ? "bg-emerald-500" : "bg-rose-500"}`}
              title={isActive ? "Active" : "Inactive"}
            />
          </div>

          <span
            className="inline-flex min-w-0 max-w-[55%] items-center gap-1.5 truncate rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide sm:px-3 sm:text-xs"
            style={{
              backgroundColor: palette.primaryTint,
              color: primaryColor,
              border: `1px solid ${palette.primaryBorder}`,
            }}
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{admin.role || "ADMIN"}</span>
          </span>
        </div>

        <div className="min-w-0 space-y-2">
          <h2
            className={`break-words text-lg font-bold tracking-tight sm:text-xl ${palette.heading}`}
          >
            {admin.fullName || "Administrator"}
          </h2>

          <div
            className={`flex min-w-0 items-center gap-2 text-xs sm:text-sm ${palette.muted}`}
          >
            <Mail className="h-4 w-4 shrink-0" />

            <span className="min-w-0 truncate">{admin.email || "—"}</span>

            {admin.isEmailVerified && (
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-emerald-500"
                aria-label="Verified email"
              />
            )}
          </div>

          <div
            className={`flex min-w-0 items-center gap-2 text-xs sm:text-sm ${palette.muted}`}
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="break-all">{admin.phone || "Not provided"}</span>
          </div>
        </div>

        {/* Account Status */}
        <div
          className={`mt-5 flex flex-wrap items-center gap-2 border-t pt-4 ${palette.divider}`}
        >
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-medium sm:px-2.5 sm:text-xs ${
              admin.isEmailVerified
                ? "bg-emerald-500/10 text-emerald-500"
                : "bg-amber-500/10 text-amber-500"
            }`}
          >
            <UserCheck className="h-3.5 w-3.5 shrink-0" />
            {admin.isEmailVerified ? "Email Verified" : "Email Unverified"}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-medium sm:px-2.5 sm:text-xs ${
              isDark
                ? "bg-white/5 text-[#8b9ab0]"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <KeyRound className="h-3.5 w-3.5 shrink-0" />
            {admin.provider || "LOCAL"} Auth
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminIdentityCard;
