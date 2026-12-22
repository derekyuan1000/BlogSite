import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DotGrid } from "@/components/blog/DotGrid";
import { NewestPost, PostList } from "@/components/blog/PostList";
import { allPosts, getTagCounts } from "@/content";
import { cn } from "@/lib/utils";

const HOME = "https://www.derekyuan.co.uk";
const TITLE = "Derek Yuan's blog";
const DESCRIPTION = "Weekly posts by Derek Yuan on politics, finance, technology and chess.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://blog.derekyuan.co.uk/" },
    ],
    links: [{ rel: "canonical", href: "https://blog.derekyuan.co.uk/" }],
  }),
  component: Index,
});

const LINKS = [
  ["Email", "mailto:contact@derekyuan.co.uk"],
  ["GitHub", "https://github.com/derekyuan1000"],
  ["LinkedIn", "https://www.linkedin.com/in/derek-yuan-6900a6406/"],
  ["Ko-fi", "https://ko-fi.com/derekyuan"],
];

function Index() {
  const [tag, setTag] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);

  const topics = [{ tag: null, count: allPosts.length }, ...getTagCounts()];
  const listed = tag ? allPosts.filter((p) => p.tags.includes(tag)) : allPosts.slice(1);

  return (
    <div className="mx-auto max-w-[1168px] px-5 text-lg leading-normal sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-x-8 py-3.5">
        <a href={HOME} className="py-2.5 font-semibold">
          Derek Yuan
        </a>
        <nav aria-label="Main" className="flex gap-5 font-medium sm:gap-8">
          <a href={`${HOME}/#monolith`} className="py-2.5 underline-offset-[6px] hover:underline">
            Projects
          </a>
          <a
            href="/"
            aria-current="page"
            className="py-2.5 underline decoration-2 underline-offset-[6px]"
          >
            Blog
          </a>
          <a href={`${HOME}/#contact`} className="py-2.5 underline-offset-[6px] hover:underline">
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section className="flex flex-col gap-10 pt-8 pb-10 md:flex-row md:items-center md:justify-between md:gap-16 md:pt-14 md:pb-[72px]">
          <div className="max-w-[580px]">
            <h1 className="text-[52px] leading-[1.02] font-semibold tracking-[-0.04em] md:text-[68px]">
              Blog
            </h1>
            <p className="mt-3.5 max-w-[24em] text-ink-secondary">
              I post about once a week on politics, finance, technology and chess.
            </p>
            <div role="group" aria-label="Topic" className="mt-7 flex flex-wrap gap-2">
              {topics.map((t) => (
                <button
                  key={t.tag ?? "All"}
                  type="button"
                  aria-pressed={t.tag === tag}
                  onClick={() => setTag(t.tag)}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-full px-[18px] text-base font-semibold",
                    t.tag === tag ? "bg-ink text-canvas" : "bg-soft text-ink",
                  )}
                >
                  {t.tag ?? "All"} {t.count}
                </button>
              ))}
            </div>
          </div>
          <DotGrid posts={allPosts} tag={tag} active={active} onActive={setActive} />
        </section>

        {!tag && allPosts[0] && <NewestPost post={allPosts[0]} />}

        <section aria-label="Posts">
          <PostList posts={listed} tag={tag} onActive={setActive} />
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-x-8 gap-y-2 pt-10 pb-14">
        <span className="text-ink-muted">Derek Yuan</span>
        <nav aria-label="Links" className="flex flex-wrap gap-x-7 gap-y-2 font-medium">
          {LINKS.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="underline underline-offset-[5px] hover:decoration-2"
            >
              {name}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
