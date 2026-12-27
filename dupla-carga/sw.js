// O Chrome só mostra o botão de instalar quando existe um fetch(). Nada é guardado no aparelho.
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request))});
