"use client";

import type { ReactNode } from "react";
import { PostCard } from "./post-card";
import { ProPromo } from "./pro-promo";
import { RecommendedStrip } from "./recommended";
import { useSubscriptions, useVisibleFeed } from "./store";

/**
 * Filtered, sorted posts with inline modules: the Pro promo after the
 * second post and, on mobile, recommendations after the third.
 */
export function PostFeed({ compact = false }: { compact?: boolean }) {
  const { data, state } = useSubscriptions();
  const posts = useVisibleFeed();

  const items: ReactNode[] = posts.map((post, i) => (
    <PostCard key={post.id} post={post} first={i === 0} compact={compact} />
  ));

  const inserts: { at: number; node: ReactNode }[] = [];
  if (data.promo && !state.promoHidden) {
    inserts.push({ at: 2, node: <ProPromo key="promo" promo={data.promo} compact={compact} /> });
  }
  if (compact) {
    inserts.push({ at: 3, node: <RecommendedStrip key="recommended" /> });
  }
  // Insert from the back so earlier positions stay valid.
  for (const { at, node } of [...inserts].reverse()) {
    items.splice(Math.min(at, posts.length), 0, node);
  }

  return <div className={`flex flex-col ${compact ? "mt-4 px-5" : "mt-6"}`}>{items}</div>;
}
