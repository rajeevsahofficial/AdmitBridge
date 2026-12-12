"use client";
import { useState, type FormEvent } from "react";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiArrowRight,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const contactItems = [
  {
    icon: FiPhone,
    label: "Phone",
    value: SITE.phone,
    href: SITE.phoneHref,
    sub: "Available Mon–Sat, 9am–7pm",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "Message us on WhatsApp",
    href: SITE.whatsappHref,
    external: true,
    sub: "Quickest way to reach us",
  },
  {
    icon: FiMail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    sub: "We reply within 24 hours",
  },
  {
    icon: FiMapPin,
    label: "Office",
    value: SITE.address,
    href: undefined,
    sub: "Walk-in welcome by appointment",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Could not send your enquiry.");
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call us."
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section relative overflow-hidden border-b border-forest/15">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 pattern-dots opacity-40" />
        <div
          className="absolute right-0 top-0 h-[500px] w-[500px] opacity-[0.03]"
          style={{
            background:
              "radial-gradient(ellipse at top right, #123F38 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="wrap relative">
        {/* Section header */}
        <div className="flex items-center gap-4">
          <div className="h-px w-8 bg-forest/40" aria-hidden />
          <span className="eyebrow">Get in touch</span>
        </div>

        <div className="mt-5 grid gap-20 lg:grid-cols-[1fr_1.5fr] lg:items-start">
          {/* Left: info */}
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tighter text-forest">
              Book your free
              <br />
              consultation.
            </h2>
            <p className="lead mt-6">
              Fill in the form and we will call you back within one business day.
              Or reach us directly through any of these channels.
            </p>

            {/* Contact cards */}
            <ul className="mt-10 space-y-3" role="list">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="group flex items-start gap-5 border border-forest/12 bg-paper p-5 transition-all duration-300 hover:border-forest/30 hover:bg-forest-50 hover:shadow-elevation-1">
                    {/* Icon box */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-forest/15 bg-forest-50 text-forest transition-all duration-300 group-hover:border-forest/40 group-hover:bg-forest group-hover:text-paper">
                      <Icon size={16} aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-ink/40">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[15px] font-semibold text-forest">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[12px] text-ink/50">{item.sub}</p>
                    </div>
                    {item.href && (
                      <FiArrowRight
                        size={14}
                        className="mt-1 shrink-0 text-forest/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-forest/60"
                        aria-hidden
                      />
                    )}
                  </div>
                );

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Trust note */}
            <div className="mt-8 flex items-start gap-3 border-l-2 border-forest/20 pl-5">
              <p className="text-[13px] leading-relaxed text-ink/50">
                Admit Bridge is an independent counselling service. We do not receive
                commissions from colleges and do not guarantee admission.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="relative">
            {/* Corner accents */}
            <div className="pointer-events-none absolute -left-px -top-px h-8 w-8 opacity-30" aria-hidden>
              <div className="h-px w-full bg-forest" />
              <div className="h-full w-px bg-forest" />
            </div>
            <div className="pointer-events-none absolute -bottom-px -right-px h-8 w-8 opacity-30" aria-hidden>
              <div className="absolute bottom-0 right-0 h-px w-full bg-forest" />
              <div className="absolute bottom-0 right-0 h-full w-px bg-forest" />
            </div>

            <form
              onSubmit={onSubmit}
              className="border border-forest/15 bg-paper p-8 shadow-elevation-2 sm:p-10"
              noValidate={false}
            >
              {/* Form header */}
              <div className="mb-8 border-b border-forest/10 pb-6">
                <h3 className="text-xl font-bold tracking-tight text-forest">
                  Request a callback
                </h3>
                <p className="mt-1.5 text-[14px] text-ink/55">
                  Takes under 2 minutes. We call back within one business day.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Full name */}
                <div>
                  <label htmlFor="name" className="input-label">
                    Full name <span className="text-forest/50">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Your name"
                    className="input-field"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="input-label">
                    Phone number <span className="text-forest/50">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="[0-9+\s\-]{10,15}"
                    title="Enter a valid phone number"
                    placeholder="+91 00000 00000"
                    className="input-field"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="input-label">
                    Email{" "}
                    <span className="text-[11px] font-normal text-ink/40">optional</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    placeholder="your@email.com"
                    className="input-field"
                  />
                </div>

                {/* Level */}
                <div>
                  <label htmlFor="level" className="input-label">
                    I am looking for <span className="text-forest/50">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="level"
                      name="level"
                      required
                      defaultValue=""
                      className="input-field appearance-none pr-10"
                    >
                      <option value="" disabled>
                        Select level
                      </option>
                      <option value="UG">Undergraduate (UG)</option>
                      <option value="PG">Postgraduate (PG)</option>
                      <option value="Not sure">Not sure yet</option>
                    </select>
                    {/* Custom chevron */}
                    <div
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/40"
                      aria-hidden
                    >
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="input-label">
                    Course or question{" "}
                    <span className="text-[11px] font-normal text-ink/40">optional</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="e.g. B.Tech Computer Science after Class 12 with 78% — looking for colleges under ₹2 lakh/year."
                    className="input-field resize-none"
                  />
                  <p className="mt-1.5 text-[11px] text-ink/40">
                    More detail helps us give you a more useful call back.
                  </p>
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden>
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="mt-8 flex flex-col gap-4 border-t border-forest/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-ink/40">
                  Your details are never shared with third parties.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative flex items-center justify-center gap-3 overflow-hidden border border-forest bg-forest px-8 py-4 text-[14px] font-semibold text-paper shadow-elevation-1 transition-all duration-300 hover:bg-forest-700 hover:shadow-elevation-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin border-2 border-paper/40 border-t-paper"
                        style={{ borderRadius: "50%" }}
                        aria-hidden
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      Request a call back
                      <FiArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </>
                  )}
                </button>
              </div>

              {/* Status messages */}
              <div aria-live="polite" className="mt-4 min-h-6">
                {status === "success" && (
                  <div className="flex items-start gap-3 border border-forest/20 bg-forest-50 px-4 py-3">
                    <FiCheck
                      size={15}
                      className="mt-0.5 shrink-0 text-forest"
                      aria-hidden
                    />
                    <p className="text-[14px] font-medium text-forest">
                      Thank you. We have your details and will call you back within one
                      business day.
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-start gap-3 border border-red-200 bg-red-50 px-4 py-3">
                    <FiAlertCircle
                      size={15}
                      className="mt-0.5 shrink-0 text-red-600"
                      aria-hidden
                    />
                    <p className="text-[14px] font-medium text-red-700">{error}</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
