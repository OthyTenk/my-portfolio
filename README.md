<div align="center">
  <h1>🚀 OkDo's Portfolio</h1>
  <p>A personal portfolio built with Next.js 16 and Sanity CMS — live at <a href="https://ver41.com">ver41.com</a></p>

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Sanity](https://img.shields.io/badge/Sanity-5.31-F03E2F?style=flat-square&logo=sanity)](https://www.sanity.io/)
[![pnpm](https://img.shields.io/badge/pnpm-12.23.0-F69220?style=flat-square&logo=pnpm)](https://pnpm.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

</div>

---

## 📸 Screenshot

![Portfolio Preview](https://github.com/OthyTenk/my-portfolio/assets/34827155/b6da77c6-cb83-43fd-a99e-788d4e0513d6)

---

## ✨ Features

- **🎬 Animated hero**: the name rises word by word, the text fades in from a blur, the social links pop in one after another, and the portrait floats inside a turning gradient ring and leans toward the mouse. Everything honours `prefers-reduced-motion`.
- **🎠 Recent projects carousel** on the home page: newest first, three at a time, a new set every five seconds. It holds still while hovered, focused or off screen, has prev / pause / next buttons, and never turns by itself for visitors who ask for reduced motion.
- **🗂️ Projects**: `/projects` lists every project newest first. Each project page has a screenshot slider (swipe, arrows, ← → keys, thumbnails, captions), a rich-text write-up and related projects.
- **🧩 Tech stacks**: projects grouped by technology, with a page per stack at `/tech-stacks/[slug]`.
- **✉️ Contact form**: messages are saved as `message` documents in Sanity through `/api/contact`.
- **🗄️ Embedded Sanity Studio** at `/studio`.
- **🔍 SEO**: per-page metadata, Open Graph and Twitter cards, JSON-LD, `sitemap.xml`, `robots.txt` and a web manifest.
- **🌗 Dark mode** with `next-themes`, and **📊 Vercel Analytics**.

---

## 🛠️ Tech Stack

| Area            | Packages                                                                                                                                                                |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework       | [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack), [React 19.3](https://react.dev/)                                                                         |
| Language        | [TypeScript 5.9](https://www.typescriptlang.org/)                                                                                                                       |
| Styling         | [Tailwind CSS 3.4](https://tailwindcss.com/) with the typography and forms plugins                                                                                      |
| UI              | [@headlessui/react 2.2](https://headlessui.com/), [next-themes 0.4](https://github.com/pacocoursey/next-themes)                                                          |
| CMS             | [Sanity 5.31](https://www.sanity.io/), [next-sanity 12.4](https://github.com/sanity-io/next-sanity), [@sanity/image-url 2.2](https://github.com/sanity-io/image-url) |
| Content         | [@portabletext/react 6.2](https://github.com/portabletext/react-portabletext), [date-fns 4.4](https://date-fns.org/)                                                     |
| Analytics       | [@vercel/analytics 1.6](https://vercel.com/analytics)                                                                                                                   |
| Package manager | [pnpm 12.23.0](https://pnpm.io/)                                                                                                                                        |

---

## 📁 Project Structure

```
my-portfolio/
├── app/
│   ├── (site)/                  # The public site
│   │   ├── components/          # Hero portrait, projects carousel, project gallery, cards, nav…
│   │   ├── projects/            # /projects and /projects/[slug]
│   │   ├── tech-stacks/         # /tech-stacks and /tech-stacks/[slug]
│   │   ├── contact/             # Contact page
│   │   ├── admin/               # Link to the Studio
│   │   ├── layout.tsx
│   │   └── page.tsx             # Home page
│   ├── (studio)/studio/[[...index]]/  # Embedded Sanity Studio
│   ├── api/contact/route.ts     # Saves contact messages to Sanity
│   ├── schemas/                 # Sanity schemas: profile, project, category, message
│   ├── types/                   # Shared TypeScript types
│   ├── utils/                   # Sanity client, image URLs, Portable Text components, constants
│   ├── layout.tsx               # Root layout (fonts, theme, analytics)
│   ├── globals.css
│   ├── sitemap.ts, robots.ts, manifest.ts
│   └── not-found.tsx
├── public/                      # Static images and social icons
├── sanity-project/              # Standalone Studio (older schemas, see below)
├── sanity.config.ts             # Config of the embedded Studio
├── sanity.types.ts              # Generated Sanity types (`pnpm typegen`)
├── next.config.ts
├── tailwind.config.ts           # Theme, colours and animations
├── pnpm-workspace.yaml          # pnpm settings: allowed build scripts, dependency overrides
├── vercel.json                  # Vercel install and build commands
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.9 or newer (22 LTS recommended)
- **pnpm 12.23.0** — pinned in `package.json`. With Corepack enabled (`corepack enable`) the pinned version runs automatically. pnpm 10 and older cannot read this lockfile.
- A **Sanity** project ([sanity.io](https://www.sanity.io), free)

### Setup

1. **Clone and install**

   ```bash
   git clone https://github.com/OthyTenk/my-portfolio.git
   cd my-portfolio
   pnpm install
   ```

2. **Configure the environment**

   ```bash
   cp .env.example .env.local
   ```

   | Variable                         | Purpose                                                                            |
   | -------------------------------- | ---------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project ID                                                                  |
   | `NEXT_PUBLIC_SANITY_DATASET`     | Dataset, e.g. `production`                                                         |
   | `NEXT_PUBLIC_SANITY_API_VERSION` | API version date, e.g. `2026-01-17`                                                |
   | `SANITY_API_TOKEN`               | A token with write access; only the contact form uses it. Keep it out of the repo. |

3. **Allow the Studio's origin in Sanity**

   In [sanity.io/manage](https://www.sanity.io/manage) → your project → API → CORS origins, add `http://localhost:3000` (and later your production URL) **with credentials allowed**. Without it `/studio` asks you to register the studio instead of loading.

4. **Run it**

   ```bash
   pnpm dev
   ```

   - Site: [http://localhost:3000](http://localhost:3000)
   - Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

### Scripts

| Command        | What it does                                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`     | Development server                                                                                                         |
| `pnpm build`   | Production build                                                                                                           |
| `pnpm start`   | Serve the production build                                                                                                 |
| `pnpm typegen` | Regenerate `sanity.types.ts` from the schemas                                                                              |
| `pnpm lint`    | Currently broken: Next.js 16 removed `next lint`, and `.eslintrc.json` predates ESLint 9's flat config. Use `tsc --noEmit`. |

---

## 📝 Content Model

Everything on the site is edited in the Studio:

- **Profile** — name, headline, bio (Portable Text), photo, email and social links. The home page uses the first profile.
- **Project** — title, slug, short overview, description (Portable Text with images), main image, **gallery** (extra screenshots with alt text and a caption, shown in the slider after the main image), live link, tech-stack categories and **date** (sorts the lists, newest first).
- **Category** — a technology, optionally under a parent group (e.g. _React.js_ under _Framework & library_), with an icon.
- **Message** — written by the contact form.

`sanity-project/` holds a standalone Studio with an older copy of the schemas (no project description or gallery). The embedded Studio at `/studio` uses `app/schemas` and is the one to edit content with.

---

## 🎨 Customization

- **Colours, fonts and animations**: `tailwind.config.ts`. The hero and carousel animations (`reveal-up`, `blur-in`, `pop-in`, `portrait-in`, `float`, `drift`, `spin-slow`, `shine`, `slide-in-left/right`) are defined there.
- **Global styles and dark mode**: `app/globals.css` and the `dark:` variants in components.
- **Site URL** used in metadata and the sitemap: `app/utils/constants.ts`.

---

## 🔒 Dependencies & Security

- `pnpm audit` reports no known vulnerabilities.
- `pnpm-workspace.yaml` holds the dependency **overrides** that patch vulnerable packages pinned deep in Sanity's CLI, styled-components and the Tailwind typography plugin; each one has a comment saying why. (pnpm 11+ no longer reads the `pnpm` field of `package.json`.)
- pnpm 12's supply-chain defaults are on: a package version published less than a day ago is not installed, and dependency build scripts only run when listed under `allowBuilds`.

---

## 🚢 Deployment

The site is deployed on [Vercel](https://vercel.com).

1. Import the repository in Vercel. Next.js is detected automatically.
2. Add the four environment variables above to the Vercel project.
3. Add the production URL to the Sanity project's CORS origins (with credentials) so `/studio` works there.

`vercel.json` runs the install and build with **pnpm 12.23.0** via `npx`, because the pnpm bundled with Vercel's build image cannot read a pnpm 12 lockfile. When you change `packageManager` in `package.json`, change the version in `vercel.json` too.

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes
4. Push the branch and open a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 📄 License

MIT — see [LICENSE](LICENSE).

---

## 👨‍💻 Author

**OkDo** — [GitHub @OthyTenk](https://github.com/OthyTenk) · [ver41.com](https://ver41.com)

Questions or problems: open an [issue](https://github.com/OthyTenk/my-portfolio/issues). Security reports: see [SECURITY.md](SECURITY.md).
