/**
 * 5. ONE ASSET, EVERYWHERE — fixed copy in the open band between the top
 * globe and the bottom holographic USDC coin, plus the meteor canvas that
 * falls from the planet to the coin.
 * Scaffold: containers only; the coin WebGL, dissolve shader and meteor
 * timing are ported in the next step.
 */
export function CorridorsSection() {
  return (
    <section
      id="corridors"
      aria-label="One asset, Everywhere"
      className="relative z-10 w-full"
      style={{ height: "250vh" }}
    >
      <div id="corridors-sticky" className="sticky top-0 h-screen overflow-hidden">
        {/* Meteors: planet arc → coin, only once the globe is parked */}
        <canvas
          id="corridors-meteors-canvas"
          aria-hidden="true"
          className="corridors-meteors"
        />

        {/* Vertically centered lower in the open band (fade only) */}
        <div className="corridors-copy mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 md:grid-cols-2 md:gap-16 md:px-14">
          <div data-corridors-fade="left" style={{ opacity: 0 }}>
            <h2 className="text-left font-display text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-[54px]">
              One asset,
              <br className="hidden sm:inline" />{" "}
              <span className="text-gradient-lime">Everywhere</span>
            </h2>
          </div>
          <div data-corridors-fade="right" style={{ opacity: 0 }}>
            <p className="max-w-sm text-left text-sm leading-relaxed text-gray-300 md:ml-auto md:text-right sm:text-base">
              All escrows execute{" "}
              <span className="font-semibold text-white">100% in USDC</span> for
              predictable dollar settlement, with minimal{" "}
              <span className="font-mono text-[#BCED09]">XLM</span> protocol fees
              on Stellar.
            </p>
          </div>
        </div>

        {/* 3D holographic USDC coin, anchored low.
            Horizontal centering comes from the choreography's own
            `transform: translate3d(-50%, …)` (written every frame). Tailwind v4
            would apply `-translate-x-1/2` through the separate `translate`
            property and stack a second -50%, shifting the coin left. */}
        <div
          id="usdc-coin-container"
          className="absolute -bottom-6 left-1/2 z-10 flex h-[420px] w-[420px] cursor-grab items-center justify-center active:cursor-grabbing sm:h-[540px] sm:w-[540px]"
          style={{ opacity: 0 }}
        />
      </div>
    </section>
  );
}
