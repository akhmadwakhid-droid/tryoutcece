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
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 64 tahun perokok berat penderita DM mengeluh nyeri kram di betis kanan setiap kali berjalan jarak 100 meter dan selalu membaik setelah istirahat duduk 5 menit (klaudikasio intermiten). Pulsasi arteri dorsalis pedis melemah dan Ankle-Brachial Index (ABI) 0,62. Diagnosis yang paling sesuai?',
    o: [
      'Insufisiensi vena kronis',
      'Deep Vein Thrombosis (DVT)',
      'Penyakit Arteri Perifer (PAD)',
      'Tromboflebitis superfisialis',
      'Neuropati diabetik murni',
    ],
    c: 2,
    e: 'Klaudikasio intermiten disertai penurunan nadi perifer dan ABI < 0,90 merupakan tanda klasik Penyakit Arteri Perifer (PAD) akibat aterosklerosis.',
  },
  // 2
  {
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 34 tahun perokok sangat berat (2 bungkus/hari sejak remaja) datang dengan nyeri hebat pada ujung jari-jari kaki kiri saat istirahat, diikuti ujung jari kaki II dan III menghitam (gangren kering) dan tromboflebitis superfisialis berpindah-pindah. Arteriografi menunjukkan oklusi arteri distal kecil dengan kolateral berbentuk "corkscrew". Diagnosisnya?',
    o: [
      'Tromboangiitis obliterans',
      'Emboli kardiogenik',
      'Arteritis Takayasu',
      'Penyakit Raynaud primer',
      'Aterosklerosis aorta abdominalis',
    ],
    c: 0,
    e: 'Laki-laki muda perokok berat dengan iskemia/gangren distal jari, tromboflebitis migrans, dan kolateral "corkscrew" khas untuk Penyakit Buerger; terapi terpenting adalah berhenti merokok total.',
  },
  // 3
  {
    topic: 'Bedah Vaskular',
    v: 'Perempuan 54 tahun pasca operasi penggantian sendi lutut 5 hari lalu mengeluh betis kiri bengkak, hangat, kemerahan, dan nyeri bertambah saat kaki didorsofleksikan pasif (Homans sign positif). Diameter betis kiri lebih besar 4 cm dari kanan. Pemeriksaan penunjang awal pilihan adalah?',
    o: [
      'Arteriografi femoralis',
      'Elektromiografi',
      'Biopsi otot gastroknemius',
      'Foto polos kruris',
      'USG Doppler vena dan D-dimer',
    ],
    c: 4,
    e: 'Pembengkakan tungkai unilateral pascaoperasi/imobilisasi mencurigai Deep Vein Thrombosis (DVT); pemeriksaan baku emas non-invasif awal adalah USG Doppler vena kompresi.',
  },
  // 4
  {
    topic: 'Bedah Vaskular',
    v: 'Perempuan 48 tahun bekerja sebagai guru berdiri lama mengeluh tungkai bawah terasa pegal dan berat di sore hari, tampak vena berkelok-kelok kebiruan di betis medial, edema pergelangan kaki, serta hiperpigmentasi kecokelatan (dermatitis stasis) di atas maleolus medialis. Untuk menilai inkompetensi katup vena perforantes di pemeriksaan fisik, uji yang dilakukan adalah?',
    o: [
      'Lachman test',
      'Buerger test',
      'Homans sign',
      'Tes Perthes',
      'Allen test',
    ],
    c: 3,
    e: 'Pada insufisiensi vena kronis/varises tungkai, tes Brodie-Trendelenburg menilai kompetensi katup safenofemoral dan perforantes, sedangkan tes Perthes menilai patensi vena dalam sebelum operasi.',
  },
  // 5
  {
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 68 tahun perokok dengan riwayat hipertensi tiba-tiba merasakan nyeri perut dan punggung sangat hebat seperti robek, diikuti pingsan sesaat. TD 75/40 mmHg, nadi 126x/menit, dan teraba massa berdenyut (pulsatile mass) di mid-abdomen. Diagnosis emergensi paling mungkin?',
    o: [
      'Apendisitis retrosekal',
      'Nefrolitiasis',
      'Ruptur AAA',
      'Pankreatitis akut',
      'Volvulus sigmoid',
    ],
    c: 2,
    e: 'Trias nyeri perut/punggung mendadak, hipotensi/syok, dan massa abdomen berdenyut pada pria lansia perokok adalah ruptur aneurisma aorta abdominalis yang mengancam nyawa dan membutuhkan repair bedah/EVAR cito.',
  },
  // 6
  {
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 63 tahun dengan riwayat atrial fibrilasi tidak minum pengencer darah mendadak mengalami nyeri sangat hebat pada tungkai kanan sejak 2 jam lalu. Tungkai tampak pucat, teraba dingin, baal, mulai lemah menggerakkan jari kaki, dan nadi poplitea hingga dorsalis pedis kanan hilang total. Diagnosisnya?',
    o: [
      'Limfedema kronis',
      'Selulitis cruris',
      'Sindrom kompartemen kronis',
      'Insufisiensi vena kronis',
      'Acute limb ischemia',
    ],
    c: 4,
    e: 'Tanda 6P (Pain, Pallor, Pulselessness, Poikilothermia, Paresthesia, Paralysis) yang timbul akut dalam < 14 hari adalah Acute Limb Ischemia; segera berikan heparin IV dan revaskularisasi (embolektomi Fogarty/trombolisis).',
  },
  // 7
  {
    topic: 'Bedah Vaskular',
    v: 'Pada pemeriksaan awal di poli bedah vaskular sebelum dilakukan pengambilan sampel darah arteri radialis atau kanulasi arteri radialis untuk pemantauan hemodinamik, dokter menekan kedua arteri radialis dan ulnaris saat pasien mengepal lalu melepaskan arteri ulnaris saja untuk menilai kecukupan aliran kolateral arkus palmaris. Uji ini dinamakan?',
    o: [
      'Phalen test',
      'Buerger test',
      'Adson test',
      'Trendelenburg test',
      'Modified Allen test',
    ],
    c: 4,
    e: 'Modified Allen test menilai patensi arteri ulnaris dan kelengkapan arkus palmaris sebelum kanulasi atau pengambilan arteri radialis (normal bila warna telapak kembali < 5–10 detik).',
  },
  // 8
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 21 tahun datang dengan benjolan kenyal di payudara kanan sejak 6 bulan, tidak nyeri, tidak dipengaruhi siklus haid. Pada palpasi teraba massa berdiameter 2,5 cm, berbentuk bulat-lonjong, batas sangat tegas, permukaan licin, sangat mudah digerakkan (mobile / "breast mouse"), tanpa retraksi kulit maupun pembesaran KGB aksila. Diagnosisnya?',
    o: [
      'Penyakit fibrokistik payudara',
      'Tumor filodes ganas',
      'Abses mammae',
      'Fibroadenoma mammae (FAM)',
      'Karsinoma payudara invasif',
    ],
    c: 3,
    e: 'Benjolan tunggal padat kenyal, batas tegas, dan sangat mobile pada wanita muda usia < 30 tahun adalah Fibroadenoma Mammae (FAM).',
  },
  // 9
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 52 tahun mengeluh benjolan di payudara kiri kuadran lateral atas yang membesar progresif sejak 6 bulan, keras, permukaan berbenjol, batas tidak tegas, terfiksir pada dinding dada, disertai kulit tampak berlekuk seperti kulit jeruk (peau d\'orange), puting tertarik ke dalam (retraksi papila), dan teraba KGB aksila kiri keras terfiksir. Pemeriksaan penunjang diagnostik pasti adalah?',
    o: [
      'Observasi 6 bulan lagi',
      'Biopsi jarum inti dan USG/mamografi',
      'Aspirasi cairan dengan spuit 3 cc saja',
      'Hanya tes darah CA 125',
      'Pemberian antibiotik 14 hari',
    ],
    c: 1,
    e: 'Tanda klinis keganasan payudara (keras, imobil, peau d\'orange, retraksi puting, limfadenopati aksila) memerlukan triple diagnostic: pemeriksaan fisik, pencitraan (mamografi/USG), dan biopsi histopatologi (core needle biopsy).',
  },
  // 10
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 38 tahun datang dengan keluhan kedua payudara terasa nyeri dan penuh berbenjol-benjol terutama menjelang menstruasi, lalu nyeri berkurang dan benjolan mengecil setelah haid selesai. Teraba massa multipel difus berbatas kurang tegas di kedua payudara. Diagnosisnya?',
    o: [
      'Papiloma intraduktal',
      'Perubahan fibrokistik',
      'Karsinoma mammae bilateral',
      'Tumor filodes',
      'Mastitis tuberkulosa',
    ],
    c: 1,
    e: 'Nyeri siklik pramenstruasi dan nodul multipel bilateral yang berfluktuasi mengikuti siklus hormonal merupakan ciri khas fibrocystic change (kelainan payudara jinak tersering usia 30–50 tahun).',
  },
  // 11
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 42 tahun mengeluh keluar cairan berdarah spontan dari puting payudara kanan tanpa teraba benjolan yang jelas di payudara dan tanpa keluhan demam. Penyebab tersering keluarnya sekret berdarah unilateral dari satu duktus puting payudara adalah?',
    o: [
      'Papiloma intraduktal',
      'Galaktokel',
      'Mastitis akut',
      'Fibroadenoma mammae',
      'Prolaktinoma hipofisis',
    ],
    c: 0,
    e: 'Bloody nipple discharge spontan unilateral tanpa massa teraba paling sering disebabkan oleh papiloma intraduktal jinak (meski tetap perlu menyingkirkan keganasan duktus).',
  },
  // 12
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 45 tahun datang dengan benjolan payudara kanan yang tumbuh sangat cepat hingga berdiameter 12 cm dalam 4 bulan, berlobus-lobus, kulit di atasnya menegang mengkilap dengan vena superfisial melebar, dan tidak ada pembesaran KGB aksila. Pada histopatologi tampak gambaran celah stroma seperti daun ("leaf-like pattern"). Diagnosisnya?',
    o: [
      'Kista sebasea',
      'Tumor filodes',
      'Fibroadenoma sederhana',
      'Karsinoma lobular',
      'Lipoma payudara',
    ],
    c: 1,
    e: 'Tumor payudara berukuran besar dengan pertumbuhan cepat, kulit tegang mengkilat berlobus, dan pola histologis seperti daun (phyllodes) adalah tumor filodes (ditangani dengan eksisi luas batas bebas tumor karena sering kambuh).',
  },
  // 13
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 56 tahun mengeluh kulit puting dan areola payudara kanan gatal, kemerahan, bersisik, dan berkrusta seperti eksim sejak 5 bulan yang tidak kunjung sembuh dengan salep steroid topikal dari dokter kulit, serta mulai teraba massa di bawah areola. Diagnosis yang paling dicurigai adalah?',
    o: [
      'Penyakit Paget payudara',
      'Psoriasis vulgaris',
      'Infeksi tinea korporis',
      'Ektasia duktus',
      'Dermatitis kontak alergi',
    ],
    c: 0,
    e: 'Lesi ekzematosa kronis di kompleks puting-areola yang tidak membaik dengan steroid topikal sangat khas untuk Paget disease of the breast yang hampir selalu menandakan karsinoma duktus di bawahnya.',
  },
  // 14
  {
    topic: 'Bedah Tumor Kulit & Jaringan Lunak',
    v: 'Laki-laki 45 tahun datang dengan benjolan lunak di punggung berdiameter 4 cm yang tumbuh lambat selama 5 tahun, tidak nyeri, tidak kemerahan. Pada perabaan teraba kenyal sangat lunak seperti adonan roti, berlobus, batas tegas, mudah digerakkan dari dasar maupun kulit di atasnya (slippage sign positif), tanpa punctum. Diagnosis dan tindakannya?',
    o: [
      'Lipoma; eksisi kapsul',
      'Liposarkoma; amputasi',
      'Abses punggung; antibiotik',
      'Neurofibroma; kemoterapi',
      'Kista ateroma; insisi drainase',
    ],
    c: 0,
    e: 'Massa subkutis lunak, berbatas tegas, berlobus, mobile, dan tanpa punctum khas lipoma; terapi definitif berupa ekstirpasi/eksisi bila mengganggu.',
  },
  // 15
  {
    topic: 'Bedah Tumor Kulit & Jaringan Lunak',
    v: 'Laki-laki 29 tahun datang dengan benjolan bulat berdiameter 2 cm di belakang leher sejak 1 tahun, tidak nyeri, kulit di puncak benjolan menempel erat dan tampak satu titik lubang kecil berwarna kehitaman (punctum) yang bila dipencet kadang keluar massa putih kekuningan berbau asam/keju. Diagnosisnya?',
    o: [
      'Kista dermoid',
      'Keloid',
      'Kista ateroma',
      'Hemangioma',
      'Lipoma',
    ],
    c: 2,
    e: 'Massa subkutis yang melekat pada kulit di atasnya dengan punctum sentral berisi keratin berbau khas adalah kista epidermoid/ateroma; eksisi harus mengangkat seluruh kapsulnya agar tidak kambuh.',
  },
  // 16
  {
    topic: 'Bedah Plastik',
    v: 'Perempuan 24 tahun datang dengan jaringan parut tebal, mengkilap, kemerahan, dan gatal di area dada tengah bekas luka jerawat 1 tahun lalu. Jaringan parut tersebut tumbuh jauh melebar melampaui batas luka aslinya dan tidak pernah mengecil. Kondisi ini adalah?',
    o: [
      'Keloid',
      'Granuloma piogenikum',
      'Parut hipertrofik',
      'Karsinoma sel skuamosa',
      'Kontraktur luka',
    ],
    c: 0,
    e: 'Keloid adalah pertumbuhan jaringan parut kolagen berlebihan yang meluas melewati batas luka asli dan jarang mengalami regresi spontan (berbeda dengan skar hipertrofik yang tetap dalam batas luka asli).',
  },
  // 17
  {
    topic: 'Bedah Tumor Kulit',
    v: 'Laki-laki 65 tahun petani yang sering terpapar sinar matahari datang dengan luka borok kecil di pipi di bawah mata yang tidak kunjung sembuh selama 1 tahun. Tampak papul/nodul mengkilat seperti mutiara (pearly border) dengan pembuluh darah kecil melebar (telangiektasia) dan ulkus di tengahnya ("rodent ulcer"). Diagnosisnya?',
    o: [
      'Karsinoma sel basal',
      'Nevus pigmentosus',
      'Karsinoma sel skuamosa',
      'Keratoakantoma',
      'Melanoma maligna',
    ],
    c: 0,
    e: 'Karsinoma sel basal (BCC) adalah kanker kulit tersering di area wajah terpapar UV (terutama di atas garis bibir–telinga), tampilan klasik nodul pearly dengan telangiektasia dan ulkus sentral (rodent ulcer).',
  },
  // 18
  {
    topic: 'Bedah Tumor Kulit',
    v: 'Laki-laki 58 tahun dengan riwayat luka bakar berat di tungkai bawah sejak 20 tahun lalu yang membentuk jaringan parut luas kronis datang karena sejak 6 bulan muncul tukak menonjol berbau busuk dengan tepi meninggi dan mudah berdarah di atas parut luka bakar lama tersebut. Diagnosis yang paling dicurigai adalah?',
    o: [
      'Erisipelas',
      'Ulkus Marjolin',
      'Karsinoma sel basal',
      'Keloid terinfeksi',
      'Impetigo bulosa',
    ],
    c: 1,
    e: 'Transformasi ganas (umumnya karsinoma sel skuamosa agresif) yang muncul pada parut luka bakar lama atau luka/fistula kronis tidak menyembuh disebut Ulkus Marjolin.',
  },
  // 19
  {
    topic: 'Bedah Tumor Kulit',
    v: 'Perempuan 49 tahun datang karena tahi lalat di punggungnya sejak 8 bulan terakhir semakin membesar (diameter 1,2 cm), bentuknya asimetris, tepi berlekuk-lekuk tidak rata, memiliki campuran warna hitam-cokelat-kemerahan, dan mudah berdarah. Kriteria ABCDE ini paling mencurigai?',
    o: [
      'Dermatofibroma',
      'Melanoma maligna',
      'Hemangioma kapiler',
      'Karsinoma sel basal',
      'Keratosis seboroik',
    ],
    c: 1,
    e: 'Kriteria ABCDE (Asymmetry, Border irregularity, Color variation, Diameter > 6 mm, Evolving) merupakan skrining klinis utama untuk melanoma maligna yang memerlukan biopsi eksisi.',
  },
  // 20
  {
    topic: 'Bedah Kepala Leher',
    v: 'Laki-laki 32 tahun datang dengan benjolan di sisi kiri leher berdiameter 4 cm yang membesar perlahan tanpa nyeri sejak 6 bulan, disertai penurunan BB dan keringat malam. Benjolan terasa kenyal seperti karet (rubbery) dan multiple di supraklavikula. Pemeriksaan diagnostik paling tepat untuk menegakkan diagnosis adalah?',
    o: [
      'Biopsi eksisional kelenjar getah bening (KGB)',
      'Insisi dan drainase',
      'Tes widal',
      'Pemberian antibiotik empiris 1 bulan lalu evaluasi',
      'Foto polos leher saja',
    ],
    c: 0,
    e: 'Limfadenopati servikal/supraklavikula kenyal tidak nyeri dengan gejala B (demam, keringat malam, turun BB) mencurigai limfoma; diagnosis pasti membutuhkan biopsi eksisional KGB utuh untuk menilai arsitektur kelenjar.',
  },
  // 21
  {
    topic: 'Bedah Kepala Leher',
    v: 'Perempuan 35 tahun datang dengan benjolan di leher depan sisi kanan ukuran 3 cm yang ikut bergerak naik saat menelan. Suara pasien tidak serak, fT4 dan TSH normal (eutiroid). Langkah pemeriksaan penunjang awal yang paling tepat untuk menentukan apakah nodul tiroid tersebut jinak atau ganas adalah?',
    o: [
      'Foto toraks saja',
      'CT scan seluruh tubuh',
      'Kadar tiroglobulin rutin sebelum operasi',
      'Tiroidectomy total langsung',
      'USG tiroid dan biopsi FNAB',
    ],
    c: 4,
    e: 'Pada nodul tiroid eutiroid, kombinasi USG leher dan Fine-Needle Aspiration Biopsy (FNAB) merupakan standar baku utama untuk mengevaluasi risiko keganasan sebelum tindakan bedah.',
  },
  // 22
  {
    topic: 'Bedah Kepala Leher',
    v: 'Seorang pasien menjalani operasi tiroidektomi total untuk kanker tiroid papiler. Dua belas jam setelah operasi di bangsal, pasien mengeluh kesemutan di sekitar bibir dan ujung jari, kemudian mengalami kejang otot tangan (karpopedal spasme saat manset tensi dipompa / Trousseau sign positif). Komplikasi pascaoperasi yang terjadi adalah?',
    o: [
      'Krisis tiroid',
      'Pneumotoraks iatrogenik',
      'Hipokalsemia akut pascatraumatiroid',
      'Cedera nervus laringeus rekurens bilateral',
      'Hematoma leher menekan trakea',
    ],
    c: 2,
    e: 'Hipokalsemia akut pasca tiroidektomi akibat hipoparatiroidisme iatrogenik ditandai parestesia perioral/akral, Chvostek sign (+), dan Trousseau sign (+); diterapi segera dengan kalsium glukonas IV.',
  },
  // 23
  {
    topic: 'Bedah Kepala Leher',
    v: 'Dua jam setelah operasi tiroidektomi total, seorang pasien di ruang pemulihan tiba-tiba tampak sangat gelisah, sesak napas berat dengan stridor inspiratoir, leher tampak bengkak tegang di bawah luka jahitan operasi, dan saturasi oksigen turun menjadi 85%. Tindakan paling darurat tepat di samping tempat tidur pasien adalah?',
    o: [
      'Pasang infus manitol',
      'Kirim ke ruang CT scan leher',
      'Berikan morfin untuk menenangkan pasien',
      'Berikan nebulisasi salbutamol',
      'Buka jahitan luka segera evakuasi hematoma',
    ],
    c: 4,
    e: 'Hematoma leher ekspansif pasca tiroidektomi yang menyebabkan obstruksi airway adalah kedaruratan mutlak; segera buka jahitan luka operasi di tempat tidur (bedside decompression) untuk membebaskan tekanan pada trakea sebelum intubasi/re-eksplorasi.',
  },
  // 24
  {
    topic: 'Bedah Toraks & Kardiovaskular',
    v: 'Bayi baru lahir dengan kelainan jantung bawaan sianotik menjalani operasi paliatif, atau pasien dewasa datang dengan luka infeksi kronis tungkai bawah disertai varises dan edema keras kulit (peau d\'orange) akibat sumbatan kronis pembuluh limfe pasca radiasi/filariasis, di mana uji Stemmer (mencubit lipatan kulit pangkal jari kaki II) tidak bisa dilakukan (positif). Kondisi pembengkakan ini adalah?',
    o: [
      'Miksederma',
      'Deep vein thrombosis',
      'Limfedema',
      'Edema nefrotik',
      'Lipedema',
    ],
    c: 2,
    e: 'Limfedema kronis menyebabkan fibrosis jaringan subkutis dengan kulit menebal dan uji Stemmer positif (kulit di dorsum pangkal jari kaki II tidak bisa dicubit terpisah).',
  },
  // 25
  {
    topic: 'Bedah Plastik',
    v: 'Bayi laki-laki usia 3 bulan dibawa dengan celah bibir lengkap unilateral sejak lahir tanpa celah langit-langit. Orang tua menanyakan syarat umum "Rule of Ten" untuk pelaksanaan operasi labioplasti (perbaikan celah bibir). Kriteria Rule of Ten yang benar adalah?',
    o: [
      'Usia ≥ 10 minggu, BB ≥ 10 kg, leukosit > 10.000',
      'Usia ≥ 10 tahun, BB ≥ 10 kg, trombosit > 10.000',
      'Usia ≥ 10 hari, BB ≥ 10 gram, Hb ≥ 10 g/dL, Leukosit < 10.000/µL',
      'Usia ≥10 minggu, BB ≥10 pon, Hb ≥10, leukosit ≤10.000',
      'Usia ≥ 10 bulan, BB ≥ 10 kg, Hb ≥ 10 g/dL',
    ],
    c: 3,
    e: 'Syarat Rule of Ten (Millard) untuk labioplasti: usia minimal 10 minggu, berat badan minimal 10 pounds (~4,5 kg), kadar Hb minimal 10 g/dL, dan leukosit < 10.000/mm³.',
  },
  // 26
  {
    topic: 'Bedah Plastik',
    v: 'Pada bayi yang sama yang juga mengalami celah langit-langit (palatoskisis), kapan waktu ideal dilakukannya operasi palatoplasti agar perkembangan bicara optimal tanpa mengganggu pertumbuhan rahang atas?',
    o: [
      'Usia 1 minggu',
      'Tidak perlu dioperasi',
      'Usia 15 tahun setelah pubertas',
      'Usia 9–18 bulan',
      'Usia 7 tahun saat masuk SD',
    ],
    c: 3,
    e: 'Palatoplasti umumnya dikerjakan pada usia 9–18 bulan (sebelum anak belajar artikulasi bicara aktif) sehingga meminimalkan gangguan bicara sengau (velopharyngeal insufficiency).',
  },
  // 27
  {
    topic: 'Bedah Syok & Cairan',
    v: 'Seorang pasien trauma mengalami perdarahan hebat dan mendapat resusitasi cairan kristaloid Ringer Laktat masif 5 liter tanpa transfusi darah maupun penghangatan cairan. Di kamar operasi pasien mengalami perdarahan difus tidak membeku dari semua luka, pH darah 7,12, dan suhu tubuh 34,2°C. Kondisi mematikan yang dialami pasien ini dikenal sebagai?',
    o: [
      'Trias Charcot',
      'Lethal triad',
      'Trias Virchow',
      'Trias Cushing',
      'Trias Beck',
    ],
    c: 1,
    e: 'Hipotermia, asidosis metabolik, dan koagulopati merupakan "Lethal Triad" pada trauma berat yang saling memperburuk dan ditangani dengan Damage Control Surgery + transfusi seimbang (1:1:1 PRC:FFP:TC) + penghangatan aktif.',
  },
  // 28
  {
    topic: 'Bedah & Tromboemboli',
    v: 'Seorang pasien pasca operasi kanker kolon yang berbaring lama di tempat tidur selama 7 hari tiba-tiba mengalami sesak napas mendadak, nyeri dada pleuritik, takikardia 122x/menit, takipnea, dan SpO2 87%. Kondisi ini terjadi akibat tiga faktor pencetus utama trombosis vena (Trias Virchow), yaitu?',
    o: [
      'Hipotensi, distensi JVP, bunyi jantung menjauh',
      'Hipertensi, bradikardia, napas ireguler',
      'Demam, ikterus, nyeri perut',
      'Hipotermia, asidosis, koagulopati',
      'Stasis vena, cedera endotel, hiperkoagulabilitas',
    ],
    c: 4,
    e: 'Trias Virchow yang memicu DVT dan emboli paru terdiri dari stasis vena (imobilisasi), kerusakan endotel (trauma/bedah), dan hiperkoagulabilitas (keganasan/kehamilan/kontrasepsi).',
  },
  // 29
  {
    topic: 'Anestesi & Perioperatif',
    v: 'Seorang pasien dewasa sehat berusia 28 tahun tanpa penyakit sistemik apapun dijadwalkan menjalani operasi hernia inguinalis elektif (hanya terdapat kelainan bedah lokal). Menurut klasifikasi status fisik American Society of Anesthesiologists (ASA), pasien ini termasuk kategori?',
    o: [
      'ASA IV',
      'ASA III',
      'ASA V',
      'ASA II',
      'ASA I',
    ],
    c: 4,
    e: 'ASA I adalah pasien sehat normal tanpa kelainan sistemik (non-perokok, tanpa konsumsi alkohol berlebih); ASA II penyakit sistemik ringan terkontrol (DM/HT terkontrol, perokok, hamil); ASA III penyakit sistemik berat membatasi aktivitas.',
  },
  // 30
  {
    topic: 'Anestesi & Perioperatif',
    v: 'Sebelum dilakukan anestesi umum elektif, dokter anestesi menilai skor Mallampati dengan meminta pasien duduk, membuka mulut selebar mungkin, dan menjulurkan lidah tanpa bersuara. Bila hanya terlihat palatum durum saja (palatum mole, uvula, dan pilar tonsil tidak terlihat sama sekali), maka pasien termasuk Mallampati kelas berapa?',
    o: [
      'Kelas 0',
      'Kelas III',
      'Kelas I',
      'Kelas IV',
      'Kelas II',
    ],
    c: 3,
    e: 'Skor Mallampati: I (palatum mole, uvula, fauces, pilar terlihat), II (palatum mole, sebagian uvula, fauces), III (hanya palatum mole dan dasar uvula), IV (hanya palatum durum terlihat — prediktor intubasi sulit).',
  },
  // 31
  {
    topic: 'Anestesi & Perioperatif',
    v: 'Laki-laki 22 tahun yang sedang menjalani operasi dengan anestesi umum inhalasi halotan/sevofluran dan relaksan suksinilkolin tiba-tiba mengalami peningkatan kadar CO2 ekspirasi (EtCO2) yang melonjak cepat, kekakuan otot rahang (spasme maseter), takikardia hebat, dan kenaikan suhu tubuh hingga 41°C. Obat antidotum spesifik darurat untuk kondisi ini adalah?',
    o: [
      'Nalokson IV',
      'Sugammadex IV',
      'Dantrolen natrium IV',
      'Atropin sulfat IV',
      'Neostigmin IV',
    ],
    c: 2,
    e: 'Hipertermia maligna merupakan krisis hipermetabolik otot rangka genetik yang dipicu anestesi volatil atau suksinilkolin; hentikan agen pemicu segera dan berikan antidotum spesifik Dantrolen IV.',
  },
  // 32
  {
    topic: 'Anestesi & Perioperatif',
    v: 'Seorang anak 6 tahun dijadwalkan menjalani operasi sirkumsisi elektif dengan anestesi umum pukul 09.00 pagi. Menurut panduan puasa pra-operasi ASA yang modern, batas waktu minimal puasa untuk makanan padat/susu formula dan untuk cairan jernih (air putih) berturut-turut adalah?',
    o: [
      '8 jam untuk air putih dan 2 jam untuk makanan berlemak',
      '24 jam untuk padat dan 12 jam untuk air putih',
      'Tidak perlu puasa sama sekali',
      '6 jam susu/padat ringan dan 2 jam cairan jernih',
      '12 jam untuk air putih dan 4 jam untuk nasi',
    ],
    c: 3,
    e: 'Panduan puasa ASA (aturan 2–4–6–8): 2 jam cairan jernih, 4 jam ASI, 6 jam susu formula/makanan ringan non-berlemak, dan 8 jam makanan berat/berlemak.',
  },
  // 33
  {
    topic: 'Bedah Saraf & Neuro-onkologi',
    v: 'Laki-laki 48 tahun mengeluh sakit kepala yang semakin berat terutama di pagi hari disertai mual muntah proyektil tanpa rasa mual sebelumnya dan pandangan kabur akibat papiledema. Pada pemeriksaan TTV tampak TD 195/100 mmHg, nadi 46x/menit, dan pola napas ireguler. Trias tanda klinis peningkatan tekanan intrakranial berat ini disebut?',
    o: [
      'Trias Virchow',
      'Trias Triad',
      'Trias Cushing',
      'Trias Beck',
      'Trias Charcot',
    ],
    c: 2,
    e: 'Trias Cushing (hipertensi, bradikardia, dan pola pernapasan ireguler) adalah respons refleks batang otak terhadap peningkatan TIK berat yang mengancam herniasi.',
  },
  // 34
  {
    topic: 'Bedah Saraf',
    v: 'Bayi usia 4 bulan dibawa dengan lingkar kepala membesar cepat jauh melewati persentil 97, ubun-ubun besar menonjol tegang, sutura melebar, vena kulit kepala tampak jelas, dan kedua bola mata tampak selalu melihat ke bawah (sunset eye phenomenon). Diagnosis yang paling tepat?',
    o: [
      'Kraniosinostosis',
      'Kaput suksedaneum',
      'Hidrosefalus',
      'Mikrosefali',
      'Sefalhematoma',
    ],
    c: 2,
    e: 'Makrosefali progresif, UUB membonjol tegang, pelebaran sutura, dan sunset appearance merupakan tanda klasik hidrosefalus pada bayi; ditangani dengan diversi CSS (VP shunt atau ETV).',
  },
  // 35
  {
    topic: 'Bedah Saraf',
    v: 'Bayi baru lahir memiliki benjolan lunak di kepala tepat di regio parietal kanan yang terlokalisir dan TIDAK melewati garis sutura kranial, baru muncul beberapa jam setelah persalinan vakum. Perdarahan apakah ini dan di mana letaknya?',
    o: [
      'Ensefalokel; herniasi otak',
      'Kaput suksedaneum; di atas periosteum (subkutis)',
      'Epidural hematoma; di dalam tulang tengkorak',
      'Perdarahan subgaleal; di bawah galea aponeurotika',
      'Sefalhematoma; perdarahan subperiosteal',
    ],
    c: 4,
    e: 'Sefalhematoma adalah perdarahan subperiosteal yang selalu dibatasi oleh garis sutura tulang tengkorak (sedangkan kaput suksedaneum dan hematoma subgaleal dapat melewati garis sutura).',
  },
  // 36
  {
    topic: 'Bedah Vaskular',
    v: 'Perempuan 58 tahun dengan riwayat diabetes melitus tidak terkontrol datang dengan ulkus dalam di telapak kaki di bawah kaput metatarsal I, tidak terasa nyeri (baal), dikelilingi kalus tebal, namun nadi dorsalis pedis teraba kuat dan kaki teraba hangat. Mekanisme utama penyebab ulkus kaki diabetik ini adalah?',
    o: [
      'Insufisiensi katup vena',
      'Infeksi jamur kuku',
      'Alergi sepatu',
      'Neuropati perifer',
      'Iskemia arteri berat murni',
    ],
    c: 3,
    e: 'Ulkus di area penekanan (plantar metatarsal) dengan kalus tebal, tanpa nyeri, dan pulsasi kuat khas ulkus neuropatik diabetik (berbeda dari ulkus iskemik yang sangat nyeri, di ujung jari/lateral, dengan nadi hilang).',
  },
  // 37
  {
    topic: 'Bedah Vaskular',
    v: 'Seorang pasien DM mengalami luka di kaki kanan berupa ulkus dalam hingga menembus tendon dan kapsul sendi disertai osteomielitis tulang metatarsal, namun belum tampak gangren luas pada kaki. Berdasarkan klasifikasi Wagner untuk kaki diabetik, kondisi ini termasuk?',
    o: [
      'Wagner 5',
      'Wagner 3',
      'Wagner 1',
      'Wagner 2',
      'Wagner 0',
    ],
    c: 1,
    e: 'Klasifikasi Wagner: 0 (kulit utuh risiko tinggi), 1 (ulkus superfisial), 2 (ulkus dalam ke tendon/kapsul tanpa abses/osteomielitis), 3 (ulkus dalam dengan abses/osteomielitis), 4 (gangren lokal jari/forefoot), 5 (gangren seluruh kaki).',
  },
  // 38
  {
    topic: 'Bedah Plastik',
    v: 'Laki-laki 30 tahun datang dengan ulkus kronis pada tungkai bawah akibat trauma lama dengan dasar jaringan granulasi sehat, bersih, tanpa ekspos tulang atau tendon tanpa periosteum. Untuk menutup defek kulit superfisial yang luas dengan vaskularisasi dasar luka yang baik tersebut, metode rekonstruksi sederhana yang paling sesuai adalah?',
    o: [
      'Split-thickness skin graft (STSG)',
      'Tutup paksa jahitan primer meski tegang',
      'Free flap mikrovaskular tulang',
      'Amputasi di atas lutut',
      'Biarkan terbuka selamanya',
    ],
    c: 0,
    e: 'Skin graft (STSG/FTSG) membutuhkan dasar luka (recipient bed) yang tervaskularisasi baik seperti otot, fasia, jaringan granulasi sehat, atau periosteum utuh; tidak dapat menempel pada tulang gundul tanpa periosteum atau tendon tanpa paratenon.',
  },
  // 39
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 26 tahun kurus dan tinggi perokok tiba-tiba mengalami nyeri dada kanan mendadak dan sesak napas ringan saat sedang duduk santai di rumah, tanpa riwayat trauma. Perkusi hemitoraks kanan hipersonor, suara napas melemah, TTV stabil (TD 120/80 mmHg, SpO2 94%). Foto toraks tampak kolaps paru kanan sebesar 35%. Diagnosisnya?',
    o: [
      'Efusi pleura masif',
      'Pneumotoraks spontan sekunder',
      'Tension pneumothorax',
      'Embolisme paru',
      'Pneumotoraks spontan primer',
    ],
    c: 4,
    e: 'Pneumotoraks spontan primer khas terjadi pada pria muda bertubuh tinggi-kurus perokok tanpa penyakit paru dasar yang jelas akibat rupturnya bleb subpleura di apeks paru.',
  },
  // 40
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 64 tahun penderita PPOK berat lama mendadak sesak napas berat dengan nyeri dada kanan. Perkusi kanan hipersonor dan foto toraks memastikan pneumotoraks kanan seluas 40% (pneumotoraks spontan sekunder). Tata laksana awal yang tepat dibandingkan pneumotoraks spontan primer ringan adalah?',
    o: [
      'Berikan bronkodilator inhalasi saja',
      'Torakotomi darurat langsung tanpa WSD',
      'Pulangkan langsung tanpa tindakan',
      'Pungsi lumbal',
      'Pemasangan selang WSD dan oksigenasi',
    ],
    c: 4,
    e: 'Pneumotoraks spontan sekunder (pada pasien dengan penyakit paru dasar seperti PPOK, TB, atau asma) memiliki risiko gagal napas tinggi sehingga hampir selalu membutuhkan pemasangan tube thoracostomy (WSD).',
  },
  // 41
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 49 tahun dengan riwayat keluarga ibu dan kakak perempuannya menderita kanker payudara dan kanker ovarium di usia muda datang untuk skrining genetik. Mutasi gen supresor tumor apakah yang paling erat berkaitan dengan sindrom kanker payudara-ovarium herediter ini?',
    o: [
      'Gen BCR-ABL',
      'Gen VHL',
      'Gen RB1',
      'BRCA1 dan BRCA2',
      'Gen APC',
    ],
    c: 3,
    e: 'Mutasi germline BRCA1 dan BRCA2 meningkatkan risiko kanker payudara dan kanker ovarium secara signifikan serta diwariskan secara autosomal dominan.',
  },
  // 42
  {
    topic: 'Bedah Onkologi',
    v: 'Seorang pasien kanker payudara stadium awal tanpa pembesaran KGB aksila yang teraba secara klinis akan menjalani operasi pengangkatan tumor. Prosedur pemetaan kelenjar getah bening pertama yang menerima aliran limfe dari tumor untuk menentukan perlu tidaknya diseksi aksila lengkap disebut?',
    o: [
      'Aspirasi suprapubik',
      'Laparoskopi diagnostik',
      'Sentinel lymph node biopsy',
      'Biopsi sumsum tulang',
      'Mastektomi radikal Halsted',
    ],
    c: 2,
    e: 'Sentinel Lymph Node Biopsy (SLNB) mengidentifikasi KGB pertama drainase tumor memakai pewarna biru/radiokoloid; bila negatif, pasien terhindar dari morbiditas limfedema akibat diseksi KGB aksila penuh.',
  },
  // 43
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 50 tahun dengan massa payudara kanan yang kulitnya mengalami kemerahan luas, bengkak, hangat, nyeri, dan penebalan peau d\'orange mencakup > 1/3 luas payudara dalam waktu cepat 1 bulan, namun tidak membaik setelah 2 minggu pemberian antibiotik adekuat untuk mastitis. Diagnosis yang paling harus segera disingkirkan dengan biopsi kulit (punch biopsy) adalah?',
    o: [
      'Fibroadenoma raksasa',
      'Ca payudara inflamatorik',
      'Mastitis laktasional biasa',
      'Liponekrosis',
      'Eksema areola ringan',
    ],
    c: 1,
    e: 'Mastitis pada wanita tidak menyusui yang gagal membaik dengan antibiotik disertai eritema cepat dan peau d\'orange harus dicurigai sebagai Inflammatory Breast Cancer akibat invasi sel tumor ke pembuluh limfe dermis.',
  },
  // 44
  {
    topic: 'Bedah Umum',
    v: 'Laki-laki 42 tahun datang dengan benjolan lunak di leher belakang disertai nyeri berdenyut, kulit merah bengkak, dan beberapa lubang kecil multipel yang mengeluarkan pus (sieve-like / seperti sarang lebah) sejak 5 hari pada penderita DM tipe 2 tidak terkontrol. Diagnosis dan terapinya?',
    o: [
      'Karbunkel; insisi dan antibiotik IV',
      'Keloid; injeksi steroid',
      'Eritrasma; eritromisin topikal saja',
      'Lipoma; observasi',
      'Folikulitis ringan; salep hidrokortison',
    ],
    c: 0,
    e: 'Karbunkel adalah gabungan beberapa furunkel yang membentuk abses multilocular dengan banyak muara pus di jaringan subkutis tebal (sering di tengkuk penderita DM); wajib insisi drainase dan antibiotik.',
  },
  // 45
  {
    topic: 'Bedah Umum',
    v: 'Seorang pasien datang dengan bengkak kemerahan, hangat, dan sangat nyeri berdenyut pada lipatan sisi lateral kuku ibu jari kaki kanan setelah menggunting kuku terlalu pendek. Tampak jaringan granulasi menonjol dan pus keluar dari lipatan kuku. Diagnosis dan tindakan paling tepat?',
    o: [
      'Melanoma subungual; amputasi jari',
      'Paronikia akut; insisi drainase',
      'Veruka vulgaris; krioterapi',
      'Gout tofus; alopurinol',
      'Tinea unguium; antijamur oral 3 bulan',
    ],
    c: 1,
    e: 'Unguis incarnatus (kuku tumbuh ke dalam) memicu paronikia akut; ditangani dengan evakuasi pus dan ekstraksi parsial kuku tepi yang menusuk (roserplasty/partial nail avulsion) ditambah antibiotik bila ada selulitis.',
  },
  // 46
  {
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 48 tahun penderita penyakit ginjal kronis stadium 5 akan menjalani hemodialisis rutin. Dokter bedah vaskular membuat sambungan antara arteri radialis dan vena sefalika di pergelangan tangan non-dominan (Brescia-Cimino). Akses hemodialisis jangka panjang terbaik ini disebut?',
    o: [
      'Kateter vena sentral non-tunneled',
      'Akses intraoseus',
      'Vena seksi femoralis',
      'Fistula arteriovenosa',
      'Kateter Swan-Ganz',
    ],
    c: 3,
    e: 'AV fistula (Brescia-Cimino) merupakan akses vaskular jangka panjang terbaik untuk hemodialisis karena memiliki tingkat patensi tertinggi dan risiko infeksi serta trombosis paling rendah.',
  },
  // 47
  {
    topic: 'Bedah Toraks & Vaskular',
    v: 'Laki-laki 55 tahun perokok berat mengeluh nyeri hebat di dada yang menjalar ke punggung di antara kedua tulang belikat secara mendadak seperti tersayat pisau ("tearing pain") sejak 1 jam lalu. TD lengan kanan 190/110 mmHg sedangkan lengan kiri 130/80 mmHg, foto toraks tampak mediastinum melebar. Diagnosis emergensi paling mungkin?',
    o: [
      'Pneumotoraks ringan',
      'GERD berat',
      'Diseksi aorta akut',
      'Kostokondritis',
      'Infark miokard anterior tanpa komplikasi',
    ],
    c: 2,
    e: 'Nyeri dada mendadak seperti robek menjalar ke punggung disertai perbedaan tekanan darah > 20 mmHg antar lengan dan pelebaran mediastinum khas untuk diseksi aorta akut; target awal turunkan HR < 60 dan SBP 100–120 mmHg dengan beta-blocker IV (esmolol/labetalol).',
  },
  // 48
  {
    topic: 'Bedah Umum',
    v: 'Laki-laki 36 tahun datang pasca kecelakaan motor 2 minggu lalu mengeluh bahu kanan nyeri dan sulit diangkat ke samping (abduksi 0–15° gagal/terganggu) serta baal pada kulit di atas otot deltoid (regimental badge area) setelah dislokasi bahu anterior. Saraf yang cedera akibat dislokasi bahu anterior adalah?',
    o: [
      'Nervus aksilaris',
      'Nervus medianus',
      'Nervus torakalis longus',
      'Nervus radialis',
      'Nervus ulnaris',
    ],
    c: 0,
    e: 'Nervus aksilaris melingkari leher bedah humerus sehingga paling sering cedera pada dislokasi bahu anterior atau fraktur leher humerus, menyebabkan kelemahan abduksi bahu (m. deltoideus) dan baal area deltoid.',
  },
  // 49
  {
    topic: 'Bedah Umum',
    v: 'Perempuan 45 tahun pasca operasi mastektomi radikal dengan diseksi KGB aksila kanan mengeluh tulang belikat kanannya menonjol ke belakang seperti sayap (winged scapula) saat mendorong dinding dengan kedua telapak tangan ke depan. Saraf yang terpotong/cedera saat diseksi aksila adalah?',
    o: [
      'Nervus aksilaris',
      'Nervus torakalis longus',
      'Nervus radialis',
      'Nervus aksesorius saja',
      'Nervus frenikus',
    ],
    c: 1,
    e: 'Cedera nervus torakalis longus (sering terjadi saat diseksi aksila atau pemasangan WSD terlalu posterior) melumpuhkan otot serratus anterior sehingga muncul winged scapula.',
  },
  // 50
  {
    topic: 'Bedah Umum',
    v: 'Seorang pasien pasca operasi hemikolektomi kanan hari ke-4 mengalami demam 38,9°C, takikardia, nyeri perut menyeluruh yang makin hebat, bising usus menghilang, dan dari selang drain abdomen keluar cairan kecokelatan keruh bercampur isi usus. Komplikasi pascaoperasi yang terjadi adalah?',
    o: [
      'DVT tungkai',
      'Atelektasis paru',
      'Ileus fisiologis hari ke-1',
      'Kebocoran anastomosis usus',
      'Infeksi saluran kemih ringan',
    ],
    c: 3,
    e: 'Demam, peritonitis progresif, takikardia, dan keluarnya cairan feses/enterik dari drain pada hari ke-4 hingga ke-7 pasca reseksi usus sangat khas untuk kebocoran anastomosis usus.',
  },
];

export const BEDAH_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `bedah-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
