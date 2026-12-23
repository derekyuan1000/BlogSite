import type { LoadedPost } from "@/content/types";
import { formatDate } from "@/content";

export function NewestPost({ post }: { post: LoadedPost }) {
  return (
    <section aria-label="Newest post" className="pb-12 md:pb-16">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-14"
      >
        <img src={post.image} alt="" className="aspect-[16/10] w-full bg-soft object-cover" />
        <div>
          <p className="text-base text-ink-muted">
            {[formatDate(post.date), post.tags[0]].filter(Boolean).join(", ")}
          </p>
          <h2 className="mt-2 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-balance md:text-[38px]">
            {post.title}
          </h2>
          <p className="mt-4 text-ink-secondary">{post.subtitle}</p>
          <p className="mt-4 font-semibold underline underline-offset-[5px] group-hover:decoration-2">
            Read on Medium
          </p>
        </div>
      </a>
    </section>
  );
}

export function PostList({
  posts,
  tag,
  onActive,
}: {
  posts: LoadedPost[];
  tag: string | null;
  onActive: (slug: string | null) => void;
}) {
  return (
    <ul className="border-b border-hairline">
      {posts.map((post) => (
        <li key={post.slug} className="border-t border-hairline">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => onActive(post.slug)}
            onMouseLeave={() => onActive(null)}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-1 py-5 md:grid-cols-[9rem_1fr_6rem]"
          >
            <span className="text-base text-ink-muted">{formatDate(post.date)}</span>
            <span className="order-last col-span-2 text-xl leading-[1.3] font-medium tracking-[-0.015em] underline-offset-[5px] group-hover:underline group-hover:decoration-2 md:order-none md:col-span-1 md:text-[22px]">
              {post.title}
            </span>
            <span className="text-base text-ink-muted">{tag ?? post.tags[0]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
