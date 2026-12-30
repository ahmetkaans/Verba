/* sw.js - only one job (owner, 2026-12-30): when the website is opened without a connection, show "please connect".
   It stores nothing, so a player never gets an old copy of the game. The page is self-contained (nothing can be loaded
   without a connection); its colors are those of css/colors.css. */
'use strict';

const OFFLINE_PAGE = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark">
<title>Verba</title><style>
:root{--bg:#F8F3EA;--surface:#FFFDF8;--fg:#2A241C;--muted:#6B6256;--border:#E8DFCF;--mark:#3A332A;--ink:#F8F3EA;
--glow:rgba(188,174,147,.35);--shadow:0 1px 2px rgba(60,40,10,.06),0 24px 60px rgba(60,40,10,.12)}
@media (prefers-color-scheme:dark){:root{--bg:#161616;--surface:#1F1F1F;--fg:#EDEBE6;--muted:#A3A09A;--border:#303030;
--mark:#D8CFBF;--ink:#161616;--glow:rgba(216,207,191,.10);--shadow:0 1px 2px rgba(0,0,0,.4),0 24px 60px rgba(0,0,0,.45)}}
*{box-sizing:border-box;margin:0}
body{min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px;
font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center;color:var(--fg);
background:radial-gradient(90% 55% at 50% 0%,var(--glow),transparent 70%),var(--bg)}
main{width:100%;max-width:360px;padding:40px 28px 28px;background:var(--surface);border:1px solid var(--border);
border-radius:24px;box-shadow:var(--shadow)}
.mark{display:block;width:72px;height:72px;margin:0 auto 14px;border-radius:20px;background:var(--mark);fill:var(--ink)}
.name{font-size:.75rem;font-weight:600;letter-spacing:.42em;text-indent:.42em;text-transform:uppercase;color:var(--muted)}
h1{margin-top:28px;font-size:1.3rem;font-weight:600;letter-spacing:-.01em}
p{margin-top:8px;font-size:.95rem;line-height:1.55;color:var(--muted)}
hr{width:40px;margin:22px auto;border:0;border-top:1px solid var(--border)}
h2{font-size:1.05rem;font-weight:600}
button{width:100%;min-height:52px;margin-top:30px;border:0;border-radius:999px;background:var(--mark);color:var(--ink);
font:inherit;font-weight:600;letter-spacing:.01em;cursor:pointer}
button:focus-visible{outline:2px solid var(--fg);outline-offset:3px}
@media (prefers-reduced-motion:no-preference){main{animation:rise .5s ease-out}@keyframes rise{from{opacity:0;transform:translateY(10px)}}}
</style></head><body><main>
<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path d="M25 28H39L50 58L61 28H75L57 73H43Z"/></svg>
<div class="name">Verba</div>
<h1>No internet connection</h1>
<p>Please connect to the internet.</p>
<hr>
<div lang="tr"><h2>İnternet bağlantısı yok</h2>
<p>Lütfen internete bağlan.</p></div>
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
