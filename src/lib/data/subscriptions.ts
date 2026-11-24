import type { SubscriptionsPageData } from "@/lib/types";
import * as dummy from "./dummy";

const byId = <T extends { id: string }>(rows: T[]) =>
  Object.fromEntries(rows.map((row) => [row.id, row])) as Record<string, T>;

/**
 * Loads the Subscriptions tab for the signed-in viewer.
 * Backed by dummy data for now; this is the only function to swap for
 * database queries once auth and storage land.
 */
export async function getSubscriptionsPageData(): Promise<SubscriptionsPageData> {
  return {
    asOf: dummy.asOf,
    promo: dummy.promo,
    topics: dummy.topics,
    authors: byId(dummy.authors),
    sources: byId(dummy.sources),
    posts: byId(dummy.posts),
    subscriptions: dummy.subscriptions,
    feedPostIds: dummy.feedPostIds,
    readPostIds: dummy.readPostIds,
    topPickPostIds: dummy.topPickPostIds,
    recommendedSourceIds: dummy.recommendedSourceIds,
  };
}
