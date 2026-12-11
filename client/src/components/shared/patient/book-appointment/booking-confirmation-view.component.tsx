import {
  CheckCircle2,
  Sparkles,
  Video,
  Building2,
  MapPin,
  RefreshCw,
  ArrowRight,
  Clock,
  Info,
} from "lucide-react";
import type { AppointmentConfirmationData } from "@/types/patient";
import type { BookingDoctor } from "@/types/booking.types";
import { useEffect, useLayoutEffect, useRef } from "react";
import { getContrastTextColor } from "@/helpers/color-palette.helper";

interface BookingConfirmationViewProps {
  confirmation: AppointmentConfirmationData;
  doctor: BookingDoctor;
  onBookAnother: () => void;
  onGoToMyBookings: () => void;
  primaryColor?: string;
}

export const BookingConfirmationView = ({
  confirmation,
  doctor,
  onBookAnother,
  onGoToMyBookings,
  primaryColor,
}: BookingConfirmationViewProps) => {
  const confirmationRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    confirmationRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const isConfirmed = confirmation.status === "CONFIRMED";

  return (
    <div
      id="confirmation-appt-section"
      ref={confirmationRef}
      className="relative z-[100] mx-auto max-w-3xl overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl"
    >
      <div
        className={`p-8 text-white ${
          isConfirmed
            ? "bg-gradient-to-r from-primary-600 to-primary-900"
            : "bg-gradient-to-r from-amber-500 to-orange-600"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
            {isConfirmed ? (
              <CheckCircle2 size={34} className="text-white" />
            ) : (
              <Clock size={34} className="text-white" />
            )}
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold tracking-wide uppercase">
              {isConfirmed ? (
                <>
                  <Sparkles size={13} />
                  Confirmed Booking
                </>
              ) : (
                <>
                  <Clock size={13} />
                  Awaiting Doctor Confirmation
                </>
              )}
            </div>

            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              {isConfirmed
                ? "Appointment Successfully Confirmed!"
                : "Booking Request Submitted!"}
            </h2>

            <p className="text-sm text-white/90">
              {isConfirmed
                ? `Your appointment has been confirmed with reserved token #${confirmation.tokenNumber}.`
                : `Your booking request has been sent to the doctor. Your token #${confirmation.tokenNumber} is reserved pending approval.`}
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Appointment Details */}
        <div className="mb-8 grid gap-4 rounded-2xl border border-gray-100 bg-gray-50/80 p-6 sm:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Reserved Token
            </span>

            <div className="mt-1 flex items-center gap-2">
              <span className="text-2xl font-black text-gray-900">
                {confirmation.tokenNumber}
              </span>

              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                  isConfirmed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {isConfirmed ? (
                  <>
                    <CheckCircle2 size={12} />
                    Confirmed
                  </>
                ) : (
                  <>
                    <Clock size={12} />
                    Pending Approval
                  </>
                )}
              </span>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Consultation Mode
            </span>

            <div className="mt-1 flex items-center gap-2 text-base font-semibold text-gray-900">
              {confirmation.mode === "ONLINE" ? (
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <Video size={18} />
                  Online Video Consultation
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-teal-700">
                  <Building2 size={18} />
                  In-Clinic Visit
                </span>
              )}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Doctor & Clinic
            </span>

            <div className="mt-1 text-base font-bold text-gray-900">
              {confirmation.doctorName}
            </div>

            <div className="text-xs text-gray-500">
              {confirmation.specialization}
            </div>

            {confirmation.clinicName && (
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-800">
                <Building2 size={12} className="text-emerald-600" />
                <span>{confirmation.clinicName}</span>
              </div>
            )}
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Date
            </span>

            <div className="mt-1 text-base font-bold text-gray-900">
              {confirmation.date}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Amount Paid
            </span>

            <div className="mt-1 text-xl font-bold text-emerald-700">
              ₹{confirmation.fee}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Transaction Reference
            </span>

            <div className="mt-1 font-mono text-xs text-gray-700">
              {confirmation.paymentId}
            </div>
          </div>
        </div>

        {/* Status Instructions */}
        {!isConfirmed ? (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-900">
            <Info className="mt-0.5 size-5 shrink-0 text-amber-600" />

            <div>
              <strong className="font-semibold">
                Waiting for Doctor Approval:
              </strong>

              <p className="mt-0.5 text-xs text-amber-800">
                Your appointment request has been successfully submitted. The
                doctor needs to review and confirm your booking. You can track
                the appointment status under My Bookings. You will be notified
                once the doctor responds.
              </p>
            </div>
          </div>
        ) : confirmation.mode === "ONLINE" ? (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/60 p-4 text-sm text-blue-900">
            <Video className="mt-0.5 size-5 shrink-0 text-blue-600" />

            <div>
              <strong className="font-semibold">
                Online Meeting Instructions:
              </strong>

              <p className="mt-0.5 text-xs text-blue-800">
                Your consultation time will be estimated based on the doctor's
                appointment schedule. The video consultation link will become
                active 15 minutes before your estimated consultation time.
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4 text-sm text-teal-900">
            <MapPin className="mt-0.5 size-5 shrink-0 text-teal-600" />

            <div>
              <strong className="font-semibold">
                Clinic Check-in Instructions:
              </strong>

              <p className="mt-0.5 text-xs text-teal-800">
                Please show your token number{" "}
                <span className="font-bold">{confirmation.tokenNumber}</span> at{" "}
                {confirmation.clinicName || doctor.hospital} reception upon
                arrival.
              </p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onBookAnother}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Book Another Appointment
          </button>

          <button
            type="button"
            onClick={onGoToMyBookings}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90"
            style={{
              backgroundColor: primaryColor || undefined,
              color: getContrastTextColor(primaryColor ?? "00000"),
            }}
          >
            Go to My Bookings
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
