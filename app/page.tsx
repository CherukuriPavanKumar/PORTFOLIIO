import React from "react";
import {
  DotPatternBanner,
  HatchSeparator,
} from "@/components/layout-primitives";
import { ProfileHeader } from "@/components/profile-header";
import { AboutSection } from "@/components/about-section";
import { ConnectSection } from "@/components/connect-section";
import { GitHubActivitySection } from "@/components/github-activity-section";
import { ExperienceSection } from "@/components/experience-section";
import { EducationSection } from "@/components/education-section";
import { QuoteSection } from "@/components/quote-section";

export default function HomePage() {
  return (
    <div className="mx-auto md:max-w-3xl *:[[id]]:scroll-mt-22">
      <DotPatternBanner />
      <ProfileHeader />
      <HatchSeparator />
      <AboutSection />
      <HatchSeparator />
      <ConnectSection />
      <HatchSeparator />
      <GitHubActivitySection />
      <HatchSeparator />
      <ExperienceSection />
      <HatchSeparator />
      <EducationSection />
      <HatchSeparator />
      <QuoteSection />
      <HatchSeparator />
    </div>
  );
}
