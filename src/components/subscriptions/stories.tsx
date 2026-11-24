"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { IconChevronRight, IconPlayerPlay } from "@tabler/icons-react";
import { useStories, useSubscriptions } from "./store";

export function Stories({ compact = false }: { compact?: boolean }) {
  const { dispatch } = useSubscriptions();
  const stories = useStories();
  const list = useRef<HTMLUListElement>(null);
  const firstId = stories[0]?.source.id;

  // A freshly subscribed source lands at the front; bring it into view.
  useEffect(() => {
    list.current?.scrollTo({ left: 0 });
  }, [firstId]);

  const ring = compact ? "w-[62px] h-[62px]" : "w-[70px] h-[70px]";

  return (
    <section aria-label="Your subscriptions" className={`group/stories relative ${compact ? "mt-4" : "mt-3 mb-5"}`}>
      <ul
        ref={list}
        className={`scrollbar-none flex overflow-x-auto scroll-smooth pb-1 ${compact ? "gap-3 px-5" : "gap-4 pr-16"}`}
      >
        {stories.map(({ source, seen, isNew }, i) => (
          <li
            key={source.id}
            className={`${isNew ? "animate-pin-in" : ""} ${compact && i === stories.length - 1 ? "pr-5" : ""}`}
          >
            <button
              type="button"
              onClick={() => dispatch({ type: "markSeen", sourceId: source.id })}
              className={`group/story flex flex-col items-center gap-1.5 ${compact ? "w-[66px]" : "w-[76px]"}`}
            >
              <span className={`relative block rounded-full p-[2.5px] ${ring} ${seen ? "bg-mist" : "ring-new"}`}>
                <span className={`block h-full w-full rounded-full bg-paper ${compact ? "p-[2px]" : "p-[2.5px]"}`}>
                  <Image
                    src={source.avatarUrl}
                    alt={source.name}
                    width={64}
                    height={64}
                    className={`h-full w-full rounded-full object-cover ${
                      compact ? "" : "transition-transform duration-200 group-hover/story:scale-[1.04]"
                    }`}
                  />
                </span>
                {source.kind === "video_podcast" && (
                  <span
                    title="Video podcast"
                    className={`absolute -right-0.5 bottom-0 flex items-center justify-center rounded-full border-2 border-paper bg-ink text-white ${
                      compact ? "h-[22px] w-[22px]" : "h-6 w-6"
                    }`}
                  >
                    <IconPlayerPlay size={compact ? 11 : 12} />
                  </span>
                )}
              </span>
              <span
                className={`w-full truncate text-center ${compact ? "text-[11px]" : "text-[12px]"} ${
                  seen ? "font-normal text-ink/65" : "font-medium"
                }`}
              >
                {source.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {compact ? (
        <div className="pointer-events-none absolute right-0 top-0 h-[68px] w-10 bg-linear-to-l from-paper to-transparent" />
      ) : (
        <>
          <div className="pointer-events-none absolute right-0 top-0 h-[76px] w-20 bg-linear-to-l from-paper via-paper/90 to-transparent" />
          <button
            type="button"
            aria-label="Scroll subscriptions"
            onClick={() => list.current?.scrollBy({ left: 320, behavior: "smooth" })}
            className="pointer-events-none absolute right-0 top-[19px] flex h-8 w-8 -translate-x-1 items-center justify-center rounded-full border border-ink/15 bg-white opacity-0 shadow-[0_2px_8px_rgba(51,51,51,0.12)] transition-[opacity,transform] duration-200 hover:border-ink/40 focus-visible:pointer-events-auto focus-visible:translate-x-0 focus-visible:opacity-100 group-hover/stories:pointer-events-auto group-hover/stories:translate-x-0 group-hover/stories:opacity-100"
          >
            <IconChevronRight size={16} />
          </button>
        </>
      )}
    </section>
  );
}
