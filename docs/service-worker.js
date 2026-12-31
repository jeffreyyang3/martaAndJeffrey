const RELEASE = "760cac3e3918de6e";
const FILES = [["schedule/","sha256-0WF+PCg4wQkYNj9p9+uCuRAMp50RGuYGTcSaqrKgPxw="],["seating/","sha256-l2JsQJJtyyQnNOmh/HW5+Zz8IE7CXvLlWTmWQYwQqM8="],["seating/tables/","sha256-r9S8+HjRW8aIi6wyYfnozm6WZmqAuA5IdwYZ95rwyIQ="],["","sha256-PV7HOw2H1A/MaJXyhW+5KiYPbHrVi/cI3imQ0PWRrWY="],["welcome/","sha256-9NSlYpfp8Z7VdjgPD1ReXQMohK6/XTpuokYNMh+Ndzw="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/couple.f6IBlg-q_1AazAu.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/couple.f6IBlg-q_1ONRe.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_1PfLwv.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CiDRimAj.js","sha256-sWCuU9p7ZmFvZe5WgO7wJZMGJwkaGfDEoVFmcw0+wV8="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.gFBcjKXt.js","sha256-FZ0e3EVdjCsaqngbjiey8f99OpWNTmWzbFE7KR/wF6k="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.B632baXv.css","sha256-aq/wefYyr2Z+gqtNSxM3uaP4HdxRIoBn8LfXdP+RWJI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-VcGeTb7narwW+ndm6R4Kc2ctjD69GAcathKQSDcoADQ="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-Spkh0Upa3B6Ysfdlz6oDg0XWRVCRsZ4bghy/xH2jYk0="],["venue/","sha256-YVRl9bQELR4gSyoRbT8o3xUtC7+4RUeVSbcMMwWOD50="],["seating/tables/1/","sha256-x0ow54ujbFX9q9ezcS87VekMk+8v/GO2w4CV8TrR+lA="],["seating/tables/10/","sha256-Ukf1JFmR7Rj3dHqpTkO+/5lzzJZxn+DsR9IGteWBJw4="],["seating/tables/11/","sha256-V6e375j7FWBdFeINMpkQ7mEtszQGxP4OrNqrhrBKg2Y="],["seating/tables/12/","sha256-fNEOkfu9Gx2EcDRukJ5zGMk0dg33X+ZxfTNDaWYgmFQ="],["seating/tables/13/","sha256-Z7RKDHgxPY+X7FmFRiJ7SgiPGTFyqllHEm0/D0COoys="],["seating/tables/14/","sha256-X06qxgbRfityxagnCObNF4uNT9B//gQLCiS2OwfUGQk="],["seating/tables/15/","sha256-QEr1wi8wFomPj4JbWbBqANVhyw60977NIN42d3ad1Io="],["seating/tables/2/","sha256-9jwbGTTsNkksEq/NgyMY3vrRynogBzeh2xdzVdoKqk4="],["seating/tables/3/","sha256-jpMxjmxakqFtwE9IUC2I0/RI4RE7e7tClWB6JvFlX+s="],["seating/tables/4/","sha256-pWkH5kc5f9tZs+RvyPk5tbixcLr4ATC0oYf/bbkGQjE="],["seating/tables/5/","sha256-Ji1bPeoLyPH5RbWNECHH7a9aAl3d0lgb86BRlkdn+pg="],["seating/tables/6/","sha256-YReubSFq5jUhGOy4A4kMfR9KiDVg8YjgjZ23jBpvCpQ="],["seating/tables/7/","sha256-HlAHEmNVPLkz52VYnjmunV3yYMQVDXwAkHjwxGOOW6k="],["seating/tables/8/","sha256-wDFe6HccHbT2WdSZwt6wLdVx6yIuSiuPZDy4Oday/RM="],["seating/tables/9/","sha256-Z4+InUr8oWTOtXM1m5n1ocnjWMUskNtGON7GV7XpzQY="]];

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
