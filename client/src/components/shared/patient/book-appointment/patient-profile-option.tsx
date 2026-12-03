
import { Check, UserRound } from "lucide-react";
import { calculateAge } from "@/helpers/patient/profile.helper";
import type { PatientProfile } from "@/types/patient";

interface PatientProfileOptionProps {
  profile: PatientProfile;
  isSelected: boolean;
  isActiveProfile: boolean;
  primaryColor?: string;
  onSelect: (patientId: string) => void;
}

export const PatientProfileOption = ({
  profile,
  isSelected,
  isActiveProfile,
  primaryColor,
  onSelect,
}: PatientProfileOptionProps) => {
  const patient = profile.patient;
  const patientId = patient?.id;

  if (!patient || !patientId) return null;

  const age = calculateAge(patient.dateOfBirth);

  return (
    <button
      type="button"
      onClick={() => onSelect(patientId)}
      aria-pressed={isSelected}
      className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
        isSelected ? "bg-primary/5" : "hover:bg-gray-50"
      }`}
      style={{
        backgroundColor:
          isSelected && primaryColor ? `${primaryColor}0D` : undefined,
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        {patient.imageUrl?.url ? (
          <img
            src={patient.imageUrl.url}
            alt={patient.displayName}
            className="size-9 shrink-0 rounded-lg object-cover ring-1 ring-gray-200"
          />
        ) : (
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
              isSelected
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600"
            }`}
            style={{
              backgroundColor: isSelected ? primaryColor || undefined : undefined,
            }}
          >
            <UserRound size={16} />
          </div>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="truncate text-xs font-bold text-gray-900">
              {patient.displayName}
            </span>

            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold capitalize text-blue-700">
              {patient.relation?.toLowerCase() || "self"}
            </span>

            {isActiveProfile && (
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                Current
              </span>
            )}
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-gray-500">
            {patient.gender && (
              <span className="capitalize">
                {patient.gender.toLowerCase()}
              </span>
            )}

            {age !== null && (
              <>
                <span className="text-gray-300">•</span>
                <span>{age} yrs</span>
              </>
            )}

            {patient.medicalInformation?.bloodGroup && (
              <>
                <span className="text-gray-300">•</span>
                <span className="font-medium text-rose-600">
                  {patient.medicalInformation.bloodGroup}
                </span>
              </>
            )}

            {patient.patientNumber && (
              <>
                <span className="text-gray-300">•</span>
                <span className="font-mono text-[10px] text-gray-400">
                  #{patient.patientNumber}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {isSelected && (
        <span
          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-white"
          style={{ backgroundColor: primaryColor || undefined }}
        >
          <Check size={12} strokeWidth={3} />
        </span>
      )}
    </button>
  );
};
