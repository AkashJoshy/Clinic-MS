import { cn } from "@/lib/utils";
import type { FilterTabsProps } from "@/types/shared/common/common.types";

function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  className,
  isDark = false,
}: FilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label="Status filters"
      className={cn("flex items-center flex-wrap gap-2", className)}
    >
      {options.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-all duration-150 cursor-pointer",
              isActive
                ? "bg-primary border-primary text-white shadow-sm"
                : isDark
                  ? "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:border-white/20 hover:text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-900",
            )}
          >
            <span>{option.label}</span>
            {option.count !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold",
                  isActive
                    ? "bg-white/20 text-white"
                    : isDark
                      ? "bg-white/10 text-slate-300"
                      : "bg-gray-100 text-gray-600",
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default FilterTabs;
