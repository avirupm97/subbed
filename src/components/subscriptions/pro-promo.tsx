"use client";

import {
  IconBrandGoogle,
  IconBrandMedium,
  IconBrandSlack,
  IconNews,
  IconX,
} from "@tabler/icons-react";
import { useFadeOut } from "@/components/ui/use-fade-out";
import type { Promo, PromoPerk } from "@/lib/types";
import { useSubscriptions } from "./store";

const PERK_ICONS: Record<PromoPerk["icon"], typeof IconNews> = {
  medium: IconBrandMedium,
  slack: IconBrandSlack,
  news: IconNews,
  google: IconBrandGoogle,
};

export function ProPromo({ promo, compact = false }: { promo: Promo; compact?: boolean }) {
  const { dispatch } = useSubscriptions();
  const [leaving, hide] = useFadeOut(() => dispatch({ type: "hidePromo" }));

  const perks = (
    <ul
      className={`mt-2.5 grid gap-y-1.5 text-white/95 ${
        compact ? "grid-cols-2 gap-x-3 text-[12px]" : "grid-cols-[auto_auto] justify-start gap-x-8 text-[13px]"
      }`}
    >
      {promo.perks.map((perk) => {
        const Icon = PERK_ICONS[perk.icon];
        return (
          <li key={perk.icon} className="flex min-w-0 items-center gap-1.5">
            <Icon size={compact ? 13 : 14} className="shrink-0" />
            <span className="truncate" title={perk.detail}>
              {compact ? perk.shortLabel : perk.label}
            </span>
          </li>
        );
      })}
    </ul>
  );

  const cta = (
    <button
      type="button"
      className={`h-10 rounded-[10px] bg-white text-[14px] font-medium text-[#141414] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-colors hover:bg-white/90 ${
        compact ? "w-full" : "px-5"
      }`}
    >
      {promo.ctaLabel}
    </button>
  );

  return (
    <aside
      aria-label="Subbed Pro"
      className={`relative overflow-hidden text-white transition-opacity duration-200 ${
        compact ? "mb-1 rounded-[14px]" : "mb-2 rounded-[16px]"
      } ${leaving ? "opacity-0" : ""}`}
    >
      <div className={`absolute inset-0 ${compact ? "pro-bg-compact" : "pro-bg"}`} />
      {!compact && (
        <>
          <div className="pro-streak absolute -inset-10" />
          <div className="pro-streak-2 absolute -inset-10" />
        </>
      )}
      <div className="pro-grain absolute inset-0" />
      <button
        type="button"
        aria-label="Hide Subbed Pro offer"
        title="Hide"
        onClick={hide}
        className={`absolute z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/15 text-white hover:bg-black/30 ${
          compact ? "right-2.5 top-2.5" : "right-3 top-3"
        }`}
      >
        <IconX size={compact ? 15 : 16} />
      </button>

      {compact ? (
        <>
          <div className="pro-copy relative p-4 pr-12">
            <h2 className="text-[17px] font-medium leading-tight tracking-[-0.01em]">{promo.title}</h2>
            {perks}
          </div>
          <div className="relative px-4 pb-4">{cta}</div>
        </>
      ) : (
        <div className="relative flex items-center justify-between gap-6 py-5 pl-7 pr-14">
          <div className="pro-copy min-w-0 flex-1">
            <h2 className="text-[19px] font-medium leading-tight tracking-[-0.01em]">{promo.title}</h2>
            {perks}
          </div>
          <div className="flex shrink-0 items-center gap-4">{cta}</div>
        </div>
      )}
    </aside>
  );
}
