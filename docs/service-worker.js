const RELEASE = "c0f34509642f9c74";
const FILES = [["schedule/","sha256-KTn2wS8CiW2FxvdGQEUOmRw/GZAj5o2byQyhVt885To="],["seating/","sha256-9TfrBJ0HqC7zeiAUn/S2PHqY/HzgciY2MV9DWhpzZDs="],["seating/tables/","sha256-bXFJtLYuohIoEm6btCCDtUuhuEOxai7O6Hl6/QdF7u0="],["","sha256-wMGR1pAC7EcRHAEVCOU1R8SU3V1Fh2NLGZJWfVXrc28="],["welcome/","sha256-vtbS8y0qz9jCCfxloAjG8LOO6Pc4viokSYB4X89pPuk="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-IGIikD21K6maI8u4TfMJcp0FFo9sFbiGt+T3FHT2ltU="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-QrlYueyAgqWDu316OfeKi1jVXgv8avVeI1Xy+viguFE="],["photo/","sha256-88ei1ro//5EehSdpdRufzFP4h9bAZkL66/cDHNd6ZRg="],["venue/","sha256-bwJtk5upsekLmCg6MwS923aU/ALkcy0wSvZ0NqzYmXs="],["seating/tables/1/","sha256-dDMrbBlfm47LchkkcvhbhEeanUxxBBfLV0Uu3R2qdHw="],["seating/tables/10/","sha256-+39wcyg3IghDpie+4EpX2KOV8A4cKvoNXvw1HUaCzr8="],["seating/tables/11/","sha256-R3FokKk3RFnaptF487vrriY5qhD3IYZttnJMpdnlYkk="],["seating/tables/12/","sha256-4gtM13MnL4PIdbN+ptqv95Gz6N9pNJidB+8bIr/18L0="],["seating/tables/13/","sha256-6qQIFS2n5uWs6N36MIu2xlRgcsomPTvf/FhMc4Rfrj0="],["seating/tables/14/","sha256-leTnCOmlt+N8HpWWlPQf05qTv1v/ee5cVYGacnoDacQ="],["seating/tables/15/","sha256-YzSkNIZAsw9g074QkZot6cCqUSX95XFALLEg/yo8lxE="],["seating/tables/2/","sha256-ABHfu+wwLVWQfW2FDX6k0JoEaTiSwu+emsbYoyXFRsw="],["seating/tables/3/","sha256-9lRTjUEu22kaPwSHOzzfu0A4id18LnwvWmDe7jLfdhI="],["seating/tables/4/","sha256-6KizRslcl8f+UNU9TvJ3Dzt1skNkOjcTnD4XzDp9i1I="],["seating/tables/5/","sha256-/ugpZZ8icA0XM9G0ejOsIOg3RIKrQWqZZlcajlVPYSM="],["seating/tables/6/","sha256-g3e20xgnvUAnAnfFY3geIrXxbOVfe466ko5FDlgkLnw="],["seating/tables/7/","sha256-R0K5lCpZQkgqVAYVNNRuSsLbGLX/bZ9UvwpGv32h95g="],["seating/tables/8/","sha256-ncvHK4AI+yKUXL+1svDyHVwuwjCj2uWxqMCIyuKT5T0="],["seating/tables/9/","sha256-ZeVINk9fOCLTvVLeUpjD0eyKuwRJvxBWLmqoPhTHCqo="]];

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
