const DEFAULT_CONNECT_HREF = "http://localhost:3001";

/**
 * 1. HERO — processor circuit background + left typography & CTA.
 * Copy and layout match the standalone design 1:1.
 */
export function HeroSection({
  connectHref = DEFAULT_CONNECT_HREF,
  onConnect,
}: {
  connectHref?: string;
  onConnect?: () => void;
}) {
  return (
    <section
      id="hero"
      aria-label="iKash hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#010308]"
    >
      {/* Processor circuit board background image */}
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="hero-bg-img"
          src="/hero-processor.png"
          alt="iKash Stellar Processor Hardware"
          className="h-full w-full object-cover object-center opacity-95"
        />
        {/* Left dark fade for crisp typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#010308] via-[#010308]/75 via-45% to-transparent" />
        {/* Top subtle vignette into navbar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#010308] via-[#010308]/55 to-transparent" />
        {/* Bottom deep dark fade blending seamlessly into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#010308] via-[#010308]/85 via-45% to-transparent" />
      </div>

      {/* Left typography & CTA */}
      <div className="pointer-events-none relative z-30 mx-auto w-full max-w-7xl px-6 pb-16 pt-20 md:px-12">
        <div className="flex max-w-[560px] flex-col items-start space-y-7 text-left">
          <h1 className="text-5xl font-display font-extrabold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-[68px]">
            The <span className="text-[#BCED09]">Trustless</span>
            <br />
            <span className="text-[#BCED09]">P2P</span> Marketplace
            <br />
            on <span className="text-[#BCED09]">Stellar</span>
          </h1>

          <p className="max-w-[495px] text-base font-normal leading-relaxed text-gray-300/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-lg">
            Buy and sell USDC with your local currency, securely. No
            intermediaries, backed by smart contracts (Escrow), and connected
            from your own Stellar wallet.
          </p>

          <div className="pointer-events-auto pt-2">
            {onConnect ? (
              <button
                type="button"
                onClick={onConnect}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#BCED09] px-8 py-4 text-base font-bold text-[#010308] shadow-[0_10px_30px_-5px_rgba(188,237,9,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#D2FF26] active:scale-95"
              >
                Connect Stellar Wallet
              </button>
            ) : (
              <a
                href={connectHref}
                className="inline-flex items-center justify-center rounded-xl bg-[#BCED09] px-8 py-4 text-base font-bold text-[#010308] shadow-[0_10px_30px_-5px_rgba(188,237,9,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#D2FF26] active:scale-95"
              >
                Connect Stellar Wallet
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 text-gray-500/80">
        <span className="font-mono text-[9px] uppercase tracking-widest">
          Scroll to explore
        </span>
        <div className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-0.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-[#BCED09]" />
        </div>
      </div>
    </section>
  );
}
