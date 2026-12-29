import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  RangeInputState,
  RangeInputTemplateArgs,
} from "./range-input.types.js";

const progressPercent = (min: string, max: string, value: string): string => {
  const minValue = Number(min);
  const maxValue = Number(max);
  const span = maxValue - minValue;
  const current = value === "" ? (minValue + maxValue) / 2 : Number(value);

  if (
    !Number.isFinite(minValue) ||
    !Number.isFinite(maxValue) ||
    !Number.isFinite(current) ||
    span === 0
  ) {
    return "0%";
  }

  const percent = ((current - minValue) / span) * 100;

  return `${Math.min(100, Math.max(0, percent))}%`;
};

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-range-input {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

    .hds-range-input__header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--hds-space-xs);
    }

    .hds-range-input__label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

${hintStyles("hds-range-input")}

    .hds-range-input__value {
      margin-inline-start: auto;
      border-radius: var(--hds-radius-full);
      padding-block: 0;
      padding-inline: var(--hds-space-xs);
      background: var(--hds-color-neutral-soft);
      color: var(--hds-color-text-on-neutral-soft);
      font-size: var(--hds-font-size-sm);
      font-variant-numeric: tabular-nums;
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-normal);
    }

    .hds-range-input__control {
      --_fill: var(--hds-color-accent-strong);
      --_rail: color-mix(
        in oklab,
        var(--hds-color-border-control) 80%,
        var(--hds-color-surface)
      );
      --_direction: to right;
      --_track: 0.375rem;
      --_thumb: 1.5rem;
      --hds-range-progress: 50%;
      display: block;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      block-size: 2.75rem;
      margin: 0;
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      cursor: pointer;
      outline: none;

      &:dir(rtl) {
        --_direction: to left;
      }

      &:user-invalid,
      &[aria-invalid="true"] {
        --_fill: var(--hds-color-danger-strong);
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    .hds-range-input__control::-webkit-slider-runnable-track {
      block-size: var(--_track);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      background: linear-gradient(
        var(--_direction),
        var(--_fill) var(--hds-range-progress),
        var(--_rail) var(--hds-range-progress)
      ) border-box;
    }

    .hds-range-input__control::-webkit-slider-thumb {
      appearance: none;
      -webkit-appearance: none;
      margin-block-start: calc((var(--_track) - var(--_thumb)) / 2 - 1px);
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border: 2px var(--hds-border-style-solid) var(--_fill);
      border-radius: var(--hds-radius-full);
      background: var(--hds-color-surface);
      box-shadow: var(--hds-shadow-md);
    }

    .hds-range-input__control:focus-visible::-webkit-slider-thumb {
      border-color: var(--hds-color-focus);
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    .hds-range-input__control:user-invalid:focus-visible::-webkit-slider-thumb,
    .hds-range-input__control[aria-invalid="true"]:focus-visible::-webkit-slider-thumb {
      border-color: var(--hds-color-text-danger);
      outline-color: var(--hds-color-text-danger);
    }

    .hds-range-input__control::-moz-range-track {
      block-size: var(--_track);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      background: var(--_rail);
    }

    .hds-range-input__control::-moz-range-progress {
      block-size: var(--_track);
      border-radius: var(--hds-radius-full);
      background: var(--_fill);
    }

    .hds-range-input__control::-moz-range-thumb {
      box-sizing: border-box;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      border: 2px var(--hds-border-style-solid) var(--_fill);
      border-radius: var(--hds-radius-full);
      background: var(--hds-color-surface);
      box-shadow: var(--hds-shadow-md);
    }

    .hds-range-input__control:focus-visible::-moz-range-thumb {
      border-color: var(--hds-color-focus);
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    .hds-range-input__control:user-invalid:focus-visible::-moz-range-thumb,
    .hds-range-input__control[aria-invalid="true"]:focus-visible::-moz-range-thumb {
      border-color: var(--hds-color-text-danger);
      outline-color: var(--hds-color-text-danger);
    }

    .hds-range-input__bounds {
      display: flex;
      justify-content: space-between;
      gap: var(--hds-space-xs);
      color: var(--hds-color-text-weak);
      font-size: var(--hds-font-size-xs);
      line-height: var(--hds-line-height-tight);
    }

    .hds-range-input__bounds[hidden] {
      display: none;
    }

${errorStyles("hds-range-input")}

    .hds-range-input__label:empty {
      display: none;
    }

    @media (hover: hover) {
      .hds-range-input__control:hover:not(:disabled)::-webkit-slider-thumb {
        background: var(--hds-color-neutral-soft);
      }

      .hds-range-input__control:hover:not(:disabled)::-moz-range-thumb {
        background: var(--hds-color-neutral-soft);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      /* Separate rules: a list with an unknown vendor pseudo drops entirely. */
      .hds-range-input__control::-webkit-slider-thumb {
        transition-property: background-color, border-color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      .hds-range-input__control::-moz-range-thumb {
        transition-property: background-color, border-color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      .hds-range-input__control:active:not(:disabled)::-webkit-slider-thumb {
        scale: 1.15;
      }

      .hds-range-input__control:active:not(:disabled)::-moz-range-thumb {
        scale: 1.15;
      }

      @media (hover: hover) {
        .hds-range-input__control:hover:not(:disabled)::-webkit-slider-thumb {
          scale: 1.08;
        }

        .hds-range-input__control:hover:not(:disabled)::-moz-range-thumb {
          scale: 1.08;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-range-input__control:disabled {
        opacity: 1;
      }

      .hds-range-input__control::-webkit-slider-runnable-track {
        forced-color-adjust: none;
        border-color: ButtonText;
        background: linear-gradient(
          var(--_direction),
          Highlight var(--hds-range-progress),
          Canvas var(--hds-range-progress)
        );
      }

      .hds-range-input__control:disabled::-webkit-slider-runnable-track {
        border-color: GrayText;
        background: linear-gradient(
          var(--_direction),
          GrayText var(--hds-range-progress),
          Canvas var(--hds-range-progress)
        );
      }

      .hds-range-input__control::-webkit-slider-thumb {
        forced-color-adjust: none;
        background: Canvas;
        border-color: ButtonText;
      }

      .hds-range-input__control:disabled::-webkit-slider-thumb {
        border-color: GrayText;
      }

      .hds-range-input__control::-moz-range-track {
        border-color: ButtonText;
        background: Canvas;
      }

      .hds-range-input__control::-moz-range-progress {
        background: Highlight;
      }

      .hds-range-input__control::-moz-range-thumb {
        forced-color-adjust: none;
        background: Canvas;
        border-color: ButtonText;
      }

      .hds-range-input__control:disabled::-moz-range-track,
      .hds-range-input__control:disabled::-moz-range-thumb {
        border-color: GrayText;
      }

      .hds-range-input__control:disabled::-moz-range-progress {
        background: GrayText;
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-range-input-control",
  hintId = "hds-range-input-hint",
  errorId = "hds-range-input-error",
}: RangeInputTemplateArgs = {}): string => `
  <div class="hds-range-input">
    <div class="hds-range-input__header">
      <label
        class="hds-range-input__label"
        for="${controlId}"
        data-label
      ></label>
      <output
        class="hds-range-input__value"
        for="${controlId}"
        data-value
        aria-hidden="true"
      ></output>
    </div>
    <p
      class="hds-range-input__hint"
      id="${hintId}"
      data-hint
    ></p>
    <input
      class="hds-range-input__control"
      id="${controlId}"
      type="range"
      min="0"
      max="100"
      step="1"
    />
    <div class="hds-range-input__bounds" data-bounds hidden aria-hidden="true">
      <span data-min-label></span>
      <span data-max-label></span>
    </div>
    <p
      class="hds-range-input__error"
      id="${errorId}"
      data-error
    ></p>
  </div>
`;

const Template = {
  render(args: RangeInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: RangeInputState): void {
    const label = find<HTMLLabelElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const output = find<HTMLOutputElement>(root, "[data-value]");
    const input = find<HTMLInputElement>(root, ".hds-range-input__control");
    const bounds = find<HTMLElement>(root, "[data-bounds]");
    const minLabel = find<HTMLElement>(root, "[data-min-label]");
    const maxLabel = find<HTMLElement>(root, "[data-max-label]");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    input.min = state.min;
    input.max = state.max;
    input.step = state.step;
    input.disabled = state.disabled;

    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    const formatted = state.unit ? `${input.value}${state.unit}` : input.value;
    output.textContent = formatted;

    const valueText = state.ariaValuetext || (state.unit ? formatted : "");
    setStringAttribute(input, "aria-valuetext", valueText);

    minLabel.textContent = state.minLabel;
    maxLabel.textContent = state.maxLabel;
    bounds.hidden = !state.minLabel && !state.maxLabel;

    input.style.setProperty(
      "--hds-range-progress",
      progressPercent(input.min, input.max, input.value),
    );

    syncFieldValidity(input, error, state.errorMessage, hintId);
  },
};

export default Template;
