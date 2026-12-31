const RELEASE = "016ade9f4dd98df1";
const FILES = [["schedule/","sha256-oopm90Emx3J9SyNnCRZdLfhsxk+cI9Q4ndJrVC/rgYU="],["seating/","sha256-XwpTf0f/6lmSM87TBsRUc9/+OJeI0kMGJV5ITdeOyuE="],["seating/tables/","sha256-g8HUOVznBXddTiq85sw4xeQXKG7hbuabw/B/a3k3Qbg="],["","sha256-L12ndhTj12ZPv53TJKxsK+vxbqDvrY+01vaELOzqNi8="],["welcome/","sha256-7lw7nhrw6Aitf+LSnqwpo0zDQ14v79FlxhxckAmsFWM="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.Bws3l6fc.js","sha256-2Yg3blVPOgo2O5vvUJtXax66m7i2TqNnTIKsoKIZPMM="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BuH05aDx.css","sha256-Qv+chBAGROUgQXrCzHssUt6i7OBDLRScefVSAF9C+sM="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-BYoJlp-b.js","sha256-ym98dB295avrfQItb+1mmwHP4D1wuqO6awUqTp4mCb0="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-6FwX3T44fQfa88myRpkZoI3PKmYZsj5sPzDvnU+0Q7E="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-2kwyD87CwFM9j4nvlCzQ6Ukelmsg3Lek8dqlgN0dpUk="],["photo/","sha256-ol5GcBfW4J+XXqlGnmMM6wJUWiJghibOUd5PshOfpwc="],["venue/","sha256-VXeIdoViNcmmXNEZaVSkH9gLhcbiEhJq0Q3vMh5438g="],["seating/tables/1/","sha256-Gcl+R5gS86Ay8gEaWKZIU08th2IW7UnurP4PPg/wEYM="],["seating/tables/10/","sha256-u1LIiwTJ+zfDmQFCmdf5JThtQ20apgB8OckAT9W9rZ0="],["seating/tables/11/","sha256-nPY5fUfmtKKotFL6UHlNJqh5yPFJd9eOsyyRiTxKKAM="],["seating/tables/12/","sha256-QkoxFCC93xO/F7dIqTelx9c5jN8pl6Ns+/YJsgxceSU="],["seating/tables/13/","sha256-hOAXH6UxtReFgu905a7PyJ44auxMWOTq5gcyy6mhpw8="],["seating/tables/14/","sha256-IGDQZE1uI0H9ZONaO8Y9WsRA5Mk8VwXTrAmLm2cp6w0="],["seating/tables/15/","sha256-9L+JBx8K5vtXm2d8UdModljUFTqgpDR6l0OBXH7NFPU="],["seating/tables/2/","sha256-dK5RRNmdvig3IkNlXnRzHDX+TGuL98GJuJENnXez8zI="],["seating/tables/3/","sha256-jJIpDioqbO4Wfr4YjfDhNsC9waORB2WVC8YZ1L9IR7Q="],["seating/tables/4/","sha256-kT+FtuVt04IkRVKC7dd6W8Nb1IHT81nfUMW8LMTRmdw="],["seating/tables/5/","sha256-LZlSgv6IP4SEkcF1W3Dh0kKEzL80+u3t9a5VnkPOQHY="],["seating/tables/6/","sha256-UDHFkTZ3SgseHE1zxf5LV7YHkS/eGRAcJ0j3qlAwE+8="],["seating/tables/7/","sha256-LxGa24UHiz9+GW6Kf1vDsrZjw7SUcm/KEXhdB0c1iOE="],["seating/tables/8/","sha256-28A8v5TT+N4Z8hk8qE+mKeNJmCLBoYRnLMxNDMGFO/I="],["seating/tables/9/","sha256-NJHkW0F2YVNAeSMEteiun99OXBzhMKKxoNOxLTMh9Sk="]];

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
