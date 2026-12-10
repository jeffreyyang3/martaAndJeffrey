const RELEASE = "b1d870ba51d74080";
const FILES = [["schedule/","sha256-+TJzMzJLhzI+Ehq0G8fha80bvvw5HOdfBthpMbqKzug="],["seating/","sha256-2xCpf8fBVNrCrcen9Mc0Gv2U3IzPXLqvUvQBnWPWnTw="],["seating/tables/","sha256-uKjLS7RiONiZk6GGPG+YMd6+zZljfR1nalnIt19TyJQ="],["","sha256-KexnFRXTuu4EmPAm/fshAM12RfF60XH4aqEyKcKTBE8="],["welcome/","sha256-zwe5+KeuRYqr4tWGCP24/+waA3SOLpPrMOvMPWxo1Co="],["_astro/_number_.astro_astro_type_script_index_0_lang.DOTYB5hf.js","sha256-6xA7C7oy+aJgqrlmIqB5KdbgsmlfvHtjR3eXPnr0NeA="],["_astro/couple.f6IBlg-q_1VMo2p.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/couple.f6IBlg-q_Z14yHAH.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_Zwz3r7.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/guest-session.C_6njKFi.js","sha256-q671okRzc3WShB9xl1weCSzzRR3IkTzAyLaRCICT5S4="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BZRn1UI6.js","sha256-iEFSiMrG6SxzfjFNchDA+FexYP4tCeZKJDP2JKFvlg4="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.DCy3enAE.js","sha256-FJzH5ZODwCUC3tn58M4SlekClv5XCntMj2CHpSKJbnY="],["_astro/index.astro_astro_type_script_index_0_lang.39C08_6e.js","sha256-5m97Er+D8siaQrFNBetvoZpZNJfSWeo8I6PGWmE8A28="],["_astro/index.astro_astro_type_script_index_0_lang.BGvd8rci.js","sha256-GlYGu5XdNEF3xvsdADjM1oENLimIuTdG4wpD2XvyDYo="],["_astro/index.astro_astro_type_script_index_0_lang.CIkY5Etm.js","sha256-M4mwQ6VjsC71URPDn0ckBt/iI5/5TrJ/xX/R8Nn9cbU="],["_astro/Layout.astro_astro_type_script_index_0_lang.DAjSiz6r.js","sha256-VIxGJ7r10IvdppNBy0N2bIC85nbj3QoQe1PzTM4xH7I="],["_astro/Layout.Bnm3SBEh.css","sha256-KRntyPj2b7nkn4AcGLpXPg4eeiZf4ZZ5rTF/SZQSS3k="],["_astro/page.CT0MpSsH.js","sha256-I+o1HRh3jm/mJXUwt7GM7zMBpMDP3uHRXbsXsi4BJSI="],["_astro/prefetch.yftbsxWk.js","sha256-aGpe09OuS4pQuZxctJU5f/YYdn+xty+hIHvzgItRUZw="],["_astro/seating-back.p5IPlYQf.js","sha256-GMCOGDJesRzbu1EKE9LVzF/FWhLb7qmTpJhFKVDAr9M="],["_astro/transitions-LrpK61xN.js","sha256-wWIqUY3zPdQtzFAUuIYD2uJDUOxRx3HjzUr8SDv5l5Q="],["_astro/url.CSsDneS6.js","sha256-Pw/G7q4PTEcuODqy4ZEnkNUuTgJUa3wQAIiyiM0JydE="],["_astro/welcome.astro_astro_type_script_index_0_lang.Vec0MtRE.js","sha256-d0zOwcZCfAhj+HbNwQeSVWwgW3NPFqb+qqMGS09rbWo="],["about/","sha256-hAF4ThpYXWB6+YSTjo+FbvH/dNeDWVG6pOEDlaXu7Xs="],["assets/app-icon-180.png","sha256-ChGCdELr8iC53MTietUZSTOgqUME5z13r7wDOMSIipk="],["assets/app-icon-192.png","sha256-mIJMNnCi2b0rZg1EhfwboVFEQMKs+bGALrpJ1cDtFJo="],["assets/app-icon-512.png","sha256-jO1AVx4pOWEiZdwdKewb49GY6ESYu7MuUN37xkYjisc="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-FrjKit00Yq5OUoVB37Wpq4UBQdPyDs0cSn1HU1L/6nA="],["manifest.webmanifest","sha256-61elpNqSs8gIK7aXJI9roYICdMesQ3HqNVca89KoLfg="],["venue/","sha256-yYU9Pv6ZKUED2gGH2GRegZaDosti5mJtFg1w6tVFqAE="],["seating/tables/1/","sha256-0+iX6T+iircBvKPPZviHEL8Z42cXBMUn5cbobnwfyFQ="],["seating/tables/10/","sha256-HcxrUq9PSqes4VY72mtqn5b7X06CxLkzkq91tpBqe4c="],["seating/tables/11/","sha256-M4MdezBtjJk4zAKunWYBnspNmDgL6T6z4llNBLkgzFA="],["seating/tables/12/","sha256-ezXPraMHkY7GLqmAGww2SU6ajPLRSeuNCIJxBJ0LFZ0="],["seating/tables/13/","sha256-s7vTZSbrO/MIm2ZWy1TSHrg9Pb4/KoSghhv8fITC3qo="],["seating/tables/14/","sha256-pKhRiuRz8jhhHI0J9hQptaMv+sVAbDK8Uy8RyqnzkOQ="],["seating/tables/15/","sha256-UKH6zXBscEcd3ziae6q34h0Kkdd/OuV5vKhiGioseEk="],["seating/tables/2/","sha256-gNefKmBvwDFKV7F+sSxY97kDHn0DnLtrLjxJYOGe8H8="],["seating/tables/3/","sha256-9bocTqxblJpIZ1SuhLsi55COo6SyvTJzWnZlD6x0rG8="],["seating/tables/4/","sha256-RUkdREyM0eDiRSxf5x1XEybGsREDC99o8xO8pjaJ9m0="],["seating/tables/5/","sha256-SjDQXXxchqWW8w1qKep9avdoqD+6ObwHcQEFVa4uHzA="],["seating/tables/6/","sha256-tuKD435lI96hBZl+wN6dzolOBfZBugq6M+8o9aWPPgg="],["seating/tables/7/","sha256-XPdWJMpTS6CtUWRliFP80pdQ6y8X+SK5NBetePB7ZdU="],["seating/tables/8/","sha256-E0F0KH6n9GUoKz10QK1YpdK6AN1fpZ6+GZIUrMJ84GI="],["seating/tables/9/","sha256-/KsBjCNEu+L/BiyvhWDP8oTw9q2lrQ79EZ/4fHt0wJs="]];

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
