const RELEASE = "aa7ebfa7b617bc49";
const FILES = [["schedule/","sha256-bGuYPGDFA5w41jFjFAzemW9Cbti//z5448vn38xPIuw="],["seating/","sha256-WlyKi8TQeqM/4RgQUCJSMAQisDCvFvqB7W3hhNdTv88="],["seating/tables/","sha256-pQTPDtdddY2VCpcoklcL7lGEkPBz8g6KeBzBEcX3weU="],["","sha256-fYSciiZDk0R77LTP+8mWePthG4CJ9p4kbPP7AXjFYqU="],["welcome/","sha256-Ldhyj9V4O0BWattkOtqzCHjnDtCwC03jBt2jU124aGE="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-nkUnjRnV/MMRzMcXYGPEreyBzp6Z2BjFC5p9GNTZ+yc="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-H+IC7rVpl6ZWE0jCNULWEmf9yNCQb0AR2zU9cnVUXfA="],["photo/","sha256-q6h/nh/QClcGLhl5u1AQILBzxHQ1Ff2gWZ3v+DyKL4c="],["venue/","sha256-9+P+IXYj/blkVi+Wxo3xxH3uBlufQWQZcaXfIZUUhGA="],["seating/tables/1/","sha256-m9XIa0IvUcZbhKcZO1Mz9LFZmlIvWL/jYVbt7n5VbWs="],["seating/tables/10/","sha256-ECFjFbq4bOw+91fBlHNKhhs1Z3EnU0Ictp+ZD4JaPOA="],["seating/tables/11/","sha256-RPuMIn4PKc3ReSycixAekEAyjixAQt5JwO5Wa7uPq/w="],["seating/tables/12/","sha256-zSHMeG1cMvwSJBhLtZ7r52vXtuRT+6d+bTJWPgTGIVU="],["seating/tables/13/","sha256-ZBGSG6xalOMr1vjSLnSwJbEScjsxZRCcj098R6qD64I="],["seating/tables/14/","sha256-KQ+7Tcytp7shY59tObxa+BLy/CACARLHcoT7sycs/a8="],["seating/tables/15/","sha256-XMdWIVVAybmHObkRJfYQx/OAI33pudbxIBKTBYNk6JU="],["seating/tables/2/","sha256-PdXmp6T14179PTsa2NmmXJsuXnCrOf/fpeiMMkYA/As="],["seating/tables/3/","sha256-5hhIkT7KPkfxpMrwKhKtKliRqGeoxQ4SEdwpvG6XKdE="],["seating/tables/4/","sha256-z1Q0rl3637VHNYatd84M60y6CoNj03jyAeg8vm/Ygys="],["seating/tables/5/","sha256-DnWc/20wcbo/soi9zuiDSw//N3s+p13y/+V4jmxpGqE="],["seating/tables/6/","sha256-PErLucMj3zODSJzu7ebj/nrcOXLN8wMjxPdo9JWJEIg="],["seating/tables/7/","sha256-aLaUw5G3TmiA5OlCkFuf72GgoXGKm42IuVVUuUtXhx8="],["seating/tables/8/","sha256-eYyDC9Am+2BHSjQz2t8b25r3moYKvaS2WvZe5hbHNSs="],["seating/tables/9/","sha256-i+yJLDNuK04gyDQEfd2CcdweMHuaNs8PbAcJTH7qyiE="]];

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
