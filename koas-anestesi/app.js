// =====================================================================
// APLIKASI — Koas Anestesi RSUD H. Moh. Ruslan
// =====================================================================
// Isi dengan URL Web App Apps Script. Kosong = MODE DEMO (data di HP saja).
const API_URL = "https://script.google.com/macros/s/AKfycbzKXKY9srVuE1F2QyHIp6M_HjMivStTepM-SwJfUpWvqtSu8lMQ1mqPvd7H1BcQkRNf/exec";
// Naikkan APP_VERSION + isi version.json setiap ada pembaruan → pengguna dapat notifikasi "Perbarui".
const APP_VERSION = "1.57.0";
// v1.31.5: satuan tinggi layar dihitung sendiri. Di sebagian WebView Android "vh" terbaca sangat kecil (≈0,5px),
// sehingga kotak soal boss hanya setinggi ~25px. CSS memakai var(--vh) yang diisi dari innerHeight.
function setVh() { try { const h = (window.visualViewport && visualViewport.height) || innerHeight; if (h > 200) document.documentElement.style.setProperty("--vh", (h / 100) + "px"); } catch (e) {} }
setVh(); addEventListener("resize", setVh); try { visualViewport && visualViewport.addEventListener("resize", setVh); } catch (e) {}

// Tiap tugas = 2 file PDF: makalah (dikoreksi) + slide presentasi
const JENIS = [
  { id: "JR", nama: "Journal Reading — Makalah", kat: "JR", koreksi: true },
  { id: "JR-Slide", nama: "Journal Reading — Slide", kat: "JR", koreksi: false },
  { id: "CR", nama: "Case Review — Makalah", kat: "CR", koreksi: true },
  { id: "CR-Slide", nama: "Case Review — Slide", kat: "CR", koreksi: false },
  { id: "Penyuluhan-Makalah", nama: "Penyuluhan — Makalah", kat: "Penyuluhan", koreksi: true },
  { id: "Penyuluhan-PPT", nama: "Penyuluhan — Slide", kat: "Penyuluhan", koreksi: false },
];
const KATEGORI = [
  { id: "JR", nama: "Journal Reading", bagi: "Journal Reading", warna: "#3b82f6", ic: "📰", quest: "Scholar's Review Quest", asli: "Review Article / Journal Reading" },
  { id: "CR", nama: "Case Review", bagi: "Case Review", warna: "#8b5cf6", ic: "🩺", quest: "Case Chronicle Quest", asli: "Laporan Kasus / Case Review" },
  { id: "Penyuluhan", nama: "Penyuluhan", bagi: "Penyuluhan", warna: "#10b981", ic: "📣", quest: "Community Outreach Quest", asli: "Penyuluhan" },
];
// Party (kelompok) per jenis tugas: koas dalam satu baris pembagian berbagi file, presentasi & status quest
let GRUP = {};
const splitNims = s => String(s ?? "").split(/[,;]+/).map(x => x.trim()).filter(Boolean);
function setGrup(pembagian) {
  GRUP = {};
  (pembagian || []).forEach(x => {
    const k = KATEGORI.find(c => c.bagi === x.jenis); if (!k) return;
    const list = splitNims(x.nim).map(normNim);
    list.forEach(n => { const key = k.id + "|" + n; GRUP[key] = [...new Set([...(GRUP[key] || []), ...list])]; });
  });
}
function katDari(jenis) { return (JENIS.find(j => j.id === jenis) || {}).kat || "Penyuluhan"; }
function satuKelompok(a, b, kat = "Penyuluhan") { return (GRUP[kat + "|" + normNim(a)] || []).includes(normNim(b)); }
function anggotaParty(nim, kat) { return (GRUP[kat + "|" + normNim(nim)] || []).filter(n => !sameNim(n, nim)); }
const JENIS_BAGI = ["Journal Reading", "Case Review", "Penyuluhan", "Materi"];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
let S = store.get("sesi", null); // sesi login
// Nama DPK yang pernah salah ketik → nama yang benar (sesi lama ikut diperbaiki)
const DPK_GANTI = { "dr. I Komang Agus Tri Wismantra, SpAn-TI": "dr. I Komang Agus Tri Wismantara, SpAn-TI" };
if (S) { let ub = false; ["dpk", "nama"].forEach(k => { if (DPK_GANTI[S[k]]) { S[k] = DPK_GANTI[S[k]]; ub = true; } }); if (ub) store.set("sesi", S); }
const NATIVE = window.Android; // tersedia bila dibuka dari APK Android
let CACHE = {};

// ---------------- API ----------------
// XP minimal dari data server: supaya teman yang belum membuka aplikasi lagi tidak tampil 0 XP
function xpLantai(x) { if (x.hari === undefined) return 0; const bt = (+x.w || 0) + (+x.l || 0) + (+x.seri || 0);
  return (+x.skor || 0) + (+x.streak || 0) * 15 + (+x.tepuk || 0) * 5 + bt * 5 + (+x.w || 0) * 25 + (+x.bintang || 0) * 30 + ((x.skills || []).length) * 50 + (+x.bossM || 0) * 150 + (+x.bossK || 0) * 25; }
// ================= v1.52: PENCATAT ERROR (dikirim ke tab LogError, Code.gs v29) =================
const ERRQ = "errlog";
function infoHP() {
  let ua = navigator.userAgent || "";
  const m = ua.match(/Android [\d.]+;[^)]*/) || ua.match(/iPhone OS [\d_]+/) || ua.match(/Windows NT [\d.]+/);
  const cr = (ua.match(/Chrome\/(\d+)/) || [])[1];
  return [(m ? m[0] : ua.slice(0, 80)).replace(/; wv/, ""), cr ? "Chrome " + cr : "", navigator.deviceMemory ? "RAM " + navigator.deviceMemory + " GB" : "", screen.width + "x" + screen.height, typeof NATIVE !== "undefined" && NATIVE ? "APK" : "web"].filter(Boolean).join(" · ");
}
function catatErr(jenis, pesan, detail) {
  try {
    const q = store.get(ERRQ, []); if (q.length >= 30) return;
    if (q.some(x => x.jenis === jenis && x.pesan === String(pesan || "").slice(0, 300) && Date.now() - new Date(x.waktu) < 60000)) return;   // jangan dobel
    q.push({ waktu: new Date().toISOString(), jenis, pesan: String(pesan || "").slice(0, 300), detail: (String(detail || "") + " · hal " + (location.hash || "#").slice(0, 40)).slice(0, 600), versi: APP_VERSION, hp: infoHP() });
    store.set(ERRQ, q);
  } catch (e) {}
}
window.addEventListener("error", e => catatErr("js", e.message || "error", `${String(e.filename || "").split("/").pop()}:${e.lineno}:${e.colno} ${String(e.error && e.error.stack || "").slice(0, 300)}`));
window.addEventListener("unhandledrejection", e => { const r = e.reason, m = String(r && r.message || r || ""); if (!/fetch|network|Load failed|timeout|Jatah minggu ini/i.test(m)) catatErr("promise", m, String(r && r.stack || "").slice(0, 300)); });
let ERR_KIRIM = 0;
function kirimErr() {
  try {
    const q = store.get(ERRQ, []); if (!q.length || !S || !API_URL || Date.now() - ERR_KIRIM < 60000) return; ERR_KIRIM = Date.now();
    api("logError", { items: q }).then(() => store.set(ERRQ, store.get(ERRQ, []).slice(q.length))).catch(() => {});
  } catch (e) {}
}
setTimeout(kirimErr, 8000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(kirimErr, 4000); });

async function api(action, payload = {}) {
  const body = Object.assign({ action, v: APP_VERSION }, payload);
  if (S) { if (S.token) body.token = S.token; if (S.role === "koas") { body.nim ??= S.nim; body.gelombangId ??= S.gelombangId; } }
  let data;
  if (!API_URL) data = await MOCK.call(body);
  else {
    const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) });
    const j = await res.json();
    if (!j.ok) { if (/versi lama/i.test(j.error || "") && typeof perbarui === "function") setTimeout(perbarui, 2500); throw new Error(j.error); }
    data = j.data;
  }
  if (data && Array.isArray(data.pembagian)) setGrup(data.pembagian);
  try { if (data && data.kinerja !== undefined && S && S.role !== 'koas') store.set('kinerja_' + (S.nama || S.role), !!data.kinerja); } catch {}
  try { [data && data.level, data && data.lb && data.lb.level].forEach(lv => { if (Array.isArray(lv)) { lv.forEach(x => { x.xp = Math.max(Number(x.xp) || 0, xpLantai(x)); }); lv.sort((a, b) => b.xp - a.xp); } }); } catch {}
  try { if (data && data.level) catatAvatar(data.level); if (data && data.lb && data.lb.level) catatAvatar(data.lb.level); if (data && Array.isArray(data.koas)) catatAvatar(data.koas); if (action === "listKoasPublik") catatAvatar(data); } catch {}
  if (BACA.includes(action)) dcSet(action, payload, data); else if (!TANPA_EFEK.includes(action)) dcClear();
  return data;
}
// ---------- CACHE DATA DI HP (tampil instan, lalu diperbarui di belakang) ----------
const BACA = ["dashboardKoas", "dashboardStaff", "leaderboard", "allGelombang"];
const TANPA_EFEK = ["listGelombang", "listKoasPublik", "getFile", "statusPassword", "loginKoas", "loginStaff", "buatPassword"];
const dcKey = (a, p = {}) => "dc_" + a + "_" + (p.gelombangId || (S && (S.role === "koas" ? S.gelombangId : S.gid)) || "") + "_" + (S ? (S.nim || S.role) : "");
function dcSet(a, p, d) { try { localStorage.setItem(dcKey(a, p), JSON.stringify(d)); } catch {} }
function dcGet(a, p) { try { return JSON.parse(localStorage.getItem(dcKey(a, p))); } catch { return null; } }
function dcClear() { try { Object.keys(localStorage).filter(k => k.startsWith("dc_")).forEach(k => localStorage.removeItem(k)); } catch {} }
let RID = 0; // id render; data lama dari halaman sebelumnya diabaikan
// live(): gambar dari cache dulu (bila ada), lalu ambil data terbaru dan gambar ulang bila berubah
async function live(action, params, draw) {
  const rid = RID, c = dcGet(action, params);
  if (c) { if (Array.isArray(c.pembagian)) setGrup(c.pembagian); try { draw(c, true); } catch (e) { console.error(e); } }
  try {
    const d = c ? await api(action, params) : await run(() => api(action, params));
    if (d === undefined) return c;
    if (rid !== RID) return d;
    if (!c || JSON.stringify(c) !== JSON.stringify(d)) draw(d, false);
    return d;
  } catch (e) { if (c) toast("Offline — menampilkan data terakhir", true); return c; }
}
const SK = (n = 3) => `<div class="skel">${Array.from({ length: n }, () => `<div class="sk"><i></i><i></i><i></i></div>`).join("")}</div>`;

// ---------------- MOCK (mode demo) ----------------
const MOCK = (() => {
  const files = new Map();
  const uid = () => Math.random().toString(36).slice(2, 10);
  const db = () => store.get("demodb", null) || seed();
  function seed() {
    const d = { Gelombang: [{ id: "G20261201", nama: "Gelombang 1 Des 2026 – 4 Jan 2027", mulai: "2026-12-01", selesai: "2027-01-04", aktif: true }],
      Koas: [], Pembagian: [], Tugas: [], Notif: [], Kuis: [], Pengumuman: [], Presentasi: [], Battle: [], Tepuk: [],
      Materi: [{ id: uid(), judul: "Contoh: Dasar-dasar Anestesi (link Drive)", kategori: "Materi", url: "https://drive.google.com", gelombangId: "semua" }] };
    store.set("demodb", d); return d;
  }
  const save = d => store.set("demodb", d);
  const staff = b => { if (!b.token) throw new Error("Sesi staf tidak valid"); };
  const A = {
    listGelombang: () => db().Gelombang.filter(g => g.aktif),
    listKoasPublik: b => db().Koas.filter(x => x.gelombangId === b.gelombangId).map(x => ({ nama: x.nama, nim: String(x.nim), avatar: x.avatar || "" })).sort((p, q) => p.nama.localeCompare(q.nama)),
    updateProfil: b => {
      const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim) && x.gelombangId === b.gelombangId);
      if (!sameNim(b.nimBaru, b.nim) && d.Koas.some(x => x.gelombangId === b.gelombangId && sameNim(x.nim, b.nimBaru))) throw new Error("NIM sudah dipakai koas lain");
      const lama = k.nim;
      [d.Koas, d.Tugas, d.Kuis || []].forEach(arr => arr.forEach(x => { if (x.gelombangId === b.gelombangId && sameNim(x.nim, lama)) { x.nim = b.nimBaru; x.nama = b.namaBaru; } }));
      d.Pembagian.forEach(x => { if (x.gelombangId === b.gelombangId && sameNim(x.nim, lama)) x.nim = b.nimBaru; });
      save(d); return { nim: b.nimBaru, nama: b.namaBaru };
    },
    loginKoas: b => {
      const d = db(); if (!b.nama || !b.nim || !b.gelombangId) throw new Error("Nama, NIM, dan gelombang wajib diisi");
      const g = d.Gelombang.find(x => x.id === b.gelombangId);
      let k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId);
      if (!k) { k = { nim: b.nim, nama: b.nama, gelombangId: b.gelombangId, dpk: "" }; d.Koas.push(k); save(d); }
      return { role: "koas", nim: k.nim, nama: k.nama, gelombangId: g.id, gelombang: g, dpk: k.dpk };
    },
    loginStaff: b => {
      const d = db(); d.pw = d.pw || {}; const key = b.role === "dpk" ? "PASS_" + b.dpkNo : "ADMIN_PASS";
      if (b.password !== (d.pw[key] || b.role)) throw new Error("Password salah (demo awal: dpk / admin)");
      return { role: b.role, nama: b.role === "dpk" ? b.nama : "Admin / Sekretariat", token: "demo-" + b.role + "-" + key, mustChange: !d.pw[key] };
    },
    statusPassword: b => { const d = db(); return { ada: !!(d.pw || {})[b.role === "dpk" ? "PASS_" + b.dpkNo : "ADMIN_PASS"] }; },
    buatPassword: b => { const d = db(); d.pw = d.pw || {}; const key = b.role === "dpk" ? "PASS_" + b.dpkNo : "ADMIN_PASS"; if (d.pw[key]) throw new Error("Password sudah pernah dibuat"); d.pw[key] = b.newPass; save(d); return { role: b.role, nama: b.role === "dpk" ? b.nama : "Admin / Sekretariat", token: "demo-" + b.role + "-" + key }; },
    changePassword: b => { const d = db(); d.pw = d.pw || {}; d.pw[b.token.split("-").pop()] = b.newPass; save(d); return true; },
    syncMateri: () => { throw new Error("Mode demo: sinkron Drive aktif setelah backend dipasang"); },
    setDpk: b => { const d = db(); const k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId); k.dpk = b.dpk; save(d); return true; },
    dashboardKoas: b => { const d = db(); setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); return { server: 16, boss: (d.Boss || []).filter(x => sameNim(x.nim, b.nim) && x.gelombangId === b.gelombangId), apresiasi: (d.Apresiasi || []).filter(a => !a.batal && sameNim(a.nim, b.nim)), pf: (d.Koas.find(x => sameNim(x.nim, b.nim)) || {}).pf || {}, ach: (d.Koas.find(x => sameNim(x.nim, b.nim)) || {}).ach || {}, tepukKirim: (d.Tepuk || []).filter(x => sameNim(x.dari, b.nim)).map(x => x.tanggal), lb: A.leaderboard(b), battle: (d.Battle || []).filter(x => x.gelombangId === b.gelombangId && (sameNim(x.penantang, b.nim) || sameNim(x.lawan, b.nim))).map(x => mBersih(x, b.nim)).reverse(), tepukTotal: (d.Tepuk || []).filter(x => sameNim(x.ke, b.nim)).length, presentasi: (d.Presentasi || []).filter(x => x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (x.kat === "Penyuluhan" && satuKelompok(b.nim, x.nim)))), pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === b.gelombangId).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.nim === b.nim && x.gelombangId === b.gelombangId), pembagian: d.Pembagian.filter(x => x.gelombangId === b.gelombangId), tugas: d.Tugas.filter(x => x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (x.jenis.startsWith("Penyuluhan") && satuKelompok(b.nim, x.nim)))), materi: d.Materi }; },
    upload: b => {
      const d = db(); const k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId);
      setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId));
      const versi = d.Tugas.filter(x => x.jenis === b.jenis && x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || satuKelompok(b.nim, x.nim, katDari(b.jenis)))).length + 1;
      const t = { id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, jenis: b.jenis, fileName: `${b.nim}_${k.nama}_${b.jenis}_v${versi}.pdf`, versi, status: "Terupload", koreksi: "", nilai: "", waktu: new Date().toISOString() };
      files.set(t.id, b.base64); d.Tugas.push(t);
      d.Notif.push({ id: uid(), waktu: t.waktu, gelombangId: b.gelombangId, pesan: `${k.nama} (${b.nim}) upload ${namaJenis(b.jenis)} v${versi} — siap presentasi.`, dibaca: false });
      save(d); return t;
    },
    getFile: b => { const t = db().Tugas.find(x => x.id === b.id); const f = files.get(b.id); if (!f) throw new Error("Mode demo: file hilang setelah halaman dimuat ulang"); return { name: t.fileName, base64: f }; },
    allGelombang: b => { staff(b); return db().Gelombang; },
    createGelombang: b => {
      staff(b); const d = db(); const m = new Date(b.mulai + "T00:00:00"); const s = new Date(m.getTime() + 34 * 864e5);
      const g = { id: "G" + b.mulai.replace(/-/g, ""), nama: `Gelombang ${tgl(m)} – ${tgl(s)}`, mulai: b.mulai, selesai: s.toISOString().slice(0, 10), aktif: true };
      if (d.Gelombang.some(x => x.id === g.id)) throw new Error("Gelombang ini sudah ada");
      d.Gelombang.push(g); save(d); return g;
    },
    closeGelombang: b => { staff(b); const d = db(); d.Gelombang.find(x => x.id === b.gelombangId).aktif = false; save(d); return true; },
    dashboardStaff: b => { staff(b); const d = db(), g = b.gelombangId; return { server: 18, kasmf: String(b.token).includes('PASS_1'), kinerja: !String(b.token).startsWith('demo-dpk') || String(b.token).includes('PASS_1'), staf: d.Staf || [], rapor: (d.Rapor || []).filter(x => x.gelombangId === g), boss: (d.Boss || []).filter(x => x.gelombangId === g && x.status !== "mulai"), apresiasi: (d.Apresiasi || []).filter(a => !a.batal && a.gelombangId === g), lb: A.leaderboard(b), presentasi: (d.Presentasi || []).filter(x => x.gelombangId === g), pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === g).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.gelombangId === g), koas: d.Koas.filter(x => x.gelombangId === g), tugas: d.Tugas.filter(x => x.gelombangId === g), pembagian: d.Pembagian.filter(x => x.gelombangId === g), materi: d.Materi, notif: d.Notif.filter(x => x.gelombangId === g).slice(-50).reverse() }; },
    savePembagian: b => { const d = db(); d.Pembagian = d.Pembagian.filter(x => x.gelombangId !== b.gelombangId).concat(b.rows.map(r => Object.assign({ id: uid(), gelombangId: b.gelombangId }, r))); save(d); return true; },
    setTugas: b => { if (!String(b.token).startsWith("demo-dpk")) throw new Error("Khusus dokter pembimbing"); const d = db(); const t = d.Tugas.find(x => x.id === b.id); ["status", "koreksi", "nilai"].forEach(k => { if (b[k] !== undefined) t[k] = b[k]; }); save(d); return true; },
    addMateri: b => { staff(b); const d = db(); const m = { id: uid(), judul: b.judul, kategori: b.kategori, url: b.url, gelombangId: "semua" }; d.Materi.push(m); save(d); return m; },
    delMateri: b => { staff(b); const d = db(); d.Materi = d.Materi.filter(x => x.id !== b.id); save(d); return true; },
    addPengumuman: b => { staff(b); const d = db(); d.Pengumuman = d.Pengumuman || []; const p = { id: uid(), gelombangId: b.gelombangId, isi: b.isi, oleh: b.token.includes("dpk") ? (S.nama || "DPK") : "Admin", waktu: new Date().toISOString(), untuk: b.guild && b.token.includes("dpk") ? S.nama : "", baca: "" }; d.Pengumuman.push(p); save(d); return p; },
    delPengumuman: b => { staff(b); const d = db(); d.Pengumuman = (d.Pengumuman || []).filter(x => x.id !== b.id); save(d); return true; },
    submitKuis: b => {
      const d = db(); d.Kuis = d.Kuis || []; const tgl = hariIni();
      if (d.Kuis.some(x => x.nim === b.nim && x.gelombangId === b.gelombangId && x.tanggal === tgl)) throw new Error("Kuis hari ini sudah kamu kerjakan");
      const k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId);
      d.Kuis.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, tanggal: tgl, skor: b.benar * 10, benar: b.benar, total: b.total, detik: b.detik, detail: b.detail || "" });
      save(d); return A.leaderboard(b);
    },
    leaderboard: b => {
      const d = db(), tgl = hariIni(), all = (d.Kuis || []).filter(x => x.gelombangId === b.gelombangId), dari = b.token ? "staf:" + (S && S.nama) : b.nim;
      const tp = (d.Tepuk || []).filter(x => x.tanggal === tgl);
      const harian = all.filter(x => x.tanggal === tgl).map(x => ({ nim: x.nim, nama: x.nama, skor: x.skor, detik: x.detik, tepuk: tp.filter(t => sameNim(t.ke, x.nim)).length, ditepuk: tp.some(t => sameNim(t.ke, x.nim) && t.dari === dari) })).sort((p, q) => q.skor - p.skor || p.detik - q.detik);
      const agg = l => { const tot = {}; l.forEach(x => { const t = tot[x.nim] = tot[x.nim] || { nim: x.nim, nama: x.nama, skor: 0, hari: 0, detik: 0 }; t.skor += x.skor; t.hari++; t.detik += x.detik; }); return Object.values(tot).sort((p, q) => q.skor - p.skor || p.detik - q.detik); };
      const sn = seninStr(0), snl = seninStr(-7);
      return { tanggal: tgl, harian, level: d.Koas.filter(x => x.gelombangId === b.gelombangId).map(x => { const kz = all.filter(k => sameNim(k.nim, x.nim)); return { nim: x.nim, nama: x.nama, xp: x.xp || 0, dpk: x.dpk, avatar: x.avatar || "", ach: Object.keys(x.ach || {}), pf: { g: (x.pf || {}).gelar || "", p: (x.pf || {}).pajang || [], b: (x.pf || {}).bingkai || "", n: (x.pf || {}).achN || {} }, skills: (d.Apresiasi || []).filter(a => !a.batal && a.jenis === "skill" && sameNim(a.nim, x.nim)).map(a => ({ id: a.id, k: a.kunci, dari: a.dari, tanggal: a.tanggal, waktu: a.waktu })), bintang: (d.Apresiasi || []).filter(a => !a.batal && a.jenis === "bintang" && sameNim(a.nim, x.nim)).length, terakhir: kz.reduce((m, k) => String(k.tanggal) > m ? String(k.tanggal) : m, ""), hari: kz.length, skor: kz.reduce((p, k) => p + k.skor, 0), streak: kz.length ? 1 : 0, w: 0, l: 0, seri: 0, tepuk: (d.Tepuk || []).filter(t => sameNim(t.ke, x.nim)).length, bossM: (d.Boss || []).filter(t => sameNim(t.nim, x.nim) && t.status === "menang").length, bossK: (d.Boss || []).filter(t => sameNim(t.nim, x.nim) && t.status === "kalah").length }; }).sort((p, q) => q.xp - p.xp), total: agg(all), mingguan: agg(all.filter(x => x.tanggal >= sn)), juaraMingguLalu: agg(all.filter(x => x.tanggal >= snl && x.tanggal < sn))[0] || null, juaraMinggu: {}, sudah: harian.some(x => x.nim === b.nim) };
    },
    ajukanPresentasi: b => { const d = db(); d.Presentasi = d.Presentasi || []; setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); const mil = x => x.gelombangId === b.gelombangId && x.kat === b.kat && (sameNim(x.nim, b.nim) || satuKelompok(b.nim, x.nim, b.kat)); if (d.Presentasi.some(mil)) return true; const k = d.Koas.find(x => sameNim(x.nim, b.nim)); d.Presentasi.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, kat: b.kat, status: "Diajukan", waktu: new Date().toISOString(), oleh: "" }); save(d); return true; },
    batalAjukan: b => { const d = db(); d.Presentasi = (d.Presentasi || []).filter(x => !(x.gelombangId === b.gelombangId && x.kat === b.kat && x.status === "Diajukan" && (sameNim(x.nim, b.nim) || satuKelompok(b.nim, x.nim, b.kat)))); save(d); return true; },
    setPresentasi: b => { if (!String(b.token).startsWith("demo-dpk")) throw new Error("Khusus dokter pembimbing"); const d = db(); d.Presentasi = d.Presentasi || []; setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); const mil = x => x.gelombangId === b.gelombangId && x.kat === b.kat && (sameNim(x.nim, b.nim) || satuKelompok(b.nim, x.nim, b.kat)); if (b.status === "Batal") d.Presentasi = d.Presentasi.filter(x => !mil(x)); else { const a = d.Presentasi.filter(mil); if (a.length) a.forEach(x => Object.assign(x, { status: "Selesai", waktu: new Date().toISOString(), oleh: S.nama })); else d.Presentasi.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: (d.Koas.find(x => sameNim(x.nim, b.nim)) || {}).nama, kat: b.kat, status: "Selesai", waktu: new Date().toISOString(), oleh: S.nama }); } save(d); return true; },
    battleBuat: b => { const d = db(); const k = d.Koas.find(x => sameNim(x.nim, b.nim)), l = d.Koas.find(x => sameNim(x.nim, b.lawan)); if (!l) throw new Error("Lawan tidak ditemukan"); const x = { id: uid(), gelombangId: b.gelombangId, tanggal: hariIni(), penantang: b.nim, namaP: k.nama, lawan: l.nim, namaL: l.nama, seed: String(Math.floor(Math.random() * 1e9)), skorP: "", detikP: "", skorL: "", detikL: "", status: "Main", waktu: new Date().toISOString(), selesai: "" }; d.Battle.push(x); save(d); return mBersih(x, b.nim); },
    battleSkor: b => { const d = db(), x = d.Battle.find(y => y.id === b.id); if (sameNim(x.penantang, b.nim) && x.status === "Main") Object.assign(x, { skorP: b.skor, detikP: b.detik, status: "Menunggu" }); else if (sameNim(x.lawan, b.nim) && x.status === "Menunggu") Object.assign(x, { skorL: b.skor, detikL: b.detik, status: "Selesai", selesai: new Date().toISOString() }); else throw new Error("Battle ini sudah tidak bisa dimainkan"); save(d); return mBersih(x, b.nim); },
    battleTolak: b => { const d = db(), x = d.Battle.find(y => y.id === b.id); if (x && x.status === "Menunggu") x.status = "Ditolak"; save(d); return true; },
    hallOfFame: b => { const d = db(); return d.Gelombang.map(g => { const kz = (d.Kuis || []).filter(x => x.gelombangId === g.id), tot = {}; kz.forEach(x => { const t = tot[x.nim] = tot[x.nim] || { nama: x.nama, skor: 0, hari: 0 }; t.skor += x.skor; t.hari++; }); const lv = d.Koas.filter(x => x.gelombangId === g.id).map(x => ({ nama: x.nama, xp: x.xp || 0 })).sort((p, q) => q.xp - p.xp)[0]; return { id: g.id, nama: g.nama, aktif: g.aktif, juara: Object.values(tot).sort((p, q) => q.skor - p.skor)[0] || null, level: lv && lv.xp ? lv : null, raja: null, sempurna: kz.filter(x => x.skor >= 100).length, peserta: Object.keys(tot).length, boss: (d.Boss || []).filter(x => x.gelombangId === g.id && x.status === "menang") }; }); },
    simpanCatatanRapor: b => { const d = db(); d.Rapor = d.Rapor || []; let r = d.Rapor.find(x => sameNim(x.nim, b.nim)); if (!r) { r = { id: uid(), gelombangId: b.gelombangId, nim: b.nim }; d.Rapor.push(r); } Object.assign(r, { catatan: b.catatan, oleh: S.nama, waktu: new Date().toISOString() }); save(d); return r; },
    mulaiBoss: b => { const d = db(); d.Boss = d.Boss || []; if (d.Boss.some(x => sameNim(x.nim, b.nim) && x.jumat === b.jumat)) throw new Error("Boss minggu ini sudah kamu lawan"); const e = bossJadwal(d.Gelombang.find(g => g.id === b.gelombangId)).find(x => x.jumat === b.jumat); if (!e) throw new Error("Boss tidak ditemukan"); const k = d.Koas.find(x => sameNim(x.nim, b.nim)); const o = { id: "bs" + Date.now(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, jumat: b.jumat, boss: e.id, status: "mulai", benar: 0, salah: 0, waktu: new Date().toISOString(), selesai: "" }; d.Boss.push(o); save(d); return o; },
    selesaiBoss: b => { const d = db(), o = (d.Boss || []).find(x => x.id === b.id); if (!o) throw new Error("tidak ditemukan"); if (o.status === "mulai") { Object.assign(o, { status: b.menang ? "menang" : "kalah", benar: b.benar, salah: b.salah, selesai: new Date().toISOString() }); save(d); } return o; },
    beriApresiasi: b => { const d = db(); d.Apresiasi = d.Apresiasi || []; const k = d.Koas.find(x => sameNim(x.nim, b.nim)); const o = { id: "ap" + Date.now() + Math.random().toString(36).slice(2, 6), gelombangId: b.gelombangId, jenis: b.jenis, nim: k.nim, nama: k.nama, dari: S.nama || "Admin / Sekretariat", role: S.role, kunci: b.kunci || "", catatan: b.catatan || "", tanggal: hariIni(), waktu: new Date().toISOString(), batal: false }; d.Apresiasi.push(o); save(d); return o; },
    batalApresiasi: b => { const d = db(); (d.Apresiasi || []).forEach(a => { if (a.id === b.id) a.batal = true; }); save(d); return true; },
    setProfil: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); if (!k) return {}; k.pf = Object.assign(k.pf || {}, b.pf || {}); save(d); return k.pf; },
    setAch: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); if (!k) return {}; k.ach = k.ach || {}; (b.ids || []).forEach(id => { if (!k.ach[id]) k.ach[id] = hariIni(); }); save(d); return k.ach; },
    setAvatar: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); if (k) k.avatar = b.avatar || ""; save(d); return true; },
    setXP: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); if (k) k.xp = b.xp; save(d); return true; },
    tepuk: b => { const d = db(), dari = b.token ? "staf:" + S.nama : b.nim; if (!d.Tepuk.some(x => x.tanggal === hariIni() && x.dari === dari && sameNim(x.ke, b.ke))) d.Tepuk.push({ id: uid(), gelombangId: b.gelombangId, tanggal: hariIni(), dari, namaDari: S.nama, ke: b.ke, waktu: new Date().toISOString() }); save(d); return A.leaderboard(b); },
    readNotif: b => { const d = db(); d.Notif.forEach(n => { if (n.gelombangId === b.gelombangId) n.dibaca = true; }); save(d); return true; },
    voteGuild: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); if (sameNim(b.calon, b.nim)) throw new Error("Tidak bisa memilih diri sendiri"); d.Guild = d.Guild || []; let g = d.Guild.find(x => x.dpk === k.dpk); if (!g) { g = { dpk: k.dpk, votes: {}, waktu: new Date().toISOString(), master: "" }; d.Guild.push(g); } if (g.votes[normNim(b.nim)]) throw new Error("Kamu sudah memberikan suara"); g.votes[normNim(b.nim)] = normNim(b.calon); save(d); return mGuild(d, b.gelombangId, b.nim); },
    setSambutan: b => { const d = db(); d.Guild = d.Guild || []; let g = d.Guild.find(x => x.dpk === S.nama); if (!g) { g = { dpk: S.nama, votes: {}, waktu: "", master: "" }; d.Guild.push(g); } g.sambutan = b.sambutan; save(d); return true; },
    kirimScroll: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); d.Scroll = d.Scroll || []; const o = { id: uid(), gelombangId: b.gelombangId, dpk: k.dpk, nim: k.nim, nama: k.nama, isi: b.isi, balasan: "", waktuBalas: "", waktu: new Date().toISOString() }; d.Scroll.push(o); save(d); return o; },
    balasScroll: b => { const d = db(), s = (d.Scroll || []).find(x => x.id === b.id); s.balasan = b.balasan; s.waktuBalas = new Date().toISOString(); save(d); return true; },
    bacaPengumuman: b => { const d = db(); (d.Pengumuman || []).forEach(p => { if ((b.ids || []).includes(p.id)) { const l = String(p.baca || "").split(",").filter(Boolean); if (!l.some(n => sameNim(n, b.nim))) l.push(normNim(b.nim)); p.baca = l.join(","); } }); save(d); return true; },
    laporUjian: b => { const d = db(), k = d.Koas.find(x => sameNim(x.nim, b.nim)); d.Ujian = d.Ujian || []; if (!d.Ujian.some(x => sameNim(x.nim, b.nim))) d.Ujian.push({ id: uid(), gelombangId: b.gelombangId, nim: k.nim, nama: k.nama, dpk: k.dpk, status: "dilaporkan", lapor: new Date().toISOString(), konfirmasi: "", oleh: "" }); save(d); return d.Ujian; },
    konfirmasiUjian: b => { const d = db(), u = (d.Ujian || []).find(x => sameNim(x.nim, b.nim)); Object.assign(u, { status: "dikonfirmasi", konfirmasi: new Date().toISOString(), oleh: S.nama }); save(d); return d.Ujian; },
  };
  function mGuild(d, gid, nim) {
    const ks = d.Koas.filter(x => x.gelombangId === gid && x.dpk), gs = d.Guild || [];
    return [...new Set(ks.map(x => x.dpk))].map(dpk => { const ang = ks.filter(x => x.dpk === dpk), g = gs.find(x => x.dpk === dpk) || { votes: {} }, v = g.votes || {};
      const pem = Object.keys(v).filter(p => ang.some(x => sameNim(x.nim, p))); let master = ang.length === 1 ? ang[0].nim : g.master || "";
      if (!master && pem.length && pem.length >= ang.length) { const n = {}; pem.forEach(p => n[v[p]] = (n[v[p]] || 0) + 1); master = ang.slice().sort((a, b) => (n[normNim(b.nim)] || 0) - (n[normNim(a.nim)] || 0) || (b.xp || 0) - (a.xp || 0))[0].nim; g.master = master; save(d); }
      const mk = ang.find(x => sameNim(x.nim, master)); return { dpk, n: ang.length, master, masterNama: mk ? mk.nama : "", sudah: pem, pilihanku: nim ? v[normNim(nim)] || "" : "", mulai: g.waktu || "", sambutan: g.sambutan || "" }; });
  }
  function mQuest(d, gid, nim) {
    setGrup(d.Pembagian.filter(x => x.gelombangId === gid));
    return KATEGORI.map(k => { const mk = JENIS.find(j => j.kat === k.id && j.koreksi), sl = JENIS.find(j => j.kat === k.id && !j.koreksi), m = latest(d.Tugas, nim, mk.id);
      return !!(m && m.status === "ACC" && latest(d.Tugas, nim, sl.id) && presOf(d.Presentasi || [], nim, k.id)?.status === "Selesai"); });
  }
  function mLb(d, gid, lb) {
    if (!lb || !lb.level) return lb;
    const kz = (d.Kuis || []).filter(x => x.gelombangId === gid), bs = d.Boss || [];
    lb.level.forEach(x => { x.tg = kz.filter(k => sameNim(k.nim, x.nim)).map(k => k.tanggal); x.bj = bs.filter(b => sameNim(b.nim, x.nim) && b.status === "menang").map(b => b.jumat); x.q = mQuest(d, gid, x.nim).filter(Boolean).length; x.hari = x.hari ?? x.tg.length; x.skor = x.skor ?? kz.filter(k => sameNim(k.nim, x.nim)).reduce((a, k) => a + k.skor, 0); });
    const g = d.Gelombang.find(x => x.id === gid) || {}, h = hariIni(), m0 = g.mulai || h, m1 = g.selesai && g.selesai < h ? g.selesai : h, lewat = Math.max(1, Math.round((new Date(m1) - new Date(m0)) / 864e5) + 1), mx = Math.max(1, ...lb.level.map(x => x.xp || 0)), per = {};
    lb.level.filter(x => x.dpk).forEach(x => (per[x.dpk] = per[x.dpk] || []).push(x));
    lb.guilds = Object.keys(per).map(dpk => { const a = per[dpk], nil = a.map(x => .4 * (x.hari ? x.skor / x.hari : 0) + .3 * ((x.xp || 0) / mx * 100) + .3 * (x.q / 3 * 100)), rata = nil.reduce((s, v) => s + v, 0) / a.length, st = a.map(x => new Set(x.tg));
      const kh = [...st[0]].filter(t => st.every(s => s.has(t))).length, kompak = Math.min(5, kh / lewat * 5);
      return { dpk, n: a.length, rata: Math.round(rata * 10) / 10, kompak: Math.round(kompak * 10) / 10, skor: Math.round((rata + kompak) * 10) / 10, anggota: a.map((x, i) => ({ nim: x.nim, nama: x.nama, nilai: Math.round(nil[i] * 10) / 10 })) }; }).sort((p, q) => q.skor - p.skor);
    return lb;
  }
  function mTambah(action, b, r) {
    const d = db(), gid = b.gelombangId;
    if (action === "leaderboard") return mLb(d, gid, r);
    if (action === "dashboardKoas" || action === "dashboardStaff") {
      if (r.lb) mLb(d, gid, r.lb); r.server = 19; r.guild = mGuild(d, gid, b.nim); r.ujian = (d.Ujian || []).filter(x => x.gelombangId === gid);
      const k = action === "dashboardKoas" ? d.Koas.find(x => sameNim(x.nim, b.nim)) : null;
      r.scroll = (d.Scroll || []).filter(x => x.gelombangId === gid && (k ? x.dpk === k.dpk : !String(b.token).startsWith("demo-dpk") || x.dpk === S.nama)).reverse();
      if (k && r.pengumuman) r.pengumuman = r.pengumuman.filter(p => !p.untuk || p.untuk === k.dpk);
    }
    return r;
  }

  function mBersih(x, nim) { const o = { ...x }; if (o.status !== "Selesai" && sameNim(x.lawan, nim)) { o.skorP = ""; o.detikP = ""; } return o; }
  return { call: async b => { await new Promise(r => setTimeout(r, 150)); if (!A[b.action]) throw new Error("Aksi tidak dikenal"); return JSON.parse(JSON.stringify(mTambah(b.action, b, A[b.action](b)))); } };
})();

// ---------------- UTIL ----------------
function seninStr(geser) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + geser); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function hariIni() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function tgl(d) { return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }); }
function jam(d) { return new Date(d).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
function namaJenis(id) { return (JENIS.find(j => j.id === id) || {}).nama || id; }
function mingguKe(g) { const n = Math.floor((Date.now() - new Date(g.mulai + "T00:00:00")) / (7 * 864e5)) + 1; return Math.max(1, Math.min(5, n)); }
function toast(msg, err) { const t = $("#toast"); t.textContent = msg; t.className = "show" + (err ? " err" : ""); clearTimeout(t._t); t._t = setTimeout(() => t.className = "", 2800); }
function loading(on) { $("#loader").style.display = on ? "flex" : "none"; }
async function run(fn) { loading(true); try { return await fn(); } catch (e) { toast(e.message, true); throw e; } finally { loading(false); } }
function isStaff() { return S && (S.role === "admin" || S.role === "dpk"); }
function isDpk() { return S && S.role === "dpk"; }
function normNim(s) { return String(s ?? "").trim().toUpperCase().replace(/^0+(?=.)/, ""); }
function sameNim(a, b) { return normNim(a) === normNim(b); }
function latest(tugas, nim, jenis) { return tugas.filter(t => t.jenis === jenis && (sameNim(t.nim, nim) || satuKelompok(nim, t.nim, katDari(jenis)))).sort((a, b) => b.versi - a.versi)[0]; }
// Syarat ujian lisan akhir: tiap tugas yang dibagikan ke koas → makalah ACC + slide terupload
// pres = daftar presentasi (undefined bila server lama → syarat presentasi diabaikan)
function presOf(pres, nim, kat) { return (pres || []).filter(p => p.kat === kat && (sameNim(p.nim, nim) || satuKelompok(nim, p.nim, kat))).sort((a, b) => (b.status === "Selesai") - (a.status === "Selesai"))[0]; }
function syaratUjian(tugas, pembagian, nim, pres) {
  const ikut = KATEGORI.filter(k => (pembagian || []).some(x => x.jenis === k.bagi && splitNims(x.nim).some(n => sameNim(n, nim))));
  const wajib = KATEGORI; void ikut; // ketiga Guild Quest wajib untuk tiap koas
  const list = wajib.map(k => {
    const mk = JENIS.find(j => j.kat === k.id && j.koreksi), sl = JENIS.find(j => j.kat === k.id && !j.koreksi);
    const tm = latest(tugas, nim, mk.id), ts = latest(tugas, nim, sl.id), pr = pres ? presOf(pres, nim, k.id) : null;
    const presOk = !pres || (pr && pr.status === "Selesai");
    return { k, pr, ok: !!(tm && tm.status === "ACC" && ts && presOk),
      ket: !tm ? "makalah belum upload" : tm.status === "Revisi" ? "makalah revisi" : !ts ? "slide belum upload" : tm.status !== "ACC" ? "makalah menunggu ACC" : !presOk ? (pr ? "presentasi diajukan" : "belum presentasi") : "selesai" };
  });
  return { list, done: list.filter(x => x.ok).length, total: list.length, siap: list.every(x => x.ok) };
}
function pembimbingTugas(pembagian, nim, kat) {
  const k = KATEGORI.find(x => x.id === kat);
  return [...new Set((pembagian || []).filter(x => x.jenis === k.bagi && splitNims(x.nim).some(n => sameNim(n, nim))).map(x => x.pembimbing).filter(Boolean))];
}
function siapPresentasi(tugas, nim, kat) { return JENIS.filter(j => j.kat === kat).every(j => latest(tugas, nim, j.id)); }
function statusBadge(t, jenis) {
  if (!t) return `<span class="bdg gray">Belum upload</span>`;
  const map = { Terupload: jenis && !JENIS.find(j => j.id === jenis)?.koreksi ? ["amber", "Menunggu dicek"] : ["amber", "Menunggu koreksi"], Revisi: ["red", "Revisi"], ACC: ["green", "ACC"] };
  const [c, l] = map[t.status] || ["gray", t.status];
  return `<span class="bdg ${c}">${l}</span>`;
}
// v1.30.2: jendela (modal) punya entri riwayat sendiri → tombol Kembali menutup jendela, bukan pindah halaman.
// v1.31.3: selama jendela terbuka, isi jendela menggulir HALAMAN itu sendiri (halaman di belakang dibekukan),
// sehingga "tarik untuk muat ulang" APK hanya aktif bila jendela sudah di paling atas — sama seperti halaman biasa.
let MODAL_LEWAT = false, MODAL_Y = 0;
try { history.scrollRestoration = "manual"; } catch (e) {}   // posisi gulir diatur aplikasi sendiri
function modal(html) {
  $("#modal-body").innerHTML = html; $("#modal").classList.add("open");
  if (!document.body.classList.contains("mdl")) { MODAL_Y = scrollY; document.body.style.setProperty("--y0", -MODAL_Y + "px"); document.body.classList.add("mdl"); }
  scrollTo(0, 0);
  if (!(history.state && history.state.mdl)) { try { history.pushState({ mdl: 1 }, ""); } catch (e) {} }
}
function closeModal() {
  $("#modal").classList.remove("open");
  if (document.body.classList.contains("mdl")) { document.body.classList.remove("mdl"); scrollTo(0, MODAL_Y); }
  // buang entri riwayat jendela, kecuali segera dibuka jendela lain atau pindah halaman
  setTimeout(() => { if (!MODAL_LEWAT && !$("#modal.open") && history.state && history.state.mdl) { MODAL_LEWAT = true; history.back(); } }, 0);
}
window.addEventListener("popstate", e => {
  if (MODAL_LEWAT) { MODAL_LEWAT = false; return; }
  if ($("#modal.open")) { closeModal(); return; }
  if (e.state && e.state.mdl) { MODAL_LEWAT = true; history.back(); }   // entri jendela yang sudah tertutup: lewati
});
function ask(msg) { return new Promise(res => { modal(`<p style="font-size:16px">${esc(msg)}</p><div class="two"><button class="btn ghost" id="an">Batal</button><button class="btn" id="ay">Ya</button></div>`); $("#an").onclick = () => { closeModal(); res(false); }; $("#ay").onclick = () => { closeModal(); res(true); }; }); }
function b64ToBlob(b64) { const bin = atob(b64), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: "application/pdf" }); }
async function bukaFile(id, unduh, aksi = "getFile") {
  const f = await run(() => api(aksi, { id, gelombangId: isStaff() ? S.gid : S.gelombangId }));
  if (NATIVE) { NATIVE.saveFile(f.name, f.base64, "application/pdf", !unduh); return; }
  const url = URL.createObjectURL(b64ToBlob(f.base64));
  const a = document.createElement("a"); a.href = url; if (unduh) a.download = f.name; else a.target = "_blank";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}


// ---------------- TAMPILAN: avatar, konfeti, ilustrasi, streak, lencana ----------------
const AV_W = ["#2563eb", "#7c3aed", "#db2777", "#ea580c", "#059669", "#0891b2", "#4f46e5", "#b45309", "#0d9488", "#9333ea"];
function inisial(n) { const w = String(n || "?").replace(/^(dr|drg|hj|h|i)\.?\s+/ig, "").replace(/,.*$/, "").trim().split(/\s+/); return ((w[0] || "?")[0] + (w[1] ? w[1][0] : "")).toUpperCase(); }
let AVMAP = store.get("avmap", {});
var BKMAP = store.get("bkmap", {});
function catatAvatar(list) { let ubah = false, ub2 = false; (list || []).forEach(x => { if (x && x.nim !== undefined && x.pf) { const k = normNim(x.nim), v = String(x.pf.b || ""); if ((BKMAP[k] || "") !== v) { BKMAP[k] = v; ub2 = true; } } }); if (ub2) store.set("bkmap", BKMAP); (list || []).forEach(x => { if (x && x.nim !== undefined && x.avatar !== undefined) { const k = normNim(x.nim), v = String(x.avatar || ""); if (AVMAP[k] !== v) { AVMAP[k] = v; ubah = true; } } }); if (ubah) store.set("avmap", AVMAP); }
function avatar(n, sz = 38, nim) { return typeof bingkai === "function" ? bingkai(avatarInti(n, sz, nim), nim, sz) : avatarInti(n, sz, nim); }
function avatarInti(n, sz = 38, nim) {
  const av = nim !== undefined ? (S && S.role === "koas" && sameNim(nim, S.nim) && S.avatar !== undefined ? S.avatar : AVMAP[normNim(nim)]) : "";
  if (av) return `<img class="av avimg" src="av${av}.webp" alt="" style="width:${sz}px;height:${sz}px">`; let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return `<span class="av" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${AV_W[h % AV_W.length]}">${esc(inisial(n))}</span>`; }
function konfeti(n = 110) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas"); cv.className = "konfeti"; document.body.appendChild(cv);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, x = cv.getContext("2d");
  const col = ["#f59e0b", "#22c55e", "#3b82f6", "#ec4899", "#8b5cf6", "#22d3ee"];
  const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * 60, y: H * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: col[Math.floor(Math.random() * col.length)], a: Math.random() * 6, s: (Math.random() - .5) * .3 }));
  let t = 0; (function f() { x.clearRect(0, 0, W, H); P.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.s; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); if (++t < 150) requestAnimationFrame(f); else cv.remove(); })();
}
// Ilustrasi animasi (SVG, tanpa internet)
const ILLU = {
  ekg: `<svg class="ekg" viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M0 22 H60 l8 -2 6 2 H96 l5 -16 6 30 5 -18 4 4 H160 l8 -3 7 3 H220 l5 -16 6 30 5 -18 4 4 H300"/></svg>`,
  monitor: `<svg viewBox="0 0 120 90" class="illu"><rect x="10" y="8" width="100" height="62" rx="8" class="i-bd"/><rect x="17" y="15" width="86" height="48" rx="4" class="i-scr"/><path class="i-ekg" d="M20 42 H40 l4 -2 3 2 H55 l3 -14 4 24 3 -14 3 4 H82 l4 -2 3 2 H100"/><text x="88" y="27" class="i-hr">72</text><rect x="52" y="70" width="16" height="8" class="i-bd"/><rect x="36" y="78" width="48" height="5" rx="2" class="i-bd"/><circle cx="24" cy="22" r="2.5" class="i-dot"/></svg>`,
  lampu: `<svg viewBox="0 0 120 90" class="illu"><line x1="60" y1="0" x2="60" y2="18" class="i-ln"/><ellipse cx="60" cy="28" rx="34" ry="12" class="i-bd"/><ellipse cx="60" cy="31" rx="26" ry="7" class="i-lamp"/><path d="M34 34 L14 88 H106 L86 34Z" class="i-beam"/><rect x="28" y="74" width="64" height="8" rx="4" class="i-bd"/></svg>`,
  kosong: `<svg viewBox="0 0 120 90" class="illu"><rect x="30" y="14" width="60" height="70" rx="6" class="i-bd"/><rect x="42" y="8" width="36" height="12" rx="4" class="i-scr"/><line x1="42" y1="38" x2="78" y2="38" class="i-ln"/><line x1="42" y1="50" x2="72" y2="50" class="i-ln"/><line x1="42" y1="62" x2="66" y2="62" class="i-ln"/><circle cx="88" cy="70" r="13" class="i-dot2"/><path d="M82 70 l4 4 8 -8" class="i-ok"/></svg>`
};
function kosong(judul, sub, ill = "kosong") { return `<div class="card center empty">${ILLU[ill]}<p><b>${judul}</b></p>${sub ? `<p class="small muted">${sub}</p>` : ""}</div>`; }
function perisaiTgl(kuis) { try { return S && S.role === "koas" && typeof pfGet === "function" && (kuis || []).every(k => sameNim(k.nim, S.nim)) ? pfGet().perisaiPakai || [] : []; } catch { return []; } }
function streakKuis(kuis) {
  const set = new Set([...(kuis || []).map(k => String(k.tanggal).slice(0, 10)), ...perisaiTgl(kuis)]);
  const d = new Date(); let n = 0; const f = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  if (!set.has(f(d))) d.setDate(d.getDate() - 1);
  while (set.has(f(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function lencana(k, tugas, kuis, pres, pembagian) {
  const kz = (kuis || []).filter(x => sameNim(x.nim, k.nim)), st = streakKuis(kz);
  const sy = syaratUjian(tugas, pembagian, k.nim, pres), acc = JENIS.filter(j => j.koreksi && latest(tugas, k.nim, j.id)?.status === "ACC").length;
  const fc = S && S.role === "koas" && sameNim(S.nim, k.nim) ? (st0 => DOSIS.filter((_, i) => st0[i] && st0[i].box >= 4).length)(fcState()) : 0;
  return [
    ["🎯", "Kuis pertama", kz.length >= 1], ["🔥", "3 hari beruntun", st >= 3], ["⚡", "7 hari beruntun", st >= 7],
    ["💯", "Skor sempurna", kz.some(x => Number(x.skor) >= 100)], ["📝", "Makalah ACC", acc >= 1],
    ["🎤", "Presentasi pertama", (pres || []).some(p => p.status === "Selesai" && (sameNim(p.nim, k.nim) || satuKelompok(k.nim, p.nim, p.kat)))],
    ["🃏", "Hafal 50% dosis", fc >= DOSIS.length / 2], ["🎯", "Pemburu misi", !!(S && S.role === "koas" && sameNim(S.nim, k.nim) && lencana.dk && xpMisi(lencana.dk).penuh)], ["🎓", "Siap ujian", sy.siap]
  ].map(([ic, t, ok]) => ({ ic, t, ok }));
}
function htmlLencana(l, kecil) { return `<div class="lenc ${kecil ? "kecil" : ""}">${l.map(x => `<span class="${x.ok ? "on" : ""}" title="${esc(x.t)}"><i>${x.ic}</i>${kecil ? "" : `<small>${esc(x.t)}</small>`}</span>`).join("")}</div>`; }
function timeline(g) {
  const m = mingguKe(g), mulai = new Date(g.mulai + "T00:00:00"), belum = Date.now() < mulai.getTime();
  return `<div class="tl">${[1, 2, 3, 4, 5].map(i => `<div class="${!belum && i < m ? "done" : ""} ${!belum && i === m ? "now" : ""}"><i>${!belum && i < m ? "✓" : i}</i><small>${i === 5 ? "Ujian" : "Mg " + i}</small></div>`).join("")}</div>${belum ? `<p class="small muted center" style="margin:4px 0 0">Stase dimulai ${tgl(mulai)}</p>` : ""}`;
}
// Pull-to-refresh
(function () {
  let y0 = null, dy = 0, el;
  // v1.47.3: jangan muat ulang bila jari mulai di dalam kotak yang bisa digulir (daftar anggota, tabel, isian) yang belum di paling atas
  const dalamGulir = t => { for (let n = t; n && n !== document.body && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2) { if (n.scrollTop > 0) return true; } if (n.tagName === "TEXTAREA" || n.tagName === "SELECT") return true; } return false; };
  addEventListener("touchstart", e => { if (scrollY <= 0 && !$("#modal.open") && S && !dalamGulir(e.target)) { y0 = e.touches[0].clientY; dy = 0; } else y0 = null; }, { passive: true });
  addEventListener("touchmove", e => {
    if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy <= 0) return;
    el = el || Object.assign(document.body.appendChild(document.createElement("div")), { className: "ptr", textContent: "↻" });
    el.style.transform = `translate(-50%, ${Math.min(dy, 110) * .6}px) rotate(${dy * 3}deg)`; el.style.opacity = Math.min(1, dy / 80);
  }, { passive: true });
  addEventListener("touchend", () => { if (el) { if (dy > 80 && typeof BAGI_UBAH !== "undefined" && BAGI_UBAH && $("#pb")) { el.remove(); el = null; y0 = null; toast("Ada perubahan Party yang belum disimpan — tekan 💾 Simpan semua dulu", true); return; } if (dy > 80) { el.classList.add("spin"); dcClear(); render(); setTimeout(() => { el && el.remove(); el = null; }, 700); } else { el.remove(); el = null; } } y0 = null; });
})();

// ---------------- ROUTER ----------------
const ROUTES = {};
// Navigasi: hanya nama halaman yang masuk ke alamat (#nama); parameter disimpan di memori.
let ARGS = [], viaGo = false;
function go(r) {
  const [n, ...a] = String(r).split("/"); ARGS = a; viaGo = true;
  if (location.hash === "#" + n) render(); else location.hash = n;
}
// Pindah halaman tanpa menambah riwayat "Kembali" (dipakai untuk login/logout)
function goReplace(r) {
  const [n, ...x] = String(r).split("/"); ARGS = x; viaGo = true;
  if (location.hash === "#" + n) render(); else location.replace("#" + n);
}
window.addEventListener("hashchange", () => { if (!viaGo) ARGS = []; viaGo = false; render(); });
function tabs() {
  if (!S) return [];
  return S.role === "koas"
    ? [["home", "🏠", "Beranda"], ["ref", "📖", "Referensi"], ["tugas", "📤", "Tugas"], ["akun", "👤", "Akun"]]
    : [["home", "🏠", "Beranda"], ["monitor", isDpk() ? "📝" : "📋", isDpk() ? "Bimbingan" : "Status"], ["ref", "📖", "Referensi"], ["akun", "👤", "Akun"]];
}
function shell(title, body, back = true) {
  const cur = decodeURIComponent((location.hash || "#home").slice(1)).split(/[/?&]/)[0] || "home";
  const tb = tabs();
  document.body.classList.toggle("hasnav", tb.length > 0);
  document.body.classList.toggle("hofpg", cur === "hof");
  $("#app").innerHTML = `
  <header><div class="hbar">${back ? `<button class="ib" onclick="history.length>1?history.back():go('home')">‹</button>` : `<div class="logo"></div>`}
  <div class="ht"><div class="t1">${esc(title)}</div><div class="t2">Koas Anestesi RSUD H. Moh. Ruslan</div></div></div></header>
  <main>${body}</main>
  ${tb.length ? `<nav class="bnav">${tb.map(([r, ic, l]) => `<button class="${cur === r && !ARGS.length ? "on" : ""}" onclick="goTab('${r}')"><span class="bi">${ic}</span>${l}${r === "monitor" ? `<i class="nb" id="notifBadge3"></i>` : ""}</button>`).join("")}</nav>` : ""}`;
  window.scrollTo(0, 0);
}
function goTab(r) { if (r === "home") { if (history.length > 1 && location.hash !== "#home" && location.hash) goReplace("home"); else goReplace("home"); } else go(r); }
function render() {
  const name = decodeURIComponent((location.hash || "#home").slice(1)).split(/[/?&]/)[0] || "home";
  closeModal(); RID++;
  if (!S && name !== "login") return goReplace("login");
  if (S && name === "login") return goReplace("home");          // sudah login: jangan tampilkan halaman Masuk lagi
  if (S && S.mustChange && name !== "gantipw") return goReplace("gantipw");
  (ROUTES[name] || ROUTES.home)(...ARGS);
}
async function logout() { if (await ask("Keluar dari aplikasi?")) { S = null; store.del("sesi"); CACHE = {}; NATIVE?.setRole(""); try { NATIVE?.setAuth && NATIVE.setAuth(""); } catch {} goReplace("login"); } }

// ---------------- LOGIN ----------------
ROUTES.login = async (tab) => {
  if (!["koas", "dpk", "admin"].includes(tab)) tab = "koas";
  shell("Masuk", `<div class="hero"><img class="banner" src="banner.webp" alt="Tim koas anestesi di ruang operasi"><div class="hero-logo" role="img" aria-label="Logo Koas Anestesi"></div><h1>Koas Anestesi</h1><p>RSUD H. Moh. Ruslan · SMF Anestesiologi</p>${!API_URL ? `<div class="demo">MODE DEMO — data tersimpan di HP ini saja</div>` : ""}</div>
  <div class="tabs">${[["koas", "Koas"], ["dpk", "DPK"], ["admin", "Admin"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" onclick="goReplace('login/${k}')">${l}</button>`).join("")}</div>
  <div class="card" id="lf">Memuat…</div>`, false);
  if (tab === "koas") {
    let gl = [];
    try { gl = await api("listGelombang"); } catch (e) { toast(e.message, true); }
    const akhir = store.get("akunKoas", null);
    $("#lf").innerHTML = `<label>Gelombang stase</label><select id="gel" onchange="isiNamaKoas()">${gl.map(g => `<option value="${g.id}" ${akhir && akhir.gelombangId === g.id ? "selected" : ""}>${esc(g.nama)}</option>`).join("") || `<option value="">Belum ada gelombang aktif</option>`}</select>
    <div id="kf"></div>`;
    if (gl.length) isiNamaKoas();
  } else if (tab === "dpk") {
    $("#lf").innerHTML = `<p class="small muted" style="margin-top:0">Khusus Dokter Pembimbing Klinik — tidak perlu nama & NIM.</p>
    <label>Nama dokter</label><select id="dpkno" onchange="formPw('dpk')">${DPK_LIST.map((n, i) => `<option value="${i + 1}">${esc(n)}</option>`).join("")}</select>
    <div id="pwf"></div>`;
    formPw("dpk");
  } else {
    $("#lf").innerHTML = `<p class="small muted" style="margin-top:0">Khusus admin / sekretariat SMF Anestesiologi.</p><div id="pwf"></div>`;
    formPw("admin");
  }
};
async function formPw(role) {
  const el = $("#pwf"); el.innerHTML = `<p class="small muted">Memeriksa…</p>`;
  const no = role === "dpk" ? $("#dpkno").value : 0;
  let st; try { st = await api("statusPassword", { role, dpkNo: no }); } catch (e) { el.innerHTML = `<p class="small" style="color:var(--red)">${esc(e.message)}</p>`; return; }
  el.innerHTML = st.ada
    ? `<label>Password</label><input id="pw" type="password" autocomplete="current-password">
       <button class="btn" onclick="loginStaff('${role}')">Masuk sebagai ${role === "dpk" ? "DPK" : "Admin"}</button>`
    : `<div class="newpw">✨ Pertama kali masuk — buat password Anda sekarang.</div>
       <label>Password baru (min. 6 karakter)</label><input id="np1" type="password" autocomplete="new-password">
       <label>Ulangi password</label><input id="np2" type="password" autocomplete="new-password">
       <button class="btn" onclick="buatPwAwal('${role}')">Simpan & masuk</button>`;
}
async function buatPwAwal(role) {
  const p1 = $("#np1").value, p2 = $("#np2").value;
  if (p1.length < 6) return toast("Password minimal 6 karakter", true);
  if (p1 !== p2) return toast("Password tidak sama", true);
  const no = role === "dpk" ? $("#dpkno").value : 0;
  const u = await run(() => api("buatPassword", { role, dpkNo: no, nama: role === "dpk" ? DPK_LIST[no - 1] : "", newPass: p1 }));
  u.mustChange = false; S = u; store.set("sesi", S); syncNative(); toast("Password tersimpan ✓"); goReplace("home");
}
async function isiNamaKoas() {
  const el = $("#kf"), gid = $("#gel").value; if (!gid) return;
  el.innerHTML = `<p class="small muted">Memuat daftar nama…</p>`;
  let list = []; try { list = await api("listKoasPublik", { gelombangId: gid }); } catch {}
  const akhir = store.get("akunKoas", null);
  const pilih = akhir && akhir.gelombangId === gid && list.some(k => sameNim(k.nim, akhir.nim)) ? akhir.nim : "";
  el.innerHTML = `${list.length ? `<label>Pilih nama kamu</label><select id="kpil" onchange="modeKoas()">
      <option value="">— Saya belum terdaftar (koas baru) —</option>
      ${list.map(k => `<option value="${esc(k.nim)}" data-nama="${esc(k.nama)}" ${sameNim(k.nim, pilih) ? "selected" : ""}>${esc(k.nama)} · ${esc(k.nim)}</option>`).join("")}</select>` : ""}
    <div id="kbaru"><label>Nama lengkap</label><input id="nama" placeholder="Nama sesuai absen">
    <label>NIM</label><input id="nim" autocapitalize="characters" autocomplete="off" placeholder="NIM lengkap, mis. P0240206116" oninput="this.value=this.value.toUpperCase()"></div>
    <button class="btn" onclick="loginKoas()">Masuk</button>
    ${list.length ? `<p class="small muted center">Nama atau NIM salah? Masuk dulu, lalu perbaiki di menu <b>Profil Saya</b>.</p>` : ""}`;
  modeKoas();
}
function modeKoas() { const s = $("#kpil"), k = $("#kbaru"); if (k) k.style.display = s && s.value ? "none" : "block"; }
async function loginKoas() {
  const s = $("#kpil"), opt = s && s.value ? s.selectedOptions[0] : null;
  const nama = opt ? opt.dataset.nama : $("#nama").value.trim(), nim = opt ? s.value : $("#nim").value.trim();
  const u = await run(() => api("loginKoas", { nama, nim, gelombangId: $("#gel").value }));
  store.set("akunKoas", { nim: u.nim, gelombangId: u.gelombangId });
  S = u; store.set("sesi", S); syncNative(); goReplace("home");
}
async function loginStaff(role) {
  const no = role === "dpk" ? $("#dpkno").value : 0;
  const u = await run(() => api("loginStaff", { role, dpkNo: no, nama: role === "dpk" ? DPK_LIST[no - 1] : "", password: $("#pw").value }));
  S = u; store.set("sesi", S); syncNative(); goReplace(u.mustChange ? "gantipw" : "home");
}

// ---------------- GANTI PASSWORD ----------------
ROUTES.gantipw = () => {
  shell(S.mustChange ? "Buat Password Baru" : "Ganti Password", `<div class="card">
  ${S.mustChange ? `<p style="margin-top:0">Selamat datang, <b>${esc(S.nama)}</b>. Ini pertama kali Anda masuk — silakan buat password pribadi Anda.</p>` : ""}
  <label>Password baru (min. 6 karakter)</label><input id="np1" type="password">
  <label>Ulangi password baru</label><input id="np2" type="password">
  <button class="btn" onclick="gantiPw()">Simpan password</button>
  ${S.mustChange ? `<button class="btn ghost" onclick="S.mustChange=false;store.set('sesi',S);goReplace('home')">Nanti saja</button>` : ""}</div>`, !S.mustChange);
};
async function gantiPw() {
  const p1 = $("#np1").value, p2 = $("#np2").value;
  if (p1.length < 6) return toast("Password minimal 6 karakter", true);
  if (p1 !== p2) return toast("Password tidak sama", true);
  await run(() => api("changePassword", { newPass: p1 }));
  S.mustChange = false; store.set("sesi", S); toast("Password tersimpan ✓"); goReplace("home");
}

// ---------------- HOME ----------------
const REF = [
  ["materi", "📚", "Materi Kuliah", "PDF kuliah stase anestesi"],
  ["emergency", "🚨", "Bagan Emergency", "RJP, syok, anafilaksis, sepsis, KAD…"],
  ["dosis", "💊", "Dosis Obat", "Induksi, pelumpuh otot, emergency"],
  ["flash", "🃏", "Flashcard Dosis", "Latihan hafalan harian"],
  ["airway", "🫁", "Airway", "LEMON, MOANS, RODS, SHORT"],
  ["survey", "🚑", "Survey IGD", "Primary, secondary, 6B, GCS"],
  ["checklist", "✅", "Checklist", "Mesin anestesi, SOAP-ME, WHO"],
];
ROUTES.ref = () => {
  shell("Referensi", `<input id="rq" type="search" placeholder="🔍 Cari di semua referensi (obat, sepsis, GCS…)" oninput="cariRef()">
  <div id="rres"></div>
  <div id="rdef"><p class="lead">Bisa dibuka tanpa internet setelah pernah dimuat.</p>
  <div class="reflist">${REF.map(([r, ic, t, s]) => `<button class="refi" onclick="go('${r}')"><span class="ric">${ic}</span><span><b>${t}</b><small>${s}</small></span><span class="go">›</span></button>`).join("")}</div></div>`, false);
};
const plain = h => String(h).replace(/<[^>]+>/g, " ").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
function cariRef() {
  const q = $("#rq").value.trim().toLowerCase(), out = $("#rres"), def = $("#rdef");
  if (q.length < 2) { out.innerHTML = ""; def.style.display = ""; return; }
  def.style.display = "none";
  const kata = q.split(/\s+/), cocok = t => { t = t.toLowerCase(); return kata.every(k => t.includes(k)); };
  const sumber = [["🚨 Emergency", EMERGENCY], ["🫁 Airway", AIRWAY], ["🚑 Survey IGD", SURVEY], ["✅ Checklist", CHECKLIST]];
  let html = "", n = 0;
  const obat = DOSIS.filter(d => cocok(d.join(" ")));
  if (obat.length) { n += obat.length; html += `<div class="sec">💊 Dosis obat</div>` + obat.slice(0, 15).map(d => `<div class="drug"><div><b>${esc(d[1])}</b><span>${esc(d[2])} · ${esc(d[0])}</span></div><div class="dz">${esc(d[3])}</div></div>`).join(""); }
  sumber.forEach(([nm, list]) => {
    const hit = list.filter(x => cocok(x.judul + " " + (x.tag || "") + " " + plain(x.isi)));
    if (!hit.length) return; n += hit.length;
    html += `<div class="sec">${nm}</div>` + hit.map(x => {
      const p = plain(x.isi), i = p.toLowerCase().indexOf(kata[0]);
      const cuplik = i < 0 ? "" : (i > 40 ? "…" : "") + p.slice(Math.max(0, i - 40), i + 80) + "…";
      return `<details class="acc"><summary>${esc(x.judul)}${cuplik ? `<small class="muted" style="display:block;font-weight:400">${esc(cuplik)}</small>` : ""}</summary><div class="ct">${x.isi}</div></details>`;
    }).join("");
  });
  out.innerHTML = n ? `<p class="small muted">${n} hasil untuk “${esc(q)}”</p>` + html : `<div class="card center"><p>Tidak ditemukan “${esc(q)}”.</p><p class="small muted">Coba kata lain, mis. nama obat atau singkatan.</p></div>`;
}
function ring(pct, ic, label, sub, route, warna) {
  const r = 26, k = 2 * Math.PI * r, off = k * (1 - Math.max(0, Math.min(1, pct)));
  return `<button class="ringi" onclick="go('${route}')"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}" class="rbg"/><circle cx="32" cy="32" r="${r}" class="rfg" style="stroke:${warna};stroke-dasharray:${k};stroke-dashoffset:${off}"/></svg><span class="rico">${pct >= 1 ? "✓" : ic}</span><b>${label}</b><small>${sub}</small></button>`;
}
// Kartu "Langkah berikutmu": satu tindakan paling penting untuk koas
function nextCard(dk, lb) {
  const el = $("#next"); if (!el) return;
  const L = [], sy = syaratUjian(dk.tugas, dk.pembagian, S.nim, dk.server ? dk.presentasi : undefined);
  if (!S.dpk) L.push(["🎓", "Pilih DPK kamu", "DPK = Guardian Guild-mu & penguji ujian akhir", "dpk"]);
  sy.list.forEach(({ k, pr }) => {
    const mk = JENIS.find(j => j.kat === k.id && j.koreksi), sl = JENIS.find(j => j.kat === k.id && !j.koreksi);
    const tm = latest(dk.tugas, S.nim, mk.id), ts = latest(dk.tugas, S.nim, sl.id);
    if (tm && tm.status === "Revisi") L.push(["✏️", `Revisi makalah ${k.nama}`, (String(tm.koreksi || "").split(/\n+/).filter(Boolean).length || "Ada") + " poin koreksi dari pembimbing", "tugas", 0]);
    else if (!tm) L.push([k.ic, `Upload makalah ${k.nama}`, "Format PDF, maks 10 MB", "tugas", 2]);
    else if (!ts) L.push([k.ic, `Upload slide ${k.nama}`, "Format PDF, maks 10 MB", "tugas", 2]);
    else if (dk.server && !pr) L.push(["🎤", `Ajukan presentasi ${k.nama}`, "Makalah & slide sudah lengkap", "tugas", 1]);
  });
  L.sort((a, b) => (a[4] ?? -1) - (b[4] ?? -1));
  if (lb && !lb.sudah) L.push(["🏆", "Kerjakan kuis hari ini", "10 soal · 20 detik per soal", "kuis"]);
  if (!L.length) {
    el.innerHTML = sy.siap ? `<div class="next ok siapu"><img src="siap.webp" alt=""><div><small>Selamat!</small><b>Gerbang Final Judgment terbuka ⚖️</b><span>Hubungi Guardian ${S.dpk ? esc(S.dpk.replace(/,.*$/, "")) : ""} untuk ujian akhir · <u onclick="go('guild')">Markas Guild ›</u></span></div></div>`
      : `<div class="next ok"><span class="ic">⏳</span><div><b>Menunggu pembimbing</b><span>${esc(sy.list.filter(x => !x.ok).map(x => x.k.nama + ": " + x.ket).join(" · ") || "Semua beres untuk hari ini 👍")}</span></div></div>`;
    if (sy.siap && !store.get("konf_siap_" + S.nim)) { store.set("konf_siap_" + S.nim, 1); setTimeout(() => { konfeti(); modal(`<div class="center"><img src="siap.webp" alt="" style="width:200px;max-width:70%"><h3>Selamat, ${esc(S.nama.split(" ")[0])}! 🎉</h3><p>Semua syarat ujian lisan sudah lengkap. Silakan hubungi DPK ${S.dpk ? "<b>" + esc(S.dpk.replace(/,.*$/, "")) + "</b> " : ""}untuk menjadwalkan ujian.</p><button class="btn" onclick="closeModal()">Siap! 💪</button></div>`); }, 400); }
    return;
  }
  const [ic, t, s, r] = L[0];
  el.innerHTML = `<button class="next" onclick="go('${r}')"><span class="ic">${ic}</span><div><small>Langkah berikutmu</small><b>${esc(t)}</b><span>${esc(s)}</span></div><span class="go">›</span></button>${L.length > 1 ? `<p class="small muted" style="margin:-4px 4px 10px">+${L.length - 1} hal lain: ${esc(L.slice(1, 3).map(x => x[1]).join(" · "))}${L.length > 3 ? "…" : ""}</p>` : ""}`;
}
function hariIniCard(lb, dk) {
  const el = $("#today"); if (!el) return;
  const kuis = lb && lb.sudah ? 1 : 0;
  const due = fcDueHariIni(), fDone = selesaiHariIni("flash") || due === 0;
  const up = dk ? JENIS.filter(j => latest(dk.tugas, S.nim, j.id)).length : 0;
  el.innerHTML = `<div class="lbh"><b>📅 Hari ini</b><span class="small muted">${new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" })}</span></div>
  <div class="rings">${ring(kuis, "🏆", "Kuis", kuis ? "Selesai" : "Belum", "kuis", "#f59e0b")}${ring(fDone ? 1 : 0, "🃏", "Flashcard", fDone ? "Selesai" : Math.min(20, due) + " kartu", "flash", "#22d3ee")}${ring(up / JENIS.length, "📤", "Tugas", up + "/" + JENIS.length + " file", "tugas", "#22c55e")}</div>`;
}
ROUTES.home = async () => {
  cekYangBaru();
  if (S.role === "koas") {
    const g = S.gelombang;
    shell("Beranda", `<div class="welcome"><div><div class="hi">Halo, ${esc(S.nama.split(" ")[0])} 👋</div><div class="sub">${esc(g.nama)}</div>
      <div class="dpkl" onclick="go('dpk')">${S.dpk ? "🎓 DPK / penguji: " + esc(S.dpk.replace(/,.*$/, "")) : "⚠️ Pilih DPK (penguji ujian akhir) ›"}</div></div><div class="week">Minggu<b>${mingguKe(g)}</b>/5</div>${ILLU.ekg}</div>
    <div class="card tlc">${timeline(g)}</div>
    <div id="wrc"></div>
    <div id="evcard"></div>
    <div id="okcard"></div>
    <div id="next">${SK(1)}</div>
    <div id="guildcard"></div>
    <div id="btc"></div>
    <div id="today" class="card today"><div class="lbh"><b>📅 Hari ini</b></div>${SK(1)}</div>
    <div id="kbcard"></div>
    <div id="pgcard"></div>
    <div id="pjcard"></div>
    <div id="kulcard"></div>
    <div id="raidcard"></div>
    <div id="bosscard"></div>
    <div id="kotak"></div>
    <div id="lbcard" class="lbcard">${SK(2)}</div>
    <div id="rival"></div>
    <div id="misi"></div>
    <div id="lenc"></div>
    <div id="ffbox">${faktaCard()}</div>
    <div class="sec">Menu cepat</div>
    <div class="grid g4">${tile("kuis", "🏆", "Kuis Harian")}${tile("battle", "⚔️", "Battle", "btBadge")}${tile("flash", "🃏", "Flashcard")}${tile("bukusalah", "📕", "Buku Salah")}${tile("leaderboard", "🥇", "Peringkat")}${tile("ach", "🏅", "Achievement")}${tile("guild", "🏰", "Markas Guild")}${tile("pembagian", "⚔️", "Quest Party (Tugas Ilmiah Koas)") + tile("kuliah", "🎓", "Kuliah", "kulBadge")}${tile("ringkasan", "🧾", "Ringkasan")}${wrappedSiap(g) ? tile("wrapped", "🎞️", "Wrapped") : ""}</div>`, false);
    let sekali = false;
    await live("dashboardKoas", {}, async (dk, dariCache) => {
      const lb = dk.lb || await api("leaderboard").catch(() => null);
      PF_DK = dk; CACHE.lbHome = lb; if (!dariCache) perisaiCek(dk);
      if (Array.isArray(dk.bisikan)) store.set("bisik_" + normNim(S.nim), dk.bisikan);
      if (Array.isArray(dk.kisiSemua)) store.set("kisi_" + S.gelombangId, dk.kisiSemua);
      lbCard(S.gelombangId, lb); hariIniCard(lb, dk); nextCard(dk, lb); try { evCard(dk); } catch (e) {} okCard(); try { guildCard(dk); } catch (e) {} kotakCard(lb); rivalCard(lb, dk); try { if (typeof raidCard === "function") raidCard(); } catch (e) {} try { bossCard(dk); } catch (e) {}
      lencana.dk = dk; const st = streakKuis(dk.kuis), xp = hitungXP(dk);
      const mc = $("#misi"); if (mc) mc.innerHTML = misiCard(dk);
      const el = $("#lenc"); if (el) el.innerHTML = `<div class="card"><div class="lbh"><b>🏅 Level & pencapaian</b>${st ? `<span class="streak">🔥 ${st} hari</span>` : ""}</div>${htmlLevel(xp, true)}${achStrip(dk)}<div class="lvlnk"><button class="lnk" onclick="go('ach')">Koleksi achievement ›</button><button class="lnk" onclick="bagikanLevel()">📤 Bagikan level</button></div></div>`;
      const lvKey = "lv_" + S.nim, lvLama = store.get(lvKey, 0);
      if (!dariCache) {
        if (lvLama && xp.lv > lvLama) { konfeti(); modal(`<div class="center"><div class="lvup">${emblem(0, 170, xp.i)}</div><small class="muted">NAIK LEVEL!</small><h2 style="margin:4px 0">${xp.nama}</h2><p>Level ${xp.lv} · ${xp.tier}</p><button class="btn" onclick="bagikanLevel()">📤 Bagikan ke Story / WA</button><button class="btn ghost" onclick="closeModal()">Mantap! 🔥</button></div>`); }
        const btKey = "bt_" + S.nim, btLama = store.get(btKey, 0);
        if (xp.bintang > btLama && !(lvLama && xp.lv > lvLama)) { konfeti(); modal(`<div class="center"><div class="lvup">${emblem(0, 170, xp.i)}</div><small class="muted">BINTANG BARU!</small><h2 style="margin:4px 0">${xp.nama} ★${xp.bintang}</h2><p>${xp.xp} XP · bintang berikutnya di ${xp.btNext} XP</p><button class="btn" onclick="bagikanLevel()">📤 Bagikan ke Story / WA</button><button class="btn ghost" onclick="closeModal()">Mantap! 🔥</button></div>`); }
        store.set(btKey, xp.bintang);
        store.set(lvKey, xp.lv);
        if (dk.server >= 8 && store.get("xpKirim_" + S.nim) !== xp.xp) api("setXP", { xp: xp.xp }).then(() => store.set("xpKirim_" + S.nim, xp.xp)).catch(() => {});
        setTimeout(() => { try { revealCek(dk); decreeCek(dk); } catch (e) {} achCek(dk, lb); apCek(dk); try { bossIntroCek(dk); } catch (e) {} }, 600);
        if (!turMulai.st) { turMulai.st = 1; setTimeout(() => turMulai("koas"), 2500); }
      }
      const masuk = (dk.battle || []).filter(b => b.status === "Menunggu" && sameNim(b.lawan, S.nim));
      const bc = $("#btc"); if (bc) bc.innerHTML = masuk.length ? `<button class="next battle" onclick="mainBattle('${masuk[0].id}')"><img class="bthumb" src="battle.webp" alt=""><div><small>Tantangan battle!</small><b>${esc(masuk[0].namaP)} menantangmu</b><span>${masuk.length > 1 ? `+${masuk.length - 1} tantangan lain · ` : ""}5 soal · ketuk untuk terima</span></div><span class="go">›</span></button>` : "";
      const bb = $("#btBadge"); if (bb) { const tot = masuk.length + (+(bb.dataset.arena || 0) || 0); bb.dataset.koas = masuk.length; bb.textContent = tot || ""; bb.style.display = tot ? "" : "none"; } setTimeout(() => arenaPoll(false), 800);
      const wc = $("#wrc"); if (wc && stasePenutupan(S.gelombang)) wc.innerHTML = `<button class="next wrapped" onclick="go('penutupan')"><span class="ic">🎬</span><div><small>Stase selesai</small><b>Penutupan stase-mu sudah siap</b><span>Lencana terbaik, keterampilan, dan kesan dari dokter</span></div><span class="go">›</span></button>`;
      else if (wc && wrappedSiap(S.gelombang) && !store.get("wrapped_lihat_" + S.nim)) wc.innerHTML = `<button class="next wrapped" onclick="go('wrapped')"><span class="ic">🎞️</span><div><small>Baru!</small><b>Stase Wrapped-mu sudah siap</b><span>Lihat perjalanan 5 minggumu & bagikan ke story</span></div><span class="go">›</span></button>`;
      if (!dariCache) { kabarCard(dk); }
      pgCard(dk.pengumuman); pjRingkas(dk.pembagian); kulKoasCard(dk.kuliah);
      if (!dariCache && !sekali) { sekali = true; pengingatHarian(lb, dk); }
    });
  } else {
    let gl = dcGet("allGelombang", { gelombangId: "_" }) || [];
    const gambar = () => {
      const aktif = gl.filter(g => isTrue(g.aktif));
      if (!S.gid || !gl.some(g => g.id === S.gid)) { S.gid = aktif[0]?.id || gl[0]?.id || ""; store.set("sesi", S); }
      syncNative();
      const cur = gl.find(g => g.id === S.gid), dpk = isDpk();
      shell("Beranda", `<div class="welcome ${dpk ? "arch" : "adm watch"}"><div class="gmcrest"><img src="role-${dpk ? "arch" : "watcher"}.webp" alt=""></div><div><div class="gmt">${dpk ? "ARCH-CONSULTANT" : "WATCHER"}</div><div class="hi">${esc(dpk ? S.nama.replace(/,.*$/, "") : "Admin / Sekretariat")}</div><div class="sub">${dpk ? esc((S.nama.match(/,\s*(.*)$/) || [, ""])[1] || "Dokter Pembimbing Klinik") + (S.nama.includes(",") ? "<br><small style=\"opacity:.8\">Dokter Pembimbing Klinik</small>" : "") : "Pengelola stase"}</div></div>${cur ? `<div class="week">Minggu<b>${mingguKe(cur)}</b>/5</div>` : ""}${ILLU.ekg}</div>
      <div class="gsel"><span>🗓️</span><select onchange="S.gid=this.value;store.set('sesi',S);CACHE={};syncNative();render()">${gl.map(g => `<option value="${g.id}" ${g.id === S.gid ? "selected" : ""}>${esc(g.nama)}${isTrue(g.aktif) ? "" : " (arsip)"}</option>`).join("") || "<option>Belum ada gelombang — buat di menu Gelombang</option>"}</select></div>
      <div id="sstat" class="stat"><div><b>–</b>koas</div><div><b>–</b>perlu koreksi</div><div><b>–</b>siap ujian</div></div>
      <div id="soro"></div>
      <div id="lapcard"></div>
      <div id="pjcard"></div>
      <div id="aksi">${S.gid ? SK(1) : ""}</div>
      <div id="saran"></div>
      <div id="colek"></div>
      <div id="lbcard" class="lbcard">${S.gid ? SK(2) : ""}</div>
      <div class="sec">${dpk ? "Bimbingan" : "Administrasi stase"}</div>
      <div class="grid">${dpk
        ? tile("bimbingan", "🛡️", "Koas Bimbingan (Guild)", "bmBadge") + tile("monitor", "📝", "Tugas Bimbingan Saya", "notifBadge") + tile("monitor/saya", "🎓", "Koas Ujian Saya") + tile("nilai", "📊", "Rekap Progres") + tile("evaluasi", "🗳️", "Evaluasi Stase") + (/Herry Cahya/i.test(S.nama || "") ? tile("preopkode", "📅", "Jadwal OK → Koas") : "") + tile("analisis", "📈", "Analisis Kuis") + tile("leaderboard/level", "🏅", "Peringkat & Level") + tile("kuliah", "🎓", "Kuliah") + tile("pembagian", "⚔️", "Quest Party (Tugas Ilmiah Koas)") + tile("guilds", "🏰", "Peringkat Guild") + tile("pengumuman", "📢", "Pengumuman") + tile("gelombang", "🗓️", "Gelombang") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2")
        : tile("gelombang", "🗓️", "Gelombang") + tile("pembagian", "⚔️", "Quest Party (Tugas Ilmiah Koas)") + tile("kuliah", "🎓", "Kuliah") + tile("monitor", "📋", "Status Upload", "notifBadge") + tile("nilai", "📊", "Rekap Progres") + tile("analisis", "📈", "Analisis Kuis") + tile("pengumuman", "📢", "Pengumuman") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2") + tile("leaderboard/level", "🏅", "Peringkat & Level") + tile("guilds", "🏰", "Peringkat Guild")}</div>`, false);
      refreshNotif();
      if (S.gid) live("dashboardStaff", { gelombangId: S.gid }, async d => {
        CACHE.dash = d; try { lapCard(); } catch (e) {}
        const pres = d.server ? d.presentasi : undefined;
        const perlu = d.tugas.filter(t => t.status === "Terupload" && JENIS.find(j => j.id === t.jenis) && latest(d.tugas, t.nim, t.jenis) === t).length;
        const siap = d.koas.filter(k => syaratUjian(d.tugas, d.pembagian, k.nim, pres).siap).length;
        const el = $("#sstat"); if (el) el.innerHTML = `<div onclick="go('monitor')"><b>${d.koas.length}</b>koas</div><div onclick="go('monitor')"><b class="${perlu ? "warn" : ""}">${perlu}</b>perlu koreksi</div><div onclick="go('nilai')"><b>${siap}</b>siap ujian</div>`;
        const ak = $("#aksi"); if (ak) ak.innerHTML = isDpk() ? perluTindakan(d) : ceklisAdmin(d, gl.find(g => g.id === S.gid));
        soroStaf(d);
        pjRingkas(d.pembagian);
        lbCard(S.gid, d.lb); colekCard(d); saranBintang(d); bimbinganBadge(d); if (!turMulai.st) { turMulai.st = 1; setTimeout(() => turMulai("staf"), 2500); } if (d.lb) CACHE.lbData = CACHE.lbData || d.lb;
      });
    };
    if (gl.length) gambar();
    try { const baru = await api("allGelombang"); dcSet("allGelombang", { gelombangId: "_" }, baru); store.set("gelList", baru); const beda = JSON.stringify(baru) !== JSON.stringify(gl); gl = baru; if (beda || !$("#sstat")) gambar(); } catch (e) { if (!gl.length) { gambar(); toast(e.message, true); } }
  }
};
// Sorotan & pengingat untuk dokter/admin (7 hari terakhir)
// v1.41: notifikasi HP sorotan juga dicek tiap menit (refreshNotif), tidak hanya saat Beranda dibuka
function soroNotif(d) {
  if (!d || !d.sorotan || !S.gid) return;
  const key = "soStaf_" + S.role + "_" + (S.nama || "") + "_" + S.gid, lihat = store.get(key, null); if (lihat === null) return;
  const baru = d.sorotan.filter(s => Date.now() - new Date(s.waktu) < 7 * 864e5 && !lihat.includes(s.id));
  const sdh = store.get(key + "_n", []), blmNotif = baru.filter(s => !sdh.includes(s.id));
  if (blmNotif.length) {
    store.set(key + "_n", [...sdh, ...blmNotif.map(s => s.id)].slice(-200));
    const sorot = blmNotif.filter(s => s.jenis === "sorot"), aksi = blmNotif.filter(s => s.jenis !== "sorot");
    const kirim = [...aksi, ...sorot.slice(0, 1)].map(s => s.ic + " " + s.pesan);
    if (sorot.length > 1) kirim[kirim.length - 1] += ` (+${sorot.length - 1} lainnya)`;
    const judul = "Koas Anestesi — " + (aksi.length ? "perlu perhatian" : "sorotan");
    if (NATIVE) NATIVE.notify(judul, kirim.join("\n"));
    else if ("Notification" in window && Notification.permission === "granted") navigator.serviceWorker?.ready.then(r => r.showNotification(judul, { body: kirim.join("\n"), icon: "icon-192.png", tag: "sorotan" })).catch(() => {});
  }
}
function soroStaf(d) {
  if (!d.sorotan) return;
  const key = "soStaf_" + S.role + "_" + (S.nama || "") + "_" + S.gid, lihat = store.get(key, null), list = d.sorotan.filter(s => Date.now() - new Date(s.waktu) < 7 * 864e5);
  if (lihat === null) { store.set(key, list.map(s => s.id)); }
  soroNotif(d);
  const el = $("#soro"); if (!el) return;
  const baru = lihat ? list.filter(s => !lihat.includes(s.id)) : [];
  if (!list.length) { el.innerHTML = ""; return; }
  el.innerHTML = `<div class="card soro"><div class="lbh"><b>✨ Sorotan & pengingat</b>${baru.length ? `<button class="lnk" onclick="store.set('${key}', ${JSON.stringify(list.map(s => s.id)).replace(/"/g, "&quot;")});soroStaf(CACHE.dash)">Tandai dibaca</button>` : ""}</div>
  ${list.slice(0, 5).map(s => `<div class="sorow ${baru.includes(s) ? "baru" : ""}"><span class="ic">${s.ic}</span><div><div>${esc(s.pesan)}</div><span class="small muted">${jam(s.waktu)}</span></div>${s.jenis === "sorot" && /sempurna/.test(s.pesan) ? `<button class="tpk" onclick="go('leaderboard')">👏</button>` : ""}</div>`).join("")}</div>`;
}
// DPK: kotak "Perlu tindakan"
function perluTindakan(d) {
  const saya = S.nama, pres = d.server ? d.presentasi : [];
  const bimb = (nim, kat) => pembimbingTugas(d.pembagian, nim, kat).includes(saya);
  const koreksi = [], ajuan = [];
  d.koas.forEach(k => KATEGORI.forEach(kat => {
    if (!bimb(k.nim, kat.id)) return;
    JENIS.filter(j => j.kat === kat.id).forEach(j => { const t = latest(d.tugas, k.nim, j.id);   // v1.50.1: slide juga dicek
      if (t && t.status === "Terupload" && !koreksi.some(x => x.t.id === t.id)) koreksi.push({ k, kat, t, j }); });
    const p = presOf(pres, k.nim, kat.id);
    if (p && p.status === "Diajukan" && !ajuan.some(x => x.p.id === p.id)) ajuan.push({ k, kat, p });
  }));
  const siap = d.koas.filter(k => k.dpk === saya && syaratUjian(d.tugas, d.pembagian, k.nim, d.server ? d.presentasi : undefined).siap);
  const item = (ic, t, s, on) => `<button class="row" onclick="${on}"><span class="ic">${ic}</span><div><b>${t}</b><span class="small muted">${s}</span></div><span class="go">›</span></button>`;
  // v1.33: dokter penanggung jawab quest → tugas membagi koas & judul sampai semua koas punya Party
  const pjSaya = KATEGORI.filter(k => (d.pembagian || []).some(x => x.jenis === k.bagi && x.pembimbing === saya && !String(x.nim || "").trim() && !String(x.topik || "").trim()))
    .map(k => ({ k, belum: d.koas.filter(ko => !(d.pembagian || []).some(b => b.jenis === k.bagi && splitNims(b.nim).some(m => sameNim(m, ko.nim)))).length })).filter(x => x.belum > 0);
  const pjMat = (d.pembagian || []).some(x => x.jenis === "Materi" && x.pembimbing === saya) && !(d.kuliah || []).some(k => k.dokter === saya);
  const L = [
    ...(pjMat ? [item("🎓", "Catat kuliah materi", "Anda pengisi Materi / Kuliah gelombang ini · belum ada kuliah tercatat", `go('kuliah')`)] : []),
    ...pjSaya.map(x => item(x.k.ic, `Bagi koas & judul ${x.k.quest}`, `${x.k.asli} · ${x.belum} koas belum punya Party`, `go('pembagian')`)),
    ...koreksi.map(x => item(x.j.koreksi ? "✏️" : "🖥️", `${x.j.koreksi ? "Koreksi makalah" : "Cek slide"} ${x.kat.nama}`, esc(x.k.nama) + " · v" + x.t.versi, `go('monitor')`)),
    ...ajuan.map(x => item("🎤", `Pengajuan presentasi ${x.kat.nama}`, esc(x.p.nama || x.k.nama) + " · " + jam(x.p.waktu), `go('monitor')`)),
    ...siap.map(k => item("🎓", "Siap ujian lisan", esc(k.nama), `go('monitor/saya')`))
  ];
  return `<div class="card aksi"><div class="lbh"><b>⚡ Perlu tindakan</b>${L.length ? `<span class="bdg amber">${L.length}</span>` : ""}</div>${L.length ? L.slice(0, 6).join("") + (L.length > 6 ? `<p class="small muted">+${L.length - 6} lainnya di Tugas Bimbingan Saya</p>` : "") : `<p class="small muted" style="margin:6px 0 0">Tidak ada yang menunggu Anda saat ini 👍</p>`}</div>`;
}
// Admin: ceklis gelombang + pengingat WA
function ceklisAdmin(d, g) {
  const n = d.koas.length, pres = d.server ? d.presentasi : undefined;
  const dpk = d.koas.filter(k => k.dpk).length, bagi = d.koas.filter(k => d.pembagian.some(x => splitNims(x.nim).some(m => sameNim(m, k.nim)))).length;
  const materi = d.pembagian.filter(x => x.jenis === "Materi").length, siap = d.koas.filter(k => syaratUjian(d.tugas, d.pembagian, k.nim, pres).siap).length;
  const ck = (ok, t, s, r) => `<button class="row" onclick="go('${r}')"><span class="ic">${ok ? "✅" : "⬜"}</span><div><b>${t}</b><span class="small muted">${s}</span></div><span class="go">›</span></button>`;
  return `<div class="card aksi"><div class="lbh"><b>📋 Ceklis gelombang</b>${g ? `<span class="small muted">${esc(g.nama.replace("Gelombang ", ""))}</span>` : ""}</div>
  ${ck(n > 0, "Koas terdaftar", n + " koas sudah masuk aplikasi", "monitor")}
  ${ck(n && dpk === n, "Koas memilih DPK", dpk + "/" + n + " koas", "nilai")}
  ${ck(n && bagi === n && materi > 0, "Pembagian tugas", bagi + "/" + n + " koas · " + materi + " dokter materi", "pembagian")}
  ${ck(n && siap === n, "Siap ujian lisan", siap + "/" + n + " koas", "nilai")}
  <button class="btn ghost" onclick="pengingatWA()">💬 Buat pesan pengingat untuk grup WA</button></div>`;
}
function pengingatWA() {
  const d = CACHE.dash; if (!d) return;
  const pres = d.server ? d.presentasi : undefined, nm = k => "• " + k.nama;
  const blmDpk = d.koas.filter(k => !k.dpk), lb = d.lb || { harian: [] };
  const blmKuis = d.koas.filter(k => !lb.harian.some(x => sameNim(x.nim, k.nim)));
  const revisi = [], blmUp = [];
  d.koas.forEach(k => syaratUjian(d.tugas, d.pembagian, k.nim, pres).list.forEach(x => {
    if (x.ket === "makalah revisi") revisi.push(`• ${k.nama} — ${x.k.nama}`);
    if (/belum upload/.test(x.ket)) blmUp.push(`• ${k.nama} — ${x.k.nama} (${x.ket.replace(" belum upload", "")})`);
  }));
  const bag = [];
  if (blmDpk.length) bag.push("🎓 *Belum memilih DPK:*\n" + blmDpk.map(nm).join("\n"));
  if (revisi.length) bag.push("✏️ *Makalah perlu revisi:*\n" + revisi.join("\n"));
  if (blmUp.length) bag.push("📤 *Belum upload:*\n" + blmUp.join("\n"));
  if (blmKuis.length) bag.push("🏆 *Belum kuis hari ini:*\n" + blmKuis.map(nm).join("\n"));
  const teks = bag.length ? `Assalamu'alaikum adik-adik koas 🙏\nPengingat dari aplikasi *Koas Anestesi*:\n\n${bag.join("\n\n")}\n\nSilakan dicek di aplikasi ya. Terima kasih 🙏` : "Semua koas sudah lengkap untuk saat ini 👍";
  modal(`<h3>💬 Pesan pengingat</h3><p class="small muted">Salin lalu tempel di grup WA koas.</p><textarea id="wat" rows="12">${esc(teks)}</textarea>
  <div class="two"><button class="btn ghost" onclick="salinWA()">📋 Salin</button><a class="btn" href="https://wa.me/?text=${encodeURIComponent(teks)}" target="_blank" rel="noopener">Buka WhatsApp</a></div><button class="btn ghost" onclick="closeModal()">Tutup</button>`);
}
async function salinWA() { const t = $("#wat"); try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand("copy"); } toast("Teks disalin ✓"); }

// ---------------- AKUN ----------------
ROUTES.akun = () => {
  const t = store.get("tema", "auto"), koas = S.role === "koas";
  const perluIzin = NATIVE ? !NATIVE.notifEnabled() : ("Notification" in window && Notification.permission !== "granted");
  shell("Akun", `<div class="card prof">${avatar(koas || isDpk() ? S.nama : "Admin Sekretariat", 56, koas ? S.nim : undefined)}<div><b>${esc(koas ? S.nama : (isDpk() ? S.nama : "Admin / Sekretariat"))}</b>
    <span class="small muted">${koas ? "Koas · NIM " + esc(S.nim) + "<br>" + esc(S.gelombang.nama) : isDpk() ? "Dokter Pembimbing Klinik" : "Admin / Sekretariat"}</span></div></div>
  ${koas ? `<button class="row" onclick="go('ach')"><span class="ic">🏅</span><div><b>Achievement Saya</b><span class="small muted">Koleksi lencana — ada yang rahasia</span></div><span class="go">›</span></button><button class="row" onclick="etalase()"><span class="ic">✨</span><div><b>Etalase & bingkai</b><span class="small muted">Pajang lencana, gelar, dan bingkai avatar</span></div><span class="go">›</span></button><button class="row" onclick="go('home');setTimeout(()=>turMulai('koas',1),1800)"><span class="ic">🧭</span><div><b>Ulangi tur fitur</b><span class="small muted">Kenalan lagi dengan fitur-fitur aplikasi</span></div><span class="go">›</span></button><button class="row" onclick="go('album')"><span class="ic">📜</span><div><b>Album koleksi</b><span class="small muted">Kartu Legenda Anestesi & Clinical Pearl</span></div><span class="go">›</span></button>` : ""}
  ${koas ? `<button class="row" onclick="pilihAvatar()"><span class="ic">🧑‍⚕️</span><div><b>Avatar Saya</b><span class="small muted">Pilih karakter yang tampil di peringkat & battle</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('profil')"><span class="ic">👤</span><div><b>Profil Saya</b><span class="small muted">Perbaiki nama / NIM</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('dpk')"><span class="ic">👨‍⚕️</span><div><b>DPK Saya</b><span class="small muted">${esc(S.dpk || "Belum dipilih")}</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('ringkasan')"><span class="ic">🧾</span><div><b>Ringkasan Stase</b><span class="small muted">Tugas, pencapaian, kuis, flashcard</span></div><span class="go">›</span></button>`
  : `<button class="row" onclick="go('gantipw')"><span class="ic">🔑</span><div><b>Ganti Password</b></div><span class="go">›</span></button>`}
  <button class="row" onclick="go('leaderboard')"><span class="ic">🏆</span><div><b>Leaderboard Kuis</b></div><span class="go">›</span></button>
  <button class="row" onclick="go(${koas ? "'rapor'" : "'raporkel'"})"><span class="ic">📄</span><div><b>${koas ? "Rapor Stase Saya" : "Rapor Koas & Kelompok"}</b><span class="small muted">${koas ? "Ringkasan kerajinan, penguasaan materi, dan capaianmu" : "Rapor otomatis per koas dan per gelombang"}</span></div><span class="go">›</span></button>
  ${!koas && store.get("kinerja_" + (S.nama || S.role), false) ? `<button class="row" onclick="go('kinerja')"><span class="ic">📊</span><div><b>Kinerja DPK</b><span class="small muted">Khusus KaSMF dan admin</span></div><span class="go">›</span></button>` : ""}
  <button class="row" onclick="go('bossinfo')"><span class="ic">⚔️</span><div><b>Boss Mingguan</b><span class="small muted">${koas ? "Jadwal boss & riwayat pertarunganmu" : "Jadwal boss, siapa yang menang, dan pratinjau"}</span></div><span class="go">›</span></button>
  <div class="card"><b>Tampilan</b><div class="seg">${[["auto", "Otomatis"], ["light", "☀️ Terang"], ["dark", "🌙 Gelap"]].map(([v, l]) => `<button class="${t === v ? "on" : ""}" onclick="store.set('tema','${v}');applyTheme();render()">${l}</button>`).join("")}</div></div>
  ${perluIzin ? `<button class="row" onclick="aktifkanPengingat()"><span class="ic">🔔</span><div><b>Aktifkan notifikasi</b><span class="small muted">Info revisi, pengumuman & pengingat</span></div><span class="go">›</span></button>` : ""}
  <button class="btn out" onclick="logout()">Keluar dari akun</button>
  <p class="small muted center">Koas Anestesi RSUD H. Moh. Ruslan · versi ${APP_VERSION}${NATIVE && NATIVE.appVersion ? " · APK " + esc(NATIVE.appVersion()) : ""}</p>`, false);
};

function pilihAvatar() {
  const now = String(S.avatar || "");
  modal(`<h3>🧑‍⚕️ Pilih avatar</h3><p class="small muted">Avatar tampil di peringkat, battle, dan profil — terlihat oleh teman & dokter.</p>
  <div class="avgrid">${Array.from({ length: 12 }, (_, i) => `<button class="${now === String(i + 1) ? "on" : ""}" onclick="simpanAvatar(${i + 1})"><img src="av${i + 1}.webp" alt="Avatar ${i + 1}"></button>`).join("")}
  <button class="${now ? "" : "on"} ini" onclick="simpanAvatar(0)">${avatar(S.nama, 64)}<small>Inisial</small></button></div>
  <button class="btn ghost" onclick="closeModal()">Batal</button>`);
}
async function simpanAvatar(i) {
  await run(() => api("setAvatar", { avatar: i }));
  S.avatar = i ? String(i) : ""; store.set("sesi", S); AVMAP[normNim(S.nim)] = S.avatar; store.set("avmap", AVMAP); dcClear();
  closeModal(); toast("Avatar disimpan ✓"); render();
}
// ---------------- ANALISIS KUIS (DPK & admin) ----------------
ROUTES.analisis = async () => {
  shell("Analisis Kuis", `<div id="an">${SK(3)}</div>`);
  await live("dashboardStaff", { gelombangId: S.gid }, d => drawAnalisis(d));
};
function drawAnalisis(d) {
  if (!$("#an")) return;
  const rows = (d.kuis || []).flatMap(k => { try { return JSON.parse(k.detail || "[]").map(x => ({ ...x, nim: k.nim })); } catch { return []; } });
  if (!rows.length) { $("#an").innerHTML = `<div class="card center"><div style="font-size:40px">📈</div><p>Belum ada data kuis yang bisa dianalisis untuk gelombang ini.</p><p class="small muted">Data muncul setelah koas mengerjakan kuis harian.</p></div>`; return; }
  const topik = {}; rows.forEach(r => { const t = topik[r.k] = topik[r.k] || { n: 0, b: 0 }; t.n++; t.b += r.b; });
  const tl = Object.entries(topik).map(([k, v]) => ({ k, n: v.n, p: v.b / v.n })).sort((x, y) => x.p - y.p);
  const soal = {}; rows.forEach(r => { const s = soal[r.s] = soal[r.s] || { n: 0, b: 0, k: r.k }; s.n++; s.b += r.b; });
  const sulit = Object.entries(soal).map(([s, v]) => ({ s, k: v.k, n: v.n, p: v.b / v.n })).filter(x => x.n >= 2).sort((x, y) => x.p - y.p).slice(0, 6);
  const total = rows.reduce((a, r) => a + r.b, 0) / rows.length, peserta = new Set((d.kuis || []).map(k => normNim(k.nim))).size;
  const warna = p => p < .5 ? "var(--red)" : p < .75 ? "var(--amb)" : "var(--grn)";
  $("#an").innerHTML = `<div class="stat"><div><b>${Math.round(total * 100)}%</b>rata-rata benar</div><div><b>${(d.kuis || []).length}</b>kuis dikerjakan</div><div><b>${peserta}/${d.koas.length}</b>koas ikut</div></div>
  <div class="card"><b>Penguasaan per topik</b><p class="small muted">Diurutkan dari yang paling lemah — bahan bimbingan.</p>
  ${tl.map(t => `<div class="bar"><div class="bl"><span>${esc(t.k)}</span><b style="color:${warna(t.p)}">${Math.round(t.p * 100)}%</b></div><div class="bt"><div style="width:${Math.round(t.p * 100)}%;background:${warna(t.p)}"></div></div><small class="muted">${t.n} jawaban</small></div>`).join("")}</div>
  ${(() => { const kl = {}; (d.kuis || []).forEach(k => { let n = 0; try { n = JSON.parse(k.detail || "[]").filter(x => x.x).length; } catch {} if (n) { const e = kl[normNim(k.nim)] = kl[normNim(k.nim)] || { nama: k.nama, n: 0, hari: 0 }; e.n += n; e.hari++; } });
    const l = Object.values(kl).sort((a, b) => b.n - a.n);
    return l.length ? `<div class="card"><b>🚫 Keluar aplikasi saat kuis</b><p class="small muted">Soal yang gugur karena koas meninggalkan aplikasi (kemungkinan mencari jawaban).</p>${l.map(x => `<div class="sulit"><div>${esc(x.nama)}</div><span class="small muted">${x.n} soal gugur dalam ${x.hari} hari kuis</span></div>`).join("")}</div>` : ""; })()}
  ${sulit.length ? `<div class="card"><b>Soal paling sering salah</b>${sulit.map(x => `<div class="sulit"><div>${esc(x.s)}</div><span class="small muted">${esc(x.k)} · benar ${Math.round(x.p * 100)}% dari ${x.n} jawaban</span></div>`).join("")}</div>` : ""}`;
};
function isTrue(v) { return v === true || v === "TRUE" || v === "true"; }
function tile(r, ic, t, badgeId) { return `<button class="tile" onclick="go('${r}')"><span class="ic">${ic}</span><span>${t}</span>${badgeId ? `<i class="nb" id="${badgeId}"></i>` : ""}</button>`; }
function tileSoon(ic, t) { return `<button class="tile soon" onclick="toast('Fitur ini menyusul di tahap 2')"><span class="ic">${ic}</span><span>${t}</span><em>segera</em></button>`; }

// ---------------- REFERENSI ----------------
function acc(list, open = -1) {
  return list.map((x, i) => `<details class="acc" ${i === open ? "open" : ""}><summary>${esc(x.judul)}${x.tag ? `<span class="tag">${esc(x.tag)}</span>` : ""}</summary><div class="ct">${x.isi}</div></details>`).join("");
}
ROUTES.airway = () => shell("Pemeriksaan Airway", `<p class="lead">Prediksi airway sulit — hafalkan akronimnya.</p>${acc(AIRWAY, 0)}`);
ROUTES.survey = () => shell("Survey IGD", acc(SURVEY, 0));
ROUTES.checklist = () => shell("Checklist", acc(CHECKLIST, 0));
ROUTES.emergency = (f) => {
  const tags = ["Semua", ...new Set(EMERGENCY.map(e => e.tag))];
  if (!tags.includes(f)) f = "Semua";
  const list = f === "Semua" ? EMERGENCY : EMERGENCY.filter(e => e.tag === f);
  shell("Bagan Emergency", `<div class="chips">${tags.map(t => `<button class="${t === f ? "on" : ""}" onclick="go('emergency/${t}')">${t}</button>`).join("")}</div>${acc(list)}
  <p class="muted small">Konten mengacu pada panduan AHA, SSC, ATLS, dan konsensus terkait. Selalu ikuti protokol RS.</p>`);
};
ROUTES.dosis = () => {
  const kats = [...new Set(DOSIS.map(d => d[0]))];
  shell("Dosis Obat", `<input id="q" placeholder="🔍 Cari obat / indikasi…" oninput="filterDosis()">
  <div class="chips" id="kc"><button class="on" data-k="">Semua</button>${kats.map(k => `<button data-k="${esc(k)}">${esc(k)}</button>`).join("")}</div>
  <div id="dl"></div><p class="muted small">Dosis dewasa kecuali disebut. Hafalkan — tidak ada kalkulator 😉</p>`);
  $("#kc").onclick = e => { if (e.target.dataset.k === undefined) return; $("#kc").querySelectorAll("button").forEach(b => b.classList.remove("on")); e.target.classList.add("on"); filterDosis(); };
  filterDosis();
};
function filterDosis() {
  const q = $("#q").value.toLowerCase(), k = $("#kc .on").dataset.k;
  const list = DOSIS.filter(d => (!k || d[0] === k) && (!q || d.join(" ").toLowerCase().includes(q)));
  let html = "", last = "";
  list.forEach(d => { if (d[0] !== last) { html += `<div class="sec">${esc(d[0])}</div>`; last = d[0]; } html += `<div class="drug"><div><b>${esc(d[1])}</b><span>${esc(d[2])}</span></div><div class="dz">${esc(d[3])}</div></div>`; });
  $("#dl").innerHTML = html || `<p class="muted">Tidak ditemukan.</p>`;
}

// ---------------- FLASHCARD (Leitner) ----------------
const INTERVAL = [0, 1, 3, 7, 14, 30]; // hari per kotak 1..5
const fcKey = () => "fc_" + (S.nim || S.role);
function fcState() { return store.get(fcKey(), {}); }
function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
let FC = null;
ROUTES.flash = (kat) => {
  const st = fcState();
  const kats = [...new Set(DOSIS.map(d => d[0]))];
  if (!kats.includes(kat)) kat = "";
  const pool = DOSIS.map((d, i) => ({ i, d })).filter(x => !kat || x.d[0] === kat);
  const due = pool.filter(x => !st[x.i] || st[x.i].due <= today());
  const hafal = pool.filter(x => st[x.i] && st[x.i].box >= 4).length;
  FC = { queue: due.sort(() => Math.random() - .5).slice(0, 20), done: 0, kat };
  shell("Flashcard Dosis", `<div class="chips">${["", ...kats].map(k => `<button class="${k === kat ? "on" : ""}" onclick="go('flash/${k}')">${k || "Semua"}</button>`).join("")}</div>
  <div class="prog"><div style="width:${pool.length ? hafal / pool.length * 100 : 0}%"></div></div>
  <p class="small muted">${hafal}/${pool.length} kartu sudah hafal · ${FC.queue.length} kartu untuk hari ini</p>
  <div id="fc"></div>`);
  showCard();
};
function fcPilihan(c) {
  const d = c.d, mirip = DOSIS.filter(x => x[0] === d[0] && x[3] !== d[3]), lain = DOSIS.filter(x => x[0] !== d[0] && x[3] !== d[3]);
  const acak = a => a.slice().sort(() => Math.random() - .5), salah = [];
  [...acak(mirip), ...acak(lain)].forEach(x => { if (salah.length < 3 && !salah.includes(x[3])) salah.push(x[3]); });
  return acak([d[3], ...salah]);
}
function showCard() {
  const el = $("#fc");
  if (!FC.queue.length) { tandaiSelesai("flash"); syncXP(); el.innerHTML = `<div class="card center"><div style="font-size:48px">🎉</div><h3>Selesai untuk hari ini!</h3><p class="muted">${FC.done} kartu dijawab benar. Kartu yang salah akan muncul lagi besok.</p></div>`; return; }
  const c = FC.queue[0], d = c.d; c.opsi = c.opsi || fcPilihan(c);
  el.innerHTML = `<div class="card fcq"><div class="kat">${esc(d[0])}</div><div class="ob">${esc(d[1])}</div><div class="ind">${esc(d[2])}</div><div class="hint">Pilih dosis yang benar</div></div>
  <div id="fco">${c.opsi.map((o, j) => `<button class="opt fopt" onclick="fcJawab(${j})"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("")}</div>
  <p class="small muted center">Sisa ${FC.queue.length} kartu${c.ulang ? " · kartu ulangan" : ""}</p>`;
}
function fcJawab(j) {
  const c = FC.queue[0]; if (!c || c.dijawab) return; c.dijawab = 1;
  const benar = c.opsi[j] === c.d[3], st = fcState(), cur = st[c.i] || { box: 1 };
  $("#fco").querySelectorAll("button").forEach((b, k) => { b.disabled = true; if (c.opsi[k] === c.d[3]) b.classList.add("ok"); else if (k === j) b.classList.add("no"); });
  if (benar) {
    if (!c.ulang) { cur.box = Math.min(5, cur.box + 1); cur.due = today() + INTERVAL[cur.box] * 864e5; store.set(fcbKey(), store.get(fcbKey(), 0) + 1); FC.done++; }
    st[c.i] = cur; store.set(fcKey(), st); FC.queue.shift();
    setTimeout(showCard, 700);
  } else {
    cur.box = 1; cur.due = today() + 864e5; st[c.i] = cur; store.set(fcKey(), st);
    FC.queue.shift(); FC.queue.push({ i: c.i, d: c.d, ulang: 1 });
    $("#fco").insertAdjacentHTML("afterend", `<div class="kexp no" style="margin-top:8px">Jawaban: <b>${esc(c.d[3])}</b></div><button class="btn" style="margin-top:8px" onclick="showCard()">Lanjut</button>`);
  }
}

// ---------------- KUIS HARIAN & LEADERBOARD ----------------
function seeded(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Bank soal per tanggal: sebelum 12 Des 2026 hanya 207 soal lama (agar kuis/battle/boss lama tetap sama)
// Versi bank soal per tanggal: <12 Des 207 soal, 12–16 Des 477 soal, mulai 17 Des seluruh bank (v1.40).
// Kuis/battle/boss bertanggal lama tetap memakai bank pada masanya agar konsisten.
const BANK_V140_MULAI = "2026-12-17";
function bankN(tg) { tg = String(tg || ""); return tg < KISI_SEMUA_MULAI ? SOAL_DASAR_N : tg < BANK_V140_MULAI ? SOAL_N_1216 : SOAL.length; }
function permBank(gid, nim, n) {
  const rnd = seeded(gid + "|" + normNim(nim) + "|bank"), idx = []; for (let i = 0; i < n; i++) idx.push(i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}
const hariKe = tg => Math.floor((new Date(tg) - new Date("2026-01-01")) / 864e5);
const tglKe = h => new Date(Date.UTC(2026, 0, 1) + h * 864e5).toISOString().slice(0, 10);
// Urutan 10 soal hari tg. Sejak v1.38: soal yang belum pernah dikerjakan koas ini didahulukan (tidak berulang sampai bank habis).
// v1.40: disimulasikan hari demi hari, sehingga bank yang bertambah tidak mengulang soal yang sudah keluar.
function urutBank(gid, nim, tg) {
  const n = bankN(tg), hari = hariKe(tg);
  if (n === SOAL_DASAR_N) { const idx = permBank(gid, nim, n), out = []; for (let k = 0; k < 10; k++) out.push(idx[(hari * 10 + k) % n]); return out; }
  const key = gid + "|" + normNim(nim), c = (urutBank.c = urutBank.c || {});
  if (c[key + "|" + tg]) return c[key + "|" + tg];
  // soal lama yang (mungkin) sudah keluar: simulasi pola lama sejak awal gelombang sampai 11 Des
  const lama = permBank(gid, nim, SOAL_DASAR_N), sudah = new Set();
  const m = /^G(\d{4})(\d{2})(\d{2})/.exec(String(gid || "")), h0 = m ? hariKe(`${m[1]}-${m[2]}-${m[3]}`) - 3 : hariKe(KISI_SEMUA_MULAI) - 7, h1 = hariKe(KISI_SEMUA_MULAI);
  for (let h = Math.max(h0, h1 - 40); h < h1; h++) for (let k = 0; k < 10; k++) sudah.add(lama[(h * 10 + k) % SOAL_DASAR_N]);
  const perms = {}; let out = [];
  for (let h = h1; h <= hari; h++) {
    const nh = bankN(tglKe(h)), p = perms[nh] || (perms[nh] = permBank(gid, nim, nh));
    let calon = p.filter(i => !sudah.has(i)); if (calon.length < 10) { sudah.clear(); calon = p; }
    out = calon.slice(0, 10); out.forEach(i => sudah.add(i)); c[key + "|" + tglKe(h)] = out;
  }
  return out;
}
function soalHariIni(gid, nim, tg = hariIni(), dpk = S && S.dpk) {   // tiap koas punya urutan bank sendiri → soal harian beda antar koas
  const hari = Math.floor((new Date(tg) - new Date("2026-01-01")) / 864e5);
  const soal = urutBank(gid, nim, tg).slice(0, 10).map(i => SOAL[i]);
  // Soal kisi-kisi ujian lisan diselipkan acak ±60% hari. Sejak 1.38: kisi-kisi semua DPK masuk kuis semua koas,
  // tapi hanya soal milik DPK-nya sendiri yang menjadi Bisikan Angel of Wisdom (g: 1).
  const pool = poolKisi(tg);
  if (pool && pool.length) {
    const r2 = seeded(gid + "|" + normNim(nim) + "|bisik|" + tg);
    if (r2() < 0.6) {
      const ro = seeded(gid + "|" + normNim(nim) + "|bisikurut"), ord = pool.map((_, i) => i);
      for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(ro() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
      const n = r2() < 0.3 ? 2 : 1;
      for (let k = 0; k < n; k++) { const gi = ord[(hari * 2 + k) % ord.length], x = pool[gi]; soal[9 - k] = x.m === false ? { ...x } : { ...x, g: 1, gi }; }
    }
  }
  return soal;
}
// Kumpulan bisikan yang sudah pernah muncul di kuis yang dikerjakan koas
// Soal Bisikan dikirim server (v20) hanya untuk koas bimbingan DPK terkait, disimpan di HP agar kuis tetap konsisten
function poolBisikan() { if (!S || S.role !== "koas") return null; const p = store.get("bisik_" + normNim(S.nim), null); return Array.isArray(p) && p.length ? p : null; }
// Mulai 12 Des 2026 (v1.38): kuis memakai kisi-kisi SEMUA DPK; m = milik DPK koas ini (→ bisikan). Hari sebelumnya tetap pola lama.
const KISI_SEMUA_MULAI = "2026-12-12";
function dpkKunciW(s) { return String(s || "").replace(/,.*$/, "").replace(/^\s*dr\.?\s*/i, "").replace(/^hj\.?\s*/i, "").replace(/\s+/g, " ").trim().toLowerCase(); }
function dpkCocokW(a, b) { const x = dpkKunciW(a), y = dpkKunciW(b); return !!x && !!y && (x === y || x.includes(y) || y.includes(x)); }
function poolKisi(tg) {
  if (!S || S.role !== "koas") return null;
  const semua = store.get("kisi_" + S.gelombangId, null);
  if (tg >= KISI_SEMUA_MULAI && Array.isArray(semua) && semua.length) return semua.map(x => ({ ...x, m: !!S.dpk && dpkCocokW(x.d, S.dpk) }));
  return poolBisikan();
}
function bisikanTerkumpul(dk) {
  const pool = poolBisikan(); if (!pool) return null;
  const dapat = new Map(), urut = q => { const i = pool.findIndex(x => x.q === q); return i < 0 ? 999 : i; };
  [...new Set((dk.kuis || []).map(k => String(k.tanggal).slice(0, 10)))].forEach(t => soalHariIni(S.gelombangId, S.nim, t).forEach(s => { if (s.g) dapat.set(s.q, s); }));
  return { pool, list: [...dapat.values()].sort((a, b) => urut(a.q) - urut(b.q)) };
}
function bisikanTampil(no) {
  const ov = document.createElement("div"); ov.className = "gov angel";
  ov.innerHTML = `<div class="rv-rays"></div><div class="ang-ic">👼</div><small class="rv-t1">SSSTTT… BISIKAN ANGEL OF WISDOM</small>
  <p class="ang-t">Soal nomor <b>${no.join(" dan ")}</b> tadi… kudengar <b>sering ditanyakan</b> oleh Guardian Guild-mu, <b>${esc(dpkDari(S.dpk))}</b>, saat ujian lisan.</p>
  <p class="ang-s">Pelajari pembahasannya baik-baik. Semua bisikan yang pernah kamu dapat tersimpan di <b>Kitab Bisikan</b> Markas Guild. Rahasiakan ya… 🤫</p>
  <button class="btn" onclick="govTutup()">🤫 Rahasia aman</button>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add("go"));
  try { navigator.vibrate && navigator.vibrate([40, 80, 40]); } catch {}
}
function kitabHtml(dk) {
  const b = bisikanTerkumpul(dk); if (!b) return "";
  return `<div class="card kitab"><div class="lbh"><b>👼 Kitab Bisikan</b><span class="bdg">${b.list.length}/${b.pool.length}</span></div>
  <p class="small muted" style="margin-top:0">Soal yang dibisikkan Angel of Wisdom: kabarnya sering ditanyakan Guardian-mu saat ujian lisan. Makin rajin kuis, makin banyak bisikan terkumpul.</p>
  ${b.list.length ? b.list.map((s, i) => `<details class="bsk"><summary>${i + 1}. ${esc(s.q)}</summary><div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div><div class="kexp ok" style="margin-top:6px">${esc(s.p)}</div></details>`).join("")
    : `<p class="small center">🔒 Belum ada bisikan. Kerjakan kuis harian — bisikan muncul secara acak.</p>`}</div>`;
}
const medal = i => ["🥇", "🥈", "🥉"][i] || `#${i + 1}`;
function fmtDetik(s) { s = Math.round(s); return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}d` : `${s}d`; }
function btnTepuk(x) {
  if (sameNim(x.nim, S.nim) && S.role === "koas") return x.tepuk ? `<span class="tpk me">👏 ${x.tepuk}</span>` : "";
  return `<button class="tpk ${x.ditepuk ? "on" : ""}" onclick="event.stopPropagation();tepuk('${esc(x.nim)}',this)" ${x.ditepuk ? "disabled" : ""}>👏${x.tepuk ? " " + x.tepuk : ""}</button>`;
}
async function tepuk(nim, el) {
  if (el) { el.classList.add("on", "pop"); el.disabled = true; }
  try { const lb = await api("tepuk", { ke: nim, gelombangId: isStaff() ? S.gid : S.gelombangId }); dcClear(); if ($("#lbl")) drawLb(lb, CACHE.lbTab); else lbCard(isStaff() ? S.gid : S.gelombangId, lb); }
  catch (e) { toast(e.message.includes("tidak dikenal") ? "Tepuk tangan aktif setelah server diperbarui" : e.message, true); }
}
async function lbCard(gid, lb) {
  const el = $("#lbcard"); if (!el) return;
  if (!lb) { try { lb = await api("leaderboard", { gelombangId: gid }); } catch (e) { el.innerHTML = ""; return; } }
  CACHE.lbData = lb;
  const me = S.role === "koas" ? lb.harian.findIndex(x => sameNim(x.nim, S.nim)) : -1;
  el.innerHTML = `<div class="lbh"><b>🏆 Juara Kuis Hari Ini</b><button class="lnk" onclick="go('leaderboard')">Lihat semua ›</button></div>
  ${lb.harian.length ? lb.harian.slice(0, 3).map((x, i) => `<div class="lbr ${sameNim(x.nim, S.nim) ? "me" : ""}" onclick="profilTeman('${esc(x.nim)}')"><span class="md">${medal(i)}</span>${avatar(x.nama, 28, x.nim)}<span class="nm">${esc(x.nama)} ${lb.level ? emblem(xpMap(lb)[normNim(x.nim)] || 0, 20) : ""}</span>${lb.mingguan ? btnTepuk(x) : ""}<span class="sk">${x.skor}</span></div>`).join("") : `<p class="small muted" style="margin:6px 0">Belum ada yang mengerjakan kuis hari ini.</p>`}
  ${S.role === "koas" ? (lb.sudah ? `<div class="small" style="margin-top:6px">Peringkatmu hari ini: <b>${medal(me)}</b> dari ${lb.harian.length}</div>` : `<button class="kzcta" onclick="go('kuis')"><img src="kuis.webp" alt=""><div><b>Kerjakan kuis hari ini</b><span>10 soal · 20 detik per soal</span></div><span class="go">›</span></button>`) : ""}
  ${lb.mingguan && lb.mingguan[0] ? `<div class="small" style="margin-top:8px">📅 Pemimpin minggu ini: <b>${esc(lb.mingguan[0].nama)}</b> (${lb.mingguan[0].skor} poin)</div>` : ""}
  ${lb.juaraMingguLalu ? `<div class="juara">👑 Juara minggu lalu: <b>${esc(lb.juaraMingguLalu.nama)}</b> · ${lb.juaraMingguLalu.skor} poin</div>` : ""}
  ${!lb.mingguan && lb.total[0] ? `<div class="small muted" style="margin-top:6px">Juara umum stase: <b>${esc(lb.total[0].nama)}</b> (${lb.total[0].skor} poin)</div>` : ""}`;
  return lb;
}
ROUTES.leaderboard = async (tab) => {
  if (!["harian", "mingguan", "total", "level"].includes(tab)) tab = "harian";
  CACHE.lbTab = tab;
  shell("Leaderboard Kuis", `<button class="hofbtn" onclick="go('hof')"><img src="hof.webp" alt="">Hall of Fame — juara tiap gelombang ›</button><div class="tabs">${[["harian", "Hari ini"], ["mingguan", "Minggu"], ["total", "Total"], ["level", "Level 🏅"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" onclick="goReplace('leaderboard/${k}')">${l}</button>`).join("")}</div><div id="lbl">${SK(3)}</div>`);
  await live("leaderboard", { gelombangId: isStaff() ? S.gid : S.gelombangId }, lb => drawLb(lb, tab));
};
function xpMap(lb) { const m = {}; (lb.level || []).forEach(x => m[normNim(x.nim)] = x.xp); return m; }
function drawLb(lb, tab) {
  const el = $("#lbl"); if (!el) return; CACHE.lbData = lb;
  const xm = xpMap(lb), emb = nim => lb.level ? emblem(xm[normNim(nim)] || 0, 22) : "";
  if (tab === "level") {
    if (!lb.level) { el.innerHTML = `<p class="muted">Peringkat level aktif setelah server diperbarui.</p>`; return; }
    el.innerHTML = `<p class="small muted">Level teman-teman satu gelombang. XP diperbarui saat masing-masing membuka aplikasi. <button class="lnk" onclick="infoLevel()">Lihat tingkatan ›</button></p>` + lb.level.map((x, i) => { const li = levelDari(x.xp); return `<div class="row lbrow ${sameNim(x.nim, S.nim) ? "me" : ""}" onclick="profilTeman('${esc(x.nim)}')"><span class="md">${medal(i)}</span>${emblem(x.xp, 46)}<div><b>${esc(x.nama)}</b>${gelarTeks(x, x.nim) ? `<span class="gelar kecil">${esc(gelarTeks(x, x.nim))}</span>` : ""}<span class="small muted">Lv ${li + 1} · ${LEVEL[li][2]}${bintangTeks(x.xp)} · ${LEVEL[li][3]}</span></div><span class="sk">${x.xp}<small> XP</small></span></div>`; }).join("");
    return;
  }
  const list = lb[tab] || [];
  const info = tab === "mingguan" ? `<p class="small muted">Senin–Minggu, diulang dari nol setiap Senin. Juaranya dapat mahkota 👑 minggu depan.</p>${lb.juaraMingguLalu ? `<div class="juara">👑 Juara minggu lalu: <b>${esc(lb.juaraMingguLalu.nama)}</b> · ${lb.juaraMingguLalu.skor} poin</div>` : ""}`
    : tab === "harian" && lb.mingguan ? `<p class="small muted">Beri 👏 untuk teman yang berprestasi hari ini.</p>` : "";
  el.innerHTML = (!lb.mingguan && tab === "mingguan") ? `<p class="muted">Juara mingguan aktif setelah server diperbarui.</p>` : info + (list.length ? list.map((x, i) => `<div class="row lbrow ${sameNim(x.nim, S.nim) ? "me" : ""}" onclick="profilTeman('${esc(x.nim)}')"><span class="md">${medal(i)}</span>${avatar(x.nama, 34, x.nim)}<div><b>${esc(x.nama)} ${emb(x.nim)}</b><span class="small muted">${tab === "harian" ? "waktu " + fmtDetik(x.detik) : x.hari + " hari kuis"}</span></div>${tab === "harian" && lb.mingguan ? btnTepuk(x) : ""}<span class="sk">${x.skor}</span></div>`).join("") : kosong("Belum ada data", tab === "harian" ? "Belum ada yang mengerjakan kuis hari ini." : ""));
}
let KZ = null;
const KZ_DETIK = 20;
const kzKey = () => "kz2_" + S.nim + "_" + hariIni();
function soalAcak() {                       // urutan soal & pilihan diacak per koas
  const rnd = seeded(normNim(S.nim) + "|" + hariIni());
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return acak(soalHariIni(S.gelombangId, S.nim)).map(s => { const ord = acak([0, 1, 2, 3]); return { ...s, o: ord.map(j => s.o[j]), a: ord.indexOf(s.a) }; });
}
ROUTES.kuis = async () => {
  if (S.role !== "koas") return go("leaderboard");
  shell("Kuis Harian", `<div id="kz">Memuat…</div>`);
  const lb = await run(() => api("leaderboard"));
  if (!$("#kz")) return;
  if (lb.sudah) { store.set(kzKey(), null); const r = lb.harian.findIndex(x => sameNim(x.nim, S.nim)); $("#kz").innerHTML = `<div class="card center"><img class="kzimg" src="kuis.webp" alt="" style="width:140px"><h3>Kuis hari ini sudah dikerjakan ✅</h3><p>Skor: <b>${lb.harian[r].skor}</b> · Peringkat <b>${medal(r)}</b></p><button class="btn" onclick="go('leaderboard')">Lihat leaderboard</button><p class="small muted">Kuis baru terbuka besok pukul 00.00.</p></div>`; return; }
  const simpan = store.get(kzKey(), null);
  KZ = { soal: soalAcak(), i: 0, benar: 0, mulai: Date.now(), jawab: [], keluar: [], timer: null };
  if (simpan) {                               // kuis sempat ditinggal/ditutup → lanjut, soal yang sedang dibuka gugur
    Object.assign(KZ, simpan, { soal: KZ.soal, timer: null });
    if (KZ.i < 10 && KZ.jawab[KZ.i] === undefined) { KZ.jawab[KZ.i] = -1; KZ.keluar[KZ.i] = 1; KZ.i++; }
    toast("Kuis dilanjutkan — soal yang ditinggal dianggap salah", true);
    return KZ.i >= 10 ? selesaiKuis() : soalKuis();
  }
  $("#kz").innerHTML = `<div class="card center"><img class="kzimg" src="kuis.webp" alt=""><h3>Kuis Harian · ${tgl(new Date())}</h3>
  <p class="muted">10 soal pilihan ganda, skor 10 per jawaban benar. Hanya bisa dikerjakan <b>sekali</b> per hari.</p>
  <div class="card" style="text-align:left;margin:10px 0"><b>Aturan</b><ul class="small" style="margin:6px 0 0;padding-left:18px">
  <li>⏱️ Tiap soal <b>${KZ_DETIK} detik</b> — waktu habis = salah</li>
  <li>🚫 Keluar dari aplikasi saat kuis = soal itu <b>gugur</b> (tercatat ke pembimbing)</li>
  <li>↩️ Tidak bisa kembali ke soal sebelumnya</li>
  <li>📖 Jawaban & pembahasan tampil setelah kuis selesai</li></ul></div>
  <button class="btn" onclick="KZ.mulai=Date.now();soalKuis()">Mulai</button></div>`;
};
function kzSimpan() { const { soal, timer, ...rest } = KZ; store.set(kzKey(), rest); }
function soalKuis() {
  const s = KZ.soal[KZ.i]; kzSimpan();
  $("#kz").innerHTML = `<div class="prog"><div style="width:${KZ.i * 10}%"></div></div>
  <div class="kzt"><span class="small muted">Soal ${KZ.i + 1} dari 10</span><b id="kzw">${KZ_DETIK}</b></div><div class="ktb"><div id="kzb"></div></div>
  <div class="card"><div class="kq">${esc(s.q)}</div>${s.o.map((o, j) => `<button class="opt" onclick="jawabKuis(${j})"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("")}</div>`;
  const akhir = Date.now() + KZ_DETIK * 1000, idx = KZ.i;
  clearInterval(KZ.timer);
  KZ.timer = setInterval(() => {
    if (!KZ || KZ.i !== idx || !$("#kzw")) return clearInterval(KZ && KZ.timer);
    const sisa = Math.max(0, (akhir - Date.now()) / 1000);
    $("#kzw").textContent = Math.ceil(sisa); $("#kzw").className = sisa <= 5 ? "hot" : "";
    $("#kzb").style.width = (sisa / KZ_DETIK * 100) + "%";
    if (sisa <= 0) { toast("⏱️ Waktu habis"); jawabKuis(-1); }
  }, 200);
}
function jawabKuis(j, gugur) {
  if (!KZ || KZ.jawab[KZ.i] !== undefined || KZ.i >= 10) return;
  clearInterval(KZ.timer);
  KZ.jawab[KZ.i] = j; if (gugur) KZ.keluar[KZ.i] = 1;
  if (j === KZ.soal[KZ.i].a) KZ.benar++;
  KZ.i++; kzSimpan();
  KZ.i < 10 ? soalKuis() : selesaiKuis();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden && KZ && KZ.timer && KZ.i < 10 && KZ.jawab[KZ.i] === undefined && $("#kzw")) {
    jawabKuis(-1, true);
    setTimeout(() => toast("🚫 Kamu keluar dari aplikasi — soal tadi gugur", true), 300);
  }
});
// Sinkron XP langsung setelah aktivitas (tidak menunggu koas kembali ke beranda)
function syncXP(jeda = 1500) {
  if (!S || S.role !== "koas") return; clearTimeout(syncXP.t);
  syncXP.t = setTimeout(async () => {
    try { dcClear(); const dk = await api("dashboardKoas", {}); if (!dk || !(dk.server >= 8)) return; PF_DK = dk;
      const xp = hitungXP(dk).xp; if (store.get("xpKirim_" + S.nim) !== xp) { await api("setXP", { xp }); store.set("xpKirim_" + S.nim, xp); } } catch (e) {}
  }, jeda);
}
async function selesaiKuis() {
  clearInterval(KZ.timer); KZ.timer = null;
  const detik = (Date.now() - KZ.mulai) / 1000, nKeluar = KZ.keluar.filter(Boolean).length;
  const detail = JSON.stringify(KZ.soal.map((s, i) => ({ k: s.k, s: s.q.slice(0, 90), b: KZ.jawab[i] === s.a ? 1 : 0, ...(KZ.keluar[i] ? { x: 1 } : {}) })));
  const lb = await run(() => api("submitKuis", { benar: KZ.benar, total: 10, detik: Math.round(detik), detail }));
  store.set(kzKey(), null); tandaiSelesai("kuis"); syncXP(); if (KZ.benar >= 8) setTimeout(konfeti, 300);
  const r = lb.harian.findIndex(x => sameNim(x.nim, S.nim));
  const bahas = KZ.soal.map((s, i) => { const j = KZ.jawab[i], ok = j === s.a;
    return `<div class="card rv ${ok ? "ok" : "no"}">${s.g ? `<div class="bisik-tag">👼 Bisikan Angel of Wisdom</div>` : ""}<div class="small muted">${i + 1}. ${ok ? "✅ Benar" : KZ.keluar[i] ? "🚫 Gugur (keluar aplikasi)" : j === -1 ? "⏱️ Waktu habis" : "❌ Salah"}</div><div class="kq">${esc(s.q)}</div>
    ${!ok && j >= 0 ? `<div class="small">Jawabanmu: <s>${esc(s.o[j])}</s></div>` : ""}<div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div><div class="kexp ok" style="margin-top:6px">${esc(s.p)}</div></div>`; }).join("");
  $("#kz").innerHTML = `<div class="card center"><div style="font-size:52px">${r < 3 ? medal(r) : "🎯"}</div><h3>Skor kamu ${KZ.benar * 10}</h3><p>${KZ.benar}/10 benar · ${fmtDetik(detik)}${nKeluar ? ` · <span style="color:var(--red)">${nKeluar}× keluar aplikasi</span>` : ""}</p><p>Peringkat hari ini: <b>${medal(r)}</b> dari ${lb.harian.length}</p><button class="btn" onclick="go('leaderboard')">Lihat leaderboard</button></div>
  <div class="sec">📖 Pembahasan</div>${bahas}<button class="btn ghost" onclick="go('home')">Kembali ke beranda</button>`;
  const bisik = KZ.soal.map((s, i) => s.g ? i + 1 : 0).filter(Boolean);
  if (bisik.length) setTimeout(() => setelahModal(() => bisikanTampil(bisik)), 1800);
  KZ = null;
}

// ---------------- XP & LEVEL ----------------
const LEVEL = [[0, "🐣", "Scrub Rookie", "Bronze"], [150, "🫁", "Airway Keeper", "Silver"], [400, "💧", "Fluid Alchemist", "Gold"], [750, "💉", "Induction Commander", "Platinum"], [1200, "🌬️", "Ventilator Tamer", "Diamond"], [1800, "🦁", "Shock Slayer", "Epic"], [2600, "🐉", "Anesthesia Legend", "Mythic"], [3600, "🌙", "Guardian of Sleep", "Mythic Honor"], [5000, "👑", "Lord of the Airway", "Mythic Glory"], [6800, "🔥", "Immortal Anesthesiologist", "Mythic Immortal"]];
// Di atas level tertinggi: bintang ★ tiap +300 XP
const BINTANG_XP = 300;
function bintangLv(xp) { const top = LEVEL[LEVEL.length - 1][0]; xp = Number(xp) || 0; return xp >= top ? Math.floor((xp - top) / BINTANG_XP) : 0; }
function bintangTeks(xp) { const b = bintangLv(xp); return b ? ` ★${b}` : ""; }
function lvKunci(i) { if (!S || S.role !== "koas" || !PF_DK) return false; try { return i > hitungXP(PF_DK).i; } catch (e) { return false; } }
function levelDari(xp) { let i = LEVEL.length - 1; while (xp < LEVEL[i][0]) i--; return i; }
function emblem(xp, sz = 24, i) { i = i ?? levelDari(Number(xp) || 0); return `<img class="emb" src="lv${i + 1}.webp" alt="${LEVEL[i][2]}" title="Lv ${i + 1} · ${LEVEL[i][2]} (${LEVEL[i][3]})" style="width:${sz}px;height:${sz}px">`; }
function streakTerpanjang(kuis) {
  const t = [...new Set([...(kuis || []).map(k => String(k.tanggal).slice(0, 10)), ...perisaiTgl(kuis)])].sort();
  let best = 0, cur = 0, prev = null;
  t.forEach(d => { const x = new Date(d + "T12:00:00"); cur = prev && (x - prev) / 864e5 === 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = x; });
  return best;
}
// ---------------- ACHIEVEMENT (21 lencana, permanen) ----------------
const RAR = { c: ["Common", "#cbd5e1", 10], r: ["Rare", "#60a5fa", 25], e: ["Epic", "#c084fc", 50], l: ["Legendary", "#fbbf24", 100], g: ["Guild", "#34d399", 0] };
// [id, nama, rarity, syarat, kalimat, petunjuk rahasia]
const ACH = [
  ["first", "First Blood", "c", "Selesaikan kuis harian pertamamu", "Langkah pertama seorang legenda dimulai di sini."],
  ["challenger", "Challenger", "c", "Selesaikan battle pertamamu", "Pedang terhunus. Arena battle menantimu."],
  ["onstage", "On Stage", "c", "Presentasi pertamamu ditandai selesai oleh dokter", "Panggung pertama sudah kamu taklukkan."],
  ["flawless", "Flawless", "r", "Raih skor 100 di kuis harian", "Sepuluh dari sepuluh. Sempurna tanpa cela."],
  ["lightning", "Lightning Reflex", "r", "Skor ≥ 80 dalam waktu kurang dari 2 menit", "Cepat dan tepat — refleks seorang anestesiolog."],
  ["honor", "Honor Code", "r", "Selesaikan 10 kuis tanpa sekali pun keluar aplikasi", "Jujur itu keren. Integritasmu tak ternilai."],
  ["comeback", "Comeback Kid", "r", "Skor kuis naik ≥ 30 poin dari kuis sebelumnya", "Jatuh, bangkit, dan melesat lebih tinggi."],
  ["crowd", "Crowd Favorite", "r", "Terima 10 tepuk tangan dari teman atau dokter", "Sepuluh tepuk tangan. Semua mengakui hebatmu."],
  ["team", "Team Spirit", "r", "Beri 20 tepuk tangan untuk teman", "Mengapresiasi teman adalah tanda pemimpin sejati."],
  ["unbreakable", "Unbreakable", "e", "Kerjakan kuis 7 hari berturut-turut", "Tujuh hari tanpa putus. Konsistensimu tak tergoyahkan."],
  ["hattrick", "Hat-Trick", "e", "Raih skor 100 sebanyak 3 kali", "Tiga kali sempurna. Ini bukan kebetulan."],
  ["unstoppable", "Unstoppable", "e", "Menang 5 battle berturut-turut", "Lima lawan, lima kemenangan. Tak ada yang bisa menghentikanmu."],
  ["giant", "Giant Slayer", "e", "Kalahkan teman yang levelnya lebih tinggi di battle", "Level bukan segalanya. Raksasa pun bisa tumbang."],
  ["formulary", "Walking Formulary", "e", "Jawab benar 100 kartu flashcard dosis", "Kamus obat berjalan telah lahir."],
  ["mission", "Mission Complete", "e", "Semua syarat ujian lisan lengkap", "Semua tugas tuntas. Ujian lisan, kamu siap!"],
  ["night", "Night Shift", "e", "Kerjakan kuis setelah jam 11 malam", "Saat yang lain tidur, kamu tetap belajar.", "Saat yang lain terlelap…"],
  ["early", "Early Bird", "e", "Kerjakan kuis sebelum jam 6 pagi", "Matahari belum terbit, semangatmu sudah menyala.", "Siapa cepat, dia dapat…"],
  ["king", "King of the Week", "l", "Jadi juara kuis mingguan", "Seminggu penuh, kamulah rajanya."],
  ["marathon", "Marathoner", "l", "Kerjakan kuis 21 hari selama stase", "Perjalanan panjang, langkah tak terhenti."],
  ["mythic", "Mythic Ascension", "l", "Capai Level 7 · Anesthesia Legend", "Dari koas baru menjadi mitos. Legenda telah bangkit."],
  ["favorite", "Doctor's Favorite", "e", "Dapatkan Bintang Dokter dari dokter anestesi", "Kerja kerasmu dilihat langsung oleh dokter."],
  ["historian", "Historian", "e", "Kumpulkan semua 20 Kartu Legenda Anestesi dari kotak misteri", "Sejarah anestesi kini ada di genggamanmu."],
  ["slayer", "Boss Slayer", "e", "Tumbangkan satu boss mingguan", "Monster pertama tumbang. Para boss mulai waspada."],
  ["annihilator", "Boss Annihilator", "l", "Tumbangkan semua boss di stasemu, termasuk Shock Leviathan", "Tak satu monster pun tersisa. Kegelapan tunduk padamu."],
  ["reaper", "Reaper Slayer", "l", "Tumbangkan FLATLINE bersama kelompokmu di Raid minggu terakhir", "Garis itu berdetak lagi karena kalian."],
  ["immortal", "Immortal", "l", "Jadi juara gelombang yang tercatat di Hall of Fame", "Namamu kini terukir abadi di Hall of Fame.", "Namamu, abadi selamanya…"],
  ["gfounded", "Guild Founded", "g", "Bergabung dengan Guild — pilih DPK sebagai Guardian", "Panji telah dikibarkan. Guild-mu resmi berdiri."],
  ["gmaster", "Guild Master", "g", "Terpilih sebagai Guild Master lewat voting anggota", "Mahkota ini bukan hadiah — ini kepercayaan."],
  ["gscroll", "First Scroll", "g", "Kirim Dragon Scroll pertamamu ke Guardian", "Naga pertama telah terbang membawa pertanyaanmu."],
  ["gfullparty", "Full Party", "g", "Semua anggota Guild (min. 2) mengerjakan kuis di hari yang sama", "Satu hari, satu tekad, semua hadir."],
  ["gnoleft", "No One Left Behind", "g", "Seluruh anggota Guild menyelesaikan ketiga Guild Quest", "Tak ada yang tertinggal. Semua tiba di gerbang bersama."],
  ["gbossparty", "Boss Party", "g", "Semua anggota Guild (min. 2) menumbangkan boss di minggu yang sama", "Bersama-sama, monster pun tak berdaya."],
  ["glegend", "Legendary Guild", "g", "Guild-mu peringkat 1 di akhir gelombang", "Nama Guild-mu terukir di Hall of Fame."],
  ["gascended", "Ascended", "g", "Selesaikan The Guardian's Final Judgment", "Gerbang terakhir telah kamu lewati. Kamu telah Ascended."]
];
const ACHMAP = Object.fromEntries(ACH.map(a => [a[0], a]));
const achKey = () => "ach_" + normNim(S.nim);
const fcbKey = () => "fcb_" + normNim(S.nim);
function achMilik(dk) { return Object.assign({}, (dk && dk.ach) || {}, store.get(achKey(), {})); }
function achXP(dk) { const n = (pfGet(dk).achN) || {}; return Object.keys(achMilik(dk)).reduce((a, id) => a + (ACHMAP[id] ? achXPsatu(id, n[id]) : 0), 0); }
function jamKuis(k) { const d = new Date(k.waktu); return isNaN(d) ? -1 : d.getHours(); }
function achSyarat(dk, lb) {
  const kz = (dk.kuis || []).filter(x => sameNim(x.nim, S.nim)).sort((a, b) => String(a.tanggal).localeCompare(String(b.tanggal)));
  const skor = kz.map(k => Number(k.skor)), seratus = skor.filter(s => s >= 100).length;
  const bersih = kz.filter(k => { try { return !JSON.parse(k.detail || "[]").some(x => x.x); } catch { return true; } }).length;
  const bt = (dk.battle || []).filter(b => b.status === "Selesai").sort((a, b) => String(a.selesai || a.waktu).localeCompare(String(b.selesai || b.waktu)));
  let run = 0, maxRun = 0, run5 = 0; bt.forEach(b => { run = hasilBattle(b) === "menang" ? run + 1 : 0; maxRun = Math.max(maxRun, run); if (run && run % 5 === 0) run5++; });
  const lv = (lb && lb.level) || [], xpOf = n => (lv.find(x => sameNim(x.nim, n)) || {}).xp || 0, xpSaya = hitungXP(dk).xp;
  const giantN = bt.filter(b => hasilBattle(b) === "menang" && xpOf(sameNim(b.penantang, S.nim) ? b.lawan : b.penantang) > xpSaya).length, giant = giantN > 0;
  const kilatN = kz.filter(k => Number(k.skor) >= 80 && Number(k.detik) > 0 && Number(k.detik) < 120).length, comebackN = skor.filter((s, i) => i && s - skor[i - 1] >= 30).length;
  const kingN = Math.max((lb && lb.juaraMinggu && lb.juaraMinggu[normNim(S.nim)]) || 0, lb && lb.juaraMingguLalu && sameNim(lb.juaraMingguLalu.nim, S.nim) ? 1 : 0);
  const pres = dk.presentasi || [], g = S.gelombang || {};
  const akhir = g.selesai && Date.now() >= new Date(g.selesai + "T00:00:00").getTime() - 2 * 864e5;
  const rajaBt = lv.slice().sort((a, b) => (b.w || 0) - (a.w || 0))[0];
  const juaraGel = !!lb && (sameNim(((lb.total || [])[0] || {}).nim, S.nim) || sameNim((lv[0] || {}).nim, S.nim) || (rajaBt && rajaBt.w > 0 && sameNim(rajaBt.nim, S.nim)));
  const st = streakTerpanjang(kz), fcb = store.get(fcbKey(), 0), tpKirim = (dk.tepukKirim || []).length, tpTerima = dk.tepukTotal || 0;
  const syarat = (tugas => { try { return syaratUjian(tugas, dk.pembagian, S.nim, pres).siap; } catch { return false; } })(dk.tugas);
  return {
    first: [kz.length, 1], challenger: [bt.length, 1], onstage: [KATEGORI.some(k => presOf(pres, S.nim, k.id)?.status === "Selesai") ? 1 : 0, 1],
    flawless: [seratus ? 1 : 0, 1], lightning: [kz.some(k => Number(k.skor) >= 80 && Number(k.detik) > 0 && Number(k.detik) < 120) ? 1 : 0, 1],
    honor: [bersih, 10], comeback: [skor.some((s, i) => i && s - skor[i - 1] >= 30) ? 1 : 0, 1], crowd: [tpTerima, 10], team: [tpKirim, 20],
    unbreakable: [st, 7], hattrick: [seratus, 3], unstoppable: [maxRun, 5], giant: [giant ? 1 : 0, 1], formulary: [fcb, 100], mission: [syarat ? 1 : 0, 1],
    night: [kz.some(k => { const h = jamKuis(k); return h >= 23 || (h >= 0 && h < 4); }) ? 1 : 0, 1], early: [kz.some(k => { const h = jamKuis(k); return h >= 4 && h < 6; }) ? 1 : 0, 1],
    king: [kingN ? 1 : 0, 1], marathon: [kz.length, 21], mythic: [hitungXP(dk).lv >= 7 ? 1 : 0, 1],
    slayer: [bossMenangSaya(dk).length ? 1 : 0, 1], annihilator: [bossSemuaTumbang(dk) ? 1 : 0, 1],
    immortal: [akhir && juaraGel ? 1 : 0, 1], historian: [pfGet(dk).kartu.length, LEGENDA.length], favorite: [bintangN(dk) ? 1 : 0, 1],
    ...achGuild(dk, lb, akhir),
    _n: { favorite: bintangN(dk), flawless: seratus, lightning: kilatN, comeback: comebackN, giant: giantN, unstoppable: run5, king: kingN, slayer: bossMenangSaya(dk).length }
  };
}
function achStrip(dk) {
  const ids = Object.keys(achMilik(dk));
  return `<button class="achstrip" onclick="go('ach')">${ids.length ? ids.slice(-7).reverse().map(id => `<img src="ach-${id}.webp" alt="">`).join("") : `<span class="small muted">Belum ada achievement — kerjakan kuis pertamamu!</span>`}<b>${ids.length}/${ACH.length}</b></button>`;
}
let ACHQ = [];
function achCek(dk, lb) {
  if (!S || S.role !== "koas") return;
  const milik = achMilik(dk), sy = achSyarat(dk, lb), tgl = hariIni(), baru = [];
  PF_DK = dk;
  ACH.forEach(([id]) => { const [c, m] = sy[id] || [0, 1]; if (c >= m && !milik[id]) { milik[id] = tgl; baru.push(id); } });
  store.set(achKey(), milik);
  const n0 = pfGet(dk).achN || {}, nBaru = Object.assign({}, n0), naik = [], tambah = [];
  Object.keys(STACK).forEach(id => { if (!milik[id]) return; const lama = baru.includes(id) ? 1 : (n0[id] || 1), c = Math.max(1, sy._n[id] || 1);
    if (c > lama) { nBaru[id] = c; (achTier(id, c) > achTier(id, lama) ? naik : tambah).push({ id, n: c }); } else if (!n0[id]) nBaru[id] = lama; });
  if (JSON.stringify(nBaru) !== JSON.stringify(n0)) pfSet({ achN: nBaru });
  tambah.forEach((x, i) => setTimeout(() => toast(`🔁 ${achNama(x.id, x.n)} ×${x.n} · +${Math.floor(RAR[ACHMAP[x.id][2]][2] / 2)} XP`), 1200 + i * 3000));
  baru.push(...naik);
  const sp = $(".achstrip"); if (sp) sp.outerHTML = achStrip(dk);
  const server = (dk && dk.ach) || {};
  if (dk.server >= 12 && Object.keys(milik).some(id => !server[id])) api("setAch", { ids: Object.keys(milik) }).then(r => { if (r) { dk.ach = r; } }).catch(() => {});
  if (baru.length) { const kosong = !ACHQ.length; ACHQ.push(...baru); if (kosong) setelahModal(achNext); }
}
function achNext() {
  const q = ACHQ.shift(); if (!q) return closeModal();
  if (q.ap) { const [h, kf] = apPopup(q.ap); if (!h) return achNext(); modal(h); konfeti(kf); try { navigator.vibrate && navigator.vibrate([80, 40, 120, 40, 200]); } catch {} return; }
  if (typeof q === "object") {
    const { id, n } = q, t = achTier(id, n), [, , r] = ACHMAP[id], [, nm, kt] = STACK[id][t - 2], warna = RAR[r][1];
    modal(`<div class="achpop up r-${r} t${t}"><div class="aburst"></div><small class="aun">ACHIEVEMENT UPGRADED!</small><span class="arar" style="color:${warna}">${"★".repeat(t)} TINGKAT ${t}${t === 3 ? " · MAX" : ""}</span>
    <span class="aimgw t${t}"><img class="aimg" src="ach-${id}.webp" alt=""><em>×${n}</em></span><h2>${esc(nm)}</h2><p class="aq">“${esc(kt)}”</p><b class="axp">+${achXPsatu(id, n) - achXPsatu(id, n - 1)} XP</b>
    <div class="two"><button class="btn ghost" onclick="ACHQ=[];closeModal();go('ach')">Lihat koleksi</button><button class="btn" onclick="achNext()">Mantap! 🔥</button></div></div>`);
    konfeti(t === 3 ? 260 : 170); try { navigator.vibrate && navigator.vibrate([100, 50, 100, 50, 300]); } catch {}
    return;
  }
  const id = q, [, nama, r, , kata] = ACHMAP[id], [rn, warna, xp] = RAR[r];
  modal(`<div class="achpop r-${r}"><div class="aburst"></div><small class="aun">ACHIEVEMENT UNLOCKED</small><span class="arar" style="color:${warna}">${rn.toUpperCase()}</span>
  <img class="aimg" src="ach-${id}.webp" alt=""><h2>${nama}</h2><p class="aq">“${esc(kata)}”</p>${xp ? `<b class="axp">+${xp} XP</b>` : `<b class="axp">🏰 Achievement Guild</b>`}
  <div class="two"><button class="btn ghost" onclick="ACHQ=[];closeModal();go('ach')">Lihat koleksi</button><button class="btn" onclick="achNext()">Mantap! 🔥</button></div></div>`);
  konfeti(r === "l" ? 220 : r === "e" ? 150 : 90); try { navigator.vibrate && navigator.vibrate(r === "l" ? [120, 60, 120, 60, 240] : [80, 40, 120]); } catch {}
}
function achGrid(ids, kecil, rar, nmap) {
  const own = new Set(ids || []); nmap = nmap || {};
  return `<div class="achg ${kecil ? "kecil" : ""}">${ACH.filter(a => (!kecil || own.has(a[0])) && (!rar || a[2] === rar)).map(([id, nama, r, , , rahasia]) => { const ok = own.has(id);
    const n = nmap[id] || 1, t = ok && STACK[id] ? achTier(id, n) : 1;
    return `<button class="ab ${ok ? "on" : rahasia ? "sec" : ""} r-${r} t${t}" onclick="achInfo('${id}',${ok ? 1 : 0},null,${n})">${t > 1 ? `<span class="aura"></span>` : ""}<img src="ach-${id}.webp" alt="">${!ok ? `<i>🔒</i>` : ""}${ok && n > 1 ? `<em>×${n}</em>` : ""}${t === 3 ? `<u>MAX</u>` : ""}${kecil ? "" : `${t > 1 ? `<span class="stars">${"★".repeat(t)}</span>` : ""}<small>${ok ? esc(achNama(id, n)) : !rahasia ? nama : "???"}</small>`}</button>`; }).join("")}</div>`;
}
function achInfo(id, ok, prog, n) {
  const [, nama0, r, syarat, kata0, rahasia] = ACHMAP[id], [rn, warna] = RAR[r]; n = n || 1;
  const t = ok && STACK[id] ? achTier(id, n) : 1, nama = ok ? achNama(id, n) : nama0, kata = t > 1 ? STACK[id][t - 2][2] : kata0, xp = ok ? achXPsatu(id, n) : RAR[r][2];
  const tangga = STACK[id] ? `<div class="tangga">${[[1, nama0], ...STACK[id].map(([m, nm]) => [m, nm])].map(([m, nm], i) => `<span class="${ok && n >= m ? "on" : ""}">${"★".repeat(i + 1)} ${esc(nm)}<small>×${m}</small></span>`).join("")}</div><p class="small muted">🔁 Bisa didapat berulang kali${ok ? ` · kamu: ×${n}` : ""}</p>` : "";
  const tutup = !ok && rahasia, p = prog || (achInfo.sy && achInfo.sy[id]);
  modal(`<div class="center"><span class="aimgw t${t}"><img class="ainf ${ok ? "" : "lk"} ${tutup ? "sec" : ""}" src="ach-${id}.webp" alt="">${ok && n > 1 ? `<em>×${n}</em>` : ""}</span><div class="arar" style="color:${warna}">${rn.toUpperCase()}${xp ? " · +" + xp + " XP" : ""}</div><h3>${tutup ? "???" : nama}</h3>
  <p class="${ok ? "" : "muted"}">${tutup ? `🔒 Achievement rahasia<br><i>${esc(rahasia)}</i>` : ok ? `“${esc(kata)}”` : esc(syarat)}</p>
  ${!ok && !tutup && p && p[1] > 1 ? `<div class="xpbar"><div style="width:${Math.min(100, Math.round(p[0] / p[1] * 100))}%"></div><span>${Math.min(p[0], p[1])} / ${p[1]}</span></div>` : ""}
  ${ok ? `<p class="small muted">${esc(syarat)}</p>` : ""}${tutup ? "" : tangga}<button class="btn ghost" onclick="closeModal()">Tutup</button></div>`);
}
ROUTES.ach = async () => {
  shell("Achievement", `<div id="achw">${SK(3)}</div>`);
  const draw = dk => {
    PF_DK = dk; const milik = achMilik(dk), ids = Object.keys(milik), nm = pfGet(dk).achN || {}; achInfo.sy = achSyarat(dk, dk.lb);
    const per = r => ACH.filter(a => a[2] === r);
    $("#achw").innerHTML = `<div class="card achhd"><b>${ids.length}<small>/${ACH.length}</small></b><div><span>Achievement terbuka</span><small>+${achXP(dk)} XP dari achievement · 3 di antaranya rahasia 🤫</small></div></div><div class="two"><button class="btn" onclick="etalase()">✨ Atur etalase</button><button class="btn ghost" onclick="go('album')">📜 Album koleksi</button></div>
    <div class="sec achsec" style="--rc:#10b981">🩺 Keterampilan klinis · ${skillSaya(dk).length}/${SKILL.length}</div><p class="small muted" style="margin:-4px 0 6px">Hanya bisa diberikan langsung oleh dokter anestesi saat kamu melakukan tindakan.</p>${skillGrid(skillSaya(dk).map(a => ({ k: a.kunci, dari: a.dari, tanggal: a.tanggal })))}
    ${["g", "l", "e", "r", "c"].map(r => `<div class="sec achsec" style="--rc:${RAR[r][1]}">${r === "g" ? "🏰 Guild · kebanggaan tim (tanpa XP)" : RAR[r][0] + " · +" + RAR[r][2] + " XP"}</div>${achGrid(ids, false, r, nm)}`).join("")}`;
  };
  await live("dashboardKoas", {}, dk => draw(dk));
};
// ---------------- ACHIEVEMENT BERTINGKAT ----------------
const STACK = {
  king: [[2, "Reigning King", "Sang raja mempertahankan takhtanya."], [3, "Emperor", "Tiga minggu bertakhta. Seorang kaisar telah lahir."]],
  unstoppable: [[2, "Rampage", "Sepuluh kemenangan beruntun. Arena mulai gemetar."], [3, "Godlike", "Tak terkalahkan berkali-kali. Arena tunduk padamu."]],
  flawless: [[3, "Perfectionist", "Sempurna bukan kebetulan — itu kebiasaanmu."], [5, "Untouchable", "Lima kali sempurna. Tak tersentuh."]],
  lightning: [[3, "Speed Demon", "Secepat kilat, setepat panah."], [5, "The Flash", "Bahkan waktu pun tertinggal di belakangmu."]],
  comeback: [[3, "Phoenix Heart", "Berkali-kali jatuh, berkali-kali bangkit lebih tinggi."], [5, "Never Say Die", "Kata menyerah tak ada dalam kamusmu."]],
  favorite: [[3, "Rising Star", "Tiga bintang dari dokter. Bintangmu mulai bersinar."], [6, "Chosen One", "Enam bintang. Para konsulen telah memilihmu."]],
  slayer: [[3, "Monster Hunter", "Tiga boss tumbang. Namamu jadi mimpi buruk para monster."]],
  giant: [[3, "Titan Hunter", "Para raksasa mulai menghindarimu."], [5, "Godslayer", "Tak ada level yang terlalu tinggi untukmu."]]
};
function achTier(id, n) { let t = 1; (STACK[id] || []).forEach(([m], i) => { if (n >= m) t = i + 2; }); return t; }
function achNama(id, n) { const t = achTier(id, n || 1); return t > 1 ? STACK[id][t - 2][1] : ACHMAP[id][1]; }
function achXPsatu(id, n) {
  const b = RAR[ACHMAP[id][2]][2]; if (!STACK[id]) return b;
  n = Math.max(1, n || 1); const t = achTier(id, n);
  return b + (n - 1) * Math.floor(b / 2) + (t >= 2 ? Math.floor(b / 2) : 0) + (t >= 3 ? b : 0);
}
// ---------------- PROFIL KOAS: etalase, gelar, bingkai, kotak misteri ----------------
let PF_DK = null;
const pfKey = () => "pf_" + normNim(S.nim);
function pfGet(dk) {
  const a = (dk || PF_DK || {}).pf || {}, b = store.get(pfKey(), {}), o = Object.assign({}, a, b);
  const uni = k => Array.from(new Set([...(a[k] || []), ...(b[k] || [])]));
  ["kartu", "pearl", "bkMilik", "perisaiPakai", "hadiahBuka"].forEach(k => o[k] = uni(k));
  o.achN = Object.assign({}, a.achN || {}); Object.entries(b.achN || {}).forEach(([k, v]) => { if (v > (o.achN[k] || 0)) o.achN[k] = v; });
  o.kotakXP = Math.max(a.kotakXP || 0, b.kotakXP || 0); o.kotak = Object.assign({}, a.kotak || {}, b.kotak || {});
  if (b.perisai === undefined && a.perisai !== undefined) o.perisai = a.perisai;
  return o;
}
function pfSet(patch) {
  const pf = Object.assign(pfGet(), patch); store.set(pfKey(), pf);
  clearTimeout(pfSet.t); pfSet.t = setTimeout(() => { if ((PF_DK || {}).server >= 13) api("setProfil", { pf }).then(r => { if (r && PF_DK) PF_DK.pf = r; }).catch(() => {}); }, 700);
  return pf;
}
const BINGKAI = [
  ["", "Tanpa bingkai", "Polos"],
  ["perak", "Perak", "Capai Level 3"], ["amethyst", "Amethyst", "Capai Level 5"], ["inferno", "Inferno", "Capai Level 7 · Mythic"], ["guardian", "Moonlight Guardian", "Capai Level 8 · Guardian of Sleep"], ["lord", "Royal Airway", "Capai Level 9 · Lord of the Airway"], ["immortal", "Immortal Phoenix", "Capai Level 10 · Immortal Anesthesiologist"],
  ["mahkota", "Mahkota", "Jadi juara mingguan"], ["aurora", "Aurora", "Super langka — hanya dari kotak misteri"], ["galaxy", "Galaxy", "Super langka — hanya dari kotak misteri"], ["annihilator", "Boss Annihilator", "Eksklusif — tumbangkan semua boss"],
  // v1.54: bingkai unik tiap boss (terbuka saat boss itu ditumbangkan)
  ["boss-inferno", "Inferno King", "Boss · tumbangkan Inferno King"], ["boss-cico", "CICO Phantom", "Boss · tumbangkan CICO Phantom"], ["boss-hydra", "Anaphylaxis Hydra", "Boss · tumbangkan Anaphylaxis Hydra"],
  ["boss-last", "LAST Serpent", "Boss · tumbangkan LAST Serpent"], ["boss-leviathan", "Shock Leviathan", "Boss · tumbangkan Shock Leviathan"]
];
function bkMilikSaya(dk) {
  const lv = hitungXP(dk || PF_DK || {}).lv, pf = pfGet(dk), own = new Set([""]);
  if (lv >= 3) own.add("perak"); if (lv >= 5) own.add("amethyst"); if (lv >= 7) own.add("inferno"); if (lv >= 8) own.add("guardian"); if (lv >= 9) own.add("lord"); if (lv >= 10) own.add("immortal");
  if (achMilik(dk || PF_DK)["king"]) own.add("mahkota"); if (achMilik(dk || PF_DK)["annihilator"]) own.add("annihilator"); (pf.bkMilik || []).forEach(x => own.add(x));
  try { bossMenangSaya(dk || PF_DK).forEach(x => { if (x.boss) own.add("boss-" + x.boss); }); } catch (e) {}
  return own;
}
function bkOf(nim) {
  if (S && S.role === "koas" && sameNim(nim, S.nim)) { const b = pfGet().bingkai; if (!b) return ""; if (bkOf.dk !== PF_DK) { bkOf.dk = PF_DK; try { bkOf.own = PF_DK ? bkMilikSaya(PF_DK) : null; } catch { bkOf.own = null; } } return !bkOf.own || bkOf.own.has(b) ? b : ""; }
  return BKMAP[normNim(nim)] || "";
}
function bingkai(html, nim, sz) { const b = nim !== undefined ? bkOf(nim) : ""; return b ? bkHtml(b, html, sz) : html; }
function bkHtml(b, html, sz) { if (b === "immortal") return `<span class="bkw bk-immortal" style="--bs:${Math.max(2, Math.round(sz / 16))}px">${html}<i class="bkx"></i><i class="bkx bkx2"></i></span>`; if (b === "boss-leviathan") return `<span class="bkw bk-boss-leviathan" style="--bs:${Math.max(2, Math.round(sz / 16))}px">${html}<i class="bkr"></i></span>`; return b === "annihilator" ? `<span class="bkw bk-annihilator" style="--sz:${sz}px">${html}<img class="bkimg" src="bk-annihilator.webp" alt=""></span>` : `<span class="bkw bk-${b}" style="--bs:${Math.max(2, Math.round(sz / 16))}px">${html}</span>`; }
// ---------------- KARTU LEGENDA & CLINICAL PEARL ----------------
const LEGENDA = [
  ["William T.G. Morton", "1846", "Mendemonstrasikan anestesi eter di depan publik di Massachusetts General Hospital, 16 Oktober 1846 — kini dikenang sebagai Ether Day."],
  ["Crawford Long", "1842", "Dokter Georgia yang lebih dulu memakai eter untuk operasi pada 1842, namun baru mempublikasikannya tahun 1849."],
  ["Horace Wells", "1844", "Dokter gigi yang memakai nitrous oxide untuk mencabut gigi tanpa nyeri. Demonstrasi publiknya gagal, tapi idenya mengubah dunia."],
  ["James Young Simpson", "1847", "Dokter kandungan Skotlandia yang memperkenalkan kloroform untuk meredakan nyeri persalinan."],
  ["John Snow", "1853", "Memberikan kloroform pada Ratu Victoria saat melahirkan Pangeran Leopold. Juga dikenal sebagai bapak epidemiologi modern."],
  ["Carl Koller", "1884", "Menemukan kokain sebagai anestesi topikal mata — awal mula anestesi lokal."],
  ["August Bier", "1898", "Melakukan anestesi spinal pertama dengan kokain. Tahun 1908 ia juga memperkenalkan blok intravena (Bier block)."],
  ["Harold Griffith", "1942", "Anestesiolog Kanada yang pertama memakai curare sebagai pelumpuh otot saat operasi — revolusi anestesi umum."],
  ["Virginia Apgar", "1952", "Menciptakan skor APGAR untuk menilai bayi baru lahir dalam hitungan menit — dipakai di seluruh dunia hingga kini."],
  ["Robert Macintosh", "1943", "Memperkenalkan laringoskop bilah lengkung yang namanya masih kita pakai setiap hari: bilah Macintosh."],
  ["Alfred Kirstein", "1895", "Dokter Jerman yang pertama melakukan laringoskopi langsung untuk melihat pita suara."],
  ["Ivan Magill", "1920-an", "Pelopor intubasi endotrakeal. Namanya abadi lewat forceps Magill dan teknik intubasi nasal."],
  ["Archie Brain", "1981", "Menciptakan laryngeal mask airway (LMA), mengubah cara kita mengamankan jalan napas."],
  ["Joseph Priestley", "1772", "Ilmuwan Inggris yang pertama kali menemukan gas nitrous oxide."],
  ["Humphry Davy", "1800", "Menulis bahwa nitrous oxide bisa meredakan nyeri saat operasi dan menjulukinya 'laughing gas'."],
  ["Friedrich Sertürner", "1804", "Apoteker muda Jerman yang mengisolasi morfin dari opium — alkaloid pertama yang berhasil dimurnikan."],
  ["Paul Janssen", "1960", "Ahli farmakologi Belgia yang menemukan fentanil, opioid yang ratusan kali lebih kuat dari morfin."],
  ["John Lundy", "1926", "Memperkenalkan istilah 'balanced anesthesia' dan ikut mempopulerkan tiopental intravena."],
  ["Bjørn Ibsen", "1952", "Menyelamatkan pasien polio Kopenhagen dengan ventilasi tekanan positif — awal lahirnya ICU modern."],
  ["John B. Glen", "1977", "Ilmuwan yang mengembangkan propofol, obat induksi yang kini paling banyak dipakai di dunia."]
];
const PEARL = [
  "Sulit ventilasi sungkup? Ingat MOANS: Mask seal, Obesity/Obstruction, Age > 55, No teeth, Stiff lungs.",
  "Desaturasi saat intubasi? Berhenti dan oksigenasi dulu. Pasien meninggal karena hipoksia, bukan karena gagal intubasi.",
  "EtCO₂ yang menetap adalah konfirmasi terbaik bahwa ETT berada di trakea.",
  "Hipotensi setelah spinal: cairan + vasopresor. Pada ibu hamil, geser uterus ke kiri.",
  "Hiperkalemia dengan gangguan irama: kalsium dulu untuk menstabilkan membran jantung.",
  "Laringospasme: CPAP O₂ 100% dan dalamkan anestesi. Bila tak membaik, suksinilkolin dosis kecil.",
  "Ukuran ETT anak tanpa cuff ≈ (umur/4) + 4.",
  "Hipertermia maligna: tanda paling awal sering kenaikan EtCO₂ yang tak terjelaskan. Terapinya dantrolen 2,5 mg/kg.",
  "Toksisitas anestesi lokal (LAST): hentikan injeksi, amankan airway, berikan emulsi lipid 20% 1,5 mL/kg.",
  "Puasa praoperasi: makanan berat 8 jam, makanan ringan 6 jam, ASI 4 jam, cairan jernih 2 jam.",
  "Pasien syok: kurangi dosis induksi. Ketamin atau etomidat lebih stabil untuk hemodinamik.",
  "Nyeri pascabedah itu multimodal: parasetamol + NSAID + regional, opioid sebagai penyelamat.",
  "Saturasi turun setelah ekstubasi? Curigai sisa pelumpuh otot. Target TOF ratio ≥ 0,9 sebelum ekstubasi.",
  "Bradikardia mendadak saat insuflasi laparoskopi sering refleks vagal: hentikan insuflasi, beri atropin bila perlu.",
  "Suksinilkolin dihindari pada luka bakar luas setelah 24–48 jam, cedera saraf, dan hiperkalemia."
];
function lgImg(i, cls) { return `<span class="lgw ${cls || ""}"><img src="lg-${i + 1}.webp" alt="" onerror="this.remove()"><b>${esc(inisial(LEGENDA[i][0]))}</b></span>`; }
// ---------------- KOTAK MISTERI ----------------
const KOTAK_PELUANG = { b: [["xp", 55], ["kartu", 25], ["pearl", 12], ["perisai", 6], ["bingkai", 2]], g: [["xp", 38], ["kartu", 30], ["pearl", 16], ["perisai", 12], ["bingkai", 4]] };
function kotakSyarat(lb) {
  const kuis = (lb && lb.sudah) || selesaiHariIni("kuis"), fl = selesaiHariIni("flash") || fcDueHariIni() === 0;
  const buka = (pfGet().kotak || {})[hariIni()] || {};
  return { b: !!kuis, g: !!(kuis && fl), sudahB: !!buka.b, sudahG: !!buka.g };
}
function kotakCard(lb) {
  const el = $("#kotak"); if (!el) return; const k = kotakSyarat(lb);
  const item = (j, nama, img, ok, sudah, syarat) => `<button class="kotakb ${j} ${ok && !sudah ? "siap" : ""}" ${ok && !sudah ? `onclick="bukaKotak('${j}')"` : `onclick="go('album')"`}><span class="kimg"><img src="${img}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('i'),{textContent:'${j === "g" ? "🎁" : "🎁"}'}))"></span><div><b>${nama}</b><small>${sudah ? "Sudah dibuka hari ini ✓" : ok ? "Siap dibuka — ketuk!" : syarat}</small></div></button>`;
  const hd = hadiahBelum(PF_DK);
  el.innerHTML = `<div class="card kotakc"><div class="lbh"><b>🎁 Kotak misteri</b><button class="lnk" onclick="go('album')">Album ›</button></div><div class="kotakg">${item("b", "Kotak Biasa", "kotak-biasa.webp", k.b, k.sudahB, "Selesaikan kuis hari ini")}${item("g", "Kotak Emas", "kotak-emas.webp", k.g, k.sudahG, "Kuis + flashcard hari ini")}</div>
  ${hd.map(a => `<button class="kotakb g siap hadiah" onclick="bukaKotak('h','${a.id}')"><span class="kimg"><img src="kotak-emas.webp" alt=""></span><div><b>${a.boss ? "⚔️ Rampasan " + esc(a.dari) : "🎁 Hadiah dari " + esc(String(a.dari).replace(/,.*$/, ""))}</b><small>Kotak Emas spesial — ketuk untuk buka!</small></div></button>`).join("")}</div>`;
}
function kotakAcak(j) {
  const pf = pfGet(), tab = KOTAK_PELUANG[j], tot = tab.reduce((a, x) => a + x[1], 0);
  let r = Math.random() * tot, jenis = "xp"; for (const [k, w] of tab) { if ((r -= w) < 0) { jenis = k; break; } }
  const xpAcak = () => j === "g" ? [15, 20, 25, 30][Math.floor(Math.random() * 4)] : [5, 10, 10, 15, 15, 20][Math.floor(Math.random() * 6)];
  if (jenis === "kartu") { const b = LEGENDA.map((_, i) => i).filter(i => !pf.kartu.includes(String(i))); if (b.length) return { jenis, i: b[Math.floor(Math.random() * b.length)], r: "r" }; return { jenis: "xp", xp: 10, dup: "Semua kartu legenda sudah terkumpul", r: "c" }; }
  if (jenis === "pearl") { const b = PEARL.map((_, i) => i).filter(i => !pf.pearl.includes(String(i))); if (b.length) return { jenis, i: b[Math.floor(Math.random() * b.length)], r: "e" }; return { jenis: "xp", xp: 15, dup: "Semua clinical pearl sudah terkumpul", r: "c" }; }
  if (jenis === "perisai") return (pf.perisai || 0) >= 1 ? { jenis: "xp", xp: 20, dup: "Perisai streak-mu masih ada", r: "c" } : { jenis, r: "l" };
  if (jenis === "bingkai") { const b = ["aurora", "galaxy"].filter(x => !pf.bkMilik.includes(x)); return b.length ? { jenis, id: b[Math.floor(Math.random() * b.length)], r: "m" } : { jenis: "xp", xp: 30, dup: "Semua bingkai langka sudah kamu punya", r: "c" }; }
  return { jenis: "xp", xp: xpAcak(), r: "c" };
}
function bukaKotak(j, hid) {
  const k = kotakSyarat(CACHE.lbHome);
  if (j === "h") { if (!hadiahBelum(PF_DK).some(a => a.id === hid)) return toast("Hadiah sudah dibuka", true); }
  else if (!(j === "b" ? k.b && !k.sudahB : k.g && !k.sudahG)) return toast("Kotak belum bisa dibuka", true);
  const h = kotakAcak(j === "h" ? "g" : j), pf = pfGet(), kt = Object.assign({}, pf.kotak);
  const patch = {}; if (j === "h") patch.hadiahBuka = [...(pf.hadiahBuka || []), hid]; else { kt[hariIni()] = Object.assign({}, kt[hariIni()], { [j]: 1 }); patch.kotak = kt; }
  j = j === "h" ? "g" : j;
  if (h.jenis === "xp") patch.kotakXP = (pf.kotakXP || 0) + h.xp;
  if (h.jenis === "kartu") patch.kartu = [...pf.kartu, String(h.i)];
  if (h.jenis === "pearl") patch.pearl = [...pf.pearl, String(h.i)];
  if (h.jenis === "perisai") patch.perisai = 1;
  if (h.jenis === "bingkai") patch.bkMilik = [...pf.bkMilik, h.id];
  pfSet(patch); syncXP(4000);
  const dur = { c: 900, r: 1300, e: 1700, l: 2300, m: 3200 }[h.r];
  modal(`<div class="kbox r-${h.r} ${j}"><div class="kburst"></div><div class="kdim"></div><small class="kun">${j === "g" ? "KOTAK EMAS" : "KOTAK MISTERI"}</small>
  <div class="kchest shake" style="--d:${dur}ms"><img src="kotak-${j === "g" ? "emas" : "biasa"}.webp" alt="" onerror="this.replaceWith(Object.assign(document.createElement('i'),{textContent:'🎁'}))"></div><div class="kisi"></div></div>`);
  try { navigator.vibrate && navigator.vibrate(h.r === "m" ? [60, 60, 60, 60, 80, 60, 120, 60, 400] : h.r === "l" ? [60, 50, 80, 50, 250] : [40, 40, 60]); } catch {}
  setTimeout(() => kotakReveal(h, j), dur);
}
function kotakReveal(h, j) {
  const box = $(".kbox"); if (!box) return; box.classList.add("open");
  const total = pfGet(); let isi = "";
  if (h.jenis === "xp") isi = `<div class="kxp">+${h.xp} XP</div><p class="kket">${h.dup ? esc(h.dup) + " — diganti XP" : "XP tambahan untuk naik level!"}</p>`;
  if (h.jenis === "kartu") isi = `<span class="ktag" style="color:#60a5fa">KARTU LEGENDA · RARE</span><div class="lgcard flip">${lgImg(h.i, "big")}<b>${esc(LEGENDA[h.i][0])}</b><small>${LEGENDA[h.i][1]}</small><p>${esc(LEGENDA[h.i][2])}</p></div><p class="kket">${total.kartu.length}/${LEGENDA.length} kartu terkumpul</p>`;
  if (h.jenis === "pearl") isi = `<span class="ktag" style="color:#c084fc">CLINICAL PEARL · EPIC</span><div class="pearlc">💎<p>${esc(PEARL[h.i])}</p></div><p class="kket">${total.pearl.length}/${PEARL.length} pearl terkumpul</p>`;
  if (h.jenis === "perisai") isi = `<span class="ktag" style="color:#fbbf24">LEGENDARY</span><div class="kshield"><img src="perisai.webp" alt="" onerror="this.replaceWith(Object.assign(document.createElement('i'),{textContent:'🛡️'}))"></div><h3>Perisai Streak!</h3><p class="kket">Kalau suatu hari lupa kuis, streak-mu otomatis terlindungi sekali.</p>`;
  if (h.jenis === "bingkai") { const nm = BINGKAI.find(b => b[0] === h.id)[1]; isi = `<div class="ksuper">✨ SUPER RARE! ✨</div><div class="kbk">${bkHtml(h.id, avatarInti(S.nama, 110, S.nim), 110)}</div><h3>Bingkai ${nm}</h3><p class="kket">Bingkai super langka! Pasang di menu Etalase supaya semua teman melihatnya.</p>`; }
  box.querySelector(".kisi").innerHTML = isi + `<div class="two"><button class="btn ghost" onclick="closeModal();go('album')">Album</button><button class="btn" onclick="closeModal();goReplace('home')">Mantap! 🔥</button></div>`;
  konfeti({ c: 60, r: 100, e: 140, l: 200, m: 320 }[h.r]);
  if (h.r === "m") setTimeout(() => konfeti(260), 700);
}
ROUTES.album = async () => {
  if (S.role !== "koas") return go("home");
  const pf = pfGet(), kt = pf.kartu.map(Number), pr = pf.pearl.map(Number);
  shell("Album Koleksi", `<div class="card achhd"><b>${kt.length}<small>/${LEGENDA.length}</small></b><div><span>Kartu Legenda Anestesi</span><small>Kumpulkan semua dari kotak misteri untuk membuka achievement Historian 📜 · 🛡️ Perisai: ${pf.perisai ? "1 siap" : "belum ada"} · 🎁 XP kotak: +${pf.kotakXP || 0}</small></div></div>
  <div class="lggrid">${LEGENDA.map((l, i) => kt.includes(i) ? `<button class="lgcell on" onclick="lgInfo(${i})">${lgImg(i)}<small>${esc(l[0])}</small></button>` : `<div class="lgcell"><span class="lgw lk"><b>?</b></span><small>#${i + 1}</small></div>`).join("")}</div>
  <div class="sec">💎 Clinical Pearl · ${pr.length}/${PEARL.length}</div>${pr.length ? pr.map(i => `<div class="pearlc kecil">💎<p>${esc(PEARL[i])}</p></div>`).join("") : `<p class="small muted">Belum ada. Pearl didapat dari kotak misteri.</p>`}
  <div class="sec">🎁 Peluang kotak</div><div class="card small"><table class="kpel"><tr><th></th><th>Biasa</th><th>Emas</th></tr>${[["XP", "xp"], ["Kartu Legenda", "kartu"], ["Clinical Pearl", "pearl"], ["Perisai Streak", "perisai"], ["Bingkai super langka", "bingkai"]].map(([n, k]) => `<tr><td>${n}</td><td>${KOTAK_PELUANG.b.find(x => x[0] === k)[1]}%</td><td>${KOTAK_PELUANG.g.find(x => x[0] === k)[1]}%</td></tr>`).join("")}</table></div>`);
};
function lgInfo(i) { modal(`<div class="center"><div class="lgcard">${lgImg(i, "big")}<b>${esc(LEGENDA[i][0])}</b><small>${LEGENDA[i][1]}</small><p>${esc(LEGENDA[i][2])}</p></div><button class="btn ghost" onclick="closeModal()">Tutup</button></div>`); }
// ---------------- PERISAI STREAK ----------------
function perisaiCek(dk) {
  const pf = pfGet(dk); if (!(pf.perisai >= 1)) return;
  const f = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const set = new Set([...(dk.kuis || []).filter(k => sameNim(k.nim, S.nim)).map(k => String(k.tanggal).slice(0, 10)), ...pf.perisaiPakai]);
  const d1 = new Date(); d1.setDate(d1.getDate() - 1); const d2 = new Date(); d2.setDate(d2.getDate() - 2);
  const g = S.gelombang || {}; if (g.mulai && f(d1) < g.mulai) return;
  if (!set.has(f(d1)) && set.has(f(d2))) { pfSet({ perisai: 0, perisaiPakai: [...pf.perisaiPakai, f(d1)] }); setTimeout(() => toast("🛡️ Perisai streak melindungi streak-mu kemarin!"), 1500); }
}
// ---------------- ETALASE: 3 lencana + gelar + bingkai ----------------
function etalase() {
  const dk = PF_DK || {}, milik = achMilik(dk), pf = pfGet(dk), n = pf.achN || {}, ids = Object.keys(milik), own = bkMilikSaya(dk);
  ETA = { p: (pf.pajang || []).filter(x => milik[x]), g: pf.gelar || "", b: pf.bingkai || "" };
  const draw = () => {
    $("#etab").innerHTML = `<div class="sec">🎖️ Pajang 3 lencana (${ETA.p.length}/3)</div>${ids.length ? `<div class="achg kecil eta">${ids.map(id => `<button class="ab on r-${ACHMAP[id][2]} ${ETA.p.includes(id) ? "pilih" : ""}" onclick="etaP('${id}')"><img src="ach-${id}.webp" alt=""></button>`).join("")}</div>` : `<p class="small muted">Belum punya achievement.</p>`}
    <div class="sec">🏷️ Gelar</div><div class="chips">${[["", "Tanpa gelar"], ...bossMenangSaya(dk).map(x => ["boss:" + x.boss, "⚔️ " + (BOSSMAP[x.boss] || [])[6]]).filter((v, i, a) => a.findIndex(y => y[0] === v[0]) === i), ...ids.map(id => [id, achNama(id, n[id])])].map(([id, t]) => `<button class="chip ${ETA.g === id ? "on" : ""}" onclick="ETA.g='${id}';etaDraw()">${esc(t)}</button>`).join("")}</div>
    <div class="sec">🖼️ Bingkai avatar</div><div class="bkpil">${BINGKAI.map(([id, nm, sy]) => { const ok = own.has(id); return `<button class="${ETA.b === id ? "on" : ""} ${ok ? "" : "lk"}" ${ok ? `onclick="ETA.b='${id}';etaDraw()"` : `onclick="toast('🔒 ${esc(sy)}')"`}>${id ? bkHtml(id, avatarInti(S.nama, 46, S.nim), 46) : avatarInti(S.nama, 46, S.nim)}<small>${ok ? nm : "🔒 " + nm}</small></button>`; }).join("")}</div>`;
  };
  window.etaDraw = draw;
  modal(`<h3>✨ Atur etalase</h3><p class="small muted">Lencana, gelar, dan bingkai ini terlihat oleh teman dan dokter.</p><div id="etab"></div><div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="etaSimpan()">Simpan</button></div>`); draw();
}
let ETA = null;
function etaP(id) { const i = ETA.p.indexOf(id); if (i >= 0) ETA.p.splice(i, 1); else if (ETA.p.length < 3) ETA.p.push(id); else return toast("Maksimal 3 lencana", true); etaDraw(); }
function etaSimpan() { pfSet({ pajang: ETA.p, gelar: ETA.g, bingkai: ETA.b }); closeModal(); toast("Etalase tersimpan ✨"); const r = location.hash.slice(1) || "home"; goReplace(r); }
function gelarTeks(p, nim) {
  const bt = g => { const b = BOSSMAP[String(g).slice(5)]; return b ? b[6] : ""; };
  if (S && S.role === "koas" && sameNim(nim, S.nim)) { const pf = pfGet(); if (String(pf.gelar).startsWith("boss:")) return bossMenangSaya(PF_DK).some(x => "boss:" + x.boss === pf.gelar) ? bt(pf.gelar) : ""; return pf.gelar && achMilik(PF_DK)[pf.gelar] ? achNama(pf.gelar, (pf.achN || {})[pf.gelar]) : ""; }
  const g = p && p.pf && p.pf.g; if (g && String(g).startsWith("boss:")) return bt(g); return g && ACHMAP[g] ? achNama(g, (p.pf.n || {})[g]) : "";
}
// ---------------- RIVAL ----------------
function rivalCard(lb, dk) {
  const el = $("#rival"); if (!el || !lb || !lb.level || lb.level.length < 2) return;
  const saya = hitungXP(dk).xp, lain = lb.level.filter(x => !sameNim(x.nim, S.nim)).map(x => ({ ...x, xp: Number(x.xp) || 0 })).sort((a, b) => b.xp - a.xp);
  const atas = lain.filter(x => x.xp >= saya).pop(), bawah = lain.find(x => x.xp < saya);
  el.innerHTML = atas ? `<button class="next rival" onclick="profilTeman('${esc(atas.nim)}')">${avatar(atas.nama, 40, atas.nim)}<div><small>🎯 Rivalmu</small><b>Kejar ${esc(atas.nama.split(" ")[0])}!</b><span>Selisih ${atas.xp - saya + 1} XP lagi untuk menyalip · kuis, flashcard & battle</span></div><span class="go">›</span></button>`
    : `<div class="next rival top"><span class="ic">👑</span><div><small>Puncak peringkat level</small><b>Kamu di posisi #1!</b><span>${bawah ? `${esc(bawah.nama.split(" ")[0])} mengejar, selisih ${saya - bawah.xp} XP` : "Pertahankan!"}</span></div></div>`;
}
// ---------------- APRESIASI DOKTER: Bintang, lencana keterampilan, hadiah kotak, colek ----------------
const SKILL = [
  ["intubasi", "First Intubation", "Intubasi endotrakeal pertama di bawah supervisi"],
  ["airway", "Airway Guardian", "Ventilasi bag-mask yang efektif"],
  ["lma", "LMA Rookie", "Pemasangan LMA pertama"],
  ["iv", "IV Line Master", "Pemasangan IV line"],
  ["codeblue", "Code Blue Hero", "Ikut RJP / code blue"]
];
const SKMAP = Object.fromEntries(SKILL.map(x => [x[0], x]));
function stafDokter(nama) { return DPK_LIST.some(n => n === nama || n.replace(/,.*$/, "") === String(nama || "").replace(/,.*$/, "")); }
function gelarStaf(nama, kecil) {
  const dr = stafDokter(nama);
  return `<span class="gm ${dr ? "gm-arch" : "gm-watch"} ${kecil ? "kecil" : ""}"><i><img src="role-${dr ? "arch" : "watcher"}.webp" alt=""></i><b>${dr ? "ARCH-CONSULTANT" : "WATCHER"}</b></span>`;
}
function namaStaf(nama) { return `<span class="nstaf">${esc(String(nama || "").replace(/,.*$/, ""))}</span> ${gelarStaf(nama, true)}`; }
function apSaya(dk) { return ((dk || PF_DK || {}).apresiasi || []).filter(a => sameNim(a.nim, S.nim)); }
function apCek(dk) {
  const key = "apSeen_" + normNim(S.nim), seen = store.get(key, null), list = apSaya(dk);
  if (seen === null) { store.set(key, list.filter(a => Date.now() - new Date(a.waktu) > 3 * 864e5).map(a => a.id)); return apCek(dk); }
  const baru = list.filter(a => !seen.includes(a.id) && a.jenis !== "colek");
  if (!baru.length) return; store.set(key, [...seen, ...baru.map(a => a.id)].slice(-300));
  const kosong = !ACHQ.length; baru.forEach(a => ACHQ.push({ ap: a })); if (kosong) setelahModal(achNext);
}
function apPopup(a) {
  const dr = String(a.dari || "").replace(/,.*$/, "");
  if (a.jenis === "skill") { const s = SKMAP[a.kunci] || ["", a.kunci, ""];
    return [`<div class="achpop skillpop"><div class="aburst"></div><small class="aun">🩺 SKILL UNLOCKED</small><span class="arar" style="color:#34d399">KETERAMPILAN KLINIS</span><img class="aimg" src="skill-${a.kunci}.webp" alt=""><h2>${esc(s[1])}</h2><p class="aq">${esc(s[2])}</p>${a.catatan ? `<p class="aq">“${esc(a.catatan)}”</p>` : ""}<div class="apby">disahkan oleh<br>${namaStaf(a.dari)}</div><b class="axp">+50 XP</b>
    <div class="two"><button class="btn ghost" onclick="ACHQ=[];closeModal();go('ach')">Lihat koleksi</button><button class="btn" onclick="achNext()">Mantap! 🔥</button></div></div>`, 200]; }
  if (a.jenis === "bintang") return [`<div class="achpop starpop r-l"><div class="aburst"></div><small class="aun">🌟 BINTANG DOKTER</small><span class="arar" style="color:#fbbf24">APRESIASI LANGSUNG</span><img class="aimg" src="ach-favorite.webp" alt=""><h2>Kamu dapat bintang!</h2>${a.catatan ? `<p class="aq">“${esc(a.catatan)}”</p>` : `<p class="aq">Kerja kerasmu dilihat langsung oleh dokter.</p>`}<div class="apby">dari<br>${namaStaf(a.dari)}</div><b class="axp">+30 XP</b>
    <div class="two"><button class="btn ghost" onclick="ACHQ=[];closeModal();go('ach')">Koleksi</button><button class="btn" onclick="achNext()">Terima kasih, dok! 🙏</button></div></div>`, 220];
  if (a.jenis === "kotak") return [`<div class="achpop r-l"><div class="aburst"></div><small class="aun">🎁 HADIAH DARI DOKTER</small><img class="aimg" src="kotak-emas.webp" alt=""><h2>Kotak Emas!</h2><p class="aq">${esc(dr)} mengirimimu Kotak Emas. Buka di beranda!</p><div class="apby">dari<br>${namaStaf(a.dari)}</div>
    <div class="two"><button class="btn ghost" onclick="achNext()">Nanti</button><button class="btn" onclick="ACHQ=[];closeModal();bukaKotak('h','${a.id}')">Buka sekarang ✨</button></div></div>`, 160];
  return ["", 0];
}
function bintangN(dk) { return apSaya(dk).filter(a => a.jenis === "bintang").length; }
function skillSaya(dk) { return apSaya(dk).filter(a => a.jenis === "skill"); }
function hadiahBelum(dk) { const pf = pfGet(dk), buka = pf.hadiahBuka || [];
  const bs = S && S.role === "koas" ? bossMenangSaya(dk).map(x => ({ id: "boss|" + x.id, jenis: "kotak", dari: (BOSSMAP[x.boss] || [])[1], boss: x.boss })) : [];
  return [...apSaya(dk).filter(a => a.jenis === "kotak"), ...bs].filter(a => !buka.includes(a.id)); }
function skillGrid(list, staf, nim) {
  const by = Object.fromEntries((list || []).map(s => [s.k || s.kunci, s]));
  return `<div class="skg">${SKILL.map(([id, nm]) => { const s = by[id], bisaBatal = s && staf && s.dari === S.nama && Date.now() - new Date(s.waktu) < 864e5;
    return `<div class="skc ${s ? "on" : ""}"><img src="skill-${id}.webp" alt=""><b>${nm}</b>${s ? `<small>${esc(String(s.dari).replace(/,.*$/, ""))} · ${tgl(new Date(s.tanggal + "T12:00:00"))}</small>${bisaBatal ? `<button class="lnk" onclick="batalAp('${s.id}','${esc(nim)}')">Batalkan</button>` : ""}` : `<small>belum</small>`}</div>`; }).join("")}</div>`;
}
function apKuota(jenis) { const d = CACHE.dash; if (!d || !d.apresiasi) return null; const sn = (() => { const x = new Date(); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; })(); return 3 - d.apresiasi.filter(a => a.jenis === jenis && a.dari === S.nama && a.tanggal >= sn).length; }
async function kirimAp(jenis, nim, kunci, catatan, diam) {
  const r = await run(() => api("beriApresiasi", { gelombangId: S.gid, jenis, nim, kunci: kunci || "", catatan: catatan || "" }));
  if (CACHE.dash && CACHE.dash.apresiasi) CACHE.dash.apresiasi.push(r);
  const p = ((CACHE.lbData || {}).level || []).find(x => sameNim(x.nim, nim));
  if (p && jenis === "skill") (p.skills = p.skills || []).push({ id: r.id, k: kunci, dari: r.dari, tanggal: r.tanggal, waktu: r.waktu, catatan: r.catatan });
  if (p && jenis === "bintang") p.bintang = (p.bintang || 0) + 1;
  dcClear(); if (diam) return r; konfeti(jenis === "colek" ? 30 : 90);
  toast({ bintang: "🌟 Bintang Dokter terkirim!", skill: "🩺 Lencana keterampilan disahkan!", kotak: "🎁 Kotak Emas terkirim!", colek: "👋 Colek terkirim" }[jenis]);
  return r;
}
function beriBintang(nim, nama, isi) {
  const q = apKuota("bintang");
  modal(`<div class="center"><img src="ach-favorite.webp" alt="" style="width:110px"><h3>Beri Bintang Dokter</h3><p class="small muted">untuk <b>${esc(nama)}</b>${q !== null ? ` · sisa jatah minggu ini: <b>${q}</b>/3` : ""}</p></div>
  <label>Catatan singkat (opsional)</label><textarea id="apc" rows="2" maxlength="140" placeholder="mis. Presentasi CR-nya mantap!">${esc(isi || "")}</textarea>
  <div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="kirimAp('bintang','${esc(nim)}','',$('#apc').value).then(()=>closeModal())">🌟 Kirim bintang</button></div>`);
}
function beriSkill(nim, nama) {
  const p = ((CACHE.lbData || {}).level || []).find(x => sameNim(x.nim, nim)) || {}, punya = (p.skills || []).map(s => s.k);
  modal(`<h3>🩺 Lencana keterampilan klinis</h3><p class="small muted">untuk <b>${esc(nama)}</b>. Pilih tindakan yang baru saja dilakukan koas di bawah supervisi Anda.</p>
  <div class="skpil">${SKILL.map(([id, nm, ds]) => punya.includes(id) ? `<div class="skp done"><img src="skill-${id}.webp" alt=""><div><b>${nm}</b><small>✓ sudah dimiliki</small></div></div>` : `<label class="skp"><input type="radio" name="skr" value="${id}"><img src="skill-${id}.webp" alt=""><div><b>${nm}</b><small>${ds}</small></div></label>`).join("")}</div>
  <label>Catatan (opsional)</label><input id="apc" maxlength="140" placeholder="mis. intubasi mulus, 1x percobaan">
  <div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="const v=document.querySelector('input[name=skr]:checked');if(!v)return toast('Pilih lencananya dulu',true);kirimAp('skill','${esc(nim)}',v.value,$('#apc').value).then(()=>profilTeman('${esc(nim)}'))">✓ Sahkan</button></div>`);
}
function beriKotak(nim, nama) {
  const q = apKuota("kotak");
  modal(`<div class="center"><img src="kotak-emas.webp" alt="" style="width:140px"><h3>Hadiahkan Kotak Emas?</h3><p class="small muted">untuk <b>${esc(nama)}</b>${q !== null ? ` · sisa jatah minggu ini: <b>${q}</b>/3` : ""}</p><div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="kirimAp('kotak','${esc(nim)}').then(()=>closeModal())">🎁 Kirim</button></div></div>`);
}
async function colek(nim, el) { await kirimAp("colek", nim); if (el) { el.disabled = true; el.textContent = "✓ dicolek"; } }
async function batalAp(id, nim) { if (!(await ask("Batalkan lencana ini?"))) return; await run(() => api("batalApresiasi", { id })); const p = ((CACHE.lbData || {}).level || []).find(x => sameNim(x.nim, nim)); if (p) p.skills = (p.skills || []).filter(s => s.id !== id); dcClear(); toast("Dibatalkan"); profilTeman(nim); }
function colekCard(d) {
  const el = $("#colek"); if (!el || !d || !d.lb || !d.lb.level) return; CACHE.colekD = d;
  const t = hariIni(), sudah = new Set((d.apresiasi || []).filter(a => a && a.jenis === "colek" && a.dari === S.nama && a.tanggal === t).map(a => normNim(a.nim)));
  const belum = d.lb.level.filter(x => (x.terakhir || "") !== t && !(d.lb.harian || []).some(h => sameNim(h.nim, x.nim)));
  if (!belum.length) { el.innerHTML = `<div class="card small center">✅ Semua koas sudah kuis hari ini</div>`; return; }
  const sisa = belum.filter(x => !sudah.has(normNim(x.nim))), buka = colekCard.buka;
  el.innerHTML = `<div class="card colekc"><div class="ckh"><div class="ckt"><b>👋 ${belum.length} koas belum kuis hari ini</b><div class="avstack">${belum.slice(0, 7).map(x => avatar(x.nama, 30, x.nim)).join("")}${belum.length > 7 ? `<span class="avmore">+${belum.length - 7}</span>` : ""}</div></div></div>
  <div class="two ckb">${sisa.length ? `<button class="btn" onclick="colekSemua(this)">👋 Colek semua (${sisa.length})</button>` : `<button class="btn ghost" disabled>✓ Semua sudah dicolek</button>`}<button class="btn ghost" onclick="colekCard.buka=!colekCard.buka;colekCard(CACHE.colekD)">${buka ? "Tutup daftar" : "Lihat daftar ›"}</button></div>
  ${buka ? `<p class="small muted" style="margin:8px 0 4px">Koas yang dicolek menerima notifikasi dari Anda.</p>${belum.map(x => `<div class="row lbrow">${avatar(x.nama, 34, x.nim)}<div><b>${esc(x.nama)}</b><span class="small muted">${x.terakhir ? "terakhir kuis " + tgl(new Date(x.terakhir + "T12:00:00")) : "belum pernah kuis"}</span></div>${sudah.has(normNim(x.nim)) ? `<button class="tpk" disabled>✓</button>` : `<button class="tpk" onclick="event.stopPropagation();colek('${esc(x.nim)}',this)">👋</button>`}</div>`).join("")}` : ""}</div>`;
}
async function colekSemua(btn) {
  const d = CACHE.colekD; if (!d) return; const t = hariIni(), sudah = new Set((d.apresiasi || []).filter(a => a && a.jenis === "colek" && a.dari === S.nama && a.tanggal === t).map(a => normNim(a.nim)));
  const sisa = d.lb.level.filter(x => (x.terakhir || "") !== t && !(d.lb.harian || []).some(h => sameNim(h.nim, x.nim)) && !sudah.has(normNim(x.nim)));
  if (!sisa.length) return; if (!(await ask(`Colek ${sisa.length} koas yang belum kuis hari ini?`))) return;
  btn.disabled = true; let ok = 0;
  for (const x of sisa) { btn.textContent = `Mengirim… ${ok + 1}/${sisa.length}`; try { const r = await api("beriApresiasi", { gelombangId: S.gid, jenis: "colek", nim: x.nim }); (d.apresiasi = d.apresiasi || []).push(r); ok++; } catch (e) {} }
  dcClear(); konfeti(40); toast(`👋 ${ok} koas dicolek`); colekCard(d);
}
// ---------------- TUR SINGKAT FITUR ----------------
const TUR = {
  koas: [["#next", "🧭 Langkah berikutmu", "Kartu ini selalu memberi tahu satu hal terpenting yang perlu kamu kerjakan hari ini."],
    ["#kotak", "🎁 Kotak misteri", "Selesai kuis = Kotak Biasa. Kuis + flashcard = Kotak Emas. Isinya XP, Kartu Legenda, sampai bingkai super langka!"],
    ["#rival", "🎯 Rival", "Teman yang tepat di atasmu. Kejar XP-nya — kamu juga dapat notifikasi kalau ada yang menyalip."],
    ["#lenc", "🏅 Level & achievement", "Kumpulkan XP untuk naik level, buka 23 lencana, dan pajang yang terbaik di etalase."],
    [".grid.g4", "⚡ Menu cepat", "Kuis harian, Battle dengan teman, Flashcard dosis, Peringkat, dan koleksi Achievement ada di sini."]],
  staf: [[".welcome", "🌙 Selamat datang", "Identitas Anda tampil di setiap apresiasi yang Anda berikan kepada koas."],
    ["#colek", "👋 Colek koas", "Daftar koas yang belum kuis hari ini. Satu ketukan untuk mengingatkan mereka."],
    ["#saran", "💡 Saran bintang", "Rekomendasi koas yang layak diapresiasi. Hanya saran — bintang terkirim setelah Anda menekan Kirim."],
    [".grid", "🏅 Peringkat & Level", "Ketuk nama koas di Peringkat untuk memberi Bintang, lencana keterampilan, Kotak Emas, atau colek."]]
};
function setelahModal(fn, cekQ, n = 0) {           // tunggu sampai tidak ada jendela/pop-up yang terbuka
  const sibuk = $("#modal").classList.contains("open") || (cekQ && ACHQ.length) || $(".tur") || $(".gov") || $(".bossov") || revealCek.pending || decreeCek.pending;
  if (sibuk && n < 300) return setTimeout(() => setelahModal(fn, cekQ, n + 1), 700);
  if (!sibuk) fn();
}
function turMulai(jenis, paksa) {
  if (!paksa && ($("#modal").classList.contains("open") || ACHQ.length || $(".gov") || $(".bossov"))) return setelahModal(() => turMulai(jenis, paksa), true);
  const key = "tur1_" + jenis + "_" + (S.nim || S.nama || ""); if (!paksa && store.get(key)) return; store.set(key, 1);
  const langkah = TUR[jenis].filter(([sel]) => { const e = $(sel); return e && e.offsetHeight > 0; }); if (!langkah.length) return;
  let i = 0; const ov = document.createElement("div"); ov.className = "tur"; document.body.appendChild(ov);
  const tampil = () => {
    const [sel, j, t] = langkah[i], e = $(sel); e.scrollIntoView({ block: "center" });
    setTimeout(() => { const r = e.getBoundingClientRect(), bawah = r.top < innerHeight / 2;
      ov.innerHTML = `<div class="turhole" style="top:${r.top - 6}px;left:${r.left - 6}px;width:${r.width + 12}px;height:${r.height + 12}px"></div><div class="turbox" style="${bawah ? `top:${Math.min(r.bottom + 14, innerHeight - 190)}px` : `bottom:${Math.min(innerHeight - r.top + 14, innerHeight - 190)}px`}"><small>${i + 1}/${langkah.length}</small><b>${j}</b><p>${t}</p><div class="two"><button class="btn ghost" id="turx">Lewati</button><button class="btn" id="turn">${i < langkah.length - 1 ? "Lanjut ›" : "Mengerti 👍"}</button></div></div>`;
      $("#turx").onclick = () => ov.remove(); $("#turn").onclick = () => { if (++i >= langkah.length) { ov.remove(); scrollTo(0, 0); } else tampil(); };
    }, 350);
  };
  tampil();
}
// ---------------- SARAN BINTANG UNTUK DOKTER (hanya saran) ----------------
function saranBintang(d) {
  const el = $("#saran"); if (!el || !isDpk() || !d.kuis || !d.koas) return;
  const f = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const sn = new Date(); sn.setDate(sn.getDate() - (sn.getDay() + 6) % 7); const snl = new Date(sn); snl.setDate(snl.getDate() - 7);
  const s0 = f(sn), s1 = f(snl), sudah = new Set((d.apresiasi || []).filter(a => a && a.jenis === "bintang" && a.dari === S.nama && a.tanggal >= s0).map(a => normNim(a.nim)));
  const kand = d.koas.filter(k => !sudah.has(normNim(k.nim))).map(k => {
    const kz = d.kuis.filter(x => sameNim(x.nim, k.nim)), ini = kz.filter(x => x.tanggal >= s0), lalu = kz.filter(x => x.tanggal >= s1 && x.tanggal < s0);
    const rata = a => a.length ? a.reduce((p, x) => p + Number(x.skor), 0) / a.length : 0, naik = ini.length && lalu.length ? Math.round(rata(ini) - rata(lalu)) : 0;
    const sempurna = ini.filter(x => Number(x.skor) >= 100).length, st = streakKuis(kz), acc = JENIS.filter(j => j.koreksi && latest(d.tugas, k.nim, j.id)?.status === "ACC" && String(latest(d.tugas, k.nim, j.id).waktu || "").slice(0, 10) >= s0).length;
    const alasan = []; let skor = 0;
    if (naik >= 20) { alasan.push(`rata-rata kuis naik ${naik} poin dari minggu lalu`); skor += naik; }
    if (sempurna) { alasan.push(`${sempurna}× skor sempurna minggu ini`); skor += 30 * sempurna; }
    if (st >= 5) { alasan.push(`kuis ${st} hari berturut-turut`); skor += st * 4; }
    if (acc) { alasan.push(`makalah ACC minggu ini`); skor += 25; }
    return { k, alasan, skor };
  }).filter(x => x.skor > 0).sort((a, b) => b.skor - a.skor).slice(0, 3);
  if (!kand.length) { el.innerHTML = ""; return; }
  el.innerHTML = `<div class="card saran"><div class="lbh"><b>💡 Layak dapat bintang?</b><span class="small muted">hanya saran</span></div><div class="srg">${kand.map(({ k, alasan }) => `<div class="src">${avatar(k.nama, 40, k.nim)}<b>${esc(k.nama)}</b><p>${esc(alasan.map(a => a.replace(/^./, c => c.toUpperCase())).join(". "))}</p><button class="btn star" onclick="beriBintang('${esc(k.nim)}','${esc(k.nama)}','${esc(alasan[0].replace(/^./, c => c.toUpperCase()))}! 👏')">🌟 Beri bintang</button></div>`).join("")}</div><p class="small muted" style="margin:6px 0 0">Bintang baru terkirim setelah Anda menekan Kirim di jendela berikutnya.</p></div>`;
}
// ---------------- PENUTUPAN STASE ----------------
function stasePenutupan(g) { return g && g.selesai && hariIni() >= g.selesai; }
ROUTES.penutupan = async () => {
  if (S.role !== "koas") return go("home");
  shell("Penutupan Stase", `<div id="ptp">${SK(3)}</div>`);
  await live("dashboardKoas", {}, dk => {
    PF_DK = dk; const g = S.gelombang, xp = hitungXP(dk), kz = (dk.kuis || []).filter(x => sameNim(x.nim, S.nim)), milik = Object.keys(achMilik(dk)), nn = pfGet(dk).achN || {};
    const urut = { l: 0, e: 1, r: 2, c: 3 }, top = milik.filter(id => ACHMAP[id]).sort((a, b) => urut[ACHMAP[a][2]] - urut[ACHMAP[b][2]]).slice(0, 3);
    const kesan = apSaya(dk).filter(a => (a.jenis === "bintang" || a.jenis === "skill") && a.catatan), sk = skillSaya(dk), bt = bintangN(dk);
    const lb = dk.lb || {}, juara = (lb.total || [])[0], lvTop = (lb.level || [])[0], hof = (juara && sameNim(juara.nim, S.nim)) || (lvTop && sameNim(lvTop.nim, S.nim));
    $("#ptp").innerHTML = `<div class="ptp hero"><div class="aburst"></div><small>STASE ANESTESI · ${esc(g.nama.replace("Gelombang ", ""))}</small><h1>Terima kasih, ${esc(S.nama.split(" ")[0])}!</h1><p>Lima minggu belajar di kamar operasi, ICU, dan IGD telah selesai. Inilah jejakmu.</p>${avatar(S.nama, 96, S.nim)}${emblem(xp.xp, 64, xp.i)}<b class="ptlv">${xp.nama} · ${xp.xp} XP</b></div>
    <div class="pgrid"><div><b>${kz.length}</b>hari kuis</div><div><b>🔥 ${streakTerpanjang(kz)}</b>streak terbaik</div><div><b>${milik.length}</b>achievement</div><div><b>🩺 ${sk.length}</b>keterampilan</div><div><b>🌟 ${bt}</b>bintang dokter</div><div><b>📜 ${pfGet(dk).kartu.length}</b>kartu legenda</div></div>
    ${top.length ? `<div class="sec">🏅 Lencana terbaikmu</div><div class="etl">${top.map(id => `<span class="aimgw t${STACK[id] ? achTier(id, nn[id] || 1) : 1}"><img src="ach-${id}.webp" alt=""><small>${esc(achNama(id, nn[id]))}</small></span>`).join("")}</div>` : ""}
    ${sk.length ? `<div class="sec">🩺 Keterampilan klinis</div>${skillGrid(sk.map(a => ({ k: a.kunci, dari: a.dari, tanggal: a.tanggal })))}` : ""}
    ${kesan.length ? `<div class="sec">💬 Kesan dari dokter</div>${kesan.map(a => `<div class="card kesan"><p>“${esc(a.catatan)}”</p><span class="small">${namaStaf(a.dari)}</span></div>`).join("")}` : ""}
    ${hof ? `<div class="card hofwin" onclick="go('hof')"><img src="hof.webp" alt=""><div><b>Namamu tercatat di Hall of Fame! 🏛️</b><span class="small">Abadi untuk gelombang-gelombang berikutnya.</span></div></div>` : ""}
    <div class="card center ptpend"><p>Semoga ilmu airway, obat, dan kegawatan dari stase ini menemanimu di mana pun nanti bertugas. Sampai jumpa, dokter muda! 💙</p><small class="muted">— SMF Anestesiologi & Terapi Intensif RSUD H. Moh. Ruslan</small></div>
    <button class="btn" onclick="go('wrapped')">🎞️ Lihat Stase Wrapped</button><button class="btn ghost" onclick="go('hof')">🏛️ Hall of Fame</button>`;
    if (!store.get("ptp_konf_" + S.nim)) { store.set("ptp_konf_" + S.nim, 1); konfeti(200); }
  });
};
function hitungXP(dk) {
  const kz = (dk.kuis || []).filter(x => sameNim(x.nim, S.nim)), pres = dk.server ? dk.presentasi || [] : [];
  const st = fcState(), hafal = DOSIS.filter((_, i) => st[i] && st[i].box >= 4).length;
  const up = JENIS.filter(j => latest(dk.tugas, S.nim, j.id)).length, acc = JENIS.filter(j => j.koreksi && latest(dk.tugas, S.nim, j.id)?.status === "ACC").length;
  const pr = KATEGORI.filter(k => presOf(pres, S.nim, k.id)?.status === "Selesai").length;
  const bt = (dk.battle || []).filter(b => b.status === "Selesai"), menang = bt.filter(b => hasilBattle(b) === "menang").length;
  const rincian = [
    ["🏆", "Jawaban kuis benar", kz.reduce((a, b) => a + Number(b.benar || 0), 0) * 10],
    ["🔥", "Streak terpanjang", streakTerpanjang(kz) * 15],
    ["🃏", "Kartu dosis hafal", hafal * 4],
    ["📤", "File tugas diupload", up * 20],
    ["✅", "Makalah ACC", acc * 50],
    ["🎤", "Presentasi selesai", pr * 75],
    ["⚔️", "Battle (main/menang)", bt.length * 5 + menang * 25],
    ["🧑‍⚕️", "Arena vs penata", S && S.role === "koas" ? arenaXP() : 0],
    ["👏", "Tepuk tangan diterima", (dk.tepukTotal || 0) * 5],
    ["🎯", "Misi mingguan selesai", xpMisi(dk).xp],
    ["🏅", "Achievement", S && S.role === "koas" ? achXP(dk) : 0],
    ["🎁", "Kotak misteri", S && S.role === "koas" ? pfGet(dk).kotakXP || 0 : 0],
    ["🩺", "Keterampilan klinis", S && S.role === "koas" ? skillSaya(dk).length * 50 : 0],
    ["🌟", "Bintang Dokter", S && S.role === "koas" ? bintangN(dk) * 30 : 0],
    ["⚔️", "Boss mingguan", S && S.role === "koas" ? bossXP(dk) : 0]];
  const xp = rincian.reduce((a, r) => a + r[2], 0), i = levelDari(xp), nx = LEVEL[i + 1];
  const bnt = nx ? 0 : bintangLv(xp), btNext = nx ? 0 : LEVEL[i][0] + (bnt + 1) * BINTANG_XP;
  return { xp, rincian, i, lv: i + 1, ic: LEVEL[i][1], nama: LEVEL[i][2], tier: LEVEL[i][3], next: nx, bintang: bnt, btNext, pct: nx ? (xp - LEVEL[i][0]) / (nx[0] - LEVEL[i][0]) : (xp - (btNext - BINTANG_XP)) / BINTANG_XP };
}
function htmlLevel(x, ringkas) {
  return `<div class="lvl" onclick="event.stopPropagation();infoLevel()">${emblem(0, ringkas ? 72 : 88, x.i)}<div class="lvt"><small>Level ${x.lv} · ${x.tier}</small><b>${x.nama}${x.bintang ? ` <span class="nx">★${x.bintang}</span>` : ""}</b><div class="xpbar"><div style="width:${Math.round(x.pct * 100)}%"></div><span>${x.xp} / ${x.next ? x.next[0] : x.btNext} XP</span></div><span class="small muted">${x.next ? `${x.next[0] - x.xp} XP lagi menuju <span class="nx">${x.next[2]}</span>` : `Level tertinggi! ${x.btNext - x.xp} XP lagi menuju <span class="nx">★${x.bintang + 1}</span>`}</span></div>${x.next ? `<div class="nxemb" title="Terbuka di ${x.next[0]} XP"><img src="lv${x.i + 2}.webp" alt=""><span>🔒</span><small>Lv ${x.lv + 1}</small></div>` : ""}</div>
  ${ringkas ? "" : `<details class="hist"><summary>Dari mana XP-ku?</summary>${x.rincian.map(([ic, t, v]) => `<div class="hrow"><span>${ic} ${t}</span><b>${v}</b></div>`).join("")}</details>`}`;
}
function infoLevel() {
  modal(`<h3>🏅 Tingkatan level</h3><p class="small muted">XP didapat dari kuis, streak, flashcard, upload tugas, ACC, presentasi, battle, dan tepuk tangan.</p>${LEVEL.map((l, i) => `<div class="row lvrow${lvKunci(i) ? " kunci" : ""}">${emblem(0, 52, i)}<div><b>Lv ${i + 1} · ${l[2]}</b><span class="small muted">${l[3]} · mulai ${l[0]} XP</span></div></div>`).join("")}<p class="small muted center">Setelah ${LEVEL[LEVEL.length - 1][2]}, setiap +${BINTANG_XP} XP menambah satu bintang ★.</p><button class="btn ghost" onclick="closeModal()">Tutup</button>`);
}
// ---------------- BOSS MINGGUAN (Jumat–Minggu) ----------------
// [id, nama, tema, warna, serangan untuk menang, nyawa, title langka, ejekan saat menang, kalimat saat tumbang]
const BOSS = [
  ["inferno", "Inferno King", "Hipertermia Maligna", "#f97316", 7, 3, "Inferno Breaker", "Panasku membakar semua yang lemah!", "Api sang raja padam… dantrolen-mu terlalu kuat."],
  ["cico", "CICO Phantom", "Can't Intubate, Can't Oxygenate", "#22d3ee", 7, 3, "Airway Exorcist", "Tak ada udara yang bisa lolos dariku…", "Jalan napas terbuka. Sang hantu lenyap."],
  ["hydra", "Anaphylaxis Hydra", "Anafilaksis", "#ec4899", 7, 3, "Hydra Slayer", "Potong satu kepala, tumbuh tiga!", "Ketiga kepala tumbang. Adrenalin menang."],
  ["last", "LAST Serpent", "Toksisitas Anestesi Lokal", "#8b5cf6", 7, 3, "Serpent Tamer", "Satu gigitan, jantungmu berhenti…", "Lipid emulsion mengalir. Sang ular takluk."],
  ["leviathan", "Shock Leviathan", "Syok Septik · BOSS TERAKHIR", "#84cc16", 8, 2, "Leviathan Breaker", "Aku adalah akhir dari segalanya!", "Sang Leviathan tenggelam. Legenda telah lahir."]
];
const BOSSMAP = Object.fromEntries(BOSS.map(b => [b[0], b]));
const BOSS_LUNCUR = "2026-12-07", BOSS_DETIK = 15, BOSS_XP_MENANG = 150, BOSS_XP_KALAH = 25;
function tglStr(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function tglObj(s) { return new Date(String(s).slice(0, 10) + "T12:00:00"); }
// Daftar Jumat boss di satu gelombang: Jumat terakhir selalu Shock Leviathan
function bossJadwal(g) {
  g = g || (S && S.gelombang) || {}; if (!g.mulai) return [];
  const mulai = tglObj(g.mulai < BOSS_LUNCUR ? BOSS_LUNCUR : g.mulai), akhir = g.selesai ? tglObj(g.selesai) : new Date(mulai.getTime() + 35 * 864e5);
  const d = new Date(mulai); while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
  const fr = []; while (d <= akhir && fr.length < 8) { fr.push(tglStr(d)); d.setDate(d.getDate() + 7); }
  const tengah = ["inferno", "cico", "hydra", "last"];
  return fr.map((f, i) => ({ jumat: f, ke: i + 1, id: i === fr.length - 1 ? "leviathan" : tengah[i % 4] }));
}
// v1.31: jadwal boss gelombang aktif (koas memakai sesi, staf memakai daftar gelombang)
function bossJadwalAktif() { return bossJadwal(gelInfo()); }
// Rak trofi boss di profil: berwarna = sudah ditumbangkan, gelap = belum
function bossGrid(menang) {
  const j = bossJadwalAktif(), h = hariIni(), m = new Set((menang || []).map(x => String(x).slice(0, 10)));
  if (!j.length) return "";
  return `<div class="sec" style="margin-top:10px">⚔️ Boss ditumbangkan · ${j.filter(e => m.has(e.jumat)).length}/${j.length}</div><div class="bgrid">${j.map(e => { const b = BOSSMAP[e.id], ok = m.has(e.jumat), muncul = e.jumat <= h;
    return `<div class="bgc ${ok ? "on" : ""}" style="--bc:${b[3]}">${bossImg(e.id, ok ? "" : "sil")}<b>${muncul || ok ? esc(b[1]) : "???"}</b><small>${ok ? "✅ " + esc(b[6]) : muncul ? "belum" : "Jumat " + tgl(tglObj(e.jumat))}</small></div>`; }).join("")}</div>`;
}
function bossJumatDari(s) { const d = tglObj(s), day = d.getDay(); if (![5, 6, 0].includes(day)) return null; d.setDate(d.getDate() - (day + 2) % 7); return tglStr(d); }
function bossTes() { return !!store.get("bossTes", false); }
function bossSekarang() {
  const j = bossJadwal(); if (!j.length) return null;
  let jm = bossJumatDari(hariIni());
  if (!jm && bossTes()) jm = (j.find(x => x.jumat >= hariIni()) || j[j.length - 1]).jumat;
  const e = j.find(x => x.jumat === jm); if (!e) return null;
  const sel = tglObj(jm); sel.setDate(sel.getDate() + 2); sel.setHours(23, 59, 59);
  return { ...e, b: BOSSMAP[e.id], total: j.length, sampai: sel };
}
function bossBerikut() { const j = bossJadwal(), h = hariIni(); const e = j.find(x => x.jumat > h); return e ? { ...e, b: BOSSMAP[e.id] } : null; }
function bossSaya(dk) { return ((dk || PF_DK || {}).boss || []).filter(x => sameNim(x.nim, S.nim)); }
function bossBaris(dk, jumat) { return bossSaya(dk).find(x => String(x.jumat).slice(0, 10) === jumat); }
function bossMenangSaya(dk) { return bossSaya(dk).filter(x => x.status === "menang"); }
function bossXP(dk) { return bossSaya(dk).reduce((a, x) => a + (x.status === "menang" ? BOSS_XP_MENANG : x.status === "kalah" || x.status === "mulai" ? BOSS_XP_KALAH : 0), 0); }
function bossSemuaTumbang(dk) { const j = bossJadwal(), m = new Set(bossMenangSaya(dk).map(x => String(x.jumat).slice(0, 10))); return j.length >= 4 && j.every(x => m.has(x.jumat)); }
function bossSisa(sampai) { const ms = sampai - Date.now(); if (ms <= 0) return "berakhir"; const j = Math.floor(ms / 36e5); return j >= 24 ? `${Math.floor(j / 24)} hari ${j % 24} jam lagi` : `${j} jam ${Math.floor(ms % 36e5 / 6e4)} menit lagi`; }
function bossImg(id, cls = "") { return `<img class="${cls}" src="boss-${id}.webp" alt="" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='boss-${id}.webp?r='+Date.now()}else this.style.visibility='hidden'">`; }   // v1.31.2: gagal muat → coba sekali lagi, lalu sembunyikan

// Kartu di beranda koas
function bossCard(dk) {
  const el = $("#bosscard"); if (!el || S.role !== "koas") return;
  const now = bossSekarang();
  if (now) {
    const r = bossBaris(dk, now.jumat), [id, nama, tema, warna] = now.b;
    if (!r || r.status === "") { el.innerHTML = `<button class="bosscd aktif" style="--bc:${warna}" onclick="go('boss')"><span class="bcbg"></span>${bossImg(id, "bcimg")}<div><small>⚠️ BOSS MINGGU INI TELAH BANGKIT</small><b>${nama}</b><span>${esc(tema)} · ⏳ ${bossSisa(now.sampai)}</span><em>⚔️ LAWAN SEKARANG</em></div></button>`; return; }
    const menang = r.status === "menang";
    el.innerHTML = `<button class="bosscd ${menang ? "kalah" : "lolos"}" style="--bc:${warna}" onclick="go('bossinfo')">${bossImg(id, "bcimg")}<div><small>${menang ? "✅ BOSS DITAKLUKKAN" : "💀 BOSS LOLOS"}</small><b>${nama}</b><span>${menang ? `Title langka “${now.b[6]}” milikmu` : "Kembali minggu depan untuk boss berikutnya"}</span></div></button>`;
    return;
  }
  const nx = bossBerikut();
  el.innerHTML = nx ? `<button class="bosscd tidur" onclick="go('bossinfo')">${bossImg(nx.id, "bcimg sil")}<div><small>🔒 BOSS BERIKUTNYA</small><b>${nx.ke === bossJadwal().length ? "??? · Boss Terakhir" : "???"}</b><span>Muncul Jumat, ${tgl(tglObj(nx.jumat))} · bersiaplah</span></div></button>` : "";
}

// Scene kemunculan boss (sekali sehari)
function bossIntroCek(dk) {
  const now = bossSekarang(); if (!now || bossBaris(dk, now.jumat)) return;
  const k = "bossIntro_" + normNim(S.nim) + "_" + hariIni(); if (store.get(k)) return;
  setelahModal(() => { if (!$(".bossov")) { store.set(k, 1); bossIntro(now); } }, true);
}
function bossIntro(now, pratinjau) {
  const [id, nama, tema, warna, hit, nyawa, title] = now.b, akhir = id === "leviathan";
  const ov = document.createElement("div"); ov.className = "bossov intro b-" + id; ov.style.setProperty("--bc", warna);
  ov.innerHTML = `<div class="bi-alarm"></div><div class="bi-warn"><span>⚠ WARNING ⚠</span><span>⚠ WARNING ⚠</span><span>⚠ WARNING ⚠</span></div>
  <div class="bi-stage"><div class="bi-aura"></div>${bossImg(id, "bi-boss")}</div>
  <div class="bi-card"><small>${akhir ? "☠️ BOSS TERAKHIR" : `BOSS MINGGU ${now.ke} DARI ${now.total}`}</small><h1>${nama}</h1><p class="bi-tema">${esc(tema)}</p><p class="bi-kata">“${esc(now.b[7])}”</p>
  <div class="bi-hadiah"><b>🏆 Hadiah bila menang</b><span>🏷️ Title langka <i>“${esc(title)}”</i></span><span>🎁 Kotak Emas dijamin</span><span>⚡ +${BOSS_XP_MENANG} XP</span><span>⚔️ Achievement Boss Slayer</span></div>
  <div class="bi-aturan">❤️ ${nyawa} nyawa · 🗡️ ${hit} serangan untuk menumbangkan · ⏱️ ${BOSS_DETIK} detik per soal · hanya <b>sekali</b></div>
  ${pratinjau ? "" : `<p class="bi-sisa">⏳ Bertahan sampai Minggu 23.59 · ${bossSisa(now.sampai)}</p>`}
  <div class="two"><button class="btn ghost" onclick="bossTutupOv()">Nanti</button><button class="btn bi-go" onclick="bossTutupOv();go('${pratinjau ? "boss/" + id : "boss"}')">⚔️ Lawan sekarang</button></div></div>`;
  document.body.appendChild(ov);
  try { navigator.vibrate && navigator.vibrate([300, 150, 300, 150, 300, 400, 600]); } catch {}
  requestAnimationFrame(() => ov.classList.add("go"));
}
function bossTutupOv() { const o = $(".bossov"); if (o) { o.classList.add("out"); setTimeout(() => o.remove(), 400); } }

// Halaman info boss (riwayat + jadwal) — koas & dokter
ROUTES.bossinfo = async () => {
  const staf = S.role !== "koas";
  shell("Boss Mingguan", `<div id="bif">${SK(3)}</div>`);
  const draw = d => {
    if (!staf) PF_DK = d;
    const j = bossJadwalAktif(), h = hariIni(), rows = d.boss || [];
    const daftar = j.map(e => { const b = BOSSMAP[e.id], r = !staf && bossBaris(d, e.jumat), sudahLewat = e.jumat <= h || staf || !!r, pemenang = rows.filter(x => String(x.jumat).slice(0, 10) === e.jumat && x.status === "menang");
      return `<div class="card bossrow" style="--bc:${b[3]}">${bossImg(e.id, sudahLewat ? "" : "sil")}<div><small>Jumat ${tgl(tglObj(e.jumat))}${e.id === "leviathan" ? " · BOSS TERAKHIR" : ""}</small><b>${sudahLewat ? b[1] : "???"}</b><span class="small muted">${sudahLewat ? esc(b[2]) + ` · ❤️${b[5]} · 🗡️${b[4]}` : "Terungkap saat muncul"}</span>
      ${r ? `<span class="bdg ${r.status === "menang" ? "green" : "red"}">${r.status === "menang" ? "✅ Kamu menang · " + esc(b[6]) : "💀 Kamu kalah"}</span>` : ""}
      ${pemenang.length ? `<div class="bpen"><small>⚔️ Ditaklukkan oleh ${pemenang.length} koas</small>${pemenang.slice().sort((x, y) => String(x.selesai || x.waktu).localeCompare(String(y.selesai || y.waktu))).map((x, i) => `<span>${i === 0 ? "🔥" : "⚔️"} ${esc(x.nama)} <small>❤️${Math.max(1, b[5] - (+x.salah || 0))}/${b[5]}${x.selesai ? " · " + jam(x.selesai) : ""}</small></span>`).join("")}</div>` : staf && e.jumat <= h ? `<span class="small muted">Belum ada yang menaklukkan</span>` : ""}
      ${!staf && e.jumat <= h ? `<button class="btn sm ghost" onclick="go('boss/${e.id}')">🧪 Latihan (tidak dihitung)</button>` : ""}
      ${staf ? `<button class="btn sm ghost" onclick="bossIntro({ke:${e.ke},total:${j.length},b:BOSSMAP['${e.id}']},1)">👁️ Pratinjau</button>` : ""}</div></div>`; }).join("");
    const rek = (() => { if (!staf) return ""; const per = {}; rows.filter(x => x.status === "menang").forEach(x => { const k = normNim(x.nim); (per[k] = per[k] || { nama: x.nama, b: [] }).b.push(x.boss); });
      const urut = Object.values(per).sort((p, q) => q.b.length - p.b.length || p.nama.localeCompare(q.nama));
      return `<div class="card"><b>🏆 Para Penakluk Boss</b>${urut.length ? `<div class="bpen" style="margin-top:6px">${urut.map(x => `<span>${esc(x.nama)} <small>${x.b.length} boss</small><i class="bmini">${x.b.map(id => bossImg(id)).join("")}</i></span>`).join("")}</div>` : `<p class="small muted" style="margin:6px 0 0">Belum ada koas yang menumbangkan boss.</p>`}</div>`; })();
    $("#bif").innerHTML = rek + (staf ? `<div class="card"><b>☠️ Raid FLATLINE (minggu terakhir)</b><button class="btn sm ghost" onclick="go('raid/coba')">👁️ Coba fase I</button> <button class="btn sm ghost" onclick="go('raid/3')">🔥 Coba fase ARREST</button></div>` : "") + `<div class="card small">Setiap <b>Jumat sampai Minggu</b> muncul satu boss. Kalahkan dengan menjawab benar: setiap jawaban benar = 1 serangan, setiap salah = boss menyerang balik dan kamu kehilangan 1 ❤️. Boss terakhir selalu <b>Shock Leviathan</b>. Kalahkan semuanya untuk achievement legendaris <b>Boss Annihilator</b> dan bingkai eksklusifnya.</div>${daftar || kosong("Belum ada jadwal boss", "Boss muncul di gelombang yang sedang berjalan.")}`;
  };
  if (staf) { await gelPastikan(); await live("dashboardStaff", { gelombangId: S.gid }, draw); } else await live("dashboardKoas", {}, draw);
};

// ---------- ARENA ----------
let BS = null;
const bsKey = () => "boss_" + normNim(S.nim) + "_" + (BS ? BS.jumat : "");
// v1.42: mulai boss 18 Des 2026, soal boss diambil dari 80 soal PALING SULIT menurut data jawaban kuis semua koas
// (persentase benar terendah, disesuaikan dengan rata-rata topiknya). Diperbarui berkala dari Sheet Kuis.
const BOSS_SULIT_MULAI = "2026-12-18", BOSS_SULIT = [11,113,14,83,162,90,117,80,6,119,364,73,10,15,37,173,65,24,97,29,60,67,71,122,131,16,158,115,118,197,430,51,204,145,47,449,9,375,376,305,313,316,66,136,36,163,52,48,3,144,125,91,110,179,180,50,141,78,84,92,265,105,109,161,165,18,401,403,420,283,291,178,181,440,443,21,100,393,62,72];
// v1.55: mulai boss 25 Des, pool = 110 soal dengan % benar terendah di kuis harian gelombang ini (rata-rata ±49% benar),
// dan soal yang sudah pernah keluar di boss-boss sebelumnya untuk koas yang sama tidak diulang.
const BOSS_SULIT2_MULAI = "2026-12-25", BOSS_SULIT2 = [83,113,430,364,11,90,162,24,80,9,10,119,131,291,485,517,14,3,15,37,71,136,158,173,375,73,125,204,29,197,47,65,97,145,6,60,87,150,163,179,180,409,18,118,122,144,178,313,382,36,146,203,236,275,280,283,304,305,333,341,365,368,393,401,440,478,503,531,533,564,631,48,91,165,78,84,92,105,134,77,99,110,181,277,311,459,117,16,66,67,102,109,141,156,161,190,89,128,213,226,238,260,262,265,266,278,301,316,334,346];
function bossIdx(seed, tg, rnd) {
  const n = bankN(tg), baru = String(tg) >= BOSS_SULIT2_MULAI;
  let sulit = baru ? BOSS_SULIT2.filter(i => i < n) : String(tg) >= BOSS_SULIT_MULAI ? BOSS_SULIT.filter(i => i < n) : [];
  if (baru) {
    const nim = String(seed).split("|")[0], pernah = new Set();
    try { bossJadwalAktif().filter(e => e.jumat < String(tg).slice(0, 10)).forEach(e => bossIdx(nim + "|" + e.jumat, e.jumat, seeded("boss|" + nim + "|" + e.jumat)).forEach(i => pernah.add(i))); } catch (e) {}
    const segar = sulit.filter(i => !pernah.has(i)); if (segar.length >= 30) sulit = segar;
  }
  const urut = sulit.length >= 30 ? sulit.slice() : SOAL.slice(0, n).map((s, i) => [i, s.q.length]).sort((a, b) => b[1] - a[1]).slice(0, Math.max(30, Math.floor(n * .5))).map(x => x[0]);
  for (let i = urut.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [urut[i], urut[j]] = [urut[j], urut[i]]; }
  return urut.slice(0, 12);
}
function bossSoal(seed, tg) {
  const rnd = seeded("boss|" + seed);   // satu aliran acak: pilih soal lalu urutan opsi (sama persis dengan versi lama untuk boss lama)
  return bossIdx(seed, tg, rnd).map(i => { const s = SOAL[i], ord = [0, 1, 2, 3]; for (let k = 3; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [ord[k], ord[j]] = [ord[j], ord[k]]; } return { ...s, o: ord.map(j => s.o[j]), a: ord.indexOf(s.a) }; });
}
ROUTES.boss = async (demoId) => {
  const pratinjau = S.role !== "koas" || !!demoId;
  let now = pratinjau ? { ke: 1, total: 5, jumat: "demo", b: BOSSMAP[demoId] || BOSS[0] } : bossSekarang();
  if (!now) { toast("Boss belum muncul. Datang lagi hari Jumat!"); return goReplace("bossinfo"); }
  shell(now.b[1], `<div id="bsw" class="center">${SK(2)}</div>`);
  let row = null;
  let putus = false;
  if (!pratinjau) {
    const dk = await run(() => api("dashboardKoas", {})); PF_DK = dk;
    row = bossBaris(dk, now.jumat);
    const lokal = store.get("boss_" + normNim(S.nim) + "_" + now.jumat, null);
    if (row && row.status !== "mulai") { toast("Boss minggu ini sudah kamu lawan"); return goReplace("bossinfo"); }
    // v1.51.1: dulu langsung kalah total bila progres tak sempat tersimpan (HP error di detik awal) → kini cukup -1 nyawa lalu lanjut
    if (row && row.status === "mulai" && !lokal) putus = true;
    if (!row) { try { row = await run(() => api("mulaiBoss", { jumat: now.jumat })); } catch (e) { toast(e.message, true); return goReplace("bossinfo"); } PF_DK.boss = [...(PF_DK.boss || []), row]; }
  }
  BS = { now, b: now.b, jumat: now.jumat, row, demo: pratinjau, soal: bossSoal(normNim(S.nim || S.nama || "x") + "|" + now.jumat, now.jumat), i: 0, hit: 0, nyawa: now.b[5], jawab: [], timer: null, kunci: false };
  const lokal = !pratinjau && store.get(bsKey(), null);
  if (lokal) { catatErr("boss_terputus", "Lanjut dari progres tersimpan", `boss ${now.b[0] || ""} · soal ${lokal.i + 1} · nyawa ${lokal.nyawa} · jeda ${lokal.disimpan ? Math.round((Date.now() - lokal.disimpan) / 1000) + " dtk" : "?"}`); Object.assign(BS, lokal); BS.jawab.push({ i: BS.i, j: -1 }); BS.nyawa--; BS.i++; toast("Kamu sempat keluar — boss menyerang saat kamu pergi!", true); }
  else if (putus) { catatErr("boss_terputus", "Tanpa progres tersimpan (mati di detik awal)", `boss ${now.b[0] || ""} · mulai ${row && row.waktu ? jam(row.waktu) : "?"}`); BS.jawab.push({ i: 0, j: -1 }); BS.nyawa--; BS.i = 1; toast("Pertarungan sempat terputus — boss menyerang (-1 ❤️). Lanjutkan!", true); }
  bossSimpan();   // v1.51.1: progres langsung tersimpan sejak detik pertama
  bossArena();
  if (BS.nyawa <= 0) return setTimeout(() => bossAkhir(false), 600);
  if (BS.i >= BS.soal.length) return setTimeout(() => bossAkhir(BS.hit >= BS.b[4]), 600);
  setTimeout(bossSoalTampil, lokal ? 900 : 1600);
};
function bossSimpan() { if (BS && !BS.demo) { BS.disimpan = Date.now(); const { soal, timer, now, b, row, ...rest } = BS; store.set(bsKey(), rest); } }
function bossArena() {
  const [id, nama, tema, warna, hit] = BS.b;
  const bara = Array.from({ length: 22 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 6).toFixed(2)}s;animation-duration:${(4 + Math.random() * 5).toFixed(2)}s"></i>`).join("");
  const ov = document.createElement("div"); ov.className = "bossov arena b-" + id; ov.style.setProperty("--bc", warna);
  ov.innerHTML = `<div class="ba-bg"></div><div class="ba-par">${bara}</div><div class="ba-flash"></div>
  <div class="ba-top"><button class="ba-x" onclick="bossKeluar()">✕</button><div class="ba-nm"><b>${nama}</b><small>${esc(tema)}</small></div></div>
  <div class="ba-hp"><div class="ba-hpb" id="bahp"></div><span id="bahpt">HP ${hit - BS.hit}/${hit}</span></div>
  <div class="ba-stage"><div class="ba-aura"></div><div class="ba-bwrap" id="babw">${bossImg(id, "ba-boss")}</div><div id="badmg"></div><div class="ba-slash" id="baslash"></div></div>
  <div class="ba-me"><div class="ba-hearts" id="bahrt"></div><div class="ba-time"><div id="batm"></div></div></div>
  <div class="ba-q" id="baq"><p class="ba-tx">${BS.demo ? "👁️ Mode pratinjau — hasil tidak disimpan" : "Bersiaplah…"}</p></div>`;
  $(".bossov") && $(".bossov").remove(); document.body.appendChild(ov); document.body.classList.add("bossmode");
  scrollTo(0, 120);   // v1.31.3: halaman digeser nyata 120px (arena menutupi layar) → tarik-untuk-muat-ulang APK tidak aktif
  if (BS.demo) setTimeout(bossDiag, 2500);
  bossHUD();
}
// v1.31.4: info teknis di mode latihan — untuk melacak tampilan arena di HP tertentu
function bossDiag() {
  const ov = $(".bossov.arena"); if (!ov) return; const r = e => { const x = e && e.getBoundingClientRect(); return x ? Math.round(x.top) + "-" + Math.round(x.bottom) : "-"; };
  const vv = window.visualViewport, ua = (navigator.userAgent.match(/Chrome\/[\d.]+/) || ["?"])[0], el = document.createElement("div"); el.className = "badiag";
  const tv = document.createElement("div"); tv.style.cssText = "position:absolute;height:100vh;width:1px;visibility:hidden"; document.body.appendChild(tv); const cvh = Math.round(tv.getBoundingClientRect().height); tv.remove();
  el.textContent = `100vh=${cvh} · layar ${innerWidth}x${innerHeight} vv ${vv ? Math.round(vv.height) : "-"} scr ${screen.height} dpr ${devicePixelRatio} · ov ${r(ov)} · boss ${r($(".ba-stage"))} · soal ${r($("#baq"))} · ${ua} · APK ${NATIVE && NATIVE.appVersion ? NATIVE.appVersion() : "-"} · v${APP_VERSION}`;
  ov.appendChild(el);
}
function bossHUD() {
  const hit = BS.b[4], hp = hit - BS.hit;
  const hb = $("#bahp"); if (hb) hb.style.width = (hp / hit * 100) + "%"; const ht = $("#bahpt"); if (ht) ht.textContent = `HP ${hp}/${hit}`;
  const hr = $("#bahrt"); if (hr) hr.innerHTML = Array.from({ length: BS.b[5] }, (_, k) => `<span class="${k < BS.nyawa ? "" : "mati"}">❤️</span>`).join("") + `<small>Soal ${Math.min(BS.i + 1, BS.soal.length)}</small>`;
}
function bossSoalTampil() {
  if (!BS || !$("#baq")) return; BS.kunci = false; bossSimpan();
  const s = BS.soal[BS.i];
  $("#baq").innerHTML = `<p class="ba-tx">${esc(s.q)}</p>${s.o.map((o, j) => `<button class="ba-opt" onclick="bossJawab(${j})"><b>${"ABCD"[j]}</b>${esc(o)}</button>`).join("")}`;
  bossHUD();
  let akhir = Date.now() + BOSS_DETIK * 1000, tadi = Date.now(); const idx = BS.i; clearInterval(BS.timer);
  BS.timer = setInterval(() => {
    if (!BS || BS.i !== idx || !$("#batm")) return clearInterval(BS && BS.timer);
    // v1.31.2: waktu hanya berjalan bila pilihan jawaban benar-benar terlihat di layar
    const now = Date.now(), q = $("#baq"), r = q && q.getBoundingClientRect(), op = q && q.querySelector(".ba-opt"), ro = op && op.getBoundingClientRect();
    if (!ro || ro.height < 10 || ro.bottom > innerHeight + 2 || r.top < 0) akhir += now - tadi;
    tadi = now;
    const sisa = Math.max(0, (akhir - Date.now()) / 1000); $("#batm").style.width = (sisa / BOSS_DETIK * 100) + "%"; $("#batm").className = sisa <= 4 ? "hot" : "";
    if (sisa <= 0) bossJawab(-1);
  }, 100);
}
function bossJawab(j) {
  if (!BS || BS.kunci || BS.i >= BS.soal.length) return; BS.kunci = true; clearInterval(BS.timer);
  const s = BS.soal[BS.i], ok = j === s.a, btn = document.querySelectorAll(".ba-opt");
  btn.forEach((b, k) => { b.disabled = true; if (k === s.a) b.classList.add("ok"); else if (k === j) b.classList.add("no"); });
  BS.jawab.push({ i: BS.i, j }); BS.i++;
  if (ok) { BS.hit++; bossSerang(); } else { BS.nyawa--; bossDiserang(j === -1); }
  bossSimpan(); bossHUD();
  const menang = BS.hit >= BS.b[4], kalah = BS.nyawa <= 0 || (!menang && BS.i >= BS.soal.length);
  if (menang || kalah) return setTimeout(() => bossAkhir(menang), ok ? 700 : 1100);
  setTimeout(bossSoalTampil, ok ? 1000 : 1400);
}
function bossSerang() {
  const sl = $("#baslash"), bw = $("#babw"), dm = $("#badmg"), krit = Math.random() < .3;
  sl.className = "ba-slash"; void sl.offsetWidth; sl.className = "ba-slash on" + (Math.random() < .5 ? " r" : "");
  bw.classList.remove("hit"); void bw.offsetWidth; bw.classList.add("hit");
  const n = document.createElement("span"); n.className = "dmg" + (krit ? " krit" : ""); n.textContent = krit ? "CRITICAL!" : ["HIT!", "SLASH!", "-1 HP", "BOOM!"][Math.floor(Math.random() * 4)];
  n.style.left = (35 + Math.random() * 30) + "%"; dm.appendChild(n); setTimeout(() => n.remove(), 1100);
  try { navigator.vibrate && navigator.vibrate(krit ? [40, 30, 80] : 50); } catch {}
}
function bossDiserang(waktu) {
  const ov = $(".bossov"), fl = $(".ba-flash"); if (!ov) return;
  ov.classList.remove("shake"); fl.classList.remove("on"); void ov.offsetWidth; ov.classList.add("shake"); fl.classList.add("on");
  const bw = $("#babw"); bw.classList.remove("atk"); void bw.offsetWidth; bw.classList.add("atk");
  const dm = $("#badmg"), n = document.createElement("span"); n.className = "dmg me"; n.textContent = waktu ? "⏱️ TERLAMBAT! -1 ❤️" : "BOSS MENYERANG! -1 ❤️"; dm.appendChild(n); setTimeout(() => n.remove(), 1200);
  try { navigator.vibrate && navigator.vibrate([150, 60, 250]); } catch {}
}
function bossKeluar() {
  if (BS && !BS.demo && BS.i < BS.soal.length && BS.nyawa > 0 && BS.hit < BS.b[4]) {
    if (!confirmBoss.on) { confirmBoss.on = 1; toast("Keluar sekarang = boss menyerang (-1 ❤️). Ketuk ✕ sekali lagi untuk keluar.", true); setTimeout(() => confirmBoss.on = 0, 3000); return; }
  }
  bossTutupArena(); goReplace("home");
}
function confirmBoss() {}
function bossTutupArena() { if (BS) clearInterval(BS.timer); document.body.classList.remove("bossmode"); const o = $(".bossov"); if (o) o.remove(); }
document.addEventListener("visibilitychange", () => {
  if (document.hidden && BS && !BS.kunci && $("#baq .ba-opt") && BS.i < BS.soal.length && BS.nyawa > 0) { catatErr("boss_keluar", "Aplikasi ke latar belakang saat soal boss", `soal ${BS.i + 1} · nyawa ${BS.nyawa}`); bossJawab(-1); }
});
async function bossAkhir(menang) {
  if (!BS) return; clearInterval(BS.timer);
  const b = BS.b, salah = BS.jawab.filter(x => x.j !== BS.soal[x.i].a).length;
  if (!BS.demo) {
    store.set(bsKey(), null);
    try { const r = await api("selesaiBoss", { id: BS.row.id, menang, benar: BS.hit, salah }); if (r && PF_DK) PF_DK.boss = (PF_DK.boss || []).map(x => x.id === r.id ? r : x); }
    catch (e) { if (PF_DK) PF_DK.boss = (PF_DK.boss || []).map(x => x.id === BS.row.id ? { ...x, status: menang ? "menang" : "kalah" } : x); }
    syncXP(3000);
  }
  menang ? bossTumbang() : bossLolos();
}
function bossTumbang() {
  const ov = $(".bossov"), bw = $("#babw"), [id, nama, , warna, , , title, , kalimat] = BS.b;
  $("#baq").innerHTML = ""; ov.classList.add("final");
  bw.classList.add("dying"); try { navigator.vibrate && navigator.vibrate([80, 40, 80, 40, 120, 40, 160, 40, 600]); } catch {}
  setTimeout(() => {   // pecah jadi ribuan keping
    const img = bw.querySelector("img"), r = img.getBoundingClientRect(), N = 9, frag = document.createElement("div"); frag.className = "ba-frag";
    frag.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const p = document.createElement("i"); const w = r.width / N, h = r.height / N;
      p.style.cssText = `left:${x * w}px;top:${y * h}px;width:${w + 1}px;height:${h + 1}px;background:url(boss-${id}.webp) ${-x * w}px ${-y * h}px/${r.width}px ${r.height}px`;
      const dx = (x - N / 2) * (40 + Math.random() * 90), dy = (y - N / 2) * (40 + Math.random() * 90) - 60;
      p.style.setProperty("--t", `translate(${dx}px,${dy}px) rotate(${(Math.random() * 720 - 360).toFixed(0)}deg) scale(${(Math.random() * .5).toFixed(2)})`); p.style.transitionDelay = (Math.random() * .25).toFixed(2) + "s"; frag.appendChild(p); }
    document.body.appendChild(frag); bw.style.visibility = "hidden"; ov.classList.add("whiteout");
    requestAnimationFrame(() => requestAnimationFrame(() => frag.classList.add("go"))); konfeti(260);
    setTimeout(() => frag.remove(), 2200);
    const t = document.createElement("div"); t.className = "ba-def"; t.innerHTML = `<b>BOSS DEFEATED</b><small>${esc(kalimat)}</small>`; ov.appendChild(t);
  }, 1500);
  setTimeout(() => bossPeti(), 4300);
}
function bossPeti() {
  const ov = $(".bossov"); if (!ov) return; const [id, nama, , , , , title] = BS.b, dk = PF_DK || {};
  const def = ov.querySelector(".ba-def"); if (def) def.classList.add("out");
  const p = document.createElement("div"); p.className = "ba-peti"; p.innerHTML = `<div class="bp-rays"></div><img class="bp-chest" src="boss-peti.webp" alt=""><div class="bp-isi"></div>`; ov.appendChild(p);
  try { navigator.vibrate && navigator.vibrate([60, 60, 60, 60, 80, 60, 400]); } catch {}
  setTimeout(() => {
    p.classList.add("open"); konfeti(200);
    const semua = !BS.demo && bossSemuaTumbang(dk);
    p.querySelector(".bp-isi").innerHTML = `<small>RAMPASAN PERANG</small>
    <div class="bp-it" style="--d:.1s"><span>⚡</span><div><b>+${BOSS_XP_MENANG} XP</b><small>Hadiah menumbangkan ${esc(nama)}</small></div></div>
    <div class="bp-it gold" style="--d:.5s"><span>🏷️</span><div><b>Title langka: “${esc(title)}”</b><small>Hanya bisa didapat dari ${esc(nama)}</small></div></div>
    <div class="bp-it gold" style="--d:.7s"><span class="bp-bk">${bkHtml("boss-" + BS.b[0], avatarInti(S.nama, 46, S.nim), 46)}</span><div><b>Bingkai unik: ${esc(nama)}</b><small>Bingkai avatar khusus boss ini · bisa dipasang di etalase</small></div></div>
    <div class="bp-it" style="--d:.9s"><span>🎁</span><div><b>Kotak Emas</b><small>Siap dibuka sekarang</small></div></div>
    ${semua ? `<div class="bp-it leg" style="--d:1.3s"><img src="bk-annihilator.webp" alt=""><div><b>BOSS ANNIHILATOR!</b><small>Semua boss tumbang · bingkai eksklusif terbuka</small></div></div>` : ""}
    <div class="bp-btn">${BS.demo ? `<button class="btn" onclick="bossTutupArena();goReplace('bossinfo')">Selesai pratinjau</button>` : `<button class="btn" onclick="bossTutupArena();goReplace('home');setTimeout(()=>bukaKotak('h','boss|${BS.row.id}'),700)">🎁 Buka Kotak Emas</button><div class="two"><button class="btn ghost" onclick="bossPasangTitle()">🏷️ Pasang title</button><button class="btn ghost" onclick="bossPasangBingkai()">🖼️ Pasang bingkai</button><button class="btn ghost" onclick="bossBahas()">📖 Pembahasan</button></div>`}</div>`;
  }, 1600);
}
function bossPasangBingkai() { pfSet({ bingkai: "boss-" + BS.b[0] }); bkOf.dk = null; toast(`Bingkai “${BS.b[1]}” terpasang ✨`); }
function bossPasangTitle() { pfSet({ gelar: "boss:" + BS.b[0] }); toast(`Title “${BS.b[6]}” terpasang ✨`); }
function bossLolos() {
  const ov = $(".bossov"), bw = $("#babw"), [id, nama, , , , , , ejek] = BS.b;
  $("#baq").innerHTML = ""; ov.classList.add("lose"); bw.classList.add("laugh");
  try { navigator.vibrate && navigator.vibrate([400, 100, 400]); } catch {}
  setTimeout(() => {
    const t = document.createElement("div"); t.className = "ba-lose";
    t.innerHTML = `<b>KAMU TUMBANG…</b><p>“${esc(ejek)}”</p><small>${esc(nama)} lolos ke dalam kegelapan. Kembali minggu depan untuk boss berikutnya.</small>${BS.demo ? "" : `<div class="bp-it" style="--d:.2s"><span>🎖️</span><div><b>+${BOSS_XP_KALAH} XP</b><small>Hadiah keberanian karena sudah melawan</small></div></div>`}
    <div class="bp-btn"><button class="btn ghost" onclick="bossBahas()">📖 Lihat pembahasan</button><button class="btn" onclick="bossTutupArena();goReplace('${BS.demo ? "bossinfo" : "home"}')">Kembali</button></div>`;
    ov.appendChild(t);
  }, 1800);
}
function bossBahas() {
  const isi = BS.jawab.map((x, n) => { const s = BS.soal[x.i], ok = x.j === s.a;
    return `<div class="card rv ${ok ? "ok" : "no"}"><div class="small muted">${n + 1}. ${ok ? "🗡️ Serangan kena" : x.j === -1 ? "⏱️ Terlambat" : "💥 Diserang boss"}</div><div class="kq">${esc(s.q)}</div><div class="small">Jawaban benar: <b>${esc(s.o[s.a])}</b>${!ok && x.j >= 0 ? `<br>Jawabanmu: ${esc(s.o[x.j])}` : ""}</div>${s.p ? `<div class="small muted" style="margin-top:4px">${esc(s.p)}</div>` : ""}</div>`; }).join("");
  modal(`<h3>📖 Pembahasan boss</h3>${isi}<button class="btn ghost" onclick="closeModal()">Tutup</button>`);
}

// ---------------- RAPOR STASE (bahasa formal, dari data aplikasi) ----------------
// ---------------- GUILD: DPK = Guardian, koas bimbingannya = satu Guild ----------------
const GWARNA = [["#7c2d12", "#f59e0b"], ["#1e3a8a", "#60a5fa"], ["#14532d", "#34d399"], ["#581c87", "#c084fc"], ["#7f1d1d", "#f87171"], ["#134e4a", "#2dd4bf"], ["#78350f", "#fbbf24"], ["#312e81", "#a5b4fc"]];
function dpkIdx(nama) { const i = DPK_LIST.findIndex(n => dpkDari(n) === dpkDari(nama)); return i < 0 ? 0 : i; }
// Lambang monogram DPK: perisai bercahaya berisi inisial, warna khas tiap DPK
function lambang(nama, sz = 72, cls = "") {
  const i = dpkIdx(nama), [a, b] = GWARNA[i % GWARNA.length], id = "lb" + i + "_" + Math.random().toString(36).slice(2, 6);
  return `<svg class="lambang ${cls}" width="${sz}" height="${Math.round(sz * 1.15)}" viewBox="0 0 100 115" aria-label="Lambang ${esc(dpkDari(nama))}">
  <defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
  <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c2"/><stop offset=".45" stop-color="#f5c451"/><stop offset="1" stop-color="#8a5a12"/></linearGradient>
  <radialGradient id="${id}r" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <path d="M50 2 L95 17 V55 C95 83 74 101 50 113 C26 101 5 83 5 55 V17 Z" fill="url(#${id}g)"/>
  <path d="M50 10 L87 22.5 V55 C87 78 70 93 50 104 C30 93 13 78 13 55 V22.5 Z" fill="url(#${id}a)"/>
  <path d="M50 10 L87 22.5 V55 C87 78 70 93 50 104 C30 93 13 78 13 55 V22.5 Z" fill="url(#${id}r)"/>
  <path d="M50 16 l3 6 6.5 1 -4.7 4.5 1.1 6.5 -5.9 -3.1 -5.9 3.1 1.1 -6.5 -4.7 -4.5 6.5 -1z" fill="url(#${id}g)"/>
  <text x="50" y="75" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="34" fill="#fff8dc" stroke="rgba(0,0,0,.35)" stroke-width="1">${esc(inisial(nama))}</text></svg>`;
}
function guildNama(dpk) { return "Guild " + dpkDari(dpk); }
function guildData(d, dpk) {
  const lb = d.lb || {}, lv = lb.level || [], ang = lv.filter(x => x.dpk === dpk), gs = lb.guilds || [];
  const row = (d.guild || []).find(g => g.dpk === dpk) || { dpk, n: ang.length, master: ang.length === 1 ? String(ang[0].nim) : "", masterNama: ang.length === 1 ? ang[0].nama : "", sudah: [], pilihanku: "", sambutan: "" };
  const rank = gs.findIndex(g => g.dpk === dpk);
  return { dpk, ang, row, rank: rank + 1, gr: gs[rank] || null, total: gs.length };
}
function questN(ang) { return ang.reduce((a, x) => a + Math.min(3, x.q || 0), 0); }
function sambutanDef(dpk) { return `Selamat datang di Guild ${dpkDari(dpk)}. Siapkan diri untuk bimbingan perdana — belajar dengan sungguh-sungguh dan saling bantu sesama anggota!`; }
function ujianSaya(d) { return (d.ujian || []).find(u => sameNim(u.nim, S.nim)); }

// ---- Kartu DPK terbuka & Guild terbentuk ----
function revealCek(dk) {
  if (!S || S.role !== "koas" || !S.dpk || !dk || dk.server < 19) return;
  const key = "reveal_" + S.gelombangId + "_" + normNim(S.nim);
  if (store.get(key) === S.dpk || revealCek.pending) return;
  revealCek.pending = true;                       // achievement & pop-up lain menunggu kartu DPK selesai
  let n = 0; const coba = () => {
    if (($("#modal").classList.contains("open") || $(".tur") || $(".gov") || $(".bossov")) && n++ < 200) return setTimeout(coba, 600);
    store.set(key, S.dpk); dpkReveal(dk);
  };
  coba();
}
function dpkReveal(dk) {
  const g = guildData(dk, S.dpk), ov = document.createElement("div"), gelar = (S.dpk.match(/,\s*(.*)$/) || [, ""])[1];
  ov.className = "gov rvov";
  ov.innerHTML = `<div class="rv-rays"></div><small class="rv-t1">YOUR GUARDIAN HAS BEEN CHOSEN</small>
  <div class="rv-card" onclick="rvBalik()"><div class="rv-in"><div class="rv-back"><span>?</span><small>ketuk kartu</small></div>
  <div class="rv-front">${lambang(S.dpk, 96, "rv-lam")}<small>GUILD GUARDIAN</small><h2>${esc(dpkDari(S.dpk))}</h2>${gelar ? `<span class="rv-gel">${esc(gelar)}</span>` : ""}
  <p class="rv-q">“${esc(g.row.sambutan || sambutanDef(S.dpk))}”</p></div></div></div>
  <div class="rv-step2"><h2>GUILD ${esc(dpkDari(S.dpk).toUpperCase())}<br><small>HAS BEEN FORMED!</small></h2>
  <div class="rv-ang">${(g.ang.length ? g.ang : [{ nim: S.nim, nama: S.nama }]).map((x, i) => `<span style="animation-delay:${.3 + i * .28}s">${avatar(x.nama, 54, x.nim)}<b>${esc(sameNim(x.nim, S.nim) ? "Kamu" : x.nama.split(" ")[0])}</b></span>`).join("")}</div>
  <p class="rv-sub">${g.ang.length > 1 ? `${g.ang.length} anggota di bawah perlindungan ${esc(dpkDari(S.dpk))}` : `Kamu anggota pertama — teman satu bimbingan akan bergabung di sini`}</p>
  <div class="two"><button class="btn ghost" onclick="govTutup()">Nanti</button><button class="btn" onclick="govTutup();go('guild')">🏰 Masuk Markas Guild</button></div></div>
  <button class="btn rv-lanjut" onclick="rvLanjut()">Lanjut ›</button>`;
  document.body.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add("go"));
  rvBalik.t = setTimeout(rvBalik, 2200);
}
function rvBalik() {
  clearTimeout(rvBalik.t); const ov = $(".gov.rvov"); if (!ov || ov.classList.contains("gflip")) return;
  ov.classList.add("gflip"); setTimeout(() => { konfeti(160); try { navigator.vibrate && navigator.vibrate([80, 40, 80, 40, 260]); } catch {} }, 450);
}
function rvLanjut() { const ov = $(".gov.rvov"); if (!ov) return; if (!ov.classList.contains("gflip")) return rvBalik(); ov.classList.add("s2"); setTimeout(() => konfeti(120), 900); }
function govTutup() { const o = $(".gov"); if (o) { o.classList.add("out"); setTimeout(() => { o.remove(); revealCek.pending = false; }, 400); } }

// ---- Guardian's Decree: pengumuman DPK tampil sebagai gulungan titah yang harus dibaca ----
function decreeBelum(dk) { return (dk.pengumuman || []).filter(x => x.untuk && x.untuk === S.dpk && !String(x.baca || "").split(",").some(n => sameNim(n, S.nim)) && !store.get("dec_" + x.id)); }
function decreeCek(dk) {
  if (!S || S.role !== "koas" || !S.dpk || !dk || dk.server < 19 || decreeCek.pending) return;
  const list = decreeBelum(dk); if (!list.length) return;
  decreeCek.pending = true; let n = 0;
  const coba = () => {
    if (($("#modal").classList.contains("open") || $(".tur") || $(".gov") || $(".bossov") || revealCek.pending) && n++ < 200) return setTimeout(coba, 600);
    decreeTampil(list, 0);
  };
  coba();
}
function decreeTampil(list, i) {
  const x = list[i], ov = document.createElement("div");
  ov.className = "gov decov";
  ov.innerHTML = `<div class="rv-rays"></div><small class="rv-t1">📜 GUARDIAN'S DECREE</small><p class="dec-sub">Titah dari ${esc(dpkDari(x.oleh || S.dpk))}${list.length > 1 ? ` · ${i + 1} dari ${list.length}` : ""}</p>
  <div class="dec-scroll"><i class="dec-rod"></i><div class="dec-paper"><div class="dec-isi">${esc(x.isi).replace(/\n/g, "<br>")}</div><span class="dec-ttd">— ${esc(dpkDari(x.oleh || S.dpk))} · ${jam(x.waktu)}</span><div class="dec-seal">${lambang(S.dpk, 54)}</div></div><i class="dec-rod"></i></div>
  <button class="btn dec-ok" onclick="decreeOk(${i})">📜 Titah diterima</button>`;
  document.body.appendChild(ov); decreeTampil.list = list;
  requestAnimationFrame(() => ov.classList.add("go"));
  try { navigator.vibrate && navigator.vibrate([200, 100, 200, 100, 400]); } catch {}
}
function decreeOk(i) {
  const list = decreeTampil.list || [], x = list[i]; if (x) { store.set("dec_" + x.id, 1); api("bacaPengumuman", { ids: [x.id] }).catch(() => {}); }
  const o = $(".gov.decov"); if (o) { o.classList.add("out"); setTimeout(() => { o.remove(); if (i + 1 < list.length) decreeTampil(list, i + 1); else { decreeCek.pending = false; const pc = $("#pgcard .dec.baru"); if (pc) pc.classList.remove("baru"); } }, 400); }
}
// ---- Guild Master: pengumuman pemenang ----
function masterCek(d, g) {
  if (!g || !g.row.master || g.ang.length < 2) return;
  const key = "gm_" + (S.gid || S.gelombangId) + "_" + dpkIdx(g.dpk) + "_" + normNim(S.nim || S.nama);
  if (store.get(key) === g.row.master) return;
  store.set(key, g.row.master);
  const m = g.ang.find(x => sameNim(x.nim, g.row.master)) || { nama: g.row.masterNama, nim: g.row.master }, ov = document.createElement("div");
  ov.className = "gov gm";
  ov.innerHTML = `<div class="rv-rays"></div><small class="rv-t1">THE GUILD HAS SPOKEN</small><div class="gm-crown">👑</div><div class="gm-av">${avatar(m.nama, 110, m.nim)}</div>
  <h2>${esc(m.nama)}</h2><p class="rv-sub">Guild Master ${esc(guildNama(g.dpk))}${sameNim(m.nim, S.nim) ? " — itu kamu! 🎉" : ""}</p><button class="btn" onclick="govTutup()">Hidup Guild Master! 🔥</button>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add("go"));
  setTimeout(() => { konfeti(200); try { navigator.vibrate && navigator.vibrate([120, 60, 300]); } catch {} }, 1100);
}
function voteBuka() {
  const d = CACHE.gd, g = d && guildData(d, S.dpk); if (!g) return;
  modal(`<div class="center"><div style="font-size:44px">👑</div><h3>Choose your Guild Master</h3><p class="small muted">Pilih satu teman sebagai ketua Guild. Tidak bisa memilih diri sendiri. Voting ditutup saat semua anggota memilih atau otomatis 24 jam setelah suara pertama. Suara seri → XP tertinggi.</p></div>
  ${g.ang.filter(x => !sameNim(x.nim, S.nim)).map(x => `<button class="row sel" onclick="votePilih('${esc(x.nim)}',this.dataset.n)" data-n="${esc(x.nama)}">${avatar(x.nama, 40, x.nim)}<div><b>${esc(x.nama)}</b><span class="small muted">${emblem(x.xp, 16)} ${x.xp || 0} XP · ${Math.min(3, x.q || 0)}/3 quest</span></div><span class="go">›</span></button>`).join("")}
  <button class="btn ghost" onclick="closeModal()">Nanti saja</button>`);
}
async function votePilih(nim, nama) {
  if (!(await ask(`Pilih ${nama} sebagai Guild Master? Suara tidak bisa diubah.`))) return voteBuka();
  await run(() => api("voteGuild", { calon: nim })); dcClear(); toast("Suaramu tercatat 🗳️"); render();
}

// ---- Gerbang Final Judgment ----
function gateHtml(q, siap) {
  const k = KATEGORI;
  return `<div class="gate ${siap ? "open" : ""}"><img src="gate.webp" alt="Gerbang The Guardian's Final Judgment">${[0, 1, 2].map(i => `<i class="sk s${i + 1} ${q[i] ? "on" : ""}" title="${esc(k[i].quest)}">${k[i].ic}</i>`).join("")}<div class="gbeam"></div>${siap ? `<b class="gopen">UNSEALED</b>` : ""}</div>`;
}
function questCards(sy) {
  return sy.list.map(x => `<button class="qrow ${x.ok ? "ok" : ""}" style="--kc:${x.k.warna}" onclick="go('tugas')"><span class="qic">${x.ok ? "✅" : x.k.ic}</span><div><b>${esc(x.k.quest)}</b><small>(${esc(x.k.asli)})</small><span class="small muted">${x.ok ? "Quest Complete" : esc(x.ket)}</span></div><span class="go">›</span></button>`).join("");
}
function judgmentHtml(d, siap) {
  const u = ujianSaya(d), dr = S.dpk ? dpkDari(S.dpk) : "DPK";
  if (!siap) return `<p class="small muted center">🔒 Gerbang tersegel. Selesaikan ketiga Guild Quest untuk membuka <b>The Guardian's Final Judgment</b>.</p>`;
  if (!u) return `<div class="fj"><b>⚖️ The Guardian's Final Judgment</b><p class="small">Gerbang terbuka! Hubungi ${esc(dr)} untuk menjadwalkan ujian akhir. Setelah ujian selesai, tekan tombol di bawah.</p><button class="btn" onclick="laporUjian()">⚖️ Saya telah menjalani Final Judgment</button></div>`;
  if (u.status === "dikonfirmasi") return `<div class="fj ok"><b>✅ ASCENDED</b><p class="small">Final Judgment dikonfirmasi oleh ${esc(dpkDari(u.oleh))} · ${tgl(u.konfirmasi)}</p></div>`;
  if (u.status === "otomatis") return `<div class="fj ok"><b>✅ Final Judgment selesai</b><p class="small muted">Dilaporkan koas · ${tgl(u.lapor)}</p></div>`;
  return `<div class="fj wait"><b>⏳ Menunggu konfirmasi Guardian</b><p class="small muted">Dilaporkan ${jam(u.lapor)}. ${esc(dr)} akan mengonfirmasi; bila belum sampai akhir gelombang, status otomatis selesai.</p></div>`;
}
async function laporUjian() {
  if (!(await ask("Kamu sudah menjalani ujian akhir dengan DPK? Laporan ini akan dikirim ke DPK untuk dikonfirmasi."))) return;
  await run(() => api("laporUjian")); dcClear(); konfeti(140); toast("Laporan terkirim ke Guardian ⚖️"); render();
}

// ---- Dragon Scroll ----
function scrollTulis() {
  modal(`<div class="center"><img src="dragon.webp" alt="" style="width:150px"><h3>🐉 Dragon Scroll</h3></div>
  <div class="perkamen"><textarea id="scr" rows="5" maxlength="1000" placeholder="Tulis pertanyaanmu untuk Guardian… mis. Dok, untuk case review boleh pakai pasien dari IGD?"></textarea></div>
  <p class="small muted">📮 Pesan ini akan disampaikan langsung kepada DPK pembimbingmu <b>${esc(dpkDari(S.dpk))}</b>. Pertanyaan & balasannya bisa dibaca seluruh anggota Guild.</p>
  <div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="scrollKirim()">🐉 Kirim dengan naga</button></div>`);
  setTimeout(() => { const t = $("#scr"); if (t) t.focus(); }, 200);
}
async function scrollKirim() {
  const isi = ($("#scr").value || "").trim(); if (!isi) return toast("Tulis pertanyaannya dulu", true);
  await run(() => api("kirimScroll", { isi })); closeModal(); dcClear();
  const ov = document.createElement("div"); ov.className = "gov drg";
  ov.innerHTML = `<div class="drg-scroll"><span>📜</span></div><img class="drg-img" src="dragon.webp" alt=""><p class="drg-t">Suratmu sedang diterbangkan ke ${esc(dpkDari(S.dpk))}…</p>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add("go"));
  try { navigator.vibrate && navigator.vibrate([60, 60, 60, 60, 200]); } catch {}
  setTimeout(() => { govTutup(); render(); }, 3600);
}
function scrollList(list, bisaBalas) {
  if (!list.length) return `<p class="small muted center">Belum ada surat. ${S.role === "koas" ? "Kirim pertanyaan pertamamu!" : ""}</p>`;
  return list.map(s => `<div class="scr ${s.balasan ? "dibalas" : ""}"><div class="scr-q"><span class="small muted">📜 ${esc(s.nama)} · ${jam(s.waktu)}</span><div>${esc(s.isi).replace(/\n/g, "<br>")}</div></div>
  ${s.balasan ? `<div class="scr-a"><small>${S.role === "koas" ? "🛡️ GUARDIAN'S REPLY" : "Balasan Anda"} · ${jam(s.waktuBalas)}</small><div>${esc(s.balasan).replace(/\n/g, "<br>")}</div></div>`
    : bisaBalas ? `<div class="scr-b"><textarea id="bl_${s.id}" rows="2" placeholder="Tulis balasan…"></textarea><button class="btn sm" onclick="scrollBalas('${s.id}')">Kirim balasan</button></div>` : `<p class="small muted" style="margin:6px 0 0">⏳ Menunggu balasan Guardian…</p>`}</div>`).join("");
}
async function scrollBalas(id) {
  const t = $("#bl_" + id), isi = t ? t.value.trim() : ""; if (!isi) return toast("Balasan kosong", true);
  await run(() => api("balasScroll", { id, balasan: isi })); dcClear(); toast("Balasan terkirim ✓"); render();
}

// ---- Markas Guild ----
function anggotaHtml(g, tampilNilai) {
  const nil = {}; ((g.gr && g.gr.anggota) || []).forEach(a => nil[normNim(a.nim)] = a.nilai);
  return g.ang.slice().sort((a, b) => (nil[normNim(b.nim)] || 0) - (nil[normNim(a.nim)] || 0)).map(x => `<div class="row gm-row ${S.role === "koas" && sameNim(x.nim, S.nim) ? "me" : ""}" onclick="profilTeman('${esc(x.nim)}')">${avatar(x.nama, 40, x.nim)}<div><b>${sameNim(x.nim, g.row.master) ? "👑 " : ""}${esc(x.nama)}</b>
  <span class="small muted">${emblem(x.xp, 15)} ${x.xp || 0} XP · ${KATEGORI.map((k, i) => `<i class="qd ${(x.qs ? x.qs[i] : i < (x.q || 0)) ? "on" : ""}">${k.ic}</i>`).join("")} ${Math.min(3, x.q || 0)}/3</span></div>${tampilNilai && nil[normNim(x.nim)] !== undefined ? `<span class="gnil">${nil[normNim(x.nim)]}</span>` : ""}</div>`).join("");
}
function rankHtml(gs, saya) {
  if (!gs || !gs.length) return `<p class="small muted">Peringkat muncul setelah koas memilih DPK.</p>`;
  return gs.map((g, i) => `<button class="row grk ${g.dpk === saya ? "me" : ""}" onclick="go('guild/${dpkIdx(g.dpk)}')"><span class="grn">${["🥇", "🥈", "🥉"][i] || "#" + (i + 1)}</span>${lambang(g.dpk, 30)}<div><b>${esc(guildNama(g.dpk))}</b><span class="small muted">${g.n} anggota · rata-rata ${g.rata} · kompak +${g.kompak}</span></div><span class="gsk">${g.skor}</span></button>`).join("")
    + `<details class="small muted"><summary>Cara penilaian</summary><p>Nilai tiap koas = 40% rata-rata kuis + 30% XP (dibanding XP tertinggi gelombang) + 30% Guild Quest selesai. Nilai Guild = <b>rata-rata</b> nilai anggota, jadi Guild kecil maupun besar sama-sama adil. Bonus <b>Kekompakan</b> maks +5: semakin sering seluruh anggota mengerjakan kuis di hari yang sama.</p></details>`;
}
ROUTES.guild = async (p) => {
  const staf = isStaff();
  let dpk = staf ? (p !== undefined && p !== "" ? DPK_LIST[+p] : (isDpk() ? S.nama : "")) : (p !== undefined && p !== "" ? DPK_LIST[+p] : S.dpk);
  if (!dpk) { if (staf) return go("guilds"); return shell("Markas Guild", kosong("Belum punya Guild", "Pilih DPK dulu — DPK-mu akan menjadi Guardian Guild-mu.", "kosong") + `<button class="btn" onclick="go('dpk')">🎓 Pilih DPK</button>`); }
  const milik = !staf && dpk === S.dpk;
  shell("Markas Guild", `<div class="gh"><img class="gh-bg" src="guildhall.webp" alt=""><div class="gh-lam">${lambang(dpk, 92)}</div>
  <div class="gh-txt"><small>UNDER THE PROTECTION OF</small><h2>${esc(dpkDari(dpk))}</h2><span>🛡️ Guild Guardian</span></div></div><div id="gw">${SK(3)}</div>`);
  await live(staf ? "dashboardStaff" : "dashboardKoas", staf ? { gelombangId: S.gid } : {}, (d, dariCache) => {
    const el = $("#gw"); if (!el) return;
    CACHE.gd = d; const g = guildData(d, dpk), row = g.row, gs = (d.lb || {}).guilds || [];
    const lama = d.server < 19;
    const decree = (d.pengumuman || []).filter(x => x.untuk === dpk);
    const scroll = (d.scroll || []).filter(s => s.dpk === dpk);
    let qHtml = "";
    if (milik) {
      const sy = syaratUjian(d.tugas, d.pembagian, S.nim, d.presentasi), q = sy.list.map(x => x.ok);
      qHtml = `<div class="card"><div class="lbh"><b>⚔️ Guild Quests</b><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.done}/3</span></div><p class="small muted" style="margin-top:0">Wajib untuk tiap koas sebelum ujian akhir. Bisa dikerjakan sendiri atau lewat Party (atur di menu <button class="lnk" onclick="go('pembagian')">Quest Party ›</button>).</p>
      ${gateHtml(q, sy.siap)}${questCards(sy)}${judgmentHtml(d, sy.siap)}</div>`;
      const gk = "gate_" + S.gelombangId + "_" + normNim(S.nim);
      if (sy.siap && !dariCache && !store.get(gk)) { store.set(gk, 1); setTimeout(() => { const gt = $(".gate"); if (gt) gt.classList.add("burst"); konfeti(220); try { navigator.vibrate && navigator.vibrate([200, 80, 200, 80, 500]); } catch {} }, 700); }
    }
    const belumPilih = milik && g.ang.length > 1 && !row.master && !row.pilihanku;
    const masterHtml = row.master ? `<div class="gmst"><span class="gmc">👑</span>${avatar(row.masterNama || "?", 44, row.master)}<div><small>GUILD MASTER</small><b>${esc(row.masterNama)}</b></div></div>`
      : g.ang.length < 2 ? "" : `<div class="gmst vote"><span class="gmc">🗳️</span><div><small>PEMILIHAN GUILD MASTER</small><b>${row.sudah.length}/${g.ang.length} anggota sudah memilih</b><span class="small muted">${row.mulai ? "Ditutup otomatis " + jam(new Date(new Date(row.mulai).getTime() + 864e5)) : "Belum ada suara masuk"}</span></div>${belumPilih ? `<button class="btn sm" onclick="voteBuka()">Pilih</button>` : milik ? `<span class="small muted">✓ sudah memilih</span>` : ""}</div>`;
    el.innerHTML = (lama ? `<p class="small muted center">Fitur Guild aktif setelah server diperbarui (v19).</p>` : "") + `
    <div class="card gstat"><div><b>${g.rank ? "#" + g.rank : "–"}</b><small>dari ${g.total || "–"} Guild</small></div><div><b>${g.gr ? g.gr.skor : "–"}</b><small>skor Guild</small></div><div><b>${questN(g.ang)}/${g.ang.length * 3}</b><small>quest selesai</small></div><div><b>+${g.gr ? g.gr.kompak : 0}</b><small>kekompakan</small></div></div>
    ${masterHtml}
    ${row.sambutan || milik ? `<div class="card gsam"><small>🛡️ PESAN GUARDIAN</small><p>“${esc(row.sambutan || sambutanDef(dpk))}”</p></div>` : ""}
    <div class="card"><div class="lbh"><b>🛡️ Anggota Guild · ${g.ang.length}</b></div>${anggotaHtml(g, true) || `<p class="small muted">Belum ada anggota.</p>`}</div>
    ${qHtml}${milik ? kitabHtml(d) : ""}
    <div class="card"><div class="lbh"><b>📜 Guardian's Decree</b></div>${decree.length ? decree.slice(0, 5).map(x => `<div class="pgi dec"><div>${esc(x.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${jam(x.waktu)}${staf ? ` · dibaca ${String(x.baca || "").split(",").filter(Boolean).length}/${g.ang.length}` : ""}</span></div>`).join("") : `<p class="small muted">Belum ada titah dari Guardian.</p>`}</div>
    <div class="card"><div class="lbh"><b>🐉 Papan Dragon Scroll</b>${milik ? `<button class="btn sm" onclick="scrollTulis()">✍️ Tulis</button>` : ""}</div>${scrollList(scroll, isDpk() && dpk === S.nama)}</div>
    <div class="card"><div class="lbh"><b>🏆 Peringkat Guild</b></div>${rankHtml(gs, dpk)}</div>`;
    if (milik && !dariCache) {
      const belum = decree.filter(x => !String(x.baca || "").split(",").some(n => sameNim(n, S.nim))).map(x => x.id);
      if (belum.length) api("bacaPengumuman", { ids: belum }).catch(() => {});
      store.set("gseen_" + normNim(S.nim), scroll.filter(s => s.balasan).length + "|" + decree.length);
      setTimeout(() => { masterCek(d, g); if (belumPilih && !$("#modal").classList.contains("open")) voteBuka(); }, 500);
    }
  });
};
ROUTES.guilds = async () => {
  shell("Peringkat Guild", `<div id="gl">${SK(3)}</div>`);
  const staf = isStaff();
  await live(staf ? "dashboardStaff" : "dashboardKoas", staf ? { gelombangId: S.gid } : {}, d => {
    const el = $("#gl"); if (!el) return; const gs = (d.lb || {}).guilds || [];
    const tanpa = ((d.lb || {}).level || []).filter(x => !x.dpk);
    el.innerHTML = `<div class="card">${rankHtml(gs, staf ? (isDpk() ? S.nama : "") : S.dpk)}</div>${staf && tanpa.length ? `<div class="card"><b>⚠️ Belum punya Guild (belum memilih DPK)</b><p class="small">${esc(tanpa.map(x => x.nama).join(", "))}</p></div>` : ""}`;
  });
};
// Kartu Guild di beranda koas
function guildCard(dk) {
  const el = $("#guildcard"); if (!el) return;
  if (!S.dpk || !dk || dk.server < 19) { el.innerHTML = ""; return; }
  const g = guildData(dk, S.dpk), scroll = (dk.scroll || []), decree = (dk.pengumuman || []).filter(x => x.untuk === S.dpk);
  const [nb, nd] = String(store.get("gseen_" + normNim(S.nim), "0|0")).split("|").map(Number), baru = Math.max(0, scroll.filter(s => s.balasan).length - nb) + Math.max(0, decree.length - nd);
  const vote = g.ang.length > 1 && !g.row.master && !g.row.pilihanku;
  el.innerHTML = `<button class="gcard" onclick="go('guild')">${lambang(S.dpk, 46)}<div><small>🏰 MARKAS GUILD</small><b>${esc(guildNama(S.dpk))}</b><span>${g.rank ? `🏆 Peringkat #${g.rank} dari ${g.total}` : "🏆 –"} · ⚔️ Quest ${questN(g.ang)}/${g.ang.length * 3}${vote ? " · 🗳️ <b>Pilih Guild Master!</b>" : g.row.master ? ` · 👑 ${esc(String(g.row.masterNama || "").split(" ")[0])}` : ""}</span></div>${baru ? `<i class="gbadge">${baru}</i>` : `<span class="go">›</span>`}</button>`;
}

// ---- Sisi DPK: halaman formal "Koas Bimbingan Saya" ----
ROUTES.bimbingan = async () => {
  if (!isDpk()) return go("guilds");
  shell("Koas Bimbingan Saya", `<div id="bw">${SK(3)}</div>`);
  await live("dashboardStaff", { gelombangId: S.gid }, d => {
    const el = $("#bw"); if (!el) return;
    const g = guildData(d, S.nama), uj = (d.ujian || []).filter(u => u.dpk === S.nama), sc = (d.scroll || []).filter(s => s.dpk === S.nama);
    const pg = (d.pengumuman || []).filter(x => x.untuk === S.nama), belum = sc.filter(s => !s.balasan), tunggu = uj.filter(u => u.status === "dilaporkan");
    el.innerHTML = `<div class="card bmhd">${lambang(S.nama, 54)}<div><b>${g.ang.length} koas bimbingan</b><span class="small muted">${g.row.master ? "Ketua kelompok (Guild Master): " + esc(g.row.masterNama) : g.ang.length > 1 ? "Ketua kelompok sedang dipilih koas" : ""}</span><button class="lnk" onclick="go('guild/${dpkIdx(S.nama)}')">Lihat tampilan Markas Guild ›</button></div></div>
    <div class="card"><b>🎓 Konfirmasi Ujian Akhir</b>${tunggu.length ? tunggu.map(u => `<div class="row"><div><b>${esc(u.nama)}</b><span class="small muted">Melaporkan telah ujian · ${jam(u.lapor)}</span></div><button class="btn sm" onclick="konfUjian('${esc(u.nim)}',this.dataset.n)" data-n="${esc(u.nama)}">Konfirmasi</button></div>`).join("") : `<p class="small muted">Tidak ada laporan yang menunggu konfirmasi.</p>`}
    ${uj.filter(u => u.status !== "dilaporkan").map(u => `<div class="mrow"><span>✅ ${esc(u.nama)}</span><span class="small muted">${u.status === "dikonfirmasi" ? "dikonfirmasi " + tgl(u.konfirmasi) : "selesai otomatis"}</span></div>`).join("")}</div>
    <div class="card"><b>✉️ Pertanyaan dari Koas Bimbingan</b>${belum.length ? `<span class="bdg amber" style="margin-left:6px">${belum.length} belum dibalas</span>` : ""}<div style="margin-top:8px">${scrollList(sc, true)}</div></div>
    <div class="card"><b>📢 Pengumuman untuk Koas Bimbingan</b><p class="small muted">Hanya terlihat oleh koas bimbingan Anda.</p><textarea id="pgg" rows="3" placeholder="mis. Bimbingan perdana Senin pukul 13.00 di ruang anestesi"></textarea><button class="btn" onclick="kirimPgGuild()">Kirim pengumuman</button>
    ${pg.map(x => { const b = String(x.baca || "").split(",").filter(Boolean), nm = g.ang.filter(a => b.some(n => sameNim(n, a.nim))).map(a => a.nama.split(" ")[0]);
      return `<div class="pgi"><div>${esc(x.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${jam(x.waktu)} · dibaca ${nm.length}/${g.ang.length}${nm.length ? ": " + esc(nm.join(", ")) : ""}</span> <button class="lnk" onclick="hapusPg('${x.id}')">Hapus</button></div>`; }).join("")}</div>
    ${kisiCard(d)}${kisiPengelolaCard(d)}
    <div class="card"><b>📝 Kalimat sambutan</b><p class="small muted">Tampil di kartu perkenalan saat koas memilih Anda sebagai DPK.</p><textarea id="sam" rows="2" maxlength="200">${esc(g.row.sambutan || "")}</textarea><button class="btn ghost" onclick="simpanSambutan()">Simpan</button></div>
    <div class="card"><b>Daftar koas</b>${anggotaHtml(g, false) || `<p class="small muted">Belum ada koas yang memilih Anda sebagai DPK.</p>`}</div>`;
  });
};
async function konfUjian(nim, nama) { if (!(await ask(`Konfirmasi bahwa ${nama} telah menjalani ujian akhir?`))) return; await run(() => api("konfirmasiUjian", { gelombangId: S.gid, nim })); dcClear(); toast("Ujian dikonfirmasi ✓"); render(); }
async function kirimPgGuild() { const isi = $("#pgg").value.trim(); if (!isi) return toast("Isi pengumuman kosong", true); await run(() => api("addPengumuman", { gelombangId: S.gid, isi, guild: true })); dcClear(); toast("Pengumuman terkirim ✓"); render(); }
// ---- Kisi-kisi ujian lisan dari DPK (v1.30) ----
function kisiCard(d) {
  if (d.server < 20) return "";
  const milik = (d.kisi || []).filter(k => k.dpk === S.nama);
  return `<div class="card"><b>🗝️ Kisi-kisi Ujian Lisan</b><p class="small muted">Silakan tuliskan pokok bahasan atau contoh pertanyaan yang biasa Anda ajukan saat ujian lisan, dengan format bebas. Kisi-kisi ini <b>bersifat rahasia</b> (tidak dapat dilihat koas) dan akan diolah menjadi soal pilihan ganda yang keluar di <b>kuis harian semua koas</b>. Petunjuk "Bisikan Angel of Wisdom" hanya muncul untuk <b>koas bimbingan Anda</b>.</p>
  <textarea id="kisi" rows="6" placeholder="Contoh:\n1. Primary dan secondary survey pada trauma\n2. Interpretasi analisis gas darah\n3. Penanganan syok hemoragik"></textarea><button class="btn" onclick="kirimKisi()">Kirim kisi-kisi</button>
  ${milik.length ? `<div class="sec" style="margin-top:10px">Riwayat kiriman Anda</div>` + milik.map(k => `<details class="bsk"><summary>${tgl(k.waktu)} · ${k.status === "diolah" ? "✅ sudah diolah menjadi soal Bisikan" : "⏳ menunggu diolah"}</summary><div class="small" style="white-space:pre-wrap">${esc(k.isi)}</div></details>`).join("") : ""}</div>`;
}
function kisiPengelolaCard(d) {
  if (d.server < 20 || !d.pengelolaBisikan) return "";
  const list = (d.kisi || []).filter(k => k.dpk !== S.nama), baru = list.filter(k => k.status !== "diolah").length;
  return `<div class="card"><b>👼 Kisi-kisi Masuk</b>${baru ? `<span class="bdg amber" style="margin-left:6px">${baru} belum diolah</span>` : ""}<p class="small muted">Khusus pengelola Bisikan. Setiap kiriman tersimpan sebagai Google Doc di Drive Anda. Olah menjadi soal di Sheet "Bank Soal Bisikan" (kolom dpk diisi nama DPK pengirim), lalu tandai sudah diolah.</p>
  <div class="lvlnk"><a class="lnk" href="${esc(d.bankUrl)}" target="_blank" rel="noopener">📊 Buka Bank Soal Bisikan ›</a><a class="lnk" href="${esc(d.kisiFolderUrl)}" target="_blank" rel="noopener">📁 Folder kisi-kisi ›</a></div>
  ${list.length ? list.map(k => `<div class="pgi"><b>${esc(dpkDari(k.dpk))}</b> <span class="small muted">· ${jam(k.waktu)}</span>${k.status === "diolah" ? ` <span class="bdg">✅ diolah</span>` : ` <span class="bdg amber">baru</span>`}
    <details class="bsk"><summary>Lihat isi</summary><div class="small" style="white-space:pre-wrap">${esc(k.isi)}</div></details>
    ${k.docUrl ? `<a class="lnk" href="${esc(k.docUrl)}" target="_blank" rel="noopener">Buka di Drive ›</a> ` : ""}<button class="lnk" onclick="tandaiKisi('${esc(k.id)}','${k.status === "diolah" ? "baru" : "diolah"}')">${k.status === "diolah" ? "Batalkan tanda" : "Tandai sudah diolah"}</button></div>`).join("")
    : `<p class="small center">Belum ada kisi-kisi dari DPK lain.</p>`}</div>`;
}
async function kirimKisi() {
  const isi = $("#kisi").value.trim(); if (isi.length < 5) return toast("Kisi-kisi masih kosong", true);
  if (!(await ask("Kirim kisi-kisi ujian lisan ini? Isinya bersifat rahasia dan tidak dapat dilihat koas."))) return;
  await run(() => api("kirimKisi", { gelombangId: S.gid, isi })); dcClear(); toast("Kisi-kisi terkirim ✓ Terima kasih, Dok"); render();
}
async function tandaiKisi(id, status) { await run(() => api("setKisi", { gelombangId: S.gid, id, status })); dcClear(); toast(status === "diolah" ? "Ditandai sudah diolah ✓" : "Tanda dibatalkan"); render(); }
async function simpanSambutan() { await run(() => api("setSambutan", { gelombangId: S.gid, sambutan: $("#sam").value.trim() })); dcClear(); toast("Sambutan disimpan ✓"); }
function bimbinganBadge(d) {
  const b = $("#bmBadge"); if (!b || !isDpk()) return;
  const n = (d.scroll || []).filter(s => s.dpk === S.nama && !s.balasan).length + (d.ujian || []).filter(u => u.dpk === S.nama && u.status === "dilaporkan").length;
  b.textContent = n || ""; b.style.display = n ? "" : "none";
}
// Syarat achievement Guild (tanpa XP)
function achGuild(dk, lb, akhir) {
  const g = S.dpk && dk.server >= 19 ? guildData({ lb: lb || dk.lb, guild: dk.guild }, S.dpk) : null, a = g ? g.ang : [];
  const tg = a.map(x => new Set(x.tg || [])), bj = a.map(x => new Set(x.bj || [])), u = ujianSaya(dk);
  return {
    gfounded: [g ? 1 : 0, 1], gmaster: [g && sameNim(g.row.master, S.nim) ? 1 : 0, 1],
    gscroll: [(dk.scroll || []).some(s => sameNim(s.nim, S.nim)) ? 1 : 0, 1],
    gfullparty: [a.length >= 2 && [...tg[0]].some(d => tg.every(s => s.has(d))) ? 1 : 0, 1],
    gnoleft: [a.length && a.every(x => (x.q || 0) >= 3) ? 1 : 0, 1],
    gbossparty: [a.length >= 2 && [...bj[0]].some(d => bj.every(s => s.has(d))) ? 1 : 0, 1],
    glegend: [akhir && g && g.rank === 1 ? 1 : 0, 1], gascended: [u && (u.status === "dikonfirmasi" || u.status === "otomatis") ? 1 : 0, 1]
  };
}
const ACH_FORMAL = {
  first: "Mengikuti kuis harian sejak awal stase", challenger: "Berpartisipasi dalam kuis tanding antar-koas",
  onstage: "Menyelesaikan presentasi ilmiah di hadapan dokter pembimbing", flawless: "Meraih nilai sempurna (100) pada kuis harian",
  lightning: "Menjawab kuis dengan cepat dan tepat (nilai ≥ 80 dalam waktu < 2 menit)", honor: "Menunjukkan integritas: 10 kuis diselesaikan tanpa meninggalkan aplikasi",
  comeback: "Menunjukkan peningkatan nilai kuis yang bermakna (≥ 30 poin)", crowd: "Mendapat apresiasi dari rekan dan dokter (≥ 10 apresiasi)",
  team: "Aktif memberikan apresiasi kepada rekan sejawat (≥ 20 kali)", unbreakable: "Konsisten mengerjakan kuis 7 hari berturut-turut",
  hattrick: "Meraih nilai sempurna sebanyak 3 kali", unstoppable: "Unggul dalam 5 kuis tanding berturut-turut",
  giant: "Unggul dalam kuis tanding melawan rekan dengan capaian lebih tinggi", formulary: "Menguasai dosis obat (100 kartu latihan dosis dijawab benar)",
  mission: "Melengkapi seluruh syarat ujian lisan", night: "Belajar di luar jam dinas (kuis setelah pukul 23.00)", early: "Belajar di luar jam dinas (kuis sebelum pukul 06.00)",
  king: "Meraih nilai kuis tertinggi mingguan", marathon: "Mengerjakan kuis harian ≥ 21 hari selama stase", mythic: "Mencapai tingkat keaktifan tertinggi di aplikasi",
  favorite: "Menerima apresiasi resmi (Bintang Dokter) dari dokter pembimbing", slayer: "Menyelesaikan tantangan kuis tingkat lanjut mingguan",
  annihilator: "Menyelesaikan seluruh tantangan kuis tingkat lanjut selama stase", immortal: "Tercatat sebagai peraih prestasi terbaik gelombang (Hall of Fame)",
  gmaster: "Dipilih rekan sekelompok sebagai ketua kelompok bimbingan", gnoleft: "Kelompok bimbingan menyelesaikan seluruh tugas wajib",
  glegend: "Kelompok bimbingan meraih peringkat pertama antarkelompok", gascended: "Telah menjalani ujian akhir stase"
};
function predikat(p) { return p >= 80 ? ["Sangat baik", "ok"] : p >= 65 ? ["Baik", "ok"] : p >= 50 ? ["Cukup", "mid"] : ["Perlu ditingkatkan", "bad"]; }
function kuasai(p) { return p >= 80 ? ["Dikuasai", "ok"] : p >= 60 ? ["Cukup", "mid"] : ["Perlu penguatan", "bad"]; }
// v1.31.1: daftar gelombang staf juga disimpan di luar cache data (cache data dikosongkan setiap ada perubahan)
function gelInfo() { if (S.role === "koas") return S.gelombang || {}; const cari = l => (l || []).find(g => g.id === S.gid); return cari(dcGet("allGelombang", { gelombangId: "_" })) || cari(CACHE.gelList) || cari(store.get("gelList", [])) || {}; }
async function gelPastikan() { if (S.role === "koas" || gelInfo().mulai) return; try { CACHE.gelList = await api("listGelombang", {}); store.set("gelList", CACHE.gelList); } catch {} }
function hariStase(g) {
  const m = g.mulai ? tglObj(g.mulai) : null; if (!m) return 1;
  const akhir = g.selesai ? tglObj(g.selesai) : new Date(), now = tglObj(hariIni()), b = akhir < now ? akhir : now;
  return Math.max(1, Math.round((b - m) / 864e5) + 1);
}
function topikKuis(kz) {
  const t = {};
  kz.forEach(k => { let d = []; try { d = JSON.parse(k.detail || "[]"); } catch {} d.forEach(x => { if (!x || !x.k) return; t[x.k] = t[x.k] || [0, 0]; t[x.k][1]++; if (+x.b) t[x.k][0]++; }); });
  return Object.entries(t).map(([k, [b, n]]) => ({ k, b, n, p: Math.round(b / n * 100) })).sort((a, b) => b.p - a.p);
}
function raporData(src, nim) {
  const g = gelInfo(), k = (src.koas || []).find(x => sameNim(x.nim, nim)) || { nim, nama: S.nama },
    kz = (src.kuis || []).filter(x => sameNim(x.nim, nim)), lv = ((src.lb || {}).level || []).find(x => sameNim(x.nim, nim)) || {};
  const hs = hariStase(g), hk = new Set(kz.map(x => String(x.tanggal).slice(0, 10))).size, pHari = Math.min(100, Math.round(hk / hs * 100));
  const sy = syaratUjian(src.tugas || [], src.pembagian || [], nim, src.presentasi);
  const wajibUp = sy.list.length * 2, up = sy.list.reduce((a, x) => a + (latest(src.tugas || [], nim, JENIS.find(j => j.kat === x.k.id && j.koreksi).id) ? 1 : 0) + (latest(src.tugas || [], nim, JENIS.find(j => j.kat === x.k.id && !j.koreksi).id) ? 1 : 0), 0);
  const pTugas = wajibUp ? Math.round(up / wajibUp * 100) : 0, bt = (+lv.w || 0) + (+lv.l || 0) + (+lv.seri || 0);
  const rajin = Math.round(pHari * .6 + pTugas * .3 + Math.min(100, bt * 20) * .1);
  const tot = kz.reduce((a, x) => a + (+x.total || 10), 0), ben = kz.reduce((a, x) => a + (+x.benar || 0), 0), paham = tot ? Math.round(ben / tot * 100) : 0;
  const ap = (src.apresiasi || []).filter(a => sameNim(a.nim, nim));
  const ach = S.role === "koas" && sameNim(nim, S.nim) ? (src.ach || {}) : (lv.ach || {});
  const revisi = (src.tugas || []).filter(t => sameNim(t.nim, nim) && t.status === "Revisi").length;
  const catatan = (src.rapor || []).find(x => sameNim(x.nim, nim));
  return { g, k, kz, hs, hk, pHari, sy, pTugas, up, wajibUp, bt, w: +lv.w || 0, rajin, paham, tot, ben, topik: topikKuis(kz), skill: ap.filter(a => a.jenis === "skill"), bintang: ap.filter(a => a.jenis === "bintang"),
    ach: (Array.isArray(ach) ? ach : Object.keys(ach)).filter(id => ACH_FORMAL[id]).map(id => ({ id, s: ACH_FORMAL[id] })), revisi, catatan, xp: +lv.xp || +k.xp || 0,
    kul: (() => { const sah = (src.kuliah || []).filter(x => x.sah); return { n: sah.length, hadir: sah.filter(x => x.saya !== undefined ? x.saya : (x.hadir || []).some(m => sameNim(m, nim))).length }; })() };
}
function raporNarasi(r) {
  const nm = String(r.k.nama).split(" ")[0], [pr] = predikat(r.rajin), [pp] = predikat(r.paham);
  const kuat = r.topik.filter(t => t.p >= 80 && t.n >= 3).slice(0, 2).map(t => t.k), lemah = r.topik.filter(t => t.p < 60 && t.n >= 3).slice(-2).map(t => t.k);
  let s = `Selama ${r.hs} hari menjalani stase anestesi, ${esc(r.k.nama)} menunjukkan tingkat kerajinan <b>${pr.toLowerCase()}</b>, dengan keikutsertaan kuis harian pada ${r.hk} dari ${r.hs} hari (${r.pHari}%) dan kelengkapan tugas ${r.pTugas}%. `;
  s += r.tot ? `Penguasaan materi tergolong <b>${pp.toLowerCase()}</b> dengan ketepatan jawaban rata-rata ${r.paham}%. ` : `Belum terdapat data kuis yang cukup untuk menilai penguasaan materi. `;
  if (kuat.length) s += `Topik yang telah dikuasai dengan baik: ${kuat.map(esc).join(" dan ")}. `;
  if (lemah.length) s += `Topik yang memerlukan penguatan: ${lemah.map(esc).join(" dan ")}. `;
  if (r.skill.length) s += `${nm} telah melakukan ${r.skill.length} tindakan klinis di bawah supervisi dokter pembimbing. `;
  if (r.bintang.length) s += `${nm} menerima ${r.bintang.length} apresiasi resmi dari dokter pembimbing. `;
  s += r.sy.siap ? `Seluruh syarat ujian lisan telah terpenuhi.` : `Syarat ujian lisan terpenuhi ${r.sy.done} dari ${r.sy.total}.`;
  return s;
}
function raporHTML(r, bisaCatat) {
  const bar = (p, c) => `<div class="rpbar"><i class="${c}" style="width:${Math.max(2, p)}%"></i></div>`;
  const [pr, cr] = predikat(r.rajin), [pp, cp] = predikat(r.paham);
  const skillNm = id => (SKILL.find(s => s[0] === id) || [])[2] || id;
  return `<div class="rapor">
  <div class="rphead"><img src="icon-192.png" alt=""><div><b>RAPOR KEPANITERAAN KLINIK</b><span>SMF Anestesiologi · RSUD H. Moh. Ruslan</span></div></div>
  <table class="rpid"><tr><td>Nama</td><td><b>${esc(r.k.nama)}</b></td></tr><tr><td>NIM</td><td>${esc(r.k.nim)}</td></tr><tr><td>Periode</td><td>${r.g.mulai ? tgl(tglObj(r.g.mulai)) + " – " + tgl(tglObj(r.g.selesai || hariIni())) : "-"}</td></tr><tr><td>Dokter pembimbing</td><td>${esc(r.k.dpk || "-")}</td></tr></table>
  <h4>A. Kerajinan dan keterlibatan</h4>
  <div class="rpsum"><b>${r.rajin}</b><span class="bdg ${cr === "ok" ? "green" : cr === "mid" ? "amber" : "red"}">${pr}</span></div>${bar(r.rajin, cr)}
  <ul class="rpl"><li>Keikutsertaan kuis harian: <b>${r.hk} dari ${r.hs} hari</b> (${r.pHari}%)</li><li>Kelengkapan unggahan tugas: <b>${r.up} dari ${r.wajibUp}</b> berkas (${r.pTugas}%)</li><li>Partisipasi kuis tanding antar-koas: ${r.bt} kali</li>${r.kul.n ? `<li>Kehadiran kuliah: <b>${r.kul.hadir} dari ${r.kul.n}</b> sesi kuliah terverifikasi</li>` : ""}</ul>
  <h4>B. Penguasaan materi</h4>
  ${r.tot ? `<div class="rpsum"><b>${r.paham}%</b><span class="bdg ${cp === "ok" ? "green" : cp === "mid" ? "amber" : "red"}">${pp}</span></div>${bar(r.paham, cp)}<p class="small muted">${r.ben} jawaban benar dari ${r.tot} soal kuis.</p>
  <table class="rptop"><tr><th>Topik</th><th>Benar</th><th>%</th><th>Keterangan</th></tr>${r.topik.map(t => { const [kt, kc] = kuasai(t.p); return `<tr><td>${esc(t.k)}</td><td>${t.b}/${t.n}</td><td>${t.p}%</td><td class="${kc}">${kt}</td></tr>`; }).join("")}</table>` : `<p class="small muted">Belum ada data kuis.</p>`}
  <h4>C. Keterampilan klinis di bawah supervisi</h4>
  ${r.skill.length ? `<ul class="rpl">${r.skill.map(a => `<li>${esc(skillNm(a.kunci))} — disupervisi ${esc(String(a.dari).replace(/,.*$/, ""))}, ${tgl(tglObj(a.tanggal))}</li>`).join("")}</ul>` : `<p class="small muted">Belum ada tindakan klinis yang tercatat.</p>`}
  <h4>D. Tugas akademik</h4>
  <table class="rptop"><tr><th>Tugas</th><th>Makalah</th><th>Presentasi</th></tr>${r.sy.list.map(x => `<tr><td>${esc(x.k.nama || x.k.id)}</td><td>${(() => { const t = latest([...(window.__rpTugas || [])], r.k.nim, JENIS.find(j => j.kat === x.k.id && j.koreksi).id); return t ? (t.status === "ACC" ? "Disetujui" : t.status === "Revisi" ? "Revisi" : "Menunggu koreksi") : "Belum diunggah"; })()}</td><td>${x.pr ? (x.pr.status === "Selesai" ? "Selesai" : "Diajukan") : "Belum"}</td></tr>`).join("")}</table>
  <p class="small">Syarat ujian lisan: <b>${r.sy.done}/${r.sy.total}</b> ${r.sy.siap ? "— lengkap" : ""}</p>
  <h4>E. Penghargaan dan capaian</h4>
  ${r.bintang.length ? r.bintang.map(b => `<p class="rpq">“${esc(b.catatan || "Apresiasi atas kinerja yang baik")}” <span>— ${esc(String(b.dari).replace(/,.*$/, ""))}</span></p>`).join("") : ""}
  ${r.ach.length ? `<ul class="rpl">${r.ach.map(a => `<li>${a.s}</li>`).join("")}</ul>` : (r.bintang.length ? "" : `<p class="small muted">Belum ada capaian yang tercatat.</p>`)}
  <h4>F. Kesimpulan</h4><p class="rpnar">${raporNarasi(r)}</p>
  <h4>G. Catatan dokter pembimbing</h4>
  ${bisaCatat ? `<textarea id="rpcat" rows="3" maxlength="1500" placeholder="Opsional — penilaian sikap, perilaku profesional, atau saran untuk koas">${esc(r.catatan ? r.catatan.catatan : "")}</textarea><button class="btn sm noprint" onclick="simpanCatatan('${esc(r.k.nim)}')">💾 Simpan catatan</button>` : ""}
  ${r.catatan && r.catatan.catatan ? `<p class="rpnar">${esc(r.catatan.catatan)}</p><p class="small muted">— ${esc(r.catatan.oleh)}, ${tgl(r.catatan.waktu)}</p>` : (bisaCatat ? "" : `<p class="small muted">Belum ada catatan.</p>`)}
  <p class="rpfoot">Rapor ini disusun otomatis dari aktivitas koas di aplikasi Koas Anestesi pada ${tgl(new Date())}.</p></div>`;
}
async function simpanCatatan(nim) { await run(() => api("simpanCatatanRapor", { gelombangId: S.gid, nim, catatan: $("#rpcat").value })); dcClear(); toast("Catatan tersimpan ✓"); render(); }
const RP_BTN = `<div class="two noprint"><button class="btn ghost" onclick="history.back()">‹ Kembali</button><button class="btn" onclick="cetakPDF()">🖨️ Cetak / PDF</button></div>`;
// Cetak / PDF: di browser memakai dialog cetak; di APK (WebView tidak mendukung window.print) PDF dibuat di HP lalu disimpan/dibuka lewat aplikasi.
function muatSkrip(src) { return new Promise((ok, gagal) => { if ([...document.scripts].some(x => x.src === src)) return ok(); const el = document.createElement("script"); el.src = src; el.onload = ok; el.onerror = () => gagal(new Error("Gagal memuat pembuat PDF. Periksa koneksi internet.")); document.head.appendChild(el); }); }
async function cetakPDF() {
  if (!NATIVE || !NATIVE.saveFile) { window.print(); return; }
  const el = $("main .rapor") || $("main"); if (!el) return;
  const judul = (($("header .t1") || {}).textContent || "Rapor").trim(), nama = `${judul} ${hariIni()}.pdf`.replace(/[^\w .-]+/g, " ").replace(/\s+/g, " ");
  const tema = document.documentElement.dataset.theme, buka = [...el.querySelectorAll("details:not([open])")];
  await run(async () => {
    await muatSkrip(new URL("html2pdf.bundle.min.js", location.href).href);
    document.documentElement.dataset.theme = "light"; buka.forEach(d => d.open = true);
    // salinan di pojok kiri atas dokumen, lebar tetap seperti kertas A4: hasil tidak bergeser walau halaman sedang digulir
    const box = document.createElement("div"); box.style.cssText = "width:720px;background:#fff;color:#0f172a";
    box.appendChild(el.cloneNode(true)); box.querySelectorAll(".noprint").forEach(x => x.remove());
    const sx = scrollX, sy = scrollY; scrollTo(0, 0);
    try {
      const uri = await window.html2pdf().set({ margin: [10, 8, 12, 8], filename: nama, image: { type: "jpeg", quality: .95 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }, pagebreak: { mode: ["css", "legacy"], avoid: [".card", "tr", ".rpgrid", ".rphead"] } }).from(box).outputPdf("datauristring");
      NATIVE.saveFile(nama, uri.split(",")[1], "application/pdf", true);
    } finally { box.remove(); scrollTo(sx, sy); document.documentElement.dataset.theme = tema; buka.forEach(d => d.open = false); }
  });
}
ROUTES.rapor = async (nim) => {
  const staf = S.role !== "koas"; nim = staf ? nim : S.nim;
  shell(staf ? "Rapor Koas" : "Rapor Stase Saya", `<div id="rpw">${SK(4)}</div>`); await gelPastikan();
  const draw = d => {
    const src = staf ? d : { ...d, koas: [{ nim: S.nim, nama: S.nama, dpk: (d.lb && (d.lb.level || []).find(x => sameNim(x.nim, S.nim)) || {}).dpk || S.dpk || "" }] };
    window.__rpTugas = d.tugas || [];
    if (!staf && d.evalSudah === false && evalBuka(S.gelombang)) { $("#rpw").innerHTML = `<div class="card center"><div style="font-size:44px">🗳️</div><h3>Isi evaluasi stase dulu</h3><p class="small muted">Rapor stase terbuka setelah kamu mengisi evaluasi stase (±2 menit, anonim).</p><button class="btn" onclick="go('evaluasi')">Isi evaluasi sekarang</button></div>`; return; }
    $("#rpw").innerHTML = raporHTML(raporData(src, nim), staf) + RP_BTN;
  };
  if (staf) await live("dashboardStaff", { gelombangId: S.gid }, draw); else await live("dashboardKoas", {}, draw);
};
ROUTES.raporkel = async () => {
  if (S.role === "koas") return go("home");
  shell("Rapor Kelompok", `<div id="rkw">${SK(4)}</div>`); await gelPastikan();
  await live("dashboardStaff", { gelombangId: S.gid }, d => {
    window.__rpTugas = d.tugas || [];
    const rs = (d.koas || []).map(k => raporData(d, k.nim)), n = rs.length || 1, g = gelInfo();
    const topik = topikKuis(d.kuis || []), tot = (d.kuis || []).reduce((a, x) => a + (+x.total || 10), 0), ben = (d.kuis || []).reduce((a, x) => a + (+x.benar || 0), 0);
    const pAll = tot ? Math.round(ben / tot * 100) : 0, rajin = Math.round(rs.reduce((a, r) => a + r.rajin, 0) / n), siap = rs.filter(r => r.sy.siap).length;
    const [pp, cp] = kuasai(pAll), [pr, cr] = predikat(rajin), lemah = topik.filter(t => t.p < 60).slice(-3).map(t => t.k);
    $("#rkw").innerHTML = `<div class="rapor"><div class="rphead"><img src="icon-192.png" alt=""><div><b>RAPOR KELOMPOK</b><span>${esc(g.nama || "Gelombang")} · ${rs.length} koas</span></div></div>
    <div class="rpgrid"><div><small>Penguasaan anestesi</small><b>${pAll}%</b><span class="${cp}">${pp}</span></div><div><small>Kerajinan rata-rata</small><b>${rajin}</b><span class="${cr}">${pr}</span></div><div><small>Siap ujian lisan</small><b>${siap}/${rs.length}</b><span>koas</span></div><div><small>Total soal dijawab</small><b>${tot}</b><span>${ben} benar</span></div></div>
    <h4>Penguasaan per topik</h4><table class="rptop"><tr><th>Topik</th><th>%</th><th>Keterangan</th></tr>${topik.map(t => { const [kt, kc] = kuasai(t.p); return `<tr><td>${esc(t.k)}</td><td>${t.p}%</td><td class="${kc}">${kt}</td></tr>`; }).join("")}</table>
    ${lemah.length ? `<p class="rpnar">Topik yang perlu ditekankan pada bimbingan atau kuliah berikutnya: <b>${lemah.map(esc).join(", ")}</b>.</p>` : ""}
    <h4>Ringkasan per koas</h4><table class="rptop"><tr><th>Nama</th><th>Kerajinan</th><th>Penguasaan</th><th>Syarat</th></tr>${rs.sort((a, b) => b.rajin + b.paham - a.rajin - a.paham).map(r => `<tr onclick="go('rapor/${esc(r.k.nim)}')" style="cursor:pointer"><td>${esc(r.k.nama)}</td><td class="${predikat(r.rajin)[1]}">${r.rajin}</td><td class="${predikat(r.paham)[1]}">${r.tot ? r.paham + "%" : "-"}</td><td>${r.sy.done}/${r.sy.total}</td></tr>`).join("")}</table>
    <p class="rpfoot">Ketuk nama koas untuk membuka rapornya. Disusun otomatis pada ${tgl(new Date())}.</p></div>${RP_BTN}`;
  });
};
// ---------------- KINERJA DPK (KaSMF & admin) ----------------
function dpkDari(nama) { return String(nama || "").replace(/,.*$/, "").trim(); }
function kinerjaDpk(d, bulan, rentang) {
  const inB = w => rentang ? (t => !!t && t >= rentang[0] && t <= rentang[1])(String(w || "").slice(0, 10)) : !bulan || String(w || "").slice(0, 7) === bulan, staf = d.staf || [];
  return DPK_LIST.map(nm => {
    const pendek = dpkDari(nm), koas = (d.koas || []).filter(k => String(k.dpk || "").indexOf(pendek) >= 0), nims = koas.map(k => normNim(k.nim));
    const tg = (d.tugas || []).filter(t => nims.includes(normNim(t.nim)) && JENIS.find(j => j.id === t.jenis && j.koreksi));
    const dikor = tg.filter(t => t.dikoreksi && inB(t.dikoreksi)), jam = dikor.map(t => (new Date(t.dikoreksi) - new Date(t.waktu)) / 36e5).filter(x => x >= 0);
    const tunggu = tg.filter(t => !t.status || t.status === "Terupload" || t.status === "Menunggu"), lama = tunggu.filter(t => Date.now() - new Date(t.waktu) > 48 * 36e5);
    const pres = (d.presentasi || []).filter(p => p.status === "Selesai" && String(p.oleh || "").indexOf(pendek) >= 0 && inB(p.waktu));
    const presJ = pres.filter(p => p.diajukan).map(p => (new Date(p.waktu) - new Date(p.diajukan)) / 36e5).filter(x => x >= 0);
    const ap = (d.apresiasi || []).filter(a => String(a.dari || "").indexOf(pendek) >= 0 && inB(a.waktu));
    const s = staf.find(x => x.nama === nm) || {}; let hari = []; try { hari = JSON.parse(s.hari || "[]"); } catch {}
    const rs = koas.map(k => raporData(d, k.nim)), n = rs.length;
    return { nm, pendek, koas: n, acc: tg.filter(t => t.status === "ACC").length, mk: tg.length, dikor: dikor.length, jamKor: jam.length ? jam.reduce((a, b) => a + b, 0) / jam.length : null,
      tunggu: tunggu.length, lama: lama.length, pres: pres.length, jamPres: presJ.length ? presJ.reduce((a, b) => a + b, 0) / presJ.length : null,
      bintang: ap.filter(a => a.jenis === "bintang").length, skill: ap.filter(a => a.jenis === "skill").length, colek: ap.filter(a => a.jenis === "colek").length, kotak: ap.filter(a => a.jenis === "kotak").length,
      aktif: s.aktif || "", hariAktif: hari.filter(h => inB(h)).length,
      tanya: (d.scroll || []).filter(x => x.dpk === nm && !x.balasan).length, ujTunggu: (d.ujian || []).filter(x => x.dpk === nm && x.status === "dilaporkan").length,
      paham: n ? Math.round(rs.reduce((a, r) => a + r.paham, 0) / n) : null, rajin: n ? Math.round(rs.reduce((a, r) => a + r.rajin, 0) / n) : null, siap: rs.filter(r => r.sy.siap).length };
  });
}
function durasi(j) { return j === null ? "–" : j < 1 ? "< 1 jam" : j < 48 ? Math.round(j) + " jam" : (j / 24).toFixed(1).replace(".", ",") + " hari"; }
function warnaKor(j) { return j === null ? "" : j <= 24 ? "ok" : j <= 48 ? "mid" : "bad"; }
ROUTES.kinerja = async (bulan) => {
  if (S.role === "koas") return go("home");
  shell("Kinerja DPK", `<div id="knw">${SK(4)}</div>`); await gelPastikan();
  await live("dashboardStaff", { gelombangId: S.gid }, d => {
    if (!d.kinerja) { $("#knw").innerHTML = kosong("Khusus KaSMF dan admin", "Halaman ini hanya dapat dibuka oleh akun KaSMF dan admin."); return; }
    window.__rpTugas = d.tugas || [];
    const now = new Date(), bl = bulan || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`, prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const opsi = [["", "Seluruh gelombang"], [`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`, now.toLocaleDateString("id-ID", { month: "long", year: "numeric" })], [`${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`, prev.toLocaleDateString("id-ID", { month: "long", year: "numeric" })]];
    const sel = bulan === undefined ? opsi[1][0] : bulan === "semua" ? "" : bulan, K = kinerjaDpk(d, sel);
    const alert = [];
    K.forEach(k => { if (k.lama) alert.push(`📄 ${k.lama} makalah bimbingan <b>${esc(k.pendek)}</b> menunggu koreksi lebih dari 2 hari`); if (k.tanya) alert.push(`✉️ ${k.tanya} pertanyaan koas untuk <b>${esc(k.pendek)}</b> belum dibalas`); if (k.ujTunggu) alert.push(`🎓 ${k.ujTunggu} laporan ujian akhir menunggu konfirmasi <b>${esc(k.pendek)}</b>`); if (k.aktif && Date.now() - new Date(k.aktif) > 5 * 864e5) alert.push(`💤 <b>${esc(k.pendek)}</b> belum membuka aplikasi selama ${Math.floor((Date.now() - new Date(k.aktif)) / 864e5)} hari`); });
    const tanpa = (d.koas || []).filter(k => !k.dpk); if (tanpa.length) alert.push(`👤 ${tanpa.length} koas belum memilih DPK`);
    const online = (d.staf || []).slice().sort((a, b) => String(b.aktif).localeCompare(String(a.aktif)));
    $("#knw").innerHTML = `<div class="card small">${d.kasmf ? "👑 Akun KaSMF" : "🛡️ Admin"} · data ini hanya terlihat oleh KaSMF dan admin.</div>
    <label>Periode</label><select onchange="goReplace('kinerja/'+(this.value||'semua'))">${opsi.map(([v, t]) => `<option value="${v}" ${v === sel ? "selected" : ""}>${t}</option>`).join("")}</select>
    <div class="sec">⚠️ Perlu tindak lanjut</div>${alert.length ? `<div class="card">${alert.map(a => `<p class="small" style="margin:4px 0">${a}</p>`).join("")}</div>` : `<div class="card small center">✅ Tidak ada yang perlu ditindaklanjuti</div>`}
    <div class="sec">📊 Rapor DPK</div>${K.map(k => `<details class="card kndpk"><summary><b>${esc(k.pendek)}</b><span class="small muted">${k.koas} koas · ${k.aktif ? aktifTeks({ aktif: k.aktif }, null) : "belum tercatat"}</span><span class="bdg ${warnaKor(k.jamKor) === "ok" ? "green" : warnaKor(k.jamKor) === "mid" ? "amber" : warnaKor(k.jamKor) === "bad" ? "red" : ""}">${durasi(k.jamKor)}</span></summary>
      <div class="rpgrid"><div><small>Rata-rata koreksi</small><b>${durasi(k.jamKor)}</b></div><div><small>Makalah dikoreksi</small><b>${k.dikor}</b></div><div><small>Menunggu koreksi</small><b>${k.tunggu}</b></div><div><small>Makalah ACC</small><b>${k.acc}/${k.mk}</b></div>
      <div><small>Presentasi selesai</small><b>${k.pres}</b></div><div><small>Respons presentasi</small><b>${durasi(k.jamPres)}</b></div><div><small>Hari aktif</small><b>${k.hariAktif}</b></div><div><small>Koas siap ujian</small><b>${k.siap}/${k.koas}</b></div>
      <div><small>Penguasaan koas</small><b>${k.paham === null ? "–" : k.paham + "%"}</b></div><div><small>Kerajinan koas</small><b>${k.rajin === null ? "–" : k.rajin}</b></div><div><small>Pertanyaan belum dibalas</small><b>${k.tanya}</b></div><div><small>Ujian belum dikonfirmasi</small><b>${k.ujTunggu}</b></div></div>
      <p class="small muted">Apresiasi: 🌟 ${k.bintang} bintang · 🩺 ${k.skill} lencana · 🎁 ${k.kotak} kotak · 👋 ${k.colek} colek</p></details>`).join("")}
    <div class="sec">🟢 Staf terakhir aktif</div><div class="card">${online.length ? online.map(s => `<div class="row" style="border:0;padding:6px 0"><div><b>${esc(dpkDari(s.nama))}</b></div>${aktifTeks({ aktif: s.aktif }, null)}</div>`).join("") : `<p class="small muted">Belum ada data. Tercatat sejak server v18.</p>`}</div>
    <p class="small muted">Waktu koreksi dan respons presentasi dihitung untuk aktivitas sejak server v18 dipasang.</p>
    <button class="btn noprint" onclick="cetakPDF()">🖨️ Cetak laporan</button>`;
  });
};

// ---------------- KARTU LEVEL (untuk dibagikan) ----------------
const LV_WARNA = [["#3b2412", "#b8733a"], ["#1e293b", "#94a3b8"], ["#3a2a06", "#eab308"], ["#06303a", "#2dd4bf"], ["#0b1f4d", "#38bdf8"], ["#2a0b4d", "#a855f7"], ["#3d0707", "#f97316"], ["#0a1a3d", "#60a5fa"], ["#2a0b4d", "#c084fc"], ["#3d0707", "#ef4444"]];
function gambar(src) { return new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; }); }
async function bagikanLevel() {
  if (!PF_DK) return toast("Tunggu sebentar, data sedang dimuat");
  const x = hitungXP(PF_DK), [c1, c2] = LV_WARNA[x.i], W = 1080, Hh = 1920;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = Hh; const g = cv.getContext("2d");
  const bg = g.createLinearGradient(0, 0, 0, Hh); bg.addColorStop(0, "#05070f"); bg.addColorStop(.45, c1); bg.addColorStop(1, "#05070f"); g.fillStyle = bg; g.fillRect(0, 0, W, Hh);
  const rg = g.createRadialGradient(W / 2, 820, 40, W / 2, 820, 620); rg.addColorStop(0, c2 + "cc"); rg.addColorStop(1, c2 + "00"); g.fillStyle = rg; g.fillRect(0, 0, W, Hh);
  g.save(); g.translate(W / 2, 820); g.strokeStyle = c2 + "55"; g.lineWidth = 6; for (let k = 0; k < 24; k++) { g.rotate(Math.PI / 12); g.beginPath(); g.moveTo(0, 340); g.lineTo(0, 450); g.stroke(); } g.restore();
  for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .6})`; g.beginPath(); g.arc(Math.random() * W, Math.random() * Hh, Math.random() * 3 + 1, 0, 7); g.fill(); }
  try { const em = await gambar(`lv${x.i + 1}.webp`); g.shadowColor = c2; g.shadowBlur = 80; g.drawImage(em, W / 2 - 330, 490, 660, 660); g.shadowBlur = 0; } catch (e) {}
  const teks = (t, y, sz, w, col, ls) => { g.font = `${w} ${sz}px system-ui, -apple-system, Roboto, sans-serif`; g.fillStyle = col; g.textAlign = "center"; if (ls && "letterSpacing" in g) g.letterSpacing = ls + "px"; g.fillText(t, W / 2, y); if ("letterSpacing" in g) g.letterSpacing = "0px"; };
  teks("KOAS ANESTESI · RSUD H. MOH. RUSLAN", 190, 34, 700, "rgba(255,255,255,.75)", 6);
  teks("LEVEL UP!", 330, 120, 900, "#fff", 4);
  teks(`LEVEL ${x.lv} · ${x.tier.toUpperCase()}`, 1290, 46, 800, c2, 8);
  let sz = 112; g.font = `900 ${sz}px system-ui, sans-serif`; while (g.measureText(x.nama + (x.bintang ? " ★" + x.bintang : "")).width > W - 120 && sz > 60) { sz -= 4; g.font = `900 ${sz}px system-ui, sans-serif`; }
  g.shadowColor = c2; g.shadowBlur = 40; teks(x.nama + (x.bintang ? " ★" + x.bintang : ""), 1420, sz, 900, "#fff"); g.shadowBlur = 0;
  teks(S.nama, 1540, 52, 700, "rgba(255,255,255,.92)");
  teks(`${x.xp} XP`, 1615, 44, 700, "rgba(255,255,255,.7)");
  g.fillStyle = "rgba(255,255,255,.15)"; g.fillRect(140, 1670, W - 280, 16); g.fillStyle = c2; g.fillRect(140, 1670, (W - 280) * Math.min(1, x.pct), 16);
  teks(x.next ? `${x.next[0] - x.xp} XP lagi menuju ${x.next[2]}` : `Level tertinggi · ${x.btNext - x.xp} XP lagi menuju ★${x.bintang + 1}`, 1745, 34, 600, "rgba(255,255,255,.65)");
  teks("Stase Anestesi · " + new Date().getFullYear(), 1850, 30, 600, "rgba(255,255,255,.45)", 4);
  const blob = await new Promise(r => cv.toBlob(r, "image/png")), nama = `Level ${x.lv} ${x.nama}${x.bintang ? " bintang " + x.bintang : ""}.png`, file = new File([blob], nama, { type: "image/png" });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: `Aku naik ke Level ${x.lv} · ${x.nama} di stase Anestesi! 🔥` }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  const url = URL.createObjectURL(blob);
  modal(`<div class="center"><h3>📤 Kartu level kamu</h3><img src="${url}" style="width:100%;max-width:300px;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.3)"><p class="small muted">Tekan lama gambar untuk menyimpan, atau unduh lalu unggah ke Story IG / status WA.</p><a class="btn" href="${url}" download="${nama}">⬇️ Unduh gambar</a><button class="btn ghost" onclick="closeModal()">Tutup</button></div>`);
}
// ---------------- TERAKHIR AKTIF (untuk dokter & admin) ----------------
function aktifTeks(k, kuis) {
  let t = k && k.aktif ? new Date(k.aktif).getTime() : 0;
  if (!t && kuis) { const d = kuis.filter(x => sameNim(x.nim, k.nim)).reduce((m, x) => String(x.tanggal) > m ? String(x.tanggal) : m, ""); if (d) t = new Date(d + "T12:00:00+08:00").getTime(); }
  if (!t || isNaN(t)) return `<span class="aktif lama">⚪ belum pernah aktif</span>`;
  const mnt = (Date.now() - t) / 60000, hr = Math.floor(mnt / 1440);
  const s = mnt < 60 ? "aktif baru saja" : mnt < 1440 ? `aktif ${Math.floor(mnt / 60)} jam lalu` : hr === 1 ? "aktif kemarin" : `aktif ${hr} hari lalu`;
  return `<span class="aktif ${mnt < 1440 ? "on" : hr <= 2 ? "" : "lama"}">${mnt < 1440 ? "🟢" : hr <= 2 ? "🟡" : "🔴"} ${s}</span>`;
}
// ---------------- FUN FACT ----------------
function idxFakta() { const n = Math.floor((new Date(hariIni()) - new Date("2026-01-01")) / 864e5); return ((n * 7) % FUNFACT.length + FUNFACT.length) % FUNFACT.length; }
let FF = null;
function faktaCard() { if (FF === null) FF = idxFakta(); const [ic, t] = FUNFACT[FF]; return `<div class="ff"><div class="ffh"><b>🎉 Fun fact anestesi</b><button class="lnk" onclick="FF=(FF+1)%FUNFACT.length;$('#ffbox').innerHTML=faktaCard()">Lagi ›</button></div><div class="ffb"><span>${ic}</span><p>${esc(t)}</p></div></div>`; }
// ---------------- BATTLE ----------------
function hasilBattle(b) {
  if (b.status !== "Selesai") return b.status.toLowerCase();
  const saya = sameNim(b.penantang, S.nim), sk = Number(saya ? b.skorP : b.skorL), so = Number(saya ? b.skorL : b.skorP), dk = Number(saya ? b.detikP : b.detikL), dl = Number(saya ? b.detikL : b.detikP);
  return sk > so || (sk === so && dk < dl) ? "menang" : sk === so && dk === dl ? "seri" : "kalah";
}
function soalBattle(seed, tg) {
  const rnd = seeded("battle|" + seed), idx = SOAL.slice(0, bankN(tg)).map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, 5).map(i => { const s = SOAL[i], ord = [0, 1, 2, 3]; for (let k = 3; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [ord[k], ord[j]] = [ord[j], ord[k]]; } return { ...s, o: ord.map(j => s.o[j]), a: ord.indexOf(s.a) }; });
}
ROUTES.battle = async () => {
  if (S.role !== "koas") return go("home");
  shell("⚔️ Battle Kuis", `<div class="card bhero"><div class="bimg"><img src="battle.webp" alt="Battle kuis"></div><b>Tantang temanmu!</b><p class="small muted">5 soal yang sama untuk berdua · 20 detik per soal. Skor tertinggi menang — kalau seri, yang lebih cepat menang. Tidak masuk leaderboard, hanya untuk seru-seruan & XP.</p>
  <button class="btn" onclick="pilihLawan()">⚔️ Tantang teman</button></div><div id="arw"></div><div id="bl">${SK(2)}</div>`);
  arDraw(); arenaPoll(true);
  await live("dashboardKoas", {}, d => {
    const el = $("#bl"); if (!el) return;
    if (!d.battle) { el.innerHTML = `<p class="small muted center">Battle aktif setelah server diperbarui.</p>`; return; }
    const masuk = d.battle.filter(b => b.status === "Menunggu" && sameNim(b.lawan, S.nim));
    const tunggu = d.battle.filter(b => b.status === "Menunggu" && sameNim(b.penantang, S.nim));
    const main = d.battle.filter(b => b.status === "Main" && sameNim(b.penantang, S.nim));
    const selesai = d.battle.filter(b => b.status === "Selesai");
    const w = selesai.filter(b => hasilBattle(b) === "menang").length, l = selesai.filter(b => hasilBattle(b) === "kalah").length;
    const lawanNama = b => sameNim(b.penantang, S.nim) ? b.namaL : b.namaP;
    el.innerHTML = `${selesai.length ? `<div class="stat"><div><b>${w}</b>menang</div><div><b>${l}</b>kalah</div><div><b>${selesai.length - w - l}</b>seri</div></div>` : ""}
    ${masuk.length ? `<div class="sec">🔥 Tantangan untukmu</div>${masuk.map(b => `<div class="card brow in">${avatar(b.namaP, 38, b.penantang)}<div><b>${esc(b.namaP)}</b><span class="small muted">menantangmu · ${jam(b.waktu)}</span></div><button class="btn sm" onclick="mainBattle('${b.id}')">Terima</button><button class="lnk" onclick="tolakBattle('${b.id}')">Tolak</button></div>`).join("")}` : ""}
    ${main.length ? `<div class="sec">Belum selesai kamu mainkan</div>${main.map(b => `<div class="card brow">${avatar(b.namaL, 38, b.lawan)}<div><b>vs ${esc(b.namaL)}</b><span class="small muted">mainkan dalam 30 menit</span></div><button class="btn sm" onclick="mainBattle('${b.id}')">Main</button></div>`).join("")}` : ""}
    ${tunggu.length ? `<div class="sec">Menunggu lawan</div>${tunggu.map(b => `<div class="card brow">${avatar(b.namaL, 38, b.lawan)}<div><b>vs ${esc(b.namaL)}</b><span class="small muted">skormu ${b.skorP}/5 · menunggu dijawab (maks 48 jam)</span></div><span class="bdg amber">⏳</span></div>`).join("")}` : ""}
    ${selesai.length ? `<div class="sec">Riwayat</div>${selesai.slice(0, 15).map(b => { const h = hasilBattle(b), saya = sameNim(b.penantang, S.nim); return `<div class="card brow">${avatar(lawanNama(b), 38, sameNim(b.penantang, S.nim) ? b.lawan : b.penantang)}<div><b>vs ${esc(lawanNama(b))}</b><span class="small muted">${saya ? b.skorP : b.skorL} – ${saya ? b.skorL : b.skorP} · ${jam(b.selesai || b.waktu)}</span></div><span class="bdg ${h === "menang" ? "green" : h === "kalah" ? "red" : "gray"}">${h === "menang" ? "🏆 Menang" : h === "kalah" ? "Kalah" : "Seri"}</span></div>`; }).join("")}` : ""}
    ${!masuk.length && !tunggu.length && !selesai.length && !main.length ? kosong("Belum ada battle", "Tantang teman pertamamu — siapa paling jago dosis?", "kosong") : ""}`;
  });
};
const BATTLE_MAKS = 10;
function battleHariIni(d) { const t = hariIni(); return ((d || {}).battle || []).filter(b => sameNim(b.penantang, S.nim) && String(b.tanggal).slice(0, 10) === t).length; }
function battleBatas() {
  modal(`<div class="center"><div style="font-size:56px">⛔</div><h3>Batas harian tercapai</h3><p>Kamu sudah membuat <b>${BATTLE_MAKS} tantangan</b> hari ini. Istirahatkan pedangmu dulu — besok bisa menantang lagi! ⚔️</p><p class="small muted">Kamu tetap bisa menerima tantangan dari teman.</p><button class="btn" onclick="closeModal()">Oke, siap!</button></div>`);
}
async function pilihLawan() {
  const d0 = dcGet("dashboardKoas", {}); let n = battleHariIni(d0);
  try { const d1 = await run(() => api("dashboardKoas", {})); n = battleHariIni(d1); } catch {}
  if (n >= BATTLE_MAKS) return battleBatas();
  let l = store.get("koasPub_" + S.gelombangId, []);
  try { l = await run(() => api("listKoasPublik", { gelombangId: S.gelombangId })); store.set("koasPub_" + S.gelombangId, l); } catch {}
  l = l.filter(k => !sameNim(k.nim, S.nim));
  modal(`<h3>⚔️ Pilih lawan</h3><p class="small muted" style="margin-top:-4px">Sisa tantangan hari ini: <b>${BATTLE_MAKS - n}/${BATTLE_MAKS}</b></p><div class="lawan">${l.map(k => `<button class="row" onclick="buatBattle('${esc(k.nim)}')">${avatar(k.nama, 34, k.nim)}<div><b>${esc(k.nama)}</b></div><span class="go">⚔️</span></button>`).join("") || `<p class="muted">Belum ada teman terdaftar.</p>`}</div><button class="btn ghost" onclick="closeModal()">Batal</button>`);
}
async function buatBattle(nim) {
  closeModal();
  let b; loading(true);
  try { b = await api("battleBuat", { lawan: nim }); }
  catch (e) { if (/batas|maksimal/i.test(e.message)) battleBatas(); else toast(e.message, true); return; }
  finally { loading(false); }
  mainBattle(b.id, b);
}
async function tolakBattle(id) { if (await ask("Tolak tantangan ini?")) { await run(() => api("battleTolak", { id })); render(); } }
let BZ = null;
async function mainBattle(id, b) {
  if (!b) { const d = dcGet("dashboardKoas", {}); b = d && (d.battle || []).find(x => x.id === id); }
  if (!b) { try { const d = await run(() => api("dashboardKoas", {})); b = (d.battle || []).find(x => x.id === id); } catch (e) { return; } }
  if (!b) return toast("Battle tidak ditemukan", true);
  const lawan = sameNim(b.penantang, S.nim) ? b.namaL : b.namaP;
  BZ = { b, soal: soalBattle(b.seed, String(b.tanggal || "").slice(0, 10)), i: 0, benar: 0, mulai: 0, jawab: [], timer: null, lawan };
  shell("⚔️ Battle", `<div id="bz"><div class="card center bstart"><div class="bimg"><img src="battle.webp" alt=""></div><div class="vsrow">${avatar(S.nama, 50, S.nim)}<span class="vs">VS</span>${avatar(lawan, 50, sameNim(b.penantang, S.nim) ? b.lawan : b.penantang)}</div><h3>${esc(S.nama.split(" ")[0])} vs ${esc(lawan.split(" ")[0])}</h3>
  <p class="small muted">5 soal · 20 detik per soal · keluar aplikasi = soal gugur. Tidak bisa diulang.</p><button class="btn" onclick="BZ.mulai=Date.now();soalBZ()">Mulai! ⚔️</button></div></div>`);
}
function soalBZ() {
  const s = BZ.soal[BZ.i];
  $("#bz").innerHTML = `<div class="prog"><div style="width:${BZ.i * 20}%"></div></div><div class="kzt"><span class="small muted">⚔️ Soal ${BZ.i + 1} dari 5</span><b id="bzw">20</b></div><div class="ktb"><div id="bzb"></div></div>
  <div class="card"><div class="kq">${esc(s.q)}</div>${s.o.map((o, j) => `<button class="opt" onclick="jawabBZ(${j})"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("")}</div>`;
  const akhir = Date.now() + 20000, idx = BZ.i; clearInterval(BZ.timer);
  BZ.timer = setInterval(() => {
    if (!BZ || BZ.i !== idx || !$("#bzw")) return clearInterval(BZ && BZ.timer);
    const sisa = Math.max(0, (akhir - Date.now()) / 1000); $("#bzw").textContent = Math.ceil(sisa); $("#bzw").className = sisa <= 5 ? "hot" : ""; $("#bzb").style.width = (sisa / 20 * 100) + "%";
    if (sisa <= 0) { toast("⏱️ Waktu habis"); jawabBZ(-1); }
  }, 200);
}
function jawabBZ(j) {
  if (!BZ || BZ.jawab[BZ.i] !== undefined || BZ.i >= 5) return;
  clearInterval(BZ.timer); BZ.jawab[BZ.i] = j; if (j === BZ.soal[BZ.i].a) BZ.benar++;
  BZ.i++; BZ.i < 5 ? soalBZ() : selesaiBZ();
}
document.addEventListener("visibilitychange", () => { if (document.hidden && BZ && BZ.timer && BZ.i < 5 && $("#bzw")) { jawabBZ(-1); setTimeout(() => toast("🚫 Keluar aplikasi — soal tadi gugur", true), 300); } });
async function selesaiBZ() {
  const detik = Math.round((Date.now() - BZ.mulai) / 1000);
  let b; try { b = await run(() => api("battleSkor", { id: BZ.b.id, skor: BZ.benar, detik })); } catch (e) { return; } syncXP();
  if (!b) { toast("Skor terkirim, hasil belum bisa dimuat", true); return go("battle"); }
  const bahas = BZ.soal.map((s, i) => `<div class="card rv ${BZ.jawab[i] === s.a ? "ok" : "no"}"><div class="kq">${esc(s.q)}</div><div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div><div class="kexp ok" style="margin-top:6px">${esc(s.p)}</div></div>`).join("");
  let head;
  if (b.status === "Selesai") {
    const h = hasilBattle(b), so = sameNim(b.penantang, S.nim) ? b.skorL : b.skorP;
    head = `<div class="card center bres ${h}">${h === "seri" ? `<div style="font-size:54px">🤝</div>` : `<img class="resimg" src="${h}.webp" alt="">`}<h3>${h === "menang" ? "Kamu MENANG!" : h === "kalah" ? "Kamu kalah tipis…" : "Seri!"}</h3><p><b>${BZ.benar}</b> – <b>${so}</b> lawan ${esc(BZ.lawan)}</p>${h === "kalah" ? `<button class="btn" onclick="buatBattle('${esc(b.penantang)}')">🔁 Tantang balik</button>` : ""}</div>`;
    if (h === "menang") setTimeout(konfeti, 300);
    store.set("bt_lihat_" + S.nim + "_" + b.id, 1);
  } else head = `<div class="card center"><div style="font-size:48px">⏳</div><h3>Skormu ${BZ.benar}/5</h3><p class="small muted">Tantangan terkirim ke ${esc(BZ.lawan)}. Kamu dapat notifikasi saat dia selesai menjawab.</p></div>`;
  $("#bz").innerHTML = head + `<div class="sec">📖 Pembahasan</div>${bahas}<button class="btn ghost" onclick="goReplace('battle')">Kembali ke Battle</button>`;
  BZ = null; dcClear();
}
// ---------------- STASE WRAPPED ----------------
function wrappedSiap(g) { return mingguKe(g) >= 5 || Date.now() > new Date(g.selesai + "T00:00:00").getTime(); }
ROUTES.wrapped = async () => {
  if (S.role !== "koas") return go("home");
  shell("🎞️ Stase Wrapped", `<div id="wr">${SK(3)}</div>`);
  const d = dcGet("dashboardKoas", {}) || await run(() => api("dashboardKoas"));
  const lb = d.lb || await api("leaderboard").catch(() => ({ total: [] }));
  const kz = (d.kuis || []).filter(x => sameNim(x.nim, S.nim));
  const rows = kz.flatMap(k => { try { return JSON.parse(k.detail || "[]"); } catch { return []; } });
  const tp = {}; rows.forEach(r => { const t = tp[r.k] = tp[r.k] || { n: 0, b: 0 }; t.n++; t.b += r.b; });
  const tl = Object.entries(tp).filter(([, v]) => v.n >= 2).map(([k, v]) => ({ k, p: v.b / v.n })).sort((a, b) => b.p - a.p);
  const benar = kz.reduce((a, b) => a + Number(b.benar || 0), 0), soal = kz.reduce((a, b) => a + Number(b.total || 10), 0);
  const rank = (lb.total || []).findIndex(x => sameNim(x.nim, S.nim)), x = hitungXP(d), lc = lencana(S, d.tugas, d.kuis, d.server ? d.presentasi : undefined, d.pembagian).filter(y => y.ok);
  const bt = (d.battle || []).filter(b => b.status === "Selesai"), w = bt.filter(b => hasilBattle(b) === "menang").length;
  const nm = esc(S.nama.split(" ")[0]);
  CACHE.wr = { nm: S.nama, hari: kz.length, benar, akurasi: soal ? Math.round(benar / soal * 100) : 0, kuat: tl[0]?.k, lemah: tl.length > 1 ? tl[tl.length - 1].k : null, streak: streakTerpanjang(kz), rank, peserta: (lb.total || []).length, x, lc, w, bt: bt.length, tepuk: d.tepukTotal || 0 };
  const W = CACHE.wr;
  const slides = [
    ["s1", `<small>Stase Anestesi · RSUD H. Moh. Ruslan</small><h1>${nm},<br>ini Stase Wrapped-mu 🎞️</h1><p>5 minggu di dunia anestesi. Yuk lihat perjalananmu!</p>`],
    ["s2", `<small>Kuis harian</small><h1>${W.hari} hari</h1><p>kamu ikut kuis harian dan menjawab <b>${W.benar}</b> soal dengan benar.</p><p class="big">${W.akurasi}% akurat</p>`],
    ["s3", `<small>Topik</small><h1>${W.kuat ? "Jagoanmu:<br>" + esc(W.kuat) : "Topik favorit belum terlihat"}</h1>${W.lemah ? `<p>Yang masih perlu diulang: <b>${esc(W.lemah)}</b> 📚</p>` : ""}`],
    ["s4", `<small>Konsistensi</small><h1>🔥 ${W.streak} hari</h1><p>streak kuis terpanjangmu.${W.rank >= 0 ? ` Peringkat akhir kuis: <b>#${W.rank + 1}</b> dari ${W.peserta}.` : ""}</p>`],
    ["s5", `<small>Pertemanan</small><h1>⚔️ ${W.w}/${W.bt} battle menang</h1><p>dan kamu menerima <b>👏 ${W.tepuk}</b> tepuk tangan dari teman & dokter.</p>`],
    ["s6", `<small>Level akhir</small><div class="lvup">${emblem(0, 150, W.x.i)}</div><h1>${W.x.nama}</h1><p>${W.x.xp} XP · ${W.lc.length} lencana: ${W.lc.map(l => l.ic).join(" ") || "–"}</p>`],
    ["s7", `<small>Terima kasih!</small><img src="siap.webp" alt="" class="wimg"><h1>Sampai jumpa di stase berikutnya 👋</h1><button class="btn" onclick="event.stopPropagation();bagikanWrapped()">📤 Bagikan ke story</button>`]];
  $("#wr").innerHTML = `<div class="wrap" onclick="wrNext(event)">${slides.map(([k, h], i) => `<div class="ws ${k} ${i ? "" : "on"}">${h}</div>`).join("")}<div class="wdots">${slides.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div><p class="small muted center">Ketuk kanan untuk lanjut, kiri untuk kembali.</p>`;
  store.set("wrapped_lihat_" + S.nim, 1);
};
function wrNext(e) {
  const s = [...document.querySelectorAll(".ws")], dots = [...document.querySelectorAll(".wdots i")], i = s.findIndex(x => x.classList.contains("on"));
  const r = e.currentTarget.getBoundingClientRect(), mundur = e.clientX - r.left < r.width / 3;
  const n = Math.max(0, Math.min(s.length - 1, i + (mundur ? -1 : 1))); if (n === i) return;
  s[i].classList.remove("on"); dots[i].classList.remove("on"); s[n].classList.add("on"); dots[n].classList.add("on");
  if (n === s.length - 1) konfeti();
}
async function bagikanWrapped() {
  const W = CACHE.wr; if (!W) return;
  const cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920; const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, "#0d1640"); g.addColorStop(.55, "#1b2f7a"); g.addColorStop(1, "#2a56c6"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = "siap.webp"; });
  if (img) x.drawImage(img, 540, 1240, 520, 520);
  x.fillStyle = "#7dd3fc"; x.font = "600 44px system-ui"; x.fillText("STASE ANESTESI WRAPPED", 80, 170);
  x.fillStyle = "#fff"; x.font = "800 92px system-ui"; x.fillText(W.nm.split(" ").slice(0, 2).join(" "), 80, 290);
  x.font = "500 40px system-ui"; x.fillStyle = "#c7d2fe"; x.fillText("RSUD H. Moh. Ruslan · SMF Anestesiologi", 80, 360);
  const stat = [["🏆", W.hari + " hari kuis", W.akurasi + "% akurat"], ["🔥", W.streak + " hari", "streak terpanjang"], ["⚔️", W.w + "/" + W.bt, "battle menang"], ["👏", String(W.tepuk), "tepuk tangan"], [W.x.ic, W.x.nama, W.x.xp + " XP"]];
  stat.forEach(([ic, a, b], i) => { const y = 470 + i * 150; x.fillStyle = "rgba(255,255,255,.1)"; x.beginPath(); x.roundRect ? x.roundRect(80, y, 920, 124, 28) : x.rect(80, y, 920, 124); x.fill(); x.font = "64px system-ui"; x.fillText(ic, 110, y + 86); x.fillStyle = "#fff"; x.font = "700 52px system-ui"; x.fillText(a, 220, y + 66); x.fillStyle = "#c7d2fe"; x.font = "400 34px system-ui"; x.fillText(b, 220, y + 106); });
  if (W.kuat) { x.fillStyle = "#fde68a"; x.font = "600 40px system-ui"; x.fillText("Jagoan: " + W.kuat, 80, 1260); }
  x.fillStyle = "#fff"; x.font = "600 38px system-ui"; x.fillText(W.lc.map(l => l.ic).join(" "), 80, 1340);
  x.fillStyle = "#93c5fd"; x.font = "500 34px system-ui"; x.fillText("Koas Anestesi App", 80, 1840);
  const b64 = cv.toDataURL("image/png").split(",")[1];
  if (NATIVE) { NATIVE.saveFile("Stase Wrapped.png", b64, "image/png", true); return; }
  const blob = await new Promise(r => cv.toBlob(r, "image/png")), file = new File([blob], "Stase Wrapped.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "Stase Wrapped" }); return; } catch {} }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "Stase Wrapped.png"; a.click();
}

// ---------------- MISI MINGGUAN ----------------
const tglLokal = iso => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const tambahHari = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return tglLokal(d); };
const MISI = [
  ["kuis", "🏆", "Ikut kuis harian 4 hari", 4, (x, a, b) => x.kz.filter(k => k.tanggal >= a && k.tanggal <= b).length],
  ["skor80", "💯", "Dapat skor kuis ≥ 80", 1, (x, a, b) => x.kz.filter(k => k.tanggal >= a && k.tanggal <= b && Number(k.skor) >= 80).length],
  ["main", "⚔️", "Selesaikan 3 battle", 3, (x, a, b) => x.bt.filter(t => t.tgl >= a && t.tgl <= b).length],
  ["menang", "🥊", "Menangkan 2 battle", 2, (x, a, b) => x.bt.filter(t => t.tgl >= a && t.tgl <= b && t.h === "menang").length],
  ["tepuk", "👏", "Beri 3 tepuk tangan", 3, (x, a, b) => x.tp.filter(t => t >= a && t <= b).length],
  ["upload", "📤", "Upload 1 file tugas", 1, (x, a, b) => x.up.filter(t => t >= a && t <= b).length],
  ["beruntun", "🔥", "Kuis 3 hari berturut-turut", 3, (x, a, b) => streakTerpanjang(x.kz.filter(k => k.tanggal >= a && k.tanggal <= b))]];
function misiMinggu(senin, gid) {
  const rnd = seeded("misi|" + gid + "|" + senin), pool = MISI.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pilih = pool.slice(0, 3); if (!pilih.some(m => m[0] === "kuis")) pilih[0] = MISI[0];
  return pilih;
}
function ctxMisi(dk) {
  return { kz: (dk.kuis || []).filter(k => sameNim(k.nim, S.nim)).map(k => ({ ...k, tanggal: String(k.tanggal).slice(0, 10) })),
    bt: (dk.battle || []).filter(b => b.status === "Selesai").map(b => ({ tgl: tglLokal(b.selesai || b.waktu), h: hasilBattle(b) })),
    tp: (dk.tepukKirim || []).map(t => String(t).slice(0, 10)),
    up: (dk.tugas || []).filter(t => sameNim(t.nim, S.nim)).map(t => tglLokal(t.waktu)) };
}
function statusMisi(dk, senin) {
  const x = ctxMisi(dk), akhir = tambahHari(senin, 6);
  return misiMinggu(senin, S.gelombangId).map(([id, ic, t, n, f]) => { const v = Math.min(n, f(x, senin, akhir)); return { id, ic, t, n, v, ok: v >= n }; });
}
function xpMisi(dk) {
  if (!dk.server || dk.server < 9) return { xp: 0, penuh: 0 };
  let s = seninStr(0), mulai = S.gelombang ? S.gelombang.mulai : s, xp = 0, penuh = 0;
  const awal = (d => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return tglLokal(x); })(mulai < s ? mulai : s);
  for (let w = awal; w <= s; w = tambahHari(w, 7)) { const st = statusMisi(dk, w), ok = st.filter(m => m.ok).length; xp += ok * 40; if (ok === 3) { xp += 30; penuh++; } }
  return { xp, penuh };
}
function misiCard(dk) {
  if (!dk.server || dk.server < 9) return "";
  const st = statusMisi(dk, seninStr(0)), sisa = 7 - ((new Date().getDay() + 6) % 7), semua = st.every(m => m.ok);
  return `<div class="card misi ${semua ? "ok" : ""}"><div class="lbh"><b>🎯 Misi minggu ini</b><span class="small muted">${semua ? "Semua selesai! 🎉" : `reset ${sisa} hari lagi`}</span></div>
  ${st.map(m => `<div class="mrow2"><span class="mic">${m.ok ? "✅" : m.ic}</span><div><div class="mt"><span>${m.t}</span><b>${m.v}/${m.n}</b></div><div class="prog"><div style="width:${m.v / m.n * 100}%"></div></div></div></div>`).join("")}
  <p class="small muted" style="margin:6px 0 0">+40 XP per misi · bonus +30 XP kalau ketiganya selesai</p></div>`;
}
// ---------------- PROFIL TEMAN ----------------
function profilTeman(nim) {
  const lb = CACHE.lbData || {}, p = (lb.level || []).find(x => sameNim(x.nim, nim));
  const h = (lb.harian || []).find(x => sameNim(x.nim, nim)), t = (lb.total || []).find(x => sameNim(x.nim, nim));
  const nama = p ? p.nama : (h || t || {}).nama || "Koas";
  const xp = p ? p.xp : 0, li = levelDari(xp), rank = p ? lb.level.indexOf(p) : -1, nx = LEVEL[li + 1];
  const bisa = S.role === "koas" && !sameNim(nim, S.nim);
  modal(`<div class="center prof2"><div class="pav2">${avatar(nama, 88, nim)}${emblem(xp, 52, li)}</div><h3 style="margin:6px 0 0">${esc(nama)}</h3>${gelarTeks(p, nim) ? `<div class="gelar">${esc(gelarTeks(p, nim))}</div>` : ""}<p class="small muted" style="margin:2px 0 8px">Lv ${li + 1} · ${LEVEL[li][2]}${bintangTeks(xp)} · ${LEVEL[li][3]}${rank >= 0 ? ` · peringkat #${rank + 1}` : ""}</p>${S.role !== "koas" && p ? `<p class="small" style="margin:-4px 0 8px">${aktifTeks(p, null)}</p>` : ""}
  <div class="xpbar"><div style="width:${Math.round((nx ? (xp - LEVEL[li][0]) / (nx[0] - LEVEL[li][0]) : ((xp - LEVEL[li][0]) % BINTANG_XP) / BINTANG_XP) * 100)}%"></div><span>${xp}${nx ? " / " + nx[0] : ""} XP</span></div></div>
  ${p && p.hari !== undefined ? `<div class="pgrid"><div><b>${p.hari}</b>hari kuis</div><div><b>${p.skor}</b>total skor</div><div><b>🔥 ${p.streak}</b>streak terbaik</div><div><b>${p.w}-${p.l}${p.seri ? "-" + p.seri : ""}</b>battle M-K${p.seri ? "-S" : ""}</div><div><b>👏 ${p.tepuk}</b>tepuk diterima</div><div><b>${h ? h.skor : "–"}</b>skor hari ini</div></div>` : `<p class="small muted center">Statistik lengkap tampil setelah server diperbarui.</p>`}
  ${(() => { const me = S.role === "koas" && sameNim(nim, S.nim), pj = me ? (pfGet().pajang || []) : ((p && p.pf && p.pf.p) || []), nn = me ? (pfGet().achN || {}) : ((p && p.pf && p.pf.n) || {}), ach = me ? Object.keys(achMilik(PF_DK)) : (p && p.ach) || [];
    return (pj.length ? `<div class="etl">${pj.filter(id => ACHMAP[id]).map(id => `<span class="aimgw t${STACK[id] ? achTier(id, nn[id] || 1) : 1}"><img src="ach-${id}.webp" alt=""><small>${esc(achNama(id, nn[id]))}</small></span>`).join("")}</div>` : "")
      + (p && p.ach !== undefined || me ? `<div class="sec" style="margin-top:10px">🏅 Achievement · ${ach.length}/${ACH.length}</div>${ach.length ? achGrid(ach, true, null, nn) : `<p class="small muted center">Belum ada achievement.</p>`}` : ""); })()}
  ${(() => { const me = S.role === "koas" && sameNim(nim, S.nim), sk = me ? skillSaya(PF_DK).map(a => ({ id: a.id, k: a.kunci, dari: a.dari, tanggal: a.tanggal, waktu: a.waktu })) : (p && p.skills) || [], bt = me ? bintangN(PF_DK) : (p && p.bintang) || 0;
    return (p && p.skills !== undefined) || me ? `<div class="sec" style="margin-top:10px">🩺 Keterampilan klinis · ${sk.length}/${SKILL.length}${bt ? ` · 🌟 ${bt} bintang dokter` : ""}</div>${skillGrid(sk, isStaff(), nim)}` : ""; })()}
  ${(() => { const me = S.role === "koas" && sameNim(nim, S.nim), bj = me ? bossMenangSaya(PF_DK).map(x => x.jumat) : p && p.bj; return bj ? bossGrid(bj) : ""; })()}
  ${isStaff() && p ? `<div class="apbtn">${isDpk() ? `<button class="btn star" onclick="beriBintang('${esc(nim)}','${esc(nama)}')">🌟 Beri Bintang</button><button class="btn skill" onclick="beriSkill('${esc(nim)}','${esc(nama)}')">🩺 Lencana skill</button><button class="btn gift" onclick="beriKotak('${esc(nim)}','${esc(nama)}')">🎁 Kotak Emas</button>` : ""}<button class="btn ghost" onclick="colek('${esc(nim)}',this)">👋 Colek</button></div>` : ""}
  ${p && p.dpk ? `<p class="small muted center">🎓 DPK: ${esc(String(p.dpk).replace(/,.*$/, ""))}</p>` : ""}
  ${S.role !== "koas" ? `<button class="btn ghost" onclick="closeModal();go('rapor/${esc(nim)}')">📄 Lihat rapor</button>` : ""}
  ${bisa ? `<button class="btn" onclick="closeModal();buatBattle('${esc(nim)}')">⚔️ Tantang battle</button>` : ""}<button class="btn ghost" onclick="closeModal()">Tutup</button>`);
}
// ---------------- HALL OF FAME ----------------
ROUTES.hof = async () => {
  const spk = Array.from({ length: 16 }, () => `<i class="spk" style="left:${Math.random() * 96 + 2}%;top:${Math.random() * 88 + 4}%;animation-delay:${(Math.random() * 2.4).toFixed(2)}s"></i>`).join("");
  shell("Hall of Fame", `<div class="hofhero"><div class="rays"></div>${spk}<img class="hoflogo" src="hof.webp" alt="Hall of Fame — Legends of Anesthesia"><h2>Para Juara Tiap Gelombang</h2><p>Tercatat abadi — bisakah gelombangmu memecahkan rekornya?</p></div><div id="hf">${SK(2)}</div>`);
  $("#hf").insertAdjacentHTML("beforebegin", `<div id="raidhof"></div>`); if (typeof raidHof === "function") raidHof();
  let d; try { d = await run(() => api("hallOfFame", {})); } catch (e) { if ($("#hf")) $("#hf").innerHTML = `<p class="muted center">Hall of Fame aktif setelah server diperbarui.</p>`; return; }
  if (!d || !$("#hf")) return;
  $("#hf").innerHTML = d.filter(g => g.peserta || g.level).map((g, i) => `<div class="card hof ${g.aktif ? "aktif" : ""}" style="animation-delay:${0.35 + i * 0.15}s"><div class="lbh"><b>${esc(g.nama.replace("Gelombang ", "🗓️ "))}</b>${g.aktif ? `<span class="bdg hlive">● berlangsung</span>` : `<span class="bdg habadi">🏛️ tercatat abadi</span>`}</div>
  ${g.juara ? `<div class="hrow2"><span class="hic">🏆</span><div><small>Juara kuis</small><b>${esc(g.juara.nama)}</b></div><span class="hval">${g.juara.skor} poin · ${g.juara.hari} hari</span></div>` : ""}
  ${g.level ? `<div class="hrow2">${emblem(g.level.xp, 40)}<div><small>Level tertinggi</small><b>${esc(g.level.nama)}</b></div><span class="hval">${LEVEL[levelDari(g.level.xp)][2]}${bintangTeks(g.level.xp)} · ${g.level.xp} XP</span></div>` : ""}
  ${g.raja ? `<div class="hrow2"><span class="hic">⚔️</span><div><small>Raja battle</small><b>${esc(g.raja.nama)}</b></div><span class="hval">${g.raja.n} kemenangan</span></div>` : ""}
  ${g.boss && g.boss.length ? `<div class="hboss"><small>⚔️ Pembantai Boss</small>${BOSS.filter(b => g.boss.some(x => x.boss === b[0])).map(b => `<div class="hbr">${bossImg(b[0])}<div><b>${b[1]}</b><span>${g.boss.filter(x => x.boss === b[0]).map(x => esc(String(x.nama).split(" ").slice(0, 2).join(" "))).join(" · ")}</span></div></div>`).join("")}</div>` : ""}
  ${g.guild ? `<div class="hrow2">${lambang(g.guild.dpk, 34)}<div><small>${g.aktif ? "Guild teratas sementara" : "🏰 Legendary Guild"}</small><b>${esc(guildNama(g.guild.dpk))}</b><span class="small muted">${esc((g.guild.anggota || []).map(a => String(a.nama).split(" ")[0]).join(" · "))}</span></div><span class="hval">${g.guild.skor} poin</span></div>` : ""}
  ${g.sempurna ? `<p class="hsemp">💯 ${g.sempurna}× skor sempurna di gelombang ini</p>` : ""}</div>`).join("") || kosong("Belum ada juara", "Juara pertama akan tercatat di sini.");
};

// ---------------- YANG BARU (muncul sekali setelah pembaruan) ----------------
// Tambahkan entri baru di paling atas setiap rilis. untuk: "semua" | "koas" | "staf"
const CATATAN_RILIS = [
  ["1.57.0", "27 Des 2026", [["semua", "☠️", "Sesuatu akan datang…", "Di minggu terakhir stase, satu makhluk yang tidak bisa dilawan sendirian akan muncul. Siapkan dirimu."]]],
  ["1.56.2", "26 Des 2026", [["koas", "📝", "Penyempurnaan soal", "Redaksi pilihan jawaban di sejumlah soal dirapikan. Isi soal dan kuncinya tetap sama."]]],
  ["1.56.1", "26 Des 2026", [["koas", "🛠️", "Perbaikan error", "Arena Penata di halaman Battle tidak lagi gagal dimuat saat aplikasi dibuka ulang, dan beberapa error kecil saat berpindah halaman sudah dibereskan."]]],
  ["1.56.0", "26 Des 2026", [["koas", "⚖️", "Pilihan jawaban diseimbangkan", "Jawaban benar di kuis harian, latihan, dan boss tidak lagi selalu pilihan yang paling panjang. Panjang semua pilihan sudah diseimbangkan, isi soal dan kuncinya tetap sama."]]],
  ["1.55.0", "24 Des 2026", [["koas", "💀", "Boss makin sulit", "Mulai boss 25 Desember, soal diambil dari 110 soal yang paling sering salah dijawab di kuis harian gelombang ini, dan soal yang sudah pernah keluar di boss sebelumnya tidak diulang."]]],
  ["1.54.0", "23 Des 2026", [["koas", "🖼️", "Bingkai unik tiap boss", "Setiap boss yang kamu tumbangkan kini memberi bingkai avatar khusus: Inferno King 🌋, CICO Phantom 👻, Anaphylaxis Hydra 🐉, LAST Serpent 🐍, dan Shock Leviathan 🌊. Boss yang sudah kamu kalahkan sebelumnya langsung terbuka di etalase."]]],
  ["1.53.1", "21 Des 2026", [["koas", "🛠️", "Kartu Jadwal OK lebih cepat muncul", "Bila jadwal OK baru dibagikan setelah kamu membuka aplikasi, kartunya kini muncul dalam beberapa menit (dulu baru keesokan harinya)."]]],
  ["1.53.0", "20 Des 2026", [["koas", "🗓️", "Jadwal OK besok", "Bila dr. Herry sudah membagikan jadwal operasi besok, kartu 📅 Jadwal OK muncul sejak malam sebelumnya (berlabel \"besok\") supaya kamu bisa mempelajari kasusnya lebih dulu."]]],
  ["1.52.0", "19 Des 2026", [["semua", "🩺", "Pencatat error otomatis", "Bila aplikasi error atau tertutup mendadak (misalnya saat melawan boss), catatan teknisnya dikirim otomatis ke pengelola agar bisa diperbaiki. Tidak ada data pribadi selain nama dan tipe HP."]]],
  ["1.51.1", "19 Des 2026", [["koas", "🛠️", "Boss tidak lagi kalah total saat HP error", "Bila HP error atau aplikasi tertutup tepat saat boss dimulai, kamu tidak lagi langsung kalah. Boss cukup menyerang sekali (-1 ❤️) lalu pertarungan dilanjutkan."]]],
  ["1.51.0", "19 Des 2026", [["koas", "⚔️", "Kabar Party baru", "Saat kamu dimasukkan ke Party Review Article, Case Review, atau Penyuluhan (atau topiknya diubah), muncul kabar di beranda dan notifikasi HP, lengkap dengan fokus bahasanmu."]]],
  ["1.50.2", "19 Des 2026", [["koas", "⚔️", "Namamu tampil di Party", "Di menu Tugas, daftar anggota Party kini juga memuat namamu sendiri (ditandai \"kamu\") supaya jelas kamu di kelompok mana."]]],
  ["1.50.1", "19 Des 2026", [["dpk", "🖥️", "Slide masuk Perlu tindakan", "Slide yang baru diunggah koas kini muncul di kotak Perlu tindakan dan hitungan perlu koreksi, berstatus Menunggu dicek sampai dokter memberi Revisi atau ACC."]]],
  ["1.50.0", "19 Des 2026", [["semua", "💬", "Komentar untuk slide", "Dokter pembimbing kini bisa menulis komentar pada slide Review Article, Case Review, dan Penyuluhan: koreksi (status Revisi, upload ulang) atau catatan ACC. Komentar tampil di menu Tugas koas."]]],
  ["1.49.1", "18 Des 2026", [["koas", "🖼️", "Papan skor Arena bergambar", "Kartu papan skor Koas vs Penata di menu Battle kini memakai gambar arena: koas di kiri, penata di kanan, skor di tengah bawah."]]],
  ["1.49.0", "18 Des 2026", [["koas", "🤺", "Arena Penata vs Koas", "Di menu Battle kini ada Arena Penata: tantang penata anestesi dari aplikasi PREOP, atau terima tantangan mereka. 5 soal sama, 30 detik per soal, benar terbanyak menang (seri → tercepat). Ada papan skor bulanan Penata vs Koas. Main +5 XP, menang +25 XP."]]],
  ["1.48.0", "18 Des 2026", [["koas", "📅", "Jadwal OK hari ini", "Pada hari dr. Herry jaga, kartu 📅 Jadwal OK muncul di Beranda: daftar pasien operasi lengkap dengan rencana anestesi, lab, dan foto radiologi/EKG untuk dipelajari. Data hanya untuk belajar — jangan difoto atau disebarkan."]]],
  ["1.47.4", "17 Des 2026", [["semua", "🐞", "Daftar anggota tanpa kotak gulir", "Daftar centang anggota Party kini tampil penuh dan ikut menggulir bersama halaman, sehingga di APK tidak lagi memicu muat ulang saat digeser ke atas."]]],
  ["1.47.3", "17 Des 2026", [["semua", "🐞", "Perbaikan gulir", "Menggulir ke atas di dalam daftar (misalnya daftar anggota Party) tidak lagi memicu muat ulang halaman. Tarik-untuk-muat-ulang juga ditahan bila ada perubahan Party yang belum disimpan."]]],
  ["1.47.2", "17 Des 2026", [["semua", "🛡️", "Penjaga versi aplikasi", "Bersama server v27, penyimpanan Party, unggah tugas, koreksi, presentasi, dan evaluasi dari aplikasi versi lama ditolak dengan pesan untuk memperbarui, lalu aplikasi memperbarui diri otomatis. Setiap penyimpanan Quest Party juga tercatat."]]],
  ["1.47.1", "17 Des 2026", [["staf", "💡", "Kesimpulan & usulan di laporan", "Laporan mingguan dan bulanan kini memuat kesimpulan otomatis, usulan tindak lanjut untuk kelompok, dan usulan singkat untuk tiap koas."]]],
  ["1.47.0", "17 Des 2026", [["koas", "📕", "Buku Salah Saya", "Soal kuis harian yang kamu jawab salah kini terkumpul di menu 📕 Buku Salah, lengkap dengan jawaban dan pembahasan. Ada kuis remedial 5 soal dari topik terlemahmu — jawab benar, soalnya pindah ke daftar sudah dikuasai."], ["koas", "🗳️", "Evaluasi stase (wajib)", "Mulai minggu ke-4, isi evaluasi stase (±2 menit). Jawaban anonim, disimpan tanpa nama dan NIM. Rapor stase terbuka setelah evaluasi diisi."], ["staf", "📊", "Laporan mingguan & bulanan", "Setiap awal minggu dan akhir bulan, kartu Laporan koas muncul di Beranda: laporan seluruh koas siap diunduh PDF. Akun KaSMF juga mendapat rapor DPK."], ["staf", "✏️", "Edit Party", "Judul dan anggota Party kini bisa diubah langsung lewat tombol ✏️ di kartu Party."], ["staf", "🗳️", "Hasil evaluasi stase", "Menu 🗳️ Evaluasi Stase untuk dokter: rekap anonim seluruh koas beserta saran perbaikan."]]],
  ["1.46.2", "17 Des 2026", [["semua", "👤", "Tugas perorangan tetap perorangan", "Bila dokter membagi tugas per orang (Party berisi 1 koas), tampilannya kini ditandai Perorangan, bukan Party, baik di Quest Party maupun di Tugas Bimbingan."]]],
  ["1.46.1", "17 Des 2026", [["staf", "📰", "Artikel Review di kartu Party", "Pada tampilan Tugas Bimbingan per Party, Party Review Article kini menampilkan artikel yang dibahas beserta tombol upload/ganti artikel."]]],
  ["1.46.0", "17 Des 2026", [["staf", "👥", "Tugas bimbingan per Party", "Tugas Bimbingan Saya kini tampil per Party, bukan per koas: satu kartu berisi judul, status makalah, slide & presentasi, serta file Party (satu file untuk semua anggota). Ketuk kartu untuk membuka file dan daftar anggota. Party yang perlu dikoreksi tampil paling atas dan langsung terbuka."]]],
  ["1.45.3", "17 Des 2026", [["semua", "👨‍⚕️", "Pemateri diatur di tab Dokter", "Dokter pengisi materi kembali diatur di tab 👨‍⚕️ Dokter bersama dokter penanggung jawab quest. Kartu Materi di tab Daftar menampilkan pemateri dan status kuliahnya."]]],
  ["1.45.2", "17 Des 2026", [["semua", "📚", "Materi masuk ke Daftar", "Dokter pengisi materi kini ada di tab 📜 Daftar sebagai pilihan ke-4 (Materi), sejajar dengan Review Article, Case Review, dan Penyuluhan."]]],
  ["1.45.1", "17 Des 2026", [["semua", "🎨", "Quest Party makin jelas", "Tab baru 📚 Materi untuk dokter pengisi materi, sehingga tidak lagi muncul di setiap halaman. Navigasi tab, pilihan quest, dan judul quest dibuat lebih besar dan berwarna sesuai quest, lengkap dengan dokter penanggung jawab dan jumlah koas yang sudah terbagi."]]],
  ["1.45.0", "17 Des 2026", [["semua", "🗂️", "Quest Party lebih rapi", "Quest Party (Tugas Ilmiah Koas) kini dibagi per tab: 📜 Daftar Party per quest, ⚔️ Bentuk Party, 👨‍⚕️ Dokter penanggung jawab, dan 📋 Status penugasan. Party yang baru ditambahkan tampil di daftar \"Siap disimpan\" dan ada pengingat bila ada perubahan yang belum disimpan."]]],
  ["1.44.2", "17 Des 2026", [["staf", "🛡️", "Pengaman Party di server", "Bersama server v26, Party yang belum terlihat oleh penyimpan tidak akan terhapus, dan koas hanya bisa menghapus Party yang ia ikuti."]]],
  ["1.44.1", "17 Des 2026", [["koas", "🛡️", "Party tidak hilang lagi", "Memperbaiki Party yang hilang bila dua orang menyimpan Quest Party hampir bersamaan. Kini Party yang ditambahkan orang lain tetap tersimpan. Bila Party-mu kemarin hilang, silakan isi ulang."]]],
  ["1.44.0", "16 Des 2026", [["koas", "📋", "35 soal baru: kunjungan praanestesia", "Mulai 17 Des, kuis harian juga mengambil soal dari materi dr. Nisa tentang Kunjungan Praanestesia dan Premedikasi: AMPLE, STOP-Bang, Mallampati, ASA, RCRI, puasa, dan obat rutin."], ["staf", "📋", "Bank soal kini 644 soal", "35 soal baru disusun dari materi Kunjungan Praanestesia dan Premedikasi (dr. Hj. Khairunnisai T.), berlaku mulai kuis 17 Des."]]],
  ["1.43.0", "16 Des 2026", [["koas", "🫁", "54 soal baru: jalan napas & fisiologi pernapasan", "Mulai 17 Des, kuis harian juga mengambil soal dari materi dr. Nisa: Anatomi & Fisiologi Jalan Napas serta Fisiologi Pernapasan. Soal yang sudah pernah kamu kerjakan tetap tidak diulang."], ["staf", "🫁", "Bank soal kini 609 soal", "54 soal baru disusun dari materi Anatomi & Fisiologi Jalan Napas dan Fisiologi Pernapasan (dr. Hj. Khairunnisai T.), berlaku mulai kuis 17 Des."]]],
  ["1.42.0", "16 Des 2026", [["koas", "🐉", "Boss makin ganas", "Mulai Jumat 18 Des, boss hanya menyerang dengan soal-soal paling sulit: soal yang paling sering dijawab salah oleh koas di kuis harian. Siapkan dirimu!"], ["staf", "🐉", "Soal boss = soal tersulit", "Mulai boss 18 Des, soal boss diambil dari 80 soal dengan persentase benar terendah di kuis harian semua koas (bukan lagi berdasarkan panjang soal)."]]],
  ["1.41.0", "16 Des 2026", [["staf", "📥", "Kabar bahan kuis untuk pengelola soal", "Setiap ada materi kuliah baru (upload PDF atau link Drive) atau kisi-kisi dari DPK, pengelola bank soal langsung mendapat notifikasi di HP, kartu Sorotan & pengingat, dan email, agar segera diolah menjadi soal kuis harian."], ["staf", "🔔", "Notifikasi sorotan lebih cepat", "Sorotan & pengingat kini dicek tiap menit selama aplikasi terbuka, tidak hanya saat membuka Beranda."]]],
  ["1.40.0", "16 Des 2026", [["koas", "📚", "78 soal baru dari materi dr. Nisa", "Mulai 17 Des, kuis harian juga mengambil soal dari materi Sejarah, Ruang Lingkup & Keselamatan Pasien serta Dasar-dasar & Interpretasi EKG. Soal yang sudah pernah kamu kerjakan tetap tidak diulang."], ["staf", "📚", "Bank soal bertambah 78 soal", "Soal kuis harian dari materi dr. Hj. Khairunnisai T. (Sejarah & keselamatan pasien, EKG & aritmia) masuk bank mulai 17 Des 2026. Total bank kuis harian 555 soal."]]],
  ["1.39.2", "16 Des 2026", [["staf", "🗝️", "Keterangan kisi-kisi diperbarui", "Kartu Kisi-kisi Ujian Lisan kini menjelaskan bahwa soal hasil olahan keluar di kuis harian semua koas, sedangkan Bisikan hanya untuk koas bimbingan DPK pemilik soal."]]],
  ["1.39.1", "15 Des 2026", [["staf", "📜", "Pengumuman khusus Guild lebih privat", "Pengumuman yang ditujukan ke koas bimbingan seorang DPK kini hanya terlihat oleh DPK tersebut dan admin. Tombol hapus hanya muncul pada pengumuman milik sendiri."]]],
  ["1.39.0", "14 Des 2026", [["koas", "🔥", "Bingkai Mythic tertinggi", "Tiga bingkai avatar baru: Moonlight Guardian (Lv8), Royal Airway (Lv9), dan Immortal Phoenix (Lv10), bingkai api abadi paling istimewa. Pasang lewat menu Etalase & bingkai."], ["staf", "🔥", "Bingkai Mythic tertinggi", "Koas Lv8–Lv10 kini bisa memasang bingkai Moonlight Guardian, Royal Airway, dan Immortal Phoenix."]]],
  ["1.38.2", "14 Des 2026", [["staf", "🖨️", "PDF rapor lebih rapi", "PDF rapor dari aplikasi HP kini dimulai dari atas halaman dan memuat seluruh isi rapor, tidak terpotong lagi."]]],
  ["1.38.1", "14 Des 2026", [["staf", "🖨️", "Cetak rapor dari aplikasi HP", "Tombol Cetak / PDF di Rapor, Rapor Kelompok, dan Rapor DPK kini berfungsi di aplikasi Android: PDF dibuat di HP lalu bisa disimpan atau dibagikan."]]],
  ["1.38.0", "11 Des 2026", [["koas", "📚", "Bank soal kuis harian bertambah", "Mulai 12 Des, kuis harian mengambil dari 477 soal (sebelumnya 207), disusun dari materi kuliah. Soal yang belum pernah kamu kerjakan selalu didahulukan, jadi tidak ada soal berulang sampai akhir stase."], ["koas", "👼", "Kisi-kisi semua Guardian masuk kuis", "Soal kisi-kisi ujian lisan dari semua Guardian kini bisa muncul di kuis harianmu. Bisikan Angel of Wisdom tetap hanya muncul untuk soal dari Guardian Guild-mu sendiri."], ["staf", "📚", "Bank soal & kisi-kisi untuk semua koas", "Bank soal kuis harian kini 477 soal dari materi kuliah; tiap koas tidak mendapat soal berulang selama stase. Soal kisi-kisi dari semua DPK ikut keluar di kuis semua koas, tetapi bisikan hanya untuk koas bimbingan DPK pemilik soal."]]],
  ["1.37.0", "11 Des 2026", [["staf", "📝", "Tab Bimbingan sesuai penugasan", "Menu Bimbingan kini menampilkan tab sesuai tugas Anda bulan ini — mis. 🩺 Case Review, 📰 Journal Reading, atau 🎓 Kuliah — lengkap dengan progres koas. Tab Semua tugas tetap ada untuk memantau semuanya."]]],
  ["1.36.0", "11 Des 2026", [["semua", "🎓", "Menu Kuliah tersendiri", "Pencatatan kuliah & konfirmasi kehadiran kini punya menu sendiri (🎓 Kuliah) di Beranda, terpisah dari Materi. Kehadiran kuliah ikut tercantum di rapor."]]],
  ["1.35.0", "11 Des 2026", [["koas", "🎓", "Konfirmasi kehadiran kuliah", "Setelah dokter mencatat kuliah, centang Saya ikut kuliah ini di menu Materi (batas 3 hari). Bila kuliah tidak terjadi, laporkan dengan satu tombol."], ["staf", "🎓", "Catat kuliah & upload materi", "Dokter pengisi materi kini bisa mencatat kuliah dan mengunggah slide PDF. Kuliah sah bila minimal separuh koas mengonfirmasi hadir. Materi dikelompokkan per dokter."]]],
  ["1.34.0", "11 Des 2026", [["semua", "📎", "Artikel untuk Review Article", "Party Review Article (Scholar's Review Quest) kini bisa dilampiri artikel yang perlu dibahas (PDF). Diunggah dokter, admin, atau koas; anggota Party mendapat notifikasi dan bisa membukanya di menu Quest Party."]]],
  ["1.33.0", "11 Des 2026", [["staf", "👨‍⚕️", "Tugas dokter penanggung jawab", "Dokter penanggung jawab quest kini mendapat notifikasi saat ditetapkan, dan Beranda-nya menampilkan tindakan Bagi koas & judul sampai semua koas punya Party. Koas & admin tetap bisa membantu mengisi."]]],
  ["1.32.5", "11 Des 2026", [["semua", "👨‍⚕️", "Dokter penanggung jawab di Beranda", "Beranda kini menampilkan dokter penanggung jawab tiap tugas: Case Review, Jurnal, Penyuluhan, dan Materi/Kuliah."]]],
  ["1.32.4", "11 Des 2026", [["semua", "📋", "Status penugasan", "Di menu Quest Party kini tampil status penugasan: berapa koas yang sudah punya Party di tiap quest, siapa yang belum, dan tanda Lengkap ✓ bila semuanya sudah terbagi."]]],
  ["1.32.0", "11 Des 2026", [["semua", "👨‍⚕️", "Dokter penanggung jawab tiap quest", "Di menu Quest Party kini tampil dokter penanggung jawab untuk Case Review, Journal Reading, dan Penyuluhan. Saat membentuk Party, dokternya terisi otomatis."]]],
  ["1.31.5", "11 Des 2026", [["semua", "🛠️", "Tampilan pas di semua HP Android", "Memperbaiki kotak soal arena boss dan beberapa tampilan lain yang menjadi sangat kecil di sebagian HP Android."]]],
  ["1.31.4", "11 Des 2026", [["koas", "🧪", "Latihan arena boss", "Di menu Boss Mingguan kini ada tombol Latihan (tidak dihitung) untuk mencoba arena boss yang sudah muncul. Soal di arena kini selalu tampil di bagian tengah layar."]]],
  ["1.31.3", "11 Des 2026", [["semua", "🛠️", "Jendela profil bisa digulir dengan lancar", "Menggulir ke atas di jendela profil kini benar-benar menggulir isinya, tidak lagi memunculkan tombol muat ulang."]]],
  ["1.31.2", "11 Des 2026", [["koas", "🛠️", "Arena boss lebih stabil", "Soal dan pilihan jawaban kini selalu tampil di layar semua HP. Waktu baru berjalan saat pilihan jawaban terlihat, dan layar tidak lagi memuat ulang bila tergeser saat bertarung."]]],
  ["1.31.1", "11 Des 2026", [["staf", "🛠️", "Jadwal boss tampil untuk DPK", "Menu Boss Mingguan dan rak trofi boss di profil koas kini selalu menampilkan jadwal boss gelombang aktif."]]],
  ["1.31.0", "11 Des 2026", [["koas", "⚔️", "Rak trofi boss di profil", "Profilmu kini punya bagian Boss ditumbangkan — boss yang sudah kamu kalahkan tampil berwarna, lengkap dengan gelar langkanya."], ["staf", "🏆", "Daftar penakluk boss", "Profil koas kini menampilkan boss yang sudah ditumbangkan. Di menu Boss Mingguan tersedia daftar Para Penakluk Boss, nama lengkap, sisa nyawa, jam menang, dan tanda 🔥 untuk penakluk pertama."]]],
  ["1.30.2", "11 Des 2026", [["semua", "🛠️", "Perbaikan jendela profil", "Menggulir ke atas di jendela profil tidak lagi memuat ulang aplikasi, dan tombol Kembali kini menutup jendela tersebut — tidak lagi melompat ke Beranda."]]],
  ["1.30.0", "10 Des 2026", [["staf", "🗝️", "Kisi-kisi Ujian Lisan (khusus DPK)", "Di menu Koas Bimbingan (Guild) kini tersedia kolom untuk menuliskan kisi-kisi ujian lisan Anda. Kisi-kisi bersifat rahasia dan akan diolah menjadi latihan soal Bisikan Angel of Wisdom bagi koas bimbingan Anda."]]],
  ["1.29.0", "10 Des 2026", [["koas", "🌙", "Level Mythic baru", "Di atas Anesthesia Legend kini ada Lv8 Guardian of Sleep (3.600 XP), Lv9 Lord of the Airway (5.000 XP), dan Lv10 Immortal Anesthesiologist (6.800 XP). Setelah itu, setiap +300 XP menambah satu bintang ★."]]],
  ["1.28.0", "10 Des 2026", [["koas", "👼", "Bisikan Angel of Wisdom", "Sesekali kuis harian menyelipkan soal yang \"kabarnya sering ditanyakan Guardian-mu\". Kumpulkan semuanya di Kitab Bisikan, Markas Guild."]]],
  ["1.27.1", "10 Des 2026", [["koas", "📜", "Guardian's Decree", "Pengumuman dari DPK-mu kini tampil sebagai gulungan titah saat membuka aplikasi — wajib dibaca dulu sebelum lanjut."]]],
  ["1.27.0", "10 Des 2026", [
    ["koas", "🏰", "Guild & Markas Guild", "DPK-mu kini menjadi Guardian Guild-mu! Buka Markas Guild untuk melihat anggota, peringkat antar-Guild, dan pesan dari Guardian. Pilih Guild Master lewat voting (tidak bisa memilih diri sendiri)."],
    ["koas", "🐉", "Dragon Scroll", "Kirim pertanyaan ke DPK-mu lewat naga pengantar. Pertanyaan dan balasannya bisa dibaca seluruh anggota Guild."],
    ["koas", "⚔️", "Guild Quest & Final Judgment", "Review Article, Case Review, dan Penyuluhan kini menjadi 3 Guild Quest. Bisa dikerjakan sendiri atau lewat Quest Party. Selesaikan ketiganya untuk membuka gerbang The Guardian's Final Judgment."],
    ["koas", "🏅", "8 achievement Guild", "Guild Founded, Guild Master, First Scroll, Full Party, No One Left Behind, Boss Party, Legendary Guild, dan Ascended."],
    ["staf", "🛡️", "Koas Bimbingan (khusus DPK)", "Satu halaman untuk koas bimbingan Anda: konfirmasi ujian akhir, membalas pertanyaan koas, pengumuman khusus koas bimbingan (terlihat siapa yang sudah membaca), dan kalimat sambutan."],
    ["staf", "⚔️", "Quest Party", "Pembagian tugas kini berbentuk Party: Review Article, Case Review, dan Penyuluhan bisa berkelompok (1 orang atau lebih). Satu unggahan & presentasi berlaku untuk semua anggota Party."]]],
  ["1.26.0", "9 Des 2026", [
    ["koas", "📄", "Rapor Stase", "Lihat rapor resmimu di Akun → Rapor Stase Saya: kerajinan, penguasaan materi per topik, keterampilan klinis, tugas, dan capaian — dalam bahasa formal, bisa dicetak/PDF."],
    ["staf", "📄", "Rapor koas & kelompok", "Rapor otomatis tiap koas (bisa ditambah catatan dokter) dan rapor kelompok per gelombang: penguasaan per topik, kerajinan rata-rata, dan koas yang perlu perhatian. Buka lewat Akun atau tombol Lihat rapor di profil koas."],
    ["staf", "📊", "Kinerja DPK (KaSMF & admin)", "Rapor kinerja dokter pembimbing per bulan, peringatan tindak lanjut, dan daftar staf terakhir aktif — khusus akun KaSMF dan admin."]]],
  ["1.25.1", "8 Des 2026", [
    ["koas", "⚔️", "Battle: 10 tantangan per hari", "Batas tantangan naik jadi 10 per hari. Sisa tantanganmu terlihat saat memilih lawan, dan ada pemberitahuan jelas kalau batasnya sudah habis. Membuka tantangan dari teman juga kini lebih lancar."]]],
  ["1.25.0", "7 Des 2026", [
    ["koas", "⚔️", "BOSS MINGGUAN!", "Setiap Jumat–Minggu satu boss bangkit: Inferno King, CICO Phantom, Anaphylaxis Hydra, LAST Serpent, dan boss terakhir Shock Leviathan. Jawab benar untuk menyerang, jawab salah dan kamu kehilangan ❤️. Hanya sekali per minggu!"],
    ["koas", "🏷️", "Rampasan langka", "Tumbangkan boss untuk title langka khusus boss itu, Kotak Emas, +150 XP, dan achievement Boss Slayer. Kalahkan semuanya untuk Boss Annihilator + bingkai eksklusif."],
    ["staf", "⚔️", "Boss mingguan koas", "Lihat jadwal boss, siapa saja yang berhasil menumbangkannya, dan coba pratinjau pertarungannya lewat menu Akun → Boss Mingguan."],
    ["semua", "🏛️", "Pembantai Boss di Hall of Fame", "Nama para penakluk boss kini terukir di Hall of Fame tiap gelombang."]]],
  ["1.24.0", "7 Des 2026", [
    ["semua", "🐉", "Nama level baru", "Scrub Rookie → Airway Keeper → Fluid Alchemist → Induction Commander → Ventilator Tamer → Shock Slayer → Anesthesia Legend."],
    ["koas", "📤", "Kartu Level Up", "Saat naik level, bagikan kartu level kerenmu ke Story IG atau status WA. Bisa juga kapan saja lewat tombol \"Bagikan level\" di beranda."],
    ["koas", "🔒", "Intip level berikutnya", "Emblem level selanjutnya tampil terkunci di samping bar XP. Kumpulkan XP untuk membukanya!"],
    ["staf", "🟢", "Terakhir aktif", "Di daftar koas kini terlihat kapan tiap koas terakhir membuka aplikasi: 🟢 hari ini, 🟡 1–2 hari lalu, 🔴 lebih lama. Cocok untuk tahu siapa yang perlu dicolek."]]],
  ["1.23.6", "7 Des 2026", [
    ["semua", "🐉", "Nama level kini berbahasa Inggris", "Rookie Intern → Airway Keeper → Fluid Alchemist → Induction Master → Ventilator Tamer → Shock Conqueror → Anesthesia Legend. Tingkatannya: Bronze, Silver, Gold, Platinum, Diamond, Epic, Mythic."]]],
  ["1.23.5", "7 Des 2026", [
    ["semua", "📈", "XP teman langsung terlihat", "XP dari kuis, streak, battle, tepuk tangan, bintang, dan lencana skill kini langsung terhitung di leaderboard, walau temannya belum membuka aplikasi lagi."]]],
  ["1.23.4", "7 Des 2026", [
    ["semua", "🧭", "Tur singkat fitur", "Pengenalan fitur-fitur utama saat pertama membuka aplikasi. Bisa diulang dari menu Akun (koas)."],
    ["staf", "💡", "Saran Bintang Dokter", "Rekomendasi koas yang layak diapresiasi di beranda. Hanya saran — Anda tetap yang memutuskan."],
    ["koas", "🎬", "Penutupan stase", "Di hari terakhir stase, ada halaman kenangan: lencana terbaik, keterampilan klinis, dan kesan dari dokter."]]],
  ["1.22.0", "7 Des 2026", [
    ["koas", "🌟", "Bintang Dokter", "Dokter anestesi kini bisa memberimu bintang langsung — kumpulkan untuk Doctor's Favorite → Rising Star → Chosen One."],
    ["koas", "🩺", "Lencana keterampilan klinis", "First Intubation, Airway Guardian, LMA Rookie, IV Line Master, Code Blue Hero — disahkan langsung oleh dokter."],
    ["koas", "🎁", "Hadiah Kotak Emas", "Dokter bisa menghadiahkan Kotak Emas spesial untukmu."],
    ["staf", "🌙", "Arch-Consultant & Watcher", "Identitas khusus dokter anestesi dan admin. Beri Bintang, lencana keterampilan, Kotak Emas, atau colek koas dari profil mereka di Peringkat."]]],
  ["1.21.1", "7 Des 2026", [
    ["koas", "🎁", "Kotak misteri harian", "Selesai kuis = Kotak Biasa, plus flashcard = Kotak Emas. Isinya XP, Kartu Legenda, Clinical Pearl, Perisai Streak, sampai bingkai super langka!"],
    ["koas", "⭐", "Achievement bertingkat", "King of the Week, Flawless, Unstoppable & lainnya bisa naik tingkat: Reigning King, Emperor, Godlike…"],
    ["koas", "✨", "Etalase & bingkai", "Pajang 3 lencana favorit, pilih gelar, dan pasang bingkai avatar."],
    ["koas", "🎯", "Rival", "Kartu rival di beranda dan notifikasi saat ada yang menyalipmu."],
    ["staf", "✨", "Profil koas makin lengkap", "Ketuk nama koas untuk melihat etalase lencana, gelar, dan bingkainya."]]],
  ["1.20.0", "6 Des 2026", [
    ["koas", "🏅", "Achievement!", "21 lencana dari Common sampai Legendary — 3 di antaranya rahasia. Buka di menu Achievement."],
    ["koas", "🃏", "Flashcard tebak dosis", "Sekarang pilih dosis yang benar dari 4 pilihan. Hanya jawaban benar yang dihitung hafal."],
    ["staf", "🏅", "Achievement koas", "Koas kini mengumpulkan lencana prestasi. Lihat koleksinya dengan mengetuk nama koas di Peringkat."]]],
  ["1.19.1", "6 Des 2026", [
    ["semua", "🏛️", "Hall of Fame baru", "Ruang legenda bernuansa emas dengan logo Legends of Anesthesia. Siapa juara gelombang ini?"]]],
  ["1.18.0", "6 Des 2026", [
    ["koas", "🧑‍⚕️", "Avatar karakter", "Pilih 1 dari 12 avatar di Akun → Avatar Saya. Tampil di peringkat, battle & profil."],
    ["staf", "🧑‍⚕️", "Avatar koas", "Koas kini bisa memilih avatar karakter yang tampil di daftar & peringkat."]]],
  ["1.17.1", "6 Des 2026", [
    ["semua", "🔄", "Pembaruan otomatis", "Aplikasi kini memperbarui dirinya sendiri saat dibuka. Di Android (APK 1.5+), pembaruan cukup tekan Perbarui → Instal."],
    ["semua", "✨", "Layar \"Yang baru\"", "Setiap selesai pembaruan, muncul ringkasan fitur baru seperti ini."]]],
  ["1.16.0", "6 Des 2026", [
    ["koas", "👑", "Notifikasi sorotan", "Kabar juara mingguan, teman yang mencapai level Epik/Mitos, dan skor sempurna 100."],
    ["staf", "🔔", "Notifikasi lebih tepat sasaran", "Upload & pengajuan presentasi hanya ke dokter pembimbingnya, plus koas siap ujian, makalah tertunda >3 hari, dan ringkasan Senin."]]],
  ["1.15.0", "6 Des 2026", [
    ["koas", "🎯", "Misi mingguan", "3 misi baru tiap Senin dengan bonus XP."],
    ["semua", "👤", "Profil teman", "Ketuk nama di peringkat untuk melihat level, statistik, dan rekor battle."],
    ["semua", "🏛️", "Hall of Fame", "Para juara tiap gelombang tercatat permanen."]]],
  ["1.14.0", "6 Des 2026", [
    ["semua", "🏅", "Emblem level", "7 tingkatan dari 🐣 Koas Baru sampai 🐉 Legenda Anestesi, lengkap dengan bar XP."]]],
  ["1.13.0", "6 Des 2026", [
    ["koas", "⚔️", "Battle kuis", "Tantang teman adu 5 soal."],
    ["semua", "📅", "Juara mingguan & 👏 tepuk tangan", "Leaderboard reset tiap Senin; beri apresiasi untuk juara harian."],
    ["koas", "🎞️", "Stase Wrapped & fun fact", "Rangkuman stase di minggu ke-5 dan fakta seru anestesi tiap hari."]]],
];
function cekYangBaru() {
  if (!S || S.mustChange) return;
  const key = "versiDilihat_" + (S.nim || S.role), lama = store.get(key, null) || "1.12.9";
  if (!newer(APP_VERSION, lama)) return;
  const peran = S.role === "koas" ? "koas" : "staf";
  const rilis = CATATAN_RILIS.filter(([v]) => newer(v, lama) && !newer(v, APP_VERSION))
    .map(([v, tgl, it]) => [v, tgl, it.filter(x => x[0] === "semua" || x[0] === peran)]).filter(r => r[2].length).slice(0, 3);
  if (!rilis.length) return;
  let coba = 0;
  const tampil = () => {
    if ($("#modal.open") || $(".tur") || $(".gov") || $(".bossov")) { if (++coba < 30) setTimeout(tampil, 2000); return; }
    store.set(key, APP_VERSION);
    modal(`<div class="center"><div style="font-size:40px">✨</div><h3 style="margin:4px 0 2px">Yang baru di aplikasi</h3><p class="small muted" style="margin:0 0 8px">Versi ${APP_VERSION}</p></div>
    ${rilis.map(([v, tgl, it]) => `<div class="ybv"><small>v${v} · ${tgl}</small>${it.map(([, ic, t, s]) => `<div class="ybi"><span>${ic}</span><div><b>${esc(t)}</b><p>${esc(s)}</p></div></div>`).join("")}</div>`).join("")}
    <button class="btn" onclick="closeModal()">Mantap, lanjut 👍</button>`);
  };
  setTimeout(tampil, 1200);
}

// ---------------- KABAR TERBARU (revisi, ACC, presentasi, pengumuman) ----------------
function kabarSnapshot(dk) {
  const snap = {};
  JENIS.forEach(j => { const t = latest(dk.tugas, S.nim, j.id); if (t) snap[j.id] = [t.versi, t.status, t.nilai, t.koreksi].join("|"); });
  (dk.pengumuman || []).forEach(p => snap["p_" + p.id] = "1");
  // v1.51: Party yang memuat koas ini (per kategori) → kabar bila baru masuk / topik berubah
  KATEGORI.forEach(k => { const r = (dk.pembagian || []).find(x => x.jenis === k.bagi && splitNims(x.nim).some(n => sameNim(n, S.nim))); if (r) snap["pb_" + k.id] = r.id + "|" + String(r.topik || ""); });
  if (dk.server) KATEGORI.forEach(k => { const p = presOf(dk.presentasi, S.nim, k.id); if (p) snap["pr_" + k.id] = p.status; });
  (dk.battle || []).forEach(b => { if (b.status === "Menunggu" && sameNim(b.lawan, S.nim)) snap["bt_" + b.id] = "1"; });
  (dk.sorotan || []).forEach(s => snap["so_" + s.id] = "1");
  const aku = dk.lb && (dk.lb.harian || []).find(x => sameNim(x.nim, S.nim)); if (aku && aku.tepuk) snap["tp_" + hariIni()] = aku.tepuk;
  return snap;
}
// v1.51: ambil bagian topik yang menyebut nama koas, mis. "… nyeri perioperatif (kadek putra)"
function fokusSaya(topik) {
  const STOP = ["muhamad", "muhammad", "lalu", "kadek", "baiq", "putu", "made", "komang", "ketut", "wayan", "gede", "putri", "dewi", "nyoman"];
  const kata = String(S.nama || "").toLowerCase().split(/\s+/).filter(w => w.length >= 4 && !STOP.includes(w));
  const ada = (teks, w) => new RegExp("(^|[^a-z])" + w.replace(/[^a-z]/g, "") + "($|[^a-z])").test(String(teks).toLowerCase());
  const seg = String(topik).split(/(?<=\))\s*[.;]?\s*/).find(x => { const m = x.match(/\(([^)]*)\)\s*$/); return m && kata.some(w => ada(m[1], w)); });
  if (seg) return seg.replace(/\([^)]*\)\s*$/, "").replace(/^\s*\d+\.\s*/, "").trim().slice(0, 140);
  // format "Nama Koas: fokus bahasan. Nama lain: …"
  const seg2 = String(topik).split(/(?<=\.)\s*(?=[A-Z][^.:]{2,45}:)/).find(x => { const i = x.indexOf(":"); return i > 0 && kata.some(w => ada(x.slice(0, i), w)); });
  return seg2 ? seg2.slice(seg2.indexOf(":") + 1).trim().slice(0, 140) : "";
}
function kabarCard(dk) {
  const key = "kabar_" + S.nim + "_" + S.gelombangId, lama = store.get(key, null), baru = kabarSnapshot(dk);
  if (!lama) { store.set(key, baru); return; }        // pertama kali: simpan saja
  const items = [];
  JENIS.forEach(j => {
    if (!baru[j.id] || baru[j.id] === lama[j.id]) return;
    const t = latest(dk.tugas, S.nim, j.id);
    if (t.status === "Revisi") items.push({ ic: "✏️", t: `${j.nama}: perlu revisi`, s: t.koreksi ? String(t.koreksi).split(/\n+/).filter(Boolean).length + " poin koreksi dari pembimbing" : "Lihat catatan pembimbing", go: "tugas", c: "red" });
    else if (t.status === "ACC" && (lama[j.id] || "").split("|")[1] !== "ACC") items.push({ ic: "✅", t: `${j.nama}: ACC`, s: t.koreksi ? "Disetujui pembimbing · ada catatan" : "Sudah disetujui pembimbing", go: "tugas", c: "green", hore: 1 });
  });
  KATEGORI.forEach(k => {
    const b = baru["pb_" + k.id]; if (!b || b === lama["pb_" + k.id]) return;
    const ganti = String(lama["pb_" + k.id] || "").split("|")[0] === b.split("|")[0], topik = b.slice(b.indexOf("|") + 1), fokus = fokusSaya(topik);
    items.push({ ic: "⚔️", t: `${ganti ? "Topik Party diperbarui" : "Kamu masuk Party"} ${k.nama}`, s: fokus ? "Fokusmu: " + fokus : topik.slice(0, 110) || "Lihat anggota & pembimbing di menu Tugas", go: "tugas", c: "blue" });
  });
  KATEGORI.forEach(k => { if (baru["pr_" + k.id] === "Selesai" && lama["pr_" + k.id] !== "Selesai") items.push({ ic: "🎤", t: `Presentasi ${k.nama} tercatat ✓`, s: "Ditandai oleh dokter pembimbing", go: "tugas", c: "green", hore: 1 }); });
  (dk.battle || []).forEach(b => {
    if (b.status === "Selesai" && sameNim(b.penantang, S.nim) && !store.get("bt_lihat_" + S.nim + "_" + b.id)) {
      const h = hasilBattle(b); items.push({ ic: h === "menang" ? "🏆" : h === "kalah" ? "⚔️" : "🤝", t: `Battle vs ${b.namaL}: kamu ${h.toUpperCase()}`, s: `Skor ${b.skorP} – ${b.skorL}`, go: "battle", c: h === "menang" ? "green" : "blue", hore: h === "menang" ? 1 : 0, bt: b.id });
    }
    if (b.status === "Menunggu" && sameNim(b.lawan, S.nim) && !lama["bt_" + b.id]) items.push({ ic: "⚔️", t: `${b.namaP} menantangmu battle!`, s: "5 soal · berlaku 48 jam", go: "battle", c: "amber" });
  });
  const soBaru = (dk.sorotan || []).filter(s => !lama["so_" + s.id]);
  if (soBaru.length) items.push({ ic: soBaru[0].ic || "✨", t: soBaru.length > 1 ? `${soBaru.length} sorotan baru dari teman-teman` : soBaru[0].pesan, s: soBaru.length > 1 ? soBaru.map(s => s.ic + " " + s.pesan).join(" · ").slice(0, 120) : "Sorotan stase", go: "leaderboard", c: "amber", hore: soBaru.some(s => /sempurna|Level 7|Juara/.test(s.pesan)) ? 1 : 0 });
  const aku = dk.lb && (dk.lb.harian || []).find(x => sameNim(x.nim, S.nim));
  if (aku && aku.tepuk && aku.tepuk > Number(lama["tp_" + hariIni()] || 0)) items.push({ ic: "👏", t: `${aku.tepuk} tepuk tangan untukmu hari ini`, s: "Teman & dokter mengapresiasi skormu", go: "leaderboard", c: "green" });
  const pgBaru = (dk.pengumuman || []).filter(p => !lama["p_" + p.id]);
  if (pgBaru.length) items.push({ ic: "📢", t: pgBaru.length > 1 ? `${pgBaru.length} pengumuman baru` : "Pengumuman baru", s: String(pgBaru[0].isi).slice(0, 80), go: "pengumuman", c: "amber" });
  if (!items.length) return;
  if (items.some(i => i.hore)) setTimeout(konfeti, 500);
  if (!$("#kbcard")) return;
  $("#kbcard").innerHTML = `<div class="kb"><div class="lbh"><b>🔔 Kabar terbaru</b><button class="lnk" onclick="tandaiKabar()">Tandai sudah dibaca</button></div>
  ${items.map(i => `<button class="row kbi ${i.c}" onclick="tandaiKabar();go('${i.go}')"><span class="ic">${i.ic}</span><div><b>${esc(i.t)}</b><span class="small muted">${esc(i.s)}</span></div><span class="go">›</span></button>`).join("")}</div>`;
  CACHE.kabarBaru = baru; CACHE.kabarBt = items.filter(i => i.bt).map(i => i.bt);
  const kirim = items.map(i => i.t).join(" · ");
  if (store.get(key + "_notif", "") !== kirim) {
    store.set(key + "_notif", kirim);
    if (NATIVE) NATIVE.notify("Koas Anestesi — kabar baru", kirim);
    else if ("Notification" in window && Notification.permission === "granted") navigator.serviceWorker?.ready.then(r => r.showNotification("Koas Anestesi — kabar baru", { body: kirim, icon: "icon-192.png", tag: "kabar" })).catch(() => {});
  }
}
function tandaiKabar() {
  (CACHE.kabarBt || []).forEach(id => store.set("bt_lihat_" + S.nim + "_" + id, 1));
  if (CACHE.kabarBaru) store.set("kabar_" + S.nim + "_" + S.gelombangId, CACHE.kabarBaru);
  const el = $("#kbcard"); if (el) el.innerHTML = "";
}

// ---------------- PEMBARUAN APK (Android) ----------------
async function cekApk() {
  if (!NATIVE || !NATIVE.appVersion) return;
  try {
    const v = await (await fetch("version.json?t=" + Date.now(), { cache: "no-store" })).json();
    if (v.apk && newer(v.apk, NATIVE.appVersion()) && v.apkUrl) {
      const b = $("#upd");
      const bisa = NATIVE.canSelfUpdate && (() => { try { return NATIVE.canSelfUpdate(); } catch { return false; } })();
      b.innerHTML = `<div><b>Aplikasi versi ${esc(v.apk)} tersedia</b><span id="apkst">${esc(v.apkCatatan || "Data tidak hilang")}</span><div class="apkbar" id="apkbar"><i></i></div></div><button id="apkbtn" onclick="${bisa ? `updateApk('${esc(v.apkUrl)}')` : `location.href='${esc(v.apkUrl)}'`}">${bisa ? "Perbarui" : "Unduh"}</button>`;
      b.classList.add("show");
    }
  } catch {}
}

function updateApk(url) {
  const btn = $("#apkbtn"); if (btn) { btn.disabled = true; btn.textContent = "…"; }
  $("#apkst").textContent = "Mengunduh pembaruan…"; $("#apkbar").classList.add("on");
  NATIVE.updateApk(url);
}
window.onApkProgress = (p, selesai) => {
  const bar = $("#apkbar i"); if (bar) bar.style.width = p + "%";
  const st = $("#apkst"); if (st) st.textContent = selesai ? "Ketuk \"Instal\" / \"Perbarui\" pada layar berikutnya ✓" : `Mengunduh… ${p}%`;
  if (selesai) { const btn = $("#apkbtn"); if (btn) { btn.disabled = false; btn.textContent = "Ulangi"; } }
};
window.onApkGagal = m => { const st = $("#apkst"); if (st) st.textContent = "Gagal: " + m; const btn = $("#apkbtn"); if (btn) { btn.disabled = false; btn.textContent = "Coba lagi"; } };

// ---------------- PENGUMUMAN ----------------
// v1.32.5: ringkasan dokter penanggung jawab di Beranda koas & staf
// v1.35: koas — konfirmasi kehadiran kuliah yang masih dibuka
function kulKoasCard(kul) {
  const el = $("#kulcard"); if (!el) return; const l = (kul || []).filter(k => k.buka && !k.saya && !k.lapor);
  const bd = $("#kulBadge"); if (bd) { bd.textContent = l.length || ""; bd.style.display = l.length ? "flex" : "none"; }
  el.innerHTML = l.length ? `<button class="card pjr" onclick="go('kuliah')"><div class="lbh"><b>🎓 Konfirmasi kehadiran kuliah</b><span class="bdg amber">${l.length}</span></div>${l.map(k => `<div><span>${esc(k.judul)}</span><b>${esc(drPendek(k.dokter))}</b></div>`).join("")}<p class="small muted" style="margin:6px 0 0">Ketuk untuk centang bila kamu ikut — batas 3 hari setelah kuliah.</p></button>` : "";
}
function pjRingkas(pembagian) {
  const el = $("#pjcard"); if (!el) return; const rows = pembagian || [], pendek = n => String(n || "").replace(/,.*$/, "").replace(/^dr\.\s*(Hj\.\s*)?/i, "dr. ");
  const isi = [["🩺", "Case Review", "Case Review"], ["📰", "Jurnal", "Journal Reading"], ["📣", "Penyuluhan", "Penyuluhan"], ["👨‍⚕️", "Materi / Kuliah", "Materi"]]
    .map(([ic, lbl, j]) => { const r = rows.find(x => x.jenis === j && (j === "Materi" || (!String(x.nim || "").trim() && !String(x.topik || "").trim()))); return r ? `<div><span>${ic} ${lbl}</span><b>${esc(pendek(r.pembimbing))}</b></div>` : ""; }).filter(Boolean);
  el.innerHTML = isi.length ? `<button class="card pjr" onclick="go('pembagian')"><div class="lbh"><b>👨‍⚕️ Dokter penanggung jawab</b><span class="small muted">Quest Party ›</span></div>${isi.join("")}</button>` : "";
}
function pgCard(list) {
  const el = $("#pgcard"); if (!el || !list || !list.length) return;
  el.innerHTML = `<div class="pg"><div class="lbh"><b>📢 Pengumuman</b>${list.length > 2 ? `<button class="lnk" onclick="go('pengumuman')">Semua ›</button>` : ""}</div>
  ${list.slice(0, 2).map(p => `<div class="pgi ${p.untuk ? "dec" : ""} ${p.untuk && S.role === "koas" && !String(p.baca || "").split(",").some(n => sameNim(n, S.nim)) && !store.get("dec_" + p.id) ? "baru" : ""}" ${p.untuk ? `onclick="go('guild')"` : ""}>${p.untuk ? `<small class="dect">📜 GUARDIAN'S DECREE</small>` : ""}<div>${esc(p.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${namaStaf(p.oleh)} · ${jam(p.waktu)}</span></div>`).join("")}</div>`;
}
// Pengumuman khusus Guild hanya terlihat oleh DPK pemilik Guild (dan admin); pengumuman umum terlihat semua
function pgUntukSaya(p) { return !p.untuk || S.role !== "dpk" || p.untuk === S.nama || p.oleh === S.nama || dpkCocokW(p.untuk, S.nama); }
ROUTES.pengumuman = async () => {
  shell("Pengumuman", `${isStaff() ? `<div class="card"><label style="margin-top:0">Tulis pengumuman untuk koas gelombang ini</label><textarea id="pgi" rows="4" placeholder="mis. Kuliah besok dipindah ke jam 10.00 di ruang diklat"></textarea><button class="btn" onclick="kirimPg()">📢 Kirim pengumuman</button></div>` : ""}<div id="pgl">${SK(2)}</div>`);
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: S.gid } : {}, d => { const el = $("#pgl"); if (el) el.innerHTML = d.pengumuman.filter(pgUntukSaya).map(p => `<div class="row"><span class="ic">${p.untuk ? "📜" : "📢"}</span><div>${p.untuk ? `<small class="muted">${S.role === "koas" ? "Guardian's Decree" : "Khusus koas bimbingan " + esc(dpkDari(p.untuk))}</small>` : ""}<div>${esc(p.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${namaStaf(p.oleh)} · ${jam(p.waktu)}</span></div>${S.role === "admin" || (isStaff() && p.oleh === S.nama) ? `<button class="ib sm" onclick="hapusPg('${p.id}')">🗑</button>` : ""}</div>`).join("") || kosong("Belum ada pengumuman", "", "kosong"); });
};
async function kirimPg() { const isi = $("#pgi").value.trim(); if (!isi) return toast("Isi pengumuman kosong", true); await run(() => api("addPengumuman", { gelombangId: S.gid, isi })); toast("Pengumuman terkirim"); render(); }
async function hapusPg(id) { if (await ask("Hapus pengumuman ini?")) { await run(() => api("delPengumuman", { id })); render(); } }

// ---------------- RINGKASAN STASE ----------------
function htmlRingkasan(k, d, lbTotal, extra = "") {
  const pres = d.server ? d.presentasi : undefined, kuis = d.kuis || [];
  const kz = kuis.filter(x => sameNim(x.nim, k.nim)), rata = kz.length ? (kz.reduce((a, b) => a + Number(b.skor), 0) / kz.length).toFixed(0) : "–";
  const rank = lbTotal ? lbTotal.findIndex(x => sameNim(x.nim, k.nim)) : -1, sy = syaratUjian(d.tugas, d.pembagian, k.nim, pres), st = streakKuis(kz);
  return `<div class="card"><div class="th kh">${avatar(k.nama, 46, k.nim)}<div><b style="font-size:17px">${esc(k.nama)}</b><span class="small muted">NIM ${esc(k.nim)} · DPK: ${esc(k.dpk ? k.dpk.replace(/,.*$/, "") : "belum dipilih")}${S.role !== "koas" ? "<br>" + aktifTeks(k, kuis) : ""}</span></div></div></div>
  <div class="stat"><div><b>${sy.done}/${sy.total}</b>syarat ujian</div><div><b>${rata}</b>rata² kuis</div><div><b>${rank >= 0 ? medal(rank) : "–"}</b>peringkat kuis</div></div>
  ${S.role === "koas" && sameNim(S.nim, k.nim) ? `<div class="card"><b>⭐ Level</b>${htmlLevel(hitungXP(d))}</div>` : ""}
  <div class="card"><div class="lbh"><b>🏅 Pencapaian</b>${st ? `<span class="streak">🔥 ${st} hari</span>` : ""}</div>${htmlLencana(lencana(k, d.tugas, kuis, pres, d.pembagian))}</div>
  <div class="card"><b>Tugas</b>${sy.list.map(x => { const mk = JENIS.find(j => j.kat === x.k.id && j.koreksi), sl = JENIS.find(j => j.kat === x.k.id && !j.koreksi), tm = latest(d.tugas, k.nim, mk.id), ts = latest(d.tugas, k.nim, sl.id);
    return `<div class="kt" style="--kc:${x.k.warna}"><div class="small"><b>${x.k.ic} ${x.k.nama}</b> ${x.ok ? "✅" : ""}</div><div class="mrow"><span>Makalah${tm ? ` <span class="small muted">v${tm.versi}</span>` : ""}</span>${statusBadge(tm, mk.id)}</div><div class="mrow"><span>Slide${ts ? ` <span class="small muted">v${ts.versi}</span>` : ""}</span>${statusBadge(ts, sl.id)}</div>${pres ? `<div class="mrow"><span>🎤 Presentasi</span>${x.pr && x.pr.status === "Selesai" ? `<span class="bdg green">Sudah ✓</span>` : x.pr ? `<span class="bdg amber">Diajukan</span>` : `<span class="bdg gray">Belum</span>`}</div>` : ""}</div>`; }).join("")}</div>
  <div class="card"><b>Kuis harian</b><p class="small" style="margin:6px 0 0">Mengikuti <b>${kz.length}</b> hari · total skor <b>${kz.reduce((a, b) => a + Number(b.skor), 0)}</b>${st ? ` · 🔥 ${st} hari beruntun` : ""}</p></div>${extra}`;
}
ROUTES.ringkasan = async () => {
  shell("Ringkasan Stase", `<div id="rk">${SK(3)}</div>`);
  await live("dashboardKoas", {}, async d => {
    const lb = d.lb || await api("leaderboard").catch(() => ({ total: [] }));
    const el = $("#rk"); if (!el) return; lencana.dk = d;
    const st = fcState(), hafal = DOSIS.filter((_, i) => st[i] && st[i].box >= 4).length;
    const tugasSaya = d.pembagian.filter(x => splitNims(x.nim).some(n => sameNim(n, S.nim)));
    el.innerHTML = `<p class="small muted">${esc(S.gelombang.nama)} · minggu ${mingguKe(S.gelombang)} dari 5</p>` + htmlRingkasan(S, d, lb.total,
      `<div class="card"><b>Flashcard dosis</b><div class="prog"><div style="width:${hafal / DOSIS.length * 100}%"></div></div><p class="small" style="margin:6px 0 0">${hafal}/${DOSIS.length} kartu sudah hafal</p></div>
      <div class="card"><b>Pembagian untuk saya</b>${tugasSaya.length ? tugasSaya.map(x => `<div class="mrow"><span>${esc(x.jenis)}: ${esc(x.topik)}</span><span class="small muted">${esc(String(x.pembimbing || "").replace(/,.*$/, ""))}</span></div>`).join("") : `<p class="small muted">Belum ada.</p>`}</div>
      ${wrappedSiap(S.gelombang) ? `<button class="btn" onclick="go('wrapped')">🎞️ Lihat Stase Wrapped</button>` : ""}
      <p class="small muted center">Nilai tugas dicatat di logbook.</p>`);
  });
};
function ringkasanKoas(nim) {
  const d = CACHE.dash, k = d.koas.find(x => sameNim(x.nim, nim));
  modal(`<h3 style="margin-bottom:10px">Ringkasan Stase</h3>${htmlRingkasan(k, d, CACHE.lbTotal)}<button class="btn ghost" onclick="closeModal()">Tutup</button>`);
}

// ---------------- PENGINGAT HARIAN ----------------
function fcDueHariIni() { const st = fcState(); return DOSIS.filter((_, i) => !st[i] || st[i].due <= today()).length; }
function selesaiHariIni(jenis) { return store.get("done_" + jenis + "_" + (S.nim || ""), "") === hariIni(); }
function tandaiSelesai(jenis) {
  store.set("done_" + jenis + "_" + (S.nim || ""), hariIni());
  if (selesaiHariIni("kuis") && selesaiHariIni("flash")) NATIVE?.setDone(hariIni());
  if (selesaiHariIni("kuis") && selesaiHariIni("flash") && window.caches) caches.open("koas-meta").then(c => c.put("/__done", new Response(hariIni()))).catch(() => {});
}
function pengingatHarian(lb, dk) {
  if (S.role !== "koas" || !lb) return;
  const weekend = [0, 6].includes(new Date().getDay());
  const belum = dk ? JENIS.filter(j => !latest(dk.tugas, S.nim, j.id)) : [];
  const revisi = dk ? JENIS.filter(j => latest(dk.tugas, S.nim, j.id)?.status === "Revisi") : [];
  NATIVE?.setPending([belum.length ? "Belum upload: " + belum.map(j => j.nama).join(", ") : "", revisi.length ? "Perlu revisi: " + revisi.map(j => j.nama).join(", ") : ""].filter(Boolean).join(" · "));
  if (lb.sudah) tandaiSelesai("kuis");
  const flashDone = selesaiHariIni("flash") || fcDueHariIni() === 0;
  const todo = [];
  if (!lb.sudah) todo.push(`<button class="row" onclick="closeModal();go('kuis')"><span class="ic">🏆</span><div><b>Kuis harian belum dikerjakan</b><span class="small muted">10 soal · rebut juara hari ini!</span></div><span class="go">›</span></button>`);
  if (!flashDone) todo.push(`<button class="row" onclick="closeModal();go('flash')"><span class="ic">🃏</span><div><b>Flashcard dosis hari ini</b><span class="small muted">${Math.min(20, fcDueHariIni())} kartu menunggu</span></div><span class="go">›</span></button>`);
  if (weekend && (belum.length || revisi.length)) todo.push(`<button class="row" onclick="closeModal();go('tugas')"><span class="ic">📤</span><div><b>Cek tugas akhir pekan</b><span class="small muted">${belum.length ? "Belum upload: " + belum.map(j => j.nama).join(", ") : ""}${belum.length && revisi.length ? " · " : ""}${revisi.length ? "Perlu revisi: " + revisi.map(j => j.nama).join(", ") : ""}</span></div><span class="go">›</span></button>`);
  if (!todo.length || sessionStorage.getItem("ingat_" + hariIni())) return;
  try { sessionStorage.setItem("ingat_" + hariIni(), "1"); } catch {}
  const izin = NATIVE ? !NATIVE.notifEnabled() : ("Notification" in window && Notification.permission === "default");
  modal(`<h3>📅 Tugas harian kamu</h3><p class="small muted">Selesaikan sebelum pukul 24.00.</p>${todo.join("")}
  ${izin ? `<button class="btn ghost" onclick="aktifkanPengingat()">🔔 Aktifkan notifikasi pengingat</button>` : ""}<button class="btn ghost" onclick="closeModal()">Nanti</button>`);
  if (NATIVE) { NATIVE.notify("Koas Anestesi", "Kuis harian & flashcard hari ini menunggu kamu 🏆"); }
  else if ("Notification" in window && Notification.permission === "granted") {
    navigator.serviceWorker?.ready.then(r => r.showNotification("Koas Anestesi", { body: "Kuis harian & flashcard hari ini menunggu kamu 🏆", icon: "icon-192.png", tag: "harian" })).catch(() => {});
  }
}
window.onNativeNotif = ok => toast(ok ? "Pengingat aktif ✓ (tiap hari ±19.00)" : "Izin notifikasi ditolak", !ok);
async function aktifkanPengingat() {
  if (NATIVE) { NATIVE.requestNotif(); return; }
  try {
    const p = await Notification.requestPermission();
    if (p === "granted") {
      const r = await navigator.serviceWorker?.ready;
      if (r && "periodicSync" in r) await r.periodicSync.register("pengingat-harian", { minInterval: 12 * 3600 * 1000 }).catch(() => {});
      toast("Pengingat aktif ✓");
    }
  } catch { toast("Notifikasi tidak didukung di perangkat ini", true); }
}

// ---------------- MATERI ----------------
ROUTES.materi = async () => {
  shell("Materi Kuliah", `<div id="ml">${SK(4)}</div>`);
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: S.gid } : {}, d => { CACHE.matD = d; drawMateri(d); });
};
// v1.35: materi dikelompokkan per dokter pengunggah; materi lama = "Materi SMF Anestesi"
const drPendek = n => String(n || "").replace(/,.*$/, "");
function grupMateri(list, item) {
  const per = {}; (list || []).forEach(x => (per[x.oleh || ""] = per[x.oleh || ""] || []).push(x));
  const urut = Object.keys(per).filter(Boolean).sort().concat(per[""] ? [""] : []);
  return urut.map(k => `<div class="sec">${k ? "👨‍⚕️ " + esc(drPendek(k)) : "📚 Materi SMF Anestesi"}</div>` + per[k].slice().sort((a, b) => String(b.waktu || "").localeCompare(String(a.waktu || ""))).map(item).join("")).join("");
}
function itemMateri(x) { return `<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="ic">📄</span><div><b>${esc(x.judul)}</b><span class="small muted">${esc(x.kategori || "Materi")}${x.waktu ? " · " + tgl(new Date(x.waktu)) : ""}</span></div><span class="go">⬇</span></a>`; }
// Sesi kuliah: sah bila ≥ separuh koas konfirmasi hadir (dicentang koas sendiri, bukan dokter)
function kuliahStatus(k) { const perlu = Math.ceil((k.n || 0) / 2); return k.sah ? `<span class="bdg green">✅ Terverifikasi · ${k.hadirN}/${k.n} hadir</span>` : `<span class="bdg amber">⏳ Menunggu konfirmasi · ${k.hadirN}/${perlu} koas</span>`; }
function itemKuliah(k) {
  const koasV = S.role === "koas", admin = S.role === "admin", milik = S.role === "dpk" && S.nama === k.dokter && !k.hadirN;
  const aksiKoas = !koasV ? "" : k.buka
    ? `<div class="two" style="margin-top:6px">${k.saya ? `<button class="btn sm ghost" onclick="hadirKuliah('${k.id}',false)">Batal ikut</button>` : `<button class="btn sm" onclick="hadirKuliah('${k.id}',true)">✅ Saya ikut kuliah ini</button>`}${k.lapor ? `<span class="small muted">⚠️ Sudah kamu laporkan</span>` : `<button class="btn sm ghost" onclick="laporKuliah('${k.id}')">⚠️ Kuliah ini tidak terjadi</button>`}</div>`
    : `<span class="small">${k.saya ? "✅ Kamu hadir" : "❌ Kamu tercatat tidak hadir"}</span>`;
  const mat = k.materiId && ((CACHE.matD || {}).materi || []).find(m => m.id === k.materiId);
  return `<div class="row kul"><span class="ic">🎓</span><div><b>${esc(k.judul)}</b><span class="small muted">${esc(drPendek(k.dokter))} · ${tgl(new Date(k.tanggal + "T12:00:00"))}${k.buka ? " · konfirmasi dibuka" : ""}</span>${kuliahStatus(k)}
    ${!koasV && k.laporN ? `<span class="small" style="color:var(--red)">⚠️ ${k.laporN} koas melaporkan kuliah ini tidak terjadi</span>` : ""}${!koasV && k.koreksi ? `<span class="small muted">✏️ ${esc(k.koreksi)}</span>` : ""}
    ${mat ? `<a class="lnk" href="${esc(mat.url)}" target="_blank" rel="noopener">📄 Slide materi</a>` : ""}${aksiKoas}
    ${admin || milik ? `<div class="two" style="margin-top:6px">${admin ? `<button class="btn sm ghost" onclick="koreksiKuliah('${k.id}')">✏️ Koreksi hadir</button>` : ""}<button class="btn sm ghost" onclick="hapusKuliah('${k.id}')">🗑 Hapus sesi</button></div>` : ""}</div></div>`;
}
function drawMateri(d) {
  const el = $("#ml"); if (!el) return;
  el.innerHTML = (isStaff() ? `<div class="card"><b>📤 Slide materi (PDF)</b><p class="small muted" style="margin-top:2px">Unggah sekali, bisa dipakai lagi di gelombang berikutnya. Kuliahnya dicatat di menu <b>🎓 Kuliah</b>.</p><button class="btn" onclick="formMateri()">📤 Upload materi (PDF)</button></div>` : "")
    + (d.materi && d.materi.length ? grupMateri(d.materi, itemMateri) : kosong("Belum ada materi", "", "kosong"));
}
// v1.36: menu khusus Kuliah — catat (dokter/admin), konfirmasi hadir (koas), status sah
ROUTES.kuliah = async () => {
  shell("Kuliah", `<div id="ml">${SK(4)}</div>`);
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: S.gid } : {}, d => { CACHE.matD = d; drawKuliah(d); });
};
function drawKuliah(d) {
  const el = $("#ml"); if (!el) return; const kul = d.kuliah || [], staf = isStaff();
  el.innerHTML = (staf
      ? `<div class="card"><b>👨‍⚕️ Untuk dokter pengisi materi</b><p class="small muted" style="margin-top:2px">Setelah memberi kuliah, tekan <b>Catat kuliah</b>. Kuliah sah bila minimal separuh koas mengonfirmasi hadir dari akun masing-masing (batas 3 hari). Slide boleh diunggah, boleh tidak — wajib PDF bila diunggah.</p><button class="btn" onclick="formKuliah()">🎓 Catat kuliah</button></div>`
      : `<div class="card small">Setelah dokter mencatat kuliah, centang <b>✅ Saya ikut kuliah ini</b> paling lambat 3 hari setelah kuliah. Kuliah sah bila minimal separuh koas mengonfirmasi. Bila kuliah tidak terjadi, tekan <b>⚠️ Kuliah ini tidak terjadi</b>.</div>`)
    + `<div class="sec">🎓 Sesi kuliah gelombang ini</div>${kul.length ? kul.map(itemKuliah).join("") : kosong("Belum ada kuliah tercatat", staf ? "Tekan Catat kuliah setelah memberi kuliah." : "Sesi muncul di sini setelah dokter mencatat kuliah.", "kosong")}`;
}
async function pdfB64(f, maks) {
  if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) throw new Error("File harus PDF");
  if (f.size > maks * 1024 * 1024) throw new Error(`Ukuran PDF maksimal ${maks} MB`);
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.onerror = rej; r.readAsDataURL(f); });
}
function pilihDokter(id, kosongLbl) { return S.role === "admin" ? `<label>Dokter</label><select id="${id}">${kosongLbl ? `<option value="">${kosongLbl}</option>` : ""}${DPK_LIST.map(n => `<option>${esc(n)}</option>`).join("")}</select>` : ""; }
function formMateri() {
  modal(`<h3>📤 Upload materi (PDF)</h3><label>Judul materi</label><input id="umj" placeholder="mis. Terapi Cairan & Syok">${pilihDokter("umd", "— Materi SMF Anestesi —")}
  <label>File PDF (maks. 20 MB)</label><input id="umf" type="file" accept="application/pdf"><div class="two" style="margin-top:12px"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="kirimMateri()">Upload</button></div>`);
}
async function kirimMateri() {
  const judul = $("#umj").value.trim(), f = $("#umf").files[0]; if (!judul) return toast("Judul wajib diisi", true); if (!f) return toast("Pilih file PDF", true);
  let base64; try { base64 = await pdfB64(f, 20); } catch (e) { return toast(e.message, true); }
  const dokter = $("#umd") ? $("#umd").value : ""; closeModal();
  await run(() => api("uploadMateri", { gelombangId: S.gid, judul, base64, dokter })); toast("Materi terunggah ✓ — koas diberi tahu"); render();
}
function formKuliah() {
  const d = CACHE.matD || {}, mat = d.materi || [], milik = mat.filter(m => m.oleh && m.oleh === S.nama), lain = mat.filter(m => !milik.includes(m));
  const opt = l => l.map(m => `<option value="${m.id}">${esc(m.judul)}${m.oleh && m.oleh !== S.nama ? " — " + esc(drPendek(m.oleh)) : ""}</option>`).join("");
  modal(`<h3>🎓 Catat kuliah</h3><p class="small muted" style="margin-top:2px">Koas akan diminta mengonfirmasi kehadiran (batas 3 hari). Kuliah sah bila minimal separuh koas mengonfirmasi.</p>${pilihDokter("ckd")}
  <label>Materi</label><select id="ckm" onchange="$('#ckjw').style.display=this.value==='_'?'block':'none'">${milik.length ? `<optgroup label="Materi saya">${opt(milik)}</optgroup>` : ""}${lain.length ? `<optgroup label="Materi lain">${opt(lain)}</optgroup>` : ""}<option value="_">— Judul lain / slide baru —</option></select>
  <div id="ckjw" style="display:${mat.length ? "none" : "block"}"><label>Judul kuliah</label><input id="ckj" placeholder="mis. Manajemen Nyeri Akut"><label>Slide PDF (opsional, maks. 20 MB)</label><input id="ckf" type="file" accept="application/pdf"></div>
  <label>Tanggal kuliah</label><input id="ckt" type="date" value="${hariIni()}" max="${hariIni()}">
  <div class="two" style="margin-top:12px"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="kirimKuliah()">Simpan</button></div>`);
  if (!mat.length) $("#ckm").value = "_";
}
async function kirimKuliah() {
  const pilih = $("#ckm").value, tanggal = $("#ckt").value, dokter = $("#ckd") ? $("#ckd").value : "";
  let materiId = pilih === "_" ? "" : pilih, judul = "";
  if (pilih === "_") {
    judul = $("#ckj").value.trim(); if (!judul) return toast("Tulis judul kuliah", true);
    const f = $("#ckf").files[0];
    if (f) { let base64; try { base64 = await pdfB64(f, 20); } catch (e) { return toast(e.message, true); } const m = await run(() => api("uploadMateri", { gelombangId: S.gid, judul, base64, dokter })); materiId = m.id; }
  }
  closeModal(); await run(() => api("catatKuliah", { gelombangId: S.gid, materiId, judul, tanggal, dokter })); toast("Kuliah tercatat ✓ — koas diminta konfirmasi hadir"); render();
}
async function hadirKuliah(id, hadir) { await run(() => api("hadirKuliah", { id, hadir })); toast(hadir ? "Kehadiran tercatat ✓" : "Konfirmasi dibatalkan"); render(); }
async function laporKuliah(id) { if (!(await ask("Laporkan bahwa kuliah ini TIDAK TERJADI? Admin & KSMF akan diberi tahu."))) return; await run(() => api("laporKuliah", { id })); toast("Laporan terkirim"); render(); }
async function hapusKuliah(id) { if (!(await ask("Hapus sesi kuliah ini?"))) return; await run(() => api("hapusKuliah", { id })); toast("Sesi dihapus"); render(); }
function koreksiKuliah(id) {
  const d = CACHE.matD || {}, k = (d.kuliah || []).find(x => x.id === id); if (!k) return;
  modal(`<h3>✏️ Koreksi kehadiran</h3><p class="small muted" style="margin-top:2px">${esc(k.judul)} · ${esc(drPendek(k.dokter))} · ${k.tanggal}. Setiap koreksi tercatat atas nama admin.</p><div class="cklist">${(d.koas || []).map(x => `<label class="ck"><input type="checkbox" class="kkh" value="${esc(x.nim)}" ${(k.hadir || []).some(n => sameNim(n, x.nim)) ? "checked" : ""}> ${esc(x.nama)}</label>`).join("")}</div>
  <div class="two" style="margin-top:12px"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="kirimKoreksi('${id}')">Simpan</button></div>`);
}
async function kirimKoreksi(id) { const hadir = [...document.querySelectorAll(".kkh:checked")].map(c => c.value).join(","); closeModal(); await run(() => api("koreksiKuliah", { id, hadir })); toast("Koreksi tersimpan ✓"); render(); }
ROUTES.kelolamateri = async () => {
  shell("Kelola Materi", `<div class="card"><b>📤 Upload slide (PDF)</b><p class="small muted" style="margin-top:2px">Tercatat atas nama dokter yang mengunggah.</p><button class="btn" onclick="CACHE.matD=null;formMateri()">📤 Upload materi (PDF)</button></div><div class="card"><b>🔗 Tambah dari link Drive</b><label>Judul</label><input id="mj" placeholder="mis. Terapi Cairan & Syok">
  <label>Kategori</label><select id="mk"><option>Materi</option><option>Referensi</option><option>Template</option></select>
  <label>Link Google Drive (set "Siapa saja yang memiliki link")</label><input id="mu" placeholder="https://drive.google.com/…">
  <button class="btn" onclick="addMateri()">Tambah materi</button></div>
  <div class="card"><b>Sinkron dari folder "Materi Koas"</b><p class="small muted">Semua PPT di folder Google Drive "Materi Koas" otomatis diubah jadi PDF dan muncul di menu Materi. PPT yang direvisi ikut diperbarui.</p><button class="btn ghost" onclick="syncMateri()">🔄 Sinkron dari Drive</button></div><div id="ml"></div>`);
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
  $("#ml").innerHTML = grupMateri(d.materi, x => `<div class="row"><span class="ic">📄</span><div><b>${esc(x.judul)}</b><span class="small muted">${esc(x.kategori)}${x.waktu ? " · " + tgl(new Date(x.waktu)) : ""}</span></div><button class="ib sm" onclick="delMateri('${x.id}')">🗑</button></div>`) || `<p class="muted">Belum ada materi.</p>`;
};
async function addMateri() {
  const judul = $("#mj").value.trim(), url = $("#mu").value.trim();
  if (!judul || !url) return toast("Judul & link wajib diisi", true);
  await run(() => api("addMateri", { judul, kategori: $("#mk").value, url, gid: S.gid })); toast("Materi ditambahkan"); render();
}
async function syncMateri() {
  const r = await run(() => api("syncMateri"));
  toast(r.baru ? `${r.baru} materi PDF ditambahkan/diperbarui` + (r.sisa ? ` · ${r.sisa} lagi, tekan sinkron sekali lagi` : "") : "Semua materi sudah terbaru");
  render();
}
async function delMateri(id) { if (await ask("Hapus materi ini?")) { await run(() => api("delMateri", { id })); render(); } }

// ---------------- PROFIL KOAS ----------------
ROUTES.profil = () => {
  if (S.role !== "koas") return goReplace("home");
  shell("Profil Saya", `<div class="card"><p class="small muted" style="margin-top:0">Perbaiki nama atau NIM bila salah ketik. Tugas, presentasi, dan kuis kamu ikut diperbarui.</p>
  <label>Nama lengkap</label><input id="pn" value="${esc(S.nama)}">
  <label>NIM</label><input id="pm" autocapitalize="characters" autocomplete="off" placeholder="mis. P0240206116" oninput="this.value=this.value.toUpperCase()" value="${esc(S.nim)}"><p class="small muted" style="margin:4px 0 0">Tulis NIM lengkap sesuai kartu, termasuk huruf di depannya (mis. <b>P</b>0240206116).</p>
  <label>Gelombang</label><input value="${esc(S.gelombang.nama)}" disabled>
  <button class="btn" onclick="simpanProfil()">Simpan perubahan</button></div>`);
};
async function simpanProfil() {
  const namaBaru = $("#pn").value.trim(), nimBaru = $("#pm").value.trim();
  if (!namaBaru || !nimBaru) return toast("Nama dan NIM wajib diisi", true);
  if (namaBaru === S.nama && nimBaru === String(S.nim)) return toast("Tidak ada perubahan");
  if (!(await ask(`Simpan sebagai ${namaBaru} (NIM ${nimBaru})?`))) return;
  const r = await run(() => api("updateProfil", { namaBaru, nimBaru }));
  const lamaKey = "kabar_" + S.nim + "_" + S.gelombangId, kab = store.get(lamaKey, null);
  S.nama = r.nama; S.nim = r.nim; store.set("sesi", S);
  if (kab) store.set("kabar_" + S.nim + "_" + S.gelombangId, kab);
  store.set("akunKoas", { nim: S.nim, gelombangId: S.gelombangId }); syncNative();
  toast("Profil diperbarui ✓"); goReplace("home");
}

// ---------------- DPK ----------------
ROUTES.dpk = () => {
  shell("DPK Saya", `<p class="lead">Pilih <b>DPK</b> kamu sesuai pembagian. DPK adalah dokter yang akan <b>menguji ujian lisan akhir</b> setelah semua tugas selesai.</p>
  <p class="small muted">Pembimbing Journal Reading, Case Review, Penyuluhan, dan Materi bisa dokter lain — lihat di menu Pembagian Tugas.</p>
  ${DPK_LIST.map(n => `<button class="row sel ${S.dpk === n ? "on" : ""}" onclick="setDpk(this.dataset.n)" data-n="${esc(n)}"><span class="ic">👨‍⚕️</span><div><b>${esc(n)}</b></div><span class="go">${S.dpk === n ? "✓" : ""}</span></button>`).join("")}`);
};
async function setDpk(n) { await run(() => api("setDpk", { dpk: n })); S.dpk = n; store.set("sesi", S); toast("DPK disimpan"); goReplace("home"); }

// ---------------- TUGAS (KOAS) ----------------
ROUTES.tugas = async () => {
  shell("Upload Tugas", `<p class="lead">Setiap tugas wajib <b>2 file PDF</b>: <b>makalah</b> dan <b>slide presentasi</b> (maks 10 MB per file). Setelah lengkap, ajukan presentasi ke dokter pembimbing.</p><div id="tl">${SK(3)}</div>`, false);
  let nama = store.get("namaKoas_" + S.gelombangId, {});
  api("listKoasPublik", { gelombangId: S.gelombangId }).then(l => { l.forEach(k => nama[normNim(k.nim)] = k.nama); store.set("namaKoas_" + S.gelombangId, nama); }).catch(() => {});
  await live("dashboardKoas", {}, d => {
    const el = $("#tl"); if (!el) return;
    CACHE.dk = d;
    const pres = d.server ? d.presentasi : undefined;
    const sy = syaratUjian(d.tugas, d.pembagian, S.nim, pres);
    el.innerHTML = `<div class="card syarat ${sy.siap ? "ok" : ""}">${sy.siap ? `<img class="syimg" src="siap.webp" alt="">` : ""}<div class="th"><b>⚖️ Syarat The Guardian's Final Judgment</b><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.done}/${sy.total}</span></div>
    <div class="prog"><div style="width:${sy.total ? sy.done / sy.total * 100 : 0}%"></div></div>
    ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.quest} <small class="muted">(${x.k.asli})</small></span><span class="small muted">${x.ket}</span></div>`).join("")}
    <p class="small ${sy.siap ? "" : "muted"}" style="margin-bottom:0">${sy.siap ? `Gerbang terbuka! Hubungi Guardian-mu ${S.dpk ? "(" + esc(S.dpk.replace(/,.*$/, "")) + ") " : ""}untuk ujian akhir, lalu laporkan di <button class="lnk" onclick="go('guild')">Markas Guild ›</button>` : `Syarat tiap tugas: makalah <b>ACC</b>, slide terupload${pres ? ", dan <b>sudah presentasi</b>" : ""}.`}</p></div>` + KATEGORI.map(kat => {
      const bagi = d.pembagian.filter(x => x.jenis === kat.bagi && splitNims(x.nim).some(n => sameNim(n, S.nim)));
      const anggota = anggotaParty(S.nim, kat.id);
      const pb = pembimbingTugas(d.pembagian, S.nim, kat.id);
      const lengkap = siapPresentasi(d.tugas, S.nim, kat.id), pr = pres ? presOf(pres, S.nim, kat.id) : null;
      const slot = JENIS.filter(j => j.kat === kat.id).map(j => {
        const t = latest(d.tugas, S.nim, j.id), hist = d.tugas.filter(x => x.jenis === j.id).sort((a, b) => b.versi - a.versi);
        return `<div class="slot"><div class="th"><div><b>${t ? "✅ " : "⬜ "}${j.koreksi ? "Makalah" : "Slide presentasi"}</b>${t ? `<span class="small muted">v${t.versi} · ${jam(t.waktu)}${!sameNim(t.nim, S.nim) ? " · oleh " + esc(t.nama) : ""}</span>` : ""}</div>${statusBadge(t, j.id)}</div>
        ${t && t.koreksi ? `<div class="kor"><b>${t.status === "ACC" ? "Catatan" : "Koreksi"} dari pembimbing:</b>${fmtKoreksi(t.koreksi)}${t.status === "Revisi" ? `<p class="small">Perbaiki lalu upload ulang.</p>` : ""}</div>` : ""}
        <label class="btn ${t ? "ghost" : ""}">${t ? "Upload ulang / revisi" : "Upload PDF " + (j.koreksi ? "makalah" : "slide")}<input type="file" accept="application/pdf" hidden onchange="upload('${j.id}', this)"></label>
        ${hist.length ? `<details class="hist"><summary>Riwayat (${hist.length})</summary>${hist.map(h => `<div class="hrow"><span>v${h.versi} · ${jam(h.waktu)}${!sameNim(h.nim, S.nim) ? " · " + esc(h.nama) : ""}</span><button class="lnk" onclick="bukaFile('${h.id}')">Buka</button></div>`).join("")}</details>` : ""}</div>`;
      }).join("");
      const presHtml = !pres ? "" : pr && pr.status === "Selesai" ? `<div class="pres ok">🎤 <div><b>Sudah presentasi ✓</b><span class="small muted">${jam(pr.waktu)}${pr.oleh ? " · " + esc(String(pr.oleh).replace(/,.*$/, "")) : ""}</span></div></div>`
        : pr ? `<div class="pres wait">⏳ <div><b>Presentasi sudah diajukan</b><span class="small muted">Atur jadwal langsung dengan dokter pembimbing. Dokter akan menandai setelah kamu maju.</span></div><button class="lnk" onclick="batalAjukan('${kat.id}')">Batalkan</button></div>`
        : lengkap ? `<button class="btn pres-btn" onclick="ajukanPres('${kat.id}')">🎤 Ajukan presentasi ${kat.nama}</button>` : `<p class="small muted center" style="margin:8px 0 0">🎤 Ajukan presentasi setelah makalah & slide diupload.</p>`;
      return `<div class="card task" style="--kc:${kat.warna}"><div class="th"><div><b style="font-size:17px">${kat.ic} ${kat.quest}</b><span class="small muted">(${kat.asli})</span>${bagi.length ? `<span class="small muted">📄 ${esc(bagi.map(x => x.topik).join(" · "))}</span>` : ""}${pb.length ? `<span class="small muted">👨‍⚕️ Pembimbing: ${esc(pb.map(n => n.replace(/,.*$/, "")).join(", "))}</span>` : ""}</div>
        <span class="bdg ${lengkap ? "green" : "gray"}">${lengkap ? "Lengkap ✓" : "Belum lengkap"}</span></div>
        ${anggota.length ? `<div class="kel">⚔️ Party: <b>${esc(S.nama)} (kamu)</b>, ${esc(anggota.map(n => nama[n] || n).join(", "))}<br><span class="small muted">Cukup satu orang yang upload & mengajukan — berlaku untuk semua anggota.</span></div>` : ""}
        ${slot}${presHtml}</div>`;
    }).join("") + (!pres ? `<p class="small muted center">Fitur pengajuan presentasi aktif setelah server diperbarui.</p>` : "");
  });
};
async function ajukanPres(kat) {
  const k = KATEGORI.find(x => x.id === kat);
  if (!(await ask(`Ajukan presentasi ${k.nama}? Dokter pembimbing akan mendapat pemberitahuan. Jadwalnya diatur langsung dengan dokter.`))) return;
  await run(() => api("ajukanPresentasi", { kat })); toast("Pengajuan terkirim ✓"); render();
}
async function batalAjukan(kat) { if (await ask("Batalkan pengajuan presentasi?")) { await run(() => api("batalAjukan", { kat })); render(); } }
function fmtKoreksi(s) { const items = String(s).split(/\n+/).map(x => x.replace(/^\s*[-•\d.)]+\s*/, "").trim()).filter(Boolean); return `<ol>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ol>`; }
async function upload(jenis, input) {
  const f = input.files[0]; if (!f) return;
  if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) return toast("File harus PDF", true);
  if (f.size > 10 * 1024 * 1024) return toast("Ukuran maksimal 10 MB", true);
  const base64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.onerror = rej; r.readAsDataURL(f); });
  await run(() => api("upload", { jenis, base64 }));
  toast("Berhasil diupload ✓"); render();
}

// ---------------- PEMBAGIAN ----------------
let BAGI = [], BAGI_UBAH = false, BAGI_BASE = [], BAGI_TAB = "daftar", BAGI_Q = "";
// v1.45: Quest Party dibagi per tab agar tidak menumpuk dalam satu halaman
const BAGI_TABS = [["daftar", "📜", "Daftar"], ["bentuk", "⚔️", "Bentuk"], ["dokter", "👨‍⚕️", "Dokter"], ["status", "📋", "Status"]];
function bagiTab(t) { BAGI_TAB = t; drawBagi(); }
function bagiRender(form) {
  const tb = $("#bagiTab"); if (tb) { tb.className = "qtab"; tb.innerHTML = BAGI_TABS.map(([k, i, l]) => `<button class="${BAGI_TAB === k ? "on" : ""}" onclick="bagiTab('${k}')"><span class="i">${i}</span><span class="t">${l}</span></button>`).join(""); }
  const pending = BAGI_UBAH ? `<div class="card" style="border:1.5px solid #f59e0b"><div class="lbh"><b>⚠️ Ada perubahan yang belum disimpan</b></div><p class="small muted" style="margin:2px 0 8px">Party baru/hapus baru tersimpan setelah tombol ini ditekan.</p><button class="btn" onclick="saveBagi().then(drawBagi)">💾 Simpan semua</button></div>` : "";
  const intro = `<p class="small muted" style="margin:10px 2px">Satu <b>Party</b> = satu kelompok tugas dari konsultan penanggung jawab. Satu unggahan & presentasi berlaku untuk <b>semua anggota Party</b>. Mengerjakan sendiri? Buat Party berisi 1 orang.</p>`;
  let isi = "";
  if (BAGI_TAB === "status") isi = statusBagi() || `<p class="small muted">Belum ada koas terdaftar.</p>`;
  else if (BAGI_TAB === "dokter") isi = pjCard();
  else if (BAGI_TAB === "bentuk") isi = intro + form + bagiBaru();
  else isi = daftarBagi();
  $("#pb").innerHTML = pending + isi;
  if (BAGI_TAB === "bentuk") modeBagi();
}
function bagiBaru() {
  const b = BAGI.map((x, i) => ({ x, i })).filter(o => !o.x.id && !isPJ(o.x) && o.x.jenis !== "Materi");
  if (!b.length) return "";
  const nm = n => (CACHE.koas.find(k => sameNim(k.nim, n)) || {}).nama || n;
  return `<div class="sec">🕓 Siap disimpan (${b.length})</div>` + b.map(({ x, i }) => { const kq = KATEGORI.find(k => k.bagi === x.jenis) || {}; return `<div class="row bagi"><div><b>${kq.ic || ""} ${esc(x.topik)}</b><span class="small">${esc(kq.asli || x.jenis)} · 👥 ${esc(splitNims(x.nim).map(nm).join(", "))}</span></div><button class="ib sm" onclick="BAGI.splice(${i},1);drawBagi()">✕</button></div>`; }).join("") + `<button class="btn" onclick="saveBagi().then(()=>{BAGI_TAB='daftar';drawBagi()})">💾 Simpan semua</button>`;
}
function daftarBagi() {
  const nm = n => !isStaff() && sameNim(n, S.nim) ? "Kamu" : ((CACHE.koas.find(k => sameNim(k.nim, n)) || {}).nama || n);
  const qs = KATEGORI.map(k => ({ k, items: BAGI.map((x, i) => ({ x, i })).filter(o => o.x.jenis === k.bagi && !isPJ(o.x)) }));
  if (!BAGI_Q || (BAGI_Q !== "MAT" && !qs.some(q => q.k.id === BAGI_Q))) BAGI_Q = (qs.find(q => q.items.some(o => !isStaff() && splitNims(o.x.nim).some(n => sameNim(n, S.nim)))) || qs[0]).k.id;
  const pj = pjMap(), mDr = (BAGI.find(x => x.jenis === "Materi") || {}).pembimbing;
  const kecil = { JR: "Review", CR: "Case Review", Penyuluhan: "Penyuluhan" }, nK = (CACHE.koas || []).length;
  const chips = `<div class="qpick">${qs.map(q => { const mine = !isStaff() && q.items.some(o => splitNims(o.x.nim).some(n => sameNim(n, S.nim)));
    return `<button style="--qc:${q.k.warna}" class="${BAGI_Q === q.k.id ? "on" : ""}" onclick="BAGI_Q='${q.k.id}';drawBagi()">${mine ? `<span class="me">KAMU</span>` : ""}<span class="i">${q.k.ic}</span><span class="t">${kecil[q.k.id] || q.k.nama}</span><span class="n">${q.items.length} Party</span></button>`; }).join("")}<button style="--qc:#f59e0b" class="${BAGI_Q === "MAT" ? "on" : ""}" onclick="BAGI_Q='MAT';drawBagi()"><span class="i">📚</span><span class="t">Materi</span><span class="n">${(BAGI.find(x => x.jenis === "Materi") || {}).pembimbing ? "1 dokter" : "belum ada"}</span></button></div>`;
  if (BAGI_Q === "MAT") return chips + materiBagi();
  const q = qs.find(x => x.k.id === BAGI_Q), terbagi = (CACHE.koas || []).filter(k => q.items.some(o => splitNims(o.x.nim).some(n => sameNim(n, k.nim)))).length;
  const head = `<div class="qhead" style="--qc:${q.k.warna}"><b>${q.k.ic} ${q.k.quest}</b><div class="s">${esc(q.k.asli)}</div><div class="r"><span>👨‍⚕️ ${esc(String(pj[q.k.bagi] || "dokter belum ditentukan").replace(/,.*$/, ""))}</span><span>⚔️ ${q.items.length} Party</span>${nK ? `<span>${terbagi === nK ? "✅" : "⏳"} ${terbagi}/${nK} koas</span>` : ""}</div></div>`;
  const kartu = q.items.length ? q.items.map(({ x, i }, no) => { const mine = !isStaff() && splitNims(x.nim).some(n => sameNim(n, S.nim)), ang = splitNims(x.nim);
    return `<div class="card" style="border-left:4px solid ${q.k.warna};${mine ? "box-shadow:0 0 0 1.5px " + q.k.warna : ""}"><div class="lbh"><b>${ang.length > 1 ? "Party " + (no + 1) + (mine ? " · Party-mu" : "") : "👤 Perorangan" + (mine ? " · Tugasmu" : "")}</b><span style="display:flex;gap:6px"><button class="ib sm" title="Edit" onclick="editParty(${i})">✏️</button><button class="ib sm" title="Hapus" onclick="if(confirm('Hapus Party ini? Tekan Simpan semua sesudahnya.')){BAGI.splice(${i},1);BAGI_UBAH=true;drawBagi()}">✕</button></span></div>
      <p style="margin:4px 0 8px;font-weight:600;line-height:1.35">${esc(x.topik || "-")}</p>
      <div class="small">${ang.length ? ang.map((n, z) => `<div>${z + 1}. ${esc(nm(n))}</div>`).join("") : "<i>anggota belum ditentukan</i>"}</div>
      <div class="small muted" style="margin-top:6px">👨‍⚕️ ${esc(x.pembimbing || "-")}</div>${x.jenis === "Journal Reading" ? artikelBaris(x, i) : ""}</div>`; }).join("")
    : `<p class="small muted" style="margin:12px 2px">Belum ada Party ${esc(q.k.asli)}. Bentuk lewat tab ⚔️ Bentuk.</p>`;
  return chips + head + kartu;
}
// v1.45.1: tab Materi — dokter pengisi materi & status kuliah
function materiBagi() {
  const mDr = (BAGI.find(x => x.jenis === "Materi") || {}).pembimbing, kul = CACHE.kulBagi || [], kSah = kul.filter(k => k.sah).length;
  return `<div class="qhead" style="--qc:#f59e0b"><b>📚 Materi / Kuliah</b><div class="s">Dokter pengisi materi kuliah untuk gelombang ini</div><div class="r"><span>👨‍⚕️ ${esc(String(mDr || "belum ditentukan").replace(/,.*$/, ""))}</span><span>${kSah ? "✅ " + kSah + " kuliah terverifikasi" : kul.length ? "⏳ " + kul.length + " kuliah menunggu konfirmasi" : "⏳ belum ada kuliah tercatat"}</span></div></div>
    <div class="card"><div class="row bagi" style="margin:0"><span class="ic">👨‍⚕️</span><div><b>${esc(mDr || "Dokter pengisi materi belum ditentukan")}</b><span class="small muted">Dokter pengisi materi · ubah di tab 👨‍⚕️ Dokter</span></div></div><button class="btn ghost" onclick="bagiTab('dokter')">👨‍⚕️ Atur di tab Dokter</button></div>
    <button class="row bagi card" onclick="go('kuliah')"><span class="ic">🎓</span><div><b>Daftar kuliah</b><span class="small muted">Lihat & konfirmasi kuliah yang sudah diberikan</span></div><span class="go">›</span></button>`;
}
async function simpanMateri() {
  const mv = $("#pj_Materi") && $("#pj_Materi").value;
  BAGI = BAGI.filter(x => x.jenis !== "Materi"); if (mv) BAGI.push({ jenis: "Materi", topik: "", nim: "", pembimbing: mv });
  await saveBagi(); drawBagi();
}
const bagiRow = x => ({ id: x.id || "", jenis: x.jenis, topik: x.topik, nim: x.nim, pembimbing: x.pembimbing, artikelId: x.artikelId || "", artikelNama: x.artikelNama || "" });
ROUTES.pembagian = async () => {
  shell("Quest Party · Tugas Ilmiah Koas", `<div class="seg" id="bagiTab"></div><div id="pb">${SK(3)}</div>`);
  const gid = isStaff() ? S.gid : S.gelombangId;
  BAGI_UBAH = false;
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: gid } : {}, async d => {
    if (BAGI_UBAH || !$("#pb")) return;               // jangan timpa isian yang sedang diedit
    CACHE.kulBagi = d.kuliah || [];
    BAGI = d.pembagian.map(bagiRow); BAGI_BASE = BAGI.map(x => x.id).filter(Boolean);
    CACHE.koas = d.koas || store.get("koasPub_" + gid, []);
    if (!d.koas) api("listKoasPublik", { gelombangId: gid }).then(l => { store.set("koasPub_" + gid, l); if (!BAGI_UBAH && JSON.stringify(l) !== JSON.stringify(CACHE.koas)) { CACHE.koas = l; drawBagi(); } }).catch(() => {});
    drawBagi();
  });
};
function drawBagi() {
  const koasNama = nim => (CACHE.koas.find(k => sameNim(k.nim, nim)) || {}).nama || nim;
  const groups = JENIS_BAGI.map(j => {
    const items = BAGI.map((x, i) => ({ x, i })).filter(o => o.x.jenis === j && (j === "Materi" || !isPJ(o.x)));
    const isi = items.map(({ x, i }) => j === "Materi"
      ? `<div class="row bagi"><span class="ic">👨‍⚕️</span><div><b>${esc(x.pembimbing || "-")}</b><span class="small muted">Dokter pengisi materi</span></div><button class="ib sm" onclick="BAGI.splice(${i},1);BAGI_UBAH=true;drawBagi()">✕</button></div>`
      : `<div class="row bagi ${!isStaff() && splitNims(x.nim).some(n => sameNim(n, S.nim)) ? "me" : ""}"><div><b>${esc(x.topik || "-")}</b>
        <span class="small">${splitNims(x.nim).length > 1 ? "👥" : "👤"} ${esc(splitNims(x.nim).length ? splitNims(x.nim).map(n => !isStaff() && sameNim(n, S.nim) ? "Kamu" : koasNama(n)).join(", ") : "belum ditentukan")} · 👨‍⚕️ ${esc(x.pembimbing || "-")}</span>${j === "Journal Reading" ? artikelBaris(x, i) : ""}</div>
        <button class="ib sm" onclick="BAGI.splice(${i},1);BAGI_UBAH=true;drawBagi()">✕</button></div>`).join("");
    const kq = KATEGORI.find(k => k.bagi === j);
    return `<div class="sec">${kq ? `${kq.ic} ${kq.quest} <small class="muted">(${kq.asli})</small>` : "👨‍⚕️ Materi"}</div>${isi || `<p class="small muted">Belum ada Party.</p>`}`;
  }).join("");
  const koasOpts = CACHE.koas.map(k => `<option value="${esc(k.nim)}">${esc(k.nama)}${!isStaff() && sameNim(k.nim, S.nim) ? " (saya)" : ""}</option>`).join("");
  const form = `<div class="card"><b>⚔️ Bentuk Party</b><p class="small muted">Sesuai pembagian dari konsultan penanggung jawab. Bisa diisi dokter maupun koas.</p>
    <label>Jenis quest</label><select id="bj" onchange="modeBagi()">${JENIS_BAGI.filter(j => j !== "Materi").map(j => { const kq = KATEGORI.find(k => k.bagi === j); return `<option value="${j}">${kq ? kq.quest + " (" + kq.asli + ")" : "Materi (dokter pengisi)"}</option>`; }).join("")}</select>
    <div id="bjudul"><label>Judul</label><input id="bt" placeholder="mis. Anestesi pada pasien geriatri">
    <div id="bsatu"><label>Koas yang membawakan</label><select id="bn"><option value="">— pilih koas —</option>${koasOpts}</select></div>
    <div id="bbanyak"><label>Anggota Party (centang semua yang ikut — boleh 1 orang)</label><div class="cklist">${CACHE.koas.map(k => `<label class="ck"><input type="checkbox" value="${esc(k.nim)}"> ${esc(k.nama)}${!isStaff() && sameNim(k.nim, S.nim) ? " (saya)" : ""}</label>`).join("") || `<p class="small muted">Belum ada koas terdaftar.</p>`}</div></div></div>
    <div id="bart" style="display:none"><label>📎 Artikel yang dibahas (PDF, opsional)</label><input id="bfa" type="file" accept="application/pdf"><p class="small muted" style="margin:2px 0 0">Bisa juga diunggah belakangan di daftar Party atau tab Bimbingan.</p></div>
    <label id="bpl">Dokter</label><div id="bpauto" class="row bagi" style="display:none"></div><select id="bp">${DPK_LIST.map(n => `<option>${esc(n)}</option>`).join("")}</select>
    <button class="btn ghost" onclick="addBagi()">+ Tambah ke daftar</button><button class="btn" onclick="saveBagi()">💾 Simpan semua</button></div>`;
  bagiRender(form);
}
// v1.32: dokter penanggung jawab per jenis quest — boleh diisi dulu, judul & anggota Party menyusul.
// Disimpan sebagai baris Pembagian tanpa judul & anggota (jenis + pembimbing saja).
function isPJ(x) { return x.jenis !== "Materi" && !String(x.nim || "").trim() && !String(x.topik || "").trim(); }
function pjMap() { const m = {}; BAGI.filter(isPJ).forEach(x => m[x.jenis] = x.pembimbing); return m; }
// v1.32.4: status kelengkapan penugasan — berapa koas sudah punya Party di tiap quest
function statusBagi() {
  const ks = CACHE.koas || [], n = ks.length; if (!n) return "";
  const bar = KATEGORI.map(k => { const sudah = ks.filter(x => BAGI.some(b => b.jenis === k.bagi && splitNims(b.nim).some(m => sameNim(m, x.nim)))), belum = ks.filter(x => !sudah.includes(x)), ok = sudah.length === n;
    return `<div class="row bagi"><span class="ic">${ok ? "✅" : "⏳"}</span><div><b>${k.ic} ${k.quest}</b><span class="small muted">${k.asli} · ${sudah.length}/${n} koas sudah punya Party${pjMap()[k.bagi] ? "" : " · dokter belum ditentukan"}${!ok && belum.length <= 6 ? " · belum: " + esc(belum.map(x => String(x.nama).split(" ")[0]).join(", ")) : ""}</span></div></div>`; }).join("");
  const kul = CACHE.kulBagi || [], kSah = kul.filter(k => k.sah).length, mDr = (BAGI.find(x => x.jenis === "Materi") || {}).pembimbing, mat = !!mDr && kSah > 0, semua = KATEGORI.every(k => pjMap()[k.bagi] && ks.every(x => BAGI.some(b => b.jenis === k.bagi && splitNims(b.nim).some(m => sameNim(m, x.nim))))) && mat;
  return `<div class="card"><div class="lbh"><b>📋 Status penugasan</b><span class="bdg ${semua ? "green" : "amber"}">${semua ? "Lengkap ✓" : "Belum lengkap"}</span></div>${bar}<button class="row bagi" onclick="go('kuliah')"><span class="ic">${mat ? "✅" : "⏳"}</span><div><b>👨‍⚕️ Materi / Kuliah</b><span class="small muted">${!mDr ? "dokter belum ditentukan" : esc(String(mDr).replace(/,.*$/, "")) + " · " + (kSah ? kSah + " kuliah terverifikasi" : kul.length ? kul.length + " kuliah menunggu konfirmasi koas" : "belum ada kuliah tercatat")}</span></div><span class="go">›</span></button></div>`;
}
function pjCard() {
  const pj = pjMap(), pendek = n => String(n || "").replace(/,.*$/, ""), materi = BAGI.filter(x => x.jenis === "Materi").map(x => pendek(x.pembimbing));
  const baris = KATEGORI.map(k => true   // v1.32.1: koas & admin juga boleh mengisi (mis. bila dokter berhalangan)
    ? `<label>${k.ic} ${k.quest} <small class="muted">(${k.asli})</small></label><select id="pj_${k.id}"><option value="">— belum ditentukan —</option>${DPK_LIST.map(n => `<option ${pj[k.bagi] === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`
    : `<div class="row bagi"><span class="ic">${k.ic}</span><div><b>${k.quest}</b><span class="small muted">${k.asli} · 👨‍⚕️ ${esc(pendek(pj[k.bagi]) || "belum ditentukan")}</span></div></div>`).join("");
  const mSet = BAGI.filter(x => x.jenis === "Materi").map(x => x.pembimbing);
  const kul = `<label>👨‍⚕️ Materi / Kuliah</label><select id="pj_Materi"><option value="">— belum ditentukan —</option>${DPK_LIST.map(n => `<option ${mSet[0] === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
  return `<div class="card"><b>👨‍⚕️ Dokter penanggung jawab</b><p class="small muted" style="margin-top:2px">${isStaff() ? "Isi dokternya dulu — judul & anggota Party bisa menyusul. Bisa diisi dokter, admin, maupun koas. Saat koas membentuk Party, dokternya terisi otomatis." : "Sesuai pembagian SMF Anestesi — kamu juga bisa mengisi/mengubahnya bila dokter berhalangan. Saat membentuk Party, dokternya terisi otomatis."}</p>${baris}${kul}<button class="btn" onclick="simpanPJ()">💾 Simpan dokter penanggung jawab</button></div>`;
}
async function simpanPJ() {
  const adaM = !!$("#pj_Materi"), mv = adaM && $("#pj_Materi").value;
  BAGI = BAGI.filter(x => !isPJ(x) && !(adaM && x.jenis === "Materi"));
  if (mv) BAGI.push({ jenis: "Materi", topik: "", nim: "", pembimbing: mv });   // satu dokter materi per gelombang
  KATEGORI.forEach(k => { const v = $("#pj_" + k.id) && $("#pj_" + k.id).value; if (v) BAGI.push({ jenis: k.bagi, topik: "", nim: "", pembimbing: v }); });
  await saveBagi(); drawBagi();
}
function modeBagi() {
  const materi = $("#bj").value === "Materi";
  $("#bjudul").style.display = materi ? "none" : "block";
  $("#bsatu").style.display = "none"; $("#bbanyak").style.display = "block";
  $("#bpl").textContent = materi ? "Dokter pengisi materi" : "Konsultan penanggung jawab";
  // v1.32.6: bila dokter penanggung jawab quest ini sudah ditetapkan, dokter dikunci otomatis (tanpa pilihan) agar tidak salah isi
  const ba = $("#bart"); if (ba) ba.style.display = $("#bj").value === "Journal Reading" ? "block" : "none";
  const pj = !materi && pjMap()[$("#bj").value], au = $("#bpauto"), sel = $("#bp");
  if (pj) { sel.value = pj; sel.style.display = "none"; au.style.display = "flex"; au.innerHTML = `<span class="ic">🔒</span><div><b>${esc(pj)}</b><span class="small muted">Otomatis sesuai dokter penanggung jawab</span></div>`; }
  else { sel.style.display = ""; au.style.display = "none"; }
}
async function addBagi() {
  const jenis = $("#bj").value, pembimbing = (jenis !== "Materi" && pjMap()[jenis]) || $("#bp").value;
  if (jenis === "Materi") {
    BAGI = BAGI.filter(x => x.jenis !== "Materi"); BAGI.push({ jenis, topik: "", nim: "", pembimbing });   // v1.32.3: satu dokter materi saja
  } else {
    const topik = $("#bt").value.trim();
    const nim = [...document.querySelectorAll("#bbanyak input:checked")].map(c => c.value).join(",");
    if (!topik) return toast("Judul wajib diisi", true);
    if (!nim) return toast("Centang minimal satu anggota Party", true);
    const dobel = splitNims(nim).filter(n => BAGI.some(x => x.jenis === jenis && splitNims(x.nim).some(m => sameNim(m, n))));
    if (dobel.length) return toast("Sudah punya Party untuk quest ini: " + dobel.map(n => (CACHE.koas.find(k => sameNim(k.nim, n)) || {}).nama || n).join(", "), true);
    const item = { jenis, topik, nim, pembimbing, artikelId: "", artikelNama: "" }, fa = jenis === "Journal Reading" && $("#bfa") && $("#bfa").files[0];
    if (fa) {   // v1.37.2: artikel Review Article bisa langsung dilampirkan saat membentuk Party
      let base64; try { base64 = await pdfB64(fa, 10); } catch (e) { return toast(e.message, true); }
      const o = await run(() => api("uploadArtikel", { gelombangId: isStaff() ? S.gid : S.gelombangId, base64, nama: fa.name, topik, nims: nim }));
      Object.assign(item, { artikelId: o.artikelId, artikelNama: o.artikelNama });
    }
    BAGI.push(item);
  }
  BAGI_UBAH = true; drawBagi(); toast("Ditambahkan ke daftar — tekan 💾 Simpan semua di bawah");
}
// v1.34: artikel sumber Review Article — diunggah dokter/admin/koas, dibuka semua koas & staf
function artikelBaris(x, i) {
  const ada = x.artikelId, unggah = `<label class="lnk artup">📎 ${ada ? "Ganti" : "Upload artikel yang dibahas"} (PDF)<input type="file" accept="application/pdf" hidden onchange="unggahArtikel(${i}, this)"></label>`;
  return `<span class="artrow">${ada ? `<button class="lnk" onclick="bukaFile('${esc(x.artikelId)}', false, 'getArtikel')">📄 ${esc(String(x.artikelNama || "Artikel").replace(/^Artikel_/, ""))}</button> · ` : `<span class="small muted">Belum ada artikel · </span>`}${unggah}</span>`;
}
async function unggahArtikel(i, inp) {
  const f = inp.files && inp.files[0]; inp.value = ""; if (!f) return; const x = BAGI[i]; if (!x) return;
  if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) return toast("File harus PDF", true);
  if (f.size > 10 * 1024 * 1024) return toast("Ukuran PDF maksimal 10 MB", true);
  const base64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.onerror = rej; r.readAsDataURL(f); });
  const o = await run(() => api("uploadArtikel", { gelombangId: isStaff() ? S.gid : S.gelombangId, base64, nama: f.name, topik: x.topik, nims: x.nim }));
  Object.assign(x, { artikelId: o.artikelId, artikelNama: o.artikelNama }); await saveBagi(); if ($("#pb")) drawBagi(); else render(); toast("Artikel terunggah ✓ — anggota Party diberi tahu");
}
// v1.44.1: simpan Party tanpa menimpa Party yang ditambahkan orang lain sejak halaman ini dibuka
async function saveBagi() {
  const gid = isStaff() ? S.gid : S.gelombangId;
  await run(async () => {
    try {
      const d = await api(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: gid } : {});
      const punya = new Set(BAGI.map(x => x.id).filter(Boolean));
      const baru = (d.pembagian || []).filter(x => x.id && !BAGI_BASE.includes(x.id) && !punya.has(x.id) && (String(x.nim || "").trim() || String(x.topik || "").trim())).map(bagiRow);
      if (baru.length) BAGI = BAGI.concat(baru);
    } catch (e) {}
    BAGI.forEach(x => { if (!x.id) x.id = (self.crypto && crypto.randomUUID) ? crypto.randomUUID() : "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); });
    const rows = BAGI.map(x => Object.assign({}, x));
    const baseIds = BAGI_BASE.concat(BAGI.map(x => x.id));
    await api("savePembagian", { gelombangId: gid, rows, baseIds });
  });
  BAGI_UBAH = false; BAGI_BASE = BAGI.map(x => x.id).filter(Boolean); toast("Pembagian disimpan ✓");
}

// ---------------- MONITORING (STAF) ----------------
ROUTES.monitor = async (f = "") => {
  const dpk = isDpk();
  // v1.37: tab Bimbingan menyesuaikan penugasan dokter (quest yang dipegang / Kuliah) + Semua tugas
  if (!["saya", "tugasku", "semua", "kuliah", "q-JR", "q-CR", "q-Penyuluhan"].includes(f)) f = dpk ? "auto" : "semua";
  const judul = f === "saya" ? "Koas Ujian Saya" : !dpk ? "Status Upload" : f === "semua" ? "Semua Tugas" : "Bimbingan";
  shell(judul, `${dpk && f !== "saya" ? `<div id="motabs" class="tabs"></div>` : ""}<div id="mo">${SK(3)}</div>`, f === "saya");
  await live("dashboardStaff", { gelombangId: S.gid }, d => drawMonitor(d, f));
};
// v1.37.1: daftar Party di tab quest (judul, anggota; khusus Review Article + upload artikel)
function partyList(d, qk) {
  BAGI = (d.pembagian || []).map(bagiRow); BAGI_BASE = BAGI.map(x => x.id).filter(Boolean);
  const nm = n => ((d.koas || []).find(k => sameNim(k.nim, n)) || {}).nama || n;
  const it = BAGI.map((x, i) => ({ x, i })).filter(o => o.x.jenis === qk.bagi && splitNims(o.x.nim).length);
  return `<div class="sec">${qk.ic} Party ${qk.asli.split(" / ").pop()} (${it.length})</div>${it.length ? it.map(({ x, i }) => `<div class="row bagi"><div><b>${esc(x.topik || "-")}</b><span class="small">${splitNims(x.nim).length > 1 ? "👥" : "👤"} ${esc(splitNims(x.nim).map(nm).join(", "))}</span>${qk.id === "JR" ? artikelBaris(x, i) : ""}</div></div>`).join("") : `<p class="small muted">Belum ada Party.</p>`}`;
}
function tabBimbingan(d) {
  const saya = S.nama, pj = j => (d.pembagian || []).some(x => x.jenis === j && x.pembimbing === saya && (j === "Materi" || (!String(x.nim || "").trim() && !String(x.topik || "").trim())));
  const t = KATEGORI.filter(k => pj(k.bagi)).map(k => ["q-" + k.id, `${k.ic} ${k.asli.split(" / ").pop()}`]);
  if (pj("Materi")) t.push(["kuliah", "🎓 Kuliah"]);
  if (!t.length) t.push(["tugasku", "Bimbingan saya"]);
  return t.concat([["semua", "Semua tugas"]]);
}
function drawMonitor(d, f) {
  const el = $("#mo"); if (!el) return;
  if (isDpk() && f !== "saya") {
    const tb = tabBimbingan(d); if (f === "auto" || (f !== "semua" && !tb.some(t => t[0] === f))) f = tb[0][0];
    const te = $("#motabs"); if (te) te.innerHTML = tb.map(([k, l]) => `<button class="${f === k ? "on" : ""}" onclick="goReplace('monitor/${k}')">${l}</button>`).join("");
  }
  if (f === "kuliah") {
    CACHE.matD = d; const kul = d.kuliah || [];
    el.innerHTML = `<div class="card"><b>🎓 Kuliah — Anda dokter pengisi materi</b><p class="small muted" style="margin-top:2px">Setelah memberi kuliah, tekan <b>Catat kuliah</b>. Kuliah sah bila minimal separuh koas mengonfirmasi hadir (batas 3 hari).</p><div class="two"><button class="btn" onclick="formKuliah()">🎓 Catat kuliah</button><button class="btn ghost" onclick="formMateri()">📤 Upload materi</button></div></div><div class="sec">Sesi kuliah gelombang ini</div>${kul.length ? kul.map(itemKuliah).join("") : kosong("Belum ada kuliah tercatat", "Tekan Catat kuliah setelah memberi kuliah.", "kosong")}`;
    return;
  }
  CACHE.dash = d; CACHE.lbTotal = d.lb ? d.lb.total : (CACHE.lbTotal || []);
  if (!d.lb) api("leaderboard", { gelombangId: S.gid }).then(l => CACHE.lbTotal = l.total).catch(() => {});
  const saya = S.nama, pres = d.server ? d.presentasi : undefined;
  if (f === "saya") {
    const ks = d.koas.filter(k => k.dpk === saya);
    if (!ks.length) { el.innerHTML = kosong("Belum ada koas yang memilih Anda sebagai DPK", "DPK menguji ujian lisan akhir setelah syarat tugas koas selesai.", "monitor"); return; }
    const rows = ks.map(k => ({ k, sy: syaratUjian(d.tugas, d.pembagian, k.nim, pres) })).sort((a, b) => b.sy.done / b.sy.total - a.sy.done / a.sy.total);
    el.innerHTML = `<div class="stat"><div><b>${ks.length}</b>koas ujian</div><div><b>${rows.filter(r => r.sy.siap).length}</b>siap ujian</div><div><b>${rows.filter(r => !r.sy.siap).length}</b>belum</div></div>
    <p class="small muted">Syarat ujian lisan: tiap tugas makalah ACC, slide terupload${pres ? ", dan sudah presentasi" : ""}.</p>
    ${rows.map(({ k, sy }) => `<div class="card"><div class="th kh">${avatar(k.nama, 38, k.nim)}<div><b>${esc(k.nama)} ${k.xp !== undefined && k.xp !== "" ? emblem(k.xp, 20) : ""}</b><span class="small muted">${esc(k.nim)} · ${aktifTeks(k, d.kuis)}${Array.isArray(d.evalSudah) ? (d.evalSudah.some(m => sameNim(m, k.nim)) ? " · 🗳️ evaluasi ✓" : " · 🗳️ evaluasi belum") : ""}</span></div><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.siap ? "Siap ujian ✓" : sy.done + "/" + sy.total}</span></div>
    <div class="prog"><div style="width:${sy.done / sy.total * 100}%"></div></div>
    ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.quest} <small class="muted">(${x.k.asli})</small></span><span class="small muted">${x.ket}${!x.ok ? (p => p.length ? " · " + esc(p.map(n => n.replace(/,.*$/, "")).join(", ")) : "")(pembimbingTugas(d.pembagian, k.nim, x.k.id)) : ""}</span></div>`).join("")}
    <button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾 Ringkasan</button></div>`).join("")}`;
    return;
  }
  if (!d.koas.length) { el.innerHTML = kosong("Belum ada koas di gelombang ini", "Koas muncul setelah mereka masuk aplikasi."); return; }
  const qid = String(f).startsWith("q-") ? f.slice(2) : "", qk = KATEGORI.find(k => k.id === qid), punya = (k, kat) => d.pembagian.some(b => b.jenis === kat.bagi && splitNims(b.nim).some(n => sameNim(n, k.nim)));
  const katKoas = k => qk ? (punya(k, qk) ? [qk] : []) : f === "tugasku" ? KATEGORI.filter(kat => pembimbingTugas(d.pembagian, k.nim, kat.id).includes(saya)) : KATEGORI;
  const list = d.koas.map(k => ({ k, kats: katKoas(k) })).filter(x => x.kats.length);
  const qHead = !qk ? "" : (() => { const belum = d.koas.filter(k => !punya(k, qk)), party = d.pembagian.filter(b => b.jenis === qk.bagi && splitNims(b.nim).length).length;
    return `<div class="card"><div class="lbh"><b>${qk.ic} ${qk.quest}</b><span class="bdg ${belum.length ? "amber" : "green"}">${d.koas.length - belum.length}/${d.koas.length} koas</span></div><p class="small muted" style="margin:2px 0 6px">${qk.asli} · Anda dokter penanggung jawab · ${party} Party terbentuk${belum.length ? ` · belum punya Party: ${esc(belum.map(k => String(k.nama).split(" ")[0]).join(", "))}` : " · semua koas sudah terbagi ✓"}</p><button class="btn ${belum.length ? "" : "ghost"}" onclick="go('pembagian')">⚔️ ${belum.length ? "Bagi koas & judul" : "Lihat Quest Party"}</button></div>`; })();
  if (qk && !list.length) { el.innerHTML = qHead + kosong("Belum ada Party " + qk.asli, "Bagi koas & judul dulu — koas atau admin juga bisa membantu mengisi.", "monitor"); return; }
  if (!list.length) { el.innerHTML = kosong("Belum ada tugas yang Anda bimbing", "Tugas muncul di sini bila nama Anda dipilih sebagai dokter pembimbing di menu Pembagian Tugas.") + `<button class="btn ghost" onclick="go('pembagian')">Buka Pembagian Tugas</button>`; return; }
  // v1.46: tugas ditampilkan per Party (satu kartu per kelompok) — koas tanpa Party tampil perorangan
  BAGI = (d.pembagian || []).map(bagiRow); BAGI_BASE = BAGI.map(x => x.id).filter(Boolean);   // untuk unggah artikel Review Article
  const units = unitMonitor(d, list), tugasOf = u => JENIS.filter(j => j.kat === u.kat.id).map(j => ({ j, t: latest(d.tugas, u.nim0, j.id) }));
  const total = units.reduce((a, u) => a + tugasOf(u).length, 0), up = units.reduce((a, u) => a + tugasOf(u).filter(x => x.t).length, 0);
  const perluU = u => tugasOf(u).some(x => x.t && x.t.status === "Terupload"), perlu = units.filter(perluU).length;
  const ajuan = pres ? units.filter(u => presOf(pres, u.nim0, u.kat.id)?.status === "Diajukan").length : 0;
  const kartu = (u, no) => {
    const kat = u.kat, tg = tugasOf(u), pb = pembimbingTugas(d.pembagian, u.nim0, kat.id), mk = tg.find(x => x.j.koreksi), sl = tg.find(x => !x.j.koreksi);
    const pr = pres ? presOf(pres, u.nim0, kat.id) : null, siapMaju = !!pr || siapPresentasi(d.tugas, u.nim0, kat.id);
    const bolehTandai = isDpk() && siapMaju && (pb.includes(saya) || !pb.length || f === "semua");
    const selesai = mk && mk.t && mk.t.status === "ACC" && (!sl || sl.t) && (!pres || (pr && pr.status === "Selesai"));
    const st = selesai ? ["green", "Selesai ✓"] : perluU(u) ? ["amber", "Perlu koreksi"] : mk && mk.t && mk.t.status === "Revisi" ? ["red", "Revisi"] : tg.some(x => x.t) ? ["blue", "Berjalan"] : ["gray", "Belum upload"];
    const chip = (ic, l, t, j) => `<span class="pchip">${ic} ${l}${t ? " v" + t.versi : ""}: ${t ? (t.status === "ACC" ? "ACC" : t.status === "Revisi" ? "Revisi" : j && j.koreksi ? "menunggu koreksi" : "menunggu dicek") : "belum"}</span>`;
    const presTxt = !pres ? "" : `<span class="pchip">🎤 ${pr && pr.status === "Selesai" ? "sudah" : pr ? "diajukan" : "belum"}</span>`;
    const presRow = !pres ? "" : `<div class="mrow pr"><span>🎤 Presentasi</span>${pr && pr.status === "Selesai" ? `<span class="bdg green" ${bolehTandai ? `onclick="tandaiPres('${esc(u.nim0)}','${kat.id}','Batal')"` : ""}>Sudah ✓ ${new Date(pr.waktu).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>`
      : `${pr ? `<span class="bdg amber">Diajukan</span>` : `<span class="bdg gray">${siapMaju ? "Belum" : "Menunggu file"}</span>`}${bolehTandai ? `<button class="btn sm" onclick="tandaiPres('${esc(u.nim0)}','${kat.id}','Selesai')">Tandai sudah ✓</button>` : ""}`}</div>`;
    const judul = u.party && u.anggota.length > 1 ? `Party ${no} · ${u.anggota.length} koas` : `Perorangan · ${esc(u.anggota[0].nama)}`;
    return `<details class="card pc" style="--kc:${kat.warna}" ${perluU(u) ? "open" : ""}><summary>
      <div class="lbh"><b>${kat.ic} ${judul}</b><span class="bdg ${st[0]}">${st[1]}</span></div>
      ${u.party && u.party.topik ? `<div class="pt">${esc(u.party.topik)}</div>` : ""}
      <div class="pchips">${mk ? chip("📄", "Makalah", mk.t, mk.j) : ""}${sl ? chip("🖥️", "Slide", sl.t, sl.j) : ""}${presTxt}</div>
      <div class="small muted">👥 ${esc(u.anggota.map(a => String(a.nama).split(" ").slice(0, 2).join(" ")).join(", "))}${pb.length ? " · 👨‍⚕️ " + esc(pb.map(n => n.replace(/,.*$/, "")).join(", ")) : ""}</div>
      <div class="pmore">Ketuk untuk buka file & anggota ▾</div></summary>
      ${kat.id === "JR" && u.party ? (bi => bi >= 0 ? `<div class="small" style="margin:8px 0 2px">📰 Artikel yang dibahas: ${artikelBaris(BAGI[bi], bi)}</div>` : "")(BAGI.findIndex(x => (u.party.id && x.id === u.party.id) || (x.jenis === u.party.jenis && x.topik === u.party.topik && x.nim === u.party.nim))) : ""}
      <div class="kt" style="--kc:${kat.warna}"><div class="small muted" style="margin-bottom:2px">${u.anggota.length > 1 ? "📂 File Party (satu file untuk semua anggota)" : "📂 File tugas"}</div>
      ${tg.map(({ j, t }) => `<div class="mrow" ${t ? `onclick="detailTugas('${t.id}')"` : ""}><span>${t ? "✅" : "⬜"} ${j.koreksi ? "Makalah" : "Slide"}${t ? ` <span class="small muted">v${t.versi} · ${"diunggah " + esc(String(t.nama || "").split(" ").slice(0, 2).join(" "))}</span>` : ""}</span>${statusBadge(t, j.id)}</div>`).join("")}${presRow}</div>
      <div class="small muted" style="margin:10px 0 2px">${u.anggota.length > 1 ? "👥 Anggota" : "👤 Koas"}</div>
      ${u.anggota.map(k => `<div class="th kh" style="margin:6px 0">${avatar(k.nama, 32, k.nim)}<div><b style="font-size:14px">${esc(k.nama)}</b><span class="small muted">${esc(k.nim)} · DPK: ${esc(k.dpk ? String(k.dpk).replace(/,.*$/, "") : "belum pilih")}${k.nama !== k.nim ? " · " + aktifTeks(k, d.kuis) : ""}</span></div><button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾</button></div>`).join("")}
    </details>`;
  };
  const urut = arr => arr.slice().sort((a, b) => perluU(b) - perluU(a));
  const isi = KATEGORI.map(kat => { const us = units.filter(u => u.kat.id === kat.id); if (!us.length) return "";
    let n = 0; const no = new Map(us.map(u => [u, u.party && u.anggota.length > 1 ? ++n : 0]));
    const diam = us.filter(u => !u.party && !tugasOf(u).some(x => x.t)), tampil = us.filter(u => !diam.includes(u));
    const ringkas = diam.length ? `<div class="card pc" style="--kc:${kat.warna}"><div class="lbh"><b>${kat.ic} Belum punya Party & belum upload</b><span class="bdg gray">${diam.length} koas</span></div><div class="small muted" style="margin-top:4px">${esc(diam.map(u => String(u.anggota[0].nama).split(" ").slice(0, 2).join(" ")).join(", "))}</div></div>` : "";
    return `${qk ? "" : `<div class="sec">${kat.ic} ${kat.quest} <small class="muted">(${kat.asli})</small></div>`}${urut(tampil).map(u => kartu(u, no.get(u))).join("")}${ringkas}`; }).join("");
  el.innerHTML = qHead + `<div class="stat"><div><b>${up}/${total}</b>file terupload</div><div><b class="${perlu ? "warn" : ""}">${perlu}</b>Party perlu koreksi</div><div><b class="${ajuan ? "warn" : ""}">${pres ? ajuan : "–"}</b>ajuan presentasi</div></div>` + isi;
}
// v1.46: kelompokkan koas per Party untuk satu quest; koas tanpa Party jadi unit perorangan
function unitMonitor(d, list) {
  const out = [];
  KATEGORI.forEach(kat => {
    const ks = list.filter(x => x.kats.some(c => c.id === kat.id)).map(x => x.k); if (!ks.length) return;
    const dipakai = [];
    d.pembagian.filter(b => b.jenis === kat.bagi && splitNims(b.nim).length).forEach(p => {
      const ang = splitNims(p.nim); if (!ks.some(k => ang.some(n => sameNim(n, k.nim)))) return;
      const anggota = ang.map(n => d.koas.find(k => sameNim(k.nim, n)) || { nim: n, nama: n });
      ang.forEach(n => dipakai.push(n)); out.push({ kat, party: p, anggota, nim0: ang[0] });
    });
    ks.filter(k => !dipakai.some(n => sameNim(n, k.nim))).forEach(k => out.push({ kat, party: null, anggota: [k], nim0: k.nim }));
  });
  return out;
}
async function tandaiPres(nim, kat, status) {
  const k = KATEGORI.find(x => x.id === kat);
  if (!(await ask(status === "Selesai" ? `Tandai presentasi ${k.nama} sudah dilakukan?` : `Batalkan tanda presentasi ${k.nama}?`))) return;
  await run(() => api("setPresentasi", { gelombangId: S.gid, nim, kat, status })); toast(status === "Selesai" ? "Presentasi tercatat ✓" : "Dibatalkan"); render();
}
function detailTugas(id) {
  const t = CACHE.dash.tugas.find(x => x.id === id), j = JENIS.find(x => x.id === t.jenis);
  modal(`<h3>${esc(t.nama)}</h3><p class="small muted">${j.nama} · v${t.versi} · ${jam(t.waktu)}</p>
  <div class="two"><button class="btn ghost" onclick="bukaFile('${id}')">👁 Buka</button><button class="btn ghost" onclick="bukaFile('${id}',true)">⬇ Unduh</button></div>
  ${!isDpk() ? `<p>Status: ${statusBadge(t, t.jenis)}</p>${t.koreksi ? `<div class="kor"><b>${t.status === "ACC" ? "Catatan" : "Koreksi"}:</b>${fmtKoreksi(t.koreksi)}</div>` : ""}<p class="small muted">Koreksi & ACC diisi oleh dokter pembimbing.</p><button class="btn ghost" onclick="closeModal()">Tutup</button>` : `
  <label>Status</label><select id="ts">${["Terupload", "Revisi", "ACC"].map(s => `<option ${t.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
  ${j.koreksi ? `<label>Koreksi / komentar (satu poin per baris)</label><textarea id="tk" rows="7" placeholder="1. Abstrak belum memuat hasil utama&#10;2. Daftar pustaka belum Vancouver">${esc(t.koreksi)}</textarea>` : `<label>Komentar slide (koreksi atau catatan ACC, satu poin per baris)</label><textarea id="tk" rows="6" placeholder="1. Slide 5 terlalu padat, pecah jadi 2&#10;2. Tambahkan algoritma tata laksana&#10;atau: Slide sudah bagus, siap presentasi">${esc(t.koreksi)}</textarea>`}
  <p class="small muted">Komentar dengan status Terupload otomatis jadi Revisi. Untuk komentar ACC, pilih status ACC.</p>
  <p class="small muted">Nilai dicatat di logbook.</p>
  <button class="btn" onclick="simpanTugas('${id}')">Simpan & kirim ke koas</button><button class="btn ghost" onclick="closeModal()">Tutup</button>`}`);
}
async function simpanTugas(id) {
  const p = { id, status: $("#ts").value };
  if ($("#tk")) p.koreksi = $("#tk").value.trim();
  if (p.koreksi && p.status === "Terupload") p.status = "Revisi";
  await run(() => api("setTugas", p)); closeModal(); toast(p.status === "ACC" ? "ACC tersimpan ✓" : "Tersimpan"); render();
}

// ---------------- REKAP PROGRES ----------------
const SEL = { selesai: ["✅", "Selesai"], "belum presentasi": ["🎤", "Belum presentasi"], "presentasi diajukan": ["⏳", "Presentasi diajukan"], "makalah menunggu ACC": ["🕒", "Menunggu ACC"], "makalah revisi": ["✏️", "Revisi"], "slide belum upload": ["📤", "Slide belum"], "makalah belum upload": ["⬜", "Belum upload"] };
ROUTES.nilai = async () => {
  shell("Rekap Progres", `<div id="rn">${SK(3)}</div>`);
  await live("dashboardStaff", { gelombangId: S.gid }, d => {
    const el = $("#rn"); if (!el) return;
    const pres = d.server ? d.presentasi : undefined;
    const rows = d.koas.map(k => {
      const sy = syaratUjian(d.tugas, d.pembagian, k.nim, pres);
      const sel = KATEGORI.map(kat => { const x = sy.list.find(y => y.k.id === kat.id); return x ? x.ket : null; });
      const kz = (d.kuis || []).filter(x => sameNim(x.nim, k.nim));
      return { k, sy, sel, kuis: kz.length ? Math.round(kz.reduce((a, b) => a + Number(b.skor), 0) / kz.length) : null, hari: kz.length };
    }).sort((a, b) => b.sy.done / b.sy.total - a.sy.done / a.sy.total || String(a.k.nama).localeCompare(b.k.nama));
    CACHE.rekap = rows;
    el.innerHTML = rows.length ? `<div class="stat"><div><b>${rows.length}</b>koas</div><div><b>${rows.filter(r => r.sy.siap).length}</b>siap ujian</div><div><b>${rows.filter(r => r.k.dpk).length}</b>sudah pilih DPK</div></div>
    <div class="tw"><table class="rek"><tr><th>Koas</th>${KATEGORI.map(k => `<th style="color:${k.warna}">${k.id === "Penyuluhan" ? "Peny." : k.id}</th>`).join("")}<th>Kuis</th><th>Ujian</th></tr>
    ${rows.map(r => `<tr><td><b>${esc(r.k.nama)}</b> ${r.k.xp !== undefined && r.k.xp !== "" ? emblem(r.k.xp, 18) : ""}<br><span class="small muted">${r.k.dpk ? "DPK: " + esc(r.k.dpk.replace(/,.*$/, "")) : "⚠️ belum pilih DPK"}</span></td>${r.sel.map(s => `<td title="${s ? esc(SEL[s]?.[1] || s) : "Tidak dibagikan"}">${s ? (SEL[s] || ["•"])[0] : "–"}</td>`).join("")}<td>${r.kuis ?? "–"}${r.hari ? `<br><span class="small muted">${r.hari}h</span>` : ""}</td><td>${r.sy.siap ? "🎓" : `<span class="small">${r.sy.done}/${r.sy.total}</span>`}</td></tr>`).join("")}</table></div>
    <div class="legend">${Object.values(SEL).map(([i, t]) => `<span>${i} ${t}</span>`).join("")}<span>– tidak dibagikan</span></div>
    <button class="btn ghost" onclick="exportCsv()">⬇ Unduh rekap (CSV/Excel)</button>
    <p class="small muted">Nilai JR, Case Review, dan Penyuluhan dicatat di logbook. Rekap ini untuk memantau kelengkapan syarat ujian lisan. Kuis = rata-rata skor kuis harian (jumlah hari ikut).</p>` : kosong("Belum ada data", "Koas muncul setelah mereka masuk aplikasi.");
  });
};
function exportCsv() {
  const lines = [["Nama", "NIM", "DPK", ...KATEGORI.map(k => k.nama), "Rata-rata kuis", "Hari kuis", "Siap ujian"]].concat(CACHE.rekap.map(r => [r.k.nama, r.k.nim, r.k.dpk, ...r.sel.map(s => s ? (SEL[s]?.[1] || s) : "Tidak dibagikan"), r.kuis ?? "", r.hari, r.sy.siap ? "Ya" : `${r.sy.done}/${r.sy.total}`]));
  const csv = lines.map(l => l.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  if (NATIVE) { NATIVE.saveFile("Rekap Progres Koas.csv", btoa(unescape(encodeURIComponent("\ufeff" + csv))), "text/csv", false); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" })); a.download = "Rekap Progres Koas.csv"; a.click();
}

// ---------------- GELOMBANG ----------------
ROUTES.gelombang = async () => {
  shell("Gelombang", `<div class="card"><b>Buat gelombang baru</b><label>Tanggal mulai stase</label><input id="gm" type="date">
  <p class="small muted">Tanggal selesai otomatis 5 minggu.</p><button class="btn" onclick="buatGel()">Buat gelombang</button></div><div id="gl"></div>`);
  const gl = await run(() => api("allGelombang"));
  $("#gl").innerHTML = gl.slice().reverse().map(g => `<div class="row"><div><b>${esc(g.nama)}</b><span class="small muted">${isTrue(g.aktif) ? "🟢 Aktif" : "📦 Arsip"}</span></div>
  ${isTrue(g.aktif) ? `<button class="btn sm ghost" onclick="tutupGel('${g.id}')">Tutup</button>` : ""}</div>`).join("");
};
async function buatGel() { const m = $("#gm").value; if (!m) return toast("Pilih tanggal mulai", true); await run(() => api("createGelombang", { mulai: m })); toast("Gelombang dibuat"); render(); }
async function tutupGel(id) { if (await ask("Tutup gelombang ini? Koas tidak bisa login lagi dan folder Drive-nya dipindah ke Arsip.")) { await run(() => api("closeGelombang", { gelombangId: id })); toast("Gelombang ditutup"); render(); } }

// ---------------- NOTIFIKASI ----------------
let lastNotif = store.get("lastNotif", "");
async function refreshNotif() {
  if (!isStaff() || !S.gid) return;
  try {
    const d = await api("dashboardStaff", { gelombangId: S.gid });
    soroNotif(d);
    const unread = d.notif.filter(n => !isTrue(n.dibaca));
    ["notifBadge", "notifBadge2", "notifBadge3"].forEach(id => { const b = document.getElementById(id); if (b) { b.textContent = unread.length || ""; b.style.display = unread.length ? "flex" : "none"; } });
    const newest = d.notif[0];
    if (newest && newest.id !== lastNotif && !isTrue(newest.dibaca)) {
      if (lastNotif && NATIVE) NATIVE.notify("Koas Anestesi", newest.pesan);
      else if (lastNotif && "Notification" in window && Notification.permission === "granted") {
        try { new Notification("Koas Anestesi", { body: newest.pesan, icon: "icon-192.png" }); } catch {}
      }
      lastNotif = newest.id; store.set("lastNotif", lastNotif);
    }
  } catch {}
}
setInterval(refreshNotif, 60000);
ROUTES.notif = async () => {
  const perluIzin = NATIVE ? !NATIVE.notifEnabled() : ("Notification" in window && Notification.permission !== "granted");
  shell("Notifikasi", `${perluIzin ? `<button class="btn ghost" onclick="${NATIVE ? "NATIVE.requestNotif()" : "Notification.requestPermission().then(()=>render())"}">🔔 Izinkan notifikasi di HP ini</button>` : ""}<div id="nl">Memuat…</div>
  <p class="small muted">Notifikasi juga dikirim ke email DPK & admin setiap ada upload.</p>`);
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
  $("#nl").innerHTML = d.notif.map(n => `<div class="row ${isTrue(n.dibaca) ? "" : "unread"}"><span class="ic">📥</span><div><b>${esc(n.pesan)}</b><span class="small muted">${jam(n.waktu)}</span></div></div>`).join("") || `<p class="muted">Belum ada notifikasi.</p>`;
  api("readNotif", { gelombangId: S.gid }).catch(() => {});
};

// ---------------- PEMBARUAN APLIKASI ----------------
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
async function cekUpdate() {
  try {
    const v = await (await fetch("version.json?t=" + Date.now(), { cache: "no-store" })).json();
    if (v.versi && newer(v.versi, APP_VERSION)) {
      // perbarui otomatis bila aman (tidak sedang kuis/battle/mengisi formulir), maks 1x per versi per 10 menit
      const kunci = "autoUpd_" + v.versi, terakhir = Number(store.get(kunci, 0));
      const sibuk = (typeof KZ !== "undefined" && KZ) || (typeof BZ !== "undefined" && BZ) || $("#modal.open") || (typeof BAGI_UBAH !== "undefined" && BAGI_UBAH) || document.querySelector("textarea:focus, input:focus");
      if (!sibuk && Date.now() - terakhir > 10 * 60000) { store.set(kunci, Date.now()); toast("Memperbarui aplikasi ke versi " + v.versi + "…"); setTimeout(perbarui, 900); return; }
      const b = $("#upd");
      b.innerHTML = `<div><b>Versi ${esc(v.versi)} tersedia</b><span>${esc(v.catatan || "Pembaruan aplikasi")}</span></div><button onclick="perbarui()">Perbarui</button>`;
      b.classList.add("show");
    }
  } catch {}
}
async function perbarui() {
  loading(true);
  // ambil ulang semua file langsung dari server (lewati cache HP & cache GitHub)
  const files = ["index.html", "app.js", "content.js", "sw.js", "manifest.json", "logo.jpg"];
  try { await Promise.all(files.map(f => fetch(f + "?v=" + Date.now(), { cache: "reload" }).catch(() => {}))); } catch {}
  try { await Promise.all(files.map(f => fetch(f, { cache: "reload" }).catch(() => {}))); } catch {}
  try { if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k); } catch {}
  try { const regs = await navigator.serviceWorker?.getRegistrations(); if (regs) for (const r of regs) await r.unregister(); } catch {}
  location.replace(location.pathname + "?u=" + Date.now() + location.hash);
}
cekUpdate(); setInterval(cekUpdate, 30 * 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) cekUpdate(); });

// ---------------- PANDUAN PASANG DI IPHONE ----------------
function cekIphone() {
  const ua = navigator.userAgent || "";
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  if (!ios || standalone || NATIVE) return;
  const url = location.origin + location.pathname;
  const safari = /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\/|WhatsApp|Telegram/i.test(ua);
  const el = document.createElement("div"); el.id = "iosg";
  if (!safari) {
    el.innerHTML = `<div class="iosbox"><div class="iosic"></div><h3>Buka di Safari</h3>
      <p>Supaya aplikasi bisa dipasang di iPhone, buka link ini di <b>Safari</b>.</p>
      <a class="btn" href="x-safari-${url}">🧭 Buka di Safari</a>
      <p class="small muted">Tidak terbuka? Tekan <b>⋯</b> / ikon kompas di pojok layar, lalu pilih <b>"Buka di Safari"</b>. Atau salin link lalu tempel di Safari:</p>
      <div class="iosurl">${esc(url.replace(/^https?:\/\//, ""))}</div>
      <button class="btn ghost" onclick="salinLink('${esc(url)}')">📋 Salin link</button></div>`;
  } else {
    if (sessionStorage.getItem("iosg_tutup")) return;
    el.innerHTML = `<div class="iosbox"><div class="iosic"></div><h3>Pasang di iPhone</h3>
      <ol class="iossteps"><li>Tekan tombol <b>Bagikan</b> <span class="shr">⬆️</span> di bawah layar</li>
      <li>Gulir ke bawah, pilih <b>"Tambah ke Layar Utama"</b> <span class="shr">➕</span></li>
      <li>Tekan <b>Tambah</b>, lalu buka aplikasi dari <b>ikon Koas Anestesi</b> di layar utama</li></ol>
      <button class="btn ghost" onclick="sessionStorage.setItem('iosg_tutup','1');document.getElementById('iosg').remove()">Nanti saja</button></div>
      <div class="iosarrow">⬇</div>`;
  }
  document.body.appendChild(el);
}
function salinLink(u) {
  try { navigator.clipboard.writeText(u).then(() => toast("Link disalin — tempel di Safari")); }
  catch { prompt("Salin link ini:", u); }
}

// ---------------- TEMA (terang / gelap / otomatis) ----------------
function applyTheme() {
  const t = store.get("tema", "auto");
  const dark = t === "dark" || (t === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? "#0b1020" : "#14215a";
}
try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch {}
applyTheme();

// ---------------- START ----------------
function syncNative() {
  if (!NATIVE || !S) return;
  NATIVE.setRole(S.role);
  try { NATIVE.setAuth && NATIVE.setAuth(JSON.stringify({ api: API_URL, role: S.role, nim: S.nim || "", gelombangId: S.role === "koas" ? S.gelombangId : (S.gid || ""), token: S.token || "" })); } catch {}
}
syncNative();
setTimeout(cekApk, 3000);
cekIphone();
document.addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
if ("serviceWorker" in navigator && location.protocol === "https:") { navigator.serviceWorker.register("sw.js").catch(() => {}); }
queueMicrotask(render); // tampilan pertama setelah seluruh berkas dimuat (ARENA, PREOP_FB, dll. sudah siap)

// ================= v1.47: EDIT PARTY · BUKU SALAH · EVALUASI STASE · LAPORAN BERKALA =================

// ---------- Edit Party langsung di kartu ----------
function editParty(i) {
  const x = BAGI[i]; if (!x) return;
  const ang = splitNims(x.nim), kq = KATEGORI.find(k => k.bagi === x.jenis) || {};
  modal(`<h3>✏️ Edit Party</h3><p class="small muted">${kq.ic || ""} ${esc(kq.asli || x.jenis)}</p>
    <label>Judul</label><textarea id="epj" rows="3">${esc(x.topik || "")}</textarea>
    <label>Anggota (centang yang ikut — 1 orang = perorangan)</label>
    <div class="cklist" id="epa">${(CACHE.koas || []).map(k => `<label class="ck"><input type="checkbox" value="${esc(k.nim)}" ${ang.some(n => sameNim(n, k.nim)) ? "checked" : ""}> ${esc(k.nama)}</label>`).join("")}</div>
    <button class="btn" onclick="simpanEditParty(${i})">💾 Simpan perubahan</button><button class="btn ghost" onclick="closeModal()">Batal</button>`);
}
async function simpanEditParty(i) {
  const x = BAGI[i]; if (!x) return closeModal();
  const topik = $("#epj").value.trim(), nim = [...document.querySelectorAll("#epa input:checked")].map(c => c.value);
  if (!topik) return toast("Judul wajib diisi", true);
  if (!nim.length) return toast("Centang minimal satu anggota", true);
  const dobel = nim.filter(n => BAGI.some((y, j) => j !== i && y.jenis === x.jenis && splitNims(y.nim).some(m => sameNim(m, n))));
  if (dobel.length) return toast("Sudah punya Party lain di quest ini: " + dobel.map(n => (CACHE.koas.find(k => sameNim(k.nim, n)) || {}).nama || n).join(", "), true);
  x.topik = topik; x.nim = nim.join(",");
  closeModal(); BAGI_UBAH = true; await saveBagi(); drawBagi();
}

// ---------- Buku Salah Saya + kuis remedial ----------
let BS_IDX = null;
function idxSoalDari(s) {
  if (!BS_IDX) { BS_IDX = new Map(); SOAL.forEach((q, i) => { const k = q.q.slice(0, 90); if (!BS_IDX.has(k)) BS_IDX.set(k, i); }); }
  return BS_IDX.has(s) ? BS_IDX.get(s) : -1;
}
function bukuSalah(kuis) {
  const akhir = new Map(), pernahSalah = new Set();
  (kuis || []).slice().sort((a, b) => String(a.tanggal).localeCompare(String(b.tanggal))).forEach(k => {
    let d = []; try { d = JSON.parse(k.detail || "[]"); } catch {}
    d.forEach(x => { const i = idxSoalDari(x.s); if (i < 0) return; const ok = +x.b === 1 && !x.x; akhir.set(i, ok); if (!ok) pernahSalah.add(i); });
  });
  const lulus = new Set(store.get("bsOk_" + normNim(S.nim), []));
  const salah = [...akhir].filter(([i, ok]) => !ok && !lulus.has(i)).map(([i]) => i);
  const kuasai = [...pernahSalah].filter(i => akhir.get(i) || lulus.has(i)).length;
  return { salah, kuasai };
}
ROUTES.bukusalah = async () => {
  if (S.role !== "koas") return go("home");
  shell("📕 Buku Salah Saya", `<div id="bsw">${SK(3)}</div>`);
  await live("dashboardKoas", {}, dk => {
    const el = $("#bsw"); if (!el) return;
    const { salah, kuasai } = bukuSalah(dk.kuis), topik = topikKuis(dk.kuis || []).filter(t => t.n >= 3), lemah = topik.slice().sort((a, b) => a.p - b.p)[0];
    CACHE.bs = { salah, lemah: lemah ? lemah.k : "" };
    const grup = {}; salah.forEach(i => { const k = SOAL[i].k || "Lainnya"; (grup[k] = grup[k] || []).push(i); });
    el.innerHTML = `<div class="card"><div class="lbh"><b>📕 Soal yang pernah salah</b><span class="bdg ${salah.length ? "amber" : "green"}">${salah.length} soal</span></div>
      <p class="small muted" style="margin:4px 0 8px">Soal kuis harian yang terakhir kamu jawab salah terkumpul di sini. Jawab benar di latihan remedial, soalnya pindah ke "sudah dikuasai". ${kuasai ? `✅ <b>${kuasai}</b> soal sudah dikuasai.` : ""}</p>
      ${lemah ? `<p class="small" style="margin:0 0 8px">🎯 Topik terlemahmu: <b>${esc(lemah.k)}</b> (${lemah.p}% benar)</p>` : ""}
      <button class="btn" onclick="mulaiRemedial()">🎯 Kuis remedial 5 soal</button></div>
      ${salah.length ? Object.entries(grup).sort((a, b) => b[1].length - a[1].length).map(([k, ids]) => `<div class="sec">${esc(k)} (${ids.length})</div>` + ids.map(i => { const q = SOAL[i];
        return `<details class="card pc bsk" style="--kc:var(--p2)"><summary><b>${esc(q.q)}</b><div class="pmore">Ketuk untuk lihat jawaban ▾</div></summary><div class="kexp ok" style="margin-top:8px"><b>✅ ${esc(q.o[q.a])}</b><br>${esc(q.p || "")}</div></details>`; }).join("")).join("")
      : kosong("Belum ada soal yang salah", "Mantap! Soal yang salah di kuis harian akan otomatis masuk ke sini.", "kosong")}`;
  });
};
let RM = null;
function mulaiRemedial() {
  const bs = CACHE.bs || { salah: [], lemah: "" }, acak = a => a.slice().sort(() => Math.random() - .5);
  let pool = acak(bs.salah.filter(i => (SOAL[i].k || "") === bs.lemah)).concat(acak(bs.salah.filter(i => (SOAL[i].k || "") !== bs.lemah)));
  if (pool.length < 5) { const n = bankN(hariIni()), tambah = acak(SOAL.slice(0, n).map((_, i) => i).filter(i => !pool.includes(i) && (!bs.lemah || SOAL[i].k === bs.lemah))); pool = pool.concat(tambah); }
  const soal = pool.slice(0, 5).map(i => { const s = SOAL[i], ord = acak([0, 1, 2, 3]); return { i, q: s.q, o: ord.map(j => s.o[j]), a: ord.indexOf(s.a), p: s.p, k: s.k }; });
  if (!soal.length) return toast("Belum ada soal untuk remedial", true);
  RM = { soal, n: 0, benar: 0, ok: [] }; tampilRemedial();
}
function tampilRemedial() {
  const el = $("#bsw"); if (!el || !RM) return; const s = RM.soal[RM.n];
  if (!s) {
    const L = new Set(store.get("bsOk_" + normNim(S.nim), [])); RM.ok.forEach(i => L.add(i)); store.set("bsOk_" + normNim(S.nim), [...L]);
    el.innerHTML = `<div class="card center"><div style="font-size:48px">${RM.benar >= 4 ? "🎉" : RM.benar >= 3 ? "👍" : "💪"}</div><h3>${RM.benar}/${RM.soal.length} benar</h3><p class="small muted">${RM.ok.length ? RM.ok.length + " soal pindah ke daftar sudah dikuasai." : "Belum ada yang pindah — coba lagi ya."}</p><button class="btn" onclick="mulaiRemedial()">🔁 Remedial lagi</button><button class="btn ghost" onclick="render()">📕 Kembali ke Buku Salah</button></div>`;
    RM = null; return;
  }
  el.innerHTML = `<div class="card"><div class="lbh"><b>🎯 Remedial ${RM.n + 1}/${RM.soal.length}</b><span class="small muted">${esc(s.k || "")}</span></div><p style="font-weight:600;line-height:1.4">${esc(s.q)}</p>
    <div id="rmo">${s.o.map((o, j) => `<button class="opt" onclick="jawabRemedial(${j})"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("")}</div><div id="rmx"></div></div>`;
}
function jawabRemedial(j) {
  const s = RM && RM.soal[RM.n]; if (!s || s.dijawab) return; s.dijawab = 1;
  const ok = j === s.a; if (ok) { RM.benar++; RM.ok.push(s.i); }
  document.querySelectorAll("#rmo .opt").forEach((b, k) => { b.disabled = true; if (k === s.a) b.classList.add("ok"); else if (k === j) b.classList.add("no"); });
  $("#rmx").innerHTML = `<div class="kexp ${ok ? "ok" : ""}" style="margin-top:10px"><b>${ok ? "✅ Benar!" : "❌ Belum tepat."}</b> ${esc(s.p || "")}</div><button class="btn" onclick="RM.n++;tampilRemedial()">${RM.n + 1 < RM.soal.length ? "Lanjut ›" : "Lihat hasil"}</button>`;
}

// ---------- Evaluasi stase (wajib, anonim) ----------
const EVAL_Q = [
  ["materi", "Materi kuliah stase anestesi relevan dan mudah dipahami"],
  ["bimbingan", "Bimbingan dokter selama stase membantu saya belajar"],
  ["tugas", "Beban tugas ilmiah (Review, Case Review, Penyuluhan) sesuai"],
  ["klinis", "Kesempatan belajar langsung di OK / ICU cukup"],
  ["kuis", "Kuis harian membantu saya memahami materi"],
  ["aplikasi", "Aplikasi Koas Anestesi memudahkan selama stase"],
  ["umum", "Secara keseluruhan saya puas dengan stase anestesi"]];
const EVAL_SKALA = ["Sangat tidak setuju", "Tidak setuju", "Netral", "Setuju", "Sangat setuju"];
function evalBuka(g) { return !!(g && g.mulai) && mingguKe(g) >= 4; }
function evCard(dk) {
  const el = $("#evcard"); if (!el) return;
  if (dk.evalSudah !== false || !evalBuka(S.gelombang)) { el.innerHTML = ""; return; }
  el.innerHTML = `<button class="next" style="border:2px solid var(--red)" onclick="go('evaluasi')"><span class="ic">🗳️</span><div><small style="color:var(--red)">WAJIB · ±2 menit · anonim</small><b>Isi evaluasi stase</b><span class="small muted">Rapor stase-mu terbuka setelah evaluasi diisi</span></div><span class="go">›</span></button>`;
}
ROUTES.evaluasi = async () => {
  if (S.role !== "koas") return evalHasil();
  shell("🗳️ Evaluasi Stase", `<div id="evw">${SK(3)}</div>`);
  await live("dashboardKoas", {}, dk => {
    const el = $("#evw"); if (!el) return;
    if (dk.evalSudah) { el.innerHTML = `<div class="card center"><div style="font-size:48px">🙏</div><h3>Terima kasih!</h3><p class="small muted">Evaluasi stase-mu sudah tercatat secara anonim. Masukanmu membantu stase berikutnya jadi lebih baik.</p><button class="btn" onclick="go('rapor')">📄 Buka rapor stase</button></div>`; return; }
    if (!evalBuka(S.gelombang)) { el.innerHTML = kosong("Evaluasi dibuka mulai minggu ke-4", "Kamu akan diingatkan di beranda saat evaluasi sudah bisa diisi.", "kosong"); return; }
    el.innerHTML = `<div class="card small">🔒 <b>Anonim.</b> Jawabanmu disimpan tanpa nama dan NIM. Dokter hanya melihat rekap seluruh koas, tidak bisa tahu siapa menjawab apa. Evaluasi ini tentang stase, bukan menilai dokter tertentu.</div>
      ${EVAL_Q.map(([k, t], n) => `<div class="card"><b>${n + 1}. ${esc(t)}</b><div class="evs" data-k="${k}">${EVAL_SKALA.map((s, v) => `<label class="evo"><input type="radio" name="ev_${k}" value="${v + 1}"><span>${v + 1}</span><small>${s}</small></label>`).join("")}</div></div>`).join("")}
      <div class="card"><b>8. Hal paling bermanfaat dari stase ini</b><textarea id="ev_baik" rows="3" maxlength="1500" placeholder="Opsional"></textarea></div>
      <div class="card"><b>9. Saran perbaikan untuk stase berikutnya</b><textarea id="ev_saran" rows="3" maxlength="1500" placeholder="Opsional"></textarea></div>
      <button class="btn" onclick="kirimEvaluasi()">📨 Kirim evaluasi</button>`;
  });
};
async function kirimEvaluasi() {
  const j = {}, kurang = [];
  EVAL_Q.forEach(([k], n) => { const c = document.querySelector(`input[name="ev_${k}"]:checked`); if (c) j[k] = +c.value; else kurang.push(n + 1); });
  if (kurang.length) return toast("Pertanyaan nomor " + kurang.join(", ") + " belum dijawab", true);
  j.baik = $("#ev_baik").value.trim(); j.saran = $("#ev_saran").value.trim();
  if (!(await ask("Kirim evaluasi? Jawaban tidak dapat diubah setelah dikirim."))) return;
  await run(() => api("kirimEvaluasi", { jawaban: j })); dcClear(); konfeti && konfeti(); toast("Evaluasi terkirim ✓ Terima kasih!"); render();
}
function evalHasil() {
  shell("🗳️ Hasil Evaluasi Stase", `<div id="evw">${SK(3)}</div>`);
  live("dashboardStaff", { gelombangId: S.gid }, d => {
    const el = $("#evw"); if (!el) return;
    if (!Array.isArray(d.evaluasi)) { el.innerHTML = kosong(d.server >= 27 || d.evalSudah ? "Khusus akun dokter" : "Perlu server v27", d.server >= 27 || d.evalSudah ? "Hasil evaluasi stase hanya dapat dilihat oleh dokter dan KaSMF." : "Pasang Code.gs v27 agar evaluasi stase aktif.", "kosong"); return; }
    el.innerHTML = evalRekapHTML(d, true);
  });
}
function evalRekapHTML(d, lengkap) {
  const E = d.evaluasi || [], n = E.length, sudah = d.evalSudah || [], ks = d.koas || [], belum = ks.filter(k => !sudah.some(m => sameNim(m, k.nim)));
  const rata = k => { const v = E.map(e => +e[k]).filter(x => x >= 1); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const baris = EVAL_Q.map(([k, t]) => { const r = rata(k), p = r === null ? 0 : (r - 1) / 4 * 100, c = r === null ? "" : r >= 4 ? "ok" : r >= 3 ? "mid" : "bad";
    return `<tr><td>${esc(t)}</td><td><b>${r === null ? "–" : r.toFixed(1).replace(".", ",")}</b>/5<div class="rpbar"><i class="${c}" style="width:${Math.max(2, p)}%"></i></div></td></tr>`; }).join("");
  const teks = (k, j) => { const l = E.map(e => String(e[k] || "").trim()).filter(Boolean); return l.length ? `<h4>${j} (${l.length})</h4><ul class="rpl">${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""; };
  return `<div class="card small">${n} dari ${ks.length} koas sudah mengisi · jawaban anonim, urutan diacak.${belum.length ? ` <b>Belum mengisi:</b> ${esc(belum.map(k => String(k.nama).split(" ").slice(0, 2).join(" ")).join(", "))}` : " ✅ Semua koas sudah mengisi."}</div>
    ${n ? `<table class="rptop"><tr><th>Aspek</th><th>Rata-rata</th></tr>${baris}</table>${lengkap ? teks("baik", "Hal paling bermanfaat") + teks("saran", "Saran perbaikan") : ""}` : `<p class="small muted">Belum ada evaluasi masuk.</p>`}`;
}

// ---------- Laporan mingguan & bulanan (beranda staf) ----------
function senin(d) { const x = new Date(d); x.setHours(12, 0, 0, 0); const w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return x; }
function ymd(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function lapTersedia(g) {
  if (!g || !g.mulai) return [];
  const out = [], now = new Date(), mulai = g.mulai, selesai = g.selesai || "9999";
  const sn = senin(now); sn.setDate(sn.getDate() - 7); const a = ymd(sn), b = (() => { const e = new Date(sn); e.setDate(e.getDate() + 6); return ymd(e); })();
  if (b >= mulai && a <= selesai) out.push({ jenis: "minggu", key: a, label: `Laporan mingguan ${tgl(tglObj(a))} – ${tgl(tglObj(b))}` });
  const besok = new Date(now); besok.setDate(besok.getDate() + 1);
  const blnIni = besok.getMonth() !== now.getMonth() ? ymd(now).slice(0, 7) : null, prev = new Date(now.getFullYear(), now.getMonth() - 1, 15), blnLalu = now.getDate() <= 7 ? ymd(prev).slice(0, 7) : null;
  [blnIni, blnLalu].filter(Boolean).forEach(bl => { if (bl + "-31" >= mulai && bl + "-01" <= selesai) out.push({ jenis: "bulan", key: bl, label: `Laporan bulanan ${tglObj(bl + "-15").toLocaleDateString("id-ID", { month: "long", year: "numeric" })}` }); });
  return out;
}
function lapCard() {
  const el = $("#lapcard"); if (!el) return;
  const L = lapTersedia(gelInfo()), lihat = store.get("lapLihat", []);
  el.innerHTML = L.length ? `<div class="card"><div class="lbh"><b>📊 Laporan koas</b>${L.some(l => !lihat.includes(l.jenis + l.key + S.gid)) ? `<span class="bdg red">Baru</span>` : ""}</div>${L.map(l => `<button class="row bagi" onclick="go('laporan/${l.jenis}/${l.key}')"><span class="ic">${l.jenis === "minggu" ? "🗓️" : "📅"}</span><div><b>${esc(l.label)}</b><span class="small muted">Seluruh koas${S.role === "dpk" && (CACHE.dash || {}).kasmf ? " + rapor DPK" : ""} · siap diunduh PDF</span></div>${lihat.includes(l.jenis + l.key + S.gid) ? "" : `<span class="bdg red">baru</span>`}<span class="go">›</span></button>`).join("")}</div>` : "";
}
ROUTES.laporan = async (jenis, key) => {
  if (S.role === "koas") return go("home");
  if (!["minggu", "bulan"].includes(jenis) || !key) return go("home");
  const lihat = store.get("lapLihat", []); if (!lihat.includes(jenis + key + S.gid)) { lihat.push(jenis + key + S.gid); store.set("lapLihat", lihat.slice(-60)); }
  shell(jenis === "minggu" ? "Laporan Mingguan" : "Laporan Bulanan", `<div id="lpw">${SK(4)}</div>`); await gelPastikan();
  await live("dashboardStaff", { gelombangId: S.gid }, d => {
    const el = $("#lpw"); if (!el) return; window.__rpTugas = d.tugas || [];
    let a, b, pa, pb;
    if (jenis === "minggu") { const s = tglObj(key), e = new Date(s); e.setDate(e.getDate() + 6); const ps = new Date(s); ps.setDate(ps.getDate() - 7); const pe = new Date(s); pe.setDate(pe.getDate() - 1); a = key; b = ymd(e); pa = ymd(ps); pb = ymd(pe); }
    else { const y = +key.slice(0, 4), m = +key.slice(5, 7); a = key + "-01"; b = ymd(new Date(y, m, 0, 12)); pa = ymd(new Date(y, m - 2, 1, 12)); pb = ymd(new Date(y, m - 1, 0, 12)); }
    el.innerHTML = laporanHTML(d, jenis, a, b, pa, pb) + RP_BTN;
  });
};
function laporanHTML(d, jenis, a, b, pa, pb) {
  const g = gelInfo(), ks = d.koas || [], dalam = (w, x, y) => { const t = String(w || "").slice(0, 10); return t >= x && t <= y; };
  const ga = a < g.mulai ? g.mulai : a, gb = g.selesai && b > g.selesai ? g.selesai : b, hari = Math.max(1, Math.round((tglObj(gb > hariIni() ? hariIni() : gb) - tglObj(ga)) / 864e5) + 1);
  const kz = (d.kuis || []).filter(x => dalam(x.tanggal, a, b)), kzLalu = (d.kuis || []).filter(x => dalam(x.tanggal, pa, pb));
  const skor = l => { const t = l.reduce((s, x) => s + (+x.total || 10), 0); return t ? Math.round(l.reduce((s, x) => s + (+x.benar || 0), 0) / t * 100) : null; };
  const sk = skor(kz), skL = skor(kzLalu), part = ks.length ? Math.round(kz.length / (ks.length * hari) * 100) : 0;
  const tg = (d.tugas || []), up = tg.filter(t => dalam(t.waktu, a, b)), kor = tg.filter(t => t.dikoreksi && dalam(t.dikoreksi, a, b)), acc = kor.filter(t => t.status === "ACC");
  const tunggu = tg.filter(t => t.status === "Terupload" && JENIS.find(j => j.id === t.jenis)?.koreksi && latest(tg, t.nim, t.jenis) === t);
  const pres = (d.presentasi || []).filter(p => p.status === "Selesai" && dalam(p.waktu, a, b)), kul = (d.kuliah || []).filter(k => dalam(k.tanggal || k.waktu, a, b));
  const topik = topikKuis(kz).filter(t => t.n >= 3).sort((x, y) => x.p - y.p);
  const rows = ks.map(k => { const m = kz.filter(x => sameNim(x.nim, k.nim)), mL = kzLalu.filter(x => sameNim(x.nim, k.nim)), s1 = skor(m), s0 = skor(mL), sy = syaratUjian(tg, d.pembagian, k.nim, d.server ? d.presentasi : undefined);
    const lv = ((d.lb || {}).level || []).find(x => sameNim(x.nim, k.nim)) || {}, catat = [];
    if (m.length <= hari / 2) catat.push("kuis jarang"); if (tg.some(t => sameNim(t.nim, k.nim) && t.status === "Revisi" && latest(tg, t.nim, t.jenis) === t)) catat.push("ada revisi");
    const tk = topikKuis(m).filter(t => t.n >= 2).sort((x, y) => x.p - y.p)[0], us = [], hk = new Set(m.map(x => String(x.tanggal).slice(0, 10))).size;
    if (hk <= hari / 2) us.push("ikut kuis harian setiap hari");
    if (tk && tk.p < 60) us.push(`perkuat ${tk.k} lewat 📕 Buku Salah & remedial`);
    if (catat.includes("ada revisi")) us.push("segera unggah revisi makalah");
    if (s1 !== null && s0 !== null && s1 - s0 <= -15) us.push("skor turun tajam, perlu ditanya kendalanya");
    if (!sy.siap && sy.done === 0 && jenis === "bulan") us.push("mulai unggah tugas ilmiah");
    if (!us.length) us.push(s1 !== null && s1 >= 80 ? "pertahankan, bisa jadi tutor sebaya" : "pertahankan konsistensi");
    return { k, hk, s1, d1: s1 !== null && s0 !== null ? s1 - s0 : null, sy, xp: +lv.xp || +k.xp || 0, catat, us }; })
    .sort((x, y) => (y.s1 ?? -1) - (x.s1 ?? -1));
  const top = rows.filter(r => r.s1 !== null).slice(0, 3), perhatian = rows.filter(r => r.catat.length);
  const delta = v => v === null ? "" : `<small class="${v > 0 ? "ok" : v < 0 ? "bad" : ""}"> ${v > 0 ? "▲" : v < 0 ? "▼" : "="}${Math.abs(v)}</small>`;
  const judul = jenis === "minggu" ? "LAPORAN MINGGUAN KOAS" : "LAPORAN BULANAN KOAS";
  let kin = "";
  if (d.kasmf) {
    const K = kinerjaDpk(d, null, [a, b]);
    kin = `<h4>F. Rapor DPK (periode ini)</h4><table class="rptop"><tr><th>DPK</th><th>Dikoreksi</th><th>Rata koreksi</th><th>Menunggu</th><th>Pres.</th></tr>${K.map(k => `<tr><td>${esc(k.pendek.replace(/^dr\.?\s*/i, "").replace(/^hj\.?\s*/i, "").split(" ").slice(0, 2).join(" "))}<br><small class="muted">${k.koas} koas</small></td><td>${k.dikor}</td><td>${durasi(k.jamKor)}</td><td>${k.tunggu}${k.lama ? ` <small class="bad">(${k.lama} &gt;2 hari)</small>` : ""}</td><td>${k.pres}</td></tr>`).join("")}</table>
      <p class="small muted">Menunggu = makalah bimbingan yang saat ini belum dikoreksi. Rata koreksi = waktu dari unggah hingga dikoreksi untuk makalah yang dikoreksi pada periode ini.</p>`;
  }
  const ev = Array.isArray(d.evalSudah) ? `<h4>${d.kasmf ? "G" : "F"}. Evaluasi stase</h4>${Array.isArray(d.evaluasi) ? evalRekapHTML(d, jenis === "bulan") : `<p class="small">${d.evalSudah.length} dari ${ks.length} koas sudah mengisi evaluasi stase.</p>`}` : "";
  return `<div class="rapor"><div class="rphead"><img src="icon-192.png" alt=""><div><b>${judul}</b><span>SMF Anestesiologi · RSUD H. Moh. Ruslan · ${esc(g.nama || "")}</span></div></div>
  <table class="rpid"><tr><td>Periode</td><td><b>${tgl(tglObj(a))} – ${tgl(tglObj(b))}</b></td></tr><tr><td>Jumlah koas</td><td>${ks.length} orang</td></tr><tr><td>Disusun</td><td>${tgl(new Date())}${d.kasmf ? " · versi KaSMF" : ""}</td></tr></table>
  <h4>A. Ringkasan</h4><div class="rpgrid"><div><small>Rata-rata skor kuis</small><b>${sk === null ? "–" : sk + "%"}</b><span>${skL === null || sk === null ? "&nbsp;" : (sk >= skL ? "▲ " : "▼ ") + Math.abs(sk - skL) + " dari periode lalu"}</span></div><div><small>Keikutsertaan kuis</small><b>${Math.min(100, part)}%</b><span>${kz.length} kuis dikerjakan</span></div><div><small>File tugas masuk</small><b>${up.length}</b><span>${kor.length} dikoreksi · ${acc.length} ACC</span></div><div><small>Presentasi & kuliah</small><b>${pres.length} · ${kul.length}</b><span>presentasi · kuliah</span></div></div>
  <h4>B. Topik yang perlu penguatan</h4>${topik.length ? `<table class="rptop"><tr><th>Topik</th><th>Benar</th><th>%</th></tr>${topik.slice(0, 5).map(t => `<tr><td>${esc(t.k)}</td><td>${t.b}/${t.n}</td><td class="${kuasai(t.p)[1]}">${t.p}%</td></tr>`).join("")}</table>` : `<p class="small muted">Belum cukup data kuis pada periode ini.</p>`}
  <h4>C. Capaian tiap koas</h4><table class="rptop"><tr><th>Nama</th><th>Hari kuis</th><th>Skor</th><th>Syarat ujian</th><th>XP</th></tr>${rows.map(r => `<tr><td>${esc(r.k.nama)}${r.catat.length ? `<br><small class="bad">${r.catat.join(" · ")}</small>` : ""}<br><small class="muted">💡 ${esc(r.us.join("; "))}</small></td><td>${r.hk}/${hari}</td><td>${r.s1 === null ? "–" : r.s1 + "%"}${delta(r.d1)}</td><td>${r.sy.done}/${r.sy.total}</td><td>${r.xp}</td></tr>`).join("")}</table>
  <h4>D. Sorotan</h4>${top.length ? `<p class="rpnar">🏆 Skor kuis tertinggi: ${top.map(r => `<b>${esc(r.k.nama)}</b> (${r.s1}%)`).join(", ")}.</p>` : ""}${perhatian.length ? `<p class="rpnar">⚠️ Perlu perhatian: ${perhatian.map(r => `${esc(r.k.nama)} (${r.catat.join(", ")})`).join("; ")}.</p>` : `<p class="rpnar">✅ Tidak ada koas yang perlu perhatian khusus.</p>`}
  <h4>E. Tugas ilmiah</h4><p class="rpnar">Pada periode ini masuk ${up.length} file tugas, ${kor.length} makalah dikoreksi (${acc.length} ACC), dan ${pres.length} presentasi selesai. Saat ini ${tunggu.length} makalah menunggu koreksi.</p>
  ${kin}${ev}
  ${lapKesimpulan({ jenis, sk, skL, part, topik, rows, up, kor, acc, tunggu, pres, kul, d, ks, kasmf: d.kasmf, K: d.kasmf ? kinerjaDpk(d, null, [a, b]) : null })}
  <p class="rpfoot">Laporan ini disusun otomatis dari aktivitas koas di aplikasi Koas Anestesi (SIMKLINIK).</p></div>`;
}
// v1.47.1: kesimpulan & usulan otomatis pada laporan berkala
function lapKesimpulan(x) {
  const per = x.jenis === "minggu" ? "minggu ini" : "bulan ini", lalu = x.jenis === "minggu" ? "minggu lalu" : "bulan lalu", n = x.ks.length || 1;
  const lemah = x.topik.filter(t => t.p < 60).slice(0, 3).map(t => t.k), jarang = x.rows.filter(r => r.hk <= (r.hk + 1) && r.catat.includes("kuis jarang")), revisi = x.rows.filter(r => r.catat.includes("ada revisi"));
  const turun = x.rows.filter(r => r.d1 !== null && r.d1 <= -15), bagus = x.rows.filter(r => r.s1 !== null && r.s1 >= 80);
  const k = [];
  if (x.sk === null) k.push(`Belum ada data kuis yang cukup ${per}.`);
  else k.push(`Rata-rata skor kuis kelompok ${per} <b>${x.sk}%</b>${x.skL === null ? "" : x.sk > x.skL ? `, <b>naik ${x.sk - x.skL} poin</b> dari ${lalu}` : x.sk < x.skL ? `, <b>turun ${x.skL - x.sk} poin</b> dari ${lalu}` : `, sama dengan ${lalu}`}, dengan keikutsertaan kuis ${Math.min(100, x.part)}%.`);
  k.push(lemah.length ? `Topik yang paling banyak dijawab salah: <b>${lemah.map(esc).join(", ")}</b>.` : x.topik.length ? `Tidak ada topik dengan ketepatan di bawah 60%.` : "");
  k.push(`Tugas ilmiah: ${x.up.length} file masuk, ${x.kor.length} makalah dikoreksi, ${x.pres.length} presentasi selesai; ${x.tunggu.length} makalah masih menunggu koreksi.`);
  if (bagus.length) k.push(`${bagus.length} koas mencapai skor ≥ 80%.`);
  if (jarang.length) k.push(`${jarang.length} dari ${n} koas jarang mengikuti kuis harian.`);
  const u = [];
  if (lemah.length) u.push(`Tekankan <b>${lemah.map(esc).join(", ")}</b> pada bimbingan, visite, atau kuliah berikutnya; minta koas mengerjakan kuis remedial di 📕 Buku Salah.`);
  if (jarang.length) u.push(`Ingatkan ${jarang.map(r => esc(String(r.k.nama).split(" ").slice(0, 2).join(" "))).join(", ")} agar mengikuti kuis harian (bisa lewat fitur colek).`);
  if (turun.length) u.push(`Tanyakan kendala ${turun.map(r => esc(String(r.k.nama).split(" ").slice(0, 2).join(" "))).join(", ")} karena skornya turun tajam dibanding ${lalu}.`);
  if (x.tunggu.length) u.push(`Selesaikan koreksi ${x.tunggu.length} makalah yang masih menunggu agar koas bisa lanjut presentasi.`);
  if (revisi.length) u.push(`Dorong ${revisi.map(r => esc(String(r.k.nama).split(" ").slice(0, 2).join(" "))).join(", ")} segera mengunggah revisi makalah.`);
  if (x.K) { const lambat = x.K.filter(k => k.lama); if (lambat.length) u.push(`KaSMF: ingatkan ${lambat.map(k => esc(k.pendek)).join(", ")} terkait makalah yang menunggu koreksi lebih dari 2 hari.`); }
  if (Array.isArray(x.d.evalSudah)) { const bl = x.ks.filter(k => !x.d.evalSudah.some(m => sameNim(m, k.nim))); if (bl.length && x.jenis === "bulan") u.push(`Ingatkan ${bl.length} koas yang belum mengisi evaluasi stase.`); }
  if (bagus.length) u.push(`Beri apresiasi (🌟 bintang) kepada ${bagus.slice(0, 3).map(r => esc(String(r.k.nama).split(" ").slice(0, 2).join(" "))).join(", ")} dan libatkan sebagai tutor sebaya.`);
  if (!u.length) u.push("Pertahankan ritme belajar kelompok; tidak ada tindak lanjut khusus.");
  return `<h4>Kesimpulan ${per}</h4><p class="rpnar">${k.filter(Boolean).join(" ")}</p><h4>Usulan tindak lanjut</h4><ol class="rpl">${u.map(t => `<li>${t}</li>`).join("")}</ol><p class="small muted">Usulan per koas tercantum di tabel capaian (💡).</p>`;
}

// ================= v1.48: JADWAL OK dari Heryuma PREOP (khusus hari dr. Herry jaga) =================
// Data diambil langsung dari Firebase PREOP (terenkripsi). Kunci baca bulanan diberikan server hanya untuk koas gelombang aktif.
const PREOP_FB = { project: "heryuma-preop", apiKey: "AIzaSyBKDFfG9x1j7stt2TXIqy0yJ7xWO92VZA0" };
const OK = { data: null, iso: "", urls: [] };
function okB64d(s) { const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
async function okToken() {
  let t = store.get("okAuth", {});
  if (t.id && Date.now() < t.exp - 120000) return t.id;
  if (t.refresh) { try { const r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + PREOP_FB.apiKey, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(t.refresh) }); if (r.ok) { const j = await r.json(); t = { id: j.id_token, refresh: j.refresh_token, exp: Date.now() + 1000 * (+j.expires_in || 3600) }; store.set("okAuth", t); return t.id; } } catch (e) {} }
  const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + PREOP_FB.apiKey, { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"returnSecureToken":true}' });
  if (!r.ok) throw new Error("Gagal terhubung ke server jadwal");
  const j = await r.json(); t = { id: j.idToken, refresh: j.refreshToken, exp: Date.now() + 1000 * (+j.expiresIn || 3600) }; store.set("okAuth", t); return t.id;
}
async function okKunci() {
  let k = store.get("okKey", null);
  // v1.53.1: jawaban "belum ada kunci" dulu tersimpan seharian → kini dicek ulang tiap 3 menit
  if (!k || k.hari !== hariIni() || (!k.ada && Date.now() - (k.dicek || 0) > 3 * 60000)) { k = await api("kunciJadwalOK", {}); k.hari = k.hari || hariIni(); k.dicek = Date.now(); store.set("okKey", k); }
  return k;
}
async function okGet(k, path) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PREOP_FB.project}/databases/(default)/documents/tim/${k.tim}/koas/${path}?key=${PREOP_FB.apiKey}`, { headers: { Authorization: "Bearer " + await okToken() }, cache: "no-store" });
  if (r.status === 404) return null; if (!r.ok) throw new Error("Server jadwal: " + r.status);
  const j = await r.json(); return j.fields && j.fields.d ? j.fields.d.stringValue : null;
}
async function okBuka(k, b64) {
  const key = await crypto.subtle.importKey("raw", okB64d(k.k), "AES-GCM", false, ["decrypt"]), a = okB64d(b64);
  return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: a.subarray(0, 12) }, key, a.subarray(12)));
}
// v1.53: jadwal hari ini, atau bila belum ada → jadwal BESOK (dibagikan PREOP sejak malam sebelumnya)
function besokIso() { const d = new Date(); d.setDate(d.getDate() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
async function okMuat(paksa) {
  if (S.role !== "koas") return null;
  if (!paksa && OK.hari === hariIni() && Date.now() - OK.at < 5 * 60000) return OK.data;
  const k = await okKunci(); OK.hari = hariIni(); OK.at = Date.now(); OK.data = null;
  if (!k || !k.ada) return null;
  for (const iso of [hariIni(), besokIso()]) {
    if (iso.slice(0, 7) !== hariIni().slice(0, 7)) continue;   // kunci bulanan: besok di bulan berikutnya belum bisa dibuka
    const d = await okGet(k, encodeURIComponent(iso)); if (!d) continue;
    try { OK.data = JSON.parse(new TextDecoder().decode(await okBuka(k, d))); } catch (e) { store.del("okKey"); OK.data = null; return null; }
    OK.iso = iso; OK.besok = iso !== hariIni(); return OK.data;
  }
  return null;
}
function okKapan() { return OK.besok ? "besok" : "hari ini"; }
function okTgl() { return new Date(OK.iso + "T12:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" }); }
async function okCard() {
  const el = $("#okcard"); if (!el) return;
  try {
    const d = await okMuat(); if (!d || !$("#okcard")) { el.innerHTML = ""; return; }
    const n = d.patients.length, cito = d.patients.filter(p => /\bc[iy]to\b/i.test((p.rencana || "") + " " + (p.rawConsult || ""))).length;
    const drn = String(d.dr || "dr. Herry").replace(/,.*$/, "").split(" ").slice(0, 2).join(" ");
    el.innerHTML = `<button class="next" onclick="go('jadwalok')"><span class="ic">📅</span><div><small>Jadwal OK ${okKapan()} · ${esc(drn)} jaga</small><b>${n} pasien operasi ${okKapan()}${cito ? " · " + cito + " cito" : ""}</b><span class="small" style="color:rgba(255,255,255,.92)">Pelajari kasusnya: rencana anestesi, lab, foto</span></div><span class="go">›</span></button>`;
  } catch (e) { el.innerHTML = ""; }
}
function okAsa(p) { const m = String(p.asa || "").match(/[1-6]/); return m ? +m[0] : 0; }
function okPts(t, koma) { return String(t || "").split(koma ? /\n|;|, (?!\d)/ : /\n|;/).map(x => x.trim().replace(/^[-•*]\s*/, "")).filter(Boolean); }
function okUl(a) { return a.length ? `<ul class="rpl">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""; }
function okStatus(d, p) { const key = p.name; let last = null; (d.evs || []).forEach(e => { if (e.name === key && ["batal", "tunda", "aktif"].includes(e.type)) last = e; }); return last && last.type !== "aktif" ? last : null; }
ROUTES.jadwalok = async (id) => {
  if (S.role !== "koas") return go("home");
  OK.urls.forEach(u => URL.revokeObjectURL(u)); OK.urls = [];
  shell("📅 Jadwal OK", `<div id="okw">${SK(4)}</div>`);
  let d = null; try { d = await okMuat(); } catch (e) {}
  const el = $("#okw"); if (!el) return;
  if (!d) { el.innerHTML = kosong("Belum ada jadwal OK", "Jadwal tampil di sini bila dr. Herry jaga hari ini atau besok dan sudah membagikannya.", "kosong"); return; }
  if (!id) {
    el.innerHTML = `<div class="card"><b>🗓️ Jadwal ${okKapan()} · ${esc(okTgl())}</b>${OK.besok ? `<div class="small muted">Pelajari kasusnya malam ini: rencana anestesi, lab, dan foto.</div>` : ""}</div><div class="card small">🔒 Data pasien hanya untuk belajar selama stase. Jangan difoto, disebarkan, atau dibahas di luar lingkungan RS.</div>` +
      d.patients.map(p => { const st = okStatus(d, p), a = okAsa(p), fl = (p._flags || []).slice(0, 4);
        return `<button class="card pc okp" style="--kc:${a >= 4 ? "#c62828" : a === 3 ? "#ef6c00" : a === 2 ? "#f9a825" : "#2e7d32"};text-align:left;width:100%" onclick="go('jadwalok/${encodeURIComponent(p.id)}')">
          <div class="lbh"><b>${esc(p.name)}</b>${p.asa ? `<span class="bdg ${a >= 3 ? "red" : a === 2 ? "amber" : "green"}">ASA ${esc(p.asa)}</span>` : `<span class="bdg gray">ASA ?</span>`}</div>
          <div class="small muted">${esc([p.age, p.bb ? "BB " + p.bb : "", p.ruangan, p.jamOp ? "🕗 " + p.jamOp : ""].filter(Boolean).join(" · "))}</div>
          ${p.rencana ? `<div class="small" style="margin-top:4px">🔪 ${esc(okPts(p.rencana)[0] || "")}</div>` : ""}
          ${st ? `<div class="small bad" style="margin-top:4px">${st.type === "batal" ? "⛔ BATAL" : "⏸ DITUNDA"}${st.text ? " – " + esc(st.text) : ""}</div>` : ""}
          ${fl.length ? `<div class="pchips">${fl.map(([t, r]) => `<span class="pchip" style="${r ? "background:#fde2e2;color:#c62828" : ""}">${esc(t)}</span>`).join("")}</div>` : ""}</button>`; }).join("");
    return;
  }
  const p = d.patients.find(x => x.id === decodeURIComponent(id)); if (!p) return go("jadwalok");
  const st = okStatus(d, p), labs = p.labs || {}, lk = Object.keys(labs), a = okAsa(p);
  const sec = (t, v, k) => v ? `<h4 style="margin:14px 0 4px">${t}</h4>${okUl(okPts(v, k))}` : "";
  const vit = [p.td ? "TD " + p.td : "", p.nadi ? "N " + p.nadi : "", p.rr ? "RR " + p.rr : "", p.suhu ? "S " + p.suhu : "", p.spo2 ? "SpO₂ " + p.spo2 : ""].filter(Boolean);
  const kinds = [["radio", "Radiologi"], ["ekg", "EKG"], ["echo", "Echo"], ["lain", "Foto lain"]];
  el.innerHTML = `<div class="card"><h3 style="margin:0">${esc(p.name)}</h3><div class="small muted">${esc([p.age, p.bb ? "BB " + p.bb : "", p.ruangan, p.jamOp ? "🕗 " + p.jamOp : ""].filter(Boolean).join(" · "))}</div>
    ${st ? `<div class="small bad" style="margin-top:6px">${st.type === "batal" ? "⛔ BATAL" : "⏸ DITUNDA"}${st.text ? " – " + esc(st.text) : ""}</div>` : ""}
    <div style="margin-top:8px">${p.asa ? `<span class="bdg ${a >= 3 ? "red" : a === 2 ? "amber" : "green"}" style="font-size:14px">PS ASA ${esc(p.asa)}</span>` : ""}</div>
    <div class="small" style="margin-top:6px">${p.alergi && String(p.alergi).toLowerCase() !== "tidak ada" ? `<b class="bad">🚫 Alergi: ${esc(p.alergi)}</b>` : `<span class="muted">Alergi: ${p.alergi ? "tidak ada" : "tidak tertulis"}</span>`}</div>
    ${(p._flags || []).length ? `<div class="pchips">${p._flags.map(([t, r]) => `<span class="pchip" style="${r ? "background:#fde2e2;color:#c62828" : ""}">${esc(t)}</span>`).join("")}</div>` : ""}</div>
    ${p.rencanaAnestesi ? `<div class="card" style="border-left:4px solid var(--p)"><b>📋 Rencana anestesi</b>${okUl(okPts(p.rencanaAnestesi, true))}</div>` : ""}
    <div class="card">${sec("Diagnosis", p.diagnosis) + sec("Rencana operasi", p.rencana) + sec("DPJP / operator", p.dpjp) + sec("Komorbid", p.komorbid, true)}
    ${vit.length ? `<h4 style="margin:14px 0 4px">Tanda vital</h4><div>${esc(vit.join(" · "))}</div>` : ""}
    ${lk.length ? `<h4 style="margin:14px 0 4px">Lab${p.labDate ? " · " + esc(p.labDate) : ""}</h4><div class="oklab">${lk.map(k => `<div><b>${esc(k)}</b>${esc(labs[k])}</div>`).join("")}</div>` : ""}
    ${sec("Riwayat penyakit dahulu", p.rpd, true) + sec("Advice TS", p.advice) + sec("Radiologi", p.radiologi) + sec("Echo", p.echo)}</div>
    ${kinds.map(([k, l]) => { const f = (p.images || []).filter(r => r.startsWith(k + "|")).map(r => r.slice(r.indexOf("|") + 1)); return f.length ? `<div class="card"><b>${l} (${f.length})</b> <span class="small muted">· ketuk untuk memperbesar</span><div class="okth">${f.map(n => `<img data-n="${esc(n)}" alt="" onclick="okZoom(this)">`).join("")}</div></div>` : ""; }).join("")}
    <p class="small muted center">🔒 Hanya untuk belajar. Jangan difoto atau disebarkan.</p>`;
  const k = await okKunci();
  for (const img of el.querySelectorAll(".okth img")) {
    try { const b = await okGet(k, encodeURIComponent(OK.iso || hariIni()) + "/img/" + encodeURIComponent(img.dataset.n)); if (!b || !img.isConnected) continue; const u = URL.createObjectURL(new Blob([await okBuka(k, b)], { type: "image/jpeg" })); OK.urls.push(u); img.src = u; } catch (e) {}
  }
};
function okZoom(img) { if (!img.src) return; modal(`<img src="${img.src}" style="width:100%;border-radius:10px;touch-action:pinch-zoom"><button class="btn ghost" onclick="closeModal()">Tutup</button>`); }

// ---------- pengelola: hubungkan kode tim PREOP (sekali) ----------
ROUTES.preopkode = async () => {
  if (S.role !== "dpk") return go("home");
  shell("📅 Jadwal OK ke Koas", `<div id="pkw">${SK(2)}</div>`);
  let c = {}; try { c = await api("cekKodePreop", {}); } catch (e) { c = { err: e.message }; }
  const el = $("#pkw"); if (!el) return;
  if (!c.boleh) { el.innerHTML = kosong("Khusus pengelola", c.err || "Fitur ini hanya untuk pengelola aplikasi.", "kosong"); return; }
  el.innerHTML = `<div class="card"><b>Status: ${c.ada ? "✅ Terhubung ke PREOP" : "⏳ Belum terhubung"}</b><p class="small muted" style="margin:6px 0">Tempel <b>kode tim PREOP</b> sekali saja. Server memakainya untuk membuat kunci baca bulanan yang hanya diberikan ke koas gelombang aktif. Kode tim tidak pernah dikirim ke HP koas.</p>
    <textarea id="pkk" rows="3" placeholder="PREOP-XXXX-XXXX-…"></textarea><button class="btn" onclick="simpanKodePreop()">💾 Simpan kode tim</button>${c.ada ? `<button class="btn ghost" onclick="simpanKodePreop(true)">Putuskan</button>` : ""}</div>
    <div class="card small">Cara pakai: di aplikasi PREOP (akun dokter) → Akun & pengaturan → <b>📤 Jadwal ke koas: Nyala</b> pada hari jaga. Koas langsung melihat kartu "📅 Jadwal OK" di beranda. Jadwal <b>besok</b> yang sudah dibagikan malam sebelumnya juga tampil (berlabel "besok").</div>`;
};
function okNormKode(s) {
  if (!s) return ""; const m = s.toUpperCase().replace(/\s+/g, "").match(/PREOP(?:-[A-Z0-9]{4}){6}/); if (m) return m[0];
  const k = s.toLowerCase().match(/kode tim[^\n]*\n\s*\n?([^\n]+)/); let raw = s;
  if (k && s.length > 60) { const i = s.toLowerCase().indexOf(k[1]); raw = s.substr(i, k[1].length); }
  const c = raw.toUpperCase().replace(/[^A-Z0-9]/g, ""); return c.length >= 10 ? c : "";
}
async function simpanKodePreop(putus) {
  const kode = putus ? "" : okNormKode($("#pkk").value);
  if (!putus && !kode) return toast("Kode tim tidak dikenali", true);
  await run(() => api("setKodePreop", { kode })); toast(putus ? "Diputuskan" : "Tersimpan ✓"); render();
}

// ================= v1.49: ARENA PENATA vs KOAS (lintas aplikasi, Firebase PREOP · tim/{id}/kuis/arena) =================
const ARENA = { sec: 30, exp: 3, keyC: {}, busy: false, BZ: null };
const ARENA_TOPIK = /airway|jalan napas|dosis|henti jantung|syok|kegawatan|pediatri|spinal|obstetri|pulih|survey & trauma/i;
function arNow() { const d = new Date(), p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; }
function arB64e(u8) { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
async function arHex(s) { const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))); return [...h].map(x => x.toString(16).padStart(2, "0")).join(""); }
async function arMyId() { let id = store.get("arId_" + S.nim); if (!id) { id = "k" + (await arHex(String(S.nim))).slice(0, 16); store.set("arId_" + S.nim, id); } return id; }
async function arKey(k) { if (!ARENA.keyC[k.k]) ARENA.keyC[k.k] = await crypto.subtle.importKey("raw", okB64d(k.k), "AES-GCM", false, ["encrypt", "decrypt"]); return ARENA.keyC[k.k]; }
function arBase(k) { return `https://firestore.googleapis.com/v1/projects/${PREOP_FB.project}/databases/(default)/documents/tim/${k.tim}/kuis/arena`; }
async function arReq(k, method, path, body, q) {
  const r = await fetch(arBase(k) + path + "?key=" + PREOP_FB.apiKey + (q || ""), { method, headers: Object.assign({ Authorization: "Bearer " + await okToken() }, body ? { "Content-Type": "application/json" } : {}), body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
  if (r.status === 404) return null; if (!r.ok) throw new Error("Arena: " + r.status); return r.json();
}
function arFields(o) { const f = {}; for (const x in o) f[x] = { stringValue: String(o[x]) }; return { fields: f }; }
async function arPack(k, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await arKey(k), new TextEncoder().encode(JSON.stringify(o)))), out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return { m: k.bulan, d: arB64e(out) }; }
async function arOpen(k, b64) { const a = okB64d(b64); return JSON.parse(new TextDecoder().decode(new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: a.subarray(0, 12) }, await arKey(k), a.subarray(12))))); }
async function arRows(k, coll) {
  const out = []; let page = "";
  do {
    const j = await arReq(k, "GET", coll, null, "&pageSize=300&mask.fieldPaths=m&mask.fieldPaths=d" + (page ? "&pageToken=" + encodeURIComponent(page) : "")); if (!j) break;
    for (const doc of j.documents || []) { const f = doc.fields || {}, m = f.m && f.m.stringValue, d = f.d && f.d.stringValue; if (!m || !d || m !== k.bulan) continue; try { out.push(await arOpen(k, d)); } catch (e) {} }
    page = j.nextPageToken || "";
  } while (page);
  return out;
}
async function arSiap() { if (S.role !== "koas") return null; try { const k = await okKunci(); return k && k.ada && k.tim && k.bulan ? k : null; } catch (e) { return null; } }
function arWinner(o) { const A = o.ra, B = o.rb; if (!A || !B) return null; if (B.partial && Date.now() - new Date(B.st || o.at).getTime() < 3600e3) return null; if (A.s !== B.s) return A.s > B.s ? "a" : "b"; if (A.ms !== B.ms) return A.ms < B.ms ? "a" : "b"; return "seri"; }
function arExpired(o) { return !o.rb && Date.now() - new Date(o.at).getTime() > ARENA.exp * 864e5; }
async function arHello(k) {
  if (store.get("arHi_" + S.nim) === hariIni()) return;
  const d = dcGet("dashboardKoas", {}); let lv = 1; try { if (d) lv = hitungXP(d).lv; } catch (e) {}
  try { await arReq(k, "PATCH", "", arFields({ x: "1" })); await arReq(k, "PATCH", "/u/" + encodeURIComponent(await arMyId()), arFields(await arPack(k, { id: await arMyId(), n: S.nama, r: "koas", lv, at: arNow() }))); store.set("arHi_" + S.nim, hariIni()); } catch (e) {}
}
async function arChanged(k) {
  try { const j = await arReq(k, "GET", "/s/x"); const t = j && j.fields && j.fields.t ? j.fields.t.stringValue : "";
    if (t && t === store.get("arS_" + S.nim) && Date.now() - (store.get("arAt_" + S.nim) || 0) < 30 * 60000) return false; store.set("arS_" + S.nim, t); return true; } catch (e) { return true; }
}
async function arList(k) {
  const me = await arMyId(), mine = [], sc = { p: 0, k: 0 }, mon = k.bulan;
  for (const o of await arRows(k, "/d")) {
    if (!o || !o.a || !o.b) continue;
    if (String(o.at).slice(0, 7) === mon) { const w = arWinner(o); if (w === "a" || w === "b") { if (o[w].r === "koas") sc.k++; else sc.p++; } }
    if (o.a.uid === me || o.b.uid === me) mine.push(o);
  }
  mine.sort((a, b) => (a.at < b.at ? 1 : -1));
  store.set("arenas_" + S.nim, mine); store.set("arScore_" + S.nim, sc); store.set("arAt_" + S.nim, Date.now());
  return mine;
}
async function arRefresh(force) { const k = await arSiap(); if (!k) return store.get("arenas_" + S.nim, []); const ch = await arChanged(k); if (!force && !ch) return store.get("arenas_" + S.nim, []); return arList(k); }
async function arSave(k, o) {
  await arReq(k, "PATCH", "", arFields({ x: "1" }));
  await arReq(k, "PATCH", "/d/" + encodeURIComponent(o.id), arFields(await arPack(k, o)));
  const t = Date.now() + "-" + Math.random().toString(16).slice(2, 6); store.set("arS_" + S.nim, t);
  try { await arReq(k, "PATCH", "/s/x", arFields({ t })); } catch (e) {}
  const l = store.get("arenas_" + S.nim, []).filter(x => x.id !== o.id); l.unshift(o); store.set("arenas_" + S.nim, l);
}
function arHasilSaya(o, me) { const w = arWinner(o); if (!w) return null; if (w === "seri") return "seri"; return o[w].uid === me ? "menang" : "kalah"; }
function arKlaim(list, me) {
  const K = store.get("arKlaim_" + S.nim, {}), msgs = [];
  for (const o of list) { if (K[o.id]) continue; const h = arHasilSaya(o, me); if (!h) continue;
    K[o.id] = h; const lawan = o.a.uid === me ? o.b : o.a; msgs.push(`Battle vs penata ${lawan.n}: kamu ${h === "menang" ? "MENANG" : h === "seri" ? "SERI" : "kalah"} (+${5 + (h === "menang" ? 25 : 0)} XP)`); }
  if (msgs.length) store.set("arKlaim_" + S.nim, K);
  return msgs;
}
function arenaXP() { const K = store.get("arKlaim_" + S.nim, {}), v = Object.values(K); return v.length * 5 + v.filter(h => h === "menang").length * 25; }
function arMasuk(list, me) { return list.filter(o => o.b.uid === me && o.ra && !o.rb && !arExpired(o)); }
async function arenaPoll(force) {
  if (ARENA.busy || S.role !== "koas" || document.hidden) return;
  ARENA.busy = true;
  try {
    const k = await arSiap(); if (!k) return; arHello(k);
    const list = await arRefresh(force), me = await arMyId(), seen = new Set(store.get("arSeen_" + S.nim, [])), msgs = [];
    for (const o of arMasuk(list, me)) if (!seen.has(o.id)) { seen.add(o.id); msgs.push(`🤺 Penata ${o.a.n} menantangmu battle!`); }
    store.set("arSeen_" + S.nim, [...seen].slice(-200));
    msgs.push(...arKlaim(list, me));
    if (msgs.length) {
      if (NATIVE) { try { NATIVE.notify("Arena Penata vs Koas", msgs.join("\n")); } catch (e) {} }
      else if ("Notification" in window && Notification.permission === "granted") navigator.serviceWorker?.ready.then(r => r.showNotification("Arena Penata vs Koas", { body: msgs.join("\n"), icon: "icon-192.png", tag: "arena" })).catch(() => {});
      toast(msgs[0]); try { syncXP(); } catch (e) {}
    }
    arBadge(list, me);
    if ($("#arw")) arDraw();
  } catch (e) {} finally { ARENA.busy = false; }
}
function arBadge(list, me) {
  const n = arMasuk(list, me).length, bb = $("#btBadge"); if (!bb) return;
  const lama = +(bb.dataset.koas || 0) || 0, tot = lama + n; bb.dataset.arena = n; bb.textContent = tot || ""; bb.style.display = tot ? "" : "none";
}
setInterval(() => { if (S && S.role === "koas") arenaPoll(false); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden && S && S.role === "koas") setTimeout(() => arenaPoll(false), 1500); });

// ---------- tampilan di menu Battle ----------
async function arDraw() {
  const el = $("#arw"); if (!el) return;
  const k = await arSiap();
  if (!k) { el.innerHTML = `<div class="card small muted">🧑‍⚕️ Arena Penata aktif untuk koas gelombang aktif setelah dokter menghubungkan PREOP.</div>`; return; }
  const me = await arMyId(), list = store.get("arenas_" + S.nim, []), sc = store.get("arScore_" + S.nim, { p: 0, k: 0 });
  const masuk = arMasuk(list, me), tunggu = list.filter(o => o.a.uid === me && o.ra && !o.rb && !arExpired(o)), main = list.filter(o => o.b.uid === me && o.rb && o.rb.partial && !arWinner(o));
  const selesai = list.filter(o => arWinner(o)), hangus = list.filter(o => arExpired(o)).slice(0, 5);
  const lawan = o => (o.a.uid === me ? o.b : o.a);
  el.innerHTML = `<div class="card arhd"><div class="lbh"><b>🧑‍⚕️ Arena Penata vs Koas</b><span class="small muted">${new Date().toLocaleDateString("id-ID", { month: "long" })}</span></div>
    <div class="arbg"><div class="arsc"><div><small>Koas</small><b>${sc.k}</b></div><span>VS</span><div><small>Penata</small><b>${sc.p}</b></div></div></div>
    <p class="small muted" style="margin:6px 0 8px">5 soal sama · ${ARENA.sec} detik per soal · benar terbanyak menang, seri → tercepat · tantangan hangus 3 hari.</p>
    <button class="btn" onclick="arPilih()">🤺 Tantang penata</button></div>
    ${masuk.length ? `<div class="sec">🔥 Tantangan dari penata</div>${masuk.map(o => `<div class="card brow in">${avatar(o.a.n, 38, o.a.uid)}<div><b>${esc(o.a.n)}</b><span class="small muted">penata · menantangmu</span></div><button class="btn sm" onclick="arMain('${o.id}','b')">Terima</button></div>`).join("")}` : ""}
    ${main.length ? `<div class="sec">Sedang dimainkan</div>${main.map(o => `<div class="card brow">${avatar(lawan(o).n, 38, lawan(o).uid)}<div><b>vs ${esc(lawan(o).n)}</b><span class="small muted">dianggap kalah bila tidak diselesaikan</span></div></div>`).join("")}` : ""}
    ${tunggu.length ? `<div class="sec">Menunggu penata</div>${tunggu.map(o => `<div class="card brow">${avatar(o.b.n, 38, o.b.uid)}<div><b>vs ${esc(o.b.n)}</b><span class="small muted">skormu ${o.ra.s}/5 · hangus 3 hari</span></div><span class="bdg amber">menunggu</span></div>`).join("")}` : ""}
    ${selesai.length ? `<div class="sec">Riwayat arena</div>${selesai.slice(0, 10).map(o => { const h = arHasilSaya(o, me), saya = o.a.uid === me ? o.ra : o.rb, dia = o.a.uid === me ? o.rb : o.ra;
      return `<div class="card brow">${avatar(lawan(o).n, 38, lawan(o).uid)}<div><b>vs ${esc(lawan(o).n)}</b><span class="small muted">${saya.s}–${dia.s} · ${(saya.ms / 1000).toFixed(1)} vs ${(Math.min(dia.ms, 999999) / 1000).toFixed(1)} detik</span></div><span class="bdg ${h === "menang" ? "green" : h === "kalah" ? "red" : "gray"}">${h}</span></div>`; }).join("")}` : ""}
    ${hangus.length ? `<p class="small muted">${hangus.length} tantangan hangus (tidak dijawab 3 hari).</p>` : ""}`;
}
async function arPilih() {
  const k = await arSiap(); if (!k) return toast("Arena belum aktif", true);
  let ps = []; try { const old = Date.now() - 21 * 864e5; ps = (await run(() => arRows(k, "/u"))).filter(o => o.r === "penata" && o.n && new Date(o.at).getTime() > old).sort((a, b) => a.n.localeCompare(b.n)); } catch (e) { return; }
  if (!ps.length) return modal(`<h3>🤺 Tantang penata</h3><p class="small muted">Belum ada penata yang aktif dalam 21 hari terakhir.</p><button class="btn ghost" onclick="closeModal()">Tutup</button>`);
  CACHE.arPenata = ps;
  modal(`<h3>🤺 Tantang penata</h3><p class="small muted" style="margin-top:-4px">Soal dari topik yang sama-sama dipelajari: jalan napas, obat, RJP, syok, kegawatan, pediatri.</p><div class="lawan">${ps.map((p, i) => `<button class="row" onclick="arTantang(${i})">${avatar(p.n, 36, p.id)}<div><b>${esc(p.n)}</b><span class="small muted">Penata · Level ${p.lv || 1}</span></div></button>`).join("")}</div><button class="btn ghost" onclick="closeModal()">Batal</button>`);
}
function arSoal() {
  const acak = a => a.slice().sort(() => Math.random() - .5), n = bankN(hariIni());
  const pool = acak(SOAL.slice(0, n).map((s, i) => i).filter(i => ARENA_TOPIK.test(SOAL[i].k || ""))).slice(0, 5);
  return pool.map(i => { const s = SOAL[i], ord = acak([0, 1, 2, 3]); return { q: s.q, o: ord.map(j => s.o[j]), a: ord.indexOf(s.a), e: s.p || "", t: s.k || "" }; });
}
async function arTantang(i) {
  const p = (CACHE.arPenata || [])[i]; if (!p) return; closeModal();
  const id = [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, "0")).join("");
  const o = { ar: 1, id, at: arNow(), sec: ARENA.sec, a: { uid: await arMyId(), n: S.nama, r: "koas" }, b: { uid: p.id, n: p.n, r: "penata" }, q: arSoal() };
  arMulai(o, "a");
}
async function arMain(id, side) {
  const o = store.get("arenas_" + S.nim, []).find(x => x.id === id); if (!o) return toast("Battle tidak ditemukan", true);
  if (side === "b") { const k = await arSiap(); if (!k) return; o.rb = { s: 0, ms: 999999, k: [], partial: 1, st: arNow() }; try { await run(() => arSave(k, o)); } catch (e) { return; } }
  arMulai(o, side);
}
function arMulai(o, side) {
  const lawan = side === "a" ? o.b : o.a;
  ARENA.BZ = { o, side, i: 0, benar: 0, ms: 0, k: [], timer: null, t0: 0 };
  shell("🤺 Arena Penata", `<div id="arz"><div class="card center bstart"><div class="bimg"><img src="battle.webp" alt=""></div><div class="vsrow">${avatar(S.nama, 50, S.nim)}<span class="vs">VS</span>${avatar(lawan.n, 50, lawan.uid)}</div><h3>vs ${esc(lawan.n)} <small class="muted">(penata)</small></h3>
    <p class="small muted">5 soal · ${o.sec || ARENA.sec} detik per soal · keluar aplikasi = soal gugur. ${side === "b" ? "Keluar di tengah = kalah." : "Tidak bisa diulang."}</p><button class="btn" onclick="arSoalTampil()">Mulai! 🤺</button></div></div>`);
}
function arSoalTampil() {
  const Z = ARENA.BZ; if (!Z) return; const s = Z.o.q[Z.i], sec = Z.o.sec || ARENA.sec;
  $("#arz").innerHTML = `<div class="prog"><div style="width:${Z.i * 20}%"></div></div><div class="kzt"><span class="small muted">🤺 Soal ${Z.i + 1} dari 5</span><b id="arw2">${sec}</b></div><div class="ktb"><div id="arb"></div></div>
    <div class="card"><div class="kq">${esc(s.q)}</div>${s.o.map((o, j) => `<button class="opt" onclick="arJawab(${j})"><b>${"ABCD"[j]}</b> ${esc(o)}</button>`).join("")}</div>`;
  Z.t0 = Date.now(); const akhir = Z.t0 + sec * 1000, idx = Z.i; clearInterval(Z.timer);
  Z.timer = setInterval(() => {
    if (!ARENA.BZ || ARENA.BZ.i !== idx || !$("#arw2")) return clearInterval(Z.timer);
    const sisa = Math.max(0, (akhir - Date.now()) / 1000); $("#arw2").textContent = Math.ceil(sisa); $("#arw2").className = sisa <= 5 ? "hot" : ""; $("#arb").style.width = (sisa / sec * 100) + "%";
    if (sisa <= 0) { toast("⏱️ Waktu habis"); arJawab(-1); }
  }, 200);
}
function arJawab(j) {
  const Z = ARENA.BZ; if (!Z || Z.k[Z.i] !== undefined || Z.i >= 5) return;
  clearInterval(Z.timer); const sec = Z.o.sec || ARENA.sec;
  Z.ms += j === -1 ? sec * 1000 : Math.min(sec * 1000, Date.now() - Z.t0); Z.k[Z.i] = j; if (j === Z.o.q[Z.i].a) Z.benar++;
  Z.i++; Z.i < 5 ? arSoalTampil() : arSelesai();
}
document.addEventListener("visibilitychange", () => { const Z = ARENA.BZ; if (document.hidden && Z && Z.timer && Z.i < 5 && $("#arw2")) { arJawab(-1); setTimeout(() => toast("🚫 Keluar aplikasi — soal tadi gugur", true), 300); } });
async function arSelesai() {
  const Z = ARENA.BZ, o = Z.o, me = await arMyId(), hasil = { s: Z.benar, ms: Z.ms, k: Z.k };
  if (Z.side === "a") o.ra = hasil; else o.rb = hasil;
  const k = await arSiap(); if (!k) return toast("Arena belum aktif", true);
  try { await run(() => arSave(k, o)); } catch (e) { return; }
  const bahas = o.q.map((s, i) => `<div class="card rv ${Z.k[i] === s.a ? "ok" : "no"}"><div class="kq">${esc(s.q)}</div><div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div>${s.e ? `<div class="kexp ok" style="margin-top:6px">${esc(s.e)}</div>` : ""}</div>`).join("");
  let head;
  if (Z.side === "b") {
    const h = arHasilSaya(o, me), lawan = o.a; arKlaim([o], me); try { syncXP(); } catch (e) {}
    head = `<div class="card center bres ${h}">${h === "seri" ? `<div style="font-size:54px">🤝</div>` : `<img class="resimg" src="${h}.webp" alt="">`}<h3>${h === "menang" ? "Kamu MENANG atas penata!" : h === "kalah" ? "Penata menang kali ini…" : "Seri!"}</h3><p><b>${Z.benar}/5</b> vs ${o.ra.s}/5 · ${(Z.ms / 1000).toFixed(1)} vs ${(o.ra.ms / 1000).toFixed(1)} detik</p><p class="small muted">vs ${esc(lawan.n)} · +${5 + (h === "menang" ? 25 : 0)} XP</p></div>`;
    if (h === "menang") setTimeout(konfeti, 300);
  } else head = `<div class="card center"><div style="font-size:48px">⏳</div><h3>Skormu ${Z.benar}/5</h3><p class="small muted">Tantangan terkirim ke penata ${esc(o.b.n)}. Kamu dapat notifikasi saat dia selesai (hangus bila tidak dijawab 3 hari).</p></div>`;
  ARENA.BZ = null;
  $("#arz").innerHTML = head + `<div class="sec">📖 Pembahasan</div>${bahas}<button class="btn ghost" onclick="goReplace('battle')">Kembali ke Battle</button>`;
}
