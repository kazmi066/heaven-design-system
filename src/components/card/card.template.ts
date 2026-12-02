const HEADING = ":is(h2, h3, h4, h5, h6)";
const PRIMARY_LINK = `${HEADING} > a`;

export const css = (): string => `
  <style id="hds-card-styles">
    hds-card {
      --_padding: var(--hds-space-lg);
      --_radius: var(--hds-radius-xl);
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
      transition-property: border-color, box-shadow, translate, scale;
      transition-duration: var(--hds-duration-normal);
      transition-timing-function: var(--hds-ease-out);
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
      margin: calc(var(--_padding) * -1) calc(var(--_padding) * -1) 0;
      border-start-start-radius: calc(var(--_radius) - 1px);
      border-start-end-radius: calc(var(--_radius) - 1px);
      object-fit: cover;
    }

    hds-card > ${HEADING},
    hds-card > :is(hgroup, header) ${HEADING} {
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

    hds-card ${PRIMARY_LINK} {
      color: var(--hds-color-text-accent);
      text-decoration: underline;
      text-decoration-color: transparent;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;
      transition: text-decoration-color var(--hds-duration-normal)
        var(--hds-ease-out);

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

    hds-card:has(${PRIMARY_LINK})
      :is(a, button, input, select, textarea, [tabindex], hds-button):not(
        ${PRIMARY_LINK}
      ) {
      position: relative;
      z-index: 1;
    }

    hds-card:has(${PRIMARY_LINK}:focus-visible) {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    hds-card:has(${PRIMARY_LINK}:active) {
      scale: 0.99;
    }

    @media (hover: hover) {
      hds-card:has(${PRIMARY_LINK}:hover) {
        border-color: var(--hds-color-border-hover);
        box-shadow: var(--hds-shadow-md);
      }

      hds-card ${PRIMARY_LINK}:hover {
        text-decoration-color: currentColor;
      }
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
      hds-card:has(${PRIMARY_LINK}:hover:not(:active)) {
        translate: 0 -2px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      hds-card,
      hds-card ${PRIMARY_LINK} {
        transition-duration: var(--hds-duration-instant);
      }

      hds-card:has(${PRIMARY_LINK}:active) {
        scale: none;
      }
    }

    @media (forced-colors: active) {
      hds-card {
        border-color: CanvasText;
      }

      hds-card ${PRIMARY_LINK} {
        text-decoration-color: currentColor;
      }
    }
  </style>
`;

const Template = {
  render(): string {
    return css();
  },
};

export default Template;
