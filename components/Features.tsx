import Reveal from "./Reveal";

const features = [
  {
    emoji: "🐔",
    title: "Alleen kip",
    text: "Geselecteerde kipfilet, elke dag vers gepaneerd en gebakken tot perfect knapperig.",
    color: "bg-salmon-soft",
  },
  {
    emoji: "💸",
    title: "Lage prijzen",
    text: "Smullen hoeft niet duur te zijn. Burgers vanaf €3,00 en deals al vanaf €4,50.",
    color: "bg-sky-light",
  },
  {
    emoji: "⚡",
    title: "Snel klaar",
    text: "Gemiddeld binnen 7 minuten op je dienblad. Perfect voor een snelle honger.",
    color: "bg-oatmeal-deep",
  },
  {
    emoji: "🌶️",
    title: "Mild of spicy",
    text: "Jij kiest het niveau. Van zacht en mals tot super spicy met jalapeño.",
    color: "bg-salmon-soft",
  },
];

export default function Features() {
  return (
    <section className="container-app py-16 sm:py-20">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <article className="glass glass-sheen group h-full rounded-4xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${f.color}`}
              >
                {f.emoji}
              </span>
              <h3 className="mt-5 font-display text-xl font-700">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
