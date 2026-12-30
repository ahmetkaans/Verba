/* sw.js - only one job (owner, 2026-12-30): when the website is opened without a connection, show "please connect".
   It stores nothing, so a player never gets an old copy of the game. */
'use strict';

const OFFLINE_PAGE = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark">
<title>Verba</title><style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;
font-family:system-ui,sans-serif;background:#F8F3EA;color:#3A332A;padding:24px}
button{font:inherit;margin-top:20px;padding:12px 24px;border-radius:12px;border:0;background:#3A332A;color:#F8F3EA}
@media (prefers-color-scheme:dark){body{background:#161616;color:#D8CFBF}button{background:#D8CFBF;color:#161616}}
</style></head><body><main>
<h1>Verba</h1>
<p>Please connect to the internet.</p>
<p lang="tr">Lütfen internete bağlan.</p>
<button type="button" onclick="location.reload()">Try again · Tekrar dene</button>
</main><script>addEventListener('online', () => location.reload());</script></body></html>`;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return;   // everything else goes to the network as before
  event.respondWith(fetch(event.request).catch(() => new Response(OFFLINE_PAGE, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })));
});
