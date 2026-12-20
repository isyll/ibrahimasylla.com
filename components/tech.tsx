import {
  ArrowsClockwise,
  ArrowsLeftRight,
  GitPullRequest,
  Graph,
  PenNib,
  Plugs,
  TestTube,
  WindowsLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

import type { TechGlyph, TechKey } from "@/content/tech";
import { tech } from "@/content/tech";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/utils";

const glyphs: Record<
  TechGlyph,
  ComponentType<{
    className?: string;
    weight?: "regular";
    "aria-hidden"?: true;
  }>
> = {
  api: ArrowsLeftRight,
  rpc: Plugs,
  tests: TestTube,
  review: GitPullRequest,
  network: Graph,
  windows: WindowsLogo,
  design: PenNib,
  pipeline: ArrowsClockwise,
};

export function techLabel(key: TechKey, locale: Locale): string {
  const { label } = tech[key];
  return typeof label === "string" ? label : pick(label, locale);
}

export function TechIcon({
  name,
  className,
}: {
  name: TechKey;
  className?: string;
}) {
  const entry: (typeof tech)[TechKey] = tech[name];

  if ("icon" in entry && entry.icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="currentColor"
        className={cn("size-4 shrink-0", className)}
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  const Glyph = "glyph" in entry && entry.glyph ? glyphs[entry.glyph] : Graph;
  return (
    <Glyph
      aria-hidden
      weight="regular"
      className={cn("size-4 shrink-0", className)}
    />
  );
}

export function TechChip({
  name,
  locale,
  className,
}: {
  name: TechKey;
  locale: Locale;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border bg-surface px-2 py-1 font-mono text-[0.6875rem] text-muted-foreground",
        className,
      )}
    >
      <TechIcon name={name} className="size-3.5 text-foreground/75" />
      {techLabel(name, locale)}
    </span>
  );
}

export function TechList({
  items,
  locale,
  className,
}: {
  items: TechKey[];
  locale: Locale;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((key) => (
        <li key={key}>
          <TechChip name={key} locale={locale} />
        </li>
      ))}
    </ul>
  );
}
