import type { ReactNode } from "react";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { Avatar } from "@/components/ui/avatar";
import type { AppShellData } from "@/lib/types";
import { AnnouncementBar } from "./announcement-bar";
import { FollowingList } from "./following-list";
import { MobileHeader } from "./mobile-header";
import { BottomTabs, SidebarNav } from "./nav-links";
import { PinnedList } from "./pinned-list";
import { PinsProvider } from "./pins-store";
import { ReferralCard } from "./referral-card";

const SHELL = "mx-auto w-full max-w-[1480px]";

/**
 * Chrome shared by every tab. Desktop (lg+) gets the announcement bar,
 * header and sidebar; mobile gets the top bar, drawer and bottom tabs.
 */
export function AppShell({ shell, children }: { shell: AppShellData; children: ReactNode }) {
  return (
    <PinsProvider initial={shell.pinned}>
      <div className="flex min-h-dvh flex-col">
        {shell.announcement && (
          <div className="hidden lg:block">
            <AnnouncementBar announcement={shell.announcement} />
          </div>
        )}

        <header className="sticky top-0 z-30 hidden h-16 items-center border-b border-ink/10 bg-paper lg:flex">
          <div className={`${SHELL} flex h-full items-center`}>
            <div className="flex w-[224px] items-center pl-6">
              <span className="font-serif text-[28px] font-semibold tracking-[-0.02em]">Subbed</span>
            </div>
            <div className="flex flex-1 items-center justify-between pl-12 pr-10">
              <label className="flex h-9 w-[360px] items-center gap-2 rounded-full bg-mist/40 px-3 focus-within:bg-white focus-within:ring-1 focus-within:ring-ink/30">
                <IconSearch size={18} className="shrink-0 text-ink/70" />
                <input
                  type="text"
                  aria-label="Search"
                  placeholder="Search titles, authors, senders, tags"
                  className="w-full bg-transparent text-[14px] outline-none placeholder:text-ink/60"
                />
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-white transition-colors hover:bg-black"
                >
                  <IconPlus size={18} />
                  Add source
                </button>
                <Avatar src={shell.viewer.avatarUrl} alt="Your account" size={36} className="h-9 w-9" />
              </div>
            </div>
          </div>
        </header>

        <MobileHeader shell={shell} />

        <div className={`${SHELL} flex flex-1`}>
          <aside className="hidden w-[224px] shrink-0 p-5 lg:block">
            <SidebarNav />
            <div className="my-5 border-t border-ink/10" />
            <PinnedList />
            <div className="my-5 border-t border-ink/10" />
            <div className="sticky top-[84px]">
              <FollowingList authors={shell.following} />
              <ReferralCard inviteCode={shell.viewer.inviteCode} />
            </div>
          </aside>
          <div className="min-w-0 flex-1">{children}</div>
        </div>

        <BottomTabs />
      </div>
    </PinsProvider>
  );
}
