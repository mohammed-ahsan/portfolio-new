# Sadi's Portfolio

A responsive personal portfolio built with Next.js Pages Router, React, TypeScript, and Tailwind CSS 4. It includes experience, skills, education, contact links, a downloadable resume, and system, light, and dark themes.

## Quick start

Use Node.js 24, as specified in [.nvmrc](.nvmrc), and npm. The minimum supported Node.js version is declared in [package.json](package.json).

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). If that port is occupied, use the address printed by the development server.

## Commands

Run commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build after building |

Both `package-lock.json` and `yarn.lock` currently exist. The commands in these docs use npm; avoid regenerating either lockfile unless dependency changes are part of the task.

## Project structure

```text
pages/                Route entry points, App, and HTML Document
components/           Portfolio sections and reusable UI
styles/globals.css    Tailwind setup, theme tokens, and global styles
public/               Files served directly, including images and Resume.pdf
assets/               Source assets
types/                Shared TypeScript declarations
docs/                 Architecture and development workflow
AGENTS.md             Repository instructions for coding agents
```

## Update portfolio content

| Content | Location |
| --- | --- |
| Introduction and profile | [Hero](components/Hero.tsx), [About](components/About.tsx) |
| Work history | [Experience](components/Experience.tsx) |
| Skills and education | [Skills](components/Skills.tsx), [Education](components/Education.tsx) |
| Contact details | [Contact](components/Contact.tsx) |
| Navigation and resume link | [Header](components/Header.tsx) |
| Downloadable resume | [public/Resume.pdf](public/Resume.pdf) |
| Page title, metadata, and section order | [pages/index.tsx](pages/index.tsx) |
| Colors and shared styles | [styles/globals.css](styles/globals.css) |

Files in `public/` use root-relative URLs: `public/Resume.pdf` is served at `/Resume.pdf`.

## Rendering and themes

The home page uses `getStaticProps` with `revalidate: 86400`. It is generated at build time and becomes eligible for regeneration after 24 hours when requested; this is not a scheduled daily rebuild.

The theme defaults to the operating system preference. The header control cycles through system, light, and dark modes. Explicit choices are stored in local storage, and an early document script restores the saved choice before React hydrates.

Navigation remains visible on small screens. Carousels keep cards the same size within each stack and support arrow buttons, pagination, keyboard arrows, and horizontal touch swipes. Their border glow and subtle tilt activate on mouse hover or keyboard focus; devices without hover activate the treatment when the carousel is in view. Reduced-motion preferences disable the tilt and slide transitions.

See [architecture](docs/architecture.md) for the relevant files and behavior.

## Development and agents

Start with [AGENTS.md](AGENTS.md) for repository instructions and the installed Next.js documentation references. This project uses the Pages Router; consult the matching bundled documentation before changing framework code.

- [Development workflow](docs/development.md): scope, implementation, validation, and review.
- [Architecture](docs/architecture.md): rendering, theme behavior, assets, and component boundaries.
- [Task template](docs/task-template.md): an optional working record for changes spanning multiple steps or sessions.

For application code changes, run `npm run lint` and `npm run typecheck`. Also run `npm run build` when changing routing, rendering, dependencies, or build configuration. Use the workflow's browser checklist for UI changes.
