const RELEASE = "c5ce376a1b616524";
const FILES = [["schedule/","sha256-65XtrlyLCNu2aZX8VyeAo3ctOBvMXMoI/yAFw+lcZyQ="],["seating/","sha256-nEz5cuUzkE80b4KolhqD4tbP/9FFkDSj+DwcCmzl3Eo="],["seating/tables/","sha256-v3HeVoJWrGTql7gGVW9y6Yz+ClctxLsTYRSsh6y0iis="],["","sha256-OFfbn3wLxxNeW6SruCblbSVwSfBSetnFVM2AHC66eGE="],["welcome/","sha256-1TSzjaUox6N2odHBcb2sEUqOqX4gJ5sPmADovRW196A="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.CqovNL26.css","sha256-e+eG7CMi9oWgeTkeOGeo+Qzb+NumpnriUATXKnriBxM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.LumchZfv.js","sha256-V8qyMsGnezylxTA3DUns69O/GMMs46KyWNis6a/tXt8="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-yDbXxNzo0Sf+SuLTMaajGiuM7coLqb0h4LA2lcP6/Lg="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-Sidy7uy7vGKZ01o44mIUpw/jpznsyUGUGA8gMr6FH08="],["photo/","sha256-iMoKfcKkHJoTGvmI0bYkxSA8DFhR9tEDSwbJbwDqWPY="],["venue/","sha256-o6hynX8ZJVncFypFOuyCYl6lQvwtC33f7q7EAC7rYww="],["seating/tables/1/","sha256-TKwMdRRTu/CmdqU83BvfploR6KknU/mFIaQMmtfeGuk="],["seating/tables/10/","sha256-AK2OotRAz0ZTJnq22p9puc9RuE+GAE3zdzcYWl8NR/k="],["seating/tables/11/","sha256-ORHu6lvPRjyEC4Tz8ZD3+Z3JKgYIMt23ez8v7ZioMe8="],["seating/tables/12/","sha256-aticb1h7cq1Mr8cTl9+Q9LhSIIeSbtmm4l0VfQq+uo4="],["seating/tables/13/","sha256-81h4ImEqUvRSvT3yJyWF/Z1Q1FC+nfvmigjOEH96Tx8="],["seating/tables/14/","sha256-ASyqlPJlMXuvXQHEB9rBB62z/CDnXa7TcvwBgZo0LjQ="],["seating/tables/15/","sha256-ZURZajRBdZj9QUpk4h91OgsKXKFQePSeh0FvaGu+Oi0="],["seating/tables/2/","sha256-RTzUZci5/Gjs6p2Fm/8o6Idq0cwdJP9A68SRKoTFBVA="],["seating/tables/3/","sha256-wio2lDENNXxUu+dbd4Ecpw0DP3rYGFFp8SFjvCL3YLI="],["seating/tables/4/","sha256-l26xC+NDfa6fwnvy4QamjbYhe0Jbf0oAAfX3upgNjjE="],["seating/tables/5/","sha256-AphhNKi4aSiz4Wb/2RKA6Xt7bwg2g7VwiCwQgn8h3pg="],["seating/tables/6/","sha256-WNT2y/SuNJ/t7V2j+VM7CUvQ6yBdvJK5liYen7Oyvto="],["seating/tables/7/","sha256-/c9BnLvSamRC6LaAc/37eX/qbmx1JERbhXHaxOuafnk="],["seating/tables/8/","sha256-TvSsDp0Z3SensC3oTFt6EviJYolh6bS2z+0JRCFyrIk="],["seating/tables/9/","sha256-euMtJIJOMHwPzyOCSbYwCVtTjvP5C555qibGhfT4z0M="]];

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
