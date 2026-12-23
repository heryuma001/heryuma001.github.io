'use strict';
const APP_VERSION = '1.17.0';
const CHANGELOG = {
  '1.17.0': ['🏆 Skor Penata vs Koas tersimpan|Skor tiap bulan sekarang disimpan permanen, tidak berkurang lagi saat pertandingan lama dibersihkan. Akun dokter bisa melihat skor bulan-bulan sebelumnya di menu Arena.'],
  '1.16.9': ['🔑 Reset PIN penata|Kalau penata lupa PIN, dokter bisa mereset lewat Akun tim. Saat masuk berikutnya, penata diminta membuat PIN baru. XP dan riwayat kuis tetap aman.'],
  '1.16.8': ['🩺 Assessment ASA tampil|Isi assessment PS ASA dari dokter, misalnya "Hipertensi, Riwayat Alergi (manifestasi Anafilaktik)", sekarang tampil di kartu jadwal dan halaman detail pasien.'],
  '1.16.7': ['🩺 Absen OK wajib|Selama jadwal hari ini sudah ada dan belum absen, halaman apa pun yang dibuka diarahkan dulu ke absen OK. Halaman Darurat tetap bisa dibuka langsung. Yang memilih Libur sekarang tampil di kartu Petugas hari ini. Absen yang gagal terkirim karena sinyal dikirim ulang otomatis.'],
  '1.16.6': ['📤 Jadwal ke koas: hari ini & besok|Saklar Jadwal ke koas sekarang mengirim jadwal hari ini dan besok. Kalau dinyalakan malam sebelum jaga, saklar tetap menyala sampai hari jaga selesai, lalu jadwal otomatis ditarik dari aplikasi koas.'],
  '1.16.5': ['🕘 Jam operasi tanpa menit terbaca|Jam yang ditulis seperti "jam 9", "jam8", "jam 12,00", "jam 4 sore", atau "jam 8-10" sekarang muncul sebagai jam operasi (09.00, 08.00, 12.00, 16.00, 08.00).'],
  '1.16.4': ['✅ Rencana tindakan dirapikan untuk semua jenis konsul|Konsul VK, nifas, IGD, dan poli juga ikut dirapikan, misalnya "SC pagi ini jam 08.00 wita" jadi "SC". Usia kehamilan seperti "gr 5-6 minggu" tidak ikut terhapus.'],
  '1.16.3': ['🧹 Rencana tindakan makin bersih|Keterangan seperti "(rencana Kamis, 5 Februari)", "sekitar jam 10", dan "pro ..." di awal kalimat ikut dirapikan. Tanggal dan jam tetap tampil terpisah.'],
  '1.16.2': ['🩺 Kartu jadwal lebih rapi|Diagnosis kembali tampil di kartu pasien. Rencana tindakan tidak lagi bercampur tanggal dan jam, karena tanggal dan jam operasi sudah tampil terpisah. Jam seperti "pk 13.00 wita" sekarang juga terbaca.'],
  '1.16.1': ['🛠 Tombol Terima tantangan diperbaiki|Di aplikasi Android, tombol Terima tantangan (dari koas maupun penata) sebelumnya tidak merespons. Sekarang muncul kotak konfirmasi.'],
  '1.16.0': ['⚔ Arena untuk dokter|Ubin baru di Beranda dokter. Isinya papan skor Penata vs Koas bulan ini, daftar semua pertandingan (penata vs koas dan antar penata) lengkap dengan skor, waktu, dan pemenangnya, plus penata paling sering menang dan koas paling tangguh.'],
  '1.15.2': ['🤫 Ikon lencana rahasia|Enam lencana rahasia sekarang punya gambar sendiri. Gambarnya baru terlihat setelah lencana didapat.'],
  '1.15.1': ['🇬🇧 Nama lencana berbahasa Inggris|Contoh: Unstoppable → Rampage → Godlike, Monthly Champion → Dynasty → Emperor, Centurion → Elite Five Hundred → Thousand Strong, First Blood → Duelist → Warlord. Penjelasan syaratnya tetap berbahasa Indonesia.'],
  '1.15.0': ['⭐ Lencana bertingkat|14 lencana sekarang bisa naik tingkat ★ → ★★ → ★★★, dan namanya ikut berubah. Contoh: Tak Terkalahkan → Rampage → Godlike, Juara Bulanan → Dinasti → Kaisar, Seratus Benar → Lima Ratus Benar → Seribu Benar.', '🔍 Ketuk lencana untuk detail|Ada kelangkaan (Rare, Epic, Legendary), syarat, progres ke tingkat berikutnya, dan tangga tingkatnya.', '🤫 6 lencana rahasia|Tersembunyi sampai kamu mendapatkannya. Ketuk ❓ untuk petunjuk.'],
  '1.14.2': ['💠 Bingkai Mythical beranimasi|Honor: cincin merah-emas berputar dengan mahkota. Glory: sinar matahari berputar dengan api. Immortal: cincin kosmik dengan bintang yang mengorbit.'],
  '1.14.1': ['🎖 Ikon tingkat Mythical|Mythical Honor, Mythical Glory, dan Mythical Immortal sekarang punya lencana sendiri: ETT bermahkota, mesin anestesi berapi emas, dan otak kosmik dengan gelombang EEG.'],
  '1.14.0': ['⭐ Bintang Mythic|Setelah Mythic, tiap 200 XP dapat 1 bintang ★, tanpa batas. Bar XP menunjukkan jarak ke bintang berikutnya.', '👑 3 tingkat baru|Mythical Honor (★25), Mythical Glory (★50), dan Mythical Immortal (★100), masing-masing dengan bingkai avatar baru: Mahkota Honor, Api Glory, Kosmik Immortal.'],
  '1.13.1': ['🖼 Kartu Penata vs Koas bergambar|Papan skor Penata vs Koas di menu Duel sekarang memakai gambar arena: penata di kiri, koas di kanan.'],
  '1.13.0': ['🎓 Battle Penata vs Koas|Di menu Duel ada tombol Tantang koas. Koas yang sedang stase juga bisa menantang penata dari aplikasi Koas Anestesi. Tetap 5 soal yang sama dari topik yang dipelajari bersama.', '🔔 Notifikasi tantangan|Tantangan dan hasil battle dari koas muncul sebagai notifikasi dan angka merah di ubin Duel.', '📊 Skor Penata vs Koas|Papan skor bulanan: berapa kali penata menang lawan koas, dan sebaliknya.'],
  '1.12.0': ['📤 Jadwal ke koas (akun dokter)|Di Akun & pengaturan ada tombol Jadwal ke koas: Nyala/Mati. Jadwal OK hari ini tampil di aplikasi Koas Anestesi untuk belajar, terenkripsi, otomatis mati besok.'],
  '1.11.1': ['🖼 11 lencana baru bergambar|Darah Pertama sampai Penjaga Malam sekarang punya gambar lencana sendiri.'],
  '1.11.0': ['🎖 11 lencana baru|Darah Pertama, Kilat, Tak Terkalahkan, Gladiator (duel); Pemburu Boss, Berlian Pertama, Serba Bisa (boss & penguasaan); Podium Bulanan, Dinasti, Perfeksionis, Penjaga Malam. Total sekarang 25 lencana.', '🔓 Ada yang langsung terbuka|Lencana dari data lama (boss, penguasaan topik, kuis sempurna, Hall of Fame) langsung terbuka kalau syaratnya sudah terpenuhi. Kilat dan Tak Terkalahkan dihitung mulai duel berikutnya.'],
  '1.10.1': ['🏟 Arena duel bergambar|Layar duel dan VS sekarang memakai latar arena kamar operasi.', '👑 Lencana baru bergambar|Lencana Juara Bulanan dan Duelis punya gambar sendiri, begitu juga mahkota di Hall of Fame.', '🔧 Perbaikan duel|Kalau keluar dari layar duel di tengah permainan, soal duel tidak lagi muncul menimpa halaman lain.'],
  '1.10.0': ['🤺 Duel 1 lawan 1|Tantang sesama penata dari menu Duel. Kalian menjawab 5 soal yang sama, 30 detik per soal. Benar lebih banyak menang; kalau seri, yang lebih cepat menang. Pemenang +30 XP, seri +15, kalah tetap +5.', '📆 Musim bulanan|Peringkat sekarang punya tab Bulan ini. Juara 1 tiap bulan diabadikan di Hall of Fame dan dapat lencana 👑 Juara Bulanan.', '🎉 Naik level layar penuh|Naik level sekarang dirayakan dengan animasi layar penuh dan bingkai avatar baru.', '🖼 Bingkai avatar sesuai level|Mulai Lv 2 avatar punya bingkai: Perunggu, Perak, Emas, Zamrud, Rubi, Ametis, sampai Pelangi Mythic. Terlihat di semua tempat.', '🌅 Sapaan sesuai waktu|Kartu sambutan berganti warna pagi, siang, sore, dan malam.', '📳 Getar saat menjawab|HP Android bergetar pendek kalau benar, dua kali kalau salah. Bisa dimatikan di menu Akun.', '📊 Rekap tim untuk dokter|Aktivitas 6 minggu, peta 17 topik, penata yang perlu disapa, dan rincian per penata.'],
  '1.9.2': ['📊 Bar XP lengkap|Sekarang terlihat XP yang sudah terkumpul di level ini dan berapa XP lagi untuk naik ke level berikutnya. Ada di Beranda, Kuis, Akun, dan profil penata.', '✨ XP baru ditandai|Selesai kuis, XP yang baru didapat menyala di bar sehingga kelihatan kemajuannya.'],
  '1.9.1': ['🎨 Ikon penguasaan kasus baru|17 topik kini punya ikon bergambar, dengan bingkai warna sesuai tingkat (Perunggu, Perak, Emas, Berlian).'],
  '1.9.0': ['👤 Profil penata|Ketuk nama atau avatar penata (di Petugas hari ini, Juara, Peringkat) untuk melihat profilnya: level, title, statistik, penguasaan kasus, dan lencana.', '🏅 Penguasaan kasus per topik|17 topik (SC, SAB, GA, airway, laparoskopi, DM, hipertensi, dll.) punya 4 tingkat: Perunggu → Perak → Emas → Berlian. Nama title berubah tiap naik tingkat, misalnya Penusuk Pemula → Master Spinal.', '🎯 Cara naik tingkat|Jawab benar soal topik itu. Perak butuh 15 benar & ≥60%, Emas 30 benar & ≥70%, Berlian 50 benar & ≥80%.', '👑 Logo Dokter Anestesi|Akun dokter kini memakai lambang khusus.'],
  '1.8.0': ['🏠 Beranda & 📅 Jadwal dipisah|Menu bawah sekarang 5: Beranda, Jadwal, Kuis, Darurat, Akun. Beranda berisi ringkasan; jadwal lengkap ada di tab Jadwal.', '📅 Ringkasan operasi di Beranda|Kartu “Operasi hari ini” menampilkan jumlah pasien, cito, ASA ≥3, dan 4 pasien pertama. Ketuk untuk buka jadwal lengkap.', '👹 Boss sekarang beraksi|Boss muncul dengan peringatan & animasi. Jawaban benar = serangan ke boss (8 serangan untuk menang), jawaban salah = boss menyerang balik (3 nyawa).', '🫁 Gelombang kapnografi di kartu sambutan|Animasi EtCO₂ berjalan di kartu sambutan beranda.', '👑 Akun dokter|Dokter tampil dengan title “Dokter Anestesi”, tidak ikut kuis & peringkat, dan punya menu khusus.', '📝 Catatan update lebih jelas|Setiap update kini disertai keterangan singkat seperti ini.'],
  '1.7.0': ['📖 Pembahasan lengkap di akhir setiap kuis', '📚 Bank soal jadi 301 soal kasus praktis', '🎯 Pilihan jawaban dibuat lebih menantang'],
  '1.6.0': ['📚 Bank soal kuis bertambah jadi 214 soal kasus sehari-hari', '👹 Boss mingguan makin bervariasi'],
  '1.5.1': ['🖼 Banner tim OK, gambar lencana & boss baru'],
  '1.5.0': ['✨ Tampilan baru: kartu sambutan & menu ubin', '🔥 Streak kuis harian', '🎖 12 lencana achievement', '👹 Boss tantangan mingguan (XP ganda)', '🎨 Kartu pasien berwarna sesuai ASA'],
  '1.4.2': ['👤 Kartu profil di beranda: ketuk untuk ganti avatar', '🖼 36 avatar baru: tim OK, hewan, dan karakter'],
  '1.4.1': ['🖼 36 avatar baru: tim OK, hewan, dan karakter (robot, samurai, ninja, dll.)', '👑 Avatar khusus dokter dengan bingkai emas'],
  '1.4.0': ['🖼 Foto profil: pilih avatar di menu Akun', '💡 Tips anestesi harian', '🏆 Juara kuis minggu ini', '📢 Pengumuman dari dokter', '📊 Statistik operasi 7 hari', '🎖 Logo level di daftar petugas'],
  '1.3.0': ['🎨 Tampilan baru: menu bawah (Jadwal · Kuis · Darurat · Akun)', '🏖 Pilihan "Libur" saat absen', '⏰ Pengingat absen jam 08.00 (Android)', '❓ Panduan cara pakai di menu Akun'],
  '1.2.0': ['👤 Masuk sebagai Dokter (password) atau Penata (pilih nama, PIN opsional)', '👶 Tombol buka Heryuma PACE untuk pasien anak (Android)', '📊 Hasil kuis tersimpan per akun'],
  '1.1.0': ['👶 Kotak pediatri: ukuran ETT, blade, LMA otomatis dari umur & BB', '🔔 Penanda BARU / BERUBAH di pasien sejak terakhir dibuka', '☀ Rekap pagi berisi jumlah operasi & ASA'],
};
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#main');
const SHELL = /shell=android/.test(location.search) || LS.get('shell', false);
if (/shell=android/.test(location.search)) LS.set('shell', true);
const ST = { day: null, filter: 'semua', q: '', urls: [] };
const PLACES = ['OK 1', 'OK 2', 'OK 3', 'OK 4', 'OK 5', 'OK 6', 'OK 7', 'OK 8', 'OK 9', 'Dokter anestesi'];

function toast(m, ms = 3000) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(() => (t.style.display = 'none'), ms); }
function setTitle(t, back) { $('#title').textContent = t; $('#back').style.display = back ? 'block' : 'none'; document.querySelector('.hlogo').style.display = back ? 'none' : 'block'; }
function go(h) { location.hash = h; }
$('#back').onclick = () => history.length > 1 ? history.back() : go('#/');
function applyLook() { document.documentElement.classList.toggle('dark', LS.get('dark', false)); document.documentElement.style.setProperty('--fs', (16 * LS.get('fs', 1)) + 'px'); }
applyLook();
function points(t, commas) { return (t || '').split(commas ? /\n|;|, (?!\d)/ : /\n|;/).map(s => s.replace(/^[\s\-•*]+/, '').trim()).filter(Boolean); }
// 1.16.2: rencana tanpa keterangan jadwal (tanggal & jam sudah tampil terpisah); jam dibaca juga dari "pk 13.00"
function rClean(r) { return rClean1(rClean1(r)); }
function rClean1(r) {
  if (!r) return '';
  let t = ' ' + r + ' ';
  t = t.replace(/\b(?:rencana\s+)?(?:sekitar\s+)?(?:jam|pukul+|pkl|pk)\.?\s*\d{1,2}(?:\s*[.:,]\s*\d{2})?(?:\s*[-\/]\s*\d{1,2}(?:[.:,]\d{2})?)?\s*(?:wita|wib|wit)?(?:\s*(?:pagi|siang|sore|malam))?(?:\s+ini)?/gi, ' ')
    .replace(/\b\d{1,2}[.:]\d{2}\s*(?:wita|wib|wit)\b/gi, ' ')
    .replace(/\b(?:tgl|tanggal)\.?\s*\d{1,2}\b(?![\/\-.]\d)/gi, ' ')
    .replace(/\b(?:s\s*\/\s*d|sd|tgl|tanggal|pada)\b\.?/gi, ' ')
    .replace(/(^|[^\d])\d{1,2}\s*[\/-]\s*\d{1,2}(?:\s*[\/-]\s*\d{2,4})?(?!\d)(?!\s*(?:minggu|mgg|mg)\b)/gi, '$1 ')
    .replace(/\b\d{1,2}\s+(?:jan|feb|mar|apr|mei|may|jun|jul|agu|ags|aug|sep|okt|oct|nov|des|dec)[a-z]*\.?(?:\s+\d{2,4})?\b/gi, ' ')
    .replace(/\b(?:pagi|siang|sore|malam)\s+ini\b/gi, ' ')
    .replace(/\b(?:besok|bsk|bsok|esok|(?:hari|hr)\s+ini|nanti)\b/gi, ' ').replace(/\s+ini\s*$/i, ' ')
    .replace(/(?<!\d)(?<!\d\s)\b(?:hari\s+)?(?:senin|selasa|rabu|kamis|jum'?at|sabtu|minggu)\b/gi, ' ')
    .replace(/\b(?:sekitar|rencana)\s*(?=[)\/]|\s*$)/gi, ' ')
    .replace(/\(\s*(?:rencana|sekitar)?[\s\/,]*\)/gi, ' ')
    .replace(/^\s*pro\s+/i, ' ')
    .replace(/\b(?:wita|wib|wt|pagi|siang|sore|malam|setelah|sebelum|jam|pukul)\s*\.?\s*$/i, ' ')
    .replace(/\b(?:wita|wib|wt)\b/gi, ' ')
    .replace(/\s+\.\s*$/, ' ')
    .replace(/[,\s]+(?:px|pasien|pasiennya)\s*$/i, ' ')
    .replace(/\s+,/g, ',').replace(/\s+/g, ' ').replace(/,(?:\s*,)+/g, ',').replace(/\s+,/g, ',').replace(/^[,\s]+|[,\s]+$/g, '').trim();
  return t.length >= 2 ? t : r.trim();
}
function jamOf(p) {
  if (p.jamOp) return p.jamOp;
  const r = p.rencana || '';
  let m = /\b(?:pkl|pukul+|jam|pk)\.?\s*(\d{1,2})\s*[.:,]\s*(\d{2})\b/i.exec(r);
  if (m && +m[1] >= 5 && +m[1] <= 23) return String(m[1]).padStart(2, '0') + '.' + m[2];
  m = /\b(?:jam|pukul+|pkl|pk)\.?\s*(\d{1,2})(?![\d.:,]\d)(?:\s*[-\/]\s*\d{1,2})?\s*(pagi|siang|sore|malam)?/i.exec(r);
  if (!m) return '';
  let h = +m[1]; const w = (m[2] || '').toLowerCase();
  if ((w === 'sore' || w === 'malam') && h < 12) h += 12; else if ((w === 'siang' || !w) && h >= 1 && h <= 5) h += 12;
  return h >= 5 && h <= 23 ? String(h).padStart(2, '0') + '.00' : '';
}
function ul(items) { return items.length ? '<ul class="pts">' + items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul>' : ''; }
function flagHtml(p) { return flags(p).map(([t, r]) => `<span class="fl ${r ? 'r' : 'y'}">${r ? '⚠ ' : ''}${esc(t)}</span>`).join(''); }
function dayLabel(iso) { if (iso === todayIso()) return 'Hari ini'; if (iso === todayIso(1)) return 'Besok'; const d = new Date(iso + 'T00:00'); return d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'numeric' }); }

/* ---------- pediatri (rumus PACE) ---------- */
function ped(p) {
  const am = ageMonths(p.age); if (am < 0 || am >= 216) return null;
  const f1 = x => x.toFixed(1).replace('.', ','), r05 = x => Math.floor(x * 2) / 2, ay = am / 12, a = Math.floor(ay), neo = am < 1, w = num(p.bb);
  let ett;
  if (ay >= 16) ett = 'ETT cuff 7,0 – 8,0 • 20 – 23 cm';
  else if (neo) ett = w == null ? 'ETT neonatus: BB belum ada' : 'ETT ' + (w < 1 ? '2,5' : w < 2 ? '3,0' : w < 3 ? '3,0 – 3,5' : '3,5') + (w >= 3 ? ' (cuff 3,0)' : '') + ' • ' + f1(w + 6) + ' cm';
  else { let u, c; if (am < 8) { u = 3.5; c = 3; } else if (am < 18) { u = 4; c = 3.5; } else if (am < 24) { u = 4.5; c = 4; } else { u = r05(a / 4 + 4); c = r05(a / 4 + 3.5); }
    ett = 'ETT ' + f1(u) + ' (cuff ' + f1(c) + ') • ' + (am < 24 ? f1(u * 3) : f1(a / 2 + 12)) + ' cm'; }
  const blade = neo ? (w == null ? 'Miller 0 – 1' : w < 2.5 ? 'Miller 0' : 'Miller 0 – 1') : am < 12 ? 'Miller 1' : ay < 2 ? 'Miller 1 / Mac 1' : ay < 6 ? 'Mac 2 / Miller 1 – 2' : ay < 12 ? 'Mac 2' : ay < 16 ? 'Mac 3' : 'Mac 3 – 4';
  let lma = null; if (w != null) for (const t of [[5, 1, 4], [10, 1.5, 7], [20, 2, 10], [30, 2.5, 14], [50, 3, 20], [70, 4, 30], [100, 5, 40], [1e9, 6, 50]]) if (w < t[0]) { lma = 'LMA ' + String(t[1]).replace('.', ',') + ' (cuff maks ' + t[2] + ' ml)'; break; }
  return [ett, 'Blade ' + blade, lma || '⚠ BB belum ada – LMA & dosis belum bisa dihitung'];
}
function pedHtml(p) { const l = ped(p); return l ? `<div class="pedbox"><b>👶 Pediatri</b>${ul(l)}</div>` : ''; }

