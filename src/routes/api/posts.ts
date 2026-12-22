import { createFileRoute } from "@tanstack/react-router";
import { allPosts } from "@/content";

/** Post list for other sites. derekyuan.co.uk reads this when it loads. */
export const Route = createFileRoute("/api/posts")({
  server: {
    handlers: {
      GET: () => {
        const posts = allPosts
          .filter((post) => post.date)
          .map(({ title, tags, date, url }) => ({ title, topic: tags[0], date, url }));
        return new Response(JSON.stringify({ posts }), {
          headers: {
            "content-type": "application/json",
            "access-control-allow-origin": "*",
            "cache-control": "public, max-age=0, s-maxage=3600",
          },
        });
      },
    },
  },
});
