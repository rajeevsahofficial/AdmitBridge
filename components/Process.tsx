import { FiArrowRight } from "react-icons/fi";

const steps = [
  {
    index: "01",
    t: "Talk to us",
    d: "Book a free consultation. Share your marks, interests, preferred field, and budget. No forms, no pressure.",
    duration: "30 min call",
  },
  {
    index: "02",
    t: "Get a shortlist",
    d: "We recommend courses and colleges that fit your profile — with clear reasons for each recommendation.",
    duration: "Within 48 hrs",
  },
  {
    index: "03",
    t: "Apply with support",
    d: "We help with entrance exams, application forms, documents, and submission deadlines. Nothing slips.",
    duration: "Ongoing",
  },
  {
    index: "04",
    t: "Confirm your seat",
    d: "We guide you through counselling rounds, fee payment, and the final joining process.",
    duration: "Until you're in",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="section relative overflow-hidden border-b border-paper/10 bg-forest text-paper"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* Dot pattern on dark bg */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(248,247,242,0.5) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Large decorative arc */}
        <svg
          className="absolute -right-20 bottom-0 opacity-[0.04]"
          width="600"
          height="400"
          viewBox="0 0 600 400"
          fill="none"
        >
          <path d="M600 400 C600 180, 400 0, 0 0" stroke="#F8F7F2" strokeWidth="1" />
          <path d="M600 400 C600 220, 440 60, 80 0" stroke="#F8F7F2" strokeWidth="1" />
          <path d="M600 400 C600 260, 480 120, 160 0" stroke="#F8F7F2" strokeWidth="1" />
        </svg>
        {/* Top right corner marks */}
        <div className="absolute right-10 top-10 opacity-20">
          <div className="ml-auto h-px w-10 bg-paper" />
          <div className="ml-auto h-10 w-px bg-paper" />
        </div>
      </div>

      <div className="wrap relative">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-paper/40" aria-hidden />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-paper/50">
                How it works
              </span>
            </div>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tighter text-paper">
              From first call
              <br />
              to confirmed seat.
            </h2>
          </div>
          <div className="hidden lg:flex lg:flex-col lg:items-end lg:justify-end">
            <a
              href="#contact"
              className="group flex items-center gap-2 border border-paper/20 px-6 py-3 text-sm font-semibold text-paper/80 transition-all duration-300 hover:border-paper/50 hover:text-paper"
            >
              Start the process
              <FiArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </div>
        </div>

        {/* Steps */}
        <ol className="mt-20" role="list">
          {/* Desktop: horizontal connected layout */}
          <div className="hidden lg:block">
            {/* Connector track */}
            <div className="relative mb-0 flex items-stretch">
              {steps.map((s, i) => (
                <div key={s.t} className="relative flex flex-1 flex-col">
                  {/* Number + horizontal line connector */}
                  <div className="flex items-center">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-paper/20 bg-forest text-[13px] font-bold tabular-nums text-paper/60">
                      {s.index}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="relative h-px flex-1 bg-paper/15">
                        {/* Moving dot on line */}
                        <div
                          className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 bg-paper/30"
                          style={{ left: "30%" }}
                          aria-hidden
                        />
                      </div>
                    )}
                  </div>
                  {/* Content */}
                  <div className={["pt-8", i < steps.length - 1 ? "pr-10" : ""].join(" ")}>
                    {/* Duration badge */}
                    <span className="mb-4 inline-block border border-paper/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper/40">
                      {s.duration}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-paper">{s.t}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-paper/60">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical list */}
          <div className="space-y-0 lg:hidden">
            {steps.map((s, i) => (
              <li
                key={s.t}
                className={[
                  "relative flex gap-6 py-8",
                  i < steps.length - 1 ? "border-b border-paper/12" : "",
                ].join(" ")}
              >
                {/* Left column: index + vertical line */}
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-paper/20 text-[12px] font-bold tabular-nums text-paper/50">
                    {s.index}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mt-2 flex-1 w-px bg-paper/12" aria-hidden />
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 pb-2 pt-1">
                  <span className="mb-3 inline-block border border-paper/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-paper/40">
                    {s.duration}
                  </span>
                  <h3 className="text-lg font-bold text-paper">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-paper/60">{s.d}</p>
                </div>
              </li>
            ))}
          </div>
        </ol>

        {/* Bottom strip */}
        <div className="mt-20 flex flex-col items-start gap-6 border-t border-paper/12 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-paper/50">
            The whole process is free until you are ready to apply.
          </p>
          <a
            href="#contact"
            className="group flex items-center gap-2.5 bg-paper px-7 py-3.5 text-[14px] font-bold text-forest transition-all duration-300 hover:bg-paper-warm lg:hidden"
          >
            Start the process
            <FiArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </section>
  );
}
