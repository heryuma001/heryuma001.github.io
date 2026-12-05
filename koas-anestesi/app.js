// =====================================================================
// APLIKASI — Koas Anestesi RSUD H. Moh. Ruslan
// =====================================================================
// Isi dengan URL Web App Apps Script. Kosong = MODE DEMO (data di HP saja).
const API_URL = "https://script.google.com/macros/s/AKfycbzKXKY9srVuE1F2QyHIp6M_HjMivStTepM-SwJfUpWvqtSu8lMQ1mqPvd7H1BcQkRNf/exec";
// Naikkan APP_VERSION + isi version.json setiap ada pembaruan → pengguna dapat notifikasi "Perbarui".
const APP_VERSION = "1.12.1";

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
  { id: "JR", nama: "Journal Reading", bagi: "Journal Reading", warna: "#3b82f6", ic: "📰" },
  { id: "CR", nama: "Case Review", bagi: "Case Review", warna: "#8b5cf6", ic: "🩺" },
  { id: "Penyuluhan", nama: "Penyuluhan", bagi: "Penyuluhan", warna: "#10b981", ic: "📣" },
];
// Kelompok penyuluhan: koas dalam satu baris pembagian Penyuluhan berbagi file & nilai
let GRUP = {};
const splitNims = s => String(s ?? "").split(/[,;]+/).map(x => x.trim()).filter(Boolean);
function setGrup(pembagian) {
  GRUP = {};
  (pembagian || []).filter(x => x.jenis === "Penyuluhan").forEach(x => {
    const list = splitNims(x.nim).map(normNim);
    list.forEach(n => { GRUP[n] = [...new Set([...(GRUP[n] || []), ...list])]; });
  });
}
function satuKelompok(a, b) { return (GRUP[normNim(a)] || []).includes(normNim(b)); }
const JENIS_BAGI = ["Materi", "Journal Reading", "Case Review", "Penyuluhan"];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
let S = store.get("sesi", null); // sesi login
const NATIVE = window.Android; // tersedia bila dibuka dari APK Android
let CACHE = {};

// ---------------- API ----------------
async function api(action, payload = {}) {
  const body = Object.assign({ action }, payload);
  if (S) { if (S.token) body.token = S.token; if (S.role === "koas") { body.nim ??= S.nim; body.gelombangId ??= S.gelombangId; } }
  let data;
  if (!API_URL) data = await MOCK.call(body);
  else {
    const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) });
    const j = await res.json();
    if (!j.ok) throw new Error(j.error);
    data = j.data;
  }
  if (data && Array.isArray(data.pembagian)) setGrup(data.pembagian);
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
      Koas: [], Pembagian: [], Tugas: [], Notif: [], Kuis: [], Pengumuman: [], Presentasi: [],
      Materi: [{ id: uid(), judul: "Contoh: Dasar-dasar Anestesi (link Drive)", kategori: "Materi", url: "https://drive.google.com", gelombangId: "semua" }] };
    store.set("demodb", d); return d;
  }
  const save = d => store.set("demodb", d);
  const staff = b => { if (!b.token) throw new Error("Sesi staf tidak valid"); };
  const A = {
    listGelombang: () => db().Gelombang.filter(g => g.aktif),
    listKoasPublik: b => db().Koas.filter(x => x.gelombangId === b.gelombangId).map(x => ({ nama: x.nama, nim: String(x.nim) })).sort((p, q) => p.nama.localeCompare(q.nama)),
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
    dashboardKoas: b => { const d = db(); setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); return { server: 7, lb: A.leaderboard(b), presentasi: (d.Presentasi || []).filter(x => x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (x.kat === "Penyuluhan" && satuKelompok(b.nim, x.nim)))), pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === b.gelombangId).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.nim === b.nim && x.gelombangId === b.gelombangId), pembagian: d.Pembagian.filter(x => x.gelombangId === b.gelombangId), tugas: d.Tugas.filter(x => x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (x.jenis.startsWith("Penyuluhan") && satuKelompok(b.nim, x.nim)))), materi: d.Materi }; },
    upload: b => {
      const d = db(); const k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId);
      setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId));
      const versi = d.Tugas.filter(x => x.jenis === b.jenis && x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (b.jenis.startsWith("Penyuluhan") && satuKelompok(b.nim, x.nim)))).length + 1;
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
    dashboardStaff: b => { staff(b); const d = db(), g = b.gelombangId; return { server: 7, lb: A.leaderboard(b), presentasi: (d.Presentasi || []).filter(x => x.gelombangId === g), pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === g).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.gelombangId === g), koas: d.Koas.filter(x => x.gelombangId === g), tugas: d.Tugas.filter(x => x.gelombangId === g), pembagian: d.Pembagian.filter(x => x.gelombangId === g), materi: d.Materi, notif: d.Notif.filter(x => x.gelombangId === g).slice(-50).reverse() }; },
    savePembagian: b => { const d = db(); d.Pembagian = d.Pembagian.filter(x => x.gelombangId !== b.gelombangId).concat(b.rows.map(r => Object.assign({ id: uid(), gelombangId: b.gelombangId }, r))); save(d); return true; },
    setTugas: b => { if (!String(b.token).startsWith("demo-dpk")) throw new Error("Khusus dokter pembimbing"); const d = db(); const t = d.Tugas.find(x => x.id === b.id); ["status", "koreksi", "nilai"].forEach(k => { if (b[k] !== undefined) t[k] = b[k]; }); save(d); return true; },
    addMateri: b => { staff(b); const d = db(); const m = { id: uid(), judul: b.judul, kategori: b.kategori, url: b.url, gelombangId: "semua" }; d.Materi.push(m); save(d); return m; },
    delMateri: b => { staff(b); const d = db(); d.Materi = d.Materi.filter(x => x.id !== b.id); save(d); return true; },
    addPengumuman: b => { staff(b); const d = db(); d.Pengumuman = d.Pengumuman || []; const p = { id: uid(), gelombangId: b.gelombangId, isi: b.isi, oleh: b.token.includes("dpk") ? (S.nama || "DPK") : "Admin", waktu: new Date().toISOString() }; d.Pengumuman.push(p); save(d); return p; },
    delPengumuman: b => { staff(b); const d = db(); d.Pengumuman = (d.Pengumuman || []).filter(x => x.id !== b.id); save(d); return true; },
    submitKuis: b => {
      const d = db(); d.Kuis = d.Kuis || []; const tgl = hariIni();
      if (d.Kuis.some(x => x.nim === b.nim && x.gelombangId === b.gelombangId && x.tanggal === tgl)) throw new Error("Kuis hari ini sudah kamu kerjakan");
      const k = d.Koas.find(x => x.nim === b.nim && x.gelombangId === b.gelombangId);
      d.Kuis.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, tanggal: tgl, skor: b.benar * 10, benar: b.benar, total: b.total, detik: b.detik, detail: b.detail || "" });
      save(d); return A.leaderboard(b);
    },
    leaderboard: b => {
      const d = db(), tgl = hariIni(), all = (d.Kuis || []).filter(x => x.gelombangId === b.gelombangId);
      const harian = all.filter(x => x.tanggal === tgl).map(x => ({ nim: x.nim, nama: x.nama, skor: x.skor, detik: x.detik })).sort((p, q) => q.skor - p.skor || p.detik - q.detik);
      const tot = {}; all.forEach(x => { const t = tot[x.nim] = tot[x.nim] || { nim: x.nim, nama: x.nama, skor: 0, hari: 0, detik: 0 }; t.skor += x.skor; t.hari++; t.detik += x.detik; });
      return { tanggal: tgl, harian, total: Object.values(tot).sort((p, q) => q.skor - p.skor || p.detik - q.detik), sudah: harian.some(x => x.nim === b.nim) };
    },
    ajukanPresentasi: b => { const d = db(); d.Presentasi = d.Presentasi || []; setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); const mil = x => x.gelombangId === b.gelombangId && x.kat === b.kat && (sameNim(x.nim, b.nim) || (b.kat === "Penyuluhan" && satuKelompok(b.nim, x.nim))); if (d.Presentasi.some(mil)) return true; const k = d.Koas.find(x => sameNim(x.nim, b.nim)); d.Presentasi.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: k.nama, kat: b.kat, status: "Diajukan", waktu: new Date().toISOString(), oleh: "" }); d.Notif.push({ id: uid(), waktu: new Date().toISOString(), gelombangId: b.gelombangId, pesan: `${k.nama} mengajukan presentasi ${b.kat}`, dibaca: false }); save(d); return true; },
    batalAjukan: b => { const d = db(); d.Presentasi = (d.Presentasi || []).filter(x => !(x.gelombangId === b.gelombangId && x.kat === b.kat && x.status === "Diajukan" && (sameNim(x.nim, b.nim) || (b.kat === "Penyuluhan" && satuKelompok(b.nim, x.nim))))); save(d); return true; },
    setPresentasi: b => { if (!String(b.token).startsWith("demo-dpk")) throw new Error("Khusus dokter pembimbing"); const d = db(); d.Presentasi = d.Presentasi || []; setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); const mil = x => x.gelombangId === b.gelombangId && x.kat === b.kat && (sameNim(x.nim, b.nim) || (b.kat === "Penyuluhan" && satuKelompok(b.nim, x.nim))); if (b.status === "Batal") d.Presentasi = d.Presentasi.filter(x => !mil(x)); else { const a = d.Presentasi.filter(mil); if (a.length) a.forEach(x => Object.assign(x, { status: "Selesai", waktu: new Date().toISOString(), oleh: S.nama })); else d.Presentasi.push({ id: uid(), gelombangId: b.gelombangId, nim: b.nim, nama: (d.Koas.find(x => sameNim(x.nim, b.nim)) || {}).nama, kat: b.kat, status: "Selesai", waktu: new Date().toISOString(), oleh: S.nama }); } save(d); return true; },
    readNotif: b => { const d = db(); d.Notif.forEach(n => { if (n.gelombangId === b.gelombangId) n.dibaca = true; }); save(d); return true; },
  };
  return { call: async b => { await new Promise(r => setTimeout(r, 150)); if (!A[b.action]) throw new Error("Aksi tidak dikenal"); return JSON.parse(JSON.stringify(A[b.action](b))); } };
})();

