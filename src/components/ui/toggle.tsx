import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const toggleVariants = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70",
  variants: {
    pressed: {
      true: "border-emerald-900 bg-emerald-950 text-emerald-300",
      false: "border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-900",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  defaultVariants: {
    pressed: false,
    size: "md",
  },
});

type ToggleProps = Omit<React.ComponentProps<"button">, "aria-pressed"> &
  VariantProps<typeof toggleVariants> & {
    pressed?: boolean;
  };

function Toggle({ className, pressed = false, size, ...props }: ToggleProps) {
  return (
    <button
      aria-pressed={pressed}
      className={cn(toggleVariants({ pressed, size }), className)}
      type="button"
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
