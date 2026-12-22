"use client";

import { useEffect, useRef } from "react";

/** Two halves of one photograph that slide into line as the page scrolls. */
export function Meet({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;

    function update() {
      frame = 0;
      const { top, height } = element!.getBoundingClientRect();
      // They finish meeting before the section lets go, so the whole picture is seen.
      const progress = -top / ((height - innerHeight) * 0.75);
      element!.style.setProperty("--meet", Math.min(1, Math.max(0, progress)).toFixed(4));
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
    <section className="meet" ref={track}>
      <div className="meet-stage">{children}</div>
    </section>
  );
}
