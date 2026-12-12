"use client";

import { cn } from "@floresta/ui";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gallery, galleryCategories, type GalleryCategory } from "@/config/guest-house";

/** §9.18 + AmbianceGallery parity: filter tabs, 4-column grid, hover caption, lightbox. */
export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const tabs: (GalleryCategory | "All")[] = ["All", ...galleryCategories];

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = useCallback(
    (dir: number) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <div role="tablist" aria-label="Filter photos" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={filter === t}
            onClick={() => setFilter(t)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
              filter === t ? "border-brand bg-brand text-on-brand" : "border-line-strong bg-surface text-ink-muted hover:text-ink",
            )}
          >
            {t}
            <span className="ml-1.5 text-xs opacity-80">{t === "All" ? gallery.length : gallery.filter((g) => g.category === t).length}</span>
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {items.map((p, i) => (
          <li key={p.src} className={cn(p.tall && "row-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block size-full min-h-40 overflow-hidden rounded-2xl bg-surface-2 sm:min-h-48"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/10 to-transparent opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-semibold text-on-deep opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {p.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        aria-label="Photo viewer"
        className="m-auto max-h-[90dvh] w-11/12 max-w-5xl overflow-hidden rounded-3xl bg-deep p-0 text-on-deep shadow-overlay"
      >
        {current ? (
          <figure className="relative">
            <div className="relative aspect-3/2 w-full">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
              <span>{current.alt}</span>
              <span className="shrink-0 text-on-deep/80 tabular-nums">
                {(index ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
            <button type="button" onClick={() => setIndex(null)} aria-label="Close photo viewer" className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl bg-deep/70 hover:bg-deep">
              <X className="size-5" />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-xl bg-deep/70 hover:bg-deep">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-xl bg-deep/70 hover:bg-deep">
              <ChevronRight className="size-5" />
            </button>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
