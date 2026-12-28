'use strict';
/* Heryuma PREOP web – inti: kripto, Firestore REST, penyimpanan. Data pasien terenkripsi (AES-GCM, kunci dari kode tim). */
const CFG = { project: 'heryuma-preop', apiKey: 'AIzaSyBKDFfG9x1j7stt2TXIqy0yJ7xWO92VZA0', keepDays: 3 };
const LS = {
  get(k, d) { try { const v = localStorage.getItem('preop.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('preop.' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('preop.' + k); } catch (e) {} },
};
/* ---------- IndexedDB kecil ---------- */
const IDB = (() => {
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => {
      const r = indexedDB.open('preop', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function tx(mode, fn) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('kv', mode); const st = t.objectStore('kv'); const out = fn(st); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); }
  return {
    get: k => tx('readonly', s => s.get(k)),
    set: (k, v) => tx('readwrite', s => s.put(v, k)),
    del: k => tx('readwrite', s => s.delete(k)),
    keys: () => tx('readonly', s => s.getAllKeys()),
    clear: () => tx('readwrite', s => s.clear()),
  };
})();
/* ---------- util ---------- */
const enc = new TextEncoder(), dec = new TextDecoder();
function b64e(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function b64d(s) { const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
async function sha256hex(s) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))); return [...h].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function streamBytes(u8, stream) { const r = new Response(new Blob([u8]).stream().pipeThrough(stream)); return new Uint8Array(await r.arrayBuffer()); }
const gunzip = u8 => streamBytes(u8, new DecompressionStream('gzip'));
function nowIso() { const d = new Date(); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; }
function todayIso(off = 0) { const d = new Date(); d.setDate(d.getDate() + off); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; }
function rid(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, n); }
function deviceId() { let d = LS.get('dev', ''); if (!d) { d = rid(12); LS.set('dev', d); } return d; }

/* ---------- kode tim ---------- */
function normalizeCode(s) {
  if (!s) return '';
  const m = s.toUpperCase().replace(/\s+/g, '').match(/PREOP(?:-[A-Z0-9]{4}){6}/);
  if (m) return m[0];
  const k = s.toLowerCase().match(/kode tim[^\n]*\n\s*\n?([^\n]+)/);
  let raw = s;
  if (k && s.length > 60) { const i = s.toLowerCase().indexOf(k[1]); raw = s.substr(i, k[1].length); }
  const c = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return c.length >= 10 ? c : '';
}
const Team = {
  code: LS.get('code', ''), id: '', key: null,
  async init() {
    if (!this.code) return false;
    this.id = (await sha256hex('id:' + this.code)).slice(0, 24);
    let raw = LS.get('key', '');
    if (!raw) {
      const base = await crypto.subtle.importKey('raw', enc.encode(this.code), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('heryuma-preop-v1'), iterations: 120000, hash: 'SHA-256' }, base, 256);
      raw = b64e(new Uint8Array(bits)); LS.set('key', raw);
    }
    this.key = await crypto.subtle.importKey('raw', b64d(raw), 'AES-GCM', false, ['encrypt', 'decrypt']);
    return true;
  },
  fingerprint() { return this.id.slice(0, 6).toUpperCase(); },
  async set(code) { this.code = code; LS.set('code', code); LS.del('key'); LS.del('stamp'); await IDB.clear(); return this.init(); },
  async leave() { this.code = ''; this.id = ''; this.key = null; ['code', 'key', 'stamp'].forEach(LS.del); await IDB.clear(); },
};
async function seal(u8) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, Team.key, u8)); const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return b64e(out); }
async function openSealed(b64) { const a = b64d(b64); try { return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: a.subarray(0, 12) }, Team.key, a.subarray(12))); } catch (e) { throw new Error('Kode tim tidak cocok dengan data di server.'); } }

