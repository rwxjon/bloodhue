// Lets Bloodhue open without a connection.
//
// The network always goes first, so a new version is there on the next visit. The copy kept here is
// only for when there is no connection, the server fails or the answer takes too long. Every page
// carries the whole app, so the last one that was opened is all it takes.

const CACHE = "bloodhue";
const COPY = "/";
const PAGES = ["/", "/es/", "/en/"];
const PATIENCE_MS = 4000;

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add(COPY)));
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") event.respondWith(openPage(event));
});

async function openPage(event) {
  const network = fetch(event.request);
  // This comes before the race: a slow answer still becomes the copy for the next visit, and `keep`
  // has to clone it before the page reads it.
  event.waitUntil(network.then(keep).catch(() => {}));
  const response = await Promise.race([network.catch(() => null), wait(PATIENCE_MS)]);
  if (response && response.status < 500) return response;
  const copy = await caches.match(COPY).catch(() => null);
  return copy ?? network;
}

async function keep(response) {
  if (!response.ok || !PAGES.includes(new URL(response.url).pathname)) return;
  const copy = response.clone();
  const cache = await caches.open(CACHE);
  await cache.put(COPY, copy);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms, null));
}
