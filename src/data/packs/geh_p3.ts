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
    topic: 'Hepatitis Akut',
    v: 'Laki-laki 22 tahun mahasiswa datang dengan demam subfebris, mual, anoreksia, nyeri perut kanan atas, urin berwarna seperti teh pekat, dan sklera ikterik sejak 4 hari setelah makan jajanan pinggir jalan bersama teman-temannya yang mengalami keluhan serupa. SGOT 820 U/L, SGPT 1.050 U/L, bilirubin total 5,6 mg/dL, IgM anti-HAV positif. Diagnosis dan tata laksana yang tepat adalah?',
    o: [
      'Hepatitis C akut; langsung transplantasi hati',
      'Sirosis hepatis dekompensata; parasentesis',
      'Hepatitis A akut; terapi suportif',
      'Abses hati piogenik; drainase perkutan segera',
      'Hepatitis B kronis; mulai tenofovir seumur hidup',
    ],
    c: 2,
    e: 'Hepatitis A menular fecal-oral (klaster makanan), ditandai IgM anti-HAV positif dan peningkatan transaminase mencolok; penyakit ini swasirna tanpa fase kronis sehingga terapinya suportif dan edukasi higiene.',
  },
  // 2
  {
    topic: 'Hepatitis A Profilaksis',
    v: 'Seorang anak 8 tahun tinggal serumah dengan kakaknya yang baru terdiagnosis hepatitis A akut (IgM anti-HAV positif) 3 hari lalu. Anak tersebut belum pernah mendapat vaksin hepatitis A. Tindakan pencegahan pascapajanan (PEP) yang paling tepat diberikan segera adalah?',
    o: [
      'Antibiotik siprofloksasin profilaksis',
      'Lamivudin oral',
      'Vaksin Hepatitis A dosis tunggal',
      'Pemberian tenofovir selama 1 bulan',
      'Tidak perlu tindakan apa pun',
    ],
    c: 2,
    e: 'Profilaksis pascapajanan Hepatitis A diberikan dalam ≤ 14 hari sejak kontak erat; pada individu sehat usia 1–40 tahun pilihan utamanya adalah vaksin Hepatitis A (imunoglobulin spesifik diberikan pada bayi < 1 tahun, imunokompromais, atau penyakit hati kronis).',
  },
  // 3
  {
    topic: 'Serologi Hepatitis B',
    v: 'Seorang perempuan 29 tahun menjalani skrining kesehatan pranikah dengan hasil: HBsAg negatif, anti-HBs positif (titer 180 mIU/mL), anti-HBc total negatif. Interpretasi yang paling tepat terhadap status hepatitis B pasien ini adalah?',
    o: [
      'Imun akibat riwayat vaksinasi Hepatitis B',
      'Infeksi hepatitis B kronis aktif',
      'Infeksi hepatitis B akut masa jendela',
      'Imun akibat infeksi alami yang telah sembuh',
      'Rentan dan belum memiliki kekebalan',
    ],
    c: 0,
    e: 'Anti-HBs positif disertai anti-HBc negatif dan HBsAg negatif menunjukkan kekebalan yang didapat dari vaksinasi Hepatitis B (pada infeksi alami yang sembuh, anti-HBc juga akan positif).',
  },
  // 4
  {
    topic: 'Serologi Hepatitis B',
    v: 'Laki-laki 34 tahun melakukan pemeriksaan lab dengan hasil HBsAg negatif, IgM anti-HBc positif, dan anti-HBs negatif. Dua minggu lalu ia sempat mengeluh lemas dan ikterus ringan. Kondisi pasien saat ini berada pada fase?',
    o: [
      'Carrier sehat tanpa infeksi',
      'Infeksi hepatitis B kronis inaktif',
      'Imunitas pascavaksinasi',
      'Window period hepatitis B akut',
      'Reaktivasi hepatitis D saja',
    ],
    c: 3,
    e: 'Pada window period hepatitis B akut, HBsAg telah menghilang namun anti-HBs belum terdeteksi; satu-satunya petanda infeksi akut yang positif adalah IgM anti-HBc.',
  },
  // 5
  {
    topic: 'Hepatitis B Kronis',
    v: 'Laki-laki 42 tahun datang kontrol dengan HBsAg positif selama 14 bulan terakhir. Hasil pemeriksaan saat ini: HBeAg positif, HBV DNA 2 × 10⁶ IU/mL, SGPT 165 U/L (3× batas atas normal), dan skor FibroScan F3. Terapi antivirus lini pertama yang direkomendasikan adalah?',
    o: [
      'Tenofovir atau entecavir',
      'Observasi tanpa obat selama 5 tahun',
      'Prednison 60 mg/hari',
      'Asiklovir 5 × 800 mg selama 7 hari',
      'Metronidazol oral 10 hari',
    ],
    c: 0,
    e: 'Hepatitis B kronis dengan HBV DNA tinggi, peningkatan SGPT persisten, dan fibrosis bermakna indikasi terapi analog nukleos(t)ida potensi tinggi dan resistensi rendah, yakni Entecavir atau Tenofovir.',
  },
  // 6
  {
    topic: 'Hepatitis B & Kehamilan',
    v: 'Ibu hamil 28 tahun G1P0A0 usia kehamilan 28 minggu diketahui memiliki HBsAg positif dengan kadar HBV DNA 450.000 IU/mL dan SGPT normal. Selain pemberian vaksin Hep B dan HBIG pada bayi saat lahir, terapi apa yang dianjurkan bagi ibu mulai trimester ketiga ini?',
    o: [
      'Operasi sesar elektif wajib tanpa antivirus',
      'Tidak ada intervensi pada ibu',
      'Pegylated-interferon alfa subkutan',
      'Ribavirin oral',
      'Tenofovir mulai gestasi 28 minggu',
    ],
    c: 4,
    e: 'Pada ibu hamil HBsAg positif dengan viral load tinggi (HBV DNA > 200.000 IU/mL), pemberian Tenofovir (TDF) dimulai pada minggu ke-28–32 kehamilan sangat efektif menurunkan transmisi vertikal selain HBIG + vaksin Hep B pada neonatus < 12 jam.',
  },
  // 7
  {
    topic: 'Hepatitis C Kronis',
    v: 'Laki-laki 45 tahun dengan riwayat penggunaan jarum suntik bergantian 15 tahun lalu memiliki anti-HCV positif dan HCV RNA terdeteksi 1,8 × 10⁶ IU/mL. Terapi kuratif standar saat ini untuk mencapai Sustained Virologic Response (SVR) adalah?',
    o: [
      'Lamivudin monoterapi',
      'Vaksinasi Hepatitis C',
      'Kortikosteroid dosis tinggi',
      'Direct-acting antivirals 12 minggu',
      'Ribavirin tunggal',
    ],
    c: 3,
    e: 'Infeksi Hepatitis C kronis (HCV RNA positif) diterapi dengan regimen Direct-Acting Antivirals (DAA) pangenotipik oral selama 12 minggu dengan angka kesembuhan (SVR) > 95%.',
  },
  // 8
  {
    topic: 'Hepatitis E',
    v: 'Seorang ibu hamil trimester III usia 27 tahun tinggal di daerah banjir dengan sanitasi buruk datang dengan ikterus progresif, mual hebat, transaminase > 1.200 U/L, dan penurunan kesadaran. HBsAg negatif, IgM anti-HAV negatif, anti-HCV negatif. Virus hepatitis penularan fecal-oral yang berisiko tinggi memicu gagal hati fulminan dan mortalitas hingga 20% pada ibu hamil adalah?',
    o: [
      'Virus Epstein-Barr',
      'Hepatitis G',
      'Hepatitis E (HEV)',
      'Hepatitis A',
      'Hepatitis D',
    ],
    c: 2,
    e: 'Virus Hepatitis E (HEV) menular fecal-oral melalui air tercemar dan memiliki angka mortalitas sangat tinggi akibat hepatitis fulminan khususnya pada ibu hamil trimester ketiga.',
  },
  // 9
  {
    topic: 'Hepatitis D',
    v: 'Pasien laki-laki 37 tahun penderita hepatitis B kronis mendadak mengalami perburukan ikterus dan lonjakan SGPT setelah terinfeksi superinfeksi virus RNA defektif yang memerlukan selubung HBsAg untuk bereplikasi. Virus yang dimaksud adalah?',
    o: [
      'Hepatitis E',
      'Hepatitis C',
      'Cytomegalovirus',
      'Hepatitis A',
      'Hepatitis D',
    ],
    c: 4,
    e: 'Hepatitis D (HDV) adalah virus defektif yang bergantung pada HBsAg dari virus Hepatitis B untuk infeksi dan replikasi; superinfeksi HDV pada pasien HBsAg positif mempercepat progresi ke sirosis/gagal hati.',
  },
  // 10
  {
    topic: 'Sirosis Hepatis',
    v: 'Laki-laki 56 tahun datang dengan perut membesar dan kedua tungkai bengkak sejak 2 bulan. Pemeriksaan fisik didapatkan sklera ikterik, spider nevi di dada, eritema palmaris, ginekomastia, asites dengan shifting dullness (+), dan hati teraba keras berbenjol kecil. Diagnosis klinis yang paling tepat adalah?',
    o: [
      'Sirosis hepatis',
      'Sindrom nefrotik murni',
      'Hepatitis A akut',
      'Pankreatitis akut',
      'Kolelitiasis simtomatik',
    ],
    c: 0,
    e: 'Stigmata penyakit hati kronis (spider nevi, eritema palmaris, ginekomastia) disertai tanda hipertensi portal/dekompensasi (asites, ikterus) merupakan gambaran khas sirosis hepatis dekompensata.',
  },
  // 11
  {
    topic: 'Asites & Diuretik Sirosis',
    v: 'Laki-laki 58 tahun sirosis hepatis mengalami asites derajat sedang tanpa gangguan ginjal maupun ensefalopati. Kadar natrium serum 136 mEq/L, kalium 3,9 mEq/L, kreatinin 0,9 mg/dL. Kombinasi diuretik lini pertama dengan rasio standar untuk mobilisasi cairan asites adalah?',
    o: [
      'Asetazolamid IV',
      'Hidroklortiazid + manitol',
      'Spironolakton + furosemid',
      'Tolvaptan tunggal',
      'Furosemid tunggal dosis tinggi 160 mg',
    ],
    c: 2,
    e: 'Terapi farmakologis pilihan asites sirotik adalah antagonis aldosteron (Spironolakton) yang dapat dikombinasikan dengan loop diuretic (Furosemid) dengan rasio awal 100 mg : 40 mg per hari untuk menjaga normokalemia dan efektivitas natriuresis.',
  },
  // 12
  {
    topic: 'SAAG Asites',
    v: 'Perempuan 54 tahun dengan asites masif menjalani parasentesis diagnostik. Didapatkan kadar albumin serum 2,9 g/dL dan albumin cairan asites 1,2 g/dL. Nilai Serum-Ascites Albumin Gradient (SAAG) = 1,7 g/dL (≥ 1,1 g/dL). Interpretasi penyebab asites paling sesuai adalah?',
    o: [
      'Pankreatitis akut',
      'Peritonitis tuberkulosis',
      'Sindrom nefrotik',
      'Karsinomatosis peritoneum',
      'Hipertensi portal',
    ],
    c: 4,
    e: 'SAAG ≥ 1,1 g/dL menunjukkan asites disebabkan oleh hipertensi portal (sirosis, gagal jantung kanan, sindrom Budd-Chiari), sedangkan SAAG < 1,1 g/dL mengarah ke penyebab non-portal seperti TB peritoneum, keganasan, atau sindrom nefrotik.',
  },
  // 13
  {
    topic: 'Spontaneous Bacterial Peritonitis',
    v: 'Laki-laki 60 tahun penderita sirosis hepatis dengan asites datang dengan demam 38,5°C, nyeri perut difus, dan mulai tampak bingung sejak 1 hari. Hasil parasentesis menunjukkan leukosit cairan asites 950/µL dengan PMN (neutrofil) 420 sel/µL. Diagnosis dan terapi empiris yang tepat adalah?',
    o: [
      'Perforasi gaster; laparotomi eksplorasi segera',
      'Sindrom hepatorenal tipe 1 saja',
      'Asites refrakter; berikan spironolakton 400 mg',
      'Peritonitis TB; mulai OAT 4 FDC',
      'SBP; sefotaksim dan albumin IV',
    ],
    c: 4,
    e: 'Kriteria diagnosis SBP adalah hitung neutrofil (PMN) cairan asites ≥ 250 sel/µL tanpa sumber infeksi intraabdomen yang dapat dioperasi. Terapinya sefalosporin generasi ke-3 IV (Cefotaxime/Ceftriaxone) disertai albumin IV (hari ke-1 dan ke-3) untuk mencegah sindrom hepatorenal.',
  },
  // 14
  {
    topic: 'Ensefalopati Hepatik',
    v: 'Laki-laki 57 tahun dengan sirosis hepatis dibawa keluarga karena bicara melantur, sulit diajak berkomunikasi, siklus tidur terbalik, dan saat kedua lengan diluruskan tampak gerakan mengepak-ngepak pada pergelangan tangan (asterixis / flapping tremor). Pencetus tersering meliputi perdarahan GI atau infeksi. Terapi lini pertama untuk menurunkan kadar amonia usus adalah?',
    o: [
      'Omeprazol tunggal',
      'Laktulosa oral/NGT ± Rifaximin serta atasi faktor pencetus',
      'Diazepam 10 mg IV',
      'Furosemid dosis tinggi',
      'Restriksi protein total menjadi 0 g/hari jangka panjang',
    ],
    c: 1,
    e: 'Asterixis dan perubahan status mental pada sirosis merupakan tanda Ensefalopati Hepatik. Laktulosa mengubah amonia (NH₃) menjadi amonium (NH₄⁺) yang tidak diserap dan membuangnya lewat feses, ditambah Rifaximin untuk menekan bakteri penghasil amonia.',
  },
  // 15
  {
    topic: 'Profilaksis Varises Esofagus',
    v: 'Laki-laki 55 tahun dengan sirosis hepatis Kompensata menjalani EGD skrining dan ditemukan varises esofagus besar (grade III) dengan red wale markings, namun pasien belum pernah mengalami muntah darah atau melena. Langkah profilaksis primer perdarahan varises yang paling tepat adalah?',
    o: [
      'Observasi tanpa intervensi',
      'Aspirin 80 mg/hari',
      'Beta-blocker atau ligasi varises',
      'Pemberian asam traneksamat harian',
      'Vitamin K oral rutin',
    ],
    c: 2,
    e: 'Profilaksis primer pada varises esofagus sedang-besar atau berisiko tinggi (red wale sign) adalah pemberian penyekat beta non-selektif (Propranolol/Nadolol/Carvedilol) atau ligasi varises endoskopik (EVL).',
  },
  // 16
  {
    topic: 'Sindrom Hepatorenal',
    v: 'Laki-laki 61 tahun sirosis asites mengalami oliguria dan peningkatan kreatinin serum cepat dari 1,0 menjadi 2,8 mg/dL dalam 4 hari setelah diare, yang tidak membaik setelah penghentian diuretik dan resusitasi albumin selama 48 jam. Sedimen urin normal dan ekskresi natrium urin < 10 mEq/L tanpa nefrotoksin/syok. Diagnosis dan terapi farmakologis pilihan adalah?',
    o: [
      'Sindrom hepatorenal; albumin + vasokonstriktor',
      'Nekrosis tubular akut iskemik; diuretik paksa',
      'Ketoasidosis diabetikum',
      'Batu ureter bilateral; ESWL',
      'Glomerulonefritis akut; kortikosteroid pulse',
    ],
    c: 0,
    e: 'HRS-AKI ditandai gangguan ginjal fungsional pada sirosis lanjut yang gagal membaik setelah penghentian diuretik dan volume expansion albumin 2 hari, tanpa bukti penyakit parenkim/obstruktif ginjal. Terapi medisnya Terlipressin (atau Norepinefrin/Midodrin+Oktreotid) plus Albumin IV.',
  },
  // 17
  {
    topic: 'Child-Pugh Score',
    v: 'Dalam menilai prognosis dan keparahan pasien sirosis hepatis menggunakan skor Child-Turcotte-Pugh (CTP), lima parameter yang dinilai meliputi?',
    o: [
      'Tekanan darah, nadi, suhu, laju napas, SpO₂',
      'Kreatinin, natrium, kalium, SGOT, SGPT',
      'Bilirubin, albumin, INR, asites',
      'Usia, jenis kelamin, hemoglobin, leukosit, trombosit',
      'AFP, CEA, CA 19-9, USG hati, CT abdomen',
    ],
    c: 2,
    e: 'Skor Child-Pugh menggunakan 5 variabel: 3 parameter lab (Bilirubin, Albumin, INR/PT) dan 2 parameter klinis (Asites, Ensefalopati) untuk mengklasifikasikan kelas A (5–6), B (7–9), dan C (10–15).',
  },
  // 18
  {
    topic: 'Abses Hati Amuba',
    v: 'Laki-laki 39 tahun dengan riwayat diare berlendir-berdarah 3 minggu lalu datang dengan demam tinggi, nyeri hebat kuadran kanan atas, dan hepatomegali nyeri tekan serta Ludwig sign (+). USG abdomen menunjukkan lesi kistik soliter berbatas tegas ukuran 6 cm di lobus kanan hati. Terapi lini pertama pilihan adalah?',
    o: [
      'Sefotaksim IV tunggal',
      'Albendasol selama 28 hari',
      'Kortikosteroid IV',
      'Reseksi lobus kanan hati segera',
      'Metronidazol + agen luminal',
    ],
    c: 4,
    e: 'Abses hati amuba (Entamoeba histolytica) khas berupa lesi soliter di lobus kanan dengan cairan anchovy paste; terapi pilihan adalah Metronidazol diikuti agen luminal untuk eradikasi kista usus.',
  },
  // 19
  {
    topic: 'Abses Hati Piogenik',
    v: 'Perempuan 58 tahun penderita diabetes melitus datang dengan demam menggigil, nyeri perut kanan atas, dan leukositosis 22.000/µL. USG & CT abdomen menunjukkan beberapa abses multipel kecil-sedang di kedua lobus hati disertai batu saluran empedu. Aspirasi menunjukkan pus berbau busuk dengan kultur Klebsiella pneumoniae/E. coli. Tata laksana yang tepat adalah?',
    o: [
      'Observasi rawat jalan',
      'Laktulosa dan propranolol',
      'Metronidazol oral saja',
      'Antibiotik IV dan drainase',
      'Kemoterapi sistemik',
    ],
    c: 3,
    e: 'Abses hati piogenik sering bersifat multipel dan berasal dari infeksi bilier/portal; tata laksananya adalah kombinasi antibiotik empiris spektrum luas IV (mencakup Gram negatif dan anaerob) serta drainase perkutan yang dipandu USG/CT.',
  },
  // 20
  {
    topic: 'NAFLD / MASLD',
    v: 'Laki-laki 46 tahun dengan obesitas sentral (IMT 32 kg/m²), hipertensi, DM tipe 2, dan trigliserida tinggi datang dengan SGPT 78 U/L, SGOT 52 U/L tanpa riwayat konsumsi alkohol dan HBsAg/anti-HCV negatif. USG hati menunjukkan peningkatan ekogenisitas difus parenkim hati (bright liver). Intervensi utama dengan bukti terbaik untuk memperbaiki steatosis dan fibrosis hati pada kondisi ini adalah?',
    o: [
      'Pemberian antibiotik jangka panjang',
      'Penurunan berat badan 7–10%',
      'Puasa total selama 14 hari',
      'Konsumsi suplemen besi dosis tinggi',
      'Transplantasi hati segera',
    ],
    c: 1,
    e: 'Perlemakan hati non-alkoholik (NAFLD/MASLD) paling efektif diterapi dengan modifikasi gaya hidup terstruktur: penurunan berat badan 7–10% memperbaiki steatosis, inflamasi (NASH/MASH), hingga regresi fibrosis, disertai kontrol DM dan dislipidemia.',
  },
  // 21
  {
    topic: 'Alcoholic Hepatitis',
    v: 'Laki-laki 49 tahun peminum alkohol berat harian sejak 15 tahun datang dengan demam, ikterus cepat, nyeri perut kanan atas, dan asites ringan. Lab: SGOT 210 U/L, SGPT 88 U/L (rasio SGOT:SGPT > 2), bilirubin total 14 mg/dL, MCV 106 fL, dan skor fungsi diskriminan Maddrey (mDF) = 42 (≥ 32). Bila tidak ada kontraindikasi infeksi aktif/perdarahan GI, terapi farmakologis yang terbukti menurunkan mortalitas jangka pendek adalah?',
    o: [
      'Propranolol saja',
      'Parasetamol 4 g/hari',
      'Tenofovir oral',
      'Kortikosteroid dan pantang alkohol',
      'Asam ursodeoksikolat',
    ],
    c: 3,
    e: 'Hepatitis alkoholik berat ditandai rasio AST:ALT > 2 (AST jarang > 300) dan mDF ≥ 32. Prednisolon 40 mg/hari meningkatkan kesintasan 28 hari bila infeksi aktif dan perdarahan GI telah disingkirkan.',
  },
  // 22
  {
    topic: 'Hepatotoksisitas OAT (DILI)',
    v: 'Perempuan 38 tahun menjalani terapi OAT kategori 1 minggu ke-3. Ia datang dengan mual berat, muntah, dan ikterus. SGOT 320 U/L, SGPT 390 U/L (≥ 5× batas atas normal tanpa/dengan gejala), dan bilirubin total 3,4 mg/dL. Langkah tata laksana yang paling tepat saat ini adalah?',
    o: [
      'Hentikan OAT hepatotoksik sementara',
      'Naikkan dosis Pirazinamid',
      'Berikan Prednison dosis tinggi',
      'Lanjutkan semua OAT dengan tambahan vitamin B6',
      'Hentikan Etambutol saja',
    ],
    c: 0,
    e: 'Pada Drug-Induced Liver Injury (DILI) akibat OAT (klinis ikterus atau SGOT/SGPT ≥ 3× dengan gejala atau ≥ 5× tanpa gejala), seluruh OAT hepatotoksik (Rifampisin, Isoniazid, Pirazinamid) wajib distop sementara hingga membaik, sementara regimen aman hati (mis. Etambutol/Streptomisin) dapat dipertimbangkan bila TB berat.',
  },
  // 23
  {
    topic: 'Keracunan Parasetamol',
    v: 'Perempuan 21 tahun dibawa ke IGD 5 jam setelah menelan 24 tablet parasetamol 500 mg (12 gram) dalam percobaan bunuh diri. Saat ini pasien mual ringan, kesadaran penuh. Antidotum spesifik yang paling efektif mencegah nekrosis hepatoseluler akibat penumpukan metabolit toksik NAPQI adalah?',
    o: [
      'N-asetilsistein',
      'Vitamin K1',
      'Flumazenil IV',
      'Atropin sulfat',
      'Nalokson IV',
    ],
    c: 0,
    e: 'Metabolit toksik parasetamol (NAPQI) dinetralkan oleh glutation hati; N-Asetilsistein (NAC) memulihkan cadangan glutation sehingga sangat efektif mencegah gagal hati akut terutama bila diberikan dalam 8 jam pascatelan.',
  },
  // 24
  {
    topic: 'Karsinoma Hepatoseluler (HCC)',
    v: 'Laki-laki 62 tahun penderita sirosis hati terkait Hepatitis B datang dengan penurunan berat badan 8 kg, massa keras berbenjol di kuadran kanan atas dengan bruit hepatik (+), dan nyeri tumpul. Kadar Alpha-Fetoprotein (AFP) mencapai 1.850 ng/mL. CT abdomen 3 fase menunjukkan lesi hipervaskular pada fase arteri dengan washout cepat pada fase vena porta. Diagnosis paling mungkin adalah?',
    o: [
      'Hemangioma hati kavernosa',
      'Abses hati amuba',
      'Hiperplasia nodular fokal',
      'Kista hati simpel',
      'Karsinoma hepatoseluler',
    ],
    c: 4,
    e: 'Massa hati pada latar sirosis/Hep B dengan AFP meningkat tajam dan gambaran klasik CT 3-fase ("arterial enhancement dan venous/delayed washout") menegakkan diagnosis Karsinoma Hepatoseluler (HCC) tanpa perlu biopsi.',
  },
  // 25
  {
    topic: 'Hemangioma Hati',
    v: 'Perempuan 35 tahun asimtomatik menjalani USG abdomen untuk keluhan dispepsia dan ditemukan insidentaloma lesi hiperekoik homogen berukuran 2,5 cm di lobus kanan hati. CT 3-fase menunjukkan pola pengisian kontras nodular perifer pada fase arteri yang mengisi ke sentral secara sentripetal pada fase lambat. Tata laksana yang tepat adalah?',
    o: [
      'Reassurance dan tidak memerlukan terapi atau operasi',
      'Kemoterapi sistemik',
      'Reseksi hati segera karena ganas',
      'Biopsi jarum inti berisiko perdarahan sebagai langkah wajib',
      'Kemoembolisasi transarterial (TACE)',
    ],
    c: 0,
    e: 'Hemangioma hati adalah tumor jinak hati tersering dengan gambaran khas CT "peripheral nodular enhancement with centripetal fill-in"; lesi kecil asimtomatik tidak membutuhkan terapi maupun biopsi (hindari biopsi karena risiko perdarahan).',
  },
  // 26
  {
    topic: 'Kolangitis Bilier Primer (PBC)',
    v: 'Perempuan 48 tahun mengeluh kelelahan kronis dan gatal seluruh tubuh (pruritus) yang memburuk malam hari selama 1 tahun. Pemeriksaan fisik didapatkan xantelasma palpebra dan ikterus ringan. Lab menunjukkan peningkatan mencolok Alkali Fosfatase (ALP) 480 U/L dan GGT, bilirubin direk meningkat, serta Anti-Mitochondrial Antibody (AMA) positif titer tinggi. Diagnosis dan terapi lini pertama adalah?',
    o: [
      'Hepatitis autoimun; azatioprin tunggal',
      'PBC; asam ursodeoksikolat',
      'Kolelitiasis; antibiotik saja',
      'Sirosis alkoholik; laktulosa',
      'Kolangitis sklerosing primer; kolektomi',
    ],
    c: 1,
    e: 'PBC khas menyerang wanita paruh baya dengan pruritus, kelelahan, xantelasma, kolestasis (ALP tinggi), dan antibodi AMA positif (> 90%). Terapi lini pertama yang memperlambat progresi penyakit adalah Asam Ursodeoksikolat (UDCA).',
  },
  // 27
  {
    topic: 'Primary Sclerosing Cholangitis',
    v: 'Laki-laki 33 tahun dengan riwayat Kolitis Ulseratif kronis datang dengan pruritus, ikterus berfluktuasi, dan ALP meningkat 4× normal. AMA negatif. Pemeriksaan MRCP menunjukkan striktur multifokal diselingi dilatasi duktus biliaris intra dan ekstrahepatik menyerupai untaian manik-manik ("beads-on-a-string"). Diagnosis paling tepat adalah?',
    o: [
      'Kista koledokus tipe I',
      'Atresia bilier',
      'Sindrom Gilbert',
      'Primary Biliary Cholangitis',
      'Primary sclerosing cholangitis',
    ],
    c: 4,
    e: 'PSC sangat erat berkaitan dengan Inflammatory Bowel Disease (terutama kolitis ulseratif pada pria muda) dan ditandai gambaran MRCP "beads-on-a-string" akibat striktur-dilatasi saluran empedu difus.',
  },
  // 28
  {
    topic: 'Hepatitis Autoimun',
    v: 'Perempuan 26 tahun dengan riwayat tiroiditis Hashimoto mengeluh lemas, artralgia, dan ikterus persisten selama 5 bulan. Lab: SGPT 420 U/L, SGOT 380 U/L, IgG serum meningkat tajam, HBsAg/anti-HCV negatif, ANA dan Anti-Smooth Muscle Antibody (ASMA) positif kuat. Terapi imunosupresan standar untuk induksi remisi adalah?',
    o: [
      'Asam Ursodeoksikolat tunggal',
      'Interferon alfa',
      'Tenofovir',
      'Kortikosteroid dan azatioprin',
      'Metronidazol',
    ],
    c: 3,
    e: 'Hepatitis autoimun (AIH) tipe 1 umum pada wanita muda dengan ANA/ASMA positif dan hipergamaglobulinemia (IgG tinggi); terapi induksinya menggunakan kortikosteroid ± azatioprin.',
  },
  // 29
  {
    topic: 'Sindrom Gilbert',
    v: 'Laki-laki 21 tahun mahasiswa kedokteran tampak sedikit ikterik ringan saat sedang ujian akhir dan kurang tidur/puasa. Tidak ada demam, nyeri perut, atau urin gelap. Lab: Hb 14,8 g/dL, retikulosit normal, SGOT/SGPT normal, ALP normal, bilirubin total 2,6 mg/dL dengan bilirubin indirek 2,3 mg/dL. Diagnosis kondisi jinak ini adalah?',
    o: [
      'Koledokolitiasis',
      'Sindrom Gilbert',
      'Sindrom Dubin-Johnson',
      'Anemia hemolitik autoimun',
      'Atresia bilier',
    ],
    c: 1,
    e: 'Sindrom Gilbert disebabkan penurunan ringan aktivitas enzim UGT1A1 sehingga terjadi hiperbilirubinemia indirek ringan yang tercetus stres, puasa, atau kurang tidur dengan fungsi hati dan darah tepi normal tanpa perlu terapi khusus.',
  },
  // 30
  {
    topic: 'Penyakit Wilson',
    v: 'Remaja laki-laki 17 tahun dibawa karena gangguan perilaku, tremor progresif, disartria, serta riwayat peningkatan transaminase tak jelas sebabnya. Pemeriksaan slit-lamp mata menemukan cincin kecokelatan di tepi kornea (Kayser-Fleischer ring) dan kadar seruloplasmin serum sangat rendah. Kelainan metabolisme mineral dan terapinya adalah?',
    o: [
      'Penumpukan kalsium; bisfosfonat',
      'Penyakit Wilson; kelator tembaga',
      'Penumpukan besi; flebotomi rutin',
      'Defisiensi vitamin B12; sianokobalamin',
      'Penumpukan amonia; laktulosa saja',
    ],
    c: 1,
    e: 'Penyakit Wilson adalah gangguan ekskresi tembaga akibat mutasi ATP7B dengan manifestasi hepatik-neuropsikiatri, seruloplasmin rendah, tembaga urin 24 jam tinggi, dan cincin Kayser-Fleischer. Terapinya kelator tembaga (Penisilamin/Trientin) dan Zinc.',
  },
  // 31
  {
    topic: 'Hemokromatosis Herediter',
    v: 'Laki-laki 52 tahun datang dengan keluhan lemas, nyeri sendi metakarpofalangeal, hiperpigmentasi kulit berwarna keabuan-perunggu, diabetes melitus awitan baru ("bronze diabetes"), dan hepatomegali. Saturasi transferin 82% dan feritin serum 1.450 ng/mL. Terapi lini pertama untuk menurunkan beban besi tubuh adalah?',
    o: [
      'Flebotomi terapeutik berkala',
      'Pemberian suplemen besi IV',
      'Prednison jangka panjang',
      'Transfusi PRC rutin',
      'Asam ursodeoksikolat',
    ],
    c: 0,
    e: 'Triad sirosis/hepatomegali, diabetes, dan hiperpigmentasi kulit dengan saturasi transferin > 45% dan feritin sangat tinggi mengarah pada hemokromatosis herediter (mutasi HFE). Terapi utamanya adalah flebotomi berkala.',
  },
  // 32
  {
    topic: 'Perdarahan Varises Akut',
    v: 'Laki-laki 55 tahun dengan sirosis hepatis datang dengan muntah darah segar masif (hematemesis) sejak 2 jam lalu, TD 85/55 mmHg, nadi 118 ×/menit. Setelah pemasangan dua jalur IV kristaloid dan persiapan transfusi darah terbatas (target Hb 7–8 g/dL), terapi farmakologis intravena segera yang harus diberikan sebelum endoskopi adalah?',
    o: [
      'Aspirin + clopidogrel',
      'Oktreotid, PPI, dan antibiotik',
      'Infus glukosa 40%',
      'Furosemid IV bolus',
      'Spironolakton oral saja',
    ],
    c: 1,
    e: 'Tata laksana medikamentosa segera pada kecurigaan perdarahan varises esofagus sebelum EGD (< 12 jam) meliputi resusitasi cairan berhati-hati (target Hb 7–8 g/dL agar tidak menaikkan tekanan portal), oktreotid/terlipressin IV, dan antibiotik profilaksis (Ceftriaxone IV 7 hari) untuk mencegah SBP.',
  },
  // 33
  {
    topic: 'Sindrom Budd-Chiari',
    v: 'Perempuan 30 tahun pengguna kontrasepsi oral kombinasi dan memiliki polisitemia vera datang mendadak dengan nyeri perut kanan atas hebat, hepatomegali cepat membesar yang sangat nyeri, dan asites masif. USG Doppler menunjukkan tidak adanya aliran dan trombosis pada vena hepatika. Diagnosis kondisi ini adalah?',
    o: [
      'Sindrom Mirizzi',
      'Sirosis bilier primer',
      'Hepatitis A akut',
      'Sindrom Budd-Chiari',
      'Kolesistitis akut',
    ],
    c: 3,
    e: 'Sindrom Budd-Chiari adalah obstruksi aliran keluar vena hepatika (sering terkait kondisi trombofilia/polisitemia vera/pil KB) dengan trias klasik: nyeri abdomen kuadran kanan atas, hepatomegali, dan asites.',
  },
  // 34
  {
    topic: 'Hepatomegali & Gagal Jantung',
    v: 'Laki-laki 66 tahun dengan gagal jantung kanan berat akibat kor pulmonale datang dengan perut kanan atas terasa penuh, edema tungkai, JVP meningkat 5+4 cmH₂O, refluks hepatojugular (+), SGOT/SGPT naik ringan, dan SAAG asites 1,5 g/dL namun kadar protein cairan asites tinggi (> 2,5 g/dL). Diagnosis kelainan hati ini adalah?',
    o: [
      'Sirosis hepatis alkoholik',
      'Hepatopati kongestif',
      'Karsinoma hepatoseluler',
      'Peritonitis tuberkulosis',
      'Abses hati piogenik',
    ],
    c: 1,
    e: 'Pada asites kardiogenik (hepatopati kongestif), SAAG tetap ≥ 1,1 g/dL akibat hipertensi vena sentral, namun protein cairan asites tinggi (≥ 2,5 g/dL) karena sinusoid hati masih utuh dan permeabel terhadap protein.',
  },
  // 35
  {
    topic: 'Skrining HCC',
    v: 'Seorang pasien laki-laki 59 tahun dengan sirosis hepatis kompensata akibat hepatitis B kronis menanyakan jadwal pemantauan rutin untuk deteksi dini kanker hati (HCC). Protokol surveilans standar internasional yang dianjurkan adalah?',
    o: [
      'USG dan AFP tiap 6 bulan',
      'Endoskopi kolonoskopi setiap 6 bulan',
      'CT scan abdomen dengan kontras setiap bulan',
      'Biopsi hati rutin setiap tahun',
      'Rontgen polos abdomen setiap 3 bulan',
    ],
    c: 0,
    e: 'Pasien sirosis hepatis (atau pembawa Hep B berisiko tinggi) wajib menjalani surveilans HCC dengan USG abdomen (dengan atau tanpa AFP) secara berkala setiap 6 bulan.',
  },
  // 36
  {
    topic: 'Gagal Hati Akut',
    v: 'Perempuan 28 tahun tanpa riwayat penyakit hati sebelumnya datang dengan ikterus yang baru muncul 5 hari lalu dan hari ini mengalami ensefalopati hepatik derajat III disertai pemanjangan INR 2,4 (tanpa riwayat sirosis). Kondisi klinis gawat darurat ini disebut?',
    o: [
      'Gagal hati akut',
      'Perlemakan hati ringan',
      'Sirosis hepatis kompensata',
      'Sindrom Gilbert',
      'Kolestasis kehamilan ringan',
    ],
    c: 0,
    e: 'Gagal hati akut (ALF) didefinisikan sebagai timbulnya koagulopati (INR ≥ 1,5) dan ensefalopati hepatik dalam < 26 minggu pada pasien tanpa penyakit hati kronis/sirosis sebelumnya.',
  },
  // 37
  {
    topic: 'Hepatitis B Kronis & HBeAg',
    v: 'Pada pasien Hepatitis B kronis, pemeriksaan HBeAg menunjukkan hasil positif disertai kadar HBV DNA sangat tinggi. Arti klinis dari HBeAg positif adalah?',
    o: [
      'Pasien hanya mengalami hepatitis A',
      'Replikasi aktif dan sangat menular',
      'Pasien sudah sembuh sempurna dan tidak menular',
      'Kekebalan pasca imunisasi',
      'Tanda keganasan pankreas',
    ],
    c: 1,
    e: 'HBeAg merupakan protein sekretorik penanda replikasi virus Hepatitis B aktif di dalam hepatosit dan berkorelasi langsung dengan infektivitas tinggi.',
  },
  // 38
  {
    topic: 'Vaksinasi Hepatitis B',
    v: 'Seorang mahasiswa kedokteran baru selesai menerima rangkaian lengkap 3 dosis vaksin Hepatitis B (bulan 0, 1, 6). Satu bulan pasca dosis ketiga, ia diperiksa titer anti-HBs untuk memastikan seroproteksi sebelum masuk stase klinik. Batas minimal kadar anti-HBs yang dianggap protektif adalah?',
    o: [
      '≥ 1.000 mIU/mL',
      '≥ 10 mIU/mL',
      'Harus 0 mIU/mL',
      '≥ 1 mIU/mL',
      '≥ 500 mIU/mL',
    ],
    c: 1,
    e: 'Titer antibodi anti-HBs ≥ 10 mIU/mL setelah vaksinasi lengkap menandakan adanya imunitas protektif yang adekuat terhadap infeksi Hepatitis B.',
  },
  // 39
  {
    topic: 'Pencegahan Ensefalopati Setelah TIPS',
    v: 'Pasien sirosis dengan asites refrakter setelah pemasangan TIPS (Transjugular Intrahepatic Portosystemic Shunt) berisiko mengalami komplikasi akibat aliran darah portal memintas detoksifikasi hati langsung ke sirkulasi sistemik. Komplikasi tersering yang perlu diwaspadai adalah?',
    o: [
      'Pielonefritis akut',
      'Akalasia',
      'Hipoglikemia berat menetap',
      'Ensefalopati hepatik',
      'Hipertensi pulmonal primer',
    ],
    c: 3,
    e: 'Pemasangan TIPS menurunkan tekanan portal secara efektif untuk asites refrakter/perdarahan varises, tetapi shunting darah kaya amonia memintas hati meningkatkan risiko timbulnya atau memburuknya ensefalopati hepatik.',
  },
  // 40
  {
    topic: 'Transfusi & Koagulopati Sirosis',
    v: 'Laki-laki 52 tahun sirosis hati Child-Pugh B akan menjalani tindakan pencabutan gigi sederhana. Hasil INR 1,7 dan trombosit 68.000/µL, tanpa perdarahan aktif. Pada pasien sirosis stabil, pemanjangan INR sering tidak mencerminkan risiko perdarahan karena produksi antikoagulan alami (protein C/S) juga turun seimbang. Kapan pemberian vitamin K paling bermanfaat pada penyakit hati kolestatik?',
    o: [
      'Untuk mengeradikasi H. pylori',
      'Untuk menurunkan amonia',
      'Kolestasis dengan defisiensi vitamin K',
      'Pada semua pasien sirosis terminal meski tidak defisiensi',
      'Sebagai pengganti laktulosa',
    ],
    c: 2,
    e: 'Pada pasien kolestasis/ikterus obstruktif, garam empedu tidak mencapai usus sehingga vitamin K gagal diserap; pemberian vitamin K parenteral sangat cepat mengoreksi pemanjangan PT/INR pada kondisi ini.',
  },
  // 41
  {
    topic: 'Pruritus Kolestatik',
    v: 'Perempuan 50 tahun dengan PBC sudah mendapat asam ursodeoksikolat namun masih sangat terganggu gatal hebat (pruritus kolestatik) akibat akumulasi asam empedu dan pruritogen. Terapi lini pertama untuk meredakan pruritus kolestatik adalah?',
    o: [
      'Antihistamin generasi 1 sebagai obat tunggal paling efektif',
      'Spironolakton',
      'Tenofovir',
      'Kolestiramin berjarak ≥ 4 jam',
      'Lactulose',
    ],
    c: 3,
    e: 'Kolestiramin (bile acid sequestrant) merupakan terapi lini pertama pruritus kolestatik (alternatifnya rifampisin, naltrekson, atau sertralin); harus dijeda dari UDCA atau obat lain agar penyerapan tidak terhambat.',
  },
  // 42
  {
    topic: 'Abses Hati vs Kista Hidatidosa',
    v: 'Laki-laki 44 tahun peternak domba datang dengan rasa penuh di perut kanan atas. CT scan menunjukkan lesi kistik besar di hati dengan dinding terkalsifikasi dan kista-kista anak (daughter cysts) di dalamnya. Bila dilakukan aspirasi sembarangan, kebocoran cairan kista dapat memicu syok anafilaksis berat. Parasit penyebab kelainan ini adalah?',
    o: [
      'Taenia solium',
      'Fasciola hepatica',
      'Echinococcus granulosus',
      'Ascaris lumbricoides',
      'Entamoeba histolytica',
    ],
    c: 2,
    e: 'Echinococcus granulosus membentuk kista hidatidosa di hati dengan gambaran klasik daughter cysts dan kalsifikasi dinding; aspirasi tanpa perlindungan/teknik PAIR dan albendazol berisiko memicu syok anafilaksis dan penyebaran.',
  },
  // 43
  {
    topic: 'Infeksi Cacing Hati (Fasciola/Clonorchis)',
    v: 'Laki-laki 40 tahun gemar makan selada air mentah dan ikan air tawar mentah datang dengan demam, nyeri kuadran kanan atas, ikterus obstruktif ringan, dan eosinofilia perifer 24%. Parasit trematoda yang bermigrasi dan hidup di saluran empedu sehingga meningkatkan risiko kolangiokarsinoma (khususnya Clonorchis/Opisthorchis) diterapi dengan?',
    o: [
      'Nistatin',
      'Pirantel pamoat',
      'Metronidazol',
      'Praziquantel',
      'Klorokuin',
    ],
    c: 3,
    e: 'Cacing daun hati (liver flukes): Clonorchis sinensis & Opisthorchis viverrini (dari ikan mentah, terkait kolangiokarsinoma) diterapi Praziquantel, sedangkan Fasciola hepatica (dari tumbuhan air/selada air) diterapi Triclabendazol.',
  },
  // 44
  {
    topic: 'Skistosomiasis Hepatik',
    v: 'Laki-laki 36 tahun berasal dari daerah endemik Danau Lindu Sulawesi Tengah datang dengan hepatosplenomegali progresif, hipertensi portal presinusoidal, dan asites, sementara fungsi sintesis hepatosit relatif masih baik. Pemeriksaan feses menemukan telur bercabang duri lateral/kecil. Penyebab dan terapi pilihan adalah?',
    o: [
      'Ancylostoma duodenale; Albendazol',
      'Strongyloides; Ivermektin',
      'Plasmodium vivax; Primakuin',
      'Entamoeba coli; Metronidazol',
      'Schistosoma japonicum; Praziquantel',
    ],
    c: 4,
    e: 'Di Indonesia (lembah Napu/Lindu Sulteng), Schistosoma japonicum menimbulkan fibrosis periportal (Symmers pipestem fibrosis) dan hipertensi portal; obat pilihannya adalah Praziquantel.',
  },
  // 45
  {
    topic: 'Hepatitis B: HBsAg Persisten',
    v: 'Batas waktu minimal ditemukannya HBsAg positif dalam serum untuk mendiagnosis Hepatitis B kronis dibandingkan infeksi akut adalah?',
    o: [
      'Lebih dari 1 bulan',
      'Cukup 1 hari',
      'Lebih dari 6 bulan',
      'Lebih dari 5 tahun',
      'Lebih dari 2 minggu',
    ],
    c: 2,
    e: 'Definisi Hepatitis B kronis adalah persistensi HBsAg positif di dalam serum selama > 6 bulan (atau HBsAg positif disertai IgM anti-HBc negatif).',
  },
  // 46
  {
    topic: 'Perdarahan Varises: Terapi Endoskopi',
    v: 'Seorang pasien sirosis dengan hematemesis masif telah stabil dengan cairan, oktreotid, dan antibiotik profilaksis, lalu menjalani EGD dalam 12 jam. Ditemukan varises esofagus besar dengan tanda perdarahan aktif (spurting). Tindakan endoskopis pilihan utama untuk menghentikan perdarahan varises esofagus adalah?',
    o: [
      'Dilatasi balon',
      'Biopsi varises',
      'Pemasangan klip tunggal',
      'Kauterisasi termal saja',
      'Ligasi varises',
    ],
    c: 4,
    e: 'Ligasi varises endoskopik (EVL) merupakan tindakan definitif lini pertama untuk perdarahan varises esofagus karena efektivitasnya lebih tinggi dan komplikasi lebih rendah dibanding skleroterapi.',
  },
  // 47
  {
    topic: 'Varises Fundus Lambung',
    v: 'Jika pada endoskopi darurat pasien hipertensi portal ditemukan sumber perdarahan berasal dari varises fundus gaster terisolasi (IGV-1), tindakan endoskopi yang lebih unggul dibanding ligasi biasa adalah?',
    o: [
      'Injeksi skleroterapi etanol',
      'Pemberian antasida oral',
      'Dilatasi akalasia',
      'Injeksi sianoakrilat',
      'Polipektomi',
    ],
    c: 3,
    e: 'Varises gaster (khususnya varises fundus/IGV-1) dindingnya lebih tebal dan aliran tinggi sehingga kurang efektif dengan ligasi biasa; terapi endoskopi pilihannya adalah obturasi menggunakan Cyanoacrylate (lem jaringan).',
  },
  // 48
  {
    topic: 'Asites Chylous',
    v: 'Seorang pasien pasca operasi retroperitoneal/limfoma menjalani parasentesis karena asites dan didapatkan cairan asites tampak putih keruh seperti susu (milky) dengan kadar trigliserida cairan asites > 200 mg/dL. Jenis asites ini disebut?',
    o: [
      'Asites serosa',
      'Asites bilier',
      'Chylous ascites',
      'Asites hemoragik',
      'Asites purulen SBP',
    ],
    c: 2,
    e: 'Cairan asites berwarna putih susu dengan kadar trigliserida > 200 mg/dL (sering > 1.000 mg/dL) adalah chylous ascites akibat kebocoran/obstruksi saluran limfe (limfoma, trauma bedah, TB, sirosis).',
  },
  // 49
  {
    topic: 'Kista Hati Sederhana',
    v: 'Laki-laki 50 tahun menjalani USG rutin dan ditemukan satu kista berdinding tipis tanpa septa, anekoik sempurna, berbatas tegas ukuran 2 cm di lobus kiri hati tanpa keluhan nyeri atau demam. Penanganan yang paling tepat adalah?',
    o: [
      'Albendazol',
      'Aspirasi cito',
      'Reseksi hati parsial',
      'Metronidazol 10 hari',
      'Observasi rutin saja',
    ],
    c: 4,
    e: 'Kista hati simpel (simple hepatic cyst) bersifat jinak kongenital; jika berukuran kecil dan asimtomatik tidak membutuhkan terapi atau intervensi bedah apa pun.',
  },
  // 50
  {
    topic: 'Profilaksis Sekunder SBP',
    v: 'Laki-laki 59 tahun dengan sirosis hepatis Child-Pugh C baru saja sembuh dari satu episode Spontaneous Bacterial Peritonitis (SBP). Karena angka rekurensi SBP dalam 1 tahun sangat tinggi (~70%), terapi profilaksis antibiotik jangka panjang yang dianjurkan setelah episode SBP pertama adalah?',
    o: [
      'Tidak perlu profilaksis',
      'Antibiotik profilaksis sekunder',
      'Vaksinasi tifoid saja',
      'Prednison harian',
      'Metronidazol setiap minggu',
    ],
    c: 1,
    e: 'Setiap pasien sirosis yang selamat dari satu episode SBP berisiko sangat tinggi mengalami kekambuhan sehingga diindikasikan mendapat profilaksis antibiotik sekunder jangka panjang (kuinolon oral atau kotrimoksazol) hingga transplantasi atau resolusi asites.',
  },
];

export const GEH_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `geh-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
