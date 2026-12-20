"use client";

import { Check, Copy } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  label,
  copiedLabel,
  className,
}: {
  value: string;
  label: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      title={label}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-md transition-colors",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
      <span className="sr-only">{label}</span>
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
