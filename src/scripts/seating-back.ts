import { url } from "../lib/url";

const link = document.querySelector<HTMLAnchorElement>("[data-seating-back]");
const referrer = document.referrer && new URL(document.referrer);
const seating = url("/seating/");

if (link && referrer && referrer.origin === location.origin && history.length > 1) {
  if (referrer.pathname === seating) {
    link.href = seating;
    link.textContent = "← Seating chart";
  }

  // Use the existing history entry so the browser can restore its scroll.
  if (referrer.pathname === new URL(link.href).pathname) {
    link.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      history.back();
    });
  }
}
