import type {
  Announcement,
  Author,
  Post,
  Promo,
  Source,
  Subscription,
  Topic,
  Viewer,
} from "@/lib/types";

// Placeholder content until auth and storage are wired up.

const avatar = (img: number) => `https://i.pravatar.cc/160?img=${img}`;
const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

export const asOf = "2026-11-10T18:00:00.000Z";

export const viewer: Viewer = {
  id: "avirup-m",
  name: "Avirup Mukherjee",
  avatarUrl: "https://i.pravatar.cc/160?u=avirup-m",
  inviteCode: "avirup-m",
};

export const announcement: Announcement = {
  message: "Introducing Subbed for iOS.",
  linkLabel: "Visit App Store",
  href: "#",
};

export const promo: Promo = {
  title: "Subbed Pro is now available",
  ctaLabel: "Upgrade for $12/mo",
  perks: [
    { icon: "medium", label: "Medium Pro for 1 year", shortLabel: "Medium Pro, 1 year" },
    { icon: "slack", label: "Private readers' Slack", shortLabel: "Readers' Slack" },
    {
      icon: "news",
      label: "3 magazine prints, 6 mo",
      shortLabel: "3 magazine prints",
      detail: "The New Yorker, Vogue and National Geographic print, 6 months",
    },
    {
      icon: "google",
      label: "Google AI Pro, 50% off",
      shortLabel: "Google AI Pro, 50% off",
      detail: "Google AI Pro at 50% off for 1 year",
    },
  ],
};

export const topics: Topic[] = [
  { id: "health", label: "Health & Wellness", shortLabel: "Health" },
  { id: "travel", label: "Travel", shortLabel: "Travel" },
  { id: "baking", label: "Baking", shortLabel: "Baking" },
  { id: "extreme", label: "Extreme sports", shortLabel: "Extreme sports" },
  { id: "climate", label: "Climate change", shortLabel: "Climate" },
];

export const authors: Author[] = [
  { id: "maya-okafor", name: "Dr. Maya Okafor", avatarUrl: avatar(47), verified: false },
  { id: "elena-marchetti", name: "Elena Marchetti", avatarUrl: avatar(44), verified: false },
  { id: "theo-lindqvist", name: "Theo Lindqvist", avatarUrl: avatar(12), verified: false },
  { id: "ines-halvorsen", name: "Dr. Ines Halvorsen", avatarUrl: avatar(32), verified: false },
  { id: "priya-natarajan", name: "Priya Natarajan", avatarUrl: avatar(25), verified: false },
  { id: "marcus-bell", name: "Marcus Bell", avatarUrl: avatar(59), verified: false },
  { id: "hana-sato", name: "Hana Sato", avatarUrl: avatar(9), verified: false },
  { id: "amara-okonjo-reyes", name: "Amara Okonjo-Reyes", avatarUrl: avatar(5), verified: false },
  { id: "jonah-pike", name: "Jonah Pike", avatarUrl: avatar(8), verified: false },
  { id: "sofia-brandt", name: "Sofia Brandt", avatarUrl: avatar(16), verified: false },
  { id: "kai-moreno", name: "Kai Moreno", avatarUrl: avatar(33), verified: false },
  { id: "ruth-adeyemi", name: "Ruth Adeyemi", avatarUrl: avatar(38), verified: false },
  { id: "leo-hartmann", name: "Leo Hartmann", avatarUrl: avatar(65), verified: false },
  { id: "lucia-ferrer", name: "Lucía Ferrer", avatarUrl: avatar(29), verified: false },
  { id: "dr-sam", name: "Dr. Sam", avatarUrl: avatar(51), verified: true },
  { id: "aiko-brennan", name: "Aiko Brennan", avatarUrl: avatar(20), verified: false },
  { id: "rafe-okonkwo", name: "Rafe Okonkwo", avatarUrl: avatar(60), verified: true },
  { id: "nora-lindgren", name: "Nora Lindgren", avatarUrl: avatar(48), verified: false },
];

