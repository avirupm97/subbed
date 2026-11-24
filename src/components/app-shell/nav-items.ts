import { IconBookmark, IconMail, IconRss } from "@tabler/icons-react";

export const NAV_ITEMS = [
  { label: "Subscriptions", href: "/", icon: IconMail },
  { label: "Bookmarked", href: "/bookmarked", icon: IconBookmark },
  { label: "Feed", href: "/feed", icon: IconRss },
] as const;
