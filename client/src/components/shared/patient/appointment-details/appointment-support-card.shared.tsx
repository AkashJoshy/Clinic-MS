import { HelpCircle, ShieldAlert } from "lucide-react";

const AppointmentSupportCard = () => {
  return (
    <section className="bg-gray-50/80 border border-gray-200/80 rounded-xl p-5 space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-900">
        <HelpCircle size={15} className="text-primary" />
        Reschedule & Cancellation Policy
      </div>

      <p className="text-xs text-gray-600 leading-relaxed">
        You can re-schedule or cancel upcoming appointments prior to your
        consultation window. Refunds for eligible paid bookings are credited
        back to your original payment source or wallet.
      </p>

      <div className="pt-2 border-t border-gray-200/70 flex items-center gap-2 text-[11px] text-gray-500">
        <ShieldAlert size={13} className="text-gray-400 shrink-0" />
        <span>Need help? Contact clinic helpline for urgent changes.</span>
      </div>
    </section>
  );
};

export default AppointmentSupportCard;
