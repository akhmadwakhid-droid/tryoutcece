import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const GEH_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Saluran Cerna Atas',
    v: 'Laki-laki 34 tahun mengeluh rasa panas terbakar di dada menjalar ke leher (heartburn) dan mulut terasa asam terutama setelah makan malam lalu langsung berbaring. Tidak ada tanda bahaya (alarm symptoms). Terapi empiris lini pertama yang paling tepat adalah?',
    o: [
      'Antibiotik eradikasi H. pylori langsung',
      'Metoklopramid IV',
      'Antasida tunggal seumur hidup',
      'Operasi fundoplikasi Nissen segera',
      'Proton Pump Inhibitor selama 4–8 minggu',
    ],
    c: 4,
    e: 'Gejala tipikal GERD (heartburn dan regurgitasi) tanpa tanda bahaya ditatalaksana dengan modifikasi gaya hidup dan terapi PPI (seperti omeprazol) selama 4–8 minggu.',
  },
  // 2
  {
    topic: 'Saluran Cerna Atas',
    v: 'Perempuan 40 tahun mengeluh nyeri ulu hati yang membaik sesaat setelah makan, namun kambuh 2–3 jam setelah makan dan sering membangunkannya di malam hari. Tes napas urea (Urea Breath Test) positif. Apa diagnosis dan rejimen terapi lini pertama?',
    o: [
      'Ulkus duodenum; PPI + klaritromisin',
      'Ulkus gaster tanpa infeksi; sukralfat',
      'GERD berat; ranitidin',
      'Pankreatitis kronis; enzim pankreas',
      'Kolesistitis; siprofloksasin',
    ],
    c: 0,
    e: 'Nyeri epigastrium yang membaik setelah makan dan muncul malam hari khas ulkus duodenum. Bila UBT positif H. pylori, terapi lini pertama adalah triple therapy (PPI + Klaritromisin + Amoksisilin/Metronidazol) selama 14 hari.',
  },
  // 3
  {
    topic: 'Saluran Cerna Atas',
    v: 'Laki-laki 56 tahun mengeluh nyeri ulu hati yang justru memberat segera setelah makan, disertai mual, muntah, dan penurunan berat badan 5 kg. Riwayat konsumsi piroksikam jangka panjang untuk nyeri sendi. Kapan pemeriksaan endoskopi saluran cerna atas (EGD) wajib dilakukan?',
    o: [
      'Lakukan kolonoskopi',
      'Tidak perlu endoskopi, beri omeprazol saja',
      'Tunggu 6 bulan setelah terapi antasida',
      'EGD segera karena alarm symptoms',
      'Cukup foto polos abdomen',
    ],
    c: 3,
    e: 'Dispepsia dengan alarm symptoms (usia > 50/55 tahun awitan baru, BB turun, disfagia, perdarahan, anemia) merupakan indikasi mutlak endoskopi (EGD) untuk menyingkirkan keganasan gaster.',
  },
  // 4
  {
    topic: 'Saluran Cerna Atas',
    v: 'Laki-laki 48 tahun mengeluh sulit menelan makanan padat maupun cair secara bersamaan sejak 6 bulan terakhir, disertai regurgitasi makanan yang belum tercerna. Pemeriksaan esofagogram barium menunjukkan dilatasi esofagus dengan penyempitan meruncing di distal ("bird beak appearance"). Apa diagnosisnya?',
    o: [
      'Karsinoma esofagus',
      'Esofagitis kandida',
      'Akalasia esofagus',
      'Striktur peptik esofagus',
      'Divertikulum Zenker',
    ],
    c: 2,
    e: 'Disfagia terhadap padat dan cair sekaligus dengan gambaran "bird beak sign" akibat gagal relaksasinya sfingter esofagus bawah khas untuk akalasia.',
  },
  // 5
  {
    topic: 'Perdarahan Saluran Cerna',
    v: 'Laki-laki 52 tahun peminum alkohol dan riwayat hepatitis B datang dengan muntah darah segar masif (hematemesis) 500 mL. TD 85/55 mmHg, nadi 120x/menit, tampak sklera ikterik, spider nevi, dan asites. Setelah resusitasi ABC/cairan, obat vasoaktif apa yang segera diberikan untuk menurunkan tekanan porta?',
    o: [
      'Propranolol bolus IV',
      'Oktreotid atau terlipresin IV',
      'Vitamin K oral',
      'Asam traneksamat tunggal',
      'Sukralfat suspensi',
    ],
    c: 1,
    e: 'Pada perdarahan varises esofagus akibat hipertensi porta sirosis hepatis, setelah stabilisasi hemodinamik segera diberikan vasoaktif splanknik (oktreotid/terlipresin) dan antibiotik profilaksis sebelum ligasi endoskopi.',
  },
  // 6
  {
    topic: 'Perdarahan Saluran Cerna',
    v: 'Perempuan 62 tahun rutin minum aspirin dan meloxicam datang dengan muntah hitam seperti ampas kopi dan BAB hitam lengket seperti ter (melena). Hb 7,8 g/dL. Apa terapi farmakologis utama selain resusitasi sebelum endoskopi?',
    o: [
      'Laksatif laktulosa',
      'Bismuth subsalisilat',
      'Metoklopramid IV',
      'Antasida Sirup tiap 4 jam',
      'PPI intravena dosis tinggi',
    ],
    c: 4,
    e: 'Perdarahan saluran cerna bagian atas non-variseal (ulkus peptikum) ditatalaksana dengan PPI IV dosis tinggi untuk menaikkan pH lambung sehingga menstabilkan bekuan darah.',
  },
  // 7
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 26 tahun datang dengan demam ringan, mual, tidak nafsu makan, dan mata kuning sejak 4 hari setelah sering jajan di pinggir jalan. Hepar teraba 2 jari di bawah arkus kosta, nyeri tekan (+), SGOT 780 U/L, SGPT 940 U/L, IgM anti-HAV (+). Bagaimana tata laksana dan prognosisnya?',
    o: [
      'Ribavirin 24 minggu',
      'Suportif; sembuh tanpa fase kronis',
      'Tenofovir seumur hidup; sering menjadi sirosis',
      'Kortikosteroid dosis tinggi; selalu kronis',
      'Pegylated interferon; risiko tinggi HCC',
    ],
    c: 1,
    e: 'Hepatitis A akut (IgM anti-HAV +) ditularkan fekal-oral, bersifat self-limiting dengan terapi suportif/simtomatik, dan tidak pernah berkembang menjadi hepatitis kronis.',
  },
  // 8
  {
    topic: 'Hepatologi',
    v: 'Hasil skrining serologi Hepatitis B seorang laki-laki 34 tahun tanpa keluhan menunjukkan: HBsAg (+), anti-HBs (-), IgM anti-HBc (-), IgG anti-HBc (+), HBeAg (+), HBV DNA tinggi. Bagaimana interpretasi status pasien?',
    o: [
      'Hepatitis B kronis dengan infektivitas tinggi',
      'Hepatitis B akut fase awal',
      'Sembuh dari Hepatitis B dan memiliki imunitas',
      'Imunitas pasca vaksinasi Hepatitis B',
      'Carrier inaktif dengan replikasi sangat rendah',
    ],
    c: 0,
    e: 'HBsAg (+), IgG anti-HBc (+), IgM anti-HBc (-) menandakan Hepatitis B kronis, dan HBeAg (+) menunjukkan replikasi virus aktif serta infektivitas tinggi.',
  },
  // 9
  {
    topic: 'Hepatologi',
    v: 'Seorang mahasiswa kedokteran telah menerima seri vaksinasi Hepatitis B lengkap dan tidak pernah terinfeksi. Profil serologi manakah yang diharapkan muncul pada pemeriksaan darahnya?',
    o: [
      'HBsAg (-), anti-HBc (+), anti-HBs (+)',
      'Anti-HCV (+)',
      'HBsAg (+), anti-HBc (+), anti-HBs (-)',
      'HBsAg (-), anti-HBc (-), anti-HBs (+)',
      'HBsAg (+), anti-HBc (-), HBeAg (+)',
    ],
    c: 3,
    e: 'Imunitas akibat vaksinasi (hanya mengandung antigen permukaan HBsAg) menghasilkan anti-HBs (+) tunggal dengan anti-HBc (-) dan HBsAg (-).',
  },
  // 10
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 58 tahun penderita sirosis hepatis dekompensata datang dibawa keluarga karena gelisah, bicara melantur, tidur terbalik (siang tidur, malam bangun), dan saat pergelangan tangan diekstensikan tampak tremor mengepak (asterixis / flapping tremor). Terapi spesifik yang paling tepat adalah?',
    o: [
      'Parasetamol 4x1000 mg',
      'Diazepam IV untuk menenangkan pasien',
      'Laktulosa dan rifaximin turunkan amonia',
      'Furosemid dosis tinggi',
      'Diet tinggi protein hewani segera',
    ],
    c: 2,
    e: 'Ensefalopati hepatikum (asterixis, gangguan kesadaran/tidur) dipicu peningkatan amonia. Laktulosa mengubah NH3 menjadi NH4+ di kolon dan mempercepat ekskresi feses; Rifaximin menekan bakteri penghasil amonia. Benzodiazepin dikontraindikasikan.',
  },
  // 11
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 55 tahun penderita sirosis hepatis datang dengan perut membesar (asites), demam 38,6°C, dan nyeri perut difus. Dilakukan parasentesis diagnostik: jumlah sel PMN cairan asites 420 sel/mm³. Apakah diagnosis dan antibiotik pilihannya?',
    o: [
      'Asites maligna; kemoterapi',
      'SBP; sefotaksim atau seftriakson',
      'Tuberkulosis peritoneal; OAT saja',
      'Sindrom hepatorenal; dialisis',
      'Peritonitis sekunder ec perforasi; laparotomi',
    ],
    c: 1,
    e: 'SBP ditegakkan bila hitung PMN cairan asites ≥ 250 sel/mm³ tanpa sumber infeksi intraabdomen yang dapat dioperasi; terapinya sefalosporin generasi ke-3 IV (cefotaxime/ceftriaxone).',
  },
  // 12
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 37 tahun pekerja tambang mengeluh demam tinggi 10 hari, nyeri perut kanan atas, dan riwayat diare berdarah 3 minggu lalu. USG abdomen menunjukkan abses tunggal berbatas tegas di lobus kanan hepar. Apa diagnosis dan terapi utamanya?',
    o: [
      'Abses hepar piogenik; meropenem saja',
      'Karsinoma hepatoseluler; sorafenib',
      'Abses hepar amuba; metronidazol',
      'Kista hidatidosa; albendazol',
      'Hemangioma hepar; observasi',
    ],
    c: 2,
    e: 'Abses soliter lobus kanan hepar pasca-riwayat disentri khas untuk abses hepar amuba (Entamoeba histolytica), diterapi utama dengan Metronidazol.',
  },
  // 13
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 61 tahun penderita hepatitis C kronis datang dengan nyeri perut kanan atas tumpul, BB turun drastis, dan teraba massa hepar berbenjol-benjol keras dengan bruit vaskular. Penanda tumor serum yang paling spesifik dan meningkat tinggi adalah?',
    o: [
      'PSA',
      'CA 19-9 pankreas',
      'CEA',
      'Alpha-Fetoprotein',
      'CA-125 ovarium',
    ],
    c: 3,
    e: 'Karsinoma hepatoseluler (HCC) pada latar belakang sirosis/hepatitis kronis memiliki penanda tumor utama Alpha-Fetoprotein (AFP).',
  },
  // 14
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 44 tahun obesitas dan penderita DMT2 melakukan USG abdomen karena SGPT sedikit meningkat (68 U/L). Tidak ada riwayat minum alkohol dan serologi hepatitis B/C negatif. USG menunjukkan gambaran "bright liver" (hiperekoik difus). Apa diagnosisnya?',
    o: [
      'Penyakit Wilson',
      'Hepatitis autoimun',
      'MASLD / perlemakan hati',
      'Sirosis bilier primer',
      'Hemokromatosis',
    ],
    c: 2,
    e: 'Perlemakan hati (bright liver pada USG) pada pasien sindrom metabolik tanpa konsumsi alkohol bermakna adalah NAFLD/MASLD.',
  },
  // 15
  {
    topic: 'Pankreas & Bilier',
    v: 'Laki-laki 46 tahun peminum alkohol berat datang dengan nyeri hebat di ulu hati menembus ke punggung, membaik bila membungkuk ke depan, disertai mual muntah. Terdapat kebiruan di sekitar pusar (Cullen sign). Lipase serum meningkat 5 kali batas atas normal. Apa diagnosisnya?',
    o: [
      'Infark miokard inferior',
      'Perforasi gaster',
      'Diseksi aorta',
      'Kolesistitis akut',
      'Pankreatitis akut',
    ],
    c: 4,
    e: 'Nyeri epigastrium menjalar ke punggung yang membaik saat condong ke depan + peningkatan amilase/lipase ≥ 3x normal + tanda perdarahan retroperitoneal (Cullen/Grey Turner) khas pankreatitis akut.',
  },
  // 16
  {
    topic: 'Pankreas & Bilier',
    v: 'Laki-laki 66 tahun datang dengan kulit dan sklera menguning progresif selama 1 bulan, urin gelap seperti teh, feses pucat seperti dempul (akolik), namun tidak ada nyeri perut maupun demam. Teraba massa lunak tidak nyeri di perut kanan atas (Courvoisier sign positif). Penanda tumor & diagnosis paling dicurigai?',
    o: [
      'AFP; hepatitis kronis',
      'CA 19-9; Ca kaput pankreas',
      'Beta-HCG; koriokarsinoma',
      'CA 125; kista ovarium',
      'CEA; apendisitis',
    ],
    c: 1,
    e: 'Ikterus obstruktif tanpa nyeri (painless jaundice) dengan kandung empedu teraba tidak nyeri (hukum Courvoisier) pada usia lanjut sangat mencurigai keganasan kaput pankreas (penanda CA 19-9).',
  },
  // 17
  {
    topic: 'Usus & Infeksi',
    v: 'Perempuan 28 tahun datang dengan diare cair sangat banyak seperti air cucian beras (rice-water stool) disertai muntah dan dehidrasi berat setelah banjir. Tidak ada demam maupun darah pada feses. Bakteri penyebab dan antibiotik pilihannya adalah?',
    o: [
      'Shigella dysenteriae; siprofloksasin',
      'Entamoeba histolytica; metronidazol',
      'Clostridioides difficile; vankomisin',
      'Vibrio cholerae; doksisiklin',
      'Salmonella typhi; kloramfenikol',
    ],
    c: 3,
    e: 'Diare profus seperti air cucian beras tanpa demam disebabkan enterotoksin Vibrio cholerae. Utama adalah rehidrasi cepat, ditambah antibiotik doksisiklin/azitromisin untuk memendekkan durasi.',
  },
  // 18
  {
    topic: 'Usus & Infeksi',
    v: 'Laki-laki 30 tahun mengeluh demam tinggi, nyeri perut mulas (tenesmus), dan BAB berdarah serta berlendir sebanyak 10 kali/hari sejak 2 hari lalu. Feses mikroskopis tidak ditemukan trofozoit eritrosit, namun banyak leukosit. Diagnosis dan terapi pilihan adalah?',
    o: [
      'Disentri amuba; metronidazol oral',
      'Giardiasis; albendazol',
      'Disentri basiler; siprofloksasin',
      'Kolera; doksisiklin',
      'Irritable bowel syndrome; loperamid',
    ],
    c: 2,
    e: 'Onset akut, demam tinggi, tenesmus, BAB darah-lendir, dan banyak leukosit feses khas disentri basiler (Shigella), diterapi dengan siprofloksasin atau azitromisin.',
  },
  // 19
  {
    topic: 'Usus & Infeksi',
    v: 'Laki-laki 33 tahun mengeluh diare berlendir dan berdarah tidak terlalu sering namun berbau busuk tanpa demam tinggi sejak 1 minggu. Pemeriksaan feses segar menemukan mikroorganisme bergerak dengan pseudopodia dan mengandung sel darah merah di dalamnya. Terapi yang tepat adalah?',
    o: [
      'Metronidazol',
      'Loperamid',
      'Albendazol dosis tunggal',
      'Kotrimoksazol',
      'Siprofloksasin 2x500 mg',
    ],
    c: 0,
    e: 'Trofozoit dengan pseudopodia yang memakan eritrosit (hematophagous trophozoite) adalah Entamoeba histolytica penyebab amebiasis intestinal; diterapi dengan Metronidazol.',
  },
  // 20
  {
    topic: 'Usus & Infeksi',
    v: 'Perempuan 64 tahun dirawat di RS dan mendapat klindamisin intravena selama 10 hari untuk infeksi jaringan lunak. Kini mengalami diare cair berulang, demam, dan nyeri perut. Kolonoskopi menunjukkan plak kekuningan menempel di mukosa kolon. Apa diagnosis dan terapi utamanya?',
    o: [
      'Penyakit Crohn; infliximab',
      'Kolitis C. difficile; vankomisin oral',
      'Kolitis ulseratif; mesalamin',
      'Disentri basiler; tambah klindamisin',
      'Intoleransi laktosa; diet bebas susu',
    ],
    c: 1,
    e: 'Diare pasca antibiotik (klindamisin/sefalosporin/kuinolon) dengan pseudomembran disebabkan toksin Clostridioides difficile. Terapi lini pertama kini Vankomisin oral atau Fidaxomicin.',
  },
  // 21
  {
    topic: 'Inflammatory Bowel Disease',
    v: 'Perempuan 26 tahun mengeluh diare berdarah kronis selama 4 bulan, disertai nyeri perut kiri bawah dan tenesmus. Kolonoskopi menunjukkan peradangan mukosa kontinu mulai dari rektum ke proksimal dengan ulserasi dangkal dan pseudopolip. Apakah diagnosisnya?',
    o: [
      'Sindrom Iritasi Usus (IBS)',
      'Tuberkulosis usus',
      'Kolitis Ulseratif',
      'Divertikulitis',
      'Penyakit Crohn',
    ],
    c: 2,
    e: 'Inflamasi kontinu mulai dari rektum, terbatas pada mukosa/submukosa, dengan diare berdarah kronis dan gambaran radiologis lead-pipe khas untuk Kolitis Ulseratif.',
  },
  // 22
  {
    topic: 'Inflammatory Bowel Disease',
    v: 'Laki-laki 29 tahun mengeluh nyeri perut kanan bawah kronis, diare tidak berdarah, BB turun, sariawan mulut berulang, dan terdapat fistula perianal. Kolonoskopi menunjukkan lesi lompat-lompat (skip lesions) dengan gambaran mukosa cobblestone. Apa diagnosisnya?',
    o: [
      'Apendisitis kronis',
      'Kolitis ulseratif',
      'Penyakit Crohn',
      'Disentri amuba',
      'Karsinoma kolon',
    ],
    c: 2,
    e: 'Lesi segmental (skip lesions), keterlibatan transmural (fistula, striktur, abses), cobblestone mucosa, dan predileksi ileosekal khas untuk Penyakit Crohn.',
  },
  // 23
  {
    topic: 'Usus Fungsional',
    v: 'Perempuan 24 tahun mahasiswi mengeluh nyeri perut kram berulang minimal 1 hari/minggu selama 4 bulan terakhir yang membaik setelah BAB dan disertai perubahan konsistensi feses (kadang diare kadang sembelit). Tidak ada penurunan BB, darah feses (-), lab normal. Apa diagnosisnya?',
    o: [
      'Penyakit Celiac',
      'Penyakit Crohn',
      'Kolitis iskemik',
      'Disentri kronis',
      'Irritable bowel syndrome',
    ],
    c: 4,
    e: 'Nyeri perut berulang terkait defekasi dan perubahan frekuensi/bentuk tinja tanpa tanda bahaya sesuai kriteria Rome IV untuk Irritable Bowel Syndrome (IBS).',
  },
  // 24
  {
    topic: 'Infeksi Parasit GI',
    v: 'Seorang pendaki gunung mengeluh diare berlemak berbau sangat busuk (steatorea), kembung, dan sering bersendawa bau telur busuk setelah minum air sungai mentah. Pemeriksaan tinja menemukan trofozoit berbentuk buah pir berflagel dengan dua inti ("wajah tersenyum"). Apa penyebab dan terapinya?',
    o: [
      'Ascaris lumbricoides; albendazol',
      'Cryptosporidium; nitazoksanid',
      'Giardia lamblia; metronidazol',
      'Entamoeba histolytica; metronidazol',
      'Balantidium coli; tetrasiklin',
    ],
    c: 2,
    e: 'Diare berlemak pasca konsumsi air tidak matang dengan trofozoit binukleat berflagel (simetris seperti wajah) adalah Giardiasis (Giardia lamblia), diterapi dengan metronidazol.',
  },
  // 25
  {
    topic: 'Infeksi Parasit GI',
    v: 'Anak laki-laki 8 tahun sering bermain tanah tanpa alas kaki datang dengan keluhan lemas, pucat, dan prestasi belajar menurun. Hb 7,2 g/dL (mikrositik hipokrom). Pemeriksaan tinja menunjukkan telur berdinding tipis transparan berisi morula 4–8 sel. Apa penyebab dan obat pilihannya?',
    o: [
      'Trichuris trichiura; prazikuantel',
      'Enterobius vermicularis; mebendazol',
      'Ascaris lumbricoides; pirantel pamoat',
      'Taenia solium; niklosamid',
      'Cacing tambang; albendazol',
    ],
    c: 4,
    e: 'Anemia defisiensi besi pada anak dengan telur berdinding tipis segmen 4–8 blastomer khas infeksi cacing tambang; diterapi dengan Albendazol 400 mg dosis tunggal (+ suplementasi besi).',
  },
  // 26
  {
    topic: 'Infeksi Parasit GI',
    v: 'Anak perempuan 6 tahun mengeluh gatal hebat di sekitar anus terutama pada malam hari hingga sulit tidur. Pemeriksaan dengan selotip bening (Graham scotch tape) di perianal pagi hari menemukan telur asimetris menyerupai huruf D. Apa diagnosis dan terapinya?',
    o: [
      'Trikuriasis; prazikuantel',
      'Askariasis; piperazin',
      'Teniasis; albendazol 1 hari',
      'Enterobiasis; pirantel pamoat',
      'Strongiloidiasis; ivermektin',
    ],
    c: 3,
    e: 'Pruritus ani nokturnal dengan telur planokonveks (huruf D) pada Graham scotch tape swab khas Enterobius vermicularis (cacing kremi). Seluruh anggota keluarga disarankan diobati bersamaan.',
  },
  // 27
  {
    topic: 'Infeksi Parasit GI',
    v: 'Anak 5 tahun datang dengan keluhan prolaps rekti (rektum keluar saat mengejan) dan diare berlendir-darah kronis. Pemeriksaan tinja menemukan telur berbentuk tempayan (tong) dengan sumbat kutub di kedua ujungnya. Apa parasit penyebabnya?',
    o: [
      'Trichuris trichiura',
      'Taenia saginata',
      'Fasciolopsis buski',
      'Ascaris lumbricoides',
      'Ancylostoma duodenale',
    ],
    c: 0,
    e: 'Telur berbentuk barrel/tempayan dengan polar plugs di kedua ujung khas Trichuris trichiura yang beratnya dapat menyebabkan prolaps rekti pada anak.',
  },
  // 28
  {
    topic: 'Infeksi Parasit GI',
    v: 'Laki-laki 35 tahun sering makan daging babi setengah matang mengeluh nyeri perut dan keluar segmen putih pipih di feses. Pemeriksaan mikroskopis menemukan proglotid gravid dengan cabang uterus < 12 buah dan skoleks memiliki kait (rostellum). Komplikasi sistemik berat bila menelan telurnya adalah?',
    o: [
      'Prolaps rekti',
      'Sindrom Loeffler',
      'Karsinoma kandung kemih',
      'Anemia megaloblastik',
      'Sistiserkosis',
    ],
    c: 4,
    e: 'Taenia solium (cacing pita babi, cabang uterus 7–13, memiliki kait) dapat menyebabkan sistiserkosis/neurosistiserkosis bila manusia menelan telurnya.',
  },
  // 29
  {
    topic: 'Infeksi Sistemik GI',
    v: 'Laki-laki 21 tahun mengeluh demam naik bertahap terutama sore-malam hari sejak 7 hari lalu, disertai konstipasi, nyeri kepala, dan lidah kotor dengan tepi hiperemis serta tremor (typhoid tongue). Pemeriksaan kultur paling sensitif pada minggu pertama adalah?',
    o: [
      'Kultur darah',
      'Kultur sputum',
      'Kultur feses',
      'Kultur urin',
      'Tes Widal tunggal',
    ],
    c: 0,
    e: 'Pada demam tifoid minggu pertama (hari 1–7), bakteremia tertinggi sehingga kultur darah memiliki sensitivitas paling tinggi; kultur feses/urin lebih sensitif di minggu ke-2 hingga ke-3.',
  },
  // 30
  {
    topic: 'Hepatologi',
    v: 'Perempuan 31 tahun sedang hamil 28 minggu mengeluh mual, nyeri kepala, dan hasil lab menunjukkan SGOT 320 U/L, SGPT 350 U/L, trombosit 65.000/µL, LDH meningkat, dan TD 160/100 mmHg. Kondisi hepatobilier terkait kehamilan apakah yang paling mungkin?',
    o: [
      'Kolestasis intrahepatik kehamilan',
      'Kolesistitis tanpa komplikasi',
      'Hiperemesis gravidarum',
      'Hepatitis B kronis stabil',
      'Sindrom HELLP',
    ],
    c: 4,
    e: 'Preeklampsia dengan Hemolysis (LDH naik, schistocyte), Elevated Liver enzymes (SGOT/SGPT naik), dan Low Platelets (< 100.000) adalah Sindrom HELLP.',
  },
  // 31
  {
    topic: 'Hepatologi',
    v: 'Perempuan 32 tahun hamil 32 minggu mengeluh gatal hebat di seluruh tubuh terutama telapak tangan dan kaki pada malam hari tanpa ruam kulit primer. Pemeriksaan menunjukkan peningkatan kadar asam empedu serum dan sedikit peningkatan transaminase. Apa diagnosis dan terapinya?',
    o: [
      'Kolestasis kehamilan; UDCA',
      'Sindrom HELLP; MgSO4',
      'Acute Fatty Liver of Pregnancy; vitamin K saja',
      'Hepatitis A; ribavirin',
      'Dermatitis atopik; prednison',
    ],
    c: 0,
    e: 'Pruritus intens pada telapak tangan/kaki di trimester 3 tanpa lesi primer dengan kenaikan asam empedu khas Intrahepatic Cholestasis of Pregnancy (ICP); terapi utamanya UDCA dan pemantauan janin.',
  },
  // 32
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 29 tahun datang dengan sklera tampak agak kuning saat kelelahan dan stres ujian, namun tidak ada keluhan lain. Bilirubin total 2,6 mg/dL dengan dominasi bilirubin indirek (2,3 mg/dL), SGOT/SGPT normal, tidak ada tanda hemolisis (retikulosit dan Hb normal). Apa diagnosisnya?',
    o: [
      'Koledokolitiasis',
      'Atresia bilier',
      'Sindrom Dubin-Johnson',
      'Sindrom Gilbert',
      'Hepatitis fulminan',
    ],
    c: 3,
    e: 'Hiperbilirubinemia indirek ringan berfluktuasi saat puasa/stres dengan fungsi hati normal dan tanpa hemolisis khas Sindrom Gilbert (penurunan ringan aktivitas UGT1A1, jinak, tidak butuh terapi).',
  },
  // 33
  {
    topic: 'Hepatologi',
    v: 'Perempuan 45 tahun mengeluh gatal kulit kronis, kelelahan, dan xantelasma di kelopak mata. Hasil lab menunjukkan peningkatan tajam Alkali Fosfatase (ALP) dan GGT, bilirubin meningkat, serta antibodi antimitokondria (AMA) positif. Apa diagnosisnya?',
    o: [
      'Primary Biliary Cholangitis (PBC)',
      'Sindrom Rotor',
      'Primary Sclerosing Cholangitis (PSC)',
      'Abses hepar',
      'Hepatitis C kronis',
    ],
    c: 0,
    e: 'Wanita paruh baya dengan kolestasis kronis (ALP naik, pruritus, xantelasma) dan Anti-Mitochondrial Antibody (AMA) positif khas Primary Biliary Cholangitis (PBC).',
  },
  // 34
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 36 tahun penderita Kolitis Ulseratif mengeluh ikterus dan gatal progresif. Lab menunjukkan pola kolestasis (ALP sangat tinggi) dan p-ANCA positif. Pemeriksaan MRCP menunjukkan gambaran "beads-on-a-string" (striktur multifokal dan dilatasi saluran empedu). Apa diagnosisnya?',
    o: [
      'Kolesistitis akut',
      'Hepatitis A',
      'Primary sclerosing cholangitis',
      'Penyakit Gilbert',
      'Primary Biliary Cholangitis',
    ],
    c: 2,
    e: 'PSC sangat erat hubungannya dengan Kolitis Ulseratif, ditandai p-ANCA (+) dan gambaran "beading" saluran empedu intra/ekstrahepatik pada MRCP/ERCP.',
  },
  // 35
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 19 tahun datang dengan ikterus, gangguan gerak tangan (tremor dan distonia), penurunan prestasi sekolah, serta ditemukan cincin kecokelatan di tepi kornea mata pada pemeriksaan slit-lamp (Kayser-Fleischer ring). Kadar seruloplasmin serum rendah. Apakah diagnosisnya?',
    o: [
      'Hepatitis autoimun',
      'Sindrom Budd-Chiari',
      'Defisiensi alfa-1 antitripsin',
      'Hemokromatosis',
      'Penyakit Wilson',
    ],
    c: 4,
    e: 'Penumpukan tembaga di hati, otak (ganglia basalis), dan kornea (cincin Kayser-Fleischer) dengan seruloplasmin rendah khas Penyakit Wilson; terapinya kelator tembaga (D-penisilamin/trientin) dan zinc.',
  },
  // 36
  {
    topic: 'Saluran Cerna Bawah',
    v: 'Perempuan 70 tahun dengan riwayat hipertensi dan fibrilasi atrium datang dengan nyeri perut mendadak sangat hebat di sekitar umbilikus yang tidak sebanding dengan temuan pemeriksaan fisik abdomen (perut masih lunak, nyeri tekan minimal). Ditemukan asidosis laktat. Diagnosis paling mengancam nyawa adalah?',
    o: [
      'Iskemia mesenterika akut',
      'Gastritis akut',
      'Konstipasi fungsional',
      'IBS tipe diare',
      'Kolelitiasis simtomatik',
    ],
    c: 0,
    e: '"Pain out of proportion to physical exam" pada pasien fibrilasi atrium/aterosklerosis disertai asidosis metabolik/laktat merupakan tanda klasik iskemia mesenterika akut.',
  },
  // 37
  {
    topic: 'Saluran Cerna Bawah',
    v: 'Laki-laki 65 tahun mengeluh nyeri perut kiri bawah sejak 3 hari lalu disertai demam 38,2°C dan perubahan pola BAB. Terdapat nyeri tekan lokal pada kuadran kiri bawah abdomen dan leukositosis 14.500/µL. Diagnosis yang paling sesuai adalah?',
    o: [
      'Divertikulitis sigmoid',
      'Intususepsi',
      'Ulkus duodenum',
      'Apendisitis akut',
      'Kolesistitis akut',
    ],
    c: 0,
    e: '"Apendisitis sisi kiri" pada pasien usia lanjut dengan demam, leukositosis, dan nyeri kuadran kiri bawah khas untuk divertikulitis sigmoid akut.',
  },
  // 38
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 42 tahun pecandu alkohol berat datang dengan demam, ikterus, hepatomegali nyeri tekan, SGOT 210 U/L, SGPT 90 U/L (rasio SGOT:SGPT > 2), dan leukositosis. Apakah diagnosis yang paling tepat?',
    o: [
      'Hepatitis B akut',
      'Hepatitis alkoholik',
      'Abses amuba',
      'Kolesistitis kronis',
      'Hepatitis A akut',
    ],
    c: 1,
    e: 'Rasio AST/ALT (SGOT/SGPT) > 2:1 (dengan kadar biasanya < 300 U/L) pada peminum alkohol berat disertai demam dan ikterus khas hepatitis alkoholik.',
  },
  // 39
  {
    topic: 'Saluran Cerna Atas',
    v: 'Perempuan 32 tahun mengeluh nyeri ulu hati berulang dan cepat kenyang setiap makan sejak 3 bulan lalu. Pemeriksaan endoskopi, USG abdomen, dan H. pylori semuanya normal. Pasien tidak mengonsumsi NSAID. Apa diagnosis dan terapi yang tepat?',
    o: [
      'Kanker lambung dini; gastrektomi',
      'Ulkus peptikum; antibiotik',
      'Akalasia; dilatasi balon',
      'Dispepsia fungsional; PPI',
      'Pankreatitis kronis; insulin',
    ],
    c: 3,
    e: 'Keluhan dispepsia ≥ 3 bulan tanpa kelainan struktural pada endoskopi/penunjang disebut dispepsia fungsional (kriteria Rome IV).',
  },
  // 40
  {
    topic: 'Saluran Cerna Atas',
    v: 'Laki-laki 39 tahun dengan riwayat muntah-muntah hebat berulang setelah mabuk alkohol kemudian mengalami muntah darah merah segar dalam jumlah sedikit tanpa sirosis. Endoskopi menunjukkan robekan mukosa longitudinal di taut esofagogastrik. Apa diagnosisnya?',
    o: [
      'Ruptur varises esofagus',
      'Ulkus Curling',
      'Sindrom Mallory-Weiss',
      'Sindrom Boerhaave',
      'Esofagitis korosif',
    ],
    c: 2,
    e: 'Robekan mukosa superfisial di esophagogastric junction akibat muntah hebat berulang adalah Sindrom Mallory-Weiss (berbeda dengan Boerhaave yang berupa ruptur esofagus transmural).',
  },
  // 41
  {
    topic: 'Hepatologi',
    v: 'Perempuan 28 tahun pengguna pil KB kombinasi datang dengan nyeri perut kanan atas mendadak, pembesaran hepar, dan asites yang berkembang cepat. USG Doppler menunjukkan trombosis pada vena hepatika. Apakah diagnosisnya?',
    o: [
      'Steatohepatitis',
      'Sindrom Budd-Chiari',
      'Kolangitis sklerosing',
      'Hemokromatosis',
      'Penyakit Caroli',
    ],
    c: 1,
    e: 'Trias nyeri perut, hepatomegali, dan asites akibat obstruksi aliran keluar vena hepatika (terkait keadaan hiperkoagulabel seperti pil KB atau polisitemia vera) adalah Sindrom Budd-Chiari.',
  },
  // 42
  {
    topic: 'Saluran Cerna Bawah',
    v: 'Anak perempuan 10 tahun datang dengan diare kronis, perut kembung, gagal tumbuh, dan anemia defisiensi besi setelah mulai sering mengonsumsi produk gandum/roti. Biopsi duodenum menunjukkan atrofi vili dan hiperplasia kripta. Antibodi spesifik untuk skrining adalah?',
    o: [
      'Anti-GAD65',
      'ASCA',
      'Anti-dsDNA SLE',
      'AMA',
      'Anti-tTG IgA',
    ],
    c: 4,
    e: 'Penyakit Celiac (enteropati sensitif gluten) ditandai atrofi vili usus halus dan didiagnosis dengan antibodi anti-tTG IgA serta membaik dengan diet bebas gluten.',
  },
  // 43
  {
    topic: 'Pankreas & Bilier',
    v: 'Perempuan 46 tahun memiliki riwayat batu empedu sering mengeluh nyeri kolik bilier singkat 30 menit setelah makan makanan berlemak, lalu hilang sendiri. Tidak ada demam maupun ikterus, Murphy sign negatif. USG menunjukkan batu multipel di kantong empedu dengan dinding kantong tipis. Diagnosisnya adalah?',
    o: [
      'Koledokolitiasis obstruktif',
      'Kolesistitis akut',
      'Kolangitis akut',
      'Kolelitiasis simtomatik',
      'Pankreatitis nekrotikans',
    ],
    c: 3,
    e: 'Batu di vesika felea dengan nyeri kolik pascaprandial singkat tanpa demam, tanpa leukositosis, dan dinding vesika felea normal adalah kolelitiasis simtomatik.',
  },
  // 44
  {
    topic: 'Pankreas & Bilier',
    v: 'Laki-laki 50 tahun mengeluh nyeri perut kanan atas hilang timbul disertai mata dan kulit kuning sejak 4 hari, urin seperti teh, tanpa demam tinggi. USG menunjukkan batu di duktus koledokus (CBD) dengan dilatasi saluran empedu. Tindakan definitif pilihan untuk mengeluarkan batu tersebut adalah?',
    o: [
      'Parasentesis abdomen',
      'ERCP dengan sfingterotomi',
      'Appendektomi',
      'Pemberian laktulosa',
      'Gastroskopi diagnostik saja',
    ],
    c: 1,
    e: 'Batu pada duktus koledokus (koledokolitiasis) ditatalaksana secara endoskopik menggunakan ERCP dan sfingterotomi untuk ekstraksi batu.',
  },
  // 45
  {
    topic: 'Hepatologi',
    v: 'Perempuan 25 tahun baru tertusuk jarum bekas pasien dengan status HBsAg (+) dan HBeAg (+). Mahasiswa tersebut belum pernah divaksinasi Hepatitis B. Tindakan profilaksis pasca-pajanan yang paling tepat segera diberikan adalah?',
    o: [
      'Observasi selama 6 bulan',
      'HBIG dan seri vaksin Hepatitis B',
      'Berikan Tenofovir selama 1 minggu saja',
      'Cuci tangan tanpa tindakan medis',
      'Berikan vaksinasi Hepatitis A',
    ],
    c: 1,
    e: 'Individu belum tervaksinasi yang terpajan sumber HBsAg (+) wajib mendapat profilaksis pasca-pajanan kombinasi HBIG dan dosis pertama vaksin Hepatitis B sesegera mungkin (< 24–72 jam).',
  },
  // 46
  {
    topic: 'Saluran Cerna Atas',
    v: 'Seorang remaja menelan cairan pembersih lantai (basa kuat) 2 jam lalu, datang dengan nyeri menelan hebat dan air liur menetes. Tindakan awal manakah yang TIDAK BOLEH dilakukan?',
    o: [
      'Evaluasi jalan napas untuk edema laring',
      'Puasakan pasien dan pasang infus IV',
      'Pemberian analgetik IV',
      'Bilas lambung atau memicu muntah serta pemberian arang aktif',
      'Endoskopi evaluasi derajat cedera dalam 12–24 jam bila stabil',
    ],
    c: 3,
    e: 'Pada ingesti zat korosif (asam/basa kuat), memicu muntah, bilas lambung, maupun arang aktif dikontraindikasikan karena menyebabkan cedera mukosa esofagus berulang dan risiko perforasi.',
  },
  // 47
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 60 tahun penderita sirosis hepatis dengan asites masif sudah mendapat diet rendah garam. Kombinasi diuretik standar lini pertama untuk mengatasi asites sirotik dengan rasio yang menjaga kadar kalium tetap seimbang adalah?',
    o: [
      'Furosemid tunggal dosis tinggi',
      'Spironolakton 100 mg + Furosemid 40 mg',
      'Hidroklorotiazid tunggal',
      'Manitol IV tiap hari',
      'Asetazolamid',
    ],
    c: 1,
    e: 'Rasio standar diuretik pada asites sirosis adalah Spironolakton : Furosemid = 100 mg : 40 mg untuk melawan hiperaldosteronisme sekunder sekaligus mencegah gangguan kalium.',
  },
  // 48
  {
    topic: 'Saluran Cerna Bawah',
    v: 'Laki-laki 28 tahun datang dengan keluhan demam 8 hari, nyeri perut kanan bawah, diare sesekali, dan ditemukan banyak pembesaran KGB mesenterika. Biopsi ileum menunjukkan granuloma kaseosa dan pewarnaan BTA positif. Apa diagnosisnya?',
    o: [
      'Tuberkulosis usus',
      'Apendisitis kronis',
      'Amebiasis',
      'Limfoma usus',
      'Penyakit Crohn',
    ],
    c: 0,
    e: 'Granuloma kaseosa di daerah ileosekal dengan BTA positif memastikan diagnosis TB intestinal (diobati dengan OAT 6–9 bulan).',
  },
  // 49
  {
    topic: 'Hepatologi',
    v: 'Laki-laki 48 tahun hasil laboratoriumnya menunjukkan Anti-HCV (+) dan HCV RNA positif. Pemeriksaan fungsi hati menunjukkan fibrosis F2. Terapi definitif modern yang memberikan angka kesembuhan (SVR) > 95% adalah?',
    o: [
      'Kortikosteroid dosis tinggi',
      'Lamivudin tunggal',
      'Entecavir seumur hidup',
      'Asiklovir 5x800 mg',
      'Direct-acting antivirals (DAA)',
    ],
    c: 4,
    e: 'Infeksi Hepatitis C kronis dengan HCV RNA (+) kini diobati secara kuratif menggunakan rejimen Direct-Acting Antivirals (DAA) seperti Sofosbuvir/Velpatasvir atau Sofosbuvir/Daclatasvir.',
  },
  // 50
  {
    topic: 'Saluran Cerna Atas',
    v: 'Perempuan 35 tahun hamil 10 minggu mengeluh mual muntah hebat > 10 kali/hari hingga tidak bisa makan dan minum, BB turun > 5%, mata cekung, dan keton urin (+3). Diagnosis dan vitamin wajib ditambahkan pada infusnya untuk mencegah ensefalopati Wernicke adalah?',
    o: [
      'Gastritis akut; Vitamin K',
      'GERD; Vitamin D',
      'Pankreatitis; Vitamin E',
      'Hiperemesis; tiamin IV',
      'Emesis gravidarum; Vitamin C',
    ],
    c: 3,
    e: 'Hiperemesis gravidarum dengan dehidrasi dan ketonuria memerlukan rehidrasi IV, antiemetik, serta suplementasi Tiamin (Vit B1) sebelum pemberian dekstrosa untuk mencegah Ensefalopati Wernicke.',
  },
];

export const GEH_QUESTIONS: Question[] = GEH_CASES.map((item, idx) => ({
  id: `geh-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
