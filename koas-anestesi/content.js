// =====================================================================
// KONTEN REFERENSI — Koas Anestesi RSUD H. Moh. Ruslan
// Semua isi WAJIB diverifikasi oleh dokter pembimbing sebelum dirilis.
// Edit langsung di file ini; struktur sederhana (judul + isi HTML).
// =====================================================================

const DPK_LIST = [
  "dr. Hj. Sherliyanah, SpAn-TI",
  "dr. Hj. Khairunnisai T., SpAn-TI, Subsp.N.An(K)",
  "dr. I Komang Agus Tri Wismantra, SpAn-TI",
  "dr. Herry Cahya Fathani, SpAn-TI, M.Ked.Klin"
];

// ---------------- AIRWAY ----------------
const AIRWAY = [
  { judul: "LEMON — Prediksi sulit laringoskopi/intubasi", isi: `
<table>
<tr><th>L</th><td><b>Look externally</b> — wajah/leher abnormal, trauma, gigi besar/protrusi, janggut, leher pendek, obesitas</td></tr>
<tr><th>E</th><td><b>Evaluate 3-3-2</b> — buka mulut ≥3 jari, hyoid–mentum ≥3 jari, tiroid–dasar mulut ≥2 jari</td></tr>
<tr><th>M</th><td><b>Mallampati</b> — kelas III–IV = prediktor sulit</td></tr>
<tr><th>O</th><td><b>Obstruction / Obesity</b> — epiglotitis, abses, tumor, trauma, OSA</td></tr>
<tr><th>N</th><td><b>Neck mobility</b> — fleksi-ekstensi terbatas, collar servikal</td></tr>
</table>`},
  { judul: "MOANS — Prediksi sulit ventilasi bag-mask", isi: `
<table>
<tr><th>M</th><td><b>Mask seal</b> — janggut, trauma wajah, wajah cekung</td></tr>
<tr><th>O</th><td><b>Obesity / Obstruction</b> — IMT >26, hamil aterm, angioedema</td></tr>
<tr><th>A</th><td><b>Age</b> >55 tahun</td></tr>
<tr><th>N</th><td><b>No teeth</b> — edentulous (pertahankan gigi palsu saat ventilasi)</td></tr>
<tr><th>S</th><td><b>Stiff lungs / Snoring</b> — asma, PPOK, ARDS; riwayat mendengkur/OSA</td></tr>
</table>`},
  { judul: "RODS — Prediksi sulit SGA (LMA)", isi: `
<table>
<tr><th>R</th><td><b>Restricted mouth opening</b></td></tr>
<tr><th>O</th><td><b>Obstruction</b> — setinggi/di bawah laring</td></tr>
<tr><th>D</th><td><b>Disrupted / Distorted airway</b> — anatomi berubah, seal tidak adekuat</td></tr>
<tr><th>S</th><td><b>Stiff lungs / Stiff cervical spine</b></td></tr>
</table>`},
  { judul: "SHORT — Prediksi sulit krikotiroidotomi", isi: `
<table>
<tr><th>S</th><td><b>Surgery</b> / airway terganggu sebelumnya</td></tr>
<tr><th>H</th><td><b>Hematoma</b> / infeksi leher</td></tr>
<tr><th>O</th><td><b>Obesity</b> / akses sulit</td></tr>
<tr><th>R</th><td><b>Radiation</b> — riwayat radiasi leher</td></tr>
<tr><th>T</th><td><b>Tumor</b></td></tr>
</table>`},
  { judul: "Mallampati & ukuran lain", isi: `
<p>Pasien duduk, buka mulut maksimal, julurkan lidah, <b>tanpa fonasi</b>.</p>
<table>
<tr><th>I</th><td>Palatum molle, fauces, uvula, pilar tonsil terlihat</td></tr>
<tr><th>II</th><td>Palatum molle, fauces, uvula terlihat</td></tr>
<tr><th>III</th><td>Palatum molle & basis uvula</td></tr>
<tr><th>IV</th><td>Hanya palatum durum</td></tr>
</table>
<ul>
<li><b>Thyromental distance</b> &lt;6 cm → prediktor sulit</li>
<li><b>Sternomental distance</b> &lt;12,5 cm → prediktor sulit</li>
<li><b>Upper lip bite test</b> kelas III (gigi bawah tidak bisa menggigit bibir atas) → prediktor sulit</li>
<li><b>Cormack–Lehane</b> (saat laringoskopi): 1 pita suara terlihat penuh · 2 sebagian · 3 hanya epiglotis · 4 epiglotis pun tidak terlihat</li>
</ul>`},
  { judul: "Persiapan intubasi — STATICS", isi: `
<table>
<tr><th>S</th><td><b>Scope</b> — laringoskop, 2 ukuran blade, lampu menyala</td></tr>
<tr><th>T</th><td><b>Tubes</b> — ETT ukuran sesuai + ½ ukuran di atas & bawah, cek cuff</td></tr>
<tr><th>A</th><td><b>Airway</b> — OPA/NPA</td></tr>
<tr><th>T</th><td><b>Tape</b> — plester fiksasi</td></tr>
<tr><th>I</th><td><b>Introducer</b> — stilet/bougie</td></tr>
<tr><th>C</th><td><b>Connector</b> — sambungan ke sirkuit/bag</td></tr>
<tr><th>S</th><td><b>Suction</b> — menyala & di dekat kepala pasien</td></tr>
</table>
<p>Ditambah: obat (induksi, pelumpuh otot, emergency), monitor (SpO₂, EKG, NIBP, kapnografi), preoksigenasi 3–5 menit O₂ 100%.</p>`}
];

// ---------------- SURVEY IGD ----------------
const SURVEY = [
  { judul: "Primary Survey (ATLS)", isi: `
<p>Dilakukan berurutan, <b>atasi masalah saat ditemukan</b> sebelum lanjut. Panduan terbaru menambahkan <b>x</b> di depan (perdarahan eksternal masif dikontrol paling awal).</p>
<table>
<tr><th>x</th><td><b>Exsanguinating hemorrhage</b> — tekan langsung, torniket</td></tr>
<tr><th>A</th><td><b>Airway + proteksi servikal</b> — bicara? suara tambahan (snoring, gurgling, stridor)? chin lift/jaw thrust, suction, OPA/NPA, airway definitif bila perlu</td></tr>
<tr><th>B</th><td><b>Breathing</b> — look-listen-feel, RR, SpO₂, simetris dada; cari tension pneumotoraks, open pneumotoraks, flail chest, hemotoraks masif</td></tr>
<tr><th>C</th><td><b>Circulation + kontrol perdarahan</b> — nadi, CRT, akral, TD, kesadaran; 2 IV line besar, ambil darah (cross-match), cairan hangat, pertimbangkan transfusi dini; sumber perdarahan: dada, abdomen, pelvis, tulang panjang, eksternal</td></tr>
<tr><th>D</th><td><b>Disability</b> — GCS, pupil, lateralisasi, gula darah</td></tr>
<tr><th>E</th><td><b>Exposure / Environment</b> — buka seluruh pakaian, log roll, cegah hipotermia</td></tr>
</table>
<p><b>Adjunct:</b> monitor EKG, kateter urin & NGT (perhatikan kontraindikasi), AGD, foto toraks & pelvis AP, eFAST.</p>`},
  { judul: "Secondary Survey", isi: `
<p>Dimulai setelah primary survey selesai & pasien relatif stabil.</p>
<p><b>Anamnesis AMPLE</b></p>
<table>
<tr><th>A</th><td>Allergies</td></tr>
<tr><th>M</th><td>Medications</td></tr>
<tr><th>P</th><td>Past illness / Pregnancy</td></tr>
<tr><th>L</th><td>Last meal</td></tr>
<tr><th>E</th><td>Events / Environment (mekanisme cedera)</td></tr>
</table>
<p><b>Pemeriksaan head-to-toe:</b> kepala & maksilofasial → servikal & leher → toraks → abdomen → perineum/rektum/vagina → muskuloskeletal → neurologis lengkap.</p>
<p><b>Adjunct:</b> CT scan, foto tambahan, prosedur diagnostik khusus.</p>
<p>Bila kondisi memburuk → <b>kembali ke primary survey</b>.</p>`},
  { judul: "Pemeriksaan 6B (B1–B6)", isi: `
<p>Pemeriksaan per sistem setelah primary survey stabil, bagian dari secondary survey. Tujuannya menilai seluruh sistem dengan runtut.</p>
<table>
<tr><th>B1</th><td><b>Breath</b> (pernapasan)<br>Airway paten? RR, pola dan irama napas, retraksi, napas cuping hidung, gerak dada simetris, jejas/flail chest, deviasi trakea, emfisema subkutis, suara napas (vesikuler, ronki, wheezing, menurun), SpO₂, AGD, foto toraks</td></tr>
<tr><th>B2</th><td><b>Blood</b> (sirkulasi)<br>TD, nadi (frekuensi, kekuatan, irama), CRT, akral (hangat/dingin, basah), konjungtiva anemis, JVP, bunyi jantung (muffled? murmur?), sumber perdarahan, tanda syok, EKG, Hb/Ht, golongan darah & cross-match</td></tr>
<tr><th>B3</th><td><b>Brain</b> (neurologis)<br>GCS, pupil (ukuran, isokor/anisokor, refleks cahaya), lateralisasi/hemiparesis, kejang, tanda peningkatan TIK (nyeri kepala, muntah proyektil, Cushing: hipertensi + bradikardia + napas irregular), tanda fraktur basis kranii (raccoon eyes, Battle's sign, otorea/rinorea), gula darah</td></tr>
<tr><th>B4</th><td><b>Bladder</b> (perkemihan)<br>Produksi urin (target dewasa ≥0,5 mL/kg/jam, anak ≥1 mL/kg/jam), warna & hematuria, distensi kandung kemih, kateter urin. <b>Jangan pasang kateter</b> bila ada darah di OUE, hematom perineum/skrotum, atau prostat melayang (curiga ruptur uretra)</td></tr>
<tr><th>B5</th><td><b>Bowel</b> (pencernaan)<br>Inspeksi abdomen (distensi, jejas, seat-belt sign), bising usus, nyeri tekan, defans muskular, pekak sisi/beralih, eFAST, NGT (residu/darah; kontraindikasi bila curiga fraktur basis kranii, pakai OGT), makan/minum terakhir (risiko aspirasi)</td></tr>
<tr><th>B6</th><td><b>Bone</b> (muskuloskeletal & integumen)<br>Deformitas, krepitasi, nyeri tekan tulang panjang, stabilitas pelvis (cukup sekali, jangan diulang), tulang belakang (log roll), pulsasi & sensorik-motorik distal, sindrom kompartemen (5P), luka, luka bakar (luas %TBSA), suhu & cegah hipotermia</td></tr>
</table>
<p class="muted">Dokumentasikan per B dan ulangi bila kondisi berubah. Bila memburuk → kembali ke primary survey.</p>`},
  { judul: "Glasgow Coma Scale", isi: `
<table>
<tr><th colspan="2">Eye (E)</th></tr>
<tr><td>4</td><td>Spontan</td></tr><tr><td>3</td><td>Dengan suara</td></tr><tr><td>2</td><td>Dengan nyeri</td></tr><tr><td>1</td><td>Tidak ada</td></tr>
<tr><th colspan="2">Verbal (V)</th></tr>
<tr><td>5</td><td>Orientasi baik</td></tr><tr><td>4</td><td>Bingung</td></tr><tr><td>3</td><td>Kata-kata tidak tepat</td></tr><tr><td>2</td><td>Suara tidak bermakna</td></tr><tr><td>1</td><td>Tidak ada</td></tr>
<tr><th colspan="2">Motor (M)</th></tr>
<tr><td>6</td><td>Mengikuti perintah</td></tr><tr><td>5</td><td>Melokalisir nyeri</td></tr><tr><td>4</td><td>Menarik (withdrawal)</td></tr><tr><td>3</td><td>Fleksi abnormal</td></tr><tr><td>2</td><td>Ekstensi</td></tr><tr><td>1</td><td>Tidak ada</td></tr>
</table>
<p>GCS ≤8 → pertimbangkan airway definitif.</p>`},
  { judul: "Klasifikasi syok hemoragik (ATLS)", isi: `
<table>
<tr><th></th><th>I</th><th>II</th><th>III</th><th>IV</th></tr>
<tr><td>Kehilangan darah</td><td>&lt;15%</td><td>15–30%</td><td>31–40%</td><td>&gt;40%</td></tr>
<tr><td>Nadi</td><td>N</td><td>N/↑</td><td>↑</td><td>↑↑</td></tr>
<tr><td>TD sistolik</td><td>N</td><td>N</td><td>N/↓</td><td>↓</td></tr>
<tr><td>Tekanan nadi</td><td>N</td><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><td>RR</td><td>N</td><td>N</td><td>N/↑</td><td>↑</td></tr>
<tr><td>Urin</td><td>N</td><td>N</td><td>↓</td><td>↓↓</td></tr>
<tr><td>GCS</td><td>N</td><td>N</td><td>↓</td><td>↓</td></tr>
<tr><td>Base deficit</td><td>0 s/d −2</td><td>−2 s/d −6</td><td>−6 s/d −10</td><td>&lt;−10</td></tr>
<tr><td>Darah</td><td>Monitor</td><td>Mungkin</td><td>Ya</td><td>Protokol transfusi masif</td></tr>
</table>`}
];

