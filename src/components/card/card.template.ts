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
  "hds-accordion",
  "hds-breadcrumbs",
  "hds-pagination",
  "hds-tabs",
].join(", ");

export const cssText = (): string => `
    hds-card {
      --_padding: var(--hds-space-lg);
      --_radius: var(--hds-radius-xl);
      container-type: inline-size;
      isolation: isolate;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      min-inline-size: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: var(--_radius);
      padding: var(--_padding);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: break-word;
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
      color: var(--hds-color-text);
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
      color: var(--hds-color-text-weak);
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
      color: var(--hds-color-text-accent);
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
        border-color: var(--hds-color-border-hover);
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
