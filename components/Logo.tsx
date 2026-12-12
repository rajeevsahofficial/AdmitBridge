export default function Logo({ light = false }: { light?: boolean }) {
  const primary = light ? "#F8F7F2" : "#123F38";
  const accent = light ? "rgba(248,247,242,0.5)" : "rgba(18,63,56,0.3)";

  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center">
        {/* Outer ring */}
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden className="absolute inset-0">
          <rect x="0.75" y="0.75" width="34.5" height="34.5" stroke={accent} strokeWidth="1.5" />
        </svg>
        {/* Bridge mark */}
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden>
          <path d="M1 14h20" stroke={primary} strokeWidth="1.75" strokeLinecap="square" />
          <path d="M4 14C5.1 7 16.9 7 18 14" stroke={primary} strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="round" />
          <line x1="11" y1="8" x2="11" y2="14" stroke={accent} strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="text-[15px] font-bold tracking-tight"
          style={{ color: primary, letterSpacing: "-0.02em" }}
        >
          Admit Bridge
        </span>
        <span
          className="mt-0.5 text-[9px] font-semibold uppercase tracking-widest"
          style={{ color: accent, letterSpacing: "0.14em" }}
        >
          Uttarakhand
        </span>
      </span>
    </span>
  );
}
