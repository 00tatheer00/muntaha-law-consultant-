import Link from "next/link";

/** Typographic wordmark with a small scales emblem. Works on light and dark backgrounds. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const word = tone === "light" ? "text-white" : "text-ink-900";
  const sub = tone === "light" ? "text-brand-300" : "text-brand-600";
  return (
    <Link href="/" aria-label="Muntaha Law Consultants — home" className={`group inline-flex items-center gap-3 ${className}`}>
      <span className={`relative grid h-11 w-11 place-items-center rounded-full border transition ${tone === "light" ? "border-brand-400/50 group-hover:border-brand-400" : "border-transparent bg-gradient-to-br from-brand-600 to-fuchsia-600 shadow-lg shadow-brand-500/30 group-hover:rotate-6"}`}>
        <svg viewBox="0 0 32 32" className={`h-6 w-6 ${tone === "light" ? "text-brand-300" : "text-white"}`} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
          <path d="M16 5v21M11 26h10M7 10h18M16 7.5 7 10M16 7.5 25 10" />
          <path d="M7 10 4 17a3 3 0 0 0 6 0L7 10ZM25 10l-3 7a3 3 0 0 0 6 0l-3-7Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.65rem] font-semibold italic tracking-tight ${word}`}>Muntaha</span>
        <span className={`mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.34em] ${sub}`}>Law Consultants</span>
      </span>
    </Link>
  );
}
