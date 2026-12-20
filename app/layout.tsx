import type { Metadata, Viewport } from "next";
import {
  ibmPlexMono,
  inter,
  karstar,
  geistSans,
  geistPixelGrid,
} from "@/lib/fonts";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const SITE_DESCRIPTION =
  "Pavan Kumar is a software engineer building AI systems, LLM-powered products and full-stack web platforms.";

export const metadata: Metadata = {
  title: {
    default: "Pavan Kumar — Software Engineer",
    template: "%s · Pavan Kumar",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Pavan Kumar",
  authors: [{ name: "Cherukuri Pavan Kumar", url: "https://github.com/CherukuriPavanKumar" }],
  creator: "Cherukuri Pavan Kumar",
  openGraph: {
    type: "website",
    siteName: "Pavan Kumar",
    title: "Pavan Kumar — Software Engineer",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "Pavan Kumar — Software Engineer",
    description: SITE_DESCRIPTION,
    creator: "@PavanKu13960668",
  },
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
      className={`${ibmPlexMono.variable} ${karstar.variable} ${inter.variable} ${geistSans.variable} ${geistPixelGrid.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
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
