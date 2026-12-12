import { cn } from "../cn";

/** §9.10 Status pill. Colour is always paired with text. */
export function StatusPill({
  label,
  meta,
  tone = "success",
  className,
}: {
  label: string;
  meta?: string;
  tone?: "success" | "warning";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs backdrop-blur",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full motion-safe:animate-pulse-3", tone === "success" ? "bg-success" : "bg-warning")}
      />
      <span className="font-semibold text-ink">{label}</span>
      {meta ? <span className="text-ink-subtle">· {meta}</span> : null}
    </span>
  );
}
