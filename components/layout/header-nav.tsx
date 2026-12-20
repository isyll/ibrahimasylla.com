"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function HeaderNav({
  items,
  label,
  menuLabel,
  children,
}: {
  items: NavItem[];
  label: string;
  menuLabel: string;
  children: React.ReactNode;
}) {
  const [ids] = useState(() => items.map((item) => item.id));
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <nav aria-label={label} className="hidden md:block">
        <ul className="flex items-center text-[0.9375rem]">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className="nav-link inline-flex h-10 items-center px-3 text-muted-foreground transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        {children}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={menuLabel}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 items-center justify-center rounded-full border bg-surface md:hidden"
        >
          {open ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="menu-panel absolute inset-x-0 top-full bg-background md:hidden"
      >
        <div>
          <ul className="px-5 pt-1 pb-4 sm:px-8">
            {items.map((item) => (
              <li key={item.id} className="border-t first:border-t-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex h-12 items-center text-lg",
                    active === item.id ? "text-brand" : "text-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
