/**
 * Studio's service worker: the installed app opens with no network.
 *
 * The build fills in FILES (everything it wrote) and VERSION (a hash of them), so each
 * deploy is a new worker with its own cache. A new worker waits until the page tells it to
 * take over, which the page does when the person presses Reload.
 */
const VERSION = '8ad6f7044542'
const FILES = ["./assets/__vite-browser-external-BIHI7g3E.js","./assets/agentFrame--PXbUjY6.js","./assets/cs-B-ijPJ6J.js","./assets/de-BMPFoJET.js","./assets/editor-DW76LEAK.js","./assets/es-zEFiVwEX.js","./assets/favicon-CmaffBQr.svg","./assets/fr-DJPt_RBF.js","./assets/gallery-18MMlCc9.js","./assets/gallery-DJenDvjh.css","./assets/it-C89MOu_d.js","./assets/main-pVKspHi6.css","./assets/main-vHmVdbFd.js","./assets/menu-DwLnkIqB.css","./assets/menu-QTIcGaRc.js","./assets/modulepreload-polyfill-B5Qt9EMX.js","./assets/nl-DMk7S1p_.js","./assets/pl-XEEWV4aX.js","./assets/ro-BIrwxJfP.js","./assets/ru-9xwB4T8B.js","./assets/scan-B5ivtXiD.js","./assets/sk-Zi1oA6NT.js","./assets/tasmota-esptool.bundle-ERRe-bZZ.js","./assets/terminal-DOrYoP_4.css","./assets/terminal-DWFexEE4.js","./assets/tree-sitter-python-BlcJAWGl.wasm","./assets/tree-sitter-python-DxlSE_Ss.js","./assets/tree-sitter-qKYAACSa.wasm","./assets/vendor-DJOxbeJ3.js","./favicon.svg","./index.html","./manifest.json","./media/SS.svg","./media/icon-192.png","./media/icon-512.png","./media/icon-caffimax-180.png","./media/icon-caffimax-192.png","./media/icon-caffimax-512.png","./media/icon-caffimax-grind-180.png","./media/icon-caffimax-grind-192.png","./media/icon-caffimax-grind-512.png","./media/icon-caffimax-grind-maskable.png","./media/icon-caffimax-maskable.png","./media/icon-calmpilot-180.png","./media/icon-calmpilot-192.png","./media/icon-calmpilot-512.png","./media/icon-calmpilot-maskable.png","./media/icon-pycoclaw-180.png","./media/icon-pycoclaw-192.png","./media/icon-pycoclaw-512.png","./media/icon-pycoclaw-maskable.png","./media/icon-retrovms-180.png","./media/icon-retrovms-192.png","./media/icon-retrovms-512.png","./media/icon-retrovms-maskable.png","./media/tabler-sprite.svg","./science.png"]
const CACHE = `studio-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name)
    await self.clients.claim()
  })())
})

self.addEventListener('message', (event) => {
  if (event.data === 'take-over') self.skipWaiting()
})

/** The network's answer, kept for next time; the kept one if there is no network. */
async function freshFirst(request, instead) {
  const cache = await caches.open(CACHE)
  try {
    const answer = await fetch(request)
    if (answer.ok) cache.put(request, answer.clone())
    return answer
  } catch (e) {
    const kept = await cache.match(instead || request, { ignoreSearch: true })
    if (kept) return kept
    throw e
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  // Boards, ScriptoHub and the key frame are other origins, and are never answered from here
  if (request.method !== 'GET' || url.origin !== location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(freshFirst(request, new URL('index.html', self.registration.scope).href))
    return
  }
  // A built file's name carries its hash, so the kept copy is the file
  if (url.pathname.includes('/assets/')) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || freshFirst(request)))
    return
  }
  event.respondWith(freshFirst(request))
})
