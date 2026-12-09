import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Moving colour fields. Pure CSS, transform-only animation. */
export function Aurora({ soft = false, className = "" }: { soft?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`aurora ${soft ? "aurora-soft" : ""} ${className}`}>
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

/**
 * Splits a line into words that slide up one after another on page load.
 * Pass `accent` words (exact match) to render them in animated gradient italics.
 */
export function RiseWords({ text, accent = [], start = 0, step = 70 }: { text: string; accent?: string[]; start?: number; step?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => {
        const isAccent = accent.includes(w.replace(/[.,]/g, ""));
        return (
          <Fragment key={i}>
            <span className="word">
              <span style={{ "--d": `${start + i * step}ms` } as CSSProperties} className={isAccent ? "text-gradient pr-[0.08em] font-normal italic" : undefined}>
                {w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}

/** Small helper to set a reveal delay. */
export const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function GradientRing({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`arch relative overflow-hidden p-[3px] ${className}`}>
      <div className="ring-spin" aria-hidden="true" />
      <div className="arch relative h-full w-full overflow-hidden">{children}</div>
    </div>
  );
}
