import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageTopHatch } from "@/components/layout-primitives";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Blogs",
};

export default function BlogPage() {
  return (
    <div className="mx-auto border-x border-edge md:max-w-3xl">
      <PageTopHatch />

      <div className="min-h-svh">
        <div className="screen-line-after px-4 py-3">
          <h1 className="font-pixel text-3xl font-semibold">Blogs</h1>
        </div>

        <div className="p-4">
          <p className="font-mono text-sm text-balance text-muted-foreground">
            Articles by Dhruv Jaradi on software development, AI, design, and
            ideas from building real projects.
          </p>
        </div>

        <Suspense fallback={<div className="p-4 font-mono text-xs text-muted-foreground">Loading posts...</div>}>
          <BlogList />
        </Suspense>

        <div className="h-4" />
      </div>
    </div>
  );
}