export const sources: Source[] = [
  { id: "the-slow-morning", name: "The Slow Morning", kind: "newsletter", avatarUrl: avatar(47), authorId: "maya-okafor" },
  { id: "window-seat", name: "Window Seat", kind: "video_podcast", avatarUrl: avatar(44), authorId: "elena-marchetti" },
  { id: "the-thaw-report", name: "The Thaw Report", kind: "newsletter", avatarUrl: avatar(32), authorId: "ines-halvorsen" },
  { id: "gut-feeling", name: "Gut Feeling", kind: "newsletter", avatarUrl: avatar(5), authorId: "amara-okonjo-reyes" },
  { id: "carry-on-only", name: "Carry-On Only", kind: "newsletter", avatarUrl: avatar(8), authorId: "jonah-pike" },
  { id: "crumb-and-crust", name: "Crumb & Crust", kind: "newsletter", avatarUrl: avatar(12), authorId: "theo-lindqvist" },
  { id: "rise-and-proof", name: "Rise & Proof", kind: "newsletter", avatarUrl: avatar(16), authorId: "sofia-brandt" },
  { id: "freefall-weekly", name: "Freefall Weekly", kind: "newsletter", avatarUrl: avatar(33), authorId: "kai-moreno" },
  { id: "heatmap", name: "Heatmap", kind: "newsletter", avatarUrl: avatar(38), authorId: "ruth-adeyemi" },
  { id: "grid-zero", name: "Grid Zero", kind: "newsletter", avatarUrl: avatar(65), authorId: "leo-hartmann" },
  { id: "trailhead-quarterly", name: "Trailhead Quarterly", kind: "newsletter", avatarUrl: avatar(25), authorId: "priya-natarajan" },
  { id: "ferment", name: "Ferment", kind: "newsletter", avatarUrl: avatar(9), authorId: "hana-sato" },
  { id: "salt-and-altitude", name: "Salt & Altitude", kind: "newsletter", avatarUrl: avatar(29), authorId: "lucia-ferrer" },
  { id: "sleep-notes", name: "Sleep Notes", kind: "newsletter", avatarUrl: avatar(51), authorId: "dr-sam" },
  { id: "the-lamination-lab", name: "The Lamination Lab", kind: "newsletter", avatarUrl: avatar(20), authorId: "aiko-brennan" },
  { id: "powder-days", name: "Powder Days", kind: "newsletter", avatarUrl: avatar(60), authorId: "rafe-okonkwo" },
  { id: "carbon-ledger", name: "Carbon Ledger", kind: "newsletter", avatarUrl: avatar(48), authorId: "nora-lindgren" },
];

