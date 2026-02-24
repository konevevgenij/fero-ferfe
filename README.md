# Феро-Ферфе

Website for Fero-Ferfe, a steel and iron import/export company based in Skopje, North Macedonia.

Built with Next.js 16, Tailwind CSS 4, and shadcn/ui.

## Setup

**Prerequisites:** Node.js 22, pnpm

```bash
pnpm install
```

## Development

```bash
pnpm dev          # Start dev server (Turbopack)
pnpm build        # Production build
pnpm start        # Start production server
```

## Lint & Format

Uses [Biome](https://biomejs.dev/) for linting, formatting, and import sorting.

```bash
pnpm lint         # Check for issues
pnpm lint:fix     # Auto-fix issues
```

## Type Check

```bash
pnpm typecheck
```

## CI

GitHub Actions runs on push to `main` and on pull requests:

1. `biome ci .` — lint + format check (strict, fails on any issue)
2. `tsc --noEmit` — TypeScript type check
3. `next build` — production build

Run locally:

```bash
pnpm run ci
```

## Git Hooks (Lefthook)

- **pre-commit:** Biome check on staged files + typecheck
- **pre-push:** Full Biome check + typecheck

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout (header + footer)
    page.tsx            # Home page
    not-found.tsx       # 404 page
    za-nas/page.tsx     # About page
    kontakt/page.tsx    # Contact page
    globals.css         # Design tokens + Tailwind config
  components/
    layout/
      header.tsx        # Sticky header with mobile nav
      footer.tsx        # Footer with contact + social links
    sections/           # Page section components
    ui/                 # shadcn/ui primitives
  lib/
    utils.ts            # cn() utility
public/
  images/               # Product images
  icons/                # SVG icons
  pdfs/                 # Downloadable product catalogs
  photos/               # Background photos
  logos/                 # Company logos
```

## Deployment

Deploy to any platform supporting Next.js (Vercel, Netlify, Docker, etc.):

```bash
pnpm build
pnpm start
```

For static export, set `output: 'export'` in `next.config.ts`.
