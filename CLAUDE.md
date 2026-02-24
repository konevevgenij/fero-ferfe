# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Corporate website for Fero-Ferfe, a steel/iron import-export company in Skopje, North Macedonia. Built with Next.js 16, React 19, Tailwind CSS 4, and shadcn/ui.

## Commands

```bash
pnpm dev          # Dev server with Turbopack
pnpm build        # Production build
pnpm typecheck    # TypeScript type check (tsc --noEmit)
pnpm lint         # Biome check (lint + format + import sort)
pnpm lint:fix     # Biome auto-fix
pnpm run ci       # Full CI pipeline: biome ci + typecheck + build
```

## Architecture

**App Router with i18n:** All pages live under `src/app/[locale]/`. The `[locale]` param is `"mk"` (default) or `"en"`. next-intl handles routing, with localized pathnames defined in `src/i18n/routing.ts` (e.g., `/about` → `/za-nas` in Macedonian).

**Translation files:** `messages/en.json` and `messages/mk.json`. Translations are organized by namespace (Header, Footer, Hero, Products, etc.).

**Component patterns:**
- Server components (default): use `setRequestLocale(locale)` + `getTranslations(namespace)` for i18n
- Client components (`"use client"`): use `useTranslations(namespace)` hook
- Use `Link` / `useRouter` / `usePathname` from `@/i18n/navigation` (not from `next/link`) for locale-aware routing

**Component organization:**
- `src/components/ui/` — shadcn/ui primitives (Button, Card, Input, etc.)
- `src/components/sections/` — page sections (Hero, Products, ContactForm, etc.)
- `src/components/layout/` — Header, Footer, LanguageSwitcher

**Styling:** Tailwind CSS 4 with CSS custom properties as design tokens in `src/app/globals.css`. Use `cn()` from `@/lib/utils` for conditional class merging.

**Path alias:** `@/*` maps to `./src/*`.

## Code Style

- **Formatter:** Biome with tab indentation
- **Import sorting:** Biome `organizeImports` (automatic)
- **Lefthook git hooks:** pre-commit runs Biome on staged files + typecheck; pre-push runs full Biome check + typecheck
- **shadcn/ui config:** new-york style, lucide icons, RSC enabled (see `components.json`)

## Adding shadcn/ui Components

```bash
pnpm dlx shadcn@latest add <component-name>
```
