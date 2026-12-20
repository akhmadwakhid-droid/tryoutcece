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
    topic: 'GERD',
    v: 'Laki-laki 36 tahun bertubuh obesitas datang dengan keluhan rasa terbakar di dada menjalar ke tenggorokan (heartburn) dan cairan asam naik ke mulut (regurgitasi) terutama setelah makan porsi besar atau langsung berbaring, sejak 3 bulan terakhir tanpa penurunan BB maupun sulit menelan. Pengobatan awal lini pertama pilihan adalah?',
    o: [
      'Antibiotik tripel H. pylori langsung',
      'Modifikasi gaya hidup dan PPI',
      'Operasi fundoplikasi Nissen segera',
      'Steroid oral',
      'Endoskopi cito tanpa obat',
    ],
    c: 1,
    e: 'Gejala klasik GERD (heartburn dan regurgitasi) tanpa tanda bahaya (alarm symptoms) pada usia muda diterapi empiris dengan PPI dosis standar sekali sehari selama 4–8 minggu plus modifikasi gaya hidup (tinggikan kepala tempat tidur, hindari makan 2–3 jam sebelum tidur).',
  },
  // 2
  {
    topic: 'GERD & Tanda Bahaya',
    v: 'Laki-laki 58 tahun perokok datang dengan keluhan heartburn lama yang sejak 2 bulan terakhir disertai sulit menelan makanan padat secara progresif (disfagia), muntah berulang, anemia defisiensi besi (Hb 9,2 g/dL), dan penurunan berat badan 7 kg. Tindakan selanjutnya yang wajib segera dilakukan adalah?',
    o: [
      'EGD segera karena ada alarm symptoms',
      'Lanjutkan PPI saja selama 6 bulan tanpa pemeriksaan lain',
      'Pemberian antasida cair saja',
      'Tes napas urea saja',
      'Foto polos abdomen',
    ],
    c: 0,
    e: 'Adanya tanda bahaya (disfagia progresif, odinofagia, anemia/perdarahan GI, penurunan BB tak jelas, muntah persisten, atau awitan usia > 50–55 tahun) merupakan indikasi mutlak endoskopi atas (EGD) segera untuk menyingkirkan keganasan esofagus/gaster.',
  },
  // 3
  {
    topic: 'GERD & Komplikasi',
    v: 'Laki-laki 53 tahun dengan riwayat GERD kronis 12 tahun menjalani endoskopi dan biopsi esofagus distal. Hasil histopatologi menunjukkan epitel skuamosa berlapis normal esofagus distal telah digantikan oleh epitel kolumnar tipe intestinal dengan sel goblet (metaplasia intestinal). Kondisi prakanker esofagus ini adalah?',
    o: [
      'Akalasia',
      'Esofagus Barrett',
      'Striktur korosif',
      'Varises esofagus',
      'Esofagitis eosinofilik',
    ],
    c: 1,
    e: 'Metaplasia epitel skuamosa menjadi epitel kolumnar khusus (dengan sel goblet) akibat refluks asam kronis adalah Esofagus Barrett, yang meningkatkan risiko adenokarsinoma esofagus distal sehingga butuh terapi PPI dan surveilans endoskopi.',
  },
  // 4
  {
    topic: 'Dispepsia & Alarm',
    v: 'Perempuan 26 tahun mengeluh nyeri ulu hati, cepat kenyang setelah makan sedikit, dan kembung sejak 4 bulan (dispepsia), tanpa muntah darah, tanpa disfagia, tanpa anemia, dan tanpa penurunan BB. Dalam algoritma tata laksana dispepsia belum diinvestigasi pada usia muda tanpa alarm symptoms di daerah prevalensi H. pylori sedang-tinggi, strategi yang dianjurkan selain terapi PPI adalah?',
    o: [
      'Strategi "Test and Treat" non-invasif H. pylori atau terapi empiris PPI',
      'Kolektomi',
      'Steroid dosis tinggi',
      'Langsung CT scan abdomen dan endoskopi pada setiap pasien usia 20 tahun',
      'Laparoskopi diagnostik',
    ],
    c: 0,
    e: 'Pada pasien dispepsia usia < 50–55 tahun tanpa gejala bahaya (alarm symptoms), dilakukan terapi empiris PPI dan/atau uji non-invasif H. pylori (UBT atau antigen tinja; serologi tidak dianjurkan untuk memantau eradikasi).',
  },
  // 5
  {
    topic: 'Infeksi H. pylori',
    v: 'Seorang pasien ulkus duodenum terbukti positif terinfeksi Helicobacter pylori melalui pemeriksaan Urea Breath Test (UBT). Apabila pasien tidak memiliki alergi penisilin dan berada di area dengan resistensi klaritromisin rendah (< 15%), rejimen terapi eradikasi tripel standar selama 14 hari adalah?',
    o: [
      'Antasida + Doksisiklin 7 hari',
      'Ranitidin + Siprofloksasin 5 hari',
      'Sukralfat saja',
      'Omeprazol + Metronidazol tunggal selama 3 hari',
      'PPI + klaritromisin + amoksisilin 14 hari',
    ],
    c: 4,
    e: 'Terapi tripel klasik terdiri atas PPI + Klaritromisin + Amoksisilin (atau Metronidazol jika alergi penisilin) selama 14 hari; di daerah resistensi klaritromisin tinggi digunakan terapi kuadrupel berbasis bismuth (PPI + Bismuth + Tetrasiklin + Metronidazol).',
  },
  // 6
  {
    topic: 'Infeksi H. pylori',
    v: 'Pasien yang telah menyelesaikan terapi eradikasi H. pylori selama 14 hari datang kembali untuk tes konfirmasi kesembuhan menggunakan Urea Breath Test (UBT) atau tes antigen tinja. Agar tidak terjadi hasil negatif palsu, obat apakah yang harus dihentikan minimal 2 minggu dan 4 minggu sebelum tes UBT dilakukan?',
    o: [
      'Tidak ada obat yang memengaruhi UBT',
      'Parasetamol harus dihentikan 1 tahun',
      'Vitamin C dihentikan 2 minggu',
      'Amlodipin harus dihentikan 1 bulan',
      'PPI dan Antibiotik/Bismuth',
    ],
    c: 4,
    e: 'PPI menekan kepadatan bakteri dan aktivitas urease H. pylori sementara antibiotik/bismuth menekan pertumbuhan bakteri, sehingga menyebabkan hasil UBT maupun antigen feses negatif palsu bila belum dihentikan 2 minggu (PPI) dan 4 minggu (antibiotik/bismuth).',
  },
  // 7
  {
    topic: 'Ulkus Peptikum',
    v: 'Laki-laki 45 tahun mengeluh nyeri ulu hati perih seperti terbakar yang muncul 2–3 jam setelah makan dan sering membangunkannya dari tidur pukul 01.00–02.00 dini hari, lalu nyeri membaik segera setelah pasien makan roti atau minum susu/antasida. Lokasi dan pola karakteristik ulkus ini mengarah kuat pada?',
    o: [
      'Pankreatitis akut',
      'Ulkus duodenum',
      'Ulkus gaster',
      'Kolesistitis akut',
      'Karsinoma gaster',
    ],
    c: 1,
    e: 'Nyeri ulkus duodenum muncul 2–5 jam pasca makan dan malam hari (saat lambung kosong dan asam tak terbuffer) dan membaik saat makan; sebaliknya ulkus gaster sering memburuk segera saat/setelah makan.',
  },
  // 8
  {
    topic: 'Ulkus Peptikum',
    v: 'Perempuan 62 tahun penderita osteoartritis lutut rutin mengonsumsi natrium diklofenak setiap hari selama 6 bulan, kini mengalami nyeri ulu hati hebat dan BAB hitam lembek berbau busuk (melena) dengan Hb 7,8 g/dL. Mekanisme utama NSAID non-selektif memicu ulkus lambung adalah?',
    o: [
      'Membunuh H. pylori',
      'Merangsang sel parietal memproduksi insulin',
      'Meningkatkan motilitas esofagus',
      'Menghambat COX-1 menurunkan prostaglandin',
      'Meningkatkan sekresi bikarbonat lambung berlebih',
    ],
    c: 3,
    e: 'NSAID menghambat COX-1 yang esensial memproduksi prostaglandin protektif (PGE2/PGI2) di mukosa gaster; selain stop NSAID, pasien wajib mendapat PPI IV/oral untuk penyembuhan ulkus dan pencegahan perdarahan ulang.',
  },
  // 9
  {
    topic: 'Esofagus: Esofagitis',
    v: 'Laki-laki 30 tahun dengan riwayat HIV tidak berobat (CD4 45 sel/µL) datang dengan keluhan nyeri sangat hebat saat menelan (odinofagia) sejak 1 minggu dan tampak bercak putih seperti susu menempel di mukosa mulut dan faring (oral thrush). Penyebab tersering esofagitis infeksius dan terapi empiris awalnya adalah?',
    o: [
      'Giardia lamblia; metronidazol',
      'Aspergillus; vorikonazol',
      'Candida albicans; flukonazol 14–21 hari',
      'Helicobacter pylori; amoksisilin',
      'Staphylococcus aureus; vankomisin',
    ],
    c: 2,
    e: 'Odinofagia pada pasien imunokompromais dengan kandidiasis orofaringeal paling sering disebabkan esofagitis Candida; terapi empiris awal yang efektif adalah flukonazol sistemik (bila tak membaik dalam beberapa hari, endoskopi untuk biopsi CMV/HSV).',
  },
  // 10
  {
    topic: 'Esofagus: Esofagitis',
    v: 'Seorang anak perempuan 4 tahun tidak sengaja menelan cairan pembersih saluran air bersifat basa kuat (soda kaustik/NaOH) 1 jam lalu. Tampak luka bakar di bibir, air liur menetes terus, dan nyeri menelan. Tindakan yang DILARANG dilakukan di IGD pada kasus ingesti korosif adalah?',
    o: [
      'Memasang infus cairan pemeliharaan',
      'Menjaga pasien tetap puasa (NPO)',
      'Bilas lambung, NGT buta, atau netralisir asam',
      'Konsultasi endoskopi dini (dalam 12–24 jam)',
      'Menilai patensi jalan napas',
    ],
    c: 2,
    e: 'Pada ingesti zat korosif (asam/basa kuat), merangsang muntah atau bilas lambung memaparkan kembali esofagus ke zat korosif dan NGT buta berisiko perforasi; reaksi netralisasi asam-basa menghasilkan panas eksotermik yang memperparah luka.',
  },
  // 11
  {
    topic: 'Esofagus: Esofagitis Eosinofilik',
    v: 'Laki-laki 26 tahun dengan riwayat asma dan rinitis alergi datang dengan keluhan beberapa kali mengalami makanan padat tersangkut di kerongkongan (food impaction) dan disfagia intermiten sejak 1 tahun, tidak membaik dengan PPI. Endoskopi menunjukkan gambaran cincin konsentris seperti trakea ("trachealization / ringed esophagus") dan biopsi memperlihatkan > 15 eosinofil/LPB. Diagnosis dan terapinya?',
    o: [
      'Varises esofagus; propranolol',
      'Karsinoma esofagus; kemoterapi',
      'Divertikulum Zenker',
      'Akalasia; dilatasi balon saja',
      'Esofagitis eosinofilik; steroid telan',
    ],
    c: 4,
    e: 'Pria muda atopik dengan disfagia makanan padat / food impaction berulang, gambaran cincin esofagus, dan ≥ 15 eosinofil/HPF pada biopsi adalah Esofagitis Eosinofilik.',
  },
  // 12
  {
    topic: 'Esofagus: Mallory-Weiss',
    v: 'Laki-laki 31 tahun setelah pesta minum alkohol mengalami muntah-muntah hebat berulang berisi makanan, dan pada muntahan ke-5 mulai keluar darah merah segar bercampur sedikit bekuan darah. TTV stabil (TD 120/80 mmHg, nadi 88x/menit), tanpa nyeri dada hebat maupun emfisema subkutis. Endoskopi menunjukkan robekan mukosa longitudinal di taut gastroesofageal. Diagnosisnya?',
    o: [
      'Sindrom Boerhaave',
      'Karsinoma lambung',
      'Robekan Mallory-Weiss',
      'Varises esofagus pecah',
      'Akalasia',
    ],
    c: 2,
    e: 'Robekan mukosa superfisial gastroesofageal akibat muntah/retching hebat menimbulkan hematemesis setelah muntah non-darah berulang (Mallory-Weiss tear); umumnya sembuh spontan dengan suportif/PPI dan jarang memerlukan klip endoskopik.',
  },
  // 13
  {
    topic: 'Esofagus: Divertikulum Zenker',
    v: 'Laki-laki 70 tahun datang dengan keluhan disfagia di leher atas, bau mulut sangat busuk (halitosis berat), suara berdeguk di leher saat menelan, dan sering memuntahkan kembali (regurgitasi) sisa makanan utuh yang dimakan 1–2 hari sebelumnya terutama saat berbaring. Pemeriksaan barium esofagogram menunjukkan kantong penonjolan posterior di atas otot krikofaringeus (segitiga Killian). Diagnosisnya?',
    o: [
      'Divertikulum Zenker',
      'Hernia hiatal',
      'Schatzki ring',
      'Akalasia',
      'Varises esofagus',
    ],
    c: 0,
    e: 'Divertikulum Zenker adalah pseudodivertikulum palsu pada segitiga Killian di hipofaring posterior; ditandai disfagia orofaringeal, halitosis, dan regurgitasi makanan tak tercerna (hindari endoskopi buta karena risiko perforasi kantong).',
  },
  // 14
  {
    topic: 'Gaster: Gastritis Autoimun',
    v: 'Perempuan 58 tahun penderita tiroiditis Hashimoto datang dengan anemia makrositik (Hb 8,6 g/dL, MCV 112 fL) dan kesemutan ekstremitas bawah. Endoskopi menunjukkan atrofi mukosa korpus dan fundus lambung yang hebat (antrum relatif normal), antibodi anti-sel parietal dan anti-faktor intrinsik positif, serta kadar gastrin serum sangat tinggi. Risiko keganasan lambung yang meningkat pada kondisi ini adalah?',
    o: [
      'Kanker kolon saja',
      'Hanya polip hiperplastik jinak',
      'Adenokarsinoma dan karsinoid gaster',
      'Hepatoma',
      'Karsinoma tiroid',
    ],
    c: 2,
    e: 'Gastritis atrofik autoimun menyerang sel parietal korpus/fundus sehingga menurunkan asam lambung (aklorhidria -> hipergastrinemia -> hiperplasia sel ECL -> tumor karsinoid) serta defisiensi faktor intrinsik (anemia pernisiosa B12) dan risiko adenokarsinoma gaster.',
  },
  // 15
  {
    topic: 'Gaster: Karsinoma Gaster',
    v: 'Laki-laki 64 tahun datang dengan cepat kenyang, anoreksia, penurunan berat badan 12 kg dalam 3 bulan, dan melena. Pada pemeriksaan fisik ditemukan nodul keras di KGB supraklavikula kiri (Virchow node) dan nodul keras di sekitar umbilikus (Sister Mary Joseph nodule). Lokasi tumor primer yang paling mungkin adalah?',
    o: [
      'Apendiks normal',
      'Karsinoma gaster',
      'Esofagus proksimal',
      'Duodenum jinak',
      'Karsinoma nasofaring',
    ],
    c: 1,
    e: 'Nodul Virchow (KGB supraklavikula kiri / Troisier sign) dan Sister Mary Joseph nodule (metastasis periumbilikal) merupakan tanda klasik penyebaran lanjut keganasan lambung atau intraabdomen.',
  },
  // 16
  {
    topic: 'Gaster: Karsinoma Gaster',
    v: 'Pada pasien kanker lambung lain, endoskopi tidak menunjukkan massa eksofitik, melainkan dinding lambung menebal kaku menyeluruh seperti botol kulit ("linitis plastica" / leather bottle stomach) dengan gambaran histologi sel-sel ganas berisi musin yang mendorong inti ke tepi ("signet-ring cells"). Tipe histologis kanker lambung menurut klasifikasi Lauren ini adalah?',
    o: [
      'Tipe difus',
      'Adenoma vilosum',
      'Tipe intestinal',
      'GIST (Gastrointestinal Stromal Tumor)',
      'Limfoma MALT',
    ],
    c: 0,
    e: 'Adenokarsinoma gaster tipe difus Lauren ditandai sel signet-ring yang menyusup luas ke dinding lambung membentuk linitis plastica dengan prognosis lebih buruk dibanding tipe intestinal.',
  },
  // 17
  {
    topic: 'Gaster: MALT Lymphoma',
    v: 'Laki-laki 52 tahun dengan dispepsia kronis menjalani biopsi endoskopi lambung yang menunjukkan infiltrasi limfosit B zona marginal dengan lesi limfoepitelial (MALT lymphoma derajat rendah lambung), dan terbukti positif terinfeksi Helicobacter pylori tanpa penyebaran jauh. Terapi awal paling tepat dan sering menyembuhkan tumor stadium awal ini adalah?',
    o: [
      'Gastrektomi total segera',
      'Pemberian steroid saja',
      'Kemoterapi agresif 12 siklus langsung',
      'Terapi eradikasi H. pylori',
      'Radioterapi seluruh tubuh',
    ],
    c: 3,
    e: 'Limfoma MALT gaster derajat rendah sangat dipicu stimulasi antigenik kronis H. pylori; pada stadium awal (terbatas mukosa/submukosa), terapi eradikasi H. pylori saja menghasilkan remisi pada ~70–80% kasus.',
  },
  // 18
  {
    topic: 'Gaster: GIST',
    v: 'Perempuan 56 tahun mengeluh perdarahan saluran cerna atas ringan dan cepat kenyang. Endoskopi menunjukkan massa submukosa berbatas tegas dengan ulkus kecil di puncaknya ("ulcerated submucosal mass") di fundus lambung sementara mukosa sekitarnya normal. Biopsi menunjukkan sel spindel positif kuat terhadap penanda CD117 (c-KIT). Diagnosis dan terapi targetnya bila metastatik/resekta sulit adalah?',
    o: [
      'Lipoma lambung; observasi',
      'Limfoma lambung; rituximab',
      'Adenokarsinoma gaster; trastuzumab',
      'Polip fundus; PPI saja',
      'GIST; reseksi bedah dan Imatinib',
    ],
    c: 4,
    e: 'GIST berasal dari sel interstitial Cajal, positif CD117 (c-KIT) dan DOG1, serta sangat responsif terhadap penghambat tirosin kinase Imatinib.',
  },
  // 19
  {
    topic: 'Esofagus & Gaster',
    v: 'Laki-laki 48 tahun mengonsumsi aspirin dosis rendah harian untuk pencegahan sekunder pasca infark miokard, dan kini harus mengonsumsi clopidogrel pula (DAPT). Untuk mencegah perdarahan ulkus saluran cerna atas selama terapi antiplatelet ganda, PPI manakah yang paling disarankan dihindari karena berpotensi menghambat aktivasi clopidogrel lewat CYP2C19?',
    o: [
      'Sukralfat gel',
      'Antasida cair',
      'Omeprazol 40 mg',
      'Famotidin 40 mg',
      'Pantoprazol atau rabeprazol',
    ],
    c: 4,
    e: 'Clopidogrel adalah prodrug yang diaktifkan oleh CYP2C19. Omeprazol dan esomeprazol paling kuat menghambat CYP2C19 sehingga pantoprazol atau rabeprazol lebih aman dikombinasikan dengan clopidogrel.',
  },
  // 20
  {
    topic: 'Esofagus: Obat',
    v: 'Perempuan 24 tahun datang dengan nyeri dada tajam mendadak tepat di belakang tulang dada setiap kali menelan (odinofagia hebat) sejak 2 hari setelah mulai minum kapsul doksisiklin untuk jerawat sebelum tidur dengan hanya sedikit air. Endoskopi menunjukkan ulkus diskret berbatas tegas di sepertiga tengah esofagus (setinggi arkus aorta). Diagnosisnya?',
    o: [
      'Pill-induced esophagitis',
      'Kanker esofagus',
      'GERD berat',
      'Akalasia',
      'Angina pektoris',
    ],
    c: 0,
    e: 'Obat seperti doksisiklin, tetrasiklin, bifosfonat (alendronat), KCl, dan NSAID yang ditelan sebelum tidur dengan sedikit air dapat menempel di penyempitan anatomis esofagus tengah dan menyebabkan luka bakar kimia lokal (pill esophagitis).',
  },
  // 21
  {
    topic: 'Esofagus: Hernia Hiatal',
    v: 'Laki-laki 60 tahun obesitas dengan gejala GERD kronis menjalani pemeriksaan barium enema/upper GI dan ditemukan sambungan gastroesofageal (GEJ) beserta sebagian kardia lambung bergeser naik ke atas diafragma masuk ke rongga toraks. Tipe hernia hiatal tersering (> 90%) ini adalah?',
    o: [
      'Hernia insisional',
      'Hernia hiatal tipe I',
      'Hernia Bochdalek',
      'Hernia hiatal tipe II',
      'Hernia Morgagni',
    ],
    c: 1,
    e: 'Sliding hiatal hernia (tipe I) mencakup > 90% hernia hiatal di mana GEJ bergeser naik ke mediastinum posterior sehingga melemahkan mekanisme antirefluks LES.',
  },
  // 22
  {
    topic: 'Esofagus: Striktur & Web',
    v: 'Perempuan 49 tahun datang dengan keluhan sulit menelan makanan padat terutama daging/nasi, kelelahan kronis, kuku sendok (koilonikia), dan sudut bibir pecah-pecah (keilitis angularis). Lab: Hb 7,9 g/dL, MCV 66 fL, ferritin sangat rendah. Barium swallow memperlihatkan selaput tipis (esophageal web) di esofagus servikal atas. Trias sindrom ini adalah?',
    o: [
      'Sindrom Peutz-Jeghers',
      'Sindrom Zollinger-Ellison',
      'Sindrom Boerhaave',
      'Sindrom Mallory-Weiss',
      'Sindrom Plummer-Vinson',
    ],
    c: 4,
    e: 'Trias Sindrom Plummer-Vinson (anemia defisiensi besi + disfagia akibat esophageal web servikal + glositis/koilonikia) meningkatkan risiko karsinoma sel skuamosa esofagus atas.',
  },
  // 23
  {
    topic: 'Esofagus: Schatzki Ring',
    v: 'Laki-laki 48 tahun mengeluh episode tersedak/makanan tersangkut secara intermiten setiap beberapa bulan khusus saat makan daging steak yang kurang dikunyah ("steakhouse syndrome"), tanpa keluhan sulit menelan cairan dan tanpa penurunan BB. Barium esofagogram menunjukkan penyempitan cincin mukosa simetris tepat di taut skuamokolumnar esofagus distal. Kelainan ini disebut?',
    o: [
      'Divertikulum Zenker',
      'Varises esofagus',
      'Esofagitis korosif',
      'Schatzki ring',
      'Akalasia',
    ],
    c: 3,
    e: 'Schatzki ring adalah cincin mukosa di taut gastroesofageal yang menyebabkan disfagia intermiten terhadap makanan padat besar (steakhouse syndrome); ditangani dengan dilatasi endoskopik dan terapi refluks.',
  },
  // 24
  {
    topic: 'Gaster: Dispepsia Fungsional',
    v: 'Perempuan 29 tahun mengeluh nyeri ulu hati dan cepat kenyang sejak 8 bulan terakhir (memenuhi kriteria Roma IV untuk dispepsia). Hasil endoskopi lambung benar-benar normal, H. pylori negatif, USG hepatobilier normal, dan lab darah normal. Diagnosisnya?',
    o: [
      'Ulkus gaster tersembunyi',
      'Gastritis erosif berat',
      'Kanker pankreas',
      'Kolesistitis kronis',
      'Dispepsia fungsional',
    ],
    c: 4,
    e: 'Gejala dispepsia (cepat kenyang, penuh pasca makan, nyeri/terbakar epigastrium) yang berlangsung ≥ 3 bulan (awitan ≥ 6 bulan) tanpa kelainan struktural pada endoskopi didiagnosis sebagai dispepsia fungsional.',
  },
  // 25
  {
    topic: 'Gaster: Menetrier',
    v: 'Laki-laki 52 tahun datang dengan nyeri epigastrium, penurunan berat badan, edema tungkai akibat hipoalbuminemia berat (protein-losing gastropathy), dan hipoklorhidria. Endoskopi menunjukkan lipatan rugae lambung di fundus dan korpus sangat menebal raksasa menyerupai lipatan otak (cerebriform folds) akibat hiperplasia sel mukus foveolar. Penyakit langka ini adalah?',
    o: [
      'Poliposis juvenil',
      'Gastritis H. pylori biasa',
      'Sindrom Zollinger-Ellison',
      'Penyakit Menetrier',
      'Akalasia',
    ],
    c: 3,
    e: 'Penyakit Menetrier ditandai hipertrofi raksasa rugae gaster, peningkatan sekresi mukus disertai kehilangan protein berat (hipoalbuminemia), dan penurunan produksi asam.',
  },
  // 26
  {
    topic: 'Gaster: Bezoar',
    v: 'Perempuan 17 tahun dengan riwayat gangguan cemas dan kebiasaan mencabuti serta mengunyah rambutnya sendiri (trikotilomania & trikofagia) datang dengan keluhan cepat kenyang, mual, muntah, dan teraba massa padat berbatas tegas di epigastrium yang bergerak sedikit. Diagnosis massa intragastrik ini adalah?',
    o: [
      'Batu empedu',
      'GIST lambung',
      'Trikobezoar lambung',
      'Lipoma lambung',
      'Pseudokista pankreas',
    ],
    c: 2,
    e: 'Trikobezoar adalah massa rambut tak tercerna di lambung (terkadang memanjang hingga usus halus membentuk sindrom Rapunzel) yang membutuhkan ekstraksi bedah/endoskopik serta tata laksana psikiatri.',
  },
  // 27
  {
    topic: 'Esofagus: Spasme Difus',
    v: 'Perempuan 45 tahun datang dengan nyeri dada substernal hebat yang sangat mirip angina pektoris (menjalar ke rahang, membaik sementara dengan nitrogliserin) disertai disfagia terhadap makanan padat maupun cair terutama saat minum air sangat dingin. EKG dan troponin serial normal, sedangkan barium esofagogram menunjukkan gambaran "corkscrew esophagus" (seperti pembuka botol). Diagnosisnya?',
    o: [
      'Spasme esofagus difus',
      'Akalasia klasik',
      'GERD non-erosif',
      'Ulkus duodenum',
      'Emboli paru',
    ],
    c: 0,
    e: 'Kontraksi esofagus distal tak terkoordinasi secara simultan menimbulkan nyeri dada non-kardiak mirip angina + disfagia intermiten + gambaran barium corkscrew esophagus (manometri: >20% kontraksi prematur dengan relaksasi LES normal).',
  },
  // 28
  {
    topic: 'Farmakologi GI',
    v: 'Pasien lansia 72 tahun dengan riwayat patah tulang pinggul dan infeksi Clostridium difficile berulang saat ini mengonsumsi Omeprazol dosis tinggi dua kali sehari selama 5 tahun hanya untuk keluhan kembung ringan yang sudah lama hilang. Efek samping penggunaan PPI jangka panjang yang perlu diwaspadai adalah?',
    o: [
      'Infeksi GI, hipomagnesemia, nefritis',
      'Hipotiroidisme berat',
      'Hiperkalemia berat',
      'Katarak',
      'Hiperasiditas permanen saat diminum',
    ],
    c: 0,
    e: 'Terapi PPI jangka panjang tanpa indikasi kuat harus dievaluasi (deprescribing) karena terkait risiko infeksi C. difficile, pneumonia, hipomagnesemia, defisiensi B12, fraktur osteoporotik, dan nefritis interstisial.',
  },
  // 29
  {
    topic: 'Farmakologi GI',
    v: 'Laki-laki 60 tahun penderita ulkus duodenum yang minum Ranitidin/Famotidin (antagonis reseptor H2) menjelang tidur dibandingkan PPI. Mengapa efektivitas penekanan asam oleh Antagonis Reseptor H2 cenderung menurun setelah beberapa hari hingga minggu pemakaian terus-menerus?',
    o: [
      'Karena pH lambung menjadi 14',
      'Karena H2 blocker langsung merusak lambung',
      'Karena ginjal membuang sel parietal',
      'Karena bakteri memakan famotidin',
      'Toleransi atau takifilaksis sel ECL',
    ],
    c: 4,
    e: 'H2RA mengalami takifilaksis (penurunan efek antisekresi) dalam 1–2 minggu penggunaan kontinu, sedangkan PPI memblokade langsung pompa proton H+/K+-ATPase akhir sehingga tidak mengalami takifilaksis.',
  },
  // 30
  {
    topic: 'Farmakologi GI',
    v: 'Perempuan 32 tahun mengeluh mual dan cepat kenyang akibat gastroparesis lalu mengonsumsi Metoklopramid secara rutin selama 4 bulan. Kini pasien datang dengan keluhan gerakan rahang/lidah mengecap-ngecap tak terkendali, leher tertarik kaku ke satu sisi (tortikolis), dan gerakan lambat seperti parkinsonisme. Mekanisme efek samping ekstrapiramidal metoklopramid adalah?',
    o: [
      'Blokade pompa proton',
      'Agonis serotonin di usus',
      'Penghambat COX-2',
      'Antagonis reseptor dopamin D2 sentral',
      'Aktivasi reseptor GABA',
    ],
    c: 3,
    e: 'Metoklopramid menembus sawar darah otak dan memblokade reseptor D2 sentral sehingga penggunaan jangka panjang (> 12 minggu) berisiko gejala ekstrapiramidal (distonia akut, akatisia, tardive dyskinesia); domperidon tidak menembus sawar darah otak bermakna namun berisiko perpanjangan QT.',
  },
  // 31
  {
    topic: 'Gaster: Infeksi H. pylori',
    v: 'Bagaimana mekanisme utama bakteri Helicobacter pylori mampu bertahan hidup di lingkungan asam lambung yang sangat rendah (pH 1–2)?',
    o: [
      'Bakteri menghasilkan kapsul tulang keras',
      'Bakteri hidup di dalam sel darah merah',
      'Bakteri menonaktifkan semua saraf vagus',
      'Enzim urease memecah urea menetralisir asam',
      'Bakteri mengubah asam klorida menjadi air murni tanpa enzim',
    ],
    c: 3,
    e: 'Enzim urease H. pylori menghidrolisis urea menjadi amonia basa yang membentuk awan pelindung penetral asam di sekitar bakteri (prinsip dasar tes UBT dan CLO test).',
  },
  // 32
  {
    topic: 'Gaster: Stress Ulcer',
    v: 'Laki-laki 42 tahun korban cedera kepala berat akibat kecelakaan (TIK meningkat) yang dirawat di ICU tanpa profilaksis lambung mengalami hematemesis dan melena pada hari ke-4 perawatan. Ulkus stres spesifik pada pasien trauma kepala/bedah saraf berat disebut sebagai?',
    o: [
      'Ulkus Cushing',
      'Ulkus Rodent',
      'Ulkus Marjolin',
      'Ulkus Dieulafoy',
      'Ulkus Curling',
    ],
    c: 0,
    e: 'Ulkus Cushing terjadi pada cedera otak berat/TIK tinggi akibat hiperstimulasi saraf vagus dan hipersekresi asam lambung (sedangkan Ulkus Curling terjadi pada luka bakar luas berat akibat hipovolemia/iskemia mukosa).',
  },
  // 33
  {
    topic: 'Gaster: Lesi Dieulafoy',
    v: 'Laki-laki 65 tahun tiba-tiba mengalami muntah darah merah segar masif tanpa nyeri perut sebelumnya dan tanpa riwayat NSAID maupun penyakit hati. Endoskopi menemukan satu pembuluh darah arteriol submukosa berkaliber besar yang menyembul dan menyemprotkan darah langsung menembus defek mukosa sangat kecil di lambung proksimal tanpa adanya ulkus sekitarnya. Kelainan vaskular ini disebut?',
    o: [
      'Angiodisplasia kolon',
      'Gastric antral vascular ectasia',
      'Lesi Dieulafoy',
      'Varises fundus',
      'Sindrom Mallory-Weiss',
    ],
    c: 2,
    e: 'Lesi Dieulafoy adalah arteriol submukosa abnormal persisten dengan kaliber besar yang mengalami erosi mukosa di atasnya dan menyebabkan perdarahan SCBA mendadak masif tanpa ulkus primer.',
  },
  // 34
  {
    topic: 'Gaster: GAVE',
    v: 'Perempuan 66 tahun penderita skleroderma (sklerosis sistemik) datang dengan anemia defisiensi besi kronis berulang. Endoskopi lambung memperlihatkan garis-garis kemerahan vaskular memanjang secara radial dari pilorus menuju antrum menyerupai garis kulit semangka ("watermelon stomach"). Diagnosisnya?',
    o: [
      'Varises esofagus',
      'Penyakit Menetrier',
      'GAVE (watermelon stomach)',
      'GIST antrum',
      'Linitis plastica',
    ],
    c: 2,
    e: 'Gastric Antral Vascular Ectasia (watermelon stomach) sering berhubungan dengan sirosis atau penyakit autoimun seperti skleroderma dan ditangani endoskopik dengan Argon Plasma Coagulation (APC).',
  },
  // 35
  {
    topic: 'Esofagus & Gaster',
    v: 'Pada pasien dengan keluhan dispepsia yang mendapat terapi PPI (seperti Omeprazol atau Lansoprazol), mengapa sangat penting mengedukasi pasien untuk meminum obat tersebut 30–60 menit SEBELUM makan (bukan sesudah makan atau menjelang tidur)?',
    o: [
      'Karena PPI hanya larut dalam nasi',
      'Agar obat tidak dimuntahkan',
      'Agar tekanan darah turun cepat',
      'Mengikat pompa proton yang sedang aktif',
      'Karena PPI merusak gigi jika diminum setelah makan',
    ],
    c: 3,
    e: 'PPI hanya memblokade pompa proton yang aktif bersekresi ke membran kanalikuli sel parietal; asupan makan 30–60 menit setelah minum PPI mengaktifkan pompa proton tepat saat kadar obat di darah mencapai puncaknya.',
  },
  // 36
  {
    topic: 'Esofagus & Gaster',
    v: 'Perempuan 35 tahun hamil 14 minggu mengeluh heartburn yang mengganggu setelah makan. Langkah awal yang paling aman adalah modifikasi gaya hidup (makan porsi kecil, hindari rebahan setelah makan). Jika obat tetap dibutuhkan, obat golongan apa yang paling aman dan umum digunakan pada tahap awal di kehamilan?',
    o: [
      'Misoprostol',
      'Bismuth subsalisilat dosis tinggi',
      'NSAID',
      'Antasida atau Sukralfat',
      'Tetrasiklin',
    ],
    c: 3,
    e: 'Pada GERD kehamilan, lini awal non-sistemik adalah antasida (hindari yang mengandung natrium bikarbonat atau magnesium trisilikat jangka panjang) dan sukralfat; catatan: misoprostol adalah kontraindikasi mutlak (abortifasien/teratogen).',
  },
  // 37
  {
    topic: 'Gaster: Polip',
    v: 'Seorang pasien dispepsia yang sudah mengonsumsi PPI selama 7 tahun menjalani endoskopi dan ditemukan beberapa polip kecil bertangkai berwarna jernih di fundus/korpus lambung. Jenis polip lambung jinak tersering pada pengguna PPI jangka panjang tanpa peningkatan risiko kanker pada populasi sporadis adalah?',
    o: [
      'Polip inflamasi fibroid besar',
      'Karsinoma signet ring',
      'Fundic gland polyp',
      'Polip hamartoma Peutz-Jeghers',
      'Adenoma gaster ganas',
    ],
    c: 2,
    e: 'Penggunaan PPI jangka panjang memicu hiperplasia dan dilatasi kistik kelenjar oksintik menghasilkan fundic gland polyps jinak (berbeda dengan polip adenomatosa gaster yang berpotensi prakanker).',
  },
  // 38
  {
    topic: 'Gaster: Gastrektomi',
    v: 'Seorang pasien pasca gastrektomi total akibat kanker gaster datang 1 tahun kemudian dengan keluhan lemas, pucat, dan Hb 8,0 g/dL (MCV 115 fL). Mengapa pasien pasca gastrektomi total wajib mendapat suplementasi Vitamin B12 parenteral (IM) atau dosis sangat tinggi seumur hidup?',
    o: [
      'Karena hati berhenti menyimpan besi',
      'Sel parietal penghasil faktor intrinsik hilang',
      'Karena pankreas berhenti menghasilkan amilase',
      'Karena usus besar tidak bisa menyerap air lagi',
      'Karena B12 hanya diserap di lambung',
    ],
    c: 1,
    e: 'Sel parietal fundus/korpus gaster menghasilkan Faktor Intrinsik (IF); setelah gastrektomi total, tanpa IF vitamin B12 tidak dapat diserap oleh reseptor ileum terminal sehingga menimbulkan anemia megaloblastik dalam beberapa tahun.',
  },
  // 39
  {
    topic: 'Esofagus: Radiologi & Endoskopi',
    v: 'Pasien dengan gejala regurgitasi dan disfagia yang pada barium esofagogram dicurigai akalasia (bird beak sign), namun berusia 62 tahun dengan penurunan berat badan cepat 10 kg dalam 3 bulan (pseudoakalasia). Pemeriksaan wajib sebelum menyimpulkan diagnosis akalasia idiopatik primer adalah?',
    o: [
      'Foto polos lutut',
      'EGD dan biopsi singkirkan keganasan',
      'Tes UBT saja',
      'Langsung berikan obat nitrat di rumah',
      'USG tiroid',
    ],
    c: 1,
    e: 'Kanker kardia lambung/GEJ dapat menyusup ke pleksus mienterikus esofagus distal dan meniru akalasia secara radiologis (pseudoakalasia); usia > 50 tahun dengan onset cepat (< 6 bulan) dan turun BB wajib EGD terlebih dahulu.',
  },
  // 40
  {
    topic: 'Esofagus: Manometri',
    v: 'Setelah menyingkirkan tumor atau striktur melalui endoskopi, pemeriksaan baku emas (gold standard) untuk menegakkan diagnosis akalasia maupun gangguan motilitas esofagus lainnya (seperti spasme esofagus difus) adalah?',
    o: [
      'Pemantauan pH 24 jam',
      'Barium enema',
      'Foto polos dada',
      'Manometri esofagus resolusi tinggi',
      'CT scan abdomen tanpa kontras',
    ],
    c: 3,
    e: 'Manometri esofagus merupakan gold standard gangguan motilitas: pada akalasia menunjukkan kegagalan relaksasi LES (IRP meningkat) disertai tidak adanya peristalsis korpus esofagus.',
  },
  // 41
  {
    topic: 'GERD: Refluks Ekstraesofageal',
    v: 'Perempuan 38 tahun mengeluh batuk kering kronis terutama malam hari saat berbaring, suara serak di pagi hari, dan sensasi ada sesuatu mengganjal di tenggorokan (globus pharyngeus) sejak 4 bulan. Pemeriksaan paru, foto toraks, dan spirometri normal, namun laringoskopi tampak eritema dan edema pada aritenoid posterior. Kondisi ekstraesofageal ini paling sering merupakan manifestasi?',
    o: [
      'Difteri laring',
      'Refluks laringofaringeal',
      'Karsinoma laring stadium IV',
      'TBC milier',
      'Benda asing bronkus',
    ],
    c: 1,
    e: 'Suara serak pagi hari, batuk kronis, deham terus-menerus, globus, dan laringitis posterior merupakan manifestasi ekstraesofageal refluks asam lambung (Laryngopharyngeal Reflux / LPR).',
  },
  // 42
  {
    topic: 'Gaster: Dispepsia & Diet',
    v: 'Pada pasien dengan GERD yang masih mengeluh refluks di malam hari meskipun sudah minum PPI pagi hari, intervensi non-farmakologis berbasis gravitasi dan makanan yang paling terbukti efektif menurunkan paparan asam esofagus malam hari adalah?',
    o: [
      'Tinggikan kepala ranjang dan beri jeda makan',
      'Makan malam berat porsi besar jam 22.00 lalu langsung tidur miring kanan',
      'Minum kopi hitam sebelum tidur',
      'Menggunakan ikat pinggang sangat ketat',
      'Berolahraga sit-up tepat setelah makan',
    ],
    c: 0,
    e: 'Elevasi kepala tempat tidur, tidur miring ke kiri (mengurangi kontak isi lambung dengan GEJ secara anatomis), dan menghindari makan 2–3 jam sebelum berbaring terbukti menurunkan refluks nokturnal.',
  },
  // 43
  {
    topic: 'Esofagus & Gaster',
    v: 'Laki-laki 46 tahun dengan riwayat perdarahan ulkus peptikum yang baru saja sembuh menggunakan warfarin atau aspirin karena katup jantung mekanik membutuhkan proteksi lambung jangka panjang. Kombinasi paling tepat untuk mencegah kekambuhan perdarahan saluran cerna atas adalah?',
    o: [
      'Hentikan warfarin selamanya',
      'Minum susu tiap pagi saja',
      'Berikan antasida 1 sendok seminggu sekali',
      'Berikan ibuprofen sebagai pengganti aspirin',
      'Tambahkan PPI harian selama terapi',
    ],
    c: 4,
    e: 'Pasien dengan riwayat ulkus/perdarahan GI yang wajib memakai antiplatelet/antikoagulan atau NSAID merupakan indikasi kuat pemberian gastroproteksi PPI kontinu jangka panjang.',
  },
  // 44
  {
    topic: 'Gaster: Perforasi vs Penetrasi',
    v: 'Laki-laki 52 tahun dengan riwayat ulkus duodenum kronis mengeluh nyeri epigastrium yang berubah sifat dari nyeri hilang-timbul menjadi nyeri menetap sangat dalam yang menembus lurus ke punggung tengah disertai kenaikan ringan amilase serum, namun tidak ada udara bebas subdiafragma pada foto toraks dan abdomen tidak keras seperti papan. Komplikasi ulkus apakah yang terjadi?',
    o: [
      'Penetrasi ulkus',
      'Perforasi bebas ke rongga peritoneum',
      'Stenosis pilorus',
      'Volvulus',
      'Hemoroid',
    ],
    c: 0,
    e: 'Penetrasi terjadi ketika ulkus posterior menembus seluruh dinding usus namun tertutup langsung oleh organ padat berdekatan (paling sering pankreas pada ulkus duodenum posterior) sehingga tidak muncul pneumoperitoneum bebas melainkan nyeri menjalar ke punggung.',
  },
  // 45
  {
    topic: 'Gaster: Obstruksi Outlet',
    v: 'Laki-laki 54 tahun dengan riwayat ulkus pilorus/duodenum menahun datang dengan muntah-muntah hebat berulang berisi makanan yang dimakan 12–24 jam sebelumnya (tanpa empedu/non-bilier), penurunan BB, cepat kenyang, dan saat perut digoyangkan terdengar suara cipratan air ("succussion splash") 4 jam setelah makan. Gangguan elektrolit dan asam-basa yang timbul akibat hilangnya HCl lambung adalah?',
    o: [
      'Hiperkalemia berat',
      'Asidosis respiratorik',
      'Hipernatremia tanpa dehidrasi',
      'Asidosis metabolik hiperkalemik',
      'Alkalosis metabolik hipokalemik',
    ],
    c: 4,
    e: 'Obstruksi Gastric Outlet akibat jaringan parut ulkus kronis memicu muntah non-bilier berulang yang membuang H+, Cl-, dan cairan, memicu alkalosis metabolik hipokloremik hipokalemik; tangani dengan puasa, NGT, resusitasi NaCl + KCl, PPI IV, dan dilatasi/bedah.',
  },
  // 46
  {
    topic: 'Esofagus: Divertikulum',
    v: 'Berbeda dengan divertikulum Zenker (pulsasi di hipofaring) dan divertikulum epifrenik, divertikulum traksi pada sepertiga tengah esofagus (setinggi karina trakea) umumnya disebabkan oleh?',
    o: [
      'Muntah alkohol sekali',
      'Konsumsi makanan pedas',
      'Tarikan fibrosis KGB mediastinum',
      'Kelebihan kalsium',
      'Refluks asam lambung akut 1 hari',
    ],
    c: 2,
    e: 'Divertikulum traksi di esofagus tengah merupakan divertikulum sejati (melibatkan seluruh lapisan dinding) akibat tarikan adhesi KGB mediastinum yang meradang (tersering TB atau infeksi jamur).',
  },
  // 47
  {
    topic: 'Gaster: Gastritis Erosif',
    v: 'Pasien 40 tahun yang habis minum obat pereda nyeri tanpa resep untuk sakit gigi selama 5 hari datang dengan nyeri ulu hati dan muntah bercampur garis darah cokelat (hematin). TTV stabil, Hb 13,2 g/dL. Pada endoskopi tampak erosi mukosa dangkal multipel di antrum tanpa ulkus dalam. Diagnosisnya?',
    o: [
      'Kolesistitis',
      'Akalasia',
      'Karsinoma gaster stadium IV',
      'Gastritis erosif akut',
      'Varises esofagus',
    ],
    c: 3,
    e: 'Erosi mukosa superfisial (tidak menembus muskularis mukosa) akibat NSAID atau alkohol menyebabkan nyeri epigastrium dan hematemesis ringan; terapi dengan menghentikan NSAID dan pemberian PPI.',
  },
  // 48
  {
    topic: 'Gaster: Pengaturan Asam',
    v: 'Tiga mediator fisiologis utama yang secara langsung merangsang sel parietal lambung untuk memproduksi dan menyekresikan asam lambung (HCl) ke dalam lumen gaster adalah?',
    o: [
      'Somatostatin, sekretin, dan CCK',
      'Gastrin, Histamin, dan Asetilkolin',
      'Aldosteron, renin, dan angiotensin',
      'Amilase, lipase, dan tripsin',
      'Insulin, glukagon, dan somatomedin',
    ],
    c: 1,
    e: 'Sekresi asam sel parietal dirangsang oleh asetilkolin (M3), gastrin (CCK-B), dan terutama histamin (reseptor H2), serta dihambat oleh somatostatin (sel D) dan prostaglandin.',
  },
  // 49
  {
    topic: 'Esofagus: Pemantauan GERD',
    v: 'Perempuan 35 tahun mengeluh heartburn tipikal yang gagal membaik sama sekali setelah terapi PPI 2×1 selama 8 minggu, dan hasil endoskopi atas (EGD) serta biopsi esofagus tampak normal sempurna. Pemeriksaan penunjang lanjutan terbaik untuk membedakan refluks asam non-erosif (NERD), esofagus hipersensitif, atau heartburn fungsional adalah?',
    o: [
      'Urea Breath Test ulang',
      'Pemantauan pH-impedansi 24 jam',
      'CT scan dada dengan kontras',
      'Foto polos abdomen',
      'Biopsi hati',
    ],
    c: 1,
    e: 'Ambulatory pH-impedance monitoring 24 jam menilai paparan asam/non-asam di esofagus distal dan korelasi gejala pada pasien GERD refrakter dengan endoskopi normal.',
  },
  // 50
  {
    topic: 'Esofagus & Gaster',
    v: 'Seorang pasien dispepsia berusia 32 tahun tanpa tanda bahaya mengonsumsi terapi PPI selama 8 minggu untuk gejala heartburn dan nyeri ulu hati, lalu keluhannya membaik penuh. Saat PPI dihentikan mendadak setelah terapi jangka menengah-panjang, sebagian pasien mengalami kekambuhan sementara rasa perih asam lambung selama 1–2 minggu akibat mekanisme?',
    o: [
      'Akalasia akut',
      'Gagal ginjal akut',
      'Rebound acid hypersecretion',
      'Infeksi ulang H. pylori dalam 1 jam',
      'Perforasi lambung mendadak',
    ],
    c: 2,
    e: 'Supresi asam kronis memicu kenaikan gastrin kompensatorik yang menstimulasi sel ECL/parietal; saat PPI distop mendadak terjadi lonjakan asam sementara (rebound hypersecretion) yang dapat dikurangi dengan tapering dosis atau H2RA sementara.',
  },
];

export const GEH_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `geh-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
