"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useDragControls, useReducedMotion, type MotionProps } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiPhone, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "success";
type Field = "name" | "phone" | "email" | "level";
type Errors = Partial<Record<Field, string>>;

const levels = [
  { v: "UG", d: "After Class 12" },
  { v: "PG", d: "After graduation" },
  { v: "Not sure", d: "Need advice" },
];
const slots = ["Morning", "Afternoon", "Evening"];
const points = ["Free first consultation", "A call back at the time you choose", "Honest advice on courses and colleges"];

const ERR = "#B3261E";
const label = "mb-2 block text-sm font-semibold text-forest";
const base = "w-full border bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink-mute transition-colors duration-150 focus:border-forest focus:outline-2 focus:outline-offset-0 focus:outline-forest";
const cls = (bad?: boolean) => `${base} ${bad ? "border-[#B3261E]" : "border-forest/30"}`;

export default function ConsultationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const controls = useDragControls();
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const wideRef = useRef(false);
  const [wide, setWide] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [who, setWho] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => { wideRef.current = mq.matches; setWide(mq.matches); };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // scroll lock, Escape, focus trap, focus restore
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      const list = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => (wideRef.current ? nameRef.current : panelRef.current)?.focus({ preventScroll: true }), 120);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      prev?.focus?.();
    };
  }, [open, onClose]);

  const reset = useCallback(() => { setStatus("idle"); setErrors({}); setServerError(""); setWho(""); }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const v = { name: get("name"), phone: get("phone").replace(/\D/g, ""), email: get("email"), level: get("level"), slot: get("slot"), message: get("message"), website: get("website") };

    const errs: Errors = {};
    if (v.name.length < 2) errs.name = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(v.phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    if (v.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) errs.email = "Enter a valid email address.";
    if (!v.level) errs.level = "Choose UG, PG, or Not sure.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      window.setTimeout(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], input[name="level"]')?.focus(), 0);
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, phone: `+91${v.phone}` }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "We could not send your request.");
      setWho(v.name.split(" ")[0]);
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please call or WhatsApp us.");
      setStatus("idle");
    }
  }

  const clear = (e: FormEvent<HTMLFormElement>) => {
    const n = (e.target as HTMLInputElement).name as Field;
    if (errors[n]) setErrors((p) => { const c = { ...p }; delete c[n]; return c; });
  };

  const rise = (i: number): MotionProps =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.18 + i * 0.06, duration: 0.4, ease: "easeOut" } };

  const panelMotion: MotionProps = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : wide
    ? { initial: { opacity: 0, y: 28, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 14, scale: 0.99 }, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } }
    : { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", damping: 34, stiffness: 340 } };

  return (
    <AnimatePresence onExitComplete={reset}>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-[#0C2B26]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            onClick={onClose} aria-hidden
          />

          <motion.div
            ref={panelRef}
            role="dialog" aria-modal="true" aria-labelledby="consult-title" aria-describedby="consult-desc" tabIndex={-1}
            className="relative z-10 flex max-h-[94dvh] w-full flex-col overflow-hidden border border-paper/10 bg-paper outline-none sm:max-w-xl md:max-w-4xl md:flex-row"
            {...panelMotion}
            drag={wide ? false : "y"} dragControls={controls} dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.7 }}
            onDragEnd={(_, info) => { if (info.offset.y > 110 || info.velocity.y > 600) onClose(); }}
          >
            {/* left: brand panel (header on mobile) */}
            <div className="relative shrink-0 overflow-hidden bg-forest px-6 pb-7 pt-10 text-paper sm:px-8 md:flex md:w-[40%] md:flex-col md:justify-between md:p-10">
              <div className="absolute inset-x-0 top-0 flex touch-none cursor-grab justify-center py-3 active:cursor-grabbing sm:hidden" onPointerDown={(e) => controls.start(e)} aria-hidden>
                <span className="h-1 w-10 bg-paper/40" />
              </div>
              <svg className="pointer-events-none absolute bottom-0 left-0 hidden w-full md:block" viewBox="0 0 400 260" fill="none" aria-hidden>
                <path d="M-60 260 C 40 -10, 360 -10, 460 260" stroke="#F8F7F2" strokeOpacity=".12" />
                <path d="M-20 260 C 60 50, 340 50, 420 260" pathLength={1} stroke="#D99A36" strokeWidth="1.5" className="draw-path" />
              </svg>

              <div className="relative">
                <motion.p {...rise(0)} className="flex items-center gap-3 text-sm font-medium text-gold"><span className="h-px w-8 bg-gold" aria-hidden />{SITE.tagline}</motion.p>
                <motion.h2 {...rise(1)} id="consult-title" className="mt-4 text-[1.7rem] font-extrabold leading-[1.1] tracking-tightest sm:text-3xl md:text-[2.1rem]" style={{ textWrap: "balance" }}>
                  Book your free consultation.
                </motion.h2>
                <motion.p {...rise(2)} id="consult-desc" className="mt-3 max-w-sm text-[15px] leading-relaxed text-paper/75">
                  Share a few details and we will call you back to plan your UG or PG admission.
                </motion.p>
                <ul className="mt-8 hidden space-y-3.5 md:block">
                  {points.map((p, i) => (
                    <motion.li key={p} {...rise(3 + i)} className="flex items-start gap-3 text-sm text-paper/90">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-gold text-gold"><FiCheck size={12} aria-hidden /></span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.div {...rise(6)} className="relative mt-10 hidden gap-5 text-sm md:flex md:flex-col md:gap-3">
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2.5 text-paper/85 transition-colors hover:text-gold"><FiPhone aria-hidden /> {SITE.phone}</a>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-paper/85 transition-colors hover:text-gold"><FaWhatsapp aria-hidden /> WhatsApp us</a>
              </motion.div>
            </div>

            {/* right: form / success */}
            <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 md:px-10 md:pb-10 md:pt-16">
              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                    className="flex min-h-[22rem] flex-col items-start justify-center" role="status">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden>
                      <circle cx="32" cy="32" r="29" stroke="#123F38" strokeWidth="2" pathLength={1} className="draw-path" />
                      <path d="M20 33l8 8 16-17" stroke="#D99A36" strokeWidth="3.5" pathLength={1} className="draw-path" style={{ animationDelay: ".7s" }} />
                    </svg>
                    <h3 className="mt-7 text-3xl font-extrabold tracking-tightest text-forest">Thank you{who ? `, ${who}` : ""}.</h3>
                    <p className="lead mt-3">We have your details and will call you back soon to plan your admission.</p>
                    <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                      <button type="button" onClick={onClose} className="inline-flex items-center justify-center border border-forest bg-forest px-7 py-3.5 text-[15px] font-semibold text-paper transition-colors hover:bg-paper hover:text-forest">Close</button>
                      <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-forest/40 px-7 py-3.5 text-[15px] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest/5"><FaWhatsapp aria-hidden size={18} /> Chat on WhatsApp</a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" ref={formRef} onSubmit={onSubmit} onChange={clear} noValidate
                    initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className={label}>Full name</label>
                        <input ref={nameRef} id="c-name" name="name" autoComplete="name" maxLength={80} placeholder="Your name" className={cls(!!errors.name)}
                          aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />
                        {errors.name && <p id="c-name-err" className="mt-1.5 text-[13px] font-medium" style={{ color: ERR }}>{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-phone" className={label}>Mobile number</label>
                        <div className="flex">
                          <span className="flex items-center border border-r-0 border-forest/30 bg-forest/5 px-3.5 text-[15px] font-medium text-forest" aria-hidden>+91</span>
                          <input id="c-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210"
                            onInput={(e) => { let d = e.currentTarget.value.replace(/\D/g, ""); if (d.length > 10 && d.startsWith("91")) d = d.slice(2); e.currentTarget.value = d.slice(0, 10); }}
                            className={cls(!!errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "c-phone-err" : undefined} />
                        </div>
                        {errors.phone && <p id="c-phone-err" className="mt-1.5 text-[13px] font-medium" style={{ color: ERR }}>{errors.phone}</p>}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="c-email" className={label}>Email <span className="font-normal text-ink-mute">(optional)</span></label>
                        <input id="c-email" name="email" type="email" autoComplete="email" maxLength={120} placeholder="you@example.com" className={cls(!!errors.email)}
                          aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-err" : undefined} />
                        {errors.email && <p id="c-email-err" className="mt-1.5 text-[13px] font-medium" style={{ color: ERR }}>{errors.email}</p>}
                      </div>

                      <fieldset className="sm:col-span-2" aria-describedby={errors.level ? "c-level-err" : undefined}>
                        <legend className={label}>I am looking for</legend>
                        <div className="grid grid-cols-3 gap-2.5">
                          {levels.map((l) => (
                            <label key={l.v} className="cursor-pointer">
                              <input type="radio" name="level" value={l.v} className="peer sr-only" />
                              <span className="block border border-forest/30 bg-white px-3 py-3 text-center transition-colors duration-150 hover:border-forest peer-checked:border-forest peer-checked:bg-forest peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest"
                                style={errors.level ? { borderColor: ERR } : undefined}>
                                <span className="block text-sm font-bold">{l.v}</span>
                                <span className="mt-0.5 block text-[11px] leading-tight opacity-70">{l.d}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                        {errors.level && <p id="c-level-err" role="alert" className="mt-1.5 text-[13px] font-medium" style={{ color: ERR }}>{errors.level}</p>}
                      </fieldset>

                      <fieldset className="sm:col-span-2">
                        <legend className={label}>Best time to call <span className="font-normal text-ink-mute">(optional)</span></legend>
                        <div className="flex flex-wrap gap-2.5">
                          {slots.map((s) => (
                            <label key={s} className="cursor-pointer">
                              <input type="radio" name="slot" value={s} className="peer sr-only" />
                              <span className="block border border-forest/30 bg-white px-4 py-2.5 text-sm font-medium transition-colors duration-150 hover:border-forest peer-checked:border-forest peer-checked:bg-forest peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest">{s}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div className="sm:col-span-2">
                        <label htmlFor="c-msg" className={label}>Course or question <span className="font-normal text-ink-mute">(optional)</span></label>
                        <textarea id="c-msg" name="message" rows={3} maxLength={1000} placeholder="For example: B.Tech in Computer Science, after Class 12 with 78%." className={`${cls()} resize-none`} />
                      </div>

                      <div className="hidden" aria-hidden>
                        <label htmlFor="c-web">Website</label>
                        <input id="c-web" name="website" tabIndex={-1} autoComplete="off" />
                      </div>
                    </div>

                    <div aria-live="polite">{serverError && <p className="mt-5 border border-[#B3261E] px-4 py-3 text-sm font-medium" style={{ color: ERR }}>{serverError}</p>}</div>

                    <div className="sticky bottom-0 -mx-6 -mb-6 mt-6 border-t border-forest/15 bg-paper px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:static sm:mx-0 sm:mb-0 sm:mt-8 sm:border-0 sm:bg-transparent sm:p-0">
                      <button type="submit" disabled={status === "sending"}
                        className="group inline-flex w-full items-center justify-center gap-3 border border-forest bg-forest px-8 py-4 text-[15px] font-semibold text-paper shadow-[5px_5px_0_#D99A36] transition-all duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_#D99A36] disabled:pointer-events-none disabled:opacity-70 sm:w-auto">
                        {status === "sending" ? (<><span className="h-4 w-4 animate-spin border-2 border-paper/30 border-t-paper" style={{ borderRadius: "50%" }} aria-hidden /> Sending</>) : (<>Request a call back <FiArrowUpRight size={17} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></>)}
                      </button>
                      <p className="mt-3 text-xs leading-relaxed text-ink/60">We only use your details to call you about admission guidance.</p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <button type="button" onClick={onClose} aria-label="Close consultation form"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center border border-paper/30 bg-forest/90 text-paper transition-colors hover:bg-paper hover:text-forest md:border-forest/25 md:bg-paper md:text-forest md:hover:bg-forest md:hover:text-paper">
              <FiX size={20} aria-hidden />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}