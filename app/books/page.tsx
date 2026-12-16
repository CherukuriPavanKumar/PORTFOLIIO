import type { Metadata } from "next";
import React from "react";
import { PageTopHatch } from "@/components/layout-primitives";
import { BOOK_SECTIONS, type BookSection } from "@/lib/data/library";

export const metadata: Metadata = {
  title: "Dhruv's Library: Books & Recommendations",
};

function SectionIcon({ status }: { status: BookSection["status"] }) {
  if (status === "reading") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-book-open size-4"
        aria-hidden="true"
      >
        <path d="M12 7v14" />
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      </svg>
    );
  }
  if (status === "read") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-book-check size-4"
        aria-hidden="true"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="m9 9.5 2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-book-plus size-4"
      aria-hidden="true"
    >
      <path d="M12 7v6" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M9 10h6" />
    </svg>
  );
}

export default function BooksPage() {
  return (
    <div className="mx-auto border-x border-edge md:max-w-3xl">
      <PageTopHatch />

      <div className="min-h-svh">
        <div>
          <div className="screen-line-after px-4 py-3">
            <h1 className="font-pixel text-3xl font-semibold">Books</h1>
          </div>
          <div className="p-4">
            <p className="font-mono text-sm text-balance text-muted-foreground">
              A collection of books that made me pause, think, and see things
              differently. Some for growth, some for curiosity, and some that
              just stayed with me.
            </p>
          </div>
        </div>

        {BOOK_SECTIONS.map((section) => (
          <div key={section.status}>
            <div className="screen-line-before screen-line-after flex items-center gap-2 px-4 py-2">
              <SectionIcon status={section.status} />
              <span className="font-medium">{section.label}</span>
            </div>

            <div className="relative overflow-hidden py-4">
              <div className="pointer-events-none absolute inset-y-0 left-1/3 -z-1 w-px bg-edge max-sm:hidden" />
              <div className="pointer-events-none absolute inset-y-0 left-2/3 -z-1 w-px bg-edge max-sm:hidden" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-1 w-px bg-edge sm:hidden" />

              <div className="grid grid-cols-2 md:grid-cols-3">
                {section.books.map((book) => (
                  <div
                    key={book.title}
                    className="screen-line-before screen-line-after p-3"
                  >
                    <div className="group relative aspect-2/3 overflow-hidden rounded-xl border border-border bg-muted">
                      <img
                        alt={book.title}
                        decoding="async"
                        src={book.image}
                        className="object-cover transition-transform duration-300 group-hover:scale-105 absolute inset-0 h-full w-full"
                      />
                      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-black/80 to-transparent p-2 transition-transform duration-300 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
                        <p className="text-sm leading-snug font-semibold text-white">
                          {book.title}
                        </p>
                        <p className="text-xs text-white/80">{book.author}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
