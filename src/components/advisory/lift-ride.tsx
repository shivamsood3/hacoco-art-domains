"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

export type LiftFloor = {
  slug: string;
  name: string;
  question: string;
  image: { src: StaticImageData; position: string };
};

type LiftRideProps = {
  /** Opening content, shown at the ground floor. */
  children: ReactNode;
  lobby: LiftFloor["image"];
  floors: LiftFloor[];
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * The home page lift. Each floor is ordinary page content, so it can be read,
 * linked to and tabbed through without the animation. Scroll position drives
 * the doors: open at a floor, closed between floors.
 */
export function LiftRide({ children, lobby, floors }: LiftRideProps) {
  const stops = useRef<HTMLDivElement>(null);
  const lift = useRef<HTMLDivElement>(null);
  const express = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const car = lift.current;
    const elements = Array.from(stops.current?.children ?? []);
    if (!car || elements.length === 0) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const box = car!.getBoundingClientRect();
      // Beside the text the floors line up with the top of the lift. On small
      // screens they line up with the bottom of the lift above them.
      const stacked = getComputedStyle(car!).getPropertyValue("--stacked").trim() === "1";
      const line = parseFloat(getComputedStyle(car!).top) + (stacked ? box.height : 0);

      let position = 0;
      elements.forEach((element, index) => {
        const { top, height } = element.getBoundingClientRect();
        if (top <= line + 1) position = index + clamp((line - top) / height, 0, 1);
      });
      position = clamp(position, 0, elements.length - 1);

      const nearest = Math.round(position);
      const offset = position - nearest;
      if (express.current !== null && Math.abs(position - express.current) < 0.02) {
        express.current = null;
      }
      const passing = express.current !== null && nearest !== express.current;
      const open = still.matches ? 1 : passing ? 0 : clamp((0.38 - Math.abs(offset)) / 0.2, 0, 1);

      car!.style.setProperty("--open", open.toFixed(3));
      car!.style.setProperty("--travel", still.matches ? "0" : offset.toFixed(3));
      setCurrent(nearest);
      if (position > 0) setStarted(true);
    }

    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    const stopExpress = () => {
      express.current = null;
    };

    update();
    // Fetch the other floors once the first screen has settled.
    const preload = setTimeout(() => setStarted(true), 2500);
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    addEventListener("wheel", stopExpress, { passive: true });
    addEventListener("touchstart", stopExpress, { passive: true });
    return () => {
      clearTimeout(preload);
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      removeEventListener("wheel", stopExpress);
      removeEventListener("touchstart", stopExpress);
    };
  }, []);

  function goTo(event: MouseEvent<HTMLAnchorElement>, index: number) {
    const target = stops.current?.children[index];
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (index !== current) express.current = index;
    setStarted(true);
    target.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }

  const views = [lobby, ...floors.map((floor) => floor.image)];

  return (
    <section className="ride">
      <div className="ride-stops" ref={stops}>
        <div className="stop stop--lobby" id="lobby">
          {children}
        </div>
        {floors.map((floor, index) => (
          <div className="stop" id={`floor-${index + 1}`} key={floor.slug}>
            <span aria-hidden="true" className="stop-number">
              {index + 1}
            </span>
            <h2>{floor.question}</h2>
            <Link className="tap" href={`/hotel-advisory/${floor.slug}`}>
              {floor.name}
            </Link>
          </div>
        ))}
      </div>

      <div className="lift" ref={lift}>
        <p aria-hidden="true" className="lift-sign">
          <b>{current || "G"}</b>
          {current ? floors[current - 1].name : "Lobby"}
        </p>
        <div aria-hidden="true" className="doorway">
          {views.map((view, index) =>
            index === 0 || started ? (
              <Image
                alt=""
                className={index === current ? "view view--here" : "view"}
                key={index}
                loading={index === 0 ? undefined : "eager"}
                priority={index === 0}
                placeholder="blur"
                quality={65}
                sizes="(max-width: 800px) 100vw, 46vw"
                src={view.src}
                style={{ objectPosition: view.position }}
              />
            ) : null,
          )}
          <span className="door" />
          <span className="door door--right" />
        </div>
        <nav aria-label="Lift floors" className="lift-panel">
          {views.map((_, index) => (
            <a
              aria-current={index === current ? "true" : undefined}
              aria-label={index ? `${index}, ${floors[index - 1].name}` : "G, Lobby"}
              href={index ? `#floor-${index}` : "#lobby"}
              key={index}
              onClick={(event) => goTo(event, index)}
            >
              {index || "G"}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
