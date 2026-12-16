import React from "react";
import {
  Panel,
  PanelBody,
  PanelHeader,
  PanelTitle,
} from "@/components/layout-primitives";
import { SpotifyWidget } from "@/components/spotify-widget";
import { ABOUT_PARAGRAPHS } from "@/lib/data/profile";

export function AboutSection() {
  return (
    <div>
      <Panel id="about">
        <PanelHeader>
          <PanelTitle>About</PanelTitle>
        </PanelHeader>
        <PanelBody className="space-y-4">
          <div data-slot="prose" className="font-mono text-foreground">
            <ul>
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <li key={idx}>{paragraph}</li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <SpotifyWidget />
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