/* ---------- login anonim + Firestore REST ---------- */
async function token() {
  let t = LS.get('auth', {});
  if (t.id && Date.now() < t.exp - 120000) return t.id;
  if (t.refresh) {
    try {
      const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + CFG.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(t.refresh) });
      if (r.ok) { const j = await r.json(); t = { id: j.id_token, refresh: j.refresh_token, exp: Date.now() + 1000 * (+j.expires_in || 3600) }; LS.set('auth', t); return t.id; }
    } catch (e) {}
  }
  const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + CFG.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' });
  if (!r.ok) throw new Error('Gagal masuk ke server (' + r.status + ')');
  const j = await r.json(); t = { id: j.idToken, refresh: j.refreshToken, exp: Date.now() + 1000 * (+j.expiresIn || 3600) }; LS.set('auth', t); return t.id;
}
const FS = {
  base() { return `https://firestore.googleapis.com/v1/projects/${CFG.project}/databases/(default)/documents/tim/${Team.id}`; },
  async req(method, path, body, query = '') {
    const r = await fetch(this.base() + path + '?key=' + CFG.apiKey + query, { method, headers: Object.assign({ Authorization: 'Bearer ' + await token() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    if (r.status === 404) return null;
    if (!r.ok) { let m = r.status + ''; try { m = (await r.json()).error.message; } catch (e) {} throw new Error('Server: ' + m); }
    return r.json();
  },
  field(doc, f) { return doc && doc.fields && doc.fields[f] ? doc.fields[f].stringValue || '' : ''; },
  get(path) { return this.req('GET', path); },
  del(path) { return this.req('DELETE', path); },
  put(path, obj) { const fields = {}; for (const k in obj) fields[k] = { stringValue: String(obj[k]) }; return this.req('PATCH', path, { fields }); },
  async list(coll, field) {
    const out = []; let page = '';
    do {
      const j = await this.req('GET', coll, null, '&pageSize=300&mask.fieldPaths=' + field + (page ? '&pageToken=' + encodeURIComponent(page) : ''));
      if (!j) break;
      for (const d of j.documents || []) out.push([decodeURIComponent(d.name.slice(d.name.lastIndexOf('/') + 1)), this.field(d, field)]);
      page = j.nextPageToken || '';
    } while (page);
    return out;
  },
  stamp(kind, day) { return this.put('/info/stamp', { t: Date.now(), k: kind, day: day || '' }).then(() => { try { window.Android && Android.seen && Android.seen(); } catch (e) {} }).catch(() => {}); },
};

/* ---------- data pasien ---------- */
const TITLES = ['tn', 'ny', 'nn', 'an', 'by', 'bayi', 'sdr', 'sdri', 'nona', 'nyonya', 'tuan', 'anak', 'mr', 'mrs', 'baiq', 'lalu', 'i', 'ni', 'made', 'putu', 'kadek', 'komang', 'ketut', 'gede', 'gusti', 'ayu', 'luh', 'wayan', 'nyoman', 'h', 'hj', 'dr'];
function norm(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function pkey(p) { const t = norm(p.name).split(' ').filter(x => x.length >= 2 && !TITLES.includes(x) && !/^\d+$/.test(x)); return t.length ? t.join(' ') : p.id; }
/* cito = ASA ber-"E" (emergency) atau tertulis cito di rencana/diagnosis/jam */
function isCito(p) { return /[1-6]\s*-?\s*\(?E\)?\s*$/i.test(p.asa || '') || /\bc[iy]to(kan)?\b/i.test([p.rencana, p.diagnosis, p.jamOp].join(' ')); }
function asaLevel(p) { const m = (p.asa || '').match(/[1-6]/); return m ? +m[0] : 0; }
function alergiPos(p) { return !!p.alergi && p.alergi.toLowerCase() !== 'tidak ada'; }
function ageMonths(a) {
  a = (a || '').toLowerCase(); let m = 0, any = false, r;
  if ((r = a.match(/(\d+)\s*th/))) { m += 12 * +r[1]; any = true; }
  if ((r = a.match(/(\d+)\s*bln/))) { m += +r[1]; any = true; }
  if (!any && (r = a.match(/(\d+)\s*mgg/))) { m += Math.floor(+r[1] / 4.345); any = true; }
  if (!any && (r = a.match(/(\d+)\s*hr/))) { m += Math.floor(+r[1] / 30.4); any = true; }
  return any ? m : -1;
}
function num(v) { const m = String(v || '').match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(',', '.')) : null; }
function isPed(p) { const m = ageMonths(p.age); return m >= 0 && m < 18 * 12; }
const SUMMARY = [['semua', 'Semua'], ['asa1', 'ASA 1'], ['asa2', 'ASA 2'], ['asa3', 'ASA 3'], ['asa4', 'ASA 4'], ['anak', 'Pediatri'], ['icu', 'Rencana ICU/HCU'], ['darah', 'Siapkan darah'], ['alergi', 'Alergi'], ['belum', 'Belum dijawab']];
function sumMatch(p, k) {
  const plan = ((p.rencanaAnestesi || '') + ' ' + (p.advice || '')).toLowerCase();
  switch (k) {
    case 'asa1': return asaLevel(p) === 1; case 'asa2': return asaLevel(p) === 2; case 'asa3': return asaLevel(p) === 3; case 'asa4': return asaLevel(p) >= 4;
    case 'anak': return isPed(p);
    case 'icu': return /\b(icu|hcu|picu|nicu)\b/.test(plan);
    case 'darah': return /(siapkan darah|sedia\s*\d*\s*(prc|wb|kolf)|siap\s*(prc|darah)|\bprc\b|crossmatch|cross match)/.test(plan);
    case 'alergi': return alergiPos(p);
    case 'belum': return !p.asa;
    default: return true;
  }
}
function flags(p) {
  const red = [], yel = [], L = k => (p.labs && p.labs[k] != null ? num(p.labs[k]) : null), f = d => (Math.round(d * 100) / 100).toString();
  if (alergiPos(p)) red.push('Alergi ' + p.alergi.replace(/^\s*(alergi|riw\w*\s+alergi)\s*:?\s*/i, '').trim());
  const hb = L('Hb'); if (hb != null && hb > 2 && hb < 25) { if (hb < 8) red.push('Hb ' + f(hb) + '↓'); else if (hb < 10) yel.push('Hb ' + f(hb) + '↓'); }
  const plt = L('Plt'); if (plt != null && plt > 1) { if (plt < 100) red.push('Plt ' + f(plt) + '↓'); else if (plt < 150) yel.push('Plt ' + f(plt) + '↓'); }
  const k = L('K'); if (k != null && k > 1 && k < 10 && (k > 5.5 || k < 3)) red.push('K ' + f(k) + (k > 5.5 ? '↑' : '↓'));
  const na = L('Na'); if (na != null && na > 90 && na < 200 && (na < 125 || na > 155)) red.push('Na ' + f(na) + (na < 125 ? '↓' : '↑'));
  const g = L('GDS'); if (g != null && g > 10) { if (g < 70 || g > 300) red.push('GDS ' + f(g) + (g < 70 ? '↓' : '↑')); else if (g > 200) yel.push('GDS ' + f(g) + '↑'); }
  const inr = L('INR'); if (inr != null && inr > 1.5 && inr < 15) red.push('INR ' + f(inr) + '↑');
  const cr = L('Cr'); if (cr != null && cr >= 2 && cr < 30) yel.push('Cr ' + f(cr) + '↑');
  const x = (' ' + [p.diagnosis, p.komorbid, p.rpd, p.rencana, p.rencanaAnestesi, p.advice, p.echo].join(' ') + ' ').toLowerCase();
  const Y = (re, t, neg) => { if (re.test(x) && !(neg && neg.test(x))) yel.push(t); };
  Y(/\b(dm|diabetes|dmt2)\b/, 'DM', /\bdm\s*\(\s*-\s*\)/);
  Y(/\b(ht|hipertensi|hhd)\b/, 'Hipertensi', /\b(ht|hipertensi)\s*\(\s*-\s*\)/);
  Y(/\b(peb|hdk|eklamsia|preeklamsia|pre\s*eklamsia)\b/, 'PEB/HDK');
  Y(/\b(chf|chd|cad|hhd|af|stenosis|regurgitasi|nstemi|stemi|old mi|ef\s*\d{1,2}\s*%|kardiomiopati|riw\w*\s+jantung|penyakit\s+jantung|sakit\s+jantung)\b/, 'Jantung');
  Y(/\b(asma|asthma|ppok|copd|bronkitis)\b/, 'Asma/PPOK', /\basma\s*\(\s*-\s*\)/);
  Y(/\b(ckd|cki|aki|gagal ginjal|hd rutin|hemodialisa)\b/, 'Ginjal');
  Y(/\b(obes\w*)\b/, 'Obesitas');
  Y(/(sulit intubasi|difficult airway|mallampati\s*(iii|iv|3|4)|tumor (leher|laring|faring)|struma|trismus)/, 'Jalan napas sulit?');
  Y(/\b(sepsis|syok|shock)\b/, 'Sepsis/syok');
  Y(/\bc[iy]to\b/, 'Cito');
  const am = ageMonths(p.age); if (am >= 0 && am < 12) yel.push('Bayi < 1 th'); else if (am >= 840) yel.push('Usia ≥ 70');
  return red.map(t => [t, 1]).concat(yel.map(t => [t, 0]));
}
function evStatus(evs, key) { let last = null; for (const e of evs) if (e.key === key && ['batal', 'tunda', 'aktif'].includes(e.type)) last = e; return last && last.type !== 'aktif' ? last : null; }
function evMessage(e) { const who = e.by ? ' (' + e.by + ')' : ''; return e.type === 'batal' ? `⛔ ${e.name}: BATAL${e.text ? ' – ' + e.text : ''}${who}` : e.type === 'tunda' ? `⏸ ${e.name}: DITUNDA${e.text ? ' – ' + e.text : ''}${who}` : e.type === 'aktif' ? `↺ ${e.name}: jadi dioperasi lagi${who}` : `📝 ${e.name}: ${e.text}${who}`; }

/* ---------- sinkron ---------- */
const Sync = {
  busy: false, lastFull: 0,
  async run(force) {
    if (this.busy || !Team.key) return [];
    this.busy = true; const msgs = [];
    try {
      const st = await FS.get('/info/stamp'); const t = FS.field(st, 't');
      const full = force || !t || t !== LS.get('stamp', '') || Date.now() - this.lastFull > 10 * 60000;
      if (!full) return [];
      const limit = todayIso(-CFG.keepDays);
      const remote = await FS.list('/hari', 'p');
      const keep = new Set();
      for (const [iso, p] of remote) {
        if (iso < limit) continue; keep.add(iso);
        const cur = await IDB.get('day:' + iso);
        if (!cur || (p && p > (cur.publishedIso || ''))) {
          const doc = await FS.get('/hari/' + iso); if (!doc) continue;
          const s = JSON.parse(dec.decode(await gunzip(await openSealed(FS.field(doc, 'd')))));
          await IDB.set('day:' + iso, s); try { Extra.recordDay(iso, s); } catch (e) {}
          const tg = iso.slice(8, 10) + '/' + iso.slice(5, 7);
          if (!cur) msgs.push(`📅 Jadwal OK ${tg}: ${s.patients.filter(x => x.include !== false).length} pasien`);
          else { const ok = new Set(cur.patients.map(pkey)); for (const q of s.patients) if (!ok.has(pkey(q))) msgs.push(`➕ Pasien baru ${tg}: ${q.name}${q.rencana ? ' – ' + q.rencana : ''}`); }
        }
        const seen = new Set(LS.get('seen.' + iso, [])); const had = seen.size > 0 || !!cur;
        const evs = [];
        for (const [id, d] of await FS.list('/hari/' + iso + '/ev', 'd')) {
          if (!d) continue; try { const e = JSON.parse(dec.decode(await openSealed(d))); evs.push(e); if (!seen.has(e.id)) { seen.add(e.id); if (had && e.dev !== deviceId()) msgs.push(evMessage(e)); } } catch (e) {}
        }
        evs.sort((a, b) => (a.time < b.time ? -1 : 1));
        await IDB.set('ev:' + iso, evs); LS.set('seen.' + iso, [...seen]);
      }
      for (const k of await IDB.keys()) { const m = String(k).match(/^(day|ev|img):(\d{4}-\d\d-\d\d)/); if (m && !keep.has(m[2])) await IDB.del(k); }
      const duty = {};
      for (const [dev, d] of await FS.list('/tugas/' + todayIso() + '/p', 'd')) { if (!d) continue; try { duty[dev] = JSON.parse(dec.decode(await openSealed(d))); } catch (e) {} }
      LS.set('duty.' + todayIso(), duty);
      for (const m of (await Extra.pullAll()) || []) msgs.push(m);
      if (t) LS.set('stamp', t);
      LS.set('lastSync', nowIso()); this.lastFull = Date.now();
    } finally { this.busy = false; }
    return msgs;
  },
  async days() { const out = []; for (const k of await IDB.keys()) { const m = String(k).match(/^day:(.+)$/); if (m) out.push(m[1]); } return out.sort(); },
  async event(iso, type, p, text) {
    const e = { id: rid(20), type, key: pkey(p), name: p.name, text: (text || '').trim(), by: LS.get('name', ''), time: nowIso(), dev: deviceId() };
    await FS.put('/hari/' + iso + '/ev/' + encodeURIComponent(e.id), { t: e.time, d: await seal(enc.encode(JSON.stringify(e))) });
    FS.stamp(type, iso);
    const evs = (await IDB.get('ev:' + iso)) || []; evs.push(e); await IDB.set('ev:' + iso, evs);
    const seen = LS.get('seen.' + iso, []); seen.push(e.id); LS.set('seen.' + iso, seen);
    return e;
  },
  async duty(name, place) {
    const d = todayIso(), dev = deviceId(), e = { name, place, time: nowIso() };
    await FS.put('/tugas/' + d, { x: '1' });
    await FS.put('/tugas/' + d + '/p/' + encodeURIComponent(dev), { d: await seal(enc.encode(JSON.stringify(e))) });
    FS.stamp('absen', d);
    const all = LS.get('duty.' + d, {}); all[dev] = e; LS.set('duty.' + d, all); LS.set('dutyDone', d);
  },
  async image(iso, name) {
    const k = 'img:' + iso + '/' + name; let b = await IDB.get(k);
    if (!b) { const doc = await FS.get('/hari/' + iso + '/img/' + encodeURIComponent(name)); if (!doc) return null; b = new Blob([await openSealed(FS.field(doc, 'd'))], { type: 'image/jpeg' }); await IDB.set(k, b); }
    return URL.createObjectURL(b);
  },
};

/* ---------- akun (dokter / penata) ---------- */
const Acc = {
  async pwHash(pw, uid) { const base = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']); const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('acc:' + uid), iterations: 60000, hash: 'SHA-256' }, base, 256); return b64e(new Uint8Array(b)); },
  async list() {
    const out = [];
    for (const [uid, d] of await FS.list('/akun', 'd')) { if (!d) continue; try { const a = JSON.parse(dec.decode(await openSealed(d))); a.uid = uid; out.push(a); } catch (e) {} }
    LS.set('accCache', out.map(a => ({ uid: a.uid, name: a.name, role: a.role, pin: !!a.pw })));
    return out;
  },
  async save(a) { const c = Object.assign({}, a); delete c.uid; await FS.put('/akun/' + encodeURIComponent(a.uid), { d: await seal(enc.encode(JSON.stringify(c))) }); },
  async create(name, role, pw) { const a = { uid: rid(12), name: name.trim(), role, created: nowIso() }; if (pw) a.pw = await this.pwHash(pw, a.uid); await this.save(a); return a; },
  async check(a, pw) { return !a.pw || (await this.pwHash(pw, a.uid)) === a.pw; },
  me() { return LS.get('user', null); },
  login(a) { LS.set('user', { uid: a.uid, name: a.name, role: a.role }); LS.set('name', a.name); },
  logout() { LS.del('user'); LS.del('dutyDone'); },
  isDoc() { const u = this.me(); return !!u && u.role === 'dokter'; },
  async pushStats(st) { const u = this.me(); if (!u || !Team.key) return; try { await FS.put('/statkuis/' + encodeURIComponent(u.uid), { d: await seal(enc.encode(JSON.stringify(Object.assign({ name: u.name, at: nowIso() }, st)))) }); } catch (e) {} },
  async pullStats(uid) { try { const d = await FS.get('/statkuis/' + encodeURIComponent(uid)); return d ? JSON.parse(dec.decode(await openSealed(FS.field(d, 'd')))) : null; } catch (e) { return null; } },
  async ping() { const u = this.me(); if (!u || !Team.key || LS.get('pinged', '') === todayIso()) return; try { await FS.put('/aktif/' + encodeURIComponent(u.uid), { d: await seal(enc.encode(JSON.stringify({ at: nowIso() }))) }); LS.set('pinged', todayIso()); } catch (e) {} },
  async lastSeen() { const m = {}; for (const [uid, d] of await FS.list('/aktif', 'd')) { if (!d) continue; try { m[uid] = JSON.parse(dec.decode(await openSealed(d))).at; } catch (e) {} } return m; },
  async remove(uid) { await FS.del('/akun/' + encodeURIComponent(uid)); try { await FS.del('/statkuis/' + encodeURIComponent(uid)); await FS.del('/aktif/' + encodeURIComponent(uid)); } catch (e) {} },
  async allStats() { const out = []; for (const [uid, d] of await FS.list('/statkuis', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); o.uid = uid; out.push(o); } catch (e) {} } return out; },
};

/* ---------- beranda: pengumuman, profil, juara, statistik ---------- */
const Extra = {
  async pullAll() {
    if (!Team.key) return [];
    try { const d = await FS.get('/info/pengumuman'); LS.set('pengumuman', d && FS.field(d, 'd') ? JSON.parse(dec.decode(await openSealed(FS.field(d, 'd')))) : null); } catch (e) {}
    try { const m = {}; for (const [uid, d] of await FS.list('/profil', 'd')) { if (!d) continue; try { m[uid] = JSON.parse(dec.decode(await openSealed(d))); } catch (e) {} } LS.set('profil', m); } catch (e) {}
    try {
      const rows = [];
      for (const [dev, d] of await FS.list('/kuis/' + week() + '/p', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); if (o.w > 0 && o.n) rows.push(o); } catch (e) {} }
      rows.sort((a, b) => b.w - a.w); LS.set('juara', rows.slice(0, 3));
      const lv = LS.get('lvByName', {}); for (const o of rows) lv[norm(o.n)] = o.lv || 0; LS.set('lvByName', lv);
    } catch (e) {}
    try { return typeof pullSocial === 'function' ? await pullSocial() : []; } catch (e) { return []; }
  },
  async postNews(text) { const o = { text: text.trim(), by: LS.get('name', ''), at: nowIso() }; await FS.put('/info/pengumuman', { d: await seal(enc.encode(JSON.stringify(o))) }); FS.stamp('pengumuman', todayIso()); LS.set('pengumuman', o); },
  async clearNews() { await FS.put('/info/pengumuman', { d: '' }); LS.set('pengumuman', null); },
  async setAvatar(av) { const u = Acc.me(); if (!u) return; const o = { av, name: u.name, at: nowIso() }; await FS.put('/profil/' + encodeURIComponent(u.uid), { d: await seal(enc.encode(JSON.stringify(o))) }); const m = LS.get('profil', {}); m[u.uid] = o; LS.set('profil', m); },
  avatarOf(uid, name) { const m = LS.get('profil', {}); if (uid && m[uid]) return m[uid].av; for (const k in m) if (name && norm(m[k].name) === norm(name)) return m[k].av; return null; },
  recordDay(iso, s) {
    const ps = s.patients.filter(p => p.include !== false), a = [0, 0, 0, 0, 0];
    ps.forEach(p => { const l = Math.min(4, asaLevel(p)); a[l]++; });
    const st = LS.get('stats', {}); st[iso] = { n: ps.length, cito: ps.filter(isCito).length, asa: a };
    const keys = Object.keys(st).sort(); while (keys.length > 60) delete st[keys.shift()];
    LS.set('stats', st);
  },
};

/* ---------- v1.12: bagikan jadwal hari ini ke aplikasi Koas Anestesi (khusus akun dokter) ----------
   Kunci koas = SHA-256("preop-koas-v1|" + kode tim + "|" + YYYY-MM): berganti tiap bulan & tidak bisa dipakai
   untuk membuka data tim. Apps Script aplikasi koas menghitung kunci yang sama dan hanya memberikannya ke koas gelombang aktif. */
const KoasShare = {
  // 1.16.6: 'koasOn' = tanggal terakhir saklar berlaku. Dinyalakan pagi/siang → sampai hari ini;
  // dinyalakan sore/malam (≥ 12.00) → sampai besok (hari jaga), supaya tidak mati sebelum jaga selesai.
  until() { return LS.get('koasOn', ''); },
  on() { const u = this.until(); return Acc.isDoc() && !!u && todayIso() <= u; },
  async key(month) { const d = await crypto.subtle.digest('SHA-256', enc.encode('preop-koas-v1|' + Team.code + '|' + month)); return crypto.subtle.importKey('raw', d, 'AES-GCM', false, ['encrypt']); },
  async seal(k, u8) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, u8)); const o = new Uint8Array(12 + ct.length); o.set(iv); o.set(ct, 12); return b64e(o); },
  async imgBytes(iso, name) {
    const b = await IDB.get('img:' + iso + '/' + name); if (b) return new Uint8Array(await b.arrayBuffer());
    const doc = await FS.get('/hari/' + iso + '/img/' + encodeURIComponent(name)); return doc ? openSealed(FS.field(doc, 'd')) : null;
  },
  // kirim jadwal hari ini DAN besok (bila day:besok sudah ada di IDB), masing-masing ke /koas/{iso} + /koas/{iso}/img/…
  async push() {
    if (!Team.key || !Acc.isDoc()) return;
    if (!this.on()) {   // saklar sudah habis masa berlakunya → tarik kembali jadwal yang masih tersimpan untuk koas
      if (this.until()) { LS.set('koasOn', ''); await this.cleanup(true).catch(() => {}); }
      return;
    }
    for (const iso of [todayIso(), todayIso(1)]) { try { await this.pushDay(iso); } catch (e) {} }
    this.cleanup(false).catch(() => {});
  },
  async pushDay(iso) {
    const s = await IDB.get('day:' + iso); if (!s) return;
    const k = await this.key(iso.slice(0, 7)), me = Acc.me() || {};
    const pts = s.patients.filter(p => p.include !== false).map(p => Object.assign({}, p, { _flags: flags(p) }));
    const evs = (await IDB.get('ev:' + iso)) || [];
    const sig = await sha256hex(JSON.stringify([pts.map(p => [p.id, p.name, p.asa, p.rencana, p.rencanaAnestesi, (p.images || []).length]), evs.length]));
    if (LS.get('koasSig.' + iso, '') !== sig) {
      await FS.put('/koas/' + iso, { t: nowIso(), d: await this.seal(k, enc.encode(JSON.stringify({ iso, dr: me.name || '', at: nowIso(), patients: pts, evs }))) });
      LS.set('koasSig.' + iso, sig);
    }
    const done = new Set(LS.get('koasImg.' + iso, []));
    for (const p of pts) for (const r of p.images || []) {
      const name = r.slice(r.indexOf('|') + 1); if (done.has(name)) continue;
      try { const u8 = await this.imgBytes(iso, name); if (u8) { await FS.put('/koas/' + iso + '/img/' + encodeURIComponent(name), { d: await this.seal(k, u8) }); done.add(name); LS.set('koasImg.' + iso, [...done]); } } catch (e) {}
    }
  },
  async delDay(iso) {
    for (const [n] of await FS.list('/koas/' + iso + '/img', 'd')) { try { await FS.del('/koas/' + iso + '/img/' + encodeURIComponent(n)); } catch (e) {} }
    try { await FS.del('/koas/' + iso); } catch (e) {}
    LS.del('koasSig.' + iso); LS.del('koasImg.' + iso);
  },
  // all = false: hanya tanggal yang sudah lewat (hari ini & besok tetap); all = true: saat saklar dimatikan
  async cleanup(all) {
    const today = todayIso();
    for (const [iso] of await FS.list('/koas', 't')) { if (all || iso < today) await this.delDay(iso); }
  },
  async set(on) {
    const night = new Date().getHours() >= 12;
    LS.set('koasOn', on ? todayIso(night ? 1 : 0) : ''); LS.del('koasSig');
    for (const iso of [todayIso(), todayIso(1)]) { LS.del('koasSig.' + iso); LS.del('koasImg.' + iso); }
    if (on) await this.push(); else await this.cleanup(true);
  },
};
