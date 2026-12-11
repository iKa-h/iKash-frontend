type FlowStep = {
  num: string;
  tag: string;
  tagClassName: string;
  title: string;
  body: string;
  meta: string;
  metaClassName: string;
};

const STEPS: FlowStep[] = [
  {
    num: "01",
    tag: "Lock On-Chain",
    tagClassName:
      "bg-[#BCED09]/10 border-[#BCED09]/25 text-[#BCED09]",
    title: "Seller Funds Soroban",
    body:
      "USDC locks inside an immutable single-release smart contract on Stellar Soroban. Neither party nor iKash can unilaterally move funds.",
    meta: "Trustless Work · Single-Release Escrow",
    metaClassName: "text-[#BCED09]/80",
  },
  {
    num: "02",
    tag: "Direct Fiat",
    tagClassName: "bg-sky-500/10 border-sky-400/25 text-sky-400",
    title: "Buyer Pays via Local Rail",
    body:
      "The buyer pays using their preferred regional payment method and attaches the payment proof. iKash never holds, manages, or takes custody of either your fiat or your crypto.",
    meta: "Regional Payment Rails · Zero Custody",
    metaClassName: "text-sky-400/80",
  },
  {
    num: "03",
    tag: "Settled",
    tagClassName: "bg-emerald-500/10 border-emerald-400/25 text-emerald-400",
    title: "Single-Release Payout",
    body:
      "Once fiat settles, 100% of the escrowed USDC releases straight to the buyer’s self-custody Stellar wallet in seconds.",
    meta: "~5s Finality · Lowest Stellar Fees",
    metaClassName: "text-emerald-400/80",
  },
];

/**
 * 3. FLOW — full-width diagonal band of step cards, revealed only once the
 * planet has parked at the bottom of the screen.
 * Scaffold: static band; the assemble/deconstruct scroll driver comes next.
 */
export function FlowSection() {
  return (
    <section
      id="narrative"
      aria-label="Smart Escrow Flow"
      className="relative z-10 w-full"
      style={{ height: "260vh", marginTop: "-55vh" }}
    >
      <div
        id="narrative-sticky"
        className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-[12vh]"
      >
        <div
          id="flow-header"
          className="mx-auto mb-12 w-full px-6 text-center"
          style={{ opacity: 0 }}
        >
          <h2 className="text-3xl font-display font-extrabold tracking-tight sm:text-4xl lg:text-5xl lg:whitespace-nowrap">
            Three Steps.{" "}
            <span className="text-gradient-lime">Zero Trust Needed.</span>
          </h2>
        </div>

        <div className="flow-band">
          {STEPS.map((step, index) => (
            <article
              key={step.num}
              className="flow-card"
              data-flow-card={index}
              tabIndex={0}
              style={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flow-card-num">{step.num}</span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${step.tagClassName}`}
                >
                  {step.tag}
                </span>
              </div>
              <div className="mt-8">
                <h3 className="font-display text-2xl font-bold text-white">
                  {step.title}
                </h3>
                <div className="flow-card-reveal mt-3 space-y-2">
                  <p className="text-sm leading-relaxed text-gray-300">
                    {step.body}
                  </p>
                  <span
                    className={`inline-block font-mono text-[10px] uppercase tracking-widest ${step.metaClassName}`}
                  >
                    {step.meta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
