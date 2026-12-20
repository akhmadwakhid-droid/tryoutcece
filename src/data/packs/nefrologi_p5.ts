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
    topic: 'Hiperkalemia Berat & Perubahan EKG',
    v: 'Laki-laki 60 tahun dengan PGK stadium 5 terlambat jadwal dialisis datang dengan lemas berat dan bradikardia 44 ×/menit. Kalium serum 7,2 mEq/L. EKG menunjukkan gelombang T tinggi runcing (tall peaked T waves), pemanjangan interval PR, dan pelebaran kompleks QRS. Obat PERTAMA yang harus segera disuntikkan intravena dalam hitungan menit untuk menstabilkan membran miokard dan mencegah henti jantung adalah?',
    o: [
      'Furosemid IV dosis rendah',
      'Kalsium glukonas 10% IV pelan',
      'Natrium polistiren sulfonat oral',
      'Spironolakton oral dosis awal',
      'Salbutamol inhalasi dosis kecil',
    ],
    c: 1,
    e: 'Pada hiperkalemia berat dengan perubahan EKG (peaked T, hilang gelombang P, QRS melebar, pola sine-wave), langkah paling pertama adalah stabilisasi potensial ambang membran jantung dengan Kalsium Glukonas 10% IV (bekerja dalam 1–3 menit, tidak menurunkan K⁺ serum) diikuti terapi penggeser K⁺ ke intrasel.',
  },
  // 2
  {
    topic: 'Menurunkan Kalium Cepat ke Intrasel (Shifting)',
    v: 'Setelah memberikan Kalsium Glukonas 10% IV pada pasien hiperkalemia (K⁺ 7,0 mEq/L, GDS 110 mg/dL), langkah segera berikutnya untuk memindahkan kalium dari ekstrasel masuk ke dalam sel dalam 15–30 menit adalah?',
    o: [
      'Koreksi magnesium serum saja',
      'Injeksi vitamin K intravena',
      'NaCl 0,9% 3 liter bolus cepat',
      'Insulin IV + D40% ± salbutamol',
      'Kalsium karbonat tablet oral',
    ],
    c: 3,
    e: 'Insulin (mengaktifkan pompa Na⁺/K⁺-ATPase) diberikan bersama glukosa (bila GDS < 250 mg/dL) dan agonis beta-2 inhalasi (salbutamol) menurunkan K⁺ serum sekitar 0,5–1,2 mEq/L dalam 15–30 menit; ekskresi definitif tubuh dicapai via loop diuretik, pengikat K⁺ saluran cerna, atau hemodialisis.',
  },
  // 3
  {
    topic: 'Urutan Perubahan EKG pada Hiperkalemia Progresif',
    v: 'Urutan progresivitas kelainan EKG klasik seiring semakin meningkatnya kadar kalium darah dari ringan hingga mengancam jiwa (sebelum fibrilasi ventrikel/asistol) adalah?',
    o: [
      'Inversi gelombang T dalam V1–V6 + takikardia',
      'Peaked T → PR panjang/P hilang → QRS lebar',
      'Gelombang U menonjol → depresi ST → QT panjang',
      'Gelombang delta → pemendekan interval PR',
      'Gelombang Q patologis → elevasi ST fokal saja',
    ],
    c: 1,
    e: 'Hiperkalemia secara bertahap memunculkan peaked T waves (5,5–6,5 mEq/L), pemanjangan PR/hilang P (6,5–7,5), pelebaran QRS (7,5–8,5), hingga pola sine-wave yang segera disusul VF atau asistol.',
  },
  // 4
  {
    topic: 'Hipokalemia & Perubahan EKG',
    v: 'Perempuan 35 tahun datang dengan muntah-muntah berat sejak 5 hari sehingga tampak lemah ekstrem pada keempat anggota gerak (kaki terasa lumpuh lemas). Kalium serum 2,2 mEq/L. Gambaran klasik yang khas terlihat pada EKG hipokalemia berat adalah?',
    o: [
      'Munculnya gelombang delta khas WPW',
      'Pemendekan interval QT yang sangat mencolok',
      'Elevasi segmen ST cembung seluruh sadapan',
      'Gelombang T tinggi runcing dan QRS lebar',
      'T datar/inversi, depresi ST, gelombang U',
    ],
    c: 4,
    e: 'Hipokalemia khas memunculkan gelombang U prominen (setelah gelombang T), depresi ST, T datar/inversi, serta risiko torsades de pointes dan paralisis periodik hipokalemik.',
  },
  // 5
  {
    topic: 'Keamanan Pemberian Koreksi Kalium Intravena (KCl)',
    v: 'Seorang pasien dengan hipokalemia berat (K⁺ 2,3 mEq/L) dengan gangguan irama atau tidak bisa minum perlu mendapat koreksi kalium klorida (KCl) secara intravena. Prinsip keselamatan pasien mutlak dalam memberikan KCl IV adalah?',
    o: [
      'Dicampur dengan insulin reguler',
      'Diberikan saat pasien anuria total tanpa pengawasan',
      'Disuntikkan bolus IV cepat langsung tanpa pengenceran dalam 1 menit',
      'Harus diencerkan, diberikan secara infus lambat terukur',
      'Diberikan 200 mEq sekaligus dalam 1 jam via vena punggung tangan',
    ],
    c: 3,
    e: 'Pemberian KCl bolus cepat tanpa pengenceran sangat mematikan (henti jantung hiperkalemik akut); KCl wajib diencerkan dan diteteskan terkontrol (≤ 10 mEq/jam perifer atau maksimal 20–40 mEq/jam via vena sentral pada kondisi mengancam jiwa dengan monitor EKG).',
  },
  // 6
  {
    topic: 'Peran Magnesium pada Hipokalemia Refrakter',
    v: 'Laki-laki 50 tahun alkoholik kronis dan mendapat furosemid jangka panjang mengalami hipokalemia persisten (K⁺ 2,6 mEq/L) yang tidak kunjung naik meski sudah mendapat suplementasi KCl berulang kali. Elektrolit pendamping yang wajib diperiksa dan dikoreksi lebih dulu agar kalium dapat bertahan di dalam tubuh adalah?',
    o: [
      'Kalsium serum',
      'Besi serum',
      'Magnesium serum',
      'Fosfat serum',
      'Klorida saja',
    ],
    c: 2,
    e: 'Hipomagnesemia sering menyertai hipokalemia (akibat alkohol, diuretik, aminoglikosida, PPI kronis) dan membuat hipokalemia refrakter karena Mg²⁺ rendah membuka kanal ROMK di duktus koligens sehingga kalium terus bocor ke urin.',
  },
  // 7
  {
    topic: 'Hiponatremia Hipovolemik',
    v: 'Laki-laki 65 tahun mengalami diare cair 12 kali/hari selama 3 hari dan hanya menggantinya dengan minum air putih tanpa elektrolit. Ia tampak lemas, mukosa kering, turgor lambat, TD 90/60 mmHg, nadi 112 ×/menit. Natrium serum 121 mEq/L, osmolalitas serum 258 mOsm/kg (hipotonik), natrium urin 10 mEq/L. Tata laksana awal terbaik adalah?',
    o: [
      'Restriksi cairan ketat 500 mL/hari',
      'Pemberian cairan manitol 20% IV',
      'NaCl 0,9%; pantau Na⁺ ≤ 8 mEq/24j',
      'NaCl 3% 2 liter secara bolus cepat',
      'Berikan furosemid IV bolus segera',
    ],
    c: 2,
    e: 'Pasien mengalami hiponatremia hipotonik hipovolemik; pemberian NaCl 0,9% memulihkan volume sirkulasi sehingga sekresi ADH terhenti dan ginjal membuang air bebas. Hati-hati: ketika ADH berhenti, koreksi Na⁺ bisa melonjak cepat sehingga perlu pemantauan ketat!',
  },
  // 8
  {
    topic: 'SIADH (Hiponatremia Euvolemik)',
    v: 'Laki-laki 62 tahun perokok berat dengan massa paru kanan (SCLC) datang dengan sakit kepala ringan dan bingung ringan tanpa edema tungkai, JVP normal, turgor baik (euvolemik). Lab: Na⁺ serum 118 mEq/L, osmolalitas plasma 250 mOsm/kg (< 275), osmolalitas urin 480 mOsm/kg (> 100), natrium urin 58 mEq/L (> 30), asam urat serum rendah, fungsi tiroid dan kortisol normal. Diagnosis dan terapi lini pertamanya pada gejala ringan-sedang adalah?',
    o: [
      'SIADH; restriksi cairan dan atasi etiologi',
      'Hipovolemia berat; bolus cepat ringer laktat',
      'Gagal jantung; infus NaCl 0,9% 3 liter',
      'Hiperaldosteronisme; spironolakton oral',
      'Diabetes insipidus; berikan desmopressin',
    ],
    c: 0,
    e: 'SIADH menyebabkan hiponatremia hipotonik euvolemik dengan urin tidak terencerkan secara tepat (osmolalitas urin > 100 mOsm/kg, Na urin > 30 mEq/L). Pemberian NaCl 0,9% biasa justru bisa memperburuk hiponatremia pada SIADH ("desalination"); lini pertamanya restriksi cairan (atau NaCl 3% bila gejala neurologis berat).',
  },
  // 9
  {
    topic: 'Koreksi Hiponatremia Berat & Risiko Osmotic Demyelination Syndrome (ODS)',
    v: 'Perempuan 58 tahun datang dengan hiponatremia kronis berat (Na⁺ 110 mEq/L) yang kini disertai KEJANG dan koma. Dokter memberikan bolus cepat NaCl hipertonik (NaCl 3% 100–150 mL IV) untuk menaikkan Na⁺ sekitar 4–6 mEq/L demi menghentikan edema otak akut. Namun batas AMAN kenaikan total Natrium serum dalam 24 jam pertama agar tidak memicu Osmotic Demyelination Syndrome (ODS / mielinolisis pontin sentral) adalah?',
    o: [
      'Kenaikan tidak perlu dibatasi',
      'Langsung normalkan menjadi 145 mEq/L dalam 6 jam',
      'Minimal harus naik 20–25 mEq/L dalam 24 jam',
      'Boleh naik 30 mEq/L asalkan pasien tidak makan',
      'Maksimal 8 mEq/L dalam 24 jam pertama',
    ],
    c: 4,
    e: 'Pada hiponatremia simtomatik berat (kejang/koma), bolus cepat NaCl 3% 100 mL (hingga 3 kali bila kejang lanjut) menaikkan Na⁺ 4–6 mEq/L untuk menyelamatkan otak, tetapi kenaikan total 24 jam HARUS dibatasi ≤ 8 mEq/L (maks 10) untuk mencegah ODS yang menimbulkan paralisis kuadriplegia dan locked-in syndrome.',
  },
  // 10
  {
    topic: 'Hiponatremia Hipervolemik (Sirosis / Gagal Jantung)',
    v: 'Laki-laki 60 tahun penderita sirosis hepatis dengan asites masif dan edema anasarka ditemukan memiliki Natrium serum 122 mEq/L disertai sesak ringan tanpa kejang. Tata laksana utama hiponatremia hipervolemik ini adalah?',
    o: [
      'Minum air putih sebanyak-banyaknya per hari',
      'NaCl 3% rutin tanpa gejala neurologis berat',
      'Restriksi cairan-natrium + optimalkan diuretik',
      'Pemberian infus cairan glukosa 5% bebas',
      'Infus NaCl 0,9% 2 liter setiap hari',
    ],
    c: 2,
    e: 'Pada sirosis, gagal jantung, atau sindrom nefrotik terjadi kelebihan total natrium dan air tubuh (namun air lebih banyak daripada natrium karena aktivasi ADH non-osmotik akibat volume arteri efektif rendah); terapinya restriksi cairan dan diuretik/terapi gagal organ dasar.',
  },
  // 11
  {
    topic: 'Hiponatremia Palsu (Pseudohiponatremia) & Hiperglikemia',
    v: 'Seorang pasien KAD datang dengan GDS 700 mg/dL dan hasil Natrium laboratorium tercatat 128 mEq/L. Rumus koreksi Natrium akibat efek osmotik hiperglikemia (setiap kenaikan glukosa 100 mg/dL di atas 100 mg/dL menurunkan Na⁺ terukur sekitar 1,6–2,4 mEq/L) menunjukkan Natrium terkoreksi pasien sekitar?',
    o: [
      '118 mEq/L (hiponatremia berat)',
      '100 mEq/L',
      'Tidak perlu koreksi sama sekali',
      '160 mEq/L',
      '138–142 mEq/L',
    ],
    c: 4,
    e: 'Dengan faktor koreksi standar (1,6 mEq/L tiap kenaikan glukosa 100 mg/dL di atas 100), penambahan (6 × 1,6) ≈ 9,6 mEq/L pada 128 menghasilkan Na⁺ terkoreksi ≈ 138 mEq/L sehingga pasien sebenarnya normonatremia.',
  },
  // 12
  {
    topic: 'Hipernatremia & Koreksinya',
    v: 'Laki-laki 82 tahun penghuni panti jompo tirah baring pasca stroke dibawa karena demam dan tidak bisa minum sejak 4 hari. Mukosa sangat kering, letargis, Na⁺ serum 164 mEq/L. Bila hipernatremia sudah berlangsung kronis (> 48 jam), jenis cairan pengganti defisit air bebas dan batas maksimal penurunannya dalam 24 jam adalah?',
    o: [
      'Cairan hipotonik bertahap',
      'Turunkan jadi 135 mEq/L 4 jam',
      'NaCl 3% secepat mungkin',
      'Furosemid IV tanpa cairan',
      'Natrium bikarbonat pekat',
    ],
    c: 0,
    e: 'Sel otak beradaptasi terhadap hipernatremia kronis dengan membentuk osmolit idiogenik; penurunan Na⁺ terlalu cepat menarik air ke sel otak memicu edema serebri dan kejang, sehingga koreksi hipernatremia kronis dibatasi maksimal 10 mEq/L dalam 24 jam.',
  },
  // 13
  {
    topic: 'Diabetes Insipidus Sentral vs Nefrogenik',
    v: 'Pasien laki-laki 36 tahun pasca operasi tumor hipofisis mengalami poliuria sangat masif (urin jernih 7 liter/hari, osmolalitas urin 95 mOsm/kg), haus terus-menerus, dan Na⁺ serum 152 mEq/L. Setelah diberikan uji Desmopressin (DDAVP), osmolalitas urin melonjak > 50% menjadi 450 mOsm/kg dan produksi urin turun drastis. Diagnosis dan terapi pasien ini adalah?',
    o: [
      'Polidipsia primer; batasi asupan air',
      'DI nefrogenik litium; amilorid dan tiazid',
      'DI sentral; substitusi Desmopressin',
      'SIADH berat; antagonis reseptor V2',
      'Diabetes melitus tipe 1; insulin basal',
    ],
    c: 2,
    e: 'Diabetes insipidus (poliuria hipotonik osmolalitas urin < 300 dengan hipernatremia/hiperosmolalitas serum) merespons tajam terhadap desmopressin (> 50% kenaikan osmolalitas urin) pada DI sentral akibat kurangnya ADH dari hipofisis posterior.',
  },
  // 14
  {
    topic: 'Diabetes Insipidus Nefrogenik Akibat Litium',
    v: 'Perempuan 40 tahun penderita gangguan bipolar yang rutin mengonsumsi Litium karbonat selama 8 tahun datang dengan keluhan haus hebat dan kencing sangat banyak (6 L/hari), Na⁺ serum 150 mEq/L, osmolalitas urin 110 mOsm/kg, dan TIDAK menunjukkan kenaikan bermakna osmolalitas urin setelah pemberian Desmopressin. Diagnosis dan opsi terapi bila litium tidak bisa langsung dihentikan adalah?',
    o: [
      'Polidipsia primer akibat gangguan psikiatri',
      'Sistitis kronis berulang pascainfeksi',
      'DI nefrogenik litium; amilorid/tiazid',
      'SIADH sekunder akibat tumor paru',
      'DI sentral; desmopressin dosis tinggi',
    ],
    c: 2,
    e: 'Litium masuk ke sel prinsipal tubulus kolektivus lewat kanal ENaC dan merusak respons terhadap ADH (DI nefrogenik). Amilorid memblok ENaC sehingga mencegah toksisitas litium berlanjut dan mengurangi poliuria (bersama tiazid/NSAID bila perlu).',
  },
  // 15
  {
    topic: 'Hiperkalsemia Akut Berat',
    v: 'Perempuan 62 tahun penderita kanker payudara metastasis tulang datang dengan mual hebat, konstipasi berat, poliuria, dan kesadaran bingung (letargis). Kalsium serum 14,8 mg/dL (hiperkalsemia berat), EKG menunjukkan interval QT MEMENDEK. Terapi lini pertama paling segera dalam jam-jam pertama sebelum obat penekan resorpsi tulang bekerja adalah?',
    o: [
      'Suplementasi vitamin D dosis tinggi oral',
      'Rehidrasi NaCl 0,9% + kalsitonin + bisfosfonat',
      'Pemberian diuretik golongan tiazid oral',
      'Furosemid dosis tinggi sejak saat dehidrasi',
      'Pemberian kalsium glukonas IV bolus',
    ],
    c: 1,
    e: 'Hiperkalsemia memicu diabetes insipidus nefrogenik dan dehidrasi berat; langkah pertama mutlak adalah rehidrasi agresif NaCl 0,9% (memulihkan GFR dan meningkatkan ekskresi kalsium), disertai kalsitonin (cepat namun takifilaksis) dan bisfosfonat IV (puncak 2–4 hari). Furosemid tidak rutin diberikan sebelum euvolemia!',
  },
  // 16
  {
    topic: 'Penyebab Tersering Hiperkalsemia Rawat Jalan vs Rawat Inap',
    v: 'Secara klinis, dua penyebab utama yang menyumbang sekitar 90% seluruh kasus hiperkalsemia (masing-masing tersering pada pasien rawat jalan asimtomatik dan pasien rawat inap simtomatik berat) adalah?',
    o: [
      'Diuretik tiazid dan minum susu ringan',
      'Hipervitaminosis A dan sarkoidosis',
      'Rhabdomiolisis akut dan GNAPS',
      'Hipotiroidisme dan penyakit Addison',
      'Hiperparatiroidisme & Keganasan',
    ],
    c: 4,
    e: 'Hiperparatiroidisme primer (adenoma paratiroid) adalah penyebab #1 hiperkalsemia rawat jalan (PTH tinggi/tidak tersupresi), sedangkan keganasan (SCC paru menghasilkan PTHrP, mieloma, kanker payudara) penyebab #1 di rawat inap (PTH tersupresi).',
  },
  // 17
  {
    topic: 'Hipokalsemia Akut Simtomatik',
    v: 'Perempuan 35 tahun 1 hari pasca operasi tiroidektomi total mengeluh kesemutan di sekitar mulut (perioral parestesia) dan ujung jari, diikuti kram spasme otot karpopedal (Trousseau sign positif saat manset tensi dipompa di atas TDS selama 3 menit, dan Chvostek sign positif saat saraf fasialis diketuk). Kalsium serum 6,6 mg/dL dengan interval QT MEMANJANG di EKG. Terapi daruratnya adalah?',
    o: [
      'Diuretik loop furosemid intravena',
      'Pemberian bisfosfonat zoledronat IV',
      'Infus natrium bikarbonat isotonik',
      'Ca glukonas IV, lanjut kalsium oral',
      'Kalsium karbonat oral dosis kecil saja',
    ],
    c: 3,
    e: 'Hipokalsemia berat simtomatik (tetani, kejang, laringospasme, pemanjangan QT) akibat hipoparatiroidisme pascatiroidektomi membutuhkan Kalsium Glukonas IV segera dan evaluasi kadar magnesium (Mg rendah menghambat pelepasan dan kerja PTH).',
  },
  // 18
  {
    topic: 'Koreksi Kalsium Terhadap Kadar Albumin',
    v: 'Pasien sirosis berat memiliki kadar albumin serum 2,0 g/dL dan total kalsium serum laboratorium 7,6 mg/dL tanpa gejala kesemutan atau tanda Chvostek/Trousseau. Dengan menggunakan rumus koreksi Payne [Ca terkoreksi = Ca terukur + 0,8 × (4,0 − Albumin)], kesimpulan yang benar adalah?',
    o: [
      'Wajib beri bisfosfonat',
      'Pasien mengalami hipokalsemia berat mengancam nyawa; wajib Kalsium Glukonas IV segera',
      'Albumin tidak memengaruhi kalsium total',
      'Kalsium terkoreksi adalah 14,0 mg/dL',
      'Kalsium terkoreksi adalah 7,6 + 0,8 × (4,0 − 2,0) = 9,2 mg/dL',
    ],
    c: 4,
    e: 'Sekitar 40–45% kalsium darah terikat albumin sehingga hipoalbuminemia menurunkan kalsium total padahal fraksi kalsium terionisasi bebas (aktif biologis) tetap normal; selalu hitung Ca terkoreksi atau ukur kalsium terionisasi langsung.',
  },
  // 19
  {
    topic: 'Hipokalsemia & Alkalosis Respiratorik (Hiperventilasi)',
    v: 'Perempuan 22 tahun datang dengan serangan panik bernapas cepat dan dalam (hiperventilasi akut), mengeluh kesemutan di kedua tangan dan sekitar bibir serta jari kaku spasme (karpopedal) meskipun total kalsium serumnya normal 9,4 mg/dL. Mekanisme gejala tetani akut ini adalah?',
    o: [
      'Terjadinya penurunan kadar glukosa darah secara mendadak',
      'Peningkatan pH bikin albumin mengikat kalsium terionisasi',
      'Penurunan kalsium total drastis lewat ginjal dalam 5 menit',
      'Serangan kejang epilepsi fokal akibat alkalosis darah',
      'Peningkatan drastis kadar kalium darah intraseluler akut',
    ],
    c: 1,
    e: 'Alkalemia akut meningkatkan afinitas albumin terhadap kalsium (proton terlepas dari situs ikat albumin lalu diganti Ca²⁺), menurunkan cepat kalsium terionisasi bebas tanpa mengubah kadar kalsium total; membaik dengan menenangkan pasien dan mengatasi hiperventilasi.',
  },
  // 20
  {
    topic: 'Hipofosfatemia Berat',
    v: 'Pasien alkoholik atau pasien malnutrisi berat yang mendapat nutrisi tinggi kalori cepat memiliki kadar fosfat serum 0,8 mg/dL disertai kelemahan diafragma sulit lepas ventilator, rabdomiolisis, dan hemolisis. Batas fosfat serum < 1,0 mg/dL (hipofosfatemia berat simtomatik) ditangani dengan?',
    o: [
      'Suplementasi fosfat IV hati-hati',
      'Pemberian insulin bolus dosis besar',
      'Antasida aluminium hidroksida tinggi',
      'Pengikat fosfat kalsium karbonat',
      'Diuretik loop furosemid intravena',
    ],
    c: 0,
    e: 'Fosfat esensial untuk produksi ATP dan 2,3-BPG eritrosit; hipofosfatemia berat (< 1 mg/dL) memicu gagal napas, gagal jantung, hemolisis, dan rabdomiolisis sehingga butuh suplementasi fosfat IV terkontrol (hindari antasida aluminium/magnesium yang mengikat fosfat usus).',
  },
  // 21
  {
    topic: 'Analisis Gas Darah: Langkah Sistematis Dasar',
    v: 'Pasien datang dengan hasil AGD: pH 7,26, PaCO₂ 28 mmHg, HCO₃⁻ 12 mEq/L, Na⁺ 138 mEq/L, Cl⁻ 100 mEq/L. Identifikasi gangguan asam-basa utama, kecukupan kompensasinya (Rumus Winter = 1,5 × HCO₃⁻ + 8 ± 2), dan nilai anion gap-nya?',
    o: [
      'Asidosis respiratorik primer',
      'Alkalosis respiratorik murni',
      'HAGMA kompensasi tepat',
      'Alkalosis metabolik primer',
      'Asidosis metabolik AG normal',
    ],
    c: 2,
    e: 'pH < 7,35 dan HCO₃⁻ turun = asidosis metabolik; Rumus Winter (1,5×12 + 8 ± 2 = 24–28 mmHg) cocok dengan PaCO₂ 28 mmHg (terkompensasi tepat); Anion Gap = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (100+12) = 26 mEq/L (tinggi; normal 8–12).',
  },
  // 22
  {
    topic: 'Asidosis Metabolik Anion Gap Tinggi ("MUDPILES" / "GOLDMARK")',
    v: 'Manakah kelompok penyebab utama Asidosis Metabolik dengan Anion Gap Tinggi (HAGMA) berikut yang PALING TEPAT?',
    o: [
      'Penyakit Paru Obstruktif Kronis eksaserbasi akut',
      'Muntah-muntah hebat dan penggunaan Furosemid',
      'Hiperventilasi berat akibat gangguan kecemasan',
      'Ketoasidosis, Laktat, Uremia, Toksin',
      'Diare cair berat dan Asidosis Tubulus Ginjal',
    ],
    c: 3,
    e: 'Asidosis metabolik AG tinggi disebabkan penumpukan asam tak terukur (MUDPILES: Metanol, Uremia, DKA, Paraldehid/Propilen glikol, Isoniazid/Besi, Laktat, Etilen glikol, Salisilat), sedangkan diare dan RTA menyebabkan AG normal (hiperkloremik).',
  },
  // 23
  {
    topic: 'Asidosis Metabolik Anion Gap Normal (Hiperkloremik)',
    v: 'Laki-laki 30 tahun mengalami diare cair profus selama 4 hari dengan hasil AGD: pH 7,28, PaCO₂ 29 mmHg, HCO₃⁻ 13 mEq/L, Na⁺ 137 mEq/L, Cl⁻ 115 mEq/L (Anion Gap = 9 mEq/L). Mengapa pada diare berat maupun Asidosis Tubulus Ginjal terjadi asidosis metabolik dengan Anion Gap NORMAL (hiperkloremik)?',
    o: [
      'Karena penumpukan asam laktat jaringan',
      'Karena penumpukan badan keton di darah',
      'Karena retensi CO₂ kronis di alveolus paru',
      'Karena kelebihan ion kalium dalam plasma',
      'Hilang HCO₃⁻ naikkan klorida serum',
    ],
    c: 4,
    e: 'Hilangnya HCO₃⁻ langsung dari saluran cerna (diare, fistula pankreas) atau gangguan ginjal (RTA tipe 1, 2, 4) dikompensasi retensi Cl⁻ sehingga Anion Gap tetap normal (8–12 mEq/L).',
  },
  // 24
  {
    topic: 'Alkalosis Metabolik: Salin-Responsif vs Salin-Resisten',
    v: 'Laki-laki 26 tahun dengan stenosis pilorus atau hiperemesis gravidarum mengalami muntah-muntah isi lambung hebat selama 5 hari. AGD: pH 7,52, PaCO₂ 48 mmHg, HCO₃⁻ 38 mEq/L, Cl⁻ serum 86 mEq/L, K⁺ 2,9 mEq/L, dan Klorida urin sangat rendah (< 10–20 mEq/L). Tata laksana koreksi yang memulihkan keseimbangan asam-basa kondisi ini adalah?',
    o: [
      'Intubasi endotrakeal dan hiperventilasi',
      'Infus natrium bikarbonat isotonik rutin',
      'Asetazolamid tunggal tanpa infus cairan',
      'Infus NaCl 0,9% disertai suplementasi KCl',
      'Pemberian antagonis aldosteron spironolakton',
    ],
    c: 3,
    e: 'Muntah/NGT membuang HCl memicu alkalosis metabolik sensitif-salin (Cl urin < 20 mEq/L); kontraksi volume dan defisiensi klorida/kalium mempertahankan reabsorpsi HCO₃⁻ di ginjal hingga dikoreksi dengan NaCl 0,9% + KCl.',
  },
  // 25
  {
    topic: 'Alkalosis Metabolik Resisten-Salin (Kelebihan Mineralokortikoid)',
    v: 'Pasien hipertensi dan hipokalemia datang dengan alkalosis metabolik (pH 7,49, HCO₃⁻ 33 mEq/L), namun kadar Klorida urinnya justru tinggi (> 20–40 mEq/L) dan pasien tidak muntah maupun memakai diuretik baru-baru ini (TD tinggi dengan volume intravaskular penuh). Penyebab klasik alkalosis metabolik resisten-salin ini adalah?',
    o: [
      'Hiperaldosteronisme / Cushing',
      'Muntah-muntah keracunan makanan',
      'Diare cair kronis berulang',
      'Serangan asma bronkial akut',
      'Ketoasidosis diabetikum berat',
    ],
    c: 0,
    e: 'Kelebihan aktivitas mineralokortikoid (hiperaldosteronisme primer, Cushing, sindrom Liddle) menyebabkan hipertensi, hipokalemia, dan ekskresi H⁺ berlebih di ginjal memicu alkalosis metabolik dengan Cl⁻ urin tinggi (> 20 mEq/L) yang tidak membaik dengan infus NaCl 0,9%.',
  },
  // 26
  {
    topic: 'Asidosis Respiratorik Akut vs Kronis',
    v: 'Laki-laki 68 tahun penderita PPOK berat datang dengan sesak napas ringan tanpa eksaserbasi akut saat kontrol rutin. AGD menunjukkan pH 7,37 (hampir normal), PaCO₂ 62 mmHg, dan HCO₃⁻ 35 mEq/L. Pola AGD ini mencerminkan?',
    o: [
      'Asidosis respiratorik kronis terkompensasi penuh',
      'Asidosis metabolik primer tanpa kompensasi',
      'Asidosis respiratorik akut belum terkompensasi',
      'Alkalosis metabolik primer akibat muntah',
      'Alkalosis respiratorik akut akibat hiperventilasi',
    ],
    c: 0,
    e: 'Pada retensi CO₂ kronis (PPOK stabil), ginjal meningkatkan reabsorpsi/produksi HCO₃⁻ selama 3–5 hari (~3,5–4 mEq/L per 10 mmHg kenaikan PaCO₂ di atas 40) sehingga pH kembali mendekati normal (7,35–7,38).',
  },
  // 27
  {
    topic: 'Gangguan Asam-Basa Campuran pada Intoksikasi Salisilat (Aspirin)',
    v: 'Perempuan 24 tahun menelan sejumlah besar tablet aspirin 6 jam lalu, datang dengan keluhan telinga berdenging (tinitus), mual muntah, demam ringan, dan napas sangat cepat dalam. AGD menunjukkan pH 7,42, PaCO₂ 20 mmHg, HCO₃⁻ 12 mEq/L, dan Anion Gap 24 mEq/L. Gangguan asam-basa campuran khas intoksikasi salisilat ini adalah?',
    o: [
      'Asidosis respiratorik + alkalosis metabolik',
      'Alkalosis respiratorik + HAGMA bersamaan',
      'Alkalosis metabolik murni akibat muntah',
      'Hasil analisis gas darah batas normal',
      'Asidosis metabolik AG normal murni',
    ],
    c: 1,
    e: 'Rumus Winter untuk HCO₃⁻ 12 memprediksi PaCO₂ 24–28 mmHg; di sini PaCO₂ jauh lebih rendah (20 mmHg) sehingga membuktikan adanya alkalosis respiratorik primer sekaligus asidosis metabolik AG tinggi — kombinasi klasik keracunan aspirin!',
  },
  // 28
  {
    topic: 'RTA Tipe 1 (Distal Renal Tubular Acidosis)',
    v: 'Perempuan 32 tahun penderita Sindrom Sjogren datang dengan kelemahan otot (K⁺ 2,6 mEq/L), nefrolitiasis kalsium fosfat berulang/nefrokalsinosis pada USG, dan asidosis metabolik gap anion normal (HCO₃⁻ 14 mEq/L), namun pH urinnya tetap BASA (pH urin 6,8, selalu > 5,5) meski dalam keadaan asidosis sistemik! Diagnosis dan terapinya adalah?',
    o: [
      'RTA Tipe 1; kalium sitrat',
      'RTA Tipe 4; fludrokortison oral',
      'Sindrom Liddle herediter',
      'Ketoasidosis diabetikum berat',
      'Diare kronis akibat malabsorpsi',
    ],
    c: 0,
    e: 'Pada RTA Distal (Tipe 1, sering terkait Sjogren/SLE), sel interkalata alfa gagal menyekresikan asam H⁺ ke urin sehingga pH urin tidak pernah bisa turun < 5,5 meski darah asidosis; memicu hipokalemia, mobilisasi kalsium tulang, hipositraturia, dan batu kalsium fosfat/nefrokalsinosis.',
  },
  // 29
  {
    topic: 'Hipomagnesemia & Komplikasinya',
    v: 'Pasien dengan diare kronis, alkoholisme, dan penggunaan PPI bertahun-tahun datang dengan tremor, hiperefleksia, kejang, hipokalemia refrakter, dan hipokalsemia yang juga gagal membaik dengan kalsium saja, disertai EKG takikardia ventrikel polimorfik (Torsades de Pointes). Kadar Mg²⁺ serum 0,9 mg/dL. Terapi emergensi pada Torsades de Pointes akibat hipomagnesemia adalah?',
    o: [
      'Amiodaron IV bolus saja',
      'Magnesium sulfat IV bolus-infus',
      'Digoksin intravena dosis penuh',
      'Furosemid intravena berulang',
      'Kalsium karbonat oral saja',
    ],
    c: 1,
    e: 'Hipomagnesemia berat menyebabkan hipokalemia refrakter, hipokalsemia (menekan sekresi dan kerja PTH), dan torsades de pointes; MgSO₄ IV adalah obat pilihan utama untuk menstabilkan miokard pada torsades de pointes.',
  },
  // 30
  {
    topic: 'Hipermagnesemia Iatrogenik pada Preeklampsia / PGK',
    v: 'Perempuan hamil dengan preeklampsia berat (juga memiliki oliguria) sedang mendapat infus MgSO₄. Saat evaluasi perawat menemukan refleks patela MENGHILANG, frekuensi napas melambat menjadi 8 ×/menit, mengantuk berat, dan TD turun. Antidotum spesifik untuk melawan toksisitas hipermagnesemia ini sekaligus langkah segera adalah?',
    o: [
      'Berikan atropin sulfat intravena',
      'Berikan bolus insulin reguler IV',
      'Stop MgSO₄; Ca Glukonas IV',
      'Berikan infus NaCl 3% cepat',
      'Berikan nalokson IV segera',
    ],
    c: 2,
    e: 'Tanda klinis toksisitas magnesium berurutan: hilangnya refleks tendon dalam (patela), depresi napas (< 12 ×/menit), blok jantung, hingga henti jantung. Segera hentikan MgSO₄ dan berikan antidotum fisiologis Kalsium Glukonas 10% 1 g IV.',
  },
  // 31
  {
    topic: 'Asidosis Metabolik: Kapan Memberikan Natrium Bikarbonat IV?',
    v: 'Pada pasien asidosis metabolik (misalnya asidosis laktat akibat syok sepsis atau DKA), pemberian infus Natrium Bikarbonat (NaHCO₃) secara rutin umumnya TIDAK dianjurkan bila pH > 7,1–7,15 karena berisiko memicu asidosis intraseluler paradoks akibat peningkatan CO₂, hipernatremia, dan pergeseran kurva oksihemoglobin. Pada kondisi manakah terapi alkali (NaHCO₃) jelas bermanfaat?',
    o: [
      'Alkalosis metabolik pascamuntah berulang',
      'Semua pasien sesak napas dengan pH 7,34',
      'NAGMA berat, pH < 7,1, atau toksisitas TCA',
      'Asidosis respiratorik kronis PPOK ringan',
      'Hiperventilasi psikogenik karena serangan panik',
    ],
    c: 2,
    e: 'Pada asidosis kehilangan HCO₃⁻ murni (diare berat/RTA/PGK kronis), hiperkalemia dengan asidosis berat, pH sangat kritis (< 7,0–7,1), serta alkalinisasi urin/darah pada keracunan salisilat atau antidepresan trisiklik, natrium bikarbonat jelas bermanfaat.',
  },
  // 32
  {
    topic: 'Persiapan Cairan Pemeliharaan Dewasa (Rumus Holliday-Segar / Berat Badan)',
    v: 'Seorang pasien dewasa (BB 60 kg) yang dipuasakan pasca operasi tanpa kehilangan cairan abnormal membutuhkan cairan pemeliharaan harian sekitar 2.100–2.300 mL/hari (sekitar 30–35 mL/kgBB/hari). Kebutuhan basal harian Natrium dan Kalium pada dewasa normal berkisar?',
    o: [
      'Natrium 1–2 mEq/kg dan Kalium 1 mEq/kg/hari',
      'Natrium 10–15 mEq/kg dan Kalium 10 mEq/kg/hari',
      'Nol asupan natrium dan nol kalium selamanya',
      'Infus 10 liter cairan NaCl 3% setiap hari',
      'Hanya berikan air suling murni intravena',
    ],
    c: 0,
    e: 'Kebutuhan rumatan cairan dewasa sekitar 30–35 mL/kgBB/hari (atau rumus Holliday-Segar 100/50/20) dengan kebutuhan Na⁺ ≈ 1–2 mEq/kg/hari dan K⁺ ≈ 0,5–1 mEq/kg/hari; jangan pernah menyuntikkan air steril/akuades murni IV tanpa dekstrosa/elektrolit karena memicu hemolisis masif.',
  },
  // 33
  {
    topic: 'Koreksi Asidosis Kronis pada Pasien PGK Rawat Jalan',
    v: 'Laki-laki 60 tahun dengan PGK stadium 4 datang kontrol rutin tanpa keluhan akut; didapatkan bikarbonat (HCO₃⁻) serum stabil di angka 17 mEq/L (< 22 mEq/L). Manfaat pemberian Natrium Bikarbonat oral jangka panjang pada asidosis metabolik kronis pasien PGK adalah?',
    o: [
      'Menurunkan kadar kalsium darah menjadi 4 mg/dL',
      'Memicu terjadinya gagal jantung akut pada pasien',
      'Menghilangkan kebutuhan dialisis meski sudah anuria',
      'Menyembuhkan infeksi saluran kemih yang berulang',
      'Mencegah pengeroposan tulang dan perlambat PGK',
    ],
    c: 4,
    e: 'Menurut KDIGO, suplementasi natrium bikarbonat oral (menjaga HCO₃⁻ serum ≥ 22 mEq/L) pada PGK mencegah resorpsi tulang, memperbaiki nutrisi otot, dan terbukti memperlambat progresi PGK.',
  },
  // 34
  {
    topic: 'Hiponatremia akibat Tiazid vs Loop Diuretik',
    v: 'Perempuan 72 tahun baru 2 minggu lalu mendapat obat hipertensi baru, kini dibawa karena lemas bingung dengan Natrium serum 117 mEq/L dan Kalium 3,0 mEq/L. Golongan diuretik yang paling sering mencetuskan hiponatremia berat pada wanita lanjut usia karena menghambat reabsorpsi NaCl di segmen pengencer tubulus distal tanpa mengganggu kemampuan pemekatan medula (sehingga ADH tetap bekerja optimal menahan air) adalah?',
    o: [
      'Asetazolamid',
      'Tolvaptan (antagonis reseptor V2 justru meningkatkan natrium)',
      'Furosemid (loop diuretic)',
      'Manitol',
      'Golongan Tiazid',
    ],
    c: 4,
    e: 'Diuretik tiazid merupakan salah satu penyebab tersering hiponatremia akibat obat pada lansia karena menghambat segmen pengencer kortikal (NCCT) sementara gradien hipertonik medula tetap utuh untuk menyerap air bebas saat ADH aktif.',
  },
  // 35
  {
    topic: 'Vaptan (Tolvaptan) pada Hiponatremia',
    v: 'Obat golongan Vaptan (seperti Tolvaptan, antagonis selektif reseptor vasopresin V2 di duktus koligens) menghasilkan akuareis (ekskresi air murni tanpa elektrolit) untuk meningkatkan kadar natrium serum. Pada jenis hiponatremia manakah obat ini DIKONTRAINDIKASIKAN mutlak?',
    o: [
      'Hiponatremia euvolemik kronis stabil',
      'Hiponatremia hipovolemik & sirosis berat',
      'Penyakit ginjal polikistik dominan (ADPKD)',
      'Gagal jantung kongestif dengan edema berat',
      'SIADH berat refrakter restriksi cairan',
    ],
    c: 1,
    e: 'Antagonis reseptor V2 (vaptan) memperparah kekurangan volume jika diberikan pada hiponatremia hipovolemik sehingga memicu syok/AKI; kontraindikasi juga bila pasien tidak bisa merasakan haus atau mengganti cairan.',
  },
  // 36
  {
    topic: 'Hiperfosfatemia & Sindrom Pseudohiperkalemia',
    v: 'Pasien leukositosis ekstrem (leukemia dengan leukosit 280.000/µL) atau trombositosis ekstrem (trombosit 1.200.000/µL), atau saat pengambilan darah dengan torniket dipasang sangat lama dan dikepal-kepal keras hingga sampel lisis, menunjukkan K⁺ serum 6,6 mEq/L padahal EKG normal sempurna dan tidak ada gangguan ginjal maupun gejala otot. Fenomena ini disebut?',
    o: [
      'Hiperkalemia sejati mengancam nyawa; wajib hemodialisis segera',
      'Hipokalemia terselubung',
      'Penyakit Addison',
      'Pseudohiperkalemia',
      'RTA tipe 4',
    ],
    c: 3,
    e: 'Pada pseudohiperkalemia, sel darah putih/trombosit yang rapuh atau hemolisis mekanis saat flebotomi melepaskan K⁺ ke serum di dalam tabung; konfirmasi dengan mengambil plasma heparin tanpa torniket (blood gas analyzer segera) sambil memastikan EKG normal sebelum memberi terapi penurun K⁺ agresif yang bisa memicu hipokalemia fatal.',
  },
  // 37
  {
    topic: 'Hiperkalemia akibat Obat-obatan Umum',
    v: 'Seorang pasien PGK stadium 3 dengan K⁺ awal 4,7 mEq/L mengalami lonjakan K⁺ menjadi 6,2 mEq/L setelah mulai mengonsumsi kombinasi obat untuk gagal jantung dan infeksi kulitnya. Kombinasi obat manakah yang paling dikenal menghambat ekskresi kalium ginjal (menekan aldosteron atau memblok ENaC) sehingga memicu hiperkalemia?',
    o: [
      'Omeprazol + Antasida aluminium',
      'Amlodipin + Parasetamol + Amoksisilin',
      'Simvastatin + Aspirin dosis 80 mg',
      'ACEi/ARB + Spironolakton + OAINS/TMP',
      'Furosemid + Salbutamol + Tiazid',
    ],
    c: 3,
    e: 'ACEi/ARB menurunkan aldosteron, Spironolakton memblok reseptor aldosteron, OAINS menurunkan renin/GFR, dan Trimetoprim/Amilorid memblok kanal ENaC — kombinasi kelas-kelas ini sering mencetuskan hiperkalemia berat.',
  },
  // 38
  {
    topic: 'Ekskresi Asam & Amoniagenesis Ginjal',
    v: 'Untuk mempertahankan keseimbangan pH darah setiap hari, ginjal tidak hanya mereabsorpsi 100% bikarbonat yang terfiltrasi di tubulus proksimal, tetapi juga menghasilkan bikarbonat baru dengan cara menyekresikan ion H⁺ ke lumen urin yang didapar (buffered) terutama oleh dua sistem penyangga urin utama, yaitu?',
    o: [
      'Glukosa dan kolesterol',
      'Natrium klorida dan urea',
      'Kreatinin dan bilirubin',
      'Albumin dan fibrinogen',
      'Amonia dan Asam tertitrasi',
    ],
    c: 4,
    e: 'Ion H⁺ bebas yang disekresi oleh duktus koligens segera ditangkap oleh fosfat (titratable acid) dan terutama NH₃ (amoniagenesis di tubulus proksimal menghasilkan NH₄⁺ yang diekskresikan); setiap H⁺ yang terbuang menghasilkan 1 HCO₃⁻ baru ke darah.',
  },
  // 39
  {
    topic: 'Perbedaan EKG Hipokalsemia vs Hiperkalsemia',
    v: 'Seorang dokter mengevaluasi efek gangguan kalsium pada interval segmen ST dan QT elektrokardiogram. Pasangan perubahan EKG yang paling tepat antara Hipokalsemia dan Hiperkalsemia adalah?',
    o: [
      'Hipokalsemia memendekkan QT; Hiperkalsemia memanjangkan QT',
      'Keduanya tidak memengaruhi interval QT',
      'Hipokalsemia MEMANJANGKAN interval QT; Hiperkalsemia MEMENDEKKAN interval QT',
      'Hipokalsemia memunculkan gelombang delta',
      'Hiperkalsemia selalu menyebabkan blok AV total derajat III pada kadar 11 mg/dL',
    ],
    c: 2,
    e: 'Kalsium memengaruhi fase plateau (fase 2) potensial aksi miokard: kalsium rendah memperpanjang fase 2 (QT memanjang, berisiko torsades), sedangkan kalsium tinggi mempercepat repolarisasi fase 2 (QT memendek).',
  },
  // 40
  {
    topic: 'Osmolalitas Plasma Efektif (Tonisitas) vs Osmolalitas Terukur',
    v: 'Pasien gagal ginjal berat memiliki BUN/ureum sangat tinggi (140 mg/dL), glukosa 100 mg/dL, dan Natrium 140 mEq/L sehingga osmolalitas plasma terhitung ≈ 335 mOsm/kg (hiperosmolar). Namun pasien tidak mengalami penyusutan sel (dehidrasi seluler) oleh urea karena?',
    o: [
      'Membran sel tubuh menjadi kedap terhadap air',
      'Natrium plasma menghilang seluruhnya ke urin',
      'Urea sama sekali tidak larut dalam air',
      'Urea bebas tembus membran tanpa gradien tonik',
      'Urea hanya menumpuk di luar pembuluh darah',
    ],
    c: 3,
    e: 'Tonisitas (osmolalitas efektif) ditentukan hanya oleh zat terlarut yang tidak mudah menembus membran sel (Na⁺ dan glukosa saat defisiensi insulin, serta manitol); urea menembus membran sel dengan bebas sehingga bersifat osmol inefektif dalam keseimbangan air.',
  },
  // 41
  {
    topic: 'Defisit Cairan pada Dehidrasi Hipernatremik Anak/Dewasa',
    v: 'Rumus praktis memperkirakan defisit air bebas (Free Water Deficit) pada pasien hipernatremia kronis berat untuk merencanakan penggantian cairan bertahap adalah: TBW × [(Na⁺ serum / 140) − 1]. Jika seorang pria 70 kg (TBW ≈ 60% × 70 = 42 L) memiliki Na⁺ serum 154 mEq/L, perkiraan defisit air bebasnya adalah?',
    o: [
      '4,2 liter bertahap 48–72 jam',
      'Tidak terdapat defisit cairan',
      '12 liter cairan NaCl 3% IV',
      '0,5 liter cairan bebas',
      '20 liter dalam 2 jam pertama',
    ],
    c: 0,
    e: 'TBW = 42 L; [(154/140) − 1] = 1,1 − 1 = 0,1; Defisit = 42 × 0,1 = 4,2 liter air bebas yang diganti perlahan dalam 48–72 jam agar penurunan Na⁺ tetap aman (≤ 10 mEq/L/hari).',
  },
  // 42
  {
    topic: 'Hiperkalemia pada Defisiensi Insulin (DKA)',
    v: 'Pasien ketoasidosis diabetikum (DKA) sering datang ke IGD dengan kadar kalium serum awal NORMAL atau bahkan TINGGI (misalnya 5,6 mEq/L) meskipun sebenarnya cadangan total kalium tubuhnya sangat menipis akibat diuresis osmotik. Mengapa kalium serum terlihat tinggi saat masuk sebelum terapi insulin?',
    o: [
      'Badan keton mengandung molekul kalium dosis tinggi',
      'Ginjal menyerap 100% kalium urin kembali ke darah',
      'Pemberian insulin membuang kalium langsung lewat napas',
      'Kurang insulin dorong K⁺ keluar sel, anjlok saat terapi',
      'Pasien DKA selalu mengonsumsi banyak pisang sebelumnya',
    ],
    c: 3,
    e: 'Pada DKA, tidak adanya insulin dan hipertonisitas mengeluarkan K⁺ dari sel ke darah. Begitu insulin IV dimulai, K⁺ masuk kembali ke sel secara masif; oleh karena itu bila K⁺ < 5,2–5,5 mEq/L dengan urin keluar baik, KCl wajib ditambahkan ke cairan infus, dan bila K⁺ < 3,3 mEq/L insulin HARUS ditunda sampai K⁺ dikoreksi dulu!',
  },
  // 43
  {
    topic: 'Anion Gap Normal: Delta-Delta Gap pada Campuran',
    v: 'Seorang pasien syok sepsis disertai diare hebat memiliki Na⁺ 140, Cl⁻ 110, HCO₃⁻ 10 mEq/L (Anion Gap = 20, kenaikan ΔAG = 20 − 12 = 8 mEq/L, sedangkan penurunan ΔHCO₃⁻ = 24 − 10 = 14 mEq/L). Rasio ΔAG / ΔHCO₃⁻ sebesar 8 / 14 ≈ 0,57 (< 0,8) mengindikasikan adanya?',
    o: [
      'Asidosis respiratorik primer saja',
      'Kombinasi asidosis AG tinggi dan AG normal',
      'Hanya hiperventilasi psikogenik akut',
      'Alkalosis metabolik murni tanpa asidosis',
      'Keseimbangan asam-basa normal sempurna',
    ],
    c: 1,
    e: 'Pada HAGMA murni, setiap kenaikan 1 mEq/L AG menurunkan HCO₃⁻ ~1 mEq/L (rasio Δ/Δ ≈ 1–2). Bila ΔHCO₃⁻ jauh lebih besar daripada ΔAG (rasio < 0,8), berarti ada kehilangan bikarbonat tambahan dari asidosis AG normal (diare/RTA); bila rasio > 2, berarti ada alkalosis metabolik penyerta.',
  },
  // 44
  {
    topic: 'Hipertensi & Hipokalemia: Sindrom Liddle vs Eksogen Akar Manis',
    v: 'Seorang laki-laki 45 tahun hobi mengonsumsi suplemen/permen ekstrak akar manis hitam (black licorice / asam glisirizinat) dalam jumlah besar setiap hari datang dengan hipertensi baru, hipokalemia (2,8 mEq/L), dan alkalosis metabolik, namun kadar renin DAN aldosteron serumnya KEDUANYA TERSUPRESI RENDAH! Mekanismenya adalah?',
    o: [
      'Licorice merusak membran filtrasi glomerulus secara langsung',
      'Licorice hambat 11β-HSD2 sehingga kortisol aktifkan reseptor',
      'Licorice merangsang kelenjar adrenal produksi aldosteron tinggi',
      'Licorice menghambat absorpsi natrium di tubulus proksimal',
      'Gambaran khas sindrom sekresi hormon antidiuretik berlebih',
    ],
    c: 1,
    e: 'Normalnya enzim 11β-HSD2 melindungi reseptor aldosteron dari kortisol yang kadarnya jauh lebih tinggi; licorice menghambat enzim ini sehingga kortisol mengaktifkan reseptor aldosteron secara langsung (hipertensi, hipokalemia, alkalosis, dengan renin & aldosteron rendah).',
  },
  // 45
  {
    topic: 'Asidosis Tubulus Ginjal Tipe 2 (Proksimal)',
    v: 'Pada pasien dengan RTA Tipe 2 (gangguan reabsorpsi bikarbonat di tubulus proksimal), pada keadaan stabil setelah kadar HCO₃⁻ serum turun mencapai ambang baru (mis. 15 mEq/L), berapa pH urin pasien tersebut?',
    o: [
      'Dapat menjadi asam (< 5,5) saat stabil',
      'Ginjal tidak mampu mengeluarkan urin',
      'Mengandung silinder eritrosit dismorfik',
      'Selalu konstan pada angka pH 9,0',
      'Selalu di atas pH 7,5 selamanya',
    ],
    c: 0,
    e: 'Pada RTA tipe 2, begitu HCO₃⁻ darah turun di bawah ambang reabsorpsi proksimal yang baru, semua bikarbonat kembali terserap dan duktus koligens distal tetap mampu mengasamkan urin menjadi pH < 5,5 (tetapi bila diberi bikarbonat oral, bikarbonat tumpah ke urin sehingga pH urin naik > 7).',
  },
  // 46
  {
    topic: 'Hipofosfatemia Akibat Antasida Kronis',
    v: 'Seorang pasien gastritis kronis mengonsumsi sirup antasida yang mengandung Aluminium Hidroksida secara berlebihan setiap hari selama berbulan-bulan, lalu mengeluh nyeri tulang difus dan kelemahan otot proksimal dengan kadar fosfat serum sangat rendah (1,3 mg/dL). Mekanismenya adalah?',
    o: [
      'Antasida menyebabkan hiperkalemia derajat mengancam',
      'Aluminium hidroksida merusak glomerulus secara langsung',
      'Antasida memicu terjadinya diabetes insipidus sentral',
      'Antasida meningkatkan ekskresi vitamin D lewat paru',
      'Aluminium ikat fosfat di usus memicu hipofosfatemia',
    ],
    c: 4,
    e: 'Antasida berbasis aluminium hidroksida merupakan pengikat fosfat saluran cerna yang kuat; pemakaian jangka panjang dapat menguras fosfat tubuh menyebabkan hipofosfatemia, miopati, dan osteomalasia.',
  },
  // 47
  {
    topic: 'Koreksi Cepat vs Lambat pada Hiponatremia Akut (< 48 Jam)',
    v: 'Seorang pelari maraton amatir perempuan 27 tahun minum air putih berlebih sepanjang lomba lari selama 4 jam (exercise-associated hyponatremia). Di garis finis ia mendadak bingung, muntah, lalu kejang dengan Na⁺ serum 119 mEq/L. Karena hiponatremia ini terjadi secara AKUT (< 48 jam) sebelum sel otak sempat beradaptasi menurunkan osmolit intraseluler, langkah tindakan darurat segera yang tepat adalah?',
    o: [
      'Berikan infus dekstrosa 5% 2 liter',
      'Berikan furosemid IV tanpa natrium',
      'Restriksi air sambil menunggu 3 hari',
      'Bolus NaCl 3% 100 mL cegah herniasi',
      'Berikan infus NaCl 0,45% secara lambat',
    ],
    c: 3,
    e: 'Hiponatremia akut (< 48 jam) berat berisiko sangat tinggi menyebabkan edema serebri cepat dan herniasi batang otak (namun risiko ODS jauh lebih rendah dibanding hiponatremia kronis); bolus NaCl 3% 100 mL IV segera merupakan terapi penyelamat nyawa.',
  },
  // 48
  {
    topic: 'Pencegahan Sindrom Refeeding & Keseimbangan Kalium-Fosfat',
    v: 'Selain fosfat dan magnesium, elektrolit ketiga yang turut berpindah tajam ke intrasel saat insulin melonjak setelah pemberian makan kembali pada pasien malnutrisi berat (refeeding syndrome) serta pemberian insulin pada DKA adalah?',
    o: [
      'Natrium darah',
      'Kalium darah',
      'Klorida darah',
      'Kalsium darah',
      'Bikarbonat darah',
    ],
    c: 1,
    e: 'Refeeding syndrome menyebabkan triad perpindahan elektrolit intraseluler yang cepat: hipofosfatemia (hallmark), hipokalemia, dan hipomagnesemia disertai defisiensi tiamin akut.',
  },
  // 49
  {
    topic: 'Polidipsia Psikogenik (Primer) vs Diabetes Insipidus',
    v: 'Perempuan 32 tahun penderita skizofrenia yang suka minum air keran hingga 8–10 liter per hari dibawa karena kejang ringan dengan Na⁺ serum 124 mEq/L. Pemeriksaan urin menunjukkan osmolalitas urin SANGAT ENCER (< 100 mOsm/kg, berat jenis 1,001). Berbeda dengan DI sentral/nefrogenik yang kadar natrium serumnya cenderung tinggi/normal-tinggi, polidipsia primer ditandai oleh?',
    o: [
      'Hiponatremia encer dengan osmolalitas urin < 100 mOsm/kg',
      'Ditemukannya banyak silinder eritrosit pada mikroskopi',
      'Glikosuria masif di atas 1.000 mg/dL urin sewaktu',
      'Proteinuria masif +4 disertai edema anasarka berat',
      'Hipernatremia berat dengan osmolalitas urin 900 mOsm/kg',
    ],
    c: 0,
    e: 'Pada polidipsia primer, asupan cairan berlebih menekan sekresi ADH hingga nol sehingga urin maksimal encer (< 100 mOsm/kg) dan Na⁺ serum rendah/normal-rendah, sedangkan pada Diabetes Insipidus kekurangan/resistensi ADH membuang air bebas sehingga Na⁺ serum cenderung tinggi (> 145 mEq/L).',
  },
  // 50
  {
    topic: 'Penggunaan Kalium Sitrat pada Batu & Asidosis',
    v: 'Pasien laki-laki 42 tahun memiliki hipositraturia dan asidosis metabolik ringan disertai batu ginjal kalsium oksalat dan asam urat berulang. Mengapa Kalium Sitrat oral sangat ideal dibandingkan Natrium Bikarbonat pada pasien batu ginjal?',
    o: [
      'Kalium sitrat mengasamkan urin menjadi pH 4,0',
      'Kalium sitrat memecah sel darah merah di ginjal',
      'Kalium sitrat naikkan sitrat tanpa beban natrium',
      'Natrium bikarbonat hanya aman untuk anak-anak',
      'Kalium sitrat memicu pembentukan batu struvit',
    ],
    c: 2,
    e: 'Beban natrium (seperti garam meja atau NaHCO₃) mengurangi reabsorpsi kalsium di tubulus proksimal sehingga memperberat hiperkalsiuria; Kalium Sitrat mengalkalinisasi urin dan meningkatkan sitrat urin (mengikat kalsium bebas) tanpa menambah beban natrium.',
  },
];

export const NEFROLOGI_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `nefrologi-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
