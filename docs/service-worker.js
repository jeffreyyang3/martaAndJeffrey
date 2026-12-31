const RELEASE = "c439bfdec959a8e3";
const FILES = [["schedule/","sha256-CHek2EVxMdV549rsUzuC+9UYMK3CDJc8XZOhQ9PZ1hg="],["seating/","sha256-og3qCnFPBJIHHe14++jq0ta2Hd4SJdOqwUIAyTY4QJU="],["seating/tables/","sha256-Z/j7Pn9ZthV0sO9UyjcKkM6WlGbNCujxEx3TfZ40vzY="],["","sha256-j2/cetK5Q2t+lEZhocOUXQFKm9NVaTKk9wWPH8a8J9U="],["welcome/","sha256-EFaZd4XhqOAuVtiapjcjxBV0HiAaQyNDAhuCRpJ38UY="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.CqovNL26.css","sha256-e+eG7CMi9oWgeTkeOGeo+Qzb+NumpnriUATXKnriBxM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.LumchZfv.js","sha256-V8qyMsGnezylxTA3DUns69O/GMMs46KyWNis6a/tXt8="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-+V1W+GRML4AQ7tgukoQefFdZ2GUqhy1rcxVOmb1+M68="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-BLagb34QihEzwPu/cWom/RKn28+9iL/vu2Eqg5RBEww="],["photo/","sha256-8Y5gOusO5k01CSB/1n4RtAaVY5SCAO8onbyUJAVE29A="],["venue/","sha256-UtE2X4EKiecKs9VWYV/zZ1dRdK1swc3SCj/bX6+nR3Y="],["seating/tables/1/","sha256-EQQ2v1k9R2drWs9fhJBxFKlzqCK1dTtmz8jg7DJlnPo="],["seating/tables/10/","sha256-TMNjcz3Bp8ekSbBxDLIhYl4J/vVozINKi200x0D+VCs="],["seating/tables/11/","sha256-bSODlLw3CtuJcvWFOdesa5D1NmnYiNNWlIYPZUrx3vU="],["seating/tables/12/","sha256-VYqKEMbJvz2ll7g0E8ZF5yx1Q7O3cOCApFMYp2HZpgQ="],["seating/tables/13/","sha256-JlYIXPRD9w8BaSlsfEdQFABU3RuqAzdrChmQyPOERd0="],["seating/tables/14/","sha256-SKJPLEIDj3YMGRGMnVZRlgDUlZ44MY6QIb26KWYEz7M="],["seating/tables/15/","sha256-5Hu+B3DkzFDYpZH+t7jZiAUB3LkoGawc+ze5+E6c22c="],["seating/tables/2/","sha256-PNJoQ3Hj4kKdHEUj3DFIlHf7xKnYfIIHEiqF6rDZRJc="],["seating/tables/3/","sha256-9fB0qLPtMkgvtbRHSapxLiVPR9zOxB1bGKqRCoCqJCU="],["seating/tables/4/","sha256-l6fcBuVsxQBIp9hNhF2lbMzzxo7PNdArykAloS+Bwnc="],["seating/tables/5/","sha256-3mu6km76/hmGwvSJ3VlhWbeH92LlLSsaxKtpY9oW8CU="],["seating/tables/6/","sha256-D7iWgAW2gi9dQXxeeNAJDdeOoaNBx8I8RZ6IobB1fzQ="],["seating/tables/7/","sha256-b3CHjmUvDNIqHKntrt3JdqVcmSG1f8qHfVLh4Gh2Mfg="],["seating/tables/8/","sha256-cQ3JLmIcqufz85fKZMtL4h5NT3wbHEEUyOxkmb23IHs="],["seating/tables/9/","sha256-V9f+s39f6PDv8/YzZSRKzGHdAIyE2MhXI46BgDUZ+do="]];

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
