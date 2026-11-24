import type { Metadata } from "next";
import { IconBookmark } from "@tabler/icons-react";
import { ComingSoon } from "@/components/app-shell/coming-soon";

export const metadata: Metadata = { title: "Bookmarked" };

export default function BookmarkedPage() {
  return (
    <ComingSoon
      title="Bookmarked"
      icon={IconBookmark}
      heading="Save posts to read later"
      description="Bookmark any post from your subscriptions and it will be kept here in one list."
    />
  );
}
