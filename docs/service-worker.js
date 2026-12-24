const RELEASE = "9a17f02c9934d6f0";
const FILES = [["schedule/","sha256-Hh9Jyg/9aGFDEursSIjfBMeOw2wj/aFGXbpPZJs6yUs="],["seating/","sha256-UZEOxFQ0P2guFHyBxluZXG3TuWv8fPa1IsAjxm7bKJI="],["seating/tables/","sha256-EG9cy5xMRa1jev7yKHEgtPAZAlCsSnRCotQPB/VzNtg="],["","sha256-ybgrWMjpIFQvfzdhj/csSdqhcVDdrxxX6x0xuKALrTM="],["welcome/","sha256-7Fs8h0EMlEFGeI9IVzv0ge8igTtJDOL7LZmihZDvs5U="],["_astro/_number_.astro_astro_type_script_index_0_lang.CUoATIU6.js","sha256-Ckr+R3DIHufHfo1T3Tm8Sqry1OVgQ00iPCF8U8TpXrM="],["_astro/couple.f6IBlg-q_1AazAu.webp","sha256-1/vXCw8wHmN9kqo7BSC+Vqe7NowfrjEV3n19DTNCfaw="],["_astro/couple.f6IBlg-q_1ONRe.webp","sha256-jDQP0mHa2B8aXdzdP7Mau/z8DHFJGauuUh6LTN37aV8="],["_astro/couple.f6IBlg-q_1PfLwv.webp","sha256-0S+Id3z7izwO7eR85vL3INRfn/7hZ5MSve5ZwxeMxBc="],["_astro/guest-session.Dwbz4IVb.js","sha256-R3mOTLSBeBrqgHoQW/C73V8dYvAyd7GkXistqRJc8OQ="],["_astro/GuestSearch.astro_astro_type_script_index_0_lang.BzHdaqpL.js","sha256-toGt/sd/0gkS//yR73wPZhZ7TslCFWzdOnwct8WnSwY="],["_astro/GuestSession.astro_astro_type_script_index_0_lang.gFBcjKXt.js","sha256-FZ0e3EVdjCsaqngbjiey8f99OpWNTmWzbFE7KR/wF6k="],["_astro/index.astro_astro_type_script_index_0_lang.B8gBKz_i.js","sha256-x06KRxhlBDAgjsL/hilyNo3oYXQwN7GFkySNNnpd2L8="],["_astro/Layout.astro_astro_type_script_index_0_lang.ClbAa1iY.js","sha256-zUqsc8fJeId3HuumLiSfwL9d92fesIwp7g+BWt/KMFE="],["_astro/Layout.BMHjUNFw.css","sha256-XiXFykJHPnwfioRRHBMHjfKzbNYL+6+Q59x6cdKvqMA="],["_astro/page.tougUCvb.js","sha256-f+bk3bZKP/B08rNMrW4wihZR4pnmAo8H1H/m1J85lc4="],["_astro/seating-back.uCQDEdIy.js","sha256-vG3iKRb6jikxJg8Ksh6j7dvOuq0agI384PCIDZ5Kf+Q="],["_astro/transitions-a3TPUQhA.js","sha256-FIQsZ9QN8AmKCUK+yfaKKueLbsZdC6JXNA4EgawEEkQ="],["_astro/url.AyqkQjDl.js","sha256-a1cgz33gs+21kR0y1vVAckn0z0sdsnwD+a7z0n2KfDs="],["about/","sha256-kru3eGoHqGDzCRnph1tzrh2Cd83cZcJ/vaWCd9ArE+M="],["assets/eucalyptus.svg","sha256-1/UTVpK2Sr+Tp2UJRgZyUU6qqv7Qw6ZvcnccmBhSBcs="],["assets/sprig.svg","sha256-j5nWhvd3f1FI76TkHtfCOUo62jEu63fo14uMQesEr/4="],["ceremony/","sha256-EpzgZCCTaHQtHZdJCYWZ1CKOa0l6rQJLaDk2GCRQkjA="],["venue/","sha256-DkH2wgkufmHUF/NhcDFHNgs3VsueOVPTVawWE4hTfmk="],["seating/tables/1/","sha256-+GtQWOAU4LLNHyfK7ucERSQwtNt5jdRsSbSEjpaZF7E="],["seating/tables/10/","sha256-sxA6SRkiLexz8EoqiD9ED7EhHnjeZE390w/LqeulngY="],["seating/tables/11/","sha256-WkZM5bAjzUsuGoKZGT9IqvJFA1EJDGgKpcC+1Ki6OZ8="],["seating/tables/12/","sha256-B8AJXQ349aNLGrdfd11/3827XOSoCcWDgfs9imUzLuo="],["seating/tables/13/","sha256-faljns3j+MzDNHzp+0FC+GFrCDm9ucWUr/wOL3ix1Ts="],["seating/tables/14/","sha256-1jW+BFklPXWd/dxLOtBqPGX5d52umJIFR29lWOBMtNA="],["seating/tables/15/","sha256-BbZomKr3aMFhu9U0Yrj0pUuCedwivGTh7uSiROTnZls="],["seating/tables/2/","sha256-86Ra6T+OAvaWt9400WEnLN+S8IUQ5wHaCZ9PBxqPxr8="],["seating/tables/3/","sha256-8lknOC/Thlf4qQkVmz4hnh4IzimYJZ6R2KNnZq9gPFs="],["seating/tables/4/","sha256-ujRIX2baIjUrseCPeB+myrFeJkmYqgxn5PAEMemdxT8="],["seating/tables/5/","sha256-sdmQdfU/c/T9BbwWiUwnKpV5OrFxzMrcBkeExVesEWg="],["seating/tables/6/","sha256-DCj/0g9nwQUJWvbTOUf3BfcVNskyBk9IwkypJwcweEE="],["seating/tables/7/","sha256-mDu64PKnCCZNXaQZ/e8TRbwgnB4HM+GaGNTZ9+ZgvTE="],["seating/tables/8/","sha256-yLnsDkMS3nEelVKca9p2iQwTf8XZXq5WmQdWln3b4OY="],["seating/tables/9/","sha256-/K4LXZI2tldI7Rb4yZylZsdr9sPXamj9UuJhbkohgGo="]];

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
