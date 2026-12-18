import Link from "next/link";
import TechBadge from "@/components/ui/tech-badge";
import {
  FileTextIcon,
  FlaskConicalIcon,
  FolderCodeIcon,
} from "lucide-react";
import {
  ArrowUpRightIcon,
  TrophyIcon,
  WebbHeadsIcon,
  XentroIcon,
} from "@/components/icons";

const pages = [
  {
    href: "/work",
    title: "Proof of Work",
    description: "What I built at WebbHeads, Xentro, Flashin-Studio",
    icon: <TrophyIcon className="size-4" />,
  },
  {
    href: "/experiments",
    title: "Experiments",
    description: "Research, explorations and things I'm learning",
    icon: <FlaskConicalIcon className="size-4" />,
  },
  {
    href: "/Projects",
    title: "Projects",
    description: "Things I've built independently",
    icon: <FolderCodeIcon className="size-4" />,
  },
  {
    href: "/milestones",
    title: "Milestones",
    description: "Meaningful moments in my journey.",
    icon: <FileTextIcon className="size-4" />,
  },
];

const About = () => {
  return (
    <div>
      <div className="p-4 w-full mx-auto space-y-4 pb-8">
        <div className="enter-list text-muted-foreground text-base tracking-tight">
          <div className="">
            I&rsquo;m a&nbsp;
            <h1 className="inline-block border-foreground/60 text-foreground">
              Software Engineer
            </h1>
            &nbsp;at&nbsp;
            <TechBadge
              tag="WebbHeads"
              href="https://www.keychain.com/?utm_source=lokendra.tech"
              icon={<WebbHeadsIcon className="size-3.5 rounded-[2px] object-cover" />}
            />
            , where we&apos;re building the AI Operating System for Real-Estate Companies. I care deeply about how things work under the hood and how small details come together to make great products.
          </div>

          {/* Previously I worked section */}
          <div className="mt-6">
            <div className="text-muted-foreground leading-relaxed">
              Previously, I worked at&nbsp;
              {/* Induced AI */}
              <TechBadge
                tag="Xentro"
                href="https://www.induced.ai/?utm_source=lokendra.tech"
                icon={<XentroIcon className="size-3.5 rounded-[2px] object-cover" />}
              />
              &nbsp;as a Founding Engineer and ran Flashin Studio, an independent agency.
            </div>
          </div>

          <div className="mt-6">
            <div className="text-muted-foreground leading-relaxed">
              Beyond day-to-day development, I&apos;m deeply curious about AI
              systems, LLMs, inference engineering, and the ideas shaping
              what&apos;s next. I like learning by building, experimenting, and
              following my curiosity wherever it leads.
            </div>
          </div>
          {/* pages */}
          <ul className="mt-8 border-t border-dashed">
            {pages.map(({ href, title, description, icon }) => (
              <li key={href} className="border-b border-dashed">
                <Link href={href} className="group flex items-center gap-3 py-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-dashed bg-white text-muted-foreground shadow-xs transition-colors group-hover:text-foreground dark:bg-background/50">
                    {icon}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="leading-snug text-foreground">{title}</span>
                    <span className="truncate text-sm text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  <ArrowUpRightIcon className="ml-auto size-3 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
