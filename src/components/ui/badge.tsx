import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const badgeVariants = tv({
  base: "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium",
  variants: {
    tone: {
      critical:
        "border-status-danger-border bg-status-danger-bg text-status-danger-fg",
      warning:
        "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
      good: "border-status-good-border bg-status-good-bg text-status-good-fg",
      neutral:
        "border-status-neutral-border bg-status-neutral-bg text-status-neutral-fg",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { Badge, badgeVariants };
