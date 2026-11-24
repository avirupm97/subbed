import type { AppShellData } from "@/lib/types";
import * as dummy from "./dummy";

/**
 * Loads the viewer-wide data rendered around every tab.
 * Backed by dummy data until auth and storage land.
 */
export async function getAppShellData(): Promise<AppShellData> {
  const authors = new Map(dummy.authors.map((a) => [a.id, a]));
  const posts = new Map(dummy.posts.map((p) => [p.id, p]));

  return {
    viewer: dummy.viewer,
    announcement: dummy.announcement,
    pinned: dummy.pinnedPostIds.map((id) => {
      const post = posts.get(id)!;
      return { postId: id, title: post.title, avatarUrl: authors.get(post.authorId)!.avatarUrl };
    }),
    following: dummy.followingAuthorIds.map((id) => authors.get(id)!),
  };
}
