// =====================================================================
// APLIKASI — Koas Anestesi RSUD H. Moh. Ruslan
// =====================================================================
// Isi dengan URL Web App Apps Script. Kosong = MODE DEMO (data di HP saja).
const API_URL = "https://script.google.com/macros/s/AKfycbzKXKY9srVuE1F2QyHIp6M_HjMivStTepM-SwJfUpWvqtSu8lMQ1mqPvd7H1BcQkRNf/exec";
// Naikkan APP_VERSION + isi version.json setiap ada pembaruan → pengguna dapat notifikasi "Perbarui".
const APP_VERSION = "1.11.1";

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
  { id: "JR", nama: "Journal Reading", bagi: "Journal Reading" },
  { id: "CR", nama: "Case Review", bagi: "Case Review" },
  { id: "Penyuluhan", nama: "Penyuluhan", bagi: "Penyuluhan" },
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
  return data;
}

// ---------------- MOCK (mode demo) ----------------
const MOCK = (() => {
  const files = new Map();
  const uid = () => Math.random().toString(36).slice(2, 10);
  const db = () => store.get("demodb", null) || seed();
  function seed() {
    const d = { Gelombang: [{ id: "G20261201", nama: "Gelombang 1 Des 2026 – 4 Jan 2027", mulai: "2026-12-01", selesai: "2027-01-04", aktif: true }],
      Koas: [], Pembagian: [], Tugas: [], Notif: [], Kuis: [], Pengumuman: [],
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
    dashboardKoas: b => { const d = db(); setGrup(d.Pembagian.filter(x => x.gelombangId === b.gelombangId)); return { pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === b.gelombangId).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.nim === b.nim && x.gelombangId === b.gelombangId), pembagian: d.Pembagian.filter(x => x.gelombangId === b.gelombangId), tugas: d.Tugas.filter(x => x.gelombangId === b.gelombangId && (sameNim(x.nim, b.nim) || (x.jenis.startsWith("Penyuluhan") && satuKelompok(b.nim, x.nim)))), materi: d.Materi }; },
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
    dashboardStaff: b => { staff(b); const d = db(), g = b.gelombangId; return { pengumuman: (d.Pengumuman || []).filter(x => x.gelombangId === g).slice().reverse(), kuis: (d.Kuis || []).filter(x => x.gelombangId === g), koas: d.Koas.filter(x => x.gelombangId === g), tugas: d.Tugas.filter(x => x.gelombangId === g), pembagian: d.Pembagian.filter(x => x.gelombangId === g), materi: d.Materi, notif: d.Notif.filter(x => x.gelombangId === g).slice(-50).reverse() }; },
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
function syaratUjian(tugas, pembagian, nim) {
  const ikut = KATEGORI.filter(k => (pembagian || []).some(x => x.jenis === k.bagi && splitNims(x.nim).some(n => sameNim(n, nim))));
  const wajib = ikut.length ? ikut : KATEGORI;
  const list = wajib.map(k => {
    const mk = JENIS.find(j => j.kat === k.id && j.koreksi), sl = JENIS.find(j => j.kat === k.id && !j.koreksi);
    const tm = latest(tugas, nim, mk.id), ts = latest(tugas, nim, sl.id);
    return { k, ok: !!(tm && tm.status === "ACC" && ts), ket: !tm ? "makalah belum upload" : tm.status !== "ACC" ? (tm.status === "Revisi" ? "makalah revisi" : "makalah menunggu ACC") : !ts ? "slide belum upload" : "selesai" };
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
    : [["home", "🏠", "Beranda"], ["monitor", isDpk() ? "📝" : "📋", isDpk() ? "Koreksi" : "Status"], ["ref", "📖", "Referensi"], ["akun", "👤", "Akun"]];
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
  closeModal();
  if (!S && name !== "login") return goReplace("login");
  if (S && name === "login") return goReplace("home");          // sudah login: jangan tampilkan halaman Masuk lagi
  if (S && S.mustChange && name !== "gantipw") return goReplace("gantipw");
  (ROUTES[name] || ROUTES.home)(...ARGS);
}
async function logout() { if (await ask("Keluar dari aplikasi?")) { S = null; store.del("sesi"); CACHE = {}; NATIVE?.setRole(""); try { NATIVE?.setAuth && NATIVE.setAuth(""); } catch {} goReplace("login"); } }

// ---------------- LOGIN ----------------
ROUTES.login = async (tab) => {
  if (!["koas", "dpk", "admin"].includes(tab)) tab = "koas";
  shell("Masuk", `<div class="hero"><div class="hero-logo" role="img" aria-label="Logo Koas Anestesi"></div><h1>Koas Anestesi</h1><p>RSUD H. Moh. Ruslan · SMF Anestesiologi</p>${!API_URL ? `<div class="demo">MODE DEMO — data tersimpan di HP ini saja</div>` : ""}</div>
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
      <div class="dpkl" onclick="go('dpk')">${S.dpk ? "🎓 DPK / penguji: " + esc(S.dpk.replace(/,.*$/, "")) : "⚠️ Pilih DPK (penguji ujian akhir) ›"}</div></div><div class="week">Minggu<b>${mingguKe(g)}</b>/5</div></div>
    <div id="today" class="card today"><div class="lbh"><b>📅 Hari ini</b></div><p class="small muted">Memuat…</p></div>
    <div id="kbcard"></div>
    <div id="pgcard"></div>
    <div id="lbcard" class="lbcard">Memuat leaderboard…</div>
    <div class="sec">Menu cepat</div>
    <div class="grid g4">${tile("kuis", "🏆", "Kuis Harian")}${tile("flash", "🃏", "Flashcard")}${tile("pembagian", "🗂️", "Pembagian")}${tile("ringkasan", "🧾", "Ringkasan")}</div>`, false);
    const [lb, dk] = await Promise.all([lbCard(S.gelombangId), api("dashboardKoas").catch(() => null)]);
    hariIniCard(lb, dk);
    if (dk) { kabarCard(dk); pgCard(dk.pengumuman); }
    pengingatHarian(lb, dk);
  } else {
    let gl = [];
    try { gl = await api("allGelombang"); } catch (e) { toast(e.message, true); }
    const aktif = gl.filter(g => isTrue(g.aktif));
    if (!S.gid || !gl.some(g => g.id === S.gid)) { S.gid = aktif[0]?.id || gl[0]?.id || ""; store.set("sesi", S); }
    syncNative();
    const cur = gl.find(g => g.id === S.gid);
    const dpk = isDpk();
    shell("Beranda", `<div class="welcome ${dpk ? "" : "adm"}"><div><div class="hi">${esc(dpk ? S.nama.replace(/,.*$/, "") : "Admin / Sekretariat")}</div><div class="sub">${dpk ? esc((S.nama.match(/,\s*(.*)$/) || [, ""])[1] || "Dokter Pembimbing Klinik") + (S.nama.includes(",") ? "<br><small style=\"opacity:.8\">Dokter Pembimbing Klinik</small>" : "") : "Pengelola stase"}</div></div>${cur ? `<div class="week">Minggu<b>${mingguKe(cur)}</b>/5</div>` : ""}</div>
    <div class="gsel"><span>🗓️</span><select onchange="S.gid=this.value;store.set('sesi',S);CACHE={};syncNative();render()">${gl.map(g => `<option value="${g.id}" ${g.id === S.gid ? "selected" : ""}>${esc(g.nama)}${isTrue(g.aktif) ? "" : " (arsip)"}</option>`).join("") || "<option>Belum ada gelombang — buat di menu Gelombang</option>"}</select></div>
    <div id="sstat" class="stat"><div><b>–</b>koas</div><div><b>–</b>perlu koreksi</div><div><b>–</b>upload hari ini</div></div>
    <div id="lbcard" class="lbcard">Memuat leaderboard…</div>
    <div class="sec">${dpk ? "Bimbingan" : "Administrasi stase"}</div>
    <div class="grid">${dpk
      ? tile("monitor", "📝", "Tugas Bimbingan Saya", "notifBadge") + tile("monitor/saya", "🎓", "Koas Ujian Saya") + tile("nilai", "📊", "Rekap Nilai") + tile("analisis", "📈", "Analisis Kuis") + tile("pembagian", "🗂️", "Pembagian Tugas") + tile("pengumuman", "📢", "Pengumuman") + tile("gelombang", "🗓️", "Gelombang") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2")
      : tile("gelombang", "🗓️", "Gelombang") + tile("pembagian", "🗂️", "Pembagian Tugas") + tile("monitor", "📋", "Status Upload", "notifBadge") + tile("nilai", "📊", "Rekap Nilai") + tile("analisis", "📈", "Analisis Kuis") + tile("pengumuman", "📢", "Pengumuman") + tile("kelolamateri", "📚", "Kelola Materi") + tile("notif", "🔔", "Notifikasi", "notifBadge2") + tile("leaderboard", "🏆", "Leaderboard")}</div>`, false);
    refreshNotif();
    if (S.gid) {
      lbCard(S.gid);
      api("dashboardStaff", { gelombangId: S.gid }).then(d => {
        const el = $("#sstat"); if (!el) return;
        const perlu = d.tugas.filter(t => t.status === "Terupload" && JENIS.find(j => j.id === t.jenis)?.koreksi && latest(d.tugas, t.nim, t.jenis) === t).length;
        const hi = d.tugas.filter(t => String(t.waktu).slice(0, 10) === new Date().toISOString().slice(0, 10)).length;
        el.innerHTML = `<div onclick="go('monitor')"><b>${d.koas.length}</b>koas</div><div onclick="go('monitor')"><b class="${perlu ? "warn" : ""}">${perlu}</b>perlu koreksi</div><div onclick="go('notif')"><b>${hi}</b>upload hari ini</div>`;
      }).catch(() => {});
    }
  }
};

// ---------------- AKUN ----------------
ROUTES.akun = () => {
  const t = store.get("tema", "auto"), koas = S.role === "koas";
  const perluIzin = NATIVE ? !NATIVE.notifEnabled() : ("Notification" in window && Notification.permission !== "granted");
  shell("Akun", `<div class="card prof"><div class="pav">${esc(((koas || isDpk() ? S.nama : "Admin") || "A").replace(/^(dr|drg|hj|h)\.?\s+/ig, "").replace(/^(hj|h)\.?\s+/ig, "").trim()[0].toUpperCase())}</div><div><b>${esc(koas ? S.nama : (isDpk() ? S.nama : "Admin / Sekretariat"))}</b>
    <span class="small muted">${koas ? "Koas · NIM " + esc(S.nim) + "<br>" + esc(S.gelombang.nama) : isDpk() ? "Dokter Pembimbing Klinik" : "Admin / Sekretariat"}</span></div></div>
  ${koas ? `<button class="row" onclick="go('profil')"><span class="ic">👤</span><div><b>Profil Saya</b><span class="small muted">Perbaiki nama / NIM</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('dpk')"><span class="ic">👨‍⚕️</span><div><b>DPK Saya</b><span class="small muted">${esc(S.dpk || "Belum dipilih")}</span></div><span class="go">›</span></button>
  <button class="row" onclick="go('ringkasan')"><span class="ic">🧾</span><div><b>Ringkasan Stase</b><span class="small muted">Tugas, nilai, kuis, flashcard</span></div><span class="go">›</span></button>`
  : `<button class="row" onclick="go('gantipw')"><span class="ic">🔑</span><div><b>Ganti Password</b></div><span class="go">›</span></button>`}
  <button class="row" onclick="go('leaderboard')"><span class="ic">🏆</span><div><b>Leaderboard Kuis</b></div><span class="go">›</span></button>
  <div class="card"><b>Tampilan</b><div class="seg">${[["auto", "Otomatis"], ["light", "☀️ Terang"], ["dark", "🌙 Gelap"]].map(([v, l]) => `<button class="${t === v ? "on" : ""}" onclick="store.set('tema','${v}');applyTheme();render()">${l}</button>`).join("")}</div></div>
  ${perluIzin ? `<button class="row" onclick="aktifkanPengingat()"><span class="ic">🔔</span><div><b>Aktifkan notifikasi</b><span class="small muted">Info revisi, pengumuman & pengingat</span></div><span class="go">›</span></button>` : ""}
  <button class="btn out" onclick="logout()">Keluar dari akun</button>
  <p class="small muted center">Koas Anestesi RSUD H. Moh. Ruslan · versi ${APP_VERSION}${NATIVE && NATIVE.appVersion ? " · APK " + esc(NATIVE.appVersion()) : ""}</p>`, false);
};

// ---------------- ANALISIS KUIS (DPK & admin) ----------------
ROUTES.analisis = async () => {
  shell("Analisis Kuis", `<div id="an">Memuat…</div>`);
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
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
async function lbCard(gid) {
  const el = $("#lbcard"); if (!el) return;
  let lb; try { lb = await api("leaderboard", { gelombangId: gid }); } catch (e) { el.innerHTML = ""; return; }
  const me = S.role === "koas" ? lb.harian.findIndex(x => sameNim(x.nim, S.nim)) : -1;
  el.innerHTML = `<div class="lbh"><b>🏆 Juara Kuis Hari Ini</b><button class="lnk" onclick="go('leaderboard')">Lihat semua ›</button></div>
  ${lb.harian.length ? lb.harian.slice(0, 3).map((x, i) => `<div class="lbr ${sameNim(x.nim, S.nim) ? "me" : ""}"><span class="md">${medal(i)}</span><span class="nm">${esc(x.nama)}</span><span class="sk">${x.skor}</span></div>`).join("") : `<p class="small muted" style="margin:6px 0">Belum ada yang mengerjakan kuis hari ini.</p>`}
  ${S.role === "koas" ? (lb.sudah ? `<div class="small" style="margin-top:6px">Peringkatmu hari ini: <b>${medal(me)}</b> dari ${lb.harian.length}</div>` : `<button class="btn" onclick="go('kuis')">Kerjakan kuis hari ini (10 soal)</button>`) : ""}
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
  if (lb.sudah) { store.set(kzKey(), null); const r = lb.harian.findIndex(x => sameNim(x.nim, S.nim)); $("#kz").innerHTML = `<div class="card center"><div style="font-size:48px">✅</div><h3>Kuis hari ini sudah dikerjakan</h3><p>Skor: <b>${lb.harian[r].skor}</b> · Peringkat <b>${medal(r)}</b></p><button class="btn" onclick="go('leaderboard')">Lihat leaderboard</button><p class="small muted">Kuis baru terbuka besok pukul 00.00.</p></div>`; return; }
  const simpan = store.get(kzKey(), null);
  KZ = { soal: soalAcak(), i: 0, benar: 0, mulai: Date.now(), jawab: [], keluar: [], timer: null };
  if (simpan) {                               // kuis sempat ditinggal/ditutup → lanjut, soal yang sedang dibuka gugur
    Object.assign(KZ, simpan, { soal: KZ.soal, timer: null });
    if (KZ.i < 10 && KZ.jawab[KZ.i] === undefined) { KZ.jawab[KZ.i] = -1; KZ.keluar[KZ.i] = 1; KZ.i++; }
    toast("Kuis dilanjutkan — soal yang ditinggal dianggap salah", true);
    return KZ.i >= 10 ? selesaiKuis() : soalKuis();
  }
  $("#kz").innerHTML = `<div class="card center"><div style="font-size:44px">🏆</div><h3>Kuis Harian · ${tgl(new Date())}</h3>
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
  store.set(kzKey(), null); tandaiSelesai("kuis");
  const r = lb.harian.findIndex(x => sameNim(x.nim, S.nim));
  const bahas = KZ.soal.map((s, i) => { const j = KZ.jawab[i], ok = j === s.a;
    return `<div class="card rv ${ok ? "ok" : "no"}"><div class="small muted">${i + 1}. ${ok ? "✅ Benar" : KZ.keluar[i] ? "🚫 Gugur (keluar aplikasi)" : j === -1 ? "⏱️ Waktu habis" : "❌ Salah"}</div><div class="kq">${esc(s.q)}</div>
    ${!ok && j >= 0 ? `<div class="small">Jawabanmu: <s>${esc(s.o[j])}</s></div>` : ""}<div class="small"><b>Jawaban: ${esc(s.o[s.a])}</b></div><div class="kexp ok" style="margin-top:6px">${esc(s.p)}</div></div>`; }).join("");
  $("#kz").innerHTML = `<div class="card center"><div style="font-size:52px">${r < 3 ? medal(r) : "🎯"}</div><h3>Skor kamu ${KZ.benar * 10}</h3><p>${KZ.benar}/10 benar · ${fmtDetik(detik)}${nKeluar ? ` · <span style="color:var(--red)">${nKeluar}× keluar aplikasi</span>` : ""}</p><p>Peringkat hari ini: <b>${medal(r)}</b> dari ${lb.harian.length}</p><button class="btn" onclick="go('leaderboard')">Lihat leaderboard</button></div>
  <div class="sec">📖 Pembahasan</div>${bahas}<button class="btn ghost" onclick="go('home')">Kembali ke beranda</button>`;
  KZ = null;
}

// ---------------- KABAR TERBARU (revisi, ACC, nilai, pengumuman) ----------------
function kabarSnapshot(dk) {
  const snap = {};
  JENIS.forEach(j => { const t = latest(dk.tugas, S.nim, j.id); if (t) snap[j.id] = [t.versi, t.status, t.nilai, t.koreksi].join("|"); });
  (dk.pengumuman || []).forEach(p => snap["p_" + p.id] = "1");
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
    else if (t.status === "ACC") items.push({ ic: "✅", t: `${j.nama}: ACC`, s: t.nilai !== "" && t.nilai !== undefined ? "Nilai " + t.nilai : "Sudah disetujui pembimbing", go: "tugas", c: "green" });
    else if (t.nilai !== "" && t.nilai !== undefined && (lama[j.id] || "").split("|")[2] !== String(t.nilai)) items.push({ ic: "📝", t: `${j.nama}: nilai keluar`, s: "Nilai " + t.nilai, go: "tugas", c: "blue" });
  });
  const pgBaru = (dk.pengumuman || []).filter(p => !lama["p_" + p.id]);
  if (pgBaru.length) items.push({ ic: "📢", t: pgBaru.length > 1 ? `${pgBaru.length} pengumuman baru` : "Pengumuman baru", s: String(pgBaru[0].isi).slice(0, 80), go: "pengumuman", c: "amber" });
  if (!items.length) return;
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
  shell("Pengumuman", `${isStaff() ? `<div class="card"><label style="margin-top:0">Tulis pengumuman untuk koas gelombang ini</label><textarea id="pgi" rows="4" placeholder="mis. Kuliah besok dipindah ke jam 10.00 di ruang diklat"></textarea><button class="btn" onclick="kirimPg()">📢 Kirim pengumuman</button></div>` : ""}<div id="pgl">Memuat…</div>`);
  const d = isStaff() ? await run(() => api("dashboardStaff", { gelombangId: S.gid })) : await run(() => api("dashboardKoas"));
  $("#pgl").innerHTML = d.pengumuman.map(p => `<div class="row"><span class="ic">📢</span><div><div>${esc(p.isi).replace(/\n/g, "<br>")}</div><span class="small muted">${esc(p.oleh)} · ${jam(p.waktu)}</span></div>${isStaff() ? `<button class="ib sm" onclick="hapusPg('${p.id}')">🗑</button>` : ""}</div>`).join("") || `<p class="muted">Belum ada pengumuman.</p>`;
};
async function kirimPg() { const isi = $("#pgi").value.trim(); if (!isi) return toast("Isi pengumuman kosong", true); await run(() => api("addPengumuman", { gelombangId: S.gid, isi })); toast("Pengumuman terkirim"); render(); }
async function hapusPg(id) { if (await ask("Hapus pengumuman ini?")) { await run(() => api("delPengumuman", { id })); render(); } }

// ---------------- RINGKASAN STASE ----------------
function htmlRingkasan(k, tugas, kuis, lbTotal, extra = "") {
  const kz = kuis.filter(x => sameNim(x.nim, k.nim)), rata = kz.length ? (kz.reduce((a, b) => a + Number(b.skor), 0) / kz.length).toFixed(0) : "–";
  const rank = lbTotal ? lbTotal.findIndex(x => sameNim(x.nim, k.nim)) : -1;
  const nilai = JENIS.map(j => latest(tugas, k.nim, j.id)).map(t => t && t.nilai !== "" && t.nilai !== undefined ? Number(t.nilai) : null).filter(x => x !== null);
  return `<div class="card"><div class="th"><div><b style="font-size:17px">${esc(k.nama)}</b><span class="small muted">NIM ${esc(k.nim)} · DPK: ${esc(k.dpk || "belum dipilih")}</span></div></div></div>
  <div class="stat"><div><b>${nilai.length ? (nilai.reduce((a, b) => a + b, 0) / nilai.length).toFixed(1) : "–"}</b>rata² tugas</div><div><b>${rata}</b>rata² kuis</div><div><b>${rank >= 0 ? medal(rank) : "–"}</b>peringkat kuis</div></div>
  <div class="card"><b>Tugas</b>${JENIS.map(j => { const t = latest(tugas, k.nim, j.id); return `<div class="mrow"><span>${t ? "✅" : "⬜"} ${j.nama}${t ? ` <span class="small muted">v${t.versi}${t.nilai !== "" && t.nilai !== undefined ? " · nilai " + esc(t.nilai) : ""}</span>` : ""}</span>${statusBadge(t, j.id)}</div>`; }).join("")}</div>
  <div class="card"><b>Kuis harian</b><p class="small" style="margin:6px 0 0">Mengikuti <b>${kz.length}</b> hari · total skor <b>${kz.reduce((a, b) => a + Number(b.skor), 0)}</b></p></div>${extra}`;
}
ROUTES.ringkasan = async () => {
  shell("Ringkasan Stase", `<div id="rk">Memuat…</div>`);
  const [d, lb] = await run(() => Promise.all([api("dashboardKoas"), api("leaderboard")]));
  const st = fcState(), hafal = DOSIS.filter((_, i) => st[i] && st[i].box >= 4).length;
  const tugasSaya = d.pembagian.filter(x => splitNims(x.nim).some(n => sameNim(n, S.nim)));
  $("#rk").innerHTML = `<p class="small muted">${esc(S.gelombang.nama)} · minggu ${mingguKe(S.gelombang)} dari 5</p>` + htmlRingkasan(S, d.tugas, d.kuis, lb.total,
    `<div class="card"><b>Flashcard dosis</b><div class="prog"><div style="width:${hafal / DOSIS.length * 100}%"></div></div><p class="small" style="margin:6px 0 0">${hafal}/${DOSIS.length} kartu sudah hafal</p></div>
    <div class="card"><b>Pembagian untuk saya</b>${tugasSaya.length ? tugasSaya.map(x => `<div class="mrow"><span>${esc(x.jenis)}: ${esc(x.topik)}</span><span class="small muted">${esc(x.pembimbing || "")}</span></div>`).join("") : `<p class="small muted">Belum ada.</p>`}</div>`);
};
function ringkasanKoas(nim) {
  const d = CACHE.dash, k = d.koas.find(x => sameNim(x.nim, nim));
  modal(`<h3 style="margin-bottom:10px">Ringkasan Stase</h3>${htmlRingkasan(k, d.tugas, d.kuis || [], CACHE.lbTotal)}<button class="btn ghost" onclick="closeModal()">Tutup</button>`);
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
  shell("Materi Kuliah", `<div id="ml">Memuat…</div>`);
  const d = isStaff() ? await run(() => api("dashboardStaff", { gelombangId: S.gid })) : await run(() => api("dashboardKoas"));
  const m = d.materi;
  $("#ml").innerHTML = m.length ? m.map(x => `<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="ic">📄</span><div><b>${esc(x.judul)}</b><span class="small muted">${esc(x.kategori)}</span></div><span class="go">⬇</span></a>`).join("") : `<p class="muted">Belum ada materi.</p>`;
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
  shell("Profil Saya", `<div class="card"><p class="small muted" style="margin-top:0">Perbaiki nama atau NIM bila salah ketik. Tugas, nilai, dan kuis kamu ikut diperbarui.</p>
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
  shell("Upload Tugas", `<p class="lead">Setiap tugas wajib <b>2 file PDF</b>: <b>makalah</b> dan <b>slide presentasi</b> (maks 10 MB per file). Kalau keduanya sudah diupload, kamu siap maju presentasi.</p><div id="tl">Memuat…</div>`, false);
  const d = await run(() => api("dashboardKoas"));
  let nama = {}; try { (await api("listKoasPublik", { gelombangId: S.gelombangId })).forEach(k => nama[normNim(k.nim)] = k.nama); } catch {}
  const sy = syaratUjian(d.tugas, d.pembagian, S.nim);
  $("#tl").innerHTML = `<div class="card syarat ${sy.siap ? "ok" : ""}"><div class="th"><b>🎓 Syarat ujian lisan akhir</b><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.done}/${sy.total}</span></div>
  ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.nama}</span><span class="small muted">${x.ket}</span></div>`).join("")}
  <p class="small ${sy.siap ? "" : "muted"}" style="margin-bottom:0">${sy.siap ? `Semua syarat selesai — silakan hubungi DPK ${S.dpk ? "(" + esc(S.dpk.replace(/,.*$/, "")) + ") " : ""}untuk ujian lisan.` : "Syarat: makalah sudah <b>ACC</b> dan slide sudah diupload untuk tiap tugas."}</p></div>` + KATEGORI.map(kat => {
    const siap = siapPresentasi(d.tugas, S.nim, kat.id);
    const bagi = d.pembagian.filter(x => x.jenis === kat.bagi && splitNims(x.nim).some(n => sameNim(n, S.nim)));
    const anggota = kat.id === "Penyuluhan" ? (GRUP[normNim(S.nim)] || []).filter(n => !sameNim(n, S.nim)) : [];
    const slot = JENIS.filter(j => j.kat === kat.id).map(j => {
      const t = latest(d.tugas, S.nim, j.id), hist = d.tugas.filter(x => x.jenis === j.id).sort((a, b) => b.versi - a.versi);
      return `<div class="slot"><div class="th"><div><b>${t ? "✅ " : "⬜ "}${j.koreksi ? "Makalah" : "Slide presentasi"}</b>${t ? `<span class="small muted">v${t.versi} · ${jam(t.waktu)}${!sameNim(t.nim, S.nim) ? " · oleh " + esc(t.nama) : ""}</span>` : ""}</div>${statusBadge(t, j.id)}</div>
      ${t && t.nilai !== "" && t.nilai !== undefined ? `<div class="nilai">Nilai: <b>${esc(t.nilai)}</b></div>` : ""}
      ${t && t.koreksi ? `<div class="kor"><b>Koreksi dari pembimbing:</b>${fmtKoreksi(t.koreksi)}${t.status === "Revisi" ? `<p class="small">Perbaiki lalu upload ulang.</p>` : ""}</div>` : ""}
      <label class="btn ${t ? "ghost" : ""}">${t ? "Upload ulang / revisi" : "Upload PDF " + (j.koreksi ? "makalah" : "slide")}<input type="file" accept="application/pdf" hidden onchange="upload('${j.id}', this)"></label>
      ${hist.length ? `<details class="hist"><summary>Riwayat (${hist.length})</summary>${hist.map(h => `<div class="hrow"><span>v${h.versi} · ${jam(h.waktu)}${!sameNim(h.nim, S.nim) ? " · " + esc(h.nama) : ""}</span><button class="lnk" onclick="bukaFile('${h.id}')">Buka</button></div>`).join("")}</details>` : ""}</div>`;
    }).join("");
    const pb = pembimbingTugas(d.pembagian, S.nim, kat.id);
    return `<div class="card task"><div class="th"><div><b style="font-size:17px">${kat.nama}</b>${bagi.length ? `<span class="small muted">📄 ${esc(bagi.map(x => x.topik).join(" · "))}</span>` : ""}${pb.length ? `<span class="small muted">👨‍⚕️ Pembimbing: ${esc(pb.map(n => n.replace(/,.*$/, "")).join(", "))}</span>` : ""}</div>
      <span class="bdg ${siap ? "green" : "gray"}">${siap ? "Siap presentasi ✓" : "Belum lengkap"}</span></div>
      ${anggota.length ? `<div class="kel">👥 Kelompok: ${esc(anggota.map(n => nama[n] || n).join(", "))}<br><span class="small muted">Cukup satu orang yang upload — berlaku untuk semua anggota.</span></div>` : ""}
      ${slot}</div>`;
  }).join("");
};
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
let BAGI = [];
ROUTES.pembagian = async () => {
  shell("Pembagian Tugas", `<div id="pb">Memuat…</div>`);
  const gid = isStaff() ? S.gid : S.gelombangId;
  const d = isStaff() ? await run(() => api("dashboardStaff", { gelombangId: gid })) : await run(() => api("dashboardKoas"));
  BAGI = d.pembagian.map(x => ({ jenis: x.jenis, topik: x.topik, nim: x.nim, pembimbing: x.pembimbing }));
  CACHE.koas = d.koas || [];
  if (!CACHE.koas.length) { try { CACHE.koas = await api("listKoasPublik", { gelombangId: gid }); } catch { CACHE.koas = []; } }
  drawBagi();
};
function drawBagi() {
  const koasNama = nim => (CACHE.koas.find(k => sameNim(k.nim, nim)) || {}).nama || nim;
  const groups = JENIS_BAGI.map(j => {
    const items = BAGI.map((x, i) => ({ x, i })).filter(o => o.x.jenis === j);
    const isi = items.map(({ x, i }) => j === "Materi"
      ? `<div class="row bagi"><span class="ic">👨‍⚕️</span><div><b>${esc(x.pembimbing || "-")}</b><span class="small muted">Dokter pengisi materi</span></div><button class="ib sm" onclick="BAGI.splice(${i},1);drawBagi()">✕</button></div>`
      : `<div class="row bagi ${!isStaff() && splitNims(x.nim).some(n => sameNim(n, S.nim)) ? "me" : ""}"><div><b>${esc(x.topik || "-")}</b>
        <span class="small">${splitNims(x.nim).length > 1 ? "👥" : "👤"} ${esc(splitNims(x.nim).length ? splitNims(x.nim).map(n => !isStaff() && sameNim(n, S.nim) ? "Kamu" : koasNama(n)).join(", ") : "belum ditentukan")} · 👨‍⚕️ ${esc(x.pembimbing || "-")}</span></div>
        <button class="ib sm" onclick="BAGI.splice(${i},1);drawBagi()">✕</button></div>`).join("");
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
  drawBagi(); toast("Ditambahkan — tekan Simpan semua");
}
async function saveBagi() { await run(() => api("savePembagian", { gelombangId: isStaff() ? S.gid : S.gelombangId, rows: BAGI })); toast("Pembagian disimpan ✓"); }

// ---------------- MONITORING (STAF) ----------------
ROUTES.monitor = async (f = "") => {
  const dpk = isDpk();
  if (!["saya", "tugasku", "semua"].includes(f)) f = dpk ? "tugasku" : "semua";
  const judul = f === "saya" ? "Koas Ujian Saya" : f === "tugasku" ? "Tugas Bimbingan Saya" : dpk ? "Semua Tugas" : "Status Upload";
  shell(judul, `${dpk && f !== "saya" ? `<div class="tabs"><button class="${f === "tugasku" ? "on" : ""}" onclick="goReplace('monitor/tugasku')">Bimbingan saya</button><button class="${f === "semua" ? "on" : ""}" onclick="goReplace('monitor/semua')">Semua tugas</button></div>` : ""}<div id="mo">Memuat…</div>`, f === "saya");
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
  CACHE.dash = d;
  try { CACHE.lbTotal = (await api("leaderboard", { gelombangId: S.gid })).total; } catch { CACHE.lbTotal = []; }
  const saya = S.nama;
  if (f === "saya") {
    const ks = d.koas.filter(k => k.dpk === saya);
    if (!ks.length) { $("#mo").innerHTML = `<div class="card center"><div style="font-size:40px">🎓</div><p>Belum ada koas yang memilih Anda sebagai DPK di gelombang ini.</p><p class="small muted">DPK menguji ujian lisan akhir setelah syarat tugas koas selesai.</p></div>`; return; }
    const rows = ks.map(k => ({ k, sy: syaratUjian(d.tugas, d.pembagian, k.nim) })).sort((a, b) => b.sy.done / b.sy.total - a.sy.done / a.sy.total);
    $("#mo").innerHTML = `<div class="stat"><div><b>${ks.length}</b>koas ujian</div><div><b>${rows.filter(r => r.sy.siap).length}</b>siap ujian</div><div><b>${rows.filter(r => !r.sy.siap).length}</b>belum</div></div>
    <p class="small muted">Syarat ujian lisan: tiap tugas makalah sudah ACC + slide terupload.</p>
    ${rows.map(({ k, sy }) => `<div class="card"><div class="th"><div><b>${esc(k.nama)}</b><span class="small muted">${esc(k.nim)}</span></div><span class="bdg ${sy.siap ? "green" : "amber"}">${sy.siap ? "Siap ujian ✓" : sy.done + "/" + sy.total}</span></div>
    ${sy.list.map(x => `<div class="mrow"><span>${x.ok ? "✅" : "⬜"} ${x.k.nama}</span><span class="small muted">${x.ket}${!x.ok ? (p => p.length ? " · " + esc(p.map(n => n.replace(/,.*$/, "")).join(", ")) : "")(pembimbingTugas(d.pembagian, k.nim, x.k.id)) : ""}</span></div>`).join("")}
    <button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾 Ringkasan</button></div>`).join("")}`;
    return;
  }
  if (!d.koas.length) { $("#mo").innerHTML = `<p class="muted">Belum ada koas yang login di gelombang ini.</p>`; return; }
  // kategori yang ditampilkan per koas
  const katKoas = k => f === "tugasku" ? KATEGORI.filter(kat => pembimbingTugas(d.pembagian, k.nim, kat.id).includes(saya)) : KATEGORI;
  const list = d.koas.map(k => ({ k, kats: katKoas(k) })).filter(x => x.kats.length);
  if (!list.length) { $("#mo").innerHTML = `<div class="card center"><div style="font-size:40px">🗂️</div><p>Belum ada tugas yang Anda bimbing di gelombang ini.</p><p class="small muted">Tugas muncul di sini bila nama Anda dipilih sebagai dokter pembimbing di menu Pembagian Tugas.</p><button class="btn ghost" onclick="go('pembagian')">Buka Pembagian Tugas</button></div>`; return; }
  const jenisDi = x => JENIS.filter(j => x.kats.some(k => k.id === j.kat));
  const total = list.reduce((a, x) => a + jenisDi(x).length, 0), up = list.reduce((a, x) => a + jenisDi(x).filter(j => latest(d.tugas, x.k.nim, j.id)).length, 0);
  const perlu = list.reduce((a, x) => a + jenisDi(x).filter(j => { const t = latest(d.tugas, x.k.nim, j.id); return j.koreksi && t && t.status === "Terupload"; }).length, 0);
  $("#mo").innerHTML = `<div class="stat"><div><b>${list.length}</b>koas</div><div><b>${up}/${total}</b>terupload</div><div><b class="${perlu ? "warn" : ""}">${perlu}</b>perlu koreksi</div></div>
  ${list.map(x => { const k = x.k; return `<div class="card"><div class="th"><div><b>${esc(k.nama)}</b><span class="small muted">${esc(k.nim)} · DPK: ${esc(k.dpk ? k.dpk.replace(/,.*$/, "") : "belum pilih")}</span></div><button class="btn sm ghost" onclick="ringkasanKoas('${esc(k.nim)}')">🧾 Ringkasan</button></div>
  ${x.kats.map(kat => { const bg = d.pembagian.filter(b => b.jenis === kat.bagi && splitNims(b.nim).some(n => sameNim(n, k.nim))), pb = pembimbingTugas(d.pembagian, k.nim, kat.id);
    return (bg.length || pb.length ? `<div class="small muted" style="margin-top:6px">${bg.length ? "📄 " + esc(bg.map(b => b.topik).join(" · ")) : ""}${pb.length ? " · 👨‍⚕️ " + esc(pb.map(n => n.replace(/,.*$/, "")).join(", ")) : ""}</div>` : "") +
    JENIS.filter(j => j.kat === kat.id).map(j => { const t = latest(d.tugas, k.nim, j.id); return `<div class="mrow" ${t ? `onclick="detailTugas('${t.id}')"` : ""}><span>${t ? "✅" : "⬜"} ${j.nama}${t ? ` <span class="small muted">v${t.versi}</span>` : ""}</span>${statusBadge(t, j.id)}</div>`; }).join(""); }).join("")}</div>`; }).join("")}`;
};
function detailTugas(id) {
  const t = CACHE.dash.tugas.find(x => x.id === id), j = JENIS.find(x => x.id === t.jenis);
  modal(`<h3>${esc(t.nama)}</h3><p class="small muted">${j.nama} · v${t.versi} · ${jam(t.waktu)}</p>
  <div class="two"><button class="btn ghost" onclick="bukaFile('${id}')">👁 Buka</button><button class="btn ghost" onclick="bukaFile('${id}',true)">⬇ Unduh</button></div>
  ${!isDpk() ? `<p>Status: ${statusBadge(t, t.jenis)}${t.nilai !== "" ? ` · Nilai <b>${esc(t.nilai)}</b>` : ""}</p>${t.koreksi ? `<div class="kor"><b>Koreksi:</b>${fmtKoreksi(t.koreksi)}</div>` : ""}<p class="small muted">Nilai & koreksi diisi oleh DPK.</p><button class="btn ghost" onclick="closeModal()">Tutup</button>` : `
  <label>Status</label><select id="ts">${(j.koreksi ? ["Terupload", "Revisi", "ACC"] : ["Terupload", "ACC"]).map(s => `<option ${t.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
  <label>Nilai (0–100)</label><input id="tn" type="number" min="0" max="100" value="${esc(t.nilai)}">
  ${j.koreksi ? `<label>Koreksi (satu poin per baris)</label><textarea id="tk" rows="7" placeholder="1. Abstrak belum memuat hasil utama&#10;2. Daftar pustaka belum Vancouver">${esc(t.koreksi)}</textarea>` : `<p class="small muted">PPT tidak perlu koreksi tertulis.</p>`}
  <button class="btn" onclick="simpanTugas('${id}')">Simpan & kirim ke koas</button><button class="btn ghost" onclick="closeModal()">Tutup</button>`}`);
}
async function simpanTugas(id) {
  const p = { id, status: $("#ts").value, nilai: $("#tn").value };
  if ($("#tk")) p.koreksi = $("#tk").value.trim();
  if (p.koreksi && p.status === "Terupload") p.status = "Revisi";
  await run(() => api("setTugas", p)); closeModal(); toast("Tersimpan"); render();
}

// ---------------- REKAP NILAI ----------------
ROUTES.nilai = async () => {
  shell("Rekap Nilai", `<div id="rn">Memuat…</div>`);
  const d = await run(() => api("dashboardStaff", { gelombangId: S.gid }));
  const val = (nim, jid) => { const t = d.tugas.filter(x => sameNim(x.nim, nim) && x.jenis === jid && x.nilai !== "" && x.nilai !== undefined).sort((a, b) => b.versi - a.versi)[0]; return t ? Number(t.nilai) : null; };
  const rows = d.koas.map(k => {
    const n = KATEGORI.map(kat => { const v = JENIS.filter(j => j.kat === kat.id).map(j => { const t = latest(d.tugas, k.nim, j.id); return t && t.nilai !== "" && t.nilai !== undefined ? Number(t.nilai) : null; }).filter(x => x !== null); return v.length ? Math.round(v.reduce((p, q) => p + q, 0) / v.length * 10) / 10 : null; }), ada = n.filter(x => x !== null);
    const kz = (d.kuis || []).filter(x => sameNim(x.nim, k.nim));
    return { k, n, rata: ada.length ? (ada.reduce((a, b) => a + b, 0) / ada.length).toFixed(1) : "-", kuis: kz.length ? (kz.reduce((a, b) => a + Number(b.skor), 0) / kz.length).toFixed(0) + ` (${kz.length}h)` : "–" };
  });
  $("#rn").innerHTML = rows.length ? `<div class="tw"><table class="rek"><tr><th>Koas</th><th>JR</th><th>CR</th><th>Peny.</th><th>Rata²</th><th>Kuis</th></tr>
  ${rows.map(r => `<tr><td><b>${esc(r.k.nama)}</b><br><span class="small muted">${esc(r.k.nim)}</span></td>${r.n.map(x => `<td>${x ?? "–"}</td>`).join("")}<td><b>${r.rata}</b></td><td>${r.kuis}</td></tr>`).join("")}</table></div>
  <button class="btn ghost" onclick="exportCsv()">⬇ Unduh rekap (CSV/Excel)</button><p class="small muted">Nilai tiap tugas = rata-rata nilai makalah & slide yang sudah dinilai. Kuis = rata-rata skor kuis harian (jumlah hari mengikuti).</p>` : `<p class="muted">Belum ada data.</p>`;
  CACHE.rekap = rows;
};
function exportCsv() {
  const lines = [["Nama", "NIM", "DPK", "Journal Reading", "Case Review", "Penyuluhan", "Rata-rata", "Kuis harian"]].concat(CACHE.rekap.map(r => [r.k.nama, r.k.nim, r.k.dpk, ...r.n.map(x => x ?? ""), r.rata, r.kuis]));
  const csv = lines.map(l => l.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  if (NATIVE) { NATIVE.saveFile("Rekap Nilai Koas.csv", btoa(unescape(encodeURIComponent("\ufeff" + csv))), "text/csv", false); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" })); a.download = "Rekap Nilai Koas.csv"; a.click();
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
