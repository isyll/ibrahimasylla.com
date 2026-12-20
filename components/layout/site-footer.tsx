import { siteConfig } from "@/config/site";

import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <Container className="py-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} {siteConfig.name}
      </Container>
    </footer>
  );
}
