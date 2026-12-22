"use client";

import { useEffect, useRef } from "react";

/** Sets --lift from 0 to 1 as the section scrolls, so the plot can lift off the map. */
export function Lift({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;

    function update() {
      frame = 0;
      const { top, height } = element!.getBoundingClientRect();
      const room = (height - innerHeight) * 0.7;
      const lift = room > 0 ? Math.min(1, Math.max(0, -top / room)) : 0;
      element!.style.setProperty("--lift", lift.toFixed(4));
      element!.toggleAttribute("data-lifted", lift > 0.5);
    }
    function request() {
      frame ||= requestAnimationFrame(update);
    }

    update();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);

  return (
    <section className="lift" ref={track}>
      {children}
    </section>
  );
}
