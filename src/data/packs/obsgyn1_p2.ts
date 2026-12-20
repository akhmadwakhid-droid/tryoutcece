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
    topic: 'Menentukan Usia Kehamilan & Hari Perkiraan Lahir (Rumus Naegele)',
    v: 'Perempuan 25 tahun G1P0A0 datang pertama kali untuk pemeriksaan ANC dengan siklus haid teratur 28 hari. Hari Pertama Haid Terakhir (HPHT) pasien adalah tanggal 10 April 2026. Menggunakan Rumus Naegele, berapakah Hari Perkiraan Lahir (HPL / taksiran persalinan) pasien tersebut?',
    o: [
      '17 Januari 2027',
      '17 Februari 2027',
      '3 Januari 2027',
      '17 Desember 2026',
      '10 Januari 2027',
    ],
    c: 0,
    e: 'Rumus Naegele (siklus 28 hari): Hari + 7, Bulan − 3 (atau + 9), Tahun + 1 (untuk bulan April–Desember). Tanggal 10 + 7 = 17; Bulan 4 − 3 = 1 (Januari); Tahun 2026 + 1 = 2027 → 17 Januari 2027.',
  },
  // 2
  {
    topic: 'Kunjungan Antenatal Care (ANC) Terpadu Sesuai Kemenkes Terbaru',
    v: 'Ibu hamil G1P0A0 tanpa faktor risiko bertanya mengenai jadwal minimal kunjungan pemeriksaan kehamilan (ANC) terpadu selama kehamilan normal menurut pedoman terbaru Kementerian Kesehatan RI / WHO (termasuk minimal 2 kali pemeriksaan oleh dokter dengan USG pada trimester I dan III). Jumlah minimal kunjungan ANC yang dianjurkan kini adalah?',
    o: [
      'Minimal 4 kali (1-1-2)',
      'Minimal 6 kali',
      'Hanya datang saat sudah ada kontraksi persalinan',
      'Minimal 2 kali',
      'Minimal 12 kali wajib setiap 2 minggu sejak hamil 4 minggu',
    ],
    c: 1,
    e: 'Pedoman Kemenkes RI terbaru mewajibkan minimal 6 kali kunjungan ANC (pola 1–2–3: 1× TM I, 2× TM II, 3× TM III) dengan minimal 2 kali pemeriksaan langsung oleh dokter (kunjungan 1 di TM I dan kunjungan 5 di TM III) disertai skrining USG.',
  },
  // 3
  {
    topic: 'Tanda Pasti Kehamilan vs Tanda Mungkin / Tidak Pasti',
    v: 'Seorang perempuan 24 tahun datang mengeluh terlambat haid 8 minggu, mual pagi hari, payudara tegang, tes kehamilan urin (plano test) positif, serta pada pemeriksaan inspekulo tampak serviks membiru keunguan (tanda Chadwick) dan ismus uteri melunak (tanda Hegar). Manakah di bawah ini yang merupakan TANDA PASTI (positive sign) kehamilan?',
    o: [
      'Terdengar DJJ, gerak janin, atau kantong USG',
      'Pembesaran perut dan tanda melunaknya Hegar',
      'Pigmentasi linea nigra dan kloasma gravidarum',
      'Tes β-hCG urin positif dan tanda Chadwick',
      'Keluhan amenorea dan mual muntah pagi hari',
    ],
    c: 0,
    e: 'Tanda kehamilan dibagi 3: Presumtif (subjektif: amenorea, mual, payudara tegang), Probable/Mungkin (Chadwick, Goodell, Hegar, Piscacek, balotemen, tes hCG positif karena bisa positif pada mola/tumor), dan Pasti/Positif (DJJ terdengar, gerakan/bagian janin diraba pemeriksa, visualisasi janin pada USG).',
  },
  // 4
  {
    topic: 'Pemeriksaan Palpasi Leopold I–IV',
    v: 'Ibu hamil G2P1A0 usia kehamilan 37 minggu menjalani pemeriksaan abdomen Leopold. Pada Leopold I teraba bagian lunak, kurang bulat, dan tidak melenting di fundus; pada Leopold II teraba tahanan keras memanjang seperti papan di sisi kiri perut ibu dan bagian kecil-kecil di kanan; pada Leopold III teraba bagian bulat, keras, melenting di atas simfisis yang masih dapat digoyangkan; dan pada Leopold IV kedua ujung jari tangan pemeriksa masih saling bertemu (konvergen). Interpretasi lengkap posisi janin adalah?',
    o: [
      'Letak lintang dengan bagian kepala di kanan',
      'Presentasi kepala, punggung kanan, sudah masuk PAP',
      'Kepala, punggung kiri, belum masuk PAP',
      'Kehamilan kembar dua janin intrauterin',
      'Presentasi bokong, punggung kiri, sudah masuk PAP',
    ],
    c: 2,
    e: 'Leopold I menilai tinggi fundus dan isi fundus (bokong = lunak tidak melenting); Leopold II menentukan sisi punggung (tahanan rata memanjang = puki); Leopold III menentukan bagian terbawah (keras bulat melenting = kepala) dan mobilitasnya; Leopold IV konvergen = bagian terbawah belum masuk PAP (divergen = sudah masuk PAP).',
  },
  // 5
  {
    topic: 'Tinggi Fundus Uteri (TFU) Berdasarkan Usia Kehamilan',
    v: 'Ibu hamil datang kontrol ANC rutin dengan hasil pemeriksaan tinggi fundus uteri tepat teraba setinggi TEPAT DI PUSAT (umbilikus) pada palpasi abdomen. Perkiraan usia kehamilan klinis yang paling sesuai dengan patokan anatomi klasik tersebut adalah?',
    o: [
      '32 minggu (pertengahan pusat–prosesus xifoideus)',
      '20–22 minggu',
      '36 minggu (2–3 jari di bawah prosesus xifoideus)',
      '16 minggu (pertengahan simfisis–pusat)',
      '12 minggu (tepat di atas simfisis pubis)',
    ],
    c: 1,
    e: 'Patokan TFU anatomis klasik: 12 minggu = tepat di atas simfisis pubis; 16 minggu = pertengahan simfisis–pusat; 20 minggu = tepat setinggi umbilikus; 28–32 minggu = pertengahan pusat–PX; 36 minggu = 2 jari di bawah prosesus xifoideus.',
  },
  // 6
  {
    topic: 'Perkiraan Berat Janin (Rumus Johnson-Toshach)',
    v: 'Ibu hamil cukup bulan 39 minggu memiliki pengukuran tinggi fundus uteri (McDonald) dari tepi atas simfisis pubis sebesar 34 cm, dan pada pemeriksaan dalam/Leopold IV kepala janin sudah turun masuk pintu atas panggul (stasiun 0 / divergen). Menggunakan rumus Johnson-Toshach [TBJ = (TFU − n) × 155], berapakah taksiran berat janinnya?',
    o: [
      '3.255 gram',
      '3.565 gram [(34 − 11) × 155]',
      '4.100 gram',
      '2.800 gram',
      '3.410 gram [(34 − 12) × 155]',
    ],
    c: 1,
    e: 'Rumus Johnson-Toshach: TBJ = (TFU − n) × 155 gram, dengan n = 13 bila bagian terbawah belum masuk PAP (di atas spina iskiadika), n = 12 bila tepat di PAP / stasiun belum lewat, dan n = 11 bila kepala sudah melewati PAP / masuk panggul (divergen / di bawah spina). Jadi (34 − 11) × 155 = 3.565 gram.',
  },
  // 7
  {
    topic: 'Suplementasi Asam Folat & Zat Besi selama Kehamilan',
    v: 'Perempuan 26 tahun baru merencanakan kehamilan (prakonsepsi) dan bertanya kapan suplemen asam folat harus dimulai serta berapa dosis harian standar pencegahan defek tuba neuralis (NTD) seperti spina bifida pada wanita risiko rata-rata, dan berapa dosis zat besi elemental harian saat hamil?',
    o: [
      'Asam folat baru dimulai pada usia hamil 28 minggu',
      'Tidak perlu suplemen bila makan nasi tiap hari',
      'Asam folat 400 µg prakonsepsi; besi 90 tablet',
      'Suplementasi zat besi 500 mg/hari sejak awal',
      'Asam folat dosis 50 mg/hari pada semua ibu hamil',
    ],
    c: 2,
    e: 'Penutupan tuba neuralis janin selesai sangat awal pada hari ke-28 pascakonsepsi (minggu ke-6 gestasi), sehingga asam folat 400 µg/hari wajib dimulai sebelum hamil (atau 4 mg/hari pada riwayat NTD sebelumnya); program Kemenkes juga memberikan minimal 90 tablet Fe selama kehamilan.',
  },
  // 8
  {
    topic: 'Imunisasi Tetanus Toxoid (Td / Tdap) pada Ibu Hamil',
    v: 'Ibu hamil G1P0A0 usia kehamilan 22 minggu datang ANC dan diketahui terakhir kali mendapat imunisasi DPT saat SD (tidak ingat/belum pernah booster Td saat dewasa maupun hamil ini). Untuk mencegah tetanus neonatorum secara efektif, bagaimana jadwal pemberian vaksin Td pada kehamilan pertamanya ini?',
    o: [
      'Td1 saat ANC pertama, lanjut Td2 berjarak ≥ 4 mgg',
      'Tidak boleh disuntik Td saat hamil karena berisiko keguguran',
      'Diberikan tiap minggu secara rutin selama 9 bulan',
      'Hanya disuntikkan apabila ibu hamil tertusuk paku',
      'Cukup disuntikkan 1 minggu setelah melahirkan normal',
    ],
    c: 0,
    e: 'Skrining status imunisasi T (T0–T5) wajib pada ANC awal; bila belum terlindungi (T0), berikan 2 dosis Td berjarak minimal 4 minggu dengan dosis kedua minimal 2 minggu sebelum perkiraan persalinan agar antibodi IgG ibu menembus plasenta melindungi bayi dari tetanus neonatorum.',
  },
  // 9
  {
    topic: 'Perubahan Fisiologis Kardiovaskular & Hematologi Kehamilan',
    v: 'Ibu hamil usia kehamilan 28 minggu datang ANC tanpa keluhan sesak berat atau pusing; hasil lab menunjukkan Hb 10,8 g/dL (pada trimester I Hb-nya 12,4 g/dL), MCV 88 fL, trombosit normal, nadi 88 ×/menit, dan TD 105/68 mmHg. Mengapa Hb cenderung sedikit menurun pada trimester II meski massa sel darah merah sebenarnya meningkat ~20–30%?',
    o: [
      'Perdarahan saluran cerna tersembunyi pada ibu hamil',
      'Hiperaldosteronisme maligna pada kehamilan',
      'Anemia fisiologis (hemodilusi plasma > eritrosit)',
      'Gagal sumsum tulang fisiologis saat trimester II',
      'Hemolisis intravaskular berat akibat kehamilan',
    ],
    c: 2,
    e: 'Pada kehamilan terjadi ekspansi volume plasma ~45–50% dibanding kenaikan massa RBC ~25% menghasilkan hemodilusi fisiologis (batas normal Hb menurut WHO/CDC: ≥ 11,0 g/dL di TM I dan III, serta ≥ 10,5 g/dL di TM II). Penurunan resistensi vaskular perifer akibat progesteron juga menurunkan TD terutama di TM II.',
  },
  // 10
  {
    topic: 'Sindrom Hipotensi Supinasi (Aortocaval Compression)',
    v: 'Ibu hamil usia kehamilan 34 minggu yang sedang berbaring telentang rata di meja pemeriksaan USG tiba-tiba merasa pusing berputar, mual, pucat, berkeringat dingin, dan TD turun dari 115/75 menjadi 82/50 mmHg sementara DJJ ikut melambat sesaat. Langkah pertolongan pertama paling cepat dan efektif tanpa obat adalah?',
    o: [
      'Lakukan seksio sesarea darurat di ruang USG',
      'Luruskan kedua kaki ke atas sambil telentang rata',
      'Berikan injeksi diuretik furosemid intravena',
      'Berikan injeksi epinefrin intravena segera',
      'Miringkan ibu ke kiri bebaskan vena kava',
    ],
    c: 4,
    e: 'Uterus hamil besar (> 20 minggu) saat posisi telentang rata menekan vena kava inferior menghambat aliran balik vena ke jantung (supine hypotensive syndrome); memiringkan ibu ke kiri (left lateral tilt) segera memulihkan preload jantung dan perfusi plasenta.',
  },
  // 11
  {
    topic: 'Hiperemesis Gravidarum (HEG)',
    v: 'Perempuan 25 tahun G1P0A0 usia kehamilan 9 minggu dibawa karena muntah hebat > 10 kali/hari selama 5 hari sehingga tidak bisa masuk makanan maupun minuman apa pun, berat badan turun 3,5 kg (> 5% BB awal), turgor kulit menurun, mata cekung, napas berbau aseton, ketonuria (+3), dan SGOT/SGPT sedikit meningkat. Langkah tata laksana awal yang benar di IGD adalah?',
    o: [
      'Berikan domperidon dosis toksik dan aspirin',
      'Rawat inap, NPO sementara, IV, antiemetik aman',
      'Tindakan terminasi kehamilan sesegera mungkin',
      'Lanjutkan rawat jalan dengan antibiotik oral',
      'Berikan diet tinggi lemak dan obat metformin',
    ],
    c: 1,
    e: 'Hiperemesis gravidarum (muntah menetap disertai penurunan BB > 5%, dehidrasi, ketonuria, dan gangguan elektrolit) membutuhkan rehidrasi IV, suplementasi Tiamin (B1) sebelum dekstrosa (cegah ensefalopati Wernicke), dan antiemetik bertahap (Vit B6 ± doksilamin → dimenhidrinat/metoklopramid → ondansetron).',
  },
  // 12
  {
    topic: 'Perubahan Fisiologis Sistem Urinarius & Koagulasi pada Kehamilan',
    v: 'Dua perubahan fisiologis penting pada kehamilan normal yang menjelaskan mengapa ibu hamil sangat rentan mengalami pielonefritis akut DAN tromboemboli vena (DVT/emboli paru) dibandingkan perempuan tidak hamil adalah?',
    o: [
      'Uterus mengecil dan faktor pembekuan turun drastis',
      'Kandung kemih kehilangan seluruh ototnya permanen',
      'Laju filtrasi glomerulus turun 50% selama hamil',
      'Jumlah trombosit naik mencapai 900.000/µL',
      'Dilatasi ureter progesteron & hiperkoagulabel',
    ],
    c: 4,
    e: 'Selama hamil GFR sebenarnya naik ~50%, namun relaksasi otot polos oleh progesteron dan kompresi ureter (terutama kanan) menimbulkan stasis urin yang mempermudah bakteriuria menjadi pielonefritis; sementara kenaikan faktor koagulasi untuk persiapan hemostasis persalinan meningkatkan risiko DVT 4–5 kali lipat.',
  },
  // 13
  {
    topic: 'Skrining Penyakit Menular Wajib ANC ("Triple Eliminasi")',
    v: 'Dalam program skrining antenatal terpadu Kemenkes RI untuk memutus penularan vertikal dari ibu ke anak (PPIA / Triple Eliminasi), tiga infeksi menular yang WAJIB diperiksa secara rutin sejak kunjungan ANC pertama trimester I pada setiap ibu hamil adalah?',
    o: [
      'Rubela, CMV, dan Parvovirus B19',
      'Polio, Campak, dan Difteri',
      'Tuberkulosis, Lepra, dan Kolera',
      'HIV, Sifilis, dan Hepatitis B (HBsAg)',
      'Malaria, Demam Berdarah, dan Tifoid',
    ],
    c: 3,
    e: 'Program Triple Eliminasi Kemenkes RI mewajibkan skrining HIV, Sifilis (RPR/TP rapid), dan Hepatitis B (HBsAg) pada seluruh ibu hamil pada kunjungan ANC pertama agar intervensi ARV, Benzatin Penisilin G, dan HBIG+vaksin bayi dapat segera melindungi janin.',
  },
  // 14
  {
    topic: 'Kenaikan Berat Badan Ideal Selama Kehamilan (IOM)',
    v: 'Seorang perempuan datang konsultasi kehamilan awal dengan berat badan prahamil 52 kg dan tinggi badan 160 cm (IMT prahamil 20,3 kg/m² — kategori berat badan normal). Berdasarkan rekomendasi Institute of Medicine (IOM), kisaran total kenaikan berat badan yang sehat sepanjang kehamilannya (kehamilan tunggal) adalah?',
    o: [
      '20–25 kg',
      '11,5–16 kg (sekitar 0,4 kg/minggu pada TM II dan III)',
      '1–3 kg saja',
      '5–9 kg (ini target untuk ibu hamil obesitas IMT ≥ 30)',
      'Tidak boleh naik berat badan sama sekali',
    ],
    c: 1,
    e: 'Panduan IOM kenaikan BB kehamilan tunggal berdasarkan IMT prahamil: Underweight (< 18,5) = 12,5–18 kg; Normal (18,5–24,9) = 11,5–16 kg; Overweight (25–29,9) = 7–11,5 kg; Obesitas (≥ 30) = 5–9 kg.',
  },
  // 15
  {
    topic: 'Pemeriksaan USG Trimester I: Penentuan Usia Kehamilan Paling Akurat',
    v: 'Seorang ibu hamil lupa tanggal pasti haid terakhirnya (HPHT tidak diketahui/siklus tidak teratur), kini datang di usia kehamilan sekitar 9–10 minggu untuk menentukan usia kehamilan secara paling akurat sepanjang kehamilan. Parameter biometri USG yang memiliki akurasi tertinggi (± 3–5 hari) pada trimester I adalah?',
    o: [
      'Femur Length (FL) pada usia 36 minggu',
      'Indeks cairan ketuban (AFI)',
      'Lingkar kepala (HC) pada 38 minggu',
      'Crown-Rump Length',
      'Berat taksiran janin',
    ],
    c: 3,
    e: 'Pengukuran Crown-Rump Length (CRL) pada usia kehamilan 7–13 minggu adalah metode penentuan usia kehamilan (dating) paling akurat dengan margin kesalahan hanya sekitar ± 5 hari.',
  },
  // 16
  {
    topic: 'Skrining Rutin USG Trimester II (Anomali Struktural)',
    v: 'Pada kehamilan tunggal tanpa komplikasi, kapan rentang waktu optimal melakukan pemeriksaan USG skrining anatomi janin (anomaly scan) untuk mengevaluasi struktur organ janin secara menyeluruh (otak, jantung 4 ruang, wajah/bibir, tulang belakang, ginjal, dinding abdomen, dan letak plasenta)?',
    o: [
      'Minggu pertama pascapersalinan',
      'Usia 4–5 minggu',
      'Usia kehamilan 18–22 minggu',
      'Tidak pernah bisa dilihat lewat USG',
      'Usia kehamilan 39 minggu saat pembukaan 8 cm',
    ],
    c: 2,
    e: 'Anomaly scan (USG skrining kelainan kongenital mayor dan posisi plasenta) paling optimal dikerjakan antara usia kehamilan 18–22 minggu (biasanya sekitar 20 minggu).',
  },
  // 17
  {
    topic: 'Infeksi Sifilis pada Ibu Hamil & Pencegahan Sifilis Kongenital',
    v: 'Ibu hamil usia kehamilan 16 minggu tanpa gejala ulkus saat ini ditemukan reaktif pada skrining tes sifilis (RPR 1:16 dan TPHA positif). Pasien tidak memiliki riwayat alergi penisilin. Terapi lini pertama tunggal yang mampu menyembuhkan ibu sekaligus menembus plasenta untuk mencegah sifilis kongenital pada janin adalah?',
    o: [
      'Observasi sampai bayi lahir',
      'Azitromisin 1 gram oral dosis tunggal',
      'Benzatin Penisilin G 2,4 juta IU IM',
      'Seftriakson oral',
      'Doksisiklin 2 × 100 mg selama 14 hari',
    ],
    c: 2,
    e: 'Satu-satunya regimen yang terbukti efektif menembus plasenta dan mengeradikasi infeksi janin adalah Penisilin G parenteral (Benzatin Penisilin G IM); pada ibu hamil alergi penisilin berat wajib dilakukan desensitisasi penisilin lalu tetap diberi penisilin!',
  },
  // 18
  {
    topic: 'Pemantauan Gerakan Janin ("Kick Counts") pada Trimester III',
    v: 'Ibu hamil usia kehamilan 33 minggu datang berkonsultasi mengenai cara sederhana memantau kesejahteraan janinnya setiap hari di rumah. Gerakan janin yang mulai dapat dirasakan ibu sejak ~18–20 minggu ("quickening") dikatakan masih menenangkan/normal bila menggunakan metode Cardiff "count-to-10" adalah?',
    o: [
      'Janin normal tidak bergerak setelah usia 30 minggu',
      'Gerakan dihitung hanya setelah minum obat pencahar',
      'Harus mencapai 100 gerakan dalam 5 menit',
      'Minimal 10 gerakan janin dalam waktu ≤ 2 jam',
      'Minimal 1 gerakan janin setiap 3 hari sekali',
    ],
    c: 3,
    e: 'Penurunan gerakan janin merupakan tanda peringatan dini insufisiensi plasenta/gawat janin; normalnya janin bergerak ≥ 10 kali dalam 2 jam saat ibu fokus berbaring miring menghitung setelah makan.',
  },
  // 19
  {
    topic: 'Interpretasi Non-Stress Test (NST) Reaktif',
    v: 'Ibu hamil 36 minggu dengan keluhan gerak janin agak berkurang menjalani pemantauan kardiotokografi (NST) selama 20 menit. Hasil rekaman menunjukkan denyut jantung janin basal (baseline FHR) 135 ×/menit, variabilitas sedang (6–25 dpm), tidak ada deselerasi, dan terdapat DUA kali kenaikan DJJ ≥ 15 dpm di atas basal selama ≥ 15 detik dalam 20 menit bersamaan dengan gerakan janin. Interpretasi dan maknanya adalah?',
    o: [
      'Deselerasi lambat berulang akibat insufisiensi plasenta',
      'NST non-reaktif; wajib seksio sesarea cito segera',
      'Takikardia janin derajat berat mengancam nyawa',
      'NST reaktif; oksigenasi janin saat ini baik',
      'Bradikardia janin persisten yang bersifat fatal',
    ],
    c: 3,
    e: 'Kriteria NST reaktif (untuk gestasi ≥ 32 minggu): minimal 2 akselerasi DJJ ≥ 15 bpm bertahan ≥ 15 detik dalam jendela 20 menit (untuk < 32 minggu: ≥ 10 bpm selama ≥ 10 detik) dengan baseline 110–160 bpm dan variabilitas moderat.',
  },
  // 20
  {
    topic: 'Profil Biofisik Janin (Biophysical Profile / BPP)',
    v: 'Jika hasil NST non-reaktif, pemeriksaan Profil Biofisik (Manning) menggabungkan NST dengan 4 komponen evaluasi USG selama 30 menit untuk menilai oksigenasi akut dan kronis janin. Keempat komponen USG tersebut adalah?',
    o: [
      'Ukuran plasenta, feritin, kolesterol, golongan darah',
      'Gerak napas, gerak tubuh, tonus, volume ketuban',
      'Diameter kepala ibu dan ukuran tinggi fundus uteri',
      'Panjang femur, lingkar perut, serviks, kadar Hb ibu',
      'Posisi punggung, berat ibu, tensi ibu, leukosit',
    ],
    c: 1,
    e: 'Lima komponen BPP (masing-masing skor 0 atau 2, total 10): NST reaktif + 4 parameter USG (gerakan pernapasan, gerakan kasar tubuh, tonus janin, dan volume cairan amnion — di mana cairan ketuban mencerminkan fungsi plasenta kronis sementara 4 lainnya mencerminkan status oksigenasi SSP akut).',
  },
  // 21
  {
    topic: 'Interpretasi Kardiotokografi Intrapartum: Deselerasi Dini, Variabel, dan Lambat',
    v: 'Selama pemantauan CTG persalinan kala I pada ibu dengan hipertensi kronis dan pertumbuhan janin terhambat (IUGR), tampak penurunan denyut jantung janin yang mulai turun SETELAH puncak kontraksi uterus dan baru kembali ke basal setelah kontraksi selesai, berulang konsisten pada > 50% kontraksi, disertai variabilitas minimal (deselerasi lambat / late decelerations). Penyebab patofisiologis utamanya adalah?',
    o: [
      'Gerakan normal tangan janin',
      'Kompresi tali pusat sesaat',
      'Insufisiensi uteroplasenta',
      'Demam ringan ibu',
      'Kompresi kepala janin fisiologis saat pembukaan serviks',
    ],
    c: 2,
    e: 'Korelasi deselerasi CTG: Early (simetris sejajar kontraksi = kompresi kepala vagal fisiologis); Variable (penurunan mendadak tak beraturan = kompresi tali pusat); Late (dimulai setelah kontraksi dimulai & titik terendah setelah puncak kontraksi = insufisiensi uteroplasenta/hipoksemia janin -> resusitasi intrauterin segera atau persiapkan terminasi cepat!).',
  },
  // 22
  {
    topic: 'Vaksinasi Influenza & Tdap pada Setiap Kehamilan',
    v: 'Selain vaksin Tetanus untuk pencegahan tetanus neonatorum, vaksin Tdap (Tetanus-Difteri-Pertusis aseluler) maupun vaksin Influenza inaktif direkomendasikan diberikan pada setiap kehamilan (terutama Tdap pada usia 27–36 minggu). Manfaat utama pemberian vaksin Tdap di trimester III adalah?',
    o: [
      'Mencegah kejadian diabetes melitus gestasional',
      'Transfer IgG anti-pertusis lindungi bayi baru lahir',
      'Mencegah terjadinya kelainan kromosom pada janin',
      'Merangsang kontraksi rahim menjelang persalinan',
      'Untuk mengobati preeklampsia pada ibu hamil',
    ],
    c: 1,
    e: 'Pemberian Tdap pada usia 27–36 minggu gestasi memaksimalkan transfer antibodi maternal transplasental untuk melindungi neonatus dari pertusis berat hingga usia imunisasi primer 2 bulan; vaksin virus hidup (MMR, varisela) kontraindikasi selama hamil.',
  },
  // 23
  {
    topic: 'Kontraindikasi Obat Harian pada Kehamilan (Teratogen Klasik)',
    v: 'Seorang perempuan usia 27 tahun yang baru mengetahui dirinya hamil 7 minggu sedang mengonsumsi beberapa obat rutin dari dokter kulit dan penyakit dalam sebelumnya. Manakah pasangan obat dan efek teratogenik beratnya yang WAJIB segera dihentikan pada kehamilan?',
    o: [
      'Terapi hormon Insulin manusia subkutan',
      'Antihipertensi Metildopa dan Nifedipin',
      'Parasetamol dan antibiotik Amoksisilin',
      'Suplemen Asam folat dan Tablet Tambah Darah',
      'Isotretinoin, Warfarin, ACEi, MTX, Valproat',
    ],
    c: 4,
    e: 'Teratogen utama wajib diingat: Isotretinoin (kategori X mutlak), Metotreksat, Warfarin TM I, Valproat/Karbamazepin, Talidomid, Tetrasiklin (pewarnaan gigi/hambatan tulang), Aminoglikosida (ototoksik), ACEi/ARB, dan Litium (anomali Ebstein jantung).',
  },
  // 24
  {
    topic: 'Penggunaan Obat Nyeri / Demam Aman pada Kehamilan',
    v: 'Ibu hamil trimester III usia kehamilan 33 minggu mengalami nyeri sendi dan sakit kepala, meminta rekomendasi obat pereda nyeri. Obat analgesik pilihan pertama yang teraman di semua trimester kehamilan, serta alasan mengapa Ibuprofen/OAINS HARUS DIHINDARI pada trimester III (> 28–30 minggu) adalah?',
    o: [
      'Aspirin 500 mg tiap 4 jam lebih aman dari parasetamol',
      'Parasetamol aman; OAINS TM III tutup Duktus Arteriosus',
      'Morfin oral sebagai pilihan pertama sakit kepala',
      'Metamizol dosis tinggi aman pada seluruh trimester',
      'Ibuprofen wajib diminum di TM III melunakkan serviks',
    ],
    c: 1,
    e: 'OAINS menghambat prostaglandin yang menjaga patensi duktus arteriosus janin dan perfusi ginjal janin; setelah usia gestasi 20–30 minggu OAINS dapat memicu oligohidramnion dan penutupan prematur duktus arteriosus janin. Parasetamol sesuai dosis adalah pilihan utama.',
  },
  // 25
  {
    topic: 'Konjugasi & Pengukuran Indeks Cairan Ketuban (AFI vs SDP)',
    v: 'Pada pemeriksaan USG trimester III seorang ibu hamil 37 minggu didapatkan Single Deepest Pocket (SDP / kantong vertikal terdalam) cairan amnion sebesar 1,2 cm dan Amniotic Fluid Index (AFI) sebesar 3,8 cm. Kondisi cairan ketuban ini dan dua etiologi utama yang perlu dievaluasi adalah?',
    o: [
      'Gambaran khas penyakit trofoblas mola hidatidosa',
      'Tanda kehamilan ektopik terganggu lanjut',
      'Oligohidramnion; cek KPD, IUGR, dan ginjal janin',
      'Volume ketuban normal (AFI 5–24 cm, SDP 2–8 cm)',
      'Polihidramnion; curiga atresia esofagus dan DM ibu',
    ],
    c: 2,
    e: 'Oligohidramnion (AFI < 5 cm atau SDP < 2 cm) terjadi akibat kebocoran cairan (KPD) atau penurunan produksi urin janin (insufisiensi plasenta atau anomali ginjal janin), sedangkan Polihidramnion (AFI > 24–25 cm atau SDP > 8 cm) sering terkait DM ibu, kehamilan kembar, atau gangguan menelan janin (atresia esofagus/duodenum, anensefali).',
  },
  // 26
  {
    topic: 'Kehamilan Ganda (Gemelli): Korionisitas Monokorionik vs Dikhorionik',
    v: 'Ibu hamil G2P1A0 usia kehamilan 11 minggu menjalani USG trimester I dan terdeteksi kehamilan kembar (gemelli). Tampak dua kantong amnion dipisahkan membran tipis menyambung tegak lurus membentuk huruf "T" ("T-sign") pada satu massa plasenta tunggal (kehamilan kembar monokorionik diamniotik). Mengapa penentuan korionisitas sedini mungkin di trimester I amat krusial dan komplikasi khas apa yang mengancam kehamilan monokorionik?',
    o: [
      'Kembar monokorionik tidak pernah punya komplikasi',
      'Semua kembar monokorionik hanya punya satu kepala',
      'Kembar monokorionik mustahil bisa dilahirkan normal',
      'Kembar dikorionik selalu mengalami sindrom TTTS',
      'Risiko TTTS; perlu pantau USG tiap 2 mgg sejak 16 mgg',
    ],
    c: 4,
    e: 'Twin-to-Twin Transfusion Syndrome (TTTS) hampir eksklusif terjadi pada kehamilan kembar monokorionik akibat koneksi vaskular plasenta yang tidak seimbang ("T-sign" pada USG TM I; sedangkan dikorionik memiliki "lambda/twin peak sign" dengan prognosis jauh lebih baik).',
  },
  // 27
  {
    topic: 'Inkompatibilitas Rhesus (Isoimunisasi Anti-D)',
    v: 'Ibu hamil G1P0A0 memiliki golongan darah A Rhesus NEGATIF (Rh−), sedangkan suaminya bergolongan darah O Rhesus POSITIF (Rh+). Hasil tes Coombs indirek (skrining antibodi) ibu saat trimester I dan diulang pada usia 28 minggu menunjukkan TIDAK ada antibodi anti-D (ibu belum tersensitisasi). Kapan waktu pemberian profilaksis Imunoglobulin Anti-D (RhoGAM 300 µg IM) pada ibu tersebut?',
    o: [
      'Diberikan langsung melalui suntikan kepada ayah bayi',
      'Diberikan rutin setiap minggu sejak usia 4 minggu',
      'Tidak perlu diberikan sama sekali di kehamilan pertama',
      'Rutin usia 28 mgg & < 72 jam pascasalin jika Rh(+)',
      'Hanya setelah terjadi hidrops fetalis kehamilan ke-3',
    ],
    c: 3,
    e: 'Profilaksis Anti-D imunoglobulin (300 µg IM) pada ibu Rh-negatif yang belum tersensitisasi (Coombs indirek negatif) diberikan rutin di usia 28 minggu dan dalam 72 jam setelah melahirkan bayi Rh-positif (atau kejadian sensitisasi selama hamil) untuk mencegah penyakit hemolitik janin (eritroblastosis fetalis) pada kehamilan berikutnya.',
  },
  // 28
  {
    topic: 'Pertumbuhan Janin Terhambat (IUGR / FGR): Simetris vs Asimetris',
    v: 'Pada pemeriksaan USG kehamilan 34 minggu didapatkan taksiran berat janin berada di bawah persentil ke-10 untuk usia gestasinya (IUGR), namun ukuran lingkar kepala (HC) janin tetap sesuai 34 minggu sedangkan lingkar perut (AC) janin jauh tertinggal kecil di usia 30 minggu (rasio HC/AC meningkat = IUGR Asimetris / "brain-sparing effect"). Penyebab tersering pola IUGR asimetris ini adalah?',
    o: [
      'Diabetes gestasional tidak terkontrol',
      'Kesalahan rumus Naegele saja tanpa masalah plasenta',
      'Polihidramnion idiopatik',
      'Kelainan kromosom trisomi 18/13 atau infeksi TORCH awal di trimester I',
      'Insufisiensi uteroplasenta pada trimester II/III',
    ],
    c: 4,
    e: 'IUGR asimetris (kepala dipertahankan normal dengan mengorbankan lingkar abdomen/glikogen hati — "brain-sparing effect") muncul di paruh kedua kehamilan akibat insufisiensi plasenta; sebaliknya IUGR simetris (seluruh ukuran HC, AC, FL kecil proporsional sejak awal) disebabkan gangguan intrinsik dini (kelainan kromosom/aneuploidi, infeksi TORCH dini).',
  },
  // 29
  {
    topic: 'Infeksi TORCH: Toksoplasmosis Kongenital',
    v: 'Bayi baru lahir dari ibu yang suka berkebun tanpa sarung tangan dan makan daging kambing setengah matang saat hamil trimester I lahir dengan hidrosefalus berat, korioretinitis (lesi makula berpigmen retina), serta tampak kalsifikasi intrakranial difus tersebar di korteks otak pada foto/CT kepala (trias klasik Sabin). Apabila ibu terdiagnosis infeksi toksoplasmosis akut primer saat hamil (< 18 minggu) sebelum terjadi transmisi janin, obat antibiotik yang diberikan segera untuk mencegah penularan transplasental adalah?',
    o: [
      'Azitromisin 1 hari',
      'Spiramisin oral',
      'Klorokuin',
      'Metronidazol saja',
      'Doksisiklin',
    ],
    c: 1,
    e: 'Trias klasik Toksoplasmosis kongenital: Korioretinitis, Hidrosefalus, dan Kalsifikasi intrakranial difus. Untuk ibu hamil terinfeksi akut sebelum transmisi janin, Spiramisin meminimalkan risiko penularan plasenta; bila janin sudah terinfeksi (> 18 minggu dengan PCR amnion +) diberi Pirimetamin-Sulfadiazin-Leucovorin.',
  },
  // 30
  {
    topic: 'Infeksi Kongenital CMV vs Rubela',
    v: 'Bayi baru lahir mengalami mikrosefali, hepatosplenomegali, purpura trombositopenik ("blueberry muffin rash"), ikterus kolestatik, tuli sensorineural bilateral, dan kalsifikasi intrakranial PERIVENTRIKULAR (mengelilingi ventrikel otak) pada USG/CT kepala. Infeksi virus kongenital paling sering di seluruh dunia penyebab tuli sensorineural anak ini adalah?',
    o: [
      'Infeksi Parvovirus B19',
      'Infeksi sifilis kongenital',
      'Herpes simpleks tipe 2',
      'Sitomegalovirus kongenital',
      'Toksoplasmosis kongenital',
    ],
    c: 3,
    e: 'CMV adalah penyebab infeksi kongenital dan tuli sensorineural non-genetik tersering; khas ditandai mikrosefali, kalsifikasi PERIVENTRIKULAR, petekie/blueberry muffin, dan korioretinitis. (Rubela kongenital khas trias tuli + katarak kongenital + kelainan jantung PDA/stenosis pulmonal!).',
  },
  // 31
  {
    topic: 'Konsumsi Kafein, Merokok, & Alkohol pada Kehamilan',
    v: 'Seorang ibu hamil trimester I bertanya apakah boleh sesekali minum kopi dan sedikit minuman beralkohol saat acara keluarga. Konseling berbasis bukti yang paling tepat untuk disampaikan pada ANC adalah?',
    o: [
      'Alkohol 1 gelas per hari aman bagi otak janin',
      'Kafein 10 cangkir/hari mencegah keguguran dini',
      'Nol alkohol & rokok; kafein batasi < 200 mg/hari',
      'Rokok elektrik bebas nikotin selalu aman total',
      'Alkohol hanya berbahaya pada usia minggu ke-40',
    ],
    c: 2,
    e: 'Alkohol tidak memiliki ambang aman pada kehamilan dan dapat menyebabkan Fetal Alcohol Spectrum Disorder; nikotin rokok meningkatkan abortus, solusio plasenta, KPD, BBLR, dan SIDS; kafein dibatasi < 200 mg/hari.',
  },
  // 32
  {
    topic: 'Nyeri Ligamentum Rotundum (Round Ligament Pain) Fisiologis',
    v: 'Ibu hamil G1P0A0 usia kehamilan 19 minggu mengeluh nyeri tajam singkat (beberapa detik) di area lipat paha kanan bagian bawah saat bangkit cepat dari tempat tidur atau batuk bersin. Tidak ada demam, mual muntah, kontraksi teratur, perdarahan vagina, ataupun nyeri berkemih; hasil pemeriksaan tanda vital dan serviks normal. Penjelasan dan penanganannya adalah?',
    o: [
      'Solusio plasenta traumatik derajat sedang',
      'Ketuban pecah dini; rawat inap observasi ketat',
      'Kehamilan ektopik terganggu usia 19 minggu',
      'Apendisitis akut perforata dengan peritonitis',
      'Nyeri ligamentum rotundum; edukasi & ubah posisi',
    ],
    c: 4,
    e: 'Peregangan cepat uterus di trimester II menarik ligamentum rotundum (lebih sering sisi kanan karena dekstrorotasi uterus) menimbulkan nyeri tajam singkat dipicu perubahan posisi mendadak tanpa tanda bahaya; cukup edukasi dan modifikasi aktivitas.',
  },
  // 33
  {
    topic: 'Anemia Defisiensi Besi pada Kehamilan',
    v: 'Ibu hamil usia kehamilan 26 minggu datang dengan keluhan cepat lelah dan pucat. Hasil lab: Hb 9,1 g/dL, MCV 71 fL, MCHC 29%, feritin serum 9 ng/mL (< 30 ng/mL). Selain edukasi nutrisi kaya besi hewani dan vitamin C (serta hindari minum teh/kopi bersamaan dengan tablet besi karena tanin menghambat absorpsi!), dosis terapi besi elemental oral per hari yang tepat untuk mengobati anemia defisiensi besi pada kehamilan adalah?',
    o: [
      'Suplemen 10 mg besi elemental sekali tiap minggu',
      'Hanya makan bayam hijau tanpa terapi suplementasi',
      'Transfusi PRC wajib pada Hb 9,1 g/dL kondisi stabil',
      'Pemberian asam folat tunggal tanpa zat besi',
      '100–200 mg besi elemental/hari hingga cadangan penuh',
    ],
    c: 4,
    e: 'Anemia mikrositik hipokrom dengan feritin < 30 ng/mL adalah anemia defisiensi besi (penyebab > 75% anemia kehamilan). Terapinya suplemen besi elemental terapeutik 100–200 mg/hari diminum dengan vitamin C/air jeruk, dijauhkan dari teh/kopi/kalsium/antasida; transfusi hanya bila Hb < 7 g/dL atau dekompensasi.',
  },
  // 34
  {
    topic: 'Skrining Penyakit Jantung / Tiroid & Nyeri Punggung / Edema Fisiologis Kehamilan',
    v: 'Ibu hamil 35 minggu mengeluh kedua pergelangan kaki sedikit bengkak terutama sore hari setelah lama berdiri namun kempes lagi setelah tidur meninggikan kaki, tanpa bengkak wajah/tangan mendadak, TD 112/72 mmHg, dan proteinuria negatif. Mekanisme dan nasihat terbaik adalah?',
    o: [
      'Gagal ginjal kronis stadium terminal',
      'Edema dependen fisiologis; miring kiri & elevasi',
      'Preeklampsia berat; langsung induksi persalinan',
      'Trombosis vena dalam bilateral; langsung heparin',
      'Sindrom nefrotik awitan baru kehamilan',
    ],
    c: 1,
    e: 'Edema tungkai ringan-sedang yang membaik dengan istirahat/elevasi pada ibu normotensi tanpa proteinuria adalah perubahan fisiologis normal akibat obstruksi mekanis vena pelvis oleh uterus besar (berbeda dengan DVT yang biasanya asimetris unilateral nyeri-hangat atau preeklampsia dengan hipertensi dan edema wajah/tangan cepat).',
  },
  // 35
  {
    topic: 'Kontra-indikasi Relatif/Mutlak Olahraga selama Kehamilan',
    v: 'Ibu hamil G1P0A0 usia 20 minggu dengan kehamilan normal tanpa komplikasi ingin tetap aktif berolahraga (jalan cepat, berenang, yoga prenatal 150 menit/minggu). Kondisi obstetrik manakah yang menjadi KONTRAINDIKASI MUTLAK olahraga aerobik selama kehamilan?',
    o: [
      'Mual ringan pagi hari TM I yang sudah membaik',
      'Usia kehamilan ibu berada pada rentang 25 tahun',
      'Plasenta previa > 26 mgg, KPD, inkompetensi serviks',
      'Kenaikan berat badan 5 kg pada usia 20 minggu',
      'Kehamilan tunggal sehat dengan kadar Hb 12 g/dL',
    ],
    c: 2,
    e: 'Olahraga intensitas sedang ~150 menit/minggu sangat dianjurkan pada kehamilan normal untuk mencegah DMG dan kelebihan BB, namun dikontraindikasikan mutlak pada plasenta previa > 26 minggu, KPD, inkompetensi serviks/cerclage, preeklampsia, perdarahan TM II/III, atau penyakit jantung/paru restriktif berat.',
  },
  // 36
  {
    topic: 'Nyeri Ulu Hati (Heartburn) & Konstipasi Fisiologis Kehamilan',
    v: 'Ibu hamil 28 minggu mengeluh sering rasa asam naik/panas di dada setelah makan dan sulit BAB setiap 3 hari sekali meskipun sebelumnya lancar. Hormon kehamilan utama yang merelaksasi sfingter esofagus bawah (LES) sekaligus memperlambat motilitas kolon dan pengosongan lambung adalah?',
    o: [
      'Hormon Progesteron',
      'Hormon Oksitosin',
      'Hormon Kalsitonin',
      'Hormon Prolaktin',
      'Hormon Insulin',
    ],
    c: 0,
    e: 'Kadar progesteron tinggi selama kehamilan merelaksasi seluruh otot polos (sfingter esofagus bawah → GERD; saluran cerna → konstipasi; ureter → stasis urin; pembuluh darah → penurunan TD TM II). Tata laksana awal GERD hamil adalah makan porsi kecil sering, tinggikan kepala tidur, antasida Ca/Mg (hindari natrium bikarbonat/bismut), sukralfat, atau omeprazol bila berat.',
  },
  // 37
  {
    topic: 'Kehamilan Post-Term vs Penentuan Usia Kehamilan Akurat',
    v: 'Kapan suatu kehamilan secara resmi didefinisikan sebagai kehamilan serotinus / post-term menurut WHO dan ACOG, yang meningkatkan risiko penuaan plasenta, oligohidramnion, aspirasi mekonium, makrosomia, dan kematian janin intrauterin sehingga menjadi indikasi induksi persalinan?',
    o: [
      'Usia kehamilan ≥ 35 minggu',
      'Usia kehamilan ≥ 45 minggu',
      'Usia kehamilan ≥ 37 minggu',
      'Usia kehamilan ≥ 42 minggu 0 hari',
      'Usia kehamilan ≥ 40 minggu 0 hari',
    ],
    c: 3,
    e: 'Definisi ACOG: Early term (37+0–38+6), Full term (39+0–40+6), Late term (41+0–41+6), dan Post-term (≥ 42+0 minggu). Induksi persalinan rutin ditawarkan pada usia 41+0 hingga 42+0 minggu untuk menurunkan kematian perinatal tanpa menaikkan angka SC.',
  },
  // 38
  {
    topic: 'Edukasi Tanda Bahaya Kehamilan (Danger Signs) pada Setiap Kunjungan ANC',
    v: 'Pada buku KIA (Kesehatan Ibu dan Anak), setiap ibu hamil wajib dibekali pengetahuan mengenai tanda bahaya kehamilan agar segera datang ke fasilitas kesehatan tanpa menunggu jadwal kontrol rutin. Manakah gejala berikut yang BUKAN tanda bahaya darurat kehamilan?',
    o: [
      'Kejang pada ibu hamil',
      'Nyeri perut hebat mendadak',
      'Sakit kepala hebat, pandangan kabur, bengkak mendadak wajah/tangan, nyeri ulu hati hebat, demam tinggi, keluar air ketuban sebelum waktunya, atau gerakan janin berkurang drastis/hilang',
      'Mual ringan pagi hari pada usia 7 minggu tanpa dehidrasi dengan asupan minum masih lancar dan BB stabil',
      'Perdarahan pervaginam pada kehamilan muda maupun tua',
    ],
    c: 3,
    e: 'Mual ringan pagi hari (emesis gravidarum fisiologis) tanpa dehidrasi/penurunan BB merupakan keluhan umum TM I (diatasi makan porsi kecil sering, jahe/vitamin B6); sedangkan perdarahan, KPD, demam tinggi, tanda preeklampsia berat, kejang, dan berkurangnya gerak janin adalah tanda bahaya mutlak.',
  },
  // 39
  {
    topic: 'Skrining Anomali Janin & Triple/NIPT Test pada Usia Ibu > 35 Tahun',
    v: 'Ibu hamil berusia 39 tahun G2P1A0 usia kehamilan 11 minggu berkonsultasi mengenai peningkatan risiko aneuploidi kromosom janin (seperti Trisomi 21 / Sindrom Down) terkait usia maternal lanjut. Pemeriksaan skrining non-invasif gabungan (combined first-trimester screening) paling akurat di trimester I pada usia 11–13+6 minggu terdiri dari?',
    o: [
      'Nuchal translucency USG + serum ibu atau NIPT',
      'Pengukuran tinggi fundus uteri saja',
      'Pemeriksaan kultur urin tengah pagi',
      'Foto rontgen tulang panggul ibu hamil',
      'Pemeriksaan serologi tes Widal dan ASO',
    ],
    c: 0,
    e: 'Skrining aneuploidi TM I (11–13+6 minggu) menggabungkan NT pada USG (menebal pada Trisomi 21/18/13 atau sindrom Turner) + PAPP-A (rendah pada Down) + free β-hCG (tinggi pada Down); NIPT (cell-free DNA darah ibu mulai ≥ 10 minggu) memiliki sensitivitas > 99% untuk Trisomi 21.',
  },
  // 40
  {
    topic: 'Kalsium untuk Pencegahan Preeklampsia pada Daerah Asupan Rendah',
    v: 'Menurut rekomendasi WHO dan POGI untuk mencegah preeklampsia pada ibu hamil dengan asupan kalsium diet yang rendah atau berisiko tinggi (seperti di negara berkembang), suplementasi mineral harian yang dianjurkan mulai kehamilan 20 minggu hingga persalinan adalah?',
    o: [
      'Suplementasi natrium 10 gram/hari',
      'Suplementasi kalium 200 mEq/hari',
      'Suplementasi vitamin A dosis tinggi 100.000 IU/hari',
      'Hindari semua produk kalsium',
      'Suplementasi Kalsium elemental 1.500–2.000 mg/hari',
    ],
    c: 4,
    e: 'Suplementasi kalsium 1,5–2 g/hari sejak ≥ 20 minggu (berjarak minimal 2 jam dari tablet Fe) direkomendasikan WHO pada populasi rendah asupan kalsium untuk menurunkan risiko preeklampsia dan hipertensi gestasional (bersama Aspirin dosis rendah 75–150 mg sejak 12–16 minggu pada risiko tinggi!).',
  },
  // 41
  {
    topic: 'Aspirin Dosis Rendah sebagai Pencegahan Preeklampsia Risiko Tinggi',
    v: 'Perempuan 32 tahun G2P1A0 dengan riwayat preeklampsia berat pada kehamilan pertamanya (atau memiliki hipertensi kronis / DM / penyakit ginjal / lupus / kehamilan kembar) datang ANC di usia kehamilan 12 minggu. Intervensi profilaksis farmakologis paling efektif berbasis bukti untuk menurunkan risiko terjadinya preeklampsia preterm berulang adalah?',
    o: [
      'Aspirin dosis rendah',
      'Nifedipin pada ibu normotensi',
      'Magnesium sulfat oral setiap hari sejak usia 12 minggu',
      'Tirah baring total 7 bulan',
      'Furosemid 40 mg/hari',
    ],
    c: 0,
    e: 'Aspirin dosis rendah (81–150 mg malam hari) dimulai sebelum usia kehamilan 16 minggu pada ibu dengan ≥ 1 faktor risiko tinggi (riwayat preeklampsia, hipertensi kronis, DM, PGK, penyakit autoimun, gestasi multipel) menurunkan insidensi preeklampsia preterm secara bermakna.',
  },
  // 42
  {
    topic: 'Perdarahan Implantation Bleeding vs Keguguran Awal',
    v: 'Perempuan 26 tahun dengan tes kehamilan positif baru kemarin (usia kehamilan sekitar 4 minggu dari HPHT, 10 hari pasca ovulasi) datang cemas karena keluar bercak darah kecokelatan-merah muda sangat sedikit hanya selama 1 hari tanpa nyeri perut kram berat dan tanpa gumpalan jaringan. USG menunjukkan kantong kehamilan kecil intrauterin awal sesuai usia gestasi dan serviks tertutup rapat. Kondisi ringan yang sering disangka haid sangat singkat ini adalah?',
    o: [
      'Perdarahan implantasi fisiologis',
      'Plasenta previa totalis',
      'Solusio plasenta akut',
      'Abortus inkomplit spontan',
      'Mola hidatidosa komplit',
    ],
    c: 0,
    e: 'Bercak darah ringan berlangsung 1–2 hari sekitar waktu perkiraan haid (10–14 hari pasca konsepsi) tanpa nyeri hebat dan serviks tertutup umumnya merupakan implantation bleeding fisiologis (tetap edukasi tanda bahaya dan singkirkan kehamilan ektopik bila ada nyeri/faktor risiko).',
  },
  // 43
  {
    topic: 'Malaria pada Kehamilan: Pencegahan & Obat Aman',
    v: 'Seorang ibu hamil usia kehamilan 18 minggu tinggal di wilayah endemik malaria (Papua) terkonfirmasi positif malaria falciparum tanpa komplikasi dari sediaan apus darah tebal/tipis (demam ringan, tidak ada syok/kejang). Mengikuti pedoman Kemenkes RI terkini untuk tata laksana malaria pada kehamilan trimester I hingga III tanpa komplikasi adalah?',
    o: [
      'Klorokuin tunggal untuk P. falciparum Papua',
      'Antibiotik doksisiklin oral selama 7 hari penuh',
      'Tunggu hingga melahirkan baru mulai diobati',
      'Primakuin wajib diberikan tiap hari selama hamil',
      'DHP 3 hari lini pertama; Primakuin kontraindikasi',
    ],
    c: 4,
    e: 'Pada ibu hamil dengan malaria, Primakuin (risiko hemolisis G6PD janin) dan Doksisiklin/Tetrasiklin KONTRAINDIKASI mutlak. Pedoman Kemenkes RI menetapkan DHP 3 hari sebagai terapi lini pertama malaria pada seluruh trimester kehamilan.',
  },
  // 44
  {
    topic: 'Tuberkulosis pada Kehamilan',
    v: 'Ibu hamil usia kehamilan 20 minggu didiagnosis TB paru terkonfirmasi bakteriologis (TCM M. tuberculosis positif sensitif rifampisin). Dari keempat obat OAT kategori 1 standar (Rifampisin, Isoniazid, Pirazinamid, Etambutol), bagaimana keamanan regimen OAT pada ibu hamil serta obat anti-TB yang dikontraindikasikan karena ototoksik janin?',
    o: [
      'Lakukan aborsi medis wajib pada semua pasien TB',
      'Berikan OAT kategori 2 dengan Streptomisin',
      'Tunda semua pengobatan TB hingga melahirkan',
      'OAT standar 2RHZE/4RH + Vit B6 & Vit K',
      'Ganti semuanya dengan Streptomisin injeksi saja',
    ],
    c: 3,
    e: 'OAT lini pertama (R, H, Z, E) aman digunakan selama kehamilan (ditambah Vitamin B6 untuk cegah neuropati INH), sedangkan Streptomisin (aminoglikosida) dan aminoglikosida lain dikontraindikasikan mutlak karena ototoksisitas kongenital permanen pada janin.',
  },
  // 45
  {
    topic: 'Penyakit Gigi & Gusi Selama Kehamilan (Epulis Gravidarum)',
    v: 'Ibu hamil 24 minggu datang dengan benjolan lunak kemerahan yang mudah berdarah saat menyikat gigi di gusi antara dua gigi depannya sejak 1 bulan terakhir (gingivitis/granuloma piogenik kehamilan atau epulis gravidarum). Bagaimana penanganan gigi pada ibu hamil ini?',
    o: [
      'Higiene oral lembut; epulis mengecil pascasalin',
      'Lakukan pencabutan semua gigi depan segera',
      'Lakukan biopsi insisi dan terapi radiasi lokal',
      'Berikan antibiotik tetrasiklin oral 14 hari',
      'Dilarang menyikat gigi sama sekali sampai lahir',
    ],
    c: 0,
    e: 'Kadar estrogen dan progesteron memicu respons vaskular berlebih pada gusi terhadap plak bakteri (pregnancy gingivitis / epulis gravidarum); perawatan gigi rutin aman di kehamilan (paling nyaman di TM II) dan lesi biasanya regresi pascapersalinan.',
  },
  // 46
  {
    topic: 'Persiapan Menyusui & Inisiasi Menyusu Dini (IMD)',
    v: 'Pada konseling ANC trimester III, dokter menjelaskan pentingnya Inisiasi Menyusu Dini (IMD) segera setelah bayi lahir bugar. Prosedur IMD yang tepat menurut standar WHO/Kemenkes adalah?',
    o: [
      'Mandikan bayi air dingin 1 jam lalu beri susu formula',
      'Peras paksa kolostrum dan buang karena kuning kental',
      'Kontak kulit-ke-kulit dada ibu minimal 1 jam',
      'Pisahkan bayi ke ruang inkubator 24 jam meski bugar',
      'Berikan air gula/madu dulu sebelum ASI keluar',
    ],
    c: 2,
    e: 'IMD minimal 1 jam segera setelah lahir (kontak kulit-ke-kulit di dada ibu) menjaga suhu tubuh bayi, menstabilkan napas/gula darah, menumbuhkan kolostrum kaya antibodi IgA sekretorik, dan merangsang oksitosin ibu untuk kontraksi uterus serta ikatan batin.',
  },
  // 47
  {
    topic: 'Kapan Perlu Rujukan Dokter Kandungan pada ANC Primer?',
    v: 'Manakah ibu hamil yang ditemukan dokter puskesmas saat ANC berikut ini yang merupakan kehamilan risiko tinggi dan WAJIB direncanakan persalinan di rumah sakit (bukan di puskesmas/bidan praktik mandiri)?',
    o: [
      'Ibu hamil dengan edema kaki ringan sore hari, TD 100/60',
      'G1P0A0 usia 23 tahun dengan TFU sesuai usia dan DJJ 140',
      'Ibu hamil dengan mual ringan usia 8 minggu masih bisa makan',
      'G2P1A0 usia 27 thn, letak kepala, riwayat lahir 3.100 g',
      'Bekas SC, kembar, sungsang, plasenta previa, TB < 145 cm',
    ],
    c: 4,
    e: 'Kehamilan dengan risiko komplikasi obstetrik/medis (bekas SC, malpresentasi di aterm, gemelli, plasenta previa, hipertensi/preeklampsia, perdarahan antepartum, makrosomia/IUGR, atau komorbid jantung/DM/anemia berat) wajib dirujuk terencana untuk persalinan di RS dengan fasilitas PONED/PONEK lengkap.',
  },
  // 48
  {
    topic: 'Kenaikan Denyut Jantung Basal Ibu & Murmur Fisiologis Kehamilan',
    v: 'Ibu hamil G1P0A0 usia 30 minggu diperiksa tanda vital rutin: TD 108/68 mmHg, nadi 94 ×/menit (meningkat +12–15 ×/menit dibanding sebelum hamil), dan pada auskultasi jantung terdengar bising sistolik ejeksi halus derajat 2/6 di tepi kiri sternum tanpa keluhan sesak ortopnea atau sianosis. Interpretasi yang paling sesuai adalah?',
    o: [
      'Stenosis katup mitral derajat berat simtomatik',
      'Endokarditis infektif akut; segera antibiotik IV',
      'Diseksi aorta torakalis akut mengancam nyawa',
      'Hemodinamik normal; waspada murmur diastolik',
      'Preeklampsia dengan gejala berat awitan dini',
    ],
    c: 3,
    e: 'Peningkatan curah jantung hingga ~50% dan volume darah pada kehamilan sering menimbulkan murmur ejeksi sistolik halus (grade 1–2/6) serta kenaikan nadi istirahat ~10–15 bpm secara normal; namun murmur DIASTOLIK, murmur sistolik keras ≥ 3/6, atau sesak ortopnea selalu patologis dan harus dievaluasi kardiologi.',
  },
  // 49
  {
    topic: 'Infeksi Saluran Kemih & Bakteriuria Asimtomatik pada Ibu Hamil',
    v: 'Ibu hamil G1P0A0 usia gestasi 14 minggu menjalani urinalisis skrining ANC rutin tanpa keluhan nyeri berkemih atau demam. Hasil kultur urin midstream menunjukkan pertumbuhan Escherichia coli > 100.000 CFU/mL (bakteriuria asimtomatik). Mengapa kondisi tanpa gejala ini WAJIB diobati antibiotik pada ibu hamil?',
    o: [
      'Berisiko 20–40% menjadi pielonefritis & preterm',
      'Agar ibu hamil tidak mengalami hipertensi kronis',
      'Tidak perlu diobati karena tidak ada keluhan disuria',
      'Untuk mencegah terjadinya kehamilan kembar identik',
      'Karena 100% pasti menyebabkan diabetes gestasional',
    ],
    c: 0,
    e: 'Berbeda dari wanita tidak hamil, bakteriuria asimtomatik pada ibu hamil wajib diskrining dan diobati antibiotik aman kehamilan (seperti amoksisilin-klavulanat, sefaleksin, atau fosfomisin; hindari fluorokuinolon dan trimetoprim di TM I) guna mencegah pielonefritis gravidarum dan kelahiran prematur.',
  },
  // 50
  {
    topic: 'Polihidramnion vs Oligohidramnion — Penilaian & Etiologi',
    v: 'Ibu hamil usia kehamilan 32 minggu datang karena perut terasa sangat cepat membesar melebihi usia gestasi (TFU 38 cm), sesak bila berbaring, dan bagian tubuh janin sulit diraba. USG menunjukkan Amniotic Fluid Index (AFI) sebesar 28 cm (≥ 24 cm) dan Single Deepest Pocket (SDP) 9,5 cm (≥ 8 cm). Dua penyebab patologis tersering kondisi cairan ketuban berlebih (polihidramnion) adalah?',
    o: [
      'DM maternal dan anomali saluran cerna janin',
      'Ketuban pecah dini berlangsung cukup lama',
      'Insufisiensi plasenta berat dengan IUGR',
      'Plasenta akreta dan anemia defisiensi ringan',
      'Agenesis ginjal bilateral kongenital janin',
    ],
    c: 0,
    e: 'Polihidramnion (AFI ≥ 24–25 cm atau SDP ≥ 8 cm) berkaitan dengan DM maternal yang tidak terkontrol dan kelainan bawaan yang menghambat janin menelan cairan amnion (atresia esofagus/duodenum, anensefali); sebaliknya agenesis ginjal dan KPD menyebabkan oligohidramnion (AFI < 5 cm atau SDP < 2 cm).',
  },
];

export const OBSGYN1_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn1-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
