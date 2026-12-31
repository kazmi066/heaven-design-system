// TypeScript 5 does not know invoker commands or popover sources yet, and many
// editors still use it. These match the built-in types of later versions.

interface CommandEvent extends Event {
  readonly command: string;
  readonly source: Element | null;
}

interface HTMLButtonElement {
  command: string;
  commandForElement: Element | null;
}

interface ShowPopoverOptions {
  source?: HTMLElement;
}

interface HTMLElement {
  showPopover(options?: ShowPopoverOptions): void;
}
