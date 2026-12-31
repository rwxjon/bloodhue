// Lets Bloodhue open without a connection.
//
// The network always goes first, so a new version is there on the next visit. The copy kept here is
// only for when there is no connection, the server fails or the answer takes too long. Every page
// carries the whole app, so the last one that was opened is all it takes, plus the files that it asks for
// later: the decoder of HEIC photos and the places to see the palette in use.
//
// The pictures of the Learn screen are the exception: they never change, so the copy goes first. Those
// that have been seen once are there without a connection.

const CACHE = "bloodhue";
const COPY = "/";
const PAGES = ["/", "/es/", "/en/"];
const FILES = ["/heic.wasm", "/room.scene", "/poster.scene"];
const PICTURES = "/learn/";
const PATIENCE_MS = 4000;

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([COPY, ...FILES])));
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { origin, pathname } = new URL(event.request.url);
  if (event.request.mode === "navigate") event.respondWith(open(event, COPY));
  else if (origin !== location.origin) return;
  else if (FILES.includes(pathname)) event.respondWith(open(event, pathname));
  else if (pathname.startsWith(PICTURES)) event.respondWith(picture(event, pathname));
});

async function picture(event, name) {
  const copy = await caches.match(name).catch(() => null);
  if (copy) return copy;
  const response = await fetch(event.request);
  if (response.ok) {
    const kept = response.clone();
    event.waitUntil(caches.open(CACHE).then((cache) => cache.put(name, kept)).catch(() => {}));
  }
  return response;
}

async function open(event, name) {
  const network = fetch(event.request);
  // This comes before the race: a slow answer still becomes the copy for the next visit, and `keep`
  // has to clone it before the page reads it.
  event.waitUntil(network.then((response) => keep(response, name)).catch(() => {}));
  const response = await Promise.race([network.catch(() => null), wait(PATIENCE_MS)]);
  if (response && response.status < 500) return response;
  const copy = await caches.match(name).catch(() => null);
  return copy ?? network;
}

async function keep(response, name) {
  if (!response.ok || ![...PAGES, ...FILES].includes(new URL(response.url).pathname)) return;
  const copy = response.clone();
  const cache = await caches.open(CACHE);
  await cache.put(name, copy);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms, null));
}
