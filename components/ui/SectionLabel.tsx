import { cn } from "@/lib/utils";

interface SectionLabelProps {
  index: string;
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "strong";
}

export function SectionLabel({
  index,
  children,
  className,
  tone = "muted",
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 border-t border-line pt-3",
        className,
      )}
    >
      <span className="label">{index}</span>
      <span className="h-[3px] w-[3px] rounded-full bg-fg" aria-hidden />
      <span className={cn("label", tone === "strong" && "text-fg")}>
        {children}
      </span>
    </div>
  );
}
