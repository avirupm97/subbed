"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { IconMicrophone } from "@tabler/icons-react";
import type { PostMedia } from "@/lib/types";

type VideoMedia = Extract<PostMedia, { type: "video" }>;

/** Poster with a muted preview clip: plays on hover (desktop) or tap (mobile). */
export function PodcastMedia({
  media,
  compact = false,
  eager = false,
}: {
  media: VideoMedia;
  compact?: boolean;
  eager?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    clearTimeout(resetTimer.current);
    setPlaying(true);
    video.current?.play().catch(() => {});
  };

  const stop = () => {
    setPlaying(false);
    resetTimer.current = setTimeout(() => {
      if (!video.current) return;
      video.current.pause();
      video.current.currentTime = 0;
    }, 300);
  };

  return (
    <div
      onMouseEnter={compact ? undefined : start}
      onMouseLeave={compact ? undefined : stop}
      onClick={
        compact
          ? (e) => {
              e.stopPropagation();
              if (playing) stop();
              else start();
            }
          : undefined
      }
      className={`relative w-full overflow-hidden rounded-[6px] bg-[#1f1f1f] ${compact ? "mt-2 h-[200px]" : "h-[340px]"}`}
    >
      <Image
        src={media.posterUrl}
        alt={media.alt}
        fill
        sizes={compact ? "100vw" : "760px"}
        quality={80}
        loading={eager ? "eager" : undefined}
        className={`object-cover ${compact ? "" : "transition-[filter] duration-200 group-hover/row:brightness-[.96]"}`}
      />
      <video
        ref={video}
        aria-hidden="true"
        src={media.videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-black/20" />
      <span
        className={`absolute flex items-center rounded-full bg-black/60 font-medium text-white backdrop-blur-sm ${
          compact ? "left-3 top-3 h-6 gap-1 px-2 text-[11px]" : "left-4 top-4 h-7 gap-1.5 px-2.5 text-[12px]"
        }`}
      >
        <IconMicrophone size={compact ? 13 : 14} />
        Video podcast
      </span>
      <button
        type="button"
        aria-label="Play episode"
        className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_6px_24px_rgba(0,0,0,0.3)] transition-opacity duration-250 ${
          compact ? "h-[60px] w-[60px]" : "h-[76px] w-[76px]"
        } ${playing ? "pointer-events-none opacity-0" : ""}`}
      >
        <span
          className={`block h-0 w-0 border-y-transparent border-l-ink ${
            compact ? "ml-[5px] border-y-[11px] border-l-[17px]" : "ml-[6px] border-y-[14px] border-l-[22px]"
          }`}
        />
      </button>
      <div
        className={`pointer-events-none absolute flex items-center justify-between text-white ${
          compact ? "inset-x-3 bottom-3" : "inset-x-4 bottom-4"
        }`}
      >
        <span className={`font-medium ${compact ? "text-[12px]" : "text-[13px]"}`}>{media.episodeLabel}</span>
        <span
          className={`flex h-6 items-center rounded-[4px] bg-black/70 px-2 font-medium tabular-nums ${
            compact ? "text-[11px]" : "text-[12px]"
          }`}
        >
          {media.duration}
        </span>
      </div>
    </div>
  );
}
