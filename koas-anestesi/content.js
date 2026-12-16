// =====================================================================
// KONTEN REFERENSI — Koas Anestesi RSUD H. Moh. Ruslan
// Semua isi WAJIB diverifikasi oleh dokter pembimbing sebelum dirilis.
// Edit langsung di file ini; struktur sederhana (judul + isi HTML).
// =====================================================================

const DPK_LIST = [
  "dr. Hj. Sherliyanah, SpAn-TI",
  "dr. Hj. Khairunnisai T., SpAn-TI, Subsp.N.An(K)",
  "dr. I Komang Agus Tri Wismantara, SpAn-TI",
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
// Bank sebelum v1.38 (207 soal) — dipakai untuk kuis, battle & boss bertanggal sebelum 12 Des 2026 agar tetap konsisten
const SOAL_DASAR_N = SOAL.length;
// ---------------- SOAL TAMBAHAN v1.38 (disusun dari materi kuliah dr. Herry) ----------------
SOAL.push(
  // ===== Intoksikasi & Trauma Suhu (tambahan v1.38) =====
  { k: "Intoksikasi & trauma suhu", q: "Langkah pertama pada pasien keracunan yang datang dengan kesadaran menurun adalah…", o: ["Mencari nama zat dan kemasannya", "Resusitasi ABCDE dan cek gula darah", "Memberi arang aktif", "Bilas lambung"], a: 1, p: "Pasien dulu, racun belakangan: ABCDE lalu cek gula darah (hipoglikemia sering menyerupai atau menyertai keracunan)." },
  { k: "Intoksikasi & trauma suhu", q: "Pemeriksaan yang dipakai untuk mencurigai keracunan metanol atau etilen glikol adalah…", o: ["Osmolal gap", "Kolinesterase", "20WBCT", "Kadar COHb"], a: 0, p: "Osmolal gap (bersama asidosis anion gap tinggi) mengarah ke metanol/etilen glikol." },
  { k: "Intoksikasi & trauma suhu", q: "Gambaran EKG yang mengarah ke keracunan antidepresan trisiklik adalah…", o: ["Gelombang J (Osborn)", "QRS lebar", "Gelombang T tinggi runcing", "Elevasi ST inferior"], a: 1, p: "QRS lebar khas antidepresan trisiklik; bila QRS > 100 ms atau ada aritmia beri natrium bikarbonat." },
  { k: "Intoksikasi & trauma suhu", q: "Pengguna sabu datang dengan takikardia, hipertensi, midriasis, agitasi, dan kulit basah berkeringat. Toksidromnya adalah…", o: ["Antikolinergik", "Kolinergik", "Simpatomimetik", "Opioid"], a: 2, p: "Simpatomimetik mirip antikolinergik, tetapi kulitnya basah berkeringat. Antikolinergik: kulit kering-merah." },
  { k: "Intoksikasi & trauma suhu", q: "Tindakan yang sudah DITINGGALKAN pada pasien keracunan adalah…", o: ["Mencuci kulit dengan air mengalir dan sabun pada paparan pestisida", "Irigasi mata dengan NaCl 0,9% minimal 15–20 menit", "Memancing muntah dengan air garam atau jari", "Arang aktif < 1 jam bila jalan napas aman"], a: 2, p: "Memancing muntah (dan memberi susu/air kelapa sebagai 'penetral') sudah ditinggalkan karena risiko aspirasi." },
  { k: "Intoksikasi & trauma suhu", q: "Penyebab kematian utama pada keracunan organofosfat adalah…", o: ["Gagal hati", "Gagal napas akibat 'killer B's' (bronkorea, bronkospasme, bradikardia)", "Perdarahan saluran cerna", "Gagal ginjal akut"], a: 1, p: "Kematian OP terutama karena gagal napas: bronkorea, bronkospasme, bradikardia, ditambah kelemahan otot napas." },
  { k: "Intoksikasi & trauma suhu", q: "Pelumpuh otot yang sebaiknya DIHINDARI saat intubasi pasien keracunan organofosfat adalah…", o: ["Rokuronium", "Atrakurium", "Suksinilkolin", "Vekuronium"], a: 2, p: "Suksinilkolin dimetabolisme kolinesterase yang terhambat OP sehingga efeknya memanjang." },
  { k: "Intoksikasi & trauma suhu", q: "Setelah target atropinisasi tercapai pada keracunan organofosfat, atropin dilanjutkan dengan…", o: ["Dihentikan total", "Infus 10–20% dosis total loading per jam", "Bolus 1 mg tiap 6 jam", "Diganti nalokson"], a: 1, p: "Pemeliharaan: infus 10–20% dosis loading per jam sambil mengawasi toksisitas atropin (delirium, hipertermia, ileus)." },
  { k: "Intoksikasi & trauma suhu", q: "Pasien intoksikasi opioid yang membaik setelah nalokson perlu diobservasi minimal 4–6 jam karena…", o: ["Nalokson bersifat nefrotoksik", "Kerja nalokson (30–90 menit) lebih pendek dari banyak opioid", "Nalokson memicu hipoglikemia", "Opioid menyebabkan sindrom intermediet"], a: 1, p: "Durasi nalokson pendek sehingga pasien bisa koma dan depresi napas lagi; kadang perlu infus nalokson." },
  { k: "Intoksikasi & trauma suhu", q: "Pada keracunan paracetamol, fase 0–24 jam pertama biasanya…", o: ["Ikterus dan ensefalopati", "Asimptomatik atau hanya mual-muntah", "Nyeri kuadran kanan atas hebat", "Koagulopati berat"], a: 1, p: "Fase I tampak ringan (asimptomatik/mual) — jangan tertipu; puncak gagal hati baru 72–96 jam." },
  { k: "Intoksikasi & trauma suhu", q: "Langkah pertama regimen NAC IV 21 jam untuk keracunan paracetamol adalah…", o: ["150 mg/kg dalam 1 jam", "50 mg/kg dalam 4 jam", "100 mg/kg dalam 16 jam", "70 mg/kg per oral tiap 4 jam"], a: 0, p: "Regimen 21 jam: 150 mg/kg (1 jam) → 50 mg/kg (4 jam) → 100 mg/kg (16 jam)." },
  { k: "Intoksikasi & trauma suhu", q: "Selain fomepizol/etanol dan hemodialisis, keracunan metanol diberi tambahan…", o: ["Vitamin K", "Asam folat", "Tiamin dosis tinggi", "Kalsium glukonat"], a: 1, p: "Asam folat mempercepat eliminasi asam format, metabolit toksik metanol." },
  { k: "Intoksikasi & trauma suhu", q: "Gigitan ular welang/weling (Bungarus) terutama menimbulkan gambaran…", o: ["Bengkak progresif dan perdarahan", "Ptosis, oftalmoplegia, disfagia, sampai gagal napas", "Nekrosis lokal dan sindrom kompartemen", "Hemolisis dan gagal ginjal"], a: 1, p: "Bungarus dan kobra bersifat neurotoksik; hemotoksik: ular tanah (Calloselasma) dan ular hijau (Trimeresurus)." },
  { k: "Intoksikasi & trauma suhu", q: "Indikasi pemberian SABU pada gigitan ular adalah…", o: ["Semua gigitan ular tanpa kecuali", "Tanda neurotoksik, koagulopati/perdarahan, atau bengkak > ½ ekstremitas", "Hanya bila ular berhasil ditangkap", "Nyeri lokal di bekas gigitan"], a: 1, p: "SABU diberikan bila ada tanda envenomasi bermakna: neurotoksik, 20WBCT abnormal/perdarahan, bengkak > ½ ekstremitas." },
  { k: "Intoksikasi & trauma suhu", q: "Gambaran EKG yang khas pada hipotermia adalah…", o: ["Gelombang J (Osborn)", "Gelombang delta", "Pola S1Q3T3", "QRS lebar dengan R' di aVR"], a: 0, p: "Hipotermia: bradikardia, gelombang J (Osborn), dan risiko AF/VF." },
  { k: "Intoksikasi & trauma suhu", q: "Metode penghangatan yang sesuai untuk hipotermia derajat I (32–35 °C, sadar, menggigil) adalah…", o: ["ECMO", "Bilas rongga tubuh dengan cairan hangat", "Pasif eksternal: lepas pakaian basah, selimut, ruangan hangat", "Tidak perlu dihangatkan"], a: 2, p: "HT I cukup penghangatan pasif eksternal; aktif eksternal untuk HT II, aktif internal HT II–III, ekstrakorporeal HT III–IV." },
  { k: "Intoksikasi & trauma suhu", q: "Fenomena 'afterdrop' pada penghangatan pasien hipotermia berarti…", o: ["Tekanan darah turun saat pasien dihangatkan", "Suhu inti turun lagi saat ekstremitas dihangatkan", "Kesadaran menurun setelah menggigil berhenti", "Kadar gula turun setelah infus hangat"], a: 1, p: "Darah dingin dari perifer kembali ke sentral sehingga suhu inti turun lagi; tangani dengan lembut." },
  { k: "Intoksikasi & trauma suhu", q: "Pada henti jantung dengan suhu inti 30–35 °C, interval adrenalin adalah…", o: ["Tiap 3–5 menit seperti biasa", "Digandakan menjadi tiap 6–10 menit", "Adrenalin tidak boleh diberikan", "Tiap 1 menit"], a: 1, p: "30–35 °C: interval adrenalin digandakan; < 30 °C: adrenalin ditunda dan defibrilasi maksimal 3 kali." },
  { k: "Intoksikasi & trauma suhu", q: "Metode pendinginan TERBAIK pada heat stroke adalah…", o: ["Paracetamol IV", "Rendam air dingin (cold water immersion)", "Kompres hangat", "Segera transport tanpa pendinginan"], a: 1, p: "Cool first, transport second. Rendam air dingin paling efektif; antipiretik tidak efektif." },
  { k: "Intoksikasi & trauma suhu", q: "Yang membedakan heat stroke dari heat exhaustion adalah…", o: ["Kulit berkeringat", "Gangguan SSP (bingung, kejang, koma) dengan suhu inti > 40 °C", "Rasa haus", "Nadi cepat"], a: 1, p: "Heat exhaustion: suhu < 40 °C, SSP normal. Heat stroke: > 40 °C dengan gangguan SSP — gawat darurat." },
  { k: "Intoksikasi & trauma suhu", q: "Tanda PALING DINI hipertermia maligna di kamar operasi adalah…", o: ["Suhu naik cepat", "EtCO₂ naik tanpa sebab walau ventilasi ditambah", "Urin gelap", "Bradikardia"], a: 1, p: "Kenaikan EtCO₂ yang tidak bisa dijelaskan adalah tanda paling awal; kenaikan suhu justru tanda lambat." },
  { k: "Intoksikasi & trauma suhu", q: "Dosis dantrolen pada hipertermia maligna adalah…", o: ["0,5 mg/kg IV sekali", "2,5 mg/kg IV, diulang sampai gejala terkendali", "10 mg/kg per oral", "1 mg/kg IM"], a: 1, p: "Dantrolen 2,5 mg/kg IV, ulangi sampai terkendali; hentikan agen pemicu, O₂ 100%, dinginkan aktif." },
  { k: "Intoksikasi & trauma suhu", q: "Luka bakar yang tampak putih/coklat seperti kulit, kering, keras, dan tidak nyeri adalah derajat…", o: ["I", "II superfisial", "II dalam", "III (full thickness)"], a: 3, p: "Derajat III merusak seluruh dermis termasuk ujung saraf sehingga tidak nyeri; perlu eksisi dan graft." },
  { k: "Intoksikasi & trauma suhu", q: "Menurut rule of nines anak, kepala dan leher bernilai…", o: ["9%", "13,5%", "18%", "27%"], a: 2, p: "Kepala anak 18% (dewasa 9%), sedangkan tiap tungkai anak 13,5% (dewasa 18%)." },
  { k: "Intoksikasi & trauma suhu", q: "Pendinginan luka bakar yang dianjurkan adalah…", o: ["Es batu langsung di luka", "Air mengalir suhu ruang selama 20 menit (dalam 3 jam pertama)", "Odol atau mentega", "Tidak perlu didinginkan"], a: 1, p: "Air mengalir suhu ruang 20 menit dalam 3 jam pertama; hindari es dan cegah hipotermia." },
  { k: "Intoksikasi & trauma suhu", q: "Target produksi urin pada resusitasi luka bakar dewasa (termal) adalah…", o: ["0,5 mL/kg/jam", "2 mL/kg/jam", "0,1 mL/kg/jam", "5 mL/kg/jam"], a: 0, p: "Dewasa 0,5 mL/kg/jam; anak < 30 kg 1 mL/kg/jam; luka bakar listrik 1–1,5 mL/kg/jam. Formula hanya titik awal." },
  { k: "Intoksikasi & trauma suhu", q: "Korban kebakaran rumah dengan luka bakar wajah, bulu hidung terbakar, dan suara serak sebaiknya…", o: ["Diobservasi, intubasi bila sudah stridor", "Intubasi dini sebelum edema jalan napas memburuk", "Cukup nebulisasi", "Diberi kortikosteroid lalu dipulangkan"], a: 1, p: "Edema jalan napas memburuk dalam jam-jam pertama; intubasi makin sulit bila ditunda." },
  { k: "Intoksikasi & trauma suhu", q: "Korban kebakaran ruang tertutup dengan asidosis laktat berat dan syok yang tidak membaik dicurigai keracunan sianida. Antidotnya adalah…", o: ["Hidroksokobalamin 5 g IV", "Atropin", "Flumazenil", "Nalokson"], a: 0, p: "Sianida dari pembakaran plastik/busa; antidot hidroksokobalamin 5 g IV." },
  { k: "Intoksikasi & trauma suhu", q: "Oksigen 100% via NRM/ETT pada keracunan CO memperpendek waktu paruh COHb dari ± 5 jam menjadi sekitar…", o: ["4 jam", "1 jam", "10 menit", "12 jam"], a: 1, p: "O₂ 100% menurunkan waktu paruh CO dari sekitar 5 jam menjadi sekitar 1 jam." },
  { k: "Intoksikasi & trauma suhu", q: "Pada pasien luka bakar, rokuronium sering diperlukan dalam dosis lebih besar karena…", o: ["Hiperkalemia", "Resistensi terhadap pelumpuh non-depolarisasi", "Hipotermia", "Gagal ginjal"], a: 1, p: "Luka bakar menimbulkan resistensi pelumpuh otot non-depolarisasi; suksinilkolin justru kontraindikasi setelah 24–48 jam." },
  // ===== Koma, Cedera Otak & Mati Batang Otak (tambahan v1.38) =====
  { k: "Koma & cedera otak", q: "Gangguan isi kesadaran yang akut dan berfluktuasi (bisa hiperaktif atau hipoaktif) disebut…", o: ["Somnolen", "Delirium", "Apatis", "Sopor"], a: 1, p: "Delirium adalah gangguan isi kesadaran, bukan penurunan derajat kesadaran." },
  { k: "Koma & cedera otak", q: "Pasien mengantuk tetapi bangun bila dipanggil (rangsang suara) disebut…", o: ["Compos mentis", "Apatis", "Somnolen", "Koma"], a: 2, p: "Somnolen: mengantuk, bangun dengan rangsang suara. Sopor: bangun hanya dengan nyeri kuat." },
  { k: "Koma & cedera otak", q: "Respons motorik fleksi abnormal (dekortikasi) pada GCS bernilai…", o: ["M2", "M3", "M4", "M5"], a: 1, p: "M6 ikut perintah, M5 melokalisasi, M4 menarik (fleksi normal), M3 fleksi abnormal, M2 ekstensi, M1 tidak ada." },
  { k: "Koma & cedera otak", q: "Komponen GCS yang paling kuat memprediksi luaran adalah…", o: ["Eye", "Verbal", "Motorik terbaik", "Total skor saja"], a: 2, p: "Ambil respons motorik terbaik; motorik paling kuat memprediksi luaran." },
  { k: "Koma & cedera otak", q: "Petunjuk yang mengarahkan koma ke penyebab metabolik/toksik (bukan struktural) adalah…", o: ["Pupil anisokor", "Hemiparesis", "Refleks pupil tetap ada dan simetris", "Postur deserebrasi unilateral"], a: 2, p: "Metabolik/toksik: refleks pupil umumnya tetap ada dan simetris. Defisit fokal atau pupil asimetris → curiga struktural, CT segera." },
  { k: "Koma & cedera otak", q: "Pasien koma dengan malnutrisi atau alkoholik dan hipoglikemia sebaiknya diberi…", o: ["Dekstrosa 40% saja", "Tiamin 100 mg IV dulu, lalu dekstrosa", "Insulin", "Nalokson dulu"], a: 1, p: "Tiamin diberikan sebelum dekstrosa pada malnutrisi/alkoholik untuk mencegah ensefalopati Wernicke." },
  { k: "Koma & cedera otak", q: "Pupil kecil, reaktif, dan simetris pada pasien koma paling mengarah ke…", o: ["Herniasi unkal", "Lesi mesensefalon", "Penyebab metabolik/toksik", "Kompresi N. III"], a: 2, p: "Pupil kecil reaktif simetris → metabolik/toksik; mid-position tidak bereaksi → mesensefalon; pinpoint → pons atau opioid/OP." },
  { k: "Koma & cedera otak", q: "Pola napas Cheyne-Stokes menandakan gangguan di…", o: ["Medula oblongata", "Hemisfer bilateral/diensefalon atau metabolik", "Pons bawah", "Medula spinalis servikal"], a: 1, p: "Cheyne-Stokes: hemisfer bilateral/diensefalon atau metabolik. Apneustik/ataksik (Biot): pons bawah/medula, menjelang henti napas." },
  { k: "Koma & cedera otak", q: "Dibanding dekortikasi, postur deserebrasi (lengan ekstensi, pronasi) menunjukkan…", o: ["Lesi lebih tinggi dan prognosis lebih baik", "Lesi di mesensefalon–pons dengan prognosis lebih buruk", "Penyebab metabolik", "Kejang fokal"], a: 1, p: "Deserebrasi: lesi mesensefalon–pons, prognosis lebih buruk. Dekortikasi: lesi di atas nukleus merah." },
  { k: "Koma & cedera otak", q: "Pemeriksaan refleks okulosefalik (doll's eye) TIDAK boleh dilakukan bila…", o: ["Pasien terintubasi", "Cedera servikal belum disingkirkan", "Pupil anisokor", "Pasien hipotermia"], a: 1, p: "Memutar kepala dengan cepat berbahaya bila cedera tulang leher belum disingkirkan." },
  { k: "Koma & cedera otak", q: "Tindakan sementara saat ada tanda herniasi otak sambil menunggu CT dan bedah saraf adalah…", o: ["Kepala datar, cairan hipotonis", "Kepala 30°, osmoterapi, hiperventilasi singkat (PaCO₂ 30–35)", "Steroid dosis tinggi", "Hiperventilasi PaCO₂ ≤ 25 jangka panjang"], a: 1, p: "Kepala 30°, manitol/NaCl 3%, hiperventilasi singkat PaCO₂ 30–35, lalu segera CT dan konsul bedah saraf." },
  { k: "Koma & cedera otak", q: "Berbeda dengan cedera otak primer, cedera otak sekunder…", o: ["Terjadi saat benturan dan tidak bisa dibalik", "Berlangsung menit–hari setelah trauma dan BISA dicegah", "Hanya dicegah dengan helm", "Tidak dipengaruhi hipoksia"], a: 1, p: "Cedera sekunder (eksitotoksisitas, inflamasi, edema, iskemia) bisa dicegah dan diobati — inti kerja IGD, anestesi, dan ICU." },
  { k: "Koma & cedera otak", q: "Menurut Canadian CT Head Rule, temuan risiko tinggi pada cedera kepala ringan adalah…", o: ["Nyeri kepala ringan", "Muntah ≥ 2 kali", "Usia 30 tahun", "Luka lecet di dahi"], a: 1, p: "Risiko tinggi: GCS < 15 dua jam pasca-cedera, curiga fraktur terbuka/depresi, tanda fraktur basis, muntah ≥ 2 kali, usia ≥ 65 tahun." },
  { k: "Koma & cedera otak", q: "Hemotimpanum, raccoon eyes, Battle sign, dan rinore LCS merupakan tanda…", o: ["Fraktur basis kranii", "Epidural hematom", "Perdarahan subaraknoid", "Diffuse axonal injury"], a: 0, p: "Tanda fraktur basis termasuk kriteria risiko tinggi CT; hindari intubasi nasal bila curiga fraktur basis." },
  { k: "Koma & cedera otak", q: "Gambaran CT hiperdens berbentuk bulan sabit yang bisa melewati sutura, akibat robekan bridging vein, adalah…", o: ["EDH", "SDH", "IVH", "Kontusio"], a: 1, p: "SDH: bulan sabit, bisa melewati sutura, prognosis lebih buruk. EDH: bikonveks, tidak melewati sutura." },
  { k: "Koma & cedera otak", q: "Epidural hematom menjadi indikasi operasi (tanpa melihat GCS) bila volumenya…", o: ["> 10 cc", "> 30 cc", "> 50 cc", "> 100 cc"], a: 1, p: "EDH > 30 cc, tebal > 1,5 cm, atau midline shift > 0,5 cm → operasi tanpa melihat GCS." },
  { k: "Koma & cedera otak", q: "Rumus perkiraan volume hematom intrakranial dari CT adalah…", o: ["A × B × C", "A × B × C / 2", "(A + B + C) / 3", "A × B / C"], a: 1, p: "ABC/2: A dan B diameter terbesar di potongan aksial, C = jumlah irisan × tebal irisan (cm)." },
  { k: "Koma & cedera otak", q: "Menurut doktrin Monro-Kellie, isi rongga kepala terdiri dari…", o: ["Otak ± 80%, darah ± 10%, LCS ± 10%", "Otak 50%, darah 25%, LCS 25%", "Otak 90%, darah 5%, LCS 5%", "Otak 70%, darah 20%, LCS 10%"], a: 0, p: "Volume total tetap; bila ada massa, darah vena dan LCS dikompensasi keluar sampai kompensasi habis dan TIK naik tajam." },
  { k: "Koma & cedera otak", q: "Target CPP pada cedera otak berat menurut BTF edisi 4 adalah…", o: ["40–50 mmHg", "60–70 mmHg", "90–100 mmHg", "> 110 mmHg"], a: 1, p: "Target CPP 60–70 mmHg; hindari CPP > 70 dengan cairan/vasopresor agresif karena risiko ARDS." },
  { k: "Koma & cedera otak", q: "Hiperventilasi profilaksis jangka panjang (PaCO₂ ≤ 25) pada cedera otak berat…", o: ["Dianjurkan untuk semua pasien", "TIDAK direkomendasikan; hanya sementara saat herniasi", "Wajib selama 48 jam pertama", "Dipakai untuk menaikkan aliran darah otak"], a: 1, p: "PaCO₂ rendah menurunkan TIK tetapi juga aliran darah otak → risiko iskemia. Hanya sementara saat herniasi." },
  { k: "Koma & cedera otak", q: "Cairan resusitasi yang dipilih pada cedera otak berat adalah…", o: ["Dekstrosa 5%", "NaCl 0,9%, hindari cairan hipotonis dan glukosa", "Ringer dekstrosa", "NaCl 0,45%"], a: 1, p: "Cairan hipotonis dan glukosa memperberat edema otak; gunakan NaCl 0,9%." },
  { k: "Koma & cedera otak", q: "Asam traneksamat pada cedera kepala ringan–sedang (CRASH-3) diberikan…", o: ["≤ 3 jam setelah cedera", "Kapan saja dalam 24 jam", "Hanya setelah operasi", "Tidak pernah dianjurkan"], a: 0, p: "CRASH-3: asam traneksamat ≤ 3 jam pada cedera kepala ringan–sedang." },
  { k: "Koma & cedera otak", q: "Target gula darah sebagai neuroprotektif dasar pada cedera otak adalah…", o: ["< 70 mg/dL", "80–180 mg/dL", "200–250 mg/dL", "Tidak perlu dikontrol"], a: 1, p: "Gula darah 80–180 mg/dL dan normotermia, bersama kepala 30°, analgesia-sedasi, dan osmoterapi bila TIK naik." },
  { k: "Koma & cedera otak", q: "Osmoterapi dengan manitol dihentikan bila osmolalitas serum melebihi…", o: ["280 mOsm/kg", "300 mOsm/kg", "320 mOsm/kg", "360 mOsm/kg"], a: 2, p: "Manitol stop bila osmolalitas > 320; NaCl 3% stop bila Na > 160." },
  { k: "Koma & cedera otak", q: "Metode pemantauan TIK yang menjadi baku emas sekaligus bisa drainase LCS adalah…", o: ["ONSD dengan USG", "Kateter intraventrikel (EVD)", "Monitor subdural", "Pupilometri"], a: 1, p: "EVD adalah baku emas dan bisa sekaligus drainase LCS." },
  { k: "Koma & cedera otak", q: "Diameter selubung saraf optik (ONSD) yang menandakan TIK > 20 mmHg adalah sekitar…", o: ["2–3 mm", "3,5–4,5 mm", "5,0–5,9 mm", "> 9 mm"], a: 2, p: "ONSD diukur 3 mm di belakang bola mata; nilai batas 5,0–5,9 mm menandakan TIK > 20 mmHg." },
  { k: "Koma & cedera otak", q: "Saat intubasi pasien cedera otak dengan curiga cedera servikal, tindakan yang benar adalah…", o: ["Intubasi nasal buta", "RSI dengan stabilisasi in-line manual, kolar depan dibuka sementara", "Ekstensi leher maksimal", "Tunda intubasi sampai CT servikal"], a: 1, p: "RSI + MILS, preoksigenasi, induksi stabil hemodinamik; hindari intubasi nasal bila curiga fraktur basis." },
  { k: "Koma & cedera otak", q: "Pada anestesi untuk kraniotomi, gas yang sebaiknya DIHINDARI adalah…", o: ["Oksigen", "N₂O", "Sevofluran < 1 MAC", "Udara"], a: 1, p: "TIVA propofol atau volatil < 1 MAC; hindari N₂O. Pertahankan normokapnia dan CPP." },
  { k: "Koma & cedera otak", q: "Yang membedakan vegetative state dari koma adalah…", o: ["Pada vegetative state ada siklus tidur-bangun (mata terbuka)", "Pada vegetative state refleks batang otak hilang", "Koma selalu ireversibel", "Vegetative state tidak bernapas spontan"], a: 0, p: "Vegetative state: siklus tidur-bangun ada, napas spontan ada, refleks batang otak ada, tetapi tanpa kesadaran." },
  { k: "Koma & cedera otak", q: "Prasyarat suhu inti sebelum pemeriksaan mati batang otak menurut panduan AAN 2023 adalah…", o: ["≥ 32 °C", "≥ 34 °C", "≥ 36 °C", "Tidak ada syarat suhu"], a: 2, p: "Hipotermia harus disingkirkan; AAN 2023 mensyaratkan ≥ 36 °C (Lazar 2001: > 32,2 °C)." },
  { k: "Koma & cedera otak", q: "Refleks batang otak yang diperiksa dengan memasukkan 50 mL air es ke telinga adalah…", o: ["Refleks kornea", "Okulovestibular (kalori)", "Refleks gag", "Refleks pupil"], a: 1, p: "Uji kalori: kepala 30°, 50 mL air es; pada MBO tidak ada deviasi mata dalam 1 menit." },
  { k: "Koma & cedera otak", q: "Uji apnea pada pemeriksaan mati batang otak harus DIHENTIKAN bila…", o: ["PaCO₂ naik 10 mmHg", "TD sistolik < 90 mmHg, SpO₂ < 85% bertahan, atau aritmia", "Observasi sudah 5 menit", "Pasien berkeringat"], a: 1, p: "Bila terjadi, sambung ventilator lagi dan pertimbangkan uji konfirmasi (angiografi, EEG, perfusi)." },
  { k: "Koma & cedera otak", q: "Menurut Permenkes 37/2014, dokter yang menetapkan mati batang otak…", o: ["Boleh merangkap tim transplantasi", "Tidak boleh terlibat dalam tim transplantasi organ", "Cukup satu dokter jaga", "Harus dokter bedah saraf"], a: 1, p: "Penetapan kematian dan transplantasi dikerjakan tim berbeda; MBO tidak boleh dipakai untuk mempercepat donasi." },
  // ===== Triase (tambahan v1.38) =====
  { k: "Triase", q: "Regulasi yang mendefinisikan triase dan mewajibkan sistem triase di IGD adalah…", o: ["Permenkes No. 47 Tahun 2018", "Permenkes No. 37 Tahun 2014", "UU No. 36 Tahun 2009", "Kepmenkes No. 129 Tahun 2008"], a: 0, p: "Permenkes 47/2018 tentang Pelayanan Kegawatdaruratan; Permenkes 37/2014 tentang penentuan kematian." },
  { k: "Triase", q: "Kata 'triase' berasal dari bahasa Prancis 'trier' yang berarti…", o: ["Menolong", "Memilah", "Mengangkut", "Menghitung"], a: 1, p: "Trier = memilah; dipakai pertama kali oleh dokter militer Napoleon (Larrey)." },
  { k: "Triase", q: "Dalam kondisi IGD sehari-hari (sumber daya cukup), pasien henti jantung diberi…", o: ["Kategori hitam, tidak diresusitasi", "Prioritas tertinggi dengan resusitasi penuh", "Kategori kuning", "Menunggu sampai pasien lain selesai"], a: 1, p: "Kategori hitam (expectant) hanya berlaku pada korban massal ketika korban melebihi sumber daya." },
  { k: "Triase", q: "Kategori warna HIJAU pada triase berarti…", o: ["Mengancam nyawa, masih bisa diselamatkan", "Serius tetapi stabil", "Cedera ringan, bisa berjalan sendiri (walking wounded)", "Meninggal"], a: 2, p: "Hijau = prioritas 3, tidak mendesak: lecet, memar, sprain, fraktur jari." },
  { k: "Triase", q: "Contoh pasien yang masuk kategori MERAH adalah…", o: ["Fraktur jari", "Tension pneumotoraks", "Luka lecet lengan", "Fraktur tertutup tulang panjang dengan tanda vital stabil"], a: 1, p: "Merah: sumbatan jalan napas, syok, tension pneumotoraks, perdarahan aktif, penurunan kesadaran." },
  { k: "Triase", q: "Waktu tunggu maksimal pada ATS kategori 3 adalah…", o: ["0 menit", "10 menit", "30 menit", "120 menit"], a: 2, p: "ATS 1: 0, ATS 2: 10, ATS 3: 30, ATS 4: 60, ATS 5: 120 menit." },
  { k: "Triase", q: "Pasien datang hanya untuk kontrol luka kecil dengan keadaan stabil termasuk ATS kategori…", o: ["2", "3", "4", "5"], a: 3, p: "ATS 5 (tidak darurat, waktu tunggu maks. 120 menit): luka kecil, kontrol luka, keluhan kronik stabil." },
  { k: "Triase", q: "Pasien dengan nyeri dada curiga sindrom koroner akut termasuk ATS kategori…", o: ["1", "2", "4", "5"], a: 1, p: "ATS 2 (10 menit): nyeri dada curiga SKA, distres napas berat, stroke akut, nyeri hebat." },
  { k: "Triase", q: "Pada ESI, pasien yang membutuhkan tindakan penyelamatan nyawa SEGERA masuk…", o: ["ESI 1", "ESI 2", "ESI 3", "ESI 5"], a: 0, p: "ESI 1: butuh tindakan penyelamatan nyawa segera; ESI 2: risiko tinggi, bingung, atau nyeri berat ≥ 7/10." },
  { k: "Triase", q: "Pada ESI, pasien stabil yang membutuhkan dua atau lebih jenis sumber daya (misalnya lab dan radiologi) masuk…", o: ["ESI 2", "ESI 3", "ESI 4", "ESI 5"], a: 1, p: "≥ 2 sumber daya → ESI 3, satu → ESI 4, tidak ada → ESI 5." },
  { k: "Triase", q: "Calon ESI 3 dengan SpO₂ < 92% atau HR/RR sangat tinggi sebaiknya…", o: ["Tetap ESI 3", "Dipertimbangkan naik ke ESI 2", "Diturunkan ke ESI 4", "Dipulangkan"], a: 1, p: "Tanda vital di zona bahaya pada calon ESI 3 → pertimbangkan naik ke ESI 2." },
  { k: "Triase", q: "Bila saat triase ditemukan ancaman nyawa (misalnya sumbatan jalan napas), petugas sebaiknya…", o: ["Menyelesaikan triase pasien lain dulu", "Menangani segera — triase berhenti untuk pasien itu", "Mencatat dan menunggu dokter", "Memberi label hitam"], a: 1, p: "Ancaman nyawa ditangani segera; triase pasien tersebut dihentikan." },
  { k: "Triase", q: "Tindakan yang BOLEH dilakukan penolong selama triase START adalah…", o: ["Intubasi", "Pasang infus", "Buka jalan napas, tekan perdarahan, atur posisi", "RJP penuh"], a: 2, p: "START ≤ 60 detik per korban; tindakan hanya buka jalan napas, tekan perdarahan, posisikan." },
  { k: "Triase", q: "Pada START, korban yang tetap tidak bernapas setelah jalan napas dibuka diberi warna…", o: ["Merah", "Kuning", "Hijau", "Hitam"], a: 3, p: "Tetap tidak bernapas setelah jalan napas dibuka → hitam; bila langsung bernapas → merah." },
  { k: "Triase", q: "Korban dewasa RR 18, CRT < 2 detik, tetapi bingung dan tidak bisa ikut perintah diberi warna (START)…", o: ["Hijau", "Kuning", "Merah", "Hitam"], a: 2, p: "Mental (M pada RPM): tidak bisa ikut perintah sederhana → merah." },
  { k: "Triase", q: "Pada JumpSTART, bayi yang belum bisa berjalan…", o: ["Otomatis hijau", "Otomatis hitam", "Dinilai lengkap mengikuti alur JumpSTART", "Dilewati"], a: 2, p: "Bayi yang belum bisa berjalan tidak otomatis hijau, tetapi dinilai lengkap." },
  { k: "Triase", q: "Alasan JumpSTART memberi 5 napas bantu pada anak yang tidak bernapas tetapi nadi teraba adalah…", o: ["Anak lebih sering henti napas dulu sebelum henti jantung", "Anak punya cadangan oksigen lebih besar", "Agar sesuai jumlah jari tangan", "Anak tidak bisa diintubasi"], a: 0, p: "Pada anak, henti napas sering mendahului henti jantung sehingga napas bantu bisa menyelamatkan." },
  { k: "Triase", q: "Pada JumpSTART, penilaian mental yang diberi warna merah adalah…", o: ["AVPU 'A'", "AVPU 'V'", "AVPU 'P' tidak tepat atau 'U'", "Anak menangis"], a: 2, p: "JumpSTART memakai AVPU: P tidak tepat (tidak melokalisasi) atau U → merah." },
  { k: "Triase", q: "Langkah PERTAMA saat tiba di lokasi bencana adalah…", o: ["Memberi label warna", "Memastikan keselamatan penolong, lokasi, dan korban", "Memasang infus", "Menghubungi media"], a: 1, p: "Aman dulu: keselamatan penolong, lokasi, dan korban; kenali bahaya susulan." },
  { k: "Triase", q: "Cara cepat memilah korban hijau di lokasi bencana adalah…", o: ["Memeriksa tanda vital satu per satu", "Meminta yang bisa berjalan pindah ke titik kumpul", "Menunggu ambulans", "Memeriksa gula darah"], a: 1, p: "'Yang bisa berjalan, ke tenda/titik kumpul!' → otomatis hijau." },
  { k: "Triase", q: "Bahaya utama dari under-triase adalah…", o: ["Sumber daya habis untuk pasien tidak gawat", "Pasien gawat terlambat ditangani sehingga terjadi kematian yang bisa dicegah", "Biaya meningkat", "Antrean pasien hijau memanjang"], a: 1, p: "Under-triase: pasien gawat diberi kategori terlalu rendah. Over-triase menghabiskan sumber daya." },
  { k: "Triase", q: "Over-triase masih dapat diterima hingga sekitar…", o: ["< 5%", "25–35%", "60–70%", "Tidak boleh sama sekali"], a: 1, p: "Target under-triase < 5%; over-triase masih dapat diterima hingga ± 25–35%." },
  { k: "Triase", q: "Triase ulang (re-triase) perlu dilakukan…", o: ["Hanya sekali di lokasi kejadian", "Setiap kali kondisi berubah, setelah tindakan, dan saat pasien menunggu lama", "Hanya bila keluarga meminta", "Hanya untuk pasien hijau"], a: 1, p: "Triase bersifat dinamis; ulangi di titik kumpul, ambulans, pintu IGD, dan setiap ada perubahan." },
  { k: "Triase", q: "Ibu hamil korban kecelakaan yang bisa berjalan sambil memegangi perut diberi hijau pada START, tetapi…", o: ["Boleh langsung pulang", "Harus segera ditriase ulang di IGD", "Diganti hitam", "Tidak perlu diperiksa"], a: 1, p: "Waspada pasien yang tampak 'baik': hamil, lansia, anak, pengguna penyekat beta, mekanisme cedera berat." },
  { k: "Triase", q: "Triase dan primary survey ABCDE saling melengkapi karena…", o: ["Triase menentukan SIAPA dulu, ABCDE menentukan APA yang dikerjakan", "Keduanya sama", "ABCDE dikerjakan sebelum triase", "Triase hanya untuk bencana"], a: 0, p: "Triase memilah prioritas; primary survey ABCDE menentukan tindakan untuk tiap pasien." },
  { k: "Triase", q: "Tingkat kompetensi SKDI untuk triase adalah…", o: ["2", "3A", "3B", "4A"], a: 3, p: "4A: mampu melakukan secara mandiri dan tuntas — setiap dokter harus bisa memilah pasien gawat dalam hitungan detik." },
  // ===== Tenggelam (tambahan v1.38) =====
  { k: "Tenggelam", q: "Definisi tenggelam (drowning) menurut World Congress on Drowning 2002/WHO adalah…", o: ["Kematian akibat terbenam di air", "Proses terjadinya gangguan napas akibat terbenam atau terendam dalam cairan", "Masuknya air ke paru lebih dari 4 ml/kg", "Hilang kesadaran di dalam air"], a: 1, p: "Tenggelam adalah proses gangguan napas akibat submersion/immersion dalam cairan, apa pun luarannya." },
  { k: "Tenggelam", q: "Penyelamatan dari air TANPA gangguan napas disebut…", o: ["Near drowning", "Dry drowning", "Water rescue", "Tenggelam non-fatal dengan morbiditas"], a: 2, p: "Tanpa gangguan napas = water rescue, bukan tenggelam. Istilah near/dry/wet drowning tidak dianjurkan lagi." },
  { k: "Tenggelam", q: "Ciri orang yang sedang tenggelam (instinctive drowning response) adalah…", o: ["Berteriak minta tolong dan melambai", "Tubuh tegak, kepala menengadah, gerakan seperti menaiki tangga, tidak bisa berteriak", "Berenang cepat ke tepi", "Menendang kuat"], a: 1, p: "Orang tenggelam tidak bisa berteriak atau melambai karena napasnya habis untuk bertahan; kenali dalam 20–60 detik." },
  { k: "Tenggelam", q: "Volume air teraspirasi yang sudah cukup mengganggu pertukaran gas adalah sekitar…", o: ["1–3 ml/kg", "10–20 ml/kg", "50 ml/kg", "Lebih dari 1 liter"], a: 0, p: "Aspirasi 1–3 ml/kg sudah merusak surfaktan dan menyebabkan atelektasis serta shunt." },
  { k: "Tenggelam", q: "Korban tenggelam yang awalnya tampak baik tetap perlu diobservasi karena…", o: ["Gejala paru bisa muncul belakangan dalam beberapa jam", "Air di lambung harus dikeluarkan", "Selalu terjadi hiponatremia berat", "Untuk menunggu kadar alkohol turun"], a: 0, p: "Edema paru dan ARDS dapat muncul dalam beberapa jam meskipun awalnya tampak baik." },
  { k: "Tenggelam", q: "Organ yang menjadi penentu utama prognosis korban tenggelam adalah…", o: ["Paru", "Ginjal", "Otak", "Jantung"], a: 2, p: "Ensefalopati hipoksik dan edema serebri menjadi penentu utama prognosis." },
  { k: "Tenggelam", q: "Kerusakan otak ireversibel akibat hipoksia mulai terjadi setelah sekitar…", o: ["30 detik", "4–10 menit", "30 menit", "1 jam"], a: 1, p: "4–10 menit: kerusakan ireversibel mulai (hipokampus, ganglia basal, korteks); > 10 menit: risiko koma permanen/vegetatif." },
  { k: "Tenggelam", q: "Air sangat dingin (< 10 °C) dapat melindungi otak korban tenggelam karena…", o: ["Menurunkan kebutuhan O₂ otak", "Meningkatkan tekanan darah", "Mencegah aspirasi", "Mempercepat laju napas"], a: 0, p: "Hipotermia menurunkan kebutuhan O₂ otak; ada laporan pulih baik setelah tenggelam lama di air es." },
  { k: "Tenggelam", q: "Langkah pertama dalam rantai kelangsungan hidup tenggelam adalah…", o: ["Keluarkan korban dari air", "Pencegahan (pagar kolam, pengawasan, pelampung)", "RJP", "Bawa ke RS"], a: 1, p: "Rantai: cegah → kenali bahaya & panggil bantuan → beri alat apung → keluarkan dari air bila aman → rawat sesuai kebutuhan." },
  { k: "Tenggelam", q: "Saat mengangkat korban tenggelam dari air, posisi yang dianjurkan bila memungkinkan adalah…", o: ["Vertikal, kepala di atas", "Horizontal", "Kepala di bawah agar air keluar", "Duduk"], a: 1, p: "Posisi horizontal mencegah hipotensi postural." },
  { k: "Tenggelam", q: "Napas bantu di dalam air sebaiknya hanya dilakukan oleh…", o: ["Siapa pun yang melihat", "Penolong terlatih (lifeguard)", "Keluarga korban", "Tidak boleh sama sekali"], a: 1, p: "Napas bantu di dalam air oleh penolong terlatih bisa mencegah henti jantung." },
  { k: "Tenggelam", q: "Menurut AHA/AAP 2024 dan ERC 2025, korban tenggelam yang henti jantung mendapat…", o: ["RJP tangan saja", "RJP dengan napas bantu", "AED dulu sebelum kompresi", "Hentakan perut (Heimlich)"], a: 1, p: "RJP tangan saja tidak cukup karena masalah utamanya hipoksia; ventilasi diprioritaskan." },
  { k: "Tenggelam", q: "Pada BHD korban tenggelam, AED dipasang…", o: ["Sebelum 5 napas awal", "Setelah RJP berjalan, dengan dada dikeringkan", "Tidak perlu dipasang", "Hanya bila korban anak"], a: 1, p: "Ventilasi lebih diprioritaskan daripada AED; irama tersering asistol/PEA. Keringkan dada sebelum memasang pad." },
  { k: "Tenggelam", q: "Bila korban tenggelam muntah saat resusitasi, tindakan yang benar adalah…", o: ["Hentikan resusitasi", "Miringkan kepala/badan, bersihkan mulut (suction), lanjutkan resusitasi", "Lakukan Heimlich", "Tepuk punggung berulang"], a: 1, p: "Bersihkan jalan napas lalu lanjutkan resusitasi." },
  { k: "Tenggelam", q: "Korban tenggelam dengan ronki di sebagian paru termasuk Szpilman derajat…", o: ["1", "2", "3", "4"], a: 1, p: "Derajat 2: ronki sebagian paru → O₂ kanul 5 L/menit dan observasi di RS." },
  { k: "Tenggelam", q: "Korban tenggelam dengan edema paru akut DISERTAI hipotensi termasuk Szpilman derajat…", o: ["2", "3", "4", "6"], a: 2, p: "Derajat 4: edema paru + hipotensi → seperti derajat 3 ditambah cairan/vasopresor, ICU." },
  { k: "Tenggelam", q: "Korban tenggelam yang henti napas tetapi nadi masih teraba (Szpilman 5) segera diberi…", o: ["Kompresi dada 30:2", "Napas bantu sekitar 10 kali/menit", "Defibrilasi", "Observasi saja"], a: 1, p: "Szpilman 5: napas bantu segera (10/menit) lalu ICU; derajat 6 (henti jantung): 5 napas awal + RJP." },
  { k: "Tenggelam", q: "Target SpO₂ korban tenggelam di IGD adalah…", o: ["85–88%", "94–98%", "100% selalu", "> 80%"], a: 1, p: "O₂ target SpO₂ 94–98%; NIV/CPAP pada pasien sadar dengan sesak, intubasi bila perlu." },
  { k: "Tenggelam", q: "Indikasi intubasi pada korban tenggelam adalah…", o: ["Batuk tanpa sesak", "SpO₂ < 90% atau PaO₂ < 60 mmHg walau O₂ aliran tinggi", "Suhu 35 °C", "Korban anak di bawah 5 tahun"], a: 1, p: "Juga: distres napas berat/kelelahan, GCS ≤ 8, PaCO₂ > 50 dengan asidosis, trauma kepala/dada bermakna." },
  { k: "Tenggelam", q: "Antibiotik pada korban tenggelam diberikan…", o: ["Rutin pada semua korban", "Bila ada tanda pneumonia atau air sangat kotor", "Hanya pada air asin", "Tidak pernah"], a: 1, p: "Antibiotik tidak rutin; berikan bila ada tanda pneumonia atau air sangat kotor." },
  { k: "Tenggelam", q: "Pada ventilasi protektif korban tenggelam, tekanan plateau dijaga…", o: ["< 30 cmH₂O", "< 50 cmH₂O", "> 35 cmH₂O", "Tidak perlu dipantau"], a: 0, p: "Volume tidal 6 ml/kg BBI, PEEP titrasi, plateau < 30 cmH₂O, target SpO₂ 92–96%, pH > 7,2." },
  { k: "Tenggelam", q: "Pasien ventilator pasca-tenggelam dengan sekret busa merah muda banyak sebaiknya…", o: ["Sering diputus dari ventilator untuk suction", "Jangan sering diputus dari ventilator", "Segera diekstubasi", "Diberi steroid"], a: 1, p: "Memutus ventilator membuat PEEP hilang dan alveolus kolaps lagi." },
  { k: "Tenggelam", q: "Pada henti jantung pasca-tenggelam dengan suhu inti < 30 °C, menurut ERC…", o: ["Defibrilasi tanpa batas dan obat tiap 3 menit", "Defibrilasi maksimal 3 kali dan tunda obat sampai suhu naik", "Hentikan resusitasi", "Beri obat dosis ganda"], a: 1, p: "< 30 °C: defibrilasi maksimal 3 kali, obat ditunda; gerakkan pasien perlahan karena aritmia mudah dipicu." },
  { k: "Tenggelam", q: "Pasca-ROSC pada korban tenggelam, target suhu yang dianjurkan adalah…", o: ["Hipertermia ringan", "Normotermia — hindari demam", "Dibiarkan sesuai suhu air", "≤ 30 °C"], a: 1, p: "Pasca-ROSC hindari demam, target normotermia." },
  { k: "Tenggelam", q: "Korban tenggelam dengan batuk menetap, ronki, butuh O₂, atau riwayat apnea sebaiknya…", o: ["Dipulangkan", "Dirawat inap", "Observasi 1 jam saja", "Diberi obat batuk lalu pulang"], a: 1, p: "Rawat inap bila batuk menetap, ronki, butuh O₂, foto toraks/BGA abnormal, riwayat apnea/sianosis, atau kesadaran turun." },
  { k: "Tenggelam", q: "Faktor yang MENGUNTUNGKAN prognosis korban tenggelam adalah…", o: ["Lama terbenam > 10 menit", "Lama terbenam < 5 menit dan resusitasi dimulai segera", "pH < 7,1", "Pupil dilatasi tak bereaksi saat tiba"], a: 1, p: "Faktor terkuat adalah lama terbenam dan cepatnya resusitasi; tidak ada satu faktor pun yang cukup untuk menghentikan resusitasi di lapangan." },
  { k: "Tenggelam", q: "Pada korban tenggelam yang tidak jelas penyebabnya, dokter perlu selalu bertanya…", o: ["Kenapa korban tenggelam: kejang, aritmia, hipoglikemia, alkohol, atau kekerasan?", "Apakah air tawar atau asin saja", "Berapa jauh korban berenang", "Apakah korban bisa berenang gaya bebas"], a: 0, p: "Tenggelam bisa dipicu kejang, aritmia (mis. long QT), hipoglikemia, alkohol, atau kekerasan." },
  { k: "Tenggelam", q: "Pencegahan tenggelam pada balita yang paling tepat adalah…", o: ["Anak selalu dalam jangkauan tangan orang dewasa saat di dekat air", "Cukup memakai ban renang tanpa pengawasan", "Mengajari anak berteriak minta tolong", "Melarang anak mandi"], a: 0, p: "Pengawasan dalam jangkauan tangan, pagar kolam 4 sisi, tutup sumur/bak, jangan tinggalkan anak di bak/ember." },
  // ===== Henti Jantung & RJP (tambahan v1.38) =====
  { k: "Henti jantung & RJP", q: "Istilah untuk BHD + BHL + perawatan pasca henti jantung dengan fokus pemulihan fungsi otak adalah…", o: ["BHD", "RJP", "RJPO", "BHL"], a: 2, p: "RJPO (Resusitasi Jantung Paru Otak / CPCR) mencakup BHD, BHL, dan perawatan pasca henti jantung." },
  { k: "Henti jantung & RJP", q: "Peluang hidup pasien henti jantung turun sekitar … setiap 1 menit tanpa RJP dan defibrilasi.", o: ["1–2%", "7–10%", "25%", "50%"], a: 1, p: "Peluang hidup turun 7–10% per menit; RJP segera oleh penolong pertama meningkatkan peluang hidup 2–3×." },
  { k: "Henti jantung & RJP", q: "Di rumah sakit, mata rantai pertama rantai kelangsungan hidup (AHA 2025) adalah…", o: ["Defibrilasi", "Pencegahan dan kesiapan: deteksi dini pasien yang memburuk (EWS)", "Obat-obatan", "Perawatan di ICU"], a: 1, p: "Mengenali pasien yang memburuk sebelum henti jantung terjadi adalah mata rantai pertama." },
  { k: "Henti jantung & RJP", q: "Bila penolong ragu apakah nadi karotis teraba pada pasien tidak respons yang napasnya tidak normal, sebaiknya…", o: ["Raba nadi lagi 30 detik", "Mulai RJP", "Tunggu dokter", "Pasang EKG dulu"], a: 1, p: "Risiko kompresi pada pasien yang ternyata masih bernadi jauh lebih kecil daripada menunda RJP pada pasien henti jantung." },
  { k: "Henti jantung & RJP", q: "Fraksi kompresi dada (proporsi waktu kompresi selama RJP) yang ditargetkan adalah…", o: ["> 50%", "> 60%", "> 80%", "100%"], a: 2, p: "Minim jeda: jeda < 10 detik, fraksi kompresi > 80%." },
  { k: "Henti jantung & RJP", q: "Menurut AHA 2025, RJP dilakukan di permukaan keras dengan dada pasien kira-kira setinggi…", o: ["Pinggang penolong", "Lutut penolong", "Dada penolong", "Bahu penolong"], a: 1, p: "Posisi ini memudahkan penolong memakai berat badan dengan siku lurus." },
  { k: "Henti jantung & RJP", q: "Posisi tangan yang benar saat kompresi dada dewasa adalah…", o: ["Di prosesus xifoideus", "Pangkal telapak tangan di setengah bawah sternum (tengah dada)", "Di atas puting kiri", "Di sepertiga atas sternum"], a: 1, p: "Pangkal telapak di setengah bawah sternum, tangan lain di atasnya, jari terkunci, bahu tegak lurus di atas sternum." },
  { k: "Henti jantung & RJP", q: "Teknik membuka jalan napas pada pasien dengan curiga cedera servikal adalah…", o: ["Head tilt–chin lift", "Jaw thrust", "Ekstensi kepala maksimal", "Posisi Trendelenburg"], a: 1, p: "Jaw thrust untuk curiga cedera servikal; AHA 2025: bila jaw thrust + alat bantu gagal, gunakan head tilt–chin lift karena jalan napas lebih penting." },
  { k: "Henti jantung & RJP", q: "Pada ventilasi BVM teknik C–E, jari yang membentuk huruf 'E' berfungsi…", o: ["Menekan sungkup ke wajah", "Mengangkat mandibula", "Memompa kantong", "Menahan dahi"], a: 1, p: "Ibu jari dan telunjuk membentuk C menekan sungkup; tiga jari lain (E) mengangkat mandibula." },
  { k: "Henti jantung & RJP", q: "Akibat ventilasi berlebihan dengan BVM adalah…", o: ["Hipoksia", "Lambung kembung, muntah, dan aspirasi", "Hipotermia", "Bradikardia"], a: 1, p: "Pompa ± 1 detik sampai dada terangkat; kantong tidak perlu ditekan habis." },
  { k: "Henti jantung & RJP", q: "Menurut AHA 2025, saat memasang pad AED pada pasien perempuan…", o: ["Bra wajib dilepas", "Bra boleh digeser asal pad menempel langsung di kulit", "Pad ditempel di atas bra", "AED tidak boleh dipakai"], a: 1, p: "Bra boleh digeser, tidak harus dilepas, asal pad menempel langsung di kulit." },
  { k: "Henti jantung & RJP", q: "Setelah AED memberikan shock, tindakan berikutnya adalah…", o: ["Raba nadi karotis", "Segera kompresi 2 menit tanpa raba nadi", "Tunggu analisis ulang", "Beri napas bantu 10 kali"], a: 1, p: "Langsung RJP 2 menit; jangan raba nadi atau melihat monitor dulu." },
  { k: "Henti jantung & RJP", q: "Pertolongan tersedak berat pada ibu hamil tua menggunakan…", o: ["Hentakan perut", "Hentakan dada", "Sapuan jari buta", "Memberi minum"], a: 1, p: "Hamil tua atau penolong tidak bisa memeluk perut → hentakan dada." },
  { k: "Henti jantung & RJP", q: "Bila korban tersedak menjadi tidak sadar, tindakan yang benar adalah…", o: ["Terus hentakan perut sambil berdiri", "Baringkan, aktifkan code blue, mulai RJP, dan lihat ke mulut setiap membuka jalan napas", "Sapuan jari buta", "Tunggu sampai sadar"], a: 1, p: "Mulai RJP; ambil benda hanya bila tampak, jangan sapuan jari buta." },
  { k: "Henti jantung & RJP", q: "Monitor menunjukkan QRS lebar, cepat, teratur, tetapi nadi tidak teraba. Irama ini adalah…", o: ["PEA", "VT tanpa nadi (pVT) — shockable", "Asistol", "Takikardia sinus"], a: 1, p: "pVT termasuk irama shockable bersama VF: defibrilasi segera." },
  { k: "Henti jantung & RJP", q: "Sebelum menyebut sebuah irama sebagai asistol, petugas sebaiknya…", o: ["Langsung memberi shock", "Memeriksa sambungan kabel/pad, menaikkan gain, dan melihat di lead lain", "Menghentikan RJP", "Memberi amiodaron"], a: 1, p: "Garis datar yang sangat lurus sering berarti lead lepas; VF halus bisa tampak mirip asistol." },
  { k: "Henti jantung & RJP", q: "Energi defibrilasi bifasik untuk VF/pVT bila rekomendasi pabrik tidak diketahui adalah…", o: ["50 J", "100 J", "Energi maksimal", "360 J monofasik"], a: 2, p: "Bifasik sesuai rekomendasi pabrik (120–200 J); bila tidak tahu → energi maksimal." },
  { k: "Henti jantung & RJP", q: "Saat defibrilator sedang di-charge, kompresi dada…", o: ["Dihentikan", "Tetap berjalan", "Diganti napas bantu", "Dipercepat 150/menit"], a: 1, p: "Kompresi tetap berjalan saat mengisi; hentikan hanya sesaat ketika 'semua bebas' dan shock." },
  { k: "Henti jantung & RJP", q: "Dosis amiodaron KEDUA pada VF/pVT refrakter adalah…", o: ["300 mg", "150 mg", "50 mg", "1 mg/kg"], a: 1, p: "Amiodaron 300 mg bolus, dosis kedua 150 mg; alternatif lidokain 1–1,5 mg/kg." },
  { k: "Henti jantung & RJP", q: "Pemberian obat resusitasi lewat ETT menurut pedoman terbaru…", o: ["Pilihan pertama", "Tidak lagi dianjurkan; coba IV dulu, bila gagal intraoseus", "Dianjurkan bila IV gagal", "Wajib untuk epinefrin"], a: 1, p: "AHA 2025: IV dulu, bila gagal atau tidak mungkin → intraoseus; obat lewat ETT tidak lagi dianjurkan." },
  { k: "Henti jantung & RJP", q: "Kalsium, bikarbonat, dan MgSO₄ pada henti jantung diberikan…", o: ["Rutin pada semua pasien", "Hanya untuk penyebab spesifik (misalnya hiperkalemia, torsades)", "Sebelum epinefrin", "Tidak pernah"], a: 1, p: "Bukan obat rutin; hanya untuk penyebab spesifik." },
  { k: "Henti jantung & RJP", q: "Selama RJP, kenaikan EtCO₂ yang mendadak dan menetap (misalnya > 35–40 mmHg) menandakan…", o: ["ETT masuk esofagus", "Kemungkinan ROSC", "Kompresi terlalu dalam", "Hiperventilasi"], a: 1, p: "Kapnografi juga menilai kualitas RJP: EtCO₂ < 10 mmHg → perbaiki kompresi." },
  { k: "Henti jantung & RJP", q: "Saat intubasi pada pasien henti jantung, kompresi dada tidak boleh dihentikan lebih dari…", o: ["10 detik", "30 detik", "1 menit", "2 menit"], a: 0, p: "Intubasi bukan prioritas di atas kompresi dan defibrilasi; BVM yang baik tetap boleh bila belum mahir intubasi." },
  { k: "Henti jantung & RJP", q: "Pasien trauma dada dengan ventilasi sulit dan henti jantung. Penyebab 5T yang dicurigai dan tindakannya adalah…", o: ["Tamponade – trombolitik", "Tension pneumotoraks – dekompresi jarum", "Trombosis paru – perikardiosentesis", "Toksin – nalokson"], a: 1, p: "Tension pneumotoraks: trauma, ventilasi sulit → dekompresi jarum. Tamponade → perikardiosentesis." },
  { k: "Henti jantung & RJP", q: "Penyebab henti jantung yang khas di kamar operasi dan perlu dipikirkan selain 5H5T adalah…", o: ["Anafilaksis, LAST, emboli udara, spinal tinggi, perdarahan masif", "Migrain", "Hipertiroid", "Anemia kronik"], a: 0, p: "Di OK pikirkan anafilaksis, toksisitas anestetik lokal (LAST → lipid emulsi), emboli udara, spinal tinggi, dan perdarahan masif." },
  { k: "Henti jantung & RJP", q: "Ucapan aktivasi code blue yang benar oleh penolong kedua kepada operator adalah…", o: ["'Tolong ada pasien gawat'", "'Code blue, code blue, [ruang/lokasi]'", "'Panggil dokter jaga'", "'Pasien meninggal'"], a: 1, p: "Operator mengangkat < 2 dering, mengulang pesan, dan memanggil tim code blue/ICU." },
  { k: "Henti jantung & RJP", q: "Dalam tim code blue, yang bertugas membaca irama dan memutuskan shock serta obat adalah…", o: ["Pencatat waktu", "Ketua tim (dokter)", "Kompresor", "Petugas troli"], a: 1, p: "Ketua tim memimpin, membaca irama, memutuskan shock & obat, dan mencari 5H5T." },
  { k: "Henti jantung & RJP", q: "Perintah yang sesuai komunikasi closed-loop adalah…", o: ["'Tolong ada yang kasih obat'", "'Dina, beri epinefrin 1 mg IV'", "'Obatnya mana?'", "'Kasih adrenalin ya'"], a: 1, p: "Sebut nama penerima, perintah singkat dan spesifik (obat, dosis, rute); penerima mengulang dan melapor." },
  { k: "Henti jantung & RJP", q: "Menurut Permenkes 72/2016, obat di troli emergensi…", o: ["Boleh dipinjam untuk pasien lain", "Tidak boleh dipinjam, segera diganti setelah dipakai, dan dicek kedaluwarsa", "Cukup dicek sebulan sekali", "Boleh dicampur dengan obat rutin"], a: 1, p: "Obat emergensi sesuai daftar, tidak dicampur, segera diganti, dicek kedaluwarsa, tidak boleh dipinjam; troli disegel bernomor." },
  { k: "Henti jantung & RJP", q: "Target MAP pada perawatan pasca-ROSC (AHA 2025) adalah…", o: ["≥ 50 mmHg", "≥ 65 mmHg", "≥ 90 mmHg", "≥ 110 mmHg"], a: 1, p: "MAP ≥ 65 mmHg dengan cairan/vasopresor; EKG 12 lead segera." },
  { k: "Henti jantung & RJP", q: "Target PaCO₂ pada perawatan pasca-ROSC adalah…", o: ["25–30 mmHg", "35–45 mmHg", "50–60 mmHg", "> 60 mmHg"], a: 1, p: "Oksigenasi SpO₂ 90–98% dan normokapnia PaCO₂ 35–45 mmHg." },
  { k: "Henti jantung & RJP", q: "Neuroprognosis pasien pasca henti jantung sebaiknya dilakukan…", o: ["Segera saat ROSC", "Multimodal, ≥ 72 jam setelah normotermia", "Hanya dari pupil", "Dalam 6 jam pertama"], a: 1, p: "Jangan terburu-buru: multimodal dan ≥ 72 jam setelah normotermia." },
  { k: "Henti jantung & RJP", q: "Pasca-ROSC dengan irama awal shockable dan curiga penyebab jantung, pemeriksaan yang dianjurkan adalah…", o: ["Angiografi koroner", "EEG", "Pungsi lumbal", "USG abdomen"], a: 0, p: "Curiga penyebab jantung (terutama irama shockable) → angiografi koroner." },
  { k: "Henti jantung & RJP", q: "RJP TIDAK perlu dimulai bila…", o: ["Pupil midriasis", "Ada tanda kematian pasti seperti lebam dan kaku mayat", "Pasien lansia", "Pasien tidak dikenal"], a: 1, p: "Juga bila ada DNR yang sah dan terdokumentasi, atau lokasi berbahaya bagi penolong." },
  { k: "Henti jantung & RJP", q: "Pasien pascaoperasi dengan morfin ditemukan tanpa nadi, monitor irama sinus 70×/menit. Selain RJP dan epinefrin, tindakan yang tepat adalah…", o: ["Defibrilasi segera", "Buka jalan napas, ventilasi, dan pertimbangkan nalokson", "Amiodaron 300 mg", "Hentikan RJP karena irama sinus"], a: 1, p: "PEA dengan curiga depresi napas opioid → hipoksia: buka jalan napas, ventilasi, nalokson; ingat juga hipovolemia." },
  { k: "Henti jantung & RJP", q: "Terapi spesifik henti jantung akibat hiperkalemia sambil RJP berjalan adalah…", o: ["Kalsium IV, insulin + dekstrosa, bikarbonat bila asidosis berat, hubungi tim hemodialisis", "Kalium klorida IV", "Amiodaron saja", "Atropin"], a: 0, p: "Kalsium glukonas/klorida, insulin + dekstrosa, bikarbonat bila asidosis berat, dan hemodialisis — sambil RJP terus." },
  // ===== Manajemen Nyeri (tambahan v1.38) =====
  { k: "Manajemen nyeri", q: "Menurut definisi IASP revisi 2020, nyeri adalah…", o: ["Rangsang listrik di nosiseptor", "Pengalaman sensorik dan emosional tidak menyenangkan yang berkaitan dengan, atau menyerupai yang berkaitan dengan, kerusakan jaringan aktual maupun potensial", "Selalu akibat kerusakan jaringan nyata", "Hanya dialami pasien yang bisa bicara"], a: 1, p: "Nyeri selalu pengalaman pribadi; tidak bisa bicara tidak berarti tidak nyeri." },
  { k: "Manajemen nyeri", q: "Nyeri kolik atau nyeri apendisitis yang tumpul, sulit dilokalisasi, dan bisa menjalar termasuk nyeri…", o: ["Nosiseptif somatik", "Nosiseptif viseral", "Neuropatik", "Nosiplastik"], a: 1, p: "Viseral: organ dalam, tumpul, sulit dilokalisasi, bisa referred pain. Somatik: kulit, otot, tulang — terlokalisasi, tajam." },
  { k: "Manajemen nyeri", q: "Fibromialgia merupakan contoh nyeri…", o: ["Nosiseptif somatik", "Neuropatik", "Nosiplastik", "Viseral"], a: 2, p: "Nosiplastik: sensitisasi sistem saraf tanpa kerusakan jaringan/saraf yang jelas." },
  { k: "Manajemen nyeri", q: "Serabut saraf yang menghantarkan impuls nyeri pada proses transmisi adalah…", o: ["Aα dan Aβ", "Aδ dan C", "B dan C", "Aγ"], a: 1, p: "Transmisi lewat serabut Aδ dan C ke kornu dorsalis lalu traktus spinotalamikus ke otak." },
  { k: "Manajemen nyeri", q: "Proses nyeri yang menjadi target utama anestetik lokal pada blok saraf, epidural, dan spinal adalah…", o: ["Transduksi", "Transmisi", "Modulasi", "Persepsi"], a: 1, p: "Transmisi: anestetik lokal (blok saraf, epidural, spinal). Transduksi: OAINS, infiltrasi. Modulasi: opioid, ketamin, gabapentinoid." },
  { k: "Manajemen nyeri", q: "Akibat respirasi dari nyeri pascabedah yang tidak terkontrol adalah…", o: ["Hiperventilasi menetap", "Takut batuk dan napas dalam sehingga terjadi atelektasis dan pneumonia", "Bronkodilatasi", "Alkalosis metabolik"], a: 1, p: "Nyeri tak terkontrol juga menyebabkan takikardia, ileus, delirium, DVT, dan risiko nyeri kronik pascabedah." },
  { k: "Manajemen nyeri", q: "Skala nyeri yang tepat untuk anak usia 3–7 tahun adalah…", o: ["NIPS", "Wong-Baker FACES", "CPOT", "PAINAD"], a: 1, p: "Wong-Baker untuk anak 3–7 tahun; yang dinilai rasa nyeri, bukan ekspresi wajah pasien." },
  { k: "Manajemen nyeri", q: "Pada VAS (garis 100 mm), nyeri berat ditandai nilai…", o: ["< 10 mm", "10–30 mm", "30–70 mm", "> 70 mm"], a: 3, p: "VAS: < 10 tidak nyeri, 10–30 ringan, 30–70 sedang, > 70 berat." },
  { k: "Manajemen nyeri", q: "Pada NIPS, skor yang menandakan nyeri berat pada neonatus adalah…", o: ["0–2", "3–4", "> 4", "> 10"], a: 2, p: "NIPS total 0–7: 0–2 nyaman, 3–4 ringan–sedang, > 4 nyeri berat." },
  { k: "Manajemen nyeri", q: "Pada skala FLACC, skor 4–6 berarti…", o: ["Santai, nyaman", "Nyeri ringan", "Nyeri sedang", "Nyeri berat"], a: 2, p: "FLACC 0 nyaman, 1–3 ringan, 4–6 sedang, 7–10 berat." },
  { k: "Manajemen nyeri", q: "Pada Behavioral Pain Scale (BPS) untuk pasien ICU, nyeri bermakna bila skor…", o: ["> 2", "> 5", "> 8", "> 10"], a: 1, p: "BPS: tiap komponen 1–4, total 3–12; skor > 5 nyeri bermakna. CPOT: total 0–8, > 2 bermakna." },
  { k: "Manajemen nyeri", q: "Menurut SPO rumah sakit, nyeri sedang (NRS 4–7) dinilai ulang setiap…", o: ["1 jam", "2 jam sampai nyeri teratasi", "8 jam", "24 jam"], a: 1, p: "Ringan < 4: tiap 8 jam; sedang 4–7: tiap 2 jam; berat ≥ 8: tiap 1 jam." },
  { k: "Manajemen nyeri", q: "Setelah pemberian analgesik oral, nyeri dinilai ulang dalam waktu sekitar…", o: ["5 menit", "15 menit", "1 jam", "6 jam"], a: 2, p: "Analgesik IV: nilai ulang 15–30 menit; oral: sekitar 1 jam." },
  { k: "Manajemen nyeri", q: "Target realistis penatalaksanaan nyeri pascabedah adalah…", o: ["Skor nyeri selalu nol", "Nyeri ringan (NRS ≤ 3) dan pasien mampu napas dalam, batuk, serta mobilisasi", "Pasien tertidur terus", "Semua pasien mendapat morfin"], a: 1, p: "Target fungsional: nyeri ringan dan pasien bisa batuk, napas dalam, serta mobilisasi dini." },
  { k: "Manajemen nyeri", q: "Menurut SPO, nyeri dengan skor ≤ 4 (ringan) ditangani dengan…", o: ["Terapi non-farmakologi oleh perawat", "Opioid IV oleh dokter jaga", "Konsul Tim Nyeri", "Epidural"], a: 0, p: "≤ 4: non-farmakologi oleh perawat; > 4: dokter jaga memberi farmakologi; ≥ 8: DPJP/Tim Nyeri." },
  { k: "Manajemen nyeri", q: "Pada pasien yang akan dioperasi, penanganan nyeri menurut SPO dimulai dari praoperasi hingga pascaoperasi minimal sampai…", o: ["Pasien keluar OK", "Hari ketiga", "Hari ketujuh", "Pasien pulang"], a: 1, p: "Penanganan nyeri dimulai praoperasi sampai pascaoperasi minimal hari ketiga, dicatat di formulir monitoring nyeri." },
  { k: "Manajemen nyeri", q: "Cara memastikan pasien memahami edukasi nyeri sesuai SPO adalah…", o: ["Pasien menandatangani formulir saja", "Teach-back: pasien menjelaskan ulang", "Memberi leaflet tanpa penjelasan", "Bertanya 'sudah paham?'"], a: 1, p: "Evaluasi dengan teach-back, lalu catat di Formulir Edukasi Terintegrasi/CPPT." },
  { k: "Manajemen nyeri", q: "Bila pasien mengalami nyeri berat saat akan diedukasi, sebaiknya…", o: ["Edukasi tetap dilanjutkan", "Atasi nyerinya dulu, baru edukasi", "Edukasi diberikan ke keluarga saja", "Edukasi ditunda sampai pulang"], a: 1, p: "SPO edukasi nyeri: bila nyeri berat, atasi dulu, baru edukasi." },
  { k: "Manajemen nyeri", q: "Kompres dingin pada terapi non-farmakologi nyeri lebih tepat untuk…", o: ["Spasme otot kronik", "Cedera akut dan bengkak", "Nyeri neuropatik", "Kolik"], a: 1, p: "Dingin untuk cedera akut dan bengkak; hangat untuk spasme otot." },
  { k: "Manajemen nyeri", q: "Pada nyeri kronik/kanker, tangga analgesik WHO dipakai dengan cara…", o: ["Turun tangga dari opioid kuat", "Naik tangga dari dosis efektif terendah, utamakan oral dan jadwal teratur", "Langsung opioid IV", "Hanya bila perlu (PRN)"], a: 1, p: "Nyeri kronik: naik tangga, oral, by the clock. Nyeri akut berat: turun tangga." },
  { k: "Manajemen nyeri", q: "Contoh obat pada anak tangga 2 WHO (nyeri sedang, NRS 4–6) adalah…", o: ["Parasetamol saja", "Tramadol atau kodein + parasetamol/OAINS", "Morfin + fentanil", "Anestesi umum"], a: 1, p: "Tangga 2: opioid lemah + non-opioid ± adjuvan; tangga 3: opioid kuat + non-opioid." },
  { k: "Manajemen nyeri", q: "Prinsip analgesia multimodal adalah…", o: ["Satu obat dosis besar", "Kombinasi obat dosis kecil yang bekerja di beberapa titik jalur nyeri sehingga lebih efektif, aman, dan hemat opioid", "Opioid saja dari beberapa rute", "Hanya terapi non-farmakologi"], a: 1, p: "No single drug can produce optimal analgesia without adverse effect." },
  { k: "Manajemen nyeri", q: "Dosis maksimal parasetamol pada pasien dengan BB < 50 kg, penyakit hati, atau alkoholisme adalah…", o: ["1 g/hari", "2–3 g/hari", "4 g/hari", "6 g/hari"], a: 1, p: "Dewasa umum maks. 4 g/hari; dikurangi menjadi 2–3 g/hari pada kondisi tersebut." },
  { k: "Manajemen nyeri", q: "Dosis ketorolak IV pada pasien usia ≥ 65 tahun atau BB < 50 kg adalah…", o: ["60 mg tiap 6 jam", "30 mg tiap 6–8 jam", "15 mg tiap 6–8 jam", "Tidak boleh sama sekali"], a: 2, p: "Ketorolak 30 mg IV tiap 6–8 jam; 15 mg bila usia ≥ 65 th atau BB < 50 kg; maks. 120 mg/hari, 5 hari." },
  { k: "Manajemen nyeri", q: "Efek samping metamizol yang jarang tetapi berbahaya adalah…", o: ["Hepatotoksik", "Agranulositosis", "Ototoksik", "Hiperkalemia"], a: 1, p: "Metamizol: agranulositosis (jarang) dan hipotensi bila IV cepat." },
  { k: "Manajemen nyeri", q: "OAINS yang lebih aman untuk lambung tetapi perlu hati-hati pada penyakit jantung adalah…", o: ["Ibuprofen", "Ketorolak", "Celecoxib (COX-2)", "Metamizol"], a: 2, p: "Celecoxib 100–200 mg tiap 12 jam, maks. 400 mg/hari." },
  { k: "Manajemen nyeri", q: "Kodein tidak digunakan pada anak < 12 tahun karena…", o: ["Rasanya pahit", "Efeknya bergantung metabolisme hati (CYP2D6) yang bervariasi", "Tidak tersedia sediaan anak", "Menyebabkan agranulositosis"], a: 1, p: "Metabolisme CYP2D6 bervariasi sehingga efek dan risiko depresi napas tidak bisa diprediksi." },
  { k: "Manajemen nyeri", q: "Morfin perlu hati-hati pada pasien gagal ginjal karena…", o: ["Menyebabkan hiperkalemia", "Metabolitnya menumpuk", "Tidak bisa diberikan IV", "Memicu agranulositosis"], a: 1, p: "Metabolit morfin menumpuk pada gagal ginjal; sesuaikan dosis juga pada lansia, gangguan hati, dan OSA." },
  { k: "Manajemen nyeri", q: "Cara pemberian morfin IV untuk nyeri akut berat adalah…", o: ["Bolus 10 mg sekaligus", "Titrasi 1–2 mg tiap 5–10 menit sampai nyeri terkendali", "Infus tanpa pemantauan", "IM 20 mg"], a: 1, p: "Titrasi dengan pemantauan skala nyeri, sedasi, laju napas, dan SpO₂." },
  { k: "Manajemen nyeri", q: "Patch fentanil transdermal sebaiknya hanya dipakai untuk…", o: ["Nyeri akut pascabedah", "Nyeri kronik yang stabil", "Nyeri kepala", "Analgesia persalinan"], a: 1, p: "Fentanil onset cepat, durasi pendek bila IV; patch hanya untuk nyeri kronik yang stabil." },
  { k: "Manajemen nyeri", q: "Pada pasien yang memakai opioid lebih dari 2–3 hari, efek samping yang perlu dicegah dengan laksatif rutin adalah…", o: ["Mual", "Konstipasi", "Gatal", "Sedasi"], a: 1, p: "Konstipasi: laksatif rutin; mual: ondansetron; gatal: antihistamin (sering pada opioid neuraksial)." },
  { k: "Manajemen nyeri", q: "Tanda yang biasanya muncul LEBIH DULU sebelum depresi napas akibat opioid adalah…", o: ["Gatal", "Sedasi", "Konstipasi", "Retensi urin"], a: 1, p: "Sedasi biasanya mendahului depresi napas — karena itu skala sedasi (POSS) dipantau." },
  { k: "Manajemen nyeri", q: "Dosis nalokson pada pasien yang apnea akibat opioid adalah…", o: ["0,01 mg", "0,04 mg", "0,4 mg", "4 mg"], a: 2, p: "Titrasi 0,04–0,1 mg IV tiap 2 menit; 0,4 mg bila apnea. Efeknya lebih singkat dari opioid — pantau kekambuhan." },
  { k: "Manajemen nyeri", q: "Dosis ketamin subanestesi untuk analgesia di bawah pengawasan anestesi adalah…", o: ["0,1–0,3 mg/kg IV", "1–2 mg/kg IV", "5 mg/kg IM", "10 mg/kg PO"], a: 0, p: "Ketamin subanestesi berguna pada nyeri akut berat dan toleransi opioid." },
  { k: "Manajemen nyeri", q: "Amitriptilin sebagai adjuvan nyeri neuropatik diberikan dengan dosis awal…", o: ["10–25 mg malam hari, dinaikkan bertahap", "100 mg pagi hari", "300 mg tiga kali sehari", "1 g IV"], a: 0, p: "Amitriptilin 10–25 mg malam hari; membantu nyeri neuropatik dan gangguan tidur." },
  { k: "Manajemen nyeri", q: "Dosis maksimal lidokain dengan epinefrin adalah…", o: ["2,5 mg/kg", "4,5 mg/kg", "7 mg/kg", "10 mg/kg"], a: 2, p: "Lidokain 4,5 mg/kg (7 mg/kg dengan epinefrin); bupivakain 2,5 mg/kg (3 mg/kg dengan epinefrin)." },
  { k: "Manajemen nyeri", q: "Gejala awal toksisitas anestetik lokal (LAST) adalah…", o: ["Kesemutan sekitar mulut, telinga berdenging, rasa logam", "Gatal di seluruh tubuh", "Diare", "Hipertensi berat"], a: 0, p: "Lalu kejang → aritmia/henti jantung. Hentikan injeksi, ABC, siapkan emulsi lipid 20%; selalu aspirasi dan beri dosis bertahap." },
  { k: "Manajemen nyeri", q: "Pada penelitian kakao sebagai analgesik preemtif, ambang nyeri pada mencit diukur dengan…", o: ["Skala NRS", "Tes von Frey", "Skala FLACC", "Kadar kortisol"], a: 1, p: "Luaran: ambang nyeri mekanik (tes von Frey) dan kadar TNF-α serum. Masih studi hewan, belum rekomendasi klinis." },
  { k: "Manajemen nyeri", q: "Regimen analgesia yang sesuai untuk operasi BERAT seperti laparotomi adalah…", o: ["Parasetamol saja", "Parasetamol + OAINS bila tidak kontraindikasi, morfin IV terjadwal/PCA atau epidural kontinu, pantau sedasi dan napas", "Infiltrasi luka saja", "Tramadol PRN"], a: 1, p: "Operasi ringan: parasetamol ± OAINS ± infiltrasi; sedang: + tramadol/opioid IV, blok/TAP; berat: + morfin/PCA atau epidural." },
  { k: "Manajemen nyeri", q: "Analgesik dasar pascabedah sebaiknya diberikan…", o: ["Hanya bila pasien mengeluh (PRN)", "Terjadwal (teratur), dengan opioid sebagai rescue", "Sekali sehari", "Setelah pasien pulang"], a: 1, p: "Jadwal teratur, analgesia preventif sejak sebelum/saat operasi, multimodal dan hemat opioid." },
  // ===== Gagal Napas, Jalan Napas & BGA (tambahan v1.38) =====
  { k: "Gagal napas & BGA", q: "Pneumonia, edema paru, ARDS, dan emboli paru terutama menyebabkan gagal napas…", o: ["Tipe 1 (hipoksemik)", "Tipe 2 (hiperkapnik)", "Tipe 3 (perioperatif) saja", "Bukan gagal napas"], a: 0, p: "Tipe 1: masalah pertukaran gas di paru. Tipe 2: masalah 'pompa' napas (pusat napas, otot, dinding dada, sumbatan)." },
  { k: "Gagal napas & BGA", q: "Sisa pelumpuh otot, Guillain–Barré, dan miastenia gravis menyebabkan gagal napas melalui gangguan pada…", o: ["Parenkim paru", "Saraf dan otot napas", "Pusat napas", "Pembuluh darah paru"], a: 1, p: "Telusuri penyebab dari otak sampai alveolus: pusat napas, saraf-otot, dinding dada-pleura, jalan napas, parenkim." },
  { k: "Gagal napas & BGA", q: "Suara napas stridor menandakan sumbatan di…", o: ["Lidah jatuh", "Laring", "Bronkus kecil", "Alveolus"], a: 1, p: "Snoring = lidah jatuh, gurgling = cairan/darah, stridor = laring, wheezing = bronkospasme; silent chest = bahaya." },
  { k: "Gagal napas & BGA", q: "Gerakan dada-perut paradoksal (see-saw) pada pasien tidak sadar menandakan…", o: ["Napas normal", "Sumbatan jalan napas", "Hiperventilasi", "Pneumotoraks kecil"], a: 1, p: "See-saw adalah tanda sumbatan jalan napas; bersama retraksi, napas cuping hidung, dan RR > 30 atau < 8." },
  { k: "Gagal napas & BGA", q: "Pasien yang diberi O₂ dengan SpO₂ 97% tetapi napas dangkal dan mengantuk. Pernyataan yang benar adalah…", o: ["Ventilasi pasti baik karena SpO₂ normal", "SpO₂ bisa normal walau ventilasi buruk; hiperkapnia hanya terlihat lewat BGA atau EtCO₂", "Tidak perlu BGA", "O₂ harus dihentikan"], a: 1, p: "Oksigen menutupi hipoventilasi; nilai PaCO₂ dengan BGA atau EtCO₂." },
  { k: "Gagal napas & BGA", q: "Kanula nasal dengan aliran 1–6 L/menit memberikan FiO₂ sekitar…", o: ["21%", "24–44%", "60–90%", "100%"], a: 1, p: "Kanula nasal 24–44%; sungkup sederhana 35–60%; NRM 60–90%; BVM rapat hingga ± 100%." },
  { k: "Gagal napas & BGA", q: "Aliran minimal sungkup sederhana adalah 5 L/menit agar…", o: ["Pasien tidak kedinginan", "CO₂ tidak terhirup ulang", "Sungkup tidak lepas", "FiO₂ mencapai 100%"], a: 1, p: "Aliran < 5 L/menit membuat CO₂ yang dihembuskan terhirup ulang." },
  { k: "Gagal napas & BGA", q: "Alat oksigen dengan aliran 30–60 L/menit dan FiO₂ yang bisa diatur 21–100% adalah…", o: ["Kanula nasal", "Sungkup venturi", "High-flow nasal oxygen (HFNO)", "Sungkup sederhana"], a: 2, p: "HFNO untuk gagal napas tipe 1 dan oksigenasi saat intubasi sulit." },
  { k: "Gagal napas & BGA", q: "Pasien luka bakar inhalasi dengan edema jalan napas progresif diintubasi berdasarkan indikasi…", o: ["Gagal oksigenasi", "Perjalanan klinis yang diantisipasi", "Gagal ventilasi", "Permintaan keluarga"], a: 1, p: "Indikasi intubasi: tidak mampu melindungi jalan napas, gagal oksigenasi, gagal ventilasi, atau perjalanan klinis yang diantisipasi." },
  { k: "Gagal napas & BGA", q: "Kejadian cannot intubate, cannot oxygenate (CICO) adalah sekitar…", o: ["≤ 0,04%", "5–8%", "10%", "25%"], a: 0, p: "Ventilasi sungkup sulit 1,4–5%, intubasi sulit 5–8%, gagal SGA 0,2–8%, CICO ≤ 0,04% — jarang tetapi fatal." },
  { k: "Gagal napas & BGA", q: "Pada MOANS, pasien ompong (No teeth) sebaiknya…", o: ["Gigi palsu selalu dilepas", "Pertimbangkan membiarkan gigi palsu terpasang saat ventilasi sungkup", "Tidak boleh diventilasi sungkup", "Langsung krikotiroidotomi"], a: 1, p: "Gigi palsu membantu sungkup rapat saat ventilasi; lepas sebelum laringoskopi." },
  { k: "Gagal napas & BGA", q: "Pada MOANS, huruf A (Age) menjadi prediktor ventilasi sungkup sulit bila usia…", o: ["> 35 tahun", "> 55 tahun", "> 75 tahun", "< 10 tahun"], a: 1, p: "Usia > 55 tahun termasuk faktor ventilasi sungkup sulit." },
  { k: "Gagal napas & BGA", q: "Huruf N pada LEMON menilai…", o: ["Nasal patency", "Neck mobility — gerak leher", "Number of teeth", "Nutritional status"], a: 1, p: "Gerak leher terbatas (trauma, artritis, kolar servikal) memprediksi laringoskopi sulit." },
  { k: "Gagal napas & BGA", q: "Mallampati kelas IV ditandai dengan…", o: ["Uvula dan pilar tampak", "Palatum mole dan pangkal uvula", "Hanya palatum durum yang tampak", "Seluruh faring tampak"], a: 2, p: "Kelas I: semua tampak; II: palatum mole, fauces, uvula; III: palatum mole & pangkal uvula; IV: hanya palatum durum." },
  { k: "Gagal napas & BGA", q: "Riwayat radiasi leher dan tumor leher merupakan prediktor kesulitan…", o: ["Ventilasi sungkup (MOANS)", "Laringoskopi (LEMON)", "Krikotiroidotomi (SHORT)", "Pemasangan NPA"], a: 2, p: "SHORT: Surgery, Hematoma, Obesity, Radiation, Tumor." },
  { k: "Gagal napas & BGA", q: "Dalam persiapan STATICS, huruf 'I' adalah…", o: ["Infus", "Introducer (stilet, bougie)", "Intubating LMA", "Ice pack"], a: 1, p: "STATICS: Scope, Tube, Airway, Tape, Introducer, Connector, Suction." },
  { k: "Gagal napas & BGA", q: "Pada persiapan STATICS, ETT disiapkan…", o: ["Satu ukuran saja", "Dua ukuran: yang dipilih dan ½ ukuran lebih kecil, balon dicek", "Tiga ukuran lebih besar", "Tanpa cek balon"], a: 1, p: "Siapkan ETT ukuran terpilih dan setengah ukuran lebih kecil; cek balon." },
  { k: "Gagal napas & BGA", q: "Akibat OPA yang terlalu PANJANG adalah…", o: ["Mendorong lidah ke belakang", "Mendorong epiglotis menutup laring", "Tidak ada masalah", "Menyebabkan perdarahan hidung"], a: 1, p: "Terlalu panjang → epiglotis tertekan menutup laring; terlalu pendek → lidah terdorong ke belakang." },
  { k: "Gagal napas & BGA", q: "OPA (Guedel) hanya boleh dipasang pada pasien…", o: ["Sadar penuh", "Tidak sadar dengan refleks muntah negatif", "Semua pasien sesak", "Dengan fraktur basis kranii saja"], a: 1, p: "OPA untuk pasien tidak sadar; NPA lebih ditoleransi pasien setengah sadar." },
  { k: "Gagal napas & BGA", q: "NPA diukur dari…", o: ["Sudut mulut ke angulus mandibula", "Lubang hidung ke tragus telinga", "Dagu ke sternum", "Hidung ke dagu"], a: 1, p: "NPA: lubang hidung ke tragus; OPA: sudut mulut ke angulus mandibula." },
  { k: "Gagal napas & BGA", q: "Tanda bahwa ventilasi BVM terlalu kuat atau tekanan terlalu besar adalah…", o: ["Dada mengembang", "SpO₂ naik", "Lambung kembung", "EtCO₂ terbaca"], a: 2, p: "Insuflasi lambung meningkatkan risiko muntah dan aspirasi." },
  { k: "Gagal napas & BGA", q: "Pada laringoskop Macintosh, ujung bilah ditempatkan di…", o: ["Bawah epiglotis langsung", "Valekula", "Esofagus", "Pita suara"], a: 1, p: "Bilah melengkung Macintosh masuk ke valekula; McCoy punya ujung bilah yang bisa ditekuk untuk mengangkat epiglotis." },
  { k: "Gagal napas & BGA", q: "Pada posisi RAMP untuk pasien obesitas, kepala tempat tidur dinaikkan sekitar…", o: ["5°", "20–25°", "45°", "90°"], a: 1, p: "Naikkan kepala 20–25° dan ganjal bahu-kepala sampai liang telinga luar sejajar sternum." },
  { k: "Gagal napas & BGA", q: "Urutan alur intubasi sulit tak terduga menurut DAS 2025 adalah…", o: ["Intubasi → SGA → ventilasi sungkup → akses depan leher", "Krikotiroidotomi → intubasi → SGA", "SGA → intubasi → trakeostomi", "Ventilasi sungkup → bangunkan → intubasi nasal"], a: 0, p: "Plan A intubasi, Plan B SGA, Plan C ventilasi sungkup wajah, Plan D FONA (krikotiroidotomi skalpel)." },
  { k: "Gagal napas & BGA", q: "Bila Plan C (ventilasi sungkup wajah) berhasil setelah intubasi dan SGA gagal, langkah selanjutnya adalah…", o: ["Langsung krikotiroidotomi", "Bangunkan pasien atau rencana lain", "Terus mencoba intubasi berulang kali", "Ekstubasi"], a: 1, p: "Bila oksigenasi bisa dipertahankan dengan sungkup, bangunkan pasien atau buat rencana lain." },
  { k: "Gagal napas & BGA", q: "Konfirmasi posisi pipa yang dianjurkan DAS 2025 untuk SETIAP intubasi adalah…", o: ["Auskultasi saja", "Kapnografi gelombang (EtCO₂)", "Foto toraks", "Melihat embun di pipa"], a: 1, p: "Kapnografi gelombang untuk setiap intubasi." },
  { k: "Gagal napas & BGA", q: "Langkah pertama krikotiroidotomi skalpel adalah…", o: ["Insisi vertikal panjang", "Ekstensi leher dan meraba membran krikotiroid (laryngeal handshake)", "Memasukkan jarum", "Memasang bougie"], a: 1, p: "Lalu tusuk melintang dengan skalpel no. 10, putar 90°, masukkan bougie, lalu pipa berbalon no. 6,0." },
  { k: "Gagal napas & BGA", q: "Skalpel yang dipakai pada krikotiroidotomi teknik DAS adalah bilah nomor…", o: ["11", "15", "10", "22"], a: 2, p: "Skalpel bilah no. 10, mata pisau menghadap ke pasien, tusukan melintang." },
  { k: "Gagal napas & BGA", q: "Pada pasien trauma maksilofasial dengan curiga fraktur basis, alat dan teknik yang perlu dipertimbangkan dengan hati-hati adalah…", o: ["OPA", "NPA dan intubasi nasal", "BVM", "Video laringoskop"], a: 1, p: "NPA dan intubasi nasal berisiko masuk ke rongga kranial bila ada fraktur basis kranii." },
  { k: "Gagal napas & BGA", q: "Nilai normal HCO₃⁻ adalah…", o: ["12–16 mmol/L", "22–26 mmol/L", "35–45 mmol/L", "80–100 mmol/L"], a: 1, p: "Normal: pH 7,35–7,45, PaCO₂ 35–45, PaO₂ 80–100, HCO₃⁻ 22–26, BE –2 s/d +2." },
  { k: "Gagal napas & BGA", q: "PaO₂ 80 mmHg pada pasien yang mendapat FiO₂ 0,4 menghasilkan rasio P/F…", o: ["200 — ARDS sedang", "320 — gangguan oksigenasi ringan", "80 — ARDS berat", "> 400 — normal"], a: 0, p: "80 ÷ 0,4 = 200. P/F 100–200 = ARDS sedang (bila kriteria ARDS lain terpenuhi)." },
  { k: "Gagal napas & BGA", q: "Kondisi yang membuat pembacaan SpO₂ tidak akurat adalah…", o: ["Anemia ringan", "Perfusi perifer buruk, cat kuku, atau keracunan CO", "Demam ringan", "Pasien tidur"], a: 1, p: "Juga probe tidak menempel, pasien banyak bergerak, cahaya terlalu terang, atau methemoglobinemia." },
  { k: "Gagal napas & BGA", q: "pH normal tetapi PaCO₂ dan HCO₃⁻ keduanya abnormal paling mungkin menandakan…", o: ["Hasil normal", "Gangguan asam-basa campuran", "Kompensasi sempurna yang biasa terjadi", "Kesalahan alat pasti"], a: 1, p: "Kompensasi tidak pernah mengembalikan pH benar-benar normal; curigai gangguan campuran." },
  { k: "Gagal napas & BGA", q: "Pasien cemas dan nyeri hebat: pH 7,50, PaCO₂ 28, HCO₃⁻ 22. Interpretasinya adalah…", o: ["Alkalosis metabolik", "Alkalosis respiratorik akut", "Asidosis respiratorik", "Normal"], a: 1, p: "pH ↑, PaCO₂ ↓ (berlawanan → respiratorik), HCO₃⁻ hampir normal (akut). Atasi nyeri dan cemas, singkirkan hipoksia." },
  { k: "Gagal napas & BGA", q: "Pada asidosis metabolik, PaCO₂ yang LEBIH TINGGI dari perkiraan rumus Winter menandakan…", o: ["Kompensasi adekuat", "Ada asidosis respiratorik juga (pasien lelah/hipoventilasi)", "Ada alkalosis respiratorik juga", "Alkalosis metabolik"], a: 1, p: "PaCO₂ lebih rendah dari harapan → ada alkalosis respiratorik juga." },
  { k: "Gagal napas & BGA", q: "Asidosis metabolik dengan anion gap TINGGI ditemukan pada…", o: ["Diare", "Fistula usus", "Ketoasidosis diabetik", "Infus NaCl 0,9% berlebihan"], a: 2, p: "AG tinggi: laktat, keton (KAD), gagal ginjal, metanol/salisilat. AG normal: diare, fistula, NaCl berlebihan." },
  { k: "Gagal napas & BGA", q: "Pasien syok sepsis: pH 7,20, PaCO₂ 25, HCO₃⁻ 10. Menurut rumus Winter, kompensasinya…", o: ["Adekuat (harapan 23 ± 2)", "Tidak adekuat, ada asidosis respiratorik", "Berlebihan", "Tidak bisa dinilai"], a: 0, p: "1,5 × 10 + 8 = 23 ± 2 → PaCO₂ 25 masih sesuai, kompensasi adekuat." },
  // ===== Terapi Cairan & Syok (tambahan v1.38) =====
  { k: "Terapi cairan & syok", q: "Cairan interstisial (ISF) menempati sekitar … berat badan.", o: ["5%", "15%", "20%", "40%"], a: 1, p: "ICF 40%, ECF 20% (ISF 15% + plasma/IVF 5%)." },
  { k: "Terapi cairan & syok", q: "Pasien 50 kg memiliki air tubuh total sekitar…", o: ["10 liter", "20 liter", "30 liter", "40 liter"], a: 2, p: "± 60% BB dewasa adalah air: 50 × 60% = 30 liter." },
  { k: "Terapi cairan & syok", q: "Kation utama cairan ekstraselular yang menentukan volume ECF adalah…", o: ["Kalium", "Natrium", "Kalsium", "Magnesium"], a: 1, p: "Na⁺ kation utama ECF (± 140 mEq/L); K⁺ kation utama ICF." },
  { k: "Terapi cairan & syok", q: "Struktur yang memisahkan plasma dan cairan interstisial serta menahan albumin sehingga timbul tekanan onkotik adalah…", o: ["Membran sel", "Dinding kapiler", "Pompa Na⁺-K⁺ ATPase", "Membran basalis ginjal"], a: 1, p: "Air & elektrolit lewat bebas di dinding kapiler, protein tertahan → tekanan onkotik." },
  { k: "Terapi cairan & syok", q: "Pada sepsis, keunggulan koloid dibanding kristaloid mengecil karena…", o: ["Koloid lebih murah", "Kerusakan glikokaliks membuat koloid ikut merembes", "Koloid langsung dikeluarkan ginjal", "Kristaloid tidak bisa diberikan"], a: 1, p: "Pada inflamasi/sepsis, kerusakan glikokaliks membuat koloid juga merembes ke interstisial." },
  { k: "Terapi cairan & syok", q: "Insensible water loss (IWL) meningkat sekitar … untuk setiap kenaikan suhu 1 °C di atas 37 °C.", o: ["1–2%", "10–12%", "25%", "50%"], a: 1, p: "IWL normal ± 10–15 ml/kg/hari; naik 10–12% per 1 °C, juga bertambah pada takipnea, keringat, luka bakar, lapang operasi terbuka." },
  { k: "Terapi cairan & syok", q: "Menurut NICE, kebutuhan cairan rumatan dewasa adalah…", o: ["10 ml/kg/hari", "25–30 ml/kg/hari", "50–60 ml/kg/hari", "100 ml/kg/hari"], a: 1, p: "Rumus 4-2-1 cenderung berlebih pada dewasa; NICE 25–30 ml/kg/hari (60 kg ≈ 1.500–1.800 ml/hari)." },
  { k: "Terapi cairan & syok", q: "Kebutuhan glukosa harian minimal pada cairan rumatan untuk mencegah ketosis dan hipoglikemia adalah…", o: ["5–10 g/hari", "50–100 g/hari", "300–400 g/hari", "Tidak perlu glukosa"], a: 1, p: "Glukosa 50–100 g/hari, Na⁺ ± 1 mmol/kg/hari, K⁺ ± 1 mmol/kg/hari pada dewasa." },
  { k: "Terapi cairan & syok", q: "Defisit cairan sekitar 5% berat badan menyebabkan…", o: ["Haus saja", "Oliguria", "Anuria dan syok", "Tidak ada gejala"], a: 1, p: "3% haus, 5% oliguria, 10% anuria + syok." },
  { k: "Terapi cairan & syok", q: "Tanda PLASMA pada kehilangan cairan gastrointestinal (menandakan defisit sudah berat) adalah…", o: ["Mata cekung", "Turgor kulit menurun", "CRT memanjang, nadi cepat, tekanan darah turun", "Mukosa kering"], a: 2, p: "Tanda interstisial muncul lebih dulu; tanda plasma muncul saat defisit sudah berat." },
  { k: "Terapi cairan & syok", q: "Defisit cairan pada BAYI dengan dehidrasi berat adalah sekitar…", o: ["5% (50 ml/kg)", "10% (100 ml/kg)", "15% (150 ml/kg)", "25% (250 ml/kg)"], a: 2, p: "Bayi: ringan 5%, sedang 10%, berat 15%. Dewasa/anak: ringan 3–5%, sedang 6–9%, berat ≥ 10%." },
  { k: "Terapi cairan & syok", q: "Capillary refill > 3 detik, nadi sangat lemah, dan anuria menunjukkan dehidrasi derajat…", o: ["Ringan", "Sedang", "Berat", "Tanpa dehidrasi"], a: 2, p: "Dehidrasi berat: tidak sadar/keringat dingin, mata sangat cekung, nadi cepat sangat lemah, CRT > 3 detik, oliguria berat/anuria." },
  { k: "Terapi cairan & syok", q: "Langkah pertama mengganti defisit cairan pada pasien dehidrasi dengan tanda syok adalah…", o: ["Rumatan saja", "Bolus kristaloid seimbang 250–500 ml (anak 10–20 ml/kg) lalu nilai ulang", "Minum oralit", "Dekstrosa 5% cepat"], a: 1, p: "Isi IVF dulu dengan bolus; sisa defisit diganti bertahap (½ dalam 8 jam, ½ dalam 16 jam) + rumatan." },
  { k: "Terapi cairan & syok", q: "Syok anafilaktik dan syok neurogenik termasuk syok…", o: ["Hipovolemik", "Kardiogenik", "Distributif", "Obstruktif"], a: 2, p: "Distributif: pembuluh darah melebar — septik, anafilaktik, neurogenik." },
  { k: "Terapi cairan & syok", q: "Komponen terbesar kandungan oksigen arteri (CaO₂) ditentukan oleh…", o: ["PaO₂ terlarut", "Hb dan SaO₂", "Laju napas", "Tekanan darah"], a: 1, p: "CaO₂ = (1,34 × Hb × SaO₂) + (0,003 × PaO₂); O₂ terlarut sangat kecil." },
  { k: "Terapi cairan & syok", q: "Pada syok hipovolemik, langkah optimalisasi DO₂ yang menjadi kunci adalah…", o: ["Vasopresor dan inotropik", "Cairan dan transfusi darah", "Diuretik", "Sedasi"], a: 1, p: "Vasopresor tidak menggantikan volume yang hilang." },
  { k: "Terapi cairan & syok", q: "Sekitar 70% volume darah berada di…", o: ["Arteri", "Vena", "Kapiler", "Jantung"], a: 1, p: "Pada tahap vasokonstriksi, darah vena 'diperas' ke jantung untuk mempertahankan curah jantung." },
  { k: "Terapi cairan & syok", q: "Tekanan darah yang 'baik' tidak bisa dipakai sebagai satu-satunya ukuran keberhasilan resusitasi karena…", o: ["Tensimeter sering rusak", "Vasokonstriksi bisa mempertahankan tekanan darah sampai kehilangan ± 30% volume", "Tekanan darah tidak berhubungan dengan syok", "Pasien syok selalu hipertensi"], a: 1, p: "Nilai juga nadi, perfusi, urin, kesadaran, dan laktat." },
  { k: "Terapi cairan & syok", q: "Perdarahan kelas IV ATLS ditandai dengan…", o: ["Kehilangan ≤ 15% EBV", "Kehilangan > 40% EBV, nadi > 140, TD turun, letargi", "Nadi 100–120 dengan TD normal", "Urin > 30 ml/jam"], a: 1, p: "Kelas IV butuh protokol transfusi masif." },
  { k: "Terapi cairan & syok", q: "Pasien yang mungkin TIDAK menunjukkan takikardia walau perdarahan bermakna adalah…", o: ["Remaja sehat", "Lansia, atlet, pengguna penyekat beta, atau berpacu jantung", "Ibu hamil trimester I", "Anak 5 tahun"], a: 1, p: "Waspada: takikardia bisa tidak muncul pada kelompok ini." },
  { k: "Terapi cairan & syok", q: "Target urin pada resusitasi cairan dewasa adalah…", o: ["≥ 0,1 ml/kg/jam", "≥ 0,5 ml/kg/jam", "≥ 3 ml/kg/jam", "Tidak perlu diukur"], a: 1, p: "Target: MAP ≥ 65 mmHg, urin ≥ 0,5 ml/kg/jam, CRT < 3 detik, kesadaran membaik, laktat turun." },
  { k: "Terapi cairan & syok", q: "Evaluasi respons cairan yang paling akurat adalah evaluasi…", o: ["Statis (turgor, laboratorium)", "Dinamis (passive leg raising, fluid challenge)", "Berdasarkan berat badan saja", "Berdasarkan keluhan haus"], a: 1, p: "Evaluasi dinamis: hipotensi ortostatik, variasi tekanan nadi, PLR, fluid challenge." },
  { k: "Terapi cairan & syok", q: "Menurut Murphy dkk. (2009), kombinasi tata laksana cairan dengan luaran TERBURUK pada syok septik adalah…", o: ["Resusitasi awal adekuat lalu konservatif", "Resusitasi awal kurang lalu cairan liberal", "Resusitasi awal adekuat lalu liberal", "Tanpa cairan sama sekali"], a: 1, p: "Resusitasi awal adekuat, lalu konservatif setelah syok teratasi, memberi hasil terbaik." },
  { k: "Terapi cairan & syok", q: "Kandungan natrium Ringer laktat adalah sekitar…", o: ["77 mEq/L", "130 mEq/L", "154 mEq/L", "200 mEq/L"], a: 1, p: "RL: Na 130, K 4, Cl 109, Ca 3, laktat 28; NaCl 0,9%: Na 154, Cl 154." },
  { k: "Terapi cairan & syok", q: "Efek samping koloid dibanding kristaloid adalah…", o: ["Edema lebih banyak", "Gangguan koagulasi, gagal ginjal (HES), reaksi anafilaktoid, dan lebih mahal", "Asidosis hiperkloremik", "Hipoglikemia"], a: 1, p: "Koloid awalnya ± ¾ di intravaskular; kristaloid hanya ± ¼–⅓." },
  { k: "Terapi cairan & syok", q: "Estimated blood volume (EBV) dewasa 60 kg adalah sekitar…", o: ["2.000 ml", "4.200 ml", "6.000 ml", "8.400 ml"], a: 1, p: "EBV dewasa 70 ml/kg × 60 kg = 4.200 ml." },
  { k: "Terapi cairan & syok", q: "Penggantian perdarahan dengan kristaloid 2–4× volume darah yang hilang saat ini…", o: ["Tetap dianjurkan untuk semua perdarahan", "Prinsip lama; kristaloid berlebihan menyebabkan koagulopati dilusi, asidosis, hipotermia, dan edema", "Diganti dekstrosa 5%", "Hanya untuk anak"], a: 1, p: "Pada perdarahan ≥ 30% EBV, segera berikan darah/komponen darah." },
  { k: "Terapi cairan & syok", q: "Prioritas utama resusitasi perdarahan masa kini adalah…", o: ["Memberi kristaloid sebanyak mungkin", "Menghentikan sumber perdarahan", "Memberi vasopresor", "Menunggu hasil Hb"], a: 1, p: "Kontrol sumber perdarahan (bebat tekan, bidai pelvis, operasi) adalah prioritas utama." },
  { k: "Terapi cairan & syok", q: "Hipotensi permisif TIDAK berlaku pada pasien dengan…", o: ["Fraktur femur", "Cedera otak", "Luka tusuk abdomen", "Perdarahan pelvis"], a: 1, p: "Pada cedera otak, hipotensi memperberat cedera sekunder; target TD sistolik ≥ 100–110." },
  { k: "Terapi cairan & syok", q: "Dosis asam traneksamat pada perdarahan trauma adalah…", o: ["1 g IV dalam 10 menit (< 3 jam setelah cedera), lalu 1 g dalam 8 jam", "100 mg IV sekali", "5 g per oral", "1 g IV tiap jam selama 24 jam"], a: 0, p: "Berdasarkan CRASH-2; sebaiknya diberikan < 3 jam setelah cedera." },
  { k: "Terapi cairan & syok", q: "Bolus awal kristaloid hangat pada pasien perdarahan dewasa menurut ATLS 10 adalah…", o: ["250 ml", "1 L", "3 L", "5 L"], a: 1, p: "1 L dewasa (anak 20 ml/kg), lalu nilai respons: cepat, sementara, atau minimal." },
  { k: "Terapi cairan & syok", q: "Pasien perdarahan dengan respons sementara atau tanpa respons terhadap bolus kristaloid sebaiknya…", o: ["Diberi kristaloid 4 L lagi", "Segera transfusi, aktifkan protokol transfusi masif, kontrol perdarahan definitif", "Diobservasi 6 jam", "Diberi vasopresor saja"], a: 1, p: "Masih syok setelah bolus → darah segera dan kontrol perdarahan (operasi)." },
  { k: "Terapi cairan & syok", q: "Posisi syok (angkat tungkai) sebaiknya DIHINDARI pada…", o: ["Pasien dehidrasi", "Cedera kepala, fraktur pelvis/tungkai, atau sesak", "Pasien sinkop vasovagal", "Pasien syok anafilaktik tanpa sesak"], a: 1, p: "Posisi Trendelenburg (kepala lebih rendah) juga tidak dianjurkan." },
  { k: "Terapi cairan & syok", q: "Akses vena yang relatif tidak kolaps dan bisa dipakai bila vena perifer lain sudah kolaps adalah…", o: ["Vena dorsalis pedis", "Vena jugularis eksterna", "Vena safena kecil", "Vena digitalis"], a: 1, p: "Vena jugularis eksterna mudah terlihat dengan kepala lebih rendah; tidak untuk pasien dengan proteksi servikal." },
  { k: "Terapi cairan & syok", q: "Kanula 18 G berwarna…", o: ["Oranye", "Abu-abu", "Hijau", "Merah muda"], a: 2, p: "14 G oranye, 16 G abu-abu, 18 G hijau, 20 G merah muda, 22 G biru, 24 G kuning." },
  { k: "Terapi cairan & syok", q: "Pemasangan infus di vena kaki pada dewasa sebaiknya dihindari karena…", o: ["Lebih nyeri", "Vena tungkai mudah trombosis/tromboemboli dan menghambat mobilisasi", "Aliran terlalu cepat", "Tidak bisa untuk transfusi"], a: 1, p: "Mulai dari distal tangan/lengan; hindari lipatan sendi untuk infus jangka panjang." },
  { k: "Terapi cairan & syok", q: "Empat D dalam konsep 'cairan adalah obat' adalah…", o: ["Drug, Dosing, Duration, De-escalation", "Diagnose, Drip, Diuresis, Discharge", "Dextrose, Dose, Drain, Diet", "Dehydration, Deficit, Drip, Dialysis"], a: 0, p: "Pilih jenis tepat, berapa banyak dan cepat, berapa lama, dan kapan dikurangi/dihentikan." },
  { k: "Terapi cairan & syok", q: "Fase 'E' pada konsep ROSE terapi cairan adalah…", o: ["Emergency", "Evakuasi (de-eskalasi) — mobilisasi cairan berlebih", "Ekspansi volume", "Elektrolit"], a: 1, p: "R resusitasi (menit), O optimalisasi (jam), S stabilisasi (hari), E evakuasi (hari–minggu)." },
  { k: "Terapi cairan & syok", q: "Perbedaan cairan rumatan dengan cairan resusitasi adalah…", o: ["Rumatan bersifat hipotonis, mengandung glukosa dan K⁺, tidak untuk bolus resusitasi", "Rumatan selalu NaCl 0,9%", "Keduanya sama", "Rumatan dipakai untuk bolus syok"], a: 0, p: "Jangan memakai cairan rumatan untuk bolus resusitasi." },
  { k: "Terapi cairan & syok", q: "Menurut International Fluid Academy, mengganti defisit puasa dengan 'rumatan × jam puasa' seluruhnya…", o: ["Tetap wajib", "Tidak perlu karena dengan puasa modern (cairan jernih s/d 2 jam) defisitnya kecil", "Harus dikalikan dua", "Diganti koloid"], a: 1, p: "Ini salah satu 'prosedur standar' yang menghasilkan kelebihan cairan." },
);
// Bank sampai 16 Des 2026 (477 soal) — dipakai untuk kuis, battle & boss bertanggal 12–16 Des agar tetap konsisten
const SOAL_N_1216 = SOAL.length;
// ---------------- SOAL TAMBAHAN v1.40 (dari materi dr. Hj. Khairunnisai T., SpAn-TI, Subsp.N.An(K)) ----------------
SOAL.push(
  // ===== Sejarah, Ruang Lingkup & Keselamatan Pasien (materi dr. Hj. Khairunnisai T., v1.40) =====
  { k: "Sejarah & keselamatan pasien", q: "Tanggal 16 Oktober 1846 (Ether Day) dikenang sebagai kelahiran anestesi modern karena pada hari itu…", o: ["Horace Wells memakai N₂O untuk cabut gigi", "W. T. G. Morton berhasil mendemonstrasikan anestesi eter di Massachusetts General Hospital", "James Young Simpson memakai kloroform pada persalinan", "Crawford Long mengangkat tumor leher dengan eter"], a: 1, p: "Demonstrasi publik eter oleh Morton bersama ahli bedah John Collins Warren di MGH memperkenalkan anestesi eter kepada dunia kedokteran." },
  { k: "Sejarah & keselamatan pasien", q: "Tokoh yang dikenal sebagai pelopor dinitrogen oksida (N₂O) untuk pencabutan gigi pada 1844 adalah…", o: ["Crawford Long", "Horace Wells", "John Snow", "Carl Koller"], a: 1, p: "Horace Wells, dokter gigi, memakai N₂O untuk cabut gigi. Demonstrasi publiknya tidak berhasil meyakinkan para dokter." },
  { k: "Sejarah & keselamatan pasien", q: "Crawford Long sudah memakai eter untuk mengangkat tumor leher pada 1842, tetapi pengakuannya terlambat karena…", o: ["Pasiennya meninggal", "Ia baru memublikasikan pengalamannya pada 1849", "Ia memakai kloroform, bukan eter", "Ia bukan dokter"], a: 1, p: "Long baru menerbitkan pengalamannya tahun 1849, setelah demonstrasi Morton (1846)." },
  { k: "Sejarah & keselamatan pasien", q: "James Young Simpson (Edinburgh, November 1847) dikenal karena…", o: ["Memperkenalkan kurare", "Memakai kloroform sebagai anestetik, terutama dalam obstetri", "Melakukan spinal anestesi pertama", "Mendirikan ICU pertama"], a: 1, p: "Simpson memakai kloroform terutama untuk obstetri dan mempopulerkan istilah anaesthesia dan anaesthetic." },
  { k: "Sejarah & keselamatan pasien", q: "Tokoh yang sering dipandang sebagai dokter anestesi profesional pertama, yang juga memberi kloroform kepada Ratu Victoria saat persalinan, adalah…", o: ["John Snow", "William Morton", "August Bier", "Bjørn Ibsen"], a: 0, p: "John Snow meneliti eter dan kloroform serta memperbaiki ketepatan cara pemberiannya." },
  { k: "Sejarah & keselamatan pasien", q: "Mandragora dan spons soporifik (spongia soporifera) ditinggalkan sebagai obat bius karena…", o: ["Terlalu mahal", "Hasilnya tidak dapat diandalkan — dosisnya tidak terukur", "Dilarang gereja", "Menyebabkan hipertermia maligna"], a: 1, p: "Pesan sejarahnya: obat yang dosisnya tidak terukur tidak mungkin aman." },
  { k: "Sejarah & keselamatan pasien", q: "Agen inhalasi yang ditinggalkan karena hepatotoksisitas berat (jarang, berbasis reaksi imun) adalah…", o: ["Sevofluran", "Desfluran", "Halotan", "Isofluran"], a: 2, p: "Halotan digantikan enfluran pada 1970-an; enfluran lalu digantikan isofluran karena dapat memicu kejang." },
  { k: "Sejarah & keselamatan pasien", q: "Agen inhalasi berfluorin yang kurang menyengat sehingga cocok untuk induksi inhalasi adalah…", o: ["Desfluran", "Sevofluran", "Enfluran", "Halotan"], a: 1, p: "Desfluran dan sevofluran (1990-an) kelarutannya rendah; sevofluran kurang menyengat sehingga cocok untuk induksi inhalasi." },
  { k: "Sejarah & keselamatan pasien", q: "Era anestesi lokal dimulai ketika Carl Koller (1884) memakai…", o: ["Lidokain untuk blok saraf", "Tetes mata kokain", "Prokain untuk spinal", "Bupivakain untuk epidural"], a: 1, p: "Kokain diisolasi Niemann (1860); Koller memakainya sebagai tetes mata. Toksisitas kokain mendorong pencarian anestetik lokal yang lebih aman." },
  { k: "Sejarah & keselamatan pasien", q: "Riwayat toksisitas kokain di awal era anestesi lokal menjadi alasan bahwa sekarang…", o: ["Anestetik lokal tidak boleh dipakai", "Dosis maksimal anestetik lokal harus selalu diperhitungkan", "Anestesi lokal hanya untuk mata", "Semua anestetik lokal harus dicampur kokain"], a: 1, p: "Dari kokain lahir procaine, lidocaine, bupivacaine, ropivacaine — tetapi dosis maksimal tetap wajib dihitung." },
  { k: "Sejarah & keselamatan pasien", q: "Operasi pertama dengan anestesi spinal (16 Agustus 1898, Kiel) dilakukan oleh…", o: ["Carl Koller", "August Bier", "Carl Ludwig Schleich", "Oskar Kreis"], a: 1, p: "Schleich membakukan anestesi infiltrasi; Oskar Kreis (1900) memakai spinal untuk nyeri persalinan." },
  { k: "Sejarah & keselamatan pasien", q: "Penambahan balon (cuff) pada pipa endotrakea oleh Guedel dan Waters (1932) penting karena…", o: ["Pipa jadi lebih murah", "Memungkinkan ventilasi tekanan positif", "Menggantikan laringoskop", "Mencegah hipotermia"], a: 1, p: "Pada era yang sama Macintosh memperkenalkan laringoskopi langsung dengan bilah lengkung di valekula." },
  { k: "Sejarah & keselamatan pasien", q: "Obat induksi intravena yang dipakai klinis sejak 1977 dengan pemulihan jauh lebih cepat adalah…", o: ["Thiopental", "Propofol", "Ketamin", "Diazepam"], a: 1, p: "Barbiturat (thiopental, dipopulerkan John Lundy) dipakai sejak 1932; propofol sejak 1977." },
  { k: "Sejarah & keselamatan pasien", q: "Pelumpuh otot seperti kurare meningkatkan keamanan anestesi karena…", o: ["Pasien tidak perlu ventilasi", "Anestesi umum dapat diberikan pada tingkat lebih ringan", "Kebutuhan analgesik menjadi nol", "Pasien bisa langsung pulang"], a: 1, p: "Sebelumnya relaksasi otot hanya dicapai dengan anestesi inhalasi yang dalam." },
  { k: "Sejarah & keselamatan pasien", q: "Harold Griffith dan Enid Johnson (Montreal, 1942) dikenal karena…", o: ["Memperkenalkan kurare (Intocostrin) dalam anestesi klinis", "Menemukan suksinilkolin", "Mendirikan APSF", "Membuat WHO checklist"], a: 0, p: "Griffith juga memperkenalkan ruang pemulihan dan perawatan intensif di Kanada." },
  { k: "Sejarah & keselamatan pasien", q: "Terapi intensif lahir dari epidemi polio Kopenhagen 1952 ketika Bjørn Ibsen menemukan banyak kematian akibat…", o: ["Perdarahan", "Retensi CO₂ — lalu mengusulkan trakeostomi dan ventilasi tekanan positif", "Sepsis", "Hipoglikemia"], a: 1, p: "Ratusan mahasiswa memompa udara secara manual bergantian; pada 1953 Ibsen mendirikan ICU multidisiplin." },
  { k: "Sejarah & keselamatan pasien", q: "Anesthesia Patient Safety Foundation (APSF) yang didirikan tahun 1985 memiliki visi…", o: ["Anestesi tanpa obat", "Tidak ada pasien yang dirugikan oleh anestesi", "Semua operasi dengan anestesi regional", "Menghapus anestesi umum"], a: 1, p: "Era keselamatan pasien: APSF (1985), standar pemantauan Harvard (1986), WHO Surgical Safety Checklist (2009)." },
  { k: "Sejarah & keselamatan pasien", q: "Yang BUKAN ruang lingkup pelayanan anestesiologi menurut PNPK adalah…", o: ["Sedasi untuk prosedur di luar kamar operasi", "Terapi intensif pasien sakit kritis", "Penatalaksanaan nyeri akut dan kronik", "Melakukan insisi dan tindakan pembedahan"], a: 3, p: "Ruang lingkup: perioperatif, sedasi, anestesi regional, populasi khusus, terapi intensif, nyeri dan resusitasi. Pembedahan adalah tugas tim bedah." },
  { k: "Sejarah & keselamatan pasien", q: "Prinsip bioetika 'tidak menimbulkan cedera yang dapat dicegah' disebut…", o: ["Beneficence", "Nonmaleficence", "Justice", "Autonomy"], a: 1, p: "Empat kaidah: menghormati otonomi, berbuat baik (beneficence), tidak merugikan (nonmaleficence), keadilan (justice)." },
  { k: "Sejarah & keselamatan pasien", q: "Keluarga pasien meminta dokter muda menjelaskan risiko anestesi lalu menandatangani persetujuan. Tindakan paling tepat adalah…", o: ["Jelaskan semua risiko dan minta tanda tangan", "Menolak bicara dengan keluarga", "Jelaskan hal umum, lalu hubungkan dengan dokter penanggung jawab", "Minta perawat yang menandatangani"], a: 2, p: "Dokter muda tidak mengambil persetujuan tindakan secara mandiri; persetujuan dijelaskan dan diambil oleh dokter." },
  { k: "Sejarah & keselamatan pasien", q: "Sikap yang sesuai batas kewenangan dokter muda adalah…", o: ["Memperkenalkan diri sebagai dokter", "Memotret monitor pasien untuk media sosial edukasi", "Memperkenalkan diri sebagai dokter muda dan bertindak di bawah supervisi", "Mengubah dosis obat bila yakin"], a: 2, p: "Dokter muda tidak memberi obat, mengubah dosis, atau mengambil persetujuan secara mandiri, dan segera melapor bila ada kejanggalan." },
  { k: "Sejarah & keselamatan pasien", q: "Cara identifikasi pasien yang benar sebelum dibawa ke kamar operasi adalah…", o: ["Panggil nama pasien lalu tunggu jawaban 'ya'", "Cocokkan nomor tempat tidur", "Pasien menyebutkan sendiri nama lengkap dan tanggal lahir, lalu dicocokkan dengan gelang dan rekam medis", "Tanya jenis operasi ke perawat"], a: 2, p: "Minimal dua identitas. Nomor kamar atau tempat tidur bukan identitas." },
  { k: "Sejarah & keselamatan pasien", q: "Pada pasien yang tidak sadar, tersedasi, atau anak kecil, identifikasi dilakukan dengan…", o: ["Tidak perlu identifikasi", "Mencocokkan gelang dengan rekam medis dan konfirmasi ke keluarga atau petugas yang menyerahkan", "Melihat nomor tempat tidur", "Menunggu pasien sadar"], a: 1, p: "Pasien yang tidak dapat menyebutkan identitasnya tetap diidentifikasi dengan minimal dua identitas." },
  { k: "Sejarah & keselamatan pasien", q: "Prinsip lima benar setiap kali memberi obat adalah benar…", o: ["Pasien, obat, dosis, rute, waktu", "Pasien, dokter, ruangan, obat, harga", "Obat, merek, dosis, rute, alat", "Pasien, diagnosis, obat, dosis, keluarga"], a: 0, p: "Benar pasien, obat, dosis, rute, dan waktu." },
  { k: "Sejarah & keselamatan pasien", q: "Dokter muda menyentuh monitor dan tiang infus di samping pasien, lalu menuju meja obat tanpa cuci tangan. Momen yang terlewat adalah…", o: ["Sebelum menyentuh pasien", "Sebelum tindakan aseptik", "Setelah terpapar cairan tubuh", "Setelah menyentuh lingkungan pasien"], a: 3, p: "Momen kelima (setelah menyentuh lingkungan pasien) paling sering terlewat." },
  { k: "Sejarah & keselamatan pasien", q: "Lama kebersihan tangan dengan alcohol-based handrub adalah sekitar…", o: ["5–10 detik", "20–30 detik", "40–60 detik", "2 menit"], a: 1, p: "Handrub 20–30 detik; sabun dan air 40–60 detik bila tangan kotor atau terkena cairan tubuh." },
  { k: "Sejarah & keselamatan pasien", q: "Pada WHO Surgical Safety Checklist, time out dilakukan…", o: ["Sebelum induksi anestesi", "Sebelum insisi kulit", "Sebelum pasien keluar kamar operasi", "Saat tiba di ruang pulih"], a: 1, p: "Sign in sebelum induksi, time out sebelum insisi kulit, sign out sebelum pasien keluar kamar operasi." },
  { k: "Sejarah & keselamatan pasien", q: "Pengecekan mesin dan obat anestesi, pulse oximeter terpasang, alergi, serta risiko jalan napas sulit dikonfirmasi pada tahap…", o: ["Sign in", "Time out", "Sign out", "Serah terima ruang pulih"], a: 0, p: "Sign in sebelum induksi: identitas, lokasi, persetujuan, mesin dan obat, pulse oximeter, alergi, risiko jalan napas sulit dan perdarahan." },
  { k: "Sejarah & keselamatan pasien", q: "Hitungan instrumen dan kasa serta pelabelan spesimen dikonfirmasi pada tahap…", o: ["Sign in", "Time out", "Sign out", "Kunjungan praanestesi"], a: 2, p: "Sign out sebelum pasien keluar kamar operasi." },
  { k: "Sejarah & keselamatan pasien", q: "Bila saat time out ada anggota tim (termasuk dokter muda) yang ragu tentang identitas atau lokasi operasi, maka…", o: ["Diam karena bukan wewenangnya", "Tindakan dihentikan sampai keraguan terselesaikan", "Operasi tetap dilanjutkan, dicatat setelahnya", "Lapor setelah operasi selesai"], a: 1, p: "Time out bukan formalitas; dokter muda pun berhak dan wajib menyampaikan keraguan." },
  { k: "Sejarah & keselamatan pasien", q: "Obat yang salah sudah ada di spuit tetapi disadari sebelum disuntikkan. Jenis insiden ini adalah…", o: ["Kondisi potensial cedera (KPC)", "Kejadian nyaris cedera (KNC)", "Kejadian tidak cedera (KTC)", "Kejadian sentinel"], a: 1, p: "KNC = belum terpapar ke pasien. KTC = sudah terpapar tanpa cedera. KTD = cedera. Sentinel = kematian atau cedera serius." },
  { k: "Sejarah & keselamatan pasien", q: "Obat yang salah terlanjur disuntikkan, tetapi pasien tidak mengalami efek apa pun. Jenis insidennya adalah…", o: ["Kondisi potensial cedera", "Kejadian nyaris cedera", "Kejadian tidak cedera", "Kejadian sentinel"], a: 2, p: "Sudah terpapar ke pasien tetapi tidak menimbulkan cedera." },
  { k: "Sejarah & keselamatan pasien", q: "Dua ampul berlabel mirip diletakkan berdampingan di troli obat, belum ada yang salah ambil. Ini termasuk…", o: ["Kondisi potensial cedera (KPC)", "Kejadian nyaris cedera (KNC)", "Kejadian tidak diharapkan (KTD)", "Kejadian sentinel"], a: 0, p: "KPC: belum terjadi insiden, tetapi ada kondisi yang berpotensi menimbulkan cedera." },
  { k: "Sejarah & keselamatan pasien", q: "Operasi pada pasien atau lokasi yang salah termasuk…", o: ["Kondisi potensial cedera", "Kejadian nyaris cedera", "Kejadian tidak cedera", "Kejadian sentinel"], a: 3, p: "Kejadian sentinel = KTD dengan kematian atau cedera serius. Insiden dilaporkan untuk dipelajari, bukan untuk mencari siapa yang salah." },
  { k: "Sejarah & keselamatan pasien", q: "Persiapan diri yang BENAR sebelum memasuki kamar operasi adalah…", o: ["Datang tepat saat operasi dimulai", "Tetap memakai cincin asal dibungkus sarung tangan", "Datang lebih awal, ganti baju kamar operasi, lepas perhiasan, kuku pendek tanpa cat", "Memakai baju dari luar ditutup jas"], a: 2, p: "Penutup kepala menutup seluruh rambut dan masker menutup hidung serta mulut." },
  { k: "Sejarah & keselamatan pasien", q: "Pasien bertanya mengapa nama dan tanggal lahirnya ditanyakan berulang kali. Penjelasan yang tepat adalah…", o: ["Karena petugas lupa", "Pertanyaan sengaja diulang di setiap tahap untuk memastikan ia mendapat tindakan yang benar", "Karena rekam medis hilang", "Untuk mengetes ingatan pasien sebelum dibius"], a: 1, p: "Komunikasi yang jelas dengan pasien dan tim adalah bagian dari keselamatan pasien." },
  // ===== Dasar-dasar & Interpretasi EKG (materi dr. Hj. Khairunnisai T., v1.40) =====
  { k: "EKG & aritmia", q: "Pemacu utama jantung yang terletak di atrium kanan dengan laju intrinsik 60–100 kali per menit adalah…", o: ["Nodus AV", "Nodus SA", "Berkas His", "Serabut Purkinje"], a: 1, p: "Laju intrinsik: nodus SA 60–100, nodus AV/junctional 40–60, serabut Purkinje/ventrikel 20–40 kali per menit." },
  { k: "EKG & aritmia", q: "Struktur konduksi yang menahan impuls sebentar agar ventrikel sempat terisi adalah…", o: ["Nodus SA", "Nodus AV", "Cabang berkas kanan", "Serabut Purkinje"], a: 1, p: "Penundaan di nodus AV tercermin pada interval PR." },
  { k: "EKG & aritmia", q: "Gelombang T pada EKG menggambarkan…", o: ["Depolarisasi atrium", "Depolarisasi ventrikel", "Repolarisasi ventrikel", "Konduksi melalui nodus AV"], a: 2, p: "P = depolarisasi atrium, QRS = depolarisasi ventrikel, T = repolarisasi ventrikel." },
  { k: "EKG & aritmia", q: "Pada kertas EKG standar (25 mm/detik, 10 mm/mV), satu kotak kecil setara…", o: ["0,02 detik dan 0,05 mV", "0,04 detik dan 0,1 mV", "0,20 detik dan 0,5 mV", "1 detik dan 1 mV"], a: 1, p: "Satu kotak kecil 0,04 detik dan 0,1 mV; satu kotak besar 0,20 detik dan 0,5 mV." },
  { k: "EKG & aritmia", q: "Kotak kalibrasi standar EKG yang benar adalah setinggi…", o: ["5 mm = 1 mV", "10 mm = 1 mV", "20 mm = 1 mV", "10 mm = 0,5 mV"], a: 1, p: "Kalibrasi 10 mm setara 1 mV dengan kecepatan kertas 25 mm per detik." },
  { k: "EKG & aritmia", q: "Elektroda lengan kanan dan kiri yang tertukar membuat…", o: ["Sandapan V1 terbalik", "Sandapan I terbalik dan aVR dapat tampak positif", "Semua sandapan datar", "Gelombang P hilang"], a: 1, p: "Pada irama sinus normalnya sandapan I positif dan aVR negatif." },
  { k: "EKG & aritmia", q: "Elektroda V4 dipasang di…", o: ["Sela iga IV tepi kanan sternum", "Sela iga IV tepi kiri sternum", "Sela iga V garis midklavikula kiri", "Garis midaksila setinggi V4"], a: 2, p: "V1 sela iga IV kanan sternum, V2 sela iga IV kiri sternum, V3 di tengah V2–V4, V4 sela iga V midklavikula, V5 aksila anterior, V6 midaksila." },
  { k: "EKG & aritmia", q: "Elektroda V1 dan V2 yang terpasang terlalu tinggi dapat…", o: ["Meniru infark lama atau pola Brugada", "Memperlebar QRS", "Memanjangkan PR", "Menghilangkan gelombang T"], a: 0, p: "Cari sudut Louis untuk menemukan sela iga II, lalu hitung turun sampai sela iga IV." },
  { k: "EKG & aritmia", q: "Sandapan yang melihat dinding inferior jantung adalah…", o: ["V1 dan V2", "I, aVL, V5, V6", "II, III, aVF", "V3 dan V4"], a: 2, p: "Inferior umumnya arteri koronaria kanan; resiprokal tampak di aVL dan I." },
  { k: "EKG & aritmia", q: "Sandapan lateral (I, aVL, V5, V6) umumnya menggambarkan wilayah arteri…", o: ["Koronaria kanan", "Sirkumfleksa atau cabang diagonal", "Hanya LAD proksimal", "Arteri pulmonalis"], a: 1, p: "Septal V1–V2 dan anterior V3–V4 adalah wilayah LAD." },
  { k: "EKG & aritmia", q: "Ciri irama sinus adalah…", o: ["P tegak di II, terbalik di aVR, setiap P diikuti QRS", "P tidak tampak dan QRS sempit", "QRS lebar tanpa P", "RR tidak teratur tanpa P"], a: 0, p: "QRS sempit tanpa P (atau P terbalik di II) = junctional; QRS lebar tanpa P = idioventrikular; RR tidak teratur tanpa P = FA." },
  { k: "EKG & aritmia", q: "Pada irama teratur, jarak antar-R empat kotak besar berarti frekuensi jantung…", o: ["60 kali per menit", "75 kali per menit", "100 kali per menit", "150 kali per menit"], a: 1, p: "300 dibagi jumlah kotak besar antar-R: 300 ÷ 4 = 75." },
  { k: "EKG & aritmia", q: "Jarak RR teratur tepat tiga kotak besar. Frekuensinya…", o: ["75 kali per menit", "100 kali per menit", "150 kali per menit", "300 kali per menit"], a: 1, p: "300 ÷ 3 = 100 kali per menit." },
  { k: "EKG & aritmia", q: "Cara menghitung frekuensi pada irama TIDAK teratur adalah…", o: ["300 dibagi kotak besar", "1500 dibagi kotak kecil", "Jumlah gelombang R dalam 6 detik × 10", "Jumlah gelombang P × 4"], a: 2, p: "Enam detik setara 30 kotak besar; misalnya 10 R dalam 6 detik ≈ 100 kali per menit." },
  { k: "EKG & aritmia", q: "Sandapan I negatif dan aVF positif menunjukkan…", o: ["Aksis normal", "Deviasi aksis kiri", "Deviasi aksis kanan", "Aksis ekstrem"], a: 2, p: "Pikirkan hipertrofi ventrikel kanan, emboli paru, atau elektroda tertukar." },
  { k: "EKG & aritmia", q: "Sandapan I positif tetapi aVF negatif, lalu sandapan II positif. Kesimpulannya…", o: ["Aksis masih normal", "Deviasi aksis kiri", "Deviasi aksis kanan", "Aksis ekstrem"], a: 0, p: "I positif dan aVF negatif: lihat II. II positif = masih normal (aksis normal dewasa −30° sampai +90°); II negatif = deviasi kiri." },
  { k: "EKG & aritmia", q: "Interval PR normal adalah…", o: ["< 0,12 detik", "0,12–0,20 detik", "0,20–0,30 detik", "> 0,30 detik"], a: 1, p: "PR 3–5 kotak kecil. Memanjang = blok AV derajat 1; memendek = pre-eksitasi atau irama junctional." },
  { k: "EKG & aritmia", q: "QRS normal lebarnya…", o: ["Kurang dari 0,12 detik (< 3 kotak kecil)", "0,12–0,20 detik", "Lebih dari 0,20 detik", "Tepat 5 kotak kecil"], a: 0, p: "QRS melebar: blok berkas cabang, irama ventrikel, hiperkalemia, pre-eksitasi." },
  { k: "EKG & aritmia", q: "Bahaya utama QTc yang memanjang adalah…", o: ["Blok AV total", "Torsades de pointes", "Fibrilasi atrium", "Bradikardia sinus"], a: 1, p: "QTc normal < 450 ms (laki-laki), < 460 ms (perempuan). Penyebab: obat, hipokalemia, hipokalsemia, kelainan bawaan." },
  { k: "EKG & aritmia", q: "Kriteria elevasi ST di sandapan selain V2–V3 adalah minimal…", o: ["0,5 mm di satu sandapan", "1 mm di dua sandapan berdekatan", "2 mm di satu sandapan", "5 mm di semua sandapan"], a: 1, p: "Khusus V2–V3: ≥ 2 mm laki-laki ≥ 40 th, ≥ 2,5 mm laki-laki < 40 th, ≥ 1,5 mm perempuan." },
  { k: "EKG & aritmia", q: "Depresi ST di V1 sampai V3 dapat menandakan infark…", o: ["Inferior", "Posterior", "Septal", "Lateral tinggi"], a: 1, p: "Rekam V7–V9 untuk mencari infark posterior bila klinis mendukung." },
  { k: "EKG & aritmia", q: "Irama henti jantung yang dapat dikejut (shockable) adalah…", o: ["Asistol dan PEA", "VF dan VT tanpa nadi", "Bradikardia sinus dan blok AV total", "PEA dan VT tanpa nadi"], a: 1, p: "VF dan VT tanpa nadi dapat dikejut; asistol dan PEA tidak." },
  { k: "EKG & aritmia", q: "Pasien tidak sadar, tidak bernapas, nadi karotis tidak teraba, tetapi monitor menampilkan irama teratur 75 kali per menit dengan P, QRS, dan T normal. Tindakan pertama adalah…", o: ["Memantau karena irama tampak normal", "Memulai RJP sekarang", "Defibrilasi secepatnya", "Memberi atropin"], a: 1, p: "Ini PEA — irama terorganisasi tanpa nadi. Periksa pasien sebelum monitor." },
  { k: "EKG & aritmia", q: "Pada asistol atau PEA, epinefrin 1 mg diberikan…", o: ["Setelah 3 kali kejut gagal", "Sesegera mungkin, ulangi tiap 3–5 menit", "Hanya bila irama berubah menjadi VF", "Tidak diberikan"], a: 1, p: "Pada VF/pVT epinefrin diberikan setelah kejut awal gagal; amiodaron 300 mg lalu 150 mg bila VF menetap." },
  { k: "EKG & aritmia", q: "Atrial flutter dikenali dari…", o: ["RR tidak teratur tanpa P", "Gelombang gigi gergaji di II, III, dan aVF", "PR memanjang tetap", "QRS lebar bentuk berubah-ubah"], a: 1, p: "Laju atrium sekitar 300 kali per menit." },
  { k: "EKG & aritmia", q: "Takikardia QRS lebar yang belum jelas jenisnya sebaiknya…", o: ["Dianggap SVT dan diberi verapamil", "Dianggap VT dahulu", "Diobservasi saja", "Diberi diltiazem"], a: 1, p: "Jangan beri verapamil atau diltiazem pada QRS lebar yang belum jelas." },
  { k: "EKG & aritmia", q: "Tanda takikardia TIDAK stabil yang menjadi indikasi kardioversi tersinkronisasi segera adalah…", o: ["Pusing ringan dengan TD normal", "Hipotensi, penurunan kesadaran akut, tanda syok, nyeri dada iskemik, atau gagal jantung akut", "Nadi 110 kali per menit", "Berdebar tanpa keluhan lain"], a: 1, p: "Takikardia biasanya menjadi penyebab ketidakstabilan bila laju ≥ 150 kali per menit." },
  { k: "EKG & aritmia", q: "Pasien SVT dengan TD 120/80 dan sadar penuh. Tindakan pertama adalah…", o: ["Kardioversi 200 J", "Manuver vagal, lalu adenosin 6 mg bolus cepat", "Amiodaron 300 mg", "Atropin 1 mg"], a: 1, p: "Adenosin 6 mg bolus cepat, lalu 12 mg bila perlu; kontraindikasi pada asma." },
  { k: "EKG & aritmia", q: "Fibrilasi atrium dengan TD 70/40 dan kesadaran menurun ditangani dengan…", o: ["Manuver vagal", "Adenosin 6 mg", "Kardioversi tersinkronisasi, mulai minimal 200 J", "Observasi"], a: 2, p: "FA tidak stabil: kardioversi tersinkronisasi minimal 200 J; SVT dan VT monomorfik mulai 100 J." },
  { k: "EKG & aritmia", q: "Blok AV dengan PR makin panjang lalu satu QRS hilang disebut…", o: ["Blok AV derajat 1", "Mobitz I (Wenckebach)", "Mobitz II", "Blok AV total"], a: 1, p: "Mobitz II: PR tetap, QRS hilang tiba-tiba, berisiko menjadi blok total." },
  { k: "EKG & aritmia", q: "Gelombang P dan QRS berjalan sendiri-sendiri tanpa hubungan adalah gambaran…", o: ["Blok AV derajat 1", "Mobitz I", "Blok AV total (derajat 3)", "Bradikardia sinus"], a: 2, p: "Mobitz II dan blok AV total tetap dirujuk segera walaupun stabil." },
  { k: "EKG & aritmia", q: "Dosis atropin pada bradikardia yang menimbulkan gangguan perfusi adalah…", o: ["0,1 mg, maksimal 0,5 mg", "1 mg IV, ulangi tiap 3–5 menit, maksimal 3 mg", "3 mg sekaligus", "0,02 mg/kg tanpa batas"], a: 1, p: "Bila tidak efektif: pacu jantung transkutan, dopamin 5–20 mcg/kg/menit, atau epinefrin 2–10 mcg/menit." },
  { k: "EKG & aritmia", q: "Pre-eksitasi (Wolff-Parkinson-White) ditandai dengan…", o: ["PR > 0,20 detik", "PR < 0,12 detik, gelombang delta, QRS melebar", "QRS sempit tanpa P", "Elevasi ST difus"], a: 1, p: "Pada pre-eksitasi dengan FA jangan beri obat penghambat nodus AV; kardioversi adalah pilihan." },
  { k: "EKG & aritmia", q: "Pada STEMI inferior (elevasi ST di II, III, aVF), rekaman tambahan yang perlu dibuat adalah…", o: ["V4R untuk mencari infark ventrikel kanan", "Tidak perlu tambahan", "Sandapan aVR terbalik", "Holter 24 jam"], a: 0, p: "Nitrat dapat menjatuhkan tekanan darah bila ventrikel kanan terlibat." },
  { k: "EKG & aritmia", q: "NSTEMI dibedakan dari angina tidak stabil dengan…", o: ["Gambaran EKG saja", "Pemeriksaan troponin", "Rontgen toraks", "Echocardiografi"], a: 1, p: "NSTEMI: troponin meningkat; angina tidak stabil: troponin normal. EKG saja tidak dapat membedakan keduanya." },
  { k: "EKG & aritmia", q: "Depresi ST di II dan V4–V6 disertai elevasi ST di aVR menandakan…", o: ["Normal varian", "Iskemia subendokard luas — risiko tinggi", "Perikarditis", "Hiperkalemia"], a: 1, p: "EKG normal juga tidak menyingkirkan sindrom koroner akut; ulangi bila nyeri menetap atau berulang." },
  { k: "EKG & aritmia", q: "Pada pasien nyeri dada, EKG harus direkam dan dibaca dalam waktu…", o: ["10 menit sejak kontak medis pertama", "30 menit", "1 jam", "Setelah hasil troponin"], a: 0, p: "Target lain: pintu sampai fibrinolisis 30 menit, kontak pertama sampai balon 90 menit (120 menit bila dirujuk)." },
  { k: "EKG & aritmia", q: "Yang dapat dimulai dokter umum pada pasien curiga sindrom koroner akut adalah…", o: ["Aspirin 162–325 mg dikunyah bila tidak ada kontraindikasi", "Oksigen untuk semua pasien", "Nitrat pada pasien hipotensi", "Fibrinolisis tanpa konsultasi"], a: 0, p: "Oksigen hanya bila SpO₂ < 90%; hindari nitrat pada hipotensi, curiga infark ventrikel kanan, atau baru memakai sildenafil." },
  { k: "EKG & aritmia", q: "Saat operasi, monitor menunjukkan 'VT' 190 kali per menit, tetapi gelombang nadi SpO₂ teratur 75, TD 118/70, dan muncul saat alat bedah bekerja. Kemungkinan terbesar adalah…", o: ["VT sejati, beri amiodaron", "Artefak", "Fibrilasi ventrikel", "Henti jantung"], a: 1, p: "Satu irama di EKG, satu nadi yang cocok. Minta operator menghentikan alat sejenak; artefak tidak diberi antiaritmia." },
  { k: "EKG & aritmia", q: "Langkah PERTAMA sebelum mengobati perubahan irama di monitor adalah…", o: ["Memberi antiaritmia", "Melihat pasien dan meraba nadi karotis (maks. 10 detik)", "Mencetak strip EKG", "Mengganti elektroda"], a: 1, p: "Nadi tidak teraba = henti jantung, apa pun irama di monitor: panggil bantuan, mulai RJP." },
  { k: "EKG & aritmia", q: "Sinus takikardia saat operasi sebaiknya ditangani dengan…", o: ["Beta-blocker untuk menurunkan laju", "Mengobati penyebabnya, seperti nyeri, anestesi dangkal, perdarahan, hipoksia, atau hiperkarbia", "Kardioversi", "Adenosin"], a: 1, p: "Obati penyebabnya, bukan lajunya; tetap lapor dokter anestesi." },
  { k: "EKG & aritmia", q: "Pasien 55 tahun pusing ringan, TD 130/80, nadi 88 teratur, PR 0,30 detik, setiap P diikuti QRS. Diagnosis dan tindakannya adalah…", o: ["Blok AV total, pacu jantung segera", "Blok AV derajat 1, tidak perlu atropin atau pacu; telusuri obat dan elektrolit", "Mobitz II, atropin", "SVT, adenosin"], a: 1, p: "Rujuk terencana bila PR sangat panjang, bergejala, atau ada sinkop." },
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

// Soal Bisikan Angel of Wisdom kini disimpan di server (Sheet "Bank Soal Bisikan") dan hanya dikirim ke koas bimbingan DPK terkait.

