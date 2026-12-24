const RELEASE = "30e169e0558eb859";
const FILES = [["schedule/","sha256-hHu1Dmgfru9+BrZvDu7lRUmP2YGqTsT+QhY26zjrcwo="],["seating/","sha256-4CutK8eX6vHeqHXISebT5Pj/uCjIFnYaeCIqq6CDm/Y="],["seating/tables/","sha256-VkASli3UGGOQ15e3tW/ed+ZKynAE9nKIlnforR8DqAI="],["","sha256-ixf6b1P6j9cNdB25FwSfp2PHtHi6ScTkIN8hLp9k/1U="],["welcome/","sha256-3hm+zzrKsy8geDna9iEePqSLW5lVNXXSW+MeiNEnFcc="],["_astro/_number_.astro_astro_type_script_index_0_lang.CxqU3kDF.js","sha256-8Va4g8Cja21Zi2uFQUQLHZp6Pyo1/adDkIzneMAG4yI="],["_astro/couple.f6IBlg-q_1AazAu.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/couple.f6IBlg-q_1ONRe.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_1PfLwv.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/guest-session.C_6njKFi.js","sha256-q671okRzc3WShB9xl1weCSzzRR3IkTzAyLaRCICT5S4="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BZRn1UI6.js","sha256-iEFSiMrG6SxzfjFNchDA+FexYP4tCeZKJDP2JKFvlg4="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.DCy3enAE.js","sha256-FJzH5ZODwCUC3tn58M4SlekClv5XCntMj2CHpSKJbnY="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/index.astro_astro_type_script_index_0_lang.BGvd8rci.js","sha256-GlYGu5XdNEF3xvsdADjM1oENLimIuTdG4wpD2XvyDYo="],["_astro/index.astro_astro_type_script_index_0_lang.CIkY5Etm.js","sha256-M4mwQ6VjsC71URPDn0ckBt/iI5/5TrJ/xX/R8Nn9cbU="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BhmRkVWR.css","sha256-9TKt8ceS54k2SwH5pZhV9N6s3bp4MEQ1x9WAEiyAWl4="],["_astro/page.CT0MpSsH.js","sha256-I+o1HRh3jm/mJXUwt7GM7zMBpMDP3uHRXbsXsi4BJSI="],["_astro/prefetch.yftbsxWk.js","sha256-aGpe09OuS4pQuZxctJU5f/YYdn+xty+hIHvzgItRUZw="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["_astro/welcome.astro_astro_type_script_index_0_lang.Vec0MtRE.js","sha256-d0zOwcZCfAhj+HbNwQeSVWwgW3NPFqb+qqMGS09rbWo="],["about/","sha256-mg1YjLHEYMnNSra9QajGeDaFeuvxxYuZDAbefnKaOqI="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-guR3r0hrfrTeQH9/zcjCBPHRyFpNuCf18BtF2UcZm+s="],["venue/","sha256-9NZ5rBgQrtikmGcjLFbwwS9vfzKxKn5GUETlU662juE="],["seating/tables/1/","sha256-0fD2oij4/nGXqQHfgVWS6XSoSEMvEeGPaca4w9yVxS0="],["seating/tables/10/","sha256-8ieTNMNdvhgKzXX7U7Hdb0Xs5UrcZjjV2ejqbG+PGcU="],["seating/tables/11/","sha256-LW0334am/7E9VxMC3lyg3FvYLdzUuOgf5iC/81YN3AM="],["seating/tables/12/","sha256-sgaDadO9CUWFZl0hACwvu+rMvBzjkO2ZKJyttVnldBA="],["seating/tables/13/","sha256-QK1yBqeDvHcycJbjZZPZGlc6ES5AYXwkc0qotMCyH3g="],["seating/tables/14/","sha256-GFjUPzAeSzsokpYyDfr0RC14nLCVxJYBE11blPEvTag="],["seating/tables/15/","sha256-lFqPUAOxCgvqh5vfmxgnss4jsT6df26FDHnfS5h7W+8="],["seating/tables/2/","sha256-WuMGO8+S1qqpqSB2JopXtjRFfHzcZCaxTnDE94GbKlU="],["seating/tables/3/","sha256-oxy/NAjyAnWqWWr2kpdrXAcP5mo/ayuL2Cqw7glsQ34="],["seating/tables/4/","sha256-XlRPQzpNbCcN1mITnfk+JUX6jE4GKtKhHyFShkuahkQ="],["seating/tables/5/","sha256-BH8oUAb3wyX+EvoEAw26wfNZjPkEZ+2XdhvU24u7htY="],["seating/tables/6/","sha256-X5ot46ONt+viQCZ1WX1QRCJxdP3DqIGxScHNp4UR8p4="],["seating/tables/7/","sha256-XRNwb3uk1d8VtCWLO73lUUsf8QmlSg4HrCyewzcZ1Gg="],["seating/tables/8/","sha256-AQLTOUi/tr43lwj9a1ZUfBQcemI3mdQkwXPHqdMQzMk="],["seating/tables/9/","sha256-WFGrtfzQqjbsWw4UDgJw+mGovlCy484FTlsKjsjb1us="]];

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
