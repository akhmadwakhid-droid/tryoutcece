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
    topic: 'Kolik Bilier & Kolelitiasis',
    v: 'Perempuan 42 tahun bertubuh gemuk (IMT 30 kg/m²) datang dengan keluhan nyeri perut kanan atas dan ulu hati yang hilang timbul terutama 1–2 jam setelah makan makanan berlemak (gorengan/santan), bertahan 1–3 jam lalu mereda sendiri. Tidak ada demam dan sklera tidak ikterik. USG abdomen menunjukkan gambaran batu multipel hiperekoik dengan acoustic shadow di dalam kantong empedu berdinding tipis. Diagnosis paling tepat adalah?',
    o: [
      'Pankreatitis akut bilier',
      'Koledokolitiasis',
      'Kolesistitis akut kalkulus',
      'Kolangitis akut',
      'Kolelitiasis simtomatik',
    ],
    c: 4,
    e: 'Nyeri kolik pasca-makan berlemak tanpa demam, ikterus, maupun penebalan dinding empedu pada USG ("acoustic shadow") adalah ciri khas kolelitiasis simtomatik (kolik bilier).',
  },
  // 2
  {
    topic: 'Kolelitiasis Asimtomatik',
    v: 'Laki-laki 48 tahun menjalani USG general check-up dan ditemukan batu empedu soliter ukuran 8 mm di kantong empedu tanpa keluhan nyeri perut, mual, ataupun gangguan fungsi hati selama ini. Tata laksana yang paling tepat adalah?',
    o: [
      'Kolesistektomi laparoskopi cito',
      'Observasi tanpa operasi',
      'Antibiotik profilaksis 14 hari',
      'Drainase perkutan kantong empedu',
      'ERCP terapeutik',
    ],
    c: 1,
    e: 'Sebagian besar kolelitiasis asimtomatik (~80%) tetap tanpa gejala seumur hidup sehingga cukup diobservasi dan diedukasi bila muncul kolik bilier (kolesistektomi hanya pada indikasi khusus seperti porcelain gallbladder atau batu > 3 cm).',
  },
  // 3
  {
    topic: 'Kolesistitis Akut',
    v: 'Perempuan 45 tahun datang dengan nyeri perut kanan atas menetap > 8 jam menjalar ke bahu kanan disertai demam 38,6°C, mual, dan muntah. Pada palpasi kuadran kanan atas saat inspirasi dalam, pasien tiba-tiba menahan napas karena nyeri tajam (Murphy sign positif). Leukosit 15.600/µL, bilirubin normal. Temuan USG yang paling mengonfirmasi diagnosis kolesistitis akut kalkulus adalah?',
    o: [
      'Pneumoperitoneum di bawah diafragma',
      'Kalsifikasi difus pankreas',
      'Abses multipel di parenkim limpa',
      'Dilatasi duktus koledokus 15 mm dengan batu di distal',
      'Dinding menebal dan cairan perikolesistik',
    ],
    c: 4,
    e: 'Kolesistitis akut ditandai nyeri menetap > 6 jam, demam, leukositosis, Murphy sign (+), serta temuan USG penebalan dinding kandung empedu > 3–4 mm, cairan perikolesistik, dan batu yang menyumbat duktus sistikus.',
  },
  // 4
  {
    topic: 'Tata Laksana Kolesistitis Akut',
    v: 'Seorang pasien perempuan 47 tahun didiagnosis kolesistitis akut tanpa komplikasi. Tata laksana medis awal yang tepat sebelum dilakukan kolesistektomi laparoskopi dini (< 72 jam) adalah?',
    o: [
      'Spironolakton dan laktulosa',
      'Langsung berikan makanan tinggi lemak agar batu terdorong',
      'Puasa, hidrasi, analgesik, antibiotik IV',
      'Pemberian laksatif',
      'ERCP cito tanpa antibiotik',
    ],
    c: 2,
    e: 'Kolesistitis akut membutuhkan resusitasi cairan, istirahat saluran cerna, analgesik, dan antibiotik IV empiris terhadap Enterobacteriaceae/anaerob, dilanjutkan kolesistektomi laparoskopi dini.',
  },
  // 5
  {
    topic: 'Koledokolitiasis',
    v: 'Perempuan 50 tahun datang dengan nyeri perut kanan atas berulang disertai mata dan kulit menguning sejak 4 hari, urin berwarna gelap seperti teh, dan feses pucat seperti dempul (akolik), namun tidak ada demam ataupun menggigil. Lab: bilirubin total 6,8 mg/dL (direk 5,4 mg/dL), ALP 520 U/L, GGT 480 U/L, leukosit normal. USG menunjukkan pelebaran duktus koledokus (CBD) 11 mm. Diagnosis dan prosedur terapeutik utama adalah?',
    o: [
      'Pankreatitis kronis; enzim pankreas',
      'Sindrom Gilbert; edukasi',
      'Koledokolitiasis; ekstraksi ERCP',
      'Kolesistitis kronis; antibiotik oral saja',
      'Hepatitis A akut; istirahat di rumah',
    ],
    c: 2,
    e: 'Ikterus obstruktif (bilirubin direk tinggi, feses akolik, urin teh) dengan pelebaran CBD tanpa demam/sepsis mengarah pada koledokolitiasis; tata laksana standarnya adalah ekstraksi batu via ERCP diikuti kolesistektomi elektif.',
  },
  // 6
  {
    topic: 'Kolangitis Akut (Trias Charcot)',
    v: 'Laki-laki 63 tahun datang dengan demam tinggi menggigil (39,4°C), nyeri perut kanan atas, dan ikterus sejak 2 hari lalu (Trias Charcot). Tekanan darah 110/70 mmHg, nadi 112 ×/menit, leukosit 19.400/µL, bilirubin direk 6,2 mg/dL, ALP meningkat tajam. Diagnosis paling tepat adalah?',
    o: [
      'Kolangitis akut asendens',
      'Ulkus duodenum',
      'Abses amuba',
      'Kolesistitis tanpa obstruksi duktus',
      'Hepatitis B akut',
    ],
    c: 0,
    e: 'Trias Charcot (demam/menggigil, nyeri kuadran kanan atas, dan ikterus) merupakan gambaran klasik kolangitis akut akibat infeksi bakteri pada saluran empedu yang tersumbat.',
  },
  // 7
  {
    topic: 'Pentad Reynolds (Kolangitis Berat)',
    v: 'Perempuan 68 tahun dengan koledokolitiasis datang dengan demam 39,8°C, nyeri perut kanan atas, ikterus, tekanan darah 75/45 mmHg yang butuh vasopresor, dan penurunan kesadaran delirium (Pentad Reynolds). Selain resusitasi syok dan antibiotik spektrum luas IV segera, tindakan penyelamat nyawa yang wajib dilakukan sesegera mungkin adalah?',
    o: [
      'Parasentesis abdomen',
      'Pemberian asam ursodeoksikolat oral',
      'Observasi selama 1 minggu hingga demam turun',
      'Dekompresi / drainase bilier segera',
      'Hemodialisis cito',
    ],
    c: 3,
    e: 'Pentad Reynolds (Trias Charcot + syok/hipotensi + gangguan kesadaran) menandakan kolangitis akut derajat berat (Grade III Tokyo Guidelines) yang membutuhkan antibiotik IV dan dekompresi bilier darurat (ERCP atau PTBD) karena antibiotik saja tidak dapat menembus saluran empedu yang tersumbat.',
  },
  // 8
  {
    topic: 'Sindrom Mirizzi',
    v: 'Perempuan 54 tahun dengan riwayat batu empedu besar di infundibulum/leher kantong empedu (kantong Hartmann) datang dengan ikterus obstruktif dan nyeri kuadran kanan atas. MRCP menunjukkan batu besar di duktus sistikus/leher kandung empedu menekan duktus hepatikus komunis secara ekstrinsik sehingga duktus intrahepatik melebar sementara CBD distal normal. Kondisi ini dikenal sebagai?',
    o: [
      'Sindrom Budd-Chiari',
      'Sindrom Zollinger-Ellison',
      'Sindrom Mirizzi',
      'Sindrom Gilbert',
      'Sindrom Mallory-Weiss',
    ],
    c: 2,
    e: 'Sindrom Mirizzi terjadi akibat batu empedu yang terjepit di leher kantong empedu atau duktus sistikus menekan duktus hepatikus komunis dari luar sehingga menimbulkan ikterus obstruktif.',
  },
  // 9
  {
    topic: 'Kolesistitis Akalkulus',
    v: 'Laki-laki 65 tahun dirawat hari ke-10 di ICU pasca operasi jantung besar dengan ventilasi mekanik, nutrisi parenteral total, dan episode hipotensi berkepanjangan. Tiba-tiba pasien mengalami demam baru, leukositosis, dan nyeri tekan kanan atas saat sedasi dikurangi. USG menunjukkan distensi dan penebalan dinding kantong empedu dengan lumpur empedu (sludge) tanpa batu. Diagnosis kondisi berisiko perforasi tinggi ini adalah?',
    o: [
      'Kolelitiasis asimtomatik',
      'Divertikulitis',
      'Kista koledokus',
      'Kolesistitis akalkulus akut',
      'Kolitis pseudomembran',
    ],
    c: 3,
    e: 'Kolesistitis akalkulus akut terjadi pada pasien sakit kritis/ICU/luka bakar/puasa lama TPN akibat iskemia dan stasis bilier tanpa adanya batu; progresinya sangat cepat menuju gangren/perforasi sehingga butuh antibiotik dan kolesistektomi atau kolesistostomi perkutan segera.',
  },
  // 10
  {
    topic: 'Kolesistitis Emfisematosa',
    v: 'Laki-laki 67 tahun penderita DM tipe 2 tidak terkontrol datang dengan nyeri hebat kuadran kanan atas, demam tinggi, dan tanda sepsis. Foto polos abdomen dan CT menunjukkan adanya udara/gas di dalam dinding maupun lumen kantong empedu. Infeksi Clostridium perfringens/E. coli ini disebut?',
    o: [
      'Kolesistitis emfisematosa',
      'Kolik bilier sederhana',
      'Kista hidatidosa',
      'Porcelain gallbladder',
      'Pneumobilia pasca ERCP jinak',
    ],
    c: 0,
    e: 'Kolesistitis emfisematosa khas pada pria lansia penderita DM akibat bakteri pembentuk gas (Clostridium, E. coli) yang tampak sebagai gas di dinding/lumen kantong empedu; berisiko sangat tinggi mengalami gangren dan perforasi sehingga butuh kolesistektomi cito.',
  },
  // 11
  {
    topic: 'Porcelain Gallbladder',
    v: 'Perempuan 62 tahun menjalani foto polos dan CT abdomen karena keluhan nyeri pinggang, dan secara kebetulan ditemukan kalsifikasi intramural ekstensif pada dinding kantong empedu (porcelain gallbladder). Pertimbangan utama untuk merujuk pasien ini ke bedah digestif adalah?',
    o: [
      'Menyebabkan varises esofagus',
      'Risiko karsinoma kantong empedu',
      'Mencegah batu ginjal',
      'Menyebabkan pankreatitis herediter',
      'Risiko sirosis hepatis akut',
    ],
    c: 1,
    e: 'Kalsifikasi dinding kantong empedu (porcelain gallbladder), terutama kalsifikasi mukosa selektif, berkaitan dengan peningkatan risiko adenokarsinoma kantong empedu sehingga menjadi pertimbangan kolesistektomi profilaksis.',
  },
  // 12
  {
    topic: 'Hukum Courvoisier (Karsinoma Kaput Pankreas)',
    v: 'Laki-laki 64 tahun perokok berat datang dengan keluhan kulit dan mata kuning yang semakin pekat progresif selama 6 minggu disertai feses pucat dan penurunan berat badan 10 kg, namun TIDAK ada keluhan nyeri perut hebat maupun demam (painless jaundice). Pemeriksaan fisik menemukan kantong empedu teraba membesar dan tidak nyeri di kuadran kanan atas (Courvoisier sign positif). Diagnosis paling mungkin adalah?',
    o: [
      'Kolesistitis akut kalkulus',
      'Kolelitiasis tanpa komplikasi',
      'Hepatitis A akut',
      'Karsinoma kaput pankreas',
      'Abses hati amuba',
    ],
    c: 3,
    e: 'Sesuai Hukum Courvoisier, ikterus obstruktif tanpa nyeri disertai kantong empedu yang teraba membesar namun tidak nyeri (Courvoisier sign +) sangat mengarah pada obstruksi maligna distal (karsinoma kaput pankreas/kolangiokarsinoma distal/Ca ampula Vateri).',
  },
  // 13
  {
    topic: 'Kista Koledokus',
    v: 'Anak perempuan 7 tahun datang dengan keluhan nyeri perut kanan atas berulang, ikterus ringan hilang-timbul, dan teraba massa kistik di kuadran kanan atas abdomen. MRCP menunjukkan dilatasi fusiformis kongenital pada duktus koledokus. Tata laksana definitif untuk mencegah kolangitis berulang dan risiko kolangiokarsinoma di masa depan adalah?',
    o: [
      'Kolesistektomi saja tanpa menyentuh duktus',
      'Antibiotik oral jangka panjang saja',
      'Observasi sampai usia 40 tahun',
      'Eksisi kista dan hepatikojejunostomi',
      'Pemberian asam ursodeoksikolat seumur hidup',
    ],
    c: 3,
    e: 'Trias klasik kista koledokus adalah nyeri perut, ikterus, dan massa kuadran kanan atas; tipe I paling sering (dilatasi fusiformis/sakular CBD). Eksisi kista lengkap dengan hepatikojejunostomi Roux-en-Y wajib dilakukan untuk menghilangkan risiko keganasan bilier.',
  },
  // 14
  {
    topic: 'Pankreatitis Akut: Diagnosis',
    v: 'Laki-laki 46 tahun peminum alkohol berat datang dengan nyeri epigastrium hebat mendadak seperti ditusuk-tusuk yang menembus hingga ke punggung, agak berkurang bila membungkuk ke depan, disertai mual dan muntah berulang. Amilase serum meningkat 5× batas atas normal dan lipase serum meningkat 6× batas atas normal. Berdasarkan kriteria Atlanta yang direvisi, diagnosis pankreatitis akut sudah dapat ditegakkan dengan?',
    o: [
      'Endoskopi kolonoskopi',
      'Minimal 2 dari 3 kriteria klinis-lab-imaging',
      'Wajib menunggu hasil CT scan dengan kontras pada jam ke-1',
      'Hanya peningkatan leukosit saja',
      'Harus ada ikterus dan demam',
    ],
    c: 1,
    e: 'Diagnosis pankreatitis akut (kriteria Atlanta) membutuhkan ≥ 2 dari 3 komponen: (1) nyeri abdomen khas pankreatitis, (2) amilase dan/atau lipase ≥ 3× batas atas normal, (3) bukti pencitraan (USG/CT/MRI).',
  },
  // 15
  {
    topic: 'Etiologi Pankreatitis Akut',
    v: 'Secara epidemiologis di seluruh dunia termasuk Indonesia, dua penyebab tersering yang menyumbang sekitar 70–80% seluruh kasus pankreatitis akut adalah?',
    o: [
      'Batu empedu dan konsumsi alkohol berat',
      'Hiperkalsemia dan lupus',
      'Sengatan kalajengking dan keganasan',
      'Infeksi virus mumps dan trauma tumpul',
      'Obat metotreksat dan hipotermia',
    ],
    c: 0,
    e: 'Dua etiologi tersering pankreatitis akut adalah obstruksi batu empedu (gallstone pancreatitis) dan alkohol; penyebab lain penting meliputi hipertrigliseridemia (> 1.000 mg/dL), pasca-ERCP, obat-obatan, dan hiperkalsemia.',
  },
  // 16
  {
    topic: 'Tatalaksana Awal Pankreatitis Akut',
    v: 'Seorang perempuan 48 tahun dirawat di ruang akut dengan pankreatitis akut bilier (TD 105/65 mmHg, nadi 110 ×/menit, hematokrit 48%, BUN 26 mg/dL). Tiga pilar tata laksana suportif terpenting dalam 24–48 jam pertama adalah?',
    o: [
      'Diuretik furosemid dosis tinggi',
      'Steroid dosis pulse',
      'Operasi pankreatektomi segera',
      'Antibiotik karbapenem profilaksis pada semua kasus dan puasa ketat 3 minggu',
      'Resusitasi cairan, analgesik, nutrisi dini',
    ],
    c: 4,
    e: 'Terapi utama pankreatitis akut dini adalah resusitasi cairan intravena (Ringer Laktat dinilai unggul mengurangi SIRS dibanding NaCl 0,9% berlebih), analgesia adekuat, dan pemberian makan oral/enteral dini secepat nyeri/muntah terkendali (antibiotik TIDAK diberikan profilaksis jika tanpa infeksi terbukti).',
  },
  // 17
  {
    topic: 'Tanda Perdarahan Retroperitoneal Pankreatitis',
    v: 'Pasien pankreatitis nekrotikans berat hari ke-3 menunjukkan bercak ekimosis kebiruan di sekitar umbilikus dan di daerah pinggang (flank) kiri-kanan. Kedua tanda klinis klasik ini berturut-turut disebut?',
    o: [
      'Murphy sign dan Rovsing sign',
      'Courvoisier sign dan Blumberg sign',
      'Cullen sign dan Grey Turner sign',
      'Kehr sign dan Psoas sign',
      'Chvostek sign dan Trousseau sign',
    ],
    c: 2,
    e: 'Cullen sign adalah diskolorasi kebiruan periumbilikal dan Grey Turner sign pada area flank/pinggang akibat perdarahan retroperitoneal (pankreatitis hemoragik atau ruptur KET).',
  },
  // 18
  {
    topic: 'Pankreatitis Akut Hipertrigliseridemia',
    v: 'Laki-laki 37 tahun penderita DM tipe 2 dan dislipidemia familial datang dengan pankreatitis akut; serum darah tampak keruh seperti susu (lipemic). Kadar trigliserida serum mencapai 2.450 mg/dL. Terapi spesifik untuk menurunkan trigliserida secara cepat pada fase akut adalah?',
    o: [
      'Antibiotik oral',
      'Infus insulin atau plasmaferesis',
      'Statin dosis tunggal oral saja',
      'Asam nikotinat dosis tinggi',
      'Kolestiramin',
    ],
    c: 1,
    e: 'Hipertrigliseridemia > 1.000 mg/dL memicu pankreatitis akut akibat pelepasan asam lemak bebas toksik oleh lipase; insulin IV mengaktifkan lipoprotein lipase (LPL) yang cepat memecah trigliserida menjadi < 500 mg/dL.',
  },
  // 19
  {
    topic: 'Antibiotik pada Pankreatitis Akut',
    v: 'Laki-laki 52 tahun mengalami pankreatitis akut derajat sedang dengan demam subfebris 37,9°C pada hari ke-2 dan leukosit 14.000/µL (respon SIRS), tanpa tanda kolangitis dan CT scan belum menunjukkan nekrosis terinfeksi. Kebijakan penggunaan antibiotik yang tepat adalah?',
    o: [
      'Tunda antibiotik bila tanpa bukti infeksi',
      'Berikan amfoterisin B',
      'Berikan metronidazol dosis tunggal',
      'Wajib berikan meropenem profilaksis pada semua pankreatitis akut',
      'Berikan seftriakson oral selama 1 bulan',
    ],
    c: 0,
    e: 'SIRS steril pada hari-hari pertama pankreatitis sering menyerupai infeksi; pedoman terkini melarang pemberian antibiotik profilaksis rutin pada pankreatitis akut (termasuk nekrosis steril) dan hanya memberikannya bila ada infeksi ekstra-pankreatik atau bukti nekrosis pankreas terinfeksi.',
  },
  // 20
  {
    topic: 'Komplikasi: Pseudokista Pankreas',
    v: 'Seorang pasien pasca pankreatitis akut berat 5 minggu lalu kembali datang dengan rasa penuh di epigastrium, cepat kenyang, dan teraba massa kistik di perut atas. CT scan menunjukkan kumpulan cairan homogen berbatas kapsul fibrosa jelas berukuran 7 cm di belakang lambung tanpa nekrosis padat di dalamnya. Komplikasi ini adalah?',
    o: [
      'Kista ginjal',
      'Abses hepar',
      'Aneurisma aorta abdominal',
      'Pseudokista pankreas',
      'Divertikulum Meckel',
    ],
    c: 3,
    e: 'Pseudokista pankreas terbentuk ≥ 4 minggu pasca pankreatitis akut berupa koleksi cairan kaya enzim pankreas berdinding jaringan fibrosa/granulasi (tanpa epitel sejati); bila simtomatik atau membesar dilakukan drainase endoskopis (sistogastrostomi).',
  },
  // 21
  {
    topic: 'Pankreatitis Nekrotikans Terinfeksi',
    v: 'Pasien pankreatitis nekrotikans minggu ke-3 mengalami perburukan demam tinggi, sepsis, dan CT scan abdomen dengan kontras menunjukkan gelembung gas di dalam area nekrosis pankreas (walled-off necrosis). Langkah manajemen yang paling tepat adalah?',
    o: [
      'Pemberian laktulosa',
      'Parasentesis diagnostik',
      'Terapi enzim pankreas oral saja',
      'Lanjutkan puasa tanpa antibiotik',
      'Antibiotik penetrasi pankreas dan drainase',
    ],
    c: 4,
    e: 'Gas dalam jaringan nekrotik pankreas merupakan tanda patognomonik nekrosis terinfeksi; ditata laksana dengan antibiotik penetrasi baik (meropenem/imipenem) dan step-up drainage (drainase perkutan/endoskopis terlebih dahulu sebelum nekrosektomi).',
  },
  // 22
  {
    topic: 'Pankreatitis Kronis',
    v: 'Laki-laki 54 tahun dengan riwayat konsumsi alkohol berat selama 25 tahun datang dengan nyeri epigastrium kronis berulang, penurunan berat badan, feses berminyak mengambang sulit disiram (steatore), serta diabetes melitus awitan baru. Foto polos abdomen menunjukkan kalsifikasi difus di sepanjang area pankreas. Terapi definitif untuk mengatasi steatore adalah?',
    o: [
      'Antibiotik seumur hidup',
      'Kolektomi total',
      'Metformin saja tanpa enzim',
      'Kortikosteroid dosis tinggi',
      'Pantang alkohol dan enzim pankreas',
    ],
    c: 4,
    e: 'Triad klasik pankreatitis kronis adalah kalsifikasi pankreas, steatore (insufisiensi eksokrin), dan diabetes melitus (insufisiensi endokrin). Terapinya meliputi stop alkohol/rokok, manajemen nyeri, dan suplementasi enzim pankreas.',
  },
  // 23
  {
    topic: 'Batu Empedu vs Pankreatitis Bilier & Kolesistektomi',
    v: 'Perempuan 43 tahun dirawat karena pankreatitis akut bilier derajat ringan (akibat batu empedu kecil multipel di kantong empedu) yang kini pada hari ke-4 sudah bebas nyeri, amilase normal, dan dapat makan oral dengan baik. Kapan waktu terbaik melakukan kolesistektomi untuk mencegah serangan ulang pankreatitis?',
    o: [
      'Menunggu 1 tahun kemudian',
      'Cukup minum antasida',
      'Tidak perlu kolesistektomi seumur hidup',
      'Selama rawat inap yang sama',
      'Dilakukan segera di tengah syok berat',
    ],
    c: 3,
    e: 'Pada pankreatitis bilier derajat ringan, kolesistektomi laparoskopi dianjurkan dilakukan selama perawatan rumah sakit yang sama (same-admission cholecystectomy) guna mencegah kekambuhan pankreatitis yang mencapai 30%.',
  },
  // 24
  {
    topic: 'Kolangiokarsinoma (Tumor Klatskin)',
    v: 'Laki-laki 60 tahun dengan riwayat kolangitis sklerosing primer datang dengan ikterus obstruktif progresif, penurunan BB, dan gatal hebat. MRCP menunjukkan pelebaran duktus biliaris intrahepatik lobus kanan dan kiri akibat massa di bifurkasio duktus hepatikus komunis, sementara CBD distal dan kantong empedu tampak kolaps/normal. Tumor ini disebut?',
    o: [
      'Kolangiokarsinoma',
      'Hepatoblastoma',
      'Insulinoma',
      'Tumor GIST gaster',
      'Adenoma hepatoseluler',
    ],
    c: 0,
    e: 'Tumor Klatskin adalah kolangiokarsinoma perihilar pada percabangan duktus hepatikus kanan dan kiri yang menimbulkan dilatasi duktus intrahepatik bilateral dengan kantong empedu kolaps.',
  },
  // 25
  {
    topic: 'Penanda Tumor Pankreas & Bilier',
    v: 'Pemeriksaan penanda tumor serum yang paling sering digunakan sebagai penunjang diagnosis, pemantauan respons terapi, dan deteksi kekambuhan pada adenokarsinoma pankreas serta kolangiokarsinoma adalah?',
    o: [
      'CA-125',
      'PSA',
      'CA 19-9',
      'Beta-hCG',
      'Alpha-Fetoprotein (AFP)',
    ],
    c: 2,
    e: 'CA 19-9 merupakan penanda tumor utama untuk kanker pankreas dan traktus bilier (walaupun dapat meningkat palsu pada kolestasis berat dan tidak sensitif pada individu dengan golongan darah Lewis negatif).',
  },
  // 26
  {
    topic: 'Skor Ranson / BISAP Pankreatitis',
    v: 'Dalam evaluasi pankreatitis akut saat pasien masuk IGD menggunakan skor BISAP (Bedside Index for Severity in Acute Pancreatitis), komponen yang dinilai meliputi?',
    o: [
      'Bilirubin, Albumin, Asites, INR, Ensefalopati',
      'BUN, kesadaran, SIRS, usia, efusi pleura',
      'Hemoglobin, Trombosit, Natrium, Kalium, Klorida',
      'SGOT, SGPT, ALP, GGT, LDH saja',
      'Kreatinin, Asam urat, Kolesterol, LDL, HDL',
    ],
    c: 1,
    e: 'BISAP menilai 5 faktor dalam 24 jam pertama untuk memprediksi mortalitas dan keparahan pankreatitis akut: BUN > 25, Impaired mental status, SIRS ≥ 2, Age > 60, Pleural effusion.',
  },
  // 27
  {
    topic: 'Pankreatitis Autoimun',
    v: 'Laki-laki 62 tahun datang dengan ikterus tanpa nyeri dan pembesaran difus pankreas berbentuk menyerupai sosis ("sausage-shaped pancreas") pada CT scan sehingga awalnya dicurigai kanker pankreas. Biopsi tidak menunjukkan keganasan melainkan infiltrat limfoplasmasitik dengan fibrosis storiform, dan kadar IgG4 serum sangat tinggi. Terapi responsif utama penyakit ini adalah?',
    o: [
      'Kemoterapi gemcitabine',
      'Operasi Whipple segera',
      'Asam ursodeoksikolat tunggal',
      'Metronidazol',
      'Kortikosteroid oral',
    ],
    c: 4,
    e: 'Pankreatitis autoimun tipe 1 merupakan bagian dari penyakit terkait IgG4 dengan gambaran klasik "sausage-shaped pancreas" yang sering menyerupai Ca pankreas namun memberikan respons dramatis terhadap terapi steroid.',
  },
  // 28
  {
    topic: 'Lipase vs Amilase Serum',
    v: 'Seorang pasien datang dengan nyeri epigastrium sejak 3 hari lalu yang kini mulai mereda. Dokter ingin memeriksa enzim pankreas untuk memastikan kecurigaan pankreatitis akut. Mengapa pemeriksaan lipase serum lebih dipilih daripada amilase?',
    o: [
      'Lipase tidak memerlukan darah vena',
      'Lipase hanya dihasilkan oleh kelenjar ludah',
      'Lipase turun lebih cepat dalam 6 jam',
      'Lipase lebih spesifik dan bertahan lama',
      'Amilase tidak pernah meningkat pada pankreatitis',
    ],
    c: 3,
    e: 'Lipase memiliki sensitivitas dan spesifisitas lebih tinggi untuk pankreatitis akut (amilase bisa meningkat pada parotitis, kehamilan ektopik, perforasi usus) serta bertahan tinggi lebih lama (hingga 8–14 hari).',
  },
  // 29
  {
    topic: 'Pankreatitis Akut Pasca-ERCP',
    v: 'Seorang perempuan 39 tahun dengan disfungsi sfingter Oddi akan menjalani prosedur ERCP. Untuk menurunkan risiko terjadinya pankreatitis akut pasca-ERCP (post-ERCP pancreatitis), obat profilaksis sederhana yang direkomendasikan sebelum/sesudah tindakan adalah?',
    o: [
      'Supositoria OAINS rektal',
      'Furosemid IV',
      'Deksametason oral rutin',
      'Parasetamol oral dosis tinggi',
      'Omeprazol oral',
    ],
    c: 0,
    e: 'Pemberian OAINS rektal (Indometasin atau Diklofenak 100 mg supositoria) peri-prosedural terbukti menurunkan insidensi pankreatitis pasca-ERCP secara signifikan (serta pemasangan stent duktus pankreas pada kasus risiko tinggi).',
  },
  // 30
  {
    topic: 'Kolesistokinin (CCK) Fisiologi',
    v: 'Setelah seseorang mengonsumsi makanan berlemak, sel-sel enteroendokrin duodenum melepaskan hormon yang merangsang kontraksi kantong empedu, relaksasi sfingter Oddi, dan sekresi enzim pankreas kaya zimogen. Hormon tersebut adalah?',
    o: [
      'Glukagon',
      'Somatostatin',
      'Aldosteron',
      'Kolesistokinin',
      'Gastrin',
    ],
    c: 3,
    e: 'Lemak dan asam amino di duodenum menstimulasi pelepasan Kolesistokinin (CCK) yang mengontraksikan kantong empedu, merelaksasi sfingter Oddi, dan merangsang sekresi enzim pankreas.',
  },
  // 31
  {
    topic: 'Sekretin Fisiologi',
    v: 'Hormon duodenum yang dilepaskan sebagai respons terhadap masuknya kimus asam (pH < 4,5) dan berfungsi merangsang sel duktal pankreas serta saluran empedu menyekresikan cairan kaya bikarbonat (HCO₃⁻) untuk menetralkan asam lambung adalah?',
    o: [
      'Gastrin',
      'Ghrelin',
      'Sekretin',
      'Motilin',
      'Kolesistokinin',
    ],
    c: 2,
    e: 'Sekretin dilepaskan oleh sel S duodenum akibat rangsangan asam dan memicu sekresi air serta bikarbonat oleh sel duktal pankreas sekaligus menghambat sekresi asam lambung.',
  },
  // 32
  {
    topic: 'Atresia Bilier pada Bayi',
    v: 'Bayi usia 5 minggu dibawa karena kuning yang menetap sejak usia 2 minggu, urin kuning pekat menodai popok, dan tinja berwarna pucat seperti dempul (akolik) terus-menerus. Bilirubin total 11 mg/dL, bilirubin direk 8,2 mg/dL, GGT 640 U/L. Diagnosis yang harus segera dipikirkan dan ditangani dengan operasi Kasai sebelum usia 60 hari adalah?',
    o: [
      'Inkompatibilitas ABO ringan',
      'Breast milk jaundice',
      'Ikterus fisiologis neonatorum',
      'Atresia bilier ekstrahepatik',
      'Sindrom Gilbert',
    ],
    c: 3,
    e: 'Ikterus kolestatik persisten > 2 minggu pada bayi dengan tinja akolik, urin gelap, dan hiperbilirubinemia direk harus segera dievaluasi untuk atresia bilier; portoenterostomi Kasai paling berhasil bila dikerjakan sebelum usia 60 hari.',
  },
  // 33
  {
    topic: 'Kolesistektomi & Diare Asam Empedu',
    v: 'Perempuan 46 tahun menjalani kolesistektomi laparoskopi 3 bulan lalu untuk batu empedu. Kini batu sudah hilang, namun ia mengeluh diare cair kronis terutama segera setelah makan (post-cholecystectomy diarrhea) tanpa darah ataupun demam. Terapi yang paling efektif mengatasi gejala ini adalah?',
    o: [
      'Pengikat asam empedu',
      'Metronidazol',
      'Antibiotik siprofloksasin',
      'Kolesistektomi ulang',
      'Suplemen besi',
    ],
    c: 0,
    e: 'Hilangnya kantong empedu membuat aliran asam empedu langsung kontinu ke usus sehingga kelebihan asam empedu di kolon merangsang sekresi air (bile acid diarrhea); responsif baik terhadap kolestiramin.',
  },
  // 34
  {
    topic: 'Polip Kantong Empedu',
    v: 'Pada USG abdomen seorang laki-laki 51 tahun ditemukan polip soliter pada dinding kantong empedu berukuran 13 mm (≥ 10 mm), sessile, tanpa acoustic shadow. Tata laksana yang direkomendasikan adalah?',
    o: [
      'ERCP',
      'Observasi tanpa tindak lanjut',
      'Kolesistektomi karena berisiko ganas',
      'Pemberian asam ursodeoksikolat',
      'Biopsi jarum transhepatik',
    ],
    c: 2,
    e: 'Polip kantong empedu berukuran ≥ 10 mm memiliki risiko signifikan adenokarsinoma kantong empedu sehingga menjadi indikasi kolesistektomi.',
  },
  // 35
  {
    topic: 'Koledokolitiasis Pasca-Kolesistektomi',
    v: 'Seorang pasien yang sudah menjalani kolesistektomi 4 tahun lalu datang dengan kolik bilier, ikterus obstruktif, dan batu di dalam CBD pada MRCP. Istilah untuk batu CBD yang ditemukan > 2 tahun setelah kolesistektomi (terbentuk de novo di saluran empedu) adalah?',
    o: [
      'Batu rekuren',
      'Pneumobilia',
      'Kista koledokus',
      'Batu residual',
      'Sindrom Mirizzi',
    ],
    c: 0,
    e: 'Batu saluran empedu yang terdeteksi < 2 tahun pascakolesistektomi umumnya dianggap batu tertinggal (retained), sedangkan bila muncul > 2 tahun dianggap batu rekuren (terbentuk primer di CBD).',
  },
  // 36
  {
    topic: 'Ikterus Hemolitik vs Obstruktif',
    v: 'Seorang pasien mengeluh kuning di mata dengan hasil bilirubin total 4,5 mg/dL, bilirubin direk 0,4 mg/dL, bilirubin indirek 4,1 mg/dL, SGOT/SGPT/ALP normal, urobilinogen urin meningkat, dan bilirubin urin negatif. Pola kelainan laboratorium ini khas untuk?',
    o: [
      'Kolangitis akut',
      'Ikterus prehepatik',
      'Kanker kaput pankreas',
      'Ikterus obstruktif pascahepatik',
      'Sirosis dekompensata lanjut',
    ],
    c: 1,
    e: 'Bilirubin indirek tidak larut air sehingga tidak diekskresikan ke urin (bilirubin urin negatif); peningkatan bilirubin indirek dominan dengan fungsi hati dan ALP normal khas pada hemolisis atau sindrom Gilbert.',
  },
  // 37
  {
    topic: 'Pneumobilia (Udara di Saluran Empedu)',
    v: 'Laki-laki 72 tahun dengan riwayat batu empedu besar kronis datang dengan muntah-muntah hebat, nyeri perut kolik, dan distensi abdomen (obstruksi usus halus). Foto polos abdomen menunjukkan dilatasi loop usus halus, kalsifikasi batu ektopik di kuadran kanan bawah (ileum terminal), dan udara di percabangan saluran empedu sentral (pneumobilia). Trias Rigler ini menunjukkan?',
    o: [
      'Ileus batu empedu',
      'Volvulus sigmoid',
      'Intususepsi anak',
      'Kolangitis emfisematosa',
      'Kolesistitis tanpa obstruksi',
    ],
    c: 0,
    e: 'Trias Rigler (pneumobilia, obstruksi usus halus, dan batu empedu ektopik) adalah tanda klasik gallstone ileus akibat batu besar menembus dinding kantong empedu masuk ke duodenum (fistula kolesistoduodenal) dan menyumbat katup ileosekal.',
  },
  // 38
  {
    topic: 'Pankreas Divisum',
    v: 'Pasien dewasa muda mengalami pankreatitis akut berulang idiopatik. MRCP menunjukkan anomali kongenital tersering pankreas di mana duktus pankreatikus dorsal dan ventral gagal berfusi saat embriogenesis sehingga sebagian besar cairan pankreas mengalir melalui duktus aksesorius Santorini ke papila minor. Anomali ini adalah?',
    o: [
      'Atresia duodenum',
      'Duplikasi lambung',
      'Pancreas divisum',
      'Pankreas anularis',
      'Kista koledokus',
    ],
    c: 2,
    e: 'Pancreas divisum adalah kelainan kongenital duktus pankreatikus tersering akibat kegagalan fusi duktus dorsal dan ventral sehingga drainase mayoritas pankreas melewati papila minor yang relatif sempit.',
  },
  // 39
  {
    topic: 'Pankreas Anularis',
    v: 'Bayi baru lahir mengalami muntah proyektil mengandung empedu segera setelah menyusu. Foto polos abdomen menunjukkan gambaran klasik "double bubble sign". Selain atresia duodenum, kelainan kongenital pankreas yang melingkari dan menyumbat duodenum pars desendens adalah?',
    o: [
      'Pankreas anularis',
      'Pseudokista pankreas',
      'Pancreas divisum',
      'Kista duktus tiroglosus',
      'Insulinoma kongenital',
    ],
    c: 0,
    e: 'Pankreas anularis membentuk cincin jaringan pankreas yang mengelilingi duodenum pars kedua dan dapat menyebabkan obstruksi duodenum parsial/total dengan tanda double bubble pada foto polos.',
  },
  // 40
  {
    topic: 'Asam Empedu Primer vs Sekunder',
    v: 'Asam empedu primer disintesis dari kolesterol di hati lalu didekonjugasi/dehidroksilasi oleh bakteri usus menjadi asam empedu sekunder. Dua asam empedu primer yang dibentuk di hepatosit adalah?',
    o: [
      'Bilirubin dan biliverdin',
      'Amilase dan lipase',
      'Asam deoksikolat dan asam litokolat',
      'Asam ursodeoksikolat dan asam palmitat',
      'Asam kolat dan asam kenodeoksikolat',
    ],
    c: 4,
    e: 'Hepatosit mensintesis asam empedu primer yaitu asam kolat dan asam kenodeoksikolat; di usus bakteri mengubahnya menjadi asam empedu sekunder (asam deoksikolat dan asam litokolat).',
  },
  // 41
  {
    topic: 'Asites Pankreatik',
    v: 'Seorang pasien pasca pankreatitis akut/trauma pankreas datang dengan asites progresif. Analisis cairan asites menunjukkan SAAG < 1,1 g/dL, protein cairan asites tinggi (> 3,0 g/dL), dan kadar amilase cairan asites sangat tinggi (> 1.000 U/L, jauh di atas amilase serum). Etiologi asites ini adalah?',
    o: [
      'Sirosis hepatis kompensata',
      'Asites pankreatik',
      'Peritonitis bakterial spontan',
      'Gagal jantung kongestif',
      'Sindrom nefrotik',
    ],
    c: 1,
    e: 'SAAG rendah dengan amilase cairan asites sangat tinggi (> 1.000 U/L dan melebihi rasio serum) menegakkan asites pankreatik akibat disrupsi duktus pankreatikus atau kebocoran pseudokista.',
  },
  // 42
  {
    topic: 'Tumor Neuroendokrin Pankreas: Insulinoma',
    v: 'Perempuan 38 tahun mengalami episode lemas, gemetar, keringat dingin, dan bingung berulang terutama saat puasa pagi hari, yang membaik segera setelah minum teh manis. Saat serangan, glukosa darah 38 mg/dL, kadar insulin serum tinggi, dan C-peptide meningkat (triad Whipple). Diagnosis tumor pankreas ini adalah?',
    o: [
      'VIPoma',
      'Adenokarsinoma pankreas',
      'Glukagonoma',
      'Gastrinoma',
      'Insulinoma',
    ],
    c: 4,
    e: 'Triad Whipple (gejala hipoglikemia, glukosa darah rendah saat gejala, dan perbaikan setelah pemberian glukosa) dengan insulin & C-peptide endogen tinggi menandakan insulinoma (C-peptide rendah bila akibat suntikan insulin eksogen).',
  },
  // 43
  {
    topic: 'VIPoma (Sindrom Verner-Morrison)',
    v: 'Laki-laki 50 tahun mengeluh diare cair profuse masif (volume > 3 L/hari) yang tetap berlangsung meski pasien berpuasa total (diare sekretorik), disertai hipokalemia berat (K⁺ 2,3 mEq/L) dan aklorhidria. Diagnosis tumor neuroendokrin pankreas dengan sindrom WDHA adalah?',
    o: [
      'Glukagonoma',
      'Somatostatinoma',
      'VIPoma',
      'Tumor Klatskin',
      'Insulinoma',
    ],
    c: 2,
    e: 'VIPoma menimbulkan sindrom WDHA (Watery Diarrhea, Hypokalemia, Achlorhydria) akibat hipersekresi Vasoactive Intestinal Peptide oleh tumor sel pulau pankreas.',
  },
  // 44
  {
    topic: 'Glukagonoma',
    v: 'Perempuan 56 tahun datang dengan ruam kulit kemerahan melepuh bermigrasi dan berkrusta di area perineum, selangkangan, dan tungkai (necrolytic migratory erythema), disertai diabetes melitus awitan baru, glositis, dan penurunan berat badan. Tumor pankreas yang mensekresikan hormon ini adalah?',
    o: [
      'Feokromositoma',
      'Karsinoid apendiks',
      'Insulinoma',
      'Gastrinoma',
      'Glukagonoma',
    ],
    c: 4,
    e: 'Glukagonoma (tumor sel alfa pankreas) khas menampilkan ruam patognomonik necrolytic migratory erythema disertai hiperglikemia/DM ringan, anemia, penurunan berat badan, dan stomatitis/glositis.',
  },
  // 45
  {
    topic: 'Kolesistitis Kronis & Kolik Berulang',
    v: 'Perempuan 49 tahun sering mengalami serangan kolik bilier berulang selama 1 tahun terakhir. USG memperlihatkan kantong empedu mengecil dengan dinding menebal fibrotik berisi batu multipel, tanpa tanda peradangan akut saat ini dan fungsi hati normal. Terapi definitif pilihan terbaik adalah?',
    o: [
      'Observasi seumur hidup',
      'ERCP darurat',
      'Metronidazol oral',
      'Antibiotik IV 14 hari',
      'Kolesistektomi',
    ],
    c: 4,
    e: 'Kolesistitis kronis akibat iritasi batu berulang disertai kolik simtomatik diterapi definitif dengan kolesistektomi laparoskopi elektif.',
  },
  // 46
  {
    topic: 'MRCP vs ERCP untuk Diagnostik',
    v: 'Seorang pasien perempuan 38 tahun dicurigai memiliki koledokolitiasis dengan probabilitas sedang (bilirubin total 2,1 mg/dL, CBD 7 mm pada USG, batu belum terlihat jelas). Mengingat ERCP memiliki risiko komplikasi seperti pankreatitis dan perdarahan, pemeriksaan pencitraan non-invasif pilihan pertama untuk memastikan adanya batu saluran empedu sebelum tindakan invasif adalah?',
    o: [
      'Laparotomi eksplorasi',
      'MRCP atau EUS',
      'Foto polos abdomen',
      'Kolonoskopi',
      'Barium enema',
    ],
    c: 1,
    e: 'Untuk pasien dengan kecurigaan koledokolitiasis probabilitas sedang, MRCP atau EUS merupakan pemeriksaan konfirmasi non-invasif/minimal invasif pilihan dengan akurasi sangat tinggi sebelum memutuskan ERCP terapeutik.',
  },
  // 47
  {
    topic: 'Pankreatitis Akut Induksi Obat',
    v: 'Seorang pasien HIV atau pasien IBD mengalami pankreatitis akut tanpa batu empedu dan tanpa konsumsi alkohol maupun hipertrigliseridemia. Obat-obatan berikut yang paling dikenal dapat memicu pankreatitis akut adalah?',
    o: [
      'Loratadin',
      'Azatioprin, asam valproat, furosemid',
      'Parasetamol dosis biasa dan Amoksisilin',
      'Antasida magnesium',
      'Vitamin C dan Zinc',
    ],
    c: 1,
    e: 'Obat klasik pemicu pankreatitis akut (drug-induced pancreatitis) antara lain azatioprin/6-MP, asam valproat, didanosin, pentamidin, furosemid, tiazid, sulfonamid, dan inhibitor DPP-4/GLP-1.',
  },
  // 48
  {
    topic: 'Komplikasi Pankreatitis: Hipokalsemia',
    v: 'Pada pasien pankreatitis akut berat yang mengalami nekrosis lemak peripankreatik luas, dapat terjadi penurunan kadar kalsium serum (hipokalsemia dengan Chvostek/Trousseau sign +). Mekanisme utama terjadinya hipokalsemia pada pankreatitis akut berat adalah?',
    o: [
      'Kelebihan vitamin D',
      'Hipersekresi paratiroid berlebihan',
      'Gagal hati akut',
      'Saponifikasi kalsium di jaringan nekrosis',
      'Peningkatan absorpsi kalsium usus',
    ],
    c: 3,
    e: 'Enzim lipase yang keluar merusak jaringan lemak di sekitar pankreas menghasilkan asam lemak bebas yang mengikat kalsium membentuk sabun kalsium tak larut (saponifikasi) sehingga kalsium serum turun.',
  },
  // 49
  {
    topic: 'Sfingterotomi Endoskopis & Komplikasi',
    v: 'Laki-laki 52 tahun menjalani ERCP dan sfingterotomi untuk ekstraksi batu CBD. Beberapa jam pasca tindakan ia mengeluh nyeri epigastrium hebat menjalar ke punggung dengan peningkatan amilase dan lipase > 5× normal tanpa udara bebas subdiafragma. Komplikasi tersering ERCP yang dialami pasien adalah?',
    o: [
      'Peritonitis TB',
      'Pneumotoraks',
      'Pankreatitis pasca-ERCP',
      'Varises esofagus pecah',
      'Infark miokard akut',
    ],
    c: 2,
    e: 'Pankreatitis akut pasca-ERCP (PEP) merupakan komplikasi tersering pasca-ERCP (~3–10%) akibat trauma termal/mekanis papila atau injeksi kontras ke duktus pankreatikus.',
  },
  // 50
  {
    topic: 'Garam Empedu & Absorpsi Vitamin',
    v: 'Pasien dengan obstruksi bilier kronis atau pasca reseksi ileum terminal ekstensif (tempat reabsorpsi garam empedu) berisiko mengalami gangguan penyerapan nutrisi spesifik sehingga muncul mudah memar (PT/INR memanjang) dan osteomalasia. Nutrisi yang mengalami malabsorpsi adalah?',
    o: [
      'Glukosa sederhana',
      'Vitamin larut lemak (ADEK)',
      'Vitamin B dan Vitamin C',
      'Asam amino esensial saja',
      'Natrium dan kalium',
    ],
    c: 1,
    e: 'Garam empedu membentuk misel untuk emulsifikasi dan penyerapan trigliserida serta vitamin larut lemak (A, D, E, K); kekurangannya menimbulkan steatore dan defisiensi vitamin A, D, E, K.',
  },
];

export const GEH_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `geh-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
