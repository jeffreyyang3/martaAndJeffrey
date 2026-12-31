const RELEASE = "94e851666d8cdb7a";
const FILES = [["schedule/","sha256-cmdgvsyE4zdQXxxj2nHFcjcBXvWLQzssCvfWi4Z/j9A="],["seating/","sha256-e5y3jiLaZEtkmXEmO4oA+o+um0i3mOfT53z19Bfxa7w="],["seating/tables/","sha256-iIE9X/icDYJgsFSJVIRi2v4BwVESpQB2ijlTFmJ+7Ck="],["","sha256-rxmQcNJ/7kREtG6Jb5eXH7CmGXOHNbNVMgXABw/8Xxs="],["welcome/","sha256-fzb1rCWH56i++q8BifrM6LMwLOJEL2G3E4tzJwwDfi4="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.LumchZfv.js","sha256-V8qyMsGnezylxTA3DUns69O/GMMs46KyWNis6a/tXt8="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-uQyg9WmZczfu4xcOrIqqoogeLRGocrHmlL4fCuqX7oM="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-vDfookywZfgjkR/RkvG56fDnOmaPJup0TsuR9FS17NQ="],["photo/","sha256-OODLPtU2T3m6KjQDGH4zm1kdIlecSX9TbvfO7M+0ndg="],["venue/","sha256-Cf54B6UpyX++I8q7CaAs0TmHwXII2GvzNxQHtsdB7dA="],["seating/tables/1/","sha256-xmNAFJE/2Mt+1cZjNq0FiqL4ojdJ9lIdYdROX0FCTHQ="],["seating/tables/10/","sha256-zcsb4vQRLr/ShAWwoZTLaa3MEMoHSz5ij5GeZkHLdv8="],["seating/tables/11/","sha256-KQILY52nEP+3OMpy8Ye7/u4X2WyzBhH3wiEfmH5PJxk="],["seating/tables/12/","sha256-fWL7CP1eIztraJsP3jmggWi5xHktU2RJQ3UUvYtHnvM="],["seating/tables/13/","sha256-Lo1hKYxhjdLQL9hYZkVfNt4bJ/Bmx5LhOoFbVjznZJo="],["seating/tables/14/","sha256-60qQBvmcTt3dxjo6dyqVczf4a7h6QIrlB4jlNVIubJU="],["seating/tables/15/","sha256-mnhC2j5pwLJfookbutfKbR94/tsLvq6Cwz81LaseWQI="],["seating/tables/2/","sha256-EhnD939If1UauKzHoUIAYY/QRqUlAYEpX6LOSJO/u9Q="],["seating/tables/3/","sha256-Q6TuiDB9u3m/5Q2jTP7zT8kLARUT8iyBGHsd4SjwpZY="],["seating/tables/4/","sha256-maVpeY0mqMGidE6EiC4JbojoLoAivHKOZpuRUiCTlm0="],["seating/tables/5/","sha256-ZZpsV1iHC/Da8y3tlrehsnJyYgrJw5oXLGybu12JYfY="],["seating/tables/6/","sha256-tG5LmgF5dLA+KpJcKZpoWbFpWo5fPYnIbP8m7QUmLC8="],["seating/tables/7/","sha256-yR7Gi8fK9Q5SOfkgJVamdipi0iUA2IVf/nzNWI9NShc="],["seating/tables/8/","sha256-ykFsmwlIGrFjJPUwwk+1N8lgqhhJuYbbtsn/Ii62+x8="],["seating/tables/9/","sha256-5S4N2pfKQ0+J2azZz71/akkeJ58ohNiMRKwTAswdiR8="]];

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
