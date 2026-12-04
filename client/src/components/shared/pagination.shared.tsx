import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
  className?: string;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = "Pagination",
  className,
}: PaginationProps) => {
  const safeTotalPages = Math.max(1, totalPages);

  const getPages = () => {
    const pages: (number | "...")[] = [];
    if (safeTotalPages <= 7) {
      return Array.from({ length: safeTotalPages }, (_, i) => i + 1);
    }
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(safeTotalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < safeTotalPages - 2) pages.push("...");
    pages.push(safeTotalPages);
    return pages;
  };

  const pages = getPages();

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex items-center justify-center gap-1 mt-8", className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={cn(
          "flex items-center gap-1 px-3 h-8 rounded-md text-xs font-medium border transition-colors",
          currentPage === 1
            ? "border-gray-100 text-gray-300 cursor-not-allowed"
            : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer",
        )}
      >
        <ChevronLeft size={14} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <div className="flex items-center gap-1">
        {pages.map((page, i) =>
          page === "..." ? (
            <span key={`ellipsis-${i}`} className="px-2 text-xs text-gray-400">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page as number)}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className={cn(
                "w-8 h-8 rounded-md text-xs font-medium border transition-colors cursor-pointer",
                currentPage === page
                  ? "bg-primary border-primary text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300",
              )}
            >
              {page}
            </button>
          ),
        )}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === safeTotalPages}
        aria-label="Next page"
        className={cn(
          "flex items-center gap-1 px-3 h-8 rounded-md text-xs font-medium border transition-colors",
          currentPage === safeTotalPages
            ? "border-gray-100 text-gray-300 cursor-not-allowed"
            : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer",
        )}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={14} />
      </button>
    </nav>
  );
};

export default Pagination;
