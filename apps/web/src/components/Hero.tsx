import { Chip } from "@floresta/ui";
import Image from "next/image";
import type { ReactNode } from "react";
import { Crescent, StarField } from "./ornaments/Ornaments";

/**
 * §9.7 Hero:
 * 7/12 copy (badges, headline with one gradient phrase, lead, 3 CTAs, proof row) and a 5/12 image card.
 * Guest house touches instead of the restaurant's foliage: a small crescent, a faint star scatter in dark mode,
 * and a softly arched top on the photo.
 */
export function Hero({
  badges,
  headline,
  highlight,
  lead,
  ctas,
  proof,
  image,
}: {
  badges: ReactNode;
  headline: ReactNode;
  highlight: ReactNode;
  lead: ReactNode;
  ctas: ReactNode;
  proof: ReactNode;
  image: { src: string; alt: string; tag: string; title: string; chipLabel?: string; chipValue?: string };
}) {
  return (
    <section id="hero" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 size-96 rounded-full blur-3xl" style={{ background: "var(--blob-a)" }} />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full blur-3xl" style={{ background: "var(--blob-b)" }} />
      </div>
      <StarField className="hidden dark:block" count={50} seed={5} aspect={1.6} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">{badges}</div>
          <h1 className="mt-6 text-display text-ink">
            {headline}
            <br />
            <span className="text-headline-gradient">{highlight}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-ink-muted">{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">{ctas}</div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-ink-muted [&_svg]:size-4 [&_svg]:text-brand-text">
            {proof}
          </div>
        </div>

        <figure className="relative lg:col-span-5">
          <Crescent className="absolute -right-2 -top-8 z-10 size-9 text-accent-text sm:-right-5" />
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl rounded-t-[8rem] border border-line bg-surface-2 shadow-overlay lg:aspect-4/5 lg:rounded-t-[12rem]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <div>
                <p className="text-overline text-on-deep-accent">{image.tag}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-on-deep">{image.title}</p>
              </div>
              {image.chipLabel ? (
                <Chip tone="deep" className="flex-col items-end gap-0 rounded-xl border border-on-deep/25 px-3 py-2">
                  <span className="text-overline text-on-deep/80">{image.chipLabel}</span>
                  <span className="text-price text-on-deep">{image.chipValue}</span>
                </Chip>
              ) : null}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
