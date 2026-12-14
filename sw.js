const CACHE_NAME = "content-ia-shell-v32";
const APP_SHELL = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./media-verger.jpg", "./media-agrumes.jpg"];
const DB_NAME = "content-ia-demo";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("content-ia-shell-") && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method === "POST" && url.pathname.endsWith("/share-target")) {
    event.respondWith(storeSharedRequest(request));
    return;
  }
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        return caches.match("./index.html");
      }
    })());
    return;
  }
  if (!APP_SHELL.some(path => new URL(path, self.location.href).pathname === url.pathname)) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
      return response;
    } catch {
      return await caches.match(request) || Response.error();
    }
  })());
});

async function storeSharedRequest(request) {
  try {
    const form = await request.formData();
    const files = form.getAll("media").filter(value => value instanceof Blob && value.size > 0);
    const database = await openShareDatabase();
    await Promise.all(files.map((file, index) => writeShareItem(database, {
      id: `share-${Date.now()}-${index}`,
      blob: file,
      name: file.name || `shared-media-${index + 1}`,
      type: file.type.startsWith("video/") ? "video" : "photo"
    })));
    const text = form.get("text") || form.get("title") || "";
    if (text) await writeShareItem(database, { id: "shared-note", text: String(text) });
  } catch (error) {
    console.error("Shared media could not be saved.", error);
  }
  return Response.redirect(new URL("./?shared=1", self.location.origin), 303);
}

function openShareDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 2);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of ["remontees", "cards", "media", "shared"]) {
        if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function writeShareItem(database, item) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("shared", "readwrite");
    transaction.objectStore("shared").put(item);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
}
