"use client";

import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import type { SubscriptionsPageData } from "@/lib/types";

export type StatusFilter = "all" | "unread" | "read";
export type SortOrder = "newest" | "oldest";

type State = {
  readPostIds: string[];
  seenSourceIds: string[];
  /** Sources subscribed from recommendations this session, newest first. */
  subscribedSourceIds: string[];
  dismissedSourceIds: string[];
  promoHidden: boolean;
  status: StatusFilter;
  topic: string;
  sort: SortOrder;
};

type Action =
  | { type: "markRead"; postId: string }
  | { type: "markSeen"; sourceId: string }
  | { type: "toggleSubscribe"; sourceId: string }
  | { type: "dismissRecommendation"; sourceId: string }
  | { type: "hidePromo" }
  | { type: "setStatus"; value: StatusFilter }
  | { type: "setTopic"; value: string }
  | { type: "setSort"; value: SortOrder };

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [id, ...list];

const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "markRead":
      return { ...state, readPostIds: add(state.readPostIds, action.postId) };
    case "markSeen":
      return { ...state, seenSourceIds: add(state.seenSourceIds, action.sourceId) };
    case "toggleSubscribe":
      return { ...state, subscribedSourceIds: toggle(state.subscribedSourceIds, action.sourceId) };
    case "dismissRecommendation":
      return { ...state, dismissedSourceIds: add(state.dismissedSourceIds, action.sourceId) };
    case "hidePromo":
      return { ...state, promoHidden: true };
    case "setStatus":
      return { ...state, status: action.value };
    case "setTopic":
      return { ...state, topic: action.value };
    case "setSort":
      return { ...state, sort: action.value };
  }
}

type ContextValue = {
  data: SubscriptionsPageData;
  state: State;
  dispatch: React.Dispatch<Action>;
};

const SubscriptionsContext = createContext<ContextValue | null>(null);

export function SubscriptionsProvider({
  data,
  children,
}: {
  data: SubscriptionsPageData;
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, data, (d): State => ({
    readPostIds: d.readPostIds,
    seenSourceIds: d.subscriptions.filter((s) => !s.hasUnseenPosts).map((s) => s.sourceId),
    subscribedSourceIds: [],
    dismissedSourceIds: [],
    promoHidden: false,
    status: "all",
    topic: "all",
    sort: "newest",
  }));

  const value = useMemo(() => ({ data, state, dispatch }), [data, state]);
  return <SubscriptionsContext value={value}>{children}</SubscriptionsContext>;
}

export function useSubscriptions() {
  const ctx = useContext(SubscriptionsContext);
  if (!ctx) throw new Error("useSubscriptions must be used inside SubscriptionsProvider");
  return ctx;
}

/** Feed posts after the status/topic filters and sort order are applied. */
export function useVisibleFeed() {
  const { data, state } = useSubscriptions();
  return useMemo(() => {
    const read = new Set(state.readPostIds);
    return data.feedPostIds
      .map((id) => data.posts[id])
      .filter((post) => state.topic === "all" || post.topicId === state.topic)
      .filter((post) =>
        state.status === "all" ? true : state.status === "read" ? read.has(post.id) : !read.has(post.id),
      )
      .sort((a, b) => {
        const diff = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
        return state.sort === "newest" ? diff : -diff;
      });
  }, [data, state.readPostIds, state.topic, state.status, state.sort]);
}

/** Subscriptions shown in the stories row, with fresh subscribes first. */
export function useStories() {
  const { data, state } = useSubscriptions();
  return useMemo(() => {
    const seen = new Set(state.seenSourceIds);
    const ids = [
      ...state.subscribedSourceIds.filter((id) => !data.subscriptions.some((s) => s.sourceId === id)),
      ...data.subscriptions.map((s) => s.sourceId),
    ];
    return ids.map((id) => ({
      source: data.sources[id],
      seen: seen.has(id),
      isNew: state.subscribedSourceIds.includes(id),
    }));
  }, [data, state.seenSourceIds, state.subscribedSourceIds]);
}
