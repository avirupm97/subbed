import { Star } from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "@/components/ui/avatar";
import { formatRelativeDate } from "@/lib/format";
import type { SubscriptionsPageData } from "@/lib/types";

export function TopPicks({ data }: { data: SubscriptionsPageData }) {
  return (
    <section aria-label="Top picks">
      <h2 className="text-[17px] font-medium">Top picks</h2>
      <div className="mt-5 flex flex-col gap-6">
        {data.topPickPostIds.map((id) => {
          const post = data.posts[id];
          const author = data.authors[post.authorId];
          const source = post.sourceId ? data.sources[post.sourceId] : null;
          return (
            <a key={id} href="#" className="block">
              <div className="flex min-w-0 items-center gap-2 text-[13px]">
                <Avatar src={author.avatarUrl} alt={author.name} size={20} className="h-5 w-5" />
                {source ? (
                  <>
                    <span className="text-ink/70">In</span>
                    <span className="shrink-0">{source.name}</span>
                    <span className="text-ink/70">by</span>
                    <span className="truncate">{author.name}</span>
                  </>
                ) : (
                  <span>{author.name}</span>
                )}
              </div>
              <h3 className="mt-2 line-clamp-3 font-serif text-[18px] font-medium leading-[1.3]">{post.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-[13px] text-ink/70">
                {post.memberOnly && (
                  <span title="Member-only" className="flex text-amber">
                    <Star weight="fill" size={14} />
                  </span>
                )}
                {formatRelativeDate(post.publishedAt, data.asOf)}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
