import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  ExternalLink,
  Phone,
  Star,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getInitials } from "./appointment-details.utils";
import type { AppointmentDoctorClinicCardComponentProps } from "@/types/doctor-appointment.types";

const AppointmentDoctorClinicCard = ({
  appointment,
  isDark,
}: AppointmentDoctorClinicCardComponentProps) => {
  const navigate = useNavigate();

  const theme = {
    card: isDark
      ? "border-slate-700/70 bg-[#111f2e]"
      : "border-gray-200/80 bg-white",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    heading: isDark ? "text-slate-100" : "text-gray-900",
    muted: isDark ? "text-slate-400" : "text-gray-500",
    secondary: isDark ? "text-slate-300" : "text-gray-700",
    provider: isDark ? "text-slate-500" : "text-gray-400",

    rating: isDark ? "text-slate-200" : "text-gray-700",
    ratingCount: isDark ? "text-slate-500" : "text-gray-400",

    clinic: isDark
      ? "border-slate-700/70 bg-slate-800/40"
      : "border-gray-100 bg-gray-50/70",

    clinicTitle: isDark ? "text-slate-200" : "text-gray-800",
    clinicPhone: isDark ? "text-slate-300" : "text-gray-700",

    profileButton: isDark
      ? "border-slate-600 bg-slate-800/60 text-slate-200 hover:bg-slate-700 hover:text-white"
      : "border-gray-200 text-gray-700 hover:bg-gray-50",
  };

  return (
    <section
      className={`w-full min-w-0 rounded-xl border p-4 shadow-xs space-y-4 sm:p-5 lg:p-6 ${theme.card}`}
    >
      <div
        className={`flex items-center justify-between gap-2 border-b pb-3 ${theme.divider}`}
      >
        <h2 className={`text-sm font-semibold ${theme.heading}`}>
          Doctor & Clinic
        </h2>

        <span
          className={`shrink-0 text-[10px] font-medium uppercase tracking-wider sm:text-[11px] ${theme.provider}`}
        >
          Provider
        </span>
      </div>

      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
        {appointment.doctorProfilePicture ? (
          <img
            src={appointment.doctorProfilePicture}
            alt={appointment.doctorName ?? "Doctor"}
            className={`h-14 w-14 shrink-0 rounded-xl border object-cover object-top sm:h-16 sm:w-16 ${
              isDark
                ? "border-slate-700 bg-slate-800"
                : "border-gray-100 bg-gray-100"
            }`}
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-base font-semibold text-primary sm:h-16 sm:w-16">
            {getInitials(appointment.doctorName)}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex min-w-0 items-start gap-1.5">
            <h3
              className={`min-w-0 break-words text-sm font-semibold sm:text-base ${theme.heading}`}
            >
              {appointment.doctorName ?? "Assigned Specialist"}
            </h3>

            <BadgeCheck size={14} className="mt-0.5 shrink-0 text-primary" />
          </div>

          {appointment.doctorSpecialization && (
            <div>
              <span className="inline-flex max-w-full items-center gap-1 rounded-md bg-primary/8 px-2 py-1 text-[11px] font-medium text-primary sm:text-xs">
                <Stethoscope size={11} className="shrink-0" />

                <span className="break-words">
                  {appointment.doctorSpecialization}
                </span>
              </span>
            </div>
          )}

          <div
            className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-0.5 text-xs ${theme.muted}`}
          >
            {appointment.doctorAverageRating !== undefined && (
              <span
                className={`inline-flex items-center gap-1 font-medium ${theme.rating}`}
              >
                <Star
                  size={12}
                  className="shrink-0 fill-amber-400 text-amber-400"
                />

                {appointment.doctorAverageRating}

                {appointment.doctorTotalReviews !== undefined && (
                  <span className={`font-normal ${theme.ratingCount}`}>
                    ({appointment.doctorTotalReviews} reviews)
                  </span>
                )}
              </span>
            )}

            {appointment.doctorExperienceYears !== undefined && (
              <span className="inline-flex items-center gap-1">
                <CalendarCheck
                  size={12}
                  className={`shrink-0 ${theme.provider}`}
                />
                {appointment.doctorExperienceYears} yrs exp.
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        className={`min-w-0 space-y-2 rounded-lg border p-3 sm:p-3.5 ${theme.clinic}`}
      >
        <div
          className={`flex min-w-0 items-start gap-2 text-xs font-semibold sm:text-sm ${theme.clinicTitle}`}
        >
          <Building2 size={14} className="mt-0.5 shrink-0 text-primary" />

          <span className="min-w-0 break-words">
            {appointment.clinicName ?? "Clinic Information"}
          </span>
        </div>

        {appointment.clinicAbout && (
          <p
            className={`line-clamp-3 break-words text-xs leading-relaxed ${theme.muted}`}
          >
            {appointment.clinicAbout}
          </p>
        )}

        {appointment.clinicAltPhone && (
          <div
            className={`flex flex-wrap items-center gap-1.5 pt-0.5 text-xs ${theme.muted}`}
          >
            <Phone size={12} className={`shrink-0 ${theme.provider}`} />

            <span className={theme.muted}>Helpline:</span>

            <span className={`break-all font-medium ${theme.clinicPhone}`}>
              {appointment.clinicAltPhone}
            </span>
          </div>
        )}
      </div>

      {/* Doctor Profile Navigation */}
      {appointment.doctorId && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            navigate(`/patient/book-appointment/${appointment.doctorId}`)
          }
          className={`h-9 w-full cursor-pointer gap-1.5 text-xs font-medium sm:h-10 ${theme.profileButton}`}
        >
          <span>View Doctor & Availability</span>
          <ExternalLink size={12} className="shrink-0" />
        </Button>
      )}
    </section>
  );
};

export default AppointmentDoctorClinicCard;
