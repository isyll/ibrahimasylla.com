import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";

export function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-16 md:py-24", className)}
    >
      <Container>
        <span
          aria-hidden="true"
          className="rule block h-[3px] w-12 rounded-full bg-brand"
        />
        <h2
          id={`${id}-title`}
          className="mt-5 text-3xl font-bold tracking-tight md:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-10 md:mt-14">{children}</div>
      </Container>
    </section>
  );
}
