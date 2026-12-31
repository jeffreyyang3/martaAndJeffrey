const RELEASE = "f98df75883fb6c4e";
const FILES = [["schedule/","sha256-8nZlj/2pDPqnt3Gw36Zk3dmEpRzpSpdEFmTDlWk4QP4="],["seating/","sha256-GKLtNvhgEJTNuF6+SnAqbQIDMNMyCSoquByS8Td9hY8="],["seating/tables/","sha256-dZ6XAZIN5uL4+jt6+0T0DyKYeO3Q1jUYuG5/ojG3zrw="],["","sha256-l/ty/qMUaMzXyyV8Jh5Ue1yUh3w8QdagCzcKpzQd9jk="],["welcome/","sha256-EsPjJHLRdlSHTyG2CjC4JBGJc6P3ed5+RIeL5vXyELU="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.BKst6na0_1f0Bsp.webp","sha256-bXPE75S8sc+LhB51BFdKKgq2kQydNtz4cLjj7qTG58c="],["_astro/grass.BKst6na0_Z2brxpO.webp","sha256-8gbAFXqcSEsDILcydPmWbfKqV5P7J6Ql2pv/OqLsdCM="],["_astro/grass.BKst6na0_zMAfy.webp","sha256-2DzNBA6fkWhSnZc4PncgdPt/cGOeVVX3sPt8b83y5hY="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.Cnko2YAh.css","sha256-JyW4EGbFvXotgcnrzzplItvrYOSDVMNnXn6bIMTAzOs="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-OZPLhPCZuAag5BLNWjShLL5Yq1r40f2v6uq2K7zSLdA="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-YYiFJeB0qW+CAwUzp8VR4AazteSViSvCCEnMCPzvI9w="],["photo/","sha256-Srj847rfs8Yptsli5cNxBbYUAdz+gxMaPj5/6451kRU="],["venue/","sha256-8Mz+KRjZZ5IgCDYVqFq1BYvLJrTU5ar5ShhvikRa2kU="],["seating/tables/1/","sha256-G7kjwWL6Up2U7uYDj5Eq4DyaWt/bEL6WXZptrLEgpvI="],["seating/tables/10/","sha256-RTG2l01naH85obXDvOqCJNMveq9KLXN9OzyqZE6NNzA="],["seating/tables/11/","sha256-PIOtR6sWrwrFiefyKplvS+fUSqR0sJG6HaIFDUIhcIE="],["seating/tables/12/","sha256-AOGfc5CAgrn1Ml2aLOdkNMhkhAstIcYTqCDMhC88DjQ="],["seating/tables/13/","sha256-D7okJ780PiDqYvh8bMO4Jew2yVzLUQTpK3f6Zd3zmdY="],["seating/tables/14/","sha256-C9Y5/YQO3H19+U+C7zojDZalciXH1N/IESdDrcBqBAs="],["seating/tables/15/","sha256-5TMXbMK/fk6GF0G9TK0mFwSnlQh/bibUBn2veK03ms8="],["seating/tables/2/","sha256-89JoaQWWHPDLsdeQxwCEzQf/zraKDLYyThd+xlCze8A="],["seating/tables/3/","sha256-YCjiRiJ5GzqcqAwXlDkRk5N/oJzjXIIDIYrhjIJHWnU="],["seating/tables/4/","sha256-KAhrSDp2nODkIiBj/q8ZRPz3mzxR1qDsrPpQlBNGmjM="],["seating/tables/5/","sha256-NUWMPrKytS2edcPozVaT3uZaFf7AVJdXhTc2hXJp2D4="],["seating/tables/6/","sha256-oHa3WWxgYB4kIV+6cTAJAwy4SrGavXSrqg45RNS/y/8="],["seating/tables/7/","sha256-D3CL7DUzGWoi/u2jG/nND16ckJ/1BMU4sTq96WqT2gg="],["seating/tables/8/","sha256-AJtscs9YjfBaB2nMiJmtIl7KbK2V1nmVUtnr9Si3s/Q="],["seating/tables/9/","sha256-kS+HoOUoR3eL0sCkYT6HJq8PQlXSKCmidYin+VkN1s0="]];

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
