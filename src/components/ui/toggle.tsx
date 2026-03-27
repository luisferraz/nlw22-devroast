import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const toggleVariants = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-zinc-950 font-medium text-zinc-300 transition-colors hover:bg-zinc-900 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 data-[pressed]:border-emerald-900 data-[pressed]:bg-emerald-950 data-[pressed]:text-emerald-300 data-[pressed]:hover:bg-emerald-900/80",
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
