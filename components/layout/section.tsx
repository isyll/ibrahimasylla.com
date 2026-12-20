import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";

type NodeKind = "section" | "item" | "latest";

const nodeClass: Record<NodeKind, string> = {
  section: "node node-section [--node-y:0.1875rem] md:[--node-y:0.8125rem]",
  item: "node [--node-y:0.28rem] md:[--node-y:0.53rem]",
  latest: "node node-latest [--node-y:0.28rem] md:[--node-y:0.53rem]",
};

export function Row({
  aside,
  node,
  nodeY,
  children,
  className,
  delay,
}: {
  aside?: ReactNode;
  node?: NodeKind;
  nodeY?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const style = delay
    ? ({ "--reveal-delay": `${delay}s` } as CSSProperties)
    : undefined;

  return (
    <div data-reveal="" style={style} className={cn("row", className)}>
      {node ? (
        <span
          aria-hidden="true"
          className={nodeClass[node]}
          style={nodeY ? ({ "--node-y": nodeY } as CSSProperties) : undefined}
        />
      ) : null}
      {aside ? (
        <div className="mb-2 md:mb-0 md:pt-1 md:text-right">{aside}</div>
      ) : null}
      <div className={cn("min-w-0", !aside && "md:col-start-2")}>
        {children}
      </div>
    </div>
  );
}

export function Section({
  id,
  index,
  title,
  lead,
  children,
  className,
  first,
  last,
}: {
  id: string;
  index: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(last && "pb-20 md:pb-28")}
    >
      <Container>
        <div
          className={cn(
            "thread pt-20 md:pt-28",
            first && "thread-first",
            !last && "pb-4",
          )}
        >
          <Row
            node="section"
            aside={
              <span className="eyebrow md:inline-block md:pt-1.5">{index}</span>
            }
          >
            <h2
              id={`${id}-title`}
              className="text-3xl font-semibold tracking-tight md:text-4xl"
            >
              {title}
            </h2>
            {lead ? (
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {lead}
              </p>
            ) : null}
          </Row>
          <div className={cn("mt-10 md:mt-14", className)}>{children}</div>
        </div>
      </Container>
    </section>
  );
}