/* ---------- avatar ---------- */
const AVATARS = ['🦸', '🧑‍⚕️', '👩‍⚕️', '🦁', '🐯', '🦊', '🐼', '🐨', '🦉', '🐬', '🦄', '🐲'];
const AV_IMG = true;
const AV_N = 36, AV_DR = 100;   // 1-12 hewan & teman, 13-24 tim OK, 25-36 karakter; 100 = khusus dokter
const AV_GROUPS = [['🧑‍⚕️ Tim OK', 12, 24], ['🐾 Teman & hewan', 0, 12], ['🤖 Karakter', 24, 36]];
const AV_BG = ['#3a3fd4,#12c8e0', '#6a2bd9,#c43fe8', '#0aa6c4,#3a3fd4', '#e36414,#f4a261', '#c62828,#e0457b', '#1b7f3b,#12c8e0'];
const FRAMES = ['', 'Perunggu', 'Perak', 'Emas', 'Zamrud', 'Rubi', 'Ametis', 'Pelangi Mythic', 'Mahkota Honor', 'Api Glory', 'Kosmik Immortal'];
function lvOfName(name) { if (!name || isDrName(name)) return -1; const me = Acc.me(); if (me && !Acc.isDoc() && norm(me.name || '') === norm(name)) return lvIdx(Q.get().xp); const v = LS.get('lvByName', {})[norm(name)]; return v == null ? -1 : +v; }
function buzz(p) { if (!LS.get('buzz', true)) return; try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
function avatar(av, name, px, lvF) {   // v1.14.2: Lv 9+ dibungkus bingkai ornamen (fx8–fx10)
  const h = avatar0(av, name, px, lvF), lv = lvF != null ? lvF : lvOfName(name); px = px || 40;
  if (lv < 8 || +av === AV_DR) return h;
  return `<span class="avx fx${Math.min(10, lv)}${px < 34 ? ' sm' : ''}" style="--p:${px}px">${h}${lv >= 10 ? '<i></i>' : ''}</span>`;
}
function avatar0(av, name, px, lvF) {
  px = px || 40; const i = av == null ? -1 : +av;
  if (i === AV_DR) return `<img class="av avdr" src="avatar_dr.webp" style="width:${px}px;height:${px}px" alt="">`;
  const lv = lvF != null ? lvF : lvOfName(name), lf = lv > 0 ? ' lf' + Math.min(10, lv) : '';
  if (i >= 0 && i < AV_N && AV_IMG) return `<img class="av${lf}" src="avatar${i + 1}.webp" style="width:${px}px;height:${px}px" alt="">`;
  const bg = AV_BG[(i >= 0 ? i : (name || 'x').length) % AV_BG.length];
  const inner = i >= 0 ? AVATARS[i % AVATARS.length] : esc((name || '?').replace(/^(dr\.?\s*)/i, '').trim().charAt(0).toUpperCase());
  return `<span class="av${lf}" style="width:${px}px;height:${px}px;font-size:${Math.round(px * 0.5)}px;background:linear-gradient(135deg,${bg})">${inner}</span>`;
}
function tipToday() { const t = window._tips; if (!t || !t.length) return ''; const d = Math.floor(Date.now() / 864e5); return t[d % t.length]; }

/* ---------- penguasaan kasus per topik ---------- */
const MAST_IMG = true;   // true setelah gambar m-<topik>.webp dipasang
const TIERS = [['Perunggu', 5, 0, '#cd7f32'], ['Perak', 15, .6, '#c0c7d4'], ['Emas', 30, .7, '#f5c542'], ['Berlian', 50, .8, '#5ee0ff']];
const MAST = {
  laparoskopi: ['🔭', 'Pengamat Laparoskopi', 'Penjaga Pneumoperitoneum', 'Ahli Insuflasi', 'Master Laparoskopi'],
  obstetri: ['🤰', 'Pendamping Kamar Bersalin', 'Penjaga Ibu & Bayi', 'Ahli Anestesi Obstetri', 'Master Sectio'],
  pediatri: ['👶', 'Sahabat Si Kecil', 'Penjaga Anak', 'Ahli Anestesi Pediatri', 'Master Pediatri'],
  geriatri: ['👴', 'Pendamping Lansia', 'Penjaga Usia Senja', 'Ahli Geriatri', 'Master Geriatri'],
  obesitas: ['⚖️', 'Pemula Pasien Obesitas', 'Penjaga Posisi Ramp', 'Ahli Pasien Obesitas', 'Master Bariatrik'],
  trauma: ['🚑', 'Responder Trauma', 'Penjaga Golden Hour', 'Ahli Resusitasi Trauma', 'Master Trauma'],
  hipertensi: ['📈', 'Pengamat Tensi', 'Penjinak Tekanan', 'Ahli Hemodinamik', 'Master Hipertensi'],
  dm: ['🍬', 'Pengecek Gula', 'Penjaga Glukosa', 'Ahli Diabetes Perioperatif', 'Master Metabolik'],
  jantung: ['❤️', 'Pendengar Irama', 'Penjaga Jantung', 'Ahli Kardiak', 'Master Kardio-Anestesi'],
  paru: ['🫁', 'Penjaga Napas', 'Penakluk Bronkospasme', 'Ahli Paru', 'Master Respirasi'],
  ginjal: ['🫘', 'Pengamat Urin', 'Penjaga Ginjal', 'Ahli Renal', 'Master Nefro-Anestesi'],
  sab: ['💉', 'Penusuk Pemula', 'Penjaga Blok Spinal', 'Ahli Anestesi Regional', 'Master Spinal'],
  ga: ['😴', 'Penidur Pemula', 'Penjaga Kedalaman', 'Ahli Anestesi Umum', 'Master Induksi'],
  airway: ['🌬️', 'Pembuka Jalan Napas', 'Penjaga Airway', 'Ahli Intubasi', 'Master Airway'],
  darurat: ['🚨', 'Siaga Darurat', 'Penjaga Code Blue', 'Ahli Kegawatan', 'Master Resusitasi'],
  rutin: ['✅', 'Penata Teliti', 'Penjaga Keselamatan', 'Ahli Checklist', 'Master Safety'],
  rr: ['🛏️', 'Penjaga RR', 'Pengawal Pemulihan', 'Ahli Recovery', 'Master PACU'] };
function tierOf(top, t) { const [a, c] = (top || {})[t] || [0, 0], r = a ? c / a : 0; let k = -1; TIERS.forEach(([, n, rr], i) => { if (c >= n && r >= rr) k = i; }); return { k, a, c, r }; }
function mastIcon(t, k, px) { const tc = k >= 0 ? TIERS[k][3] : '#888'; return `<span class="mico ${k < 0 ? 'off' : 't' + k}" style="--tc:${tc};width:${px}px;height:${px}px">${MAST_IMG ? `<img src="m-${t}.webp" alt="">` : `<span style="font-size:${Math.round(px * .5)}px">${MAST[t][0]}</span>`}</span>`; }
function mastGrid(top, mine) {
  const keys = Object.keys(MAST).sort((x, y) => { const X = tierOf(top, x), Y = tierOf(top, y); return Y.k - X.k || Y.c - X.c; });
  return `<div class="mgrid">${keys.map(t => { const { k, a, c, r } = tierOf(top, t), nx = TIERS[k + 1];
    const prog = nx ? Math.min(1, c / nx[1]) : 1;
    return `<div class="mcard ${k < 0 ? 'off' : ''}">${mastIcon(t, k, 46)}<b>${k >= 0 ? MAST[t][k + 1] : TOPICS[t]}</b><span class="mu">${k >= 0 ? TIERS[k][0] + ' · ' + TOPICS[t] : 'Belum terbuka'}</span>${mine || a ? `<div class="bar sm"><i style="width:${prog * 100}%"></i></div><span class="mu">${c} benar${a ? ' · ' + Math.round(r * 100) + '%' : ''}${nx ? ` → ${TIERS[k + 1][0]}: ${nx[1]} benar${nx[2] ? ', ≥' + nx[2] * 100 + '%' : ''}` : ' · tingkat tertinggi'}</span>` : ''}</div>`; }).join('')}</div>`;
}
function checkMast() {
  if (Acc.isDoc()) return; const s = Q.get(); s.mast = s.mast || {}; const up = [];
  for (const t in MAST) { const { k } = tierOf(s.top, t); if (k > (s.mast[t] == null ? -1 : s.mast[t])) { s.mast[t] = k; up.push([t, k]); } }
  if (!up.length) return; Q.set(s);
  const ov = document.createElement('div'); ov.className = 'ovl';
  ov.innerHTML = `<div class="card achpop"><div class="h2">🏅 Penguasaan naik!</div>${up.map(([t, k]) => `<div class="achnew">${mastIcon(t, k, 84)}<b>${MAST[t][k + 1]}</b><span class="mu">${TIERS[k][0]} · ${TOPICS[t]}</span></div>`).join('')}<button class="btn">Mantap!</button></div>`;
  ov.querySelector('.btn').onclick = () => ov.remove(); document.body.appendChild(ov);
}
function bestTitle(top) { let best = null; for (const t in MAST) { const { k, c } = tierOf(top, t); if (k >= 0 && (!best || k > best.k || (k === best.k && c > best.c))) best = { t, k, c }; } return best ? MAST[best.t][best.k + 1] : ''; }
function userLink(n) { return `data-n="${esc(n)}" onclick="event.stopPropagation();openUser(this.dataset.n)"`; }
function openUser(n) { if (!n) return; go('#/u/' + encodeURIComponent(n)); }
function syncStats() { const q2 = Q.get(); Acc.pushStats({ duel: { w: q2.dw || 0, l: q2.dl || 0, d: q2.dd || 0 }, mch: q2.mch || [], xp: q2.xp, ans: q2.ans, cor: q2.cor, ok: q2.ok, top: q2.top, lv: lvIdx(q2.xp), ach: q2.ach || {}, achT: q2.achT || {}, best: q2.best || 0, boss: Object.keys(q2.boss || {}).length, days: Object.keys(q2.days || {}).length }); }
async function pageUser(name) {
  setTitle('👤 Profil', true);
  const me = Acc.me() || {}; if (norm(name) === norm(me.name || '')) return go('#/profil');
  const av = Extra.avatarOf(null, name);
  if (isDrName(name)) { main.innerHTML = `<div class="lvcard doc" style="padding:20px">${avatar(av, name, 96)}<div style="font-size:1.3rem;font-weight:800;margin-top:8px">${esc(name)}</div><div class="row" style="justify-content:center;gap:6px">${drBadge(34)}<b>Dokter Anestesi</b></div></div>`; return; }
  main.innerHTML = `<div class="lvcard" style="padding:20px">${avatar(av, name, 96)}<div style="font-size:1.3rem;font-weight:800;margin-top:8px">${esc(name)}</div><div class="mu" style="color:#cfd3ff">Memuat profil…</div></div>`;
  let acc = (LS.get('accCache', []) || []).find(a => norm(a.name) === norm(name)); if (!acc) try { acc = (await Acc.list()).find(a => norm(a.name) === norm(name)); } catch (e) {}
  const st = acc ? await Acc.pullStats(acc.uid) : null;
  if (!st || !st.ans) { main.innerHTML = `<div class="lvcard" style="padding:20px">${avatar(av, name, 96)}<div style="font-size:1.3rem;font-weight:800;margin-top:8px">${esc(name)}</div><div style="color:#cfd3ff">Belum ada data kuis.</div></div>`; return; }
  const li = lvIdx(st.xp || 0), bt = bestTitle(st.top), ach = st.ach || {}; { const m = LS.get('lvByName', {}); m[norm(name)] = li; LS.set('lvByName', m); }
  main.innerHTML = `<div class="lvcard" style="padding:20px">${avatar(av, name, 96)}<div style="font-size:1.3rem;font-weight:800;margin-top:8px">${esc(name)}</div>${bt ? `<div class="ttl">🏅 ${esc(bt)}</div>` : ''}<div class="row" style="justify-content:center"><img src="${lvIcon(li)}" style="width:34px;height:34px"> Lv ${li + 1} · ${LEVELS[li][1]}${starTxt(st.xp)}</div>${xpBar(st.xp, { dark: 1 })}</div>
  <div class="pstat"><span><b>${st.ans}</b>jawaban</span><span><b>${Math.round(st.cor * 100 / st.ans)}%</b>benar</span><span><b>🔥${st.best || 0}</b>streak terbaik</span><span><b>⚔${st.boss || 0}</b>boss</span><span><b>🤺${(st.duel || {}).w || 0}</b>menang duel</span></div>${crownsHtml(name)}
  <div class="sec">🏅 Penguasaan kasus</div>${mastGrid(st.top, false)}
  <div class="sec">🎖 Lencana (${achVis().filter(i => ach[ACH[i][0]]).length}/${achVis().length})</div><div class="achgrid">${achVis().map(i => achCard(i, ach, st.achT || {}, 44, false)).join('')}</div>
  <p class="mu">Terakhir aktif kuis: ${esc((st.at || '').replace('T', ' ').slice(0, 16))}</p>`;
  bindAch(main, st, ach, st.achT || {}, false);
}
/* ---------- penanda BARU / BERUBAH ---------- */
function sig(p) { return [p.rencana, p.rencanaAnestesi, p.asa, p.jamOp, p.dpjp].join('|'); }
function snapOf(iso) { return LS.get('snap.' + iso, null); }
function markSeen(iso, ps) { const s = snapOf(iso) || {}; for (const p of ps) s[pkey(p)] = sig(p); LS.set('snap.' + iso, s); }
function newness(iso, p) { const s = snapOf(iso); if (!s) return ''; const k = pkey(p); return !(k in s) ? 'new' : s[k] !== sig(p) ? 'chg' : ''; }

/* ---------- panduan pasang ---------- */
function installGuide() {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (SHELL || standalone) return '';
  if (ios) {
    const notSafari = /CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line\//.test(navigator.userAgent);
    if (notSafari) return `<div class="guide"><b>Buka di Safari dulu</b><br>Link ini terbuka di browser lain. Supaya bisa dipasang di layar utama, buka lewat <b>Safari</b>.<a class="btn" href="x-safari-https://heryuma001.github.io/preop/app/">🧭 Buka di Safari</a><button class="btn o" onclick="navigator.clipboard.writeText('https://heryuma001.github.io/preop/app/').then(()=>toast('Link disalin. Buka Safari lalu tempel.'))">📋 Salin link</button></div>`;
    return `<div class="guide"><b>📲 Pasang PREOP di layar utama iPhone</b>
      <div class="step"><span>1</span><div>Ketuk tombol <b>Bagikan</b> <span class="ico">⬆︎</span> di bawah layar Safari (kotak dengan panah ke atas).</div></div>
      <div class="step"><span>2</span><div>Geser ke bawah, pilih <b>"Tambah ke Layar Utama"</b> <span class="ico">⊕</span> (Add to Home Screen).</div></div>
      <div class="step"><span>3</span><div>Ketuk <b>Tambah</b> di pojok kanan atas.</div></div>
      <div class="step"><span>4</span><div>Tutup Safari, lalu buka <b>PREOP</b> dari ikon baru di layar utama dan masukkan kode tim.</div></div>
      <div class="arrow">⬇︎</div><span class="mu">Update aplikasi masuk otomatis setiap dibuka, tidak perlu pasang ulang.</span></div>`;
  }
  return '';
}

/* ---------- halaman awal (kode tim) ---------- */
function pageSetup() {
  setTitle('Heryuma PREOP', false);
  const g = installGuide();
  main.innerHTML = (BANNER_IMG ? `<div class="hero"><img src="banner.webp" class="banner" alt=""><img src="logo.png" class="herologo" alt=""></div>` : `<img src="logo.png" alt="" style="display:block;width:46%;max-width:220px;margin:0 auto 8px;border-radius:16px">`) + `${g}${g ? `<button class="btn o" id="skip" onclick="this.remove();document.getElementById('form').style.display='block'">Pakai di Safari saja (tanpa dipasang)</button>` : ''}<div class="card" id="form" style="display:${g ? 'none' : 'block'}"><div class="h2">Sambungkan ke tim</div><p class="mu">Masukkan <b>kode tim</b> yang dibagikan dokter anestesi. Jadwal pasien hanya bisa dibuka dengan kode ini dan tersimpan terenkripsi.</p>
  <label>Kode tim</label><textarea id="code" rows="2" placeholder="PREOP-XXXX-… atau tempel pesan dari dokter"></textarea>
  <button class="btn" id="go">Sambungkan</button><div id="err" class="mu"></div></div>`;
  $('#go').onclick = async () => {
    const c = normalizeCode($('#code').value);
    if (!c) { $('#err').textContent = '⚠ Kode tim tidak terbaca. Tempel lagi kode dari dokter.'; return; }
    $('#go').textContent = 'Menyambungkan…'; $('#go').disabled = true;
    try { await Team.set(c); if (window.Android && Android.setTeamCode) try { Android.setTeamCode(c); } catch (e) {} await Sync.run(true); toast('☁ Tersambung (ID tim ' + Team.fingerprint() + ')'); go('#/'); render(); }
    catch (e) { $('#err').textContent = '⚠ ' + e.message; $('#go').textContent = 'Sambungkan'; $('#go').disabled = false; }
  };
}

/* ---------- masuk: dokter / penata ---------- */
async function pageLogin() {
  setTitle('Masuk', false);
  main.innerHTML = `<img src="logo.png" alt="Heryuma PREOP" style="display:block;width:64%;max-width:280px;margin:4px auto 10px;border-radius:18px"><div class="h2" style="margin:10px 0">Masuk sebagai</div>
    <button class="btn" style="padding:22px;font-size:1.15rem" id="rd">🩺 Dokter anestesi</button>
    <button class="btn" style="padding:22px;font-size:1.15rem;background:linear-gradient(110deg,#0aa6c4,#12c8e0)" id="rp">💉 Penata</button><p class="mu" id="st">Memuat daftar akun…</p>`;
  let accs = LS.get('accCache', []);
  try { accs = await Acc.list(); $('#st').textContent = ''; } catch (e) { $('#st').textContent = '⚠ Offline: memakai daftar tersimpan.'; }
  $('#rd').onclick = () => loginDoc(accs.find(a => a.role === 'dokter'));
  $('#rp').onclick = () => loginPenata(accs.filter(a => a.role === 'penata'));
}
function loginDoc(a) {
  setTitle('Dokter anestesi', true);
  if (!a) {
    main.innerHTML = `<div class="card"><div class="h2">Buat akun dokter</div><p class="mu">Hanya satu akun dokter. Password dibuat sekarang dan dipakai setiap masuk.</p>
      <label>Nama</label><input id="n" value="dr. "><label>Password baru</label><input id="p1" type="password"><label>Ulangi password</label><input id="p2" type="password"><button class="btn" id="ok">Buat & masuk</button><div id="er" class="mu"></div></div>`;
    $('#ok').onclick = async () => {
      const n = $('#n').value.trim(), p1 = $('#p1').value, p2 = $('#p2').value;
      if (n.length < 3) return ($('#er').textContent = '⚠ Isi nama');
      if (p1.length < 4) return ($('#er').textContent = '⚠ Password minimal 4 karakter');
      if (p1 !== p2) return ($('#er').textContent = '⚠ Password tidak sama');
      $('#ok').textContent = 'Menyimpan…';
      try { const acc = await Acc.create(n, 'dokter', p1); Acc.login(acc); afterLogin(); } catch (e) { $('#er').textContent = '⚠ ' + e.message; $('#ok').textContent = 'Buat & masuk'; }
    };
    return;
  }
  main.innerHTML = `<div class="card"><div class="h2">${esc(a.name)}</div><label>Password</label><input id="p" type="password" autofocus><button class="btn" id="ok">Masuk</button><div id="er" class="mu"></div><button class="btn sm o" id="fg">Lupa password?</button></div>`;
  $('#fg').onclick = () => {
    main.innerHTML = `<div class="card"><div class="h2">Reset password dokter</div><p class="mu">Masukkan <b>kode tim lengkap</b> sebagai bukti, lalu buat password baru.</p><label>Kode tim</label><textarea id="kc" rows="2"></textarea><label>Password baru</label><input id="p1" type="password"><label>Ulangi</label><input id="p2" type="password"><button class="btn" id="ok2">Simpan & masuk</button><div id="er2" class="mu"></div></div>`;
    $('#ok2').onclick = async () => {
      if (normalizeCode($('#kc').value) !== Team.code) return ($('#er2').textContent = '⚠ Kode tim tidak cocok');
      if ($('#p1').value.length < 4 || $('#p1').value !== $('#p2').value) return ($('#er2').textContent = '⚠ Password minimal 4 karakter dan harus sama');
      a.pw = await Acc.pwHash($('#p1').value, a.uid); await Acc.save(a); Acc.login(a); afterLogin();
    };
  };
  const go2 = async () => { $('#ok').textContent = 'Memeriksa…'; if (await Acc.check(a, $('#p').value)) { Acc.login(a); afterLogin(); } else { $('#er').textContent = '⚠ Password salah'; $('#ok').textContent = 'Masuk'; } };
  $('#ok').onclick = go2; $('#p').onkeydown = e => { if (e.key === 'Enter') go2(); };
}
function loginPenata(list) {
  setTitle('Penata', true);
  list.sort((x, y) => x.name.localeCompare(y.name));
  main.innerHTML = `<div class="h2">Pilih nama Anda</div>${list.map((a, i) => `<button class="btn o" data-i="${i}" style="text-align:left">💉 ${esc(a.name)}${a.pw ? ' 🔒' : ''}</button>`).join('') || '<p class="mu">Belum ada akun penata.</p>'}
    <button class="btn" id="nw">＋ Nama baru</button>`;
  main.querySelectorAll('[data-i]').forEach(b => (b.onclick = () => {
    const a = list[+b.dataset.i];
    if (!a.pw && a.pinReset) {
      main.innerHTML = `<div class="card"><div class="h2">${esc(a.name)}</div><p class="mu">PIN Anda sudah direset dokter. Buat PIN baru.</p><label>PIN baru (4–6 angka)</label><input id="p1" type="password" inputmode="numeric" maxlength="6"><label>Ulangi PIN</label><input id="p2" type="password" inputmode="numeric" maxlength="6"><button class="btn" id="ok">Simpan & masuk</button><div id="er" class="mu"></div></div>`;
      $('#ok').onclick = async () => {
        const p1 = $('#p1').value.trim(); if (!/^\d{4,6}$/.test(p1)) return ($('#er').textContent = '⚠ PIN 4–6 angka'); if (p1 !== $('#p2').value.trim()) return ($('#er').textContent = '⚠ PIN tidak sama');
        $('#ok').textContent = 'Menyimpan…';
        try { a.pw = await Acc.pwHash(p1, a.uid); delete a.pinReset; await Acc.save(a); Acc.login(a); afterLogin(); } catch (e) { $('#er').textContent = '⚠ ' + e.message; $('#ok').textContent = 'Simpan & masuk'; }
      };
      return;
    }
    if (!a.pw) { Acc.login(a); afterLogin(); return; }
    main.innerHTML = `<div class="card"><div class="h2">${esc(a.name)}</div><label>PIN</label><input id="p" type="password" inputmode="numeric" maxlength="6"><button class="btn" id="ok">Masuk</button><div id="er" class="mu"></div></div>`;
    $('#ok').onclick = async () => { if (await Acc.check(a, $('#p').value)) { Acc.login(a); afterLogin(); } else $('#er').textContent = '⚠ PIN salah'; };
  }));
  $('#nw').onclick = () => {
    main.innerHTML = `<div class="card"><div class="h2">Akun penata baru</div><label>Nama</label><input id="n" placeholder="mis. Andi"><label>PIN 4 angka (boleh kosong)</label><input id="p" type="password" inputmode="numeric" maxlength="6" placeholder="kosongkan bila tanpa PIN">
      <p class="mu">Dengan PIN, akun & XP kuis Anda tidak bisa dipakai orang lain.</p><button class="btn" id="ok">Buat & masuk</button><div id="er" class="mu"></div></div>`;
    $('#ok').onclick = async () => {
      const n = $('#n').value.trim(), pin = $('#p').value.trim();
      if (n.length < 2) return ($('#er').textContent = '⚠ Isi nama');
      if (list.some(a => norm(a.name) === norm(n))) return ($('#er').textContent = '⚠ Nama sudah ada, pilih dari daftar');
      if (pin && !/^\d{4,6}$/.test(pin)) return ($('#er').textContent = '⚠ PIN 4–6 angka');
      $('#ok').textContent = 'Menyimpan…';
      try { const acc = await Acc.create(n, 'penata', pin); Acc.login(acc); afterLogin(); } catch (e) { $('#er').textContent = '⚠ ' + e.message; $('#ok').textContent = 'Buat & masuk'; }
    };
  };
}
async function afterLogin() {
  const u = Acc.me(); try { window.Android && Android.setRole && Android.setRole(u.role); } catch (e) {}
  LS.set('seenVer', APP_VERSION);   // panduan dulu, jendela "Yang baru" tidak menimpa
  const st = await Acc.pullStats(u.uid); const loc = Q.get();
  if (st && (st.xp || 0) > (loc.xp || 0)) Q.set(Object.assign(loc, { xp: st.xp, ok: st.ok || {}, ans: st.ans || 0, cor: st.cor || 0, top: st.top || {}, ach: Object.assign({}, st.ach || {}, loc.ach || {}), best: Math.max(st.best || 0, loc.best || 0) }));
  toast('Selamat datang, ' + u.name); go('#/'); render(); LS.del('pinged'); Acc.ping();
  if (!LS.get('tour.' + u.uid, false)) { LS.set('tour.' + u.uid, true); setTimeout(() => tour(u.role), 600); }
}

/* ---------- absen petugas ---------- */
function dutyCard() {
  const duty = LS.get('duty.' + todayIso(), {}), by = {};
  const libur = [];
  for (const k in duty) { const e = duty[k]; if (e.place === 'Libur') { libur.push(e.name); continue; } if (!e.place || e.place === '-') continue; (by[e.place] = by[e.place] || []).push(e.name); }
  const lvn = LS.get('lvByName', {});
  const who = n => `<span class="who" ${userLink(n)}>${avatar(Extra.avatarOf(null, n), n, 28)}<span>${esc(n)}</span>${isDrName(n) ? `<span class="lvmini drm">${drBadge(20)}</span>` : lvn[norm(n)] != null ? `<img src="${lvIcon(lvn[norm(n)])}" class="lvmini" alt="">` : ''}</span>`;
  const rows = PLACES.filter(p => by[p]).map(p => `<div class="row" style="align-items:flex-start;margin:4px 0"><b style="min-width:104px;padding-top:4px">${esc(p)}</b><span class="grow">${by[p].map(who).join('')}</span></div>`).join('')
    + (libur.length ? `<div class="row" style="align-items:flex-start;margin:4px 0"><b style="min-width:104px;padding-top:4px">🏖 Libur</b><span class="grow">${libur.map(who).join('')}</span></div>` : '');
  return `<div class="card"><div class="row"><b class="grow">👥 Petugas hari ini</b><button class="btn sm o" onclick="checkIn(true)">Ubah</button></div>${rows || '<div class="mu">Belum ada yang absen.</div>'}</div>`;
}
function checkIn(force) {
  if (!force && LS.get('dutyDone', '') === todayIso()) return;
  setTitle('Absen hari ini', true);
  let pick = '';
  main.innerHTML = `<div class="card"><div class="h2">Selamat bertugas, ${esc(LS.get('name', ''))} 👋</div>
  <label>Tugas hari ini</label><div class="grid2">${PLACES.map(p => `<button class="chip" data-p="${p}">${p}</button>`).join('')}<button class="chip" data-p="Libur">🏖 Libur</button></div>
  <button class="btn" id="ok">Simpan</button></div>`;
  main.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => { pick = b.dataset.p; main.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b)); }));
  $('#ok').onclick = async () => {
    const nm = LS.get('name', ''); if (!pick) { toast('Pilih tugas hari ini'); return; }
    $('#ok').textContent = 'Menyimpan…';
    if (pick !== 'Libur') { const dk = 'dutyLog.' + ((Acc.me() || {}).uid || 'x'), dl = LS.get(dk, {}); dl[todayIso()] = 1; LS.set(dk, dl); }
    try { await Sync.duty(nm, pick); LS.del('dutyPending'); }
    catch (e) { LS.set('dutyPending', { d: todayIso(), name: nm, place: pick }); LS.set('dutyDone', todayIso()); toast('📶 Absen tersimpan di HP, dikirim otomatis begitu sinyal ada'); }
    try { window.Android && Android.setDuty && Android.setDuty(todayIso()); } catch (e) {}
    go('#/'); render();
  };
}

