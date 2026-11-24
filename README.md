# Subbed

Newsletters, podcasts and feeds you subscribe to, in one place. Only the Subscriptions tab is built so far, on dummy data; Bookmarked and Feed show Coming soon pages.

## Stack

- Next.js 16 (App Router, Cache Components) + TypeScript
- Tailwind CSS v4, with design tokens in `src/app/globals.css`
- Fonts: Newsreader and Geist via `next/font`; icons from Tabler and Phosphor
- Hosted on Netlify

Planned: WorkOS AuthKit for auth, Neon Postgres + Drizzle for storage.

## Structure

- `src/app/(app)/layout.tsx`: the app shell shared by every tab (header, sidebar, mobile drawer and bottom tabs).
- `src/app/(app)/page.tsx`: the Subscriptions tab. `bookmarked/` and `feed/` are Coming soon placeholders.
- `src/lib/data/`: data entry points. `getAppShellData()` loads viewer-wide data and `getSubscriptionsPageData()` loads the Subscriptions tab. Both read `dummy.ts` for now; swap their bodies for database queries when storage lands.
- `src/lib/types.ts`: domain types, shaped like the future tables.
- `src/components/app-shell/`: shell components. `pins-store.tsx` holds pinned posts, which every tab shows.
- `src/components/subscriptions/`: Subscriptions tab components. `store.tsx` holds its client state (reads, filters, subscribes).
- `src/lib/image-loader.ts`: resizes remote images at the Pexels and Pravatar CDNs.

## Develop

```sh
npm install
npm run dev
```

## Deploy

Connected to Netlify via GitHub. Every push to `main` triggers a deploy; Netlify builds the app with its Next.js adapter.
