const RELEASE = "bc1254643d644c8e";
const FILES = [["schedule/","sha256-te2JJDvexp8WT0kwcYI4rY1m4xhYnwxdjqibhEzI8hE="],["seating/","sha256-0qmgqCSHcZPKjWyXPIp+ksMIPkR7ouOGN7q3EOtdhwI="],["seating/tables/","sha256-C6Ip4VK7SqvpRfUzfpYmZwbtR6yZqAZ+lamE0MqfiJY="],["","sha256-EEqI+zsnbbtDtmB9TRNj1BhSUYyKnSGZIAPquz+fvPI="],["welcome/","sha256-lT1s1ukYJ54ocEegcR/bUkORTICl6RsWA4SeEFeGFao="],["_astro/_number_.astro_astro_type_script_index_0_lang.DOTYB5hf.js","sha256-6xA7C7oy+aJgqrlmIqB5KdbgsmlfvHtjR3eXPnr0NeA="],["_astro/couple.f6IBlg-q_1VMo2p.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/couple.f6IBlg-q_Z14yHAH.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_Zwz3r7.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/guest-session.C_6njKFi.js","sha256-q671okRzc3WShB9xl1weCSzzRR3IkTzAyLaRCICT5S4="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BZRn1UI6.js","sha256-iEFSiMrG6SxzfjFNchDA+FexYP4tCeZKJDP2JKFvlg4="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.Dh6pkDQJ.js","sha256-NfLEtiP8IiwUc4JWWx71HH3bq4svGz0o5/XX0X2e6z0="],["_astro/index.astro_astro_type_script_index_0_lang.39C08_6e.js","sha256-5m97Er+D8siaQrFNBetvoZpZNJfSWeo8I6PGWmE8A28="],["_astro/index.astro_astro_type_script_index_0_lang.BGvd8rci.js","sha256-GlYGu5XdNEF3xvsdADjM1oENLimIuTdG4wpD2XvyDYo="],["_astro/index.astro_astro_type_script_index_0_lang.CIkY5Etm.js","sha256-M4mwQ6VjsC71URPDn0ckBt/iI5/5TrJ/xX/R8Nn9cbU="],["_astro/Layout.astro_astro_type_script_index_0_lang.DZIPQ9oB.js","sha256-DC3G/APr+0qlHPc0n0eaD5ZiU2KlHCQjo2IuAV7QEeY="],["_astro/Layout.C587K2I4.css","sha256-fochAX8W5tiadoiKXTdHteKFBHiUSyVCgOKhJCtfIww="],["_astro/page.CT0MpSsH.js","sha256-I+o1HRh3jm/mJXUwt7GM7zMBpMDP3uHRXbsXsi4BJSI="],["_astro/prefetch.yftbsxWk.js","sha256-aGpe09OuS4pQuZxctJU5f/YYdn+xty+hIHvzgItRUZw="],["_astro/seating-back.p5IPlYQf.js","sha256-GMCOGDJesRzbu1EKE9LVzF/FWhLb7qmTpJhFKVDAr9M="],["_astro/transitions-LrpK61xN.js","sha256-wWIqUY3zPdQtzFAUuIYD2uJDUOxRx3HjzUr8SDv5l5Q="],["_astro/url.CSsDneS6.js","sha256-Pw/G7q4PTEcuODqy4ZEnkNUuTgJUa3wQAIiyiM0JydE="],["_astro/welcome.astro_astro_type_script_index_0_lang.Vec0MtRE.js","sha256-d0zOwcZCfAhj+HbNwQeSVWwgW3NPFqb+qqMGS09rbWo="],["about/","sha256-5sq7iF/RS47qOKKEW5g5ddZqdOGad+hA7n4xtE0CF+k="],["assets/app-icon-180.png","sha256-ChGCdELr8iC53MTietUZSTOgqUME5z13r7wDOMSIipk="],["assets/app-icon-192.png","sha256-mIJMNnCi2b0rZg1EhfwboVFEQMKs+bGALrpJ1cDtFJo="],["assets/app-icon-512.png","sha256-jO1AVx4pOWEiZdwdKewb49GY6ESYu7MuUN37xkYjisc="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-TNt6yO6vWcMIuCjqzR/RNb97mwJBB3bnAnDD9SyetHA="],["manifest.webmanifest","sha256-61elpNqSs8gIK7aXJI9roYICdMesQ3HqNVca89KoLfg="],["venue/","sha256-fpcL19UFaOIvp+ZoskKeZNNvye7/P1ZRQU2/6Nikf7o="],["seating/tables/1/","sha256-POsRqeBWqlXpM+cXADGI1xjtWsbMokj8lkf1Uk0DP98="],["seating/tables/10/","sha256-WwYHLd44y5xSN8/bNFFGNK6p7QbzIE90N2/ZpCPU6YE="],["seating/tables/11/","sha256-mD9fT+1nsMrb0kwgc7+mSaMRghtLwFFyRaTotrj6G2g="],["seating/tables/12/","sha256-esRXMH5NwUsWMJ8TGcT0JH4OBptLRuXd9H3uf9Mxjrs="],["seating/tables/13/","sha256-kqHkXqL8QGvkY7zplTVecdQpaS32xG3/NRTMWgiPIr8="],["seating/tables/14/","sha256-JvUkBT5pl0htjKHBk1Vw72FMClE4rmp+yy4iRZyVqp0="],["seating/tables/15/","sha256-MEOnKKveawY0mBwkDr9+TGUMQGOSXIyOY7ra4gUei+I="],["seating/tables/2/","sha256-AUjFoWl+sv2kDEpQw3bK7+20DDMnmMWx2Ps3Uu0NFHI="],["seating/tables/3/","sha256-xgApBvxaCC4Gj/F4f21I42SFTRRVNWLNkF3sgdoQpw0="],["seating/tables/4/","sha256-03KP60BRY1DZYah/wCfQWcCTo6C8KsDPEU+u5Jc3m2E="],["seating/tables/5/","sha256-/94Dld0z6mAfAieBeY7yWSJXmfNUgJT4yJvioFA9p/8="],["seating/tables/6/","sha256-cwwMSQ/rfCEY7WVMIkxkhaCm13t7Pe1nrofT04iG8Mk="],["seating/tables/7/","sha256-AbLX2CE6jHYu8Eq0srjIUJlJF1ftCNAyqKVo2Z7ZUog="],["seating/tables/8/","sha256-8xYf/QA3nSXre7oIiIQsgLc0lVyv6igMBYkguH2WTrM="],["seating/tables/9/","sha256-oceDQzhufFIRR/54nS4o/F8jaE4grK/YX0eROwMnCqQ="]];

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
