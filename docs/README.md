# Heaven docs site

The public docs, built with Astro as static files. Storybook stays the internal workshop.

```bash
cd docs && bun install
```

From the repository root:

- `bun run docs` starts the site on http://localhost:4330.
- `bun run docs:build` writes it to `docs/dist`.
- `bun run docs:check` checks types and `.astro` formatting.

Run these one at a time. They share a cache, and two at once can fail.

## Add a component page

1. Copy `src/content/button.ts` and describe the component. Import its options from `../src/components/<name>/<name>.constants.ts` instead of typing them.
2. Add it to the list in `src/content/index.ts`.

That creates the page, its Markdown version, and its menu link.

## How demos work

Each demo runs in its own small page, `/preview/`, inside a frame. Theme, palette, direction, and text size are set on that page's root, so they behave as they would on a real site. Browsers do not let a page turn on reduced motion, so `src/scripts/reduced-motion.ts` rewrites those media queries inside the preview.

Palettes are read from `../src/css/tokens.css`. When it has only one, the palette menus are switched off.
