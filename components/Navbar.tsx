"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#deals", label: "Deals" },
  { href: "#story", label: "Over ons" },
  { href: "#visit", label: "Bezoek" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <nav className="container-app">
        <div
          className={`glass glass-sheen flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "bg-oatmeal-cream/70 shadow-soft" : "bg-oatmeal-cream/45"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 pl-1">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-salmon text-xl shadow-playful">
              🍗
            </span>
            <span className="font-display text-lg font-700 leading-none">
              Shami&rsquo;s
              <span className="block text-[0.7rem] font-600 tracking-[0.2em] text-salmon-deep">
                FAST FOOD
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm font-700 text-ink/70 transition-colors hover:bg-salmon-soft hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#menu" className="hidden btn-primary !px-5 !py-2.5 !text-sm sm:inline-flex">
              Bestel nu
            </a>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink/15 bg-oatmeal-cream md:hidden"
            >
              <span className="text-lg">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass glass-sheen mt-2 space-y-1 rounded-3xl bg-oatmeal-cream/70 p-3 shadow-soft md:hidden"
            >
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-700 text-ink/80 hover:bg-salmon-soft"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#menu"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Bestel nu 🍔
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
