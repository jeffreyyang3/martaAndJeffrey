const RELEASE = "0b9475010b0d544e";
const FILES = [["schedule/","sha256-YJJ+/X8wmKyj2Le7Dqz+SZ5DPVDfbJpxWfdPvqSujoo="],["seating/","sha256-HNAnetV229ywEPWkXHiFd+ZqHd13LG1o97M2NAQtvcw="],["seating/tables/","sha256-xvzF+hFMom2aD5QDfeghBcVdlsRE0B+7Z5uyEXElUhU="],["","sha256-LelHyl0+neLretPSS2t1HzkL4UlpARXK5ibaEZ7AU6U="],["welcome/","sha256-9WzrnKaN5DB+1JHZsC7jJWkMkY3Xvi/ys2WxpsGNpGA="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.Cnko2YAh.css","sha256-JyW4EGbFvXotgcnrzzplItvrYOSDVMNnXn6bIMTAzOs="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-RlQoLFkrwyDLmFhQtg5XTx7fpLzXIDqid0JbgeeSyNQ="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-61qyPo5JuGdWSdQNf4FtXrwqKO+LhwKniM1/OTK5N1Q="],["photo/","sha256-l473/I+sJ0s3u2e8ekHmgrxn2+lca1pj+QgkEOctTic="],["venue/","sha256-G1Mc7zf718KznBE0NHVdCYk1+z9ymNN5oa2xydp+a6s="],["seating/tables/1/","sha256-Cq9FQzkhLb69KmYPGCjv5F4xli3jrWLCDJPlKL0MHlg="],["seating/tables/10/","sha256-Os23te4kd0cICchgSKmcE+lt9mlvxBEHgjxIVdEQ3K4="],["seating/tables/11/","sha256-oRQFXMa+eNteQJpEmhNGhpqNjTC4rXTsinniqYSkJmE="],["seating/tables/12/","sha256-145mfRXDw+Cgyf1f1A0ehkhHOvgEM8Atd+l+KjP5A3E="],["seating/tables/13/","sha256-XWr4dbxIdGYKcWSEqjKcG7q7ef7bGeqlujvR+ar6qoc="],["seating/tables/14/","sha256-s3Ai2UbP04N/5CpZ2j8BVTRxTJEAIyupfpdZyKR/cFk="],["seating/tables/15/","sha256-Qo0opFDdaB22bnweSnA5HesaDsbIB56fl9z4jVq4uQU="],["seating/tables/2/","sha256-Ska6vekgRMRrJaA0d+D9yDhU/nSO51zBIjmiyOFap+0="],["seating/tables/3/","sha256-uPNIGYyXZc4fPwZSwhAw0RgHcr65BgQSLxDxn4D9ugs="],["seating/tables/4/","sha256-pKg2R1BvlsJ/HuvMhT+aGDqYFskKUr0qYG9bJrDgasU="],["seating/tables/5/","sha256-1C60/tG1MTt2CXBArIgN2VVulaKz4cyQ8CA595WQ3ek="],["seating/tables/6/","sha256-J5NkuwUenuUtpcdOMhTjBBaZyUOxxB3f0pRFyVD6PZI="],["seating/tables/7/","sha256-zAZY+S38f9uqJpsKwInQHTI3jEn+Nh0UhJQHKPO7sI4="],["seating/tables/8/","sha256-j/5S+Svop/ZVQ5gPfeMddBWZSsI44p68nte4MwIwHLI="],["seating/tables/9/","sha256-eHZEAvBjv/8gWr9OBr2ZQZMRBzp/T4dWnOsRNS+EYxo="]];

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
    await self.skipWaiting();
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
