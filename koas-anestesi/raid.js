// ================= RAID BOSS: FLATLINE, The Soul Reaper =================
// Soal & penilaian ada di server (tidak ada kunci jawaban di file ini).
let RD = null, RSTAT = null;
const RAID_FASE = ["", "Fase I · Kemunculan", "Fase II · Perburuan", "Fase III · ARREST"];
const raidTglTambah = (s, n) => { const d = tglObj(s); d.setDate(d.getDate() + n); return tglStr(d); };
// Kartu baru muncul 3 hari sebelum minggu terakhir
function raidMusim() {
  const g = gelInfo() || {}; if (!g.selesai) return false;
  const s = String(g.selesai).slice(0, 10), senin = raidTglTambah(s, -((tglObj(s).getDay() + 6) % 7)), h = hariIni();
  return h >= raidTglTambah(senin, -3) && h <= raidTglTambah(s, 3);
}
async function raidCard() {
  const el = $("#raidcard"); if (!el || !S || S.role !== "koas" || !raidMusim()) return;
  const gambar = st => {
    const el = $("#raidcard"); if (!el) return;
    const belum = st.hariIni < st.mulai, pct = st.hp ? Math.round(st.sisa / st.hp * 100) : 100;
    const [kecil, judul, ket, tombol] = st.tutup ? [st.menang ? "🏆 RAID SELESAI" : "💀 RAID SELESAI", st.menang ? "FLATLINE tumbang" : "FLATLINE menang", "Lihat hasil akhir kelompokmu", "LIHAT"]
      : belum ? ["☠️ SESUATU MENDEKAT", "???", "Muncul Senin " + tgl(tglObj(st.mulai)), "…"]
      : ["☠️ RAID KELOMPOK · " + RAID_FASE[st.fase], "FLATLINE", st.menang ? "HP habis! Yang belum menyerang masih bisa ikut" : `Sisa HP ${st.sisa} / ${st.hp}`, st.sudah ? "✓ SUDAH MENYERANG" : "⚡ SERANG"];
    el.innerHTML = `<button class="raidcard" onclick="go('raid')"><img src="raid-boss${st.fase === 3 && !st.tutup ? 2 : 1}.webp" alt="" class="${belum ? "sil" : ""}"><div><small>${kecil}</small><b>${judul}</b><span>${ket}</span>${belum || st.tutup ? "" : `<i class="rhp"><u style="width:${pct}%"></u></i>`}<em>${tombol}</em></div></button>`;
  };
  if (RSTAT) gambar(RSTAT);
  try { RSTAT = await api("raidStatus"); gambar(RSTAT); } catch (e) {}
}

// ---------- suara (dibuat langsung, tanpa file) ----------
let RAC = null;
const raidBisu = () => !!store.get("raidBisu", false);
function raidAudio() { try { RAC = RAC || new (window.AudioContext || window.webkitAudioContext)(); RAC.resume(); } catch (e) {} return RAC; }
function raidNada(f, dur, vol, tipe = "sine", tunda = 0) {
  if (raidBisu() || !raidAudio()) return;
  const t = RAC.currentTime + tunda, o = RAC.createOscillator(), g = RAC.createGain();
  o.type = tipe; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(RAC.destination); o.start(t); o.stop(t + dur);
}
function raidGuntur(vol = .5) {
  if (raidBisu() || !raidAudio()) return;
  const n = RAC.sampleRate * 1.6, buf = RAC.createBuffer(1, n, RAC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.2);
  const s = RAC.createBufferSource(), f = RAC.createBiquadFilter(), g = RAC.createGain();
  s.buffer = buf; f.type = "lowpass"; f.frequency.setValueAtTime(2400, RAC.currentTime); f.frequency.exponentialRampToValueAtTime(90, RAC.currentTime + 1.3);
  g.gain.value = vol; s.connect(f); f.connect(g); g.connect(RAC.destination); s.start();
}
function raidDetak() { raidNada(62, .14, .6); raidNada(52, .16, .45, "sine", .17); }
const raidGetar = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