export const posts: Post[] = [
  {
    id: "desk-mobility-routine",
    sourceId: "the-slow-morning",
    authorId: "maya-okafor",
    topicId: "health",
    title: "A 12-Minute Mobility Routine for Desk Workers",
    excerpt:
      "Six movements for hips, thoracic spine and wrists, with modifications for tight hamstrings. Printable card at the end.",
    publishedAt: "2026-11-10T07:00:00.000Z",
    memberOnly: false,
    media: {
      type: "image",
      url: pexels(14025562),
      alt: "Woman doing yoga on a hilltop at sunrise — photo by Quang Nguyen Vinh on Pexels",
    },
  },
  {
    id: "ligurian-coast-without-a-car",
    sourceId: "window-seat",
    authorId: "elena-marchetti",
    byline: "Elena Marchetti with Clara Juhl",
    topicId: "travel",
    title: "Five Days on the Ligurian Coast Without a Car",
    excerpt:
      "Regional train passes, the ferry timetable between villages, where to stay under €120 a night, and the trail to skip in summer.",
    publishedAt: "2026-11-09T07:00:00.000Z",
    memberOnly: false,
    media: {
      type: "video",
      posterUrl: pexels(7598543),
      videoUrl:
        "https://kombai-assets.b-cdn.net/generated_assets/240396f0-906e-481a-9e98-c4f331864681/06c50224326c476b8b599ab96e93a57c.mp4",
      alt: "Two podcast hosts talking at studio microphones — photo by cottonbro studio on Pexels",
      episodeLabel: "Episode 48",
      duration: "52:14",
    },
  },
  {
    id: "sourdough-cold-kitchen",
    sourceId: "crumb-and-crust",
    authorId: "theo-lindqvist",
    topicId: "baking",
    title: "A Sourdough Schedule for a Cold Kitchen",
    excerpt:
      "Bulk fermentation times at 17–19°C, how much to raise the levain, and a two-day timeline that fits around a work week.",
    publishedAt: "2026-11-08T07:00:00.000Z",
    memberOnly: false,
    media: {
      type: "image",
      url: pexels(9482665),
      alt: "Freshly baked rustic loaf — photo by Skyler Ewing on Pexels",
    },
  },
  {
    id: "greenland-melt-season",
    sourceId: "the-thaw-report",
    authorId: "ines-halvorsen",
    topicId: "climate",
    title: "Greenland's Melt Season Ran 11 Days Past Average",
    excerpt:
      "Satellite melt-extent charts for 2026, the September heat event on the west coast, and the revised sea-level estimates.",
    publishedAt: "2026-10-31T07:00:00.000Z",
    memberOnly: false,
    media: {
      type: "image",
      url: pexels(18991870),
      alt: "Glacier face calving into water — photo by Yuanpang Wa on Pexels",
    },
  },
  {
    id: "dolomites-winter-huts",
    sourceId: "trailhead-quarterly",
    authorId: "priya-natarajan",
    topicId: "travel",
    title: "Hut-to-Hut Routes in the Dolomites That Stay Open in Winter",
    excerpt: "",
    publishedAt: "2026-11-10T03:00:00.000Z",
    memberOnly: false,
    media: null,
  },
  {
    id: "electrolytes-short-runs",
    sourceId: null,
    authorId: "marcus-bell",
    topicId: "health",
    title: "Do You Need Electrolytes on Runs Under 90 Minutes?",
    excerpt: "",
    publishedAt: "2026-11-08T07:00:00.000Z",
    memberOnly: true,
    media: null,
  },
  {
    id: "koji-butter",
    sourceId: "ferment",
    authorId: "hana-sato",
    topicId: "baking",
    title: "Koji Butter: A Weekend Project",
    excerpt: "",
    publishedAt: "2026-11-03T07:00:00.000Z",
    memberOnly: false,
    media: null,
  },
];

export const subscriptions: Subscription[] = [
  { sourceId: "the-slow-morning", hasUnseenPosts: true },
  { sourceId: "window-seat", hasUnseenPosts: true },
  { sourceId: "the-thaw-report", hasUnseenPosts: true },
  { sourceId: "gut-feeling", hasUnseenPosts: true },
  { sourceId: "carry-on-only", hasUnseenPosts: true },
  { sourceId: "crumb-and-crust", hasUnseenPosts: false },
  { sourceId: "rise-and-proof", hasUnseenPosts: false },
  { sourceId: "freefall-weekly", hasUnseenPosts: false },
  { sourceId: "heatmap", hasUnseenPosts: false },
  { sourceId: "grid-zero", hasUnseenPosts: false },
  { sourceId: "trailhead-quarterly", hasUnseenPosts: false },
];

export const feedPostIds = [
  "desk-mobility-routine",
  "ligurian-coast-without-a-car",
  "sourdough-cold-kitchen",
  "greenland-melt-season",
];

export const readPostIds = ["sourdough-cold-kitchen"];

export const pinnedPostIds = [
  "desk-mobility-routine",
  "ligurian-coast-without-a-car",
  "sourdough-cold-kitchen",
  "dolomites-winter-huts",
];

export const followingAuthorIds = [
  "maya-okafor",
  "elena-marchetti",
  "theo-lindqvist",
  "ines-halvorsen",
  "priya-natarajan",
  "marcus-bell",
  "hana-sato",
  "amara-okonjo-reyes",
];

export const topPickPostIds = [
  "dolomites-winter-huts",
  "electrolytes-short-runs",
  "koji-butter",
];

export const recommendedSourceIds = [
  "salt-and-altitude",
  "sleep-notes",
  "the-lamination-lab",
  "powder-days",
  "carbon-ledger",
  "ferment",
];
