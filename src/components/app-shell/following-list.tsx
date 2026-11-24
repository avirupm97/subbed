import { IconChevronDown, IconUsers } from "@tabler/icons-react";
import { Avatar } from "@/components/ui/avatar";
import type { Author } from "@/lib/types";

type FollowingListProps = {
  authors: Author[];
  compact?: boolean;
};

export function FollowingList({ authors, compact = false }: FollowingListProps) {
  const row = compact
    ? "h-11 px-3 rounded-[6px] flex items-center gap-3 text-[14px]"
    : "h-9 px-3 rounded-[6px] flex items-center gap-3 text-[14px] hover:bg-mist/35 hover:text-fg transition-colors";

  return (
    <section aria-label="Following">
      {compact ? (
        <div className="flex h-10 items-center gap-3 px-3 text-[15px]">
          <IconUsers size={18} />
          Following
        </div>
      ) : (
        <a
          href="#"
          className="flex h-10 items-center gap-3 rounded-[6px] px-3 text-[15px] transition-colors hover:bg-mist/35"
        >
          <IconUsers size={18} />
          <span className="flex-1">Following</span>
        </a>
      )}
      <ul className={`mt-1 flex flex-col ${compact ? "" : "gap-0.5"}`}>
        {authors.map((author) => (
          <li key={author.id}>
            <a href="#" className={`${row} text-ink/85`}>
              <Avatar src={author.avatarUrl} size={compact ? 24 : 20} className={compact ? "h-6 w-6" : "h-5 w-5"} />
              <span className="truncate">{author.name}</span>
            </a>
          </li>
        ))}
        <li>
          <button type="button" className={`${row} w-full text-ink/70`}>
            <span className={`flex justify-center ${compact ? "w-6" : "w-5"}`}>
              <IconChevronDown size={16} />
            </span>
            More
          </button>
        </li>
      </ul>
    </section>
  );
}
