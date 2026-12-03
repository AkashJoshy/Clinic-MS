import { COMMON_VISIT_REASONS } from "@/types/booking.types";

interface ConsultationDetailsStepProps {
  visitReason: string;
  patientNotes: string;
  onSelectReason: (reason: string) => void;
  onChangeNotes: (notes: string) => void;
  primaryColor?: string;
}

export const ConsultationDetailsStep = ({
  visitReason,
  patientNotes,
  onSelectReason,
  onChangeNotes,
  primaryColor,
}: ConsultationDetailsStepProps) => {
  return (
    <div id="appointment-consulation-details" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <span
          className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
          style={{
            backgroundColor: primaryColor ? `${primaryColor}1A` : undefined,
            color: primaryColor || undefined,
          }}
        >
          5
        </span>
        <h2 className="text-lg font-bold text-gray-900">
          Consultation Details (Optional)
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-gray-700">
            Reason for Consultation
          </label>
          <div className="flex flex-wrap gap-2">
            {COMMON_VISIT_REASONS.map((reason) => (
              <button
                key={reason}
                type="button"
                onClick={() => onSelectReason(reason)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  visitReason === reason
                    ? "border-primary/40 bg-primary/10 text-primary font-semibold"
                    : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
                style={{
                  color: visitReason === reason ? primaryColor || undefined : undefined,
                  borderColor:
                    visitReason === reason ? primaryColor || undefined : undefined,
                }}
              >
                {reason}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-gray-700">
            Symptoms or Additional Notes for Doctor
          </label>
          <textarea
            rows={2}
            value={patientNotes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder="Briefly describe symptoms, ongoing medications, or specific questions..."
            className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  );
};
