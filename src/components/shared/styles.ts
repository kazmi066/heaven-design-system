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
