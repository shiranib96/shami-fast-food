import Reveal from "./Reveal";
import { ChickenMascot, Sparkle, Blob } from "./Art";

const stats = [
  { value: "2018", label: "Sinds" },
  { value: "30+", label: "Gerechten" },
  { value: "100%", label: "Kip" },
  { value: "4.9★", label: "Beoordeling" },
];

export default function Story() {
  return (
    <section id="story" className="container-app scroll-mt-24 py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <Blob className="absolute inset-0 h-full w-full text-sky-light" />
            <div className="relative grid place-items-center rounded-5xl bg-gradient-to-br from-salmon to-salmon-deep p-8 shadow-playful">
              <ChickenMascot className="h-64 w-auto drop-shadow-[0_18px_24px_rgba(36,31,28,0.3)]" />
              <span className="absolute -right-3 top-6 -rotate-6 rounded-2xl bg-oatmeal-cream px-3 py-1.5 text-sm font-700 shadow-soft">
                Vers gebakken 🔥
              </span>
              <span className="absolute -left-3 bottom-10 rotate-3 rounded-2xl bg-oatmeal-cream px-3 py-1.5 text-sm font-700 shadow-soft">
                Mild of spicy 🌶️
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <span className="section-eyebrow">
              <Sparkle className="h-4 w-4 text-salmon-deep" /> Ons verhaal
            </span>
            <h2 className="mt-4 font-display text-4xl font-700 sm:text-5xl">
              Gemaakt met liefde,
              <span className="text-salmon-deep"> geserveerd met plezier</span>
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              Bij Shami&rsquo;s Fast Food draait alles om één ding: lekkere kip voor iedereen.
              Sinds dag één bakken we vers, kruiden we met liefde en houden we de prijzen laag.
              Geen poespas — gewoon knapperige kip, vrolijke kleuren en een glimlach.
            </p>
            <p className="mt-3 font-display text-xl font-600 text-salmon-deep">
              &ldquo;Voor de grote trek, eten op de juiste plek!&rdquo;
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-3xl border border-ink/10 bg-oatmeal-cream p-4 text-center"
                >
                  <div className="font-display text-2xl font-700 text-salmon-deep">{s.value}</div>
                  <div className="text-xs font-600 uppercase tracking-wide text-ink-soft">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
