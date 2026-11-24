"use client";

import Image from "next/image";
import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import { IconCheck, IconPlus, IconX } from "@tabler/icons-react";
import { Avatar } from "@/components/ui/avatar";
import { useFadeOut } from "@/components/ui/use-fade-out";
import type { Source } from "@/lib/types";
import { useSubscriptions } from "./store";

function useRecommendations(limit?: number) {
  const { data, state } = useSubscriptions();
  const dismissed = new Set(state.dismissedSourceIds);
  return data.recommendedSourceIds
    .filter((id) => !dismissed.has(id))
    .slice(0, limit)
    .map((id) => {
      const source = data.sources[id];
      return {
        source,
        author: data.authors[source.authorId],
        subscribed: state.subscribedSourceIds.includes(id),
      };
    });
}

/** Desktop: card in the right column with Subscribe and Dismiss. */
export function RecommendedCard() {
  const recommendations = useRecommendations(5);
  if (recommendations.length === 0) return null;

  return (
    <section
      aria-label="Recommended for you"
      className="sticky top-[88px] mt-10 rounded-[10px] border border-ink/12 bg-white/60 px-4 py-5"
    >
      <h2 className="text-[17px] font-medium">Recommended for you</h2>
      <ul className="mt-4 flex flex-col gap-4">
        {recommendations.map((rec) => (
          <RecommendationRow key={rec.source.id} {...rec} />
        ))}
      </ul>
    </section>
  );
}

function RecommendationRow({
  source,
  author,
  subscribed,
}: ReturnType<typeof useRecommendations>[number]) {
  const { dispatch } = useSubscriptions();
  const [leaving, dismiss] = useFadeOut(() =>
    dispatch({ type: "dismissRecommendation", sourceId: source.id }),
  );

  return (
    <li className={`flex items-center gap-3 transition-opacity duration-200 ${leaving ? "opacity-0" : ""}`}>
      <Avatar src={author.avatarUrl} alt={author.name} size={40} className="h-10 w-10 ring-1 ring-ink/10" />
      <div className="min-w-0 flex-1">
        <p className="flex min-w-0 items-center gap-1 text-[14px] font-medium">
          <span className="truncate">{author.name}</span>
          {author.verified && (
            <span title="Verified" className="flex shrink-0 text-amber">
              <SealCheck weight="fill" size={15} />
            </span>
          )}
        </p>
        <p className="truncate text-[13px] text-ink/70">{source.name}</p>
      </div>
      <button
        type="button"
        aria-pressed={subscribed}
        onClick={() => dispatch({ type: "toggleSubscribe", sourceId: source.id })}
        className={`h-8 shrink-0 rounded-[6px] px-3 text-[13px] font-medium transition-colors ${
          subscribed ? "bg-ink/8 text-fg" : "bg-amber/25 text-amber-deep hover:bg-amber/40"
        }`}
      >
        {subscribed ? "Subscribed" : "Subscribe"}
      </button>
      <button
        type="button"
        aria-label={`Dismiss ${author.name}`}
        title="Dismiss"
        onClick={dismiss}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink/70 hover:bg-mist/35"
      >
        <IconX size={16} />
      </button>
    </li>
  );
}

/** Mobile: horizontal row in the feed; tap to subscribe. */
export function RecommendedStrip() {
  const recommendations = useRecommendations();
  if (recommendations.length === 0) return null;

  return (
    <section aria-label="Recommended for you" className="relative pb-7 pt-6">
      <h2 className="text-[17px] font-medium">Recommended for you</h2>
      <ul className="scrollbar-none -mx-5 mt-3.5 flex gap-3 overflow-x-auto scroll-smooth px-5">
        {recommendations.map((rec, i) => (
          <li key={rec.source.id} className={i === recommendations.length - 1 ? "pr-5" : ""}>
            <RecommendationBubble {...rec} />
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute -right-5 top-[58px] h-[90px] w-10 bg-linear-to-l from-paper to-transparent" />
    </section>
  );
}

function RecommendationBubble({
  source,
  author,
  subscribed,
}: {
  source: Source;
  author: { name: string };
  subscribed: boolean;
}) {
  const { dispatch } = useSubscriptions();

  return (
    <button
      type="button"
      aria-pressed={subscribed}
      aria-label={`${subscribed ? "Unsubscribe from" : "Subscribe to"} ${source.name}`}
      onClick={(e) => {
        e.stopPropagation();
        dispatch({ type: "toggleSubscribe", sourceId: source.id });
      }}
      className="group/rec flex w-[72px] flex-col items-center gap-1.5"
    >
      <span
        className={`relative block h-[62px] w-[62px] rounded-full p-[2.5px] transition-[background] duration-200 ${
          subscribed ? "ring-new" : "bg-ink/16"
        }`}
      >
        <span className="block h-full w-full rounded-full bg-paper p-[2px]">
          <Image
            src={source.avatarUrl}
            alt={source.name}
            width={64}
            height={64}
            className="h-full w-full rounded-full object-cover"
          />
        </span>
        <span
          className={`absolute -right-0.5 bottom-0 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-paper transition-[background-color,color,transform] duration-150 group-active/rec:scale-90 ${
            subscribed ? "bg-ink text-white" : "bg-amber text-fg"
          }`}
        >
          {subscribed ? <IconCheck size={12} /> : <IconPlus size={12} />}
        </span>
      </span>
      <span className="w-full truncate text-center text-[11px] font-medium">{source.name}</span>
      <span
        className={`-mt-1 w-full truncate text-center text-[10px] ${
          subscribed ? "font-medium text-amber-deep" : "text-ink/60"
        }`}
      >
        {subscribed ? "Subscribed" : author.name}
      </span>
    </button>
  );
}
