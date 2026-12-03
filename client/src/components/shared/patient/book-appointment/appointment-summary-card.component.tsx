import {
  ShieldCheck,
  Video,
  Building2,
  Ticket,
  Timer,
  CreditCard,
  ArrowRight,
  RefreshCw,
  Info,
  XCircle,
} from "lucide-react";

import type {
  BookingDoctor,
  BookingDoctorClinic,
  UpcomingBookingDate,
} from "@/types/booking.types";

import type { ReservedTokenData } from "@/types/patient";
import type { ServiceMode } from "@/types/common";

interface AppointmentSummaryCardProps {
  doctor: BookingDoctor | null;
  selectedClinic?: BookingDoctorClinic | null;
  consultationMode: ServiceMode | null;
  selectedDate: string | null;
  visitReason: string;
  upcomingDates: UpcomingBookingDate[];
  consultationFee: number;
  totalPayableFee: number;
  reservedToken: ReservedTokenData | null;
  isTokenExpired: boolean;
  countdownSeconds: number;
  isReservingToken: boolean;
  isCreatingOrder: boolean;
  isVerifyingPayment: boolean;
  onReserveToken: () => void;
  onProceedToPayment: () => void;
  onCancelReservation: () => void;
  primaryColor?: string;
}

export const AppointmentSummaryCard = ({
  doctor,
  selectedClinic,
  consultationMode,
  selectedDate,
  visitReason,
  upcomingDates,
  consultationFee,
  totalPayableFee,
  reservedToken,
  isTokenExpired,
  countdownSeconds,
  isReservingToken,
  isCreatingOrder,
  isVerifyingPayment,
  onReserveToken,
  onProceedToPayment,
  onCancelReservation,
  primaryColor,
}: AppointmentSummaryCardProps) => {
  const selectedDateObject = selectedDate
    ? upcomingDates.find((d) => d.dateStr === selectedDate)
    : null;

  const isReadyToReserve = Boolean(
    doctor && selectedClinic && consultationMode && selectedDate,
  );

  const reservationFee = reservedToken?.fee ?? totalPayableFee;

  const expirySeconds = reservedToken?.expirySeconds ?? 600;

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.ceil(seconds / 60);

    return `${minutes} minute${minutes !== 1 ? "s" : ""}`;
  };

  return (
    <div className="sticky top-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h3 className="text-base font-bold text-gray-900">
          Appointment Summary
        </h3>

        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          <ShieldCheck size={13} />
          Verified Provider
        </span>
      </div>

      {/* Selected Doctor Summary */}
      {doctor ? (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/80 p-3.5">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="size-13 rounded-xl object-cover ring-1 ring-gray-200"
          />

          <div className="min-w-0 flex-1">
            <h4 className="truncate text-sm font-bold text-gray-900">
              {doctor.name}
            </h4>

            <p className="text-xs text-gray-500">{doctor.specialization}</p>

            <p className="mt-0.5 truncate text-[11px] text-gray-400">
              {doctor.hospital}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-gray-200 p-4 text-center text-xs text-gray-400">
          No doctor selected yet
        </div>
      )}

      {/* Summary Parameters */}
      <div className="mt-4 space-y-3 rounded-2xl border border-gray-100 p-4 text-xs">
        {/* Clinic */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Clinic:</span>

          <span
            className="flex max-w-[170px] items-center gap-1 truncate font-semibold text-gray-800"
            title={selectedClinic?.name}
          >
            {selectedClinic ? (
              <>
                <Building2 size={13} className="shrink-0 text-primary" />
                <span className="truncate">{selectedClinic.name}</span>
              </>
            ) : (
              <span className="font-normal text-gray-400">Not chosen</span>
            )}
          </span>
        </div>

        {/* Consultation Mode */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Mode:</span>

          <span className="flex items-center gap-1 font-semibold text-gray-800">
            {consultationMode === "ONLINE" ? (
              <>
                <Video size={13} className="text-emerald-600" />
                Online Video
              </>
            ) : consultationMode === "OFFLINE" ? (
              <>
                <Building2 size={13} className="text-teal-600" />
                In-Clinic Visit
              </>
            ) : (
              <span className="font-normal text-gray-400">Not chosen</span>
            )}
          </span>
        </div>

        {/* Date */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Date:</span>

          <span className="font-semibold text-gray-800">
            {selectedDateObject?.formattedFull ?? selectedDate ?? (
              <span className="font-normal text-gray-400">Not chosen</span>
            )}
          </span>
        </div>

        {/* Reason */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Reason:</span>

          <span className="max-w-[170px] truncate font-semibold text-gray-800">
            {visitReason || "Not specified"}
          </span>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-xs">
        <div className="flex items-center justify-between text-gray-600">
          <span>
            Consultation Fee {consultationMode ? `(${consultationMode})` : ""}
          </span>

          <span className="font-medium text-gray-900">
            {consultationFee > 0 ? `₹${consultationFee}` : "—"}
          </span>
        </div>

        <div className="flex items-center justify-between text-gray-600">
          <span>Platform Booking Fee</span>

          <span className="font-medium text-emerald-600">Free</span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-2 text-sm font-bold text-gray-900">
          <span>Total Amount</span>

          <span
            className="text-lg text-primary"
            style={{ color: primaryColor || undefined }}
          >
            {totalPayableFee > 0 ? `₹${totalPayableFee}` : "—"}
          </span>
        </div>
      </div>

      {/* TOKEN RESERVATION & PAYMENT STATE */}
      <div className="mt-6">
        {reservedToken?.tokenNumber != null && !isTokenExpired ? (
          /* Active Token Reservation */
          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Ticket className="size-5 text-emerald-600" />

                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    Token Reserved
                  </span>
                </div>

                <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white shadow-xs">
                  Active
                </span>
              </div>

              {/* Token Number & Countdown */}
              <div className="mt-3 flex items-baseline justify-between">
                <div className="text-2xl font-black tracking-tight text-emerald-950">
                  #{reservedToken?.tokenNumber ?? "—"}
                </div>

                <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-emerald-800">
                  <Timer size={16} className="animate-pulse text-emerald-600" />

                  <span>{formatTimer(countdownSeconds)}</span>
                </div>
              </div>

              <div className="mt-2 text-[11px] text-emerald-700">
                Complete payment within {formatDuration(expirySeconds)} to
                guarantee your token.
              </div>

              {/* Countdown Progress */}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200">
                <div
                  className="h-full bg-emerald-600 transition-all duration-1000 ease-linear"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(
                        0,
                        (countdownSeconds / (expirySeconds || 600)) * 100,
                      ),
                    )}%`,
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToPayment}
              disabled={isCreatingOrder || isVerifyingPayment}
              className="group relative flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: primaryColor || undefined }}
            >
              {isCreatingOrder || isVerifyingPayment ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <CreditCard size={18} />

                  <span>Proceed to Payment • ₹{reservationFee}</span>

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

            {/* Cancel Reservation */}
            <div className="flex items-center justify-between text-[11px] text-gray-400">
              <span>Secured via Razorpay</span>

              <button
                type="button"
                onClick={onCancelReservation}
                disabled={isCreatingOrder || isVerifyingPayment}
                className="text-gray-500 underline hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel Reservation
              </button>
            </div>
          </div>
        ) : isTokenExpired ? (
          /* Expired Reservation */
          <div className="space-y-3">
            <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 text-xs text-red-800">
              <div className="flex items-center gap-2 font-bold text-red-900">
                <XCircle size={16} className="text-red-600" />

                <span>Reservation Expired</span>
              </div>

              <p className="mt-1 text-red-700">
                Your reservation window has expired. Token #
                {reservedToken?.tokenNumber ?? "—"} is no longer reserved.
              </p>
            </div>

            <button
              type="button"
              onClick={onReserveToken}
              disabled={isReservingToken || !isReadyToReserve}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: primaryColor || undefined }}
            >
              {isReservingToken ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Reserving New Token...</span>
                </>
              ) : (
                <>
                  <RefreshCw size={18} />
                  <span>Reserve New Token</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Initial Reservation */
          <div className="space-y-3">
            <button
              type="button"
              onClick={onReserveToken}
              disabled={isReservingToken || !isReadyToReserve}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: primaryColor || undefined }}
            >
              {isReservingToken ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Reserving Token...</span>
                </>
              ) : (
                <>
                  <Ticket size={18} />
                  <span>Reserve Token</span>

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

            <div className="flex items-start gap-2 rounded-xl bg-gray-50 p-2.5 text-[11px] text-gray-500">
              <Info size={14} className="mt-0.5 shrink-0 text-gray-400" />

              <span>
                {isReadyToReserve
                  ? "Reserving a token holds your token exclusively for a limited time before payment."
                  : "Select a doctor, clinic, consultation mode and date to enable token reservation."}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
