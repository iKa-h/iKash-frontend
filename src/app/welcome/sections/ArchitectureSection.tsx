type ArchStep = {
  title: string;
  meta: string;
  align: "left" | "right";
  offsetClassName: string;
};

const STEPS: ArchStep[] = [
  {
    title: "Fully on-chain contracts protect your funds during every transaction",
    meta: "— You stay in control at every step",
    align: "left",
    offsetClassName: "md:ml-[6%]",
  },
  {
    title: "Automatic transfers to any Stellar wallet once payment is confirmed",
    meta: "— No payment queues. Skip the headache of slow centralized platforms",
    align: "right",
    offsetClassName: "md:mr-[6%]",
  },
  {
    title: "Transparent, flat 1.3% protocol fee",
    meta: "— No hidden fees, no inflated spreads",
    align: "left",
    offsetClassName: "md:ml-[8%]",
  },
];

/**
 * 6. FLAWLESS ARCHITECTURE — title pinned at the top while a shooting star
 * travels a curved trajectory, lighting the three nodes and revealing their
 * messages one by one, then everything fades upward.
 * Scaffold: title + zig-zag nodes/copy only; the star canvas and the
 * trajectory driver are ported in the next step.
 */
export function ArchitectureSection() {
  return (
    <section
      id="comparison"
      aria-label="Flawless Architecture"
      className="relative z-10 w-full"
      style={{ height: "380vh" }}
    >
      <div id="arch-sticky" className="sticky top-0 h-screen overflow-hidden">
        {/* Star trajectory canvas */}
        <canvas
          id="arch-star-canvas"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        />

        {/* Fixed top title during the section scroll */}
        <div
          id="arch-title"
          className="pointer-events-none relative z-10 px-6 pt-24 text-center sm:pt-28"
          style={{ opacity: 0 }}
        >
          <h2 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Flawless <span className="text-gradient-lime">Architecture</span>
          </h2>
        </div>

        {/* Zig-zag nodes & messages */}
        <div
          id="arch-stage"
          className="relative z-10 mx-auto flex h-[calc(100vh-110px)] max-w-6xl flex-col justify-evenly px-6 py-6 md:px-12"
        >
          {STEPS.map((step, index) => (
            <div
              key={index}
              data-arch-step={index}
              className={`flex max-w-xl items-start gap-5 md:gap-7 ${
                step.align === "right"
                  ? "flex-row-reverse self-end text-left md:text-right"
                  : "self-start"
              } ${step.offsetClassName}`}
            >
              <div className="arch-node mt-2" data-arch-node={index} />
              <div className="arch-copy" data-arch-copy={index}>
                <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 font-mono text-sm text-[#BCED09] sm:text-base">
                  {step.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
