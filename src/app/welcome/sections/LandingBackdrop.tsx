/**
 * Fixed visual layers shared by the whole landing page:
 * starfield, holographic globe anchor and orbital particle overlay.
 *
 * Scaffold: the containers are in place, the WebGL planet + scroll
 * choreography are wired in the next migration step.
 */
export function LandingBackdrop() {
  return (
    <>
      {/* Cosmic stars canvas background */}
      <canvas
        id="stars-canvas"
        aria-hidden="true"
        className="landing-stars pointer-events-none fixed inset-0 z-0 opacity-45"
      />

      {/* Fixed planet stage: the globe detaches from the hero processor on scroll */}
      <div id="globe-anchor" aria-hidden="true" className="pointer-events-auto">
        <div
          id="globe-container"
          className="relative flex h-[520px] w-[520px] cursor-grab items-center justify-center active:cursor-grabbing"
        />
      </div>

      {/* Interactive orbital particles overlay around the holographic globe */}
      <canvas
        id="planet-particles-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[6] h-full w-full"
      />
    </>
  );
}