// ---------------- DOSIS (dewasa, kecuali disebut) ----------------
// Format: [kategori, obat, indikasi, dosis]
const DOSIS = [
  ["Induksi & sedasi","Propofol","Induksi","1–2,5 mg/kg IV"],
  ["Induksi & sedasi","Propofol","Sedasi / rumatan","25–75 mcg/kg/menit (sedasi); 100–200 mcg/kg/menit (TIVA)"],
  ["Induksi & sedasi","Ketamin","Induksi","1–2 mg/kg IV; 4–6 mg/kg IM"],
  ["Induksi & sedasi","Ketamin","Analgesia dosis rendah","0,1–0,3 mg/kg IV"],
  ["Induksi & sedasi","Etomidat","Induksi","0,2–0,3 mg/kg IV"],
  ["Induksi & sedasi","Tiopental","Induksi","3–5 mg/kg IV"],
  ["Induksi & sedasi","Midazolam","Sedasi / premedikasi","0,02–0,05 mg/kg IV (titrasi 0,5–1 mg)"],
  ["Induksi & sedasi","Midazolam","Kejang","5–10 mg IV/IM (0,1–0,2 mg/kg)"],
  ["Induksi & sedasi","Dexmedetomidin","Sedasi","Loading 0,5–1 mcg/kg dalam 10 menit (opsional), rumatan 0,2–0,7 mcg/kg/jam"],
  ["Opioid","Fentanil","Analgesia intraoperatif","1–2 mcg/kg IV"],
  ["Opioid","Fentanil","Induksi (tumpul respons laringoskopi)","2–5 mcg/kg IV"],
  ["Opioid","Morfin","Analgesia","0,05–0,1 mg/kg IV (titrasi 2–4 mg)"],
  ["Opioid","Petidin","Analgesia","0,5–1 mg/kg IV/IM"],
  ["Opioid","Petidin","Shivering","12,5–25 mg IV"],
  ["Pelumpuh otot","Suksinilkolin","Intubasi / RSI","1–1,5 mg/kg IV"],
  ["Pelumpuh otot","Rokuronium","Intubasi","0,6 mg/kg IV"],
  ["Pelumpuh otot","Rokuronium","RSI","1–1,2 mg/kg IV"],
  ["Pelumpuh otot","Atrakurium","Intubasi","0,4–0,5 mg/kg IV"],
  ["Pelumpuh otot","Vekuronium","Intubasi","0,08–0,1 mg/kg IV"],
  ["Pelumpuh otot","Cisatrakurium","Intubasi","0,15–0,2 mg/kg IV"],
  ["Reversal","Neostigmin","Reversal pelumpuh otot non-depolarisasi","0,04–0,07 mg/kg IV (maks 5 mg) + atropin 0,02 mg/kg atau glikopirolat 0,01 mg/kg"],
  ["Reversal","Sugammadex","Reversal rokuronium/vekuronium","2 mg/kg (TOF ≥2); 4 mg/kg (PTC 1–2); 16 mg/kg (segera setelah 1,2 mg/kg rokuronium)"],
  ["Reversal","Nalokson","Depresi napas opioid","0,04–0,4 mg IV, titrasi tiap 2–3 menit"],
  ["Reversal","Flumazenil","Reversal benzodiazepin","0,2 mg IV tiap 1 menit, maks 1 mg"],
  ["Henti jantung & aritmia","Adrenalin","Henti jantung","1 mg IV/IO tiap 3–5 menit"],
  ["Henti jantung & aritmia","Amiodaron","VF/VT tanpa nadi","300 mg IV bolus, dosis kedua 150 mg"],
  ["Henti jantung & aritmia","Lidokain","VF/VT tanpa nadi (alternatif amiodaron)","1–1,5 mg/kg IV, lanjut 0,5–0,75 mg/kg"],
  ["Henti jantung & aritmia","Atropin","Bradikardia simtomatik","1 mg IV tiap 3–5 menit, maks 3 mg"],
  ["Henti jantung & aritmia","Adenosin","SVT stabil","6 mg IV bolus cepat + flush; dosis kedua 12 mg"],
  ["Henti jantung & aritmia","MgSO₄","Torsades de pointes","1–2 g IV"],
  ["Vasopresor & inotropik","Efedrin","Hipotensi (bolus)","5–10 mg IV, ulang sesuai respons"],
  ["Vasopresor & inotropik","Fenilefrin","Hipotensi (bolus)","50–100 mcg IV"],
  ["Vasopresor & inotropik","Norepinefrin","Syok (infus)","Mulai 0,05–0,1 mcg/kg/menit, titrasi s/d target MAP"],
  ["Vasopresor & inotropik","Adrenalin","Syok (infus)","0,05–0,5 mcg/kg/menit"],
  ["Vasopresor & inotropik","Vasopresin","Syok septik (tambahan NE)","0,03 U/menit"],
  ["Vasopresor & inotropik","Dobutamin","Syok kardiogenik / inotropik","2–20 mcg/kg/menit"],
  ["Vasopresor & inotropik","Dopamin","Inotropik / vasopresor","5–20 mcg/kg/menit"],
  ["Anafilaksis & lain-lain","Adrenalin","Anafilaksis","0,5 mg IM (0,01 mg/kg, maks 0,5 mg) di paha anterolateral, ulang tiap 5 menit"],
  ["Anafilaksis & lain-lain","Kalsium glukonas 10%","Hiperkalemia / stabilisasi membran","10–30 mL IV pelan (5–10 menit)"],
  ["Anafilaksis & lain-lain","Insulin reguler + dekstrosa","Hiperkalemia (shift K⁺)","10 unit IV + D40% 50 mL (atau D50% 50 mL)"],
  ["Anafilaksis & lain-lain","MgSO₄","Preeklampsia berat / eklampsia","Loading 4 g IV dalam 15–20 menit, rumatan 1 g/jam (sesuai protokol RS)"],
  ["Anafilaksis & lain-lain","Dantrolen","Hipertermia maligna","2,5 mg/kg IV, ulang s/d 10 mg/kg"],
  ["Anafilaksis & lain-lain","Lipid emulsi 20%","LAST (toksisitas anestesi lokal)","Bolus 1,5 mL/kg dalam 2–3 menit, lanjut 0,25 mL/kg/menit"],
  ["Anafilaksis & lain-lain","Asam traneksamat","Trauma perdarahan","1 g IV dalam 10 menit (≤3 jam dari cedera), lanjut 1 g dalam 8 jam"],
  ["Anafilaksis & lain-lain","Ondansetron","PONV","4 mg IV"],
  ["Anafilaksis & lain-lain","Deksametason","Profilaksis PONV","4–8 mg IV saat induksi"],
  ["Anestesi lokal","Lidokain","Dosis maksimal","4,5 mg/kg (7 mg/kg dengan adrenalin)"],
  ["Anestesi lokal","Bupivakain","Dosis maksimal","2,5 mg/kg"],
  ["Anestesi lokal","Ropivakain","Dosis maksimal","3 mg/kg"],
  ["Anestesi lokal","Bupivakain 0,5% hiperbarik","Spinal SC","7,5–12,5 mg (1,5–2,5 mL) sesuai tinggi badan & level blok"],
  ["Pediatri","Adrenalin","Henti jantung anak","0,01 mg/kg IV/IO (0,1 mL/kg 1:10.000), tiap 3–5 menit"],
  ["Pediatri","Defibrilasi","VF/VT tanpa nadi anak","2 J/kg → 4 J/kg → ≥4 J/kg (maks 10 J/kg)"],
  ["Pediatri","Amiodaron","VF/VT tanpa nadi anak","5 mg/kg IV/IO, dapat diulang s/d 3 kali"],
  ["Pediatri","Atropin","Bradikardia anak (vagal)","0,02 mg/kg IV/IO"],
  ["Pediatri","Cairan","Bolus syok anak","10–20 mL/kg kristaloid, evaluasi ulang tiap bolus"],
];

// ---------------- EMERGENCY ----------------
const EMERGENCY = [
  { judul: "RJP Dewasa (BLS/ACLS)", tag:"Henti jantung", isi: `
<ol class="flow">
<li>Pastikan aman → cek respons → <b>panggil bantuan</b>, minta defibrilator</li>
<li>Cek napas & nadi karotis ≤10 detik</li>
<li>Tidak ada nadi → <b>mulai RJP 30:2</b>
<ul><li>Kecepatan 100–120/menit, kedalaman 5–6 cm</li><li>Recoil penuh, minimalkan interupsi</li><li>Dengan airway definitif: kompresi kontinu, 1 napas tiap 6 detik</li></ul></li>
<li>Pasang monitor/defibrilator → <b>cek ritme</b></li>
</ol>
<div class="split">
<div class="box red"><b>Shockable (VF/pVT)</b><br>Kejut (bifasik 120–200 J) → RJP 2 menit → cek ritme → kejut → RJP + <b>adrenalin 1 mg</b> tiap 3–5 menit → kejut → RJP + <b>amiodaron 300 mg</b> (kedua 150 mg)</div>
<div class="box blue"><b>Non-shockable (PEA/Asistol)</b><br>RJP 2 menit + <b>adrenalin 1 mg sesegera mungkin</b>, ulang tiap 3–5 menit. Cek ritme tiap 2 menit. Cari & atasi penyebab.</div>
</div>
<p><b>Penyebab reversibel (5H 5T):</b> Hipovolemia, Hipoksia, H⁺ (asidosis), Hipo/Hiperkalemia, Hipotermia · Tension pneumotoraks, Tamponade jantung, Toksin, Trombosis paru, Trombosis koroner.</p>
<p><b>Kualitas:</b> target EtCO₂ &gt;10 mmHg; lonjakan EtCO₂ mendadak → curigai ROSC.</p>`},
  { judul: "Perawatan pasca-ROSC", tag:"Henti jantung", isi: `
<ul>
<li>Airway: pertimbangkan intubasi, kapnografi</li>
<li>Oksigenasi: target <b>SpO₂ 90–98%</b> (AHA 2025), hindari hiperoksia</li>
<li>Ventilasi: PaCO₂ 35–45 mmHg</li>
<li>Hemodinamik: <b>MAP ≥65 mmHg</b>, SBP ≥90 mmHg — cairan, vasopresor</li>
<li>EKG 12 lead: STEMI → rujuk/konsul kardiologi segera</li>
<li>Tidak sadar → kontrol suhu terarah 32–37,5 °C minimal 36 jam, cegah demam</li>
<li>Gula darah, elektrolit, cari & atasi penyebab</li>
</ul>`},
  { judul: "Bradikardia & Takikardia dengan nadi", tag:"Henti jantung", isi: `
<p><b>Bradikardia simtomatik</b> (hipotensi, penurunan kesadaran, syok, nyeri dada iskemik, gagal jantung akut):</p>
<ol class="flow"><li>Atropin 1 mg IV, ulang tiap 3–5 menit (maks 3 mg)</li><li>Tidak respons → pacing transkutan, atau dopamin 5–20 mcg/kg/menit, atau adrenalin 2–10 mcg/menit</li><li>Konsul untuk pacing transvena</li></ol>
<p><b>Takikardia tidak stabil</b> → <b>kardioversi tersinkronisasi</b> (sedasi bila memungkinkan).</p>
<p><b>Takikardia stabil:</b></p>
<ul><li>QRS sempit reguler → manuver vagal → adenosin 6 mg → 12 mg</li><li>QRS lebar → konsul ahli, pertimbangkan amiodaron 150 mg dalam 10 menit</li></ul>`},
  { judul: "Syok — kenali tipe & pilihan obat", tag:"Syok", isi: `
<table>
<tr><th>Tipe</th><th>Contoh</th><th>Tatalaksana utama</th></tr>
<tr><td><b>Hipovolemik</b></td><td>Perdarahan, dehidrasi, luka bakar</td><td>Kontrol perdarahan, kristaloid hangat, <b>transfusi dini</b> (darah > cairan pada perdarahan), asam traneksamat pada trauma. Vasopresor bukan pilihan utama.</td></tr>
<tr><td><b>Distributif – septik</b></td><td>Sepsis</td><td>Kristaloid 30 mL/kg, <b>norepinefrin lini pertama</b>, tambah vasopresin bila dosis NE tinggi; antibiotik dini</td></tr>
<tr><td><b>Distributif – anafilaktik</b></td><td>Obat, lateks, makanan</td><td><b>Adrenalin 0,5 mg IM</b>, cairan bolus, infus adrenalin bila refrakter</td></tr>
<tr><td><b>Distributif – neurogenik</b></td><td>Cedera medula spinalis</td><td>Cairan, norepinefrin/fenilefrin, atropin bila bradikardia</td></tr>
<tr><td><b>Kardiogenik</b></td><td>IMA, gagal jantung</td><td>Hati-hati cairan, <b>norepinefrin</b> bila hipotensi + <b>dobutamin</b> untuk inotropik, revaskularisasi</td></tr>
<tr><td><b>Obstruktif</b></td><td>Tension pneumotoraks, tamponade, emboli paru</td><td><b>Atasi penyebab</b>: dekompresi jarum/WSD, perikardiosentesis, trombolisis</td></tr>
</table>
<p>Target umum: MAP ≥65 mmHg, urin ≥0,5 mL/kg/jam, laktat turun.</p>`},
  { judul: "Anafilaksis", tag:"Syok", isi: `
<ol class="flow">
<li>Hentikan pemicu (obat, koloid, lateks, klorheksidin)</li>
<li>Panggil bantuan, O₂ 100%, amankan airway</li>
<li><b>Adrenalin 0,5 mg IM</b> paha anterolateral (anak 0,01 mg/kg), ulang tiap 5 menit. Intraoperatif dengan monitor: bolus IV 20–50 mcg titrasi</li>
<li>Posisi telentang, tungkai diangkat; cairan kristaloid bolus 500–1000 mL</li>
<li>Refrakter → infus adrenalin; pertimbangkan vasopresor lain</li>
<li>Tambahan (setelah adrenalin): antihistamin, kortikosteroid, salbutamol bila bronkospasme</li>
<li>Ambil sampel triptase; observasi risiko reaksi bifasik</li>
</ol>`},
  { judul: "Sepsis — Hour-1 Bundle (SSC)", tag:"Medis", isi: `
<p>Dimulai sejak <b>triase / pengenalan sepsis</b>, dikerjakan dalam 1 jam:</p>
<ol class="flow">
<li><b>Ukur laktat</b> — ulang bila awal &gt;2 mmol/L</li>
<li><b>Kultur darah sebelum antibiotik</b> (jangan menunda antibiotik)</li>
<li><b>Antibiotik spektrum luas</b></li>
<li><b>Kristaloid 30 mL/kg</b> bila hipotensi atau laktat ≥4 mmol/L</li>
<li><b>Vasopresor</b> (norepinefrin) bila hipotensi menetap selama/setelah resusitasi cairan → target <b>MAP ≥65 mmHg</b></li>
</ol>
<p><b>Skrining:</b> qSOFA (RR ≥22, perubahan mental, TDS ≤100) bukan alat tunggal — gunakan bersama NEWS/SIRS & penilaian klinis.</p>
<p><b>Syok septik:</b> butuh vasopresor untuk MAP ≥65 <i>dan</i> laktat &gt;2 mmol/L walau cairan adekuat.</p>`},
  { judul: "Ketoasidosis Diabetik (KAD)", tag:"Medis", isi: `
<p><b>Diagnosis:</b> hiperglikemia (atau riwayat DM) + <b>keton</b> positif + <b>asidosis metabolik</b> (pH &lt;7,3 dan/atau HCO₃⁻ &lt;18).</p>
<ol class="flow">
<li><b>Cairan:</b> NaCl 0,9% 15–20 mL/kg (±1–1,5 L) jam pertama, lanjut sesuai status hidrasi & Na⁺ terkoreksi</li>
<li><b>Kalium</b> (cek sebelum insulin):
<ul><li>K⁺ &lt;3,5 → <b>tunda insulin</b>, koreksi K⁺ dulu</li><li>K⁺ 3,5–5,0 → tambahkan 20–30 mEq KCl per liter cairan</li><li>K⁺ &gt;5,0 → jangan beri K⁺, cek tiap 2 jam</li></ul></li>
<li><b>Insulin</b> reguler infus 0,1 U/kg/jam (bolus 0,1 U/kg opsional); target GD turun 50–75 mg/dL/jam</li>
<li>GD &lt;250 mg/dL → tambah <b>dekstrosa 5%</b>, insulin diturunkan (0,02–0,05 U/kg/jam), insulin <b>jangan dihentikan</b> sampai asidosis teratasi</li>
<li>Bikarbonat hanya bila pH &lt;7,0 (sesuai protokol)</li>
<li>Cari pencetus: infeksi, putus insulin, IMA</li>
</ol>
<p><b>Resolusi:</b> asidosis & ketonemia teratasi (pH ≥7,3, HCO₃⁻ ≥15–18) — transisi ke insulin subkutan, tumpang tindih 1–2 jam.</p>
<p class="muted">Sesuaikan dengan panduan/protokol RS yang berlaku.</p>`},
  { judul: "Hiperkalemia", tag:"Medis", isi: `
<ol class="flow">
<li><b>Stabilisasi membran</b> (bila ada perubahan EKG): kalsium glukonas 10% 10–30 mL IV pelan</li>
<li><b>Shift K⁺ ke intrasel:</b> insulin reguler 10 U IV + dekstrosa (D40% 50 mL); salbutamol nebul; natrium bikarbonat bila asidosis</li>
<li><b>Eliminasi:</b> diuretik loop, resin pengikat K⁺, <b>hemodialisis</b> bila refrakter/gagal ginjal</li>
<li>Monitor EKG & GD (risiko hipoglikemia)</li>
</ol>
<p>EKG: T tinggi runcing → PR memanjang, P hilang → QRS melebar → sine wave → VF/asistol.</p>`},
  { judul: "Laringospasme", tag:"Anestesi", isi: `
<ol class="flow">
<li>Panggil bantuan, hentikan stimulasi</li>
<li>O₂ 100% + <b>CPAP</b> dengan sungkup rapat, jaw thrust, tekan <b>Larson's point</b></li>
<li>Dalamkan anestesi: <b>propofol 0,5–1 mg/kg IV</b></li>
<li>Tidak teratasi / desaturasi → <b>suksinilkolin 0,1–0,5 mg/kg IV</b> (atau 1–1,5 mg/kg untuk intubasi; IM 4 mg/kg bila tanpa akses IV) + atropin pada anak</li>
<li>Intubasi bila perlu; waspadai edema paru tekanan negatif</li>
</ol>`},
  { judul: "LAST — Toksisitas Anestesi Lokal", tag:"Anestesi", isi: `
<p><b>Tanda:</b> kesemutan perioral, rasa logam, tinitus, gelisah → kejang → aritmia, henti jantung.</p>
<ol class="flow">
<li><b>Hentikan injeksi</b>, panggil bantuan</li>
<li>Amankan airway, O₂ 100%, cegah hipoksia & asidosis</li>
<li>Kejang → benzodiazepin (hindari propofol dosis besar bila hemodinamik tidak stabil)</li>
<li><b>Lipid emulsi 20%</b>: bolus 1,5 mL/kg dalam 2–3 menit → infus 0,25 mL/kg/menit; ulang bolus/naikkan infus bila tidak stabil</li>
<li>Henti jantung → RJP; adrenalin dosis kecil (≤1 mcg/kg); hindari vasopresin, CCB, beta-bloker, lidokain</li>
</ol>`},
  { judul: "Hipertermia Maligna", tag:"Anestesi", isi: `
<p><b>Curigai bila:</b> EtCO₂ naik tidak bisa dijelaskan, takikardia, rigiditas (masseter), hipertermia (tanda lambat), asidosis, hiperkalemia.</p>
<ol class="flow">
<li><b>Hentikan agen volatil & suksinilkolin</b>, panggil bantuan, minta dantrolen</li>
<li>Hiperventilasi O₂ 100% aliran tinggi, ganti ke TIVA</li>
<li><b>Dantrolen 2,5 mg/kg IV</b>, ulang hingga gejala teratasi (bisa &gt;10 mg/kg)</li>
<li>Pendinginan aktif bila suhu &gt;39°C</li>
<li>Atasi hiperkalemia, asidosis, aritmia (hindari CCB); pantau urin (mioglobinuria)</li>
</ol>`},
  { judul: "CICO — Can't Intubate Can't Oxygenate", tag:"Anestesi", isi: `
<ol class="flow">
<li>Plan A: intubasi (maks 3+1 percobaan) → <b>Plan B</b>: SGA → <b>Plan C</b>: ventilasi sungkup, bangunkan pasien bila memungkinkan</li>
<li>Gagal semua & SpO₂ turun → <b>nyatakan CICO</b></li>
<li><b>Plan D: krikotiroidotomi front-of-neck</b> — teknik scalpel–bougie–tube
<ul><li>Ekstensi leher, identifikasi membran krikotiroid</li><li>Insisi transversal (atau vertikal bila tidak teraba)</li><li>Putar scalpel 90°, masukkan bougie, ETT no. 6.0 dengan cuff</li></ul></li>
</ol>`},
  { judul: "Eklampsia", tag:"Medis", isi: `
<ol class="flow">
<li>Posisi miring kiri, amankan airway, O₂, cegah cedera</li>
<li><b>MgSO₄</b> loading 4 g IV dalam 15–20 menit → rumatan 1 g/jam (sesuai protokol RS)</li>
<li>Pantau refleks patela, RR ≥12, urin ≥30 mL/jam (risiko toksisitas Mg)</li>
<li>Antidotum toksisitas Mg: <b>kalsium glukonas 10% 10 mL IV</b> pelan</li>
<li>Kontrol TD (target &lt;160/110), rencanakan terminasi kehamilan</li>
</ol>`}
];

