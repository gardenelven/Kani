// Inline typographic symbols (Locomotive style) that sit inside headlines and scale with the text (sized in em).
// Decorative only: hidden from screen readers.
type Props =
  | { kind: "diamond" | "circle" | "box"; char: string }
  | { kind: "stack"; top: string; bottom: string }
  | { kind: "flower" | "hook" | "rise" };

const frame = "relative mx-[0.08em] inline-grid place-items-center align-[0.02em] border-[0.035em] border-current";
const letter = "font-sans text-[0.28em] font-semibold leading-none";

export default function Glyph(props: Props) {
  const common = { "aria-hidden": true as const };
  switch (props.kind) {
    case "diamond":
      return (
        <span {...common} className="relative mx-[0.12em] inline-grid size-[0.72em] place-items-center align-[-0.02em]">
          <span className="absolute inset-[0.1em] rotate-45 border-[0.035em] border-current" />
          <span className={letter}>{props.char}</span>
        </span>
      );
    case "circle":
      return (
        <span {...common} className={`${frame} size-[0.72em] rounded-full`}>
          <span className={letter}>{props.char}</span>
        </span>
      );
    case "box":
      return (
        <span {...common} className={`${frame} h-[0.72em] w-[0.66em]`}>
          <span className={letter}>{props.char}</span>
        </span>
      );
    case "stack":
      return (
        <span {...common} className="mx-[0.1em] inline-flex flex-col align-[0.12em] font-sans text-[0.26em] font-semibold leading-[1.05]">
          <span>⇆ {props.top}</span>
          <span>→ {props.bottom}</span>
        </span>
      );
    case "flower":
      return (
        <svg {...common} viewBox="0 0 40 40" className="mx-[0.06em] inline size-[0.66em] align-[-0.02em]" fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="20" cy="10" r="8" /><circle cx="20" cy="30" r="8" /><circle cx="10" cy="20" r="8" /><circle cx="30" cy="20" r="8" />
        </svg>
      );
    case "hook":
      return (
        <svg {...common} viewBox="0 0 60 30" className="mx-[0.04em] inline h-[0.4em] w-[0.8em] align-[0.3em]" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M4 22 Q30 -6 56 22 M4 22 l2-9 M4 22 l9 1 M56 22 l-9 1 M56 22 l-2-9" />
        </svg>
      );
    case "rise":
      return (
        <svg {...common} viewBox="0 0 30 30" className="mx-[0.04em] inline size-[0.34em] align-[0.6em]" fill="none" stroke="currentColor" strokeWidth="2.6">
          <path d="M6 24 L24 6 M10 6 H24 V20" />
        </svg>
      );
  }
}
