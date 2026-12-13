import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface ColorPaletteCardSkeletonProps {
  isDark?: boolean;
}

/**
 * Skeleton placeholder mirroring the layout of `ColorPaletteCard` while
 * color palettes are loading.
 */
const ColorPaletteCardSkeleton: React.FC<ColorPaletteCardSkeletonProps> = ({
  isDark = false,
}) => {
  const cardClass = isDark
    ? "border-white/10 bg-[#0d1a27]"
    : "border-slate-200/80 bg-white";

  const previewClass = isDark
    ? "border-white/8 bg-[#101f2e]/60"
    : "border-slate-200/80 bg-slate-50/70";

  const pulseBg = isDark ? "bg-white/10" : "bg-slate-200/80";

  return (
    <div className={`min-w-0 overflow-hidden rounded-2xl border p-3 sm:p-4 ${cardClass}`}>
      {/* Swatch Strip */}
      <div className="flex h-16 gap-1 overflow-hidden rounded-xl sm:h-20">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} className={`h-full grow rounded-none ${pulseBg}`} />
        ))}
      </div>

      {/* Title, Badge & Subtitle */}
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className={`h-4 w-28 rounded ${pulseBg}`} />
            <Skeleton className={`h-4 w-12 rounded-full ${pulseBg}`} />
          </div>
          <Skeleton className={`h-3 w-24 rounded ${pulseBg}`} />
        </div>
      </div>

      {/* Compact Preview Box */}
      <div className={`mt-3 rounded-xl border p-3 ${previewClass}`}>
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <Skeleton className={`h-3 w-3 shrink-0 rounded-full ${pulseBg}`} />
              <Skeleton className={`h-3 w-14 rounded ${pulseBg}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Make Default Button Placeholder */}
      <div className="mt-3 flex items-center justify-end">
        <Skeleton className={`h-7 w-28 rounded-xl ${pulseBg}`} />
      </div>
    </div>
  );
};

export default ColorPaletteCardSkeleton;
