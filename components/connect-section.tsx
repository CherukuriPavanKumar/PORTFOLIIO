"use client";

import React, { useCallback, useRef, useState } from "react";
import {
  Panel,
  PanelBody,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import { USER } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

function HoverPreview({
  content,
  children,
  padded = false,
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  padded?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback((clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const relX = clientX - rect.left;
    const relY = clientY - rect.top;
    const popupW = popupRef.current?.offsetWidth || 240;
    const popupH = popupRef.current?.offsetHeight || 60;
    const absX = rect.left + relX;
    const absY = rect.top + relY;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const x =
      vw - absX >= popupW + 12
        ? relX + 12
        : absX >= popupW + 12
          ? relX - popupW - 12
          : Math.max(12 - rect.left, vw - popupW - rect.left - 12);

    const y =
      vh - absY >= popupH + 12
        ? relY + 12
        : absY >= popupH + 12
          ? relY - popupH - 12
          : Math.max(12 - rect.top, vh - popupH - rect.top - 12);

    setPos({ x, y });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={(e) => {
        setOpen(true);
        updatePos(e.clientX, e.clientY);
      }}
      onMouseLeave={() => setOpen(false)}
      onMouseMove={(e) => {
        if (open) updatePos(e.clientX, e.clientY);
      }}
    >
      {children}
      {open && (
        <div
          ref={popupRef}
          style={{ top: pos.y, left: pos.x }}
          className={cn(
            "pointer-events-none absolute z-50 max-w-[90vw] rounded-2xl border border-neutral-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.35)] dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)]",
            padded &&
              "border-neutral-300/80 px-3 py-1.5 whitespace-nowrap dark:border-neutral-700/80"
          )}
        >
          <div className="text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {content}
          </div>
        </div>
      )}
    </div>
  );
}

const CHIP_CLASS =
  "inline-flex items-center justify-center rounded-xl border transition-all duration-200 border-neutral-200 bg-white hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 shadow-sm hover:shadow-md h-9 px-3 gap-2 whitespace-nowrap select-none";
const ICON_CLASS = "size-[14px] shrink-0 text-neutral-800 dark:text-white/80";
const LABEL_CLASS =
  "text-xs font-medium leading-none text-neutral-800 dark:text-white/80";

export function ConnectSection() {
  return (
    <div>
      <Panel id="connect">
        <PanelHeader>
          <PanelTitle>Connect</PanelTitle>
        </PanelHeader>
        <PanelBody>
          <div className="flex flex-wrap items-center gap-3 overflow-visible pb-1 sm:gap-4">
            <HoverPreview
              content={
                <div className="w-[300px] sm:w-[340px]">
                  <div className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center gap-3">
                      <img
                        src="/github.png"
                        alt="Dhruv Jaradi"
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                          Dhruv Jaradi
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          @JDhruv14 · he/him
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-neutral-700 dark:text-neutral-300">
                      Engineer | 22 | Geek
                    </p>
                    <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <span className="font-medium text-neutral-900 dark:text-neutral-50">
                        10+
                      </span>{" "}
                      repos ·{" "}
                      <span className="font-medium text-neutral-900 dark:text-neutral-50">
                        Open source
                      </span>{" "}
                      enthusiast
                    </p>
                  </div>
                </div>
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={USER.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 496 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                  </svg>
                  <span className={LABEL_CLASS}>GitHub</span>
                </div>
              </a>
            </HoverPreview>

            <HoverPreview
              content={
                <img
                  src="/twitter.png"
                  alt="Twitter"
                  className="h-auto max-w-[300px] rounded-sm"
                />
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={USER.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                  </svg>
                  <span className={LABEL_CLASS}>Twitter</span>
                </div>
              </a>
            </HoverPreview>

            <HoverPreview
              content={
                <img
                  src="/linkedin.jpeg"
                  alt="LinkedIn"
                  className="h-auto max-w-[300px] rounded-sm"
                />
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={USER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                  </svg>
                  <span className={LABEL_CLASS}>LinkedIn</span>
                </div>
              </a>
            </HoverPreview>

            <HoverPreview content={USER.email} padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={`mailto:${USER.email}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M437.332 80H74.668C51.199 80 32 99.198 32 122.667v266.666C32 412.802 51.199 432 74.668 432h362.664C460.801 432 480 412.802 480 389.333V122.667C480 99.198 460.801 80 437.332 80zM432 170.667L256 288 80 170.667V128l176 117.333L432 128v42.667z" />
                  </svg>
                  <span className={LABEL_CLASS}>Mail</span>
                </div>
              </a>
            </HoverPreview>

            <HoverPreview content="Read my articles on Medium" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={USER.medium}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 32v448h448V32H0zm372.2 106.1l-24 23c-2.1 1.6-3.1 4.2-2.7 6.7v169.3c-.4 2.6.6 5.2 2.7 6.7l23.5 23v5.1h-118V367l24.3-23.6c2.4-2.4 2.4-3.1 2.4-6.7V199.8l-67.6 171.6h-9.1L125 199.8v115c-.7 4.8 1 9.7 4.4 13.2l31.6 38.3v5.1H71.2v-5.1l31.6-38.3c3.4-3.5 4.9-8.4 4.1-13.2v-133c.4-3.7-1-7.3-3.8-9.8L75 138.1V133h87.3l67.4 148L289 133.1h83.2v5z" />
                  </svg>
                  <span className={LABEL_CLASS}>Medium</span>
                </div>
              </a>
            </HoverPreview>

            <HoverPreview content="View my resume" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={USER.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={CHIP_CLASS}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    className={ICON_CLASS}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M364.2 83.8c-24.4-24.4-64-24.4-88.4 0l-184 184c-42.1 42.1-42.1 110.3 0 152.4s110.3 42.1 152.4 0l152-152c10.9-10.9 28.7-10.9 39.6 0s10.9 28.7 0 39.6l-152 152c-64 64-167.6 64-231.6 0s-64-167.6 0-231.6l184-184c46.3-46.3 121.3-46.3 167.6 0s46.3 121.3 0 167.6l-176 176c-28.6 28.6-75 28.6-103.6 0s-28.6-75 0-103.6l144-144c10.9-10.9 28.7-10.9 39.6 0s10.9 28.7 0 39.6l-144 144c-6.7 6.7-6.7 17.7 0 24.4s17.7 6.7 24.4 0l176-176c24.4-24.4 24.4-64 0-88.4z" />
                  </svg>
                  <span className={LABEL_CLASS}>Resume</span>
                </div>
              </a>
            </HoverPreview>
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
