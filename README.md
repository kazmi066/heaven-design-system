# Heaven Design System

Accessible web components and design tokens for public services, written in plain HTML and CSS. They work with any framework, or with none.

[Docs](https://kazmi066.github.io/heaven-design-system/) | [Storybook](https://kazmi066.github.io/heaven-design-system/storybook/)

## Install

```bash
npm install heaven-design-system
```

Import the styles and the components once, in the file that starts your app:

```js
import "heaven-design-system/css/main.css";
import "heaven-design-system";
```

Then write the tags:

```html
<form action="/apply" method="post">
  <hds-text-input label="Full name" name="name" required></hds-text-input>
  <hds-button type="submit">Continue</hds-button>
</form>
```

You can also import one component at a time, such as `heaven-design-system/button`. [Get started](https://kazmi066.github.io/heaven-design-system/get-started/) covers pages without a build step, themes, React, and Vue.

Heaven is at an early version, so details can still change. It is tested in Chrome, Firefox, and WebKit (the engine behind Safari), but not yet on real phones or with a screen reader.

## Components

- Accordion
- Alert
- Badge
- Breadcrumbs
- Button
- Card
- Checkbox input
- Combobox
- Command menu
- Date input
- Dialog
- Drawer
- Dropdown menu
- Error summary
- Fieldset
- File input
- Link
- Number input
- Pagination
- Popover
- Progress
- Radio input
- Range input
- Search
- Segmented control
- Select input
- Skip link
- Steps
- Summary list
- Switch input
- Table
- Tabs
- Text input
- Textarea input
- Time input
- Toast
- Tooltip

## Working on Heaven

Each component lives in its own folder under `src/components` with a template, constants, types, and stories.

`bun run build` writes the package to `dist/`.

### Foundations

Design tokens are documented under `src/docs/foundations`: colors, typography, spacing, radius, shadows, motion, and z-index.

### Running Storybook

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

### Checks before a commit

A hook formats, lints, and type-checks what you commit, including the docs. It uses the project's TypeScript and version 5, which many editors still ship with, so your editor and the hook agree. Install both sets of packages first:

```bash
bun install
bun install --cwd docs
```

### Deployment

Pushes to `main` deploy both sites to GitHub Pages:

- Docs: https://kazmi066.github.io/heaven-design-system/
- Storybook: https://kazmi066.github.io/heaven-design-system/storybook/

The workflow is in `.github/workflows/deploy.yml`.

### Publishing to npm

Raise the `version` in `package.json`, then run `npm publish`. It runs the checks and builds the package first.

## License

[MIT](LICENSE). The bundled font, Atkinson Hyperlegible Next, has its own license, the [SIL Open Font License](src/css/fonts/LICENSE).
