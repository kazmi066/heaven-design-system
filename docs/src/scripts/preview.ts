import.meta.glob(
  [
    "../../../src/components/*/*.ts",
    "!../../../src/components/shared/*",
    "!../../../src/components/*/*.*.ts",
  ],
  { eager: true },
);

const stage = document.querySelector<HTMLElement>("[data-stage]")!;
const frame = window.frameElement as HTMLIFrameElement | null;

if (frame) {
  new ResizeObserver(() => {
    frame.style.blockSize = `${Math.ceil(stage.getBoundingClientRect().height)}px`;
  }).observe(stage);
}

document.addEventListener("submit", (event) => event.preventDefault());
