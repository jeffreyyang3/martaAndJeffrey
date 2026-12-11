import { url } from "../lib/url";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("message", ({ data }) => {
    if (data?.type !== "offline-cache") return;
    const labels = {
      preparing: "Saving for offline use…",
      ready: "Ready offline",
      incomplete: "Offline download incomplete",
    };
    const label = labels[data.state as keyof typeof labels];
    if (!label) return;
    try {
      sessionStorage.setItem("jeffrey-marta:wedding:offline-status", label);
    } catch {
      // Status still works when storage is unavailable.
    }
    document.querySelectorAll<HTMLElement>("[data-offline-status]").forEach((status) => {
      status.textContent = label;
      status.hidden = false;
    });
  });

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
