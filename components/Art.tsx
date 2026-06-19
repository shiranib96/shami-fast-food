import type { SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement>;

/* ---------- Decorative shapes ---------- */

export function Blob({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M48.3 -57.2C61.6 -46.4 70.6 -30.9 73.6 -14.2C76.6 2.5 73.6 20.4 64.4 34.1C55.1 47.8 39.6 57.3 22.9 63.4C6.2 69.5 -11.7 72.2 -27.9 66.8C-44.1 61.4 -58.6 47.9 -66.3 31.4C-74 14.9 -74.9 -4.6 -68.9 -21.1C-62.9 -37.6 -50 -51.1 -35.2 -61.4C-20.4 -71.7 -3.7 -78.8 11.6 -75.9C26.9 -73 35 -68 48.3 -57.2Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

export function Sparkle({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M20 0c1.6 9.6 8.8 16.8 18.4 18.4C28.8 20 21.6 27.2 20 36.8 18.4 27.2 11.2 20 1.6 18.4 11.2 16.8 18.4 9.6 20 0Z"
      />
    </svg>
  );
}

export function Squiggle({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 120 24" className={className} aria-hidden {...props}>
      <path
        d="M2 12C12 2 22 22 32 12S52 2 62 12 82 22 92 12s20-10 26 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- Chicken mascot ---------- */

export function ChickenMascot({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 220 240" className={className} {...props}>
      {/* legs */}
      <path d="M88 196v22M132 196v22" stroke="#E8A24B" strokeWidth="9" strokeLinecap="round" />
      <path d="M80 220h18M122 220h18" stroke="#E8A24B" strokeWidth="9" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="110" cy="138" rx="74" ry="68" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" />
      <path d="M58 150c20 26 84 26 104 0" fill="none" stroke="#FFE3DC" strokeWidth="10" strokeLinecap="round" />
      {/* wings */}
      <path d="M40 132c-14 6-16 28 2 34 6-14 6-24-2-34Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" />
      <path d="M180 132c14 6 16 28-2 34-6-14-6-24 2-34Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" />
      {/* head */}
      <circle cx="110" cy="74" r="48" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" />
      {/* comb */}
      <path d="M92 32c0-12 8-16 12-8 4-10 14-8 14 2 8-4 14 4 8 12-8 10-26 10-34-6Z" fill="#F77F6E" stroke="#241F1C" strokeWidth="4" />
      {/* eyes */}
      <circle cx="96" cy="72" r="7" fill="#241F1C" />
      <circle cx="126" cy="72" r="7" fill="#241F1C" />
      <circle cx="98" cy="69" r="2.4" fill="#fff" />
      <circle cx="128" cy="69" r="2.4" fill="#fff" />
      {/* cheeks */}
      <circle cx="84" cy="86" r="7" fill="#FFC9BC" />
      <circle cx="138" cy="86" r="7" fill="#FFC9BC" />
      {/* beak */}
      <path d="M104 84l12 0-6 11Z" fill="#F6B43F" stroke="#241F1C" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Food illustrations ---------- */

export function BurgerArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="178" rx="68" ry="10" fill="#241F1C" opacity="0.08" />
      {/* top bun */}
      <path d="M40 78c0-30 27-46 60-46s60 16 60 46Z" fill="#E8A24B" stroke="#241F1C" strokeWidth="5" />
      <circle cx="78" cy="58" r="3.4" fill="#FFF3DC" />
      <circle cx="104" cy="50" r="3.4" fill="#FFF3DC" />
      <circle cx="130" cy="58" r="3.4" fill="#FFF3DC" />
      <circle cx="92" cy="66" r="3.4" fill="#FFF3DC" />
      <circle cx="118" cy="66" r="3.4" fill="#FFF3DC" />
      {/* lettuce */}
      <path d="M36 86c12-10 18 8 30-2s18 10 30-1 18 10 30-1 18 9 30-2c4 8-2 16-12 17H44c-9-1-13-9-8-15Z" fill="#8FC97A" stroke="#241F1C" strokeWidth="4" />
      {/* tomato */}
      <rect x="44" y="104" width="112" height="13" rx="6" fill="#E85D4E" stroke="#241F1C" strokeWidth="4" />
      {/* cheese */}
      <path d="M42 116h116l-18 16-16-10-16 12-16-10-16 12-18-16Z" fill="#F6C453" stroke="#241F1C" strokeWidth="4" strokeLinejoin="round" />
      {/* patty (chicken) */}
      <rect x="42" y="132" width="116" height="20" rx="10" fill="#C9863F" stroke="#241F1C" strokeWidth="5" />
      {/* bottom bun */}
      <path d="M44 152h112c6 0 10 5 10 11 0 8-7 13-16 13H50c-9 0-16-5-16-13 0-6 4-11 10-11Z" fill="#E8A24B" stroke="#241F1C" strokeWidth="5" />
    </svg>
  );
}

export function WrapArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="180" rx="60" ry="9" fill="#241F1C" opacity="0.08" />
      {/* wrap body */}
      <path d="M62 40l70 14c14 3 22 16 19 30l-22 86c-3 13-16 21-29 17l-8-2c-13-3-21-16-18-29l20-94c2-12 12-20 24-18" fill="#EBC489" stroke="#241F1C" strokeWidth="5" strokeLinejoin="round" />
      {/* opening / filling */}
      <path d="M62 40c8 6 22 6 32 16 8 8 22 4 30 12" fill="none" stroke="#241F1C" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 52c10 0 14 8 24 6" fill="none" stroke="#8FC97A" strokeWidth="7" strokeLinecap="round" />
      <circle cx="92" cy="60" r="6" fill="#E85D4E" stroke="#241F1C" strokeWidth="3" />
      <circle cx="108" cy="66" r="5" fill="#C9863F" stroke="#241F1C" strokeWidth="3" />
      <path d="M78 64c8 2 12 8 22 8" fill="none" stroke="#F6C453" strokeWidth="6" strokeLinecap="round" />
      {/* fold lines */}
      <path d="M96 96l34 8M88 132l34 8" stroke="#D9A55F" strokeWidth="4" strokeLinecap="round" />
      {/* paper band */}
      <path d="M70 116l60 14-6 24-60-14Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="4" opacity="0.92" />
      <path d="M74 124l50 12M72 134l50 12" stroke="#9FD3E8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BucketArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="184" rx="64" ry="9" fill="#241F1C" opacity="0.08" />
      {/* chicken pieces on top */}
      <ellipse cx="78" cy="64" rx="22" ry="17" fill="#C9863F" stroke="#241F1C" strokeWidth="4" />
      <ellipse cx="118" cy="58" rx="22" ry="17" fill="#D49247" stroke="#241F1C" strokeWidth="4" />
      <ellipse cx="100" cy="74" rx="22" ry="17" fill="#C9863F" stroke="#241F1C" strokeWidth="4" />
      <path d="M66 60c4 4 10 4 14 0M108 54c4 4 10 4 14 0M90 70c4 4 10 4 14 0" stroke="#8A5A28" strokeWidth="3" strokeLinecap="round" />
      {/* bucket */}
      <path d="M52 84h96l-12 96c-1 8-8 12-16 12H80c-8 0-15-4-16-12L52 84Z" fill="#F77F6E" stroke="#241F1C" strokeWidth="5" strokeLinejoin="round" />
      <rect x="46" y="76" width="108" height="16" rx="8" fill="#FFA191" stroke="#241F1C" strokeWidth="5" />
      {/* label stripes */}
      <path d="M64 110h72M62 134h76M68 158h64" stroke="#FFFDF8" strokeWidth="9" strokeLinecap="round" />
      {/* star badge */}
      <circle cx="100" cy="146" r="22" fill="#FFFDF8" stroke="#241F1C" strokeWidth="4" />
      <path d="M100 132l4.6 9.2 10.2 1.5-7.4 7.2 1.8 10.1-9.2-4.8-9.2 4.8 1.8-10.1-7.4-7.2 10.2-1.5Z" fill="#F6C453" stroke="#241F1C" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function FriesArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="184" rx="60" ry="9" fill="#241F1C" opacity="0.08" />
      {/* fries sticking out */}
      {[
        [70, 44],
        [84, 32],
        [98, 40],
        [112, 30],
        [126, 44],
        [90, 50],
        [108, 50],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="11"
          height="86"
          rx="4"
          fill="#F6C453"
          stroke="#241F1C"
          strokeWidth="4"
        />
      ))}
      {/* carton */}
      <path d="M54 96h92l-12 80c-1 8-8 14-16 14H82c-8 0-15-6-16-14L54 96Z" fill="#E85D4E" stroke="#241F1C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M54 96l8 26h76l8-26Z" fill="#F77F6E" stroke="#241F1C" strokeWidth="5" strokeLinejoin="round" />
      {/* stripes */}
      <path d="M76 132v44M100 132v50M124 132v44" stroke="#FFFDF8" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function SnackArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="178" rx="64" ry="10" fill="#241F1C" opacity="0.08" />
      {/* plate */}
      <ellipse cx="100" cy="150" rx="78" ry="26" fill="#C9E9F4" stroke="#241F1C" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="60" ry="18" fill="#FFFDF8" stroke="#241F1C" strokeWidth="3" />
      {/* nuggets */}
      {[
        [72, 120, -12],
        [104, 112, 8],
        [128, 126, -6],
        [86, 138, 14],
        [118, 142, -10],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 -14c10-4 22 2 20 12-2 9-12 14-22 10-9-4-12-18 2-22Z"
          transform={`translate(${x} ${y}) rotate(${r})`}
          fill="#D49247"
          stroke="#241F1C"
          strokeWidth="4"
        />
      ))}
      {/* dip */}
      <ellipse cx="150" cy="132" rx="14" ry="9" fill="#E85D4E" stroke="#241F1C" strokeWidth="4" />
    </svg>
  );
}

export function DrinkArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="186" rx="46" ry="8" fill="#241F1C" opacity="0.08" />
      {/* straw */}
      <path d="M118 24l-10 70" stroke="#E85D4E" strokeWidth="9" strokeLinecap="round" />
      <path d="M118 24l14 6" stroke="#E85D4E" strokeWidth="9" strokeLinecap="round" />
      {/* cup */}
      <path d="M64 72h72l-10 100c-1 8-7 12-15 12H89c-8 0-14-4-15-12L64 72Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" strokeLinejoin="round" />
      {/* drink fill */}
      <path d="M68 104h64l-6 64c-1 7-6 10-13 10H87c-7 0-12-3-13-10l-6-64Z" fill="#F77F6E" />
      {/* dome lid */}
      <path d="M58 72c0-22 18-34 42-34s42 12 42 34Z" fill="#C9E9F4" stroke="#241F1C" strokeWidth="5" />
      {/* whipped swirl */}
      <path d="M76 44c4-12 16-14 22-6 6-10 18-6 18 4 8-2 12 8 4 12-12 6-40 6-44-10Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="4" />
      <circle cx="100" cy="34" r="6" fill="#E85D4E" stroke="#241F1C" strokeWidth="3" />
      {/* bubbles */}
      <circle cx="90" cy="130" r="5" fill="#FFFDF8" opacity="0.7" />
      <circle cx="112" cy="150" r="4" fill="#FFFDF8" opacity="0.7" />
    </svg>
  );
}

