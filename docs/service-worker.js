const RELEASE = "eb7d58c48579365d";
const FILES = [["schedule/","sha256-Zb7nJFOWuuWfyZSULF+dK5ZfLmoyr/2hZmmmkqIXPEs="],["seating/","sha256-uwGd5tvI5+NW47pZWL1j6Pp7dIjNvDLLHqVqEz2ye4k="],["seating/tables/","sha256-GiVpLjcuxBuWdK0VSqsAYAWzT/BSDdyn6cwuaDWJyl4="],["","sha256-EgIR3A3fD7TzDhvXgMqtsDFhRtzRQNXVeuDSlrMIYGw="],["welcome/","sha256-e6wKozdRq0mvJaYPbKkkynHo4oQXWPaUy3LZT/xg4Cc="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/grass.DaQ5xZqd.webp","sha256-NoOAZfBciVrzTyX+sbq0sNM46/DcY+wSLeXyEGWReBc="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.CRVIE8Zk.js","sha256-l+bcgon0qQY8em9LfiY+oTwKPV70XvT9fQ8ciWbc+QQ="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.CYU--127.js","sha256-NvidugveVYXvcR3dsRaf2RO/k9nFw75N0h8cvbYevEM="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.Cnko2YAh.css","sha256-JyW4EGbFvXotgcnrzzplItvrYOSDVMNnXn6bIMTAzOs="],["_astro/normalize.BepUVcwm.js","sha256-a8mUtwI6QoU0isY+fjEkwxvSGDhWlVfywqxJlc/m1CI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/photo.astro_astro_type_script_index_0_lang.BOcckBf-.js","sha256-gWORM9eP2LLE4MPECUY3MNxP6zuTG3nJOZqu5WnbHqg="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-xpWR9cSW2XbyCO9mHChcRkPA0O6M8OVFjW4k+hosd3I="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-eo5ZjuBf9NijEeJBnL88Hs7pfKs/BDGufdhaw+030SI="],["photo/","sha256-hsTL4IP270bKYj2iKCYEGcFZk+7Gv/S1trDii+6Zj5s="],["venue/","sha256-+3wZFaZbSJsh3sPx9eMuwzHjlCeEp0zO4FsU+Lv+zns="],["seating/tables/1/","sha256-OP7rVg5ZdNM2AGxk2QPnHQFZ1iLcMX08tQlirQgSNSk="],["seating/tables/10/","sha256-c6jDn0GxNFtvYdkny/qd2b4Es1ExLwPemL7Yub/JLVU="],["seating/tables/11/","sha256-YxWuK1Nzd6JUKw9r6/VbPROzhUG7WCPF4kT/EJ1yqtk="],["seating/tables/12/","sha256-F+JLXcsdVBciFArooJK4LSHCvzI3LTD+akhrp6eOl3E="],["seating/tables/13/","sha256-LoYnBDqpJPtqmIdNmWVkkw1qKGVy/eZX13pjOBc6osI="],["seating/tables/14/","sha256-jcj/Yi6O+fuR/jsapWYvxrRw/fhSHprfWlN8Hy2OdW0="],["seating/tables/15/","sha256-lc1CAYwAckpyMnAiN+lCrmq6Pd3ekPfSI0Z8MLbO7nU="],["seating/tables/2/","sha256-IKfvxIzDK7UcNfZOD3zsRlfXaSpmgNaLcw5YMVr67ig="],["seating/tables/3/","sha256-IYFAsn1PAocDXjE3VmH26Z9sjWORircH4Ag+DuioAHY="],["seating/tables/4/","sha256-76GmL4FwXBxD7eUOv/aRoA50h+Q/lbc8Wqp5vZxVAM8="],["seating/tables/5/","sha256-548zN2ovCP+cAwx7e++oJXGURHW3wVEHNc70v7L8pZQ="],["seating/tables/6/","sha256-PC6dC+f9MIkB6dp7hFS3sD3GfvN9TGl31M+o3oVPsBc="],["seating/tables/7/","sha256-o1c33IwcviKHBhf2H6qqcmHCRw25fEaYvXQb6XDZuj0="],["seating/tables/8/","sha256-OxNQRBjti9/FL2BNKlrz+jRNfd5eJ3EELE22qDouyZE="],["seating/tables/9/","sha256-sgUm6mhT0mp0JpHAb3B0sEcrTShtqK9PLfzb7YVHD9Q="]];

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
