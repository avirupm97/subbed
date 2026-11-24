"use client";

import { IconArrowsSort, IconCircleDot, IconTag } from "@tabler/icons-react";
import { Dropdown } from "@/components/ui/dropdown";
import { useSubscriptions, type SortOrder, type StatusFilter } from "./store";

export function FilterBar({ compact = false }: { compact?: boolean }) {
  const { data, state, dispatch } = useSubscriptions();
  const read = new Set(state.readPostIds);
  const readCount = data.feedPostIds.filter((id) => read.has(id)).length;
  const unreadCount = data.feedPostIds.length - readCount;

  const iconSize = compact ? 15 : 16;

  return (
    <div className={`flex h-9 items-center justify-between ${compact ? "gap-2" : "gap-3"}`}>
      <div className="flex items-center gap-2">
        <Dropdown<StatusFilter>
          appearance="outline"
          compact={compact}
          menuWidth={compact ? 190 : 200}
          icon={<IconCircleDot size={iconSize} className="text-ink/70" />}
          value={state.status}
          onChange={(value) => dispatch({ type: "setStatus", value })}
          options={[
            { value: "all", label: "All posts" },
            { value: "unread", label: "Unread", count: unreadCount },
            { value: "read", label: "Read", count: readCount },
          ]}
        />
        <Dropdown<string>
          appearance="outline"
          compact={compact}
          menuWidth={compact ? 210 : 220}
          icon={<IconTag size={iconSize} className="text-ink/70" />}
          value={state.topic}
          onChange={(value) => dispatch({ type: "setTopic", value })}
          options={[
            { value: "all", label: "All topics", divider: true },
            ...data.topics.map((t) => ({
              value: t.id,
              label: t.label,
              buttonLabel: compact ? t.shortLabel : t.label,
            })),
          ]}
        />
      </div>
      <Dropdown<SortOrder>
        appearance="ghost"
        compact={compact}
        align="right"
        menuWidth={compact ? 170 : 180}
        showChevron={!compact}
        ariaLabel={compact ? "Sort" : undefined}
        icon={<IconArrowsSort size={compact ? 17 : 18} />}
        value={state.sort}
        onChange={(value) => dispatch({ type: "setSort", value })}
        options={[
          { value: "newest", label: "Newest" },
          { value: "oldest", label: "Oldest" },
        ]}
      />
    </div>
  );
}
