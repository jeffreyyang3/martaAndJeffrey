const RELEASE = "0343bcd62ddacb8c";
const FILES = [["schedule/","sha256-rzr+MHJlf/986Cws/V9h7dexY/VOwkwklhVdAWMVEm4="],["seating/","sha256-qR2UBZxJ1DNY06d51etXtVw4/GEcplsivm02CmJbirs="],["seating/tables/","sha256-zPESnLuqSabLg5nCebPJ+4N4AiGK9feD8Adp66yqrAY="],["","sha256-ppKhaumD3P/M9nXmM/7Q14ypUsEdPxzCb6BLgSXTmng="],["welcome/","sha256-/yeU+AQYxArSBhQ6alVo5KusT/fnizvf4mBX30s39E4="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.CqovNL26.css","sha256-e+eG7CMi9oWgeTkeOGeo+Qzb+NumpnriUATXKnriBxM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.LumchZfv.js","sha256-V8qyMsGnezylxTA3DUns69O/GMMs46KyWNis6a/tXt8="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-4nCavV+gyYgS6DATAebIaBxXKnaJSBjHiKnDcDBGRK0="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-tlBc16DTIz1EOZidXYkO3spHaVMnVdE2qpQTsfGD7KQ="],["photo/","sha256-NQCUuhio4NoU6k1fn789Jre55iEiyelb2h0jVjilYj4="],["venue/","sha256-4OJS99QktCMa6WysyEmlqT+I06BSUWOdj73B8Zaljnc="],["seating/tables/1/","sha256-glR/3F/cD6ieUujqd1nhX8HaB8u2rLpOQZ24NKe065A="],["seating/tables/10/","sha256-Cjzr3zb8eB7e4zdRndgh2kqKkQN4Bm+T9ScakZX0/Pk="],["seating/tables/11/","sha256-eLh3i63lUh7iaJOtjuR9dUVt2QnP2tsU0kRhoUspixk="],["seating/tables/12/","sha256-O/dARUgVadK9N4sUmrmg6+PqKAUM0itxm5L4oem8DFg="],["seating/tables/13/","sha256-JTTgU/pxgU9pQAZS9e2oTl8arUWsrIhxcJ/n4I/NJOs="],["seating/tables/14/","sha256-IXOQbVR7tlaQCQe94ms/JPfZW+OWmIRYhnTWZcIIjBo="],["seating/tables/15/","sha256-UDgvrQNFF76s5pqSoR2eXslFYtjyixuyKWEmvkQiCb8="],["seating/tables/2/","sha256-aqdT5iA9ykagGhdfMA2mn2B+WpldzU9y4BOvbxH16Ec="],["seating/tables/3/","sha256-A7xSRtj2e1tJONDhf66YWvXtBcgqpdZZgEqlWKNj4yY="],["seating/tables/4/","sha256-91M1Z1BkeHaViUZqdVa4E9AjKzTbn9IlLTFnRXOYh/Y="],["seating/tables/5/","sha256-TReSD7GpUyt0tJzv63ofDGflyoda147jZqxqbr0zc5s="],["seating/tables/6/","sha256-TYYdKGde6I7x1F/4JIr8e1UWVYbgdS/q/Q5OM5cqP+U="],["seating/tables/7/","sha256-AwZwTaLtbXV9BYAyUCwb/K25mYgTRPk8kiwBxDOl6d0="],["seating/tables/8/","sha256-WTT8135vf23Ol8r67S/322PMhLwMwbd+96cszVejYpo="],["seating/tables/9/","sha256-OkOxUOEjgnjUcan5I6EfjbzxB4lE/CjsvKlzxDCCb8A="]];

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