/* ---------- beranda ---------- */
function tiles(list, cols) { return `<div class="tgrid ${cols === 4 ? 't4' : ''}">${list.map(([ic, l, act, nb]) => `<button class="tile" data-act="${act}"><span class="ic">${ic}</span>${l}${nb ? `<i class="nb">${nb}</i>` : ''}</button>`).join('')}</div>`; }
function bindTiles() { main.querySelectorAll('.tile[data-act]').forEach(t => (t.onclick = () => { const a = t.dataset.act; if (a[0] === '#') return go(a); if (a === 'boss') return bossIntro(); if (a === 'bossinfo') return bossIntro(true); if (a === 'news') return newsDialog(); if (a === 'stat') { const e = $('#stat'); e ? e.scrollIntoView({ behavior: 'smooth' }) : toast('Belum ada data operasi'); return; } if (a === 'impor') { if (window.Android && Android.openDoctor) Android.openDoctor(); else toast('Impor chat ada di aplikasi Android dokter'); } })); }
async function pageJadwal() {
  setTitle('📅 Jadwal operasi', false);
  const days = await Sync.days();
  const upcoming = days.filter(d => d >= todayIso(-1));
  if (!ST.day || !days.includes(ST.day)) ST.day = upcoming.find(d => d >= todayIso()) || upcoming[upcoming.length - 1] || days[days.length - 1] || null;
  let h = '';
  if (!ST.day) {
    main.innerHTML = h + `<div class="card"><b>Belum ada jadwal.</b><p class="mu">Jadwal muncul otomatis begitu dokter membagikannya (dicek tiap ±1 menit).${LS.get('lastSync', '') ? '<br>Cek terakhir: ' + LS.get('lastSync', '').replace('T', ' ') : ''}</p><button class="btn" onclick="refresh(true)">↻ Cek jadwal sekarang</button></div>`;
    return;
  }
  const s = await IDB.get('day:' + ST.day), evs = (await IDB.get('ev:' + ST.day)) || [];
  const ps = s.patients.filter(p => p.include !== false);
  if (!snapOf(ST.day)) markSeen(ST.day, ps);
  const nNew = ps.filter(p => newness(ST.day, p) === 'new').length, nChg = ps.filter(p => newness(ST.day, p) === 'chg').length;
  if (days.length > 1) h += `<div class="chips">${days.map(d => `<button class="chip ${d === ST.day ? 'on' : ''}" onclick="ST.day='${d}';render()">${dayLabel(d)}</button>`).join('')}</div>`;
  h += `<div class="h2" style="margin-top:8px">Operasi ${esc(s.title || ST.day)}</div><div class="mu">${ps.length} pasien${s.publishedIso ? ' · diperbarui ' + esc(s.publishedIso.replace('T', ' ').slice(0, 16)) : ''}</div>`;
  h += `<div class="chips">${SUMMARY.map(([k, l]) => { const n = k === 'semua' ? ps.length : ps.filter(p => sumMatch(p, k)).length; return n || k === 'semua' ? `<button class="chip ${ST.filter === k ? 'on' : ''}" onclick="ST.filter='${k}';render()">${l}${k === 'semua' ? '' : ' (' + n + ')'}</button>` : ''; }).join('')}</div>`;
  if (nNew + nChg) h += `<div class="card news"><div class="row"><b class="grow">🔔 Sejak terakhir dibuka: ${nNew ? nNew + ' pasien baru' : ''}${nNew && nChg ? ' · ' : ''}${nChg ? nChg + ' berubah' : ''}</b><button class="btn sm o" id="rd">Tandai dibaca</button></div></div>`;
  h += `<input id="q" placeholder="🔍 Cari nama, No. RM, dokter" value="${esc(ST.q)}" style="margin:6px 0"><div id="list"></div>`;
  main.innerHTML = h;
  if ($('#rd')) $('#rd').onclick = () => { markSeen(ST.day, ps); render(); };
  const list = $('#list');
  const fill = () => {
    const q = norm(ST.q); let n = 0, out = '';
    for (const p of ps) {
      if (!sumMatch(p, ST.filter)) continue;
      if (q && !q.split(' ').every(w => norm([p.name, p.rm, p.dpjp, p.rencana, p.ruangan, p.rencanaAnestesi, p.advice].join(' ')).includes(w))) continue;
      n++;
      const key = pkey(p), stt = evStatus(evs, key), notes = evs.filter(e => e.key === key && e.type === 'note');
      const sub = [p.age, p.rm ? 'RM ' + p.rm : '', p.ruangan].filter(Boolean).join(' • ');
      let rad = 0, ekg = 0; (p.images || []).forEach(i => (i.startsWith('ekg|') ? ekg++ : rad++));
      const nw = newness(ST.day, p);
      out += `<div class="card pc pa${p.asa ? Math.min(4, asaLevel(p)) : 0} ${stt ? 'strike' : ''} ${nw}" onclick="go('#/p/${ST.day}/${encodeURIComponent(p.id)}')"><div class="row">${jamOf(p) ? `<span class="jam">${esc(jamOf(p))}</span>` : ''}<b class="grow pname">${n}. ${esc(p.name || '(tanpa nama)')}</b>${nw ? `<span class="tag ${nw}">${nw === 'new' ? 'BARU' : 'BERUBAH'}</span>` : ''}${p.asa ? `<span class="asa asa${Math.min(4, asaLevel(p))}">ASA ${esc(p.asa)}</span>` : ''}</div>
        ${sub ? `<div class="mu">${esc(sub)}</div>` : ''}<div>${flagHtml(p)}</div>${p.komorbid ? `<div style="font-weight:600;color:#b45309">PS ASA ${esc(p.asa || '?')}: ${esc(p.komorbid)}</div>` : ''}${ul([p.diagnosis ? 'Dx: ' + p.diagnosis : 'Dx: belum terbaca', p.rencana ? 'Pro: ' + rClean(p.rencana) : '', p.dpjp ? 'DPJP: ' + p.dpjp : ''].filter(Boolean))}
        ${p.rencanaAnestesi ? `<div class="plan">📋 ${esc(points(p.rencanaAnestesi, true).join(' · '))}</div>` : ''}
        ${isPed(p) ? pedHtml(p) : ''}${stt ? `<div class="ev x">${esc(evMessage(stt))}</div>` : ''}${notes.length ? `<div class="ev n">📝 ${esc(notes[notes.length - 1].text)}${notes.length > 1 ? ' (+' + (notes.length - 1) + ')' : ''}</div>` : ''}
        ${rad + ekg ? `<div class="mu b">${rad ? '🩻 ' + rad + ' gambar  ' : ''}${ekg ? '📈 EKG ' + ekg : ''}</div>` : ''}</div>`;
    }
    list.innerHTML = out || '<p class="mu">Tidak ditemukan.</p>';
  };
  fill();
  $('#q').oninput = e => { ST.q = e.target.value; fill(); };
}

/* ---------- detail pasien ---------- */
async function pagePatient(iso, id) {
  const s = await IDB.get('day:' + iso); const p = s && s.patients.find(x => x.id === id);
  if (!p) return go('#/');
  setTitle(p.name, true);
  if (snapOf(iso)) { const sn = snapOf(iso); sn[pkey(p)] = sig(p); LS.set('snap.' + iso, sn); }
  const evs = (await IDB.get('ev:' + iso)) || [], key = pkey(p), stt = evStatus(evs, key), notes = evs.filter(e => e.key === key && e.type === 'note');
  const sub = [p.age, p.bb ? 'BB ' + p.bb : '', p.rm ? 'RM ' + p.rm : '', p.ruangan, p.jamOp ? '🕗 ' + p.jamOp : ''].filter(Boolean).join(' • ');
  let h = `<div class="h2">${esc(p.name)}</div><div class="mu">${esc(sub)}</div>`;
  h += `<div class="row" style="margin-top:6px">${stt ? `<button class="btn o" onclick="addEv('aktif')">↺ Jadi dioperasi</button>` : `<button class="btn o" onclick="addEv('batal')">⛔ Batal / tunda</button>`}<button class="btn o" onclick="addEv('note')">📝 Tambah catatan</button></div>`;
  if (stt) h += `<div class="ev x" style="font-size:1rem">${esc(evMessage(stt))} · ${esc((stt.time || '').slice(11, 16))}</div>`;
  if (notes.length) h += `<div class="card">${notes.map(e => `<div>• ${esc(e.text)} <span class="mu">— ${esc(e.by ? e.by + ', ' : '')}${esc((e.time || '').slice(11, 16))}</span></div>`).join('')}</div>`;
  if (p.asa) h += `<div style="margin-top:8px"><span class="asa asa${Math.min(4, asaLevel(p))}" style="font-size:1rem;padding:4px 12px">PS ASA ${esc(p.asa)}</span></div>`;
  h += `<div style="margin-top:6px">${alergiPos(p) ? `<b style="color:#c62828">🚫 Alergi: ${esc(p.alergi)}</b>` : `<span class="mu">Alergi: ${p.alergi ? 'tidak ada' : 'tidak tertulis'}</span>`}</div><div>${flagHtml(p)}</div>`;
  if (p.rencanaAnestesi) h += `<div class="plan">📋 Rencana anestesi${ul(points(p.rencanaAnestesi, true))}</div>`;
  h += pedHtml(p);
  if (ped(p) && window.Android && Android.openPace) h += `<button class="btn o" id="pace">🧮 Buka di Heryuma PACE</button>`;
  if (p.komorbid) h += `<div class="sec">Komorbid</div>${ul(points(p.komorbid, true))}`;
  h += bloodHtml(p);
  const labs = p.labs || {}; const lk = Object.keys(labs);
  if (lk.length) h += `<div class="sec">Lab${p.labDate ? ' · ' + esc(p.labDate) : ''}</div><div class="labs">${lk.map(k => `<div class="lab"><b>${esc(k)}</b>${esc(labs[k])}</div>`).join('')}</div>`;
  const kinds = [['radio', 'Radiologi'], ['ekg', 'EKG'], ['echo', 'Echo'], ['lain', 'Foto lain']];
  for (const [k, l] of kinds) { const f = (p.images || []).filter(r => r.startsWith(k + '|')).map(r => r.slice(r.indexOf('|') + 1)); if (f.length) h += `<div class="sec">${l} (${f.length}) – ketuk untuk memperbesar</div><div class="thumbs" data-k="${k}">${f.map((n, i) => `<img data-n="${esc(n)}" data-i="${i}" alt="">`).join('')}</div>`; }
  const sec = (t, v, c) => (v ? `<div class="sec">${t}</div>${ul(points(v, c))}` : '');
  h += sec('Diagnosis', p.diagnosis) + (p.komorbid ? sec('Assessment PS ASA ' + (p.asa || ''), p.komorbid) : '') + sec('Rencana operasi', rClean(p.rencana)) + sec('DPJP / operator', p.dpjp);
  const vit = [p.td ? 'TD ' + p.td : '', p.nadi ? 'N ' + p.nadi : '', p.rr ? 'RR ' + p.rr : '', p.suhu ? 'S ' + p.suhu : '', p.spo2 ? 'SpO₂ ' + p.spo2 : ''].filter(Boolean);
  if (vit.length) h += `<div class="sec">Tanda vital</div><div>${esc(vit.join(' · '))}</div>`;
  h += sec('Riwayat penyakit dahulu', p.rpd, true) + sec('Advice TS', p.advice) + sec('Radiologi', p.radiologi) + sec('Echo', p.echo);
  if (p.rawConsult) h += `<details style="margin-top:14px"><summary class="mu b">Teks konsul asli</summary><pre style="white-space:pre-wrap;font-family:inherit;font-size:.85rem">${esc(p.rawConsult)}</pre></details>`;
  main.innerHTML = h;
  window.addEv = (type) => evDialog(iso, p, type);
  if ($('#pace')) $('#pace').onclick = () => { try { Android.openPace(JSON.stringify({ name: p.name, age: p.age, bb: p.bb, ageMonths: ageMonths(p.age) })); } catch (e) { toast('Heryuma PACE belum terpasang'); } };
  bloodWire(p);
  main.querySelectorAll('.thumbs').forEach(t => {
    const names = [...t.querySelectorAll('img')].map(i => i.dataset.n);
    t.querySelectorAll('img').forEach(async img => {
      try { const u = await Sync.image(iso, img.dataset.n); if (u) { img.src = u; ST.urls.push(u); } } catch (e) {}
      img.onclick = () => gallery(iso, names, +img.dataset.i);
    });
  });
}
function evDialog(iso, p, type) {
  const chips = type === 'note' ? ['PNB', 'CVC', 'Arteri line', 'ICU post op', 'Siapkan PRC'] : [];
  const ov = document.createElement('div'); ov.className = 'ov'; ov.style.background = '#000a'; ov.style.touchAction = 'auto';
  ov.innerHTML = `<div class="card" style="width:92%;max-width:480px;background:var(--bg)"><div class="h2">${type === 'note' ? '📝 Catatan' : type === 'aktif' ? '↺ Jadi dioperasi' : '⛔ Batal / tunda'}</div><div class="mu">${esc(p.name)}</div>
    ${type === 'batal' ? `<div class="row"><button class="chip on" data-t="batal">Batal</button><button class="chip" data-t="tunda">Tunda</button></div>` : ''}
    ${chips.length ? `<div class="chips" style="flex-wrap:wrap">${chips.map(c => `<button class="chip" data-c="${c}">+ ${c}</button>`).join('')}</div>` : ''}
    ${type !== 'aktif' ? `<label>${type === 'note' ? 'Catatan' : 'Alasan (boleh kosong)'}</label><textarea id="evt" rows="3"></textarea>` : ''}
    ${!LS.get('name', '') ? `<label>Nama Anda</label><input id="evn">` : ''}
    <div class="row"><button class="btn o" id="cc">Batal</button><button class="btn" id="ss">Kirim</button></div></div>`;
  document.body.appendChild(ov);
  let t = type;
  ov.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => { t = b.dataset.t; ov.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); }));
  ov.querySelectorAll('[data-c]').forEach(b => (b.onclick = () => { const a = ov.querySelector('#evt'); a.value = (a.value ? a.value + ', ' : '') + b.dataset.c; }));
  ov.querySelector('#cc').onclick = () => ov.remove();
  ov.querySelector('#ss').onclick = async () => {
    const txt = ov.querySelector('#evt') ? ov.querySelector('#evt').value : '';
    if (t === 'note' && !txt.trim()) { toast('Isi catatan dulu'); return; }
    const n = ov.querySelector('#evn'); if (n) { if (!n.value.trim()) { toast('Isi nama'); return; } LS.set('name', n.value.trim()); }
    ov.querySelector('#ss').textContent = 'Mengirim…';
    try { await Sync.event(iso, t, p, txt); toast('Terkirim ke tim'); ov.remove(); render(); } catch (e) { toast('⚠ Gagal: ' + e.message); ov.querySelector('#ss').textContent = 'Kirim'; }
  };
}

