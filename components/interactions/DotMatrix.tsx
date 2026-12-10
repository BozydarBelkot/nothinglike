import type { CSSProperties } from "react";
import { cn, seededRandom } from "@/lib/utils";

type DotPattern =
  | "grid"
  | "checker"
  | "diagonal"
  | "random"
  | "ring"
  | "frame"
  | "arrow";

interface DotMatrixProps {
  cols?: number;
  rows?: number;
  /** Dot radius in grid units. */
  size?: number;
  /** Space between dot centres in grid units. */
  gap?: number;
  pattern?: DotPattern;
  animate?: "none" | "in" | "breathe" | "scan";
  className?: string;
  title?: string;
  seed?: number;
}

function isVisible(
  pattern: DotPattern,
  col: number,
  row: number,
  cols: number,
  rows: number,
  seed: number,
) {
  const centreX = (cols - 1) / 2;
  const centreY = (rows - 1) / 2;
  const distance = Math.hypot(col - centreX, row - centreY);

  switch (pattern) {
    case "checker":
      return (col + row) % 2 === 0;
    case "diagonal":
      return (col + row) % 3 === 0;
    case "random":
      return seededRandom(col, row, seed) > 0.42;
    case "ring":
      return Math.abs(distance - Math.min(centreX, centreY) * 0.8) < 0.9;
    case "frame":
      return (
        col === 0 || row === 0 || col === cols - 1 || row === rows - 1
      );
    case "arrow":
      return (
        (row === Math.floor(rows / 2) && col >= 1) ||
        (col === Math.floor(cols / 2) && row >= 0)
      );
    default:
      return true;
  }
}

/**
 * Reusable dot-matrix graphic inspired by the JASTRZAB wordmark.
 * Renders a deterministic SVG grid, so it stays identical between renders.
 */
export function DotMatrix({
  cols = 10,
  rows = 6,
  size = 0.16,
  gap = 1,
  pattern = "grid",
  animate = "none",
  className,
  title,
  seed = 7,
}: DotMatrixProps) {
  const width = (cols - 1) * gap + size * 2;
  const height = (rows - 1) * gap + size * 2;

  const dots: Array<{ cx: number; cy: number; index: number }> = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (!isVisible(pattern, col, row, cols, rows, seed)) continue;
      dots.push({
        cx: size + col * gap,
        cy: size + row * gap,
        index: row * cols + col,
      });
    }
  }

  const animationClass =
    animate === "in"
      ? "dm-in"
      : animate === "breathe"
        ? "dm-breathe"
        : animate === "scan"
          ? "dm-scan"
          : undefined;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn(animationClass, className)}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {dots.map((dot) => (
        <circle
          key={dot.index}
          className="dm-dot"
          style={{ "--i": dot.index } as CSSProperties}
          cx={dot.cx}
          cy={dot.cy}
          r={size}
        />
      ))}
    </svg>
  );
}
