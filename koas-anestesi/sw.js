// Service worker: simpan aplikasi agar bisa dibuka offline (referensi, dosis, emergency)
const CACHE = "koas-anestesi-v1.58.1";
const FILES = ["./", "index.html", "content.js", "app.js", "raid.js", "hof.js", "singgasana.webp", "raid-boss1.webp", "raid-boss2.webp", "raid-full1.webp", "raid-full2.webp", "ach-reaper.webp", "manifest.json", "icon-192.png", "icon-512.png", "logo.jpg", "apple-touch-icon.png", "banner.webp", "hof.webp", "dragon.webp", "gate.webp", "guildhall.webp", "ach-gfounded.webp", "ach-gmaster.webp", "ach-gscroll.webp", "ach-gfullparty.webp", "ach-gnoleft.webp", "ach-gbossparty.webp", "ach-glegend.webp", "ach-gascended.webp", "boss-inferno.webp", "boss-cico.webp", "boss-hydra.webp", "boss-last.webp", "boss-leviathan.webp", "boss-peti.webp", "ach-slayer.webp", "ach-annihilator.webp", "bk-annihilator.webp", "ach-first.webp", "ach-challenger.webp", "ach-onstage.webp", "ach-flawless.webp", "ach-lightning.webp", "ach-honor.webp", "ach-comeback.webp", "ach-crowd.webp", "ach-team.webp", "ach-unbreakable.webp", "ach-hattrick.webp", "ach-unstoppable.webp", "ach-giant.webp", "ach-formulary.webp", "ach-mission.webp", "ach-night.webp", "ach-early.webp", "ach-king.webp", "ach-marathon.webp", "ach-mythic.webp", "ach-immortal.webp", "ach-historian.webp", "ach-favorite.webp", "role-arch.webp", "role-watcher.webp", "skill-intubasi.webp", "skill-airway.webp", "skill-lma.webp", "skill-iv.webp", "skill-codeblue.webp", "kotak-biasa.webp", "kotak-emas.webp", "perisai.webp", "lg-1.webp", "lg-2.webp", "lg-3.webp", "lg-4.webp", "lg-5.webp", "lg-6.webp", "lg-7.webp", "lg-8.webp", "lg-9.webp", "lg-10.webp", "lg-11.webp", "lg-12.webp", "lg-13.webp", "lg-14.webp", "lg-15.webp", "lg-16.webp", "lg-17.webp", "lg-18.webp", "lg-19.webp", "lg-20.webp", "siap.webp", "kuis.webp", "battle.webp", "pvk-koas.webp", "menang.webp", "kalah.webp", "lv1.webp", "lv2.webp", "lv3.webp", "lv4.webp", "lv5.webp", "lv6.webp", "lv7.webp", "lv8.webp", "lv9.webp", "lv10.webp", "av1.webp", "av2.webp", "av3.webp", "av4.webp", "av5.webp", "av6.webp", "av7.webp", "av8.webp", "av9.webp", "av10.webp", "av11.webp", "av12.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin) || e.request.url.includes("version.json")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});

// Pengingat harian (Android, aplikasi ter-install): muncul bila kuis & flashcard hari ini belum selesai
self.addEventListener("periodicsync", e => {
  if (e.tag !== "pengingat-harian") return;
  e.waitUntil((async () => {
    const d = new Date(), today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const c = await caches.open("koas-meta"), r = await c.match("/__done");
    if (r && (await r.text()) === today) return;
    const wk = [0, 6].includes(d.getDay());
    await self.registration.showNotification("Koas Anestesi", { body: wk ? "Akhir pekan: cek tugas yang belum diupload, plus kuis & flashcard hari ini 📤🏆" : "Kuis harian & flashcard dosis hari ini belum dikerjakan 🏆", icon: "icon-192.png", tag: "harian" });
  })());
});
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(clients.openWindow("./index.html#home")); });
