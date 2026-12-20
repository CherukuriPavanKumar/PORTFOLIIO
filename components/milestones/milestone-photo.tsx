import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { MilestoneImage } from "@/lib/data/milestones";

/** True when the photo has been added under /public. Resolved at render on the server. */
export function photoExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

const isDev = process.env.NODE_ENV === "development";

/**
 * A milestone photograph in a fixed-ratio frame. Until the file exists it
 * renders a hatched placeholder of identical size; in development the
 * placeholder names the file to add.
 */
export function MilestonePhoto({
  image,
  index,
  sizes,
  className,
  priority = false,
  label,
}: {
  image: MilestoneImage;
  index: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Short word for the placeholder, e.g. the category. */
  label?: string;
}) {
  const present = photoExists(image.src);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md border border-dashed bg-background/40",
        className
      )}
    >
      {present ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={image.position ? { objectPosition: image.position } : undefined}
          className={cn(
            image.fit === "contain" ? "object-contain" : "object-cover",
            "saturate-[.85] transition-[transform,filter] duration-500 ease-out group-hover/milestone:scale-[1.015] group-hover/milestone:saturate-100 motion-reduce:transition-none motion-reduce:group-hover/milestone:scale-100"
          )}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] p-3 [--pattern-foreground:color-mix(in_oklab,var(--color-edge)_70%,transparent)]"
        >
          <div className="flex items-start justify-between gap-2 font-mono text-[11px] text-muted-foreground/70">
            <span className="bg-background px-1">{index}</span>
            {label && <span className="bg-background px-1">{label}</span>}
          </div>
          {isDev && (
            <span className="max-w-full self-start truncate bg-background px-1 font-mono text-[11px] text-muted-foreground">
              add: public{image.src}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
