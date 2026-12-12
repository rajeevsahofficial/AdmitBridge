
"use client";

import { FaGraduationCap } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiMove,
} from "react-icons/fi";

const data = [
  {
    index: "01",
    title: "Undergraduate",
    abbr: "UG",
    level: "AFTER CLASS 12",
    description:
      "Build a strong foundation for your future. Discover undergraduate programmes that align with your interests, strengths and ambitions.",
    intro: "Your first step towards higher education.",
    icon: FaGraduationCap,
    routes: [
      {
        name: "Engineering & Technology",
        detail: "B.Tech · B.E. · Diploma",
      },
      {
        name: "Management & Commerce",
        detail: "BBA · B.Com · BMS",
      },
      {
        name: "Science & Computing",
        detail: "B.Sc · BCA · B.Sc CS",
      },
      {
        name: "Arts, Humanities & Law",
        detail: "BA · LLB · BFA",
      },
      {
        name: "Health & Allied Sciences",
        detail: "BPT · B.Pharma · B.Sc Nursing",
      },
    ],
  },
  {
    index: "02",
    title: "Postgraduate",
    abbr: "PG",
    level: "AFTER GRADUATION",
    description:
      "Take your academic journey further. Explore advanced qualifications and specialisations that support your professional goals.",
    intro: "Advance your knowledge and expertise.",
    icon: FiBookOpen,
    routes: [
      {
        name: "Engineering & Technology",
        detail: "M.Tech · M.E.",
      },
      {
        name: "Management & Business",
        detail: "MBA · PGDM",
      },
      {
        name: "Science, Arts & Commerce",
        detail: "M.Sc · M.A. · M.Com",
      },
      {
        name: "Computing & Applications",
        detail: "MCA · M.Sc IT · M.Sc CS",
      },
      {
        name: "Professional Programmes",
        detail: "LLM · MPH · M.Ed",
      },
    ],
  },
];

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="relative overflow-hidden border-b border-forest/15 bg-[#F8F7F2] py-20 sm:py-24 lg:py-28"
    >
      {/* Background details */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "radial-gradient(#123F38 0.8px, transparent 0.8px)",
          backgroundSize: "22px 22px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="wrap relative">

        {/* Section header */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-gold" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                Explore your possibilities
              </span>
            </div>

            <h2 className="mt-7 max-w-3xl text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.055em] text-forest">
              Your ambitions.
              <span className="block font-medium text-forest/50">
                Your academic pathway.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2 lg:pl-8">
            <p className="max-w-lg text-[15px] leading-[1.9] text-ink/65 sm:text-base">
              Whether you are beginning your higher education or
              advancing your qualifications, we help you explore
              suitable programmes and make informed admission
              decisions across Uttarakhand.
            </p>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-3 border-b border-forest/30 pb-2 text-[13px] font-semibold text-forest transition-colors hover:border-gold hover:text-gold"
            >
              Speak with an admission counsellor

              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Programme overview label */}
        <div className="mt-16 flex items-center justify-between border-y border-forest/15 py-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-forest/60 sm:text-[11px]">
            Admission pathways
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-ink/40 sm:text-[11px]">
            Uttarakhand · India
          </span>
        </div>

        {/* Programme panels */}
        <div className="mt-7 grid gap-6 lg:grid-cols-2">

          {data.map((p) => {
            const Icon = p.icon;

            return (
              <article
                key={p.abbr}
                className="group relative flex flex-col overflow-hidden border border-forest/15 bg-[#F3F2EB] transition-all duration-500 hover:-translate-y-1 hover:border-forest/35 hover:shadow-[0_20px_60px_rgba(18,63,56,0.08)]"
              >

                {/* Decorative background typography */}
                <div
                  className="pointer-events-none absolute -right-3 top-5 select-none text-[170px] font-black leading-none tracking-[-0.1em] text-forest/[0.035] transition-all duration-700 group-hover:text-forest/[0.065] sm:text-[210px]"
                  aria-hidden="true"
                >
                  {p.abbr}
                </div>

                {/* Top decorative line */}
                <div className="absolute left-0 top-0 h-[3px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />

                {/* Card header */}
                <div className="relative border-b border-forest/10 px-6 pb-8 pt-8 sm:px-9 sm:pb-10 sm:pt-10">

                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-bold tabular-nums tracking-widest text-gold">
                        {p.index}
                      </span>

                      <span className="h-px w-8 bg-forest/20" />

                      <span className="text-[10px] font-bold tracking-[0.15em] text-forest/55">
                        {p.level}
                      </span>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center border border-forest/15 bg-paper text-forest transition-all duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
                      <Icon size={23} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-gold">
                      {p.abbr} Admissions
                    </p>

                    <h3 className="mt-3 text-[clamp(2rem,3.5vw,2.7rem)] font-bold leading-tight tracking-[-0.05em] text-forest">
                      {p.title}
                    </h3>

                    <p className="mt-3 max-w-md text-[13px] font-medium text-forest/55">
                      {p.intro}
                    </p>

                    <p className="mt-5 max-w-md text-sm leading-[1.85] text-ink/65 sm:text-[15px]">
                      {p.description}
                    </p>
                  </div>
                </div>

                {/* Course category header */}
                <div className="relative flex items-center justify-between px-6 pb-2 pt-7 sm:px-9">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/50">
                    Explore disciplines
                  </span>

                  <span className="text-[10px] font-semibold text-forest/35">
                    0{p.routes.length} CATEGORIES
                  </span>
                </div>

                {/* Course rows */}
                <ul className="relative flex-1 px-6 sm:px-9">
                  {p.routes.map((r, i) => (
                    <li
                      key={r.name}
                      className="group/row border-b border-forest/10 last:border-b-0"
                    >
                      <div className="flex items-center justify-between gap-4 py-5 transition-all duration-300">

                        <div className="flex min-w-0 items-start gap-4">
                          <span className="mt-1 text-[10px] font-semibold tabular-nums text-forest/30 transition-colors group-hover/row:text-gold">
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          <div className="min-w-0">
                            <h4 className="text-[13px] font-semibold leading-snug text-forest transition-colors group-hover/row:text-gold sm:text-sm">
                              {r.name}
                            </h4>

                            <p className="mt-1.5 text-[11px] leading-relaxed text-ink/50 sm:text-xs">
                              {r.detail}
                            </p>
                          </div>
                        </div>

                        <FiArrowUpRight
                          size={16}
                          className="shrink-0 text-forest/25 transition-all duration-300 group-hover/row:-translate-y-1 group-hover/row:translate-x-1 group-hover/row:text-gold"
                          aria-hidden="true"
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Card footer */}
                <div className="relative mt-5 flex flex-col gap-4 border-t border-forest/15 bg-forest/[0.025] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">

                  <div className="flex items-center gap-2">
                    <FiCheckCircle
                      size={15}
                      className="text-gold"
                    />

                    <span className="text-[11px] font-medium text-forest/60">
                      Personalised admission guidance
                    </span>
                  </div>

                  <a
                    href="#contact"
                    className="group/cta inline-flex items-center justify-between gap-4 border border-forest bg-forest px-5 py-3 text-[12px] font-semibold text-paper transition-all duration-300 hover:bg-transparent hover:text-forest"
                  >
                    Enquire for {p.abbr}

                    <FiArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom information */}
        <div className="mt-12 flex flex-col gap-5 border-t border-forest/15 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-start gap-3">
            <FiMove
              size={16}
              className="mt-0.5 shrink-0 text-gold"
            />

            <p className="max-w-xl text-[12px] leading-relaxed text-ink/55">
              Course availability, eligibility and admission
              requirements vary by institution. Our counsellors
              help you explore relevant options.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-forest transition-colors hover:text-gold"
          >
            Find the right programme

            <FiArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
