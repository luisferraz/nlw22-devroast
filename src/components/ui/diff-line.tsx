import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const diffLineVariants = tv({
  base: "flex w-full items-center gap-3 px-4 py-2 font-mono text-sm",
  variants: {
    tone: {
      added: "bg-emerald-950/30 text-emerald-200",
      removed: "bg-red-950/30 text-red-200",
      context: "text-zinc-300",
    },
  },
  defaultVariants: {
    tone: "context",
  },
});

type DiffLineProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof diffLineVariants> & {
    children: React.ReactNode;
    lineNumber?: number;
    prefix?: string;
  };

function DiffLine({
  className,
  tone,
  children,
  lineNumber,
  prefix,
  ...props
}: DiffLineProps) {
  const resolvedPrefix =
    prefix ?? (tone === "added" ? "+" : tone === "removed" ? "-" : " ");

  return (
    <div className={cn(diffLineVariants({ tone }), className)} {...props}>
      <span className="w-6 text-zinc-500">{resolvedPrefix}</span>
      {typeof lineNumber === "number" ? (
        <span className="w-10 text-right text-zinc-600">{lineNumber}</span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{children}</span>
    </div>
  );
}

export { DiffLine, diffLineVariants };
