type CleanSlide = {
  stubNum: string;
  stubLabel: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  open?: boolean;
};

const SLIDES: CleanSlide[] = [
  {
    stubNum: "01",
    stubLabel: "No Trading",
    eyebrow: "01 — 1:1 Settlement",
    title: "No Trading or Bets",
    body:
      "Zero orderbooks, leverage, or speculative schemes. Every swap is a direct 1:1 fiat-to-USDC exchange.",
    image: "/images/clean-trading.jpg",
    alt: "Financial charts representing zero speculation or trading",
    open: true,
  },
  {
    stubNum: "02",
    stubLabel: "Clean Ops",
    eyebrow: "02 — Auditable Ledger",
    title: "Clean Operations",
    body:
      "Your finances and bank statements stay uncluttered and traceable, matching each transfer to one Soroban escrow.",
    image: "/images/clean-operations.jpg",
    alt: "Organized financial paperwork representing clean operations",
  },
  {
    stubNum: "03",
    stubLabel: "Reality",
    eyebrow: "03 — On-Chain ↔ Fiat",
    title: "Bridge to Reality",
    body:
      "Simply an intermediary connecting Stellar liquidity with everyday local banking—never holding your funds.",
    image: "/images/clean-bridge.jpg",
    alt: "Digital circuit bridge connecting blockchain data to a city",
  },
];

/**
 * 4. CLEAN LIQUIDITY — left-docked polygon carousel (70vw) with a
 * wheel-driven top progress line.
 * Scaffold: header + tabs/slides markup; entry assembly, progress driver and
 * layered parallax are ported in the next step.
 */
export function CleanLiquiditySection() {
  return (
    <section
      id="p2p-monitor"
      aria-label="Clean Liquidity"
      className="relative z-10 w-full"
      style={{ height: "360vh" }}
    >
      <div
        id="p2p-monitor-sticky"
        className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
      >
        {/* Top-left title & 2-sentence summary */}
        <div className="mb-10 w-full space-y-3 pl-6 pr-6 md:pl-14 lg:max-w-[66vw]">
          <span
            className="inline-block font-mono text-xs uppercase tracking-widest text-[#BCED09]"
            data-clean-parallax="eyebrow"
            style={{ opacity: 0 }}
          >
            02 / Clean Finance
          </span>
          <h2
            className="text-3xl font-display font-extrabold tracking-tight text-white sm:text-5xl"
            data-clean-parallax="title"
            style={{ opacity: 0 }}
          >
            Clean Liquidity.{" "}
            <span className="text-gradient-lime">Zero Speculation.</span>
          </h2>
          <p
            className="max-w-3xl text-sm leading-relaxed text-gray-300 sm:text-base"
            data-clean-parallax="desc"
            style={{ opacity: 0 }}
          >
            iKash has no betting, speculation, or leveraged trading
            features—keeping your finances and statements clean. We act strictly
            as a transparent bridge between the Stellar blockchain and your
            real-world currency.
          </p>
        </div>

        {/* Left-docked polygon carousel */}
        <div className="clean-carousel" data-clean-parallax="carousel">
          {SLIDES.map((slide) => (
            <button
              key={slide.stubNum}
              type="button"
              className={`clean-slide${slide.open ? " is-open" : ""}`}
              data-clean-tab={Number(slide.stubNum) - 1}
              aria-expanded={slide.open ? "true" : "false"}
              style={{ opacity: 0 }}
            >
              <span className="clean-progress">
                <span
                  className="clean-progress-fill"
                  data-clean-progress={Number(slide.stubNum) - 1}
                />
              </span>

              <span className="clean-slide-stub">
                <span className="font-mono text-xs text-[#BCED09]">
                  {slide.stubNum}
                </span>
                <span className="font-display text-xs font-bold tracking-wide text-white">
                  {slide.stubLabel}
                </span>
              </span>

              <span className="clean-slide-content">
                <span className="clean-slide-copy space-y-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#BCED09]">
                    {slide.eyebrow}
                  </span>
                  <span className="font-display text-xl font-bold text-white sm:text-2xl">
                    {slide.title}
                  </span>
                  <span className="block text-xs leading-relaxed text-gray-300 sm:text-sm">
                    {slide.body}
                  </span>
                </span>
                <span className="clean-slide-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
