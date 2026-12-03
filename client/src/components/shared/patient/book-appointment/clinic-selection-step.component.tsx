import { Building2, Video, MapPin, Check, Clock, Stethoscope } from "lucide-react";
import type { BookingDoctor, BookingDoctorClinic } from "@/types/booking.types";

interface ClinicSelectionStepProps {
  doctor: BookingDoctor;
  selectedClinicId: string | null;
  onSelectClinic: (clinicId: string) => void;
  primaryColor?: string;
}

export const ClinicSelectionStep = ({
  doctor,
  selectedClinicId,
  onSelectClinic,
  primaryColor,
}: ClinicSelectionStepProps) => {
  const clinics = doctor.clinics || [];
  const selectedClinic = clinics.find((c) => c.id === selectedClinicId) || null;

  return (
    <div id="all-available-clinics-section" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            style={{
              backgroundColor: primaryColor ? `${primaryColor}1A` : undefined,
              color: primaryColor || undefined,
            }}
          >
            2
          </span>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Select Clinic Location
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
            <Building2 size={12} className="text-gray-500" />
            <span>
              {clinics.length} {clinics.length === 1 ? "Clinic" : "Clinics"} Available
            </span>
          </span>
        </div>
      </div>

      <p className="mb-4 text-xs text-gray-500">
        Dr. {doctor.name.replace(/^Dr\.\s*/i, "")} practices under the following{" "}
        {clinics.length === 1 ? "clinic" : "clinics"}. Select where you would like
        to book your consultation.
      </p>

      {clinics.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 p-6 text-center text-xs text-gray-500">
          No clinic locations found for this specialist.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {clinics.map((clinic) => {
            const isSelected = clinic.id === selectedClinicId;
            return (
              <div
                key={clinic.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => onSelectClinic(clinic.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onSelectClinic(clinic.id);
                  }
                }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }`}
                style={{
                  borderColor: isSelected ? primaryColor || undefined : undefined,
                }}
              >
                {isSelected && (
                  <div
                    className="absolute -top-2.5 right-3 flex size-5 items-center justify-center rounded-full bg-primary text-white shadow-sm"
                    style={{ backgroundColor: primaryColor || undefined }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                )}

                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-gray-100 text-gray-600 group-hover:bg-primary/10 group-hover:text-primary"
                      }`}
                      style={{
                        backgroundColor: isSelected
                          ? primaryColor || undefined
                          : undefined,
                      }}
                    >
                      <Building2 size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-gray-900 group-hover:text-primary">
                        {clinic.name}
                      </h3>

                      {/* Type Badge */}
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {clinic.mode === "ONLINE" && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                            <Video size={10} /> Online Consultation
                          </span>
                        )}
                        {clinic.mode === "OFFLINE" && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
                            <Building2 size={10} /> In-Clinic Visit
                          </span>
                        )}
                        {clinic.mode === "BOTH" && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-purple-50 px-2 py-0.5 text-[10px] font-semibold text-purple-700">
                            <Stethoscope size={10} /> Online & In-Clinic
                          </span>
                        )}

                        {clinic.isActive !== false && (
                          <span className="inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                            Active
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Address & Meta */}
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin size={12} className="shrink-0 text-gray-400" />
                      <span className="truncate">
                        {clinic.address || doctor.location}
                      </span>
                    </div>
                    {clinic.timeZone && (
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                        <Clock size={11} className="shrink-0" />
                        <span>TZ: {clinic.timeZone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer: Fee */}
                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 text-xs">
                  <span className="text-gray-500">Consultation Fee</span>
                  <span
                    className="font-bold text-primary text-sm"
                    style={{ color: primaryColor || undefined }}
                  >
                    ₹{clinic.consultationFee}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedClinic ? (
        <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs text-gray-600 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 size={14} className="text-primary shrink-0" />
            <span className="font-semibold text-gray-800">
              Selected: {selectedClinic.name}
            </span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-500">
              {selectedClinic.address || doctor.location}
            </span>
          </div>
          <span className="font-bold text-primary">
            ₹{selectedClinic.consultationFee}
          </span>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-3 text-center text-xs text-gray-500">
          👆 Please select a clinic location above to proceed with choosing consultation mode.
        </div>
      )}
    </div>
  );
};
