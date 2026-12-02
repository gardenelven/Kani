import Glyph from "@/components/Glyph";

// Ported from the old website's Shell section: same layout and shells, text styled like the rest of the page.
export default function Shell() {
  return (
    <section
      id="shell"
      className="rise-in relative isolate h-[900px] w-full overflow-hidden bg-white text-black"
    >
      {/* Grid lines */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, transparent 52.8%, #f1f1f1 52.9%, transparent 53%),
            linear-gradient(to bottom, transparent 25%, #f1f1f1 25.1%, transparent 25.2%),
            linear-gradient(to bottom, transparent 50%, #f1f1f1 50.1%, transparent 50.2%),
            linear-gradient(to bottom, transparent 75%, #f1f1f1 75.1%, transparent 75.2%)
          `,
        }}
      />

      {/* Left text */}
      <div className="relative z-10 h-full w-[53%] px-5 py-11 md:px-10 max-md:w-[75%]">
        <p className="label text-black/50">05 / Shell</p>

        <h2 className="font-display mt-8 text-[clamp(32px,4.2vw,64px)] uppercase leading-[0.92]">
          Every machine is a shell.<Glyph kind="circle" char="S" />
          <br />
          K.A.N.I is the mind that moves in.
        </h2>

        <div className="absolute left-5 top-[52%] max-w-xl pr-5 text-lg leading-relaxed text-black/70 md:left-10">
          A drone, a robot arm, a warehouse, a piece of software. Each is a different body, with its own
          joints, senses and limits. K.A.N.I never rebuilds the body. It reshapes itself around what it
          finds, and learns to live inside it.
          <br />
          <br />
          The shell stays the same. The mind adapts.
        </div>
      </div>

      {/* Shell images */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Top shell */}
        <img
          src="/shell.png"
          alt=""
          aria-hidden="true"
          className="absolute -right-13.75 -top-27.5 h-auto w-67.5 object-contain max-md:-right-17.5 max-md:-top-17.5 max-md:w-47.5"
        />

        {/* Middle shell */}
        <img
          src="/shell.png"
          alt=""
          aria-hidden="true"
          className="absolute -right-22.5 top-[32%] h-auto w-77.5 object-contain max-md:-right-25 max-md:top-[36%] max-md:w-55"
        />

        {/* Bottom shell */}
        <img
          src="/shell.png"
          alt=""
          aria-hidden="true"
          className="absolute -right-15 top-[78%] h-auto w-62.5 object-contain max-md:-right-13.75 max-md:top-[80%] max-md:w-45"
        />
      </div>
    </section>
  );
}
