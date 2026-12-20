import React from "react";
import { HatchSeparator } from "@/components/layout-primitives";
import { BlackHoleHeroVisual } from "@/components/black-hole-hero-visual";
import { ProfileHeader } from "@/components/profile-header";
import { ConnectSection } from "@/components/connect-section";
import { GitHubActivitySection } from "@/components/github-activity-section";
import { QuoteSection } from "@/components/quote-section";
import { CookieExperience } from "@/components/cookie-demo/cookie-experience";
import About from "@/components/about";
import Experience from "@/components/experience";

export default function HomePage() {
  return (
    <div
      data-home-page
      className="mx-auto md:max-w-3xl *:[[id]]:scroll-mt-22"
    >
      <section className="relative">
        <BlackHoleHeroVisual />
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-px w-full bg-edge/60"
        />
      </section>
      <ProfileHeader />
      <About />
      <ConnectSection />
      <HatchSeparator />
      <Experience />
      <HatchSeparator />
      <QuoteSection />
      <HatchSeparator />
      <CookieExperience />
      <HatchSeparator />
      <GitHubActivitySection />
    </div>
  );
}
