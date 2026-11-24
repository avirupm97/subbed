import { FilterBar } from "./filter-bar";
import { PostFeed } from "./post-feed";
import { Stories } from "./stories";

export function MobileLayout() {
  return (
    <main className="pb-6 lg:hidden">
      <div className="px-5 pt-5">
        <h1 className="font-serif text-[30px] font-medium leading-none tracking-[-0.015em]">Subscriptions</h1>
      </div>
      <Stories compact />
      <div className="mt-4 px-5">
        <FilterBar compact />
      </div>
      <PostFeed compact />
    </main>
  );
}
