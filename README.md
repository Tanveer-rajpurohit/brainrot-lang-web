# BrainRot Lang — Web

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat)]()

The official website and documentation for **BrainRot Lang** — a fully functional interpreted programming language where every keyword is an internet meme.

Built with Next.js 15, TypeScript, Tailwind CSS 4, and GSAP animations.

---

## What's on the Site

| Page | Description |
|---|---|
| `/` | Landing page — hero, live code preview, feature grid, keyword table, install guide |
| `/docs` | Full language documentation |
| `/docs/quickstart` | Get up and running in 5 minutes |
| `/docs/syntax` | All syntax rules and constructs |
| `/docs/keywords` | Complete keyword reference |
| `/docs/types` | Data types (numbers, strings, booleans, null) |
| `/docs/grammar` | Formal grammar of the language |
| `/docs/ast` | AST node reference |
| `/docs/cli` | CLI commands (`run`, `tokens`, `ast`, `help`) |
| `/docs/install` | Installation guide for Windows, Mac, Linux |
| `/docs/examples` | Example programs |
| `/docs/errors` | Error reference |
| `/docs/flags` | CLI flags reference |

---

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4**
- **GSAP** + ScrollTrigger — scroll-driven animations
- **Lucide React** — icons
- Light / Dark mode — CSS variable-based theming

---

## Local Development

```bash
# Clone
git clone https://github.com/Tanveer-rajpurohit/brainrot-lang.git
cd brainrot-lang/brainrot-lang-web

# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

The site is designed to deploy on **Vercel** — push to main and it deploys automatically.

---

## Project Structure

```
brainrot-lang-web/
├── src/
│   └── app/
│       ├── page.tsx              ← Landing page
│       ├── layout.tsx            ← Root layout + fonts
│       ├── globals.css           ← CSS variables (light/dark theme)
│       └── docs/
│           ├── page.tsx          ← Docs index
│           ├── layout.tsx        ← Docs sidebar layout
│           ├── quickstart/
│           ├── syntax/
│           ├── keywords/
│           ├── types/
│           ├── grammar/
│           ├── ast/
│           ├── cli/
│           ├── install/
│           ├── examples/
│           ├── errors/
│           └── flags/
├── components/
│   ├── MacWindow.tsx             ← Animated Mac-style code window
│   └── ThemeToggle.tsx           ← Light/dark toggle
├── lib/                          ← Shared utilities
├── public/                       ← Static assets
└── next.config.ts
```

---

## Related

- [BrainRot Lang (compiler)](https://github.com/Tanveer-rajpurohit/brainrot-lang) — the Go interpreter and CLI
- [VS Code Extension](https://github.com/Tanveer-rajpurohit/brainrot-lang) — syntax highlighting for `.brt` files

---

## License

MIT — built with love and sigma rizz.