// ---------------- MATERI BACA (checklist) ----------------
const CHECKLIST = [
  { judul: "Checklist mesin anestesi sebelum operasi", isi: `
<ol>
<li><b>Sumber gas:</b> O₂ sentral & tabung cadangan terisi, tekanan cukup; N₂O/udara tersedia</li>
<li><b>Alarm O₂ & fail-safe</b> berfungsi</li>
<li><b>Flowmeter</b> bergerak lancar</li>
<li><b>Vaporizer:</b> terisi, terpasang benar, tertutup rapat, tidak bocor</li>
<li><b>Tes kebocoran sirkuit</b> (tekanan positif): tutup ujung Y, isi sampai 30 cmH₂O, tekanan stabil</li>
<li><b>Katup APL</b> & katup inspirasi/ekspirasi bekerja</li>
<li><b>Absorber CO₂</b> belum berubah warna</li>
<li><b>Ventilator:</b> tes dengan reservoir bag/test lung</li>
<li><b>Suction</b> menyala, tekanan cukup</li>
<li><b>Monitor:</b> SpO₂, EKG, NIBP, kapnografi, analisis gas, alarm diset</li>
<li><b>Bag-valve-mask cadangan</b> & sumber O₂ alternatif tersedia</li>
<li><b>Scavenging</b> terpasang</li>
</ol>`},
  { judul: "SOAP-ME — persiapan anestesi", isi: `
<table>
<tr><th>S</th><td><b>Suction</b></td></tr>
<tr><th>O</th><td><b>Oxygen</b> — sumber, sungkup, mesin</td></tr>
<tr><th>A</th><td><b>Airway</b> — laringoskop, ETT, SGA, OPA, stilet/bougie</td></tr>
<tr><th>P</th><td><b>Pharmacy</b> — obat induksi, pelumpuh otot, emergency (sulfas atropin, efedrin, adrenalin)</td></tr>
<tr><th>M</th><td><b>Monitor</b> — SpO₂, EKG, NIBP, EtCO₂</td></tr>
<tr><th>E</th><td><b>Equipment / Extra</b> — IV line, cairan, penghangat, alat airway sulit</td></tr>
</table>`},
  { judul: "WHO Surgical Safety Checklist", isi: `
<p><b>Sign In</b> (sebelum induksi): identitas, lokasi operasi ditandai, informed consent, mesin & obat dicek, pulse oksimeter terpasang, alergi, risiko airway sulit/aspirasi, risiko perdarahan &gt;500 mL (anak 7 mL/kg).</p>
<p><b>Time Out</b> (sebelum insisi): perkenalan tim, konfirmasi pasien/prosedur/lokasi, antibiotik profilaksis ≤60 menit, kejadian kritis yang diantisipasi, pencitraan tersedia.</p>
<p><b>Sign Out</b> (sebelum pasien keluar): nama prosedur, hitung instrumen/kasa/jarum, label spesimen, masalah alat, rencana pemulihan.</p>`}
];

// ---------------- BANK SOAL KUIS HARIAN ----------------
// Tiap hari 10 soal diacak (sama untuk semua koas dalam satu gelombang).
// Format: { q: soal, o: [pilihan], a: indeks jawaban benar (0 = A), p: penjelasan }
const SOAL = [
  { q: "Pada akronim LEMON, huruf E (Evaluate 3-3-2) yang ketiga ‘2’ mengukur jarak…", o: ["Buka mulut", "Hyoid–mentum", "Tiroid–dasar mulut", "Sternum–mentum"], a: 2, p: "3 jari buka mulut, 3 jari hyoid–mentum, 2 jari tiroid–dasar mulut." },
  { q: "Mallampati kelas III ditandai dengan terlihatnya…", o: ["Seluruh uvula & pilar tonsil", "Palatum molle & basis uvula", "Hanya palatum durum", "Palatum molle, fauces, uvula"], a: 1, p: "Kelas III: palatum molle dan basis uvula saja." },
  { q: "Akronim MOANS digunakan untuk memprediksi kesulitan…", o: ["Intubasi", "Ventilasi bag-mask", "Pemasangan SGA", "Krikotiroidotomi"], a: 1, p: "MOANS = prediktor sulit ventilasi sungkup." },
  { q: "Akronim SHORT memprediksi kesulitan…", o: ["Ventilasi sungkup", "Laringoskopi", "Krikotiroidotomi", "Pemasangan LMA"], a: 2, p: "SHORT: Surgery, Hematoma, Obesity, Radiation, Tumor — sulit akses leher depan." },
  { q: "Huruf R pada RODS adalah…", o: ["Radiation", "Restricted mouth opening", "Retrognathia", "Rigid neck"], a: 1, p: "RODS: Restricted mouth opening, Obstruction, Disrupted airway, Stiff lungs/spine." },
  { q: "Thyromental distance yang memprediksi intubasi sulit adalah…", o: ["< 6 cm", "< 8 cm", "> 6 cm", "< 12,5 cm"], a: 0, p: "TMD < 6 cm = prediktor sulit; sternomental < 12,5 cm." },
  { q: "Cormack–Lehane grade 3 berarti saat laringoskopi terlihat…", o: ["Pita suara penuh", "Sebagian pita suara", "Hanya epiglotis", "Tidak terlihat epiglotis"], a: 2, p: "Grade 3 = hanya epiglotis." },
  { q: "Dosis induksi propofol dewasa adalah…", o: ["0,5–1 mg/kg", "1–2,5 mg/kg", "3–5 mg/kg", "4–6 mg/kg"], a: 1, p: "Propofol induksi 1–2,5 mg/kg IV." },
  { q: "Dosis induksi ketamin IV adalah…", o: ["0,1–0,3 mg/kg", "1–2 mg/kg", "4–6 mg/kg", "0,2–0,3 mg/kg"], a: 1, p: "Ketamin IV 1–2 mg/kg; IM 4–6 mg/kg." },
  { q: "Dosis rokuronium untuk RSI adalah…", o: ["0,3 mg/kg", "0,6 mg/kg", "1–1,2 mg/kg", "2 mg/kg"], a: 2, p: "Intubasi standar 0,6 mg/kg; RSI 1–1,2 mg/kg." },
  { q: "Dosis suksinilkolin untuk intubasi adalah…", o: ["0,1–0,5 mg/kg", "1–1,5 mg/kg", "2–3 mg/kg", "4 mg/kg"], a: 1, p: "Suksinilkolin IV 1–1,5 mg/kg (IM 4 mg/kg)." },
  { q: "Dosis sugammadex untuk reversal segera setelah rokuronium 1,2 mg/kg adalah…", o: ["2 mg/kg", "4 mg/kg", "8 mg/kg", "16 mg/kg"], a: 3, p: "2 mg/kg (TOF ≥2), 4 mg/kg (PTC 1–2), 16 mg/kg segera." },
  { q: "Neostigmin untuk reversal harus selalu dikombinasi dengan…", o: ["Efedrin", "Atropin/glikopirolat", "Adrenalin", "Ondansetron"], a: 1, p: "Antikolinergik mencegah efek muskarinik (bradikardia, hipersekresi)." },
  { q: "Dosis adrenalin pada henti jantung dewasa adalah…", o: ["0,5 mg IM", "1 mg IV tiap 3–5 menit", "0,1 mg IV sekali", "3 mg IV sekali"], a: 1, p: "Adrenalin 1 mg IV/IO tiap 3–5 menit." },
  { q: "Dosis pertama amiodaron pada VF/VT tanpa nadi adalah…", o: ["150 mg", "300 mg", "5 mg/kg", "450 mg"], a: 1, p: "300 mg bolus, dosis kedua 150 mg." },
  { q: "Dosis adrenalin pada anafilaksis dewasa adalah…", o: ["1 mg IV bolus", "0,5 mg IM", "0,05 mg SC", "5 mg IM"], a: 1, p: "0,5 mg IM (0,01 mg/kg, maks 0,5 mg) di paha anterolateral." },
  { q: "Dosis atropin pada bradikardia simtomatik dewasa adalah…", o: ["0,5 mg, maks 3 mg", "1 mg, maks 3 mg", "2 mg sekali", "0,02 mg/kg"], a: 1, p: "Pedoman terbaru: 1 mg tiap 3–5 menit, maks 3 mg." },
  { q: "Dosis adenosin awal pada SVT stabil adalah…", o: ["3 mg", "6 mg", "12 mg", "18 mg"], a: 1, p: "6 mg bolus cepat + flush, lanjut 12 mg." },
  { q: "Dosis maksimal lidokain tanpa adrenalin adalah…", o: ["2,5 mg/kg", "3 mg/kg", "4,5 mg/kg", "7 mg/kg"], a: 2, p: "4,5 mg/kg (7 mg/kg dengan adrenalin)." },
  { q: "Dosis maksimal bupivakain adalah…", o: ["2,5 mg/kg", "4,5 mg/kg", "7 mg/kg", "1 mg/kg"], a: 0, p: "Bupivakain maksimal ±2,5 mg/kg." },
  { q: "Bolus awal lipid emulsi 20% pada LAST adalah…", o: ["0,5 mL/kg", "1,5 mL/kg", "5 mL/kg", "10 mL/kg"], a: 1, p: "1,5 mL/kg dalam 2–3 menit, lanjut 0,25 mL/kg/menit." },
  { q: "Dosis awal dantrolen pada hipertermia maligna adalah…", o: ["1 mg/kg", "2,5 mg/kg", "5 mg/kg", "10 mg/kg"], a: 1, p: "2,5 mg/kg IV, diulang sampai gejala teratasi." },
  { q: "Kecepatan kompresi dada RJP dewasa yang direkomendasikan…", o: ["60–80/menit", "80–100/menit", "100–120/menit", "120–140/menit"], a: 2, p: "100–120/menit, kedalaman 5–6 cm." },
  { q: "Kedalaman kompresi dada dewasa adalah…", o: ["2–3 cm", "3–4 cm", "5–6 cm", "7–8 cm"], a: 2, p: "5–6 cm dengan recoil penuh." },
  { q: "Dengan airway definitif terpasang saat RJP, ventilasi diberikan…", o: ["2 napas tiap 30 kompresi", "1 napas tiap 6 detik", "1 napas tiap 3 detik", "Tidak perlu ventilasi"], a: 1, p: "10 napas/menit, kompresi kontinu." },
  { q: "Pada ritme non-shockable (PEA/asistol), adrenalin diberikan…", o: ["Setelah 3 siklus", "Sesegera mungkin", "Setelah amiodaron", "Tidak diberikan"], a: 1, p: "Adrenalin sesegera mungkin pada non-shockable." },
  { q: "Target SpO₂ pasca-ROSC adalah…", o: ["80–85%", "90–98%", "100%", "> 99%"], a: 1, p: "AHA 2025: SpO₂ 90–98%, hindari hipoksia maupun hiperoksia." },
  { q: "Yang BUKAN termasuk 5T penyebab reversibel henti jantung…", o: ["Tension pneumotoraks", "Tamponade", "Trombosis koroner", "Takikardia sinus"], a: 3, p: "5T: Tension pneumothorax, Tamponade, Toksin, Trombosis paru & koroner." },
  { q: "Vasopresor lini pertama pada syok septik adalah…", o: ["Dopamin", "Norepinefrin", "Fenilefrin", "Dobutamin"], a: 1, p: "Norepinefrin lini pertama; vasopresin sebagai tambahan." },
  { q: "Volume kristaloid awal pada sepsis dengan hipotensi/laktat ≥4 adalah…", o: ["10 mL/kg", "20 mL/kg", "30 mL/kg", "50 mL/kg"], a: 2, p: "Hour-1 bundle: kristaloid 30 mL/kg." },
  { q: "Yang BUKAN komponen Hour-1 Bundle sepsis…", o: ["Ukur laktat", "Kultur darah sebelum antibiotik", "Kortikosteroid dosis tinggi", "Antibiotik spektrum luas"], a: 2, p: "Bundle: laktat, kultur, antibiotik, cairan 30 mL/kg, vasopresor." },
  { q: "Target MAP pada resusitasi syok septik adalah…", o: ["≥ 55 mmHg", "≥ 65 mmHg", "≥ 80 mmHg", "≥ 90 mmHg"], a: 1, p: "MAP ≥ 65 mmHg." },
  { q: "Pada KAD dengan K⁺ 3,0 mEq/L, langkah yang tepat adalah…", o: ["Mulai insulin segera", "Tunda insulin, koreksi K⁺ dulu", "Beri bikarbonat", "Hentikan cairan"], a: 1, p: "K⁺ < 3,5 → tunda insulin, koreksi kalium." },
  { q: "Dosis infus insulin pada KAD adalah…", o: ["0,01 U/kg/jam", "0,1 U/kg/jam", "1 U/kg/jam", "10 U/jam tetap"], a: 1, p: "0,1 U/kg/jam (bolus 0,1 U/kg opsional)." },
  { q: "Pada KAD, dekstrosa ditambahkan saat gula darah turun di bawah…", o: ["100 mg/dL", "150 mg/dL", "250 mg/dL", "400 mg/dL"], a: 2, p: "GD < 250 mg/dL → tambah D5%, insulin tetap berjalan." },
  { q: "Langkah pertama hiperkalemia dengan perubahan EKG adalah…", o: ["Insulin + dekstrosa", "Kalsium glukonas IV", "Hemodialisis", "Furosemid"], a: 1, p: "Kalsium menstabilkan membran jantung." },
  { q: "Obat pada laringospasme yang tidak teratasi CPAP & propofol…", o: ["Neostigmin", "Suksinilkolin dosis kecil", "Nalokson", "Midazolam"], a: 1, p: "Suksinilkolin 0,1–0,5 mg/kg IV (IM 4 mg/kg tanpa akses IV)." },
  { q: "Tanda paling awal hipertermia maligna intraoperatif adalah…", o: ["Suhu > 40°C", "EtCO₂ meningkat tak terjelaskan", "Urin cokelat", "Bradikardia"], a: 1, p: "Hiperkarbia & takikardia muncul lebih dulu; hipertermia tanda lambat." },
  { q: "Teknik front-of-neck access pada CICO yang dianjurkan…", o: ["Needle cricothyroidotomy", "Scalpel–bougie–tube", "Trakeostomi perkutan", "Intubasi retrograd"], a: 1, p: "Scalpel–bougie–tube dengan ETT 6.0 bercuff." },
  { q: "Antidotum toksisitas MgSO₄ adalah…", o: ["Nalokson", "Kalsium glukonas", "Flumazenil", "Natrium bikarbonat"], a: 1, p: "Kalsium glukonas 10% 10 mL IV pelan." },
  { q: "Dosis loading MgSO₄ pada eklampsia (protokol umum) adalah…", o: ["1 g IV", "2 g IV", "4 g IV", "10 g IM saja"], a: 2, p: "Loading 4 g IV 15–20 menit, rumatan 1 g/jam." },
  { q: "Pada primary survey, huruf C mencakup…", o: ["Proteksi servikal", "Sirkulasi & kontrol perdarahan", "Kesadaran", "Paparan"], a: 1, p: "Proteksi servikal ada di A; C = circulation + hemorrhage control." },
  { q: "Huruf L pada anamnesis AMPLE adalah…", o: ["Last meal", "Location", "Level of consciousness", "Laboratory"], a: 0, p: "AMPLE: Allergies, Medications, Past illness, Last meal, Events." },
  { q: "GCS E3 V4 M5 bernilai…", o: ["10", "11", "12", "13"], a: 2, p: "3 + 4 + 5 = 12." },
  { q: "GCS yang menjadi indikasi pertimbangan airway definitif adalah…", o: ["≤ 13", "≤ 10", "≤ 8", "≤ 5"], a: 2, p: "GCS ≤ 8 → pertimbangkan intubasi." },
  { q: "Respons motorik ‘melokalisir nyeri’ pada GCS bernilai…", o: ["4", "5", "6", "3"], a: 1, p: "M6 ikut perintah, M5 lokalisir, M4 withdrawal." },
  { q: "Syok hemoragik kelas III menurut ATLS memiliki kehilangan darah…", o: ["< 15%", "15–30%", "31–40%", "> 40%"], a: 2, p: "Kelas III 31–40%: TD mulai turun, perlu transfusi." },
  { q: "Asam traneksamat pada trauma diberikan bila cedera terjadi dalam…", o: ["≤ 1 jam", "≤ 3 jam", "≤ 6 jam", "≤ 24 jam"], a: 1, p: "1 g dalam 10 menit bila ≤ 3 jam, lanjut 1 g dalam 8 jam." },
  { q: "Huruf S terakhir pada STATICS adalah…", o: ["Stylet", "Suction", "Scope", "Saturation"], a: 1, p: "Scope, Tubes, Airway, Tape, Introducer, Connector, Suction." },
  { q: "Tes kebocoran sirkuit mesin anestesi dilakukan dengan tekanan sekitar…", o: ["5 cmH₂O", "10 cmH₂O", "30 cmH₂O", "80 cmH₂O"], a: 2, p: "Tutup ujung Y, isi sampai ±30 cmH₂O, tekanan harus stabil." },
  { q: "Antibiotik profilaksis menurut WHO Surgical Safety Checklist diberikan…", o: ["≤ 60 menit sebelum insisi", "Setelah operasi", "24 jam sebelum", "Saat sign out"], a: 0, p: "Dikonfirmasi saat Time Out." },
  { q: "Bolus cairan untuk syok pada anak adalah…", o: ["5 mL/kg", "10–20 mL/kg", "30–40 mL/kg", "50 mL/kg"], a: 1, p: "10–20 mL/kg kristaloid, evaluasi ulang tiap bolus." },
  { q: "Energi defibrilasi pertama pada VF anak adalah…", o: ["1 J/kg", "2 J/kg", "4 J/kg", "10 J/kg"], a: 1, p: "2 J/kg → 4 J/kg → ≥4 J/kg (maks 10 J/kg)." },
  { q: "Dosis adrenalin henti jantung anak adalah…", o: ["0,001 mg/kg", "0,01 mg/kg", "0,1 mg/kg", "1 mg"], a: 1, p: "0,01 mg/kg IV/IO (0,1 mL/kg 1:10.000)." },
];

