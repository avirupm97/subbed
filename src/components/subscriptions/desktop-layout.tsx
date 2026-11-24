import type { SubscriptionsPageData } from "@/lib/types";
import { FilterBar } from "./filter-bar";
import { PostFeed } from "./post-feed";
import { RecommendedCard } from "./recommended";
import { Stories } from "./stories";
import { TopPicks } from "./top-picks";

export function DesktopLayout({ data }: { data: SubscriptionsPageData }) {
  return (
    <main className="hidden min-w-0 lg:flex">
      <div className="min-w-0 flex-1 px-12 pb-16 pt-6">
        <div className="max-w-[760px]">
          <div className="flex h-16 items-end pb-3">
            <h1 className="font-serif text-[34px] font-medium leading-none tracking-[-0.015em]">Subscriptions</h1>
          </div>
          <Stories />
          <FilterBar />
          <PostFeed />
        </div>
      </div>

      <aside className="w-[420px] shrink-0 px-8 pb-16 pt-10">
        <TopPicks data={data} />
        <RecommendedCard />
      </aside>
    </main>
  );
}
