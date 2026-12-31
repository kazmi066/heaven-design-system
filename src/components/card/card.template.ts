const HEADING = ":is(h2, h3, h4, h5, h6)";
const primaryLink = (pseudo = ""): string =>
  `> ${HEADING} > a${pseudo}, > :is(hgroup, header) > ${HEADING} > a${pseudo}`;
const INTERACTIVE = [
  "a",
  "button",
  "input",
  "select",
  "textarea",
  "summary",
  "label",
  "audio[controls]",
  "video[controls]",
  "[tabindex]",
  "hds-button",
  "hds-text-input",
  "hds-textarea-input",
  "hds-select-input",
  "hds-checkbox-input",
  "hds-radio-input",
  "hds-switch-input",
  "hds-range-input",
  "hds-file-input",
  "hds-date-input",
  "hds-accordion",
  "hds-breadcrumbs",
  "hds-pagination",
  "hds-tabs",
].join(", ");

export const cssText = (): string => `
    hds-card {
      --_padding: var(--hds-space-lg);
      --_radius: var(--hds-radius-2xl);
      --_bg: var(--hds-color-surface);
      --_fg: var(--hds-color-text);
      --_fg-weak: var(--hds-color-text-weak);
      --_link: var(--hds-color-text-accent);
      --_border: var(--hds-color-border);
      --_border-hover: var(--hds-color-border-hover);
      --_shadow: var(--hds-shadow-sm);
      container-type: inline-size;
      isolation: isolate;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      min-inline-size: 0;
      border: 1px var(--hds-border-style-solid) var(--_border);
      border-radius: var(--_radius);
      padding: var(--_padding);
      background: var(--_bg);
      color: var(--_fg);
      box-shadow: var(--_shadow);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: break-word;
    }

    hds-card:is([tone="soft"], [tone="solid"]) {
      --_border: transparent;
      --_border-hover: transparent;
      --_shadow: none;
    }

    hds-card[tone="soft"] {
      --_bg: var(--hds-color-accent-soft);
      --_fg: var(--hds-color-text-on-accent-soft);
      --_fg-weak: var(--hds-color-text-on-accent-soft);
    }

    hds-card[tone="solid"] {
      --_bg: var(--hds-color-highlight);
      --_fg: var(--hds-color-text-on-highlight);
      --_fg-weak: var(--hds-color-text-on-highlight);
      --_link: var(--hds-color-text-on-highlight);
    }

    /* The page focus color can vanish against the highlight fill. */
    hds-card[tone="solid"] > * {
      --hds-color-focus: var(--hds-color-text-on-highlight);
    }

    hds-card[tone="solid"] a {
      color: inherit;
    }

    hds-card[hidden] {
      display: none;
    }

    hds-card > * {
      margin: 0;
    }

    hds-card > :is(img, picture, video, svg):first-child {
      display: block;
      box-sizing: border-box;
      inline-size: calc(100% + 2 * var(--_padding));
      max-inline-size: none;
      block-size: auto;
      aspect-ratio: 16 / 9;
      margin-block: calc(var(--_padding) * -1) 0;
      margin-inline: calc(var(--_padding) * -1);
      border-start-start-radius: calc(var(--_radius) - 1px);
      border-start-end-radius: calc(var(--_radius) - 1px);
      object-fit: cover;
      overflow: clip;
    }

    hds-card > picture:first-child > img {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      object-fit: cover;
    }

    hds-card > ${HEADING},
    hds-card > :is(hgroup, header) > ${HEADING} {
      margin: 0;
      color: var(--_fg);
      font-size: var(--hds-font-size-md);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
    }

    hds-card > :is(hgroup, header) {
      display: flex;
      flex-direction: column;
      gap: var(--hds-space-2xs);
    }

    hds-card > :is(p, ul, ol, dl, div),
    hds-card > :is(hgroup, header) > p {
      color: var(--_fg-weak);
    }

    hds-card > footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--hds-space-xs);
      margin-block-start: auto;
      padding-block-start: var(--hds-space-xs);
    }

    hds-card:has(${primaryLink()}) :is(${INTERACTIVE}) {
      position: relative;
      z-index: var(--hds-z-10);
    }

    hds-card > ${HEADING} > a,
    hds-card > :is(hgroup, header) > ${HEADING} > a {
      position: static;
      z-index: auto;
      color: var(--_link);
      text-decoration: underline;
      text-decoration-color: transparent;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;

      &::after {
        position: absolute;
        inset: 0;
        border-radius: var(--_radius);
        content: "";
      }

      &:focus-visible {
        outline: none;
      }
    }

    hds-card:has(${primaryLink(":focus-visible")}) {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    @media (hover: hover) {
      hds-card:has(${primaryLink(":hover")}) {
        border-color: var(--_border-hover);
        box-shadow: var(--hds-shadow-md);
      }

      hds-card > ${HEADING} > a:hover,
      hds-card > :is(hgroup, header) > ${HEADING} > a:hover {
        text-decoration-color: currentColor;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-card {
        transition-property: border-color, box-shadow, translate, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      hds-card > ${HEADING} > a,
      hds-card > :is(hgroup, header) > ${HEADING} > a {
        transition: text-decoration-color var(--hds-duration-normal)
          var(--hds-ease-out);
      }

      hds-card:has(${primaryLink(":active")}) {
        scale: 0.99;
      }

      @media (hover: hover) {
        hds-card:has(${primaryLink(":hover:not(:active)")}) {
          translate: 0 -2px;
        }
      }
    }

    @media (forced-colors: active) {
      hds-card {
        border-color: CanvasText;
      }

      hds-card > ${HEADING} > a,
      hds-card > :is(hgroup, header) > ${HEADING} > a {
        text-decoration-color: currentColor;
      }
    }
`;

export const css = (): string => `
  <style id="hds-card-styles">
${cssText()}
  </style>
`;

const Template = {
  render(): string {
    return css();
  },
};

export default Template;