// ---------------- BANK SOAL DARI MATERI KULIAH (folder Materi Koas) ----------------
SOAL.push(
  // ===== Gagal Napas, Jalan Napas & BGA =====
  { k: "Gagal napas & BGA", q: "Gagal napas tipe 1 (hipoksemik) didefinisikan dengan…", o: ["PaO₂ < 60 mmHg dengan PaCO₂ normal/rendah", "PaCO₂ > 50 mmHg dengan pH < 7,35", "SpO₂ < 95%", "pH < 7,20"], a: 0, p: "Tipe 1: PaO₂ < 60 mmHg (udara ruang), PaCO₂ normal/rendah — masalah pertukaran gas di paru." },
  { k: "Gagal napas & BGA", q: "Gagal napas tipe 2 (hiperkapnik) ditandai dengan…", o: ["PaO₂ < 60 mmHg saja", "PaCO₂ > 50 mmHg dengan pH < 7,35", "HCO₃⁻ < 18 mmol/L", "Rasio P/F < 300"], a: 1, p: "Tipe 2: PaCO₂ > 50 mmHg dengan asidosis respiratorik — masalah 'pompa' napas." },
  { k: "Gagal napas & BGA", q: "Penyebab gagal napas tersering di kamar operasi & ruang pulih adalah…", o: ["Emboli paru", "Pneumonia", "Sisa obat anestesi dan sumbatan jalan napas atas", "Efusi pleura masif"], a: 2, p: "Sisa opioid/pelumpuh otot dan sumbatan jalan napas atas paling sering di OK dan ruang pulih." },
  { k: "Gagal napas & BGA", q: "Suara napas 'gurgling' menandakan sumbatan oleh…", o: ["Lidah jatuh", "Cairan, darah, atau muntahan", "Edema laring", "Bronkospasme"], a: 1, p: "Snoring = lidah jatuh, gurgling = cairan/darah, stridor = sumbatan laring, wheezing = bronkospasme." },
  { k: "Gagal napas & BGA", q: "Sungkup non-rebreathing dengan aliran 10–15 L/menit memberikan FiO₂ sekitar…", o: ["24–44%", "35–60%", "60–90%", "Tepat 100%"], a: 2, p: "NRM 10–15 L/menit ≈ FiO₂ 60–90%; untuk hipoksemia berat dan kegawatan." },
  { k: "Gagal napas & BGA", q: "Target SpO₂ pada pasien PPOK dengan risiko retensi CO₂ adalah…", o: ["100%", "94–98%", "88–92%", "80–85%"], a: 2, p: "Target umum 94–98%; PPOK berisiko retensi CO₂ cukup 88–92%." },
  { k: "Gagal napas & BGA", q: "Pada evaluasi 3-3-2, angka '2' adalah jarak…", o: ["Bukaan mulut", "Mentum–hioid", "Hioid–kartilago tiroid", "Tiroid–sternum"], a: 2, p: "3 jari bukaan mulut, 3 jari mentum–hioid, 2 jari hioid–tiroid." },
  { k: "Gagal napas & BGA", q: "OPA (Guedel) diukur dari…", o: ["Lubang hidung ke tragus", "Sudut mulut ke angulus mandibula", "Dagu ke sternum", "Ujung hidung ke dagu"], a: 1, p: "OPA: sudut mulut → angulus mandibula (pasien tidak sadar). NPA: lubang hidung → tragus." },
  { k: "Gagal napas & BGA", q: "NPA sebaiknya dihindari pada pasien dengan…", o: ["Refleks muntah positif", "Kecurigaan fraktur basis kranii", "Obesitas", "Usia lanjut"], a: 1, p: "NPA ditoleransi pasien setengah sadar, tetapi hindari bila curiga fraktur basis kranii." },
  { k: "Gagal napas & BGA", q: "Pada ventilasi BVM untuk pasien yang masih ada nadi, frekuensi napas yang diberikan adalah…", o: ["1 napas tiap 3 detik", "1 napas tiap 6 detik (10×/menit)", "30 kompresi : 2 napas", "20 napas/menit"], a: 1, p: "± 1 detik per napas sampai dada terangkat, 10 napas/menit; hindari ventilasi berlebihan." },
  { k: "Gagal napas & BGA", q: "Posisi RAMP pada pasien obesitas bertujuan mensejajarkan…", o: ["Hidung dengan pusar", "Liang telinga luar dengan sternum", "Dagu dengan bahu", "Mata dengan tragus"], a: 1, p: "Kepala tempat tidur 20–25°, ganjal bahu & kepala hingga liang telinga luar sejajar sternum." },
  { k: "Gagal napas & BGA", q: "Menurut DAS 2025, Plan B bila intubasi gagal adalah…", o: ["Krikotiroidotomi", "Ventilasi sungkup wajah", "Alat supraglotis (SGA) generasi kedua", "Intubasi nasal buta"], a: 2, p: "Plan A intubasi → Plan B SGA → Plan C ventilasi sungkup → Plan D akses depan leher (FONA)." },
  { k: "Gagal napas & BGA", q: "Rekomendasi DAS 2025 untuk percobaan intubasi pertama adalah…", o: ["Laringoskop Miller", "Video laringoskop bila tersedia", "Intubasi buta lewat SGA", "Fiberoptik pada semua pasien"], a: 1, p: "DAS 2025: video laringoskop lini pertama untuk meningkatkan keberhasilan percobaan pertama." },
  { k: "Gagal napas & BGA", q: "Pada krikotiroidotomi skalpel (CICO), pipa yang dimasukkan di atas bougie berukuran…", o: ["ETT no. 4,0 tanpa balon", "ETT berbalon no. 6,0", "ETT no. 8,0", "Kanula 14 G"], a: 1, p: "Skalpel bilah no. 10, putar 90°, bougie, lalu pipa berbalon no. 6,0 dan konfirmasi EtCO₂." },
  { k: "Gagal napas & BGA", q: "PaO₂ 100 mmHg pada FiO₂ 1,0 menghasilkan rasio P/F…", o: ["476 — normal", "300 — ringan", "100 — sangat terganggu", "Tidak bisa dihitung"], a: 2, p: "P/F = 100 ÷ 1,0 = 100 → gangguan oksigenasi berat. PaO₂ tidak bisa ditafsirkan tanpa FiO₂." },
  { k: "Gagal napas & BGA", q: "Aturan praktis kurva disosiasi: SpO₂ 90% kira-kira setara PaO₂…", o: ["40 mmHg", "60 mmHg", "80 mmHg", "100 mmHg"], a: 1, p: "SpO₂ 90% ≈ PaO₂ 60 mmHg; di bawahnya kurva turun tajam." },
  { k: "Gagal napas & BGA", q: "Aturan ROME menyatakan pada gangguan metabolik…", o: ["HCO₃⁻ bergerak berlawanan arah pH", "HCO₃⁻ bergerak searah pH", "PaCO₂ bergerak searah pH", "pH selalu normal"], a: 1, p: "Respiratory Opposite, Metabolic Equal: HCO₃⁻ searah dengan pH pada gangguan metabolik." },
  { k: "Gagal napas & BGA", q: "pH 7,25 · PaCO₂ 60 · HCO₃⁻ 26 pada pasien mengantuk pasca-morfin adalah…", o: ["Asidosis metabolik", "Asidosis respiratorik akut", "Alkalosis respiratorik", "Alkalosis metabolik"], a: 1, p: "pH ↓ dengan PaCO₂ ↑ (berlawanan) → respiratorik; HCO₃⁻ belum naik → akut (depresi napas opioid)." },
  { k: "Gagal napas & BGA", q: "Rumus Winter untuk PaCO₂ harapan pada asidosis metabolik adalah…", o: ["(1,5 × HCO₃⁻) + 8 ± 2", "HCO₃⁻ + 15", "(2 × HCO₃⁻) − 5", "Na⁺ − (Cl⁻ + HCO₃⁻)"], a: 0, p: "PaCO₂ harapan = 1,5 × HCO₃⁻ + 8 ± 2. Na⁺ − (Cl⁻ + HCO₃⁻) adalah anion gap." },
  { k: "Gagal napas & BGA", q: "Na 140, Cl 105, HCO₃⁻ 10 memberikan anion gap…", o: ["12 — normal", "25 — tinggi", "35 — tinggi", "5 — rendah"], a: 1, p: "AG = 140 − (105 + 10) = 25 → tinggi (mis. asidosis laktat). Normal 12 ± 2." },
  { k: "Gagal napas & BGA", q: "Asidosis metabolik dengan anion gap NORMAL dapat disebabkan oleh…", o: ["Ketoasidosis diabetik", "Asidosis laktat", "Diare atau NaCl 0,9% berlebihan", "Keracunan metanol"], a: 2, p: "AG normal = kehilangan HCO₃⁻ (diare, fistula) atau hiperkloremik akibat NaCl 0,9% berlebihan." },
  { k: "Gagal napas & BGA", q: "Muntah berulang dengan pH 7,48 · PaCO₂ 46 · HCO₃⁻ 34 adalah…", o: ["Alkalosis metabolik dengan kompensasi respiratorik", "Alkalosis respiratorik", "Asidosis metabolik", "Gangguan campuran asidosis"], a: 0, p: "pH ↑ dan HCO₃⁻ ↑ (searah) → metabolik; PaCO₂ naik sebagai kompensasi." },

  // ===== Terapi Cairan & Syok =====
  { k: "Terapi cairan & syok", q: "Air tubuh total pria dewasa kira-kira…", o: ["40% BB", "50% BB", "60% BB", "77% BB"], a: 2, p: "± 60% BB pria dewasa; wanita ± 50%, neonatus ± 77%, lansia lebih rendah." },
  { k: "Terapi cairan & syok", q: "Cairan intraselular (ICF) menempati sekitar…", o: ["5% BB", "15% BB", "20% BB", "40% BB"], a: 3, p: "ICF 40% BB, ISF 15% BB, plasma (IVF) 5% BB; ECF = 20% BB." },
  { k: "Terapi cairan & syok", q: "Kation utama cairan intraselular adalah…", o: ["Natrium", "Kalium", "Kalsium", "Magnesium"], a: 1, p: "K⁺ kation utama ICF (± 140–150 mEq/L); Na⁺ kation utama ECF." },
  { k: "Terapi cairan & syok", q: "Berapa bagian kristaloid yang tetap di intravaskular setelah ± 20–30 menit?", o: ["Hampir seluruhnya", "± ¾", "± ¼–⅓", "Tidak ada"], a: 2, p: "Kristaloid menyebar ke seluruh ECF; hanya ± ¼–⅓ yang tetap di intravaskular." },
  { k: "Terapi cairan & syok", q: "Kebutuhan cairan rumatan pasien 60 kg menurut rumus 4-2-1 adalah…", o: ["60 ml/jam", "80 ml/jam", "100 ml/jam", "120 ml/jam"], a: 2, p: "40 (10 kg I) + 20 (10 kg II) + 40 (sisa 40 kg) = 100 ml/jam. Pada dewasa NICE: 25–30 ml/kg/hari." },
  { k: "Terapi cairan & syok", q: "Pada dehidrasi akibat diare/muntah, tanda yang muncul LEBIH DULU adalah tanda…", o: ["Plasma (hipotensi, nadi cepat)", "Interstisial (mata cekung, turgor turun, mukosa kering)", "Anuria", "Penurunan kesadaran"], a: 1, p: "Tanda interstisial muncul dulu; tanda plasma (CRT memanjang, nadi cepat, TD turun) menandakan defisit berat." },
  { k: "Terapi cairan & syok", q: "Defisit cairan dewasa 50 kg dengan dehidrasi sedang (6%) adalah…", o: ["300 ml", "1.500 ml", "3.000 ml", "6.000 ml"], a: 2, p: "6% × 50 kg = 3 L; ½ dalam 8 jam pertama, ½ dalam 16 jam berikutnya + rumatan." },
  { k: "Terapi cairan & syok", q: "Tension pneumotoraks dan tamponade jantung termasuk syok…", o: ["Hipovolemik", "Kardiogenik", "Distributif", "Obstruktif"], a: 3, p: "Obstruktif: aliran darah terhalang (tension pneumotoraks, tamponade, emboli paru masif)." },
  { k: "Terapi cairan & syok", q: "Kadar laktat yang menandakan hipoperfusi adalah…", o: ["> 0,5 mmol/L", "> 2 mmol/L", "> 10 mmol/L", "< 1 mmol/L"], a: 1, p: "Laktat > 2 mmol/L penanda hipoperfusi; penurunannya dipakai menilai keberhasilan resusitasi." },
  { k: "Terapi cairan & syok", q: "Perdarahan kelas II ATLS (15–30% EBV) ditandai dengan…", o: ["TD sistolik turun berat", "Nadi 100–120, tekanan nadi turun, TD sistolik normal", "Nadi > 140, letargi", "Tidak ada perubahan apa pun"], a: 1, p: "Kelas II: nadi 100–120, TD sistolik normal, tekanan nadi turun, cemas." },
  { k: "Terapi cairan & syok", q: "Dewasa 70 kg dengan perdarahan kelas III kehilangan darah sekitar…", o: ["≤ 750 ml", "750–1.500 ml", "1.500–2.000 ml", "> 2.000 ml"], a: 2, p: "Kelas III: 31–40% EBV ≈ 1.500–2.000 ml; butuh transfusi." },
  { k: "Terapi cairan & syok", q: "Volume fluid challenge yang dianjurkan untuk menilai respons cairan adalah…", o: ["50 ml dalam 1 jam", "250–500 ml kristaloid dalam 5–10 menit", "2 L dalam 30 menit", "30 ml/kg dalam 3 jam"], a: 1, p: "Fluid challenge: 250–500 ml (± 4 ml/kg) dalam 5–10 menit lalu nilai respons." },
  { k: "Terapi cairan & syok", q: "Mengapa NaCl 0,9% dalam volume besar perlu dihindari?", o: ["Menyebabkan hiperkalemia", "Menyebabkan asidosis hiperkloremik", "Mengandung laktat", "Bersifat hipotonis"], a: 1, p: "NaCl 0,9% (Cl⁻ 154) volume besar → asidosis hiperkloremik. Utamakan kristaloid seimbang." },
  { k: "Terapi cairan & syok", q: "Mengapa dekstrosa 5% BUKAN cairan resusitasi?", o: ["Terlalu mahal", "Glukosa dimetabolisme dan air cepat masuk ke sel", "Mengandung kalium tinggi", "Hipertonis"], a: 1, p: "D5% bebas elektrolit; setelah glukosa dimetabolisme, air cepat masuk ke sel — tidak mengisi intravaskular." },
  { k: "Terapi cairan & syok", q: "Koloid yang sebaiknya dihindari pada sepsis & sakit kritis adalah…", o: ["Albumin", "Gelatin", "HES (hydroxyethyl starch)", "Plasma"], a: 2, p: "HES meningkatkan risiko gagal ginjal pada sepsis dan sakit kritis." },
  { k: "Terapi cairan & syok", q: "Target tekanan darah sistolik pada hipotensi permisif (sebelum perdarahan terkontrol) adalah…", o: ["± 60 mmHg", "± 80–90 mmHg", "± 120 mmHg", "> 140 mmHg"], a: 1, p: "Sistolik ± 80–90 mmHg sampai perdarahan terkontrol — tidak berlaku pada cedera otak." },
  { k: "Terapi cairan & syok", q: "Rasio plasma : trombosit : PRC pada protokol transfusi masif adalah sekitar…", o: ["1 : 1 : 1", "1 : 2 : 4", "3 : 1 : 1", "Hanya PRC"], a: 0, p: "Perdarahan masif → protokol transfusi masif dengan rasio ± 1:1:1." },
  { k: "Terapi cairan & syok", q: "Triad letal pada perdarahan masif terdiri dari…", o: ["Hipotensi, takikardia, oliguria", "Hipotermia, asidosis, koagulopati", "Hipoksia, hiperkapnia, asidosis", "Anemia, hipokalsemia, hiperkalemia"], a: 1, p: "Cegah hipotermia, asidosis, dan koagulopati — hangatkan pasien & cairan." },
  { k: "Terapi cairan & syok", q: "Menurut hukum Poiseuille, kanula terbaik untuk resusitasi cepat adalah…", o: ["Panjang dan kecil", "Pendek dan besar", "Panjang dan besar", "Ukuran tidak berpengaruh"], a: 1, p: "Aliran sebanding jari-jari pangkat 4 dan berbanding terbalik panjang → kanula pendek & besar (14–16 G)." },
  { k: "Terapi cairan & syok", q: "Kanula 16 G berwarna…", o: ["Oranye", "Abu-abu", "Hijau", "Merah muda"], a: 1, p: "14 G oranye, 16 G abu-abu, 18 G hijau, 20 G merah muda, 22 G biru, 24 G kuning." },
  { k: "Terapi cairan & syok", q: "Akses intraoseus dianjurkan bila…", o: ["Pasien sadar penuh", "Akses IV gagal (mis. 2 kali / 90 detik)", "Hanya untuk dewasa", "Untuk cairan rumatan jangka panjang"], a: 1, p: "IO bila akses IV gagal, terutama pada anak; lokasi tibia/humerus proksimal." },
  { k: "Terapi cairan & syok", q: "Batas osmolaritas cairan yang masih aman lewat vena perifer adalah…", o: ["≤ 300 mOsm/L", "≤ 600 mOsm/L", "≤ 900 mOsm/L", "≤ 1.500 mOsm/L"], a: 2, p: "≤ 900 mOsm/L; lebih pekat → risiko flebitis, gunakan vena sentral." },
  { k: "Terapi cairan & syok", q: "Fase 'S' pada konsep ROSE terapi cairan adalah…", o: ["Syok", "Stabilisasi", "Suplementasi", "Sepsis"], a: 1, p: "ROSE: Resusitasi → Optimalisasi → Stabilisasi → Evakuasi (de-eskalasi)." },
  { k: "Terapi cairan & syok", q: "Posisi syok (angkat tungkai 45°) memindahkan darah ke sirkulasi sentral sekitar…", o: ["50 ml", "150–300 ml", "500–1.000 ml", "> 1 L"], a: 1, p: "± 150–300 ml, efek sementara; juga dipakai sebagai uji passive leg raising." },

  // ===== Manajemen Nyeri =====
  { k: "Manajemen nyeri", q: "Nyeri disebut kronik bila berlangsung lebih dari…", o: ["1 minggu", "1 bulan", "3 bulan", "1 tahun"], a: 2, p: "Akut < 3 bulan dengan penyebab jelas; kronik > 3 bulan melewati masa penyembuhan." },
  { k: "Manajemen nyeri", q: "Nyeri terbakar, kesetrum, dan alodinia khas untuk nyeri…", o: ["Nosiseptif somatik", "Nosiseptif viseral", "Neuropatik", "Nosiplastik"], a: 2, p: "Neuropatik akibat lesi/penyakit saraf: terbakar, kesetrum, kesemutan, alodinia." },
  { k: "Manajemen nyeri", q: "OAINS bekerja terutama pada proses nyeri…", o: ["Transduksi", "Transmisi", "Modulasi", "Persepsi"], a: 0, p: "OAINS & infiltrasi anestetik lokal → transduksi; blok/epidural → transmisi; opioid → modulasi & persepsi." },
  { k: "Manajemen nyeri", q: "Huruf R pada PQRST evaluasi nyeri adalah…", o: ["Rate", "Region / Radiation", "Response", "Relief"], a: 1, p: "Provokes, Quality, Region/Radiation, Severity, Time." },
  { k: "Manajemen nyeri", q: "Skala nyeri untuk neonatus (0–1 bulan) adalah…", o: ["FLACC", "Wong-Baker", "NIPS", "PAINAD"], a: 2, p: "NIPS untuk neonatus; FLACC bayi–anak < 3 th; Wong-Baker 3–7 th; NRS/VAS > 7 th & dewasa." },
  { k: "Manajemen nyeri", q: "Skala nyeri untuk geriatri dengan demensia lanjut adalah…", o: ["NRS", "PAINAD", "NIPS", "VAS"], a: 1, p: "PAINAD: 5 komponen (napas, vokalisasi, wajah, bahasa tubuh, kemampuan ditenangkan)." },
  { k: "Manajemen nyeri", q: "Pada CPOT, nyeri dianggap bermakna bila skor…", o: ["> 0", "> 2", "> 5", "> 8"], a: 1, p: "CPOT (0–8) > 2 bermakna; BPS (3–12) > 5 bermakna." },
  { k: "Manajemen nyeri", q: "Menurut SPO rumah sakit, nyeri berat (NRS ≥ 8) dinilai ulang setiap…", o: ["8 jam", "4 jam", "2 jam", "1 jam"], a: 3, p: "Ringan (< 4) tiap 8 jam, sedang (4–7) tiap 2 jam, berat (≥ 8) tiap 1 jam sampai skor turun." },
  { k: "Manajemen nyeri", q: "Setelah analgesik IV, nyeri dinilai ulang dalam…", o: ["5 menit", "15–30 menit", "2 jam", "Keesokan hari"], a: 1, p: "± 15–30 menit setelah analgesik IV dan ± 1 jam setelah analgesik oral." },
  { k: "Manajemen nyeri", q: "Pada nyeri akut berat (mis. pascabedah), tangga analgesik WHO dipakai dengan cara…", o: ["Naik tangga mulai parasetamol", "Turun tangga mulai analgesik kuat", "Hanya opioid", "Hanya non-farmakologi"], a: 1, p: "Nyeri kronik/kanker: naik tangga; nyeri akut berat: mulai kuat lalu diturunkan." },
  { k: "Manajemen nyeri", q: "Dosis maksimal parasetamol dewasa per hari adalah…", o: ["2 g", "4 g", "6 g", "8 g"], a: 1, p: "4 g/hari (2–3 g/hari bila BB < 50 kg, penyakit hati, alkoholisme)." },
  { k: "Manajemen nyeri", q: "Lama maksimal penggunaan ketorolak adalah…", o: ["2 hari", "5 hari", "14 hari", "Tidak ada batas"], a: 1, p: "Ketorolak maks 120 mg/hari dan maksimal 5 hari (risiko perdarahan, gagal ginjal)." },
  { k: "Manajemen nyeri", q: "OAINS sebaiknya DIHINDARI pada kondisi berikut, KECUALI…", o: ["Gangguan ginjal", "Hipovolemia/syok", "Riwayat ulkus peptik", "Nyeri pascabedah ringan dengan fungsi ginjal normal"], a: 3, p: "Hindari OAINS pada gangguan ginjal, syok, perdarahan aktif, ulkus peptik, asma sensitif aspirin, hamil trimester III." },
  { k: "Manajemen nyeri", q: "Opioid yang tidak dianjurkan untuk penggunaan berulang karena metabolitnya memicu kejang adalah…", o: ["Morfin", "Fentanil", "Petidin", "Tramadol"], a: 2, p: "Metabolit norpetidin dapat memicu kejang." },
  { k: "Manajemen nyeri", q: "Skor sedasi POSS 3 (sering mengantuk, tertidur saat bicara) mengharuskan…", o: ["Lanjutkan opioid", "Stop/kurangi opioid", "Naikkan dosis opioid", "Tambah benzodiazepin"], a: 1, p: "POSS 3: stop/kurangi opioid; POSS 4 (sulit dibangunkan): stop opioid + nalokson." },
  { k: "Manajemen nyeri", q: "Dosis nalokson untuk depresi napas akibat opioid (titrasi) adalah…", o: ["0,04–0,1 mg IV tiap 2 menit", "2 mg IV sekaligus", "10 mg IM", "0,4 mg/kg"], a: 0, p: "Titrasi 0,04–0,1 mg IV tiap 2 menit (0,4 mg bila apnea); efek lebih singkat dari opioid." },
  { k: "Manajemen nyeri", q: "Obat pilihan utama untuk neuralgia trigeminal adalah…", o: ["Parasetamol", "Karbamazepin", "Morfin", "Ketorolak"], a: 1, p: "Karbamazepin 100–200 mg 2×/hari pilihan utama neuralgia trigeminal." },
  { k: "Manajemen nyeri", q: "Anestetik lokal yang paling kardiotoksik adalah…", o: ["Lidokain", "Bupivakain", "Prokain", "Ropivakain"], a: 1, p: "Bupivakain: durasi panjang dan paling kardiotoksik." },
  { k: "Manajemen nyeri", q: "Pada penelitian kakao sebagai analgesik preemtif, dosis kakao yang sama efektifnya dengan dosis ganda adalah…", o: ["0,25 mg/g BB", "0,5 mg/g BB", "2 mg/g BB", "15 mg/kg"], a: 1, p: "Kakao 0,5 mg/g BB menurunkan TNF-α dan meningkatkan ambang nyeri, setara dosis 1 mg/g BB (studi hewan)." },
  { k: "Manajemen nyeri", q: "Anak 4 tahun pascatonsilektomi yang menangis dan menendang dinilai nyerinya dengan…", o: ["NRS", "VAS", "FLACC", "PAINAD"], a: 2, p: "Anak yang belum bisa melapor dengan angka → FLACC (Face, Legs, Activity, Cry, Consolability)." },
  { k: "Manajemen nyeri", q: "Menurut SPO, nyeri dengan skor > 4 (sedang) ditangani oleh…", o: ["Perawat dengan non-farmakologi saja", "Dokter jaga dengan terapi farmakologi", "Tidak perlu ditangani", "Keluarga pasien"], a: 1, p: "≤ 4 non-farmakologi oleh perawat; > 4 dokter jaga (farmakologi); ≥ 8 DPJP/Tim Nyeri." },
);
SOAL.push(
  // ===== Henti Jantung & RJP (AHA 2025) =====
  { k: "Henti jantung & RJP", q: "Henti jantung harus dikenali dalam waktu…", o: ["≤ 10 detik", "30 detik", "1 menit", "2 menit"], a: 0, p: "Tidak respons + tidak napas/gasping (± nadi tidak teraba) dinilai ≤ 10 detik, lalu aktifkan code blue." },
  { k: "Henti jantung & RJP", q: "Napas 'gasping' (megap-megap) pada pasien tidak respons berarti…", o: ["Pasien masih bernapas cukup", "Henti jantung — mulai RJP", "Cukup beri O₂ kanul", "Tunggu 5 menit"], a: 1, p: "Gasping = henti jantung, bukan napas. Ragu ada nadi? Mulai RJP." },
  { k: "Henti jantung & RJP", q: "Pasien tidak respons, napas tidak normal tetapi nadi teraba. Tindakan yang tepat…", o: ["RJP 30:2", "Napas bantu 1 kali tiap 6 detik, cek nadi tiap 2 menit", "Defibrilasi", "Posisi pemulihan saja"], a: 1, p: "Henti napas dengan nadi: 10 napas/menit; curiga opioid → nalokson." },
  { k: "Henti jantung & RJP", q: "Penggantian kompresor saat RJP dianjurkan setiap…", o: ["30 detik", "2 menit (5 siklus)", "5 menit", "10 menit"], a: 1, p: "Ganti tiap 2 menit atau lebih cepat bila lelah; jeda < 10 detik, fraksi kompresi > 80%." },
  { k: "Henti jantung & RJP", q: "Selama RJP dengan kapnografi, EtCO₂ < 10 mmHg menandakan…", o: ["ROSC", "Kualitas kompresi perlu diperbaiki", "Hiperventilasi", "Intubasi esofagus pasti"], a: 1, p: "EtCO₂ < 10 mmHg → evaluasi kualitas kompresi; kenaikan mendadak & menetap → curiga ROSC." },
  { k: "Henti jantung & RJP", q: "Posisi pad AED yang benar adalah…", o: ["Kedua pad di dada kiri", "Kanan atas dada (bawah klavikula) dan kiri lateral sejajar apeks", "Di punggung saja", "Di perut"], a: 1, p: "Kanan atas di bawah klavikula + kiri lateral sejajar apeks; keringkan dada, hindari di atas alat pacu." },
  { k: "Henti jantung & RJP", q: "Menurut AHA 2025, urutan pertolongan tersedak berat pada dewasa sadar adalah…", o: ["Langsung hentakan perut", "5 tepukan punggung lalu 5 hentakan perut", "Sapuan jari buta", "RJP segera"], a: 1, p: "Perubahan 2025: mulai 5 back blows, lalu 5 abdominal thrusts, diulang." },
  { k: "Henti jantung & RJP", q: "Yang termasuk irama SHOCKABLE adalah…", o: ["Asistol", "PEA", "VF termasuk VF halus", "Bradikardia sinus"], a: 2, p: "VF (kasar maupun halus) dan pVT shockable; asistol & PEA non-shockable." },
  { k: "Henti jantung & RJP", q: "Monitor menunjukkan irama sinus 70×/menit tetapi nadi karotis tidak teraba. Ini adalah…", o: ["ROSC", "PEA", "VF", "Asistol"], a: 1, p: "Ada irama terorganisasi tanpa nadi = PEA (non-shockable) → RJP + epinefrin secepatnya." },
  { k: "Henti jantung & RJP", q: "Pada irama shockable, epinefrin pertama diberikan…", o: ["Sebelum shock pertama", "Setelah defibrilasi awal gagal (umumnya setelah shock ke-2)", "Tidak pernah", "Bersama amiodaron di awal"], a: 1, p: "Shockable: epinefrin setelah defibrilasi awal gagal; non-shockable: secepatnya." },
  { k: "Henti jantung & RJP", q: "Energi defibrilasi monofasik untuk VF/pVT adalah…", o: ["120 J", "200 J", "360 J", "2 J/kg"], a: 2, p: "Monofasik 360 J; bifasik sesuai pabrik (120–200 J), bila tidak tahu gunakan maksimal." },
  { k: "Henti jantung & RJP", q: "Bila akses IV gagal saat henti jantung, AHA 2025 menganjurkan…", o: ["Obat lewat ETT", "Akses intraoseus", "Intrakardiak", "Tunda semua obat"], a: 1, p: "Coba IV dulu; bila gagal → intraoseus. Obat lewat ETT tidak lagi dianjurkan." },
  { k: "Henti jantung & RJP", q: "Pada komunikasi closed-loop, setelah ketua tim memberi perintah, anggota…", o: ["Langsung mengerjakan tanpa bicara", "Mengulang perintah lalu melapor setelah selesai", "Menunggu perintah kedua", "Menulis di status"], a: 1, p: "Sebut nama penerima, penerima mengulang, lalu melapor 'sudah masuk'." },
  { k: "Henti jantung & RJP", q: "Target waktu tim code blue tiba di lokasi sejak diaktifkan adalah…", o: ["< 5 menit", "< 15 menit", "< 30 menit", "< 1 jam"], a: 0, p: "Tim code blue tiba < 5 menit membawa troli emergensi & defibrilator." },
  { k: "Henti jantung & RJP", q: "Target suhu pada kontrol suhu terarah pasca-ROSC (AHA 2025) adalah…", o: ["28–30 °C", "32–37,5 °C", "38–39 °C", "Tidak perlu dikontrol"], a: 1, p: "32–37,5 °C, minimal 36 jam pada pasien yang tetap tidak respons; cegah demam." },
  { k: "Henti jantung & RJP", q: "Pupil midriasis selama resusitasi…", o: ["Cukup untuk menghentikan RJP", "Tidak cukup — obat seperti epinefrin juga melebarkan pupil", "Tanda ROSC", "Indikasi atropin"], a: 1, p: "Pupil tidak dapat diandalkan selama resusitasi; keputusan stop oleh ketua tim dan didokumentasikan." },
  { k: "Henti jantung & RJP", q: "Pasien gagal ginjal tidak cuci darah 1 minggu, EKG gelombang T tinggi lalu henti jantung. Penyebab 5H yang paling mungkin…", o: ["Hipotermia", "Hiperkalemia", "Hipovolemia", "Hipoksia"], a: 1, p: "Hiperkalemia → kalsium IV, insulin + dekstrosa, bikarbonat bila asidosis berat, hemodialisis." },

  // ===== Triase =====
  { k: "Triase", q: "Prinsip triase pada korban massal/bencana adalah…", o: ["Yang paling gawat selalu didahulukan dengan resusitasi penuh", "Berbuat sebanyak mungkin untuk sebanyak mungkin korban", "Yang datang duluan dilayani duluan", "Anak selalu didahulukan"], a: 1, p: "Sehari-hari: paling gawat dulu; bencana: do the most for the most." },
  { k: "Triase", q: "Kategori warna KUNING pada triase berarti…", o: ["Segera, mengancam nyawa", "Mendesak, serius tetapi stabil", "Tidak mendesak, bisa berjalan", "Meninggal"], a: 1, p: "Merah segera, kuning mendesak, hijau tidak mendesak, hitam meninggal/tidak tertolong." },
  { k: "Triase", q: "Waktu tanggap dokter di IGD menurut Standar Pelayanan Minimal RS adalah…", o: ["≤ 5 menit", "≤ 15 menit", "≤ 30 menit", "≤ 60 menit"], a: 0, p: "≤ 5 menit sejak pasien datang." },
  { k: "Triase", q: "Waktu tunggu maksimal ATS kategori 2 adalah…", o: ["0 menit", "10 menit", "30 menit", "60 menit"], a: 1, p: "ATS 1: 0, ATS 2: 10, ATS 3: 30, ATS 4: 60, ATS 5: 120 menit." },
  { k: "Triase", q: "Pada ESI, level 3–5 ditentukan berdasarkan…", o: ["Usia pasien", "Jumlah sumber daya yang dibutuhkan", "Tekanan darah", "Lama keluhan"], a: 1, p: "ESI 1–2 dari kondisi pasien; ESI 3–5 dari jumlah sumber daya (≥ 2 → ESI 3, satu → 4, tidak ada → 5)." },
  { k: "Triase", q: "Pada START dewasa, korban yang bisa berjalan diberi warna…", o: ["Merah", "Kuning", "Hijau", "Hitam"], a: 2, p: "Bisa berjalan (walking wounded) → hijau." },
  { k: "Triase", q: "Pada START, korban tidak bernapas lalu bernapas setelah jalan napas dibuka diberi warna…", o: ["Hijau", "Kuning", "Merah", "Hitam"], a: 2, p: "Bernapas setelah jalan napas dibuka → merah; tetap tidak bernapas → hitam." },
  { k: "Triase", q: "Singkatan 'RPM: 30 – 2 – Can do' pada START berarti merah bila…", o: ["RR < 30, CRT < 2, ikut perintah", "RR > 30, CRT > 2 detik, atau tidak bisa ikut perintah", "RR > 20, nadi > 100", "Usia > 30 tahun"], a: 1, p: "Respirasi > 30, Perfusi CRT > 2 detik, Mental tidak ikut perintah → merah." },
  { k: "Triase", q: "Korban dewasa RR 22, CRT 4 detik, kulit pucat dingin diberi warna…", o: ["Hijau", "Kuning", "Merah", "Hitam"], a: 2, p: "CRT > 2 detik → merah (+ tekan perdarahan bila ada)." },
  { k: "Triase", q: "Korban tidak bisa berjalan, RR 20, CRT < 2 detik, ikut perintah, fraktur paha tertutup diberi warna…", o: ["Hijau", "Kuning", "Merah", "Hitam"], a: 1, p: "RPM normal tetapi tidak bisa berjalan → kuning." },
  { k: "Triase", q: "Pada JumpSTART (anak), frekuensi napas yang diberi warna merah adalah…", o: ["> 30", "< 15 atau > 45", "< 20", "> 60 saja"], a: 1, p: "JumpSTART: RR < 15 atau > 45 → merah." },
  { k: "Triase", q: "Pada JumpSTART, anak tidak bernapas tetapi nadi teraba diberi…", o: ["Label hitam langsung", "5 napas bantu dulu", "Kompresi 30:2", "Label hijau"], a: 1, p: "Anak lebih sering henti napas dulu → 5 napas bantu; bernapas → merah, tetap tidak → hitam." },
  { k: "Triase", q: "Target under-triase menurut ACS adalah…", o: ["< 5%", "< 25%", "< 50%", "0% mutlak tidak boleh dicek"], a: 0, p: "Under-triase < 5%; over-triase hingga ± 25–35% masih dapat diterima." },
  { k: "Triase", q: "Waktu maksimal triase START per korban adalah…", o: ["≤ 60 detik", "5 menit", "10 menit", "Tidak dibatasi"], a: 0, p: "≤ 60 detik per korban; tindakan hanya buka jalan napas, tekan perdarahan, posisikan." },

  // ===== Tenggelam =====
  { k: "Tenggelam", q: "Istilah yang DIANJURKAN saat ini untuk korban tenggelam yang selamat dengan gangguan neurologis adalah…", o: ["Near drowning", "Secondary drowning", "Tenggelam non-fatal dengan morbiditas", "Dry drowning"], a: 2, p: "Istilah near/dry/wet/secondary drowning tidak dipakai lagi; gunakan fatal / non-fatal ± morbiditas." },
  { k: "Tenggelam", q: "Kelompok usia dengan angka kematian akibat tenggelam tertinggi adalah…", o: ["1–4 tahun", "10–14 tahun", "30–40 tahun", "Lansia > 70 tahun"], a: 0, p: "Anak 1–4 tahun memiliki angka kematian tertinggi (WHO)." },
  { k: "Tenggelam", q: "Inti patofisiologi tenggelam adalah…", o: ["Hiponatremia", "Hipoksia", "Hiperkalemia", "Hipertermia"], a: 1, p: "Hipoksia → henti napas → henti jantung; karena itu ventilasi adalah kunci resusitasi." },
  { k: "Tenggelam", q: "Irama henti jantung tersering pada korban tenggelam adalah…", o: ["VF", "VT tanpa nadi", "Asistol/PEA", "Torsades de pointes"], a: 2, p: "Henti jantung akibat hipoksia → asistol/PEA tersering, VF jarang." },
  { k: "Tenggelam", q: "Perbedaan tata laksana tenggelam air tawar dan air asin adalah…", o: ["Air tawar butuh cairan hipertonik", "Air asin butuh diuretik dosis tinggi", "Tata laksana sama — keduanya menyebabkan hipoksia", "Air asin tidak perlu RJP"], a: 2, p: "Aspirasi biasanya < 4 ml/kg sehingga gangguan elektrolit jarang bermakna; tata laksana sama." },
  { k: "Tenggelam", q: "Urutan penyelamatan yang aman dari darat adalah…", o: ["Go – Row – Throw – Reach – Talk", "Talk – Reach – Throw – Row/Go", "Throw – Go – Talk", "Langsung berenang menolong"], a: 1, p: "Talk, Reach, Throw, Row/Go — jangan jadi korban kedua." },
  { k: "Tenggelam", q: "BHD korban tenggelam dimulai dengan…", o: ["30 kompresi", "5 napas awal", "Heimlich", "Menepuk punggung untuk mengeluarkan air"], a: 1, p: "Buka jalan napas → 5 napas awal → RJP 30:2 → AED. RJP tangan saja tidak cukup." },
  { k: "Tenggelam", q: "Tindakan yang TIDAK dianjurkan pada korban tenggelam adalah…", o: ["Memberi O₂ konsentrasi tinggi", "Menggantung korban terbalik / menepuk punggung untuk mengeluarkan air", "Memiringkan korban bila muntah", "Menghangatkan korban"], a: 1, p: "Membuang waktu dan berisiko aspirasi; air di paru tidak bisa dikeluarkan dengan cara itu." },
  { k: "Tenggelam", q: "Imobilisasi leher pada korban tenggelam dilakukan bila…", o: ["Semua korban tanpa kecuali", "Ada tanda/riwayat trauma (menyelam/terjun, jatuh, alkohol)", "Korban anak", "Korban sadar"], a: 1, p: "Imobilisasi servikal hanya bila ada indikasi trauma." },
  { k: "Tenggelam", q: "Korban tenggelam dengan edema paru akut TANPA hipotensi termasuk Szpilman derajat…", o: ["1", "2", "3", "5"], a: 2, p: "Derajat 3: edema paru tanpa hipotensi → O₂ masker 15 L/menit, pertimbangkan intubasi/NIV, ICU." },
  { k: "Tenggelam", q: "Korban hanya batuk dengan auskultasi paru normal termasuk Szpilman derajat…", o: ["Rescue", "1", "2", "4"], a: 1, p: "Derajat 1: batuk, auskultasi normal → istirahat, hangatkan, tenangkan." },
  { k: "Tenggelam", q: "Korban tenggelam tanpa gejala boleh dipulangkan setelah observasi sekitar…", o: ["15 menit", "4–6 jam", "48 jam", "1 minggu"], a: 1, p: "Tanpa gejala, paru & SpO₂ normal setelah ± 4–6 jam, ada pendamping → boleh pulang." },
  { k: "Tenggelam", q: "Volume tidal ventilasi protektif pada korban tenggelam dengan ARDS adalah…", o: ["4 ml/kg BB aktual", "6 ml/kg BB ideal", "10 ml/kg BB ideal", "15 ml/kg"], a: 1, p: "VT 6 ml/kg BB ideal, PEEP, plateau < 30 cmH₂O." },
  { k: "Tenggelam", q: "Steroid pada korban tenggelam…", o: ["Wajib diberikan", "Tidak dianjurkan", "Hanya untuk air asin", "Diberikan dosis tinggi 3 hari"], a: 1, p: "Steroid tidak dianjurkan; antibiotik tidak rutin (hanya bila pneumonia atau air sangat kotor)." },
  { k: "Tenggelam", q: "Hipotermia derajat sedang (28–32 °C) ditangani dengan penghangatan…", o: ["Pasif saja", "Aktif eksternal (selimut/udara hangat, cairan IV hangat)", "Tidak perlu", "Kompres es"], a: 1, p: "Ringan: pasif; sedang: aktif eksternal; berat (< 28 °C): aktif internal/ECMO." },
  { k: "Tenggelam", q: "Faktor prognosis paling kuat pada tenggelam adalah…", o: ["Jenis air", "Lama terbenam dan cepatnya resusitasi", "Jenis kelamin", "Warna kulit"], a: 1, p: "Terbenam < 5 menit & resusitasi segera menguntungkan; > 25 menit hampir selalu buruk." },
);
SOAL.push(
  // ===== Koma, Cedera Otak & Mati Batang Otak =====
  { k: "Koma & cedera otak", q: "ARAS yang mengatur derajat terjaga (arousal) terletak di…", o: ["Korteks frontal", "Batang otak dan talamus", "Serebelum", "Medula spinalis"], a: 1, p: "ARAS di batang otak & talamus; lesi kecil di sini bisa menyebabkan koma." },
  { k: "Koma & cedera otak", q: "Pasien bangun hanya dengan rangsang nyeri kuat disebut…", o: ["Apatis", "Somnolen", "Sopor/stupor", "Compos mentis"], a: 2, p: "Somnolen bangun dengan suara; sopor/stupor hanya dengan nyeri kuat; koma tidak bisa dibangunkan." },
  { k: "Koma & cedera otak", q: "Penulisan GCS pada pasien terintubasi yang benar adalah…", o: ["E2V1M5", "E2VTM5", "E2V0M5", "GCS 8"], a: 1, p: "Pada pasien terintubasi komponen verbal ditulis 'T'; tulis per komponen, bukan hanya total." },
  { k: "Koma & cedera otak", q: "AVPU dengan respons 'P' atau 'U' kira-kira setara GCS…", o: ["≥ 13", "9–12", "≤ 8", "15"], a: 2, p: "P atau U ≈ GCS ≤ 8 → jalan napas berisiko, pertimbangkan intubasi." },
  { k: "Koma & cedera otak", q: "Pupil dilatasi unilateral dengan refleks cahaya negatif menandakan…", o: ["Intoksikasi opioid", "Kompresi N. III akibat herniasi unkal", "Lesi pons", "Gangguan metabolik"], a: 1, p: "Pinpoint = lesi pons/opioid/OP; dilatasi unilateral = herniasi unkal (sisi lesi)." },
  { k: "Koma & cedera otak", q: "Trias Cushing terdiri dari…", o: ["Hipotensi, takikardia, takipnea", "Hipertensi, bradikardia, napas ireguler", "Demam, kaku kuduk, kejang", "Hipotermia, bradikardia, hipotensi"], a: 1, p: "Tanda lanjut TIK sangat tinggi — jangan tunggu trias lengkap." },
  { k: "Koma & cedera otak", q: "Cedera otak sedang menurut GCS adalah…", o: ["13–15", "9–12", "3–8", "≤ 3"], a: 1, p: "Ringan 13–15, sedang 9–12, berat 3–8." },
  { k: "Koma & cedera otak", q: "Gambaran CT hiperdens bikonveks (lensa) yang tidak melewati sutura khas untuk…", o: ["SDH", "EDH", "SAH", "DAI"], a: 1, p: "EDH bikonveks (a. meningea media, lucid interval); SDH bulan sabit, bisa melewati sutura." },
  { k: "Koma & cedera otak", q: "Rumus tekanan perfusi otak (CPP) adalah…", o: ["MAP + TIK", "MAP − TIK", "TD sistolik − TIK", "TIK − MAP"], a: 1, p: "CPP = MAP − TIK; target 60–70 mmHg pada cedera otak berat." },
  { k: "Koma & cedera otak", q: "Ambang terapi TIK menurut Brain Trauma Foundation edisi 4 adalah…", o: ["> 10 mmHg", "> 15 mmHg", "> 22 mmHg", "> 40 mmHg"], a: 2, p: "Terapi bila TIK > 22 mmHg." },
  { k: "Koma & cedera otak", q: "Target TD sistolik pasien cedera otak berat usia 15–49 tahun menurut BTF adalah…", o: ["≥ 90 mmHg", "≥ 100 mmHg", "≥ 110 mmHg", "≥ 140 mmHg"], a: 2, p: "≥ 110 mmHg (usia 15–49 atau > 70 th); ≥ 100 mmHg (usia 50–69 th)." },
  { k: "Koma & cedera otak", q: "Steroid pada cedera otak traumatik…", o: ["Direkomendasikan dosis tinggi", "Tidak direkomendasikan — meningkatkan mortalitas (CRASH)", "Hanya untuk EDH", "Wajib 3 hari"], a: 1, p: "Steroid tidak direkomendasikan; juga hindari hiperventilasi profilaksis lama dan cairan hipotonis." },
  { k: "Koma & cedera otak", q: "Profilaksis kejang dini (≤ 7 hari) pada cedera otak berat menggunakan…", o: ["Diazepam rutin", "Fenitoin", "Manitol", "Tidak perlu"], a: 1, p: "Fenitoin mencegah kejang dini, tidak mencegah kejang lambat." },
  { k: "Koma & cedera otak", q: "Dosis manitol untuk osmoterapi peningkatan TIK adalah…", o: ["0,05 g/kg", "0,25–1 g/kg", "2–3 g/kg", "10 g/kg"], a: 1, p: "Manitol 0,25–1 g/kg (hindari pada hipovolemia) atau NaCl 3%." },
  { k: "Koma & cedera otak", q: "Menurut Permenkes 37/2014, penetapan mati batang otak dilakukan oleh…", o: ["1 dokter jaga", "Tim 3 dokter, termasuk spesialis anestesiologi & neurologi", "Keluarga pasien", "Tim transplantasi"], a: 1, p: "Tim 3 dokter kompeten di ruang intensif; dokter penentu kematian tidak boleh terlibat tim transplantasi." },
  { k: "Koma & cedera otak", q: "Temuan yang TIDAK menyingkirkan diagnosis mati batang otak adalah…", o: ["Refleks kornea positif", "Napas spontan saat uji apnea", "Refleks tendon / Babinski (refleks spinal)", "Refleks batuk positif"], a: 2, p: "Refleks spinal (tendon, Babinski, Lazarus sign) boleh masih ada." },
  { k: "Koma & cedera otak", q: "Uji apnea dinyatakan positif (mendukung MBO) bila tidak ada napas spontan dan…", o: ["PaCO₂ ≥ 60 mmHg atau naik ≥ 20 dari awal", "SpO₂ turun < 85%", "PaCO₂ 40 mmHg", "TD sistolik < 90"], a: 0, p: "PaCO₂ ≥ 60 (atau naik ≥ 20) dengan pH < 7,28. Hentikan uji bila TD < 90, SpO₂ < 85%, atau aritmia." },
  { k: "Koma & cedera otak", q: "Waktu kematian pasien mati batang otak dicatat saat…", o: ["Ventilator dihentikan", "Jantung berhenti berdenyut", "MBO dinyatakan", "Keluarga setuju"], a: 2, p: "Waktu kematian = saat MBO dinyatakan, bukan saat ventilator dihentikan." },

  // ===== Intoksikasi & Trauma Suhu =====
  { k: "Intoksikasi & trauma suhu", q: "Toksidrom kolinergik (organofosfat) ditandai dengan…", o: ["Midriasis, kulit kering, takikardia", "Miosis, kulit basah, bradikardia, SLUDGE", "Pupil pinpoint tanpa sekresi", "Hipertermia, kulit merah kering"], a: 1, p: "Kolinergik 'basah': miosis, berkeringat, SLUDGE, bronkorea, bradikardia, fasikulasi." },
  { k: "Intoksikasi & trauma suhu", q: "Pasien takikardia, agitasi, midriasis, kulit kering-merah, retensi urin paling mungkin mengalami toksidrom…", o: ["Kolinergik", "Antikolinergik", "Opioid", "Sedatif-hipnotik"], a: 1, p: "Antikolinergik 'kering': antihistamin, TCA, kecubung (datura)." },
  { k: "Intoksikasi & trauma suhu", q: "Dosis arang aktif dewasa adalah…", o: ["10 g", "1 g/kg (± 50 g)", "5 g/kg", "200 g"], a: 1, p: "1 g/kg, paling efektif < 1 jam setelah tertelan dan hanya bila jalan napas aman." },
  { k: "Intoksikasi & trauma suhu", q: "Arang aktif TIDAK efektif untuk keracunan…", o: ["Paracetamol", "Metanol, alkohol, logam (besi, litium)", "Antidepresan trisiklik", "Benzodiazepin"], a: 1, p: "Tidak efektif/kontraindikasi: korosif, hidrokarbon, alkohol/metanol, logam, ileus, jalan napas tidak aman." },
  { k: "Intoksikasi & trauma suhu", q: "Antidot keracunan paracetamol adalah…", o: ["Nalokson", "N-asetilsistein (NAC)", "Flumazenil", "Atropin"], a: 1, p: "NAC paling efektif bila dimulai < 8 jam." },
  { k: "Intoksikasi & trauma suhu", q: "Target atropinisasi pada keracunan organofosfat yang paling utama adalah…", o: ["Pupil midriasis", "Dada bersih (bronkorea hilang), nadi > 80, TD sistolik > 80", "Suhu > 38 °C", "Pasien sadar penuh"], a: 1, p: "Pupil bukan target utama — dada yang kering yang penting." },
  { k: "Intoksikasi & trauma suhu", q: "Regimen atropin pada keracunan organofosfat adalah…", o: ["0,5 mg sekali", "1–3 mg IV, lalu digandakan tiap 5 menit sampai target", "10 mg IM sekali", "0,01 mg/kg tiap jam"], a: 1, p: "Bolus 1–3 mg, gandakan tiap 5 menit; lanjut infus 10–20% dosis loading per jam." },
  { k: "Intoksikasi & trauma suhu", q: "Sindrom intermediet pada keracunan organofosfat muncul…", o: ["Dalam 5 menit", "24–96 jam setelah paparan", "Setelah 1 bulan", "Hanya pada anak"], a: 1, p: "Kelemahan otot leher, proksimal, saraf kranial → gagal napas mendadak saat pasien tampak membaik." },
  { k: "Intoksikasi & trauma suhu", q: "Target nalokson pada intoksikasi opioid adalah…", o: ["Pasien sadar penuh", "Napas adekuat (RR ≥ 10)", "Pupil midriasis", "TD > 140"], a: 1, p: "Titrasi 0,04–0,4 mg sampai napas adekuat; dosis besar sekaligus → withdrawal akut." },
  { k: "Intoksikasi & trauma suhu", q: "Dosis paracetamol yang dianggap toksik adalah…", o: ["> 15 mg/kg", "> 50 mg/kg", "> 150 mg/kg atau > 7,5–10 g dewasa", "> 1 g"], a: 2, p: "> 150 mg/kg atau > 7,5–10 g; kadar ≥ 4 jam diplot di nomogram Rumack-Matthew." },
  { k: "Intoksikasi & trauma suhu", q: "Gejala khas keracunan metanol (miras oplosan) adalah…", o: ["Pupil pinpoint", "Penglihatan kabur 'seperti salju' setelah fase laten 12–24 jam", "Hipertermia", "Kulit merah ceri"], a: 1, p: "Asam format toksik untuk saraf optik; asidosis metabolik anion gap tinggi + osmolal gap." },
  { k: "Intoksikasi & trauma suhu", q: "Uji 20WBCT pada gigitan ular dinyatakan abnormal bila…", o: ["Darah membeku < 5 menit", "Darah tidak membeku dalam 20 menit", "Darah berwarna gelap", "Volume darah < 2 ml"], a: 1, p: "Tidak membeku dalam 20 menit = koagulopati → indikasi SABU." },
  { k: "Intoksikasi & trauma suhu", q: "Pertolongan pertama gigitan ular yang BENAR adalah…", o: ["Torniket ketat", "Menyayat dan mengisap luka", "Imobilisasi dengan bidai dan balut tekan", "Kompres es"], a: 2, p: "Tenangkan, imobilisasi, pressure immobilization; jangan torniket, sayat, isap, es, atau ramuan." },
  { k: "Intoksikasi & trauma suhu", q: "Hipotermia derajat II (Swiss) ditandai suhu inti…", o: ["32–35 °C, menggigil", "28–32 °C, menggigil berhenti, kesadaran turun", "24–28 °C, tidak sadar", "< 24 °C, tanpa tanda kehidupan"], a: 1, p: "HT I 32–35, HT II 28–32, HT III 24–28, HT IV < 24 °C." },
  { k: "Intoksikasi & trauma suhu", q: "Henti jantung pada hipotermia < 30 °C: defibrilasi maksimal…", o: ["1 kali", "3 kali, adrenalin ditunda sampai > 30 °C", "Tidak boleh defibrilasi", "Tanpa batas"], a: 1, p: "Maks 3 kali shock; tunda adrenalin sampai > 30 °C, lalu interval digandakan sampai > 35 °C." },
  { k: "Intoksikasi & trauma suhu", q: "Target pendinginan pada heat stroke adalah…", o: ["< 39 °C dalam 30 menit", "< 37 °C dalam 6 jam", "Paracetamol IV saja", "Tidak perlu didinginkan"], a: 0, p: "Cool first, transport second: rendam air dingin; antipiretik tidak efektif." },
  { k: "Intoksikasi & trauma suhu", q: "Luka bakar dengan bula, dasar merah muda basah, sangat nyeri, pucat bila ditekan adalah derajat…", o: ["I", "II superfisial", "II dalam", "III"], a: 1, p: "Derajat III: putih/coklat, kering, keras, tidak nyeri." },
  { k: "Intoksikasi & trauma suhu", q: "Menurut rule of nines dewasa, satu tungkai bernilai…", o: ["9%", "13,5%", "18%", "1%"], a: 2, p: "Dewasa: kepala 9%, tiap lengan 9%, tiap tungkai 18%, dada-perut 18%, punggung 18%, perineum 1%." },
  { k: "Intoksikasi & trauma suhu", q: "Formula Parkland untuk resusitasi cairan luka bakar adalah…", o: ["2 ml × kgBB × %TBSA, semua dalam 24 jam rata", "4 ml × kgBB × %TBSA, ½ dalam 8 jam pertama sejak kejadian", "30 ml/kg dalam 3 jam", "Rumatan 4-2-1"], a: 1, p: "Parkland 4 ml × kg × %TBSA (RL), ½ dalam 8 jam pertama sejak kejadian; titrasi urin 0,5 ml/kg/jam." },
  { k: "Intoksikasi & trauma suhu", q: "Pada korban kebakaran ruang tertutup dengan keracunan CO, SpO₂…", o: ["Selalu rendah", "Bisa tampak normal palsu — perlu COHb", "Akurat", "Selalu 100% asli"], a: 1, p: "SpO₂ tampak normal palsu; O₂ 100% memperpendek waktu paruh CO dari ± 5 jam ke ± 1 jam." },
  { k: "Intoksikasi & trauma suhu", q: "Suksinilkolin pada pasien luka bakar KONTRAINDIKASI setelah…", o: ["1 jam", "24–48 jam", "1 tahun", "Tidak pernah kontraindikasi"], a: 1, p: "Aman < 24–48 jam; setelah itu risiko hiperkalemia berat sampai luka sembuh." },
);

