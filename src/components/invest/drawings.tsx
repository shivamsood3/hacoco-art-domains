import Image from "next/image";
import Link from "next/link";

import { places, type PlaceName } from "@/lib/invest-content";
import type { InvestorListing } from "@/lib/listings";
import { photos } from "@/lib/invest-photos";

/** A yellow boundary that draws itself around whatever it sits in. */
export function Outline() {
  return (
    <svg aria-hidden="true" className="outline">
      <rect height="100%" pathLength={1} width="100%" />
    </svg>
  );
}

// The boundary of the Baghpat land, in pixels of the aerial photograph.
// It starts and ends at the road.
const boundary =
  "475,642 522,630 614,444 584,437 622,349 655,361 729,206 1075,297 1520,417 1313,931 607,610 612,656 549,650 485,673";

export function Boundary() {
  return (
    <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1565 1005">
      <polyline pathLength={1} points={boundary} />
    </svg>
  );
}

export function AerialPlot({ sizes, priority }: { sizes: string; priority?: boolean }) {
  return (
    <div className="map">
      <Image alt={photos.aerial.alt} placeholder="blur" priority={priority} sizes={sizes} src={photos.aerial.image} />
      <Boundary />
    </div>
  );
}

const metres = { acres: 4046.856, "sq yd": 0.836127 };

/** The plot as a square of the right size, with something familiar beside it. */
export function ToScale({ plot }: { plot: NonNullable<InvestorListing["plot"]> }) {
  const side = Math.sqrt(plot.amount * metres[plot.unit]);
  const height = side * 1.28;
  const width = (height * 4) / 3;
  const left = (width - side) / 2;
  const top = (height - side) / 2;
  const land = plot.unit === "acres";
  const [w, h] = land ? [105, 68] : [4.4, 1.8];
  const x = left + side - w - side * 0.07;
  const y = top + side * 0.07;

  return (
    <figure className="scale">
      <div>
        <div>
          <svg
            aria-label={`${plot.amount} ${plot.unit} drawn as a square, with a ${land ? "football pitch" : "family car"} inside it at the same scale`}
            role="img"
            viewBox={`0 0 ${width} ${height}`}
          >
            <rect className="scale-plot" height={side} pathLength={1} strokeWidth={side * 0.013} width={side} x={left} y={top} />
            {land ? (
              <g className="scale-thing">
                <rect height={h} width={w} x={x} y={y} />
                <path d={`M${x + w / 2} ${y}v${h}`} />
                <circle cx={x + w / 2} cy={y + h / 2} r={9.15} />
                <path d={`M${x} ${y + 13.84}h16.5v40.32h-16.5M${x + w} ${y + 13.84}h-16.5v40.32h16.5`} />
              </g>
            ) : (
              <g className="scale-thing">
                <rect height={h} rx={0.5} width={w} x={x} y={y} />
                <path d={`M${x + 1.2} ${y + 0.25}q-.3 .65 0 1.3M${x + 3.5} ${y + 0.25}q.25 .65 0 1.3M${x + 1.2} ${y + 0.25}h2.3M${x + 1.2} ${y + 1.55}h2.3`} />
              </g>
            )}
          </svg>
          <span>
            <b>{plot.amount}</b> {plot.unit}
          </span>
        </div>
      </div>
      <figcaption>
        Drawn to scale with a {land ? "football pitch" : "family car"}. The square shows the size,
        not the shape.
      </figcaption>
    </figure>
  );
}

const box = { west: 112, east: 128, north: 214, south: 94 }; // km from Connaught Place

/** Places at their true direction and straight-line distance from Connaught Place. */
export function PlaceMap({ marked }: { marked: PlaceName[] }) {
  const { lat, lon } = places.Delhi;
  const width = box.west + box.east;
  const height = box.north + box.south;

  return (
    <figure className="places">
      <div style={{ aspectRatio: `${width} / ${height}` }}>
        <svg aria-hidden="true" viewBox={`${-box.west} ${-box.north} ${width} ${height}`}>
          {[50, 100, 150, 200].map((ring) => (
            <circle className="ring" key={ring} r={ring} />
          ))}
          {marked.map((name) => {
            const { x, y } = position(name);
            return <line key={name} pathLength={1} x1={0} x2={x} y1={0} y2={-y} />;
          })}
        </svg>
        <ul>
          {(Object.keys(places) as PlaceName[]).map((name) => {
            const { x, y } = position(name);
            const place = places[name];
            const label = (
              <>
                <b>{name}</b>
                {name === "Delhi" ? null : <small>{Math.round(Math.hypot(x, y))} km</small>}
              </>
            );
            return (
              <li
                data-marked={marked.includes(name) || undefined}
                data-side={x > 60 ? "left" : undefined}
                key={name}
                style={{
                  left: `${((x + box.west) / width) * 100}%`,
                  top: `${((box.north - y) / height) * 100}%`,
                }}
              >
                {"href" in place ? <Link href={place.href}>{label}</Link> : <span>{label}</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption>Straight-line distance from Connaught Place. Each ring is 50 km.</figcaption>
    </figure>
  );

  function position(name: PlaceName) {
    const place = places[name];
    return {
      x: (place.lon - lon) * 111.32 * Math.cos((lat * Math.PI) / 180),
      y: (place.lat - lat) * 110.9,
    };
  }
}
