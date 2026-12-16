import type { ThemeProps } from "@/types/shared/common/common.types";
import { HelpCircle, ShieldAlert } from "lucide-react";

const AppointmentSupportCard = ({ isDark }: ThemeProps) => {
  const theme = {
    card: isDark
      ? "bg-[#111f2e] border-slate-700/70"
      : "bg-gray-50/80 border-gray-200/80",

    heading: isDark ? "text-slate-200" : "text-gray-900",
    description: isDark ? "text-slate-400" : "text-gray-600",

    divider: isDark ? "border-slate-700/70" : "border-gray-200/70",
    footer: isDark ? "text-slate-400" : "text-gray-500",
    icon: isDark ? "text-slate-500" : "text-gray-400",
  };

  return (
    <section className={`border rounded-xl p-5 space-y-3 ${theme.card}`}>
      <div
        className={`flex items-center gap-2 text-xs font-semibold ${theme.heading}`}
      >
        <HelpCircle size={15} className="text-primary" />
        Reschedule & Cancellation Policy
      </div>

      <p className={`text-xs leading-relaxed ${theme.description}`}>
        You can re-schedule or cancel upcoming appointments prior to your
        consultation window. Refunds for eligible paid bookings are credited
        back to your original payment source or wallet.
      </p>

      <div
        className={`pt-2 border-t flex items-center gap-2 text-[11px] ${theme.divider} ${theme.footer}`}
      >
        <ShieldAlert size={13} className={`shrink-0 ${theme.icon}`} />
        <span>Need help? Contact clinic helpline for urgent changes.</span>
      </div>
    </section>
  );
};

export default AppointmentSupportCard;
