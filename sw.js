// Agenda Flotta · La Terra — l'agenda si è trasferita sul server dell'ufficio.
// Questo file sostituisce quello vecchio: cancella la copia offline della vecchia agenda su questo indirizzo,
// si spegne da solo e ricarica le finestre aperte, che così mostrano l'avviso di trasferimento.
// Non tocca i dati (sono su Dropbox) né le altre app La Terra.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.indexOf("agenda-laterra-") === 0) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) { try { c.navigate(c.url); } catch (_) {} }
  })());
});
