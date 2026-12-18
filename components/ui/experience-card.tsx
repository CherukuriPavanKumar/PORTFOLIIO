"use client";
import { cn, slugify } from "@/lib/utils";
import Link from "next/link";
import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2 } from "lucide-react";
import {
  ArrowUpRightIcon,
  FlashinStudioIcon,
  SnipeIcon,
  UnoloIcon,
  WebbHeadsIcon,
  XentroIcon,
} from "@/components/icons";

type ExperienceCardProps = {
  id: number;
  companyName: string;
  role: string;
  startDate: string;
  endDate: string;
  link: string;
  isFirst: boolean;
  isLast: boolean;
  description: string;
};

const logoClass = "size-11 rounded-lg border object-cover sm:size-12";

const iconMap: Record<string, React.ReactNode> = {
  WebbHeads: <WebbHeadsIcon className={`${logoClass} bg-black`} />,
  Keychain: <WebbHeadsIcon className={`${logoClass} bg-black`} />,
  "Flashin-Studio": (
    <FlashinStudioIcon className={`${logoClass} bg-black`} />
  ),
  Xentro: <XentroIcon className={logoClass} />,
  "Induced AI": <XentroIcon className={logoClass} />,
  Unolo: (
    <UnoloIcon className="size-11 rounded-lg border bg-muted/50 p-2 backdrop-blur-2xl sm:size-12" />
  ),
  Snipe: (
    <SnipeIcon className="size-11 rounded-lg border bg-[#25224D] sm:size-12" />
  ),
};

const getIcon = (companyName: string): React.ReactNode => {
  return (
    iconMap[companyName] ?? (
      <Building2 className={`${logoClass} p-2 text-muted-foreground`} />
    )
  );
};

const ExperienceCard = ({
  companyName,
  role,
  startDate,
  endDate,
  link,
  isFirst,
  isLast,
  description,
}: ExperienceCardProps) => {
  const Icon = getIcon(companyName);
  const companyUrl = link.trim()
    ? /^https?:\/\//i.test(link)
      ? link
      : `https://${link}`
    : null;
  const hasDescription = description.trim().length > 0;
  const [isOpen, setIsOpen] = useState(isFirst && hasDescription);

  const handleClick = () => {
    if (!hasDescription) return;
    setIsOpen(!isOpen);
  };

  // ponytail: one phrase gets a link; a markup format if more lines need them
  const withInternalToolLink = (line: string) => {
    const phrase = "Keychain's internal AI";
    const at = line.indexOf(phrase);
    if (at === -1) return line;
    return (
      <>
        {line.slice(0, at)}
        <Link
          href="/internal-tool"
          className="border-b border-dashed border-foreground/60 text-foreground hover:text-primary transition-colors"
        >
          {phrase}
        </Link>
        {line.slice(at + phrase.length)}
      </>
    );
  };

  const renderDescriptionLine = (line: string) => {
    return line.split(/(\*\*.+?\*\*)/g).map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={`exp-strong-${index}`}>{part.slice(2, -2)}</strong>
        );
      }

      return (
        <Fragment key={`exp-part-${index}`}>
          {withInternalToolLink(part)}
        </Fragment>
      );
    });
  };

  const renderDescription = (value: string) => {
    const lines = value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const bulletLines = lines.filter((line) => line.startsWith("- "));
    const textLines = lines.filter((line) => !line.startsWith("- "));

    if (bulletLines.length === 0) {
      if (lines.length <= 1) {
        return (
          <p className="text-sm text-muted-foreground">
            {renderDescriptionLine(value)}
          </p>
        );
      }

      return (
        <ul className="list-disc pl-4 text-sm text-muted-foreground space-y-1">
          {lines.map((line, index) => (
            <li key={`exp-line-${index}`}>{renderDescriptionLine(line)}</li>
          ))}
        </ul>
      );
    }

    return (
      <div className="space-y-2">
        {textLines.map((line, index) => (
          <p key={`exp-text-${index}`} className="text-sm text-muted-foreground">
            {renderDescriptionLine(line)}
          </p>
        ))}
        <ul className="list-disc pl-4 text-sm text-muted-foreground space-y-1">
          {bulletLines.map((line, index) => (
            <li key={`exp-bullet-${index}`}>
              {renderDescriptionLine(line.replace(/^-\s+/, ""))}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="flex flex-col px-2 md:px-4 gap-2 group z-20">
      <div className="flex items-start gap-3 transition-opacity duration-150 group-hover/experience:opacity-40 group-hover:opacity-100!">
        <div className="flex flex-col items-center self-stretch">
          {companyUrl ? (
            <Link
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${companyName} website`}
              className="icon-container flex size-11 aspect-square items-center justify-center sm:size-12"
            >
              {Icon}
            </Link>
          ) : (
            <div
              role="img"
              aria-label={`${companyName} logo`}
              className="icon-container flex size-11 aspect-square items-center justify-center sm:size-12"
            >
              {Icon}
            </div>
          )}
          <div
            className={cn(
              "w-px bg-border flex-1",
              isLast ? "h-0 w-0" : "min-h-6"
            )}
          />
        </div>

        <div className="flex-1">
          <div
            onClick={handleClick}
            className={cn("size-full", { "cursor-pointer": hasDescription })}
            aria-disabled={!hasDescription}
          >
            <h3 className="text-base uppercase">{role}</h3>
            <div className="flex w-full justify-between items-center">
              <p className="text-sm text-muted-foreground sm:w-[100px] sm:pr-0 pr-2 group-hover:text-foreground transition-colors">
                {companyName}
              </p>
              <div className="grow border-b border-dashed border-border" />
              <p className="text-sm text-muted-foreground text-right w-[170px] group-hover:text-foreground transition-colors">
                {startDate} - {endDate}
              </p>
            </div>
          </div>
          <div className="w-full h-4" />
          <AnimatePresence initial={false}>
            {isOpen && hasDescription && (
              <motion.div
                key="experience-description"
                initial={{ height: 0, opacity: 0, y: -6 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -6 }}
                transition={{ ease: "easeOut", duration: 0.125 }}
                className="overflow-hidden"
              >
                {renderDescription(description)}
                {/* matches the RoleHeading id on /work */}
                <Link
                  href={`/work#${slugify(`${role} at ${companyName}`)}`}
                  className="mt-3 border-b border-dashed border-foreground/60 text-sm text-foreground hover:text-primary transition-colors inline-flex items-center gap-0.5"
                >
                  View more
                  <ArrowUpRightIcon className="size-2.5 shrink-0" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="w-full h-6" />
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
