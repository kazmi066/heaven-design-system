# Heaven Design System

Heaven is a design system written in plain HTML and CSS, with a docs site and a Storybook.

## Components

- Accordion
- Alert
- Badge
- Breadcrumbs
- Button
- Card
- Checkbox input
- Date input
- Dialog
- Dropdown menu
- Error summary
- Fieldset
- File input
- Pagination
- Progress
- Radio input
- Range input
- Select input
- Skip link
- Steps
- Summary list
- Switch input
- Table
- Tabs
- Text input
- Textarea input

Each component lives in its own folder under `src/components` with a template, constants, types, and stories.

## Using it in a project

The package is not on npm yet. `npm pack` builds it into `heaven-design-system-0.1.0.tgz`, which you can install in another project. The docs site has a Get started page with the rest (`bun run docs`, then http://localhost:4330/get-started/).

`bun run build` writes the same files to `dist/`.

## Foundations

Design tokens are documented under `src/docs/foundations`: colors, typography, spacing, radius, shadows, motion, and z-index.

## Running Storybook

Storybook runs on Bun.

```bash
bun install
bun storybook
```

Open http://localhost:6006 to browse the components.

To build a static version:

```bash
bun run build-storybook
```

The build outputs to `storybook-static/`.

## Checks before a commit

A hook formats, lints, and type-checks what you commit, including the docs. It uses the project's TypeScript and version 5, which many editors still ship with, so your editor and the hook agree. Install both sets of packages first:

```bash
bun install
bun install --cwd docs
```

## Deployment

Pushes to `main` deploy both sites to GitHub Pages:

- Docs: https://kazmi066.github.io/heaven-design-system/
- Storybook: https://kazmi066.github.io/heaven-design-system/storybook/

The workflow is in `.github/workflows/deploy.yml`.

## License

[MIT](LICENSE). The bundled font, Atkinson Hyperlegible Next, has its own license, the [SIL Open Font License](src/css/fonts/LICENSE).
