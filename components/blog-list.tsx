"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SpotlightCard } from "@/components/spotlight-card";
import { BLOG_POSTS } from "@/lib/data/blogs";
import { cn } from "@/lib/utils";

export function BlogList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");

  const categories = useMemo(
    () => Array.from(new Set(BLOG_POSTS.flatMap((p) => p.categories))),
    []
  );

  const visiblePosts = useMemo(() => {
    if (!activeCategory) return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const setCategory = (cat: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat) {
      params.set("category", cat);
    } else {
      params.delete("category");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <>
      <div className="screen-line-before screen-line-after p-2">
        <div
          role="group"
          aria-label="Filter posts by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          <span className="font-mono text-xs text-muted-foreground">
            Filter:
          </span>
          <button
            type="button"
            data-active={!activeCategory ? "true" : "false"}
            onClick={() => setCategory(null)}
            className={cn(
              "inline-flex h-6 items-center rounded-lg border px-1.5 font-mono text-xs transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
              !activeCategory
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-zinc-50 text-muted-foreground hover:border-foreground/30 hover:text-foreground dark:bg-zinc-900"
            )}
          >
            All
          </button>
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                data-active={isActive ? "true" : "false"}
                onClick={() => setCategory(isActive ? null : cat)}
                className={cn(
                  "inline-flex h-6 items-center rounded-lg border px-1.5 font-mono text-xs transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-zinc-50 text-muted-foreground hover:border-foreground/30 hover:text-foreground dark:bg-zinc-900"
                )}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative pt-4">
        <div className="absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-edge" />
          <div className="border-l border-edge" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visiblePosts.map((post) => (
            <div
              key={post.slug}
              className="max-sm:screen-line-before max-sm:screen-line-after sm:nth-[2n+1]:screen-line-before sm:nth-[2n+1]:screen-line-after p-2"
            >
              <a
                className="group block"
                target="_blank"
                rel="noopener noreferrer"
                href={post.url}
              >
                <SpotlightCard>
                  <div className="relative select-none">
                    <img
                      alt={post.title}
                      width={1200}
                      height={630}
                      decoding="async"
                      src={post.image}
                      className="h-52 w-full rounded-lg object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-black/10 ring-inset dark:ring-white/10" />
                  </div>

                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-base leading-snug font-semibold capitalize underline-offset-4 group-hover:underline">
                      {post.title}
                    </h3>
                    <dl className="shrink-0">
                      <dt className="sr-only">Published on</dt>
                      <dd className="text-sm text-muted-foreground">
                        <time dateTime={post.datetime}>{post.dateFormatted}</time>
                      </dd>
                    </dl>
                  </div>

                  <div className="px-1">
                    <div className="flex flex-wrap gap-1.5">
                      {post.categories.map((cat) => (
                        <span
                          key={cat}
                          data-slot="tag"
                          className="inline-flex items-center rounded-lg border bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground dark:bg-zinc-900"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
