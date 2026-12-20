import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const CASES: CompactCase[] = [
  // 1
  {
    topic: 'Kriteria Diagnosis AKI (KDIGO)',
    v: 'Laki-laki 55 tahun pasca operasi besar memiliki kreatinin dasar 1,0 mg/dL kemarin pagi. Pagi ini kreatinin serum naik menjadi 1,5 mg/dL (naik ≥ 0,3 mg/dL dalam 48 jam atau 1,5× baseline dalam 7 hari), dengan produksi urin 0,4 mL/kgBB/jam selama 7 jam. Sesuai kriteria KDIGO, status pasien saat ini adalah?',
    o: [
      'Penyakit Ginjal Kronis Stadium 5',
      'Variasi laboratorium normal',
      'Acute Kidney Injury (AKI) Stadium 1',
      'AKI Stadium 3',
      'Belum termasuk AKI karena kreatinin masih < 2,0 mg/dL',
    ],
    c: 2,
    e: 'Kriteria KDIGO AKI Stadium 1: kenaikan kreatinin serum ≥ 0,3 mg/dL dalam 48 jam atau 1,5–1,9× nilai dasar dalam 7 hari, atau keluaran urin < 0,5 mL/kgBB/jam selama 6–12 jam.',
  },
  // 2
  {
    topic: 'Membedakan AKI Prerenal vs Intrinsik (ATN)',
    v: 'Seorang pasien datang dengan muntah dan diare hebat 3 hari disertai oliguria dan kenaikan kreatinin dari 0,9 menjadi 2,3 mg/dL. Hasil analisis kimia urin menunjukkan: Natrium urin 8 mEq/L (< 20), Fraksi Ekskresi Natrium (FENa) 0,4% (< 1%), Osmolalitas urin 620 mOsm/kg (> 500), dan rasio BUN:Kreatinin serum 28:1 tanpa silinder granular kotor. Klasifikasi AKI dan langkah terapi utamanya adalah?',
    o: [
      'AKI intrinsik; batasi cairan dan beri furosemid',
      'PGK stadium 5; transplantasi ginjal langsung',
      'GNAPS; terapi kortikosteroid pulse IV',
      'AKI prerenal; kristaloid isotonik',
      'AKI pascarenal; tindakan nefrektomi segera',
    ],
    c: 3,
    e: 'Pada AKI prerenal, nefron masih utuh dan merespons hipoperfusi dengan mereabsorpsi Na⁺ dan air secara maksimal sehingga Na urin < 20 mEq/L, FENa < 1%, urin pekat (> 500 mOsm/kg), dan membaik cepat dengan resusitasi cairan.',
  },
  // 3
  {
    topic: 'AKI Intrinsik: Nekrosis Tubular Akut (ATN)',
    v: 'Laki-laki 62 tahun pasca syok sepsis berkepanjangan mengalami oliguria menetap yang tidak membaik setelah koreksi cairan penuh; kreatinin naik menjadi 4,1 mg/dL. Lab urin: Natrium urin 56 mEq/L (> 40), FENa 3,2% (> 2%), osmolalitas urin 310 mOsm/kg (< 350), dan sedimen urin memperlihatkan silinder granular cokelat kotor ("muddy brown casts"). Diagnosisnya adalah?',
    o: [
      'AKI Pascarenal akibat batu buli',
      'Nekrosis Tubular Akut',
      'AKI Prerenal ringan',
      'Sindrom nefrotik MCD',
      'Proteinuria ortostatik',
    ],
    c: 1,
    e: 'Kerusakan sel epitel tubulus pada ATN menyebabkan hilangnya kemampuan reabsorpsi natrium dan pemekatan urin (FENa > 2%, Na urin > 40 mEq/L, isostenuria) disertai muddy brown granular casts.',
  },
  // 4
  {
    topic: 'Keterbatasan FENa saat Mendapat Diuretik (FEUrea)',
    v: 'Laki-laki 68 tahun dengan gagal jantung kronis yang baru saja mendapat Furosemid IV dosis tinggi 2 jam lalu mengalami kenaikan kreatinin. Karena Furosemid memaksa ekskresi natrium ke urin sehingga nilai FENa bisa meningkat palsu (> 2%) padahal perfusi ginjal prerenal masih menurun, pemeriksaan urin alternatif yang tetap akurat untuk membedakan prerenal vs ATN pada pengguna diuretik adalah?',
    o: [
      'Fraksi Ekskresi Urea',
      'Kadar asam urat darah',
      'Kadar glukosa urin',
      'Kadar bilirubin urin',
      'Tes nitrit',
    ],
    c: 0,
    e: 'Reabsorpsi urea terjadi di tubulus proksimal sehingga relatif tidak dipengaruhi diuretik loop/tiazid; FEUrea < 35% sangat membantu mengonfirmasi azotemia prerenal meski pasien telah menerima furosemid.',
  },
  // 5
  {
    topic: 'AKI Pascarenal (Obstruktif)',
    v: 'Laki-laki 72 tahun datang karena tidak bisa berkemih selama 24 jam, gelisah kesakitan di perut bawah, teraba massa kistik tegang di suprapubik yang nyeri tekan, dan kreatinin serum 4,5 mg/dL. Langkah diagnostik-terapeutik paling cepat dan langsung memulihkan fungsi ginjalnya adalah?',
    o: [
      'Hemodialisis cito sebelum dekompresi buli',
      'Tindakan biopsi ginjal perkutan segera',
      'Pemberian infus albumin 25% secara cepat',
      'Kateter urin/sistostomi dan USG ginjal-buli',
      'Pemberian furosemid 160 mg IV tanpa kateter',
    ],
    c: 3,
    e: 'AKI pascarenal akibat obstruksi leher buli (sering BPH pada pria tua) ditandai distensi buli suprapubik; dekompresi segera dengan kateter Foley (atau pungsi suprapubik bila striktur uretra) umumnya cepat memicu diuresis dan perbaikan LFG.',
  },
  // 6
  {
    topic: 'Diuresis Pasca-Obstruksi (Post-Obstructive Diuresis)',
    v: 'Pasca pemasangan kateter pada pasien retensi urin akut dengan kreatinin 5,2 mg/dL, urin keluar sangat deras mencapai > 350 mL/jam selama 6 jam berturut-turut sehingga pasien mulai pusing dan hipotensi ringan. Hal penting yang wajib dilakukan pada diuresis pasca-obstruksi patologis adalah?',
    o: [
      'Langsung berikan furosemid IV dosis besar',
      'Pantau ketat urin-elektrolit; ganti 50–67% IV',
      'Memasang klem mati selamanya tanpa infus cairan',
      'Hentikan seluruh asupan cairan oral maupun IV',
      'Lakukan sesi hemodialisis emergensi cito',
    ],
    c: 1,
    e: 'Post-obstructive diuresis (produksi urin > 200 mL/jam selama ≥ 2 jam) terjadi akibat diuresis osmotik urea yang menumpuk dan disfungsi pemekatan tubulus sementara; wajib diganti cairan dan elektrolitnya dengan cermat agar tidak terjadi dehidrasi/hipotensi.',
  },
  // 7
  {
    topic: 'Indikasi Mutlak Hemodialisis Cito ("AEIOU")',
    v: 'Laki-laki 60 tahun dengan AKI berat akibat sepsis (produksi urin anuria 24 jam, kreatinin 7,5 mg/dL) datang dengan sesak napas berat (ronki basah halus bilateral penuh di kedua paru, SpO₂ 84% dengan NRM, edema paru akut yang tidak merespons furosemid IV dosis maksimal), pH arteri 7,08, dan kalium serum 7,1 mEq/L dengan gelombang T tinggi runcing di EKG. Langkah penyelamat nyawa yang mutlak diindikasikan segera adalah?',
    o: [
      'Observasi 3 hari menunggu urin keluar',
      'Infus NaCl 0,9% 2 liter bolus cepat',
      'Pemberian antagonis aldosteron spironolakton',
      'Antibiotik oral saja rawat jalan',
      'Hemodialisis cito + penstabil membran jantung',
    ],
    c: 4,
    e: 'Indikasi dialisis darurat (akronim AEIOU): Acidosis metabolik berat refrakter (pH < 7,1), Electrolyte (hiperkalemia berat refrakter), Intoxication tertentu (metanol, etilen glikol, litium, salisilat), Overload cairan refrakter (edema paru), dan Uremia berat (ensefalopati, perikarditis, perdarahan).',
  },
  // 8
  {
    topic: 'Perikarditis Uremikum',
    v: 'Pasien PGK stadium 5 yang belum rutin menjalani dialisis (ureum 260 mg/dL, kreatinin 11 mg/dL) datang dengan nyeri dada tajam pleuritik yang membaik saat duduk condong ke depan dan terdengar suara gesekan perikardium (pericardial friction rub) di prekordium tanpa elevasi ST difus (atau dengan efusi perikardium). Pengobatan definitif kondisi ini adalah?',
    o: [
      'Berikan antibiotik siprofloksasin oral',
      'Berikan diuretik tiazid dosis rendah',
      'Hentikan semua pembatasan cairan harian',
      'Inisiasi atau intensifikasi HD',
      'Mulai suplementasi besi intravena',
    ],
    c: 3,
    e: 'Perikarditis uremikum merupakan indikasi mutlak memulai/mengintensifkan hemodialisis (tanpa heparin agar tidak memicu hemoperikardium/tamponade jantung); OAINS/steroid umumnya tidak efektif sebelum toksin uremik dibersihkan.',
  },
  // 9
  {
    topic: 'Rhabdomiolisis & Mioglobinuria (AKI Induksi Pigmen)',
    v: 'Laki-laki 28 tahun tertimpa reruntuhan bangunan selama 8 jam (crush injury) datang dengan nyeri hebat otot paha, urin berwarna merah-cokelat gelap seperti teh/cola, hasil dipstick urin menunjukkan darah +4 NAMUN pemeriksaan mikroskopis urin HANYA menemukan 1–2 sel darah merah/LPB! Kadar Creatine Kinase (CK) serum 48.000 U/L dan kalium 6,2 mEq/L. Diagnosis dan langkah terapi dini terpenting mencegah ATN berat adalah?',
    o: [
      'Hemolisis autoimun; transfusi darah segera',
      'Sistitis hemoragik; antibiotik oral 5 hari',
      'Rhabdomiolisis; kristaloid agresif + atasi K⁺',
      'Nefrolitiasis obstruksi; tindakan ESWL',
      'Glomerulonefritis akut; terapi steroid',
    ],
    c: 2,
    e: 'Dipstick "blood positive" tanpa eritrosit pada mikroskop urin merupakan petunjuk klasik mioglobinuria (atau hemoglobinuria). Rhabdomiolisis (CK > 5× normal) memicu AKI melalui vasokonstriksi ginjal dan silinder mioglobin toksik; terapi utamanya hidrasi IV dini yang agresif.',
  },
  // 10
  {
    topic: 'Nefropati Terkait Kontras (Contrast-Associated AKI)',
    v: 'Laki-laki 67 tahun penderita DM tipe 2 dan PGK stadium 3b (eGFR 36 mL/menit) dijadwalkan menjalani kateterisasi jantung (angiografi koroner dengan kontras beryodium). Tindakan pencegahan berbasis bukti terkuat untuk menurunkan risiko AKI akibat kontras (CIN) adalah?',
    o: [
      'Berikan antibiotik gentamisin sebagai profilaksis',
      'Beri N-asetilsistein dan manitol sambil puasa',
      'Hidrasi kristaloid IV, kontras minimal, stop NSAID',
      'Hindari angiografi selamanya meski terjadi STEMI',
      'Beri furosemid bolus sebelum kontras saat dehidrasi',
    ],
    c: 2,
    e: 'Ekspansi volume cairan isotonik IV (NaCl 0,9%) sebelum dan sesudah paparan kontras dan membatasi dosis kontras merupakan satu-satunya langkah pencegahan AKI terkait kontras yang terbukti konsisten secara klinis.',
  },
  // 11
  {
    topic: 'Kriteria & Stadium Penyakit Ginjal Kronis (PGK / CKD)',
    v: 'Seorang pasien perempuan 58 tahun memiliki eGFR stabil di angka 38 mL/menit/1,73 m² selama 6 bulan berturut-turut dengan rasio albumin-kreatinin urin (UACR) 420 mg/g kreatinin. Sesuai klasifikasi KDIGO (G dan A), stadium PGK pasien ini adalah?',
    o: [
      'PGK G4 A2',
      'PGK G3b A3',
      'PGK G5 A3',
      'Bukan PGK karena belum cuci darah',
      'PGK G2 A1',
    ],
    c: 1,
    e: 'PGK ditegakkan bila kelainan struktur/fungsi ginjal (eGFR < 60 atau albuminuria ≥ 30 mg/g) menetap ≥ 3 bulan. eGFR 30–44 masuk kategori G3b; UACR > 300 mg/g masuk kategori A3 (albuminuria berat).',
  },
  // 12
  {
    topic: 'Etiologi Tersering PGK Gagal Ginjal Tahap Akhir',
    v: 'Di seluruh dunia termasuk di Indonesia (berdasarkan data Indonesian Renal Registry / IRR), dua penyebab utama tersering yang mendasari pasien Penyakit Ginjal Kronis hingga memerlukan terapi pengganti ginjal (hemodialisis kronis) adalah?',
    o: [
      'Hipertensi dan Diabetes Melitus',
      'Asam urat dan kista simpel',
      'Tumor ginjal dan malaria',
      'Penyakit ginjal polikistik dan lupus',
      'Amiloidosis dan skleroderma',
    ],
    c: 0,
    e: 'Hipertensi dan Diabetes Melitus secara konsisten menjadi dua penyebab terbesar Penyakit Ginjal Tahap Akhir (ESRD) di seluruh dunia maupun di Indonesia.',
  },
  // 13
  {
    topic: 'Anemia pada PGK (Defisiensi Eritropoietin)',
    v: 'Laki-laki 61 tahun penderita PGK stadium 4 (eGFR 20 mL/menit) mengeluh cepat lelah dan pucat. Lab: Hb 8,6 g/dL, MCV 86 fL, MCHC 33% (anemia normokrom normositer), retikulosit rendah, feritin 180 ng/mL, saturasi transferin 24% (status besi cukup). Mekanisme utama dan terapi spesifik anemia pada PGK adalah?',
    o: [
      'Defisiensi vitamin K; injeksi vitamin K IV',
      'Hemolisis autoimun; tindakan splenektomi',
      'Defisiensi eritropoietin; target Hb 15 g/dL',
      'Thalassemia minor; transfusi rutin tiap minggu',
      'Defisiensi EPO; terapi ESA target Hb 10–11,5',
    ],
    c: 4,
    e: 'Anemia normokrom normositer pada PGK lanjut terutama akibat berkurangnya sintesis eritropoietin ginjal; setelah status besi (feritin > 100–200, TSAT > 20%) dipenuhi, diberikan ESA (target Hb 10–11,5 g/dL; JANGAN > 13 g/dL karena meningkatkan risiko stroke/trombosis/kematian).',
  },
  // 14
  {
    topic: 'Gangguan Mineral dan Tulang pada PGK (CKD-MBD)',
    v: 'Pada pasien PGK stadium 4–5 terjadi penurunan ekskresi fosfat oleh ginjal dan kegagalan ginjal mengaktifkan 25(OH)-vitamin D menjadi kalsitriol (1,25-(OH)₂D). Rangkaian gangguan biokimia khas CKD-MBD dan hiperparatiroidisme sekunder yang ditemukan di laboratorium adalah?',
    o: [
      'Fosfat naik, Ca rendah, PTH naik',
      'Kadar fosfat normal disertai hormon PTH nol',
      'Hiperkalsemia berat tanpa gangguan fosfat serum',
      'Kadar kalsitriol aktif meningkat sangat tinggi',
      'Hipofosfatemia, hiperkalsemia, PTH sangat rendah',
    ],
    c: 0,
    e: 'Retensi fosfat (hiperfosfatemia) + defisiensi kalsitriol akibat penurunan 1-alfa-hidroksilase ginjal menyebabkan hipokalsemia yang secara kronis merangsang kelenjar paratiroid menghasilkan hiperparatiroidisme sekunder dan osteodistrofi renal.',
  },
  // 15
  {
    topic: 'Tata Laksana Hiperfosfatemia pada PGK',
    v: 'Pasien PGK stadium 5 (rutin HD 2×/minggu) memiliki kadar fosfat serum 7,2 mg/dL, kalsium 8,3 mg/dL, dan PTH utuh 540 pg/mL disertai keluhan gatal seluruh tubuh. Terapi awal untuk menurunkan kadar fosfat darah agar tidak memicu kalsifikasi vaskular dan perburukan hiperparatiroidisme adalah?',
    o: [
      'Diet rendah fosfat + pengikat fosfat saat makan',
      'Suplemen vitamin D tinggi sebelum turun fosfat',
      'Pemberian suplementasi kalium klorida oral',
      'Infus kalsium glukonas rutin setiap pagi hari',
      'Pemberian furosemid dosis tinggi jangka panjang',
    ],
    c: 0,
    e: 'Pengikat fosfat (kalsium karbonat/asetat atau non-kalsium seperti sevelamer/lantanum) harus diminum tepat saat makan/bersama makanan agar mengikat fosfat makanan di lumen usus sebelum diserap.',
  },
  // 16
  {
    topic: 'Kalsifilaksis (Calciphylaxis)',
    v: 'Perempuan 57 tahun dengan PGK stadium 5 dan hiperparatiroidisme sekunder berat datang dengan bercak kebiruan berpola jala (livedo reticularis) di paha dan perut yang cepat berubah menjadi nodul subkutan keras sangat nyeri dan mengalami ulserasi nekrotik kehitaman. Kondisi mortalitas tinggi akibat kalsifikasi arteriol subkutan ini adalah?',
    o: [
      'Selulitis streptokokus biasa',
      'Eritema nodosum',
      'Herpes zoster',
      'Kalsifilaksis',
      'Pioderma gangrenosum',
    ],
    c: 3,
    e: 'Kalsifilaksis (arteriolopati uremik terkalsifikasi) adalah komplikasi langka namun fatal pada pasien dialisis/PGK dengan gangguan Ca-PO₄-PTH (juga dipicu warfarin); tampak ulkus nekrotik sangat nyeri dengan eskar hitam. Diterapi penghentian kalsium/vitamin D/warfarin, kontrol PO₄/PTH, perawatan luka, dan Natrium tiosulfat IV.',
  },
  // 17
  {
    topic: 'Membedakan AKI vs PGK secara Klinis & USG',
    v: 'Laki-laki 48 tahun datang pertama kali ke IGD tanpa data laboratorium lama, didapatkan kreatinin 6,8 mg/dL dan ureum 165 mg/dL. Petunjuk objektif paling kuat bahwa pasien ini mengalami Penyakit Ginjal Kronis (PGK) ketimbang AKI murni adalah?',
    o: [
      'Adanya temuan edema pitting tungkai bilateral',
      'Kadar hematokrit darah berada pada angka 45%',
      'Nilai kreatinin > 4 mg/dL selalu berarti AKI',
      'Ginjal mengecil < 9 cm, korteks tipis, anemia',
      'Suhu tubuh aksila normal 36,7 derajat Celsius',
    ],
    c: 3,
    e: 'USG ginjal sangat bernilai membedakan AKI dan PGK: ginjal mengecil (< 9 cm), hiperekoik, batas korteks-medula kabur menandakan fibrosis kronis (PGK), meski beberapa PGK (nefropati diabetik, amiloidosis, HIVAN, PKD) tetap berukuran normal atau membesar.',
  },
  // 18
  {
    topic: 'Hipertensi Urgensi vs Hipertensi Emergensi',
    v: 'Laki-laki 58 tahun datang dengan TD 210/120 mmHg, sakit kepala ringan tengkuk terasa kaku, tanpa sesak napas, tanpa nyeri dada, tanpa defisit neurologis fokal, tanpa papiledema pada funduskopi, dan fungsi ginjal/EKG stabil. Klasifikasi dan cara penurunan tekanan darahnya adalah?',
    o: [
      'Hipertensi derajat 1 biasa tanpa perlu terapi',
      'Hipertensi urgensi; turunkan bertahap dengan obat oral',
      'Hipertensi emergensi; turunkan jadi 110/70 dalam 5 menit',
      'Tekanan darah tinggi sementara tanpa obat antihipertensi',
      'Syok hipertensif; berikan resusitasi cairan 3 liter',
    ],
    c: 1,
    e: 'Hipertensi urgensi (≥ 180/120 mmHg tanpa acute target organ damage) diterapi dengan penyesuaian/pemberian obat antihipertensi oral untuk menurunkan TD bertahap dalam 24–48 jam. Nifedipin sublingual dilarang karena memicu penurunan TD mendadak tak terkendali yang menyebabkan iskemia otak/miokard.',
  },
  // 19
  {
    topic: 'Hipertensi Emergensi',
    v: 'Perempuan 60 tahun datang dengan TD 220/130 mmHg disertai sesak napas berat (edema paru akut) atau nyeri dada tertekan (atau defisit neurologis/diseksi aorta/eklampsia). Target umum penurunan Tekanan Arteri Rata-Rata (MAP) pada jam pertama untuk kebanyakan hipertensi emergensi (kecuali diseksi aorta atau stroke) adalah?',
    o: [
      'Turunkan MAP maks 20–25% di jam pertama',
      'Observasi ketat selama 1 minggu tanpa obat',
      'Naikkan tekanan darah terlebih dahulu',
      'Berikan kaptopril sublingual lalu pulangkan',
      'Turunkan 80% hingga normal dalam 10 menit',
    ],
    c: 0,
    e: 'Pada hipertensi emergensi, penurunan TD dilakukan via jalur IV terkendali: maksimal 25% dalam jam pertama untuk menjaga autoregulasi perfusi serebral/renal/koroner (pengecualian diseksi aorta akut yang diturunkan cepat TDS < 120 mmHg dalam 20 menit).',
  },
  // 20
  {
    topic: 'Hipertensi Renovaskular (Stenosis Arteri Renalis)',
    v: 'Perempuan 26 tahun (atau laki-laki perokok 65 tahun dengan penyakit arteri perifer) datang dengan hipertensi berat mendadak yang sulit dikendalikan meski sudah mendapat 3 obat antihipertensi berbeda termasuk diuretik. Auskultasi abdomen terdengar bruit sistolik-diastolik di daerah paraumbilikal/flank, disertai hipokalemia ringan dan peningkatan kreatinin tajam (> 30%) segera setelah diberi Captopril. Diagnosisnya adalah?',
    o: [
      'Hipertensi esensial primer',
      'Hipertiroidisme',
      'Hipertensi renovaskular',
      'Sindrom nefrotik',
      'Feokromositoma',
    ],
    c: 2,
    e: 'Hipertensi resisten awitan mendadak pada usia muda (< 30 tahun, displasia fibromuskular) atau lansia aterosklerotik dengan bruit abdomen dan perburukan fungsi ginjal akut pasca ACEi/ARB (karena kompensasi vasodilatasi eferen hilang) khas untuk stenosis arteri renalis bilateral/ginjal tunggal.',
  },
  // 21
  {
    topic: 'Obat Antihipertensi pada Pasien PGK vs Non-PGK',
    v: 'Berdasarkan konsensus hipertensi terkini (ESH/ACC/AHA/INASH/KDIGO), golongan antihipertensi lini pertama pilihan utama pada pasien hipertensi yang disertai Penyakit Ginjal Kronis (PGK) dan albuminuria adalah?',
    o: [
      'Agonis alfa sentral (Metildopa)',
      'ACEi atau ARB ditambah CCB/diuretik',
      'Penyekat beta tunggal (Atenolol)',
      'Alfa-bloker tunggal (Doksazosin)',
      'Vasodilator langsung (Hidralazin)',
    ],
    c: 1,
    e: 'ACEi atau ARB merupakan pilar utama manajemen hipertensi pada PGK (terutama dengan albuminuria) untuk memperlambat penurunan LFG; kombinasi ganda ACEi + ARB dilarang karena meningkatkan risiko AKI, hiperkalemia, dan hipotensi tanpa manfaat tambahan.',
  },
  // 22
  {
    topic: 'Penyesuaian Obat pada PGK: Metformin & Kontraindikasi LFG',
    v: 'Laki-laki 64 tahun penderita DM tipe 2 dan PGK dengan hasil eGFR turun menjadi 24 mL/menit/1,73 m² rutin mengonsumsi Metformin 2 × 500 mg, Glimepirid 2 mg, dan Atorvastatin 20 mg. Obat yang harus DIHENTIKAN segera pada tingkat eGFR < 30 mL/menit untuk mencegah komplikasi asidosis laktat fatal (MALA) adalah?',
    o: [
      'Metformin (eGFR < 30)',
      'Atorvastatin 20 mg',
      'Parasetamol 500 mg',
      'Amlodipin 5 mg/hari',
      'Suplemen asam folat',
    ],
    c: 0,
    e: 'Metformin diekskresikan utuh oleh ginjal; pada eGFR < 30 mL/menit metformin dikontraindikasikan karena risiko penumpukan obat dan Metformin-Associated Lactic Acidosis (MALA). Sulfonilurea (terutama glibenklamid) juga berisiko hipoglikemia berat berkepanjangan pada PGK lanjut.',
  },
  // 23
  {
    topic: 'Atheroembolic Renal Disease (Emboli Kolesterol)',
    v: 'Laki-laki 68 tahun perokok berat dengan aterosklerosis difus menjalani kateterisasi jantung femoralis 10 hari lalu. Kini ia mengalami penurunan fungsi ginjal subakut, hipertensi memburuk, jari-jari kaki tampak kebiruan nyeri dengan nadi dorsalis pedis masih teraba baik ("blue toe syndrome"), livedo reticularis di tungkai, eosinofilia perifer, dan penurunan komplemen. Diagnosis kelainan ini adalah?',
    o: [
      'Nefropati IgA',
      'Penyakit ginjal ateroembolik',
      'AKI prerenal akibat perdarahan',
      'Sistitis akut',
      'GNAPS',
    ],
    c: 1,
    e: 'Manipulasi kateter aorta aterosklerotik (atau antikoagulan/trombolitik) melepaskan kristal kolesterol yang menyumbat arteriol kecil ginjal dan kulit, memicu livedo reticularis, blue toe syndrome, eosinofilia, hipokomplementemia, dan AKI subakut beberapa hari-minggu pasca tindakan.',
  },
  // 24
  {
    topic: 'Sindrom Lisis Tumor (Tumor Lysis Syndrome / TLS)',
    v: 'Anak laki-laki 12 tahun dengan limfoma Burkitt atau leukemia akut berat mulai mendapat kemoterapi induksi kemarin. Hari ini ia mengalami oliguria, kejang tetani, dan aritmia jantung. Lab: asam urat 16 mg/dL, kalium 6,8 mEq/L, fosfat 9,2 mg/dL, dan kalsium 6,4 mg/dL. Selain hidrasi IV agresif sebelum kemoterapi, dua obat pencegah/penurun asam urat spesifik pada TLS adalah?',
    o: [
      'Furosemid IV tanpa cairan cukup',
      'Allopurinol atau Rasburicase',
      'Antagonis aldosteron spironolakton',
      'Kalsium karbonat dan vitamin D',
      'Aspirin dosis antiinflamasi tinggi',
    ],
    c: 1,
    e: 'Tetrad Sindrom Lisis Tumor: Hiperurisemia, Hiperkalemia, Hiperfosfatemia, dan Hipokalsemia sekunder akibat lisis masif sel tumor; Allopurinol mencegah pembentukan asam urat baru sedangkan Rasburicase langsung memecah asam urat yang sudah ada menjadi alantoin yang sangat larut.',
  },
  // 25
  {
    topic: 'Pemilihan Akses Vaskular Hemodialisis Jangka Panjang',
    v: 'Perempuan 55 tahun dengan PGK stadium 4 (eGFR 17 mL/menit) dipersiapkan untuk menjalani hemodialisis kronis dalam beberapa bulan ke depan. Jenis akses vaskular hemodialisis jangka panjang yang menjadi pilihan pertama karena memiliki tingkat patensi tertinggi serta risiko infeksi dan trombosis paling rendah adalah?',
    o: [
      'Akses arteri karotis',
      'Kanula vena perifer punggung tangan',
      'Kateter vena sentral non-tunneled femoralis jangka panjang',
      'Kateter vena subklavia permanen',
      'Fistula Arteriovenosa natif',
    ],
    c: 4,
    e: 'AV Fistula (AVF) autologus memiliki daya tahan terbaik dan angka komplikasi infeksi/trombosis jauh lebih rendah dibanding AV Graft maupun kateter vena sentral; vena lengan pasien PGK lanjut harus dilindungi dari penusukan/infus berulang ("save the vein").',
  },
  // 26
  {
    topic: 'Uremic Bleeding / Trombopati Uremikum',
    v: 'Pasien PGK stadium 5 dengan ureum 240 mg/dL yang belum dialisis mengalami mimisan berulang dan perdarahan dari tempat bekas suntikan IV. Jumlah trombosit 210.000/µL, PT/aPTT normal, tetapi waktu perdarahan (bleeding time) memanjang akibat gangguan agregasi/adhesi trombosit uremik. Selain dialisis, obat kerja cepat untuk mengatasi perdarahan uremik akut sebelum prosedur invasif adalah?',
    o: [
      'Aspirin dosis 325 mg per hari',
      'Injeksi vitamin K tunggal saja',
      'Desmopressin dan koreksi anemia',
      'Heparin dosis penuh intravena',
      'Antikoagulan warfarin oral',
    ],
    c: 2,
    e: 'Toksin uremik mengganggu fungsi trombosit (jumlah trombosit dan PT/aPTT normal, tetapi waktu perdarahan memanjang); terapi daruratnya meliputi Desmopressin (DDAVP) yang bekerja dalam 1 jam (meningkatkan vWF/faktor VIII), dialisis, dan kriopresipitat.',
  },
  // 27
  {
    topic: 'Sindrom Diskilibrium Dialisis',
    v: 'Laki-laki 60 tahun dengan uremia sangat berat (BUN/ureum awal 280 mg/dL) baru pertama kali menjalani sesi hemodialisis perdana selama 4 jam dengan aliran darah cepat. Menjelang akhir sesi HD ia tiba-tiba mengeluh sakit kepala hebat, mual muntah, gelisah, lalu kejang. Patofisiologi komplikasi ini adalah?',
    o: [
      'Hipoglikemia berat akibat insulin',
      'Emboli udara melalui akses vaskular',
      'Dialysis Disequilibrium Syndrome',
      'Reaksi alergi berat terhadap antibiotik',
      'Perdarahan varises esofagus akut',
    ],
    c: 2,
    e: 'DDS terjadi pada sesi HD perdana pasien uremia berat akibat penurunan cepat osmolalitas plasma sementara urea di SSP tertinggal tinggi ("reverse urea effect"), menyebabkan edema otak. Pencegahannya adalah memulai HD pertama secara singkat (~2 jam) dengan laju aliran lambat.',
  },
  // 28
  {
    topic: 'Kegawatan Dialisis: Peritonitis Terkait CAPD',
    v: 'Perempuan 49 tahun pengguna Dialisis Peritoneal Mandiri Berkesinambungan (CAPD) datang dengan keluhan nyeri perut difus dan cairan dialisat yang keluar dari perut tampak KERUH (cloudy effluent) sejak pagi ini. Hitung leukosit cairan dialisat 840/µL dengan 80% neutrofil (PMN). Langkah tata laksana utama yang segera dilakukan adalah?',
    o: [
      'Hentikan antibiotik dan cabut kateter jam ke-1',
      'Lakukan laparotomi eksplorasi darurat',
      'Pulangkan pasien tanpa terapi apa pun',
      'Berikan furosemid IV tanpa antibiotik',
      'Mulai antibiotik intraperitoneal empiris segera',
    ],
    c: 4,
    e: 'Diagnosis peritonitis CAPD ditegakkan bila terdapat ≥ 2 dari 3 tanda: nyeri perut/cairan keruh, leukosit dialisat > 100/µL dengan > 50% PMN, dan kultur/Gram positif. Terapi pilihannya antibiotik intraperitoneal empiris mencakup Gram (+) dan Gram (-).',
  },
  // 29
  {
    topic: 'Pemantauan Kalium saat Memulai ACEi/ARB pada PGK',
    v: 'Pasien laki-laki 60 tahun dengan PGK G3b memulai terapi Enalapril atau Valsartan. Kapan pemeriksaan ulang kreatinin serum dan kalium darah dianjurkan setelah inisiasi ACEi/ARB, dan berapa batas kenaikan kreatinin ringan yang masih dapat ditoleransi sebagai efek hemodinamik normal?',
    o: [
      'Wajib cek fungsi ginjal ulang setiap 1 jam',
      'Stop ACEi langsung bila kreatinin naik 5%',
      'Gandakan dosis meski kalium serum 6,5 mEq/L',
      'Cek ulang 1–2 mgg; naik ≤ 30% tetap lanjut',
      'Tidak perlu cek lab selama 5 tahun ke depan',
    ],
    c: 3,
    e: 'Dilatasi arteriol eferen oleh ACEi/ARB menurunkan sementara tekanan filtrasi sehingga kreatinin sering naik ringan; cek kreatinin & K⁺ dalam 1–2 minggu. Kenaikan Cr ≤ 30% masih aman dan menandakan efek nefroprotektif bekerja; hentikan bila naik > 30% (curiga stenosis arteri renalis) atau K⁺ refrakter > 5,5–6,0.',
  },
  // 30
  {
    topic: 'Nefrotoksisitas Vankomisin & Aminoglikosida',
    v: 'Laki-laki 66 tahun dirawat dengan sepsis mendapat kombinasi Vankomisin IV dan Gentamisin IV (atau Piperasilin-tazobaktam), lalu pada hari ke-6 mengalami penurunan LFG non-oligurik (produksi urin tetap cukup namun kreatinin naik dari 0,9 menjadi 2,9 mg/dL). Karakteristik klasik ATN akibat aminoglikosida (gentamisin/amikasin) adalah?',
    o: [
      'Selalu menyebabkan hiperkalsemia derajat berat',
      'Hanya terjadi bila obat diberikan per oral',
      'Selalu disertai timbulnya ruam kupu-kupu wajah',
      'Selalu memicu anuria total dalam 2 jam',
      'AKI non-oligurik disertai boros K⁺ dan Mg²⁺',
    ],
    c: 4,
    e: 'Aminoglikosida terakumulasi di sel tubulus proksimal menyebabkan ATN non-oligurik (biasanya muncul hari ke-5–10 terapi), sering disertai hipomagnesemia dan hipokalemia akibat gangguan reabsorpsi tubuler.',
  },
  // 31
  {
    topic: 'Sindrom Kardiorenal Tipe 1',
    v: 'Laki-laki 70 tahun penderita gagal jantung kronis dirawat karena gagal jantung dekompensata akut berat (bendungan vena sistemik berat, JVP sangat tinggi, edema anasarka, TD 95/65 mmHg) dan kreatinin serum meningkat dari 1,4 menjadi 2,6 mg/dL akibat kongesti vena renalis dan penurunan perfusi efektif (Sindrom Kardiorenal Tipe 1). Untuk memperbaiki fungsi ginjal pada pasien dengan overload kongesti vena renalis ini, terapi yang tepat justru adalah?',
    o: [
      'Berikan dopamin dosis rendah oral di ruang rawat',
      'Hentikan semua obat gagal jantung secara mendadak',
      'Dekongesti dengan Furosemid IV titrasi dosis adekuat',
      'Berikan analgetik ibuprofen agar nyeri pasien berkurang',
      'Tambahkan infus NaCl 0,9% 3 liter agar ginjal terisi',
    ],
    c: 2,
    e: 'Pada gagal jantung dekompensata dengan kongesti vena berat (Sindrom Kardiorenal tipe 1), tekanan vena renalis yang tinggi menghambat gradien filtrasi ginjal; diuresis terarah dengan loop diuretic IV memperbaiki kongesti sekaligus sering memperbaiki kreatinin.',
  },
  // 32
  {
    topic: 'Hipertensi Resisten: Penambahan Spironolakton',
    v: 'Laki-laki 57 tahun dengan fungsi ginjal baik (eGFR 72 mL/menit, kalium serum 4,0 mEq/L) sudah mengonsumsi dosis optimal 3 obat antihipertensi berbeda (Amlodipin 10 mg + Valsartan 160 mg + Hidroklortiazid 25 mg), namun TD di klinik dan rumah tetap rata-rata 154/94 mmHg (hipertensi resisten sejati). Obat lini ke-4 yang terbukti paling efektif pada uji klinis PATHWAY-2 adalah?',
    o: [
      'Antagonis reseptor mineralokortikoid',
      'Klonidin dosis tinggi sebagai pilihan pertama',
      'Parasetamol',
      'Tambahkan Kaptopril di atas Valsartan',
      'Furosemid tanpa cek penyebab',
    ],
    c: 0,
    e: 'Pada hipertensi resisten (gagal mencapai target dengan 3 obat termasuk diuretik pada dosis optimal), uji klinis PATHWAY-2 menetapkan Spironolakton dosis rendah sebagai obat tambahan lini ke-4 paling efektif (selama eGFR ≥ 45 dan K⁺ ≤ 4,5 mEq/L).',
  },
  // 33
  {
    topic: 'Hipertensi Sekunder: Feokromositoma',
    v: 'Perempuan 33 tahun datang dengan serangan berulang sakit kepala berdenyut hebat, keringat dingin mengucur, dan jantung berdebar kencang disertai lonjakan TD hingga 220/120 mmHg selama 20 menit lalu kembali normal. Pemeriksaan skrining biokimia pilihan pertama dengan sensitivitas tertinggi adalah?',
    o: [
      'Kadar kreatinin urin sewaktu',
      'Kadar renin dan aldosteron saja',
      'Kadar kortisol saliva malam',
      'Metanefrin plasma / urin 24 jam',
      'Pemeriksaan TSH serum basal',
    ],
    c: 3,
    e: 'Trias klasik feokromositoma (nyeri kepala episodik, diaforesis, palpitasi) dengan hipertensi paroksismal diskrining paling sensitif dengan metanefrin bebas plasma atau metanefrin urin 24 jam. Ingat: JANGAN berikan beta-bloker sebelum alfa-bloker (fenoksibenzamin/doksazosin) tercapai!',
  },
  // 34
  {
    topic: 'Hipertensi Sekunder: Hiperaldosteronisme Primer (Sindrom Conn)',
    v: 'Laki-laki 44 tahun dengan hipertensi sulit terkontrol datang dengan keluhan lemas otot berulang akibat kalium serum yang selalu rendah (K⁺ 2,7 mEq/L) meski tidak minum diuretik. Pemeriksaan penapisan paling tepat untuk mendeteksi hiperaldosteronisme primer (Sindrom Conn) adalah?',
    o: [
      'Ultrasonografi kelenjar tiroid leher',
      'Aldosteron tinggi dengan renin tersupresi',
      'Kadar metanefrin fraksinasi urin 24 jam',
      'Kadar renin tinggi dan aldosteron rendah',
      'Pemeriksaan hormon tiroid TSH dan FT4',
    ],
    c: 1,
    e: 'Hiperaldosteronisme primer (adenoma adrenal atau hiperplasia adrenal bilateral) menyebabkan retensi Na⁺-hipertensi dan pembuangan K⁺/H⁺ (hipokalemia + alkalosis metabolik) dengan supresi renin akibat umpan balik negatif (rasio ARR meningkat tajam).',
  },
  // 35
  {
    topic: 'Target Tekanan Darah Umum Dewasa & Lansia',
    v: 'Laki-laki 52 tahun dengan hipertensi esensial tanpa komorbid ginjal atau diabetes datang kontrol dengan hasil rata-rata TD di klinik 148/92 mmHg. Setelah modifikasi gaya hidup (diet rendah garam DASH, olahraga, kurangi BB) dan pemberian terapi obat kombinasi dosis rendah, target tekanan darah yang dianjurkan oleh sebagian besar pedoman modern (ESC/AHA/INASH) bagi pasien hipertensi di bawah 65 tahun adalah?',
    o: [
      '< 90/50 mmHg',
      '< 130/80 mmHg',
      '< 180/110 mmHg',
      '< 160/100 mmHg sudah cukup',
      'Harus tepat 140/90 mmHg',
    ],
    c: 1,
    e: 'Pedoman hipertensi modern merekomendasikan target TD < 130/80 mmHg bagi mayoritas pasien dewasa < 65 tahun (serta pasien dengan risiko kardiovaskular/PGK/DM) selama tidak menimbulkan hipotensi ortostatik atau efek samping.',
  },
  // 36
  {
    topic: 'Pencegahan Sindrom Ensefalopati Uremik',
    v: 'Pasien laki-laki 58 tahun PGK stadium 5 yang menolak dialisis dibawa keluarga karena mulai bingung, mengantuk progresif (somnolen), kejang mioklonik, dan pada pemeriksaan pergelangan tangan ekstensi tampak asterixis (flapping tremor). Selain ensefalopati hepatik, kondisi akumulasi toksin metabolik ini merupakan indikasi mutlak dialisis darurat yang disebut?',
    o: [
      'Sistitis hemoragik',
      'Alkalosis metabolik',
      'Sindrom nefrotik akut',
      'Ensefalopati uremikum',
      'Batu saluran kemih',
    ],
    c: 3,
    e: 'Ensefalopati uremikum muncul pada gagal ginjal berat tidak terdialisis (perubahan status mental, asterixis, mioklonus, kejang) dan merupakan indikasi mutlak inisiasi hemodialisis segera.',
  },
  // 37
  {
    topic: 'Obat Antihipertensi Pilihan pada Ras Kulit Hitam vs DM',
    v: 'Seorang pasien hipertensi tanpa penyakit ginjal proteinurik atau gagal jantung mendapat terapi awal tunggal atau kombinasi. Jika seorang pasien memiliki hipertensi disertai BPH (pembesaran prostat jinak dengan gejala berkemih malam), golongan antihipertensi mana yang kadang dapat memberi manfaat ganda pada gejala prostat (sebagai terapi tambahan, bukan lini pertama kardiovaskular tunggal)?',
    o: [
      'Golongan ACE inhibitor',
      'CCB dihidropiridin nifedipin',
      'Alfa-1 bloker (Doksazosin)',
      'Antagonis spironolakton',
      'Diuretik loop furosemid',
    ],
    c: 2,
    e: 'Alfa-1 bloker merelaksasi otot polos pembuluh darah serta leher kandung kemih dan prostat sehingga bermanfaat membantu gejala BPH pada hipertensi, namun waspadai hipotensi ortostatik dosis pertama dan bukan lini pertama tunggal untuk pencegahan gagal jantung.',
  },
  // 38
  {
    topic: 'Hipertensi pada Kehamilan: Obat Kontraindikasi vs Aman',
    v: 'Ibu hamil usia kehamilan 22 minggu mengalami hipertensi kronis dalam kehamilan (TD 155/98 mmHg) yang memerlukan obat oral rumahan. Pilihan antihipertensi oral yang AMAN dan lazim digunakan pada ibu hamil adalah?',
    o: [
      'Atenolol dosis tinggi sebagai lini pertama',
      'Nifedipin LA, Metildopa, Labetalol',
      'Kaptopril atau Valsartan oral',
      'Diuretik hemat kalium spironolakton',
      'Penghambat renin langsung aliskiren',
    ],
    c: 1,
    e: 'Nifedipin, Metildopa, dan Labetalol merupakan pilihan aman utama untuk hipertensi pada kehamilan; ACEi, ARB, dan inhibitor renin langsung (aliskiren) dikontraindikasikan karena teratogenik.',
  },
  // 39
  {
    topic: 'Keracunan Metanol / Etilen Glikol & Dialisis',
    v: 'Laki-laki 31 tahun dibawa ke IGD dengan penurunan kesadaran, napas Kussmaul (pH 7,05, anion gap sangat tinggi 32 mEq/L, osmolal gap tinggi), dan mengeluh penglihatan tiba-tiba kabur seperti melihat badai salju setelah minum minuman keras oplosan malam sebelumnya. Antidotum penghambat alkohol dehidrogenase dan tindakan pembuangan racun definitif pada intoksikasi metanol berat ini adalah?',
    o: [
      'Fomepizol, bikarbonat, dan HD',
      'Atropin sulfat dosis tinggi IV',
      'Flumazenil dan diuretik tiazid',
      'Nalokson dan arang aktif saja',
      'Injeksi vitamin K1 intravena',
    ],
    c: 0,
    e: 'Metanol dimetabolisme alkohol dehidrogenase menjadi formaldehida dan asam format yang merusak nervus optikus dan memicu asidosis metabolik gap anion tinggi berat; Fomepizol (atau etanol) memblok enzim tersebut sambil dilakukan Hemodialisis untuk membersihkan metanol dan format.',
  },
  // 40
  {
    topic: 'Pruritus Uremikum & Restless Legs pada Dialisis',
    v: 'Laki-laki 63 tahun pasien hemodialisis kronis 2×/minggu mengeluh kedua tungkai terasa sangat tidak nyaman seperti merayap/geli terutama saat istirahat malam hari sehingga harus terus digerak-gerakkan agar lega (Restless Legs Syndrome terkait uremia/defisiensi besi). Langkah evaluasi dan terapi awal yang tepat meliputi?',
    o: [
      'Pemberian diuretik furosemid dosis besar',
      'Tindakan amputasi kedua tungkai bawah',
      'Pemberian obat metoklopramid oral',
      'Antihistamin generasi pertama dosis tinggi',
      'Koreksi besi, optimalkan HD, gabapentin',
    ],
    c: 4,
    e: 'Sindrom kaki gelisah (RLS) sangat umum pada pasien dialisis akibat disfungsi dopaminergik sentral dan defisiensi besi; terapi mencakup koreksi besi, optimasi dialisis, hindari antagonis dopamin/antihistamin, serta beri pramipeksol atau gabapentin.',
  },
  // 41
  {
    topic: 'Pemilihan Diuretik pada PGK Lanjut (eGFR < 30)',
    v: 'Seorang pasien dengan PGK stadium 4 (eGFR 20 mL/menit) mengalami edema tungkai dan hipertensi yang membutuhkan efek natriuresis adekuat. Golongan diuretik yang tetap efektif pada eGFR < 30 mL/menit dibandingkan tiazid konvensional (HCT) adalah?',
    o: [
      'Manitol oral',
      'Spironolakton dosis 200 mg',
      'Loop diuretic',
      'Asetazolamid tunggal',
      'Hidroklortiazid tunggal dosis 12,5 mg',
    ],
    c: 2,
    e: 'Diuretik tiazid standar (HCT) kehilangan efektivitas pada LFG < 30 mL/menit karena hantaran Na⁺ ke tubulus distal berkurang (kecuali metolazon/klortalidon); Loop diuretic tetap menjadi pilihan utama untuk mengontrol volume cairan pada PGK lanjut.',
  },
  // 42
  {
    topic: 'Gagal Ginjal Akut Akibat Obat Herbal/Asam Aristolokik & Jamu',
    v: 'Perempuan 49 tahun tanpa riwayat DM atau hipertensi rutin mengonsumsi ramuan jamu tradisional tanpa izin edar untuk pelangsing/pegal linu selama 1 tahun, dan datang dengan PGK progresif cepat disertai fibrosis interstisial berat tanpa proteinuria masif serta berisiko karsinoma urotelial. Faktor pemicu nefropati toksik yang dikenal secara luas dalam kasus jamu pelangsing adalah?',
    o: [
      'Vitamin B kompleks dosis tinggi',
      'Suplemen kalsium karbonat',
      'Asam askorbat (Vitamin C)',
      'Larutan glukosa hipertonik',
      'Asam aristolokik & OAINS',
    ],
    c: 4,
    e: 'Nefropati asam aristolokik (dari tanaman Aristolochia dalam ramuan herbal tak teregulasi) maupun jamu oplosan OAINS menyebabkan fibrosis interstisial ginjal ireversibel progresif dan meningkatkan risiko karsinoma urotelial.',
  },
  // 43
  {
    topic: 'Skrining PGK pada Populasi Risiko Tinggi',
    v: 'Seorang laki-laki 48 tahun baru saja didiagnosis Diabetes Melitus Tipe 2 (juga pasien hipertensi kronis) yang saat ini tidak memiliki keluhan berkemih sama sekali. Dua pemeriksaan sederhana minimal setiap tahun yang wajib dikerjakan untuk skrining dini PGK adalah?',
    o: [
      'Cek eGFR dan rasio UACR',
      'Cukup periksa berat jenis urin',
      'Foto polos BNO setiap 3 bulan',
      'CT scan kontras abdomen tahunan',
      'Biopsi ginjal perkutan tahunan',
    ],
    c: 0,
    e: 'Skrining PGK tahunan pada penyandang DM tipe 2 (sejak diagnosis ditegakkan), DM tipe 1 (setelah 5 tahun), atau hipertensi dilakukan dengan mengukur eGFR (kreatinin serum) dan albuminuria (UACR).',
  },
  // 44
  {
    topic: 'Edukasi Nutrisi Protein pada PGK Pre-Dialisis vs Dialisis',
    v: 'Pasien PGK stadium 4 non-dialisis (eGFR 22 mL/menit) berkonsultasi tentang kebutuhan asupan protein harian dibandingkan saudara kandungnya yang sudah menjalani hemodialisis rutin 3 kali seminggu. Anjuran asupan protein yang benar menurut KDIGO adalah?',
    o: [
      'Hanya pasien PGK G1 yang boleh makan protein',
      'Seluruh pasien PGK harus nol gram protein harian',
      'Keduanya wajib makan 3 gram protein/kgBB/hari',
      'Pasien HD dilarang makan putih telur sama sekali',
      'Non-dialisis batasi moderat; dialisis lebih tinggi',
    ],
    c: 4,
    e: 'Restriksi protein ringan (~0,6–0,8 g/kg/hari tanpa menyebabkan malnutrisi) memperlambat progresi PGK pra-dialisis; namun begitu pasien memulai HD atau CAPD, kebutuhan protein naik menjadi 1,0–1,2 g/kg/hari untuk mencegah malnutrisi energi-protein.',
  },
  // 45
  {
    topic: 'Vaksinasi Hepatitis B pada Pasien Hemodialisis',
    v: 'Pasien PGK stadium 4 yang akan dipersiapkan masuk program hemodialisis kronis belum memiliki antibodi anti-HBs (HBsAg negatif, anti-HBs negatif). Mengapa vaksinasi Hepatitis B dianjurkan diberikan SEDINI MUNGKIN sebelum LFG jatuh ke stadium 5/dialisis?',
    o: [
      'Agar pasien tidak memerlukan pembuatan AV fistula',
      'Karena virus Hepatitis B ditularkan lewat udara',
      'Karena mesin dialisis membunuh virus secara langsung',
      'Respons serokonversi imun lebih baik di tahap awal',
      'Karena vaksin Hepatitis B menaikkan kadar kreatinin',
    ],
    c: 3,
    e: 'Status uremia melemahkan imunitas seluler/humoral sehingga tingkat serokonversi vaksin Hepatitis B turun drastis pada pasien dialisis (~50–60% vs > 90% pada populasi umum); vaksinasi dini di PGK G3–G4 memberi perlindungan paling optimal terhadap infeksi nosokomial di unit HD.',
  },
  // 46
  {
    topic: 'Pemantauan Tekanan Darah di Luar Klinik (ABPM/HBPM)',
    v: 'Perempuan 45 tahun selalu tercatat tekanan darah 155/95 mmHg setiap kali diukur oleh dokter di poli klinik, namun saat ia mengukur tekanan darahnya secara mandiri di rumah (HBPM) atau dipantau alat 24 jam (ABPM) rata-rata hasilnya selalu 118/76 mmHg, tanpa tanda kerusakan organ target. Fenomena ini disebut?',
    o: [
      'Feokromositoma',
      'Hipertensi maligna',
      'Hipertensi terselubung',
      'Hipertensi renovaskular',
      'Hipertensi jas putih',
    ],
    c: 4,
    e: 'White-coat hypertension adalah TD meningkat saat pengukuran di fasilitas kesehatan (≥ 140/90 mmHg) namun normal di luar klinik/rumah (< 135/85 mmHg) pada pasien tanpa obat; kebalikannya (normal di klinik, tinggi di rumah) disebut masked hypertension.',
  },
  // 47
  {
    topic: 'Hipertensi Sekunder: Koarktasio Aorta',
    v: 'Laki-laki muda 19 tahun ditemukan hipertensi pada pemeriksaan masuk kerja (TD lengan kanan 170/100 mmHg), namun saat diperiksa di kedua tungkai tekanan darah justru jauh lebih rendah (100/60 mmHg) disertai nadi arteri femoralis sangat lemah dan terlambat dibanding nadi radialis (brachial-femoral delay). Terdengar murmur sistolik di punggung dan rontgen toraks menunjukkan "rib notching". Diagnosisnya adalah?',
    o: [
      'Sindrom Conn',
      'Hipertensi esensial',
      'Stenosis arteri renalis bilateral',
      'Penyakit Kawasaki',
      'Koarktasio aorta',
    ],
    c: 4,
    e: 'Hipertensi ekstremitas atas disertai hipotensi ekstremitas bawah, keterlambatan/lemahnya pulsasi femoralis (radiofemoral delay), dan lekukan tulang iga (rib notching akibat kolateral interkostal) adalah ciri klasik koarktasio aorta.',
  },
  // 48
  {
    topic: 'Hipertensi pada Sindrom Apnea Tidur Obstruktif (OSA)',
    v: 'Laki-laki 49 tahun dengan IMT 34 kg/m², lingkar leher besar, mengorok keras setiap malam diselingi henti napas saat tidur menurut istrinya, dan selalu mengantuk berat di siang hari mengalami hipertensi yang sulit turun (TD 156/96 mmHg meski minum 3 obat). Penyebab sekunder tersering hipertensi resisten terkait profil ini dan terapinya adalah?',
    o: [
      'Feokromositoma; adrenalektomi',
      'Koarktasio aorta; pemasangan stent',
      'Obstructive Sleep Apnea; CPAP',
      'Sindrom Cushing; ketokonazol oral',
      'Penyakit Wilson; penisilamin oral',
    ],
    c: 2,
    e: 'OSA merupakan penyebab sekunder paling sering dijumpai pada pasien hipertensi resisten dengan obesitas akibat hipoksia intermiten nokturnal dan aktivasi simpatis; CPAP malam hari dan penurunan berat badan menurunkan tekanan darah.',
  },
  // 49
  {
    topic: 'Kontraindikasi Umum Terapi pada Penyakit Ginjal (Hindari Tripel Whammy)',
    v: 'Seorang pasien lansia penderita hipertensi, DM, dan gagal jantung rutin meminum Ramipril (ACEi) dan Furosemid (diuretik). Kemarin ia sakit lutut dan membeli sendiri asam mefenamat/ibuprofen (OAINS) di warung lalu dalam 4 hari masuk IGD karena anuria dan kreatinin naik menjadi 3,9 mg/dL. Kombinasi tiga golongan obat yang sangat berbahaya memicu AKI prerenal/iskemik ("Triple Whammy") tersebut bekerja dengan cara?',
    o: [
      'Ketiganya meracuni otot jantung secara langsung',
      'Ketiganya menaikkan TD hingga di atas 250 mmHg',
      'Ketiganya memicu pembentukan batu struvit ginjal',
      'Dilatasi eferen, konstriksi aferen, turun volume',
      'Ketiganya menyumbat saluran uretra secara mekanis',
    ],
    c: 3,
    e: 'Kombinasi "Triple Whammy" (ACEi/ARB + Diuretik + OAINS) menghilangkan seluruh mekanisme kompensasi autoregulasi glomerulus sekaligus memicu deplesi volume, menimbulkan risiko tinggi AKI akut.',
  },
  // 50
  {
    topic: 'Penghentian Sementara Obat ("Sick Day Rules") pada PGK',
    v: 'Seorang pasien PGK G3b yang rutin mengonsumsi Ramipril, Metformin, Empagliflozin, dan Furosemid terkena gastroenteritis akut dengan muntah-muntah dan diare cair 10 kali sehari sehingga kesulitan minum. Edukasi "Sick Day Rules" paling penting saat pasien mengalami dehidrasi akut adalah?',
    o: [
      'Tunda sementara obat berisiko hingga hidrasi pulih',
      'Minum hanya metformin 3 kali dosis biasanya',
      'Jangan pernah hentikan diuretik saat kondisi syok',
      'Ganti seluruh obat rutin dengan ibuprofen',
      'Minum semua dosis obat ganda agar tidak lupa',
    ],
    c: 0,
    e: 'Edukasi "Sick Day Rules" (akronim SADMANS: Sulfonilurea, ACEi, Diuretik, Metformin, ARB, NSAID, SGLT2i) mencegah AKI prerenal, asidosis laktat metformin, maupun ketoasidosis euglikemik SGLT2i selama penyakit dehidrasi akut.',
  },
];

export const NEFROLOGI_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `nefrologi-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
