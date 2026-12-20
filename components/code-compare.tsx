"use client";

import { useState } from "react";

import type { Line, Token } from "@/lib/highlight";
import { cn } from "@/lib/utils";

export interface CodePane {
  key: "before" | "after";
  label: string;
  meta: string;
  lines: Line[];
}

const tokenClass: Record<Token["kind"], string | undefined> = {
  keyword: "tok-keyword",
  string: "tok-string",
  type: "tok-type",
  muted: "tok-muted",
  plain: undefined,
};

function Code({ lines }: { lines: Line[] }) {
  return (
    <pre className="overflow-x-auto py-4 font-mono text-[0.75rem] leading-6 sm:text-[0.8125rem]">
      <code className="grid min-w-max grid-cols-[auto_1fr]">
        {lines.map((line) => (
          <span key={line.number} className="contents">
            <span className="tok-muted pr-4 pl-4 text-right opacity-60 select-none">
              {line.number}
            </span>
            <span className="pr-6">
              {line.tokens.length === 0
                ? " "
                : line.tokens.map((token) => (
                    <span key={token.column} className={tokenClass[token.kind]}>
                      {token.text}
                    </span>
                  ))}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}

export function CodeCompare({
  file,
  panes,
  groupLabel,
}: {
  file: string;
  panes: [CodePane, CodePane];
  groupLabel: string;
}) {
  const [active, setActive] = useState<CodePane["key"]>("after");

  return (
    <div className="code overflow-hidden rounded-lg ring-1 ring-black/5 dark:ring-white/10">
      <div className="flex h-11 items-center justify-between gap-3 border-b border-white/10 px-2 lg:hidden">
        <fieldset className="flex gap-1">
          <legend className="sr-only">{groupLabel}</legend>
          {panes.map((pane) => (
            <button
              key={pane.key}
              type="button"
              aria-pressed={active === pane.key}
              onClick={() => setActive(pane.key)}
              className={cn(
                "rounded-md px-3 py-1.5 font-mono text-xs transition-colors",
                active === pane.key
                  ? "bg-white/10 text-white"
                  : "tok-muted hover:text-white",
              )}
            >
              {pane.label}
            </button>
          ))}
        </fieldset>
        <span className="tok-muted truncate pr-2 font-mono text-xs">
          {file}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 lg:divide-x lg:divide-white/10">
        {panes.map((pane) => (
          <section
            key={pane.key}
            aria-label={`${pane.label} · ${file}`}
            className={cn(
              "min-w-0 lg:block",
              active === pane.key ? "fade-in lg:animate-none" : "hidden",
            )}
          >
            <header className="hidden h-11 items-center justify-between gap-3 border-b border-white/10 px-4 lg:flex">
              <span className="flex items-center gap-2 font-mono text-xs text-white">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    pane.key === "after" ? "bg-[#6cc5cc]" : "bg-[#7d8b97]",
                  )}
                />
                {pane.label}
              </span>
              <span className="tok-muted font-mono text-xs">{pane.meta}</span>
            </header>
            <Code lines={pane.lines} />
          </section>
        ))}
      </div>
    </div>
  );
}
