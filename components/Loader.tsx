"use client";

import { useEffect, useState } from "react";

// Loading screen: words flash in and away, a counter runs to 100,
// then the text slides out and the black panel lifts to reveal the page.
const WORDS = ["Kinetic", "Adaptive", "Neural", "Interface", "Perceive", "Learn", "Move", "Adapt", "K.A.N.I"];
const RUN_MS = 2000; // words + counter
const LEAVE_MS = 1000; // text out, then panel up

export default function Loader() {
  const [word, setWord] = useState(0);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"run" | "leave" | "done">("run");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";

    const wordTimer = window.setInterval(
      () => setWord((w) => Math.min(w + 1, WORDS.length - 1)),
      RUN_MS / WORDS.length
    );

    const start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / RUN_MS, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100)); // eases out, so it slows near 100
      if (t < 1) raf = requestAnimationFrame(tick);
    });

    const leave = window.setTimeout(() => setPhase("leave"), RUN_MS + 150);
    const done = window.setTimeout(() => {
      setPhase("done");
      root.style.overflow = "";
    }, RUN_MS + 150 + LEAVE_MS);

    return () => {
      window.clearInterval(wordTimer);
      cancelAnimationFrame(raf);
      window.clearTimeout(leave);
      window.clearTimeout(done);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-phase={phase}
      aria-hidden="true"
      className="kani-loader fixed inset-0 z-[100] flex flex-col justify-between bg-black px-5 py-6 text-white md:px-10"
    >
      <style>{`
        .kani-loader { transition: transform .7s cubic-bezier(.76,0,.24,1) .3s; }
        .kani-loader[data-phase="leave"] { transform: translateY(-100%); }
        .kani-loader .out { transition: transform .45s cubic-bezier(.76,0,.24,1), opacity .45s ease; }
        .kani-loader[data-phase="leave"] .out { transform: translateY(-120%); opacity: 0; }
        .kani-word { display:inline-block; animation: kani-word-in .22s cubic-bezier(.16,1,.3,1) both; }
        @keyframes kani-word-in { from { transform: translateY(100%); opacity: 0 } to { transform: none; opacity: 1 } }
        /* Failsafe: never block the page if the script does not run */
        .kani-loader { animation: kani-failsafe 0s linear 5s forwards; }
        @keyframes kani-failsafe { to { visibility: hidden; } }
      `}</style>

      <div className="label flex justify-between overflow-hidden text-white/50">
        <span className="out">Kinetic Adaptive Neural Interface</span>
        <span className="out">Loading</span>
      </div>

      <div className="overflow-hidden">
        <p className="out font-display text-[clamp(56px,14vw,240px)] font-light uppercase leading-[0.9]">
          <span key={word} className="kani-word">
            {WORDS[word]}
          </span>
        </p>
      </div>

      <div className="flex items-end justify-between overflow-hidden border-t border-white/20 pt-5">
        <span className="out label text-white/50">One brain. Any body.</span>
        <span className="out font-display text-[clamp(40px,6vw,96px)] font-light leading-none tabular-nums">
          {String(count).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}
