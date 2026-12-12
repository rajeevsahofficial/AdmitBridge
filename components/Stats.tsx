
"use client";

import { FaGraduationCap } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiMove,
  FiCheckCircle,
} from "react-icons/fi";

const stats = [
  {
    value: "UG",
    label: "Undergraduate",
    detail: "Admissions after Class 12",
  },
  {
    value: "PG",
    label: "Postgraduate",
    detail: "Advanced academic pathways",
  },
  {
    value: "01:01",
    label: "Personal Guidance",
    detail: "Counselling around your goals",
  },
  {
    value: "FREE",
    label: "First Consultation",
    detail: "Start with a conversation",
  },
];

const levels = [
  {
    number: "01",
    tag: "UNDERGRADUATE",
    title: "Start your academic journey.",
    description:
      "Explore undergraduate programmes, understand eligibility, compare suitable colleges and make a confident choice after Class 12.",
    courses: ["B.Sc.", "BBA", "BCA", "B.Pharma", "BPT", "B.Ed."],
    icon: FaGraduationCap,
    href: "#programmes",
  },
  {
    number: "02",
    tag: "POSTGRADUATE",
    title: "Take your ambitions further.",
    description:
      "Find the right postgraduate programme, explore specialisations and identify institutions that align with your academic and career goals.",
    courses: ["M.Sc.", "MBA", "MCA", "M.A.", "M.Com."],
    icon: FiBookOpen,
    href: "#programmes",
  },
];

export default function Stats() {
  return (
    <section
      aria-label="Admission pathways and highlights"
      className="relative overflow-hidden border-b border-forest/15 bg-paper"
    >
      <div className="wrap relative">

        {/* Section intro */}
        <div className="flex flex-col gap-4 pt-16 sm:pt-20 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                Your admission journey
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-[1.15] tracking-[-0.04em] text-forest sm:text-4xl lg:text-[42px]">
              The right guidance.
              <span className="block font-medium text-forest/55">
                At every academic step.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-ink/65 sm:text-[15px]">
            Every student&apos;s journey is different. Get guidance that
            considers your interests, academic background and future
            aspirations.
          </p>
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 border-y border-forest/15 sm:grid-cols-4">

          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`
                group relative flex min-h-[132px] flex-col justify-center
                px-4 py-7 transition-colors duration-300
                hover:bg-forest/[0.035]
                sm:px-6 sm:py-8
                ${i % 2 === 1 ? "border-l border-forest/10" : ""}
                ${i > 1 ? "border-t border-forest/10 sm:border-t-0" : ""}
                ${i > 0 ? "sm:border-l sm:border-forest/10" : ""}
              `}
            >
              <span className="absolute right-4 top-4 text-[10px] font-semibold tracking-widest text-forest/20">
                0{i + 1}
              </span>

              <p className="text-3xl font-bold tracking-[-0.055em] text-forest transition-transform duration-300 group-hover:-translate-y-1 sm:text-4xl">
                {s.value}
              </p>

              <p className="mt-2 text-[13px] font-semibold text-forest sm:text-sm">
                {s.label}
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-ink/55 sm:text-xs">
                {s.detail}
              </p>

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Programme introduction */}
        <div className="flex flex-col gap-3 py-12 sm:flex-row sm:items-end sm:justify-between sm:py-14">

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              Explore your options
            </p>

            <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-forest sm:text-3xl">
              Find your academic pathway.
            </h3>
          </div>

          <a
            href="#programmes"
            className="group inline-flex items-center gap-2 text-[13px] font-semibold text-forest transition-colors hover:text-gold"
          >
            View all programmes
            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* UG / PG Cards */}
        <div className="grid gap-5 pb-16 sm:grid-cols-2 sm:pb-20">

          {levels.map((l) => {
            const Icon = l.icon;

            return (
              <a
                key={l.number}
                href={l.href}
                className="group relative flex min-h-[330px] flex-col overflow-hidden border border-forest/15 bg-[#F5F3EB] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-forest/35 hover:shadow-[0_18px_45px_rgba(18,63,56,0.08)] sm:p-8 lg:p-10"
              >
                {/* Background decoration */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-forest/[0.07] transition-transform duration-700 group-hover:scale-110"
                  aria-hidden="true"
                />

                <div
                  className="pointer-events-none absolute -right-5 -top-5 h-40 w-40 rounded-full border border-forest/[0.07]"
                  aria-hidden="true"
                />

                {/* Top row */}
                <div className="relative flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.16em] text-forest/55">
                    {l.number} / ADMISSION PATHWAY
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center border border-forest/15 bg-paper text-forest transition-all duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Main content */}
                <div className="relative mt-9">
                  <span className="inline-flex border border-gold/50 bg-gold/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-forest">
                    {l.tag}
                  </span>

                  <h3 className="mt-5 max-w-sm text-2xl font-bold leading-[1.2] tracking-[-0.04em] text-forest sm:text-[28px]">
                    {l.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-[1.8] text-ink/65">
                    {l.description}
                  </p>
                </div>

                {/* Course tags */}
                <div className="relative mt-7 flex flex-wrap gap-2">
                  {l.courses.map((course) => (
                    <span
                      key={course}
                      className="border border-forest/15 bg-paper/70 px-3 py-1.5 text-[11px] font-medium text-forest/75 transition-colors duration-300 group-hover:border-forest/25"
                    >
                      {course}
                    </span>
                  ))}
                </div>

                {/* Bottom CTA */}
                <div className="relative mt-auto flex items-center justify-between border-t border-forest/15 pt-6 mt-8">
                  <span className="text-[13px] font-semibold text-forest">
                    Explore programmes
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center border border-forest/20 text-forest transition-all duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
                    <FiArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            );
          })}

        </div>
      </div>
    </section>
  );
}
