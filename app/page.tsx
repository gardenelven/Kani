import Eye from "@/components/Eye";
import Shell from "@/components/Shell";
import DitherVeil from "@/components/DitherVeil";
import Scramble from "@/components/Scramble";
import Process from "@/components/Process";
import Starling from "@/components/Starling";
import Contact from "@/components/Contact";
import Glyph from "@/components/Glyph";

const capabilities = [
  ["Perceive", "Cameras, sensors and screens, read as one continuous stream of the world."],
  ["Inhabit", "Learns whatever body it is handed, wheels or arms, rotors or code, without a rewrite."],
  ["Move", "Intent made physical: balance, reach, grip and travel."],
  ["Act", "Plans and carries out the work alone, from a single step to an entire job."],
  ["Adapt", "Keeps learning as the world shifts around it, on screen and off."],
];

const acronym = [
  ["Kinetic", "Intelligence that moves. Made to act in the world, not merely to comment on it."],
  ["Adaptive", "One mind that takes the shape of every body, and every place, it meets."],
  ["Neural", "A learned brain, not a script. It understands, decides, and improves with use."],
  ["Interface", "The seam between mind and machine. Connect it, and the machine comes to life."],
];

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section id="top" className="relative isolate z-0 flex min-h-svh flex-col px-5 py-6 md:px-10">
        {/* Dither head behind the hero text, taller than the hero so the head reads bigger; the neck overflows
            into the next section (Vision sits above it with a transparent background). The text lets the pointer through. */}
        <div className="absolute inset-x-0 -top-[6%] -z-10 h-[130%]">
          <DitherVeil
            src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1800&auto=format&fit=crop"
            fit="contain"
            pattern="floyd"
            pixelSize={2}
            inkColor="#ffffff"
            paperColor="#6b21d1"
            rimColor="#c8f000"
            rim={0.3}
            revealRadius={240}
            softness={0.6}
            linger={1}
          />
        </div>
        {/* Hairline rails */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[calc(17%+2.5rem)] hidden w-px bg-black/15 md:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[calc(17%+2.5rem)] hidden w-px bg-black/15 md:block" />

        <header className="label pointer-events-none flex items-center justify-between border-b border-black/15 pb-5">
          <span className="font-display text-base tracking-[0.3em]">K.A.N.I</span>
          <nav className="pointer-events-auto hidden gap-8 md:flex">
            <a href="#vision" className="hover:underline"><Scramble text="Vision" /></a>
            <a href="#perception" className="hover:underline"><Scramble text="Perception" /></a>
            <a href="#capabilities" className="hover:underline"><Scramble text="Capabilities" /></a>
            <a href="#contact" className="hover:underline"><Scramble text="Contact" /></a>
          </nav>
        </header>

        <div className="pointer-events-none mt-auto pt-10">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="label text-black/50">[ Kinetic Adaptive Neural Interface ]</p>
            <div className="hidden text-right md:block">
              <p className="label mb-2">[ Move your mouse to wake it · Click to pulse ]</p>
              <p className="label">One brain <Glyph kind="flower" /> Any body</p>
            </div>
          </div>
          <h1 className="font-display text-[clamp(64px,15vw,250px)] font-light uppercase leading-[0.8] tracking-[-0.02em]">
            K.A.N.I
          </h1>
        </div>

        <div className="pointer-events-none mt-6 grid gap-6 border-t border-black/15 pt-5 md:grid-cols-3">
          {/* Phone keeps the tagline here; on desktop it sits beside the label above K.A.N.I */}
          <p className="label md:hidden">One brain <Glyph kind="flower" /> Any body</p>
          <p className="max-w-sm justify-self-start text-sm leading-relaxed text-black/70 max-md:bg-white/90 max-md:px-2 max-md:py-1">
            A general intelligence for the digital and the physical. Hand it a machine, and the machine
            inherits a mind.
          </p>
          <a href="#vision" className="label pointer-events-auto inline-flex items-start gap-3 justify-self-start md:col-start-3 md:justify-self-end">
            <Scramble text="Scroll" />
            {/* Bouncing line in place of the arrow */}
            <span aria-hidden="true" className="scroll-line relative block h-6 w-px bg-black after:absolute after:-bottom-px after:left-1/2 after:size-[5px] after:-translate-x-1/2 after:rotate-45 after:border-b after:border-r after:border-black" />
          </a>
        </div>
      </section>

      {/* VISION */}
      <section id="vision" className="relative z-10 grid gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-40">
        <p className="label text-black/50 md:col-span-3">01 / Vision</p>
        <div className="md:col-span-9">
          <h2 className="font-display text-[clamp(44px,8vw,128px)] uppercase leading-[0.92]">
            One mind,<Glyph kind="rise" />
            <br />
            every machine.
          </h2>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-black/70">
            Robots, vehicles, devices, software. Today each one is born with a brain of its own, built from
            nothing and good for nothing else. K.A.N.I is a single intelligence that can enter any of them,
            learn the shape of its new body, and run it unaided.
          </p>
        </div>
      </section>

      {/* PERCEPTION: the eye */}
      <Eye />

      {/* INSTINCT: starling x-ray */}
      <Starling />

      {/* CAPABILITIES */}
      <section id="capabilities" className="grid gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <p className="label mb-6 text-black/50">04 / Capabilities</p>
          <h2 className="font-display text-[clamp(40px,4.6vw,72px)] uppercase leading-[0.9]">
            <Scramble text="Capabilities" />
            <Glyph kind="stack" top="05" bottom="Faculties" />
          </h2>
        </div>
        <ol className="md:col-span-7">
          {capabilities.map(([title, text], i) => (
            <li key={title} data-scramble-hover className="grid cursor-default grid-cols-[3rem_1fr] gap-4 border-t border-black py-7 md:grid-cols-[4rem_14rem_1fr]">
              <Scramble text={`0${i + 1}`} className="label pt-2" />
              <h3 className="font-display text-3xl uppercase md:text-4xl"><Scramble text={title} /></h3>
              <p className="col-start-2 max-w-md leading-relaxed text-black/70 md:col-start-3">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SHELL */}
      <Shell />

      {/* ACRONYM */}
      <section className="bg-black px-5 py-24 text-white md:px-10 md:py-40">
        <p className="label mb-16 text-white/50">06 / The name</p>
        {acronym.map(([word, text]) => (
          <div key={word} className="grid items-end gap-4 border-t border-white/20 py-8 md:grid-cols-12">
            <h2 className="font-display text-[clamp(48px,10vw,168px)] font-light uppercase leading-[0.85] md:col-span-8">
              {word}
              <Glyph kind="box" char={word[0]} />
            </h2>
            <p className="max-w-sm leading-relaxed text-white/60 md:col-span-4">{text}</p>
          </div>
        ))}
      </section>

      {/* PROCESS: x-ray section */}
      <Process />

      {/* CONTACT */}
      <Contact />
    </main>
  );
}
