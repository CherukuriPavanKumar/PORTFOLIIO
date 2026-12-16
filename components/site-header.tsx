"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPalette } from "@/components/command-palette";
import { MobileBunny } from "@/components/mobile-bunny";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const MORE_ITEMS = [
  { title: "Blogs", href: "/blog" },
  { title: "Books", href: "/books" },
  { title: "Favourites", href: "/movies" },
];

const ALL_NAV_ITEMS = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/projects" },
  ...MORE_ITEMS,
];

export function SiteHeader() {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const [affix, setAffix] = useState(false);
  const [morePath, setMorePath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [themeTooltip, setThemeTooltip] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  const moreOpen = morePath === pathname;
  const mobileOpen = mobilePath === pathname;
  const setMoreOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMorePath((prev) => {
      const curr = prev === pathname;
      const val = typeof next === "function" ? next(curr) : next;
      return val ? pathname : null;
    });
  };
  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobilePath((prev) => {
      const curr = prev === pathname;
      const val = typeof next === "function" ? next(curr) : next;
      return val ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      setAffix(window.scrollY >= 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMorePath(null);
      }
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobilePath(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMorePath(null);
        setMobilePath(null);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isMoreActive = MORE_ITEMS.some((i) => pathname.startsWith(i.href));

  return (
    <header
      data-affix={affix ? "true" : "false"}
      className="sticky top-0 z-50 max-w-screen overflow-x-clip bg-background px-2 pt-2 data-[affix=true]:shadow-[0_0_16px_0_black]/8 dark:data-[affix=true]:shadow-[0_0_16px_0_black] not-dark:data-[affix=true]:**:data-header-container:after:bg-border transition-shadow duration-300"
    >
      <div
        className="screen-line-before screen-line-after mx-auto flex h-12 items-center justify-between gap-2 border-x border-edge px-2 after:z-1 after:transition-[background-color] sm:gap-4 md:max-w-3xl"
        data-header-container="true"
      >
        <Link
          className="transition-[scale] ease-out active:scale-[0.98]"
          aria-label="Home"
          href="/"
        >
          <img src="/icon.svg" alt="Dhruv Jaradi" className="h-9 w-9" />
        </Link>

        <div className="flex-1" />

        <nav className="flex items-center gap-4 max-sm:hidden">
          <Link
            className={cn(
              "font-mono text-sm font-medium transition-[color] duration-300 hover:text-foreground",
              isActive("/") ? "text-foreground" : "text-muted-foreground"
            )}
            href="/"
          >
            Home
          </Link>
          <Link
            className={cn(
              "font-mono text-sm font-medium transition-[color] duration-300 hover:text-foreground",
              isActive("/projects") ? "text-foreground" : "text-muted-foreground"
            )}
            href="/projects"
          >
            Projects
          </Link>

          <div
            ref={moreRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={cn(
                "flex items-center gap-1 font-mono text-sm font-medium transition-[color] duration-300 outline-none hover:text-foreground",
                isMoreActive ? "text-foreground" : "text-muted-foreground"
              )}
            >
              More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn(
                  "size-3 transition-transform duration-300",
                  moreOpen && "rotate-180"
                )}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {moreOpen && (
              <div className="absolute top-full left-0 z-50 pt-2">
                <div className="min-w-28 overflow-hidden rounded-2xl bg-popover p-1 text-popover-foreground shadow-popover ring ring-popover-border">
                  {MORE_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        "block rounded-xl px-3 py-2 font-mono text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                        isActive(item.href)
                          ? "font-semibold text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center *:first:mr-2">
          <CommandPalette />

          <span className="mx-2 flex h-4 w-px bg-border" aria-hidden="true" />

          <div
            className="relative"
            onMouseEnter={() => setThemeTooltip(true)}
            onMouseLeave={() => setThemeTooltip(false)}
          >
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 hover:bg-accent hover:text-accent-foreground size-8 shrink-0 transition-transform active:scale-95"
            >
              <div className="relative size-full" aria-hidden="true">
                <span className="absolute inset-0 flex items-center justify-center dark:hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                </span>
                <span className="absolute inset-0 hidden items-center justify-center dark:flex">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </span>
              </div>
              <span className="sr-only">Theme Toggle</span>
            </button>

            {themeTooltip && (
              <div
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 z-50 mt-2 flex items-center gap-2 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium whitespace-nowrap text-background shadow-md max-sm:hidden [@media(hover:none)]:hidden"
              >
                <span>Toggle Mode</span>
                <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-background/15 px-1 font-sans text-[12px] text-background">
                  D
                </kbd>
              </div>
            )}
          </div>

          <div ref={mobileRef} className="relative sm:hidden">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={mobileOpen}
              data-state={mobileOpen ? "open" : "closed"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-[background-color,scale] ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] hover:bg-accent hover:text-accent-foreground size-8 data-[state=open]:bg-accent"
            >
              <div className="relative h-[11px] w-4" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 h-[1.5px] w-full rounded-full bg-foreground transition-transform duration-200",
                    mobileOpen ? "top-[4.75px] rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute top-[4.75px] left-0 h-[1.5px] w-full rounded-full bg-foreground transition-opacity duration-200",
                    mobileOpen ? "opacity-0" : "opacity-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-[1.5px] w-full rounded-full bg-foreground transition-transform duration-200",
                    mobileOpen ? "top-[4.75px] -rotate-45" : "top-[9.5px]"
                  )}
                />
              </div>
              <span className="sr-only">Toggle Menu</span>
            </button>

            {mobileOpen && (
              <div
                role="menu"
                aria-orientation="vertical"
                aria-label="Toggle Menu"
                className="font-pixel-square absolute top-full right-0 z-50 mt-2 min-w-32 overflow-hidden rounded-2xl bg-popover p-1 text-popover-foreground shadow-popover ring ring-popover-border w-24 text-center text-xs tracking-wider"
              >
                <div className="flex flex-col">
                  {ALL_NAV_ITEMS.map((item) => (
                    <div
                      key={item.href}
                      role="menuitem"
                      className="relative flex cursor-default items-center justify-center rounded-xl px-3 py-2 text-sm outline-hidden select-none hover:bg-accent/50 w-full text-center"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block w-full text-center",
                          isActive(item.href) && "font-semibold text-foreground"
                        )}
                      >
                        {item.title}
                      </Link>
                    </div>
                  ))}
                  <div className="flex flex-col items-center justify-center py-2">
                    <div className="mobile-bunny-wrapper relative z-10 w-fit">
                      <MobileBunny size="small" interactive />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
