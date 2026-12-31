const RELEASE = "fb62aec889e6f2de";
const FILES = [["schedule/","sha256-J5EE5avdZCoq7FmgjB2o80lTZFA07AEREQL/wrVhD9A="],["seating/","sha256-nL+JdqXcoID1KkpfrEpWY58TTGY54+M7yy+uQaM2opU="],["seating/tables/","sha256-NhWq5EET09xvuZr6ophR6j733OaWiu1gOrWNUXthtNk="],["","sha256-aZXOsxevZFgaDIPJxw2nQ/4Ulm4ewG/kCbXovvqloUk="],["welcome/","sha256-uWdTOJZTevEk7J9s0qHZ7qLUuFfBjUnfneySWB0BzHg="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.Cnko2YAh.css","sha256-JyW4EGbFvXotgcnrzzplItvrYOSDVMNnXn6bIMTAzOs="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-MHe2geFFwDeJg2gl7Fo0AJI6ZHkUYwh/PyWYUU2ymZQ="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-0CcbLMOfxVOG1Au4fKhbr3I7cVs7Sz1+5Fqu6pS9pdI="],["photo/","sha256-MC6SlfxoybN6zb89ZagR7glGdnB8ggdnPdomV146kkI="],["venue/","sha256-p7A09UARgEs9ofO9B/gxtMiEfArF7CAkX7TKXeQSZKo="],["seating/tables/1/","sha256-atgxVCsTp3MgVDLanI6bFZoIbIAvI1qjoTfQ+8aBLEo="],["seating/tables/10/","sha256-eNRvnqEF+IN9Ukr0v7Eo/3/m5CLgH0xscE+8OWT6leA="],["seating/tables/11/","sha256-laj1vUBW/QJar2tyHL2/cPzV24ITZjCp2oEbnNL/86A="],["seating/tables/12/","sha256-UIdZ1gIWykNgS6ORNWm4EzNXnt6jsVe5jrpM0/rhiYc="],["seating/tables/13/","sha256-tD/OzRy1VztSj867HDK1ecHIJagnRZ/vWoUGihLnZG8="],["seating/tables/14/","sha256-0kOf1Wk9v576FrA1BivuKCvYH6xqTQlyBfr6ptlIrJ0="],["seating/tables/15/","sha256-NDBhkK5GL37oyowCMASyqwnMwjKUU3NLL6COhx8TgtU="],["seating/tables/2/","sha256-rD0gJZr38ECNDM02bTRVhAu7WBF0GacfZiYHfQ3rJ/c="],["seating/tables/3/","sha256-2fi91sgrhj3D37BsAGbHPyCdNVxHn9XfkjdVe8tG5vU="],["seating/tables/4/","sha256-Sozh0ovYLo7HhZo/JIAyCjQf27uCTMlakkeWtOe4TJE="],["seating/tables/5/","sha256-XjEAQXs//dY4CQ9SR5q4F9qV8Nrl9iKP9Kcokr1bSMU="],["seating/tables/6/","sha256-wVLbfJ0vpCk1wQKuGy+fIJxsaq8UDZoF+bJMJvFG6fk="],["seating/tables/7/","sha256-TfiUTTy45PpEHxPP+vmswHAZuwswGV8XD6QgUSWdyb8="],["seating/tables/8/","sha256-5aejyYThWEc220Il24O4mkz0OcwzICDK0yDHGDuC1iY="],["seating/tables/9/","sha256-bqTC8Dy0luuesdnOCMzL3TcNmQiTXwZTTEB6466KGUY="]];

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
