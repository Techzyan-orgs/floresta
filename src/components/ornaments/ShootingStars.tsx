"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/ui";

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Rare, random shooting stars for a night sky (decorative, aria-hidden).
 * One meteor at a time, every `minGap`–`maxGap` seconds (5–10s by default), from a random point in the upper part of the area,
 * on a shallow random downward path. Each one flares and fades over 5–10s with a tapering tail and a soft glowing
 * head, and about one in four is a faint short streak, like real meteors. Web Animations only (transform and opacity).
 * Off with reduced motion, and paused while the sky is off screen or the tab is hidden.
 */
export function ShootingStars({
  className,
  minGap = 5,
  maxGap = 10,
  firstMin = 2,
  firstMax = 6,
}: {
  className?: string;
  /** Seconds between meteors (random in this range). */
  minGap?: number;
  maxGap?: number;
  /** Seconds before the first one. */
  firstMin?: number;
  firstMax?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sky = ref.current;
    if (!sky || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    let visible = false;
    let due = false;

    const launch = () => {
      // Only when the sky is actually showing (it may be display:none, e.g. the hero in light mode).
      if (!visible || document.hidden || sky.offsetParent === null) return false;
      const { width, height } = sky.getBoundingClientRect();
      if (width < 50 || height < 50) return false;

      const faint = Math.random() < 0.25;
      const fromLeft = Math.random() < 0.5;
      const angle = rand(14, 38); // degrees below horizontal
      const length = (faint ? rand(50, 90) : rand(110, 200)) * Math.min(1, width / 900 + 0.35);
      const distance = (faint ? rand(480, 700) : rand(760, 1150)) * Math.min(1, width / 900 + 0.35);
      const duration = faint ? rand(5000, 6500) : rand(6000, 10000);
      const x = fromLeft ? rand(0.05, 0.6) * width : rand(0.4, 0.95) * width;
      const y = rand(0.04, 0.45) * height;

      const meteor = document.createElement("span");
      meteor.className = "gh-meteor";
      meteor.style.left = `${x}px`;
      meteor.style.top = `${y}px`;
      meteor.style.width = `${length}px`;
      meteor.style.setProperty("--meteor-o", faint ? "0.55" : "1");
      // Head at the right end; mirror for meteors heading left.
      const rot = fromLeft ? angle : 180 - angle;
      sky.appendChild(meteor);
      const anim = meteor.animate(
        [
          { transform: `rotate(${rot}deg) translateX(0) scaleX(0.15)`, opacity: 0 },
          { transform: `rotate(${rot}deg) translateX(${distance * 0.25}px) scaleX(0.8)`, opacity: 1, offset: 0.25 },
          { transform: `rotate(${rot}deg) translateX(${distance * 0.7}px) scaleX(1)`, opacity: 0.9, offset: 0.7 },
          { transform: `rotate(${rot}deg) translateX(${distance}px) scaleX(0.5)`, opacity: 0 },
        ],
        { duration, easing: "cubic-bezier(0.25, 0.1, 0.35, 1)", fill: "forwards" },
      );
      anim.onfinish = () => meteor.remove();
      return true;
    };

    const schedule = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (launch()) {
          due = false;
          schedule(rand(minGap, maxGap) * 1000);
        } else {
          due = true; // fire soon after the sky comes back into view
        }
      }, delay);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && due) schedule(rand(1.5, 5) * 1000);
    });
    io.observe(sky);
    schedule(rand(firstMin, firstMax) * 1000);

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      sky.querySelectorAll(".gh-meteor").forEach((m) => m.remove());
    };
  }, [minGap, maxGap, firstMin, firstMax]);

  return <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} />;
}
