"use client";

import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/menu";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="group relative flex items-start justify-between gap-4 rounded-3xl border border-ink/10 bg-oatmeal-cream p-5 transition-all duration-300 hover:-translate-y-1 hover:border-salmon/40 hover:shadow-soft"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-display text-lg font-700 leading-tight">{item.name}</h4>
          {item.badge && (
            <span className="pill bg-sky-light px-2.5 py-0.5 text-[0.7rem] uppercase tracking-wide text-ink">
              {item.badge}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.description}</p>
      </div>

      <div className="shrink-0 text-right">
        <span className="block whitespace-nowrap rounded-2xl bg-salmon px-3 py-1.5 font-display text-base font-700 text-oatmeal-cream shadow-playful transition-transform duration-300 group-hover:scale-105">
          €{item.price}
        </span>
      </div>
    </motion.article>
  );
}
