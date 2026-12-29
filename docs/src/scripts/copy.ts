const timers = new WeakMap<Element, number>();

const report = (button: Element, message: string): void => {
  const status = button.nextElementSibling;

  if (!status) {
    return;
  }

  clearTimeout(timers.get(button));
  status.textContent = "";
  requestAnimationFrame(() => {
    status.textContent = message;
  });
  timers.set(
    button,
    window.setTimeout(() => {
      status.textContent = "";
    }, 2500),
  );
};

// `command` events do not bubble, so listen while they travel down.
document.addEventListener(
  "command",
  async (event) => {
    const { command, source, target } = event as CommandEvent;

    if (command !== "--copy" || !source || !(target instanceof HTMLElement)) {
      return;
    }

    const text =
      target instanceof HTMLTextAreaElement
        ? target.value
        : (target.textContent ?? "");

    try {
      await navigator.clipboard.writeText(text);
      report(source, "Copied");
    } catch {
      report(source, "Copy failed");
    }
  },
  true,
);
