const RELEASE = "ff08203f3ed9c708";
const FILES = [["schedule/","sha256-9dlApJovC1vLZqOOvcOBNMeMsS4a1u9wYDiwUfPOQWs="],["seating/","sha256-/4LoXZ/rKjxX1DM8avAoWujZ+Q2A+sKlyP622fFPvRY="],["seating/tables/","sha256-cfMNvxS89wX+E26gVMxm/SqIQZmgWC8zRZ2ECStz0zE="],["","sha256-0k95iFkGe4pSLE8q0tRczrStAwsaTibjY7OjrPDMYfk="],["welcome/","sha256-9jpPyfKP4bs94nP5EvE5G76psQf2evizoeJac7+p/FI="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-3WZ9KwoeEFo78iAPrBy9vWYsVTJRMgpME3tRi/uKky8="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-ClQxLzSzn1Ul3dYlDVcjkiPInDdZ1JuD32IlrkXPFC0="],["photo/","sha256-CLU8c2T2MZ0htFU3sybmkQ7lb1X6i+d0SHTzY/yKp6g="],["venue/","sha256-3tbREPb82tdqZewiaMgcnF2OW52mAtJKQdOqCRkXWO8="],["seating/tables/1/","sha256-D1utUd7ey9g3BgCriHZulE/k2kJWyO33F6t1euMAAoo="],["seating/tables/10/","sha256-4Os1kx4+6/axQXFMCdS0NyV1GXi2PtlygdwbrT9w7r4="],["seating/tables/11/","sha256-8E/rW0Vyrhfb2h1/d9s3Co82SJ8uNRxrHI+tjfPfrwo="],["seating/tables/12/","sha256-AD1l0MzrRF/ZXlVMqvEj9QfTmwd64Qa4OXhYK+H3p6k="],["seating/tables/13/","sha256-q4DbSa2SSfjrmF/ITGKMXgnhLgwuEzY4cA8LZnSiMXg="],["seating/tables/14/","sha256-FKQaEDSm/8fcK9mHjfzs2lrS+tebasQwkVM8f1fdkcc="],["seating/tables/15/","sha256-CPMT61j8oUDI/NJOtrSJEErir6WbZfgTnnZ7ONRAb7I="],["seating/tables/2/","sha256-tKDpw865Nv0JtZ04dIxH03kDihNIiYMiyHwrZuErbls="],["seating/tables/3/","sha256-eJeTRTre+nWSVJAjMNZXe8tyYaeh4evoaFor71dXJbk="],["seating/tables/4/","sha256-NodWVAV+NV5Z6Du4S2poQPGJRNsUkBVzWd2VxCIlZSw="],["seating/tables/5/","sha256-J+H0Vcb66/sbPANVVFZUFsI6VqIvzYSGq60A0M4+WEk="],["seating/tables/6/","sha256-tVWK1nURoTrJUM2/1ZlcrEzJ7fuKiLem7FG2LsDAe4k="],["seating/tables/7/","sha256-g/5rIwpUYqyQ6p+l1b8ue9XrqY2go7OPqgfz+67eBPA="],["seating/tables/8/","sha256-T5CEoF5efR/yA9gIudrohIxIimRKXq45R/dBXNc1R3o="],["seating/tables/9/","sha256-nSutJmGX38cqxfnfGo4GstAocVTA0TzQunQ3yzjXP1Y="]];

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
