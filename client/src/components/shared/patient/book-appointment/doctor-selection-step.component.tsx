import { Star, MapPin, Check, Stethoscope, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { BookingDoctor } from "@/types/booking.types";

interface DoctorSelectionStepProps {
  doctors: BookingDoctor[];
  selectedDoctorId: string | null;
  onSelectDoctor: (doctorId: string) => void;
  isLoading?: boolean;
  primaryColor?: string;
  isSingleDoctorView?: boolean;
  onClearDoctor?: () => void;
}

export const DoctorSelectionStep = ({
  doctors,
  selectedDoctorId,
  onSelectDoctor,
  isLoading,
  primaryColor,
  isSingleDoctorView,
  onClearDoctor,
}: DoctorSelectionStepProps) => {
  const selectedDoctor = selectedDoctorId
    ? doctors.find((d) => d.id === selectedDoctorId) || null
    : null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            style={{
              backgroundColor: primaryColor ? `${primaryColor}1A` : undefined,
              color: primaryColor || undefined,
            }}
          >
            1
          </span>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {isSingleDoctorView ? "Selected Doctor" : "Select Doctor"}
            </h2>
          </div>
        </div>

        {/* Option to re-navigate to Doctor Search Page */}
        <div className="flex items-center gap-2">
          {isSingleDoctorView && onClearDoctor && (
            <button
              type="button"
              onClick={onClearDoctor}
              className="text-xs font-medium text-gray-500 hover:text-gray-800 underline"
            >
              Choose different doctor
            </button>
          )}

          <Link
            to="/patient/find-doctors"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-100 hover:text-primary"
          >
            <Search size={13} className="text-gray-500" />
            <span>Search All Doctors</span>
            <ArrowRight size={12} className="text-gray-400" />
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-gray-100 bg-gray-50/70 p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="size-14 rounded-2xl bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-gray-200" />
                  <div className="h-3 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
              <div className="h-3 w-full rounded bg-gray-200" />
              <div className="h-8 w-full rounded bg-gray-200" />
            </div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-500">
          <p className="font-medium text-gray-800">No doctors found</p>
          <p className="mt-1 text-xs text-gray-400">
            Please search our doctor directory to find an available specialist.
          </p>
          <Link
            to="/patient/find-doctors"
            className="mt-3 inline-flex items-center gap-1 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
            style={{ backgroundColor: primaryColor || undefined }}
          >
            <Search size={13} />
            Search Doctors
          </Link>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 ${
            isSingleDoctorView ? "sm:grid-cols-1" : "sm:grid-cols-2 md:grid-cols-3"
          }`}
        >
          {doctors.map((doc) => {
            const isSelected = doc.id === selectedDoctorId;
            return (
              <div
                key={doc.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => onSelectDoctor(doc.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onSelectDoctor(doc.id);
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

                <div>
                  <div className="flex items-start gap-3">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="size-14 rounded-2xl object-cover shadow-sm ring-1 ring-gray-100"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-gray-900 group-hover:text-primary">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-medium text-gray-500 truncate">
                        {doc.department}
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-gray-800">
                          {doc.rating}
                        </span>
                        <span className="text-gray-400">({doc.reviewCount})</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1 text-xs text-gray-600">
                    <div className="flex items-center gap-1.5 truncate text-gray-500">
                      <MapPin size={12} className="shrink-0" />
                      <span className="truncate">{doc.location}</span>
                    </div>
                    <div className="text-[11px] font-medium text-gray-400">
                      {doc.experience} years clinical experience
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-3 flex items-center justify-between text-xs">
                  <span className="text-gray-500">Starts from:</span>
                  <span
                    className="font-bold text-primary"
                    style={{ color: primaryColor || undefined }}
                  >
                    ₹{doc.onlineFee}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedDoctor && !isLoading ? (
        <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 text-xs text-gray-600">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <Stethoscope size={14} className="text-primary" />
            <span>{selectedDoctor.specialization}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-500">{selectedDoctor.qualification}</span>
          </div>
          <p className="mt-1 text-gray-500 leading-relaxed">
            {selectedDoctor.about}
          </p>
        </div>
      ) : !isLoading && doctors.length > 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-3 text-center text-xs text-gray-500">
          👆 Please select a doctor above to proceed with choosing consultation mode.
        </div>
      ) : null}
    </div>
  );
};
