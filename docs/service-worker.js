const RELEASE = "f5056a5e50fc5488";
const FILES = [["schedule/","sha256-RQDDPau0gxAej/6i0fNnsBx2Wu6P++qBOWiB6MHV8jc="],["seating/","sha256-R29hYBmuIUAXGf5Fn7H95Z9sQ9ggjJWk9/wXMfJ37J0="],["seating/tables/","sha256-J6lMOT8GoTV2a9+ODB0lNtP/1Duk/RqkCsAwgzW4jr4="],["","sha256-lUO3cbqQIzpssi5M/L9inH1Pu66IBANrsokm3VAovVo="],["welcome/","sha256-HwPMHqFn8TvTKgWVUdoyJ5KVzUB+6gMNZdp+1AnRzw8="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-wQbjCjccilWigTdXob2hhQzDJuv7wpGsGMakzPZt+5c="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-+CF38S95dwqSaoWIrZh5T8wr67kXf6Y27ir1jRRbRM4="],["photo/","sha256-svmL2EyI4tPqPaYjSUVLVzCFf8dipoP0g/akn7iRH08="],["venue/","sha256-tzkrXIG0tQT1QOh3OpN/rPv0oE55ul1FOAoR604wBhE="],["seating/tables/1/","sha256-F/6DQuKkMmA5dzHtZOBCFtXiUFTkoSHCAf0tDQ9KBNc="],["seating/tables/10/","sha256-UYmpK2bv3Wt2RK1lPxxAjtwZ2ioe4LIV5uJFYtRtpMU="],["seating/tables/11/","sha256-lyRGtDMejNy7OKeLzJAhA5/REmfF6NYiRIMOGz+Lq/I="],["seating/tables/12/","sha256-yXBuCewUC11cy9KQppe7COmsiwuqzkdS7sMrue708LI="],["seating/tables/13/","sha256-rqkA8Fa4YM3W+PDYHjELu1Gbr9puFp1KpPX4DPjxDzE="],["seating/tables/14/","sha256-inZnci1uji6oZSkXD9RgnWfm2gmWYy36rjHbo4WVOGM="],["seating/tables/15/","sha256-d7F3h74l5cqLGFAcBrCnkzGlvqoni7NmyDcWnAL/J3c="],["seating/tables/2/","sha256-DlTsgTjTpU/XWTTz24v6D7HbJyfTKbRvIPIekG6B5A8="],["seating/tables/3/","sha256-rzTUXa7T4v4qrsyBXUmyBn+40vRvcp6yTSnb9HYO8rI="],["seating/tables/4/","sha256-er6/TcTH0s5gNOmig3wVK4fUAy1+3A/6o1RNWObZNZ4="],["seating/tables/5/","sha256-u9PRC/6FH2XvqVzs8F/J30b1RPWjEHZnBkmdVxw5bUc="],["seating/tables/6/","sha256-CP3w2S+WQOEkKSgAV9HsUlSH1jT1F2s66dH1QV5U4B8="],["seating/tables/7/","sha256-mHKdIERxBcUFBSVpUw+I+cYLWSAEceTrRy3xkP7hCD8="],["seating/tables/8/","sha256-XsFhdPerQ7tjmv2Z+jcFxCPLauRSxLJfZmVnqEaRXb4="],["seating/tables/9/","sha256-an7mqNHUKFYFm+VsnC5vBT3fdbSZc29s6V24iFNF2g4="]];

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
