"use client";

import { highlight, languages } from "prismjs/components/prism-core";
import type * as React from "react";
import Editor from "react-simple-code-editor";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-json";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-python";
import "prismjs/themes/prism.css";
import { cn } from "@/lib/utils";

type CodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  placeholder?: string;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">;

const languageMap: Record<string, () => unknown> = {
  javascript: () => languages.js,
  typescript: () => languages.ts,
  js: () => languages.js,
  ts: () => languages.ts,
  css: () => languages.css,
  html: () => languages.markup,
  markup: () => languages.markup,
  json: () => languages.json,
  sql: () => languages.sql,
  python: () => languages.python,
};

function CodeInput({
  className,
  value,
  onChange,
  language = "javascript",
  placeholder = "paste your code here...",
  ...props
}: CodeInputProps) {
  const langLoader = languageMap[language] || languageMap.javascript;
  const lang = langLoader() as Parameters<typeof highlight>[1];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border-default bg-bg-base",
        className,
      )}
      {...props}
    >
      <div className="flex min-h-10 items-center justify-between border-b border-border-default px-4 py-2">
        <div className="font-mono text-xs font-medium text-fg-secondary">
          new-code-snippet.js
        </div>
        <div className="font-mono text-xs text-fg-subtle">{language}</div>
      </div>
      <div className="code-editor-wrapper min-h-[200px] bg-bg-base">
        <Editor
          value={value}
          onValueChange={onChange}
          highlight={(code) => highlight(code, lang)}
          padding={16}
          className="font-mono text-sm leading-relaxed"
          style={{
            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            backgroundColor: "transparent",
          }}
          textareaClassName="focus:outline-none"
          preClassName="focus:outline-none"
        />
      </div>
      {value.length === 0 && (
        <div className="pointer-events-none absolute top-10 left-4 font-mono text-sm text-fg-dim">
          {placeholder}
        </div>
      )}
    </div>
  );
}

export { CodeInput };
