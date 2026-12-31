const adoptedSheets = new Map<string, CSSStyleSheet>();

export const adoptStyles = (
  host: Element,
  id: string,
  cssText: string,
  documentCssText = "",
): void => {
  if (documentCssText && !document.getElementById(`${id}-root`)) {
    const style = document.createElement("style");
    style.id = `${id}-root`;
    style.textContent = documentCssText;
    document.head.append(style);
  }

  const root = host.getRootNode();

  if (root instanceof ShadowRoot) {
    let sheet = adoptedSheets.get(id);

    if (!sheet) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(cssText);
      adoptedSheets.set(id, sheet);
    }

    if (!root.adoptedStyleSheets.includes(sheet)) {
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }

    return;
  }

  if (!document.getElementById(id)) {
    const style = document.createElement("style");
    style.id = id;
    style.textContent = cssText;
    document.head.append(style);
  }
};

/** Links inside a light DOM component. A link with a class styles itself. */
export const linkStyles = (scope: string): string => `
    ${scope} a:where(:not([class])) {
      border-radius: var(--hds-radius-sm);
      color: var(--hds-color-text-accent);
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    @media (hover: hover) {
      ${scope} a:where(:not([class])):hover {
        text-decoration-thickness: 2px;
      }
    }
`;
