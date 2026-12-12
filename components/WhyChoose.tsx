import { FiArrowUpRight, FiCheck, FiCompass } from "react-icons/fi";

const points = [
  {
    index: "01",
    t: "One-to-one counselling",
    d: "Every plan is built from your marks, interests, and goals — not a template. We sit with you, understand your situation, and work from there.",
    highlight: "Personalised, not automated.",
  },
  {
    index: "02",
    t: "Honest shortlisting",
    d: "We compare options on fit, fees, and eligibility. We say plainly when a college or course is not right for you — even if it means fewer options.",
    highlight: "No commissions. No bias.",
  },
  {
    index: "03",
    t: "Focused on Uttarakhand",
    d: "Local admission routes, specific timelines, and campus realities are our core. We know the landscape intimately.",
    highlight: "Deep local expertise.",
  },
  {
    index: "04",
    t: "Clear about costs",
    d: "Course fees, hidden charges, and our own service terms are explained upfront. You make decisions with full information.",
    highlight: "Full transparency.",
  },
];

const proofs = [
  "No hidden fees or surprise charges",
  "Independent — not tied to any college",
  "Free first consultation, always",
  "Local Uttarakhand expertise since day one",
];

export default function WhyChoose() {
  return (
    <section id="why" className="section relative overflow-hidden border-b border-forest/15">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute left-0 top-0 h-full w-1/2"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at -20% 50%, rgba(18,63,56,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="wrap relative">

        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.75fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-gold" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                The Admit Bridge difference
              </span>
            </div>

            <h2 className="mt-7 max-w-2xl text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.055em] text-forest">
              We guide.
              <span className="block font-medium text-forest/50">
                You decide.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2 lg:pl-8">
            <p className="max-w-lg text-[15px] leading-[1.9] text-ink/65 sm:text-base">
              Choosing a college is an important decision.
              We make the process easier through personal
              attention, honest information and structured
              admission guidance.
            </p>

            <div className="mt-6 flex items-start gap-3 border-l-2 border-gold pl-4">
              <FiCompass
                size={18}
                className="mt-0.5 shrink-0 text-forest"
              />

              <p className="text-[13px] font-semibold leading-relaxed text-forest">
                Our role is to help you make an informed choice,
                not make the decision for you.
              </p>
            </div>
          </div>
        </div>
        {/* Two-column layout: header + content */}
        <div className="grid gap-20 lg:grid-cols-[1fr_1.6fr]">
          {/* Left: sticky header */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            
            <p className="lead mt-6">
              No counsellor can promise a seat. We promise a better-prepared
              application and a clearer head.
            </p>

            {/* Proof list */}
            <ul className="mt-10 space-y-3">
              {proofs.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-forest text-paper">
                    <FiCheck size={11} strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[14px] font-medium text-ink/70">{p}</span>
                </li>
              ))}
            </ul>

            {/* Decorative geometry */}
            <div className="mt-14 hidden lg:block" aria-hidden>
              <div className="relative h-32 w-32 opacity-10">
                <div className="absolute inset-0 border border-forest" />
                <div className="absolute inset-4 border border-forest" />
                <div className="absolute inset-8 border border-forest" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-px w-full bg-forest" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-full w-px bg-forest" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: points */}
          <div>
            {points.map((p, i) => (
              <div
                key={p.t}
                className={[
                  "group relative",
                  i < points.length - 1 ? "border-b border-forest/12" : "",
                ].join(" ")}
              >
                {/* Left accent line that grows on hover */}
                <div
                  className="absolute left-0 top-0 h-0 w-[2px] bg-forest transition-all duration-500 ease-spring group-hover:h-full"
                  aria-hidden
                />
                <div className="py-10 pl-8 pr-2 transition-all duration-300 group-hover:bg-forest-50/50 group-hover:pl-10">
                  <div className="flex items-start gap-6">
                    {/* Index */}
                    <span className="mt-1 shrink-0 text-[11px] font-bold tabular-nums text-forest/25 transition-colors duration-300 group-hover:text-forest/50">
                      {p.index}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold tracking-tight text-forest sm:text-2xl">
                        {p.t}
                      </h3>
                      {/* Highlight chip */}
                      <div className="mt-3 inline-flex items-center gap-2 border border-forest/15 bg-forest-50 px-3 py-1">
                        <span className="h-1.5 w-1.5 bg-forest/40" aria-hidden />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-forest/60">
                          {p.highlight}
                        </span>
                      </div>
                      <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{p.d}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
                {/* Bottom CTA */}
        <div className="relative mt-10 overflow-hidden border border-forest/15 bg-[#F3F2EB] p-7 sm:p-9 lg:p-10">

          <div
            className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-forest/[0.08]"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-gold" />

                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/55">
                  Take the first step
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-[-0.04em] text-forest sm:text-3xl">
                Let&apos;s find the right path for you.
              </h3>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-4 border border-forest bg-forest px-7 py-4 text-[13px] font-semibold text-paper transition-all duration-300 hover:bg-transparent hover:text-forest"
            >
              Book free consultation

              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
