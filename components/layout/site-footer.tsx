import { ArrowUp } from "lucide-react";

import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";

import { Container } from "./container";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t">
      <Container className="flex items-center justify-between gap-4 py-8 text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          {dict.footer.backToTop}
          <ArrowUp
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </a>
      </Container>
    </footer>
  );
}
