"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Ported from the old website's Eye section: same grid, markers, layout and colour.
const points = [
  { n: "01", title: "Perceive", text: "Cameras, sensors and screens, folded into a single picture of the world.", left: "50%", top: "17.5%", max: "40%" },
  { n: "02", title: "Understand", text: "It reads what a scene means, not only what it shows.", left: "70.8%", top: "37.8%", max: "26%" },
  { n: "03", title: "Act", text: "Sight becomes motion: the next step, taken without being told.", left: "50%", top: "69%", max: "44%" },
];

export default function Eye() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  // Play the reveal once, when a third of the section is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="perception"
      data-shown={shown}
      className="rise-in relative min-h-svh w-full overflow-hidden bg-black text-white"
    >
      <style>{`
        .eye-wrap { position:absolute; left:-23%; top:30%; transform:translateY(-50%); width:78.5%; height:141%; }
        .eye-grid > * { position:absolute; background:rgba(255,255,255,.22); }
        .eye-v { width:1px; top:0; bottom:0; }
        .eye-h { height:1px; left:0; right:0; }
        .eye-marker { width:5px; height:5px; background:#ddd !important; transform:translate(-50%,-50%); }

        /* Reveal: lines draw, the iris focuses, the copy rises */
        .eye-img { opacity:0; transform:scale(1.12); filter:blur(10px);
          transition: opacity 1.4s ease, transform 2.4s cubic-bezier(.16,1,.3,1), filter 1.6s ease; }
        .eye-v { transform:scaleY(0); transform-origin:top; transition:transform 1.2s cubic-bezier(.65,0,.35,1) var(--d); }
        .eye-h { transform:scaleX(0); transform-origin:left; transition:transform 1.2s cubic-bezier(.65,0,.35,1) var(--d); }
        .eye-marker { opacity:0; transition:opacity .4s ease 1.1s; }
        .eye-rise { opacity:0; translate:0 18px;
          transition: opacity .9s ease var(--d), translate .9s cubic-bezier(.16,1,.3,1) var(--d); }

        [data-shown="true"] .eye-img { opacity:1; transform:none; filter:none; }
        [data-shown="true"] .eye-v, [data-shown="true"] .eye-h { transform:none; }
        [data-shown="true"] .eye-marker, [data-shown="true"] .eye-rise { opacity:1; translate:0 0; }

        @media (prefers-reduced-motion: reduce) {
          .eye-img, .eye-v, .eye-h, .eye-marker, .eye-rise { transition:none !important; }
        }
        @media (max-width: 768px) {
          .eye-wrap { left:0; width:100%; height:60%; top:45%; opacity:.35; }
          .eye-point { left:5.8% !important; max-width:85% !important; }
          .eye-title-label { top:5% !important; }
          .eye-title { top:8.5% !important; }
        }
      `}</style>

      <div className="eye-wrap">
        <Image
          src="/eye.png"
          alt="A human iris, magnified"
          fill
          sizes="80vw"
          className="eye-img object-contain object-left"
        />
      </div>

      {/* GRID */}
      <div className="eye-grid pointer-events-none absolute inset-0">
        {["5.8%", "50%", "70.8%"].map((l, i) => (
          <div key={l} className="eye-v" style={{ left: l, "--d": `${i * 0.12}s` } as React.CSSProperties} />
        ))}
        {["17.5%", "37.8%", "69%", "87%"].map((t, i) => (
          <div key={t} className="eye-h" style={{ top: t, "--d": `${0.2 + i * 0.12}s` } as React.CSSProperties} />
        ))}
        {points.map((p) => <div key={p.n} className="eye-marker" style={{ left: p.left, top: p.top }} />)}
      </div>

      {/* LABELS */}
      <p
        className="eye-title-label eye-rise label absolute text-white/60"
        style={{ left: "5.8%", top: "70%", paddingLeft: 12, "--d": "0.5s" } as React.CSSProperties}
      >
        02 / Perception
      </p>
      <h2
        className="eye-title eye-rise font-display absolute text-[clamp(28px,3.4vw,52px)] uppercase leading-[0.95]"
        style={{ left: "5.8%", top: "75%", paddingLeft: 12, "--d": "0.6s" } as React.CSSProperties}
      >
        The way
        <br />
        it sees
      </h2>

      {points.map((p, i) => (
        <div
          key={p.n}
          className="eye-point eye-rise absolute pl-3"
          style={{ left: p.left, top: p.top, maxWidth: p.max, "--d": `${0.8 + i * 0.2}s` } as React.CSSProperties}
        >
          <p className="font-display mt-2 text-xl text-white/50">{p.n}</p>
          <p className="mt-4 text-[clamp(13px,1.2vw,17px)] font-light leading-snug text-white/75">
            <span className="mr-2 bg-white px-1 text-black">{p.title}</span>
            {p.text}
          </p>
        </div>
      ))}
    </section>
  );
}
