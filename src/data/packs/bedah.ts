import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const BEDAH_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 22 tahun datang dengan nyeri perut kanan bawah sejak 10 jam lalu, awalnya di ulu hati lalu berpindah, disertai mual dan demam 38,1°C. Nyeri tekan titik McBurney (+), Rovsing sign (+), leukosit 14.800/µL. Apakah diagnosis paling tepat?',
    o: [
      'Pielonefritis kanan',
      'Torsio testis',
      'Apendisitis akut',
      'Kolesistitis akut',
      'Divertikulitis Meckel',
    ],
    c: 2,
    e: 'Nyeri bermigrasi dari epigastrium/periumbilikal ke kuadran kanan bawah dengan tanda peritoneal lokal (McBurney, Rovsing) dan leukositosis khas apendisitis akut.',
  },
  // 2
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 29 tahun pasca-KLL mengalami sesak napas berat, TD 80/50 mmHg, nadi 130x/menit, JVP meningkat, trakea deviasi ke kiri, hemitoraks kanan hipersonor dan suara napas menghilang. Apakah tindakan segera?',
    o: [
      'Observasi oksigen nasal',
      'Perikardiosentesis',
      'Foto toraks AP cito',
      'Intubasi endotrakeal',
      'Needle thoracocentesis',
    ],
    c: 4,
    e: 'Tension pneumothorax didiagnosis klinis dan harus segera dilakukan dekompresi jarum di ICS II midklavikula atau ICS IV-V aksilaris anterior sebelum pemeriksaan radiologi.',
  },
  // 3
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 35 tahun ditusuk di dada kiri, TD 75/40 mmHg, nadi 128x/menit, bunyi jantung terdengar menjauh, vena leher distensi (Trias Beck positif). Apakah diagnosis dan tindakan awal?',
    o: [
      'Kontusio paru; ventilasi mekanik',
      'Ruptur diafragma; NGT',
      'Tamponade jantung; perikardiosentesis',
      'Hematotoraks masif; WSD',
      'Tension pneumothorax; needle decompression',
    ],
    c: 2,
    e: 'Trias Beck (hipotensi, distensi JVP, bunyi jantung menjauh) menandakan tamponade jantung yang memerlukan perikardiosentesis segera.',
  },
  // 4
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 40 tahun post-trauma dada kanan mengalami sesak, TD 90/60 mmHg, hemitoraks kanan redup pada perkusi, suara napas menurun, dan pada pemasangan WSD langsung keluar darah 1.600 mL. Apakah indikasi selanjutnya?',
    o: [
      'Torakotomi eksplorasi cito',
      'Pemberian diuretik IV',
      'Klem selang WSD sementara',
      'Observasi WSD tiap 6 jam',
      'CT scan toraks kontras',
    ],
    c: 0,
    e: 'Keluaran darah awal WSD > 1.500 mL (atau > 200 mL/jam selama 2–4 jam) merupakan definisi hematotoraks masif yang menjadi indikasi torakotomi eksplorasi.',
  },
  // 5
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 55 tahun mengeluh benjolan di lipat paha kanan sejak 2 tahun yang masih dapat masuk saat berbaring, namun sejak 4 jam lalu tidak dapat dimasukkan, nyeri hebat, muntah hijau, dan perut kembung. Apakah status hernia pasien?',
    o: [
      'Hernia strangulata awal tanpa ileus',
      'Hernia inkarserata',
      'Hernia femoralis reponibilis',
      'Hernia ireponibilis',
      'Hernia reponibilis',
    ],
    c: 1,
    e: 'Benjolan hernia yang tidak dapat masuk kembali disertai gejala obstruksi usus (muntah, kembung) menandakan hernia inkarserata.',
  },
  // 6
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 60 tahun dengan riwayat hernia inguinalis lama mengeluh benjolan tidak dapat masuk sejak 12 jam lalu, disertai nyeri hebat, kulit skrotum kemerahan dan hangat, demam 38,9°C, serta takikardia. Apakah diagnosisnya?',
    o: [
      'Hernia reponibilis',
      'Limfadenopati inguinal',
      'Hernia strangulata',
      'Varikokel derajat III',
      'Hidrokel terinfeksi',
    ],
    c: 2,
    e: 'Tanda iskemia/nekrosis (eritema kulit, nyeri hebat menetap, demam, toksik sistemik) pada hernia ireponibilis menunjukkan hernia strangulata.',
  },
  // 7
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 62 tahun datang dengan tidak bisa BAB dan flatus sejak 4 hari, perut semakin kembung, muntah fekaloid, bising usus meningkat dengan metallic sound, dan tampak gambaran step ladder pada foto polos abdomen. Dimanakah letak sumbatan?',
    o: [
      'Ileus obstruktif usus halus',
      'Pilorus dan antrum lambung',
      'Ileus paralitik',
      'Esofagus pars distalis',
      'Akalasia kardia',
    ],
    c: 0,
    e: 'Muntah, distensi, metallic sound, dan gambaran air-fluid level bertingkat (step ladder) merupakan tanda khas ileus obstruktif mekanik.',
  },
  // 8
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 48 tahun peminum NSAID kronis datang dengan nyeri perut mendadak sangat hebat di seluruh lapang perut seperti ditusuk pisau sejak 3 jam lalu. Perut tampak papan (defans muskuler menyeluruh), pekak hepar menghilang. Foto toraks tegak tampak udara bebas subdiafragma. Apa diagnosisnya?',
    o: [
      'Kolesistitis gangrenosa',
      'Pankreatitis akut',
      'Volvulus sigmoid',
      'Perforasi ulkus peptikum',
      'Intususepsi',
    ],
    c: 3,
    e: 'Nyeri mendadak menyeluruh, defans muskuler, hilangnya pekak hepar, dan pneumoperitoneum subdiafragma pada pengguna NSAID adalah perforasi ulkus peptikum.',
  },
  // 9
  {
    topic: 'Bedah Digestif',
    v: 'Bayi laki-laki 7 bulan dibawa karena menangis melengking hilang-timbul, menarik kedua kaki ke perut, muntah, dan BAB berdarah bercampur lendir seperti selai kismis (red currant jelly). Teraba massa seperti sosis di perut kanan atas. Apa diagnosisnya?',
    o: [
      'Stenosis pilorus hipertrofi',
      'Intususepsi',
      'Divertikulitis',
      'Atresia duodenum',
      'Penyakit Hirschsprung',
    ],
    c: 1,
    e: 'Trias nyeri kolik episodik, red currant jelly stool, dan massa sausage-shaped pada bayi usia 6–12 bulan khas intususepsi/invaginasi.',
  },
  // 10
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir usia 2 hari belum keluar mekonium sejak lahir, perut distensi, dan muntah kehijauan. Pada pemeriksaan colok dubur, setelah jari ditarik keluar feses menyemprot (explosive stool). Apa diagnosis yang paling mungkin?',
    o: [
      'Stenosis pilorus',
      'Penyakit Hirschsprung',
      'Malrotasi usus',
      'Atresia ani letak tinggi',
      'Ileus mekonium',
    ],
    c: 1,
    e: 'Keterlambatan keluarnya mekonium > 24–48 jam disertai distensi dan penyemprotan feses saat colok dubur adalah ciri khas penyakit Hirschsprung (megakolon aganglionik kongenital).',
  },
  // 11
  {
    topic: 'Bedah Anak',
    v: 'Bayi usia 4 minggu mengalami muntah menyemprot (proyektil) non-bilier setiap habis menyusu sejak 1 minggu terakhir. Tampak gelombang peristaltik di epigastrium dan teraba massa seperti buah zaitun di perut kanan atas. Apa tanda radiologis khas?',
    o: [
      'Bird beak sign',
      'Coffee bean sign',
      'Apple core sign',
      'String sign',
      'Double bubble sign',
    ],
    c: 3,
    e: 'Muntah proyektil non-bilier dan massa olive-shaped pada usia 3–6 minggu merupakan stenosis pilorus hipertrofi, dengan gambaran barium string sign.',
  },
  // 12
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir usia 12 jam muntah kehijauan (bilier) tanpa distensi abdomen bermakna. Foto polos abdomen menunjukkan dua gelembung udara besar di lambung dan duodenum proksimal tanpa udara di distal. Apa diagnosisnya?',
    o: [
      'Atresia duodenum',
      'Hernia diafragmatika',
      'Atresia jejunum',
      'Atresia esofagus',
      'Intususepsi',
    ],
    c: 0,
    e: 'Muntah bilier sejak hari pertama lahir dengan gambaran radiologis "double bubble sign" sangat khas untuk atresia duodenum.',
  },
  // 13
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 26 tahun pasca-KLL mengalami luka terbuka 4 cm di kruris kanan dengan tulang tibia menonjol keluar, kontaminasi sedang, pulsasi arteri dorsalis pedis teraba baik, dan kerusakan jaringan lunak minimal. Klasifikasi Gustilo-Anderson yang tepat?',
    o: [
      'Derajat IIIA',
      'Derajat I',
      'Derajat IIIC',
      'Derajat IIIB',
      'Derajat II',
    ],
    c: 4,
    e: 'Fraktur terbuka Gustilo-Anderson derajat II memiliki ukuran luka 1–10 cm tanpa kerusakan jaringan lunak ekstensif, flap, atau avulsi berat.',
  },
  // 14
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 30 tahun mengalami fraktur tertutup tibia kanan yang telah dipasang gips sirkular 6 jam lalu. Kini mengeluh nyeri hebat yang tidak membaik dengan analgetik, kesemutan, dan nyeri bertambah hebat saat jari kaki diregangkan pasif. Apa tindakan paling tepat?',
    o: [
      'Buka gips segera dan lakukan fasiotomi',
      'Foto rontgen ulang esok hari',
      'Pemberian morfin intravena dosis ulang',
      'Elevasi tungkai tinggi dan kompres dingin',
      'Berikan antibiotik spektrum luas',
    ],
    c: 0,
    e: 'Nyeri hebat tidak proporsional dan nyeri saat peregangan pasif (pain on passive stretch) merupakan tanda awal sindrom kompartemen akut; gips harus segera dilepas/dibelah dan dilakukan fasiotomi.',
  },
  // 15
  {
    topic: 'Bedah Ortopedi',
    v: 'Perempuan 64 tahun terjatuh menumpu pada telapak tangan kanan dalam posisi dorsofleksi. Pergelangan tangan tampak bengkok menyerupai garpu makan malam (dinner fork deformity). Apa diagnosis fraktur tersebut?',
    o: [
      'Fraktur Monteggia',
      'Fraktur Colles',
      'Fraktur Barton',
      'Fraktur Galeazzi',
      'Fraktur Smith',
    ],
    c: 1,
    e: 'Fraktur radius distal dengan angulasi dorsal fragmen distal akibat jatuh pada tangan terentang (FOOSH) menimbulkan deformitas dinner fork yang khas pada fraktur Colles.',
  },
  // 16
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 24 tahun terjatuh dengan posisi bahu kanan membentur aspal. Lengan kanan tampak sedikit abduksi dan rotasi eksterna, kontur bahu mendatar (squared shoulder), dan tidak mampu menyentuh bahu kiri dengan telapak tangan kanan (Dugas test positif). Apa diagnosisnya?',
    o: [
      'Fraktur klavikula sepertiga tengah',
      'Ruptur rotator cuff',
      'Dislokasi bahu posterior',
      'Dislokasi bahu anterior',
      'Dislokasi akromioklavikular',
    ],
    c: 3,
    e: 'Dislokasi bahu anterior merupakan tipe tersering, ditandai lengan abduksi-eksorotasi, kontur bahu datar, dan tes Dugas positif.',
  },
  // 17
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 34 tahun mengalami kecelakaan mobil dengan lutut membentur dashboard. Tungkai kanan tampak memendek, fleksi, adduksi, dan rotasi interna. Apakah diagnosis yang paling tepat?',
    o: [
      'Fraktur asetabulum tanpa dislokasi',
      'Dislokasi panggul anterior',
      'Dislokasi panggul posterior',
      'Dislokasi lutut',
      'Fraktur leher femur',
    ],
    c: 2,
    e: 'Trauma dashboard dengan posisi panggul fleksi, adduksi, dan internal rotasi adalah gambaran klasik dislokasi panggul posterior.',
  },
  // 18
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 27 tahun mengeluh nyeri mendadak pada tumit kanan setelah melakukan lompatan saat bermain bulu tangkis, terdengar bunyi "pop". Pemeriksaan fisik didapatkan celah teraba di atas kalkaneus dan tes Thompson negatif (tidak ada plantar fleksi saat betis diremas). Apa diagnosisnya?',
    o: [
      'Plantar fasciitis akut',
      'Sprain pergelangan kaki lateral',
      'Fraktur kalkaneus',
      'Ruptur tendon Achilles',
      'Sindrom terowongan tarsal',
    ],
    c: 3,
    e: 'Bunyi letupan saat olahraga, celah pada tendon, dan tes Thompson abnormal (tidak ada plantar fleksi saat meremas otot gastroknemius) khas ruptur tendon Achilles.',
  },
  // 19
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 20 tahun mengalami cedera lengan bawah kanan. Foto rontgen menunjukkan fraktur sepertiga proksimal ulna disertai dislokasi kaput radius. Apakah nama eponim fraktur ini?',
    o: [
      'Fraktur Monteggia',
      'Fraktur Galeazzi',
      'Fraktur Essex-Lopresti',
      'Fraktur Nightstick',
      'Fraktur Greenstick',
    ],
    c: 0,
    e: 'Fraktur proksimal ulna disertai dislokasi kaput radius disebut fraktur Monteggia (MUGR: Monteggia = Ulna, Galeazzi = Radius).',
  },
  // 20
  {
    topic: 'Bedah Ortopedi',
    v: 'Anak laki-laki 12 tahun datang dengan nyeri lutut kanan di atas garis sendi, bengkak progresif selama 2 bulan, dan demam ringan. Rontgen femur distal menunjukkan lesi litik-sklerotik, reaksi periosteal sunburst appearance dan Codman triangle. Apa diagnosis paling mungkin?',
    o: [
      'Kondrosarkoma',
      'Sarkoma Ewing',
      'Osteomielitis kronis',
      'Osteokondroma',
      'Osteosarkoma',
    ],
    c: 4,
    e: 'Metafisis femur distal/tibia proksimal pada remaja dengan gambaran sunburst dan segitiga Codman adalah ciri klasik osteosarkoma.',
  },
  // 21
  {
    topic: 'Bedah Saraf',
    v: 'Laki-laki 33 tahun post-KLL sempat tidak sadar 5 menit, kemudian sadar penuh di perjalanan ke IGD (lucid interval), namun 2 jam kemudian kembali mengalami penurunan kesadaran cepat dan pupil kanan anisokor dilatasi. Apakah jenis perdarahan intrakranial dan CT scan-nya?',
    o: [
      'Perdarahan epidural; gambaran bikonveks',
      'Perdarahan subaraknoid; hiperdens di sisterna basalis',
      'Kontusio serebri; edema difus',
      'Perdarahan intraserebral; lesi hiperdens parenkim',
      'Perdarahan subdural; gambaran bulan sabit',
    ],
    c: 0,
    e: 'Lucid interval diikuti herniasi cepat khas hematoma epidural (biasanya ruptur arteri meningea media), tampak bikonveks/lentiform pada CT scan kepala.',
  },
  // 22
  {
    topic: 'Bedah Saraf',
    v: 'Laki-laki 72 tahun datang dengan penurunan kesadaran perlahan dan kelemahan sisi kanan sejak 2 minggu setelah terjatuh ringan di kamar mandi. CT scan kepala menunjukkan lesi hipodens berbentuk bulan sabit (crescent-shaped) di hemisfer kiri. Apa diagnosisnya?',
    o: [
      'Hematoma epidural akut',
      'Hematoma subdural kronis',
      'Perdarahan subaraknoid',
      'Higroma subdural',
      'Stroke iskemik luas',
    ],
    c: 1,
    e: 'Riwayat trauma ringan pada lansia dengan onset subakut/kronis dan lesi hipodens berbentuk bulan sabit (melewati sutura) khas hematoma subdural kronis akibat robeknya bridging veins.',
  },
  // 23
  {
    topic: 'Bedah Saraf',
    v: 'Laki-laki 25 tahun dibawa ke IGD pasca jatuh dari ketinggian dengan benturan kepala. Tampak hematom di belakang telinga kanan (Battle sign), ekimosis periorbital bilateral (raccoon eyes), dan keluar cairan jernih dari hidung yang membentuk halo sign di kasa. Apa diagnosisnya?',
    o: [
      'Fraktur kalvaria linear',
      'Fraktur os nasal',
      'Fraktur Le Fort III',
      'Fraktur basis kranii',
      'Hematoma subgaleal',
    ],
    c: 3,
    e: 'Battle sign, raccoon eyes, rinorea/otorea LCS dengan halo sign merupakan tanda klasik fraktur basis kranii.',
  },
  // 24
  {
    topic: 'Bedah Saraf',
    v: 'Laki-laki 24 tahun membuka mata hanya saat diberi rangsang nyeri, mengeluarkan suara mengerang tanpa kata jelas, dan menarik lengan menjauhi rangsang nyeri (fleksi normal). Berapakah skor GCS pasien ini?',
    o: [
      'GCS 7 (E2V2M3)',
      'GCS 6 (E1V2M3)',
      'GCS 8 (E2V2M4)',
      'GCS 9 (E2V3M4)',
      'GCS 10 (E3V2M5)',
    ],
    c: 2,
    e: 'Eye (rangsang nyeri) = 2, Verbal (mengerang/incomprehensible sounds) = 2, Motorik (menghindar nyeri/withdrawal) = 4. Total GCS = 8.',
  },
  // 25
  {
    topic: 'Bedah Urologi',
    v: 'Laki-laki 28 tahun datang pasca jatuh mengangkang (straddle injury) pada palang sepeda. Mengeluh tidak bisa BAK, terdapat darah menetes dari meatus uretra eksterna, hematom kupu-kupu di perineum, dan prostat melayang (high-riding prostate) pada colok dubur. Tindakan awal yang dikontraindikasikan adalah?',
    o: [
      'Analgetik intravena',
      'Pemeriksaan uretrografi retrograd',
      'Pemasangan kateter Foley transuretra',
      'Resusitasi cairan IV',
      'Pemasangan sistostomi suprapubik',
    ],
    c: 2,
    e: 'Adanya darah di meatus uretra, hematom perineum, dan high-riding prostate menandakan ruptur uretra (posterior/anterior). Pemasangan kateter Foley transuretra dikontraindikasikan karena dapat memperberat robekan; lakukan uretrografi dan sistostomi.',
  },
  // 26
  {
    topic: 'Bedah Urologi',
    v: 'Laki-laki 16 tahun bangun tidur tiba-tiba mengalami nyeri hebat pada skrotum kanan disertai mual muntah. Testis kanan tampak terletak lebih tinggi dan horizontal, refleks kremaster (-), dan nyeri tidak berkurang saat skrotum diangkat (Phren sign negatif). Berapa golden period penyelamatan testis?',
    o: [
      '< 12 jam',
      '< 6 jam',
      '< 2 jam',
      '< 24 jam',
      '< 48 jam',
    ],
    c: 1,
    e: 'Klinis khas torsio testis (nyeri akut, posisi tinggi/transversal, refleks kremaster hilang, Phren negatif). Detorsi bedah harus dilakukan dalam golden period < 6 jam untuk mencegah infark testis.',
  },
  // 27
  {
    topic: 'Bedah Urologi',
    v: 'Laki-laki 68 tahun mengeluh sulit memulai BAK, pancaran urin melemah, menetes di akhir miksi, dan sering terbangun malam hari untuk BAK. Colok dubur teraba prostat membesar simetris, kenyal, permukaan rata, sulkus medianus mendatar, tanpa nodul keras. Terapi awal golongan alpha-blocker yang tepat adalah?',
    o: [
      'Tamsulosin 0,4 mg',
      'Sildenafil 50 mg',
      'Oksibutinin 5 mg',
      'Finasteride 5 mg',
      'Ciprofloxacin 500 mg',
    ],
    c: 0,
    e: 'Gejala LUTS dengan pembesaran prostat jinak (BPH) ditatalaksana lini pertama dengan penghambat reseptor alfa-1 selektif seperti Tamsulosin untuk relaksasi otot polos prostat.',
  },
  // 28
  {
    topic: 'Bedah Urologi',
    v: 'Anak laki-laki 5 tahun dibawa karena kulit preputium penis tidak dapat ditarik ke belakang glans penis, dan saat BAK ujung preputium menggelembung disertai nyeri. Tidak ada jeratan cincin di belakang glans. Apakah diagnosis dan terapi lini pertama?',
    o: [
      'Fimosis; kortikosteroid topikal',
      'Balanitis kandida; flukonazol oral',
      'Hipospadia; uretroplasti',
      'Epispadia; observasi',
      'Parafimosis; reduksi manual segera',
    ],
    c: 0,
    e: 'Preputium tidak dapat diretraksi ke proksimal dan menggelembung saat miksi adalah fimosis. Terapi dapat berupa salep kortikosteroid topikal atau sirkumsisi bila ada keluhan/infeksi berulang.',
  },
  // 29
  {
    topic: 'Bedah Urologi',
    v: 'Laki-laki 30 tahun mengeluh benjolan lunak seperti kumpulan cacing di skrotum kiri yang terasa pegal saat berdiri lama dan menghilang saat berbaring. Uji transiluminasi negatif. Apa diagnosisnya?',
    o: [
      'Hernia skrotalis',
      'Spermatokel',
      'Hidrokel',
      'Varikokel',
      'Orkitis',
    ],
    c: 3,
    e: 'Massa "bag of worms" di sisi kiri yang membesar saat berdiri/manuver Valsava adalah pelebaran pleksus pampiniformis atau varikokel.',
  },
  // 30
  {
    topic: 'Bedah Plastik & Luka Bakar',
    v: 'Laki-laki 32 tahun BB 60 kg mengalami luka bakar derajat II seluas 30% LPTT akibat ledakan kompor gas. Menurut rumus Parkland/Baxter (4 mL × kgBB × %TBSA), berapakah cairan Ringer Laktat yang diberikan pada 8 jam pertama sejak kejadian?',
    o: [
      '3.600 mL',
      '1.800 mL',
      '7.200 mL',
      '2.400 mL',
      '4.800 mL',
    ],
    c: 0,
    e: 'Total kebutuhan 24 jam = 4 × 60 × 30 = 7.200 mL. Separuh (50%) diberikan dalam 8 jam pertama = 3.600 mL.',
  },
  // 31
  {
    topic: 'Bedah Plastik & Luka Bakar',
    v: 'Perempuan 25 tahun terkena air panas pada seluruh lengan kanan dan dada bagian depan saja. Menggunakan Rule of Nines dewasa, berapakah perkiraan luas luka bakarnya?',
    o: [
      '36%',
      '9%',
      '27%',
      '18%',
      '13,5%',
    ],
    c: 3,
    e: 'Seluruh satu ekstremitas atas = 9%, dan dada depan (setengah batang tubuh depan) = 9%. Total luas luka bakar = 18%.',
  },
  // 32
  {
    topic: 'Bedah Plastik & Luka Bakar',
    v: 'Laki-laki 40 tahun terjebak dalam kebakaran ruangan tertutup. Datang dengan suara serak, bulu hidung terbakar, sputum mengandung jelaga karbon, dan stridor inspirasi. Apa tindakan prioritas utama?',
    o: [
      'Oles salep silver sulfadiazin',
      'Pemberian steroid IV',
      'Pemasangan infus RL 2 jalur dulu',
      'Intubasi dini amankan jalan napas',
      'Nebulisasi salbutamol',
    ],
    c: 3,
    e: 'Tanda trauma inhalasi (suara serak, bulu hidung hangus, sputum jelaga, stridor) berisiko tinggi menyebabkan edema laring cepat sehingga harus segera dilakukan intubasi endotrakeal dini.',
  },
  // 33
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 44 tahun bertubuh gemuk mengeluh nyeri perut kanan atas hebat setelah makan makanan berlemak, menjalar ke bahu kanan, disertai demam 38,3°C. Saat dokter menekan area subkostal kanan dan pasien diminta tarik napas dalam, pasien menghentikan napas karena nyeri (Murphy sign positif). Apa diagnosisnya?',
    o: [
      'Koledokolitiasis dengan kolangitis',
      'Kolesistitis akut',
      'Gastritis erosif',
      'Kolelitiasis tanpa komplikasi',
      'Abses hepar amuba',
    ],
    c: 1,
    e: 'Nyeri kuadran kanan atas, demam, dan Murphy sign positif merupakan tanda klasik kolesistitis akut.',
  },
  // 34
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 52 tahun mengeluh nyeri perut kanan atas, demam tinggi menggigil, dan mata menguning sejak 3 hari lalu. TD 85/55 mmHg dan kesadaran tampak bingung/delirium (Pentad Reynolds). Apakah diagnosis pasien?',
    o: [
      'Sirosis dekompensata',
      'Pankreatitis kronis',
      'Hepatitis A akut',
      'Kolesistitis akut',
      'Kolangitis akut berat',
    ],
    c: 4,
    e: 'Trias Charcot (demam, ikterus, nyeri perut kanan atas) ditambah hipotensi dan gangguan status mental membentuk Pentad Reynolds yang khas untuk kolangitis akut supuratif/berat.',
  },
  // 35
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 50 tahun mengeluh benjolan di payudara kanan sejak 6 bulan membesar cepat, tidak nyeri, keras, batas tidak tegas, terfiksasi ke dinding dada, kulit tampak seperti kulit jeruk (peau d’orange) dan puting tertarik ke dalam. Apakah pemeriksaan baku emas diagnostik?',
    o: [
      'Pemeriksaan CA 15-3 serum',
      'USG mammae saja',
      'Biopsi histopatologi',
      'Mamografi skrining',
      'Termografi payudara',
    ],
    c: 2,
    e: 'Tanda keganasan payudara (keras, terfiksir, peau d’orange, retraksi papila) harus dikonfirmasi secara definitif melalui pemeriksaan histopatologi dari biopsi jaringan.',
  },
  // 36
  {
    topic: 'Bedah Onkologi',
    v: 'Perempuan 21 tahun mengeluh benjolan di payudara kiri berukuran 2 cm yang tidak nyeri, mudah digerakkan (mobile), batas tegas, dan konsistensi kenyal. Tidak ada pembesaran KGB aksila maupun perubahan kulit. Apa diagnosis yang paling mungkin?',
    o: [
      'Kista payudara terinfeksi',
      'Karsinoma duktal invasif',
      'Mastitis akut',
      'Tumor Phyllodes ganas',
      'Fibroadenoma mammae (FAM)',
    ],
    c: 4,
    e: 'Wanita muda dengan benjolan payudara soliter, kenyal, batas tegas, tidak nyeri, dan sangat mobile ("breast mouse") khas untuk Fibroadenoma Mammae (FAM).',
  },
  // 37
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 38 tahun mengeluh keluar benjolan dari anus setiap BAB sejak 3 bulan terakhir. Benjolan tersebut harus didorong masuk kembali dengan jari setelah selesai BAB, disertai darah segar menetes tanpa nyeri. Derajat berapakah hemoroid interna pasien ini?',
    o: [
      'Hemoroid eksterna trombosis',
      'Derajat I',
      'Derajat IV',
      'Derajat II',
      'Derajat III',
    ],
    c: 4,
    e: 'Hemoroid interna derajat I hanya berdarah, derajat II masuk spontan, derajat III harus didorong masuk dengan jari, dan derajat IV menetap/tidak dapat dimasukkan.',
  },
  // 38
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 30 tahun mengeluh nyeri tajam seperti tersayat setiap kali BAB disertai sedikit darah segar pada tisu/feses. Pemeriksaan inspeksi perianal menunjukkan robekan linear mukosa di garis tengah posterior dengan sentinel pile. Apa diagnosisnya?',
    o: [
      'Kondiloma akuminata',
      'Fistula ani',
      'Fisura ani',
      'Abses perianal',
      'Hemoroid interna derajat II',
    ],
    c: 2,
    e: 'Nyeri tajam saat defekasi disertai robekan mukosa di midline posterior dan sentinel tag khas untuk fisura ani.',
  },
  // 39
  {
    topic: 'Bedah Vaskular',
    v: 'Laki-laki 58 tahun perokok berat mengeluh nyeri betis kanan setiap berjalan sejauh 100 meter dan membaik setelah beristirahat 5 menit (klaudikasio intermiten). Kaki tampak pucat saat dielevasikan dan pulsasi arteri dorsalis pedis melemah. Pemeriksaan skrining non-invasif awal yang tepat adalah?',
    o: [
      'Angiografi CT kontras segera',
      'D-dimer kuantitatif',
      'Venografi ekstremitas',
      'Ankle-Brachial Index (ABI)',
      'Elektromiografi',
    ],
    c: 3,
    e: 'Klaudikasio intermiten menandakan penyakit arteri perifer (PAD). Pemeriksaan penapisan awal non-invasif yang paling akurat adalah Ankle-Brachial Index (ABI < 0,9).',
  },
  // 40
  {
    topic: 'Bedah Vaskular',
    v: 'Perempuan 45 tahun pasca operasi ortopedi panggul mengeluh tungkai kiri bengkak, merah, hangat, dan nyeri saat dorsofleksi kaki (Homan sign positif). Apakah diagnosis dan pemeriksaan penunjang awal pilihan?',
    o: [
      'Selulitis; kultur darah',
      'Limfedema; limfoskintigrafi',
      'Insufisiensi vena kronis; ABI',
      'Ruptur kista Baker; rontgen lutut',
      'DVT; USG Doppler kompresi',
    ],
    c: 4,
    e: 'Bengkak unilateral, nyeri tekan betis, dan imobilisasi pascaoperasi mengarah pada DVT; pemeriksaan pencitraan pilihan utama adalah USG Doppler vena.',
  },
  // 41
  {
    topic: 'Bedah Toraks',
    v: 'Laki-laki 33 tahun korban kecelakaan lalu lintas mengalami nyeri dada kiri hebat. Pada inspeksi terlihat segmen dinding dada kiri bergerak ke dalam saat inspirasi dan menonjol keluar saat ekspirasi (gerak paradoksal). Apa diagnosis kondisi ini?',
    o: [
      'Tamponade jantung',
      'Pneumotoraks terbuka',
      'Fraktur klavikula bilateral',
      'Emfisema subkutis',
      'Flail chest',
    ],
    c: 4,
    e: 'Fraktur ≥ 2 iga berurutan pada ≥ 2 tempat menghasilkan segmen mengambang dengan gerakan napas paradoksal yang disebut flail chest.',
  },
  // 42
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 26 tahun terkena benturan stang sepeda motor di perut kiri atas. Datang dengan TD 85/55 mmHg, nadi 124x/menit, nyeri perut kiri atas menjalar ke bahu kiri (Kehr sign positif), dan pemeriksaan FAST menunjukkan cairan bebas di ruang splenorenal. Organ apa yang paling mungkin ruptur?',
    o: [
      'Ginjal kanan',
      'Hepar lobus kanan',
      'Kandung kemih',
      'Lien (limpa)',
      'Sekum',
    ],
    c: 3,
    e: 'Trauma tumpul kuadran kiri atas dengan syok hipovolemik dan Kehr sign (nyeri alih bahu kiri akibat iritasi diafragma oleh darah) khas ruptur lien.',
  },
  // 43
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 42 tahun mengeluh benjolan keluar di anus tidak bisa masuk kembali, berwarna kebiruan dan nyeri hebat sejak 6 jam lalu. Pada pemeriksaan teraba pembengkakan berbatas tegas di tepi anal sebelah luar di bawah linea dentata berwarna ungu kehitaman. Apa diagnosisnya?',
    o: [
      'Hemoroid interna derajat IV',
      'Hemoroid eksterna trombosis',
      'Karsinoma anus',
      'Polip rekti',
      'Prolaps rekti',
    ],
    c: 1,
    e: 'Massa nyeri akut berwarna ungu kehitaman di bawah linea dentata akibat bekuan darah pada pleksus hemoroidalis eksterna adalah hemoroid eksterna trombosis.',
  },
  // 44
  {
    topic: 'Bedah Umum',
    v: 'Laki-laki 36 tahun datang dengan benjolan di punggung berukuran 3 cm yang lunak, batas tegas, mudah digerakkan dari kulit di atasnya, tidak nyeri, dan tumbuh lambat selama 3 tahun. Tidak ada pungta di permukaan kulit. Apakah diagnosis paling mungkin?',
    o: [
      'Abses subkutan',
      'Kista ateroma',
      'Neurofibroma',
      'Furunkel',
      'Lipoma',
    ],
    c: 4,
    e: 'Massa subkutan lunak, lobulasi, mobile, tanpa pungta sentral merupakan karakteristik lipoma (berbeda dengan kista ateroma yang memiliki pungta dan menempel ke dermis).',
  },
  // 45
  {
    topic: 'Bedah Umum',
    v: 'Perempuan 29 tahun memiliki benjolan di wajah berdiameter 1,5 cm, kenyal, batas tegas, menempel pada kulit di atasnya, dengan titik hitam (pungta) di bagian tengah dan terkadang mengeluarkan cairan berbau asam seperti keju. Apa diagnosisnya?',
    o: [
      'Kista ateroma',
      'Papiloma',
      'Kista ganglion',
      'Lipoma',
      'Hemangioma',
    ],
    c: 0,
    e: 'Benjolan subkutan dengan pungta sentral dan sekret berbau khas (sebum/keratin) adalah kista epidermoid/ateroma.',
  },
  // 46
  {
    topic: 'Bedah Ortopedi',
    v: 'Perempuan 27 tahun mengeluh benjolan bulat keras seperti kelereng di punggung pergelangan tangan kanan sejak 4 bulan lalu yang membesar bila pergelangan ditekuk dan kadang terasa pegal. Uji transiluminasi positif. Apa diagnosisnya?',
    o: [
      'Lipoma pergelangan',
      'Kista ganglion',
      'Nodul rematoid',
      'Osteokondroma',
      'Tenosinovitis de Quervain',
    ],
    c: 1,
    e: 'Kista ganglion adalah massa kistik jinak tersering di aspek dorsal pergelangan tangan dengan transiluminasi positif.',
  },
  // 47
  {
    topic: 'Bedah Ortopedi',
    v: 'Laki-laki 38 tahun pekerja bangunan jatuh dari ketinggian dalam posisi berdiri dan tumit membentur tanah. Mengeluh nyeri hebat di punggung bawah disertai kelemahan dan baal kedua tungkai serta retensi urin. Diagnosis awal yang harus diwaspadai adalah?',
    o: [
      'Skoliosis idiopatik',
      'Sindrom kauda ekuina; MRI segera',
      'Sprain otot paraspinal',
      'Spondilolistesis grade I; korset lumbal',
      'Hernia nukleus pulposus; fisioterapi',
    ],
    c: 1,
    e: 'Jatuh vertikal dengan defisit motorik-sensorik tungkai dan retensi urin menandakan cedera tulang belakang/kauda ekuina yang memerlukan imobilisasi spinal dan dekompresi darurat.',
  },
  // 48
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir mengalami sesak napas berat sejak lahir, abdomen tampak cekung (skafoid), bunyi jantung terdengar bergeser ke sisi kanan, dan pada auskultasi hemitoraks kiri terdengar bising usus. Apa diagnosis dan tindakan yang dikontraindikasikan saat resusitasi?',
    o: [
      'Atresia esofagus; NGT',
      'Penyakit membran hialin; surfaktan',
      'Hernia diafragmatika; bag-mask',
      'Pneumotoraks kongenital; intubasi endotrakeal',
      'Transposisi arteri besar; oksigen',
    ],
    c: 2,
    e: 'Abdomen skafoid + bising usus di toraks khas Hernia Diafragmatika Kongenital (Bochdalek). Bag-mask ventilation dikontraindikasikan karena mengisi usus di toraks dengan udara dan memperberat kompresi paru; lakukan intubasi langsung + dekompresi OGT.',
  },
  // 49
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 65 tahun mengeluh BAB berdarah merah gelap bercampur feses, berat badan turun 8 kg dalam 3 bulan, dan ukuran feses mengecil seperti kotoran kambing. Pemeriksaan barium enema menunjukkan gambaran "apple core sign" di kolon sigmoid. Apakah diagnosis yang paling tepat?',
    o: [
      'Ameboma',
      'Polip rekti jinak',
      'Divertikulosis kolon',
      'Kolitis ulseratif',
      'Karsinoma kolorektal',
    ],
    c: 4,
    e: 'Perubahan pola defekasi, penurunan berat badan pada usia lanjut, dan penyempitan lumen "apple core sign" sangat khas untuk karsinoma kolorektal.',
  },
  // 50
  {
    topic: 'Bedah Urologi',
    v: 'Laki-laki 41 tahun datang dengan nyeri pinggang kanan hebat menjalar hingga ke lipat paha dan skrotum, disertai mual, muntah, dan BAK kemerahan. Nyeri ketok CVA kanan positif. Foto BNO tidak tampak bayangan radioopak, namun USG menunjukkan hidronefrosis kanan dan bayangan akustik di ureter. Jenis batu yang paling mungkin?',
    o: [
      'Batu kalsium oksalat',
      'Batu silikat murni',
      'Batu asam urat',
      'Batu kalsium fosfat',
      'Batu struvit',
    ],
    c: 2,
    e: 'Batu saluran kemih yang bersifat radiolusen pada foto polos BNO namun terlihat pada USG/CT non-kontras adalah batu asam urat.',
  },
];

export const BEDAH_QUESTIONS: Question[] = BEDAH_CASES.map((item, idx) => ({
  id: `bedah-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
