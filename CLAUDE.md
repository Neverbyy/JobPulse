# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build
npm run lint     # ESLint
```

If styles appear unstyled in dev after CSS changes, clear Turbopack's cache:
```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

## Stack

- **Next.js 16.2.4** · App Router · React 19 · TypeScript 5
- **Tailwind CSS v4** — no `tailwind.config.js`; theme tokens defined in `globals.css` via `@theme inline`
- **Zustand 5** — installed but not yet wired to any page
- **Fonts** — Nunito (`--font-sans`, body) + Fira Code (`--font-mono`, numeric/code data), loaded via `next/font/google` in `layout.tsx`

## Architecture

### Module structure

```
src/
  app/                    # Next.js App Router pages + root layout
  modules/
    home/                 # Navbar, Footer, Hero, PreviewSection, CtaBanner
    how/                  # PageHero, StepsSection, FeaturesGrid, FaqSection, HowCtaSection
    pricing/              # PlansWithToggle, AddonsSection, CompareTable, Testimonials, PricingCta
  shared/
    config/site.ts        # siteConfig — project name and description
```

Each module exports all components through `index.ts`. Pages import from modules only — no direct component imports across modules. `Navbar` and `Footer` live in `home/` and are shared by all pages.

### CSS conventions

All styling uses **Tailwind utility classes inline on elements**. `globals.css` is intentionally minimal and contains only:

1. `:root` design tokens (background surfaces `s1`–`s4`, text hierarchy, brand colors, radii)
2. `@theme inline` — maps those tokens to Tailwind utilities
3. Keyframe definitions
4. A small allowlist of CSS classes that utilities cannot express: `.text-grad` (3-property gradient text with `-webkit-text-fill-color`), `.faq-open .faq-ans` (parent→child accordion `max-height` transition), `.step-rev` (direction:rtl alternating layout), `.ticker-track`, `.bar-fill`, `.blink-cursor`

**Do not add new CSS classes to `globals.css`** unless the styling genuinely requires vendor-prefixed multi-property combos or parent→child state selectors.

### Tailwind token reference

| Utility prefix | Values |
|---|---|
| `bg-*` / `text-*` / `border-*` | `bg`, `s1`–`s4`, `txt`, `txt2`, `txt3`, `accent`, `accent-l`, `violet`, `pink`, `emerald`, `sky`, `amber`, `danger` |
| `rounded-*` | `brand` (14px), `brand-sm` (9px) |
| `font-*` | `sans` (Nunito), `mono` (Fira Code) |
| `animate-*` | `fade-up`, `pulse-dot`, `ticker`, `grow`, `blink` |

Use `[animation-delay:Xs]` arbitrary property for staggered `animate-fade-up` sequences. Use `max-md:` / `max-lg:` for mobile-first overrides (Tailwind default breakpoints: `md` = 768px, `lg` = 1024px).

### `'use client'` usage

Add `"use client"` only when a component uses `useState`, `usePathname`, or other browser APIs. All other components are server components by default.

### Path alias

`@/` resolves to `src/` — e.g. `@/modules/home`, `@/shared/config/site`.

### Content language

All UI copy is in **Russian**.
