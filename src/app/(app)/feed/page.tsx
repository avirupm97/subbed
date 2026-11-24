import type { Metadata } from "next";
import { IconRss } from "@tabler/icons-react";
import { ComingSoon } from "@/components/app-shell/coming-soon";

export const metadata: Metadata = { title: "Feed" };

export default function FeedPage() {
  return (
    <ComingSoon
      title="Feed"
      icon={IconRss}
      heading="Follow RSS feeds"
      description="Add any site's RSS feed and read its posts here, alongside your newsletters and podcasts."
    />
  );
}
