import type { ReactNode } from "react";

/** §9.15 Mobile bottom action bar (< sm). */
export function MobileActionBar({ children }: { children: ReactNode }) {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-canvas/90 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden"
    >
      <ul className="grid grid-cols-4 gap-1">{children}</ul>
    </nav>
  );
}

export function MobileAction({ href, onClick, icon, label }: { href?: string; onClick?: () => void; icon: ReactNode; label: string }) {
  const cls =
    "flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold text-ink-muted hover:bg-surface-2 hover:text-ink [&_svg]:size-5";
  return (
    <li>
      {href ? (
        <a href={href} className={cls}>
          {icon}
          {label}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cls}>
          {icon}
          {label}
        </button>
      )}
    </li>
  );
}
