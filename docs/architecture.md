# Architecture

## Application boundaries

This repository is a single Next.js Pages Router application. [package.json](../package.json) records the installed framework and tooling versions. The `@/` import alias resolves to the repository root through [tsconfig.json](../tsconfig.json).

| File or directory | Responsibility |
| --- | --- |
| [pages/index.tsx](../pages/index.tsx) | Home page composition, metadata, fonts, and static generation |
| [pages/_app.tsx](../pages/_app.tsx) | Global stylesheet import and page rendering |
| [pages/_document.tsx](../pages/_document.tsx) | HTML language, color-scheme metadata, and initial theme restoration |
| [components/](../components/) | Portfolio content and interactive UI |
| [styles/globals.css](../styles/globals.css) | Tailwind CSS 4 import, font mappings, theme tokens, and shared styles |
| [public/](../public/) | Directly served images and resume |
| [types/images.d.ts](../types/images.d.ts) | Image module declarations |

Keep section content in components and route composition in `pages/`. Use the existing Pages Router entry points when extending framework behavior.

## Rendering

The home page exports `getStaticProps` with empty props and a revalidation interval of 86,400 seconds. Portfolio content is imported from local components. A production build generates the initial page; later requests can trigger regeneration once the interval has elapsed.

Changes to hardcoded portfolio content require a new build and deployment. Revalidation does not retrieve edits from the source repository. Runtime regeneration requires a hosting environment that supports Next.js ISR.

Page metadata uses `next/head`. `DM_Sans` and `Space_Grotesk` are configured through `next/font/google` in the home page and exposed through CSS variables. Account for font downloading when diagnosing a production build failure in a restricted network environment.

## Theme lifecycle

1. CSS follows `prefers-color-scheme` when the root element has no explicit theme.
2. The script in `_document.tsx` reads the `portfolio-theme` local storage key and restores a saved `light` or `dark` value on `document.documentElement.dataset.theme`.
3. [ThemeToggle.tsx](../components/ThemeToggle.tsx) reads the theme through `useSyncExternalStore` and uses a stable `system` snapshot for server rendering.
4. The toggle updates the root attribute and storage, then dispatches `portfolio-theme-change` so subscribers update. Selecting system clears the explicit preference.

Keep the storage key, root attribute, event name, and CSS selectors consistent when changing this behavior. Check both first load and client interaction for hydration errors or theme flashes.

## Styling and interaction

Shared colors and surfaces use CSS custom properties in `globals.css`; components consume them through Tailwind utilities and shared classes. Follow those tokens when adding UI so every supported theme remains usable.

The home page includes a skip link and named sections. Preserve section anchors used by navigation. Interactive changes should retain accessible names, keyboard operation, visible focus, and reduced-motion behavior.

## Content and assets

Update profile information in the corresponding section component. Resume downloads use `/Resume.pdf`, which resolves to `public/Resume.pdf`. Keep assets referenced by public URL in `public/`; imported source assets can remain in `assets/`.

Contact actions currently use email and telephone links in [Contact.tsx](../components/Contact.tsx). There is no contact form submission service to configure.

## Maintaining this document

Update this file when rendering, theme persistence, route structure, or asset conventions change. Keep framework-specific instructions and documentation links in [AGENTS.md](../AGENTS.md), and operational steps in the [development workflow](development.md).
