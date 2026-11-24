"use client";

import { useEffect, useRef, useState } from "react";
import { IconCheck, IconGift, IconLink } from "@tabler/icons-react";

export function ReferralCard({ inviteCode }: { inviteCode: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const url = `${window.location.origin}/invite/${inviteCode}`;
    await navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section aria-label="Refer a friend" className="mt-6 rounded-[10px] border border-ink/12 bg-white/60 p-4">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber/25 text-amber-deep">
        <IconGift size={17} />
      </span>
      <h3 className="mt-3 text-[14px] font-medium leading-[1.35]">Share Subbed with your friends</h3>
      <p className="mt-1 text-[13px] leading-[1.45] text-ink/70">Refer and get 1 month of Subbed Pro on us.</p>
      <button
        type="button"
        onClick={copy}
        className="mt-3 flex h-8 w-full items-center justify-center gap-1.5 rounded-[6px] bg-ink text-[13px] font-medium text-white transition-colors hover:bg-black"
      >
        {copied ? <IconCheck size={15} /> : <IconLink size={15} />}
        <span aria-live="polite">{copied ? "Link copied" : "Copy invite link"}</span>
      </button>
    </section>
  );
}
