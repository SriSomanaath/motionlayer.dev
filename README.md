# motionlayer.dev

The complete design engineer syllabus. From zero to Rauno-level. 60 lessons, 12 months.

A clean, fast, secure dashboard built with Next.js 15, React 19, Tailwind v4, Geist, and Shiki.

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15.1 (App Router, React 19, Turbopack) |
| Language | TypeScript (strict, `noUncheckedIndexedAccess`) |
| Styling | Tailwind v4 + CSS variables (OKLCH) |
| Type | Geist Sans + Geist Mono (self-hosted via `geist`) |
| Icons | Lucide React |
| Motion | `motion` (Framer Motion v11+) |
| Code highlighting | Shiki, server-rendered |
| Theme | `next-themes` (3-state: light/dark/system) |

No database, no auth, no client-side secrets in this build.

## Develop

```bash
pnpm install
pnpm dev          # next dev --turbopack
pnpm typecheck    # strict TS, no emit
pnpm build        # production build
pnpm lint         # next lint (ESLint 9 flat)
```

Then open `http://localhost:3000`.

## Configure

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SITE_URL=https://motionlayer.dev
NEXT_PUBLIC_BUYMEACOFFEE_URL=  # Dodo Payments hosted checkout
NEXT_PUBLIC_X_URL=https://x.com/...
NEXT_PUBLIC_CONTACT_EMAIL=hi@motionlayer.dev
```

Every public var begins with `NEXT_PUBLIC_` — nothing else is exposed to the client. Server secrets land in this file only when there's a server need.

## Security baseline

This build runs without a login surface, but every other knob is on.

- **CSP** — strict; `default-src 'self'`, no third-party scripts, `frame-ancestors 'none'`.
- **HSTS** — `max-age=63072000; includeSubDomains; preload`.
- **X-Frame-Options: DENY**, **X-Content-Type-Options: nosniff**, **Referrer-Policy: strict-origin-when-cross-origin**.
- **Permissions-Policy** — camera, mic, geolocation, FLoC all denied.
- **Cross-Origin-Opener-Policy: same-origin**, **Cross-Origin-Resource-Policy: same-origin**.
- **No `X-Powered-By`** — `poweredByHeader: false`.
- **No source maps in production browser bundles**.
- **TypeScript strict** with `noUncheckedIndexedAccess`, no `any`, no `@ts-ignore`.
- **Static rendering** for everything — minimal server surface area.
- **Shiki runs at build-time** for code blocks — zero client-side JS for syntax highlighting.

## Add new lessons

Each lesson is a typed object in `content/lessons.ts`. To add lesson 07:

1. Append a new `Lesson` to the `lessons` array.
2. Slug becomes the route automatically (`/lessons/<slug>`).
3. Sidebar + index page pick it up.

## File layout

```
app/
  layout.tsx                    root html, fonts, theme, sidebar + topbar
  page.tsx                      home (hero + stages + phase 1 list)
  lessons/
    page.tsx                    all lessons index
    [slug]/page.tsx             individual lesson
  progress/page.tsx
  saved/page.tsx
  buy-me-a-coffee/page.tsx
  not-found.tsx
  globals.css
components/
  sidebar.tsx                   sticky left nav
  topbar.tsx                    theme toggle + feedback
  theme-provider.tsx
  theme-toggle.tsx              3-state segmented control
  logo.tsx
  code-block.tsx                Shiki SSR
  copy-button.tsx               only client component for copy UX
  ui/
    button.tsx
    badge.tsx
content/
  types.ts
  lessons.ts                    6 lessons, typed
lib/
  utils.ts
  code.ts                       cached Shiki highlighter
next.config.ts                  security headers
```

## License

MIT — author Ruhith.
