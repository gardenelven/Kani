import Image from "next/image";
import Glyph from "@/components/Glyph";

// Process section over a full-bleed duotone photo, Colossal style:
// dark tones map to deep purple, mid tones to electric blue, light tones to lime.
// Photo: Unsplash (photo-1545671913-b89ac1b4ac10), Unsplash License.
const steps = [
  ["Connect", "It enters through the motors, sensors and controls already there. No new hardware. No rebuild."],
  ["Learn", "Like an arm feeling out the shape of a rock, it explores its new body: how far it reaches, how fast it moves, what it can feel."],
  ["Operate", "One mind sets the course while every part answers to what it senses. The machine runs itself, and keeps adapting as it goes."],
];

export default function Process() {
  return (
    <section
      id="process"
      className="rise-in relative isolate overflow-hidden bg-[#6b21d1] px-5 pb-40 pt-40 text-white md:px-16 md:pt-48"
    >
      {/* Gradient map: greyscale, then black → purple, mid → blue, white → lime */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="kani-duotone" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.42 0.40 0.12 0.62" />
            <feFuncG type="table" tableValues="0.13 0.16 0.62 1" />
            <feFuncB type="table" tableValues="0.84 0.86 0.80 0.25" />
          </feComponentTransfer>
        </filter>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[70%_center]"
          style={{ filter: "contrast(1.3) url(#kani-duotone)" }}
        />
        {/* Purple shade on the text side so the copy reads cleanly */}
        <div className="absolute inset-0 [background:linear-gradient(to_right,rgba(107,33,209,.92)_0%,rgba(107,33,209,.75)_32%,transparent_55%)] max-md:bg-[#6b21d1]/60" />
        {/* Photo fades to solid purple at the bottom so it hands over cleanly to the white fade below */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-[#6b21d1]" />
        {/* White grid lines, Colossal style: a header band with dividers, side rails and one inset rule */}
        <div className="absolute inset-x-0 top-24 h-px bg-white/50" />
        {["25%", "42%", "62%", "80%"].map((l) => (
          <div key={l} className="absolute top-0 h-24 w-px bg-white/50 max-md:hidden" style={{ left: l }} />
        ))}
        <div className="absolute inset-y-0 left-5 w-px bg-white/25 md:left-10" />
        <div className="absolute inset-y-0 right-5 w-px bg-white/25 md:right-10" />
        <div className="absolute bottom-24 left-[10%] right-[10%] h-px bg-white/50 max-md:hidden" />
      </div>

      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label mb-6 text-white">[ 07 / Process ]</p>
          <h2 className="font-display text-[clamp(44px,7vw,112px)] uppercase leading-[0.9] text-[#c86cf5]">
            Every limb,<Glyph kind="flower" />
            <br />a mind.
          </h2>
          <p className="mt-8 max-w-lg uppercase leading-relaxed text-white">
            Most machines wait on a single central brain to tell every part what to do. K.A.N.I distributes the
            thinking: each limb senses, decides and moves for itself, while one mind holds the goal.
          </p>

          <ol className="relative mt-16 max-w-xl">
            <span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px bg-white" />
            {steps.map(([title, text], i) => (
              <li key={title} className="relative grid grid-cols-[56px_1fr] gap-6 pb-12 last:pb-0">
                <span className="font-display relative grid size-14 place-items-center rounded-full bg-white text-xl text-black">
                  0{i + 1}
                </span>
                <div className="border-b border-white/30 pb-10 pt-3">
                  <h3 className="font-display mb-3 text-3xl uppercase text-[#c86cf5] md:text-4xl">{title}</h3>
                  <p className="text-sm uppercase leading-relaxed text-white">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
