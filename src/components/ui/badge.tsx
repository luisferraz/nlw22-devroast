import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const badgeVariants = tv({
  base: "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium",
  variants: {
    tone: {
      critical: "border-red-900 bg-red-950 text-red-300",
      warning: "border-amber-900 bg-amber-950 text-amber-300",
      good: "border-emerald-900 bg-emerald-950 text-emerald-300",
      neutral: "border-zinc-800 bg-zinc-900 text-zinc-300",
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
