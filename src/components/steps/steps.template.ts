import { linkStyles } from "../shared/styles.js";

const CHECK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m5 10.5 3.5 3.5L15 6.5%22/%3E%3C/svg%3E')";

const STEP = "hds-steps > ol > li";
const DONE = `:is(hds-steps[complete] > ol > li, ${STEP}:has(~ [aria-current="step"]))`;

export const cssText = (): string => `
    hds-steps {
      --_marker: 2rem;
      display: block;
      container-type: inline-size;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: break-word;
    }

    hds-steps[hidden] {
      display: none;
    }

    hds-steps > ol {
      display: grid;
      counter-reset: hds-step;
      margin: 0;
      padding: 0;
      /* An empty marker, because "none" stops Safari from reading out a list. */
      list-style-type: "";
    }

    ${STEP} {
      position: relative;
      box-sizing: border-box;
      min-inline-size: 0;
      min-block-size: var(--_marker);
      margin: 0;
      padding-block: calc((var(--_marker) - 1lh) / 2) var(--hds-space-lg);
      padding-inline-start: calc(var(--_marker) + var(--hds-space-sm));
      counter-increment: hds-step;
      color: var(--hds-color-text-weak);
      font-weight: var(--hds-font-weight-medium);
    }

    ${STEP}:last-child {
      padding-block-end: 0;
    }

    ${STEP}::before {
      content: counter(hds-step) / "";
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      inline-size: var(--_marker);
      block-size: var(--_marker);
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      background: var(--hds-color-surface);
      color: var(--hds-color-text-weak);
      font-weight: var(--hds-font-weight-semibold);
      font-variant-numeric: tabular-nums;
      line-height: 1;
    }

    ${STEP}:not(:last-child)::after {
      content: "";
      position: absolute;
      inset-block: calc(var(--_marker) + var(--hds-space-2xs))
        var(--hds-space-2xs);
      inset-inline-start: calc(var(--_marker) / 2 - 1px);
      border-inline-start: 2px var(--hds-border-style-solid)
        var(--hds-color-border-strong);
    }

    ${DONE} {
      color: var(--hds-color-text);
    }

    /* The check is cut out of the circle, so it needs no color of its own. The
       space is there because browsers do not read out a label on empty text. */
    ${DONE}::before {
      content: "\\a0" / var(--_done-label, "Done");
      border-color: transparent;
      background: var(--hds-color-accent-strong) border-box;
      mask:
        ${CHECK} center / 1.25rem no-repeat exclude,
        linear-gradient(#000 0 0);
    }

    ${DONE}:not(:last-child)::after {
      border-color: var(--hds-color-accent-strong);
    }

    hds-steps:not([complete]) > ol > li[aria-current="step"] {
      color: var(--hds-color-text);
      font-weight: var(--hds-font-weight-semibold);
    }

    hds-steps:not([complete]) > ol > li[aria-current="step"]::before {
      border: 2px var(--hds-border-style-solid) var(--hds-color-accent-strong);
      color: var(--hds-color-text);
    }

    ${STEP} > :is(p, small, time) {
      display: block;
      margin: 0;
      color: var(--hds-color-text-weak);
      font-size: inherit;
      font-weight: var(--hds-font-weight-regular);
    }

    @container (inline-size >= 36rem) {
      hds-steps:not([vertical]) > ol {
        grid-auto-columns: minmax(0, 1fr);
        grid-auto-flow: column;
      }

      hds-steps:not([vertical]) > ol > li {
        padding-block: calc(var(--_marker) + var(--hds-space-xs)) 0;
        padding-inline: 0 var(--hds-space-md);
      }

      hds-steps:not([vertical]) > ol > li:not(:last-child)::after {
        inset-block: calc(var(--_marker) / 2 - 1px) auto;
        inset-inline: calc(var(--_marker) + var(--hds-space-xs))
          var(--hds-space-xs);
        border-inline-start: 0;
        border-block-start: 2px var(--hds-border-style-solid)
          var(--hds-color-border-strong);
      }

      hds-steps:not([vertical])[complete] > ol > li:not(:last-child)::after,
      hds-steps:not([vertical]) > ol > li:has(~ [aria-current="step"])::after {
        border-color: var(--hds-color-accent-strong);
      }
    }

    @media (forced-colors: active) {
      ${DONE}::before {
        forced-color-adjust: none;
        background-color: CanvasText;
      }
    }
${linkStyles("hds-steps > ol")}
`;
