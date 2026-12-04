import { Skeleton } from "@/components/ui/skeleton";

const AppointmentCardSkeleton = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-28 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <Skeleton className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-44 rounded" />
            <Skeleton className="h-3 w-52 rounded" />
            <Skeleton className="h-3 w-64 rounded" />
          </div>
        </div>

        <div className="space-y-2 lg:items-end flex flex-col">
          <Skeleton className="h-5 w-20 rounded" />
          <Skeleton className="h-5 w-32 rounded" />
        </div>
      </div>
    </div>
  );
};

const AppointmentSkeletonList = () => (
  <div className="space-y-3">
    <AppointmentCardSkeleton />
  </div>
);

export { AppointmentCardSkeleton, AppointmentSkeletonList };
