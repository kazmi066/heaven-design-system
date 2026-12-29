const REDUCE = "(prefers-reduced-motion: reduce)";
const NO_PREFERENCE = "(prefers-reduced-motion: no-preference)";

const originals = new WeakMap<CSSMediaRule, string>();

const visit = (rules: CSSRuleList, reduce: boolean): void => {
  for (const rule of rules) {
    if ("media" in rule) {
      const mediaRule = rule as CSSMediaRule;
      const original = originals.get(mediaRule) ?? mediaRule.media.mediaText;

      if (original.includes("prefers-reduced-motion")) {
        originals.set(mediaRule, original);
        mediaRule.media.mediaText = reduce
          ? original
              .replace(REDUCE, "(min-width: 0px)")
              .replace(NO_PREFERENCE, "(max-width: 0px)")
          : original;
      }
    }

    if ("cssRules" in rule) {
      visit(rule.cssRules as CSSRuleList, reduce);
    }
  }
};

/**
 * A page cannot switch `prefers-reduced-motion` on. This rewrites those media
 * queries inside a preview, so the component's own reduced-motion rules run.
 */
export const simulateReducedMotion = (
  document: Document,
  reduce: boolean,
): void => {
  const roots = [...document.querySelectorAll("*")].flatMap(({ shadowRoot }) =>
    shadowRoot ? [shadowRoot] : [],
  );

  for (const root of [document, ...roots]) {
    for (const sheet of [...root.styleSheets, ...root.adoptedStyleSheets]) {
      visit(sheet.cssRules, reduce);
    }
  }
};
