import { cn } from "@/lib/utils";

export interface MetadataRow {
  label: string;
  value: string;
}

interface TechnicalMetadataProps {
  rows: MetadataRow[];
  className?: string;
  layout?: "stack" | "inline";
}

export function TechnicalMetadata({
  rows,
  className,
  layout = "stack",
}: TechnicalMetadataProps) {
  return (
    <dl
      className={cn(
        layout === "inline"
          ? "flex flex-wrap items-center gap-x-8 gap-y-3"
          : "divide-y divide-line border-y border-line",
        className,
      )}
    >
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn(
            layout === "inline"
              ? "flex items-baseline gap-3"
              : "flex items-baseline justify-between gap-6 py-3",
          )}
        >
          <dt className="label">{row.label}</dt>
          <dd className="mono text-fg">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
