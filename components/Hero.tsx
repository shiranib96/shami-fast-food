"use client";

import { motion } from "framer-motion";
import {
  BurgerArt,
  FriesArt,
  DrinkArt,
  ChickenMascot,
  Blob,
  Sparkle,
  Squiggle,
} from "./Art";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24">
      {/* background blobs */}
      <Blob className="absolute -left-24 top-10 h-80 w-80 text-salmon-soft" />
      <Blob className="absolute -right-28 top-40 h-96 w-96 text-sky-light/70" />
      <div className="container-app relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        {/* copy */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-xl lg:max-w-none"
        >
          <motion.span variants={rise} className="section-eyebrow">
            <Sparkle className="h-4 w-4 text-salmon-deep" /> 100% kip · vers gebakken
          </motion.span>

          <motion.h1
            variants={rise}
            className="mt-5 font-display text-4xl font-700 leading-[1.12] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] xl:text-6xl"
          >
            <span className="block">Voor de grote trek,</span>
            <span className="relative mt-1 block text-salmon-deep sm:mt-2">
              eten op de juiste plek
              <Squiggle className="absolute -bottom-2 left-0 h-4 w-full text-sky" />
            </span>
          </motion.h1>

          <motion.p variants={rise} className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Welkom bij <strong className="font-800">Shami&rsquo;s Fast Food</strong> 🎉 — burgers,
            wraps, buckets &amp; friet, vers gebakken met liefde.
          </motion.p>

          <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className="btn-primary">
              Bekijk het menu 🍔
            </a>
            <a href="#deals" className="btn-ghost">
              Deals vanaf €4,50
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            className="glass glass-sheen mt-9 grid grid-cols-1 gap-4 rounded-3xl p-5 shadow-soft sm:grid-cols-3 sm:gap-x-6"
          >
            {[
              ["3,00€", "vanaf"],
              ["15 min", "klaarmaaktijd"],
              ["★ 8.9", "smaakscore"],
            ].map(([big, small]) => (
              <div key={small} className="min-w-0">
                <span className="block font-display text-2xl font-700 text-ink">{big}</span>
                <span className="mt-0.5 block text-sm font-600 text-ink-soft">{small}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* art cluster */}
        <div className="relative mx-auto h-[360px] w-full max-w-md lg:mx-0 lg:ml-auto lg:max-w-lg sm:h-[460px]">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-salmon to-salmon-deep shadow-playful sm:h-80 sm:w-80" />
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-oatmeal-cream/60 sm:h-80 sm:w-80 animate-spin-slow" />

          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 z-10 w-44 -translate-x-1/2 -translate-y-1/2 sm:w-56"
          >
            <ChickenMascot className="h-auto w-full drop-shadow-[0_18px_24px_rgba(36,31,28,0.25)]" />
          </motion.div>

          <FloatBadge className="left-0 top-6 bg-oatmeal-cream/65" delay={0}>
            <BurgerArt className="h-12 w-12" />
            <span>Burgers</span>
          </FloatBadge>
          <FloatBadge className="right-0 top-24 bg-sky-light/65" delay={0.6}>
            <FriesArt className="h-12 w-12" />
            <span>Friet</span>
          </FloatBadge>
          <FloatBadge className="bottom-6 left-6 bg-oatmeal-cream/65" delay={1.1}>
            <DrinkArt className="h-12 w-12" />
            <span>Shakes</span>
          </FloatBadge>

          <Sparkle className="absolute right-10 top-2 h-7 w-7 animate-wiggle text-salmon-deep" />
          <Sparkle className="absolute bottom-16 right-2 h-5 w-5 animate-wiggle text-sky-deep" />
        </div>
      </div>
    </section>
  );
}

function FloatBadge({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-white/60 px-3 py-2 text-sm font-700 shadow-soft backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}
