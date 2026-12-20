import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const NEUROLOGI_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Stroke',
    v: 'Laki-laki 63 tahun penderita hipertensi dan DM datang dengan kelemahan mendadak anggota gerak kanan dan bicara pelo sejak 2 jam lalu saat bangun tidur. TD 165/95 mmHg, kesadaran penuh, tidak ada nyeri kepala maupun muntah. CT scan kepala non-kontras tidak tampak lesi hiperdens (perdarahan). Tindakan definitif apakah yang paling tepat bila tidak ada kontraindikasi?',
    o: [
      'Trombolisis Alteplase IV (< 4,5 jam)',
      'Berikan infus manitol 20% segera',
      'Berikan antikoagulan heparin bolus',
      'Tindakan kraniotomi dekompresi cito',
      'Turunkan TD segera hingga 110/70 mmHg',
    ],
    c: 0,
    e: 'Stroke iskemik akut dengan onset < 4,5 jam dan tanpa perdarahan pada CT scan merupakan indikasi trombolisis IV (Alteplase). Batas TD sebelum trombolisis harus < 185/110 mmHg.',
  },
  // 2
  {
    topic: 'Stroke',
    v: 'Laki-laki 58 tahun tiba-tiba nyeri kepala hebat, muntah proyektil, dan kesadaran menurun saat sedang bekerja. TD 210/120 mmHg, hemiparesis kiri, dan kaku kuduk negatif. CT scan kepala menunjukkan lesi hiperdens di kapsula interna kanan. Apa diagnosis dan target pengendalian tekanan darah?',
    o: [
      'Stroke iskemik; biarkan TD sampai 220/120 mmHg',
      'Perdarahan epidural; berikan aspirin 320 mg',
      'Migrain hemiplegik; berikan sumatriptan',
      'Stroke hemoragik; turunkan TDS ~140 mmHg',
      'Transient ischemic attack; beri klopidogrel',
    ],
    c: 3,
    e: 'Penurunan kesadaran mendadak, nyeri kepala, muntah, hipertensi berat, dan lesi hiperdens parenkim khas Perdarahan Intraserebral (PIS); penurunan TD sistolik terkontrol menuju 140 mmHg (bila TD 150–220) mengurangi perluasan hematom.',
  },
  // 3
  {
    topic: 'Stroke',
    v: 'Perempuan 45 tahun mengeluh nyeri kepala terhebat sepanjang hidupnya ("thunderclap headache") secara mendadak disertai muntah dan fotofobia. Pemeriksaan didapatkan kaku kuduk positif tanpa defisit motorik fokal. CT scan menunjukkan hiperdens di sisterna basalis dan fisura Sylvii. Penyebab tersering kondisi ini adalah?',
    o: [
      'Ruptur arteri meningea media',
      'Ruptur aneurisma sirkulus Willisi',
      'Apopleksi tumor kelenjar hipofisis',
      'Trombosis sinus vena serebral',
      'Malformasi Arnold-Chiari tipe I',
    ],
    c: 1,
    e: 'Thunderclap headache dengan tanda rangsang meningeal dan darah di sisterna basalis adalah Perdarahan Subaraknoid (PSA), paling sering akibat pecahnya aneurisma Berry.',
  },
  // 4
  {
    topic: 'Stroke',
    v: 'Laki-laki 60 tahun mengeluh tangan dan kaki kanannya mendadak lumpuh dan bicara pelo selama 25 menit, kemudian pulih sempurna 100% tanpa gejala sisa. CT scan kepala normal. Apakah diagnosis yang tepat dan langkah pencegahannya?',
    o: [
      'Stroke iskemik komplet; fisioterapi saja',
      'Bell’s palsy perifer; prednison oral',
      'TIA; evaluasi risiko dan antiplatelet',
      'Kejang fokal motorik; fenitoin oral',
      'Vertigo vestibular perifer; betahistin',
    ],
    c: 2,
    e: 'Defisit neurologis fokal sementara tanpa bukti infark jaringan (umumnya < 1 jam dan pulih sempurna) adalah TIA yang merupakan peringatan dini stroke sehingga butuh pencegahan sekunder segera.',
  },
  // 5
  {
    topic: 'Saraf Kranial',
    v: 'Perempuan 29 tahun bangun tidur mendadak wajah sisi kanan lumpuh: dahi kanan tidak dapat dikerutkan, mata kanan tidak bisa menutup rapat (lagoftalmos), dan sudut bibir kanan jatuh. Tidak ada kelemahan lengan/tungkai. Terapi awal terbaik dalam 72 jam pertama adalah?',
    o: [
      'Tindakan bedah kraniotomi segera',
      'Aspirin dosis loading 320 mg oral',
      'Fisioterapi wajah tanpa terapi obat',
      'Trombolisis intravena dengan Alteplase',
      'Prednison tapering + proteksi kornea',
    ],
    c: 4,
    e: 'Paresis N. VII perifer (melibatkan otot dahi dan mata pada satu sisi) tanpa defisit lain khas Bell’s palsy; terapi utamanya kortikosteroid oral dini (< 72 jam) dan proteksi mata.',
  },
  // 6
  {
    topic: 'Saraf Kranial',
    v: 'Pasien dengan kelemahan wajah hanya pada bagian bawah sisi kanan (mulut mencong ke kiri), sedangkan kemampuan mengerutkan dahi dan menutup kedua mata masih simetris dan normal. Dimanakah letak lesi saraf fasialisnya?',
    o: [
      'Lesi N. XII kiri',
      'Lesi N. V kanan',
      'Lesi N. VII sentral kiri (UMN)',
      'Lesi N. VII perifer kanan (LMN)',
      'Lesi N. VII sentral kanan (UMN)',
    ],
    c: 2,
    e: 'Kelemahan wajah bagian bawah kontralateral dengan otot dahi utuh (dipersarafi bilateral oleh korteks) menunjukkan lesi UMN/sentral kontralateral (hemisfer/traktus kortikobulbar kiri).',
  },
  // 7
  {
    topic: 'Saraf Kranial',
    v: 'Perempuan 48 tahun mengeluh nyeri sangat tajam seperti tersengat listrik di pipi kanan dan rahang atas berlangsung beberapa detik, dipicu saat menyikat gigi atau terkena angin sepoi-sepoi. Apa diagnosis dan obat lini pertama yang paling efektif?',
    o: [
      'Cluster headache; sumatriptan',
      'Arteritis temporal; metotreksat',
      'Sinusitis maksilaris; amoksisilin',
      'Neuralgia trigeminal; Karbamazepin',
      'Bell’s palsy; prednison',
    ],
    c: 3,
    e: 'Nyeri paroksismal seperti kesetrum di distribusi N. V (terutama V2/V3) dengan trigger zone khas Neuralgia Trigeminal; lini pertamanya adalah Karbamazepin (atau Okskarbazepin).',
  },
  // 8
  {
    topic: 'Nyeri Kepala',
    v: 'Perempuan 26 tahun sering mengalami sakit kepala berdenyut di sisi kepala kiri selama 6–12 jam disertai mual, fotofobia, dan diawali melihat kilatan cahaya zig-zag selama 20 menit sebelum nyeri muncul. Terapi abortif spesifik golongan triptan yang dapat diberikan adalah?',
    o: [
      'Verapamil',
      'Sumatriptan',
      'Karbamazepin',
      'Prednison',
      'Asetazolamid',
    ],
    c: 1,
    e: 'Nyeri kepala unilateral berdenyut dengan mual, fotofobia, dan aura visual adalah Migrain dengan aura. Terapi abortif spesifiknya adalah agonis 5-HT1B/1D (triptan, mis. Sumatriptan).',
  },
  // 9
  {
    topic: 'Nyeri Kepala',
    v: 'Laki-laki 35 tahun mengeluh serangan nyeri kepala sangat hebat seperti ditusuk di sekitar mata kanan selama 45 menit setiap pukul 02.00 dini hari sejak 2 minggu terakhir, disertai mata kanan merah berair, hidung tersumbat di sisi kanan, dan ptosis ringan. Terapi abortif lini pertama yang paling cepat meredakan serangan akut adalah?',
    o: [
      'Oksigen 100% / Sumatriptan SC',
      'Penyekat beta propranolol oral',
      'Analgetik ibuprofen 400 mg oral',
      'Amitriptilin 25 mg sebelum tidur',
      'Parasetamol oral 500 mg tiap 8 jam',
    ],
    c: 0,
    e: 'Nyeri periorbital berat singkat dengan gejala otonom ipsilateral (lakrimasi, rinorea, sindrom Horner) berulang di jam yang sama khas Cluster Headache; terapi akut terbaik adalah oksigen 100% 12–15 L/menit dan triptan SC/intranasal.',
  },
  // 10
  {
    topic: 'Nyeri Kepala',
    v: 'Laki-laki 30 tahun karyawan kantoran mengeluh nyeri kepala seperti diikat pita kencang di seluruh kepala/dahi dan tengkuk sejak 3 hari saat lembur, intensitas ringan-sedang, tidak memberat dengan aktivitas fisik, tanpa mual atau fotofobia. Diagnosis dan terapi akutnya?',
    o: [
      'Tumor otak; deksametason IV',
      'Perdarahan subaraknoid; nimodipin',
      'Migrain tanpa aura; ergotamin',
      'Cluster headache; oksigen 100%',
      'TTH; analgetik sederhana',
    ],
    c: 4,
    e: 'Nyeri bilateral seperti tertekan/terikat pita, ringan-sedang, tidak diperberat aktivitas rutin, tanpa mual/fotofobia khas Tension-Type Headache.',
  },
  // 11
  {
    topic: 'Epilepsi',
    v: 'Laki-laki 22 tahun dibawa dalam keadaan kejang kelojotan seluruh tubuh yang sudah berlangsung terus-menerus selama 15 menit tanpa sadar di antara kejang. Setelah mengamankan jalan napas dan oksigen, obat lini pertama segera yang diberikan adalah?',
    o: [
      'Asam valproat sirup',
      'Fenitoin oral',
      'Manitol IV',
      'Benzodiazepin',
      'Karbamazepin oral',
    ],
    c: 3,
    e: 'Status epileptikus (kejang ≥ 5 menit atau berulang tanpa pulih kesadaran) ditatalaksana lini pertama (menit 0–10) dengan Benzodiazepin (Lorazepam/Diazepam IV atau Midazolam IM).',
  },
  // 12
  {
    topic: 'Epilepsi',
    v: 'Anak perempuan 8 tahun sering mendadak bengong selama 10 detik di kelas sambil berkedip cepat, tidak merespons panggilan, lalu langsung melanjutkan menulis tanpa kebingungan pascakejang. EEG menunjukkan gambaran spike-and-wave 3 Hz simetris. Obat pilihan utamanya adalah?',
    o: [
      'Fenitoin intravena',
      'Okskarbazepin oral',
      'Etosuksimid',
      'Karbamazepin oral',
      'Gabapentin kapsul',
    ],
    c: 2,
    e: 'Kejang absans (petit mal) dengan EEG 3 Hz spike-and-wave diterapi utama dengan Etosuksimid atau Asam Valproat. Karbamazepin dan fenitoin justru dapat memperburuk kejang absans.',
  },
  // 13
  {
    topic: 'Epilepsi',
    v: 'Perempuan 24 tahun penyandang epilepsi tonik-klonik umum berencana hamil dalam waktu dekat. Obat antiepilepsi manakah yang memiliki risiko teratogenik (defek tuba neuralis / spina bifida) PALING TINGGI sehingga sedapat mungkin dihindari pada wanita usia subur?',
    o: [
      'Levetirasetam',
      'Oxcarbazepine dosis rendah',
      'Asam folat',
      'Lamotrigin',
      'Asam Valproat',
    ],
    c: 4,
    e: 'Asam valproat memiliki risiko malformasi kongenital (terutama defek tuba neuralis) dan gangguan neurokognitif janin tertinggi di antara OAE, sehingga dihindari pada kehamilan jika ada alternatif seperti Lamotrigin/Levetirasetam.',
  },
  // 14
  {
    topic: 'Neuromuskular',
    v: 'Laki-laki 28 tahun datang dengan kelemahan kedua tungkai progresif sejak 3 hari lalu yang kini menjalar ke kedua lengan, disertai kesemutan di ujung kaki. Dua minggu sebelumnya pasien mengalami diare cair. Pemeriksaan fisik: kekuatan motorik menurun simetris (ascending), refleks fisiologis menghilang (arefleksia). Hasil pungsi lumbal khasnya adalah?',
    o: [
      'Xantokromia',
      'Pita oligoklonal saja',
      'Pleiositosis neutrofil dan glukosa sangat rendah',
      'BTA positif',
      'Disosiasi sitoalbumin',
    ],
    c: 4,
    e: 'Kelemahan asendens simetris dengan arefleksia pasca-infeksi (Campylobacter jejuni/ISPA) khas Sindrom Guillain-Barre (GBS); LCS menunjukkan disosiasi sitoalbumin dan diterapi dengan IVIG atau plasmaferesis.',
  },
  // 15
  {
    topic: 'Neuromuskular',
    v: 'Perempuan 27 tahun mengeluh kelopak mata sering turun (ptosis) dan penglihatan ganda (diplopia) terutama di sore hari setelah bekerja dan membaik setelah beristirahat tidur. Uji Wartenberg positif dan tes edrofonium (Tensilon) memperbaiki gejala sementara. Apakah patofisiologi dan terapi simtomatik lini pertamanya?',
    o: [
      'Autoantibodi reseptor ACh; Piridostigmin',
      'Degenerasi motor neuron; terapi riluzol',
      'Toksin botulinum; injeksi antitoksin',
      'Miastenia kongenital; diazepam oral',
      'Kerusakan mielin sentral; interferon beta',
    ],
    c: 0,
    e: 'Kelemahan otot okular/bulbar/ekstremitas yang memburuk dengan aktivitas dan membaik setelah istirahat (fatigabilitas) khas Miastenia Gravis; lini pertama simtomatik adalah penghambat asetilkolinesterase (Piridostigmin).',
  },
  // 16
  {
    topic: 'Gangguan Gerak',
    v: 'Laki-laki 67 tahun datang dengan tangan kanan gemetar saat istirahat seperti menghitung uang logam (pill-rolling resting tremor), langkah kaki kecil-kecil terseret (festinating gait), wajah kaku seperti topeng, dan tahanan roda gigi (cogwheel rigidity) saat sendi digerakkan. Patologi utama penyakit ini terjadi di?',
    o: [
      'Korteks serebelum',
      'Lobus oksipitalis',
      'Kornu anterior medula spinalis',
      'Saraf tepi',
      'Substansia nigra pars kompakta',
    ],
    c: 4,
    e: 'Trias bradikinesia, rigiditas, dan resting tremor (+ instabilitas postural) adalah Penyakit Parkinson akibat hilangnya neuron dopaminergik di substansia nigra; terapi paling efektif adalah Levodopa/Karbidopa.',
  },
  // 17
  {
    topic: 'Infeksi SSP',
    v: 'Laki-laki 22 tahun datang dengan demam tinggi 39,5°C, nyeri kepala hebat, kaku kuduk (+), tanda Kernig dan Brudzinski (+), serta kesadaran somnolen. Hasil LCS: keruh, tekanan meningkat, leukosit 2.400/µL dominan PMN, glukosa LCS sangat rendah (15 mg/dL, rasio < 0,4), protein 240 mg/dL. Diagnosis dan terapi empiris segera adalah?',
    o: [
      'Meningitis kriptokokus; terapi flukonazol',
      'Meningitis tuberkulosis; regimen OAT saja',
      'Encefalitis herpes simpleks; asiklovir saja',
      'Meningitis viral; observasi suportif saja',
      'Meningitis bakterial; Ceftriaxone IV',
    ],
    c: 4,
    e: 'LCS keruh, PMN tinggi, glukosa sangat rendah, dan protein tinggi khas Meningitis Bakterialis Akut; membutuhkan antibiotik empiris IV segera (seftriakson + vankomisin) dan deksametason.',
  },
  // 18
  {
    topic: 'Infeksi SSP',
    v: 'Perempuan 30 tahun dengan riwayat batuk lama mengeluh demam tidak terlalu tinggi, nyeri kepala, muntah, penurunan kesadaran perlahan selama 2 minggu, dan parese N. VI. Hasil LCS: jernih/xantokrom, sel 180/µL dominan limfosit, glukosa rendah (28 mg/dL), protein sangat tinggi (320 mg/dL). Apa diagnosisnya?',
    o: [
      'Meningitis viral',
      'Abses otak',
      'Perdarahan subaraknoid',
      'Meningitis tuberkulosis',
      'Meningitis bakterialis akut',
    ],
    c: 3,
    e: 'Onset subakut dengan kelumpuhan saraf kranial basal, LCS dominan limfosit, glukosa rendah, dan protein sangat tinggi (sering membentuk pellicle/jaring laba-laba) khas Meningitis TB.',
  },
  // 19
  {
    topic: 'Infeksi SSP',
    v: 'Laki-laki 34 tahun datang dengan demam, nyeri kepala, perubahan perilaku aneh, halusinasi penciuman, dan kejang fokal. MRI otak menunjukkan lesi hiperintens pada lobus temporalis medial bilateral. Hasil LCS menunjukkan dominasi limfosit dan glukosa normal. Apa terapi spesifik segera?',
    o: [
      'OAT 4FDC',
      'Asiklovir IV',
      'Amfoterisin B',
      'Albendasol',
      'Ceftriaxone IV',
    ],
    c: 1,
    e: 'Ensefalitis dengan keterlibatan khas lobus temporalis dan gangguan perilaku/kejang disebabkan Herpes Simplex Virus (HSV-1); terapi daruratnya adalah Asiklovir IV 10 mg/kgBB tiap 8 jam.',
  },
  // 20
  {
    topic: 'Infeksi SSP',
    v: 'Laki-laki 28 tahun penderita HIV/AIDS dengan CD4 42 sel/mm³ datang dengan sakit kepala kronis, kejang, dan hemiparesis kanan. CT scan kepala dengan kontras memperlihatkan beberapa lesi dengan penyengatan tepi berbentuk cincin (ring-enhancing lesions) di ganglia basalis. Terapi lini pertamanya adalah?',
    o: [
      'Kortikosteroid prednison tunggal',
      'Amfoterisin B liposomal IV',
      'Asiklovir IV selama 14 hari',
      'Pirimetamin + Sulfadiazin',
      'Metronidazol tunggal IV',
    ],
    c: 3,
    e: 'Lesi ring-enhancing multipel di ganglia basalis pada pasien HIV dengan CD4 < 100 paling sering disebabkan Toksoplasmosis serebri; diterapi dengan Pirimetamin-Sulfadiazin (+ leukovorin).',
  },
  // 21
  {
    topic: 'Nyeri & Radikulopati',
    v: 'Laki-laki 42 tahun kuli bangunan mengeluh nyeri punggung bawah menjalar hingga ke betis luar dan telapak kaki kanan setelah mengangkat beban berat, memberat saat batuk/mengejan. Tes Lasegue (straight leg raise) positif pada sudut 35°, refleks Achilles kanan menurun. Kemungkinan letak herniasi diskus (HNP) adalah?',
    o: [
      'C5–C6 (radiks C6)',
      'T12–L1 (radiks L1)',
      'L5–S1 (radiks S1)',
      'L2–L3 (radiks L3)',
      'L1–L2 (radiks L2)',
    ],
    c: 2,
    e: 'Nyeri radikuler ke aspek posterior betis/telapak kaki dengan penurunan refleks tendon Achilles khas untuk kompresi radiks S1 pada HNP segmen L5–S1.',
  },
  // 22
  {
    topic: 'Neuropati Perifer',
    v: 'Perempuan 38 tahun penjahit mengeluh kesemutan dan nyeri di ibu jari, jari telunjuk, jari tengah, dan setengah jari manis tangan kanan terutama malam hari sehingga sering mengibas-ngibaskan tangannya agar membaik. Tes Phalen dan Tinel pada pergelangan tangan positif. Saraf apa yang terjepit?',
    o: [
      'Nervus radialis',
      'Nervus medianus',
      'Nervus ulnaris',
      'Nervus muskulokutaneus',
      'Nervus aksilaris',
    ],
    c: 1,
    e: 'Parestesia 3,5 jari sisi radial dengan Phalen/Tinel sign positif merupakan kompresi nervus medianus di terowongan karpal (CTS).',
  },
  // 23
  {
    topic: 'Neuropati Perifer',
    v: 'Laki-laki 27 tahun mengalami fraktur sepertiga tengah batang humerus kanan. Saat diperiksa, pasien tidak mampu mengekstensikan pergelangan tangan dan jari-jarinya (wrist drop) serta mengalami baal pada punggung tangan antara ibu jari dan telunjuk. Saraf apakah yang cedera?',
    o: [
      'Nervus medianus',
      'Nervus torakikus longus',
      'Nervus radialis',
      'Nervus aksilaris',
      'Nervus ulnaris',
    ],
    c: 2,
    e: 'Fraktur diafisis humerus mencederai nervus radialis di sulkus spiralis, menyebabkan kelumpuhan otot ekstensor (wrist drop).',
  },
  // 24
  {
    topic: 'Neuropati Perifer',
    v: 'Laki-laki 31 tahun mengalami dislokasi siku dan kini jari manis serta jari kelingking kanannya menekuk membentuk cakar (claw hand), disertai atrofi otot hipotenar dan baal pada sisi ulnar tangan. Saraf apakah yang mengalami lesi?',
    o: [
      'Nervus peroneus komunis',
      'Nervus medianus',
      'Nervus femoralis',
      'Nervus ulnaris',
      'Nervus radialis',
    ],
    c: 3,
    e: 'Cedera nervus ulnaris di epikondilus medialis siku menyebabkan clawing jari ke-4 dan ke-5 serta gangguan sensorik sisi ulnar.',
  },
  // 25
  {
    topic: 'Demielinasi',
    v: 'Perempuan 29 tahun mengeluh penglihatan mata kanan buram mendadak disertai nyeri saat bola mata digerakkan (neuritis optika) yang membaik setelah 1 bulan, namun 6 bulan kemudian muncul kesemutan separuh tubuh dan kelemahan tungkai. MRI otak menunjukkan plak hiperintens multipel di periventrikular (Dawson fingers). Apa diagnosisnya?',
    o: [
      'Sklerosis Multipel',
      'Miastenia gravis',
      'GBS',
      'ALS',
      'Stroke berulang',
    ],
    c: 0,
    e: 'Defisit neurologis yang tersebar dalam ruang dan waktu (dissemination in space and time) pada wanita muda dengan neuritis optika dan Dawson fingers pada MRI khas Sklerosis Multipel.',
  },
  // 26
  {
    topic: 'Demensia',
    v: 'Laki-laki 74 tahun dibawa keluarga karena sering lupa hal yang baru terjadi dalam 2 tahun terakhir, sering tersesat saat pulang ke rumah, dan kesulitan mengelola uang, namun kesadaran tetap baik dan tidak ada riwayat stroke. MMSE skor 17. Terapi farmakologis lini pertama untuk memperlambat gejala adalah?',
    o: [
      'Benzodiazepin diazepam oral',
      'Penghambat asetilkolinesterase',
      'Antikonvulsan karbamazepin',
      'Antipsikotik haloperidol oral',
      'Prekursor dopamin levodopa',
    ],
    c: 1,
    e: 'Penurunan memori episodik progresif lambat pada lansia tanpa tanda fokal vaskular khas Penyakit Alzheimer; terapi simtomatik utamanya Donepezil/Rivastigmin/Galantamin (atau Memantin).',
  },
  // 27
  {
    topic: 'Vertigo',
    v: 'Perempuan 45 tahun datang dengan serangan pusing berputar hebat mendadak yang berlangsung 2 jam, disertai telinga kiri terasa penuh, berdenging (tinitus), dan penurunan pendengaran sensorineural nada rendah. Apa diagnosis paling tepat?',
    o: [
      'BPPV',
      'Penyakit Meniere',
      'Stroke serebelum',
      'Neuritis vestibularis',
      'Labirinitis bakterialis',
    ],
    c: 1,
    e: 'Tetrada vertigo episodik (20 menit–12 jam), tinitus, telinga terasa penuh (aural fullness), dan tuli sensorineural fluktuatif akibat hidrops endolimfe khas Penyakit Meniere.',
  },
  // 28
  {
    topic: 'Vertigo',
    v: 'Laki-laki 32 tahun mengeluh vertigo berputar terus-menerus selama 3 hari terakhir disertai mual muntah hebat dan ketidakseimbangan setelah mengalami flu 1 minggu lalu, tanpa gangguan pendengaran maupun tinitus. Tes impuls kepala (Head Impulse Test) abnormal. Apa diagnosisnya?',
    o: [
      'BPPV',
      'Neuroma akustik',
      'Neuritis vestibularis',
      'Migrain vestibular',
      'Penyakit Meniere',
    ],
    c: 2,
    e: 'Vertigo akut berkepanjangan (> 24 jam) pasca infeksi virus tanpa gejala pendengaran (koklear utuh) khas untuk neuritis vestibularis.',
  },
  // 29
  {
    topic: 'Infeksi SSP',
    v: 'Laki-laki 40 tahun petani datang dengan kaku rahang tidak bisa membuka mulut (trismus), wajah menyeringai (risus sardonicus), perut kaku seperti papan, dan kejang spasme otot punggung melengkung (opistotonus) yang dipicu cahaya/suara 7 hari setelah kakinya tertusuk paku berkarat. Imunisasi pasif spesifik yang wajib segera diberikan adalah?',
    o: [
      'Vaksinasi DPT ulang saja',
      'Antivirus asiklovir oral',
      'Serum rabies immunoglobulin',
      'HTIG + Metronidazol + Diazepam',
      'Salep penisilin topikal saja',
    ],
    c: 3,
    e: 'Tetanus membutuhkan netralisasi toksin bebas dengan HTIG (pilihan utama) atau ATS, eradikasi Clostridium tetani dengan Metronidazol, serta kontrol spasme dengan Diazepam dan ruang isolasi tenang.',
  },
  // 30
  {
    topic: 'Medula Spinalis',
    v: 'Laki-laki 26 tahun tertusuk pisau tepat mengenai separuh sisi kanan medula spinalis setinggi T10. Pada pemeriksaan ditemukan paralisis dan hilangnya sensasi proprioseptif/getar pada tungkai kanan, serta hilangnya sensasi nyeri dan suhu pada tungkai kiri. Sindrom apakah ini?',
    o: [
      'Sindrom Brown-Sequard',
      'Sindrom korda anterior',
      'Sindrom kauda ekuina',
      'Sindrom korda sentral',
      'Tabes dorsalis',
    ],
    c: 0,
    e: 'Hemiseksi medula spinalis (Brown-Sequard) menyebabkan defisit motorik dan proprioseptif/getar ipsilateral, serta hilangnya sensasi nyeri/suhu kontralateral 1–2 segmen di bawah lesi.',
  },
  // 31
  {
    topic: 'Medula Spinalis',
    v: 'Laki-laki 35 tahun penderita HIV lanjut mengeluh nyeri punggung bawah, baal di area selangkangan/bokong seperti duduk di pelana (saddle anesthesia), retensi urin/inkontinensia overflow, dan kelemahan kedua tungkai. Kondisi kegawatan bedah saraf ini disebut?',
    o: [
      'Polineuropati diabetik',
      'Sindrom Kauda Ekuina',
      'Sindrom korda sentral',
      'Spinal shock ringan',
      'Mielitis transversa ringan',
    ],
    c: 1,
    e: 'Kompresi radiks lumbosakral di bawah konus medularis menimbulkan saddle anesthesia, disfungsi sfingter (retensi urin), dan paraparesis LMN (Sindrom Kauda Ekuina), indikasi dekompresi bedah segera.',
  },
  // 32
  {
    topic: 'Tumor Otak',
    v: 'Perempuan 45 tahun datang dengan nyeri kepala progresif selama 5 bulan yang memberat di pagi hari disertai muntah dan kejang fokal. MRI kepala menunjukkan massa ekstra-aksial berbatas tegas yang menempel pada duramater dengan gambaran "dural tail sign". Jenis tumor otak tersering dengan gambaran ini adalah?',
    o: [
      'Schwannoma vestibular',
      'Meningioma',
      'Glioblastoma multiforme',
      'Astrositoma pilositik',
      'Meduloblastoma',
    ],
    c: 1,
    e: 'Tumor ekstra-aksial menempel dura dengan dural tail sign (sering pada wanita paruh baya) khas Meningioma (jinak namun mendesak jaringan otak).',
  },
  // 33
  {
    topic: 'Gangguan Otonom & Pupil',
    v: 'Laki-laki 56 tahun perokok berat datang dengan benjolan di apeks paru kanan (tumor Pancoast). Pada pemeriksaan wajah kanannya tampak kelopak mata sedikit turun (ptosis), pupil kanan lebih kecil daripada kiri (miosis), dan separuh wajah kanan tidak berkeringat (anhidrosis). Apa nama sindrom ini?',
    o: [
      'Sindrom Horner',
      'Sindrom Marcus Gunn',
      'Sindrom Parinaud',
      'Sindrom Argyll Robertson',
      'Sindrom Weber',
    ],
    c: 0,
    e: 'Trias ptosis, miosis, dan anhidrosis ipsilateral akibat gangguan jalur simpatis servikal/torakal atas (misalnya tumor Pancoast atau diseksi karotis) adalah Sindrom Horner.',
  },
  // 34
  {
    topic: 'Neurooftalmologi',
    v: 'Pasien mengeluh tidak dapat melirik ke arah temporal (lateral) pada mata kanannya sehingga mengalami diplopia horizontal saat melihat jauh. Saraf kranial dan otot ekstraokular manakah yang mengalami parese?',
    o: [
      'N. IV - m. oblikus superior',
      'N. II (saraf optikus)',
      'N. III - m. rektus medialis',
      'N. VI - m. rektus lateralis',
      'N. V (saraf trigeminus)',
    ],
    c: 3,
    e: 'M. rektus lateralis yang dipersarafi oleh N. VI (abdusens) berfungsi untuk abduksi bola mata (melirik ke arah lateral/temporal).',
  },
  // 35
  {
    topic: 'Motor Neuron',
    v: 'Laki-laki 55 tahun datang dengan kelemahan progresif kedua tangan dan kaki selama 8 bulan tanpa gangguan sensorik maupun gangguan kontrol BAB/BAK. Pemeriksaan menunjukkan tanda UMN (hiperrefleksia, Babinski +) sekaligus tanda LMN (atrofi otot tangan dan fasikulasi lidah). Apa diagnosisnya?',
    o: [
      'Poliomielitis paralitik akut',
      'Sindrom Guillain-Barre akut',
      'Amyotrophic Lateral Sclerosis',
      'Miastenia gravis okulobulbar',
      'Multipel sklerosis progresif',
    ],
    c: 2,
    e: 'Kombinasi defisit UMN dan LMN secara bersamaan tanpa keterlibatan sensorik, otonom, atau otot ekstraokular sangat khas untuk ALS.',
  },
  // 36
  {
    topic: 'Kegawatan Neurologi',
    v: 'Laki-laki 30 tahun dibawa ke IGD setelah jatuh dengan penurunan kesadaran dan kejang umum. Pada pemeriksaan ditemukan ukuran pupil kanan 6 mm tidak bereaksi terhadap cahaya, sedangkan kiri 3 mm reaktif, disertai hemiparesis kiri. Herniasi otak tipe apakah yang paling mungkin terjadi?',
    o: [
      'Herniasi kulit kepala',
      'Herniasi serebelar ke atas',
      'Herniasi subfalsin',
      'Herniasi unkus (N. III)',
      'Tidak ada herniasi',
    ],
    c: 3,
    e: 'Dilatasi pupil ipsilateral (parese N. III akibat kompresi oleh unkus lobus temporalis) disertai hemiparesis kontralateral menandakan herniasi unkus.',
  },
  // 37
  {
    topic: 'Neurologi Infeksi',
    v: 'Laki-laki 29 tahun memiliki riwayat digigit anjing liar di betis kanan 2 bulan lalu dan tidak pernah menerima vaksinasi. Kini datang dengan demam, gelisah, nyeri saat menelan air hingga tampak sangat takut melihat air (hidrofobia), takut hembusan angin (aerofobia), dan hipersalivasi. Apa diagnosisnya?',
    o: [
      'Tetanus',
      'Meningitis viral',
      'Rabies fase ensefalitik',
      'Botulisme',
      'Encefalopati hepatik',
    ],
    c: 2,
    e: 'Riwayat gigitan hewan penular rabies diikuti masa inkubasi berminggu-minggu lalu hidrofobia, aerofobia, dan hipersalivasi khas Rabies (sangat fatal setelah muncul gejala klinis).',
  },
  // 38
  {
    topic: 'Toksikologi Saraf',
    v: 'Laki-laki 26 tahun pekerja restoran makan makanan kaleng rumahan yang menggembung, 18 jam kemudian mengalami penglihatan ganda (diplopia), mulut kering, suara serak, disfagia, diikuti paralisis otot flaksid yang turun secara simetris dari kepala ke ekstremitas (descending paralysis) dengan sensasi tetap normal. Toksin apa penyebabnya?',
    o: [
      'Organofosfat',
      'Toksin Botulinum',
      'Sianida',
      'Toksin tetanus',
      'Bungarotoksin',
    ],
    c: 1,
    e: 'Paralisis bulbar dan desendens simetris tanpa demam dan tanpa gangguan sensorik pascakonsumsi makanan kaleng disebabkan toksin botulinum yang memblokade pelepasan asetilkolin di taut neuromuskular.',
  },
  // 39
  {
    topic: 'Neurologi Vaskular',
    v: 'Laki-laki 65 tahun penderita hipertensi kronis mendadak mengalami kelemahan murni pada wajah, lengan, dan tungkai kanan tanpa gangguan sensorik, tanpa afasia, dan tanpa gangguan lapang pandang (pure motor hemiparesis). CT scan tidak menunjukkan perdarahan. Tipe stroke apakah ini?',
    o: [
      'Infark batang otak masif',
      'Trombosis sinus sagitalis',
      'Perdarahan subaraknoid',
      'Infark kortikal arteri serebri media luas',
      'Stroke lakunar',
    ],
    c: 4,
    e: 'Pure motor hemiparesis merupakan sindrom stroke lakunar tersering akibat oklusi arteri penetrans kecil (arteri lentikulostriata) yang mendarahi kapsula interna.',
  },
  // 40
  {
    topic: 'Neurologi Vaskular',
    v: 'Laki-laki 68 tahun tiba-tiba bicara lancar namun kata-kata yang keluar tidak bermakna/mengandung neologisme ("word salad") dan tidak memahami perintah dokter. Tidak ada hemiparesis bermakna. Dimanakah letak lesi afasia tersebut?',
    o: [
      'Area Wernicke',
      'Serebelum',
      'Area Broca (girus frontalis inferior kiri)',
      'Lobus oksipitalis',
      'Kapsula interna kanan',
    ],
    c: 0,
    e: 'Afasia sensorik/reseptif (bicara lancar tetapi tidak masuk akal dan gangguan pemahaman/komprehensi) terletak pada Area Wernicke di lobus temporalis hemisfer dominan.',
  },
  // 41
  {
    topic: 'Neurologi Vaskular',
    v: 'Perempuan 64 tahun tiba-tiba tidak mampu mengucapkan kalimat dengan lancar, bicara terbata-bata hanya 1–2 kata dengan usaha keras, namun pasien memahami sepenuhnya seluruh perintah lisan dan tulisan dokter. Tipe afasia apakah ini?',
    o: [
      'Afasia Broca',
      'Disartria perifer',
      'Afasia global',
      'Afasia Wernicke',
      'Afasia transkortikal sensorik',
    ],
    c: 0,
    e: 'Komprehensi utuh tetapi kelancaran bicara (fluency) dan repetisi terganggu adalah Afasia Broca (lesi lobus frontalis inferior hemisfer dominan).',
  },
  // 42
  {
    topic: 'Gangguan Tidur & Saraf',
    v: 'Laki-laki 22 tahun sering mengalami serangan kantuk berat tak tertahankan di siang hari sehingga tiba-tiba tertidur saat rapat, disertai episode hilangnya tonus otot lutut dan leher mendadak saat tertawa terbahak-bahak (katapleksi) serta kelumpuhan sesaat saat bangun tidur. Apa diagnosisnya?',
    o: [
      'Kejang atonik generalisata',
      'Insomnia kronis primer',
      'Sindrom kaki gelisah (RLS)',
      'Narkolepsi',
      'Sleep apnea obstruktif berat',
    ],
    c: 3,
    e: 'Tetrada kantuk siang berlebihan, katapleksi (hilangnya tonus dipicu emosi), halusinasi hipnagogik, dan sleep paralysis khas Narkolepsi.',
  },
  // 43
  {
    topic: 'Defisiensi Vitamin Saraf',
    v: 'Laki-laki 48 tahun pecandu alkohol kronis dibawa dengan gangguan kesadaran (kebingungan/ensefalopati), gerakan bola mata tidak terkendali (nistagmus dan oftalmoplegia), serta jalan sempoyongan (ataksia). Vitamin apa yang harus segera disuntikkan IV?',
    o: [
      'Vitamin B12 intramuskular',
      'Suplemen vitamin D3 oral',
      'Vitamin C dosis tinggi',
      'Asam folat dosis harian',
      'Vitamin B1 (Tiamin)',
    ],
    c: 4,
    e: 'Trias kebingungan, oftalmoplegia/nistagmus, dan ataksia pada malnutrisi/alkoholisme adalah Ensefalopati Wernicke akibat defisiensi tiamin (Vit B1); berikan Tiamin IV sebelum glukosa.',
  },
  // 44
  {
    topic: 'Defisiensi Vitamin Saraf',
    v: 'Perempuan 58 tahun pasca gastrektomi total datang dengan kesemutan kedua kaki, gangguan keseimbangan saat gelap (Romberg positif, kehilangan sensasi getar/propriosepsi), dan kelemahan tungkai (tanda UMN), disertai anemia makrositik (MCV 112 fL). Apa diagnosis neurologisnya?',
    o: [
      'Poliomielitis paralitik akut',
      'Neurosifilis tabes dorsalis',
      'Defisiensi Vitamin B12',
      'Miastenia gravis generalisata',
      'Sindrom Guillain-Barre akut',
    ],
    c: 2,
    e: 'Defisiensi B12 merusak kolumna dorsalis (propriosepsi/getar) dan traktus kortikospinalis lateral (kelemahan spastik) disertai anemia megaloblastik.',
  },
  // 45
  {
    topic: 'Saraf Perifer',
    v: 'Laki-laki 30 tahun tertidur semalaman dengan lengan kanan menggantung di sandaran kursi keras. Keesokan paginya ia mengalami wrist drop ("Saturday night palsy") namun ekstensi siku (otot triseps) masih baik. Saraf dan lokasi kompresinya adalah?',
    o: [
      'N. ulnaris di terowongan kubital',
      'N. aksilaris di leher humerus',
      'N. medianus di terowongan karpal',
      'Pleksus brakialis atas',
      'N. radialis sulkus spiralis',
    ],
    c: 4,
    e: 'Saturday night palsy adalah neuropati kompresif N. radialis di alur spiralis humerus; cabang ke otot triseps keluar lebih proksimal sehingga ekstensi siku masih terjaga.',
  },
  // 46
  {
    topic: 'Nyeri Kepala',
    v: 'Perempuan 68 tahun mengeluh sakit kepala sebelah kanan baru sejak 3 minggu lalu, nyeri kulit kepala saat menyisir rambut, nyeri rahang saat mengunyah (jaw claudication), dan kemarin penglihatan mata kanannya mendadak gelap. LED 98 mm/jam. Tindakan darurat untuk mencegah kebutaan permanen pada mata sebelahnya adalah?',
    o: [
      'Kortikosteroid tinggi segera (GCA)',
      'Berikan terapi aspirin dosis tunggal',
      'Jadwalkan operasi ekstraksi katarak',
      'Berikan obat migrain sumatriptan oral',
      'Tunggu hasil biopsi arteri temporalis baru terapi',
    ],
    c: 0,
    e: 'Arteritis sel raksasa (Arteritis Temporal) dengan gejala jaw claudication, LED tinggi, dan kehilangan penglihatan akut membutuhkan kortikosteroid dosis tinggi SEGERA tanpa menunggu biopsi.',
  },
  // 47
  {
    topic: 'Serebelum',
    v: 'Laki-laki 52 tahun mengalami stroke di area serebelum kanan. Saat diperiksa, ketika pasien diminta menyentuh ujung hidungnya lalu menyentuh jari pemeriksa tampak gemetar saat mendekati target (intention tremor) dan gerakan melewati sasaran (dismetria), serta kesulitan membolak-balikkan telapak tangan dengan cepat (disdiadokokinesia). Pada sisi tubuh manakah defisit tersebut muncul?',
    o: [
      'Hanya di wajah',
      'Hanya di lidah',
      'Bilateral merata selalu',
      'Kontralateral (kiri)',
      'Ipsilateral (kanan)',
    ],
    c: 4,
    e: 'Jalur serebelum mengalami persilangan ganda sehingga lesi hemisfer serebelum menghasilkan tanda ataksia serebelar (dismetria, disdiadokokinesia, intention tremor) pada sisi IPSILATERAL.',
  },
  // 48
  {
    topic: 'Nyeri Kepala',
    v: 'Perempuan 27 tahun dengan obesitas mengeluh sakit kepala kronis yang memburuk saat berbaring dan batuk, penglihatan kabur sesaat saat berubah posisi, dan tinitus berdenyut. Funduskopi tampak papiledema bilateral, namun CT/MRI otak normal tanpa massa maupun hidrosefalus. Tekanan pembukaan pungsi lumbal 34 cmH2O. Apa diagnosis dan obat pilihannya?',
    o: [
      'IIH; Asetazolamid + turun berat badan',
      'Hidrosefalus tekanan normal; VP shunt',
      'Tumor otak primer; terapi kemoterapi',
      'Meningitis bakterial; ceftriaxone IV',
      'Migrain kronis; profilaksis propranolol',
    ],
    c: 0,
    e: 'Wanita usia subur dengan obesitas, gejala peningkatan TIK, papiledema, pencitraan otak normal, dan tekanan pembukaan LCS > 25 cmH2O adalah Hipertensi Intrakranial Idiopatik; terapi utamanya Asetazolamid dan diet.',
  },
  // 49
  {
    topic: 'Gangguan Kesadaran',
    v: 'Laki-laki 72 tahun mengalami penurunan kesadaran akut dengan refleks cahaya pupil tetap ada, napas cepat, dan pola motorik deserebrasi atau tidak adanya tanda neurologis fokal. Penyebab tersering koma tanpa tanda fokal dan refleks pupil utuh adalah?',
    o: [
      'Perdarahan serebelum',
      'Hematoma epidural masif',
      'Ensefalopati metabolik',
      'Herniasi unkus',
      'Infark batang otak pons',
    ],
    c: 2,
    e: 'Koma metabolik/toksik umumnya bersifat simetris tanpa defisit fokal dan mempertahankan refleks cahaya pupil (kecuali intoksikasi antikolinergik/opioid/barbiturat berat).',
  },
  // 50
  {
    topic: 'Trauma & Nyeri',
    v: 'Laki-laki 46 tahun mengeluh nyeri leher menjalar hingga ke ibu jari dan jari telunjuk tangan kanan disertai kelemahan fleksi siku (otot biseps) dan penurunan refleks biseps. Radiks saraf servikal manakah yang paling mungkin mengalami kompresi?',
    o: [
      'Radiks T1 (HNP T1–T2)',
      'Radiks C6 (HNP C5–C6)',
      'Radiks C8 (HNP C7–T1)',
      'Radiks C4 (HNP C3–C4)',
      'Radiks C7 (HNP C6–C7)',
    ],
    c: 1,
    e: 'Radikulopati C6 (herniasi diskus C5–C6) menyebabkan nyeri/baal ke ibu jari-telunjuk, kelemahan fleksi siku/ekstensi pergelangan, dan penurunan refleks biseps/brachioradialis.',
  },
];

export const NEUROLOGI_QUESTIONS: Question[] = NEUROLOGI_CASES.map((item, idx) => ({
  id: `neurologi-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
