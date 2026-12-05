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
<li>Oksigenasi: target <b>SpO₂ 92–98%</b>, hindari hiperoksia</li>
<li>Ventilasi: PaCO₂ 35–45 mmHg</li>
<li>Hemodinamik: <b>MAP ≥65 mmHg</b>, SBP ≥90 mmHg — cairan, vasopresor</li>
<li>EKG 12 lead: STEMI → rujuk/konsul kardiologi segera</li>
<li>Tidak sadar → manajemen suhu tertarget, cegah demam</li>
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
  { q: "Target SpO₂ pasca-ROSC adalah…", o: ["85–90%", "92–98%", "100%", "> 99%"], a: 1, p: "Hindari hipoksia maupun hiperoksia." },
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

// Topik tiap soal (untuk Analisis Kuis). Soal baru boleh langsung diberi properti k: "Topik".
const TOPIK_SOAL = [[0, 6, "Airway"], [7, 21, "Dosis obat"], [22, 27, "Henti jantung & RJP"], [28, 31, "Syok & sepsis"],
  [32, 35, "Kegawatan medis"], [36, 38, "Kegawatan anestesi"], [39, 40, "Kegawatan medis"], [41, 47, "Survey & trauma"],
  [48, 50, "Checklist & keselamatan"], [51, 53, "Pediatri"]];
SOAL.forEach((s, i) => { if (!s.k) { const t = TOPIK_SOAL.find(([a, b]) => i >= a && i <= b); s.k = t ? t[2] : "Lainnya"; } });