// Topik tiap soal (untuk Analisis Kuis). Soal baru boleh langsung diberi properti k: "Topik".
const TOPIK_SOAL = [[0, 6, "Airway"], [7, 21, "Dosis obat"], [22, 27, "Henti jantung & RJP"], [28, 31, "Syok & sepsis"],
  [32, 35, "Kegawatan medis"], [36, 38, "Kegawatan anestesi"], [39, 40, "Kegawatan medis"], [41, 47, "Survey & trauma"],
  [48, 50, "Checklist & keselamatan"], [51, 53, "Pediatri"]];
SOAL.forEach((s, i) => { if (!s.k) { const t = TOPIK_SOAL.find(([a, b]) => i >= a && i <= b); s.k = t ? t[2] : "Lainnya"; } });

// ---------------- FUN FACT ANESTESI (ringan, untuk beranda) ----------------
const FUNFACT = [
  ["🗓️", "16 Oktober 1846, William Morton mendemonstrasikan anestesi eter di Massachusetts General Hospital. Tanggal ini kini diperingati sebagai Hari Anestesi Sedunia."],
  ["🏛️", "Ruang tempat demonstrasi eter pertama itu sekarang terkenal dengan nama \"Ether Dome\" dan masih bisa dikunjungi."],
  ["✍️", "Kata \"anesthesia\" dipopulerkan Oliver Wendell Holmes Sr. tahun 1846 — dari bahasa Yunani yang artinya \"tanpa sensasi\"."],
  ["👑", "Tahun 1853 John Snow memberi kloroform kepada Ratu Victoria saat melahirkan. Sejak itu orang menyebutnya \"anesthesia à la reine\"."],
  ["🗺️", "John Snow yang sama juga dijuluki bapak epidemiologi karena melacak wabah kolera London 1854 ke sebuah pompa air."],
  ["🥛", "Propofol dijuluki \"milk of amnesia\" karena emulsinya putih seperti susu."],
  ["🥚", "Emulsi propofol mengandung minyak kedelai dan lesitin telur — makanya tidak boleh dibiarkan terbuka lama."],
  ["🏹", "Kurare awalnya racun panah suku di Amerika Selatan. Tahun 1942 Harold Griffith di Montreal memakainya sebagai pelumpuh otot saat operasi."],
  ["👶", "Virginia Apgar, pencipta skor Apgar untuk bayi baru lahir, adalah seorang dokter anestesi."],
  ["🔴", "Prinsip pulse oximetry ditemukan oleh Takuo Aoyagi, insinyur Jepang, tahun 1974. Sekarang jadi \"tanda vital kelima\"."],
  ["🔦", "Bilah laringoskop Macintosh diperkenalkan tahun 1943, dua tahun setelah bilah lurus Miller (1941)."],
  ["👅", "Skor Mallampati baru dipublikasikan tahun 1985 — lebih muda dari kebanyakan DPK kita 😄"],
  ["🪖", "Ketamin disintesis tahun 1962 dan banyak dipakai di medan perang Vietnam karena napas & tekanan darah relatif terjaga."],
  ["🍬", "Sevofluran tidak berbau menyengat, makanya jadi favorit untuk induksi inhalasi pada anak."],
  ["🌡️", "Titik didih desfluran sekitar 23 °C — hampir suhu ruang — jadi perlu vaporizer khusus berpemanas."],
  ["😂", "N₂O disebut \"gas tertawa\". Tahun 1844 dokter gigi Horace Wells mencobanya untuk mencabut giginya sendiri."],
  ["🧪", "Humphry Davy sudah mengusulkan N₂O untuk meredakan nyeri operasi pada tahun 1800 — 46 tahun sebelum Ether Day."],
  ["🤫", "Crawford Long sudah memakai eter untuk operasi tahun 1842, tapi baru mempublikasikannya tahun 1849. Moral: tulis laporan kasusmu!"],
  ["🇯🇵", "Tahun 1804 Hanaoka Seishu di Jepang melakukan mastektomi dengan anestesi umum dari ramuan herbal bernama tsūsensan."],
  ["💉", "Anestesi spinal pertama dilakukan August Bier tahun 1898. Ia mencobanya ke dirinya sendiri — dan merasakan sakit kepala pasca-pungsi dura."],
  ["👁️", "Anestetik lokal pertama adalah kokain, dipakai Carl Koller tahun 1884 untuk operasi mata."],
  ["🇸🇪", "Lidokain disintesis di Swedia tahun 1943 dan sampai sekarang masih jadi anestetik lokal sejuta umat."],
  ["🍩", "Nama sugammadex berasal dari \"sugar\" + \"gamma-cyclodextrin\" — molekul berbentuk donat yang \"menelan\" rokuronium."],
  ["📉", "Pepatah kapnografi: \"No trace = wrong place\". Tidak ada gelombang EtCO₂ = curigai pipa salah tempat."],
  ["🧵", "\"Gum elastic bougie\" sebenarnya tidak terbuat dari karet, melainkan anyaman poliester berlapis resin."],
  ["🫁", "Arthur Guedel bukan cuma pencipta pipa orofaring — ia juga terkenal dengan tahapan anestesi eter (stadium Guedel)."],
  ["🎈", "LMA (laryngeal mask airway) diciptakan Archie Brain, dokter anestesi Inggris, tahun 1981."],
  ["🔥", "Sejak ada dantrolen, angka kematian hipertermia maligna turun dari sekitar 70–80% menjadi di bawah 5%."],
  ["⚗️", "Fentanil disintesis Paul Janssen sekitar tahun 1960 — kira-kira 100 kali lebih poten dari morfin."],
  ["🔄", "Midazolam larut air di ampul yang asam, lalu cincinnya \"menutup\" di pH tubuh sehingga jadi lipofilik dan masuk ke otak."],
  ["🟢", "Efek samping langka propofol: urin bisa berubah warna jadi kehijauan. Tidak berbahaya, tapi bikin kaget!"],
  ["❓", "Sampai sekarang, mekanisme pasti bagaimana anestesi umum membuat kita tidak sadar belum sepenuhnya dipahami."],
  ["😴", "Morfin dinamai dari Morpheus, dewa mimpi dalam mitologi Yunani. Diisolasi pertama kali tahun 1804."],
  ["💃", "Atropin berasal dari tanaman Atropa belladonna — \"bella donna\" artinya wanita cantik, karena dulu dipakai untuk melebarkan pupil."],
  ["🫘", "Fisostigmin, \"kakek\" dari neostigmin, berasal dari kacang Calabar di Afrika Barat."],
  ["🇯🇵", "Adrenalin pertama kali dimurnikan oleh Jokichi Takamine tahun 1901. Di Amerika namanya epinefrin."],
  ["🫶", "Saat wabah polio Kopenhagen 1952, dokter anestesi Bjørn Ibsen memakai trakeostomi + ventilasi tekanan positif manual. Mahasiswa bergantian memompa — cikal bakal ICU modern."],
  ["🏥", "Bjørn Ibsen dijuluki bapak perawatan intensif. Jadi ICU memang \"anak kandung\" anestesi!"],
  ["🇮🇩", "PERDATIN adalah singkatan Perhimpunan Dokter Spesialis Anestesiologi dan Terapi Intensif Indonesia."],
  ["🧠", "Otak hanya sekitar 2% berat badan, tapi memakai sekitar 20% oksigen tubuh — makanya hipoksia cepat sekali berbahaya."],
];

