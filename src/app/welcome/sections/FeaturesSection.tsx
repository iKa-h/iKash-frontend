import type { ReactNode } from "react";

const DEFAULT_CONNECT_HREF = "http://localhost:3001";

type FeatureSlide = {
  eyebrow: string;
  title: ReactNode;
  body: string;
  cta: string;
  image: string;
  alt: string;
  /** Description box left + media overlapping from the right */
  overlapMedia?: boolean;
  /** Description box right + media on the left */
  reverse?: boolean;
  /** Decorative vector layers behind/in front of the media (parallax depths) */
  polyBack: ReactNode;
  polyFront: ReactNode;
};

const SLIDES: FeatureSlide[] = [
  {
    eyebrow: "01 — Fiat Rail",
    title: (
      <>
        Safe Fiat-to-Crypto <span className="text-gradient-lime">Swaps</span>
      </>
    ),
    body:
      "Your funds stay locked in a trustless Escrow smart contract until the seller verifies payment. Zero custody. Zero risk.",
    cta: "Start Trustless Swap",
    image: "/images/feature-swap.png",
    alt: "Glossy currency swap with a cracked transition between crypto and fiat",
    overlapMedia: true,
    polyBack: (
      <svg
        className="feature-poly-back"
        data-parallax="polyBack"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="p1-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BCED09" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0D131F" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="p1-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#90D325" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#080C14" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polygon
          points="40,210 215,65 365,130 190,320"
          fill="url(#p1-a)"
          stroke="rgba(188,237,9,0.28)"
          strokeWidth="1"
        />
        <polygon
          points="215,65 485,40 555,215 365,130"
          fill="url(#p1-b)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <polygon
          points="190,320 365,130 555,215 470,415 245,455"
          fill="rgba(13,19,31,0.58)"
          stroke="rgba(188,237,9,0.20)"
          strokeWidth="1"
        />
        <polygon
          points="40,210 190,320 115,435 20,335"
          fill="rgba(188,237,9,0.06)"
          stroke="rgba(188,237,9,0.18)"
          strokeWidth="1"
        />
        <polyline
          points="40,210 215,65 555,215 470,415 115,435"
          stroke="rgba(188,237,9,0.16)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="215" cy="65" r="3" fill="#BCED09" opacity="0.75" />
        <circle cx="40" cy="210" r="2.5" fill="#BCED09" opacity="0.6" />
        <circle cx="555" cy="215" r="3" fill="#D8FF24" opacity="0.7" />
        <circle cx="245" cy="455" r="2.5" fill="#BCED09" opacity="0.5" />
      </svg>
    ),
    polyFront: (
      <svg
        className="feature-poly-front"
        data-parallax="polyFront"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="65,165 195,120 155,235"
          fill="rgba(188,237,9,0.10)"
          stroke="rgba(188,237,9,0.34)"
          strokeWidth="1"
        />
        <polygon
          points="395,295 530,245 480,385"
          fill="rgba(188,237,9,0.08)"
          stroke="rgba(216,255,36,0.28)"
          strokeWidth="1"
        />
        <line
          x1="65"
          y1="165"
          x2="295"
          y2="255"
          stroke="rgba(188,237,9,0.20)"
          strokeWidth="1"
        />
      </svg>
    ),
  },
  {
    eyebrow: "02 — Settlement",
    title: (
      <>
        Live in Minutes, <span className="text-gradient-lime">Not Days</span>
      </>
    ),
    body:
      "Verify your identity instantly with Didit and unlock global offer creation on the marketplace. Zero paperwork. Zero delays.",
    cta: "Verify with Didit",
    image: "/images/feature-speed.png",
    alt: "Glossy stopwatch with lock and check marks",
    reverse: true,
    polyBack: (
      <svg
        className="feature-poly-back"
        data-parallax="polyBack"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="p2-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BCED09" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#080C14" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <polygon
          points="110,60 350,25 535,135 410,305 160,265"
          fill="url(#p2-a)"
          stroke="rgba(188,237,9,0.26)"
          strokeWidth="1"
        />
        <polygon
          points="35,345 160,265 410,305 320,465 85,445"
          fill="rgba(13,19,31,0.62)"
          stroke="rgba(188,237,9,0.22)"
          strokeWidth="1"
        />
        <polygon
          points="410,305 535,135 580,340 460,445"
          fill="rgba(188,237,9,0.06)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <circle cx="350" cy="25" r="3" fill="#BCED09" opacity="0.7" />
        <circle cx="35" cy="345" r="3" fill="#D8FF24" opacity="0.75" />
        <circle cx="535" cy="135" r="2.5" fill="#BCED09" opacity="0.55" />
      </svg>
    ),
    polyFront: (
      <svg
        className="feature-poly-front"
        data-parallax="polyFront"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="85,320 230,275 180,395"
          fill="rgba(188,237,9,0.11)"
          stroke="rgba(188,237,9,0.34)"
          strokeWidth="1"
        />
        <polygon
          points="435,95 545,145 480,215"
          fill="rgba(188,237,9,0.07)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
        <line
          x1="85"
          y1="320"
          x2="310"
          y2="230"
          stroke="rgba(188,237,9,0.22)"
          strokeWidth="1"
        />
      </svg>
    ),
  },
  {
    eyebrow: "03 — Self Custody",
    title: (
      <>
        Your Keys, <span className="text-gradient-lime">Your Funds</span>
      </>
    ),
    body:
      "Link your own wallet to see XLM/USDC balances and send payments at Stellar’s lowest fees. Your private keys stay yours, we never have access.",
    cta: "Connect Stellar Wallet",
    image: "/images/feature-wallet.png",
    alt: "Glossy wallet with a coin and a secure digital ring",
    overlapMedia: true,
    polyBack: (
      <svg
        className="feature-poly-back"
        data-parallax="polyBack"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="p3-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BCED09" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#080C14" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <polygon
          points="30,250 185,75 415,50 555,205 465,425 190,445"
          fill="url(#p3-a)"
          stroke="rgba(188,237,9,0.24)"
          strokeWidth="1"
        />
        <polygon
          points="30,250 245,230 190,445"
          fill="rgba(13,19,31,0.55)"
          stroke="rgba(188,237,9,0.22)"
          strokeWidth="1"
        />
        <polygon
          points="245,230 415,50 555,205 465,425"
          fill="rgba(188,237,9,0.05)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <circle cx="30" cy="250" r="3" fill="#BCED09" opacity="0.8" />
        <circle cx="415" cy="50" r="3" fill="#D8FF24" opacity="0.7" />
        <circle cx="465" cy="425" r="2.5" fill="#BCED09" opacity="0.6" />
      </svg>
    ),
    polyFront: (
      <svg
        className="feature-poly-front"
        data-parallax="polyFront"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="45,220 170,155 140,295"
          fill="rgba(188,237,9,0.11)"
          stroke="rgba(188,237,9,0.34)"
          strokeWidth="1"
        />
        <polygon
          points="420,120 545,180 475,280"
          fill="rgba(188,237,9,0.08)"
          stroke="rgba(216,255,36,0.26)"
          strokeWidth="1"
        />
        <line
          x1="45"
          y1="220"
          x2="290"
          y2="250"
          stroke="rgba(188,237,9,0.22)"
          strokeWidth="1"
        />
      </svg>
    ),
  },
];

