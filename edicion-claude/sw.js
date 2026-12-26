/* El Metro es un solo juego desde la 5.0: esta copia vieja se retira sola */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll({ type: 'window' })).then(L => L.forEach(c => { if (/\/edicion-claude\//.test(c.url)) c.navigate(c.url); }))); });
