import {
  Database,
  GitPullRequest,
  LockKey,
  Pulse,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

import { Row, Section } from "@/components/layout/section";
import type { PrincipleIcon } from "@/content/principles";
import { principles } from "@/content/principles";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

const icons: Record<
  PrincipleIcon,
  ComponentType<{ className?: string; "aria-hidden"?: true }>
> = {
  reliability: Pulse,
  data: Database,
  security: LockKey,
  review: GitPullRequest,
};

export function Approach({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section
      id="approach"
      index="01"
      title={dict.approach.title}
      lead={dict.approach.lead}
      first
    >
      <Row>
        <ol className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          {principles.map((principle, index) => {
            const Icon = icons[principle.icon];
            return (
              <li key={principle.icon} className="flex flex-col bg-surface p-6">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden className="size-6 text-brand" />
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">
                  {pick(principle.title, locale)}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {pick(principle.body, locale)}
                </p>
                <p className="mt-auto pt-5 font-mono text-[0.6875rem] tracking-[0.06em] text-muted-foreground uppercase">
                  <span aria-hidden="true" className="text-brand">
                    →{" "}
                  </span>
                  {pick(principle.evidence, locale)}
                </p>
              </li>
            );
          })}
        </ol>
      </Row>
    </Section>
  );
}
