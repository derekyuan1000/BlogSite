import type { LoadedPost } from "@/content/types";
import { cn } from "@/lib/utils";

const SIDE = 8;
const CELLS = SIDE * SIDE;

const at = (cell: number) => ({
  left: `${(((cell % SIDE) + 0.5) / SIDE) * 100}%`,
  top: `${((Math.floor(cell / SIDE) + 0.5) / SIDE) * 100}%`,
});

/** Cells for n chosen dots, as a block in the middle of the grid. */
function middle(n: number): number[] {
  const wide = n <= 4 ? 2 : Math.min(SIDE, Math.ceil(Math.sqrt(n * 2)));
  const top = Math.floor((SIDE - Math.ceil(n / wide)) / 2);
  const left = Math.floor((SIDE - wide) / 2);
  return Array.from(
    { length: n },
    (_, i) => (top + Math.floor(i / wide)) * SIDE + left + (i % wide),
  );
}

/** Where each of the 64 dots sits. Dots that aren't chosen take the nearest free cell after their own. */
function arrange(chosen: boolean[]): number[] {
  const picked = chosen.flatMap((on, i) => (on ? [i] : []));
  const spots = picked.length === chosen.length ? picked : middle(picked.length);
  const cells = new Array<number>(CELLS).fill(-1);
  const taken = new Set(spots);
  picked.forEach((dot, k) => (cells[dot] = spots[k]));
  for (let dot = 0; dot < CELLS; dot++) {
    if (cells[dot] >= 0) continue;
    let cell = dot;
    while (taken.has(cell)) cell = (cell + 1) % CELLS;
    taken.add(cell);
    cells[dot] = cell;
  }
  return cells;
}

/** One dot per post, newest first, on a grid of 64. Past 64 posts it shows the newest 64. */
export function DotGrid({
  posts,
  tag,
  active,
  onActive,
}: {
  posts: LoadedPost[];
  tag: string | null;
  active: string | null;
  onActive: (slug: string | null) => void;
}) {
  const shown = posts.slice(0, CELLS);
  const chosen = shown.map((p) => !tag || p.tags.includes(tag));
  const cells = arrange(chosen);
  const caption = shown.find((p) => p.slug === active)?.title ?? "Each black dot is a post";

  return (
    <div className="w-full max-w-[420px] min-w-0">
      <div className="relative aspect-square w-full">
        {cells.slice(shown.length).map((cell, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={at(cell)}
            className="dot absolute size-[3.4%] -translate-1/2 rounded-full bg-dot"
          />
        ))}
        {shown.map((post, i) => (
          <a
            key={post.slug}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={post.title}
            onMouseEnter={() => onActive(post.slug)}
            onMouseLeave={() => onActive(null)}
            onFocus={() => onActive(post.slug)}
            onBlur={() => onActive(null)}
            style={at(cells[i])}
            className={cn(
              "dot absolute z-10 size-[7%] -translate-1/2 rounded-full",
              chosen[i] ? "bg-ink" : "bg-dot",
              post.slug === active
                ? "scale-155"
                : !chosen[i]
                  ? "scale-50"
                  : tag
                    ? "scale-120"
                    : "scale-100",
            )}
          />
        ))}
      </div>
      <p className="mt-1 min-h-14 text-center text-base leading-snug text-balance text-ink-muted">
        {caption}
      </p>
    </div>
  );
}
