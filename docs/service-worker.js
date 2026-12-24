const RELEASE = "75402b21a383e393";
const FILES = [["schedule/","sha256-2qdFAiVwqReTH2m0qUTD7Qj1IDb89RdREHjE6C04N18="],["seating/","sha256-U8JrFOpymTRgeJcxxHEbM0Ka/F+KVd6vSCQyR6DeFZw="],["seating/tables/","sha256-C8ntwSqQdQEIv8aP3ICcX2CRWB75HuxlZBBUeKLAhvU="],["","sha256-ehjwtNPWqZkbRbOgWPZpazEYRWTj+ui9h51qdN2ytzg="],["welcome/","sha256-h4JiRFfHYylNkb3UFbtPeXT/PFrYLXq9aLaM9O9oHDg="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/couple.f6IBlg-q_1AazAu.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/couple.f6IBlg-q_1ONRe.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_1PfLwv.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BzHdaqpL.js","sha256-toGt/sd/0gkS//yR73wPZhZ7TslCFWzdOnwct8WnSwY="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.gFBcjKXt.js","sha256-FZ0e3EVdjCsaqngbjiey8f99OpWNTmWzbFE7KR/wF6k="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.B632baXv.css","sha256-aq/wefYyr2Z+gqtNSxM3uaP4HdxRIoBn8LfXdP+RWJI="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-d3FhqKWhHehw8T7bJHVvZ1C66/+/VUN7JlPqqXFOqmo="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-9eWtxCI08bxmQFWF8wKpR7kZeCaj1bs13Y9Jesv8gq8="],["venue/","sha256-0cDpDdiYYdSX1H3lIfaJIZ+72ag2N8eIiC4Xo1mDnLQ="],["seating/tables/1/","sha256-qTWy4f+d5ICRnddKtFafwzn1ebPDSR5+tI7A1KYy/nE="],["seating/tables/10/","sha256-0QjfEz7BEqF947+cBf1IadsCClgaOXF4xUN/silLQe8="],["seating/tables/11/","sha256-7LdbpCZNuwBEg6Ae886YD9bOwgMtBHrBw1ZNXLgXkfk="],["seating/tables/12/","sha256-D8YoeiOH5sDiUx+fzj48eTxmet+v2Bj0+HkwyR0eGGs="],["seating/tables/13/","sha256-i+HZNjPvtP3EXK3ZXqEmM0JBlWEc+nQYswN/kGhaSks="],["seating/tables/14/","sha256-6w3MgQqqJSqaamAEJ8kgrdNxvdYJTiZKXJigy2YjciA="],["seating/tables/15/","sha256-dbw/CTdXgMOt7aLmtTrsA6Pez23P/sMecn/VlG6Nk4c="],["seating/tables/2/","sha256-GgeV1AChvNzEyrOpN8TmNo2ygrnQG6TxQBRyHiZfUvw="],["seating/tables/3/","sha256-V/7a0u5rZwwRbSzawOQXNVN21cgu3Mzx4a0A9aI714g="],["seating/tables/4/","sha256-eY/FHA/zV/Y1uG8ORxrYhkgPcD8euDbRTX9LsnDIHtY="],["seating/tables/5/","sha256-oNkt58SOZ0+dPgDBZ3hcr8U9+Df5k7A+zyjgrhjdJO4="],["seating/tables/6/","sha256-1QtSY6wfZL4jSjDPjpDd3vIPcNxzt+9pIwoCxwjZa4Y="],["seating/tables/7/","sha256-/5Ikb4roKNsam6CW0GFcm17O3AEyiTCtFh7NIqQzhqA="],["seating/tables/8/","sha256-HB2o3PrOUwWwhGR/i+QhDYwGIyPIw/Zfk81SI4h8Jq8="],["seating/tables/9/","sha256-VasCw5Vi+BxGFRwGc75Ub/4WNNJa4fLP1AgsvC5k/uQ="]];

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
