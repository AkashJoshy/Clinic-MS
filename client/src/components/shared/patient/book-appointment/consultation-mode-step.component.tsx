
import {
  Video,
  Building2,
  ShieldCheck,
  MapPin,
  AlertCircle,
} from "lucide-react";

import type {
  BookingDoctorClinic,
  BookingDoctorClinicOptions,
} from "@/types/booking.types";
import type { ServiceMode } from "@/types/common";

interface ConsultationModeStepProps {
  doctorName: string;
  doctorClinic: BookingDoctorClinicOptions[];
  selectedClinic?: BookingDoctorClinic | null;
  mode: ServiceMode | null;
  onSelectMode: (mode: ServiceMode) => void;
  primaryColor?: string;
}

export const ConsultationModeStep = ({
  doctorName,
  doctorClinic,
  selectedClinic,
  mode,
  onSelectMode,
  primaryColor,
}: ConsultationModeStepProps) => {
  const hasOnlineClinic = doctorClinic.some(
    (clinic) =>
      clinic.mode === "ONLINE" || clinic.mode === "BOTH",
  );

  const hasOfflineClinic = doctorClinic.some(
    (clinic) =>
      clinic.mode === "OFFLINE" || clinic.mode === "BOTH",
  );

  const isOnlineDisabled = selectedClinic
    ? selectedClinic.mode === "OFFLINE"
    : !hasOnlineClinic;

  const isOfflineDisabled = selectedClinic
    ? selectedClinic.mode === "ONLINE"
    : !hasOfflineClinic;

  const onlineFee = selectedClinic?.consultationFee;
  const offlineFee = selectedClinic?.consultationFee;

  const clinicName = selectedClinic?.name;
  const clinicAddress = selectedClinic?.address;

  return (
    <div id="all-available-clinic-options" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            style={{
              backgroundColor: primaryColor
                ? `${primaryColor}1A`
                : undefined,
              color: primaryColor || undefined,
            }}
          >
            3
          </span>

          <h2 className="text-lg font-bold text-gray-900">
            Select Consultation Mode
          </h2>
        </div>

        <span className="text-xs font-medium text-gray-500">
          {selectedClinic
            ? `At ${selectedClinic.name}`
            : "Choose online video or clinic visit"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* ONLINE Option */}
        <div
          role="button"
          tabIndex={isOnlineDisabled ? -1 : 0}
          aria-pressed={mode === "ONLINE"}
          aria-disabled={isOnlineDisabled}
          onClick={() => {
            if (!isOnlineDisabled) onSelectMode("ONLINE");
          }}
          onKeyDown={(e) => {
            if (
              !isOnlineDisabled &&
              (e.key === "Enter" || e.key === " ")
            ) {
              e.preventDefault();
              onSelectMode("ONLINE");
            }
          }}
          className={`relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
            isOnlineDisabled
              ? "border-gray-200 bg-gray-50/70 opacity-60 cursor-not-allowed"
              : mode === "ONLINE"
                ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20 cursor-pointer"
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm cursor-pointer"
          }`}
          style={{
            borderColor:
              !isOnlineDisabled && mode === "ONLINE"
                ? primaryColor || undefined
                : undefined,
          }}
        >
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
              isOnlineDisabled
                ? "bg-gray-100 text-gray-400"
                : mode === "ONLINE"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-gray-100 text-gray-600"
            }`}
            style={{
              backgroundColor:
                !isOnlineDisabled && mode === "ONLINE"
                  ? primaryColor || undefined
                  : undefined,
            }}
          >
            <Video size={24} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">
                Online Video Consultation
              </span>

              {!isOnlineDisabled && (
                <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  ₹{onlineFee ?? "N/A"}
                </span>
              )}
            </div>

            {isOnlineDisabled ? (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-700">
                <AlertCircle size={13} className="shrink-0" />
                <span>
                  Not offered at selected clinic location
                </span>
              </div>
            ) : (
              <>
                <p className="mt-1 text-xs text-gray-500 leading-normal">
                  Connect with {doctorName} via high-definition secure
                  audio/video link from home.
                </p>

                <div className="mt-2.5 flex items-center gap-2 text-[11px] text-gray-400">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  <span>Instant digital prescription included</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* OFFLINE Option */}
        <div
          role="button"
          tabIndex={isOfflineDisabled ? -1 : 0}
          aria-pressed={mode === "OFFLINE"}
          aria-disabled={isOfflineDisabled}
          onClick={() => {
            if (!isOfflineDisabled) onSelectMode("OFFLINE");
          }}
          onKeyDown={(e) => {
            if (
              !isOfflineDisabled &&
              (e.key === "Enter" || e.key === " ")
            ) {
              e.preventDefault();
              onSelectMode("OFFLINE");
            }
          }}
          className={`relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
            isOfflineDisabled
              ? "border-gray-200 bg-gray-50/70 opacity-60 cursor-not-allowed"
              : mode === "OFFLINE"
                ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20 cursor-pointer"
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm cursor-pointer"
          }`}
          style={{
            borderColor:
              !isOfflineDisabled && mode === "OFFLINE"
                ? primaryColor || undefined
                : undefined,
          }}
        >
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
              isOfflineDisabled
                ? "bg-gray-100 text-gray-400"
                : mode === "OFFLINE"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-gray-100 text-gray-600"
            }`}
            style={{
              backgroundColor:
                !isOfflineDisabled && mode === "OFFLINE"
                  ? primaryColor || undefined
                  : undefined,
            }}
          >
            <Building2 size={24} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">
                In-Clinic Visit
              </span>

              {!isOfflineDisabled && (
                <span className="rounded-lg bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700">
                  ₹{offlineFee ?? "N/A"}
                </span>
              )}
            </div>

            {isOfflineDisabled ? (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-700">
                <AlertCircle size={13} className="shrink-0" />
                <span>
                  Not offered at selected clinic location
                </span>
              </div>
            ) : (
              <>
                <p className="mt-1 text-xs text-gray-500 leading-normal">
                  Physical appointment
                  {clinicName ? ` at ${clinicName}` : ""}
                  {clinicAddress ? `, ${clinicAddress}` : ""}.
                </p>

                <div className="mt-2.5 flex items-center gap-2 text-[11px] text-gray-400">
                  <MapPin size={12} className="text-teal-600" />
                  <span>
                    Physical examination & priority clinic entry
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {!mode && (
        <div className="mt-3 rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-2.5 text-center text-xs text-gray-500">
          👆 Please choose a consultation mode to view available dates and time
          slots.
        </div>
      )}
    </div>
  );
};
