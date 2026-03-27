import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import type * as React from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { codeToHast } from "shiki";
import { cn } from "@/lib/utils";

type CodeBlockProps = React.ComponentProps<"div"> & {
  code: string;
  lang?: string;
  title?: string;
  meta?: string;
};

async function CodeBlock({
  className,
  code,
  lang = "typescript",
  title,
  meta,
  ...props
}: CodeBlockProps) {
  const hast = await codeToHast(code, {
    lang,
    theme: "vesper",
  });

  const highlightedCode = toJsxRuntime(hast, {
    Fragment,
    jsx,
    jsxs,
  });

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border-default bg-bg-base",
        className,
      )}
      {...props}
    >
      {title || meta ? (
        <div className="flex min-h-10 items-center justify-between border-b border-border-default px-4 py-2">
          <div className="font-mono text-xs font-medium text-fg-secondary">
            {title}
          </div>
          <div className="font-mono text-xs text-fg-subtle">{meta}</div>
        </div>
      ) : null}
      <div className="code-block-shiki overflow-x-auto px-4 py-4">
        {highlightedCode}
      </div>
    </div>
  );
}

export { CodeBlock };
