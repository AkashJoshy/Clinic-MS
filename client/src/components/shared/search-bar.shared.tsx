import { useRef } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SearchBarProps } from "@/types/shared/common/common.types";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search",
  className,
  isDark = false,
}: SearchBarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative w-full", className)}>
      <Search
        className={cn(
          "absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
          isDark ? "text-slate-400" : "text-gray-400",
        )}
        size={17}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(
          "w-full h-11 pl-10 pr-10 rounded-lg border text-sm outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 font-sans",
          isDark
            ? "border-white/10 bg-white/[0.03] text-white placeholder:text-slate-400"
            : "border-gray-200 bg-white text-gray-900 placeholder:text-gray-400",
        )}
      />
      {value && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 transition-colors cursor-pointer",
            isDark
              ? "text-slate-400 hover:text-white"
              : "text-gray-400 hover:text-gray-600",
          )}
        >
          <X size={16} />
        </motion.button>
      )}
    </div>
  );
};

export default SearchBar;
