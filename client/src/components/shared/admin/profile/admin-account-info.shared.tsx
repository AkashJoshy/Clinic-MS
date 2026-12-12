import React from "react";
import { Activity, Calendar, Clock, ShieldCheck } from "lucide-react";
import { formatDisplayDate, getDaysAgoLabel } from "./admin-profile.shared";
import type { AdminAccountInfoCardProps } from "@/types/admin/profile.types";

const AdminAccountInfoCard: React.FC<AdminAccountInfoCardProps> = ({
  admin,
  primaryColor,
  palette,
}) => {
  const isAccountActive = admin.isActive && !admin.isBlocked;

  const accountStatus = admin.isBlocked
    ? "Blocked"
    : admin.isActive
      ? "Active"
      : "Inactive";

  return (
    <div
      className={`w-full min-w-0 rounded-2xl p-4 sm:p-5 lg:p-6 ${palette.cardBg}`}
    >
      <h3
        className={`mb-4 flex items-center gap-2 text-sm font-semibold sm:text-base ${palette.heading}`}
      >
        <ShieldCheck
          className="h-5 w-5 shrink-0"
          style={{ color: primaryColor }}
        />
        Account Overview
      </h3>

      <div className="space-y-3.5">
        <div
          className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b pb-3 ${palette.divider}`}
        >
          <span
            className={`flex items-center gap-2 text-xs sm:text-sm ${palette.muted}`}
          >
            <Activity className="h-4 w-4 shrink-0" />
            Status
          </span>

          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold sm:text-xs ${
              isAccountActive
                ? "bg-emerald-500/15 text-emerald-500"
                : "bg-rose-500/15 text-rose-500"
            }`}
          >
            {accountStatus}
          </span>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b pb-3 ${palette.divider}`}
        >
          <span
            className={`flex items-center gap-2 text-xs sm:text-sm ${palette.muted}`}
          >
            <Calendar className="h-4 w-4 shrink-0" />
            Member since
          </span>

          <span className={`text-xs font-medium sm:text-sm ${palette.heading}`}>
            {formatDisplayDate(admin.createdAt)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-0.5">
          <span
            className={`flex items-center gap-2 text-xs sm:text-sm ${palette.muted}`}
          >
            <Clock className="h-4 w-4 shrink-0" />
            Last updated
          </span>

          <span className={`text-xs font-medium sm:text-sm ${palette.heading}`}>
            {getDaysAgoLabel(admin.updatedAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminAccountInfoCard;
