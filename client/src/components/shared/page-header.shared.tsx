import { useAuthStore } from "@/store";
import type { PageHeaderProps } from "@/types/admin/admin.types";

const PageHeader = ({
  icon: Icon,
  title,
  description,
  isDark,
}: PageHeaderProps) => {
  const { primaryColor } = useAuthStore((state) => state.platform);

  return (
    <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
      {/* Icon */}
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/15 sm:size-12 sm:rounded-2xl">
        <Icon className="size-5 sm:size-6" style={{ color: primaryColor }} />
      </div>

      <div className="min-w-0 flex-1">
        <h1
          className={`wrap-break-word text-lg font-bold leading-tight tracking-tight sm:text-xl lg:text-2xl ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          {title}
        </h1>

        {description && (
          <p
            className={`mt-1 text-xs leading-relaxed sm:mt-1.5 sm:text-sm ${
              isDark ? "text-[#8b9ab0]" : "text-gray-500"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
