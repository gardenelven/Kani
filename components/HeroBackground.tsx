import Image from "next/image";

// Unsplash photos, shown in black & white and crossfaded behind the hero, Colossal style.
const photos = [
  ["photo-1655393001768-d946c97d6fd1", "A white robotic arm in a white showroom"],
  ["photo-1531746790731-6c087fecd65a", "A white robot hand, close up"],
  ["photo-1515849430397-7aee921bbea1", "A drone in flight"],
  ["photo-1601132359864-c974e79890ac", "A white humanoid robot seated in front of a circular disc"],
];

const CYCLE = 28; // seconds for all four photos

export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <style>{`
        .hero-photo { opacity:0; animation: hero-fade ${CYCLE}s infinite; }
        .hero-photo img { animation: hero-drift ${CYCLE / photos.length * 1.5}s ease-out infinite alternate; }
        @keyframes hero-fade {
          0% { opacity:0 } 4% { opacity:1 } 25% { opacity:1 } 29% { opacity:0 } 100% { opacity:0 }
        }
        @keyframes hero-drift { from { transform:scale(1) } to { transform:scale(1.08) } }
        @media (prefers-reduced-motion: reduce) {
          .hero-photo { animation:none; }
          .hero-photo:first-child { opacity:1; }
          .hero-photo img { animation:none; }
        }
      `}</style>

      {photos.map(([id, alt], i) => (
        <div key={id} className="hero-photo absolute inset-0" style={{ animationDelay: `${(i * CYCLE) / photos.length}s` }}>
          <Image
            src={`https://images.unsplash.com/${id}?q=85`}
            alt={alt}
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover grayscale"
          />
        </div>
      ))}

      {/* Light veil so the black type stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/55 to-white/90" />
    </div>
  );
}
