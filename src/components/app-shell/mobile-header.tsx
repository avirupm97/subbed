"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IconMenu2, IconPlus, IconSearch, IconX } from "@tabler/icons-react";
import { Avatar } from "@/components/ui/avatar";
import type { AppShellData } from "@/lib/types";
import { FollowingList } from "./following-list";
import { PinnedList } from "./pinned-list";

const DRAWER_FOLLOWING_LIMIT = 6;

/** Mobile top bar plus the slide-in drawer with Pinned and Following. */
export function MobileHeader({ shell }: { shell: AppShellData }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="flex h-14 items-center gap-1 border-b border-ink/10 bg-paper px-3 lg:hidden">
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full"
        >
          <IconMenu2 size={22} />
        </button>
        <span className="ml-0.5 font-serif text-[24px] font-semibold tracking-[-0.02em]">Subbed</span>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-full">
            <IconSearch size={21} />
          </button>
          <button
            type="button"
            aria-label="Add source"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white"
          >
            <IconPlus size={19} />
          </button>
          <Avatar src={shell.viewer.avatarUrl} alt="Your account" size={32} className="ml-1.5 h-8 w-8" />
        </div>
      </header>

      <div
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        className={`fixed inset-0 z-40 lg:hidden ${drawerOpen ? "visible" : "invisible delay-300"} transition-[visibility]`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-black/35 transition-opacity duration-250 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 w-[300px] overflow-y-auto bg-paper shadow-[8px_0_32px_rgba(0,0,0,0.18)] transition-transform duration-[280ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-ink/10 px-4">
            <span className="font-serif text-[24px] font-semibold tracking-[-0.02em]">Subbed</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full"
            >
              <IconX size={20} />
            </button>
          </div>
          <div className="px-3 py-4">
            <PinnedList compact />
            <div className="my-4 border-t border-ink/10" />
            <FollowingList authors={shell.following.slice(0, DRAWER_FOLLOWING_LIMIT)} compact />
          </div>
        </div>
      </div>
    </>
  );
}
