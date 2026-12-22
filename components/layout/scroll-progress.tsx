"use client";

import { useEffect, useRef } from "react";

/**
 * Hairline reading-progress indicator along the top edge of the viewport.
 * CSS ties it to the scroll position where that is supported (see
 * `.scroll-progress` in styles/globals.css); elsewhere a scroll handler
 * updates it at most once per frame.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar || CSS.supports("animation-timeline", "scroll()")) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent-bright print:hidden"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
