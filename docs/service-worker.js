const RELEASE = "28a1c3ce0d9a12e1";
const FILES = [["schedule/","sha256-FJTVDPN0SxduB174YOBZ+nwwxNyPqAEnRl46qzII2jo="],["seating/","sha256-bcOudCmgugobVqJFaOe+oI3/UwgumvCaszjqxyottZU="],["seating/tables/","sha256-p7acDi4mdMRHatr/jzLy6KFsdyo6RivEvDDJmOe1XwI="],["","sha256-U08DvLfXDbtx6/hNcuU9Xo2fO/2j1c5rYMI+3AiI9rc="],["welcome/","sha256-OYYAknh/ysFaMK9IHL7O81M5ApvcsJzTeybdirkNtXE="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/couple.f6IBlg-q_1AazAu.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/couple.f6IBlg-q_1ONRe.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_1PfLwv.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.Cnko2YAh.css","sha256-JyW4EGbFvXotgcnrzzplItvrYOSDVMNnXn6bIMTAzOs="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-cm6ZidzCtmTjjgQE9vVrUJjm9iYXALY052k2KBVPr0Y="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-PbRGc0SSBoJ81h7wEELgsi6RrmOVuJL38KKMrCPT5zk="],["photo/","sha256-0cjFWHmkQLS+ususdcZd6Q82m5b9XSN6ojN1hdjOkUo="],["venue/","sha256-QoeEGCOhRW2dotqHa/4AthAkZZYnCOdcu9wqIRQYtTA="],["seating/tables/1/","sha256-D2xIyyEemKI2fvE5UuoQd6uPa+857uPlmsk4bUn8PsY="],["seating/tables/10/","sha256-ruCKg8Njajoq5TKNVzMzkwfriW4rP5lUGvNtWEntBfc="],["seating/tables/11/","sha256-VYdvumMLghwqgOrAIgElEhfP9MxZejQSKp91/gavI7w="],["seating/tables/12/","sha256-xD4DcyPT3Q2rfqR9XZA83VWLflwKtgXfUm1FECenmxs="],["seating/tables/13/","sha256-Y+Fv/ZtObXKubtobWkJHVZvxKsZcW51Kre52BlbH+wo="],["seating/tables/14/","sha256-9PoAgKMJg1nMsrL8jo9xHwPFY2mzXWewXFZRhN44cv0="],["seating/tables/15/","sha256-tjfFPOaQvpP9H2KoQBLQkDgSFEQuhK7YApc3UCehQR4="],["seating/tables/2/","sha256-bYaMV5Q04fqjgizLlAbYp6BC7cy1ezZ6RXB+wK2ZaTI="],["seating/tables/3/","sha256-4sHjTaFzLKXhgOjuCP002YStpMF2ezUfljMsidEv2ss="],["seating/tables/4/","sha256-vEFcjO0j4sylG6mix8yYAQ1kIzWP/apxeHuVccdqefI="],["seating/tables/5/","sha256-0X2cXdbKPYIQVYqcknggadwRsFslHN4wf3lZAWMP3Tc="],["seating/tables/6/","sha256-exIoiWalvBVZfETAXYZuRx0dcb1GgjlB508kZrMN8xE="],["seating/tables/7/","sha256-QLOJMhpURD9Roi+ldIcEfUCtv6T//YhdKF/XIdec8Yg="],["seating/tables/8/","sha256-oyx659HG8yQKWnbgMzQwmC32m/XVd7GE6ViN1Xgr/7g="],["seating/tables/9/","sha256-H2HEFcqVESV1fgx5ugAjFuY3qy/hN6pIxZR6u+Zq7C4="]];

/* RELEASE and FILES are generated from the published build. */
const scope = self.registration.scope;
const cachePrefix = `wedding-offline:${scope}:`;
const cacheName = cachePrefix + RELEASE;
const manifest = new Map(FILES.map(([path, integrity]) => [
  new URL(path, scope).href, integrity,
]));
let warming;
let complete = false;

async function warmCache() {
  const cache = await caches.open(cacheName);
  const saved = new Set((await cache.keys()).map((request) => request.url));
  const remaining = [...manifest].filter(([url]) => !saved.has(url));
  const download = async ([url, integrity]) => {
    try {
      // Reject responses from a different deployment if the site updates mid-download.
      const response = await fetch(url, { integrity, cache: "no-cache", priority: "low" });
      if (!response.ok) return false;
      await cache.put(url, response);
      return true;
    } catch {
      return false;
    }
  };

  let allSaved = true;
  for (let index = 0; index < remaining.length; index += 2) {
    const savedBatch = await Promise.all(remaining.slice(index, index + 2).map(download));
    if (savedBatch.includes(false)) allSaved = false;
  }
  complete = allSaved;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const replacesCache = names.some((name) => name.startsWith(cachePrefix) && name !== cacheName);
    if (!replacesCache) return;

    // Keep the previous deployment available until its replacement is ready.
    await warmCache();
    if (!complete) throw new Error("Offline update is incomplete");
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data !== "warm-cache") return;
  const notify = (state) => event.source?.postMessage({ type: "offline-cache", state });
  if (complete) {
    notify("ready");
    return;
  }

  notify("preparing");
  warming ??= warmCache().catch(() => {}).finally(() => { warming = undefined; });
  event.waitUntil(warming.then(() => notify(complete ? "ready" : "incomplete")));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (request.mode === "navigate") url.search = "";
  if (!manifest.has(url.href)) return;

  event.respondWith((async () => {
    try {
      const cache = await caches.open(cacheName);
      const response = await cache.match(url.href);
      if (response) return response;
    } catch {
      // Navigation still works when browser storage is unavailable.
    }
    return fetch(request);
  })());
});
