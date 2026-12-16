"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/components/theme-provider";
import { DjMarkSvg } from "@/components/layout-primitives";
import { SITE_URL } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

interface CommandItemDef {
  id: string;
  group: "Ask AI" | "Navigation" | "Feature";
  label: string;
  keywords: string[];
  kind: "link" | "page" | "command";
  shortcut?: string[];
  icon: React.ReactNode;
  onSelect: (query: string) => void;
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10.278 11.514a5.824 5.824 0 1 1 1.235-1.235l3.209 3.208A.875.875 0 0 1 14.111 15a.875.875 0 0 1-.624-.278l-3.209-3.208Zm.623-4.69a4.077 4.077 0 1 1-8.154 0 4.077 4.077 0 0 1 8.154 0Z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}

const KBD_CLS =
  "pointer-events-none inline-flex h-5 items-center justify-center gap-1 rounded-sm px-1 font-sans text-[13px] font-normal text-muted-foreground select-none bg-black/5 shadow-[inset_0_-1px_2px] shadow-black/10 dark:bg-white/10 dark:shadow-white/10";

export function CommandPalette() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = useCallback(
    (href: string, openInNewTab = false) => {
      setOpen(false);
      if (openInNewTab) {
        window.open(href, "_blank", "noopener");
      } else {
        router.push(href);
      }
    },
    [router]
  );

  const handleToggleAvatar = useCallback(() => {
    setOpen(false);
    router.push("/");
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("portfolio:toggle-avatar"));
    }, 250);
  }, [router]);

  const handleScrollToTop = useCallback(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setSelectedIdx(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setSelectedIdx(0);
          }
          return !prev;
        });
        return;
      }

      if (!isInput && e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        openPalette();
        return;
      }

      if (e.shiftKey && e.key === "ArrowUp") {
        e.preventDefault();
        handleScrollToTop();
        return;
      }

      if (!isInput && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        handleToggleAvatar();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleScrollToTop, handleToggleAvatar, openPalette]);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const items: CommandItemDef[] = useMemo(() => {
    const buildPrompt = (q: string) => {
      const base = `Read ${SITE_URL}/docs.mdx for full context, I want to ask questions about Dhruv Jaradi. `;
      return encodeURIComponent(q.trim() ? `${base}Question: ${q.trim()}` : base);
    };

    return [
      {
        id: "scira",
        group: "Ask AI",
        label: "Open in Scira",
        keywords: ["scira", "ai", "search", "ask"],
        kind: "link",
        icon: (
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <path
              fill="currentColor"
              d="M6.935 2.26a.262.262 0 0 1 .203.485 10.785 10.785 0 1 0 12.619 16.65.262.262 0 1 1 .41.327A11.309 11.309 0 0 1 11.264 24h-.08A11.31 11.31 0 0 1 6.935 2.26Z"
            />
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M18.382 8.45c.134 0 .246.1.261.234.133 1.194.527 2.094 1.161 2.728.635.635 1.535 1.03 2.73 1.162a.262.262 0 0 1 0 .521c-1.195.133-2.095.528-2.73 1.162-.634.634-1.028 1.534-1.161 2.729a.262.262 0 0 1-.522 0c-.132-1.195-.527-2.095-1.161-2.73-.634-.633-1.535-1.028-2.729-1.16a.263.263 0 0 1 0-.522c1.194-.133 2.095-.527 2.729-1.162.634-.634 1.029-1.534 1.161-2.729l.002-.012a.263.263 0 0 1 .26-.221Zm0 2.274a4.373 4.373 0 0 1-.865 1.245 4.372 4.372 0 0 1-1.245.866c.471.221.888.508 1.245.865.357.357.644.774.865 1.245.222-.472.509-.888.866-1.245a4.375 4.375 0 0 1 1.244-.865 4.373 4.373 0 0 1-1.244-.866 4.373 4.373 0 0 1-.866-1.245Z"
              clipRule="evenodd"
            />
          </svg>
        ),
        onSelect: (q) => navigateTo(`https://scira.app/?q=${buildPrompt(q)}`, true),
      },
      {
        id: "chatgpt",
        group: "Ask AI",
        label: "Open in ChatGPT",
        keywords: ["chatgpt", "openai", "gpt", "ai", "ask"],
        kind: "link",
        icon: (
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <path
              d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
              fill="currentColor"
            />
          </svg>
        ),
        onSelect: (q) => navigateTo(`https://chatgpt.com/?q=${buildPrompt(q)}&hints=search`, true),
      },
      {
        id: "claude",
        group: "Ask AI",
        label: "Open in Claude",
        keywords: ["claude", "anthropic", "ai", "ask"],
        kind: "link",
        icon: (
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <path
              d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
              fill="currentColor"
            />
          </svg>
        ),
        onSelect: (q) => navigateTo(`https://claude.ai/new?q=${buildPrompt(q)}`, true),
      },
      {
        id: "markdown",
        group: "Ask AI",
        label: "Open in Markdown",
        keywords: ["markdown", "docs", "docs.mdx", "raw", "ai", "context"],
        kind: "link",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="M10 9H8" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
          </svg>
        ),
        onSelect: () => navigateTo("/docs.mdx", true),
      },
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        keywords: ["home", "index", "profile"],
        kind: "page",
        icon: <DjMarkSvg className="size-4" />,
        onSelect: () => navigateTo("/"),
      },
      {
        id: "nav-blog",
        group: "Navigation",
        label: "Blogs",
        keywords: ["blogs", "articles", "writing", "posts"],
        kind: "page",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M4 11a9 9 0 0 1 9 9" />
            <path d="M4 4a16 16 0 0 1 16 16" />
            <circle cx="5" cy="19" r="1" />
          </svg>
        ),
        onSelect: () => navigateTo("/blog"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Projects",
        keywords: ["projects", "work", "apps"],
        kind: "page",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" />
            <path d="M12 22V12" />
          </svg>
        ),
        onSelect: () => navigateTo("/projects"),
      },
      {
        id: "nav-books",
        group: "Navigation",
        label: "Books",
        keywords: ["books", "reading", "library"],
        kind: "page",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
            <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
          </svg>
        ),
        onSelect: () => navigateTo("/books"),
      },
      {
        id: "nav-movies",
        group: "Navigation",
        label: "Favourites",
        keywords: ["favourites", "movies", "series", "anime"],
        kind: "page",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="M10 9H8" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
          </svg>
        ),
        onSelect: () => navigateTo("/movies"),
      },
      {
        id: "feat-theme",
        group: "Feature",
        label: "Toggle theme",
        keywords: ["theme", "toggle theme", "dark", "light"],
        kind: "command",
        shortcut: ["D"],
        icon:
          theme === "dark" ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3v1" />
              <path d="M12 20v1" />
              <path d="M3 12h1" />
              <path d="M20 12h1" />
              <path d="m18.364 5.636-.707.707" />
              <path d="m6.343 17.657-.707.707" />
              <path d="m5.636 5.636.707.707" />
              <path d="m17.657 17.657.707.707" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          ),
        onSelect: () => {
          setOpen(false);
          toggleTheme();
        },
      },
      {
        id: "feat-avatar",
        group: "Feature",
        label: "Toggle avatar",
        keywords: ["avatar", "pfp", "toggle avatar"],
        kind: "command",
        shortcut: ["P"],
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M15 5h6" />
            <path d="M15 12h6" />
            <path d="M3 19h18" />
            <path d="m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12" />
            <path d="M3.92 10h6.16" />
          </svg>
        ),
        onSelect: () => handleToggleAvatar(),
      },
      {
        id: "feat-top",
        group: "Feature",
        label: "Scroll to top",
        keywords: ["scroll", "top", "scroll to top"],
        kind: "command",
        shortcut: ["Shift", "↑"],
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M20 4v7a4 4 0 0 1-4 4H4" />
            <path d="m9 10-5 5 5 5" />
          </svg>
        ),
        onSelect: () => handleScrollToTop(),
      },
      {
        id: "feat-close",
        group: "Feature",
        label: "Close command palette",
        keywords: ["command", "palette", "search", "close"],
        kind: "command",
        icon: <SearchIcon className="size-4" />,
        onSelect: () => setOpen(false),
      },
    ];
  }, [theme, toggleTheme, navigateTo, handleToggleAvatar, handleScrollToTop]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.group === "Ask AI" ||
        item.label.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeSelectedIdx =
    filteredItems.length === 0
      ? 0
      : Math.min(selectedIdx, filteredItems.length - 1);

  const groups: Array<"Ask AI" | "Navigation" | "Feature"> = [
    "Ask AI",
    "Navigation",
    "Feature",
  ];

  const activeItem = filteredItems[safeSelectedIdx];
  const actionLabel =
    activeItem?.kind === "link"
      ? "Open Link"
      : activeItem?.kind === "command"
        ? "Run Command"
        : "Go to Page";

  return (
    <>
      <button
        type="button"
        data-slot="button"
        onClick={openPalette}
        className="inline-flex items-center justify-center text-sm font-medium whitespace-nowrap transition-[background-color,scale] ease-out outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] h-8 gap-1.5 rounded-full border border-input bg-white px-2.5 text-muted-foreground shadow-xs select-none hover:bg-white dark:bg-input/30 dark:hover:bg-input/30"
      >
        <SearchIcon className="size-4 shrink-0" />
        <span className="font-sans text-sm/4 font-medium sm:hidden">Search</span>
        <kbd
          data-slot="kbd-group"
          className="items-center gap-1 hidden sm:in-[.os-macos_&]:flex"
        >
          <kbd className={cn(KBD_CLS, "w-5 min-w-5")}>⌘</kbd>
          <kbd className={cn(KBD_CLS, "w-5 min-w-5")}>K</kbd>
        </kbd>
        <kbd
          data-slot="kbd-group"
          className="items-center gap-1 hidden sm:not-[.os-macos_&]:flex"
        >
          <kbd className={cn(KBD_CLS, "w-fit min-w-6")}>Ctrl</kbd>
          <kbd className={cn(KBD_CLS, "w-5 min-w-5")}>K</kbd>
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            className="animate-dialog-in fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 overscroll-contain rounded-2xl shadow-popover ring ring-popover-border overflow-hidden bg-popover p-0 max-sm:top-16 max-sm:translate-y-0 sm:max-w-md"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                setOpen(false);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIdx((i) =>
                  filteredItems.length === 0 ? 0 : (i + 1) % filteredItems.length
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIdx((i) =>
                  filteredItems.length === 0
                    ? 0
                    : (i - 1 + filteredItems.length) % filteredItems.length
                );
              } else if (e.key === "Enter" && activeItem) {
                e.preventDefault();
                activeItem.onSelect(query);
              }
            }}
          >
            <div className="flex h-full w-full flex-col overflow-hidden text-popover-foreground">
              <div className="flex h-12 items-center gap-2 border-b px-4">
                <SearchIcon className="size-4 shrink-0 opacity-50" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-palette-listbox"
                  aria-autocomplete="list"
                  placeholder="Type a command or search…"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIdx(0);
                  }}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="flex h-10 w-full rounded-lg bg-transparent py-2 text-base outline-hidden placeholder:text-muted-foreground md:text-sm"
                />
              </div>

              <div
                id="command-palette-listbox"
                role="listbox"
                aria-label="Suggestions"
                className="max-h-80 min-h-80 overflow-x-hidden overflow-y-auto scroll-py-0"
              >
                {filteredItems.length === 0 ? (
                  <div className="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </div>
                ) : (
                  groups.map((groupName) => {
                    const groupItems = filteredItems.filter((i) => i.group === groupName);
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={groupName} className="my-2 overflow-hidden px-2 text-foreground">
                        <div className="px-2 py-2 text-xs font-medium text-muted-foreground">
                          {groupName}
                        </div>
                        <div role="group">
                          {groupItems.map((item) => {
                            const flatIdx = filteredItems.findIndex((i) => i.id === item.id);
                            const isSelected = flatIdx === safeSelectedIdx;
                            return (
                              <div
                                key={item.id}
                                role="option"
                                aria-selected={isSelected}
                                data-selected={isSelected ? "true" : "false"}
                                onMouseEnter={() => setSelectedIdx(flatIdx)}
                                onClick={() => item.onSelect(query)}
                                className={cn(
                                  "relative flex cursor-default items-center gap-2 rounded-lg px-2 py-2 text-sm outline-hidden select-none",
                                  isSelected && "bg-accent text-accent-foreground"
                                )}
                              >
                                <span className="text-muted-foreground">{item.icon}</span>
                                <span>{item.label}</span>
                                {item.shortcut && (
                                  <span className="ml-auto text-xs tracking-widest text-muted-foreground">
                                    <kbd className="inline-flex items-center gap-1">
                                      {item.shortcut.map((keyLabel) => (
                                        <kbd key={keyLabel} className={cn(KBD_CLS, "w-fit min-w-6")}>
                                          {keyLabel}
                                        </kbd>
                                      ))}
                                    </kbd>
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex h-10" />
              <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 border-t bg-zinc-100/30 px-4 text-xs font-medium dark:bg-zinc-800/30">
                <DjMarkSvg className="size-5 text-muted-foreground" />
                <div className="flex shrink-0 items-center gap-2">
                  <span>{actionLabel}</span>
                  <kbd className={cn(KBD_CLS, "w-fit min-w-6")}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3"
                      aria-hidden="true"
                    >
                      <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                      <path d="m9 10-5 5 5 5" />
                    </svg>
                  </kbd>
                  <div className="h-4 w-px shrink-0 bg-border" aria-hidden="true" />
                  <span className="text-muted-foreground">Exit</span>
                  <kbd className={cn(KBD_CLS, "w-fit min-w-6")}>Esc</kbd>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-3 rounded-xs opacity-50 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:outline-hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
              <span className="sr-only">Close</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