// ---------------- BISIKAN ANGEL OF WISDOM ----------------
// Soal kisi-kisi ujian lisan per DPK (Guardian). Diselipkan acak ke kuis harian koas bimbingannya.
const SOAL_GUARDIAN = {
  "dr. Herry Cahya Fathani, SpAn-TI, M.Ked.Klin": [
    { k: "Survey & trauma", q: "Perbedaan utama primary survey dan secondary survey pada pasien trauma adalah…", o: ["Primary survey mencari & langsung menangani kondisi yang mengancam nyawa; secondary survey adalah anamnesis dan pemeriksaan head-to-toe setelah kondisi stabil", "Primary survey dilakukan di lokasi kejadian, secondary survey di IGD", "Primary survey dilakukan perawat, secondary survey dilakukan dokter", "Primary survey hanya pemeriksaan fisik, secondary survey hanya pemeriksaan penunjang"], a: 0, p: "Primary survey (ABCDE) = temukan dan atasi ancaman nyawa saat itu juga. Secondary survey = anamnesis AMPLE + pemeriksaan menyeluruh head-to-toe, dilakukan setelah primary survey selesai dan tanda vital mulai stabil." },
    { k: "Survey & trauma", q: "Secondary survey baru boleh dimulai ketika…", o: ["Primary survey selesai, resusitasi berjalan, dan tanda vital mulai stabil", "Pasien tiba di IGD sebelum primary survey", "Hasil laboratorium dan rontgen sudah keluar", "Keluarga pasien sudah datang untuk anamnesis"], a: 0, p: "Secondary survey dikerjakan setelah primary survey tuntas dan resusitasi berjalan dengan tanda vital yang mulai normal. Jangan menunda tindakan penyelamatan nyawa demi pemeriksaan lengkap." },
    { k: "Survey & trauma", q: "Urutan primary survey yang benar adalah…", o: ["Airway dengan proteksi servikal – Breathing – Circulation dengan kontrol perdarahan – Disability – Exposure", "Breathing – Airway – Circulation – Disability – Exposure", "Circulation – Airway – Breathing – Disability – Exposure", "Airway – Breathing – Disability – Circulation – Exposure"], a: 0, p: "ABCDE: A = airway + proteksi tulang servikal, B = breathing & ventilasi, C = circulation + kontrol perdarahan, D = disability (status neurologis), E = exposure & kontrol lingkungan (cegah hipotermia)." },
    { k: "Survey & trauma", q: "Pada komponen D (Disability) primary survey, penilaian kesadaran cepat yang dipakai adalah…", o: ["AVPU disertai pemeriksaan pupil", "GCS lengkap disertai refleks fisiologis", "Pemeriksaan saraf kranial lengkap", "Mini-Mental State Examination"], a: 0, p: "Di primary survey kesadaran cukup dinilai cepat dengan AVPU (Alert, Verbal, Pain, Unresponsive) ditambah ukuran & refleks pupil serta tanda lateralisasi. Penilaian neurologis lengkap dilakukan saat secondary survey." },
    { k: "Survey & trauma", q: "Tujuan komponen E (Exposure) pada primary survey adalah…", o: ["Membuka seluruh pakaian untuk mencari cedera tersembunyi sambil mencegah hipotermia", "Memeriksa paparan zat kimia di tempat kejadian", "Mengukur suhu tubuh untuk mencari infeksi", "Menilai riwayat paparan penyakit menular"], a: 0, p: "Exposure: buka seluruh pakaian, log roll untuk melihat punggung, lalu segera selimuti pasien (selimut hangat, cairan hangat) agar tidak hipotermia." },
    { k: "Survey & trauma", q: "Pria 25 tahun korban KLL, sesak berat. TD 80/50, nadi 130, trakea deviasi ke kiri, vena leher distensi, dada kanan hipersonor, suara napas kanan hilang. Diagnosis paling mungkin…", o: ["Tension pneumothorax kanan", "Hematothoraks masif kanan", "Tamponade jantung", "Flail chest kanan"], a: 0, p: "Syok + vena leher distensi + trakea terdorong menjauhi sisi sakit + hipersonor + suara napas hilang = tension pneumothorax. Diagnosis klinis, jangan menunggu rontgen." },
    { k: "Survey & trauma", q: "Wanita 30 tahun ditabrak motor, dada kiri membentur setang. TD 80/50, nadi 128, vena leher kolaps, trakea di tengah, dada kiri redup pada perkusi, suara napas kiri menurun. Diagnosis paling mungkin…", o: ["Hematothoraks masif kiri", "Tension pneumothorax kiri", "Tamponade jantung", "Kontusio paru kiri"], a: 0, p: "Syok hipovolemik (vena leher kolaps) + perkusi redup + suara napas menurun pada satu sisi = hematothoraks masif. Bedakan dengan tension pneumothorax: hipersonor, vena leher distensi, trakea terdorong." },
    { k: "Survey & trauma", q: "Penanganan segera tension pneumothorax adalah…", o: ["Dekompresi jarum segera (ICS 4–5 anterior linea midaksila pada dewasa, atau ICS 2 linea midklavikula), lalu pasang chest tube", "Foto toraks dulu untuk memastikan diagnosis", "Pasang chest tube di ICS 2 linea midklavikula tanpa dekompresi", "Intubasi lalu ventilasi tekanan positif saja"], a: 0, p: "Tension pneumothorax adalah diagnosis klinis yang harus langsung didekompresi: jarum/kateter besar di ICS 4–5 anterior linea midaksila (dewasa) atau ICS 2 midklavikula, dilanjutkan chest tube di ICS 4–5 anterior linea midaksila. Ventilasi tekanan positif tanpa dekompresi justru memperberat." },
    { k: "Survey & trauma", q: "Penanganan awal hematothoraks masif adalah…", o: ["Resusitasi cairan/darah lewat akses IV besar dan pemasangan chest tube ukuran besar di ICS 4–5 anterior linea midaksila", "Dekompresi jarum di ICS 2 linea midklavikula", "Perikardiosentesis subxiphoid", "Observasi dan ulangi foto toraks 6 jam kemudian"], a: 0, p: "Restorasi volume (kristaloid hangat, segera darah) bersamaan dengan dekompresi rongga pleura memakai chest tube besar. Siapkan autotransfusi bila tersedia dan konsultasi bedah toraks." },
    { k: "Survey & trauma", q: "Indikasi torakotomi pada hematothoraks adalah…", o: ["Darah keluar ≥1500 mL segera saat chest tube dipasang, atau >200 mL/jam selama 2–4 jam", "Darah keluar ≥500 mL saat chest tube dipasang", "Setiap hematothoraks yang terlihat di foto toraks", "Darah keluar ≥100 mL/jam selama 1 jam"], a: 0, p: "Torakotomi dipertimbangkan bila drainase awal ≥1500 mL, perdarahan berlanjut >200 mL/jam selama 2–4 jam, atau pasien tetap butuh transfusi untuk mempertahankan hemodinamik." },
    { k: "Survey & trauma", q: "Yang membedakan tension pneumothorax dari pneumothorax tertutup biasa adalah…", o: ["Mekanisme katup satu arah: udara terus terkumpul, mendorong mediastinum, menekan aliran balik vena sehingga timbul syok obstruktif", "Tension pneumothorax selalu disertai luka terbuka di dinding dada", "Pneumothorax biasa selalu bilateral", "Pneumothorax biasa wajib didekompresi jarum segera"], a: 0, p: "Pneumothorax tertutup biasa: udara di pleura tanpa peningkatan tekanan progresif, hemodinamik stabil, ditangani chest tube terencana. Tension: tekanan terus naik → mediastinum terdorong, vena leher distensi, hipotensi → harus segera dekompresi." },
    { k: "Survey & trauma", q: "Anamnesis singkat pada secondary survey menggunakan akronim…", o: ["AMPLE", "AVPU", "SOAP", "OPQRST"], a: 0, p: "AMPLE: Allergies, Medications, Past illness/Pregnancy, Last meal, Events/Environment related to injury." },
    { k: "Survey & trauma", q: "Pada akronim AMPLE, huruf L berarti…", o: ["Last meal — makan/minum terakhir", "Location — lokasi nyeri", "Length — lamanya kejadian", "Lesion — luka lain yang ditemukan"], a: 0, p: "Last meal penting untuk menilai risiko aspirasi saat induksi/intubasi. P = Past illness/Pregnancy, E = Events/Environment." },
    { k: "Survey & trauma", q: "Pemeriksaan B1–B6 secara berurutan adalah…", o: ["Breath – Blood – Brain – Bladder – Bowel – Bone", "Breath – Brain – Blood – Bowel – Bladder – Bone", "Blood – Breath – Brain – Bone – Bowel – Bladder", "Brain – Breath – Blood – Bladder – Bone – Bowel"], a: 0, p: "B1 Breath (jalan napas & pernapasan), B2 Blood (sirkulasi), B3 Brain (neurologis), B4 Bladder (urologi), B5 Bowel (abdomen/GI), B6 Bone (muskuloskeletal & integumen)." },
    { k: "Survey & trauma", q: "Pada pemeriksaan B4 (Bladder), yang dinilai adalah…", o: ["Produksi & warna urin, distensi kandung kemih, dan darah di meatus uretra", "Bising usus dan nyeri tekan abdomen", "Kekuatan otot dan deformitas ekstremitas", "Akral, CRT, dan tekanan darah"], a: 0, p: "B4 menilai produksi urin (penanda perfusi), hematuria, distensi buli, serta darah di meatus uretra/hematom perineum yang merupakan kontraindikasi kateter uretra sebelum evaluasi." },
    { k: "Survey & trauma", q: "Saat secondary survey, tiba-tiba TD pasien turun dan kesadaran menurun. Tindakan yang tepat adalah…", o: ["Hentikan secondary survey dan ulangi primary survey mulai dari ABCDE", "Selesaikan secondary survey dulu baru evaluasi ulang", "Kirim CT scan kepala segera", "Beri vasopresor lalu lanjutkan secondary survey"], a: 0, p: "Setiap perburukan kondisi = kembali ke primary survey (re-evaluasi ABCDE) untuk mencari dan menangani penyebab yang mengancam nyawa." },
    { k: "Survey & trauma", q: "Trias Beck (hipotensi, distensi vena leher, bunyi jantung menjauh) merupakan tanda…", o: ["Tamponade jantung", "Tension pneumothorax", "Hematothoraks masif", "Kontusio miokard"], a: 0, p: "Trias Beck khas tamponade jantung. Bedakan dengan tension pneumothorax yang juga hipotensi + vena leher distensi, tetapi disertai hipersonor, suara napas hilang, dan deviasi trakea." },
    { k: "Survey & trauma", q: "Penanganan tamponade jantung pada pasien trauma yang tidak stabil adalah…", o: ["Resusitasi cairan dan perikardiosentesis subxiphoid (sebaiknya dipandu USG) sebagai tindakan sementara, dilanjutkan torakotomi/perikardiotomi oleh bedah", "Dekompresi jarum di ICS 2 linea midklavikula", "Pemasangan chest tube di ICS 5", "Pemberian diuretik untuk mengurangi cairan perikard"], a: 0, p: "Tamponade butuh evakuasi darah dari kantung perikard. Perikardiosentesis hanya penyelamatan sementara; terapi definitif adalah operasi (perikardiotomi/torakotomi)." },
    { k: "Gagal napas & BGA", q: "Hasil BGA: pH 7,25 · PaCO₂ 60 mmHg · HCO₃⁻ 26 mEq/L. Interpretasinya…", o: ["Asidosis respiratorik akut", "Asidosis metabolik terkompensasi", "Alkalosis respiratorik", "Asidosis campuran metabolik dan respiratorik"], a: 0, p: "pH rendah (asidosis) dengan PaCO₂ tinggi searah = respiratorik. HCO₃⁻ hampir normal (naik ±1 per 10 mmHg PaCO₂) → akut, belum terkompensasi ginjal." },
    { k: "Gagal napas & BGA", q: "Hasil BGA: pH 7,28 · PaCO₂ 28 mmHg · HCO₃⁻ 13 mEq/L. Interpretasinya…", o: ["Asidosis metabolik dengan kompensasi respiratorik", "Asidosis respiratorik dengan kompensasi metabolik", "Alkalosis respiratorik", "Alkalosis metabolik"], a: 0, p: "pH rendah + HCO₃⁻ rendah = asidosis metabolik. PaCO₂ turun sebagai kompensasi. Rumus Winter: 1,5 × 13 + 8 = 27,5 ± 2 → PaCO₂ 28 sesuai kompensasi yang diharapkan." },
    { k: "Gagal napas & BGA", q: "Hasil BGA: pH 7,52 · PaCO₂ 28 mmHg · HCO₃⁻ 23 mEq/L. Interpretasinya…", o: ["Alkalosis respiratorik", "Alkalosis metabolik", "Asidosis metabolik terkompensasi", "Normal"], a: 0, p: "pH tinggi (alkalosis) dengan PaCO₂ rendah = respiratorik (hiperventilasi). HCO₃⁻ masih normal → akut." },
    { k: "Gagal napas & BGA", q: "Pasien dengan FiO₂ 50% memiliki PaO₂ 80 mmHg. Rasio P/F dan interpretasinya…", o: ["160 — gangguan oksigenasi sedang (100–200)", "40 — gangguan oksigenasi berat", "400 — oksigenasi normal", "1,6 — gangguan oksigenasi ringan"], a: 0, p: "P/F = PaO₂ ÷ FiO₂ (desimal) = 80 ÷ 0,5 = 160. Normal >400; 200–300 ringan, 100–200 sedang, <100 berat (kriteria Berlin ARDS, dengan PEEP ≥5)." },
    { k: "Henti jantung & RJP", q: "Ritme henti jantung yang harus didefibrilasi adalah…", o: ["VF dan VT tanpa nadi", "Asistol dan PEA", "Semua ritme henti jantung", "Asistol saja"], a: 0, p: "Shockable: VF & pulseless VT → defibrilasi segera. Non-shockable: asistol & PEA → RJP + adrenalin, cari dan atasi penyebab (5H 5T), tanpa defibrilasi." },
    { k: "Henti jantung & RJP", q: "Pada henti jantung dengan asistol/PEA, adrenalin diberikan…", o: ["Sesegera mungkin setelah akses IV/IO tersedia, 1 mg tiap 3–5 menit", "Setelah defibrilasi ketiga", "Hanya bila RJP sudah berjalan 20 menit", "Tidak diberikan pada asistol"], a: 0, p: "Ritme non-shockable: adrenalin 1 mg IV/IO secepatnya, diulang tiap 3–5 menit, RJP berkualitas tanpa defibrilasi." },
    { k: "Henti jantung & RJP", q: "Pada VF/VT tanpa nadi, kapan adrenalin pertama diberikan (algoritma AHA)?", o: ["Setelah kejut defibrilasi kedua", "Sebelum kejut pertama", "Setelah kejut kelima", "Tidak diberikan pada ritme shockable"], a: 0, p: "Algoritma AHA: kejut 1 → RJP 2 menit → kejut 2 → adrenalin 1 mg (ulang tiap 3–5 menit) → kejut 3 → amiodaron. (ERC memberikan adrenalin & amiodaron setelah kejut ketiga.)" },
    { k: "Henti jantung & RJP", q: "Dosis amiodaron pada VF/VT tanpa nadi yang refrakter adalah…", o: ["300 mg IV/IO bolus pertama, dosis kedua 150 mg", "150 mg bolus pertama, lalu 300 mg", "1 mg tiap 3–5 menit", "5 mg/kg tiap 5 menit sampai 5 kali"], a: 0, p: "Amiodaron diberikan pada ritme shockable yang menetap setelah kejut ketiga (AHA): 300 mg bolus, dosis berikutnya 150 mg. Tidak diberikan pada asistol/PEA." },
    { k: "Henti jantung & RJP", q: "Dosis adrenalin pada henti jantung dewasa adalah…", o: ["1 mg IV/IO tiap 3–5 menit", "0,5 mg IM sekali", "1 mg IV tiap 10 menit", "0,01 mg/kg IV sekali saja"], a: 0, p: "Adrenalin 1 mg (1 ampul 1:1000 diencerkan, atau 10 mL 1:10.000) IV/IO, diulang tiap 3–5 menit selama RJP. Dosis 0,5 mg IM adalah dosis anafilaksis, bukan henti jantung." }
  ]
};
