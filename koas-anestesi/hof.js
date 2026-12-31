// ================= HALL OF FAME: Singgasana Abadi =================
// Rekor dihitung dari semua gelombang. Pemegang takhta hanya turun bila nilainya DILEWATI.
let HOF = null;
const hofKunci = x => x.nim ? normNim(x.nim) : String(x.nama || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const hofSaya = x => !!(S && x && (x.nim ? sameNim(x.nim, S.nim) : hofKunci(x) === hofKunci({ nama: S.nama })));
const hofGel = n => String(n || "").replace("Gelombang ", "");

// [kunci, ikon, nama takhta, satuan, ambil juara satu gelombang]
const TAKHTA = [
  ["kuis", "👑", "The Grand Sovereign", "poin", g => g.juara && { nim: g.juara.nim, nama: g.juara.nama, n: g.juara.skor }],
  ["boss", "⚔️", "Boss Executioner", "boss", g => {
    const m = {}; (g.boss || []).forEach(x => { const k = hofKunci(x); (m[k] = m[k] || { nim: x.nim, nama: x.nama, n: 0 }).n++; });
    return Object.values(m).sort((a, b) => b.n - a.n)[0];
  }],
  ["level", "🌟", "Ascended Legend", "XP", g => g.level && { nim: g.level.nim, nama: g.level.nama, n: g.level.xp }],
  ["battle", "🗡️", "Duel Overlord", "menang", g => g.raja && { nim: g.raja.nim, nama: g.raja.nama, n: g.raja.n }],
  ["guild", "🏰", "Supreme Guild", "poin", g => g.guild && { nama: guildNama(g.guild.dpk), dpk: g.guild.dpk, anggota: (g.guild.anggota || []).map(a => String(a.nama).split(" ")[0]).join(" · "), n: g.guild.skor }]
];

// silsilah tiap takhta, urut dari gelombang paling lama; entri terakhir = penguasa sekarang
function hofSilsilah(d) {
  const urut = d.slice().sort((a, b) => String(a.id).localeCompare(String(b.id))), out = {};
  TAKHTA.forEach(([k, , , , ambil]) => {
    const s = [];
    urut.forEach((g, i) => {
      const x = ambil(g); if (!x || !(x.n > 0)) return;
      const r = s[s.length - 1];
      if (!r || x.n > r.n) s.push(Object.assign({ gid: g.id, gel: g.nama, aktif: g.aktif, urut: i }, x));
    });
    s.forEach((x, i) => x.lama = (i + 1 < s.length ? s[i + 1].urut : urut.length) - x.urut);
    out[k] = s;
  });
  return out;
}

// pengaman bila server lama tidak mengirim id gelombang (urutan kiriman dianggap dari yang terbaru)
function hofNormal(d, foto) {
  d.forEach((g, i) => { if (!g.id) { const x = foto && (foto.gelombang || []).find(y => y.nama === g.nama); g.id = g.gid || (x && x.id) || "G0" + String(999 - i); } });
  return d;
}
async function hofData() {
  const d = await api("hallOfFame", {});
  const [raid, titah, foto, lb] = await Promise.all([api("raidHof").catch(() => []), api("hofTitah").catch(() => null), api("hofFoto").catch(() => null), api("leaderboard", { gelombangId: S.role === "koas" ? S.gelombangId : S.gid }).catch(() => null)]);
  if (foto) store.set("hofAbadi", foto.abadi);
  hofNormal(d, foto);
  return { d, raid: raid || [], titah, foto, lb, sil: hofSilsilah(d) };
}
const hofTitahDari = x => { const t = HOF && HOF.titah && HOF.titah.find(t => hofKunci(t) === hofKunci(x) || hofKunci({ nama: t.nama }) === hofKunci({ nama: x.nama })); return t ? t.teks : ""; };
// foto juara: avatar yang tercatat abadi, kalau belum ada pakai avatar koas saat ini
function hofOrang(x, gid) {
  const cocok = y => (!gid || !y.gid || String(y.gid) === String(gid)) && (x.nim && y.nim ? sameNim(x.nim, y.nim) : hofKunci({ nama: y.nama }) === hofKunci({ nama: x.nama }));
  const f = (HOF && HOF.foto) || { abadi: [], koas: [] }, lv = (HOF && HOF.lb && HOF.lb.level) || [];
  return f.abadi.find(cocok) || f.koas.find(cocok) || lv.find(cocok) || null;
}
function hofAv(x, sz, gid) {
  if (x.dpk) return lambang(x.dpk, sz);
  const o = hofOrang(x, gid || x.gid);
  return o && o.avatar ? `<img class="av avimg" src="av${o.avatar}.webp" alt="" style="width:${sz}px;height:${sz}px">` : avatar(x.nama, sz, x.nim || (o && o.nim));
}

ROUTES.hof = async () => {
  const spk = Array.from({ length: 16 }, () => `<i class="spk" style="left:${Math.random() * 96 + 2}%;top:${Math.random() * 88 + 4}%;animation-delay:${(Math.random() * 2.4).toFixed(2)}s"></i>`).join("");
  shell("Hall of Fame", `<div class="hofhero"><div class="rays"></div>${spk}<img class="hoflogo" src="hof.webp" alt="Hall of Fame — Legends of Anesthesia"><h2>The Eternal Throne</h2><p>Takhta hanya berpindah bila rekornya dilewati</p></div><div id="tkh">${SK(3)}</div>`);
  let h; try { h = await run(hofData); } catch (e) { if ($("#tkh")) $("#tkh").innerHTML = `<p class="muted center">Hall of Fame aktif setelah server diperbarui.</p>`; return; }
  if (!$("#tkh")) return;
  HOF = h; hofGambar(); hofKudeta(h.sil); hofKejar();
};

function hofGambar() {
  const { sil, raid, d } = HOF, raja = sil.kuis[sil.kuis.length - 1];
  const pemenang = raid.filter(x => x.menang).sort((a, b) => String(a.gid).localeCompare(String(b.gid)))[0];
  const takhta = TAKHTA.slice(1).map(([k, ic, nama, sat]) => {
    const x = sil[k][sil[k].length - 1];
    if (!x) return k === "battle" ? "" : `<div class="tk kosong"><span class="tkic">${ic}</span><small>${nama}</small><b>Takhta kosong</b><span>Siapa yang pertama?</span></div>`;
    return `<button class="tk" onclick="hofSil('${k}')"><span class="tkic">${ic}</span><small>${nama}</small>${hofAv(x, 46)}<b>${esc(x.nama)}</b><span>${x.n} ${sat}</span><em>${esc(hofGel(x.gel))}</em>${hofTitahDari(x) ? `<q>${esc(hofTitahDari(x))}</q>` : ""}</button>`;
  }).join("");
  const bisaTitah = HOF.titah && S.role === "koas" && TAKHTA.some(([k]) => k !== "guild" && hofSaya(sil[k][sil[k].length - 1]));
  const gels = d.filter(g => g.peserta || g.level).sort((a, b) => String(b.id).localeCompare(String(a.id)));
  $("#tkh").innerHTML = `
  <${raja ? `button onclick="hofSil('kuis')"` : "div"} class="singgasana"><small>👑 THE GRAND SOVEREIGN 👑</small>
    ${raja ? `<div class="rav">${hofAv(raja, 112)}</div><div class="plak"><b>${esc(raja.nama)}</b><span class="rn">${raja.n} poin</span><span>${esc(hofGel(raja.gel))} · ${raja.aktif ? "sedang bertahta" : `bertahta ${raja.lama} gelombang`}</span>${hofTitahDari(raja) ? `<q>${esc(hofTitahDari(raja))}</q>` : ""}<em>Royal Lineage ›</em></div>` : `<div class="plak"><b>Takhta masih kosong</b><span>Raja pertama akan duduk di sini</span></div>`}
  </${raja ? "button" : "div"}>
  <div id="hofkejar"></div>
  ${bisaTitah ? `<button class="titahbtn" onclick="hofTulis()">📜 Tulis titahmu</button>` : ""}
  <div class="tkgrid">${takhta}<div class="tk reaper ${pemenang ? "" : "kosong"}"><img src="ach-reaper.webp" alt=""><small>First Reaper Slayer</small><b>${pemenang ? esc(hofGel(pemenang.nama)) : "Belum ada"}</b><span>${pemenang ? esc(pemenang.peserta.map(n => String(n).split(" ")[0]).join(" · ")) : "FLATLINE belum tumbang"}</span></div></div>
  ${gels.length ? `<h3 class="legh">📚 Hall of Legends</h3><div class="gelpilih">${gels.map((g, i) => `<button data-g="${esc(g.id)}" class="${i ? "" : "on"}" onclick="hofArsip('${esc(g.id)}')">${esc(hofGel(g.nama))}</button>`).join("")}</div><div id="arsip"></div>` : ""}`;
  if (gels.length) hofArsip(gels[0].id);
}

function hofArsip(gid) {
  const g = HOF.d.find(x => String(x.id) === String(gid)), el = $("#arsip"); if (!g || !el) return;
  document.querySelectorAll(".gelpilih button").forEach(b => b.classList.toggle("on", b.dataset.g === String(gid)));
  const r = HOF.raid.find(x => String(x.gid) === String(gid));
  el.innerHTML = `<div class="card hof ${g.aktif ? "aktif" : ""}"><div class="lbh"><b>🗓️ ${esc(hofGel(g.nama))}</b>${g.aktif ? `<span class="bdg hlive">● berlangsung</span>` : `<span class="bdg habadi">🏛️ tercatat abadi</span>`}</div>
  ${g.juara ? `<div class="hrow2">${hofAv(g.juara, 42, g.id)}<div><small>🏆 Quiz Champion</small><b>${esc(g.juara.nama)}</b></div><span class="hval">${g.juara.skor} poin · ${g.juara.hari} hari</span></div>` : ""}
  ${g.level ? `<div class="hrow2">${hofAv(g.level, 42, g.id)}<div><small>${emblem(g.level.xp, 18)} Ascended Legend</small><b>${esc(g.level.nama)}</b></div><span class="hval">${LEVEL[levelDari(g.level.xp)][2]}${bintangTeks(g.level.xp)} · ${g.level.xp} XP</span></div>` : ""}
  ${g.raja ? `<div class="hrow2">${hofAv(g.raja, 42, g.id)}<div><small>⚔️ Duel Overlord</small><b>${esc(g.raja.nama)}</b></div><span class="hval">${g.raja.n} kemenangan</span></div>` : ""}
  ${g.boss && g.boss.length ? `<div class="hboss"><small>⚔️ Boss Executioners</small>${BOSS.filter(b => g.boss.some(x => x.boss === b[0])).map(b => `<div class="hbr">${bossImg(b[0])}<div><b>${b[1]}</b><span>${g.boss.filter(x => x.boss === b[0]).map(x => esc(String(x.nama).split(" ").slice(0, 2).join(" "))).join(" · ")}</span></div></div>`).join("")}</div>` : ""}
  ${g.guild ? `<div class="hrow2">${lambang(g.guild.dpk, 34)}<div><small>${g.aktif ? "Rising Supreme Guild" : "🏰 Supreme Guild"}</small><b>${esc(guildNama(g.guild.dpk))}</b><span class="small muted">${esc((g.guild.anggota || []).map(a => String(a.nama).split(" ")[0]).join(" · "))}</span></div><span class="hval">${g.guild.skor} poin</span></div>` : ""}
  ${g.sempurna ? `<p class="hsemp">💯 ${g.sempurna}× skor sempurna di gelombang ini</p>` : ""}</div>
  ${r ? `<div class="card raidhof ${r.menang ? "menang" : "kalah"}"><img src="raid-boss${r.menang ? 1 : 2}.webp" alt=""><small>RAID FLATLINE</small><b>${r.menang ? "🏆 The Soul Reaper TUMBANG" : "💀 Gugur di tangan FLATLINE"}</b><span>${r.menang ? "Para Reaper Slayer" : "Sisa HP " + (r.hp - r.kena) + " dari " + r.hp + " · yang bertarung"}</span><p>${r.peserta.map(esc).join(" · ") || "—"}</p></div>` : ""}`;
}

function hofSil(k) {
  const t = TAKHTA.find(x => x[0] === k), s = HOF.sil[k].slice().reverse();
  modal(`<div class="silsilah"><h3>${t[1]} ${t[2]} · Royal Lineage</h3>${s.map((x, i) => `<div class="sil ${i ? "" : "kini"}">${hofAv(x, 40)}<div><b>${esc(x.nama)}</b><span class="small muted">${esc(hofGel(x.gel))} · ${i ? `bertahan ${x.lama} gelombang` : "penguasa sekarang"}</span></div><span class="sk">${x.n}</span></div>`).join("")}<button class="btn" onclick="closeModal()">Tutup</button></div>`);
}

// jarak koas ke takhta Raja Kuis
async function hofKejar() {
  if (!S || S.role !== "koas") return;
  const raja = HOF.sil.kuis[HOF.sil.kuis.length - 1]; if (!raja) return;
  let lb; try { lb = await api("leaderboard", { gelombangId: S.gelombangId }); } catch (e) { return; }
  const el = $("#hofkejar"); if (!el) return;
  if (hofSaya(raja)) { el.innerHTML = `<div class="kejar raja"><b>Takhta ini milikmu. Pertahankan! 👑</b></div>`; return; }
  const aku = (lb.total || []).find(x => sameNim(x.nim, S.nim)), poin = aku ? aku.skor : 0, kurang = Math.max(1, raja.n - poin + 1);
  el.innerHTML = `<div class="kejar"><div><b>Poinmu ${poin}</b><span>kurang ${kurang} untuk merebut takhta</span></div><i><u style="width:${Math.min(100, Math.round(poin / raja.n * 100))}%"></u></i></div>`;
}

function hofTulis() {
  modal(`<div class="silsilah"><h3>📜 The Sovereign's Word</h3><p class="small muted">Satu kalimat di bawah namamu, dibaca semua gelombang. Maksimal 80 huruf.</p><input id="titahi" maxlength="80" placeholder="Rebut kalau berani…" value="${esc(hofTitahDari({ nim: S.nim, nama: S.nama }))}"><div class="two"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn" onclick="hofSimpan()">Ukir</button></div></div>`);
}
async function hofSimpan() {
  const teks = $("#titahi").value.trim().slice(0, 80);
  try { HOF.titah = await run(() => api("hofTitahSimpan", { teks })); } catch (e) { return; }
  closeModal(); toast("Titahmu terukir ✨"); hofGambar(); hofKejar();
}

// ---------- avatar abadi: milik juara gelombang lalu tidak bisa dipilih lagi ----------
// pengaman: paling banyak 8 dari 12 avatar yang terkunci (juara terbaru didahulukan)
function hofTerkunci() {
  const m = {};
  store.get("hofAbadi", []).filter(x => x.avatar && String(x.gid) !== String(S.gelombangId) && !sameNim(x.nim, S.nim))
    .sort((a, b) => String(b.gid).localeCompare(String(a.gid)))
    .forEach(x => { if (!m[x.avatar] && Object.keys(m).length < 8) m[x.avatar] = x.nama; });
  return m;
}
function hofPasangKunci() {
  const m = hofTerkunci();
  document.querySelectorAll(".avgrid button:not(.ini)").forEach((b, i) => {
    const n = m[String(i + 1)]; if (!n) return;
    b.classList.add("abadi"); b.setAttribute("onclick", `toast('👑 Avatar ini abadi milik sang juara: ${esc(n).replace(/&#39;/g, "")}', true)`);
  });
}
const hofPilihAsli = pilihAvatar;
pilihAvatar = function () {
  hofPilihAsli(); hofPasangKunci();
  api("hofFoto").then(f => { store.set("hofAbadi", f.abadi); hofPasangKunci(); }).catch(() => {});
};

// ---------- upacara kudeta: takhta direbut koas dari gelombang lain ----------
function hofKudeta(sil) {
  const lama = store.get("hofRaja", {}), baru = {}, pindah = [];
  TAKHTA.forEach(([k, , nama]) => {
    const x = sil[k][sil[k].length - 1]; if (!x) return;
    baru[k] = { key: hofKunci(x), nama: x.nama, gid: x.gid };
    const o = lama[k];
    if (o && o.key !== baru[k].key && String(o.gid) !== String(x.gid)) pindah.push({ takhta: nama, dari: o.nama, x });
  });
  store.set("hofRaja", Object.assign({}, lama, baru));
  if (!pindah.length || document.querySelector(".kudeta")) return;
  const p = pindah[0], el = document.createElement("div");
  el.className = "kudeta";
  el.innerHTML = `<div class="rays"></div><i class="mk">👑</i><small>THRONE CONQUERED</small><h2>${esc(p.takhta)}</h2><s>${esc(p.dari)}</s>${hofAv(p.x, 110)}<b>${esc(p.x.nama)}</b><span>${esc(hofGel(p.x.gel))}</span>${pindah.length > 1 ? `<span>+${pindah.length - 1} takhta lain berpindah</span>` : ""}<button onclick="this.parentNode.remove()">All Hail!</button>`;
  document.body.appendChild(el); konfeti(220);
  try { navigator.vibrate && navigator.vibrate([100, 60, 100, 60, 300]); } catch (e) {}
}
// dicek dari beranda, paling sering tiap 6 jam
async function hofCek() {
  if (!S || Date.now() - store.get("hofCekAt", 0) < 216e5) return;
  store.set("hofCekAt", Date.now());
  try { const d = await api("hallOfFame", {}), f = d.some(g => !g.id) ? await api("hofFoto").catch(() => null) : null; hofKudeta(hofSilsilah(hofNormal(d, f))); } catch (e) {}
}
if (location.hash === "#hof") render(); else if (location.hash === "#home" || !location.hash) hofCek();
