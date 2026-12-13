"use client";

import type { AnchorHTMLAttributes } from "react";

/** Logo link that glides back to the top of the page instead of reloading it. */
export function ScrollTopLink({ onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href="#top"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      }}
    />
  );
}
