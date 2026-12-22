import type { LoadedPost, Post } from "./types";

// Eager-glob every post file. Drop a new file in ./posts/ and it appears.
const modules = import.meta.glob<{ post: Post }>("./posts/*.ts", { eager: true });

export const allPosts: LoadedPost[] = Object.entries(modules)
  .map(([path, mod]) => {
    const slug = path.replace("./posts/", "").replace(/\.ts$/, "");
    return { slug, ...mod.post };
  })
  .sort((a, b) => {
    const da = a.date ? Date.parse(a.date) : 0;
    const db = b.date ? Date.parse(b.date) : 0;
    return db - da;
  });

/** Order of the topic buttons. Any other tag goes after these, biggest first. */
const TOPICS = ["Politics", "Finance", "Technology", "Chess"];

export function getTagCounts(): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of allPosts) {
    for (const t of p.tags) map.set(t, (map.get(t) ?? 0) + 1);
  }
  const place = (tag: string) => (TOPICS.includes(tag) ? TOPICS.indexOf(tag) : TOPICS.length);
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => place(a.tag) - place(b.tag) || b.count - a.count);
}

/** "12 October", with the year added for posts from an earlier year than the newest one. */
export function formatDate(date?: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: date.slice(0, 4) === allPosts[0]?.date?.slice(0, 4) ? undefined : "numeric",
    timeZone: "UTC",
  });
}
