import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface DoctorAppointmentSkeletonProps {
  isDark: boolean;
}

const DoctorAppointmentCardSkeleton = ({
  isDark,
}: DoctorAppointmentSkeletonProps) => {
  const skeletonBg = isDark ? "bg-white/10" : "bg-slate-200/70";

  return (
    <div
      className={cn(
        "rounded-xl border p-5 sm:p-6 space-y-4",
        isDark
          ? "border-white/10 bg-white/[0.03]"
          : "border-slate-200 bg-white",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between pb-4 border-b",
          isDark ? "border-white/10" : "border-slate-100",
        )}
      >
        <div className="flex gap-2">
          <Skeleton className={cn("h-6 w-28 rounded-md", skeletonBg)} />
          <Skeleton className={cn("h-6 w-20 rounded-md", skeletonBg)} />
        </div>
        <Skeleton className={cn("h-6 w-24 rounded-full", skeletonBg)} />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <Skeleton
            className={cn("size-14 sm:size-16 rounded-xl shrink-0", skeletonBg)}
          />
          <div className="space-y-2">
            <Skeleton className={cn("h-4 w-44 rounded", skeletonBg)} />
            <Skeleton className={cn("h-3 w-52 rounded", skeletonBg)} />
            <Skeleton className={cn("h-3 w-64 rounded", skeletonBg)} />
          </div>
        </div>

        <div className="space-y-2 lg:items-end flex flex-col">
          <Skeleton className={cn("h-5 w-20 rounded", skeletonBg)} />
          <Skeleton className={cn("h-5 w-32 rounded", skeletonBg)} />
        </div>
      </div>
    </div>
  );
};

export const DoctorAppointmentSkeletonList = ({
  isDark,
  count = 3,
}: {
  isDark: boolean;
  count?: number;
}) => (
  <div className="flex flex-col gap-4">
    {Array.from({ length: count }).map((_, index) => (
      <DoctorAppointmentCardSkeleton key={index} isDark={isDark} />
    ))}
  </div>
);