/**
 * 2. FEATURES — three scroll-driven slides, planet stays parked on the left.
 * Includes the layered parallax depths (eyebrow/title/body/cta/media/glow)
 * plus the animated vector polygon layers (polyBack/polyFront).
 */
export function FeaturesSection({
  connectHref = DEFAULT_CONNECT_HREF,
  onConnect,
}: {
  connectHref?: string;
  onConnect?: () => void;
}) {
  return (
    <section
      id="features"
      aria-label="iKash features"
      className="relative z-10"
      style={{ height: "400vh", marginTop: "-100vh" }}
    >
      <div id="features-sticky" className="sticky top-0 h-screen overflow-hidden">
        {SLIDES.map((slide, index) => (
          <article
            key={index}
            className="feature-slide"
            data-slide={index}
            style={{ opacity: 0 }}
          >
            <div className="feature-inner">
              <div className="feature-layout">
                <div className="feature-header">
                  <span className="feature-eyebrow" data-parallax="eyebrow">
                    {slide.eyebrow}
                  </span>
                  <h2 className="feature-title mt-3" data-parallax="title">
                    {slide.title}
                  </h2>
                </div>

                <div
                  className={`feature-stage-row${
                    slide.reverse ? " feature-stage-row--reverse" : ""
                  }`}
                >
                  <div className="feature-desc-wrap">
                    <div className="feature-desc-box" data-parallax="body">
                      <p className="feature-body">{slide.body}</p>
                    </div>
                    {onConnect ? (
                      <button
                        type="button"
                        onClick={onConnect}
                        className="feature-cta cursor-pointer"
                        data-parallax="cta"
                      >
                        <span>{slide.cta}</span>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </button>
                    ) : (
                      <a
                        href={connectHref}
                        target="_blank"
                        rel="noreferrer"
                        className="feature-cta"
                        data-parallax="cta"
                      >
                        <span>{slide.cta}</span>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    )}
                  </div>

                  <div
                    className={`feature-media${
                      slide.overlapMedia ? " feature-media--overlap-left" : ""
                    }`}
                    data-parallax="media"
                  >
                    <div className="feature-poly-stage">
                      {slide.polyBack}
                      <div className="feature-media-glow" data-parallax="glow" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      {slide.polyFront}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Vertical step dots */}
        <div
          className="feature-dots absolute right-5 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center sm:right-8"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          {SLIDES.map((_, index) => (
            <span
              key={index}
              className={`feature-dot${index === 0 ? " is-active" : ""}`}
              data-dot={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
