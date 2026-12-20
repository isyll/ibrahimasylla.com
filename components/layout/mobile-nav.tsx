"use client";

import { List, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { NavItem } from "./nav-links";
import { useActiveSection } from "./nav-links";

export function MobileNav({
  items,
  label,
  menuLabel,
}: {
  items: NavItem[];
  label: string;
  menuLabel: string;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const active = useActiveSection(items);

  useEffect(() => {
    const close = () => details.current?.removeAttribute("open");
    const onPointerDown = (event: PointerEvent) => {
      if (!details.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details ref={details} className="group relative md:hidden">
      <summary
        aria-label={menuLabel}
        className="flex size-9 cursor-pointer list-none items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <List aria-hidden="true" className="size-5 group-open:hidden" />
        <X aria-hidden="true" className="hidden size-5 group-open:block" />
      </summary>
      <nav
        aria-label={label}
        className="menu-panel absolute top-11 right-0 w-56 rounded-lg border bg-surface p-1.5 shadow-lg shadow-black/5"
      >
        <ul>
          {items.map((item) => {
            const current = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  onClick={() => details.current?.removeAttribute("open")}
                  className={cn(
                    "flex items-center justify-between rounded-md px-3 py-2.5 transition-colors hover:bg-muted",
                    current ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {item.label}
                  {current ? (
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-brand"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
}
