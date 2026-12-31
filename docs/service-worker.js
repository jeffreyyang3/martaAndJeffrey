const RELEASE = "07443b686176c6a4";
const FILES = [["schedule/","sha256-I8OiqyBfRraydOoaqOanwlMU/Ru547TNhKEBeufokZ0="],["seating/","sha256-DwQ85l13piC1AyfhjNIFsVrlvwNQd6hltmRZgfGJabY="],["seating/tables/","sha256-qlSoPzmk10cCyCF2n++YyHresq9JZ8x2IQCVi0zFqsY="],["","sha256-B6EOgGwsnQB6hn7rQ9qVAULZKYHLDivPLsfJGiDnXE4="],["welcome/","sha256-EXg3jygjrdCylTRqMpzb7Lc8m8is0Ig64DGbz6ZGNhs="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.CqovNL26.css","sha256-e+eG7CMi9oWgeTkeOGeo+Qzb+NumpnriUATXKnriBxM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.LumchZfv.js","sha256-V8qyMsGnezylxTA3DUns69O/GMMs46KyWNis6a/tXt8="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-8pYc+F9/qb6GUgYNVPciY7QlGCPAI8I4BUEmhp2JonE="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-ptOTL2rO+N+NVeD+vL2+1+xy1YLbXtYqQkSBH+I9pPU="],["photo/","sha256-d+71L+dyM8x+gSZTuiWjKXfXzTLHe8NSnQjhySwxBsY="],["venue/","sha256-3/nO5zZi3SieJwj4S8RtStN6D+0MTYtUzY/Ujf992s0="],["seating/tables/1/","sha256-+d1jIxuRqZarQCdWmTuXb+lCb5dVlfE/4aArBj4y2hs="],["seating/tables/10/","sha256-7LgVTSg3tf30FnoIp0u/VwrVvNsg0h5Nm9YYsOsuKKA="],["seating/tables/11/","sha256-VDSA16nE2oB5MN0mo8tvQOsnAc3NsakNWK8n9t2fkq0="],["seating/tables/12/","sha256-2wVg2NN5sMI9ryCnG7FMIgzZtwHm0pqJW+EzvtQoP9g="],["seating/tables/13/","sha256-FNcUmPWtgBP/9oD0mwzgyhtRC7yjH9fdvt9vqO3IkXo="],["seating/tables/14/","sha256-qobW7/ED8IDqxN0D49ZSM6lxK9NfBK5Mv6PiZB1HEjE="],["seating/tables/15/","sha256-AThtKLNLrtLFeUXXQ4mLSFTyo04j1YynZ347ATVem8I="],["seating/tables/2/","sha256-30ek1R2LiIf46lE4lnEdj7/J2sJAy7gS+Cr67V1k23s="],["seating/tables/3/","sha256-DvVXkg6IpEywN1ShYas0qd3IEfWGCzydos35GVgx65s="],["seating/tables/4/","sha256-Bu6PFuM0U8XNm8J3VxGXOy8mIHmzbOLvAZuNEBVFVWY="],["seating/tables/5/","sha256-OwCugQ/A2hoXt33AqR58p6VBTZZXXxa4X7DFRSpkBKM="],["seating/tables/6/","sha256-zC8XVEd0Jw97OkfljlT538qjcrjZPegwHsQ+NCDw3Fo="],["seating/tables/7/","sha256-uXl9gyFmuiXCp6nGMr1XN6IYW0/DpAGxkJQNT4hoRY8="],["seating/tables/8/","sha256-XaCQu8GPRdHPxbPK4N7IHqqCEMrFxD7xcJsSM5ruHLA="],["seating/tables/9/","sha256-O0HABezV/pHh1MEnNGft+/KaEA6G2netrBWaZeaissw="]];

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
