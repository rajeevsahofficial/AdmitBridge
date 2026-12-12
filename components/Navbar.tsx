"use client";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site";
import ConsultationModal from "./common/ConsultationModal";

const EASE_OUT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const EASE_IN_OUT = "ease-[cubic-bezier(0.76,0,0.24,1)]";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const sections = NAV.map((n) => n.href.replace("#", ""));
        for (const id of [...sections].reverse()) {
          const el = document.getElementById(id);
          if (el && window.scrollY >= el.offsetTop - 120) {
            setActiveSection(id);
            break;
          }
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Escape closes mobile menu (modal handles its own Escape internally)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !modalOpen) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  // Lock body scroll when mobile menu is open (modal manages its own lock)
  useEffect(() => {
    if (!modalOpen) {
      document.body.style.overflow = open ? "hidden" : "";
    }
    return () => {
      if (!modalOpen) document.body.style.overflow = "";
    };
  }, [open, modalOpen]);

  const openModal = () => {
    setOpen(false);   // close mobile menu first
    setModalOpen(true);
  };

  // staggered reveal helper for the mobile menu
  const stagger = (i: number) => ({ transitionDelay: open ? `${160 + i * 70}ms` : "0ms" });
  const ctaIndex = NAV.length;

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 w-full transition-all duration-500",
          scrolled || open
            ? "border-b border-forest/15 bg-paper/95 shadow-elevation-1 backdrop-blur-xl"
            : "border-b border-transparent bg-paper",
        ].join(" ")}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            aria-label="Admit Bridge home"
            className="relative z-10 transition-opacity duration-200 hover:opacity-80"
          >
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center md:flex">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => {
                const id = n.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className={[
                        "relative flex items-center px-4 py-2 text-[13px] font-semibold tracking-tight transition-all duration-250",
                        isActive ? "text-forest" : "text-ink/60 hover:text-forest",
                      ].join(" ")}
                    >
                      {isActive && (
                        <span className="mr-2 h-1 w-1 bg-forest" aria-hidden />
                      )}
                      {n.label}
                      <span
                        className={[
                          "absolute bottom-0 left-4 right-4 h-px bg-forest transition-all duration-300 ease-spring",
                          isActive ? "opacity-100" : "scale-x-0 opacity-0",
                        ].join(" ")}
                        style={{ transformOrigin: "left center" }}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Separator */}
            <div className="mx-6 h-5 w-px bg-forest/15" aria-hidden />

            {/* CTA — opens modal */}
            <button
              type="button"
              onClick={openModal}
              className="group relative flex items-center gap-2 overflow-hidden border border-forest bg-forest px-6 py-3 text-[13px] font-semibold text-paper transition-all duration-300 hover:bg-forest-700 hover:shadow-elevation-2"
            >
              <span>Book free consultation</span>
              <FiArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </button>
          </nav>

          {/* Mobile menu button: three bars morph into a cross */}
          <button
            type="button"
            className={[
              "relative z-10 flex h-10 w-10 items-center justify-center border transition-colors duration-300 active:scale-95 md:hidden",
              open ? "border-forest bg-forest" : "border-forest/20 bg-paper hover:border-forest/50",
            ].join(" ")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5" aria-hidden>
              <span
                className={[
                  "absolute left-0 top-0 h-0.5 w-5 transition-all duration-500",
                  EASE_OUT,
                  open ? "translate-y-[7px] rotate-45 bg-paper" : "bg-forest",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute right-0 top-[7px] h-0.5 transition-all duration-300",
                  EASE_OUT,
                  open ? "w-0 bg-paper opacity-0" : "w-3 bg-forest",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute bottom-0 left-0 h-0.5 w-5 transition-all duration-500",
                  EASE_OUT,
                  open ? "-translate-y-[7px] -rotate-45 bg-paper" : "bg-forest",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu: full-height forest sheet revealed with a clip-path wipe.
          Rendered outside <header> so the header's backdrop-blur cannot break position: fixed. */}
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={[
          "fixed inset-x-0 bottom-0 top-[72px] z-40 bg-forest text-paper transition-[clip-path,visibility] duration-[650ms] motion-reduce:transition-none md:hidden",
          EASE_IN_OUT,
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        ].join(" ")}
      >
        {/* backdrop texture */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "radial-gradient(#F8F7F2 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "linear-gradient(#000, transparent 70%)",
              WebkitMaskImage: "linear-gradient(#000, transparent 70%)",
            }}
          />
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 260" fill="none">
            <path d="M-60 260 C 40 -10, 360 -10, 460 260" stroke="#F8F7F2" strokeOpacity=".1" />
            <path
              d="M-20 260 C 60 50, 340 50, 420 260"
              pathLength={1}
              stroke="#D99A36"
              strokeWidth="1.5"
              style={{
                strokeDasharray: 1,
                strokeDashoffset: open ? 0 : 1,
                transition: "stroke-dashoffset 1600ms cubic-bezier(0.4,0,0.2,1) 300ms",
              }}
            />
          </svg>
        </div>

        <div className="relative h-full overflow-y-auto overscroll-contain">
          <div className="wrap flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-8">
            <p
              style={stagger(0)}
              className={[
                "flex items-center gap-3 text-xs font-medium text-paper/55 transition-all duration-700 motion-reduce:transition-none",
                EASE_OUT,
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              ].join(" ")}
            >
              <span className="h-px w-8 bg-gold" aria-hidden />
              Navigate
            </p>

            <ul className="mt-5 border-t border-paper/15">
              {NAV.map((n, i) => {
                const id = n.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li
                    key={n.href}
                    style={stagger(i + 1)}
                    className={[
                      "border-b border-paper/15 transition-opacity duration-500 motion-reduce:transition-none",
                      open ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  >
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-5 py-5 transition-colors duration-150 active:bg-paper/5"
                    >
                      <span
                        className={[
                          "w-6 text-xs font-semibold tabular-nums transition-colors duration-300",
                          isActive ? "text-gold" : "text-paper/40",
                        ].join(" ")}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={[
                          "block flex-1 overflow-hidden transition-colors duration-300",
                          isActive ? "text-paper" : "text-paper/80",
                        ].join(" ")}
                      >
                        <span
                          style={stagger(i + 1)}
                          className={[
                            "block text-[1.75rem] font-bold leading-[1.2] tracking-tight transition-transform duration-[800ms] motion-reduce:transition-none",
                            EASE_OUT,
                            open ? "translate-y-0" : "translate-y-full",
                          ].join(" ")}
                        >
                          {n.label}
                        </span>
                      </span>
                      <FiArrowUpRight
                        size={18}
                        className="shrink-0 text-paper/35 transition-all duration-300 group-active:-translate-y-0.5 group-active:translate-x-0.5 group-active:text-gold"
                        aria-hidden
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-10">
              <div
                style={stagger(ctaIndex + 1)}
                className={[
                  "transition-all duration-700 motion-reduce:transition-none",
                  EASE_OUT,
                  open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                ].join(" ")}
              >
                <button
                  type="button"
                  onClick={openModal}
                  className="group flex w-full items-center justify-between border border-gold bg-gold py-3 pl-6 pr-3 text-[15px] font-bold text-forest transition-transform duration-200 active:scale-[0.985]"
                >
                  Book free consultation
                  <span className="flex h-10 w-10 items-center justify-center bg-forest text-gold">
                    <FiArrowUpRight size={18} aria-hidden />
                  </span>
                </button>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a
                    href={SITE.phoneHref}
                    className="flex items-center justify-center gap-2.5 border border-paper/20 px-4 py-3.5 text-sm font-medium text-paper/90 transition-colors duration-150 active:bg-paper/10"
                  >
                    <FiPhone size={16} className="text-gold" aria-hidden /> Call us
                  </a>
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 border border-paper/20 px-4 py-3.5 text-sm font-medium text-paper/90 transition-colors duration-150 active:bg-paper/10"
                  >
                    <FaWhatsapp size={17} className="text-gold" aria-hidden /> WhatsApp
                  </a>
                </div>

                <p className="mt-6 flex items-center gap-3 text-[11px] font-medium text-paper/45">
                  <span className="h-px flex-1 bg-paper/15" aria-hidden />
                  {SITE.tagline}
                  <span className="h-px flex-1 bg-paper/15" aria-hidden />
                </p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Consultation modal — rendered outside header to avoid z-index stacking issues */}
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}