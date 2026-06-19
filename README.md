# 🍗 Shami's Fast Food

A modern, playful website for **Shami's Fast Food** — _"Voor de grote trek, eten op de juiste plek!"_

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**, with hand-drawn SVG food art throughout.

## 🎭 Five design directions

The site ships **5 distinct design variants** you can tab between live via the floating **style switcher** (bottom of every page):

| Route | Variant | Vibe |
| --- | --- | --- |
| `/` | **Origineel** | Playful, rounded, full-menu single page |
| `/glass` | **Liquid Glass** | Frosted translucent panels over an animated gradient mesh |
| `/pop` | **Neo-Pop** | Chunky black borders, hard offset shadows, sticker energy |
| `/editorial` | **Editorial** | Minimal & elegant, big Fraunces serif, refined slow motion |
| `/neon` | **Neon Night** | Dark mode with glowing salmon/blue neon and animated gradients |

## ✨ Features

- **Single-page (SPA) layout** with smooth-scroll navigation: Hero · Menu · Deals · Over ons · Bezoek
- **Interactive menu** with filterable category chips (Burgers, Wraps, Buckets, Friet, Snacks, Dranken, Toetjes) and animated transitions
- **Custom SVG illustrations** — a chicken mascot plus burger, wrap, bucket, fries, snack, drink and dessert art (no external image assets)
- **Playful motion** — floating food badges, scroll-reveal sections, a scrolling tagline marquee and hover micro-interactions
- **Fully responsive** and respects `prefers-reduced-motion`

## 🎨 Design system

| Token | Color | Use |
| --- | --- | --- |
| Salmon rose | `#F77F6E` / `#E85D4E` | Primary accent, buttons, prices |
| Oatmeal white | `#FBF6EC` / `#FFFDF8` | Backgrounds, cards |
| Light blue (sky) | `#9FD3E8` / `#C9E9F4` | Secondary accent, badges |
| Ink | `#241F1C` | Text, dark sections |

Fonts: **Fredoka** (display) + **Nunito** (body) + **Fraunces** (serif, used in the Editorial variant), loaded via `next/font`.

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

## 📁 Structure

```
app/
  layout.tsx        # fonts + metadata
  page.tsx          # original variant — assembles all sections
  glass/page.tsx    # Liquid Glass variant
  pop/page.tsx      # Neo-Pop variant
  editorial/page.tsx# Editorial variant
  neon/page.tsx     # Neon Night variant
  globals.css       # theme, utilities, reduced-motion
components/
  Art.tsx           # all SVG illustrations + chicken mascot
  VariantSwitcher.tsx # floating tab bar to switch designs
  Navbar.tsx        # sticky nav with mobile menu
  Hero.tsx          # animated hero + floating food art
  Marquee.tsx       # scrolling tagline strip
  Features.tsx      # "why us" cards
  MenuSection.tsx   # filterable menu
  MenuCard.tsx      # single dish card
  Deals.tsx         # deal-menu highlights (dark section)
  Story.tsx         # about / brand story
  Visit.tsx         # address + opening hours
  Footer.tsx
  Reveal.tsx        # scroll-reveal animation helper
lib/
  menu.ts           # all menu data + slogan + highlights
```

Menu content is data-driven from [`lib/menu.ts`](lib/menu.ts) — edit there to update dishes, prices or deals.