/* ---------- galeri: geser & cubit ---------- */
async function gallery(iso, names, idx) {
  const ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = '<button class="x">✕</button><img><div class="cnt"></div>';
  document.body.appendChild(ov);
  const img = ov.querySelector('img'); let sc = 1, tx = 0, ty = 0, st = null;
  const apply = () => (img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`);
  const show = async () => { sc = 1; tx = 0; ty = 0; img.style.transformOrigin = 'center'; apply(); img.src = (await Sync.image(iso, names[idx])) || ''; ov.querySelector('.cnt').textContent = `${idx + 1} / ${names.length}${names.length > 1 ? '  ‹ geser ›' : ''} · cubit untuk zoom`; };
  ov.querySelector('.x').onclick = () => ov.remove();
  const d = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  ov.addEventListener('touchstart', e => { if (e.touches.length === 2) st = { d: d(e.touches[0], e.touches[1]), sc }; else st = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty, t: Date.now() }; }, { passive: true });
  ov.addEventListener('touchmove', e => { if (!st) return; if (e.touches.length === 2 && st.d) { sc = Math.min(6, Math.max(1, st.sc * d(e.touches[0], e.touches[1]) / st.d)); apply(); } else if (e.touches.length === 1 && st.x != null && sc > 1) { tx = st.tx + e.touches[0].clientX - st.x; ty = st.ty + e.touches[0].clientY - st.y; apply(); } }, { passive: true });
  ov.addEventListener('touchend', e => {
    if (st && st.x != null && sc <= 1.01 && e.changedTouches.length) { const dx = e.changedTouches[0].clientX - st.x; if (Math.abs(dx) > 60) { const n = idx + (dx < 0 ? 1 : -1); if (n >= 0 && n < names.length) { idx = n; show(); } } }
    if (sc <= 1.01) { sc = 1; tx = 0; ty = 0; apply(); } st = null;
  });
  img.ondblclick = () => { sc = sc > 1 ? 1 : 2.5; if (sc === 1) { tx = 0; ty = 0; } apply(); };
  show();
}

/* ---------- kalkulator darah ---------- */
function bloodHtml(p) {
  const am = ageMonths(p.age), t = (p.name + ' ' + p.rawConsult + ' ' + p.diagnosis).toLowerCase();
  const f = /(^|[^a-z])(ny|nn|nona|perempuan|wanita|ibu|g\d+\s*p\d+)([^a-z]|$)/.test(t), m = /(^|[^a-z])(tn|laki|pria|bpk|bapak|sdr)([^a-z]|$)/.test(t);
  const sv = LS.get('blood.' + pkey(p), {});
  const sex = sv.sex || (f && !m ? 'P' : m && !f ? 'L' : '');
  const hb = sv.hb != null ? sv.hb : (p.labs && p.labs.Hb ? num(p.labs.Hb) : '');
  return `<div class="card" style="border:1.5px solid #e7b4b4;margin-top:14px"><div class="b" style="color:#c62828">🩸 EBV, MABL & perkiraan Hb</div>
  <div class="grid2"><div><label>Berat badan (kg)</label><input id="bb" inputmode="decimal" value="${esc(sv.bb != null ? sv.bb : num(p.bb) || '')}"></div>
  <div><label>Jenis kelamin</label><div class="row"><button class="chip ${sex === 'L' ? 'on' : ''}" data-s="L">L</button><button class="chip ${sex === 'P' ? 'on' : ''}" data-s="P">P</button></div></div>
  <div><label>Hb awal</label><input id="hb0" inputmode="decimal" value="${esc(hb)}"></div><div><label>Hb target</label><input id="hbt" inputmode="decimal" value="${esc(sv.ht || 8)}"></div></div>
  <label>Perdarahan (ml)</label><div class="row"><button class="btn sm o" data-d="-50">−</button><input id="loss" inputmode="numeric" style="text-align:center;font-size:1.4rem;font-weight:800" value="${sv.loss || 0}"><button class="btn sm o" data-d="50">+</button></div>
  <div class="chips">${[50, 100, 250, 500].map(v => `<button class="chip" data-d="${v}">+${v}</button>`).join('')}<button class="chip" data-r="1">reset</button></div>
  <div id="bout"></div></div>`;
}
function bloodWire(p) {
  let sex = main.querySelector('[data-s].on') ? main.querySelector('[data-s].on').dataset.s : '';
  const am = ageMonths(p.age), V = id => num($('#' + id).value) || 0, k = 'blood.' + pkey(p);
  let lastLvl = 0;
  const calc = () => {
    const bb = V('bb'), hb0 = V('hb0'), ht = V('hbt'), loss = V('loss');
    LS.set(k, { bb: $('#bb').value, hb: $('#hb0').value, ht: $('#hbt').value, loss, sex });
    const fac = am >= 0 && am < 1 ? 90 : am >= 1 && am < 12 ? 80 : am >= 12 && am < 144 ? 75 : sex === 'P' ? 65 : 70;
    if (!bb || !hb0) { $('#bout').innerHTML = `<div class="mu">Isi BB dan Hb awal. Faktor ${fac} ml/kg${!sex && (am < 0 || am >= 144) ? ' (⚠ pilih L / P)' : ''}.</div>`; return; }
    const ebv = bb * fac, mabl = hb0 > ht ? ebv * (hb0 - ht) / hb0 : 0, hbA = Math.max(0, hb0 * (ebv - loss) / ebv), fr = mabl ? loss / mabl : 0;
    const lvl = fr >= 1 ? 2 : fr >= 0.8 ? 1 : 0;
    if (lvl > lastLvl && navigator.vibrate) navigator.vibrate(lvl === 2 ? [400, 150, 400, 150, 400] : [300]);
    lastLvl = lvl;
    $('#bout').innerHTML = `${lvl === 2 ? '<div class="alarm r">🩸 MASUKKAN DARAH – perdarahan melewati MABL</div>' : lvl === 1 ? '<div class="alarm o">⚠ SIAPKAN DARAH – perdarahan ≥ 80% MABL</div>' : ''}
      <div class="bar" style="background:#eee"><i style="width:${Math.min(100, fr * 100)}%;background:${lvl === 2 ? '#c62828' : lvl ? '#fb8c00' : '#43a047'}"></i></div>
      <div class="grid2" style="margin-top:8px;grid-template-columns:1fr 1fr 1fr"><div class="tile">EBV<b>${Math.round(ebv)}</b>ml</div><div class="tile">MABL<b>${Math.round(mabl)}</b>ml</div><div class="tile">Hb perkiraan<b>${hbA.toFixed(1)}</b>g/dL</div></div>
      <div class="mu">Perdarahan ${Math.round(loss / ebv * 100)}% EBV · faktor ${fac} ml/kg · sisa sebelum MABL ${Math.max(0, Math.round(mabl - loss))} ml</div>`;
  };
  main.querySelectorAll('[data-s]').forEach(b => (b.onclick = () => { sex = b.dataset.s; main.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); calc(); }));
  main.querySelectorAll('[data-d]').forEach(b => (b.onclick = () => { $('#loss').value = Math.max(0, V('loss') + +b.dataset.d); calc(); }));
  main.querySelector('[data-r]').onclick = () => { $('#loss').value = 0; calc(); };
  ['bb', 'hb0', 'hbt', 'loss'].forEach(id => ($('#' + id).oninput = calc));
  calc();
}

/* ---------- kuis ---------- */
const LEVELS = [[0, 'Rookie'], [100, 'Watcher'], [300, 'Airway Keeper'], [600, 'Vital Guardian'], [1000, 'Induction Master'], [1500, 'Sentinel'], [2200, 'Legend'], [3000, 'Mythic'], [8000, 'Mythical Honor'], [13000, 'Mythical Glory'], [23000, 'Mythical Immortal']];
// v1.14: mulai Mythic, tiap +200 XP = 1 bintang ★ (tanpa batas). Honor = ★25, Glory = ★50, Immortal = ★100
const STAR_FROM = 3000, STAR_XP = 200, NEWLV_IMG = true;   // true setelah lv9.png–lv11.png dipasang
function stars(xp) { return xp >= STAR_FROM ? Math.floor((xp - STAR_FROM) / STAR_XP) : 0; }
function starTxt(xp) { const n = stars(xp || 0); return n ? ` <span class="star">★${n}</span>` : ''; }
function lvIcon(i) { return 'lv' + (i >= 8 && !NEWLV_IMG ? 8 : i + 1) + '.png'; }
const TOPICS = { laparoskopi: 'Laparoskopi', obstetri: 'SC & obstetri', pediatri: 'Pediatri', geriatri: 'Geriatri', obesitas: 'Obesitas', trauma: 'Trauma & cito', hipertensi: 'Hipertensi', dm: 'Diabetes', jantung: 'Jantung', paru: 'Asma & PPOK', ginjal: 'Ginjal', sab: 'Spinal (SAB)', ga: 'Anestesi umum', airway: 'Jalan napas', darurat: 'Kegawatan', rutin: 'Persiapan & keselamatan', rr: 'Ruang pulih (RR)' };
let BANK = null;
async function bank() { if (!BANK) BANK = await (await fetch('kuis.json?v=' + APP_VERSION)).json(); return BANK; }
const Q = { k: () => 'kuis.' + ((Acc.me() || {}).uid || 'x'), get() { return Object.assign({ xp: 0, ok: {}, wrong: {}, ans: 0, cor: 0, wk: '', wxp: 0, top: {}, days: {}, best: 0, flaw: 0, boss: {}, ach: {}, champ: 0, top3: 0 }, LS.get(this.k(), {})); }, set(v) { LS.set(this.k(), v); } };
function lvIdx(xp) { let i = 0; LEVELS.forEach((l, k) => { if (xp >= l[0]) i = k; }); return i; }
// Bar XP: berapa XP sekarang, berapa lagi ke level berikutnya. dark = di atas latar gelap; gain = XP yang baru didapat (ditandai di bar)
function xpBar(xp, o = {}) {
  xp = xp || 0; const li = lvIdx(xp), cur = LEVELS[li], nx = LEVELS[li + 1];
  if (xp >= STAR_FROM) {   // mode bintang: bar menuju ★ berikutnya
    const st = stars(xp), have = (xp - STAR_FROM) % STAR_XP, pct = have / STAR_XP * 100, g = Math.min(have, o.gain || 0), gp = g / STAR_XP * 100;
    const tip = nx ? `${nx[0] - xp} XP lagi → ${esc(nx[1])}` : '👑 Tingkat tertinggi';
    return `<div class="xpb ${o.dark ? 'dk' : ''} stb"><div class="xpb-tr"><i style="--w:${pct}%"></i>${g ? `<u style="left:${pct - gp}%;width:${gp}%"></u>` : ''}</div><div class="xpb-tx"><b>★${st} · ${have} / ${STAR_XP} XP</b><span>${STAR_XP - have} XP lagi → ★${st + 1} · ${tip}</span></div></div>`;
  }
  if (!nx) return `<div class="xpb ${o.dark ? 'dk' : ''} max"><div class="xpb-tr"><i style="width:100%"></i></div><div class="xpb-tx"><b>${xp} XP</b><span>👑 Level tertinggi</span></div></div>`;
  const span = nx[0] - cur[0], have = xp - cur[0], pct = Math.max(0, Math.min(100, have / span * 100)), left = nx[0] - xp;
  const g = Math.min(have, o.gain || 0), gp = g / span * 100;
  return `<div class="xpb ${o.dark ? 'dk' : ''}"><div class="xpb-tr"><i style="--w:${pct}%"></i>${g ? `<u style="left:${pct - gp}%;width:${gp}%"></u>` : ''}</div><div class="xpb-tx"><b>${have} / ${span} XP</b><span>${left} XP lagi → Lv ${li + 2} ${esc(nx[1])}</span></div></div>`;
}
/* ---------- streak, lencana, boss ---------- */
const BANNER_IMG = true, ACH_IMG = true, BOSS_IMG = true;   // true setelah banner.webp / ach1..12.webp / boss1..6.webp dipasang
function streakOf(s) { let n = 0; for (let i = s.days[todayIso()] ? 0 : 1; s.days[todayIso(-i)]; i++) n++; return n; }
function dutyDays() { return Object.keys(LS.get('dutyLog.' + ((Acc.me() || {}).uid || 'x'), {})).length; }
const ACH = [
  ['first', 'First Step', 'Selesaikan kuis pertama', '🥉', s => s.ans >= 1],
  ['str7', 'Seven-Day Flame', 'Streak kuis 7 hari', '🔥', s => s.best >= 7],
  ['str30', 'Eternal Flame', 'Streak kuis 30 hari', '🌋', s => s.best >= 30],
  ['c100', 'Centurion', '100 jawaban benar', '🛡', s => s.cor >= 100],
  ['c500', 'Elite Five Hundred', '500 jawaban benar', '🏅', s => s.cor >= 500],
  ['flaw', 'Flawless', '5/5 benar dalam satu kuis', '💎', s => s.flaw >= 1],
  ['champ', 'Weekly Champion', 'Juara 1 peringkat mingguan', '🏆', s => s.champ >= 1],
  ['top3', 'Top Three', 'Masuk 3 besar peringkat mingguan', '🎖', s => s.top3 >= 1],
  ['duty', 'On Duty', 'Absen 30 hari', '📅', () => dutyDays() >= 30],
  ['airway', 'Airway Guardian', '20 soal jalan napas benar', '🫁', s => ((s.top.airway || [0, 0])[1]) >= 20],
  ['boss', 'Boss Slayer', 'Kalahkan boss mingguan', '⚔', s => Object.keys(s.boss).length >= 1],
  ['legend', 'Legend', 'Capai Lv 7 · Legend', '🌟', s => lvIdx(s.xp) >= 6],
  ['mchamp', 'Monthly Champion', 'Juara 1 musim bulanan', '👑', s => (s.mch || []).length >= 1],
  ['duel', 'Duelist', 'Menang 10 duel', '🤺', s => (s.dw || 0) >= 10],
  ['fblood', 'First Blood', 'Menang duel pertama', '🗡', s => (s.dw || 0) >= 1],
  ['flash', 'Lightning', 'Menang duel 5/5 di bawah 30 detik', '⚡', s => !!s.dflash],
  ['dstk3', 'Unstoppable', 'Menang 3 duel berturut-turut', '🔥', s => (s.dbest || 0) >= 3],
  ['glad', 'Gladiator', 'Ikut 50 duel', '🏟', s => (s.dw || 0) + (s.dl || 0) + (s.dd || 0) >= 50],
  ['bossall', 'Boss Hunter', 'Kalahkan keenam boss', '👹', s => new Set(Object.keys(s.boss || {}).map(w => +w.slice(-2) % BOSSES.length)).size >= BOSSES.length],
  ['diamond', 'First Diamond', 'Satu topik mencapai Berlian', '💠', s => Object.keys(MAST).some(t => tierOf(s.top, t).k >= 3)],
  ['allround', 'All-Rounder', '17 topik minimal Perunggu', '🗺', s => Object.keys(MAST).every(t => tierOf(s.top, t).k >= 0)],
  ['mtop3', 'Monthly Podium', 'Masuk 3 besar musim bulanan', '🥉', s => LS.get('hof', []).some(h => (h.top || []).some(o => norm(o.n) === norm((Acc.me() || {}).name || '')))],
  ['dynasty', 'Dynasty', 'Juara bulanan 3 kali', '👑', s => (s.mch || []).length >= 3],
  ['perfect', 'Perfectionist', '10 kali kuis 5/5 sempurna', '💎', s => (s.flaw || 0) >= 10],
  ['night', 'Night Watch', 'Selesaikan kuis jam 00.00–04.00', '🌙', s => !!s.night],
  // v1.15 lencana rahasia: tersembunyi sampai didapat; kolom ke-6 = petunjuk
  ['comeback', 'Back from the Dead', 'Menang duel setelah kalah 3 kali berturut-turut', '🧟', s => !!s.comeback, 'Kekalahan bukan akhir cerita…'],
  ['lastsec', 'Last Second', 'Jawab benar soal duel saat sisa waktu kurang dari 2 detik', '⏱', s => !!s.lastsec, 'Tenang… masih ada waktu, kan?'],
  ['koas10', 'Koas Slayer', 'Menang 10 battle melawan koas', '🎓', s => (s.kw || 0) >= 10, 'Ajari adik-adikmu dengan cara yang keras.'],
  ['humble', 'Humble Pie', 'Kalah battle dari koas', '🙇', s => !!s.kl, 'Kadang murid mengalahkan gurunya.'],
  ['zero', 'Big Zero', 'Dapat 0 benar dalam satu kuis', '🥚', s => !!s.zero, 'Semua orang pernah di titik terendah.'],
  ['f13', 'Friday the 13th', 'Selesaikan kuis pada hari Jumat tanggal 13', '🐈‍⬛', s => !!s.f13, 'Tanggal sial? Bukan untuk penata.']];
const ACH_SECRET = new Set(['comeback', 'lastsec', 'koas10', 'humble', 'zero', 'f13']);
/* v1.15 lencana bertingkat ★/★★/★★★: nama berubah tiap tingkat. Lencana lama yang sejenis digabung (disembunyikan dari koleksi). */
const ACH_T = {
  str7: { v: s => s.best || 0, u: 'hari', st: [[7, 'Seven-Day Flame'], [30, 'Eternal Flame'], [100, 'Legendary Flame']], d: 'Streak kuis {n} hari' },
  c100: { v: s => s.cor || 0, u: 'benar', st: [[100, 'Centurion'], [500, 'Elite Five Hundred'], [1000, 'Thousand Strong']], d: '{n} jawaban benar' },
  flaw: { v: s => s.flaw || 0, u: 'kali', st: [[1, 'Flawless'], [10, 'Perfectionist'], [50, 'Untouchable']], d: '{n}× kuis 5/5 sempurna' },
  champ: { v: s => s.champ || 0, u: 'kali', st: [[1, 'Weekly Champion'], [5, 'Week Dominator'], [10, 'King of the Week']], d: 'Juara 1 peringkat mingguan {n}×' },
  top3: { v: s => s.top3 || 0, u: 'kali', st: [[1, 'Top Three'], [5, 'Podium Regular'], [15, 'Leaderboard Icon']], d: 'Masuk 3 besar mingguan {n}×' },
  duty: { v: () => dutyDays(), u: 'hari', st: [[30, 'On Duty'], [100, 'Backbone of the OR'], [250, 'OR Veteran']], d: 'Absen {n} hari' },
  airway: { v: s => (s.top.airway || [0, 0])[1], u: 'benar', st: [[20, 'Airway Guardian'], [75, 'Airway Expert'], [200, 'Airway Master']], d: '{n} soal jalan napas benar' },
  boss: { v: s => Object.keys(s.boss || {}).length, u: 'boss', st: [[1, 'Boss Slayer'], [10, 'Boss Conqueror'], [25, 'Bane of Bosses']], d: 'Kalahkan boss mingguan {n}×' },
  legend: { v: s => lvIdx(s.xp) + 1, u: 'level', st: [[7, 'Legend'], [8, 'Mythic'], [11, 'Immortal']], d: 'Capai Lv {n}' },
  mchamp: { v: s => (s.mch || []).length, u: 'kali', st: [[1, 'Monthly Champion'], [3, 'Dynasty'], [6, 'Emperor']], d: 'Juara 1 musim bulanan {n}×' },
  fblood: { v: s => s.dw || 0, u: 'menang', st: [[1, 'First Blood'], [10, 'Duelist'], [50, 'Warlord']], d: 'Menang {n} duel' },
  dstk3: { v: s => s.dbest || 0, u: 'beruntun', st: [[3, 'Unstoppable'], [5, 'Rampage'], [10, 'Godlike']], d: 'Menang {n} duel berturut-turut' },
  glad: { v: s => (s.dw || 0) + (s.dl || 0) + (s.dd || 0), u: 'duel', st: [[50, 'Gladiator'], [150, 'Arena Dweller'], [300, 'Arena Immortal']], d: 'Ikut {n} duel' },
  diamond: { v: s => Object.keys(MAST).filter(t => tierOf(s.top, t).k >= 3).length, u: 'topik', st: [[1, 'First Diamond'], [5, 'Diamond Collector'], [17, 'Diamond Crown']], d: '{n} topik mencapai Berlian' },
};
const ACH_HIDE = new Set(['str30', 'c500', 'perfect', 'dynasty', 'duel']);   // sudah jadi tingkat ★★/★★★ lencana lain
const RAR = [['RARE', '#3b82f6'], ['EPIC', '#a855f7'], ['LEGENDARY', '#f59e0b']];
function achVis() { return ACH.map((a, i) => i).filter(i => !ACH_HIDE.has(ACH[i][0])); }
function achTierOf(id, s) { const T = ACH_T[id]; if (!T) return 0; const v = T.v(s); let k = 0; T.st.forEach(([n], j) => { if (v >= n) k = j + 1; }); return k; }
function achName(i, k) { const T = ACH_T[ACH[i][0]]; return T && k ? T.st[k - 1][1] : ACH[i][1]; }
function achStars(k) { return `<span class="astars">${'★'.repeat(k)}<i>${'★'.repeat(Math.max(0, 3 - k))}</i></span>`; }
function achCard(i, ach, achT, px, mine) {   // kartu di koleksi & profil
  const [id, , ds] = ACH[i], on = !!ach[id], sec = ACH_SECRET.has(id), k = on ? (achT[id] || (ACH_T[id] ? 1 : 0)) : 0;
  if (sec && !on) return `<button class="achc sec" data-ai="${i}"><span class="achq" style="width:${px}px;height:${px}px">❓</span><b>Rahasia</b>${mine ? '<span class="mu">Ketuk untuk petunjuk</span>' : ''}</button>`;
  return `<button class="achc ${on ? 'on' : ''} ${k ? 'tk' + k : ''} ${sec ? 'sec' : ''}" data-ai="${i}"><span class="achic">${achIcon(i, px, on)}</span><b>${esc(achName(i, k))}</b>${ACH_T[id] ? achStars(k) : ''}${mine && !on ? `<span class="mu">${esc(ds)}</span>` : ''}${mine && on && ach[id].length >= 10 ? `<em>${ach[id].slice(8, 10)}/${ach[id].slice(5, 7)}</em>` : ''}</button>`;
}
function achDetail(i, s, ach, achT, mine) {
  const [id, , ds, , , hint] = ACH[i], on = !!ach[id], sec = ACH_SECRET.has(id), T = ACH_T[id], k = on ? (achT[id] || (T ? 1 : 0)) : 0, ov = document.createElement('div'); ov.className = 'ovl';
  let body;
  if (sec && !on) body = `<span class="achq big">❓</span><div class="arar" style="color:#ec4899">RAHASIA</div><h2>???</h2>${mine ? `<p class="aqt">“${esc(hint)}”</p>` : ''}<p class="mu">Syaratnya dirahasiakan. Lencana ini terbuka sendiri saat syaratnya terpenuhi.</p>`;
  else {
    const rar = sec ? ['RAHASIA', '#ec4899'] : T ? RAR[Math.max(0, k - 1)] : ['RARE', '#3b82f6'];
    const desc = T ? T.d.replace('{n}', T.st[Math.max(0, k - 1)][0]) : ds;
    let prog = '';
    if (T && mine) { const v = T.v(s), nx = T.st[k]; prog = nx ? `<div class="aprog"><div><i style="width:${Math.min(100, v / nx[0] * 100)}%"></i></div><span>${v} / ${nx[0]} ${T.u} → ${'★'.repeat(k + 1)} ${esc(nx[1])}</span></div>` : '<div class="aprog max">👑 Tingkat tertinggi tercapai</div>'; }
    else if (!T && mine && !on) prog = '<p class="mu">Belum terbuka</p>';
    const tangga = T ? `<div class="atangga">${T.st.map(([n, nm], j) => `<span class="${k > j ? 'on' : ''}">${'★'.repeat(j + 1)} ${esc(nm)}<small>${n} ${T.u}</small></span>`).join('')}</div>` : '';
    body = `<span class="achic big ${k ? 'tk' + k : ''}">${achIcon(i, 110, on)}</span><div class="arar" style="color:${rar[1]}">${rar[0]}${T && k ? ' · ' + '★'.repeat(k) : ''}</div><h2>${esc(achName(i, k))}</h2><p class="mu">${esc(desc)}</p>${prog}${tangga}${on && ach[id].length >= 10 ? `<p class="mu">Pertama didapat ${esc(ach[id].slice(8, 10) + '/' + ach[id].slice(5, 7) + '/' + ach[id].slice(0, 4))}</p>` : ''}`;
  }
  ov.innerHTML = `<div class="card achpop adet">${body}<button class="btn o">Tutup</button></div>`;
  ov.querySelector('.btn').onclick = () => ov.remove(); ov.onclick = e => { if (e.target === ov) ov.remove(); }; document.body.appendChild(ov);
}
function bindAch(root, s, ach, achT, mine) { root.querySelectorAll('[data-ai]').forEach(b => (b.onclick = () => achDetail(+b.dataset.ai, s, ach, achT, mine))); }
const ACH_IMG_N = 31;   // ach1..14.webp sudah ada; naikkan setelah ach15.webp dst. dipasang (urut)
function achIcon(i, px, on) { px = px || 48; return ACH_IMG && i < ACH_IMG_N ? `<img src="ach${i + 1}.webp" style="width:${px}px;height:${px}px;${on ? '' : 'filter:grayscale(1);opacity:.35'}" alt="">` : `<span class="achemo" style="font-size:${Math.round(px * .7)}px;${on ? '' : 'filter:grayscale(1);opacity:.3'}">${ACH[i][3]}</span>`; }
function checkAch() {
  if (Acc.isDoc()) return; const s = Q.get(), nw = [], up = []; s.achT = s.achT || {}; let ch = false;
  ACH.forEach(([id], i) => {
    if (ACH_HIDE.has(id)) return;
    if (ACH_T[id]) { const k = achTierOf(id, s), was = s.achT[id] || (s.ach[id] ? 1 : 0); if (k > was) { s.achT[id] = k; if (!s.ach[id]) s.ach[id] = todayIso(); (was ? up : nw).push([i, k]); } else if (was && !s.achT[id]) { s.achT[id] = was; ch = true; } return; }
    if (!s.ach[id] && ACH[i][4](s)) { s.ach[id] = todayIso(); nw.push([i, 0]); }
  });
  if (nw.length || up.length || ch) Q.set(s); if (nw.length || up.length) { achPopup(nw, up); syncStats(); }
}
function achPopup(list, up) {
  up = up || []; const ov = document.createElement('div'); ov.className = 'ovl'; buzz([40, 30, 40]);
  const row = ([i, k], naik) => { const T = ACH_T[ACH[i][0]], sec = ACH_SECRET.has(ACH[i][0]); return `<div class="achnew"><span class="achic ${k ? 'tk' + k : ''}">${achIcon(i, 84, true)}</span>${sec ? '<small class="arar" style="color:#ec4899">🤫 LENCANA RAHASIA</small>' : ''}${naik ? `<small class="arar" style="color:${RAR[k - 1][1]}">NAIK TINGKAT · ${'★'.repeat(k)}</small><span class="mu"><s>${esc(achName(i, k - 1))}</s> →</span>` : ''}<b>${esc(achName(i, k))}</b>${T ? achStars(k) : ''}<span class="mu">${esc(T ? T.d.replace('{n}', T.st[k - 1][0]) : ACH[i][2])}</span></div>`; };
  ov.innerHTML = `<div class="card achpop"><div class="h2">${list.length ? '🎉 Lencana baru!' : '⬆ Lencana naik tingkat!'}</div>${list.map(x => row(x, false)).join('')}${list.length && up.length ? '<div class="h2" style="margin-top:6px">⬆ Naik tingkat!</div>' : ''}${up.map(x => row(x, true)).join('')}<button class="btn">Mantap!</button></div>`;
  ov.querySelector('.btn').onclick = () => ov.remove(); document.body.appendChild(ov);
}
const BOSSES = [
  ['Syok Hemoragik', '🩸', ['trauma', 'darurat', 'obstetri'], 'Darahmu akan kukuras setetes demi setetes…', '#e53935'], ['Anafilaksis', '🐝', ['darurat', 'ga'], 'Satu suntikan saja, dan semuanya membengkak!', '#ff5c8a'], ['Jalan Napas Sulit', '🐍', ['airway', 'obesitas'], 'Coba saja lewati lilitanku…', '#2bb673'],
  ['Hipertermia Maligna', '🌋', ['ga', 'darurat'], 'Panaskan ruangan! EtCO₂-mu milikku!', '#ff7a00'], ['Toksisitas Anestesi Lokal', '🕷', ['sab', 'darurat'], 'Racunku mengalir sampai ke jantung…', '#a855f7'], ['Hipoksia', '👻', ['airway', 'paru', 'rr'], 'Tarik napas… kalau kau masih bisa.', '#3b82f6']];
const BOSS_HP = 8, BOSS_LIFE = 3;
function bossIntro(preview) {
  const bi = bossNow(), B = BOSSES[bi], done = Q.get().boss[week()]; if (document.querySelector('.bossov')) return;
  const ov = document.createElement('div'); ov.className = 'bossov'; ov.style.setProperty('--bc', B[4]);
  ov.innerHTML = `<div class="bi-alarm"></div><div class="bi-warn"><span>⚠ WARNING ⚠ BOSS MUNCUL ⚠ WARNING ⚠ BOSS MUNCUL ⚠ WARNING ⚠ BOSS MUNCUL ⚠</span></div>
  <div class="bi-stage"><div class="bi-aura"></div>${bossIcon(bi, 190).replace('class="bossimg"', 'class="bossimg bi-boss"').replace('class="bossemo"', 'class="bossemo bi-boss"')}</div>
  <div class="bi-card"><small>👹 BOSS MINGGU INI</small><h1>${B[0]}</h1><p class="bi-kata">“${B[3]}”</p>
  <div class="bi-rule"><span>❤️ ${BOSS_LIFE} nyawa</span><span>🗡 ${BOSS_HP} serangan</span><span>⚡ XP ganda</span><span>🏅 +50 XP & lencana</span></div>
  ${preview ? '<p class="bi-note">Mode pratinjau dokter. Penata melihat ini saat boss muncul.</p>' : done ? '<p class="bi-note">✅ Sudah kamu kalahkan minggu ini. Main lagi untuk latihan.</p>' : ''}
  <div class="row"><button class="btn o" id="bn">${preview ? 'Tutup' : 'Nanti'}</button>${preview ? '' : '<button class="btn bi-go" id="bg">⚔ Lawan sekarang</button>'}</div></div>`;
  document.body.appendChild(ov); buzz([250, 120, 250, 120, 500]);
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('go')));
  const close = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 350); };
  ov.querySelector('#bn').onclick = close; if (!preview) ov.querySelector('#bg').onclick = () => { close(); bossFight(); };
}
function bossNow() { const w = +week().slice(-2); return w % BOSSES.length; }
function bossIcon(i, px) { px = px || 64; return BOSS_IMG ? `<img src="boss${i + 1}.webp" class="bossimg" style="width:${px}px;height:${px}px" alt="">` : `<span class="bossemo" style="width:${px}px;height:${px}px;font-size:${Math.round(px * .55)}px">${BOSSES[i][1]}</span>`; }
async function bossFight() { const bi = bossNow(), b = await bank(), t = new Set(BOSSES[bi][2]); let qs = b.filter(q => t.has(q.t)).sort(() => Math.random() - 0.5).slice(0, 12); if (qs.length < 12) qs = qs.concat(b.filter(q => !t.has(q.t)).sort(() => Math.random() - 0.5).slice(0, 12 - qs.length)); quiz(qs, bi); }
function pageAch() {
  setTitle('🎖 Lencana', true); checkAch(); const s = Q.get(), vis = achVis(), n = vis.filter(i => s.ach[ACH[i][0]]).length, at = s.achT || {};
  const stars = Object.keys(ACH_T).reduce((a, id) => a + (at[id] || (s.ach[id] ? 1 : 0)), 0), maxSt = Object.keys(ACH_T).length * 3;
  const grp = (t, f) => { const l = vis.filter(f); return l.length ? `<div class="sec">${t}</div><div class="achgrid">${l.map(i => achCard(i, s.ach, at, 56, true)).join('')}</div>` : ''; };
  main.innerHTML = `<div class="welcome"><div class="grow"><div class="hi">Koleksi lencana</div><div class="sub">${n} dari ${vis.length} terbuka · ★ ${stars}/${maxSt} tingkat · ketuk lencana untuk detail</div></div><div class="wk"><b>${n}</b>/${vis.length}</div></div>
  ${grp('⭐ Lencana bertingkat', i => !!ACH_T[ACH[i][0]])}${grp('🎖 Lencana', i => !ACH_T[ACH[i][0]] && !ACH_SECRET.has(ACH[i][0]))}${grp('🤫 Lencana rahasia', i => ACH_SECRET.has(ACH[i][0]))}`;
  bindAch(main, s, s.ach, at, true);
}
function week() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); const y = d.getFullYear(), w1 = new Date(y, 0, 4); const w = 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7); return y + '-W' + String(w).padStart(2, '0'); }
function month() { return todayIso().slice(0, 7); }
function monthName(mo, short) { return new Date(mo + '-01T00:00').toLocaleDateString('id-ID', { month: short ? 'short' : 'long', year: 'numeric' }); }
function addXp(s, g) { if (s.wk !== week()) { s.wk = week(); s.wxp = 0; } if (s.mo !== month()) { s.mo = month(); s.mxp = 0; } s.xp += g; s.wxp += g; s.mxp += g; }
async function pushScore() { if (!Team.key || !LS.get('name', '') || Acc.isDoc()) return; const s = Q.get(), on = LS.get('rankOn', true); try { await FS.put('/kuis/' + week(), { x: '1' }); await FS.put('/kuis/' + week() + '/p/' + encodeURIComponent(deviceId()), { d: await seal(enc.encode(JSON.stringify({ n: on ? LS.get('name', '') : '', w: on ? (s.wk === week() ? s.wxp : 0) : -1, xp: s.xp, lv: lvIdx(s.xp) }))) }); await FS.put('/kuis/m-' + month(), { x: '1' }); await FS.put('/kuis/m-' + month() + '/p/' + encodeURIComponent(deviceId()), { d: await seal(enc.encode(JSON.stringify({ n: on ? LS.get('name', '') : '', m: on ? (s.mo === month() ? s.mxp || 0 : 0) : -1, lv: lvIdx(s.xp) }))) }); } catch (e) {} }
async function todayTopics() {
  const s = (await IDB.get('day:' + todayIso())) || (ST.day && (await IDB.get('day:' + ST.day))); const t = new Set(); if (!s) return t;
  for (const p of s.patients) { if (p.include === false) continue; const x = [p.diagnosis, p.rencana, p.rpd, p.komorbid, p.rencanaAnestesi].join(' ').toLowerCase();
    if (/\b(sc|sectio|seksio|g\d+p\d+|gravid|peb|kuret|mow)\b/.test(x)) t.add('obstetri'); if (/laparos|kolesistektomi/.test(x)) t.add('laparoskopi'); if (isPed(p)) t.add('pediatri');
    if (/\b(dm|diabetes)\b/.test(x)) t.add('dm'); if (/\b(ht|hipertensi|hhd)\b/.test(x)) t.add('hipertensi'); if (/\b(chf|chd|cad|jantung|af|stenosis)\b/.test(x)) t.add('jantung');
    if (/\b(asma|ppok|copd)\b/.test(x)) t.add('paru'); if (/\b(ckd|hd|gagal ginjal)\b/.test(x)) t.add('ginjal'); if (/\b(sab|spinal)\b/.test(x)) t.add('sab'); if (/\b(c[iy]to|trauma|fraktur)\b/.test(x)) t.add('trauma'); if (/obes/.test(x)) t.add('obesitas'); }
  return t;
}
function pick(b, topics, n) { const s = Q.get(); const pool = b.filter(q => !topics || !topics.size || topics.has(q.t)); const fresh = pool.filter(q => !s.ok[q.id]).sort(() => Math.random() - 0.5), seen = pool.filter(q => s.ok[q.id]).sort(() => Math.random() - 0.5); return fresh.concat(seen).slice(0, n); }
async function pageKuis() {
  if (Acc.isDoc()) return go('#/eval');
  setTitle('🎯 Kuis Penata', false);
  const b = await bank(), s = Q.get(), li = lvIdx(s.xp), nx = LEVELS[li + 1];
  const mastered = b.filter(q => s.ok[q.id]).length, wrong = b.filter(q => s.wrong[q.id]), due = wrong.filter(q => Date.now() - s.wrong[q.id] > 2 * 864e5);
  const tt = await todayTopics();
  main.innerHTML = `<div class="lvcard"><img src="${lvIcon(li)}" alt=""><div style="font-size:1.4rem;font-weight:800">Lv ${li + 1} · ${LEVELS[li][1]}${starTxt(s.xp)}</div><div class="mu" style="color:#cfd2ff">Total ${s.xp} XP</div>${xpBar(s.xp, { dark: 1 })}</div>
  <p class="mu" style="text-align:center">Dikuasai ${mastered}/${b.length} soal${s.ans ? ' · benar ' + Math.round(s.cor * 100 / s.ans) + '% dari ' + s.ans : ''}</p>
  ${bossCard()}<div class="row" style="justify-content:center;gap:8px;margin:4px 0"><span class="streak">🔥 ${streakOf(s)} hari</span><button class="chip" onclick="go('#/ach')">🎖 Lencana ${achVis().filter(i => s.ach[ACH[i][0]]).length}/${achVis().length}</button></div>
  <button class="btn" id="k5">⚡ Kuis kilat · 5 soal</button>
  ${tt.size ? `<button class="btn" id="kt">🩺 Kasus hari ini · ${[...tt].map(t => TOPICS[t]).join(', ')}</button>` : ''}
  <button class="btn o" id="ktp">📚 Pilih topik</button>
  ${wrong.length ? `<button class="btn o" id="kw">🔁 Ulang soal yang salah (${wrong.length})${due.length ? ' · ' + due.length + ' siap' : ''}</button>` : ''}
  ${Team.key ? '<button class="btn o" onclick="go(\'#/rank\')">🏆 Peringkat tim minggu ini</button>' : ''}
  <button class="btn red" onclick="go('#/darurat')">🆘 Kartu darurat (offline)</button>
  <p class="mu">Kuis bebas, tidak ada kewajiban harian. Benar pertama kali +10 XP, benar ulangan +3, 5/5 bonus +10. Soal yang salah muncul lagi beberapa hari kemudian.</p>
  <div class="sec">Tingkatan</div>${LEVELS.map((l, i) => `<div class="row" style="opacity:${i > li ? 0.4 : 1}"><img src="${lvIcon(i)}" style="width:40px;height:40px"><span class="${i === li ? 'b' : 'mu'}">Lv ${i + 1} · ${l[1]} · ${l[0]} XP${i >= 8 ? ' · ★' + (l[0] - STAR_FROM) / STAR_XP : ''}</span></div>`).join('')}<p class="mu">⭐ Mulai Mythic, tiap ${STAR_XP} XP dapat 1 bintang ★, terus tanpa batas.</p>`;
  $('#k5').onclick = () => quiz(pick(b, null, 5)); if ($('#boss')) $('#boss').onclick = () => bossIntro();
  if ($('#kt')) $('#kt').onclick = () => quiz(pick(b, tt, 5));
  if ($('#kw')) $('#kw').onclick = () => quiz((due.length ? due : wrong).sort(() => Math.random() - 0.5).slice(0, 5));
  $('#ktp').onclick = () => {
    const cnt = {}; b.forEach(q => (cnt[q.t] = (cnt[q.t] || 0) + 1)); const on = new Set();
    main.innerHTML = `<div class="h2">Pilih topik</div>${Object.keys(TOPICS).map(t => `<button class="chip" style="margin:4px" data-t="${t}">${TOPICS[t]} (${cnt[t] || 0})</button>`).join('')}<button class="btn" id="st">Mulai 5 soal</button>`;
    main.querySelectorAll('[data-t]').forEach(x => (x.onclick = () => { on.has(x.dataset.t) ? on.delete(x.dataset.t) : on.add(x.dataset.t); x.classList.toggle('on'); }));
    $('#st').onclick = () => quiz(pick(b, on, 5));
  };
}
function quiz(qs, boss) {
  if (!qs.length) { toast('Belum ada soal untuk pilihan ini'); return; }
  const isB = boss != null, log = []; let i = 0, score = 0, gained = 0, hp = BOSS_HP, life = BOSS_LIFE; if (isB) document.body.classList.add('arena'); const start = lvIdx(Q.get().xp);
  const show = () => {
    const q = qs[i], order = q.o.map((_, k) => k).sort(() => Math.random() - 0.5);
    main.innerHTML = (isB ? `<div class="ba-hud" style="--bc:${BOSSES[boss][4]}"><div class="ba-flash"></div><div class="ba-stage"><div class="bi-aura sm"></div>${bossIcon(boss, 120).replace('class="bossimg"', 'class="bossimg ba-boss" id="bb"').replace('class="bossemo"', 'class="bossemo ba-boss" id="bb"')}<div id="dmg" class="dmgl"></div></div><b class="ba-nm">${BOSSES[boss][0]}</b><div class="hp big"><i id="bhp" style="width:${hp / BOSS_HP * 100}%"></i></div><div class="row" style="justify-content:space-between"><span id="blife" class="hearts">${'❤️'.repeat(life)}${'🖤'.repeat(BOSS_LIFE - life)}</span><span class="b">🗡 ${BOSS_HP - hp}/${BOSS_HP}</span></div></div>` : '') + `<div class="row"><span class="mu b grow">Soal ${i + 1}${isB ? '' : '/' + qs.length}</span><span class="asa asa0" style="background:var(--pr)">${TOPICS[q.t] || q.t}</span></div><p style="font-size:1.15rem;font-weight:700">${esc(q.q)}</p>${order.map((k, j) => `<div class="opt" data-k="${k}">${'ABCD'[j]}.  ${esc(q.o[k])}</div>`).join('')}<div id="ex"></div>`;
    main.querySelectorAll('.opt').forEach(o => (o.onclick = () => {
      if (main.querySelector('.opt.ok')) return;
      const k = +o.dataset.k, ok = k === q.a, s = Q.get(); log.push({ q, k, ok });
      main.querySelector(`.opt[data-k="${q.a}"]`).classList.add('ok'); if (!ok) o.classList.add('no');
      let g = 0; if (ok) { g = (s.ok[q.id] ? 3 : 10) * (isB ? 2 : 1); s.ok[q.id] = 1; delete s.wrong[q.id]; score++; s.cor++; } else s.wrong[q.id] = Date.now();
      s.ans++; s.top[q.t] = s.top[q.t] || [0, 0]; s.top[q.t][0]++; if (ok) s.top[q.t][1]++; addXp(s, g); Q.set(s); gained += g;
      if (isB) { if (ok) { hp--; bossHit(hp); } else { life--; bossHurt(life); } } else buzz(ok ? 35 : [90, 50, 90]);
      const over = isB && (hp <= 0 || life <= 0);
      $('#ex').innerHTML = `<div class="b" style="color:${ok ? '#1b7f3b' : '#c62828'};margin-top:8px">${ok ? (isB ? '⚔ Serangan kena! ' : '✅ Benar  ') + '+' + g + ' XP' : isB ? '💥 Boss menyerang balik! -1 ❤️' : '❌ Kurang tepat'}</div><div class="expl">${esc(q.e)}</div><button class="btn" id="nx">${over ? (hp <= 0 ? '⚔ Tumbangkan boss!' : 'Lihat hasil') : i + 1 < qs.length ? 'Lanjut ›' : 'Lihat hasil'}</button>`;
      $('#nx').onclick = () => { i++; !over && i < qs.length ? show() : done(); };
      $('#ex').scrollIntoView({ behavior: 'smooth' });
    }));
    scrollTo(0, 0);
  };
  const done = () => {
    const s = Q.get(), dn = new Date(); if (dn.getHours() < 4) s.night = 1; if (dn.getDay() === 5 && dn.getDate() === 13) s.f13 = 1; if (score === 0 && qs.length >= 5) s.zero = 1; if (score === qs.length && qs.length >= 5) { addXp(s, 10); s.flaw = (s.flaw || 0) + 1; gained += 10; }
    s.days[todayIso()] = 1; s.best = Math.max(s.best || 0, streakOf(s)); const win = isB && hp <= 0; if (win && !s.boss[week()]) { s.boss[week()] = 1; addXp(s, 50); gained += 50; } Q.set(s);
    pushScore(); syncStats(); const li = lvIdx(Q.get().xp);
    main.innerHTML = `<div style="text-align:center">${isB ? `<div class="ba-end ${win ? 'win' : 'lose'}" style="--bc:${BOSSES[boss][4]}">${win ? '<div class="confetti">' + '🎉✨⭐💥🎊'.repeat(4).split('').filter(c => c.trim()).map((c, k) => `<i style="left:${(k * 37) % 100}%;animation-delay:${(k % 7) * .12}s">${c}</i>`).join('') + '</div>' : ''}${bossIcon(boss, 140)}</div><div class="h2 ba-title">${win ? '⚔ BOSS TUMBANG!' : '💀 Kamu tumbang…'}</div><div class="mu">${win ? (s.boss[week()] === 1 && gained >= 50 ? 'Bonus +50 XP & lencana Pembasmi Boss' : 'Kemenangan latihan') : 'Boss masih bertahan dengan ' + hp + ' HP. Pelajari pembahasan, lalu coba lagi!'}</div>` : `<div style="font-size:3.5rem">${score === qs.length ? '🏆' : score * 2 >= qs.length ? '👍' : '📖'}</div>`}<div class="streakbig">🔥 Streak ${streakOf(Q.get())} hari</div><div class="h2" style="font-size:1.6rem">${score} / ${qs.length} benar</div><div class="b" style="color:var(--ac)">+${gained} XP</div>
    <div class="card" style="margin-top:12px;text-align:left"><div class="row"><b class="grow">Lv ${li + 1} · ${LEVELS[li][1]}${starTxt(Q.get().xp)}</b><b style="color:#1b7f3b">+${gained} XP</b></div>${xpBar(Q.get().xp, { gain: gained })}</div></div>
    <button class="btn" id="ag">⚡ 5 soal lagi</button><button class="btn o" onclick="render()">Kembali</button>
    <div class="sec">📖 Pembahasan</div>${log.map((r, j) => `<details class="card rv ${r.ok ? 'okk' : 'nok'}" ${r.ok ? '' : 'open'}><summary><b>${r.ok ? '✅' : '❌'} ${j + 1}. ${esc(r.q.q)}</b></summary>${r.ok ? '' : `<div class="rvx">Jawabanmu: ${esc(r.q.o[r.k])}</div>`}<div class="rvo">✔ ${esc(r.q.o[r.q.a])}</div>${r.q.e ? `<div class="expl">${esc(r.q.e)}</div>` : ''}</details>`).join('')}`;
    $('#ag').onclick = async () => { document.body.classList.remove('arena'); quiz(pick(await bank(), null, 5)); };
    setTimeout(() => { if (li > start) levelUpFx(li); else starCheck(); checkAch(); checkMast(); syncStats(); }, 400);
  };
  show();
}
function bossHit(hp) {
  const bb = $('#bb'), d = $('#dmg'), bar = $('#bhp'); if (!bb) return;
  bb.classList.remove('hit'); void bb.offsetWidth; bb.classList.add('hit'); if (bar) bar.style.width = Math.max(0, hp) / BOSS_HP * 100 + '%';
  const n = document.createElement('span'); n.className = 'dmg'; n.textContent = hp <= 0 ? '💥 K.O.!' : '💥 -1'; d.appendChild(n); setTimeout(() => n.remove(), 1100);
  buzz(60);
}
function bossHurt(life) {
  const hud = $('.ba-hud'), fl = $('.ba-flash'), bb = $('#bb'), hl = $('#blife'); if (!hud) return;
  [hud, fl, bb].forEach(e => { if (e) { e.classList.remove('shake', 'on', 'atk'); void e.offsetWidth; } }); hud.classList.add('shake'); fl.classList.add('on'); if (bb) bb.classList.add('atk');
  if (hl) hl.textContent = '❤️'.repeat(Math.max(0, life)) + '🖤'.repeat(BOSS_LIFE - Math.max(0, life));
  const n = document.createElement('span'); n.className = 'dmg me'; n.textContent = 'BOSS MENYERANG! -1 ❤️'; $('#dmg').appendChild(n); setTimeout(() => n.remove(), 1200);
  buzz([150, 60, 250]);
}
function bossCard() { const bi = bossNow(), done = Q.get().boss[week()]; return `<button class="bosscd ${done ? 'won' : ''}" id="boss">${bossIcon(bi, 64)}<span class="grow"><span class="sub">👹 BOSS MINGGU INI</span><b>${BOSSES[bi][0]}</b><span class="sub">${done ? '✅ Sudah dikalahkan · main lagi untuk latihan' : '❤️ 3 nyawa · 🗡 8 serangan · XP ganda · bonus +50'}</span></span><span style="font-size:1.6rem">›</span></button>`; }
async function pageRank(sub) {
  setTitle('🏆 Peringkat', true);
  if (sub === 'bulan' || sub === 'hof') return pageRankMonth(sub);
  main.innerHTML = `${rankTabs('')}<div class="h2">Peringkat minggu ini</div><p class="mu">Hanya untuk seru-seruan. XP kuis Senin–Minggu.</p><div id="rk" class="mu">Memuat…</div>${Acc.isDoc() ? '' : `<label class="row" style="font-size:.95rem;color:var(--tx)"><input type="checkbox" id="ro" style="width:auto" ${LS.get('rankOn', true) ? 'checked' : ''}> Tampilkan nama saya</label>`}`;
  if ($('#ro')) $('#ro').onchange = e => { LS.set('rankOn', e.target.checked); pushScore(); };
  await pushScore();
  try {
    const rows = []; for (const [dev, d] of await FS.list('/kuis/' + week() + '/p', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); o.dev = dev; if (o.w > 0 && o.n) rows.push(o); } catch (e) {} }
    rows.sort((a, b) => b.w - a.w);
    $('#rk').innerHTML = rows.length ? rows.map((o, i) => `<div class="row card" ${userLink(o.n)}><b style="width:34px">${['🥇', '🥈', '🥉'][i] || i + 1 + '.'}</b>${avatar(Extra.avatarOf(null, o.n), o.n, 40)}<img src="lv${Math.min(8, (o.lv || 0) + 1)}.png" style="width:40px;height:40px"><span class="grow ${o.dev === deviceId() ? 'b' : ''}" style="color:var(--tx)">${esc(o.n)}<br><span class="mu">${LEVELS[Math.min(7, o.lv || 0)][1]}</span></span><b style="color:var(--ac)">${o.w} XP</b></div>`).join('') : 'Belum ada yang main kuis minggu ini. Jadilah yang pertama! ⚡';
  } catch (e) { $('#rk').textContent = 'Gagal memuat (cek internet).'; }
}
function weekOf(d0) { const d = new Date(d0); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); const y = d.getFullYear(), w1 = new Date(y, 0, 4); const w = 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7); return y + '-W' + String(w).padStart(2, '0'); }
async function pageEval() {
  if (!Acc.isDoc()) return go('#/');
  setTitle('📊 Rekap tim', true);
  main.innerHTML = '<p class="mu">Memuat rekap tim…</p>';
  try {
    const [accs, seen, stats] = await Promise.all([Acc.list(), Acc.lastSeen().catch(() => ({})), Acc.allStats()]);
    const pen = accs.filter(a => a.role === 'penata'), st = {}; stats.forEach(o => (st[o.uid] = o));
    const all = pen.map(a => Object.assign({ name: a.name, uid: a.uid, ans: 0, cor: 0, xp: 0, top: {} }, st[a.uid] || {}, { name: a.name, uid: a.uid })).sort((a, b) => b.xp - a.xp);
    const quizzed = all.filter(o => o.ans > 0);
    const ago = t => (t ? Math.floor((Date.now() - new Date(t).getTime()) / 864e5) : 999);
    // aktivitas 6 minggu (XP mingguan & jumlah penata yang ikut kuis)
    const wks = []; for (let k = 5; k >= 0; k--) wks.push(weekOf(Date.now() - k * 7 * 864e5));
    const act = await Promise.all(wks.map(async w => { let xp = 0, n = 0; try { for (const [, d] of await FS.list('/kuis/' + w + '/p', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); const v = Math.max(0, o.w || 0); if (v > 0) { xp += v; n++; } } catch (e) {} } } catch (e) {} return { w, xp, n }; }));
    const mx = Math.max(1, ...act.map(a => a.xp)), thisWk = act[act.length - 1];
    // peta topik
    const tot = {}; quizzed.forEach(o => Object.entries(o.top || {}).forEach(([t, [a, c]]) => { tot[t] = tot[t] || [0, 0]; tot[t][0] += a; tot[t][1] += c; }));
    const topics = Object.keys(TOPICS).map(t => { const [a, c] = tot[t] || [0, 0]; return [t, a, a ? c / a : null]; }).sort((x, y) => (x[2] == null) - (y[2] == null) || (x[2] || 0) - (y[2] || 0));
    const col = r => (r == null ? 'var(--line)' : r < 0.6 ? '#e5484d' : r < 0.75 ? '#f5a524' : '#2bb673');
    const sumA = quizzed.reduce((x, o) => x + o.ans, 0), sumC = quizzed.reduce((x, o) => x + o.cor, 0);
    const quiet = all.filter(o => ago(o.at) >= 7 && ago(seen[o.uid]) >= 3);
    main.innerHTML = `<div class="grid2" style="grid-template-columns:1fr 1fr"><div class="tile">Penata terdaftar<b>${pen.length}</b></div><div class="tile">Ikut kuis minggu ini<b>${thisWk.n}</b></div><div class="tile">Total jawaban<b>${sumA}</b></div><div class="tile">Rata-rata benar<b>${sumA ? Math.round(sumC * 100 / sumA) : 0}%</b></div></div>
      <div class="card"><b>📈 Aktivitas kuis 6 minggu</b><div class="chart">${act.map((a, k) => `<div class="col ${k === act.length - 1 ? 'today' : ''}"><span>${a.xp || ''}</span><i style="height:${a.xp / mx * 100}%"></i><em>${k === act.length - 1 ? 'Ini' : 'W' + a.w.slice(-2)}</em></div>`).join('')}</div><div class="mu">Batang = total XP tim per minggu · ${act.map(a => a.n).join(' / ')} penata ikut</div></div>
      <div class="card"><b>🗺 Peta topik tim</b><div class="mu" style="margin-bottom:6px">Urut dari yang paling lemah. 🔴 &lt;60% · 🟠 60–74% · 🟢 ≥75%</div>${topics.map(([t, a, r]) => `<div class="tmap"><span>${MAST[t] ? MAST[t][0] : ''} ${TOPICS[t]}</span><div class="tbar"><i style="width:${r == null ? 0 : r * 100}%;background:${col(r)}"></i></div><b style="color:${col(r)}">${r == null ? '–' : Math.round(r * 100) + '%'}</b><em>${a}</em></div>`).join('')}</div>
      ${quiet.length ? `<div class="card"><b>👋 Perlu disapa</b><div class="mu">Belum kuis ≥7 hari dan jarang buka aplikasi</div>${quiet.map(o => `<div class="row" ${userLink(o.name)}>${avatar(Extra.avatarOf(o.uid, o.name), o.name, 34)}<span class="grow">${esc(o.name)}</span><span class="mu">${ago(o.at) >= 999 ? 'belum pernah kuis' : ago(o.at) + ' hari'}</span></div>`).join('')}</div>` : ''}
      <div class="sec">Per penata</div>${all.map(o => { const w = Object.entries(o.top || {}).filter(([, [a]]) => a >= 2).map(([t, [a, c]]) => [t, c / a]).filter(x => x[1] < 0.75).sort((x, y) => x[1] - y[1])[0], li = lvIdx(o.xp || 0), du = o.duel || {};
        return `<div class="card" ${userLink(o.name)}><div class="row">${avatar(Extra.avatarOf(o.uid, o.name), o.name, 42, li)}<span class="grow"><b>${esc(o.name)}</b><br><span class="mu">Lv ${li + 1} ${LEVELS[li][1]} · ${o.xp || 0} XP</span></span><b>${o.ans ? Math.round(o.cor * 100 / o.ans) + '%' : '–'}</b></div>
        <div class="mu">${o.ans} jawaban · dikuasai ${Object.keys(o.ok || {}).length} soal · 🔥${o.best || 0} · ⚔${o.boss || 0} boss · 🤺 duel ${du.w || 0} menang, ${du.l || 0} kalah${(o.mch || []).length ? ' · 👑×' + o.mch.length : ''}${w ? ' · perlu latihan: <b>' + (TOPICS[w[0]] || w[0]) + ' (' + Math.round(w[1] * 100) + '%)</b>' : ''}<br>Kuis terakhir: ${o.at ? ago(o.at) === 0 ? 'hari ini' : ago(o.at) + ' hari lalu' : 'belum pernah'}</div></div>`; }).join('') || '<p class="mu">Belum ada penata terdaftar.</p>'}`;
  } catch (e) { main.innerHTML = '<p>⚠ ' + esc(e.message) + '</p>'; }
}

function newsDialog() {
  const cur = LS.get('pengumuman', null);
  const ov = document.createElement('div'); ov.className = 'ov'; ov.style.background = '#000a'; ov.style.touchAction = 'auto';
  ov.innerHTML = `<div class="card" style="width:92%;max-width:480px;background:var(--bg)"><div class="h2">📢 Pengumuman</div><p class="mu">Tampil di atas beranda semua penata + notifikasi.</p><textarea id="nt" rows="4" placeholder="mis. Rapat tim anestesi Jumat jam 13.00 di ruang SMF">${esc(cur && cur.text || '')}</textarea>
    <div class="row"><button class="btn o" id="nc">Tutup</button>${cur && cur.text ? '<button class="btn o" id="nd">Hapus</button>' : ''}<button class="btn" id="ns">Kirim</button></div></div>`;
  document.body.appendChild(ov);
  ov.querySelector('#nc').onclick = () => ov.remove();
  if (ov.querySelector('#nd')) ov.querySelector('#nd').onclick = async () => { await Extra.clearNews(); ov.remove(); toast('Pengumuman dihapus'); render(); };
  ov.querySelector('#ns').onclick = async () => { const t = ov.querySelector('#nt').value; if (!t.trim()) return toast('Isi pengumuman'); try { await Extra.postNews(t); ov.remove(); toast('Terkirim ke tim'); render(); } catch (e) { toast('⚠ ' + e.message); } };
}
function statCard() {
  const st = LS.get('stats', {}), last7 = []; for (let i = 6; i >= 0; i--) last7.push([todayIso(-i), st[todayIso(-i)]]);
  const fut = Object.keys(st).filter(d => d > todayIso()).sort().slice(0, 2).map(d => [d, st[d]]);
  const ser = last7.concat(fut), mx = Math.max(1, ...ser.map(([, v]) => (v ? v.n : 0)));
  const tot = ser.reduce((a, [, v]) => a + (v ? v.n : 0), 0); if (!tot) return '';
  const asa = [0, 0, 0, 0, 0], cito = ser.reduce((a, [, v]) => a + (v ? v.cito : 0), 0); ser.forEach(([, v]) => v && v.asa.forEach((n, k) => (asa[k] += n)));
  return `<div class="card" id="stat"><b>📊 Statistik operasi</b><div class="chart">${ser.map(([d, v]) => `<div class="col ${d === todayIso() ? 'today' : ''}"><span>${v ? v.n : ''}</span><i style="height:${(v ? v.n : 0) / mx * 100}%"></i><em>${d === todayIso() ? 'Hari ini' : new Date(d + 'T00:00').toLocaleDateString('id-ID', { weekday: 'short' })}</em></div>`).join('')}</div>
    <div class="mu">${tot} operasi · ${cito} cito · ASA 1: ${asa[1]} · ASA 2: ${asa[2]} · ASA 3: ${asa[3]} · ASA 4+: ${asa[4]}</div></div>`;
}
async function jadwalCard(days) {
  const d = days.filter(x => x >= todayIso()).sort()[0]; if (!d) return `<div class="card jcard" onclick="go('#/jadwal')"><b>📅 Jadwal operasi</b><div class="mu">Belum ada jadwal terbaru. Jadwal muncul otomatis begitu dokter membagikannya.</div></div>`;
  const s = await IDB.get('day:' + d); if (!s) return '';
  const ps = s.patients.filter(p => p.include !== false), cito = ps.filter(p => /c[iy]to/i.test([p.rencana, p.diagnosis, p.jamOp].join(' '))).length, berat = ps.filter(p => p.asa && asaLevel(p) >= 3).length;
  return `<div class="card jcard" onclick="go('#/jadwal')"><div class="row"><b class="grow">📅 ${d === todayIso() ? 'Operasi hari ini' : 'Operasi ' + esc(dayLabel(d))}</b><span class="mu">lihat semua ›</span></div>
    <div class="jstat"><span><b>${ps.length}</b>pasien</span><span class="c"><b>${cito}</b>cito</span><span class="r"><b>${berat}</b>ASA ≥3</span></div>
    ${ps.slice(0, 4).map(p => `<div class="jrow pa${p.asa ? Math.min(4, asaLevel(p)) : 0}">${jamOf(p) ? `<span class="jam">${esc(jamOf(p))}</span>` : '<span class="jam o">--.--</span>'}<span class="grow"><b>${esc(p.name || '-')}</b> <span class="mu">${esc(rClean(p.rencana || '').slice(0, 40))}</span></span></div>`).join('')}${ps.length > 4 ? `<div class="mu" style="text-align:center;margin-top:4px">+${ps.length - 4} pasien lainnya</div>` : ''}</div>`;
}
const DR_TITLE_IMG = true;   // true setelah gambar drtitle.webp dipasang
function drBadge(px) { return DR_TITLE_IMG ? `<img src="drtitle.webp" style="width:${px}px;height:${px}px" alt="">` : `<span style="font-size:${Math.round(px * .8)}px;line-height:1">👑</span>`; }
const isDrName = n => /^dr\.?\s/i.test(n || '');
const CAPNO = '<svg class="capno" viewBox="0 0 800 40" preserveAspectRatio="none"><path d="' + Array.from({ length: 4 }, (_, k) => { const x = k * 200; return `M${x} 34 L${x + 60} 34 L${x + 68} 10 Q${x + 110} 6 ${x + 140} 4 L${x + 148} 34 L${x + 200} 34`; }).join(' ') + '"/></svg>';
async function pageHome() {
  const hasToday = !!(await IDB.get('day:' + todayIso()));
  try { window.Android && Android.setToday && Android.setToday(hasToday ? todayIso() : ''); } catch (e) {}
  if (hasToday && LS.get('dutyDone', '') !== todayIso()) return checkIn(false);
  setTitle('Heryuma PREOP', false);
  const days = await Sync.days(), doc = Acc.isDoc();
  try { for (const d of days) { if (!LS.get('stats', {})[d]) Extra.recordDay(d, await IDB.get('day:' + d)); } } catch (e) {}
  if (!window._tips) try { window._tips = await (await fetch('tips.json?v=' + APP_VERSION)).json(); } catch (e) { window._tips = []; }
  const news = LS.get('pengumuman', null), juara = LS.get('juara', []);
  if (!doc) { const s = Q.get(), me0 = norm((Acc.me() || {}).name || ''), ix = juara.findIndex(o => norm(o.n || '') === me0); if (ix >= 0 && me0) { const k = 'jw.' + (juara[0] && juara[0].wk || week()); if (!LS.get(k, false)) { LS.set(k, true); if (ix === 0) s.champ = (s.champ || 0) + 1; s.top3 = (s.top3 || 0) + 1; Q.set(s); } } setTimeout(() => { checkMonthChamp(); checkAch(); }, 800); }
  const me = Acc.me() || {}, myAv = Extra.avatarOf(me.uid, me.name), myQ = Q.get(), myLv = lvIdx(myQ.xp);
  const nToday = ((await IDB.get('day:' + todayIso())) || { patients: [] }).patients.filter(p => p.include !== false).length, stk = streakOf(myQ), nx = LEVELS[myLv + 1];
  const nm = esc((me.name || '').replace(/^dr\.?\s*/i, '').split(' ')[0] || 'kawan'), dp = dayPart();
  const sub = doc ? `<div class="sub drt">${drBadge(22)}<b>Dokter Anestesi</b></div>` : `<div class="sub"><img src="${lvIcon(myLv)}" alt="">Lv ${myLv + 1} · ${LEVELS[myLv][1]}${starTxt(myQ.xp)}${stk ? ` · <span class="streak">🔥 ${stk}</span>` : ''}</div>${xpBar(myQ.xp, { dark: 1 })}`;
  let h = (BANNER_IMG ? '<img src="banner.webp" class="banner" alt="">' : '') + `<div class="welcome tp-${dp[0]} ${doc ? 'doc' : ''}" onclick="go('#/profil')"><span class="avring ${doc ? '' : 'r' + myLv}">${avatar(myAv, me.name, 62)}</span><div class="grow"><div class="hi">${dp[2]} ${dp[1]}, ${doc ? 'dr. ' : ''}${nm}</div>${sub}${myAv == null ? '<div class="pickav">🖼 Pilih avatar kamu ›</div>' : ''}</div><div class="wk"><b>${nToday}</b>operasi<br>hari ini</div>${CAPNO}<span class="capl">EtCO₂</span></div>`;
  h += doc ? tiles([['📅', 'Jadwal', '#/jadwal', 0], ['📥', 'Impor chat', 'impor', 0], ['📈', 'Rekap tim', '#/eval', 0], ['⚔', 'Arena', '#/arena', 0], ['🏆', 'Peringkat tim', '#/rank', 0], ['👥', 'Akun tim', '#/akun', 0], ['📢', 'Pengumuman', 'news', 0], ['👹', 'Boss minggu ini', 'bossinfo', 0], ['🆘', 'Darurat', '#/darurat', 0], ['📊', 'Statistik', 'stat', 0]])
    : tiles([['📅', 'Jadwal', '#/jadwal', 0], ['🎯', 'Kuis', '#/kuis', 0], ['👹', 'Boss', 'boss', myQ.boss[week()] ? 0 : '!'], ['🤺', 'Duel', '#/duel', duelBadge()], ['🏆', 'Peringkat', '#/rank', 0], ['🏛', 'Hall of Fame', '#/rank/hof', 0], ['🎖', 'Lencana', '#/ach', 0], ['🆘', 'Darurat', '#/darurat', 0]], 4);
  h += (news && news.text ? `<div class="card news2"><div class="row"><b class="grow">📢 Pengumuman</b><span class="mu">${esc((news.at || '').slice(8, 10) + '/' + (news.at || '').slice(5, 7))}</span></div><div style="white-space:pre-line;margin-top:4px">${esc(news.text)}</div><div class="mu">— ${esc(news.by || 'dokter')}</div></div>` : '')
    + hofCard() + (hasToday ? dutyCard() : '') + (await jadwalCard(days))
    + (tipToday() ? `<div class="card tip"><b>💡 Tips hari ini</b><div>${esc(tipToday())}</div></div>` : '')
    + (juara.length ? `<div class="card"><div class="row"><b class="grow">🏆 Juara kuis minggu ini</b><a class="mu" href="#/rank">lihat semua ›</a></div><div class="podium">${juara.map((o, i) => `<div class="pd p${i}" ${userLink(o.n)}>${avatar(Extra.avatarOf(null, o.n), o.n, i ? 44 : 56)}<img src="lv${Math.min(8, (o.lv || 0) + 1)}.png" alt=""><b>${['🥇', '🥈', '🥉'][i]} ${esc(o.n)}</b><span class="mu">${o.w} XP</span></div>`).join('')}</div></div>` : '')
    + statCard();
  main.innerHTML = h; bindTiles();
  if (!doc && !myQ.boss[week()] && !LS.get('bossIntro.' + week() + '.' + me.uid, false)) { let tries = 0; const tryIntro = () => { if (!(location.hash === '' || location.hash === '#/')) return; if (document.querySelector('.ov,.ovl,.tour')) { if (++tries < 40) setTimeout(tryIntro, 1500); return; } LS.set('bossIntro.' + week() + '.' + me.uid, true); bossIntro(); }; setTimeout(tryIntro, 1500); }
}
function pageProfil() {
  const u = Acc.me(); if (!u) return go('#/');
  setTitle('🖼 Foto profil', true);
  const cur = Extra.avatarOf(u.uid, u.name), q = Q.get(), li = lvIdx(q.xp);
  main.innerHTML = `<div class="lvcard" style="padding:20px">${avatar(cur, u.name, 96)}<div style="font-size:1.3rem;font-weight:800;margin-top:8px">${esc(u.name)}</div>${Acc.isDoc() ? `<div class="row" style="justify-content:center;gap:6px">${drBadge(30)}<b>Dokter Anestesi</b></div>` : `${bestTitle(q.top) ? `<div class="ttl">🏅 ${esc(bestTitle(q.top))}</div>` : ''}<div class="row" style="justify-content:center"><img src="${lvIcon(li)}" style="width:34px;height:34px"> Lv ${li + 1} · ${LEVELS[li][1]}${starTxt(q.xp)}</div>${xpBar(q.xp, { dark: 1 })}`}</div>
    ${Acc.isDoc() ? '' : `<div class="pstat"><span><b>${q.ans}</b>jawaban</span><span><b>${q.ans ? Math.round(q.cor * 100 / q.ans) : 0}%</b>benar</span><span><b>🔥${q.best || 0}</b>streak terbaik</span><span><b>🤺${q.dw || 0}</b>menang duel</span><span><b>⚔${Object.keys(q.boss || {}).length}</b>boss</span></div><div class="sec">🏅 Penguasaan kasus</div>${mastGrid(q.top, true)}<div class="sec">🖼 Ganti avatar</div>`}
    ${Acc.isDoc() ? `<div class="sec">👑 Khusus dokter</div><div class="avgrid"><button class="avpick ${+cur === AV_DR ? 'on' : ''}" data-a="${AV_DR}">${avatar(AV_DR, u.name, 58)}</button></div>` : ''}
    ${AV_GROUPS.map(([t, a, b]) => `<div class="sec">${t}</div><div class="avgrid">${Array.from({ length: b - a }, (_, k) => a + k).map(i => `<button class="avpick ${cur != null && +cur === i ? 'on' : ''}" data-a="${i}">${avatar(i, u.name, 58)}</button>`).join('')}</div>`).join('')}`;
  main.querySelectorAll('[data-a]').forEach(b => (b.onclick = async () => { try { await Extra.setAvatar(+b.dataset.a); toast('Avatar disimpan'); pageProfil(); } catch (e) { toast('⚠ ' + e.message); } }));
}
async function pageAkun() {
  if (!Acc.isDoc()) return go('#/');
  setTitle('👥 Akun tim', true);
  main.innerHTML = '<p class="mu">Memuat…</p>';
  try {
    const [accs, seen, stats] = await Promise.all([Acc.list(), Acc.lastSeen(), Acc.allStats()]);
    const st = {}; stats.forEach(o => (st[o.uid] = o));
    const pen = accs.filter(a => a.role === 'penata').sort((a, b) => a.name.localeCompare(b.name)), doc = accs.filter(a => a.role === 'dokter');
    const d = t => (t ? t.slice(8, 10) + '/' + t.slice(5, 7) + ' ' + t.slice(11, 16) : '-');
    const row = a => `<div class="card"><div class="row">${avatar(Extra.avatarOf(a.uid, a.name), a.name, 42)}<span class="grow"><b>${a.role === 'dokter' ? '🩺' : '💉'} ${esc(a.name)}</b> ${a.pw ? '<span class="mu">🔒 ' + (a.role === 'dokter' ? 'password' : 'PIN') + '</span>' : '<span class="mu">tanpa PIN</span>'}<br>
      <span class="mu">Daftar ${d(a.created)} · aktif terakhir ${d(seen[a.uid])}${st[a.uid] ? ' · kuis ' + st[a.uid].xp + ' XP' : ''}</span></span>
      ${a.role === 'penata' && a.pw ? `<button class="btn sm o" data-rp="${a.uid}">Reset PIN</button>` : ''}${a.role === 'penata' ? `<button class="btn sm o" data-del="${a.uid}">Hapus</button>` : ''}</div></div>`;
    main.innerHTML = `<div class="grid2" style="grid-template-columns:1fr 1fr 1fr"><div class="tile">Penata<b>${pen.length}</b></div><div class="tile">Pakai PIN<b>${pen.filter(a => a.pw).length}</b></div><div class="tile">Aktif hari ini<b>${pen.filter(a => (seen[a.uid] || '').startsWith(todayIso())).length}</b></div></div>
      <div class="sec">Penata</div>${pen.map(row).join('') || '<p class="mu">Belum ada penata yang daftar.</p>'}<div class="sec">Dokter</div>${doc.map(row).join('')}`;
    // 1.16.9: penata lupa PIN → dokter reset; saat masuk berikutnya penata membuat PIN baru (XP & riwayat tetap)
    main.querySelectorAll('[data-rp]').forEach(b => (b.onclick = async () => { const a = pen.find(x => x.uid === b.dataset.rp); if (!await askOk('Reset PIN ' + a.name + '? Saat masuk berikutnya ' + a.name + ' diminta membuat PIN baru. XP & riwayat kuis tetap.', 'Reset PIN')) return; try { delete a.pw; a.pinReset = 1; await Acc.save(a); toast('PIN ' + a.name + ' direset'); pageAkun(); } catch (e) { toast('⚠ ' + e.message); } }));
    main.querySelectorAll('[data-del]').forEach(b => (b.onclick = async () => { const a = pen.find(x => x.uid === b.dataset.del); if (!await askOk('Hapus akun ' + a.name + '? Riwayat kuisnya ikut terhapus.', 'Hapus', 1)) return; try { await Acc.remove(a.uid); toast('Akun dihapus'); pageAkun(); } catch (e) { toast('⚠ ' + e.message); } }));
  } catch (e) { main.innerHTML = '<p>⚠ ' + esc(e.message) + '</p>'; }
}
async function pageDarurat() {
  setTitle('🆘 Kartu darurat', false);
  const cs = await (await fetch('darurat.json?v=' + APP_VERSION)).json();
  main.innerHTML = '<p class="mu">Ketuk judul untuk membuka langkah. Selalu panggil dokter anestesi. Dosis mengikuti instruksi dokter / SPO RS.</p>' + cs.map(c => `<div class="dcard" style="border-color:${c.w}"><h3 style="background:${c.w}">▸ ${esc(c.j)}</h3><ol>${c.s.map(x => '<li>' + esc(x) + '</li>').join('')}</ol></div>`).join('');
  main.querySelectorAll('.dcard h3').forEach(h => (h.onclick = () => h.parentNode.classList.toggle('open')));
}

/* ---------- pengaturan ---------- */
function pageSet() {
  setTitle('Akun & pengaturan', false);
  main.innerHTML = `<div class="card"><div class="b">🌙 Tampilan</div><div class="row"><button class="chip ${!LS.get('dark', false) ? 'on' : ''}" data-dk="0">☀ Terang</button><button class="chip ${LS.get('dark', false) ? 'on' : ''}" data-dk="1">🌙 Gelap</button></div>
  <label>Getar saat menjawab (HP Android)</label><div class="row"><button class="chip ${LS.get('buzz', true) ? 'on' : ''}" data-bz="1">📳 Nyala</button><button class="chip ${!LS.get('buzz', true) ? 'on' : ''}" data-bz="0">🔕 Mati</button></div>
  <label>Ukuran huruf</label><div class="row">${[[1, 'Normal'], [1.15, 'Besar'], [1.3, 'Sangat besar']].map(([v, l]) => `<button class="chip ${LS.get('fs', 1) === v ? 'on' : ''}" data-fs="${v}">${l}</button>`).join('')}</div></div>
  <div class="card"><div class="row">${avatar(Extra.avatarOf((Acc.me() || {}).uid, (Acc.me() || {}).name), (Acc.me() || {}).name, 52)}<div class="grow"><div class="b">${esc((Acc.me() || {}).name || '-')}</div><span class="mu">${Acc.isDoc() ? 'dokter' : 'penata'}</span></div><button class="btn sm" onclick="go('#/profil')">🖼 Ganti avatar</button></div><button class="btn sm o" onclick="tour('${Acc.isDoc() ? 'dokter' : 'penata'}')">❓ Cara pakai</button><button class="btn sm o" id="sw">Keluar akun</button></div>
  <div class="card"><div class="b">☁ Tim</div><div class="mu">${Team.code ? 'Tersambung · ID tim ' + Team.fingerprint() : 'Belum tersambung'}<br>Cek terakhir: ${esc((LS.get('lastSync', '') || '-').replace('T', ' '))}</div>
  <button class="btn sm" onclick="refresh(true)">↻ Cek sekarang</button><button class="btn sm o" onclick="checkIn(true)">Ubah absen</button>${Team.code ? '<button class="btn sm red" id="lv">Keluar dari tim</button>' : ''}</div>
  ${Acc.isDoc() && Team.code ? `<div class="card"><div class="b">📤 Jadwal ke koas</div><div class="mu">Jadwal OK <b>hari ini &amp; besok</b> (data lengkap + foto) tampil di aplikasi Koas Anestesi untuk koas gelombang aktif, sebagai bahan belajar. Dinyalakan malam sebelum jaga (setelah 12.00) → tetap menyala sampai hari jaga selesai; dinyalakan pagi → mati besok. ${KoasShare.on() ? `<br>Menyala sampai <b>${esc(KoasShare.until())}</b>.` : ''}</div><div class="row"><button class="chip ${KoasShare.on() ? 'on' : ''}" data-ks="1">📤 Nyala</button><button class="chip ${!KoasShare.on() ? 'on' : ''}" data-ks="0">Mati</button></div></div>` : ''}
  <p class="mu">Heryuma PREOP web v${APP_VERSION}${SHELL ? ' (aplikasi Android)' : ''} · update otomatis.</p>`;
  main.querySelectorAll('[data-dk]').forEach(b => (b.onclick = () => { LS.set('dark', b.dataset.dk === '1'); applyLook(); pageSet(); }));
  main.querySelectorAll('[data-ks]').forEach(b => (b.onclick = async () => { b.disabled = true; try { await KoasShare.set(b.dataset.ks === '1'); toast(b.dataset.ks === '1' ? '📤 Jadwal hari ini & besok dibagikan ke koas' : 'Jadwal ke koas dimatikan'); } catch (e) { toast('⚠ ' + e.message); } pageSet(); }));
  main.querySelectorAll('[data-bz]').forEach(b => (b.onclick = () => { LS.set('buzz', b.dataset.bz === '1'); buzz(40); pageSet(); }));
  main.querySelectorAll('[data-fs]').forEach(b => (b.onclick = () => { LS.set('fs', +b.dataset.fs); applyLook(); pageSet(); }));
  $('#sw').onclick = () => { Acc.logout(); go('#/'); render(); };
  if ($('#lv')) $('#lv').onclick = async () => { if (await askOk('Keluar dari tim? Jadwal di HP ini akan dihapus.', 'Keluar', 1)) { await Team.leave(); go('#/'); render(); } };
}

/* ---------- tampilan: sapaan waktu, naik level layar penuh ---------- */
function dayPart() { const h = new Date().getHours(); return h >= 4 && h < 10 ? ['pagi', 'Selamat pagi', '☀️'] : h >= 10 && h < 15 ? ['siang', 'Selamat siang', '🌤️'] : h >= 15 && h < 18 ? ['sore', 'Selamat sore', '🌇'] : ['malam', 'Selamat malam', '🌙']; }
function confettiHtml(n) { return '<div class="confetti">' + '🎉✨⭐🎊💫'.repeat(n || 5).split('').filter(c => c.trim()).map((c, k) => `<i style="left:${(k * 37) % 100}%;animation-delay:${(k % 9) * .13}s">${c}</i>`).join('') + '</div>'; }
function bigFx(inner, cls) {
  const ov = document.createElement('div'); ov.className = 'lvup ' + (cls || '');
  ov.innerHTML = `<div class="lvup-rays"></div>${confettiHtml(6)}<div class="lvup-in">${inner}<button class="btn">Mantap!</button></div>`;
  ov.querySelector('.btn').onclick = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 300); };
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('go'));
}
function starCheck() {   // rayakan bintang baru (sekali per bintang); naik tingkat dirayakan levelUpFx
  if (Acc.isDoc()) return; const s = Q.get(), n = stars(s.xp); if (n <= (s.stSeen || 0)) return;
  const li = lvIdx(s.xp), lvBaru = (s.lvSeen || 0) < li; s.stSeen = n; s.lvSeen = li; Q.set(s); if (lvBaru) return;
  buzz([60, 40, 60]); bigFx(`<small>⭐ BINTANG BARU ⭐</small><img class="lvup-ic" src="${lvIcon(li)}" alt=""><h1>${esc(LEVELS[li][1])} ★${n}</h1><p>${LEVELS[li + 1] ? `${esc(LEVELS[li + 1][1])} di ★${(LEVELS[li + 1][0] - STAR_FROM) / STAR_XP}` : 'Terus kumpulkan bintang!'} · tiap ${STAR_XP} XP = 1 ★</p>`);
}
function levelUpFx(li) {
  { const s = Q.get(); s.lvSeen = li; s.stSeen = stars(s.xp); Q.set(s); }
  buzz([80, 60, 80, 60, 300]); const me = Acc.me() || {};
  bigFx(`<small>✨ NAIK LEVEL ✨</small><img class="lvup-ic" src="${lvIcon(li)}" alt=""><h1>Lv ${li + 1} · ${LEVELS[li][1]}${starTxt(Q.get().xp)}</h1>
    <div class="lvup-fr">${avatar(Extra.avatarOf(me.uid, me.name), me.name, 76, li)}<span>Bingkai avatar baru<br><b>${FRAMES[Math.min(10, li)] || '-'}</b></span></div>
    ${LEVELS[li + 1] ? `<p>Berikutnya: Lv ${li + 2} ${LEVELS[li + 1][1]} di ${LEVELS[li + 1][0]} XP</p>` : '<p>👑 Level tertinggi tercapai!</p>'}`);
}

/* ---------- musim bulanan & Hall of Fame ---------- */
// Disimpan di bawah koleksi kuis: /kuis/m-YYYY-MM/p/<device> dan /kuis/hof/m/<YYYY-MM>
const MCHAMP_IMG = true;   // true setelah mchamp.webp (lencana juara bulanan) dipasang
function prevMonth(k) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (k || 1)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
function crownIcon(px) { return MCHAMP_IMG ? `<img src="mchamp.webp" style="width:${px}px;height:${px}px" alt="">` : `<span style="font-size:${Math.round(px * .75)}px;line-height:1">👑</span>`; }
async function monthRows(mo) { const rows = []; for (const [dev, d] of await FS.list('/kuis/m-' + mo + '/p', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); o.dev = dev; if (o.m > 0 && o.n) rows.push(o); } catch (e) {} } return rows.sort((a, b) => b.m - a.m); }
async function finalizeMonth(mo) {
  if (LS.get('hofOk.' + mo, false)) return;
  const ex = await FS.get('/kuis/hof/m/' + encodeURIComponent(mo)); if (ex && FS.field(ex, 'd')) { LS.set('hofOk.' + mo, true); return; }
  const rows = await monthRows(mo); if (!rows.length) { LS.set('hofOk.' + mo, true); return; }
  const top = rows.slice(0, 3).map(o => ({ n: o.n, m: o.m, lv: o.lv || 0 }));
  await FS.put('/kuis/hof', { x: '1' });
  await FS.put('/kuis/hof/m/' + encodeURIComponent(mo), { d: await seal(enc.encode(JSON.stringify({ mo, top, at: nowIso() }))) }); LS.set('hofOk.' + mo, true);
}
async function pullHof() { const out = []; for (const [mo, d] of await FS.list('/kuis/hof/m', 'd')) { if (!d) continue; try { out.push(JSON.parse(dec.decode(await openSealed(d)))); } catch (e) {} } out.sort((a, b) => (a.mo < b.mo ? 1 : -1)); LS.set('hof', out); return out; }
function hofOf(name) { return LS.get('hof', []).filter(h => h.top && h.top[0] && norm(h.top[0].n) === norm(name || '')).map(h => h.mo); }
function crownsHtml(name) { const ms = hofOf(name); return ms.length ? `<div class="crowns">${crownIcon(30)}<span class="grow"><b>Juara Bulanan ×${ms.length}</b><br><span class="mu">${ms.map(m => monthName(m)).join(' · ')}</span></span></div>` : ''; }
function hofCard() {
  const h = LS.get('hof', [])[0]; if (!h || h.mo !== prevMonth() || new Date().getDate() > 7 || !h.top || !h.top[0]) return '';
  const c = h.top[0];
  return `<div class="card hofcd" onclick="go('#/rank/hof')">${crownIcon(40)}<span class="avring r${Math.min(10, c.lv || 0)}">${avatar(Extra.avatarOf(null, c.n), c.n, 52)}</span><span class="grow"><span class="mu">👑 JUARA BULANAN ${esc(monthName(h.mo).toUpperCase())}</span><br><b>${esc(c.n)}</b><br><span class="mu">${c.m} XP sebulan · lihat Hall of Fame ›</span></span></div>`;
}
function checkMonthChamp() {
  if (Acc.isDoc()) return; const me = Acc.me() || {}, s = Q.get(); s.mch = s.mch || [];
  const nw = hofOf(me.name).filter(m => !s.mch.includes(m)); if (!nw.length) return;
  s.mch = s.mch.concat(nw); Q.set(s); syncStats(); buzz([120, 80, 120, 80, 400]);
  bigFx(`<small>👑 JUARA BULANAN 👑</small><div class="lvup-crown">${crownIcon(110)}</div><h1>${nw.map(m => monthName(m)).join(', ')}</h1>
    <div class="lvup-fr">${avatar(Extra.avatarOf(me.uid, me.name), me.name, 76)}<span>Namamu diabadikan di<br><b>🏛 Hall of Fame</b></span></div><p>Lencana 👑 Juara Bulanan terbuka.</p>`, 'gold');
}
function rankTabs(cur) { return `<div class="rtabs"><a class="${cur === '' ? 'on' : ''}" href="#/rank">Minggu ini</a><a class="${cur === 'bulan' ? 'on' : ''}" href="#/rank/bulan">Bulan ini</a><a class="${cur === 'hof' ? 'on' : ''}" href="#/rank/hof">🏛 Hall of Fame</a></div>`; }
async function pageRankMonth(sub) {
  if (sub === 'hof') {
    main.innerHTML = `${rankTabs('hof')}<div class="h2">🏛 Hall of Fame</div><p class="mu">Juara 1 tiap musim bulanan diabadikan di sini selamanya.</p><div id="hf" class="mu">Memuat…</div>`;
    let hof = LS.get('hof', []); try { await finalizeMonth(prevMonth()); hof = await pullHof(); } catch (e) {}
    $('#hf').innerHTML = hof.length ? hof.map(h => { const [c, ...rest] = h.top || []; return c ? `<div class="hofrow"><div class="hof-mo">${crownIcon(26)} ${esc(monthName(h.mo))}</div><div class="row" ${userLink(c.n)}><span class="avring r${Math.min(10, c.lv || 0)}">${avatar(Extra.avatarOf(null, c.n), c.n, 58)}</span><span class="grow"><b style="font-size:1.1rem">${esc(c.n)}</b><br><span class="mu">${c.m} XP · ${LEVELS[Math.min(7, c.lv || 0)][1]}</span></span></div>${rest.length ? `<div class="mu" style="margin-top:6px">${rest.map((o, i) => `${['🥈', '🥉'][i]} ${esc(o.n)} (${o.m} XP)`).join(' · ')}</div>` : ''}</div>` : ''; }).join('')
      : `<div class="card" style="text-align:center">${crownIcon(56)}<p>Hall of Fame masih kosong.<br>Juara musim <b>${esc(monthName(month()))}</b> akan diabadikan pada tanggal 1 bulan depan.</p></div>`;
    return;
  }
  const mo = month(), end = new Date(); end.setMonth(end.getMonth() + 1, 0); const left = end.getDate() - new Date().getDate();
  main.innerHTML = `${rankTabs('bulan')}<div class="seasoncd"><small>📆 MUSIM BULANAN</small><b>${esc(monthName(mo))}</b><span>${left ? 'Berakhir ' + left + ' hari lagi' : 'Hari terakhir musim ini!'}</span><em>Juara 1 diabadikan di Hall of Fame + lencana 👑 Juara Bulanan</em></div><div id="rk" class="mu">Memuat…</div>`;
  await pushScore();
  try {
    const rows = await monthRows(mo);
    $('#rk').innerHTML = rows.length ? rows.map((o, i) => `<div class="row card ${i === 0 ? 'lead' : ''}" ${userLink(o.n)}><b style="width:34px">${i === 0 ? '👑' : ['🥇', '🥈', '🥉'][i] || i + 1 + '.'}</b>${avatar(Extra.avatarOf(null, o.n), o.n, 40, o.lv || 0)}<span class="grow ${o.dev === deviceId() ? 'b' : ''}" style="color:var(--tx)">${esc(o.n)}<br><span class="mu">${LEVELS[Math.min(7, o.lv || 0)][1]}</span></span><b style="color:var(--ac)">${o.m} XP</b></div>`).join('') : '<p class="mu">Belum ada yang mengumpulkan XP bulan ini. Jadilah yang pertama!</p>';
  } catch (e) { $('#rk').textContent = 'Gagal memuat (cek internet).'; }
}

/* ---------- duel 1 lawan 1 ---------- */
// Disimpan di /kuis/duel/d/<id>, terenkripsi kode tim. A main dulu lalu dokumen dibuat; B menjawab 5 soal yang sama.
const ARENA_IMG = true;   // true setelah arena.webp (latar arena duel) dipasang
const DUEL_N = 5, DUEL_SEC = 30, DUEL_XP = { w: 30, d: 15, l: 5 }, DUEL_EXP = 3;
const Duel = {
  me() { return Acc.me() || {}; },
  async list() {
    const me = this.me(), out = [], old = Date.now() - 14 * 864e5;
    for (const [id, d] of await FS.list('/kuis/duel/d', 'd')) {
      if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); if (o.a.uid !== me.uid && o.b.uid !== me.uid) continue;
        if (new Date(o.at).getTime() < old) { FS.del('/kuis/duel/d/' + encodeURIComponent(id)).catch(() => {}); continue; } out.push(o); } catch (e) {}
    }
    out.sort((a, b) => (a.at < b.at ? 1 : -1)); LS.set('duels', out); return out;
  },
  async all() {   // v1.16 untuk dokter: semua duel antar penata (tanpa menghapus)
    const out = []; for (const [, d] of await FS.list('/kuis/duel/d', 'd')) { if (!d) continue; try { const o = JSON.parse(dec.decode(await openSealed(d))); if (o.a && o.b) out.push(o); } catch (e) {} }
    return out;
  },
  async save(o) { await FS.put('/kuis/duel', { x: '1' }); await FS.put('/kuis/duel/d/' + encodeURIComponent(o.id), { d: await seal(enc.encode(JSON.stringify(o))) }); FS.stamp('duel', todayIso()); },
  expired(o) { return !o.rb && Date.now() - new Date(o.at).getTime() > DUEL_EXP * 864e5; },
  winner(o) { const A = o.ra, B = o.rb; if (!A || !B) return null; if (B.partial && Date.now() - new Date(B.st || o.at).getTime() < 3600e3) return null; if (A.s !== B.s) return A.s > B.s ? 'a' : 'b'; if (A.ms !== B.ms) return A.ms < B.ms ? 'a' : 'b'; return 'seri'; },
  side(o) { return o.a.uid === this.me().uid ? 'a' : 'b'; },
  outcome(o) { const w = this.winner(o); return !w ? null : w === 'seri' ? 'd' : w === this.side(o) ? 'w' : 'l'; },
  claim(list) {   // beri XP sekali per duel yang sudah selesai
    const s = Q.get(), msgs = []; s.duelDone = s.duelDone || {};
    for (const o of list.slice().sort((x, y) => (x.at < y.at ? -1 : 1))) { const r = this.outcome(o); if (!r || s.duelDone[o.id]) continue; s.duelDone[o.id] = 1; addXp(s, DUEL_XP[r]); s['d' + r] = (s['d' + r] || 0) + 1;
      if (r === 'w' && (s.dlstk || 0) >= 3) s.comeback = 1; s.dlstk = r === 'l' ? (s.dlstk || 0) + 1 : 0; if (o.ar && r === 'w') s.kw = (s.kw || 0) + 1; if (o.ar && r === 'l') s.kl = 1;
      s.dstk = r === 'w' ? (s.dstk || 0) + 1 : 0; s.dbest = Math.max(s.dbest || 0, s.dstk); const my = o['r' + this.side(o)]; if (r === 'w' && my && my.s >= DUEL_N && my.ms < 30000) s.dflash = 1;
      const opp = (o.ar ? 'koas ' : '') + (this.side(o) === 'a' ? o.b.n : o.a.n); msgs.push(`${o.ar ? '🎓 Battle' : '🤺 Duel'} vs ${opp}: ${r === 'w' ? 'kamu MENANG' : r === 'd' ? 'SERI' : 'kamu kalah'} (+${DUEL_XP[r]} XP)`); }
    if (msgs.length) { Q.set(s); pushScore(); syncStats(); setTimeout(checkAch, 600); } return msgs;
  },
};
/* ---------- v1.13 arena penata vs koas (lintas aplikasi Koas Anestesi) ----------
   /kuis/arena/u/<id>  profil pemain   { m: 'YYYY-MM', d: AES-GCM({ id, n, r: 'penata'|'koas', lv, at }) }
   /kuis/arena/d/<id>  battle          { m: 'YYYY-MM', d: AES-GCM({ ar:1, id, at, sec, a:{uid,n,r}, b:{uid,n,r}, q:[{q,o,a,e,t}], ra, rb }) }
   Kunci = SHA-256("preop-koas-v1|" + kode tim + "|" + m), sama dengan kunci Jadwal ke koas, jadi koas tidak pernah memegang kunci tim.
   Soal ikut tersimpan utuh di dokumen, jadi aplikasi koas tidak perlu bank soal PREOP. */
const ARENA_T = ['airway', 'darurat', 'ga', 'sab', 'obstetri', 'pediatri', 'rr', 'paru', 'trauma'];
const Arena = {
  keys: {},
  async key(m) { if (!this.keys[m]) { const d = await crypto.subtle.digest('SHA-256', enc.encode('preop-koas-v1|' + Team.code + '|' + m)); this.keys[m] = await crypto.subtle.importKey('raw', d, 'AES-GCM', false, ['encrypt', 'decrypt']); } return this.keys[m]; },
  async pack(o) { const m = todayIso().slice(0, 7); return { m, d: await KoasShare.seal(await this.key(m), enc.encode(JSON.stringify(o))) }; },
  async open(m, b64) { const a = b64d(b64); return JSON.parse(dec.decode(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: a.subarray(0, 12) }, await this.key(m), a.subarray(12))))); },
  async rows(coll) {
    const out = []; let page = '';
    do {
      const j = await FS.req('GET', coll, null, '&pageSize=300&mask.fieldPaths=m&mask.fieldPaths=d' + (page ? '&pageToken=' + encodeURIComponent(page) : ''));
      if (!j) break;
      for (const doc of j.documents || []) { const id = decodeURIComponent(doc.name.slice(doc.name.lastIndexOf('/') + 1)), m = FS.field(doc, 'm'), d = FS.field(doc, 'd'); if (!m || !d) continue; try { out.push([id, await this.open(m, d)]); } catch (e) {} }
      page = j.nextPageToken || '';
    } while (page);
    return out;
  },
  async hello() {   // daftarkan diri supaya terlihat di aplikasi koas (sehari sekali)
    const u = Acc.me(); if (!u || Acc.isDoc() || !Team.key || LS.get('arenaHi', '') === todayIso()) return;
    try { await FS.put('/kuis/arena', { x: '1' }); await FS.put('/kuis/arena/u/' + encodeURIComponent(u.uid), await this.pack({ id: u.uid, n: u.name, r: 'penata', lv: lvIdx(Q.get().xp) + 1, at: nowIso() })); LS.set('arenaHi', todayIso()); } catch (e) {}
  },
  async koas() { const old = Date.now() - 21 * 864e5; return (await this.rows('/kuis/arena/u')).map(r => r[1]).filter(o => o.r === 'koas' && o.n && new Date(o.at).getTime() > old).sort((a, b) => a.n.localeCompare(b.n)); },
  /* v1.17: skor bulanan permanen. /kuis/arena/h/<YYYY-MM> { m, d: AES-GCM({ mo, r: { idBattle: 'p'|'k'|'s' } }) }
     Disimpan per id battle supaya tidak terhitung dua kali; tulisan yang tertimpa HP lain terisi lagi selama battle-nya masih ada. */
  async record(battles) {
    const book = {}, bad = new Set(), dirty = new Set();
    for (const [mo, d] of await FS.list('/kuis/arena/h', 'd')) { if (!d) continue; try { book[mo] = (await this.open(mo, d)).r || {}; } catch (e) { bad.add(mo); } }
    for (const o of battles) {
      const w = o.a && o.b && Duel.winner(o); if (!w) continue;
      const mo = o.at.slice(0, 7), v = w === 'seri' ? 's' : o[w].r === 'koas' ? 'k' : 'p'; if (bad.has(mo)) continue;
      const r = (book[mo] = book[mo] || {}); if (r[o.id] !== v) { r[o.id] = v; dirty.add(mo); }
    }
    for (const mo of dirty) await FS.put('/kuis/arena/h/' + mo, { m: mo, d: await KoasShare.seal(await this.key(mo), enc.encode(JSON.stringify({ mo, r: book[mo] }))) });
    const months = {};
    for (const mo in book) { const t = (months[mo] = { p: 0, k: 0, s: 0 }); for (const id in book[mo]) t[book[mo][id]]++; }
    return { months, bad };
  },
  async list() {
    const me = Duel.me(), mine = [], all = [], stale = [], old = Date.now() - 14 * 864e5, mon = todayIso().slice(0, 7);
    for (const [id, o] of await this.rows('/kuis/arena/d')) {
      if (!o.a || !o.b) continue;
      o.ar = 1; all.push(o);
      if (new Date(o.at).getTime() < old) { stale.push([id, o]); continue; }
      if (o.a.uid === me.uid || o.b.uid === me.uid) mine.push(o);
    }
    mine.sort((a, b) => (a.at < b.at ? 1 : -1)); LS.set('arenas', mine);
    // battle lama baru dihapus SETELAH hasilnya tercatat
    try {
      const { months, bad } = await this.record(all); LS.set('arenaScore', months[mon] || { p: 0, k: 0, s: 0 });
      for (const [id, o] of stale) if (!bad.has(o.at.slice(0, 7))) FS.del('/kuis/arena/d/' + encodeURIComponent(id)).catch(() => {});
    } catch (e) {}
    return mine;
  },
  async save(o) { await FS.put('/kuis/arena', { x: '1' }); await FS.put('/kuis/arena/d/' + encodeURIComponent(o.id), await this.pack(o)); await this.bump(); },
  // penanda hemat kuota: semua HP cukup membaca 1 dokumen ini; daftar battle dibaca ulang hanya kalau isinya berubah
  async bump() { const t = Date.now() + '-' + rid(4); LS.set('arenaS', t); try { await FS.put('/kuis/arena/s/x', { t }); } catch (e) {} FS.stamp('arena', todayIso()); },
  async changed() { try { const d = await FS.get('/kuis/arena/s/x'); const t = FS.field(d, 't'); if (t && t === LS.get('arenaS', '') && Date.now() - LS.get('arenaAt', 0) < 30 * 60000) return false; LS.set('arenaS', t); return true; } catch (e) { return true; } },
  async refresh(force) { if (!force && !(await this.changed())) return LS.get('arenas', []); const l = await this.list(); LS.set('arenaAt', Date.now()); return l; },
};
function saveBattle(o) { return o.ar ? Arena.save(o) : Duel.save(o); }
function duelBadge() { const me = (Acc.me() || {}).uid; return LS.get('duels', []).concat(LS.get('arenas', [])).filter(o => o.b.uid === me && o.ra && !o.rb && !Duel.expired(o)).length || 0; }
async function pullSocial() {
  const msgs = [];
  try { const m = LS.get('lvByName', {}); for (const o of await Acc.allStats()) if (o.name) m[norm(o.name)] = lvIdx(o.xp || 0); LS.set('lvByName', m); } catch (e) {}
  try { await finalizeMonth(prevMonth()); await pullHof(); } catch (e) {}
  if (Acc.me() && !Acc.isDoc()) try {
    const list = await Duel.list(), seen = new Set(LS.get('duelSeen', [])), me = Duel.me().uid;
    for (const o of list) if (o.b.uid === me && !o.rb && !seen.has(o.id) && !Duel.expired(o)) { seen.add(o.id); msgs.push(`🤺 ${o.a.n} menantangmu duel! Buka menu Duel.`); }
    LS.set('duelSeen', [...seen].slice(-200)); msgs.push(...Duel.claim(list));
  } catch (e) {}
  return msgs;
}
async function arenaPoll(force) {   // dipanggil tiap ±1 menit: 1 baca penanda, daftar dibaca ulang hanya kalau berubah
  const msgs = []; if (!Team.key || !Acc.me() || Acc.isDoc()) return msgs;
  try {
    await Arena.hello();
    const list = await Arena.refresh(force), seen = new Set(LS.get('arenaSeen', [])), me = Duel.me().uid;
    for (const o of list) if (o.b.uid === me && o.ra && !o.rb && !seen.has(o.id) && !Duel.expired(o)) { seen.add(o.id); msgs.push(`🎓 Koas ${o.a.n} menantangmu battle! Buka menu Duel.`); }
    LS.set('arenaSeen', [...seen].slice(-200)); msgs.push(...Duel.claim(list));
  } catch (e) {}
  return msgs;
}
function duelRes(o) { const sd = Duel.side(o), mine = o['r' + sd], th = o['r' + (sd === 'a' ? 'b' : 'a')]; return `${mine ? mine.s : '-'} : ${th ? th.s : '?'}`; }
function monthName(mo) { const [y, m] = mo.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }); }
async function pageArena() {   // v1.16: ringkasan semua pertandingan (akun dokter)
  setTitle('⚔ Arena', true); main.innerHTML = '<p class="mu">Memuat pertandingan…</p>';
  let all = [];
  try { const [d, a] = await Promise.all([Duel.all(), Arena.rows('/kuis/arena/d').then(r => r.map(x => Object.assign(x[1], { ar: 1 })))]); all = d.concat(a.filter(o => o.a && o.b)); }
  catch (e) { main.innerHTML = '<div class="card">⚠ Gagal memuat pertandingan (cek internet).</div>'; return; }
  let months = {}; try { months = (await Arena.record(all.filter(o => o.ar))).months; } catch (e) {}
  all.sort((x, y) => (x.at < y.at ? 1 : -1));
  const mon = todayIso().slice(0, 7), done = all.filter(o => { const w = Duel.winner(o); return w === 'a' || w === 'b' || w === 'seri'; });
  const sc = months[mon] || { p: 0, k: 0, s: 0 }, saved = !!months[mon], wins = {}, koasW = {}, tally = (n, k) => { if (n) wins[n] = wins[n] || { w: 0, l: 0, k }; return wins[n]; };
  for (const o of done) {
    const w = Duel.winner(o);
    if (!saved && o.ar && o.at.slice(0, 7) === mon) { if (w === 'seri') sc.s++; else if (o[w].r === 'koas') sc.k++; else sc.p++; }
    if (w === 'seri') continue; const L = w === 'a' ? 'b' : 'a', isK = x => o.ar && o[x].r === 'koas';
    if (isK(w)) { koasW[o[w].n] = (koasW[o[w].n] || 0) + 1; } else tally(o[w].n, false).w++;
    if (!isK(L)) tally(o[L].n, false).l++;
  }
  const topP = Object.entries(wins).sort((a, b) => b[1].w - a[1].w || a[1].l - b[1].l).slice(0, 3), topK = Object.entries(koasW).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const status = o => {
    const w = Duel.winner(o);
    if (w === 'seri') return '<span class="dchip">🤝 Seri</span>';
    if (w) return `<span class="dchip w">🏆 ${esc(o[w].n.split(' ')[0])}</span>`;
    if (Duel.expired(o)) return '<span class="dchip">⌛ Hangus</span>';
    if (o.rb && o.rb.partial) return '<span class="dchip">▶ Sedang main</span>';
    return `<span class="dchip">⏳ Menunggu ${esc(o.b.n.split(' ')[0])}</span>`;
  };
  const side = (o, x) => { const r = o['r' + x], w = Duel.winner(o); return `<div class="aside ${w === x ? 'w' : ''}"><b>${esc(o[x].n)}</b>${o.ar && o[x].r === 'koas' ? ' <span class="kchip">🎓 koas</span>' : ''}<span>${r && !r.partial ? `${r.s}/${(o.q || []).length || DUEL_N} · ${(r.ms / 1000).toFixed(1)} dtk` : '—'}</span></div>`; };
  const row = o => `<div class="card arow" data-k="${o.ar ? 'k' : 'p'}"><div class="arh"><span class="mu">${o.ar ? '🎓 Penata vs Koas' : '🤺 Antar penata'} · ${esc(dayLabel(o.at.slice(0, 10)))} ${o.at.slice(11, 16)}</span>${status(o)}</div><div class="arv">${side(o, 'a')}<i>VS</i>${side(o, 'b')}</div></div>`;
  const nK = all.filter(o => o.ar).length, nP = all.length - nK;
  main.innerHTML = `<div class="card pvk"><div class="pvkimg"><div class="pvkh">🎓 PENATA vs KOAS · ${esc(monthLabelShort())}</div><div class="pvks"><span><b>${sc.p}</b>Penata</span><i>VS</i><span><b>${sc.k}</b>Koas</span></div></div>${sc.s ? `<p class="mu" style="margin:6px 0 8px;text-align:center">+ ${sc.s} seri</p>` : ''}</div>
    <div class="arstat"><div class="card"><div class="sec">🏅 Penata paling sering menang</div>${topP.map(([n, v], i) => `<div class="arl">${['🥇', '🥈', '🥉'][i]} <b>${esc(n)}</b><span>${v.w} menang · ${v.l} kalah</span></div>`).join('') || '<p class="mu">Belum ada</p>'}</div>
    <div class="card"><div class="sec">🎓 Koas paling tangguh</div>${topK.map(([n, v], i) => `<div class="arl">${['🥇', '🥈', '🥉'][i]} <b>${esc(n)}</b><span>${v} kali mengalahkan penata</span></div>`).join('') || '<p class="mu">Belum ada koas yang menang</p>'}</div></div>
    ${Object.keys(months).some(m => m < mon) ? `<div class="card"><div class="sec">🗓 Skor bulan sebelumnya</div>${Object.keys(months).filter(m => m < mon).sort().reverse().map(m => `<div class="arl"><b>${esc(monthName(m))}</b><span>Penata ${months[m].p} · Koas ${months[m].k}${months[m].s ? ' · seri ' + months[m].s : ''}</span></div>`).join('')}</div>` : ''}
    <div class="rtabs" id="arf"><button class="on" data-f="">Semua (${all.length})</button><button data-f="k">Penata vs Koas (${nK})</button><button data-f="p">Antar penata (${nP})</button></div>
    <div id="arl">${all.map(row).join('') || '<div class="card">Belum ada pertandingan.</div>'}</div>
    <p class="mu">Menampilkan pertandingan 14 hari terakhir (data yang lebih lama dihapus otomatis untuk menghemat kuota). Skor Penata vs Koas tersimpan permanen per bulan.</p>`;
  main.querySelectorAll('#arf button').forEach(b => (b.onclick = () => { main.querySelectorAll('#arf button').forEach(x => x.classList.toggle('on', x === b)); main.querySelectorAll('.arow').forEach(r => (r.style.display = !b.dataset.f || r.dataset.k === b.dataset.f ? '' : 'none')); }));
}
// v1.16.1: dialog konfirmasi sendiri. confirm() bawaan tidak muncul di WebView APK Android, jadi tombol seolah tidak bisa diklik.
function askOk(msg, ok, danger) {
  return new Promise(res => {
    const ov = document.createElement('div'); ov.className = 'ovl';
    ov.innerHTML = `<div class="card achpop"><p style="font-size:1rem;margin:4px 0 14px">${esc(msg)}</p><button class="btn ${danger ? 'danger' : ''}" data-y>${esc(ok || 'Ya')}</button><button class="btn o" data-n>Batal</button></div>`;
    const done = v => { ov.remove(); res(v); };
    ov.querySelector('[data-y]').onclick = () => done(true); ov.querySelector('[data-n]').onclick = () => done(false); ov.onclick = e => { if (e.target === ov) done(false); };
    document.body.appendChild(ov);
  });
}
async function pageDuel(sub) {
  if (Acc.isDoc()) return go('#/eval');
  setTitle('🤺 Duel', true); const s = Q.get();
  const draw = list => {
    const me = Duel.me().uid, dn = o => Duel.winner(o) != null || Duel.expired(o), inc = list.filter(o => o.b.uid === me && !o.rb && !dn(o)), wait = list.filter(o => !dn(o) && !(o.b.uid === me && !o.rb)), fin = list.filter(dn).slice(0, 12);
    const vsRow = (o, right) => { const opp = Duel.side(o) === 'a' ? o.b.n : o.a.n; return `<div class="card drow">${avatar(o.ar ? null : Extra.avatarOf(null, opp), opp, 44)}<span class="grow"><b>${esc(opp)}</b>${o.ar ? ' <span class="kchip">🎓 koas</span>' : ''}<br><span class="mu">${esc(dayLabel(o.at.slice(0, 10)))} ${o.at.slice(11, 16)}</span></span>${right}</div>`; };
    const sc = LS.get('arenaScore', { p: 0, k: 0 });
    main.innerHTML = `<div class="arenahd ${ARENA_IMG ? 'img' : ''}"><small>⚔ ARENA DUEL ⚔</small><b>${s.dw || 0}<i>menang</i></b><b>${s.dd || 0}<i>seri</i></b><b>${s.dl || 0}<i>kalah</i></b></div>
      <button class="btn duelgo" id="dg">⚔ Tantang penata</button>
      <div class="card pvk"><div class="pvkimg"><div class="pvkh">🎓 PENATA vs KOAS · ${esc(monthLabelShort())}</div><div class="pvks"><span><b>${sc.p}</b>Penata</span><i>VS</i><span><b>${sc.k}</b>Koas</span></div></div><button class="btn kgo" id="dk">🎓 Tantang koas</button></div>
      <p class="mu">${DUEL_N} soal sama, ${DUEL_SEC} detik per soal. Benar terbanyak menang; seri → yang lebih cepat menang. Menang +${DUEL_XP.w} XP, seri +${DUEL_XP.d}, kalah +${DUEL_XP.l}. Sekali mulai tidak bisa diulang. Tantangan hangus setelah ${DUEL_EXP} hari.</p>
      ${inc.length ? `<div class="sec">🔥 Tantangan masuk</div>${inc.map(o => vsRow(o, `<button class="btn sm" data-acc="${o.id}">Terima ⚔</button>`)).join('')}` : ''}
      ${wait.length ? `<div class="sec">⏳ Menunggu lawan</div>${wait.map(o => vsRow(o, `<span class="dchip">${Duel.side(o) === 'a' ? 'skor kamu ' + o.ra.s + '/' + DUEL_N : 'berlangsung'}</span>`)).join('')}` : ''}
      ${fin.length ? `<div class="sec">📜 Riwayat</div>${fin.map(o => { const r = Duel.outcome(o); return vsRow(o, Duel.expired(o) ? '<span class="dchip">hangus</span>' : `<span class="dchip ${r}">${r === 'w' ? 'MENANG' : r === 'd' ? 'SERI' : 'KALAH'} ${duelRes(o)}</span>`); }).join('')}` : ''}
      ${!list.length ? '<div class="card" style="text-align:center">Belum ada duel. Tantang temanmu sekarang! 🤺</div>' : ''}`;
    $('#dg').onclick = () => duelPick(list); $('#dk').onclick = () => arenaPick(list);
    main.querySelectorAll('[data-acc]').forEach(b => (b.onclick = async () => { const o = list.find(x => x.id === b.dataset.acc); if (o && await askOk(`Terima tantangan ${o.a.n}${o.ar ? ' (koas)' : ''}? 5 soal, ${o.sec || DUEL_SEC} detik per soal. Sekali mulai tidak bisa diulang.`, 'Terima ⚔')) duelPlay(o, 'b'); }));
  };
  const both = (d, a) => d.concat(a).sort((x, y) => (x.at < y.at ? 1 : -1));
  draw(both(LS.get('duels', []), LS.get('arenas', [])));
  try { const [list, al] = await Promise.all([Duel.list(), Arena.refresh(true).catch(() => LS.get('arenas', []))]); const m = Duel.claim(list).concat(Duel.claim(al)); if (m.length) toast(m.join('\n'), 5000); if ((location.hash || '').startsWith('#/duel')) draw(both(list, al)); } catch (e) { toast('⚠ Gagal memuat duel (cek internet)'); }
}
async function duelPick(list) {
  main.innerHTML = '<div class="h2">Pilih lawan</div><p class="mu">Memuat daftar penata…</p>';
  let accs = LS.get('accCache', []); try { accs = await Acc.list(); } catch (e) {}
  const me = Duel.me().uid, busy = new Set(list.filter(o => o.a.uid === me && Duel.winner(o) == null && !Duel.expired(o)).map(o => o.b.uid));
  const pen = accs.filter(a => a.role === 'penata' && a.uid !== me).sort((a, b) => a.name.localeCompare(b.name));
  main.innerHTML = `<div class="h2">⚔ Pilih lawan</div>${pen.map(a => { const lv = lvOfName(a.name); return `<button class="card drow pick" data-u="${a.uid}" ${busy.has(a.uid) ? 'disabled' : ''}>${avatar(Extra.avatarOf(a.uid, a.name), a.name, 44)}<span class="grow" style="text-align:left"><b>${esc(a.name)}</b><br><span class="mu">${lv >= 0 ? 'Lv ' + (lv + 1) + ' · ' + LEVELS[lv][1] : 'Penata'}</span></span>${busy.has(a.uid) ? '<span class="dchip">menunggu</span>' : '<span style="font-size:1.4rem">⚔</span>'}</button>`; }).join('') || '<p class="mu">Belum ada penata lain yang terdaftar.</p>'}<button class="btn o" onclick="render()">Kembali</button>`;
  main.querySelectorAll('[data-u]').forEach(b => (b.onclick = async () => {
    const a = pen.find(x => x.uid === b.dataset.u), u = Duel.me(), bk = await bank();
    const q = bk.slice().sort(() => Math.random() - 0.5).slice(0, DUEL_N).map(x => x.id);
    duelPlay({ id: rid(16), at: nowIso(), a: { uid: u.uid, n: u.name }, b: { uid: a.uid, n: a.name }, q }, 'a');
  }));
}
function monthLabelShort() { const d = new Date(); return ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][d.getMonth()] + ' ' + d.getFullYear(); }
async function arenaPick(list) {
  main.innerHTML = '<div class="h2">🎓 Pilih koas</div><p class="mu">Memuat daftar koas…</p>';
  let ks = []; try { ks = await Arena.koas(); } catch (e) { main.innerHTML = '<div class="card">⚠ Gagal memuat daftar koas (cek internet).</div><button class="btn o" onclick="render()">Kembali</button>'; return; }
  const me = Duel.me().uid, busy = new Set(list.filter(o => o.ar && o.a.uid === me && Duel.winner(o) == null && !Duel.expired(o)).map(o => o.b.uid));
  main.innerHTML = `<div class="h2">🎓 Tantang koas</div><p class="mu">Soal diambil dari topik yang sama-sama dipelajari: jalan napas, kegawatan, anestesi umum, spinal, obstetri, pediatri, ruang pulih, paru, trauma.</p>${ks.map(k => `<button class="card drow pick" data-k="${esc(k.id)}" ${busy.has(k.id) ? 'disabled' : ''}>${avatar(null, k.n, 44)}<span class="grow" style="text-align:left"><b>${esc(k.n)}</b><br><span class="mu">Koas${k.lv ? ' · Lv ' + esc(String(k.lv)) : ''}</span></span>${busy.has(k.id) ? '<span class="dchip">menunggu</span>' : '<span style="font-size:1.4rem">⚔</span>'}</button>`).join('') || '<div class="card">Belum ada koas di arena. Koas muncul di sini setelah membuka menu <b>Battle → Arena Penata</b> di aplikasi Koas Anestesi.</div>'}<button class="btn o" onclick="render()">Kembali</button>`;
  main.querySelectorAll('[data-k]').forEach(b => (b.onclick = async () => {
    const k = ks.find(x => x.id === b.dataset.k), u = Duel.me(), bk = (await bank()).filter(x => ARENA_T.includes(x.t));
    const q = bk.slice().sort(() => Math.random() - 0.5).slice(0, DUEL_N).map(x => ({ q: x.q, o: x.o, a: x.a, e: x.e, t: x.t }));
    duelPlay({ ar: 1, id: rid(16), at: nowIso(), sec: DUEL_SEC, a: { uid: u.uid, n: u.name, r: 'penata' }, b: { uid: k.id, n: k.n, r: 'koas' }, q }, 'a');
  }));
}
async function duelPlay(o, side) {
  const bk = await bank(), byId = {}; bk.forEach(x => (byId[x.id] = x)); const qs = o.q.map(x => (x && typeof x === 'object' ? x : byId[x])).filter(q => q && q.q && Array.isArray(q.o));
  const SEC = Math.max(10, Math.min(60, +o.sec || DUEL_SEC));
  if (!qs.length) return toast('Soal duel tidak ditemukan');
  const opp = side === 'a' ? o.b : o.a, me = Duel.me(), log = []; let i = 0, score = 0, ms = 0, t0 = 0, tm = null;
  const H = location.hash, alive = () => { if (location.hash === H) return true; if (tm) { clearInterval(tm); tm = null; } return false; };   // keluar dari layar duel = duel berhenti
  document.body.classList.add('arena');
  if (side === 'b') { o.rb = { s: 0, ms: 999999, k: [], partial: 1, st: nowIso() }; try { await saveBattle(o); } catch (e) { document.body.classList.remove('arena'); return toast('⚠ ' + e.message); } }
  main.innerHTML = `<div class="vs ${ARENA_IMG ? 'img' : ''}"><div class="vs-p l">${avatar(Extra.avatarOf(me.uid, me.name), me.name, 96)}<b>${esc(me.name)}</b></div><div class="vs-x">VS</div><div class="vs-p r">${avatar(Extra.avatarOf(opp.uid, opp.n), opp.n, 96)}<b>${esc(opp.n)}</b></div></div><div class="vs-go">Bersiap…</div>`;
  buzz([60, 80, 60]);
  const answer = k => {
    if (!alive()) return; if (tm) { clearInterval(tm); tm = null; } if (main.querySelector('.opt.ok')) return;
    const q = qs[i], ok = k === q.a, dt = Math.min(SEC * 1000, Date.now() - t0); ms += dt; log.push({ q, k, ok });
    main.querySelector(`.opt[data-k="${q.a}"]`).classList.add('ok'); if (k >= 0 && !ok) main.querySelector(`.opt[data-k="${k}"]`).classList.add('no');
    if (ok) score++; buzz(ok ? 35 : [90, 50, 90]);
    const s = Q.get(); s.ans++; if (ok) s.cor++; if (ok && dt > (SEC - 2) * 1000 && dt < SEC * 1000) s.lastsec = 1; if (TOPICS[q.t]) { s.top[q.t] = s.top[q.t] || [0, 0]; s.top[q.t][0]++; if (ok) s.top[q.t][1]++; } s.days[todayIso()] = 1; s.best = Math.max(s.best || 0, streakOf(s)); Q.set(s);
    $('#dsc').textContent = score; $('#dex').innerHTML = `<div class="b" style="color:${ok ? '#1b7f3b' : '#c62828'};margin-top:8px">${k < 0 ? '⏰ Waktu habis' : ok ? '✅ Benar' : '❌ Salah'} · ${(dt / 1000).toFixed(1)} dtk</div><button class="btn" id="dnx">${i + 1 < qs.length ? 'Soal berikutnya ›' : 'Lihat hasil'}</button>`;
    $('#dnx').onclick = () => { if (!alive()) return; i++; i < qs.length ? show() : finish(); };
  };
  const show = () => {
    if (!alive()) return;
    const q = qs[i], order = q.o.map((_, k) => k).sort(() => Math.random() - 0.5);
    main.innerHTML = `<div class="dhud"><span>${avatar(Extra.avatarOf(me.uid, me.name), me.name, 34)}<b id="dsc">${score}</b></span><span class="dq">Soal ${i + 1}/${qs.length}</span><span><b>?</b>${avatar(Extra.avatarOf(opp.uid, opp.n), opp.n, 34)}</span></div>
      <div class="dtime"><i id="dt" style="animation-duration:${SEC}s"></i></div><div class="dleft" id="dl">${SEC}</div>
      <div class="card qcard"><div class="b">${esc(q.q)}</div></div>${order.map(k => `<div class="opt" data-k="${k}">${esc(q.o[k])}</div>`).join('')}<div id="dex"></div>`;
    t0 = Date.now(); main.querySelectorAll('.opt').forEach(b => (b.onclick = () => answer(+b.dataset.k)));
    tm = setInterval(() => { const l = SEC - Math.floor((Date.now() - t0) / 1000); const e = $('#dl'); if (e) e.textContent = Math.max(0, l); if (l <= 5 && e) e.classList.add('hot'); if (l <= 0) answer(-1); }, 250);
    scrollTo(0, 0);
  };
  const finish = async () => {
    const res = { s: score, ms, k: log.map(r => r.k) }; if (new Date().getHours() < 4) { const s0 = Q.get(); s0.night = 1; Q.set(s0); }
    if (side === 'a') o.ra = res; else o.rb = res;
    let saved = true; try { await saveBattle(o); } catch (e) { saved = false; }
    const lk = o.ar ? 'arenas' : 'duels', list = LS.get(lk, []).filter(x => x.id !== o.id); list.unshift(o); LS.set(lk, list);
    const rev = `<div class="sec">📖 Pembahasan</div>${log.map((r, j) => `<details class="card rv ${r.ok ? 'okk' : 'nok'}" ${r.ok ? '' : 'open'}><summary><b>${r.ok ? '✅' : '❌'} ${j + 1}. ${esc(r.q.q)}</b></summary>${r.ok || r.k < 0 ? '' : `<div class="rvx">Jawabanmu: ${esc(r.q.o[r.k])}</div>`}<div class="rvo">✔ ${esc(r.q.o[r.q.a])}</div>${r.q.e ? `<div class="expl">${esc(r.q.e)}</div>` : ''}</details>`).join('')}`;
    if (!saved) { main.innerHTML = `<div class="card" style="text-align:center"><div class="h2">⚠ Gagal mengirim hasil</div><p>Cek internet lalu buka menu Duel lagi.</p></div>${rev}`; return; }
    if (side === 'a') { main.innerHTML = `<div class="dend wait"><small>TANTANGAN TERKIRIM</small><b>${score}/${qs.length}</b><span>${(ms / 1000).toFixed(1)} detik</span><p>Menunggu <b>${esc(opp.n)}</b> menjawab. Hasilnya muncul di menu Duel & notifikasi.</p></div><button class="btn" onclick="go('#/duel');render()">Ke arena duel</button>${rev}`; return; }
    const r = Duel.outcome(o), A = o.ra, B = o.rb; Duel.claim([o]); const prevLv = lvIdx(Q.get().xp - DUEL_XP[r]), nowLv = lvIdx(Q.get().xp);
    main.innerHTML = `<div class="dend ${r}">${r === 'w' ? confettiHtml(4) : ''}<small>${r === 'w' ? '🏆 KAMU MENANG!' : r === 'd' ? '🤝 SERI!' : '💀 KAMU KALAH'}</small>
      <div class="dscore"><span>${avatar(Extra.avatarOf(o.a.uid, o.a.n), o.a.n, 56)}<b>${A.s}</b><em>${(A.ms / 1000).toFixed(1)} dtk</em></span><i>:</i><span>${avatar(Extra.avatarOf(o.b.uid, o.b.n), o.b.n, 56)}<b>${B.s}</b><em>${(B.ms / 1000).toFixed(1)} dtk</em></span></div>
      <p>+${DUEL_XP[r]} XP</p></div>${xpBar(Q.get().xp, { gain: DUEL_XP[r], dark: 1 })}<button class="btn" onclick="go('#/duel');render()">Ke arena duel</button>${rev}`;
    buzz(r === 'w' ? [80, 60, 80, 60, 300] : [200]); setTimeout(() => (nowLv > prevLv ? levelUpFx(nowLv) : starCheck()), 600);
  };
  setTimeout(show, 1800);
}

/* ---------- router & sinkron berkala ---------- */
async function render() {
  ST.urls.forEach(u => URL.revokeObjectURL(u)); ST.urls = [];
  const h = location.hash || '#/';
  document.body.classList.remove('arena'); const kq = document.querySelector('#nav a[data-t=kuis]'); if (kq) { const dk = Acc.isDoc(); kq.href = dk ? '#/eval' : '#/kuis'; kq.innerHTML = dk ? '<span>📈</span>Rekap' : '<span>🎯</span>Kuis'; }
  const tab = h.startsWith('#/u/') ? 'home' : h.startsWith('#/jadwal') || h.startsWith('#/p/') ? 'jadwal' : h.startsWith('#/kuis') || h.startsWith('#/duel') || h.startsWith('#/arena') || h.startsWith('#/rank') || h.startsWith('#/ach') || h.startsWith('#/eval') ? 'kuis' : h.startsWith('#/darurat') ? 'darurat' : h.startsWith('#/set') || h.startsWith('#/profil') ? 'set' : 'home';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.t === tab));
  $('#nav').style.display = Team.key && Acc.me() ? 'flex' : 'none';
  try {
    // 1.16.7: absen OK wajib sebelum halaman apa pun (kecuali Darurat & Pengaturan) bila jadwal hari ini sudah ada
    if (Team.key && Acc.me() && !h.startsWith('#/darurat') && !h.startsWith('#/set') && LS.get('dutyDone', '') !== todayIso() && await IDB.get('day:' + todayIso())) return checkIn(false);
    if (h.startsWith('#/set')) return pageSet();
    if (h.startsWith('#/kuis')) return pageKuis();
    if (h.startsWith('#/rank')) return pageRank(h.slice(7));
    if (h.startsWith('#/darurat')) return pageDarurat();
    if (!Team.key) return pageSetup();
    if (!Acc.me()) return pageLogin();
    if (h.startsWith('#/eval')) return pageEval();
    if (h.startsWith('#/akun')) return pageAkun();
    if (h.startsWith('#/profil')) return pageProfil();
    if (h.startsWith('#/jadwal')) return pageJadwal();
    if (h.startsWith('#/u/')) return pageUser(decodeURIComponent(h.slice(4)));
    if (h.startsWith('#/ach')) return pageAch();
    if (h.startsWith('#/duel')) return pageDuel(h.slice(7));
    if (h.startsWith('#/arena')) return pageArena();
    const m = h.match(/^#\/p\/([^/]+)\/(.+)$/); if (m) return pagePatient(m[1], decodeURIComponent(m[2]));
    return pageHome();
  } catch (e) { main.innerHTML = '<p>⚠ ' + esc(e.message) + '</p>'; }
}
async function refresh(force) {
  if (!Team.key || document.hidden) return;
  try {
    const msgs = await Sync.run(force); msgs.push(...await arenaPoll(force));
    if (msgs.length) {
      toast(msgs.slice(0, 4).join('\n') + (msgs.length > 4 ? '\n+' + (msgs.length - 4) + ' lainnya' : ''), 6000);
      if (window.Android && Android.notify) try { Android.notify(msgs.join('\n')); } catch (e) {}
    }
    if (force && !msgs.length) toast('Jadwal sudah terbaru');
    sendRecap(); KoasShare.push().catch(() => {});
    const dp = LS.get('dutyPending', null);   // 1.16.7: absen yang gagal terkirim dicoba ulang
    if (dp) { if (dp.d !== todayIso()) LS.del('dutyPending'); else try { await Sync.duty(dp.name, dp.place); LS.del('dutyPending'); toast('✅ Absen terkirim'); } catch (e) {} }
    const h = location.hash || '#/'; if (msgs.length || force || h === '#/' ) if (h === '#/' || h.startsWith('#/p/')) render();
  } catch (e) { if (force) toast('⚠ ' + e.message); }
}
async function sendRecap() {
  if (!(window.Android && Android.setRecap)) return;
  for (const iso of [todayIso(), todayIso(1)]) {
    const s = await IDB.get('day:' + iso); if (!s) continue;
    const ps = s.patients.filter(p => p.include !== false), parts = [];
    for (let k = 1; k <= 4; k++) { const n = ps.filter(p => sumMatch(p, 'asa' + k)).length; if (n) parts.push('ASA ' + k + ': ' + n); }
    const cito = ps.filter(p => /\bc[iy]to\b/i.test((p.rencana || '') + ' ' + (p.rawConsult || ''))).length;
    const ex = [['darah', 'Siapkan darah'], ['icu', 'ICU/HCU'], ['anak', 'Pediatri']].map(([k, l]) => { const n = ps.filter(p => sumMatch(p, k)).length; return n ? l + ': ' + n : ''; }).filter(Boolean);
    try { Android.setRecap(iso, `Hari ini ${ps.length} operasi${cito ? ' · ' + cito + ' cito' : ''}`, [parts.join(' · '), ex.join(' · ')].filter(Boolean).join('\n')); } catch (e) {}
  }
}
const TOUR = {
  penata: [['tour1', 'Jadwal operasi', 'Daftar pasien muncul otomatis dari dokter. Label <b>BARU / BERUBAH</b> menandai yang berubah sejak terakhir dibuka. Tanda <span class="fl r">⚠ merah</span> = perlu perhatian, <span class="fl y">kuning</span> = waspada.'],
    ['tour2', 'Detail pasien', 'Ketuk kartu pasien: lab, foto (geser & cubit untuk zoom), rencana anestesi, kotak pediatri, dan <b>kalkulator darah</b> dengan alarm Siapkan / Masukkan darah.'],
    ['tour3', 'Batal & catatan', 'Tombol <b>Batal / tunda</b> dan <b>Tambah catatan</b> langsung terkirim ke seluruh tim.'],
    ['tour4', 'Absen OK', 'Saat dokter jaga & jadwal hari ini sudah dibagikan, pilih OK tempat bertugas (atau Libur). Daftar petugas terlihat di beranda.'],
    ['tour5', 'Kuis & level', 'Kuis bebas kapan saja, naik level dari Rookie sampai Mythic. Hasil Anda pribadi, peringkat tim bisa dilihat semua.'],
    ['tour6', 'Kartu darurat', 'Langkah singkat anafilaksis, LAST, high spinal, MH, dan lain-lain — bisa dibuka tanpa internet.']],
  dokter: [['tour2', 'Menu dokter', 'Kartu <b>Menu dokter</b> di beranda: impor chat & susun jadwal (Android), dan <b>Evaluasi kuis</b> seluruh penata.'],
    ['tour1', 'Jadwal tim', 'Jadwal yang dokter bagikan langsung muncul di HP semua penata, iPhone maupun Android.'],
    ['tour5', 'Evaluasi kuis', 'Lihat level, % benar, dan topik terlemah tiap penata dan seluruh tim.']],
};
function tour(role) {
  const sl = TOUR[role === 'dokter' ? 'dokter' : 'penata']; let i = 0;
  const ov = document.createElement('div'); ov.className = 'ov tour'; ov.style.touchAction = 'auto';
  const draw = () => { const [ic, t, d] = sl[i];
    ov.innerHTML = `<div class="tcard"><img class="timg" src="${ic}.png" alt=""><div class="tt">${t}</div><div class="td">${d}</div><div class="dots">${sl.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row"><button class="btn o" id="tsk">${i ? '‹ Kembali' : 'Lewati'}</button><button class="btn" id="tnx">${i + 1 < sl.length ? 'Lanjut ›' : 'Mulai 🚀'}</button></div></div>`;
    ov.querySelector('#tnx').onclick = () => { if (++i < sl.length) draw(); else ov.remove(); };
    ov.querySelector('#tsk').onclick = () => { if (i) { i--; draw(); } else ov.remove(); }; };
  draw(); document.body.appendChild(ov);
}
function whatsNew() {
  if (document.querySelector('.tour')) { LS.set('seenVer', APP_VERSION); return; }
  const last = LS.get('seenVer', ''); LS.set('seenVer', APP_VERSION);
  const vn = v => v.split('.').map(Number).reduce((a, x) => a * 1000 + x, 0);
  const vs = Object.keys(CHANGELOG).filter(v => !last || vn(v) > vn(last)).sort((a, b) => vn(b) - vn(a)).slice(0, 3);
  if (!last || last === APP_VERSION || !vs.length) return;
  const ov = document.createElement('div'); ov.className = 'ov'; ov.style.background = '#000a'; ov.style.touchAction = 'auto';
  ov.innerHTML = `<div class="card wnbox"><div class="h2">✨ Yang baru di PREOP</div><div class="wnscroll">${vs.map(v => `<div class="sec">Versi ${v}</div>${CHANGELOG[v].map(x => { const [t, d] = x.split('|'); return `<div class="wn"><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</div>`; }).join('')}`).join('')}</div><button class="btn">Oke, mengerti</button></div>`;
  ov.querySelector('button').onclick = () => ov.remove(); document.body.appendChild(ov);
}
async function checkVersion() {
  try { const v = (await (await fetch('version.json?t=' + Date.now(), { cache: 'no-store' })).json()).version;
    if (v && v !== APP_VERSION && LS.get('reloadedFor', '') !== v) { LS.set('reloadedFor', v); if ('caches' in window) for (const k of await caches.keys()) await caches.delete(k); location.reload(); } } catch (e) {}
}
window.addEventListener('hashchange', render);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(false); checkVersion(); } });
(async () => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (window.Android && Android.setTeam) try { Android.setTeam(''); } catch (e) {}
  if (!Team.code && window.Android && Android.teamCode) { try { const c = Android.teamCode(); if (c) { await Team.set(c); } } catch (e) {} }
  await Team.init().catch(() => {});
  if (window.Android && Android.setTeam && Team.id) try { Android.setTeam(Team.id); } catch (e) {}
  render(); checkVersion(); refresh(false); whatsNew(); sendRecap(); Acc.ping();
  setInterval(() => refresh(false), 60000);
  setInterval(checkVersion, 30 * 60000);
})();
