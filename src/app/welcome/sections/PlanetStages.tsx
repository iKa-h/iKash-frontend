import type { CSSProperties } from "react";

/**
 * Scroll room for the planet choreography:
 *  - PlanetTravelStage: soft hero → page seam with rising motes.
 *  - PlanetHorizonStage: empty stage where the globe curves into a bottom arc.
 * Both heights are choreography constants from the design.
 */

/** Deterministic motes so server and client render the same DOM. */
const SEAM_MOTES = [
  { left: "6%", size: 3, dur: 9, delay: 0, drift: 18, peak: 0.8, tint: "rgba(188, 237, 9, 0.9)" },
  { left: "14%", size: 2, dur: 11, delay: 1.4, drift: -12, peak: 0.55, tint: "rgba(216, 255, 36, 0.8)" },
  { left: "23%", size: 4, dur: 10, delay: 3.1, drift: 24, peak: 0.7, tint: "rgba(188, 237, 9, 0.75)" },
  { left: "31%", size: 2, dur: 12, delay: 0.6, drift: -20, peak: 0.5, tint: "rgba(255, 255, 255, 0.7)" },
  { left: "40%", size: 3, dur: 9.5, delay: 2.2, drift: 14, peak: 0.8, tint: "rgba(188, 237, 9, 0.85)" },
  { left: "48%", size: 2, dur: 13, delay: 4.4, drift: -16, peak: 0.45, tint: "rgba(216, 255, 36, 0.7)" },
  { left: "57%", size: 4, dur: 10.5, delay: 1.1, drift: 22, peak: 0.65, tint: "rgba(188, 237, 9, 0.8)" },
  { left: "65%", size: 2, dur: 11.5, delay: 3.6, drift: -14, peak: 0.5, tint: "rgba(255, 255, 255, 0.65)" },
  { left: "73%", size: 3, dur: 9.8, delay: 2.8, drift: 16, peak: 0.75, tint: "rgba(188, 237, 9, 0.85)" },
  { left: "82%", size: 2, dur: 12.4, delay: 0.4, drift: -18, peak: 0.55, tint: "rgba(216, 255, 36, 0.75)" },
  { left: "90%", size: 4, dur: 10.2, delay: 5.2, drift: 20, peak: 0.6, tint: "rgba(188, 237, 9, 0.7)" },
  { left: "96%", size: 2, dur: 12.8, delay: 2.5, drift: -10, peak: 0.45, tint: "rgba(255, 255, 255, 0.6)" },
];

export function PlanetTravelStage() {
  return (
    <div
      id="planet-stage"
      aria-hidden="true"
      className="pointer-events-none relative w-full"
      style={{ height: "228vh" }}
    >
      {/* Soft bridge from the hero image into the page's dark gray */}
      <div className="hero-seam">
        <div className="seam-particles" id="seam-particles">
          {SEAM_MOTES.map((mote, index) => (
            <span
              key={index}
              className="seam-particle"
              style={
                {
                  left: mote.left,
                  "--size": `${mote.size}px`,
                  "--dur": `${mote.dur}s`,
                  "--delay": `${mote.delay}s`,
                  "--drift": `${mote.drift}px`,
                  "--peak": mote.peak,
                  "--tint": mote.tint,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PlanetHorizonStage() {
  return (
    <div
      id="planet-horizon-stage"
      aria-hidden="true"
      className="pointer-events-none relative w-full"
      style={{ height: "177vh" }}
    />
  );
}
