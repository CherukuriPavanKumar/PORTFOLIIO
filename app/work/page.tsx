import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Children, isValidElement, type ReactNode } from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { TrophyIcon } from "@/components/icons";
import ImageModal, {
  ImageGalleryProvider,
} from "@/components/ui/image-modal";
import GitHubGraph from "@/components/ui/github-graph";
import FlowChart from "@/components/ui/flow-chart";
import {
  ExtractionPipeline,
  IncidentTrace,
  MonolithSplit,
} from "@/components/ui/diagram";
import { GalaxyFlow } from "@/components/ui/diagram/galaxy-flow";
import LinesBG from "@/components/ui/lines-bg";
import HashScroll from "@/components/ui/hash-scroll";
import RoleHeading from "@/components/ui/role-heading";
import TechStack from "@/components/ui/tech-stack";
import { DocsTableOfContents, DocsTocPill } from "@/components/ui/toc";
import { slugify } from "@/lib/utils";

type WorkFrontmatter = {
  title: string;
  description: string;
};

function isWorkFrontmatter(value: unknown): value is WorkFrontmatter {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string" &&
    "description" in value &&
    typeof value.description === "string"
  );
}

async function getWorkContent() {
  "use cache";
  cacheLife("max");

  const filePath = path.join(process.cwd(), "content", "work.mdx");
  const fileContent = await readFile(filePath, "utf8");
  const { data, content } = matter(fileContent);

  if (!isWorkFrontmatter(data)) {
    throw new Error("Work page frontmatter must include a title and description.");
  }

  return {
    frontmatter: data,
    content,
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getWorkContent();

  return {
    title: frontmatter.title,
    description: frontmatter.description,
  };
}

function WorkGitHubGraph({
  username,
  profileSrc,
  scrollFade,
}: {
  username: string;
  profileSrc?: string;
  scrollFade?: boolean;
}) {
  return (
    <div className={scrollFade ? "work-graph-scroll-fade" : undefined}>
      <GitHubGraph username={username} profileSrc={profileSrc} />
    </div>
  );
}

function tocFromMdx(source: string) {
  const items: { title: string; url: string; depth: number }[] = [];

  for (const line of source.split("\n")) {
    const role = line.match(/<RoleHeading\s+title="([^"]+)"/);
    if (role) {
      items.push({
        title: role[1],
        url: `#${slugify(role[1])}`,
        depth: 2,
      });
      continue;
    }

    const heading = line.match(/^(#{2,4})\s+(.+?)\s*$/);
    if (heading) {
      const title = heading[2].replace(/[*_`]/g, "");
      items.push({
        title,
        url: `#${slugify(title)}`,
        depth: heading[1].length,
      });
      continue;
    }

    const lead = line.match(/^\*\*([^*]+)\*\*/);
    if (lead) {
      const title = lead[1].replace(/\.$/, "").trim();
      items.push({ title, url: `#${slugify(title)}`, depth: 3 });
    }
  }

  return items;
}

const components = {
  h1: ({ children }: { children: ReactNode }) => (
    <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground/70">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: ReactNode }) => (
    <h2
      id={slugify(String(children))}
      className="mb-4 mt-12 scroll-mt-24 text-xl font-semibold text-foreground/80"
    >
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="mb-3 mt-10 text-base font-medium tracking-tight text-foreground/80">
      {children}
    </h3>
  ),
  h4: ({ children }: { children: ReactNode }) => (
    <h4
      id={slugify(String(children))}
      className="mb-2 mt-6 flex scroll-mt-24 items-center gap-2 text-sm font-medium tracking-tight text-muted-foreground"
    >
      <TrophyIcon className="size-3.5 shrink-0 text-amber-500/80" />
      {children}
    </h4>
  ),
  p: ({ children }: { children: ReactNode }) => {
    const hasBlockElements = Children.toArray(children).some(
      (child) =>
        isValidElement(child) &&
        (child.type === "figure" || child.type === "div"),
    );
    const className = "mb-4 leading-relaxed text-muted-foreground/80";

    return hasBlockElements ? (
      <div className={className}>{children}</div>
    ) : (
      <p className={className}>{children}</p>
    );
  },
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="mb-4 list-inside list-disc space-y-2 text-muted-foreground/80">
      {children}
    </ul>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="text-muted-foreground/80">{children}</li>
  ),
  strong: ({ children }: { children: ReactNode }) => {
    const text = String(children).replace(/\.$/, "").trim();
    return (
      <strong
        id={slugify(text)}
        className="scroll-mt-24 font-medium text-foreground/70"
      >
        {children}
      </strong>
    );
  },
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <ImageModal
      src={src ?? ""}
      alt={alt ?? ""}
      className="my-6 block h-auto w-full rounded-sm"
    />
  ),
  code: ({ children }: { children: ReactNode }) => (
    <code className="rounded bg-muted px-2 py-1 font-mono text-sm">
      {children}
    </code>
  ),
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="my-8 flex flex-col gap-4 rounded-r-md border-l-2 border-foreground/25 bg-muted/40 py-4 pl-5 pr-4 text-[0.95rem] leading-relaxed text-foreground/75 sm:flex-row sm:items-center sm:gap-6 [&_p]:m-0">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-t border-dashed border-border" />,
  a: ({ href = "", children }: { href?: string; children: ReactNode }) => (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="border-b border-dashed border-foreground/60 text-foreground no-underline transition-colors hover:text-primary"
    >
      {children}
    </a>
  ),
  ScreenshotGrid: ({ children }: { children: ReactNode }) => (
    <div className="my-6 gap-3 sm:columns-2 [&_img]:my-0! [&>*]:mb-3! [&>*]:mt-0! [&>*]:break-inside-avoid">
      {children}
    </div>
  ),
  ExtractionPipeline,
  FlowChart,
  GalaxyFlow,
  GitHubGraph: WorkGitHubGraph,
  IncidentTrace,
  LinesBG,
  MonolithSplit,
  RoleHeading,
  TechStack,
};

export default async function WorkPage() {
  const { content } = await getWorkContent();
  const toc = tocFromMdx(content);

  return (
    <>
      <HashScroll />
      <DocsTocPill toc={toc} className="min-[1400px]:hidden" />
      <article className="relative mx-auto max-w-4xl px-4 py-8">
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Proof of work</span>
        </div>
        <DocsTableOfContents
          toc={toc}
          className="hidden min-[1400px]:fixed min-[1400px]:left-[calc(50%+28rem)] min-[1400px]:top-28 min-[1400px]:flex min-[1400px]:max-h-[70vh] min-[1400px]:w-56 min-[1400px]:overflow-y-auto min-[1400px]:ps-6"
        />
        <div className="border-t border-dashed pt-4 [&_img]:my-6 [&_img]:block">
          <ImageGalleryProvider>
            <MDXRemote source={content} components={components} />
          </ImageGalleryProvider>
        </div>
      </article>
    </>
  );
}