// ---------------- UTIL ----------------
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
function latest(tugas, nim, jenis) { return tugas.filter(t => t.jenis === jenis && (sameNim(t.nim, nim) || (jenis.startsWith("Penyuluhan") && satuKelompok(nim, t.nim)))).sort((a, b) => b.versi - a.versi)[0]; }
// Syarat ujian lisan akhir: tiap tugas yang dibagikan ke koas → makalah ACC + slide terupload
// pres = daftar presentasi (undefined bila server lama → syarat presentasi diabaikan)
function presOf(pres, nim, kat) { return (pres || []).filter(p => p.kat === kat && (sameNim(p.nim, nim) || (kat === "Penyuluhan" && satuKelompok(nim, p.nim)))).sort((a, b) => (b.status === "Selesai") - (a.status === "Selesai"))[0]; }
function syaratUjian(tugas, pembagian, nim, pres) {
  const ikut = KATEGORI.filter(k => (pembagian || []).some(x => x.jenis === k.bagi && splitNims(x.nim).some(n => sameNim(n, nim))));
  const wajib = ikut.length ? ikut : KATEGORI;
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
  const map = { Terupload: jenis && !JENIS.find(j => j.id === jenis)?.koreksi ? ["green", "Terupload"] : ["amber", "Menunggu koreksi"], Revisi: ["red", "Revisi"], ACC: ["green", "ACC"] };
  const [c, l] = map[t.status] || ["gray", t.status];
  return `<span class="bdg ${c}">${l}</span>`;
}
function modal(html) { $("#modal-body").innerHTML = html; $("#modal").classList.add("open"); }
function closeModal() { $("#modal").classList.remove("open"); }
function ask(msg) { return new Promise(res => { modal(`<p style="font-size:16px">${esc(msg)}</p><div class="two"><button class="btn ghost" id="an">Batal</button><button class="btn" id="ay">Ya</button></div>`); $("#an").onclick = () => { closeModal(); res(false); }; $("#ay").onclick = () => { closeModal(); res(true); }; }); }
function b64ToBlob(b64) { const bin = atob(b64), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: "application/pdf" }); }
async function bukaFile(id, unduh) {
  const f = await run(() => api("getFile", { id }));
  if (NATIVE) { NATIVE.saveFile(f.name, f.base64, "application/pdf", !unduh); return; }
  const url = URL.createObjectURL(b64ToBlob(f.base64));
  const a = document.createElement("a"); a.href = url; if (unduh) a.download = f.name; else a.target = "_blank";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}


