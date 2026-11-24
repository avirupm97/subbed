"use client";

import { Avatar } from "@/components/ui/avatar";
import { usePins } from "./pins-store";

export function PinnedList({ compact = false }: { compact?: boolean }) {
  const { pinned, initialIds } = usePins();

  return (
    <section aria-label="Pinned">
      <h3 className="px-3 text-[13px] font-medium text-ink/60">Pinned</h3>
      <ul className={`mt-2 flex flex-col ${compact ? "" : "gap-0.5"}`}>
        {pinned.map((post) => (
          <li key={post.postId} className={initialIds.has(post.postId) ? "" : "animate-pin-in"}>
            <a
              href="#"
              className={`flex items-start gap-3 rounded-[6px] px-3 text-[14px] leading-[1.35] text-ink/85 ${
                compact ? "min-h-11 py-2" : "py-[7px] transition-colors hover:bg-mist/35 hover:text-fg"
              }`}
            >
              <Avatar src={post.avatarUrl} size={20} className="mt-px h-5 w-5" />
              <span className="line-clamp-2" title={post.title}>
                {post.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
