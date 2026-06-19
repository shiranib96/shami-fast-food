import Reveal from "./Reveal";
import { BurgerArt, WrapArt, BucketArt, FriesArt, SnackArt } from "./Art";

const deals = [
  { art: BurgerArt, title: "Burger Deal", items: "Burger + Friet + Drink", price: "6,50", tone: "bg-salmon-soft" },
  { art: WrapArt, title: "Wrap Deal", items: "Wrap + Friet + Drink", price: "5,50", tone: "bg-sky-light" },
  { art: BucketArt, title: "Bucket Deal", items: "Bucket + Friet + Drink", price: "7,50", tone: "bg-oatmeal-deep" },
  { art: FriesArt, title: "Friet Deal", items: "Friet + Snack + Drink", price: "4,50", tone: "bg-sky-light" },
  { art: SnackArt, title: "Snack Deal", items: "2 Snacks + Friet + Drink", price: "5,50", tone: "bg-salmon-soft" },
];

export default function Deals() {
  return (
    <section id="deals" className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-oatmeal-cream sm:py-24">
      <div className="dotted-grid absolute inset-0 opacity-30" />
      <div className="container-app relative">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="pill bg-salmon text-oatmeal-cream">🔥 Combineer &amp; bespaar</span>
            <h2 className="mt-4 max-w-md font-display text-4xl font-700 sm:text-5xl">
              Deal menu&rsquo;s vol smaak
            </h2>
          </div>
          <p className="max-w-xs text-oatmeal-cream/70">
            Maak van elk gerecht een compleet feestje. Altijd met friet en drank erbij.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((d, i) => {
            const Art = d.art;
            return (
              <Reveal key={d.title} delay={i * 0.07}>
                <article className="group flex h-full items-center gap-4 rounded-4xl bg-oatmeal-cream/5 p-5 ring-1 ring-oatmeal-cream/10 transition-all duration-300 hover:-translate-y-1 hover:bg-oatmeal-cream/10">
                  <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-3xl ${d.tone} transition-transform duration-300 group-hover:-rotate-6`}>
                    <Art className="h-14 w-14" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-700">{d.title}</h3>
                    <p className="mt-0.5 text-sm text-oatmeal-cream/65">{d.items}</p>
                    <span className="mt-2 inline-block rounded-full bg-salmon px-3 py-1 font-display font-700 text-oatmeal-cream">
                      €{d.price}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <Reveal delay={0.35}>
            <a
              href="#menu"
              className="flex h-full min-h-[112px] flex-col items-center justify-center gap-1 rounded-4xl border-2 border-dashed border-oatmeal-cream/30 p-5 text-center transition-all duration-300 hover:border-salmon hover:bg-oatmeal-cream/5"
            >
              <span className="font-display text-2xl font-700">Honger? 🤤</span>
              <span className="text-sm text-oatmeal-cream/70">Bekijk het volledige menu →</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
