import Image from "next/image";
import Glyph from "@/components/Glyph";

// Flying starling as a colourful x-ray on white: invert makes the bird glow, then a colour map paints it.
// Photo: Unsplash (photo-1702338113593-dabd3339b0f5), Unsplash License.
export default function Starling() {
  return (
    <section id="instinct" className="rise-in relative isolate overflow-hidden bg-white px-5 py-24 md:px-10 md:py-40">
      {/* Colour map for the x-ray: dark background → white, brighter bone and feather → lime, cyan, pink, purple */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="starling-xray" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="1 1 1 0.78 0.49 0.18 1 0.63 0.42" />
            <feFuncG type="table" tableValues="1 1 1 0.94 1 0.83 0.25 0.13 0.13" />
            <feFuncB type="table" tableValues="1 1 1 0 0.23 1 0.85 1 0.84" />
          </feComponentTransfer>
        </filter>
      </svg>

      {/* Mask fades the photo out at top and bottom so it melts into the white sections around it */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_15%,#000_70%,transparent)]">
        <Image
          src="https://images.unsplash.com/photo-1702338113593-dabd3339b0f5?q=85"
          alt=""
          fill
          sizes="100vw"
          className="-scale-x-100 object-cover object-[40%_30%]"
          style={{ filter: "grayscale(1) invert(1) contrast(1.4) url(#starling-xray)" }}
        />
        {/* White fade behind the text column so the copy stays readable */}
        <div className="absolute inset-0 [background:linear-gradient(to_right,#fff_0%,rgba(255,255,255,.85)_30%,transparent_55%)] max-md:bg-white/70" />
      </div>

      <div className="grid min-h-[60svh] gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="label mb-6 text-black/50">03 / Instinct</p>
          <h2 className="font-display text-[clamp(44px,7vw,112px)] uppercase leading-[0.9]">
            No leader.<Glyph kind="hook" />
            <br />
            One flock.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-black/70">
            A starling keeps watch on only its nearest neighbours, and still ten thousand birds bank as one.
            K.A.N.I borrows the same instinct: small, quick decisions in every part, resolving into a single motion.
          </p>
        </div>
      </div>
    </section>
  );
}
