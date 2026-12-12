import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface CurrentPlanCardSkeletonProps {
  isDark?: boolean;
}

/**
 * Skeleton placeholder mirroring the layout of `CurrentPlanCard` while
 * subscription details are loading.
 */
const CurrentPlanCardSkeleton: React.FC<CurrentPlanCardSkeletonProps> = ({
  isDark = false,
}) => {
  const containerClass = isDark
    ? "border border-white/10 bg-[#0d1a27] shadow-xl shadow-black/20"
    : "border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60";

  const detailsCardClass = isDark
    ? "border-white/10 bg-white/[0.03]"
    : "border-slate-200/80 bg-slate-50/70";

  const dividerClass = isDark ? "border-white/10" : "border-slate-200";
  const pulseBg = isDark ? "bg-white/10" : "bg-slate-200/80";

  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 lg:p-7 ${containerClass}`}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Skeleton className={`h-6 w-28 rounded-full ${pulseBg}`} />
            <Skeleton className={`h-6 w-32 rounded-full ${pulseBg}`} />
          </div>

          <div className="space-y-2">
            <Skeleton className={`h-8 w-56 rounded-lg ${pulseBg}`} />
            <Skeleton className={`h-4 w-72 max-w-full rounded ${pulseBg}`} />
          </div>

          <div className="flex items-baseline gap-2 pt-1">
            <Skeleton className={`h-9 w-36 rounded-lg ${pulseBg}`} />
            <Skeleton className={`h-4 w-16 rounded ${pulseBg}`} />
          </div>
        </div>

        <div
          className={`flex flex-col gap-4 rounded-xl border p-4 lg:min-w-[320px] ${detailsCardClass}`}
        >
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between border-b pb-3 ${dividerClass}`}
            >
              <div className="flex items-center gap-2">
                <Skeleton className={`h-4 w-4 rounded ${pulseBg}`} />
                <Skeleton className={`h-3.5 w-32 rounded ${pulseBg}`} />
              </div>
              <Skeleton className={`h-3.5 w-20 rounded ${pulseBg}`} />
            </div>
          ))}

          <div className="flex items-center justify-between pt-1">
            <Skeleton className={`h-3.5 w-24 rounded ${pulseBg}`} />
            <Skeleton className={`h-5 w-24 rounded-md ${pulseBg}`} />
          </div>
        </div>
      </div>

      <div
        className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${dividerClass}`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Skeleton className={`h-9 w-44 rounded-xl ${pulseBg}`} />
          <Skeleton className={`h-9 w-36 rounded-xl ${pulseBg}`} />
        </div>
        <Skeleton className={`h-4 w-32 rounded ${pulseBg}`} />
      </div>
    </div>
  );
};

export default CurrentPlanCardSkeleton;
