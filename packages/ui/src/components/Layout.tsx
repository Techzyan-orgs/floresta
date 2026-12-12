import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../cn";
import { LeafyEdge } from "../forest/LeafyEdge";
import { Sprig } from "../forest/Sprig";

/** §5.2 Page container */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />;
}

const toneClass = { canvas: "bg-canvas", surface: "bg-surface", "surface-2": "bg-surface-2" } as const;
const toneFill = { canvas: "var(--canvas)", surface: "var(--surface)", "surface-2": "var(--surface-2)" } as const;

/** §9.2 Section wrapper with the leafy top edge (§7.5). */
export function Section({
  id,
  tone = "canvas",
  edge = true,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: keyof typeof toneClass; edge?: boolean }) {
  return (
    <section id={id} className={cn("relative py-16 md:py-24", toneClass[tone], className)} {...props}>
      {edge ? <LeafyEdge fill={toneFill[tone]} /> : null}
      <Container className="relative">{children}</Container>
    </section>
  );
}

/** §9.3 Section header: sprig + overline, h2, lead, optional action on the right. */
export function SectionHeader({
  overline,
  title,
  lead,
  action,
  align = "left",
  mark,
  className,
}: {
  overline: string;
  /** Small mark before the overline. Defaults to the forest sprig. */
  mark?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-12",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className={cn("flex items-center gap-2 text-overline text-brand-text", align === "center" && "justify-center")}>
          {mark ?? <Sprig />}
          {overline}
        </p>
        <h2 className="mt-3 text-h2 text-ink">{title}</h2>
        {lead ? <p className="mt-4 text-lead text-ink-muted">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** §9.5 Card */
export function Card({ className, interactive, ...props }: HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface shadow-card",
        interactive && "transition duration-200 hover:-translate-y-0.5 hover:shadow-raised",
        className,
      )}
      {...props}
    />
  );
}