// ---------- petir ----------
function raidPetir(kuat = 1) {
  const ov = $(".raidov"), cv = $(".raidov canvas"); if (!ov || !cv) return;
  const W = cv.width = ov.clientWidth, H = cv.height = ov.clientHeight, c = cv.getContext("2d");
  const tepi = ov.classList.contains("tanya"); // saat soal tampil petir hanya di tepi
  const cabang = (x, y, yAkhir, lebar) => {
    c.beginPath(); c.moveTo(x, y);
    while (y < yAkhir) {
      y += 14 + Math.random() * 26; x += (Math.random() - .5) * 46;
      if (tepi) x = x < W / 2 ? Math.min(x, W * .07) : Math.max(x, W * .93);
      c.lineTo(x, y);
      if (lebar > 1.5 && Math.random() < .12) { c.stroke(); cabang(x, y, y + 90 + Math.random() * 90, lebar * .45); c.lineWidth = lebar; c.beginPath(); c.moveTo(x, y); }
    }
    c.lineWidth = lebar; c.stroke();
  };
  const gambar = () => {
    c.clearRect(0, 0, W, H); c.strokeStyle = "#fff"; c.shadowColor = "#ff2a2a"; c.shadowBlur = 22; c.lineCap = "round";
    for (let i = 0; i < Math.ceil(kuat * 1.6); i++) {
      const x = tepi ? (Math.random() < .5 ? W * .03 : W * .97) : W * (.1 + Math.random() * .8);
      c.lineWidth = 3; cabang(x, -10, H * (.35 + Math.random() * .4), 2 + kuat);
    }
  };
  gambar(); ov.classList.add("kilat");
  setTimeout(() => c.clearRect(0, 0, W, H), 90); setTimeout(gambar, 140);
  setTimeout(() => { c.clearRect(0, 0, W, H); ov.classList.remove("kilat"); }, 260);
  if (kuat >= 2) { ov.classList.add("guncang"); setTimeout(() => ov.classList.remove("guncang"), 450); }
}
function raidBadai() {
  clearTimeout(RD && RD.badai); if (!RD) return;
  const mengamuk = RD.st.fase === 3;
  RD.badai = setTimeout(() => {
    if (!RD || !$(".raidov")) return;
    raidPetir(mengamuk ? 1.4 : .7); if (Math.random() < .5) setTimeout(() => raidGuntur(mengamuk ? .35 : .18), 250);
    raidBadai();
  }, (mengamuk ? 1400 : 3200) + Math.random() * (mengamuk ? 1600 : 3600));
}

// ---------- layar ----------
function raidBersih() {
  if (RD) { clearInterval(RD.tik); clearTimeout(RD.badai); clearTimeout(RD.lanjut); }
  RD = null; $(".raidov")?.remove(); document.body.classList.remove("bossmode", "raid");
}
addEventListener("hashchange", () => { if (!location.hash.startsWith("#raid")) raidBersih(); });
function raidLayar(st) {
  raidBersih();
  RD = { st };
  const bara = Array.from({ length: 30 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 6).toFixed(2)}s;animation-duration:${(3 + Math.random() * 4).toFixed(2)}s"></i>`).join("");
  const ov = document.createElement("div"); ov.className = "raidov fase" + st.fase;
  ov.innerHTML = `<div class="r-bara">${bara}</div><div class="r-isi"></div><canvas></canvas><button class="r-x" onclick="raidTutupLayar()">✕</button><button class="r-suara" onclick="raidSuara(this)">${raidBisu() ? "🔇" : "🔊"}</button>`;
  document.body.appendChild(ov); document.body.classList.add("bossmode", "raid"); scrollTo(0, 120);
}
function raidSuara(b) { store.set("raidBisu", !raidBisu()); b.textContent = raidBisu() ? "🔇" : "🔊"; }
async function raidTutupLayar() {
  if (RD && RD.perang && !(await ask("Keluar sekarang? Soal yang sedang tampil hangus."))) return;
  raidBersih(); go("home");
}
const raidBar = st => `<div class="r-hp"><u style="width:${st.hp ? st.sisa / st.hp * 100 : 100}%"></u><span>HP ${st.sisa} / ${st.hp}</span></div>`;

ROUTES.raid = async (mode) => {
  const coba = S.role !== "koas" || mode === "coba";
  shell("Raid", `<div id="rdw" class="center">${SK(2)}</div>`);
  let st;
  if (coba) st = { fase: mode === "3" ? 3 : 1, hp: 270, sisa: 270, peserta: [], aktif: true, coba: true, mulai: hariIni(), hariIni: hariIni() };
  else { try { st = RSTAT = await api("raidStatus"); } catch (e) { toast("Raid belum tersedia", true); return goReplace("home"); } }
  if (!location.hash.startsWith("#raid")) return;
  if (!coba && st.hariIni < st.mulai) { toast("Belum waktunya… Raid dibuka Senin."); return goReplace("home"); }
  raidLayar(st);
  if (st.tutup) return raidHasilAkhir(st);
  $(".r-isi").innerHTML = `<div class="r-buka"><img src="raid-full${st.fase === 3 ? 2 : 1}.webp" alt=""><div class="r-judul"><small>${RAID_FASE[st.fase]}</small><h1>FLATLINE</h1><h2>THE SOUL REAPER</h2></div>
    <div class="r-bawah">${raidBar(st)}
    <p>${coba ? "👁️ Mode latihan dokter — tidak dicatat" : `${st.peserta.length} koas sudah ikut bertarung · seranganmu ${st.serangSaya}×`}</p>
    <p class="r-aturan">5 soal · <b>10 detik</b> tiap soal · 1 serangan per hari<br>Keluar aplikasi = soal hangus. Menang atau kalah <b>bersama</b>.</p>
    ${st.sudah ? `<button class="r-btn mati" onclick="raidTutupLayar()">✓ Sudah menyerang hari ini · kembali besok</button>` : `<button class="r-btn" onclick="raidMulai()">⚡ ${st.lanjut ? "LANJUTKAN SERANGAN" : "SERANG"}</button>`}</div></div>`;
  raidBadai(); setTimeout(() => { raidPetir(2); raidGuntur(.4); }, 500);
};

