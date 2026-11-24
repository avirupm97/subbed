"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./nav-items";

/** Desktop sidebar navigation. */
export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex flex-col gap-2">
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex h-11 items-center gap-3 rounded-[6px] px-3 text-[15px] ${
              current ? "bg-amber font-medium" : "transition-colors hover:bg-mist/35"
            }`}
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

/** Mobile bottom tab bar. */
export function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-30 grid h-[68px] grid-cols-3 border-t border-ink/10 bg-paper pb-2 lg:hidden"
    >
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] ${
              current ? "font-medium" : "text-ink/70"
            }`}
          >
            <span className={`flex h-7 w-14 items-center justify-center rounded-full ${current ? "bg-amber" : ""}`}>
              <Icon size={19} />
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
