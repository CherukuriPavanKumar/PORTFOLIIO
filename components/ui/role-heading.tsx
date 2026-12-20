import { slugify } from "@/lib/utils";

/** Role on the left, optional context on the right, dashed rule filling the gap. */
const RoleHeading = ({
  title,
  date,
  id,
}: {
  title: string;
  date?: string;
  id?: string;
}) => {
  return (
    <div className="not-prose mt-10 mb-4 flex w-full flex-wrap items-baseline gap-x-3 gap-y-1">
      <h3
        id={id ?? slugify(title)}
        className="shrink-0 scroll-mt-24 text-xl font-medium tracking-tight text-foreground/80"
      >
        {title}
      </h3>
      <div className="grow translate-y-[-0.25rem] border-b border-border" />
      {date && <span className="shrink-0 text-sm text-muted-foreground">{date}</span>}
    </div>
  );
};

export default RoleHeading;
