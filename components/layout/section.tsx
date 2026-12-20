import type { ReactNode } from "react";

import { Container } from "./container";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4">
      <Container className="pt-12">
        <h2 id={`${id}-title`} className="border-b pb-2 text-xl font-semibold">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </Container>
    </section>
  );
}
