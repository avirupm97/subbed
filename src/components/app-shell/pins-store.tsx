"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { PinnedPost } from "@/lib/types";

type PinsContextValue = {
  pinned: PinnedPost[];
  /** Post ids pinned when the app loaded; later pins animate in. */
  initialIds: ReadonlySet<string>;
  isPinned: (postId: string) => boolean;
  toggle: (post: PinnedPost) => void;
};

const PinsContext = createContext<PinsContextValue | null>(null);

export function PinsProvider({ initial, children }: { initial: PinnedPost[]; children: ReactNode }) {
  const [pinned, setPinned] = useState(initial);
  const [initialIds] = useState(() => new Set(initial.map((p) => p.postId)));

  const value = useMemo<PinsContextValue>(
    () => ({
      pinned,
      initialIds,
      isPinned: (postId) => pinned.some((p) => p.postId === postId),
      toggle: (post) =>
        setPinned((list) =>
          list.some((p) => p.postId === post.postId)
            ? list.filter((p) => p.postId !== post.postId)
            : [post, ...list],
        ),
    }),
    [pinned, initialIds],
  );

  return <PinsContext value={value}>{children}</PinsContext>;
}

export function usePins() {
  const ctx = useContext(PinsContext);
  if (!ctx) throw new Error("usePins must be used inside PinsProvider");
  return ctx;
}
