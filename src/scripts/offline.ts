import { url } from "../lib/url";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  async function prepareOfflineCache() {
    try {
      const controller = navigator.serviceWorker.controller;
      if (controller) {
        controller.postMessage("warm-cache");
        return;
      }

      await navigator.serviceWorker.register(url("/service-worker.js"));
      const registration = await navigator.serviceWorker.ready;
      registration.active?.postMessage("warm-cache");
    } catch {
      // The site can still be used as an ordinary static site.
    }
  }

  if (document.readyState === "complete") {
    void prepareOfflineCache();
  } else {
    window.addEventListener("load", prepareOfflineCache, { once: true });
  }
  window.addEventListener("online", prepareOfflineCache);
}
