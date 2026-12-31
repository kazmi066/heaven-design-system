import { find, setStringAttribute } from "../shared/field.js";
import type { ProgressState } from "./progress.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
      inline-size: 100%;
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-progress {
      display: grid;
      gap: var(--hds-space-2xs);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
    }

    .hds-progress__header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      column-gap: var(--hds-space-md);
    }

    .hds-progress__label {
      font-weight: var(--hds-font-weight-semibold);
    }

    .hds-progress__value {
      color: var(--hds-color-text-weak);
      font-variant-numeric: tabular-nums;
    }

    .hds-progress__bar {
      --_fill: var(--hds-color-accent-strong);
      --_track: var(--hds-color-neutral-soft);
      --_animation: none;
      --_duration: 1.5s;
      appearance: none;
      display: block;
      box-sizing: border-box;
      container-type: inline-size;
      inline-size: 100%;
      block-size: 0.75rem;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      background: var(--_track);
      overflow: clip;

      &:indeterminate {
        --_animation: hds-progress-slide var(--_duration) infinite linear;
      }

      &:indeterminate:dir(rtl) {
        --_animation: hds-progress-slide var(--_duration) infinite linear
          reverse;
      }
    }

    .hds-progress__bar::-webkit-progress-bar {
      background: transparent;
    }

    /* Browsers drop a rule that names both of these, so they stay apart. */
    .hds-progress__bar::-webkit-progress-value {
      border-radius: var(--hds-radius-full);
      background: var(--_fill);
      animation: var(--_animation);
    }

    .hds-progress__bar::-moz-progress-bar {
      border-radius: var(--hds-radius-full);
      background: var(--_fill);
      animation: var(--_animation);
    }

    /* The margin pins the fill to the left, which translate counts from. */
    @keyframes hds-progress-slide {
      from,
      to {
        inline-size: 30%;
        margin-right: auto;
      }

      from {
        translate: -100%;
      }

      to {
        translate: 100cqi;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-progress__bar::-webkit-progress-value {
        transition: inline-size var(--hds-duration-slow) var(--hds-ease-out);
      }
    }

    /* Slower, not stopped: without the animation there is no fill to see. */
    @media (prefers-reduced-motion: reduce) {
      .hds-progress__bar {
        --_duration: 10s;
      }
    }

    @media (forced-colors: active) {
      .hds-progress__bar {
        --_fill: Highlight;
        --_track: Canvas;
        border-color: CanvasText;
        forced-color-adjust: none;
      }
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-progress">
    <div class="hds-progress__header">
      <label class="hds-progress__label" for="bar" data-label></label>
      <span class="hds-progress__value" aria-hidden="true" data-value></span>
    </div>
    <progress class="hds-progress__bar" id="bar"></progress>
  </div>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: ProgressState): void {
    const bar = find<HTMLProgressElement>(root, "progress");
    const percent =
      state.value === null
        ? ""
        : `${Math.round((state.value / state.max) * 100)}%`;

    bar.max = state.max;

    if (state.value === null) {
      bar.removeAttribute("value");
    } else {
      bar.value = state.value;
    }

    find(root, "[data-label]").textContent = state.label;
    find(root, "[data-value]").textContent = state.valueText || percent;
    setStringAttribute(bar, "aria-valuetext", state.valueText);
  },
};

export default Template;
