import type * as React from "react";
import { cn } from "@/lib/utils";

type ScoreRingProps = React.ComponentProps<"div"> & {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  label?: string;
};

function ScoreRing({
  className,
  value,
  max = 100,
  size = 180,
  strokeWidth = 10,
  showLabel = true,
  label,
  ...props
}: ScoreRingProps) {
  const safeMax = max <= 0 ? 100 : max;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const ratio = clampedValue / safeMax;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg className="-rotate-90" height={size} width={size}>
        <title>{label ?? "Score ring"}</title>
        <circle
          className="stroke-border-default"
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="stroke-accent-green"
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          strokeWidth={strokeWidth}
        />
      </svg>

      {showLabel ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl font-semibold text-fg-primary">
            {Math.round(ratio * 100)}
          </span>
          <span className="text-xs uppercase tracking-[0.16em] text-fg-subtle">
            {label ?? "score"}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export { ScoreRing };
