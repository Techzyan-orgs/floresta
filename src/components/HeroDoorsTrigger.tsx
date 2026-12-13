"use client";

import { useEffect, useRef } from "react";

/**
 * Opens the hero doors when the photo is actually on screen (styles/guest-house.css holds the door animation paused
 * until the figure has data-doors="open"). On laptops that is straight away; on phones, where the photo sits below
 * the copy, the doors wait until the visitor scrolls to them.
 */
export function HeroDoorsTrigger() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const figure = ref.current?.closest("figure");
    if (!figure) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        figure.dataset.doors = "open";
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(figure);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
