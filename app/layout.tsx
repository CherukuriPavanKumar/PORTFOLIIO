import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = localFont({
  src: "./fonts/Geist_Variable.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistPixelSquare = localFont({
  src: "./fonts/GeistPixel_Square.woff2",
  weight: "500",
  variable: "--font-geist-pixel-square",
  display: "swap",
  adjustFontFallback: false,
});

const geistPixelGrid = localFont({
  src: "./fonts/GeistPixel_Grid.woff2",
  weight: "500",
  variable: "--font-geist-pixel-grid",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Software Developer — AI & Web Projects",
    template: "%s · Dhruv Jaradi",
  },
  description:
    "Dhruv Jaradi is a software developer from India building AI projects, web apps, and thoughtful digital products.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060607" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'dark');
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    if (navigator.platform && /Mac|iPhone|iPad|iPod/i.test(navigator.platform)) {
      root.classList.add('os-macos');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistPixelSquare.variable} ${geistPixelGrid.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <SiteHeader />
          <main className="max-w-screen overflow-x-hidden px-2">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
