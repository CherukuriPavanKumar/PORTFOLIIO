import React from "react";
import { HatchSeparator } from "@/components/layout-primitives";
import { BlackHoleHeroVisual } from "@/components/black-hole-hero-visual";
import { ProfileHeader } from "@/components/profile-header";
import { AboutSection } from "@/components/about-section";
import { ConnectSection } from "@/components/connect-section";
import { GitHubActivitySection } from "@/components/github-activity-section";
import { ExperienceSection } from "@/components/experience-section";
import { EducationSection } from "@/components/education-section";
import { QuoteSection } from "@/components/quote-section";
import About from "@/components/about";
import Experience from "@/components/experience";

export default function HomePage() {
  return (
    <div className="mx-auto md:max-w-3xl *:[[id]]:scroll-mt-22">
      <section className="relative">
        <BlackHoleHeroVisual />
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-px w-full bg-edge/60"
        />
      </section>
      <ProfileHeader />
      <About />
      {/* <AboutSection /> */}
      <ConnectSection />
      <HatchSeparator />
      <Experience />
      {/* <ExperienceSection /> */}
      {/* <EducationSection /> */}
      <HatchSeparator />
      <QuoteSection />
      <GitHubActivitySection />
    </div>
  );
}
