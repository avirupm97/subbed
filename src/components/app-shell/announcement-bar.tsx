"use client";

import { useState } from "react";
import { IconArrowUpRight, IconBrandApple, IconX } from "@tabler/icons-react";
import { useFadeOut } from "@/components/ui/use-fade-out";
import type { Announcement } from "@/lib/types";

export function AnnouncementBar({ announcement }: { announcement: Announcement }) {
  const [dismissed, setDismissed] = useState(false);
  const [leaving, dismiss] = useFadeOut(() => setDismissed(true));
  if (dismissed) return null;

  return (
    <div
      className={`relative isolate flex h-9 items-center justify-center overflow-hidden bg-[#08090c] text-[13px] text-white transition-opacity duration-200 ${
        leaving ? "opacity-0" : ""
      }`}
    >
      <div aria-hidden="true" className="announce-glow">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <IconBrandApple size={15} className="mr-2" />
      <span className="announce-text font-medium tracking-[.005em]">{announcement.message}</span>
      <a
        href={announcement.href}
        className="announce-text ml-2 flex items-center gap-1 font-medium underline-offset-4 decoration-white/60 hover:underline"
      >
        {announcement.linkLabel}
        <IconArrowUpRight size={14} />
      </a>
      <button
        type="button"
        aria-label="Dismiss announcement"
        title="Dismiss"
        onClick={dismiss}
        className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
      >
        <IconX size={15} />
      </button>
    </div>
  );
}
