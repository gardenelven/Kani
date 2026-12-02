import Glyph from "@/components/Glyph";
import Scramble from "@/components/Scramble";

// Closing section in the Locomotive manner: link columns over hairlines, then a giant
// typographic sign-off with symbols set into the words.
const EMAIL = "gardenelven@gmail.com";

const menu = [
  ["Vision", "#vision"],
  ["Perception", "#perception"],
  ["Instinct", "#instinct"],
  ["Capabilities", "#capabilities"],
  ["Shell", "#shell"],
  ["Process", "#process"],
];

function Column({ title, children, className = "", list = "" }: { title: string; children: React.ReactNode; className?: string; list?: string }) {
  return (
    <div className={className}>
      <p className="border-b border-black pb-3 text-2xl">{title}</p>
      <ul className={`mt-3 gap-y-1 text-2xl leading-snug ${list || "space-y-1"}`}>{children}</ul>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-white px-5 pb-8 text-black md:px-10">
      {/* Fades out of the purple process section above into white (Colossal style) */}
      <div aria-hidden="true" className="-mx-5 mb-10 h-[40svh] [background:linear-gradient(to_bottom,#6b21d1_0%,#7128d3_12%,#8a4ade_30%,#b385ef_50%,#e2cffb_72%,#fff_100%)] md:-mx-10" />
      <header className="flex items-baseline justify-between text-2xl">
        <span className="font-display tracking-[0.2em]">
          K.A.N.I<Glyph kind="flower" />
        </span>
        <span className="label hidden text-black/50 md:inline">08 / Contact</span>
        <a href={`mailto:${EMAIL}`} className="hover:underline">
          <Scramble text="Let's talk" />
        </a>
      </header>

      <div className="mt-[18svh] grid gap-10 md:grid-cols-12">
        <Column title="Menu" className="md:col-span-6" list="grid grid-flow-col grid-rows-4">
          {menu.map(([label, href]) => (
            <li key={href}><a href={href} className="hover:underline"><Scramble text={label} /></a></li>
          ))}
        </Column>
        <Column title="Talk" className="md:col-span-3">
          <li><a href={`mailto:${EMAIL}`} className="hover:underline"><Scramble text="Start a conversation" /></a></li>
          <li><a href="#top" className="hover:underline"><Scramble text="Back to top ↑" /></a></li>
        </Column>
        <Column title="Write" className="md:col-span-3">
          <li><a href={`mailto:${EMAIL}`} className="break-all hover:underline">{EMAIL}</a></li>
          <li className="pt-2 text-base leading-snug text-black/60">
            For partners, labs, and anyone building a body that needs a mind.
          </li>
        </Column>
      </div>

      <h2 className="font-display mt-[22svh] text-[clamp(36px,6.4vw,116px)] font-light uppercase leading-[1.02]">
        <Glyph kind="diamond" char="K" />K.A.N.I<Glyph kind="stack" top="One mind" bottom="Any body" />Kinetic<Glyph kind="rise" />
        <br />
        Adaptive<Glyph kind="flower" /><Glyph kind="box" char="N" /><Glyph kind="circle" char="I" />, Neural<Glyph kind="hook" />Interface
        <br />
        <a href={`mailto:${EMAIL}`} className="hover:text-[#6b21d1]">
          Bring us the machine<Glyph kind="hook" />
        </a>
      </h2>

      <footer className="label mt-8 flex justify-between border-t border-black pt-5 text-black/50">
        <span>A mind for every machine</span>
        <span className="hidden md:inline">Photographs from Unsplash</span>
        <span>© K.A.N.I</span>
      </footer>
    </section>
  );
}
