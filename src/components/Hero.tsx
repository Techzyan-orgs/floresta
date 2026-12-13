import { Chip } from "@/ui";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Crescent, Star4, StarField } from "./ornaments/Ornaments";
import { ShootingStars } from "./ornaments/ShootingStars";
import { HeroDoorsTrigger } from "./HeroDoorsTrigger";

/** Entrance delay for one hero line (read by `.gh-rise` in styles/guest-house.css). */
const delay = (ms: number) => ({ "--gh-d": `${ms}ms` }) as CSSProperties;

/**
 * A thin brass swash under the italic phrase, drawn once like a pen stroke (`.gh-flourish`).
 * The dash length (320) is in viewBox units, a little over the path length (about 295).
 */
function Flourish() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className="gh-flourish pointer-events-none absolute -bottom-[0.32em] left-0 h-[0.3em] w-full text-accent"
      fill="none"
    >
      <path
        d="M3 9.5C48 4.6 96 3.4 150 5.6c40 1.6 72 4.6 104 4.2 15-.2 29-2.2 43-6"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** One door leaf: lacquered navy with brass mouldings, a brass star medallion in the upper panel and a long brass pull by the seam. */
function DoorLeaf({ side }: { side: "left" | "right" }) {
  return (
    <div className={`gh-door gh-door-${side}`}>
      <div className="gh-door-panel gh-door-panel-top">
        <span className="gh-door-medallion">
          <Star4 className="size-4 text-[#e2c07c]" />
        </span>
      </div>
      <div className="gh-door-panel gh-door-panel-bottom" />
      <span className="gh-door-pull" />
    </div>
  );
}

/**
 * Double doors filling the arch. They swing inward on load to show the photo (`.gh-doors` in styles/guest-house.css)
 * and are not rendered at all with reduced motion or after the first view in a tab session.
 */
function ArchDoors() {
  return (
    <div aria-hidden="true" className="gh-doors">
      <DoorLeaf side="left" />
      <DoorLeaf side="right" />
    </div>
  );
}

/**
 * §9.7 Hero:
 * 7/12 copy (badges, headline with one italic phrase, lead, 3 CTAs, proof row) and a 5/12 image card.
 * Guest house touches instead of the restaurant's foliage: a small crescent, a faint star scatter in dark mode,
 * and a softly arched top on the photo.
 *
 * Motion (styles/guest-house.css, "Hero entrance"), once per visit and off under prefers-reduced-motion:
 * a pair of navy and brass doors swings inward inside the arch while the photo settles behind them, the copy rises line by line, the brass swash draws
 * under the italic phrase, the crescent lifts with a soft glow, and the photo drifts inside its arch on scroll.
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
    <section id="hero" className="gh-hero relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <StarField className="hidden dark:block" count={50} seed={5} aspect={1.6} tempo={1.7} />
      {/* Night sky only, so shooting stars show in dark mode. */}
      <ShootingStars className="hidden dark:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="gh-rise flex flex-wrap items-center gap-2" style={delay(0)}>
            {badges}
          </div>
          {/* The headline only moves (no fade): it can be the page's largest paint on phones. */}
          <h1 className="gh-rise-move mt-6 text-display text-ink" style={delay(80)}>
            {headline}
            <br />
            <em className="gh-rise relative inline-block font-normal italic text-accent-text" style={delay(200)}>
              {highlight}
              <Flourish />
            </em>
          </h1>
          <p className="gh-rise mt-8 max-w-2xl text-lead text-ink-muted" style={delay(300)}>
            {lead}
          </p>
          <div className="gh-rise mt-8 flex flex-wrap gap-3" style={delay(380)}>
            {ctas}
          </div>
          <div
            className="gh-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-ink-muted [&_svg]:size-4 [&_svg]:text-brand-text"
            style={delay(460)}
          >
            {proof}
          </div>
        </div>

        <figure className="relative lg:col-span-5">
          <Crescent className="gh-crescent absolute -right-2 -top-8 z-10 size-9 text-accent-text sm:-right-5" />
          <div className="relative aspect-4/3 overflow-hidden rounded-lg rounded-t-[8rem] border border-line bg-surface-2 shadow-overlay lg:aspect-4/5 lg:rounded-t-[12rem]">
            {/* Scroll depth (taller layer that drifts down) > settle (image scale); the doors sit on top. */}
            <div className="absolute inset-0">
              <div className="gh-depth absolute inset-x-0 -top-[10%] bottom-0">
                <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="gh-settle object-cover" />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-deep/75 via-deep/0 via-45% to-transparent" />
            </div>
            <figcaption className="gh-rise absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5" style={delay(1250)}>
              <div>
                <p className="text-overline text-on-deep-accent">{image.tag}</p>
                <p className="mt-1 font-display text-2xl font-medium text-on-deep">{image.title}</p>
              </div>
              {image.chipLabel ? (
                <Chip tone="deep" className="flex-col items-end gap-0 rounded-md border border-on-deep/25 px-3 py-2">
                  <span className="text-overline text-on-deep/80">{image.chipLabel}</span>
                  <span className="text-price text-on-deep">{image.chipValue}</span>
                </Chip>
              ) : null}
            </figcaption>
            <ArchDoors />
          </div>
          <HeroDoorsTrigger />
        </figure>
      </div>
    </section>
  );
}
