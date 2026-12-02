"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
const STEP_MS = 32;

// Text jumble: letters flicker through random glyphs and settle left to right.
// trigger "hover" plays when the surrounding link, button or [data-scramble-hover] row (or the text) is hovered; "view" plays once when it scrolls in.
export default function Scramble({
  text,
  trigger = "hover",
  className,
}: {
  text: string;
  trigger?: "hover" | "view";
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);
  const timer = useRef<number>(0);

  const play = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    let step = 0;
    const end = text.length + 8;
    timer.current = window.setInterval(() => {
      step++;
      setShown(
        [...text]
          .map((ch, i) => (ch === " " || i < step - 8 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (step >= end) {
        window.clearInterval(timer.current);
        setShown(text);
      }
    }, STEP_MS);
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (trigger === "hover") {
      const target = el.closest("a, button, [data-scramble-hover]") ?? el;
      target.addEventListener("mouseenter", play);
      return () => target.removeEventListener("mouseenter", play);
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        play();
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [play, trigger]);

  useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
