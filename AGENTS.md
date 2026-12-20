# Repository guidance

## Scope and project

These instructions apply throughout this repository. Follow the user's current request and any more specific instructions in the directory being changed.

This is a personal portfolio built with Next.js Pages Router, React, TypeScript, and Tailwind CSS 4. See [README.md](README.md) for setup and content editing guidance, and [package.json](package.json) for installed versions and scripts.

## Development documentation

- [Architecture](docs/architecture.md): application boundaries, rendering, themes, and assets.
- [Development workflow](docs/development.md): task scoping, implementation, validation, and handoff.
- [Task template](docs/task-template.md): optional progress and evidence record for work spanning multiple steps or sessions.

Read the documents relevant to the task. Keep repository-wide instructions here and task-specific progress in a separate task record.

## Repository map

| Location | Purpose |
| --- | --- |
| `pages/` | Route entry points, shared App, and HTML Document |
| `components/` | Portfolio sections and reusable UI |
| `styles/globals.css` | Tailwind import, theme tokens, and global styles |
| `public/` | Public files, including images and the downloadable resume |
| `assets/` | Source assets |
| `types/` | Shared TypeScript declarations |

## Development conventions

- Keep changes focused on the request and preserve unrelated working-tree changes.
- Use the existing Pages Router conventions. Keep page metadata in `next/head`, shared initialization in `pages/_app.tsx`, and document markup in `pages/_document.tsx`.
- Preserve the home page's static generation and 24-hour revalidation unless the task requires a rendering change.
- Follow nearby TypeScript and React patterns: functional components, explicit prop types, single quotes, and no semicolons. Use the configured `@/` alias for imports from the repository root where appropriate.
- Reuse the theme variables in `styles/globals.css`. Check system, light, and dark themes when changing colors or theme behavior.
- Preserve semantic HTML, keyboard access, visible focus, and reduced-motion support when changing interactive UI.
- Keep browser-only APIs out of server rendering paths and avoid hydration differences.
- Update [README.md](README.md) when setup, commands, or documented behavior changes.

## Commands and validation

Run commands from the repository root. Use the Node.js version required by `package.json` and check `.nvmrc` when configuring the environment.

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies when needed |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run build` | Create a production build |
| `npm run start` | Serve an existing production build |

For application code changes, run lint and type checking. Run a production build for changes to routing, rendering, dependencies, or build configuration. For UI changes, check the affected interactions and responsive layout in the browser when available. For documentation-only changes, verify paths and Markdown formatting; application checks are unnecessary.

Report the checks performed and any failures or checks that could not be run.

## Framework documentation

Read the relevant documentation bundled with the installed Next.js version before changing framework code. Start with the Pages Router references below. Paths are relative to this file and require installed dependencies.

| Topic | Local documentation |
| --- | --- |
| Router overview | [Pages Router](node_modules/next/dist/docs/pages/index.md) |
| Structure | [Project structure](node_modules/next/dist/docs/pages/getting-started/project-structure.md) |
| Routes and layouts | [Pages and layouts](node_modules/next/dist/docs/pages/building-your-application/routing/pages-and-layouts.md) |
| Shared App | [Custom App](node_modules/next/dist/docs/pages/building-your-application/routing/custom-app.md) |
| HTML Document | [Custom Document](node_modules/next/dist/docs/pages/building-your-application/routing/custom-document.md) |
| Static rendering | [getStaticProps](node_modules/next/dist/docs/pages/api-reference/functions/get-static-props.md) |
| Revalidation | [Incremental Static Regeneration](node_modules/next/dist/docs/pages/guides/incremental-static-regeneration.md) |
| Styling | [CSS and Tailwind CSS](node_modules/next/dist/docs/pages/getting-started/css.md) |
| Images | [Image optimization](node_modules/next/dist/docs/pages/getting-started/images.md) |

Some bundled pages contain only frontmatter with a `source` field. For those pages, read the corresponding file under `node_modules/next/dist/docs/` (for example, `source: app/getting-started/css` points to `app/getting-started/css.md`) and apply the guidance relevant to the Pages Router.

## Next.js-managed instructions

The blocks below are maintained by the installed Next.js CLI. Preserve their markers and contents; add project-specific guidance above them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
