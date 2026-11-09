import "@testing-library/jest-dom/vitest";

// jsdom 28 ships <dialog> without showModal or close, so the component's own
// calls would throw. The stand-ins move the `open` attribute, which is what
// `modalIsOpen` reads and what the tests assert on. The focus trap, the
// backdrop, and Escape are the browser's, and a Playwright journey covers them.
const dialog = globalThis.HTMLDialogElement?.prototype;

if (dialog && typeof dialog.showModal !== "function") {
  dialog.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  dialog.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute("open")) return;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}
