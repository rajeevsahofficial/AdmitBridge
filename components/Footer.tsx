
import {
  FiArrowUpRight,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCompass,
  FiShield,
  FiCheckCircle,
  FiExternalLink,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site";

const footerNav = {
  explore: NAV,
  services: [
    { label: "Undergraduate admissions", href: "#programmes", number: "01" },
    { label: "Postgraduate admissions", href: "#programmes", number: "02" },
    { label: "Course selection guidance", href: "#why", number: "03" },
    { label: "College shortlisting", href: "#why", number: "04" },
    { label: "Admission counselling", href: "#contact", number: "05" },
  ],
  legal: [
    { label: "Terms of service", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};

const quickFacts = [
  "UG & PG admission guidance",
  "Personalised counselling",
  "Uttarakhand-focused assistance",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[#0B2925] text-[#F8F7F2]">
      <div className="wrap relative">

        {/* ───────── MAIN FOOTER CONTENT ───────── */}
        <section className="grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">

          {/* Brand / introduction */}
          <div className="lg:col-span-4">
            <Logo light />

            <p className="mt-7 max-w-sm text-[14px] leading-[1.9] text-white/55">
              {SITE.tagline} Personalised undergraduate and postgraduate
              admission guidance for students exploring colleges across
              Uttarakhand.
            </p>

            {/* Quick facts */}
            <div className="mt-8 space-y-3">
              {quickFacts.map((fact) => (
                <div key={fact} className="flex items-center gap-3">
                  <FiCheckCircle
                    size={14}
                    className="shrink-0 text-[#D99A36]"
                  />
                  <span className="text-[12px] font-medium text-white/65">
                    {fact}
                  </span>
                </div>
              ))}
            </div>

            {/* Social / brand connection */}
            <div className="mt-9">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                Stay connected
              </p>

              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Admit Bridge on WhatsApp"
                className="group inline-flex h-12 items-center gap-3 border border-white/15 px-4 text-sm font-semibold text-white/75 transition-all duration-300 hover:border-[#D99A36]/60 hover:bg-white/[0.04] hover:text-white"
              >
                <FaWhatsapp
                  size={18}
                  className="text-[#D99A36]"
                />
                Connect with us
                <FiArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D99A36]">
                01 / Discover
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                Explore
              </h3>
            </div>

            <nav aria-label="Footer explore">
              <ul className="space-y-4">
                {footerNav.explore.map((link, index) => (
                  <li key={`${link.label}-${index}`}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-colors hover:text-white"
                    >
                      <span>{link.label}</span>
                      <FiArrowUpRight
                        size={12}
                        className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D99A36]">
                02 / What we do
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                Our guidance
              </h3>
            </div>

            <nav aria-label="Footer services">
              <ul className="space-y-4">
                {footerNav.services.map((link) => (
                  <li key={link.number}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3 transition-colors hover:border-[#D99A36]/50"
                    >
                      <span className="text-[13px] text-white/55 transition-colors group-hover:text-white">
                        {link.label}
                      </span>
                      <span className="text-[10px] font-semibold tabular-nums text-white/25 transition-colors group-hover:text-[#D99A36]">
                        {link.number}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D99A36]">
                03 / Get in touch
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                Let&apos;s talk
              </h3>
            </div>

            <div className="space-y-3">
              <a
                href={SITE.phoneHref}
                className="group flex items-start gap-4 border border-white/10 p-4 transition-all duration-300 hover:border-[#D99A36]/40 hover:bg-white/[0.035]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-[#D99A36]">
                  <FiPhone size={15} />
                </span>

                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/35">
                    Call us
                  </span>
                  <span className="mt-1 block break-words text-[13px] font-medium text-white/75 group-hover:text-white">
                    {SITE.phone}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-start gap-4 border border-white/10 p-4 transition-all duration-300 hover:border-[#D99A36]/40 hover:bg-white/[0.035]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-[#D99A36]">
                  <FiMail size={15} />
                </span>

                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/35">
                    Email us
                  </span>
                  <span className="mt-1 block break-all text-[13px] font-medium text-white/75 group-hover:text-white">
                    {SITE.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 border border-white/10 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-[#D99A36]">
                  <FiMapPin size={15} />
                </span>

                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/35">
                    Our focus
                  </span>
                  <span className="mt-1 block text-[13px] font-medium leading-relaxed text-white/65">
                    Uttarakhand, India
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── SIGNATURE BRAND LINE ───────── */}
        <div className="relative flex items-center justify-between overflow-hidden border-t border-white/10 py-5">
                <p className="text-[12px] font-medium text-white/55">
              © {currentYear} {SITE.name}. All rights reserved.
            </p>
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/30">
            Your Future. Our Guidance.
          </span>

          <nav aria-label="Legal information">
            <ul className="flex flex-wrap gap-x-5 gap-y-3 sm:justify-end">
              {footerNav.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-[11px] text-white/40 transition-colors hover:text-white/80"
                  >
                    {link.label}
                    <FiExternalLink size={10} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

      </div>
    </footer>
  );
}