// ---------------- TAMPILAN: avatar, konfeti, ilustrasi, streak, lencana ----------------
const AV_W = ["#2563eb", "#7c3aed", "#db2777", "#ea580c", "#059669", "#0891b2", "#4f46e5", "#b45309", "#0d9488", "#9333ea"];
function inisial(n) { const w = String(n || "?").replace(/^(dr|drg|hj|h|i)\.?\s+/ig, "").replace(/,.*$/, "").trim().split(/\s+/); return ((w[0] || "?")[0] + (w[1] ? w[1][0] : "")).toUpperCase(); }
function avatar(n, sz = 38) { let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return `<span class="av" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${AV_W[h % AV_W.length]}">${esc(inisial(n))}</span>`; }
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
function streakKuis(kuis) {
  const set = new Set((kuis || []).map(k => String(k.tanggal).slice(0, 10)));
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
    ["🎤", "Presentasi pertama", (pres || []).some(p => p.status === "Selesai" && (sameNim(p.nim, k.nim) || (p.kat === "Penyuluhan" && satuKelompok(k.nim, p.nim))))],
    ["🃏", "Hafal 50% dosis", fc >= DOSIS.length / 2], ["🎓", "Siap ujian", sy.siap]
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
  addEventListener("touchstart", e => { if (scrollY <= 0 && !$("#modal.open") && S) { y0 = e.touches[0].clientY; dy = 0; } else y0 = null; }, { passive: true });
  addEventListener("touchmove", e => {
    if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy <= 0) return;
    el = el || Object.assign(document.body.appendChild(document.createElement("div")), { className: "ptr", textContent: "↻" });
    el.style.transform = `translate(-50%, ${Math.min(dy, 110) * .6}px) rotate(${dy * 3}deg)`; el.style.opacity = Math.min(1, dy / 80);
  }, { passive: true });
  addEventListener("touchend", () => { if (el) { if (dy > 80) { el.classList.add("spin"); dcClear(); render(); setTimeout(() => { el && el.remove(); el = null; }, 700); } else { el.remove(); el = null; } } y0 = null; });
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
function modeKoas() { const s = $("#kpil"); $("#kbaru").style.display = s && s.value ? "none" : "block"; }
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
  if (!S.dpk) L.push(["🎓", "Pilih DPK kamu", "DPK adalah penguji ujian lisan akhir", "dpk"]);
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
    el.innerHTML = sy.siap ? `<div class="next ok siapu"><img src="siap.webp" alt=""><div><small>Selamat!</small><b>Semua syarat ujian selesai 🎓</b><span>Hubungi DPK ${S.dpk ? esc(S.dpk.replace(/,.*$/, "")) : ""} untuk ujian lisan.</span></div></div>`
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
  if (S.role === "koas") {
    const g = S.gelombang;
    shell("Beranda", `<div class="welcome"><div><div class="hi">Halo, ${esc(S.nama.split(" ")[0])} 👋</div><div class="sub">${esc(g.nama)}</div>
      <div class="dpkl" onclick="go('dpk')">${S.dpk ? "🎓 DPK / penguji: " + esc(S.dpk.replace(/,.*$/, "")) : "⚠️ Pilih DPK (penguji ujian akhir) ›"}</div></div><div class="week">Minggu<b>${mingguKe(g)}</b>/5</div>${ILLU.ekg}</div>
    <div class="card tlc">${timeline(g)}</div>
    <div id="next">${SK(1)}</div>
    <div id="today" class="card today"><div class="lbh"><b>📅 Hari ini</b></div>${SK(1)}</div>
    <div id="kbcard"></div>
    <div id="pgcard"></div>
    <div id="lbcard" class="lbcard">${SK(2)}</div>
    <div id="lenc"></div>
    <div class="sec">Menu cepat</div>
    <div class="grid g4">${tile("kuis", "🏆", "Kuis Harian")}${tile("flash", "🃏", "Flashcard")}${tile("pembagian", "🗂️", "Pembagian")}${tile("ringkasan", "🧾", "Ringkasan")}</div>`, false);
    let sekali = false;
    await live("dashboardKoas", {}, async (dk, dariCache) => {
      const lb = dk.lb || await api("leaderboard").catch(() => null);
      lbCard(S.gelombangId, lb); hariIniCard(lb, dk); nextCard(dk, lb);
      const st = streakKuis(dk.kuis);
      const el = $("#lenc"); if (el) el.innerHTML = `<div class="card"><div class="lbh"><b>🏅 Pencapaian</b>${st ? `<span class="streak">🔥 ${st} hari</span>` : ""}</div>${htmlLencana(lencana(S, dk.tugas, dk.kuis, dk.presentasi, dk.pembagian), true)}<button class="lnk" onclick="go('ringkasan')">Lihat semua ›</button></div>`;
      if (!dariCache) { kabarCard(dk); }
      pgCard(dk.pengumuman);
      if (!dariCache && !sekali) { sekali = true; pengingatHarian(lb, dk); }
    });
  } else {
    let gl = dcGet("allGelombang", { gelombangId: "_" }) || [];
    const gambar = () => {
      const aktif = gl.filter(g => isTrue(g.aktif));
      if (!S.gid || !gl.some(g => g.id === S.gid)) { S.gid = aktif[0]?.id || gl[0]?.id || ""; store.set("sesi", S); }
      syncNative();
      const cur = gl.find(g => g.id === S.gid), dpk = isDpk();
      shell("Beranda", `<div class="welcome ${dpk ? "" : "adm"}"><div><div class="hi">${esc(dpk ? S.nama.replace(/,.*$/, "") : "Admin / Sekretariat")}</div><div class="sub">${dpk ? esc((S.nama.match(/,\s*(.*)$/) || [, ""])[1] || "Dokter Pembimbing Klinik") + (S.nama.includes(",") ? "<br><small style=\"opacity:.8\">Dokter Pembimbing Klinik</small>" : "") : "Pengelola stase"}</div></div>${cur ? `<div class="week">Minggu<b>${mingguKe(cur)}</b>/5</div>` : ""}${ILLU.ekg}</div>
      <div class="gsel"><span>🗓️</span><select onchange="S.gid=this.value;store.set('sesi',S);CACHE={};syncNative();render()">${gl.map(g => `<option value="${g.id}" ${g.id === S.gid ? "selected" : ""}>${esc(g.nama)}${isTrue(g.aktif) ? "" : " (arsip)"}</option>`).join("") || "<option>Belum ada gelombang — buat di menu Gelombang</option>"}</select></div>
      <div id="sstat" class="stat"><div><b>–</b>koas</div><div><b>–</b>perlu koreksi</div><div><b>–</b>siap ujian</div></div>
      <div id="aksi">${S.gid ? SK(1) : ""}</div>
      <div id="lbcard" class="lbcard">${S.gid ? SK(2) : ""}</div>
      <div class="sec">${dpk ? "Bimbingan" : "Administrasi stase"}</div>
      <div class="grid">${dpk
        ? tile("monitor", "📝", "Tugas Bimbingan Saya", "notifBadge") + tile("monitor/saya", "🎓", "Koas Ujian Saya") + tile("nilai", "📊", "Rekap Progres") + tile("analisis", "📈", "Analisis Kuis") + tile("pembagian", "🗂️", "Pembagian Tugas") + tile("pengumuman", "📢", "Pengumuman") + tile("gelombang", "🗓️", "Gelombang") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2")
        : tile("gelombang", "🗓️", "Gelombang") + tile("pembagian", "🗂️", "Pembagian Tugas") + tile("monitor", "📋", "Status Upload", "notifBadge") + tile("nilai", "📊", "Rekap Progres") + tile("analisis", "📈", "Analisis Kuis") + tile("pengumuman", "📢", "Pengumuman") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2") + tile("leaderboard", "🏆", "Leaderboard")}</div>`, false);
      refreshNotif();
      if (S.gid) live("dashboardStaff", { gelombangId: S.gid }, async d => {
        CACHE.dash = d;
        const pres = d.server ? d.presentasi : undefined;
        const perlu = d.tugas.filter(t => t.status === "Terupload" && JENIS.find(j => j.id === t.jenis)?.koreksi && latest(d.tugas, t.nim, t.jenis) === t).length;
        const siap = d.koas.filter(k => syaratUjian(d.tugas, d.pembagian, k.nim, pres).siap).length;
        const el = $("#sstat"); if (el) el.innerHTML = `<div onclick="go('monitor')"><b>${d.koas.length}</b>koas</div><div onclick="go('monitor')"><b class="${perlu ? "warn" : ""}">${perlu}</b>perlu koreksi</div><div onclick="go('nilai')"><b>${siap}</b>siap ujian</div>`;
        const ak = $("#aksi"); if (ak) ak.innerHTML = isDpk() ? perluTindakan(d) : ceklisAdmin(d, gl.find(g => g.id === S.gid));
        lbCard(S.gid, d.lb);
      });
    };
    if (gl.length) gambar();
    try { const baru = await api("allGelombang"); dcSet("allGelombang", { gelombangId: "_" }, baru); const beda = JSON.stringify(baru) !== JSON.stringify(gl); gl = baru; if (beda || !$("#sstat")) gambar(); } catch (e) { if (!gl.length) { gambar(); toast(e.message, true); } }
  }
};
// DPK: kotak "Perlu tindakan"
function perluTindakan(d) {
  const saya = S.nama, pres = d.server ? d.presentasi : [];
  const bimb = (nim, kat) => pembimbingTugas(d.pembagian, nim, kat).includes(saya);
  const koreksi = [], ajuan = [];
  d.koas.forEach(k => KATEGORI.forEach(kat => {
    if (!bimb(k.nim, kat.id)) return;
    const mk = JENIS.find(j => j.kat === kat.id && j.koreksi), t = latest(d.tugas, k.nim, mk.id);
    if (t && t.status === "Terupload" && !koreksi.some(x => x.t.id === t.id)) koreksi.push({ k, kat, t });
    const p = presOf(pres, k.nim, kat.id);
    if (p && p.status === "Diajukan" && !ajuan.some(x => x.p.id === p.id)) ajuan.push({ k, kat, p });
  }));
  const siap = d.koas.filter(k => k.dpk === saya && syaratUjian(d.tugas, d.pembagian, k.nim, d.server ? d.presentasi : undefined).siap);
  const item = (ic, t, s, on) => `<button class="row" onclick="${on}"><span class="ic">${ic}</span><div><b>${t}</b><span class="small muted">${s}</span></div><span class="go">›</span></button>`;
  const L = [
    ...koreksi.map(x => item("✏️", `Koreksi makalah ${x.kat.nama}`, esc(x.k.nama) + " · v" + x.t.versi, `go('monitor/tugasku')`)),
    ...ajuan.map(x => item("🎤", `Pengajuan presentasi ${x.kat.nama}`, esc(x.p.nama || x.k.nama) + " · " + jam(x.p.waktu), `go('monitor/tugasku')`)),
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
  shell("Akun", `<div class="card prof">${avatar(koas || isDpk() ? S.nama : "Admin Sekretariat", 56)}<div><b>${esc(koas ? S.nama : (isDpk() ? S.nama : "Admin / Sekretariat"))}</b>
    <span class="small muted">${koas ? "Koas · NIM " + esc(S.nim) + "<br>" + esc(S.gelombang.nama) : isDpk() ? "Dokter Pembimbing Klinik" : "Admin / Sekretariat"}</span></div></div>
  ${koas ? `<button class="row" onclick="go('profil')"><span class="ic">👤</span><div><b>Profil Saya</b><span class="small muted">Perbaiki nama / NIM</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('dpk')"><span class="ic">👨‍⚕️</span><div><b>DPK Saya</b><span class="small muted">${esc(S.dpk || "Belum dipilih")}</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('ringkasan')"><span class="ic">🧾</span><div><b>Ringkasan Stase</b><span class="small muted">Tugas, pencapaian, kuis, flashcard</span></div><span class="go">›</span></button>`
  : `<button class="row" onclick="go('gantipw')"><span class="ic">🔑</span><div><b>Ganti Password</b></div><span class="go">›</span></button>`}
  <button class="row" onclick="go('leaderboard')"><span class="ic">🏆</span><div><b>Leaderboard Kuis</b></div><span class="go">›</span></button>
  <div class="card"><b>Tampilan</b><div class="seg">${[["auto", "Otomatis"], ["light", "☀️ Terang"], ["dark", "🌙 Gelap"]].map(([v, l]) => `<button class="${t === v ? "on" : ""}" onclick="store.set('tema','${v}');applyTheme();render()">${l}</button>`).join("")}</div></div>
  ${perluIzin ? `<button class="row" onclick="aktifkanPengingat()"><span class="ic">🔔</span><div><b>Aktifkan notifikasi</b><span class="small muted">Info revisi, pengumuman & pengingat</span></div><span class="go">›</span></button>` : ""}
  <button class="btn out" onclick="logout()">Keluar dari akun</button>
  <p class="small muted center">Koas Anestesi RSUD H. Moh. Ruslan · versi ${APP_VERSION}${NATIVE && NATIVE.appVersion ? " · APK " + esc(NATIVE.appVersion()) : ""}</p>`, false);
};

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
function showCard() {
  const el = $("#fc");
  if (!FC.queue.length) { tandaiSelesai("flash"); el.innerHTML = `<div class="card center"><div style="font-size:48px">🎉</div><h3>Selesai untuk hari ini!</h3><p class="muted">${FC.done} kartu dipelajari. Kartu yang belum hafal akan muncul lagi besok.</p></div>`; return; }
  const { d } = FC.queue[0];
  el.innerHTML = `<div class="flip" onclick="this.classList.add('flipped')"><div class="face front"><div class="kat">${esc(d[0])}</div><div class="ob">${esc(d[1])}</div><div class="ind">${esc(d[2])}</div><div class="hint">Tap untuk lihat dosis</div></div>
  <div class="face back"><div class="kat">${esc(d[1])} · ${esc(d[2])}</div><div class="ans">${esc(d[3])}</div></div></div>
  <div class="rate"><button class="r1" onclick="rate(0)">Belum hafal</button><button class="r2" onclick="rate(1)">Ragu</button><button class="r3" onclick="rate(2)">Hafal</button></div>
  <p class="small muted center">Sisa ${FC.queue.length} kartu</p>`;
}
function rate(r) {
  if (!$(".flip").classList.contains("flipped")) { $(".flip").classList.add("flipped"); return; }
  const st = fcState(), c = FC.queue.shift(), cur = st[c.i] || { box: 1 };
  if (r === 0) { cur.box = 1; cur.due = today() + 864e5; FC.queue.push(c); }
  else if (r === 1) { cur.due = today() + 864e5; }
  else { cur.box = Math.min(5, cur.box + 1); cur.due = today() + INTERVAL[cur.box] * 864e5; }
  st[c.i] = cur; store.set(fcKey(), st); if (r) FC.done++; showCard();
}

// ---------------- KUIS HARIAN & LEADERBOARD ----------------
function seeded(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function soalHariIni(gid, nim) {             // tiap koas punya urutan bank sendiri → soal harian beda antar koas
  const rnd = seeded(gid + "|" + normNim(nim) + "|bank"), idx = SOAL.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const hari = Math.floor((new Date(hariIni()) - new Date("2026-01-01")) / 864e5);
  const out = []; for (let k = 0; k < 10; k++) out.push(idx[(hari * 10 + k) % idx.length]);
  return out.map(i => SOAL[i]);
}
const medal = i => ["🥇", "🥈", "🥉"][i] || `#${i + 1}`;
function fmtDetik(s) { s = Math.round(s); return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}d` : `${s}d`; }
async function lbCard(gid, lb) {
  const el = $("#lbcard"); if (!el) return;
  if (!lb) { try { lb = await api("leaderboard", { gelombangId: gid }); } catch (e) { el.innerHTML = ""; return; } }
  const me = S.role === "koas" ? lb.harian.findIndex(x => sameNim(x.nim, S.nim)) : -1;
  el.innerHTML = `<div class="lbh"><b>🏆 Juara Kuis Hari Ini</b><button class="lnk" onclick="go('leaderboard')">Lihat semua ›</button></div>
  ${lb.harian.length ? lb.harian.slice(0, 3).map((x, i) => `<div class="lbr ${sameNim(x.nim, S.nim) ? "me" : ""}"><span class="md">${medal(i)}</span>${avatar(x.nama, 28)}<span class="nm">${esc(x.nama)}</span><span class="sk">${x.skor}</span></div>`).join("") : `<p class="small muted" style="margin:6px 0">Belum ada yang mengerjakan kuis hari ini.</p>`}
  ${S.role === "koas" ? (lb.sudah ? `<div class="small" style="margin-top:6px">Peringkatmu hari ini: <b>${medal(me)}</b> dari ${lb.harian.length}</div>` : `<button class="kzcta" onclick="go('kuis')"><img src="kuis.webp" alt=""><div><b>Kerjakan kuis hari ini</b><span>10 soal · 20 detik per soal</span></div><span class="go">›</span></button>`) : ""}
  ${lb.total[0] ? `<div class="small muted" style="margin-top:6px">Juara umum stase: <b>${esc(lb.total[0].nama)}</b> (${lb.total[0].skor} poin)</div>` : ""}`;
  return lb;
}
ROUTES.leaderboard = async (tab) => {
  if (tab !== "total") tab = "harian";
  shell("Leaderboard Kuis", `<div class="tabs"><button class="${tab === "harian" ? "on" : ""}" onclick="go('leaderboard/harian')">Hari ini</button><button class="${tab === "total" ? "on" : ""}" onclick="go('leaderboard/total')">Total stase</button></div><div id="lbl">Memuat…</div>`);
  const lb = await run(() => api("leaderboard", { gelombangId: isStaff() ? S.gid : S.gelombangId }));
  const list = lb[tab];
  $("#lbl").innerHTML = list.length ? list.map((x, i) => `<div class="row lbrow ${sameNim(x.nim, S.nim) ? "me" : ""}"><span class="md">${medal(i)}</span><div><b>${esc(x.nama)}</b><span class="small muted">${tab === "harian" ? "waktu " + fmtDetik(x.detik) : x.hari + " hari kuis"}</span></div><span class="sk">${x.skor}</span></div>`).join("") : `<p class="muted">Belum ada data.</p>`;
};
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
async function selesaiKuis() {
  clearInterval(KZ.timer); KZ.timer = null;
  const detik = (Date.now() - KZ.mulai) / 1000, nKeluar = KZ.keluar.filter(Boolean).length;
  const detail = JSON.stringify(KZ.soal.map((s, i) => ({ k: s.k, s: s.q.slice(0, 90), b: KZ.jawab[i] === s.a ? 1 : 0, ...(KZ.keluar[i] ? { x: 1 } : {}) })));
  const lb = await run(() => api("submitKuis", { benar: KZ.benar, total: 10, detik: Math.round(detik), detail }));
  store.set(kzKey(), null); tandaiSelesai("kuis"); if (KZ.benar >= 8) setTimeout(konfeti, 300);
  const r = lb.harian.findIndex(x => sameNim(x.nim, S.nim));
  const bahas = KZ.soal.map((s, i) => { const j = KZ.jawab[i], ok = j === s.a;
    return `<div class="card rv ${ok ? "ok" : "no"}"><div class="small muted">${i + 1}. ${ok ? "✅ Benar" : KZ.keluar[i] ? "🚫 Gugur (keluar aplikasi)" : j === -1 ? "⏱️ Waktu habis" : "❌ Salah"}</div><div class="kq">${esc(s.q)}</div>
    ${!ok && j >= 0 ? `<div class="small">Jawabanmu: <s>${esc(s.o[j])}</s></div>` : ""}<div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div><div class="kexp ok" style="margin-top:6px">${esc(s.p)}</div></div>`; }).join("");
  $("#kz").innerHTML = `<div class="card center"><div style="font-size:52px">${r < 3 ? medal(r) : "🎯"}</div><h3>Skor kamu ${KZ.benar * 10}</h3><p>${KZ.benar}/10 benar · ${fmtDetik(detik)}${nKeluar ? ` · <span style="color:var(--red)">${nKeluar}× keluar aplikasi</span>` : ""}</p><p>Peringkat hari ini: <b>${medal(r)}</b> dari ${lb.harian.length}</p><button class="btn" onclick="go('leaderboard')">Lihat leaderboard</button></div>
  <div class="sec">📖 Pembahasan</div>${bahas}<button class="btn ghost" onclick="go('home')">Kembali ke beranda</button>`;
  KZ = null;
}

// ---------------- KABAR TERBARU (revisi, ACC, presentasi, pengumuman) ----------------
function kabarSnapshot(dk) {
  const snap = {};
  JENIS.forEach(j => { const t = latest(dk.tugas, S.nim, j.id); if (t) snap[j.id] = [t.versi, t.status, t.nilai, t.koreksi].join("|"); });
  (dk.pengumuman || []).forEach(p => snap["p_" + p.id] = "1");
  if (dk.server) KATEGORI.forEach(k => { const p = presOf(dk.presentasi, S.nim, k.id); if (p) snap["pr_" + k.id] = p.status; });
  return snap;
}
function kabarCard(dk) {
  const key = "kabar_" + S.nim + "_" + S.gelombangId, lama = store.get(key, null), baru = kabarSnapshot(dk);
  if (!lama) { store.set(key, baru); return; }        // pertama kali: simpan saja
  const items = [];
  JENIS.forEach(j => {
    if (!baru[j.id] || baru[j.id] === lama[j.id]) return;
    const t = latest(dk.tugas, S.nim, j.id);
    if (t.status === "Revisi") items.push({ ic: "✏️", t: `${j.nama}: perlu revisi`, s: t.koreksi ? String(t.koreksi).split(/\n+/).filter(Boolean).length + " poin koreksi dari pembimbing" : "Lihat catatan pembimbing", go: "tugas", c: "red" });
    else if (t.status === "ACC" && (lama[j.id] || "").split("|")[1] !== "ACC") items.push({ ic: "✅", t: `${j.nama}: ACC`, s: "Sudah disetujui pembimbing", go: "tugas", c: "green", hore: 1 });
  });
  KATEGORI.forEach(k => { if (baru["pr_" + k.id] === "Selesai" && lama["pr_" + k.id] !== "Selesai") items.push({ ic: "🎤", t: `Presentasi ${k.nama} tercatat ✓`, s: "Ditandai oleh dokter pembimbing", go: "tugas", c: "green", hore: 1 }); });
  const pgBaru = (dk.pengumuman || []).filter(p => !lama["p_" + p.id]);
  if (pgBaru.length) items.push({ ic: "📢", t: pgBaru.length > 1 ? `${pgBaru.length} pengumuman baru` : "Pengumuman baru", s: String(pgBaru[0].isi).slice(0, 80), go: "pengumuman", c: "amber" });
  if (!items.length) return;
  if (items.some(i => i.hore)) setTimeout(konfeti, 500);
  $("#kbcard").innerHTML = `<div class="kb"><div class="lbh"><b>🔔 Kabar terbaru</b><button class="lnk" onclick="tandaiKabar()">Tandai sudah dibaca</button></div>
  ${items.map(i => `<button class="row kbi ${i.c}" onclick="tandaiKabar();go('${i.go}')"><span class="ic">${i.ic}</span><div><b>${esc(i.t)}</b><span class="small muted">${esc(i.s)}</span></div><span class="go">›</span></button>`).join("")}</div>`;
  CACHE.kabarBaru = baru;
  const kirim = items.map(i => i.t).join(" · ");
  if (store.get(key + "_notif", "") !== kirim) {
    store.set(key + "_notif", kirim);
    if (NATIVE) NATIVE.notify("Koas Anestesi — kabar baru", kirim);
    else if ("Notification" in window && Notification.permission === "granted") navigator.serviceWorker?.ready.then(r => r.showNotification("Koas Anestesi — kabar baru", { body: kirim, icon: "icon-192.png", tag: "kabar" })).catch(() => {});
  }
}
function tandaiKabar() {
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
      b.innerHTML = `<div><b>APK versi ${esc(v.apk)} tersedia</b><span>${esc(v.apkCatatan || "Unduh lalu pasang (data tidak hilang)")}</span></div><button onclick="location.href='${esc(v.apkUrl)}'">Unduh</button>`;
      b.classList.add("show");
    }
  } catch {}
}

// ---------------- PENGUMUMAN ----------------
function pgCard(list) {
  const el = $("#pgcard"); if (!el || !list || !list.length) return;
  el.innerHTML = `<div class="pg"><div class="lbh"><b>📢 Pengumuman</b>${list.length > 2 ? `<button class="lnk" onclick="go('pengumuman')">Semua ›</button>` : ""}</div>
  ${list.slice(0, 2).map(p => `<div class="pgi"><div>${esc(p.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${esc(p.oleh)} · ${jam(p.waktu)}</span></div>`).join("")}</div>`;
}
ROUTES.pengumuman = async () => {
  shell("Pengumuman", `${isStaff() ? `<div class="card"><label style="margin-top:0">Tulis pengumuman untuk koas gelombang ini</label><textarea id="pgi" rows="4" placeholder="mis. Kuliah besok dipindah ke jam 10.00 di ruang diklat"></textarea><button class="btn" onclick="kirimPg()">📢 Kirim pengumuman</button></div>` : ""}<div id="pgl">${SK(2)}</div>`);
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: S.gid } : {}, d => { const el = $("#pgl"); if (el) el.innerHTML = d.pengumuman.map(p => `<div class="row"><span class="ic">📢</span><div><div>${esc(p.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${esc(p.oleh)} · ${jam(p.waktu)}</span></div>${isStaff() ? `<button class="ib sm" onclick="hapusPg('${p.id}')">🗑</button>` : ""}</div>`).join("") || kosong("Belum ada pengumuman", "", "kosong"); });
};
async function kirimPg() { const isi = $("#pgi").value.trim(); if (!isi) return toast("Isi pengumuman kosong", true); await run(() => api("addPengumuman", { gelombangId: S.gid, isi })); toast("Pengumuman terkirim"); render(); }
async function hapusPg(id) { if (await ask("Hapus pengumuman ini?")) { await run(() => api("delPengumuman", { id })); render(); } }

// ---------------- RINGKASAN STASE ----------------
function htmlRingkasan(k, d, lbTotal, extra = "") {
  const pres = d.server ? d.presentasi : undefined, kuis = d.kuis || [];
  const kz = kuis.filter(x => sameNim(x.nim, k.nim)), rata = kz.length ? (kz.reduce((a, b) => a + Number(b.skor), 0) / kz.length).toFixed(0) : "–";
  const rank = lbTotal ? lbTotal.findIndex(x => sameNim(x.nim, k.nim)) : -1, sy = syaratUjian(d.tugas, d.pembagian, k.nim, pres), st = streakKuis(kz);
  return `<div class="card"><div class="th kh">${avatar(k.nama, 46)}<div><b style="font-size:17px">${esc(k.nama)}</b><span class="small muted">NIM ${esc(k.nim)} · DPK: ${esc(k.dpk ? k.dpk.replace(/,.*$/, "") : "belum dipilih")}</span></div></div></div>
  <div class="stat"><div><b>${sy.done}/${sy.total}</b>syarat ujian</div><div><b>${rata}</b>rata² kuis</div><div><b>${rank >= 0 ? medal(rank) : "–"}</b>peringkat kuis</div></div>
  <div class="card"><div class="lbh"><b>🏅 Pencapaian</b>${st ? `<span class="streak">🔥 ${st} hari</span>` : ""}</div>${htmlLencana(lencana(k, d.tugas, kuis, pres, d.pembagian))}</div>
  <div class="card"><b>Tugas</b>${sy.list.map(x => { const mk = JENIS.find(j => j.kat === x.k.id && j.koreksi), sl = JENIS.find(j => j.kat === x.k.id && !j.koreksi), tm = latest(d.tugas, k.nim, mk.id), ts = latest(d.tugas, k.nim, sl.id);
    return `<div class="kt" style="--kc:${x.k.warna}"><div class="small"><b>${x.k.ic} ${x.k.nama}</b> ${x.ok ? "✅" : ""}</div><div class="mrow"><span>Makalah${tm ? ` <span class="small muted">v${tm.versi}</span>` : ""}</span>${statusBadge(tm, mk.id)}</div><div class="mrow"><span>Slide${ts ? ` <span class="small muted">v${ts.versi}</span>` : ""}</span>${statusBadge(ts, sl.id)}</div>${pres ? `<div class="mrow"><span>🎤 Presentasi</span>${x.pr && x.pr.status === "Selesai" ? `<span class="bdg green">Sudah ✓</span>` : x.pr ? `<span class="bdg amber">Diajukan</span>` : `<span class="bdg gray">Belum</span>`}</div>` : ""}</div>`; }).join("")}</div>
  <div class="card"><b>Kuis harian</b><p class="small" style="margin:6px 0 0">Mengikuti <b>${kz.length}</b> hari · total skor <b>${kz.reduce((a, b) => a + Number(b.skor), 0)}</b>${st ? ` · 🔥 ${st} hari beruntun` : ""}</p></div>${extra}`;
}
ROUTES.ringkasan = async () => {
  shell("Ringkasan Stase", `<div id="rk">${SK(3)}</div>`);
  await live("dashboardKoas", {}, async d => {
    const lb = d.lb || await api("leaderboard").catch(() => ({ total: [] }));
    const el = $("#rk"); if (!el) return;
    const st = fcState(), hafal = DOSIS.filter((_, i) => st[i] && st[i].box >= 4).length;
    const tugasSaya = d.pembagian.filter(x => splitNims(x.nim).some(n => sameNim(n, S.nim)));
    el.innerHTML = `<p class="small muted">${esc(S.gelombang.nama)} · minggu ${mingguKe(S.gelombang)} dari 5</p>` + htmlRingkasan(S, d, lb.total,
      `<div class="card"><b>Flashcard dosis</b><div class="prog"><div style="width:${hafal / DOSIS.length * 100}%"></div></div><p class="small" style="margin:6px 0 0">${hafal}/${DOSIS.length} kartu sudah hafal</p></div>
      <div class="card"><b>Pembagian untuk saya</b>${tugasSaya.length ? tugasSaya.map(x => `<div class="mrow"><span>${esc(x.jenis)}: ${esc(x.topik)}</span><span class="small muted">${esc(String(x.pembimbing || "").replace(/,.*$/, ""))}</span></div>`).join("") : `<p class="small muted">Belum ada.</p>`}</div>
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
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: S.gid } : {}, d => { const m = d.materi, el = $("#ml"); if (el) el.innerHTML = m.length ? m.map(x => `<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="ic">📄</span><div><b>${esc(x.judul)}</b><span class="small muted">${esc(x.kategori)}</span></div><span class="go">⬇</span></a>`).join("") : kosong("Belum ada materi", "", "kosong"); });
};
ROUTES.kelolamateri = async () => {
  shell("Kelola Materi", `<div class="card"><label>Judul</label><input id="mj" placeholder="mis. Terapi Cairan & Syok">
  <label>Kategori</label><select id="mk"><option>Materi</option><option>Referensi</option><option>Template</option></select>
  <label>Link Google Drive (set "Siapa saja yang memiliki link")</label><input id="mu" placeholder="https://drive.google.com/…">
  <button class="btn" onclick="addMateri()">Tambah materi</button></div>
  <div class="card"><b>Sinkron dari folder "Materi Koas"</b><p class="small muted">Semua PPT di folder Google Drive "Materi Koas" otomatis diubah jadi PDF dan muncul di menu Materi. PPT yang direvisi ikut diperbarui.</p><button class="btn ghost" onclick="syncMateri()">🔄 Sinkron dari Drive</button></div><div id="ml"></div>`);
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
  $("#ml").innerHTML = d.materi.map(x => `<div class="row"><span class="ic">📄</span><div><b>${esc(x.judul)}</b><span class="small muted">${esc(x.kategori)}</span></div><button class="ib sm" onclick="delMateri('${x.id}')">🗑</button></div>`).join("") || `<p class="muted">Belum ada materi.</p>`;
};
async function addMateri() {
  const judul = $("#mj").value.trim(), url = $("#mu").value.trim();
  if (!judul || !url) return toast("Judul & link wajib diisi", true);
  await run(() => api("addMateri", { judul, kategori: $("#mk").value, url })); toast("Materi ditambahkan"); render();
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
    el.innerHTML = `<div class="card syarat ${sy.siap ? "ok" : ""}">${sy.siap ? `<img class="syimg" src="siap.webp" alt="">` : ""}<div class="th"><b>🎓 Syarat ujian lisan akhir</b><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.done}/${sy.total}</span></div>
    <div class="prog"><div style="width:${sy.total ? sy.done / sy.total * 100 : 0}%"></div></div>
    ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.nama}</span><span class="small muted">${x.ket}</span></div>`).join("")}
    <p class="small ${sy.siap ? "" : "muted"}" style="margin-bottom:0">${sy.siap ? `Semua syarat selesai — silakan hubungi DPK ${S.dpk ? "(" + esc(S.dpk.replace(/,.*$/, "")) + ") " : ""}untuk ujian lisan.` : `Syarat tiap tugas: makalah <b>ACC</b>, slide terupload${pres ? ", dan <b>sudah presentasi</b>" : ""}.`}</p></div>` + KATEGORI.map(kat => {
      const bagi = d.pembagian.filter(x => x.jenis === kat.bagi && splitNims(x.nim).some(n => sameNim(n, S.nim)));
      const anggota = kat.id === "Penyuluhan" ? (GRUP[normNim(S.nim)] || []).filter(n => !sameNim(n, S.nim)) : [];
      const pb = pembimbingTugas(d.pembagian, S.nim, kat.id);
      const lengkap = siapPresentasi(d.tugas, S.nim, kat.id), pr = pres ? presOf(pres, S.nim, kat.id) : null;
      const slot = JENIS.filter(j => j.kat === kat.id).map(j => {
        const t = latest(d.tugas, S.nim, j.id), hist = d.tugas.filter(x => x.jenis === j.id).sort((a, b) => b.versi - a.versi);
        return `<div class="slot"><div class="th"><div><b>${t ? "✅ " : "⬜ "}${j.koreksi ? "Makalah" : "Slide presentasi"}</b>${t ? `<span class="small muted">v${t.versi} · ${jam(t.waktu)}${!sameNim(t.nim, S.nim) ? " · oleh " + esc(t.nama) : ""}</span>` : ""}</div>${statusBadge(t, j.id)}</div>
        ${t && t.koreksi ? `<div class="kor"><b>Koreksi dari pembimbing:</b>${fmtKoreksi(t.koreksi)}${t.status === "Revisi" ? `<p class="small">Perbaiki lalu upload ulang.</p>` : ""}</div>` : ""}
        <label class="btn ${t ? "ghost" : ""}">${t ? "Upload ulang / revisi" : "Upload PDF " + (j.koreksi ? "makalah" : "slide")}<input type="file" accept="application/pdf" hidden onchange="upload('${j.id}', this)"></label>
        ${hist.length ? `<details class="hist"><summary>Riwayat (${hist.length})</summary>${hist.map(h => `<div class="hrow"><span>v${h.versi} · ${jam(h.waktu)}${!sameNim(h.nim, S.nim) ? " · " + esc(h.nama) : ""}</span><button class="lnk" onclick="bukaFile('${h.id}')">Buka</button></div>`).join("")}</details>` : ""}</div>`;
      }).join("");
      const presHtml = !pres ? "" : pr && pr.status === "Selesai" ? `<div class="pres ok">🎤 <div><b>Sudah presentasi ✓</b><span class="small muted">${jam(pr.waktu)}${pr.oleh ? " · " + esc(String(pr.oleh).replace(/,.*$/, "")) : ""}</span></div></div>`
        : pr ? `<div class="pres wait">⏳ <div><b>Presentasi sudah diajukan</b><span class="small muted">Atur jadwal langsung dengan dokter pembimbing. Dokter akan menandai setelah kamu maju.</span></div><button class="lnk" onclick="batalAjukan('${kat.id}')">Batalkan</button></div>`
        : lengkap ? `<button class="btn pres-btn" onclick="ajukanPres('${kat.id}')">🎤 Ajukan presentasi ${kat.nama}</button>` : `<p class="small muted center" style="margin:8px 0 0">🎤 Ajukan presentasi setelah makalah & slide diupload.</p>`;
      return `<div class="card task" style="--kc:${kat.warna}"><div class="th"><div><b style="font-size:17px">${kat.ic} ${kat.nama}</b>${bagi.length ? `<span class="small muted">📄 ${esc(bagi.map(x => x.topik).join(" · "))}</span>` : ""}${pb.length ? `<span class="small muted">👨‍⚕️ Pembimbing: ${esc(pb.map(n => n.replace(/,.*$/, "")).join(", "))}</span>` : ""}</div>
        <span class="bdg ${lengkap ? "green" : "gray"}">${lengkap ? "Lengkap ✓" : "Belum lengkap"}</span></div>
        ${anggota.length ? `<div class="kel">👥 Kelompok: ${esc(anggota.map(n => nama[n] || n).join(", "))}<br><span class="small muted">Cukup satu orang yang upload & mengajukan — berlaku untuk semua anggota.</span></div>` : ""}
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
let BAGI = [], BAGI_UBAH = false;
ROUTES.pembagian = async () => {
  shell("Pembagian Tugas", `<div id="pb">${SK(3)}</div>`);
  const gid = isStaff() ? S.gid : S.gelombangId;
  BAGI_UBAH = false;
  await live(isStaff() ? "dashboardStaff" : "dashboardKoas", isStaff() ? { gelombangId: gid } : {}, async d => {
    if (BAGI_UBAH || !$("#pb")) return;               // jangan timpa isian yang sedang diedit
    BAGI = d.pembagian.map(x => ({ jenis: x.jenis, topik: x.topik, nim: x.nim, pembimbing: x.pembimbing }));
    CACHE.koas = d.koas || store.get("koasPub_" + gid, []);
    if (!d.koas) api("listKoasPublik", { gelombangId: gid }).then(l => { store.set("koasPub_" + gid, l); if (!BAGI_UBAH && JSON.stringify(l) !== JSON.stringify(CACHE.koas)) { CACHE.koas = l; drawBagi(); } }).catch(() => {});
    drawBagi();
  });
};
function drawBagi() {
  const koasNama = nim => (CACHE.koas.find(k => sameNim(k.nim, nim)) || {}).nama || nim;
  const groups = JENIS_BAGI.map(j => {
    const items = BAGI.map((x, i) => ({ x, i })).filter(o => o.x.jenis === j);
    const isi = items.map(({ x, i }) => j === "Materi"
      ? `<div class="row bagi"><span class="ic">👨‍⚕️</span><div><b>${esc(x.pembimbing || "-")}</b><span class="small muted">Dokter pengisi materi</span></div><button class="ib sm" onclick="BAGI.splice(${i},1);BAGI_UBAH=true;drawBagi()">✕</button></div>`
      : `<div class="row bagi ${!isStaff() && splitNims(x.nim).some(n => sameNim(n, S.nim)) ? "me" : ""}"><div><b>${esc(x.topik || "-")}</b>
        <span class="small">${splitNims(x.nim).length > 1 ? "👥" : "👤"} ${esc(splitNims(x.nim).length ? splitNims(x.nim).map(n => !isStaff() && sameNim(n, S.nim) ? "Kamu" : koasNama(n)).join(", ") : "belum ditentukan")} · 👨‍⚕️ ${esc(x.pembimbing || "-")}</span></div>
        <button class="ib sm" onclick="BAGI.splice(${i},1);BAGI_UBAH=true;drawBagi()">✕</button></div>`).join("");
    return `<div class="sec">${j}</div>${isi || `<p class="small muted">Belum diisi.</p>`}`;
  }).join("");
  const koasOpts = CACHE.koas.map(k => `<option value="${esc(k.nim)}">${esc(k.nama)}${!isStaff() && sameNim(k.nim, S.nim) ? " (saya)" : ""}</option>`).join("");
  const form = `<div class="card"><b>Tambah pembagian</b><p class="small muted">Pembagian dari dokter anestesi yang bertugas di gelombang ini (bisa berbeda tiap gelombang). Koas juga bisa membantu mengisi.</p>
    <label>Jenis</label><select id="bj" onchange="modeBagi()">${JENIS_BAGI.map(j => `<option>${j}</option>`).join("")}</select>
    <div id="bjudul"><label>Judul</label><input id="bt" placeholder="mis. Anestesi pada pasien geriatri">
    <div id="bsatu"><label>Koas yang membawakan</label><select id="bn"><option value="">— pilih koas —</option>${koasOpts}</select></div>
    <div id="bbanyak"><label>Anggota kelompok (centang semua yang ikut)</label><div class="cklist">${CACHE.koas.map(k => `<label class="ck"><input type="checkbox" value="${esc(k.nim)}"> ${esc(k.nama)}${!isStaff() && sameNim(k.nim, S.nim) ? " (saya)" : ""}</label>`).join("") || `<p class="small muted">Belum ada koas terdaftar.</p>`}</div></div></div>
    <label id="bpl">Dokter</label><select id="bp">${DPK_LIST.map(n => `<option>${esc(n)}</option>`).join("")}</select>
    <button class="btn ghost" onclick="addBagi()">+ Tambah ke daftar</button><button class="btn" onclick="saveBagi()">💾 Simpan semua</button></div>`;
  $("#pb").innerHTML = form + groups;
  modeBagi();
}
function modeBagi() {
  const materi = $("#bj").value === "Materi";
  $("#bjudul").style.display = materi ? "none" : "block";
  const pny = $("#bj").value === "Penyuluhan";
  $("#bsatu").style.display = pny ? "none" : "block"; $("#bbanyak").style.display = pny ? "block" : "none";
  $("#bpl").textContent = materi ? "Dokter pengisi materi" : "Dokter pembimbing tugas ini";
}
function addBagi() {
  const jenis = $("#bj").value, pembimbing = $("#bp").value;
  if (jenis === "Materi") {
    if (BAGI.some(x => x.jenis === "Materi" && x.pembimbing === pembimbing)) return toast("Dokter ini sudah ada di daftar Materi", true);
    BAGI.push({ jenis, topik: "", nim: "", pembimbing });
  } else {
    const topik = $("#bt").value.trim();
    const nim = jenis === "Penyuluhan" ? [...document.querySelectorAll("#bbanyak input:checked")].map(c => c.value).join(",") : $("#bn").value;
    if (!topik) return toast("Judul wajib diisi", true);
    if (!nim) return toast(jenis === "Penyuluhan" ? "Centang minimal satu koas" : "Pilih koas yang membawakan", true);
    BAGI.push({ jenis, topik, nim, pembimbing });
  }
  BAGI_UBAH = true; drawBagi(); toast("Ditambahkan — tekan Simpan semua");
}
async function saveBagi() { await run(() => api("savePembagian", { gelombangId: isStaff() ? S.gid : S.gelombangId, rows: BAGI })); BAGI_UBAH = false; toast("Pembagian disimpan ✓"); }

