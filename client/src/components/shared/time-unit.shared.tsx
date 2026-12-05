export const TimeUnit = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center min-w-14 rounded-lg bg-white border border-gray-200 px-3 py-2 shadow-xs">
    <span className="text-xl font-semibold tabular-nums text-gray-900 leading-none">
      {value}
    </span>
    <span className="mt-1 text-[11px] text-gray-500">{label}</span>
  </div>
);