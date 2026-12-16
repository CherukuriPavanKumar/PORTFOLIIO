import type { Metadata } from "next";
import React from "react";
import { PageTopHatch } from "@/components/layout-primitives";
import { FAVOURITE_SECTIONS, type FavouriteSection } from "@/lib/data/library";

export const metadata: Metadata = {
  title: "Favourite Movies, Series & Anime",
};

function FavouriteIcon({ kind }: { kind: FavouriteSection["kind"] }) {
  if (kind === "movies") {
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
        className="lucide lucide-clapperboard size-4"
        aria-hidden="true"
      >
        <path d="m12.296 3.464 3.02 3.956" />
        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="m6.18 5.276 3.1 3.899" />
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
      className="lucide lucide-tv size-4"
      aria-hidden="true"
    >
      <path d="m17 2-5 5-5-5" />
      <rect width="20" height="15" x="2" y="7" rx="2" />
    </svg>
  );
}

export default function MoviesPage() {
  return (
    <div className="mx-auto border-x border-edge md:max-w-3xl">
      <PageTopHatch />

      <div className="min-h-svh">
        <div>
          <div className="screen-line-after px-4 py-3">
            <h1 className="font-pixel text-3xl font-semibold">Favourites</h1>
          </div>
          <div className="p-4">
            <p className="font-mono text-sm text-balance text-muted-foreground">
              Stories I’ve enjoyed and connected with, across anime, movies, and
              series. Some inspired me, some made me think, and some I just
              genuinely loved watching.
            </p>
          </div>
        </div>

        {FAVOURITE_SECTIONS.map((section) => (
          <div key={section.kind}>
            <div className="screen-line-before screen-line-after flex items-center gap-2 px-4 py-2">
              <FavouriteIcon kind={section.kind} />
              <span className="font-medium">{section.label}</span>
            </div>

            <div className="relative overflow-hidden py-4">
              <div className="pointer-events-none absolute inset-y-0 left-1/3 -z-1 w-px bg-edge max-sm:hidden" />
              <div className="pointer-events-none absolute inset-y-0 left-2/3 -z-1 w-px bg-edge max-sm:hidden" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-1 w-px bg-edge sm:hidden" />

              <div className="grid grid-cols-2 md:grid-cols-3">
                {section.items.map((item) => (
                  <div
                    key={item.title}
                    className="screen-line-before screen-line-after p-3"
                  >
                    <div className="group relative aspect-2/3 overflow-hidden rounded-xl border border-border bg-muted">
                      <img
                        alt={item.title}
                        decoding="async"
                        src={item.image}
                        className="object-cover transition-transform duration-300 group-hover:scale-105 absolute inset-0 h-full w-full"
                      />
                      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-black/80 to-transparent p-2 transition-transform duration-300 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
                        <p className="text-sm leading-snug font-semibold text-white">
                          {item.title}
                        </p>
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