async function raidMulai() {
  const b = $(".r-btn"); if (!b || b.disabled) return; b.disabled = true; b.textContent = "Membuka gerbang…";
  raidAudio(); raidPetir(3); raidGuntur(.7); raidGetar([200, 80, 300]);
  let a;
  try {
    if (RD.st.coba) { const s = await api("raidCoba"); a = { i: 0, soal: s[0], jawab: "", daftar: s }; }
    else a = await api("raidMulai");
  } catch (e) { toast(e.message, true); if (b) { b.disabled = false; b.textContent = "⚡ SERANG"; } return; }
  if (!RD) return;
  if (a.selesai) return raidSelesai(a);
  RD.perang = true; RD.jawab = a.jawab; if (a.daftar) RD.daftar = a.daftar; if (a.status) RD.st = a.status;
  $(".r-isi").innerHTML = `<div class="r-arena"><div class="r-atas"><b>FLATLINE</b>${raidBar(RD.st)}</div>
    <div class="r-panggung"><img src="raid-boss${RD.st.fase === 3 ? 2 : 1}.webp" alt=""><div class="r-dmg"></div></div>
    <div class="r-waktu"><u></u><span></span></div><div class="r-q"></div></div>`;
  setTimeout(() => raidTanya(a.i, a.soal), 900);
}
function raidTanya(i, soal) {
  if (!RD) return;
  RD.i = i; RD.soal = soal; RD.terkunci = false;
  $(".raidov").classList.add("tanya");
  $(".r-q").innerHTML = `<small>Serangan ${i + 1} dari 5</small><p>${esc(soal.q)}</p>${soal.o.map((o, k) => `<button onclick="raidPilih(${k})">${esc(o)}</button>`).join("")}`;
  const akhir = Date.now() + 10000; let detikLalu = 11;
  const bar = $(".r-waktu u"), angka = $(".r-waktu span");
  clearInterval(RD.tik);
  RD.tik = setInterval(() => {
    if (!RD) return;
    const sisa = Math.max(0, akhir - Date.now()), d = Math.ceil(sisa / 1000);
    bar.style.width = sisa / 100 + "%"; angka.textContent = d;
    if (d !== detikLalu) {
      detikLalu = d; raidDetak();
      $(".raidov").classList.toggle("genting", d <= 3);
      if (d <= 3 && d > 0) { raidNada(880, .22, .12, "square"); raidGetar(60); setTimeout(() => RD && !RD.terkunci && raidDetak(), 500); }
    }
    if (!sisa) raidPilih(-1);
  }, 100);
}
async function raidPilih(k) {
  if (!RD || !RD.perang || RD.terkunci) return;
  RD.terkunci = true; clearInterval(RD.tik); $(".raidov").classList.remove("genting");
  document.querySelectorAll(".r-q button").forEach((b, x) => { b.disabled = true; if (x === k) b.classList.add("pilih"); });
  const pilih = k < 0 ? "" : RD.soal.o[k];
  let a;
  if (RD.st.coba) {
    const kena = pilih === RD.soal.kunci, jawab = RD.jawab + (kena ? "1" : "0");
    a = { kena, jawab, selesai: jawab.length >= 5, i: jawab.length, soal: RD.daftar[jawab.length], status: { ...RD.st, sisa: RD.st.sisa - (kena ? 1 : 0) } };
    await new Promise(r => setTimeout(r, 500));
  } else {
    try { a = await api("raidJawab", { i: RD.i, pilih }); }
    catch (e) {
      if (!RD) return;
      $(".r-q").insertAdjacentHTML("beforeend", `<button class="r-ulang">📡 Sinyal putus — ketuk untuk kirim ulang</button>`);
      $(".r-ulang").onclick = () => { $(".r-ulang").remove(); RD.terkunci = false; raidPilih(k); };
      return;
    }
  }
  if (!RD) return;
  RD.jawab = a.jawab; RD.st = a.status; raidPukul(a.kena);
  RD.lanjut = setTimeout(() => a.selesai ? raidSelesai(a) : raidTanya(a.i, a.soal), 1900);
}
function raidPukul(kena) {
  const ov = $(".raidov"); ov.classList.remove("tanya");
  ov.classList.add(kena ? "kena" : "meleset"); setTimeout(() => ov.classList.remove("kena", "meleset"), 1200);
  $(".r-dmg").innerHTML = `<b class="${kena ? "ya" : "no"}">${kena ? "⚡ −1" : "💀 MELESET"}</b>`;
  $(".r-atas .r-hp").outerHTML = raidBar(RD.st);
  raidPetir(kena ? 3 : 2); raidGuntur(kena ? .8 : .45); raidGetar(kena ? [60, 40, 140] : [400, 100, 400]);
  if (!kena) raidNada(110, .9, .25, "sawtooth");
}
function raidSelesai(a) {
  if (!RD) return;
  clearInterval(RD.tik); RD.perang = false; RD.st = a.status || RD.st;
  const n = (a.jawab.match(/1/g) || []).length;
  $(".raidov").classList.remove("tanya", "genting");
  $(".r-isi").innerHTML = `<div class="r-hasil"><img src="raid-boss${RD.st.fase === 3 ? 2 : 1}.webp" alt=""><h2>${n === 5 ? "SERANGAN SEMPURNA" : n ? "SERANGANMU MASUK" : "SERANGANMU GAGAL"}</h2><div class="r-angka">${n}<small>/5</small></div>
    ${raidBar(RD.st)}<p>${RD.st.menang ? "⚡ HP FLATLINE habis! Gelar diumumkan Sabtu 22.00." : "Kelompokmu masih butuh " + RD.st.sisa + " serangan. Ingatkan temanmu yang belum menyerang."}</p>
    <button class="r-btn" onclick="raidTutupLayar()">Kembali</button></div>`;
  raidPetir(n >= 3 ? 3 : 1); raidGuntur(.5);
}
function raidHasilAkhir(st) {
  const ikut = st.serangSaya > 0;
  $(".raidov").classList.add(st.menang ? "menang" : "kalah");
  $(".r-isi").innerHTML = `<div class="r-hasil">${st.menang && ikut ? `<img class="r-medali" src="ach-reaper.webp" alt="">` : `<img src="raid-boss${st.menang ? 1 : 2}.webp" alt="">`}
    <h2>${st.menang ? "GARIS ITU BERDETAK LAGI" : "FLATLINE"}</h2><p>${st.menang ? "The Soul Reaper tumbang." : "Sisa HP " + st.sisa + " dari " + st.hp + ". Ia akan diingat."}</p>
    ${st.menang && ikut ? `<p class="r-gelar">🏅 Emblem langka & gelar <b>Reaper Slayer</b> milikmu</p>` : ""}
    <p class="r-nama">${st.peserta.map(esc).join(" · ")}</p>
    ${st.menang && ikut ? `<button class="r-btn" onclick="raidPasangGelar()">Pasang gelar Reaper Slayer</button>` : ""}<button class="r-btn mati" onclick="raidTutupLayar()">Kembali</button></div>`;
  if (st.menang) { konfeti(240); raidPetir(3); raidGuntur(.7); } else raidNada(820, 4, .12, "square");
}
function raidPasangGelar() {
  const m = store.get(achKey(), {}); m.reaper = m.reaper || hariIni(); store.set(achKey(), m);
  pfSet({ gelar: "reaper" }); toast("Gelar “Reaper Slayer” terpasang ✨"); raidTutupLayar();
}

// ---------- Hall of Fame ----------
async function raidHof() {
  const el = $("#raidhof"); if (!el) return;
  let d; try { d = await api("raidHof"); } catch (e) { return; }
  if (!$("#raidhof")) return;
  $("#raidhof").innerHTML = d.map(g => `<div class="card raidhof ${g.menang ? "menang" : "kalah"}"><img src="raid-boss${g.menang ? 1 : 2}.webp" alt=""><small>RAID FLATLINE · ${esc(g.nama.replace("Gelombang ", ""))}</small>
    <b>${g.menang ? "🏆 The Soul Reaper TUMBANG" : "💀 Gugur di tangan FLATLINE"}</b><span>${g.menang ? "Para Reaper Slayer" : "Sisa HP " + (g.hp - g.kena) + " dari " + g.hp + " · yang bertarung"}</span><p>${g.peserta.map(esc).join(" · ") || "—"}</p></div>`).join("");
}
if (location.hash.startsWith("#raid")) render(); else if (location.hash === "#home" || !location.hash) raidCard();
