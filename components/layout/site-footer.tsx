import { ArrowUp } from "@phosphor-icons/react/dist/ssr";

import { Mark } from "@/components/brand/mark";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";

import { Container } from "./container";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mark className="size-8" />
          <div className="text-sm">
            <p>{dict.footer.colophon}</p>
            <p className="text-muted-foreground">
              {dict.footer.typefaces}{" "}
              <a
                href={siteConfig.source}
                target="_blank"
                rel="noopener"
                className="link text-foreground hover:text-brand"
              >
                {dict.footer.source}
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 font-mono text-xs text-muted-foreground sm:justify-end">
          <p>
            © {year} {siteConfig.name}. {dict.footer.rights}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 tracking-[0.08em] uppercase transition-colors hover:text-foreground"
          >
            {dict.footer.backToTop}
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
