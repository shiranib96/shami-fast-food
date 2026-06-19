const items = [
  "Voor de grote trek",
  "Eten op de juiste plek",
  "Vers gebakken",
  "Alleen kip",
  "Mild of spicy",
  "Deelbuckets",
  "Snelle service",
  "Zoete toetjes",
];

export default function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="relative -rotate-1 overflow-hidden border-y-2 border-ink bg-salmon py-3.5 text-oatmeal-cream">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-lg font-600">
            {item}
            <span className="text-sky-light">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
