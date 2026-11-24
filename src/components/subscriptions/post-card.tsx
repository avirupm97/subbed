"use client";

import Image from "next/image";
import { IconPin, IconPinned } from "@tabler/icons-react";
import { Avatar } from "@/components/ui/avatar";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";
import { usePins } from "@/components/app-shell/pins-store";
import { PodcastMedia } from "./podcast-media";
import { useSubscriptions } from "./store";

type PostCardProps = {
  post: Post;
  first: boolean;
  compact?: boolean;
};

export function PostCard({ post, first, compact = false }: PostCardProps) {
  const { data, dispatch } = useSubscriptions();
  const pins = usePins();
  const author = data.authors[post.authorId];
  const source = post.sourceId ? data.sources[post.sourceId] : null;
  const pinned = pins.isPinned(post.id);
  const { media } = post;

  const pad = compact ? `${first ? "pt-2" : "pt-7"} pb-7` : `${first ? "pt-2" : "pt-8"} pb-8`;

  return (
    <article
      onClick={() => dispatch({ type: "markRead", postId: post.id })}
      className={`group/row cursor-pointer ${pad}`}
    >
      <header className={`flex h-10 items-center ${compact ? "gap-2.5" : "gap-3"}`}>
        <Avatar src={author.avatarUrl} alt={author.name} size={28} className="h-7 w-7 ring-1 ring-ink/10" />
        <h2 className={`font-medium ${compact ? "text-[15px]" : "text-[16px]"}`}>{source?.name ?? author.name}</h2>
        <button
          type="button"
          aria-pressed={pinned}
          aria-label={pinned ? "Unpin post" : "Pin post"}
          title={pinned ? "Unpin" : "Pin"}
          onClick={(e) => {
            e.stopPropagation();
            pins.toggle({ postId: post.id, title: post.title, avatarUrl: author.avatarUrl });
          }}
          className={`ml-auto flex items-center justify-center rounded-full transition-[opacity,background-color,color] duration-150 ${
            compact
              ? "-mr-1.5 h-9 w-9 text-ink/60"
              : "h-8 w-8 text-ink/70 opacity-0 hover:bg-mist/40 hover:text-fg focus-visible:opacity-100 group-hover/row:opacity-100"
          } ${pinned ? "bg-amber/22 text-amber-deep! hover:bg-amber/22" : ""}`}
        >
          {pinned ? <IconPinned size={compact ? 18 : 17} /> : <IconPin size={compact ? 18 : 17} />}
        </button>
      </header>

      <div className={compact ? "" : "mt-2"}>
        {media?.type === "video" && <PodcastMedia media={media} compact={compact} eager={first} />}
        {media?.type === "image" && (
          <Image
            src={media.url}
            alt={media.alt}
            width={1400}
            height={compact ? 400 : 680}
            sizes={compact ? "100vw" : "760px"}
            quality={80}
            loading={first ? "eager" : undefined}
            className={`w-full rounded-[6px] object-cover ${
              compact
                ? "mt-2 h-[200px]"
                : "h-[340px] transition-[filter] duration-200 group-hover/row:brightness-[.96]"
            }`}
          />
        )}

        <div className={`relative ${compact ? "mt-3.5" : "mt-4"}`}>
          <h3
            className={`font-serif font-medium leading-[1.25] tracking-[-0.01em] ${
              compact ? "line-clamp-3 text-[22px]" : "line-clamp-2 text-[26px]"
            }`}
          >
            {post.title}
          </h3>
        </div>
        <p className={`text-ink/70 ${compact ? "mt-1.5 text-[13px]" : "mt-2 text-[14px]"}`}>
          {post.byline ?? author.name}
        </p>
        <p
          className={`line-clamp-2 font-serif text-ink/70 ${
            compact ? "mt-1 text-[16px] leading-[1.5]" : "mt-1.5 text-[17px] leading-[1.55]"
          }`}
        >
          {post.excerpt}
        </p>
        <p className={`text-ink/70 ${compact ? "mt-2.5 text-[12px]" : "mt-3 text-[13px]"}`}>
          {formatDate(post.publishedAt)}
        </p>
      </div>
    </article>
  );
}
