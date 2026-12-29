import "../../../src/components/alert/alert";
import "../../../src/components/button/button";
import "../../../src/components/select-input/select-input";
import "../../../src/components/switch-input/switch-input";
import "../../../src/components/text-input/text-input";
import type { HdsSelectInput } from "../../../src/components/select-input/select-input";
import "./copy";
import "./demo";

const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

// Storage can throw when site data is blocked. The choice still applies.
const store = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

const themeSelect = document.querySelector<HdsSelectInput>("#site-theme")!;
const paletteSelect = document.querySelector<HdsSelectInput>("#site-palette")!;

const applyTheme = (): void => {
  const system = systemDark.matches ? "dark" : "light";
  root.dataset.theme =
    themeSelect.value === "system" ? system : themeSelect.value;
};

const applyPalette = (): void => {
  root.dataset.palette = paletteSelect.value;
};

// The inline script in the layout has already applied any stored choice.
themeSelect.value = root.dataset.themeChoice ?? "system";
paletteSelect.value = root.dataset.palette ?? "default";

themeSelect.addEventListener("change", () => {
  store("hds-docs-theme", themeSelect.value);
  applyTheme();
});

paletteSelect.addEventListener("change", () => {
  store("hds-docs-palette", paletteSelect.value);
  applyPalette();
});

systemDark.addEventListener("change", applyTheme);

const wide = matchMedia("(width >= 60em)");
const menu = document.querySelector<HTMLElement>("#site-menu");
const contents = document.querySelector<HTMLDetailsElement>(".docs-toc");

const syncLayout = (): void => {
  menu?.hidePopover();
  contents?.toggleAttribute("open", matchMedia("(width >= 80em)").matches);
};

wide.addEventListener("change", syncLayout);
matchMedia("(width >= 80em)").addEventListener("change", syncLayout);
syncLayout();

contents?.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");

  if (link && !matchMedia("(width >= 80em)").matches) {
    contents.open = false;
  }
});

if (contents) {
  const observer = new IntersectionObserver(
    (entries) => {
      const current = entries.find(({ isIntersecting }) => isIntersecting);

      if (!current) {
        return;
      }

      for (const link of contents.querySelectorAll("a")) {
        if (link.hash === `#${current.target.id}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-20% 0px -75% 0px" },
  );

  document
    .querySelectorAll(".docs-section")
    .forEach((section) => observer.observe(section));
}