export function DessertArt({ className = "", ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...props}>
      <ellipse cx="100" cy="184" rx="62" ry="9" fill="#241F1C" opacity="0.08" />
      {/* plate */}
      <ellipse cx="100" cy="170" rx="74" ry="18" fill="#C9E9F4" stroke="#241F1C" strokeWidth="5" />
      {/* cake base */}
      <path d="M58 110h84v40c0 10-19 18-42 18s-42-8-42-18Z" fill="#7A4A2B" stroke="#241F1C" strokeWidth="5" />
      {/* cream layer */}
      <path d="M58 110c0-10 19-18 42-18s42 8 42 18-19 18-42 18-42-8-42-18Z" fill="#FFFDF8" stroke="#241F1C" strokeWidth="5" />
      {/* drip frosting */}
      <path d="M58 112c8 10 8-4 18 4s10-6 20 2 12-8 22 0 10-8 20-2c2 8 0 12 0 12-8 8-92 8-100-2Z" fill="#F77F6E" stroke="#241F1C" strokeWidth="4" strokeLinejoin="round" />
      {/* cherry */}
      <circle cx="100" cy="84" r="11" fill="#E85D4E" stroke="#241F1C" strokeWidth="4" />
      <path d="M100 74c2-10 10-12 14-8" fill="none" stroke="#8FC97A" strokeWidth="4" strokeLinecap="round" />
      {/* candle sparkles */}
      <path d="M78 96v-12M122 96v-12" stroke="#F6C453" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const artMap = {
  burger: BurgerArt,
  wrap: WrapArt,
  bucket: BucketArt,
  fries: FriesArt,
  snack: SnackArt,
  drink: DrinkArt,
  dessert: DessertArt,
} as const;

export function CategoryArt({
  type,
  className = "",
  ...props
}: ArtProps & { type: keyof typeof artMap }) {
  const Comp = artMap[type];
  return <Comp className={className} {...props} />;
}
