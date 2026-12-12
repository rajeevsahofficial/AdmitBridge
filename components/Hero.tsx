
import {
  FiArrowUpRight,
  FiCompass,
  FiMapPin,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";
import { SITE } from "@/lib/site";

const proof = [
  {
    icon: FiCheckCircle,
    t: "Free first consultation",
    d: "Talk before you commit",
  },
  {
    icon: FiUsers,
    t: "UG and PG, one team",
    d: "Both stages covered",
  },
  {
    icon: FiMapPin,
    t: "Focused on Uttarakhand",
    d: "Local routes and campuses",
  },
  {
    icon: FiCompass,
    t: "Honest shortlisting",
    d: "Based on fit, not commission",
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative border-b border-forest/20"
    >
      <div className="relative overflow-hidden">

        {/* Background layers */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                "radial-gradient(#123F38 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 35%, #000 0%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 35%, #000 0%, transparent 75%)",
            }}
          />

          <svg
            className="absolute left-0 top-0 h-64 w-64 opacity-[0.07]"
            viewBox="0 0 256 256"
            fill="none"
          >
            {[0, 32, 64].map((o) => (
              <rect
                key={o}
                x={o}
                y={o}
                width="128"
                height="128"
                stroke="#123F38"
              />
            ))}
          </svg>

          {/* Crop marks */}
          {[
            "left-6 top-6",
            "right-6 top-6 rotate-90",
            "left-6 bottom-6 -rotate-90",
            "right-6 bottom-6 rotate-180",
          ].map((c) => (
            <div
              key={c}
              className={`absolute ${c} opacity-30`}
            >
              <div className="h-px w-10 bg-forest" />
              <div className="h-10 w-px bg-forest" />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="wrap relative flex flex-col items-center pb-16 pt-20 text-center sm:pb-20 sm:pt-28 lg:pt-32">

          {/* Tagline */}
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />

            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-forest sm:text-sm">
              {SITE.tagline}
            </p>

            <span className="h-px w-10 bg-gold" />
          </div>

          {/* Main Heading */}
          <h1 className="mt-7 max-w-5xl text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.045em] text-forest">
            <span className="block">
              Admission guidance
            </span>

            <span className="block">
              for UG &amp; PG courses
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base font-normal leading-[1.8] tracking-normal text-ink/70 sm:text-lg sm:leading-[1.75]">
            We help you choose the right course, shortlist
            colleges that fit your profile, handle applications,
            and guide you through every step of the admission
            journey.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row">

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 border border-forest bg-forest px-8 py-4 text-sm font-semibold tracking-wide text-paper shadow-[5px_5px_0_#D99A36] transition-all duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_#D99A36] sm:text-[15px]"
            >
              Book free consultation

              <FiArrowUpRight
                size={17}
                aria-hidden="true"
              />
            </a>

            <a
              href="#programmes"
              className="inline-flex items-center justify-center border border-forest/40 px-8 py-4 text-sm font-semibold tracking-wide text-forest transition-colors hover:border-forest hover:bg-forest/5 sm:text-[15px]"
            >
              View programmes
            </a>
          </div>

          {/* Trust / Proof Points */}
          <ul className="mt-14 grid w-full max-w-5xl grid-cols-2 border border-forest/20 bg-paper text-left sm:mt-16 lg:grid-cols-4">

            {proof.map(({ icon: Icon, t, d }, i) => (
              <li
                key={t}
                className={`
                  flex gap-3 p-4 sm:p-5
                  ${i % 2 === 1 ? "border-l border-forest/20" : ""}
                  ${i > 1 ? "border-t border-forest/20 lg:border-t-0" : ""}
                  ${i > 0 ? "lg:border-l" : ""}
                `}
              >
                <Icon
                  className="mt-0.5 shrink-0 text-gold"
                  size={19}
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  <p className="text-[13px] font-semibold leading-snug text-forest sm:text-sm">
                    {t}
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-ink/65">
                    {d}
                  </p>
                </div>
              </li>
            ))}

          </ul>
        </div>
      </div>
    </section>
  );
}