// ---------------- MONITORING (STAF) ----------------
ROUTES.monitor = async (f = "") => {
  const dpk = isDpk();
  if (!["saya", "tugasku", "semua"].includes(f)) f = dpk ? "tugasku" : "semua";
  const judul = f === "saya" ? "Koas Ujian Saya" : f === "tugasku" ? "Tugas Bimbingan Saya" : dpk ? "Semua Tugas" : "Status Upload";
  shell(judul, `${dpk && f !== "saya" ? `<div class="tabs"><button class="${f === "tugasku" ? "on" : ""}" onclick="goReplace('monitor/tugasku')">Bimbingan saya</button><button class="${f === "semua" ? "on" : ""}" onclick="goReplace('monitor/semua')">Semua tugas</button></div>` : ""}<div id="mo">${SK(3)}</div>`, f === "saya");
  await live("dashboardStaff", { gelombangId: S.gid }, d => drawMonitor(d, f));
};
function drawMonitor(d, f) {
  const el = $("#mo"); if (!el) return;
  CACHE.dash = d; CACHE.lbTotal = d.lb ? d.lb.total : (CACHE.lbTotal || []);
  if (!d.lb) api("leaderboard", { gelombangId: S.gid }).then(l => CACHE.lbTotal = l.total).catch(() => {});
  const saya = S.nama, pres = d.server ? d.presentasi : undefined;
  if (f === "saya") {
    const ks = d.koas.filter(k => k.dpk === saya);
    if (!ks.length) { el.innerHTML = kosong("Belum ada koas yang memilih Anda sebagai DPK", "DPK menguji ujian lisan akhir setelah syarat tugas koas selesai.", "monitor"); return; }
    const rows = ks.map(k => ({ k, sy: syaratUjian(d.tugas, d.pembagian, k.nim, pres) })).sort((a, b) => b.sy.done / b.sy.total - a.sy.done / a.sy.total);
    el.innerHTML = `<div class="stat"><div><b>${ks.length}</b>koas ujian</div><div><b>${rows.filter(r => r.sy.siap).length}</b>siap ujian</div><div><b>${rows.filter(r => !r.sy.siap).length}</b>belum</div></div>
    <p class="small muted">Syarat ujian lisan: tiap tugas makalah ACC, slide terupload${pres ? ", dan sudah presentasi" : ""}.</p>
    ${rows.map(({ k, sy }) => `<div class="card"><div class="th kh">${avatar(k.nama)}<div><b>${esc(k.nama)}</b><span class="small muted">${esc(k.nim)}</span></div><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.siap ? "Siap ujian ✓" : sy.done + "/" + sy.total}</span></div>
    <div class="prog"><div style="width:${sy.done / sy.total * 100}%"></div></div>
    ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.nama}</span><span class="small muted">${x.ket}${!x.ok ? (p => p.length ? " · " + esc(p.map(n => n.replace(/,.*$/, "")).join(", ")) : "")(pembimbingTugas(d.pembagian, k.nim, x.k.id)) : ""}</span></div>`).join("")}
    <button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾 Ringkasan</button></div>`).join("")}`;
    return;
  }
  if (!d.koas.length) { el.innerHTML = kosong("Belum ada koas di gelombang ini", "Koas muncul setelah mereka masuk aplikasi."); return; }
  const katKoas = k => f === "tugasku" ? KATEGORI.filter(kat => pembimbingTugas(d.pembagian, k.nim, kat.id).includes(saya)) : KATEGORI;
  const list = d.koas.map(k => ({ k, kats: katKoas(k) })).filter(x => x.kats.length);
  if (!list.length) { el.innerHTML = kosong("Belum ada tugas yang Anda bimbing", "Tugas muncul di sini bila nama Anda dipilih sebagai dokter pembimbing di menu Pembagian Tugas.") + `<button class="btn ghost" onclick="go('pembagian')">Buka Pembagian Tugas</button>`; return; }
  const jenisDi = x => JENIS.filter(j => x.kats.some(k => k.id === j.kat));
  const total = list.reduce((a, x) => a + jenisDi(x).length, 0), up = list.reduce((a, x) => a + jenisDi(x).filter(j => latest(d.tugas, x.k.nim, j.id)).length, 0);
  const perlu = list.reduce((a, x) => a + jenisDi(x).filter(j => { const t = latest(d.tugas, x.k.nim, j.id); return j.koreksi && t && t.status === "Terupload"; }).length, 0);
  const ajuan = pres ? list.reduce((a, x) => a + x.kats.filter(k => presOf(pres, x.k.nim, k.id)?.status === "Diajukan").length, 0) : 0;
  el.innerHTML = `<div class="stat"><div><b>${up}/${total}</b>terupload</div><div><b class="${perlu ? "warn" : ""}">${perlu}</b>perlu koreksi</div><div><b class="${ajuan ? "warn" : ""}">${pres ? ajuan : "–"}</b>ajuan presentasi</div></div>
  ${list.map(x => { const k = x.k; return `<div class="card"><div class="th kh">${avatar(k.nama)}<div><b>${esc(k.nama)}</b><span class="small muted">${esc(k.nim)} · DPK: ${esc(k.dpk ? k.dpk.replace(/,.*$/, "") : "belum pilih")}</span></div><button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾</button></div>
  ${x.kats.map(kat => { const bg = d.pembagian.filter(b => b.jenis === kat.bagi && splitNims(b.nim).some(n => sameNim(n, k.nim))), pb = pembimbingTugas(d.pembagian, k.nim, kat.id);
    const pr = pres ? presOf(pres, k.nim, kat.id) : null, bolehTandai = isDpk() && (pb.includes(saya) || !pb.length || f === "semua");
    const presRow = !pres ? "" : `<div class="mrow pr"><span>🎤 Presentasi</span>${pr && pr.status === "Selesai" ? `<span class="bdg green" ${bolehTandai ? `onclick="tandaiPres('${esc(k.nim)}','${kat.id}','Batal')"` : ""}>Sudah ✓ ${new Date(pr.waktu).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>`
      : `${pr ? `<span class="bdg amber">Diajukan</span>` : `<span class="bdg gray">Belum</span>`}${bolehTandai ? `<button class="btn sm" onclick="tandaiPres('${esc(k.nim)}','${kat.id}','Selesai')">Tandai sudah ✓</button>` : ""}`}</div>`;
    return `<div class="kt" style="--kc:${kat.warna}"><div class="small"><b>${kat.ic} ${kat.nama}</b>${bg.length ? " · " + esc(bg.map(b => b.topik).join(" · ")) : ""}${pb.length ? ` · 👨‍⚕️ ${esc(pb.map(n => n.replace(/,.*$/, "")).join(", "))}` : ""}</div>` +
    JENIS.filter(j => j.kat === kat.id).map(j => { const t = latest(d.tugas, k.nim, j.id); return `<div class="mrow" ${t ? `onclick="detailTugas('${t.id}')"` : ""}><span>${t ? "✅" : "⬜"} ${j.koreksi ? "Makalah" : "Slide"}${t ? ` <span class="small muted">v${t.versi}</span>` : ""}</span>${statusBadge(t, j.id)}</div>`; }).join("") + presRow + `</div>`; }).join("")}</div>`; }).join("")}`;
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
  ${!isDpk() ? `<p>Status: ${statusBadge(t, t.jenis)}</p>${t.koreksi ? `<div class="kor"><b>Koreksi:</b>${fmtKoreksi(t.koreksi)}</div>` : ""}<p class="small muted">Koreksi & ACC diisi oleh dokter pembimbing.</p><button class="btn ghost" onclick="closeModal()">Tutup</button>` : `
  <label>Status</label><select id="ts">${(j.koreksi ? ["Terupload", "Revisi", "ACC"] : ["Terupload", "ACC"]).map(s => `<option ${t.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
  ${j.koreksi ? `<label>Koreksi (satu poin per baris)</label><textarea id="tk" rows="7" placeholder="1. Abstrak belum memuat hasil utama&#10;2. Daftar pustaka belum Vancouver">${esc(t.koreksi)}</textarea>` : `<p class="small muted">Slide tidak perlu koreksi tertulis.</p>`}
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
    ${rows.map(r => `<tr><td><b>${esc(r.k.nama)}</b><br><span class="small muted">${r.k.dpk ? "DPK: " + esc(r.k.dpk.replace(/,.*$/, "")) : "⚠️ belum pilih DPK"}</span></td>${r.sel.map(s => `<td title="${s ? esc(SEL[s]?.[1] || s) : "Tidak dibagikan"}">${s ? (SEL[s] || ["•"])[0] : "–"}</td>`).join("")}<td>${r.kuis ?? "–"}${r.hari ? `<br><span class="small muted">${r.hari}h</span>` : ""}</td><td>${r.sy.siap ? "🎓" : `<span class="small">${r.sy.done}/${r.sy.total}</span>`}</td></tr>`).join("")}</table></div>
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
render();
