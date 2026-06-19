import Reveal from "./Reveal";

const hours = [
  { day: "Maandag – Donderdag", time: "11:00 – 22:00" },
  { day: "Vrijdag – Zaterdag", time: "11:00 – 23:30" },
  { day: "Zondag", time: "12:00 – 22:00" },
];

export default function Visit() {
  return (
    <section id="visit" className="container-app scroll-mt-24 py-16 sm:py-24">
      <div className="overflow-hidden rounded-5xl border border-ink/10 bg-oatmeal-cream shadow-soft">
        <div className="grid lg:grid-cols-2">
          {/* info */}
          <div className="p-8 sm:p-12">
            <span className="section-eyebrow">📍 Kom langs</span>
            <h2 className="mt-4 font-display text-4xl font-700 sm:text-5xl">
              Bezoek Shami&rsquo;s
            </h2>
            <p className="mt-3 text-ink-soft">
              Loop binnen voor vers gebakken kip, of bestel om mee te nemen. We staan voor je klaar!
            </p>

            <div className="mt-8 space-y-5">
              <InfoRow icon="📌" label="Adres">
                Kerkstraat 12, 2000 Antwerpen
              </InfoRow>
              <InfoRow icon="📞" label="Telefoon">
                +32 3 123 45 67
              </InfoRow>
              <InfoRow icon="✉️" label="E-mail">
                hallo@shamisfastfood.be
              </InfoRow>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+3231234567" className="btn-primary">
                Bel &amp; bestel 📞
              </a>
              <a href="#menu" className="btn-ghost">
                Bekijk menu
              </a>
            </div>
          </div>

          {/* hours panel */}
          <div className="relative flex flex-col justify-center bg-gradient-to-br from-sky to-sky-deep p-8 text-ink sm:p-12">
            <div className="dotted-grid absolute inset-0 opacity-20" />
            <div className="relative">
              <h3 className="font-display text-2xl font-700">🕒 Openingstijden</h3>
              <ul className="mt-6 space-y-3">
                {hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between rounded-2xl bg-oatmeal-cream/80 px-4 py-3 backdrop-blur-sm"
                  >
                    <span className="font-700">{h.day}</span>
                    <span className="font-600 text-ink-soft">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-ink px-4 py-3 text-center font-700 text-oatmeal-cream">
                🎉 Keuken sluit 30 min voor sluitingstijd
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-salmon-soft text-xl">
        {icon}
      </span>
      <div>
        <div className="text-xs font-700 uppercase tracking-wide text-ink-soft">{label}</div>
        <div className="font-700">{children}</div>
      </div>
    </div>
  );
}
