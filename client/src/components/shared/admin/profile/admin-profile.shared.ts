import type React from "react";
import toast from "react-hot-toast";
import { getContrastTextColor } from "@/helpers/color-palette.helper";
import type { AdminAddressState, ThemePalette } from "@/types/admin/profile.types";

export const emptyAdminAddress: AdminAddressState = {
  addressLine: "",
  country: "",
  state: "",
  city: "",
  pincode: "",
};

export const formatDisplayDate = (value?: Date | string | null): string => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const getDaysAgoLabel = (value?: Date | string | null): string => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";

  const diffDays = Math.floor(
    (Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
};

export const getInitials = (name?: string): string => {
  if (!name) return "AD";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const showNoChangesToast = () => {
  toast("No changes were made", {
    style: {
      background: "#eff6ff",
      color: "#1e40af",
      border: "1px solid #bfdbfe",
    },
  });
};

export const getAdminProfileTheme = (
  isDark: boolean,
  primaryColor: string,
): ThemePalette => ({
  pageBg: isDark
    ? "border-white/10 bg-white/[0.02]"
    : "border-slate-200 bg-white",
  cardBg: isDark
    ? "border border-white/10 bg-[#0d1a27] shadow-lg shadow-black/20"
    : "border border-slate-200/80 bg-white shadow-lg shadow-slate-200/60",
  subCardBg: isDark
    ? "border border-white/8 bg-[#101f2e]"
    : "border border-slate-200/80 bg-slate-50/70",
  heading: isDark ? "text-white" : "text-slate-900",
  muted: isDark ? "text-[#8b9ab0]" : "text-slate-500",
  divider: isDark ? "border-white/10" : "border-slate-200",
  input:
    "w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color)]/20 " +
    (isDark
      ? "bg-[#101f2e] text-white placeholder:text-[#5b6b80] border-white/10"
      : "bg-white text-slate-900 placeholder:text-slate-400 border-slate-300"),
  disabledInput:
    "w-full rounded-xl border px-3.5 py-2.5 text-sm cursor-not-allowed " +
    (isDark
      ? "bg-[#091420] text-[#8b9ab0] border-white/8"
      : "bg-slate-100 text-slate-500 border-slate-200"),
  label: `mb-1.5 block text-xs font-medium ${
    isDark ? "text-[#8b9ab0]" : "text-slate-600"
  }`,
  primaryTint: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
  primaryBorder: `color-mix(in srgb, ${primaryColor} 28%, transparent)`,
  buttonText: getContrastTextColor(primaryColor),
  primaryCssVar: {
    "--primary-color": primaryColor,
  } as React.CSSProperties,
});
