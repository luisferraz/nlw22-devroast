import type * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.ComponentProps<"div">;
type PreProps = React.ComponentProps<"pre">;
type CodeProps = React.ComponentProps<"code">;

function CodeBlock({ className, ...props }: DivProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockHeader({ className, ...props }: DivProps) {
  return (
    <div
      className={cn(
        "flex min-h-10 items-center justify-between border-b border-zinc-800 px-4 py-2",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockTitle({ className, ...props }: DivProps) {
  return (
    <div
      className={cn("font-mono text-xs font-medium text-zinc-200", className)}
      {...props}
    />
  );
}

function CodeBlockMeta({ className, ...props }: DivProps) {
  return (
    <div
      className={cn("font-mono text-xs text-zinc-500", className)}
      {...props}
    />
  );
}

function CodeBlockBody({ className, ...props }: PreProps) {
  return (
    <pre
      className={cn(
        "overflow-x-auto px-4 py-4 font-mono text-sm leading-relaxed text-zinc-200",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockCode({ className, ...props }: CodeProps) {
  return <code className={cn("font-mono", className)} {...props} />;
}

export {
  CodeBlock,
  CodeBlockBody,
  CodeBlockCode,
  CodeBlockHeader,
  CodeBlockMeta,
  CodeBlockTitle,
};
