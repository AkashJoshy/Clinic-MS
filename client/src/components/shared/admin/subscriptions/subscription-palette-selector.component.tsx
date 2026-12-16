import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Palette, X } from "lucide-react";
import type { ColorPalette } from "@/types/admin/color-palette/color-palette.types";
import type { SubscriptionPaletteSelectorProps } from "@/types/admin/subscription-plan/subscription-plan.types";

export const SubscriptionPaletteSelector: React.FC<
  SubscriptionPaletteSelectorProps
> = ({ value = [], onChange, palettes, isDark, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const paletteMap = useMemo(
    () => new Map(palettes.map((palette) => [palette.id, palette])),
    [palettes],
  );

  const activePalettes = useMemo(
    () => palettes.filter((palette) => palette.isActive),
    [palettes],
  );

  const selectedSet = useMemo(() => new Set(value), [value]);

  const toggleActivePalette = (palette: ColorPalette) => {
    if (!palette.isActive) return;

    if (selectedSet.has(palette.id)) {
      onChange(value.filter((id) => id !== palette.id));
    } else {
      onChange([...value, palette.id]);
    }
  };

  const removePalette = (paletteId: string) => {
    onChange(value.filter((id) => id !== paletteId));
  };

  const labelClass = `text-xs font-semibold ${
    isDark ? "text-slate-300" : "text-slate-700"
  }`;

  const triggerClass = isDark
    ? "border-white/10 bg-[#0b1521] text-white hover:border-white/20"
    : "border-slate-200 bg-white text-slate-900 hover:border-slate-300";

  const dropdownClass = isDark
    ? "border-white/10 bg-[#0d1a27] shadow-2xl shadow-black/50"
    : "border-slate-200 bg-white shadow-xl shadow-slate-200/70";

  const mutedText = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div ref={containerRef} className="relative space-y-2">
      <div className="flex items-center justify-between">
        <label className={labelClass}>Color Palettes</label>
        <span className={`text-[11px] ${mutedText}`}>
          {value.length} selected
        </span>
      </div>

      {/* Selected Chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((paletteId) => {
            const palette = paletteMap.get(paletteId);
            const isInactive = palette ? !palette.isActive : false;
            const swatches = palette
              ? Object.values(palette.colors ?? {}).slice(0, 4)
              : [];

            return (
              <span
                key={paletteId}
                className={`inline-flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isInactive
                    ? isDark
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-amber-300 bg-amber-50 text-amber-800"
                    : isDark
                      ? "border-white/10 bg-white/5 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                {swatches.length > 0 && (
                  <span className="flex items-center -space-x-1">
                    {swatches.map((hex, index) => (
                      <span
                        key={`${paletteId}-${index}`}
                        className="h-3 w-3 rounded-full border border-white/40"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                )}

                <span className="max-w-[140px] truncate">
                  {palette?.name ?? paletteId}
                </span>

                {isInactive && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                      isDark
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-amber-200/70 text-amber-900"
                    }`}
                  >
                    Inactive
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => removePalette(paletteId)}
                  aria-label={`Remove ${palette?.name ?? "palette"}`}
                  className={`cursor-pointer rounded-full p-0.5 transition-colors ${
                    isDark
                      ? "text-slate-400 hover:bg-white/10 hover:text-white"
                      : "text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                  }`}
                >
                  <X size={12} />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Multi-Select Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 ${triggerClass}`}
      >
        <span className={`flex items-center gap-2 ${mutedText}`}>
          <Palette size={15} className="text-primary" />
          <span>
            {activePalettes.length > 0
              ? "Select active color palettes..."
              : "No active color palettes available"}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          } ${mutedText}`}
        />
      </button>

      {/* Dropdown Options (Active Palettes Only) */}
      {isOpen && (
        <div
          className={`absolute left-0 right-0 z-30 mt-1 max-h-56 overflow-y-auto rounded-xl border p-1.5 ${dropdownClass}`}
        >
          {activePalettes.length === 0 ? (
            <div className={`px-3 py-4 text-center text-xs ${mutedText}`}>
              No active color palettes found. Activate a palette in Color
              Palettes to add it here.
            </div>
          ) : (
            activePalettes.map((palette) => {
              const isSelected = selectedSet.has(palette.id);
              const swatches = Object.values(palette.colors ?? {}).slice(0, 4);

              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => toggleActivePalette(palette)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? isDark
                        ? "bg-primary/15 text-white"
                        : "bg-primary/10 text-slate-900"
                      : isDark
                        ? "text-slate-200 hover:bg-white/5"
                        : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex shrink-0 items-center -space-x-1">
                      {swatches.map((hex, index) => (
                        <span
                          key={`${palette.id}-opt-${index}`}
                          className="h-3.5 w-3.5 rounded-full border border-white/40"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>

                    <span className="truncate font-semibold">
                      {palette.name}
                    </span>
                  </div>

                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : isDark
                          ? "border-white/20"
                          : "border-slate-300"
                    }`}
                  >
                    {isSelected && <Check size={11} />}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}

      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
    </div>
  );
};
