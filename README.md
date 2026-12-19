# Sadi — Portfolio

A responsive personal portfolio built with Next.js Pages Router, React, TypeScript, and Tailwind CSS 4.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and production

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Rendering strategy

The public portfolio is generated as static HTML with `getStaticProps`. Incremental Static Regeneration refreshes the page after 24 hours when it is next requested. There is no request-specific or private content, so rendering the portfolio on every request with SSR would add latency without improving the experience.

## Theme and content

The theme follows the operating system by default. The header control cycles between system, light, and dark modes and remembers an explicit choice in local storage. Portfolio sections live in `components/`; the `pages/` directory contains route entry points only. Update the resume in `public/Resume.pdf` and the experience and profile content in the corresponding components.
