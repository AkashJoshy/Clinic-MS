
import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isDark: boolean;
  ariaLabel?: string;
  className?: string;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  isDark,
  ariaLabel = "Pagination",
  className,
}: PaginationProps) => {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = Math.min(
    safeTotalPages,
    Math.max(1, currentPage),
  );

  const pages = useMemo(() => {
    if (safeTotalPages <= 7) {
      return Array.from(
        { length: safeTotalPages },
        (_, index) => index + 1,
      );
    }

    const result: (number | "...")[] = [1];

    if (safeCurrentPage > 3) {
      result.push("...");
    }

    const start = Math.max(2, safeCurrentPage - 1);
    const end = Math.min(
      safeTotalPages - 1,
      safeCurrentPage + 1,
    );

    for (let page = start; page <= end; page++) {
      result.push(page);
    }

    if (safeCurrentPage < safeTotalPages - 2) {
      result.push("...");
    }

    result.push(safeTotalPages);

    return result;
  }, [safeCurrentPage, safeTotalPages]);

  const buttonBaseClass =
    "inline-flex h-8 items-center justify-center rounded-lg border text-xs font-medium transition-colors duration-200";

  const normalButtonClass = isDark
    ? "border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900";

  const disabledButtonClass = isDark
    ? "cursor-not-allowed border-white/5 bg-white/[0.02] text-gray-600"
    : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300";

  const activeButtonClass =
    "border-primary bg-primary text-white shadow-sm";

  const handlePageChange = (page: number) => {
    if (
      page < 1 ||
      page > safeTotalPages ||
      page === safeCurrentPage
    ) {
      return;
    }

    onPageChange(page);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "mt-6 flex flex-wrap items-center justify-center gap-1.5",
        className,
      )}
    >
      {/* Previous */}
      <button
        type="button"
        onClick={() => handlePageChange(safeCurrentPage - 1)}
        disabled={safeCurrentPage === 1}
        aria-label="Previous page"
        className={cn(
          buttonBaseClass,
          "gap-1 px-2.5 sm:px-3",
          safeCurrentPage === 1
            ? disabledButtonClass
            : cn(normalButtonClass, "cursor-pointer"),
        )}
      >
        <ChevronLeft size={14} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pages.map((page, index) =>
          page === "..." ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className={cn(
                "flex h-8 w-6 items-center justify-center text-xs",
                isDark ? "text-gray-500" : "text-slate-400",
              )}
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={
                safeCurrentPage === page ? "page" : undefined
              }
              className={cn(
                buttonBaseClass,
                "w-8 cursor-pointer",
                safeCurrentPage === page
                  ? activeButtonClass
                  : normalButtonClass,
              )}
            >
              {page}
            </button>
          ),
        )}
      </div>

      {/* Next */}
      <button
        type="button"
        onClick={() => handlePageChange(safeCurrentPage + 1)}
        disabled={safeCurrentPage === safeTotalPages}
        aria-label="Next page"
        className={cn(
          buttonBaseClass,
          "gap-1 px-2.5 sm:px-3",
          safeCurrentPage === safeTotalPages
            ? disabledButtonClass
            : cn(normalButtonClass, "cursor-pointer"),
        )}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={14} />
      </button>
    </nav>
  );
};

export default Pagination;
