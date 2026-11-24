// Domain types. Each entity mirrors a future database table; viewer state
// (reads, pins, subscriptions) is kept separate from shared content.

export type Author = {
  id: string;
  name: string;
  avatarUrl: string;
  verified: boolean;
};

export type SourceKind = "newsletter" | "video_podcast";

export type Source = {
  id: string;
  name: string;
  kind: SourceKind;
  avatarUrl: string;
  authorId: string;
};

export type Topic = {
  id: string;
  label: string;
  /** Used in the compact filter button on mobile. */
  shortLabel: string;
};

export type PostMedia =
  | { type: "image"; url: string; alt: string }
  | {
      type: "video";
      posterUrl: string;
      videoUrl: string;
      alt: string;
      episodeLabel: string;
      duration: string;
    };

export type Post = {
  id: string;
  /** Null for posts an author publishes outside a publication. */
  sourceId: string | null;
  authorId: string;
  /** Overrides the author name, e.g. when a guest co-hosts. */
  byline?: string;
  topicId: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  memberOnly: boolean;
  media: PostMedia | null;
};

export type Subscription = {
  sourceId: string;
  hasUnseenPosts: boolean;
};

export type Viewer = {
  id: string;
  name: string;
  avatarUrl: string;
  inviteCode: string;
};

export type PromoPerk = {
  icon: "medium" | "slack" | "news" | "google";
  label: string;
  shortLabel: string;
  detail?: string;
};

export type Promo = {
  title: string;
  ctaLabel: string;
  perks: PromoPerk[];
};

export type Announcement = {
  message: string;
  linkLabel: string;
  href: string;
};

export type PinnedPost = {
  postId: string;
  title: string;
  avatarUrl: string;
};

/** Viewer-wide data shown on every tab: header, sidebar, drawer. */
export type AppShellData = {
  viewer: Viewer;
  announcement: Announcement | null;
  pinned: PinnedPost[];
  following: Author[];
};

/** Everything the Subscriptions tab needs, already joined. */
export type SubscriptionsPageData = {
  /** Reference time for relative dates ("15h ago"). */
  asOf: string;
  promo: Promo | null;
  topics: Topic[];
  authors: Record<string, Author>;
  sources: Record<string, Source>;
  posts: Record<string, Post>;
  subscriptions: Subscription[];
  feedPostIds: string[];
  readPostIds: string[];
  topPickPostIds: string[];
  recommendedSourceIds: string[];
};
