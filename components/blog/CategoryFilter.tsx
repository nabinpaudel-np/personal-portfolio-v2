import Link from "next/link";
import type { PostMeta } from "@/lib/content";
import { cx } from "@/utils/cx";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function CategoryFilter({
  posts,
  active = "all",
}: {
  posts: PostMeta[];
  active?: string;
}) {
  const counts = new Map<string, number>();
  for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);

  const cats = Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <nav aria-label="Filter posts by category" className="border-b border-primary">
      <ul className="flex flex-wrap gap-x-7 gap-y-1">
        <li>
          <FilterTab href="/blogs" active={active === "all"} label="All posts" count={posts.length} />
        </li>
        {cats.map(([label, count]) => {
          const slug = slugify(label);
          return (
            <li key={slug}>
              <FilterTab href={`/blogs?cat=${slug}`} active={active === slug} label={label} count={count} />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function FilterTab({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={cx(
        "inline-flex items-baseline gap-1.5 py-3 text-sm font-medium whitespace-nowrap text-primary underline-offset-[6px] outline-brand focus-visible:outline-2 focus-visible:outline-offset-2",
        active ? "underline decoration-brand-500 decoration-2" : "text-tertiary hover:text-primary hover:underline",
      )}
    >
      {label}
      <span className="font-mono text-xs text-quaternary">{count}</span>
    </Link>
  );
}
