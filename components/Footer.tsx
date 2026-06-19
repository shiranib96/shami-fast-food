import { Squiggle } from "./Art";

const cols = [
  {
    title: "Menu",
    links: ["Burgers", "Wraps", "Kip Bucket", "Friet", "Snacks", "Toetjes"],
  },
  {
    title: "Shami's",
    links: ["Over ons", "Deals", "Openingstijden", "Vacatures"],
  },
  {
    title: "Volg ons",
    links: ["Instagram", "Facebook", "TikTok", "Reviews"],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-salmon text-oatmeal-cream">
      <Squiggle className="absolute left-0 top-0 h-6 w-full text-oatmeal-cream/30" />
      <div className="container-app pt-16 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-oatmeal-cream text-xl">
                🍗
              </span>
              <span className="font-display text-2xl font-700">Shami&rsquo;s Fast Food</span>
            </div>
            <p className="mt-4 max-w-xs text-oatmeal-cream/80">
              Voor de grote trek, eten op de juiste plek! Kom langs en proef het feest. 🎉
            </p>
            <div className="mt-5 flex gap-2.5">
              {["📷", "📘", "🎵"].map((i) => (
                <span
                  key={i}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-oatmeal-cream/15 transition-colors hover:bg-oatmeal-cream/30"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-lg font-700">{col.title}</h4>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#menu"
                      className="text-oatmeal-cream/75 transition-colors hover:text-oatmeal-cream"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-oatmeal-cream/20 pt-6 text-sm text-oatmeal-cream/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Shami&rsquo;s Fast Food — Alle rechten voorbehouden.</p>
          <p className="flex items-center gap-1.5">
            Gemaakt met <span className="text-oatmeal-cream">♥</span> en heel veel kip 🍗
          </p>
        </div>
      </div>
    </footer>
  );
}
