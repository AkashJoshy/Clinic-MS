import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Copy, ShieldCheck, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pad, splitDuration } from "@/helpers/appointment.helper";
import { TimeUnit } from "../../time-unit.shared";
import type { AppointmentJoinMeetCardComponentProps, AppointmentJoinMeetCardProps } from "@/types/patient-appointment.types";

const JOIN_EARLY_MINUTES = 10;
const JOIN_WINDOW_MS = JOIN_EARLY_MINUTES * 60 * 1000;

const useNow = (intervalMs = 1000) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
};



const AppointmentJoinMeetCard = ({
  appointment,
  isDark,
}: AppointmentJoinMeetCardComponentProps) => {
  const now = useNow();
  const startsAt = new Date(appointment.date).getTime();
  const msUntilStart = startsAt - now;

  const link = appointment.meetingLink ?? null;
  const isRoomOpen = msUntilStart <= JOIN_WINDOW_MS;
  const canJoin = isRoomOpen && Boolean(link);

  const { days, hours, minutes, seconds } = splitDuration(msUntilStart);

  const theme = {
    container: isDark
      ? isRoomOpen
        ? "border-emerald-500/25 bg-emerald-500/[0.06]"
        : "border-slate-700/70 bg-[#111f2e]"
      : isRoomOpen
        ? "border-emerald-200 bg-emerald-50/70"
        : "border-gray-200/80 bg-white",

    iconWrapper: isDark
      ? isRoomOpen
        ? "bg-emerald-500 text-white"
        : "bg-indigo-500/10 text-indigo-400"
      : isRoomOpen
        ? "bg-emerald-600 text-white"
        : "bg-indigo-50 text-indigo-600",

    heading: isDark ? "text-white" : "text-gray-900",

    description: isDark ? "text-slate-400" : "text-gray-600",

    securityText: isDark ? "text-slate-500" : "text-gray-500",

    statusBadge: isDark
      ? isRoomOpen
        ? "bg-emerald-500/15 text-emerald-400"
        : "bg-slate-700/70 text-slate-400"
      : isRoomOpen
        ? "bg-emerald-100 text-emerald-700"
        : "bg-gray-100 text-gray-600",

    divider: isDark ? "border-slate-700/70" : "border-gray-200/70",

    copyButton: isDark
      ? "border-slate-600 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50",
  };

  const handleJoin = () => {
    if (!link) return;
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!link) return;

    try {
      await navigator.clipboard.writeText(link);
      toast.success("Meeting link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  return (
    <section
      aria-label="Online consultation"
      className={`w-full min-w-0 rounded-xl border p-3.5 shadow-xs transition-colors sm:rounded-2xl sm:p-5 lg:p-6 ${theme.container}`}
    >
      <div className="flex min-w-0 flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        {/* Consultation information */}
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl sm:size-12 sm:rounded-2xl ${theme.iconWrapper}`}
          >
            <Video className="size-5 sm:size-5.5" />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <h3
                className={`text-sm font-semibold leading-tight sm:text-base ${theme.heading}`}
              >
                Online consultation
              </h3>

              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium sm:text-xs ${theme.statusBadge}`}
              >
                {isRoomOpen && (
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                )}

                {isRoomOpen ? "Room open" : "Not open yet"}
              </span>
            </div>

            <p
              className={`max-w-xl wrap-break-word text-xs leading-relaxed sm:text-sm ${theme.description}`}
            >
              {isRoomOpen
                ? link
                  ? "Your doctor is ready when you are. Join with camera and microphone enabled."
                  : "The room is open, but the meeting link isn't available yet. Refresh in a moment or contact support."
                : `You can join ${JOIN_EARLY_MINUTES} minutes before your appointment starts.`}
            </p>

            <p
              className={`flex flex-wrap items-center gap-1.5 pt-1 text-[10px] leading-relaxed sm:text-xs ${theme.securityText}`}
            >
              <ShieldCheck className="size-3.5 shrink-0" />
              Private, end-to-end secured video call
            </p>
          </div>
        </div>

        {/* Countdown and actions */}
        <div
          className={`flex min-w-0 flex-col gap-3 border-t pt-4 sm:gap-4 sm:pt-4 xl:shrink-0 xl:border-0 xl:pt-0 ${theme.divider}`}
        >
          {!isRoomOpen && (
            <div
              className="flex flex-wrap items-center justify-start gap-2 sm:gap-2.5 xl:justify-end"
              role="timer"
              aria-label="Time until appointment starts"
            >
              {days > 0 && <TimeUnit value={pad(days)} label="Days" />}
              <TimeUnit value={pad(hours)} label="Hours" />
              <TimeUnit value={pad(minutes)} label="Minutes" />
              {days === 0 && <TimeUnit value={pad(seconds)} label="Seconds" />}
            </div>
          )}

          <div className="flex w-full items-center gap-2 sm:w-auto sm:justify-start xl:justify-end">
            <Button
              size="lg"
              disabled={!canJoin}
              onClick={handleJoin}
              className={`h-10 min-w-0 flex-1 cursor-pointer gap-2 text-xs disabled:cursor-not-allowed sm:h-11 sm:min-w-36 sm:flex-none sm:text-sm ${
                canJoin ? "bg-emerald-600 text-white hover:bg-emerald-700" : ""
              }`}
            >
              <Video className="size-4 shrink-0" />
              <span>Join meeting</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={!link}
              onClick={handleCopy}
              aria-label="Copy meeting link"
              title="Copy meeting link"
              className={`size-10 shrink-0 cursor-pointer sm:size-11 ${theme.copyButton}`}
            >
              <Copy className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentJoinMeetCard;
