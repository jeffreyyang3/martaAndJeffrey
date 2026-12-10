const RELEASE = "1372e7b2ec7238b2";
const FILES = [["schedule/","sha256-sYdyJhJINRtYb6EkGQEJD33Bk5x3pKPRNvXIkyk7ous="],["seating/","sha256-7rnHGryDHTGALvnNtUdteDxvqs7sI0HCe4P6iKhWj3s="],["seating/tables/","sha256-SX7CojU+wubrSS2874hbK3YSvpFX4I6Vk3+M8+3yEHo="],["","sha256-3js1EsTrIWgsG3FgsAFSTZR5BLix0uQfPnfZXOxlHO0="],["welcome/","sha256-r9BfOPq8hFQvf3AenvCQSCmnJOZwVwbGlmKjS7l0qQQ="],["_astro/_number_.astro_astro_type_script_index_0_lang.DOTYB5hf.js","sha256-6xA7C7oy+aJgqrlmIqB5KdbgsmlfvHtjR3eXPnr0NeA="],["_astro/couple.f6IBlg-q_1VMo2p.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/couple.f6IBlg-q_Z14yHAH.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_Zwz3r7.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/guest-session.C_6njKFi.js","sha256-q671okRzc3WShB9xl1weCSzzRR3IkTzAyLaRCICT5S4="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BZRn1UI6.js","sha256-iEFSiMrG6SxzfjFNchDA+FexYP4tCeZKJDP2JKFvlg4="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.DCy3enAE.js","sha256-FJzH5ZODwCUC3tn58M4SlekClv5XCntMj2CHpSKJbnY="],["_astro/index.astro_astro_type_script_index_0_lang.39C08_6e.js","sha256-5m97Er+D8siaQrFNBetvoZpZNJfSWeo8I6PGWmE8A28="],["_astro/index.astro_astro_type_script_index_0_lang.BGvd8rci.js","sha256-GlYGu5XdNEF3xvsdADjM1oENLimIuTdG4wpD2XvyDYo="],["_astro/index.astro_astro_type_script_index_0_lang.CIkY5Etm.js","sha256-M4mwQ6VjsC71URPDn0ckBt/iI5/5TrJ/xX/R8Nn9cbU="],["_astro/Layout.astro_astro_type_script_index_0_lang.DAjSiz6r.js","sha256-VIxGJ7r10IvdppNBy0N2bIC85nbj3QoQe1PzTM4xH7I="],["_astro/Layout.hrZ5e2KH.css","sha256-uIsa+ZmWVj0qlUSCMBWGn1iPWxRT6eX6yiYOlTAajR8="],["_astro/page.CT0MpSsH.js","sha256-I+o1HRh3jm/mJXUwt7GM7zMBpMDP3uHRXbsXsi4BJSI="],["_astro/prefetch.yftbsxWk.js","sha256-aGpe09OuS4pQuZxctJU5f/YYdn+xty+hIHvzgItRUZw="],["_astro/seating-back.p5IPlYQf.js","sha256-GMCOGDJesRzbu1EKE9LVzF/FWhLb7qmTpJhFKVDAr9M="],["_astro/transitions-LrpK61xN.js","sha256-wWIqUY3zPdQtzFAUuIYD2uJDUOxRx3HjzUr8SDv5l5Q="],["_astro/url.CSsDneS6.js","sha256-Pw/G7q4PTEcuODqy4ZEnkNUuTgJUa3wQAIiyiM0JydE="],["_astro/welcome.astro_astro_type_script_index_0_lang.Vec0MtRE.js","sha256-d0zOwcZCfAhj+HbNwQeSVWwgW3NPFqb+qqMGS09rbWo="],["about/","sha256-9+ijuQpPieWopg+N6vGsX6vbEn8hMuxFe7iroM5oA5w="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-jXybgV19fJSH6NMBZrJHPnn0/TRvxncwhBxbiV+Wrho="],["venue/","sha256-a8lut6m4wNrNyLdacM0nTY3D7xgazpudhwjDTXVtmkA="],["seating/tables/1/","sha256-lCXSaUhfOV4G8CXzOO7lKCb33jfyZQvHxufQEd6H3Nw="],["seating/tables/10/","sha256-RALn93QakiMCN6Yg8ji0MRXM7c2rLFae8F+JFai9BLE="],["seating/tables/11/","sha256-2dKfCrMU1UqW4oTLDZw+7we1SGcuy8/7So5bu/iSyYI="],["seating/tables/12/","sha256-iQBGgwO/nkYyKh7TRhoPu/wfcGfKKFWeI9F5wsIoM+M="],["seating/tables/13/","sha256-yoZQHu3nFCIZ/K6u9FjuvZDoykIWSkYTRSYzIldyHxk="],["seating/tables/14/","sha256-aa4m5/JdMhoWgB/f6EmH2N2Pk+2zFl5bBaBk390VtqM="],["seating/tables/15/","sha256-HfDZ1/mB3ABETHlXNmEK5CXpmetOsv9oWz3oN3w1xk0="],["seating/tables/2/","sha256-2ZQSVKEvOI0g75kXd49ca8nUnwQ5t99cDJ+k7hpehRc="],["seating/tables/3/","sha256-+Vd2Z6V0KjbWOcNgbhK1BHBldtI+99qVgo7hCyWsCLc="],["seating/tables/4/","sha256-2a/YMMFMLtY5xjc1YNLOzmrsNib4rm4vJlk85b9QY7M="],["seating/tables/5/","sha256-Erlt1Anc1whPuXMwdQdTWC+9AiVK0Z/ydm9EBt/1yCE="],["seating/tables/6/","sha256-vGanK0khomafeqPzyBYUdeciMvB7IJb8cnryNE8iuSE="],["seating/tables/7/","sha256-dzUlQOm5FclIL2Op57d0leFVsRkI6QUzgk6vHakv39U="],["seating/tables/8/","sha256-ecO1h/O7dKa8R7nMoKNOu6XyDV6WlL80P6wzFbErxAY="],["seating/tables/9/","sha256-cif3UVRHXwI2frfthtYdiyy+UT5W7kdnETDQ2dR0Os4="]];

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
