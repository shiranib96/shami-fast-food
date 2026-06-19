"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menu } from "@/lib/menu";
import { CategoryArt } from "./Art";
import MenuCard from "./MenuCard";

export default function MenuSection() {
  const [active, setActive] = useState<string>("all");
  const visible = active === "all" ? menu : menu.filter((c) => c.id === active);

  return (
    <section id="menu" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="container-app">
        <div className="text-center">
          <span className="section-eyebrow">🍽️ Onze kaart</span>
          <h2 className="mt-4 font-display text-4xl font-700 sm:text-5xl">
            Kies je favoriet
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">
            Van knapperige burgers tot zoete toetjes — alles met een glimlach geserveerd.
          </p>
        </div>

        {/* category chips */}
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          <Chip active={active === "all"} onClick={() => setActive("all")}>
            ✨ Alles
          </Chip>
          {menu.map((c) => (
            <Chip key={c.id} active={active === c.id} onClick={() => setActive(c.id)}>
              {c.emoji} {c.title}
            </Chip>
          ))}
        </div>

        {/* categories */}
        <div className="mt-12 space-y-16">
          <AnimatePresence mode="popLayout">
            {visible.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                id={cat.id}
                className="scroll-mt-28"
              >
                <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start">
                  {/* category art header */}
                  <div className="lg:sticky lg:top-28">
                    <div className="relative overflow-hidden rounded-4xl border border-ink/10 bg-gradient-to-br from-oatmeal-cream to-oatmeal-deep p-6">
                      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-salmon-soft" />
                      <CategoryArt
                        type={cat.art}
                        className="relative mx-auto h-36 w-36 drop-shadow-[0_12px_18px_rgba(36,31,28,0.15)]"
                      />
                      <h3 className="mt-3 font-display text-2xl font-700">
                        {cat.emoji} {cat.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-soft">{cat.tagline}</p>
                    </div>
                  </div>

                  {/* items */}
                  <div>
                    <motion.div layout className="grid gap-4 sm:grid-cols-2">
                      {cat.items.map((item) => (
                        <MenuCard key={item.name} item={item} />
                      ))}
                    </motion.div>

                    {cat.deal && (
                      <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-3xl border-2 border-dashed border-salmon/50 bg-salmon-soft/60 p-5 sm:flex-row sm:items-center">
                        <p className="font-700">
                          <span className="mr-2">🎁</span>
                          <span className="text-salmon-deep">Deal:</span> {cat.deal.title}
                        </p>
                        <span className="whitespace-nowrap rounded-full bg-ink px-4 py-1.5 font-display font-700 text-oatmeal-cream">
                          €{cat.deal.price}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-700 transition-all duration-200 ${
        active
          ? "bg-salmon text-oatmeal-cream shadow-playful"
          : "border border-ink/15 bg-oatmeal-cream text-ink/70 hover:border-ink/40 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
