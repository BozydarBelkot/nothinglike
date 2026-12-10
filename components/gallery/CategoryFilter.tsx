"use client";

import { CATEGORIES, type Category } from "@/data/projects";
import { cn } from "@/lib/utils";

export type FilterValue = "ALL" | Category;

const FILTERS: FilterValue[] = ["ALL", ...CATEGORIES];

interface CategoryFilterProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  counts: Record<string, number>;
}

export function CategoryFilter({ value, onChange, counts }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter work by category"
      className="flex flex-wrap items-center gap-x-5 gap-y-2"
    >
      {FILTERS.map((filter) => {
        const active = value === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            aria-pressed={active}
            className={cn(
              "group inline-flex items-center gap-2 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors",
              active ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "h-[3px] w-[3px] rounded-full transition-colors",
                active ? "bg-fg" : "bg-line group-hover:bg-muted",
              )}
            />
            {filter}
            <span className="text-[9px] text-muted/70">
              {String(counts[filter] ?? 0).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );
}
