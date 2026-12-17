import { IBM_Plex_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});

const karstar = localFont({
  src: "../public/font/Karstar_Free.ttf",
  variable: "--font-cursive",
  display: "swap",
});

const geistSans = localFont({
  src: "../app/fonts/Geist_Variable.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistPixelGrid = localFont({
  src: "../app/fonts/GeistPixel_Grid.woff2",
  weight: "500",
  variable: "--font-geist-pixel-grid",
  display: "swap",
  adjustFontFallback: false,
});

export { ibmPlexMono, inter, karstar, geistSans, geistPixelGrid };
