import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const tableRowVariants = tv({
  base: "flex w-full items-center gap-4 border-b border-zinc-800 px-5 py-4",
  variants: {
    tone: {
      default: "bg-transparent",
      muted: "bg-zinc-950/60",
      interactive: "transition-colors hover:bg-zinc-900/80",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

type TableRowProps = React.ComponentProps<"div"> &
  VariantProps<typeof tableRowVariants>;

type TableCellProps = React.ComponentProps<"div"> & {
  width?: number | "fill";
};

function TableRow({ className, tone, ...props }: TableRowProps) {
  return (
    <div className={cn(tableRowVariants({ tone }), className)} {...props} />
  );
}

function TableCell({ className, width = "fill", ...props }: TableCellProps) {
  const widthClass = width === "fill" ? "min-w-0 flex-1" : "shrink-0";

  return (
    <div
      className={cn(widthClass, "text-sm text-zinc-200", className)}
      style={width === "fill" ? undefined : { width }}
      {...props}
    />
  );
}

export { TableRow, TableCell, tableRowVariants };
