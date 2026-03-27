import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const toggleVariants = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-md border border-border-default bg-bg-base font-medium text-fg-secondary transition-colors hover:bg-bg-elevated disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/70 data-[pressed]:border-accent-green-soft-border data-[pressed]:bg-accent-green-soft-bg data-[pressed]:text-accent-green data-[pressed]:hover:bg-accent-green-soft-bg/80",
  variants: {
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type ToggleProps = React.ComponentProps<typeof BaseToggle> &
  VariantProps<typeof toggleVariants>;

function Toggle({ className, size, ...props }: ToggleProps) {
  const variantClassName = toggleVariants({ size });

  return (
    <BaseToggle
      className={
        typeof className === "function"
          ? (state) => cn(variantClassName, className(state))
          : cn(variantClassName, className)
      }
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
