import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonCardProps } from "@/types/shared/common/common.types";

const AppointmentDetailsSkeleton = ({ isDark }: SkeletonCardProps) => {
  const theme = {
    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    section: isDark
      ? "bg-[#111f2e] border-slate-700/70"
      : "bg-gray-50/70 border-gray-200/80",

    skeleton: isDark ? "bg-slate-700/70" : "bg-gray-200",
  };

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "flex items-center justify-between border-b pb-5",
          theme.divider,
        )}
      >
        <div className="space-y-2">
          <Skeleton className={cn("h-7 w-48 rounded", theme.skeleton)} />
          <Skeleton className={cn("h-4 w-72 rounded", theme.skeleton)} />
        </div>

        <div className="flex gap-2">
          <Skeleton className={cn("h-8 w-28 rounded-lg", theme.skeleton)} />
          <Skeleton className={cn("h-8 w-24 rounded-lg", theme.skeleton)} />
        </div>
      </div>

      <div className={cn("space-y-5 rounded-xl border p-6", theme.section)}>
        <Skeleton className={cn("h-4 w-36 rounded", theme.skeleton)} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton
                className={cn("h-10 w-10 rounded-full", theme.skeleton)}
              />
              <Skeleton className={cn("h-3 w-28 rounded", theme.skeleton)} />
              <Skeleton className={cn("h-3 w-20 rounded", theme.skeleton)} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className={cn("h-56 w-full rounded-xl", theme.skeleton)} />
        </div>

        <div className="space-y-6">
          <Skeleton className={cn("h-48 w-full rounded-xl", theme.skeleton)} />
          <Skeleton className={cn("h-48 w-full rounded-xl", theme.skeleton)} />
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetailsSkeleton;
