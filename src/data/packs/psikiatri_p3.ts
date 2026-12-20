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
    topic: 'Episode Depresi Berat Tanpa Gejala Psikotik — Kriteria & Durasi',
    v: 'Perempuan 31 tahun datang mengeluh sejak 4 minggu terakhir hampir setiap hari sepanjang hari merasa sangat sedih murung, tidak bisa menikmati aktivitas membaca maupun berkumpul yang dulu sangat digemarinya (anhedonia), mudah lelah tak bertenaga, berat badan turun 4 kg karena tak nafsu makan, bangun jam 3 pagi lalu tak bisa tidur lagi, merasa tidak berguna, dan sulit berkonsentrasi di kantor. Tidak ada halusinasi maupun riwayat mania. Diagnosis paling tepat adalah?',
    o: [
      'Episode depresif berat tanpa gejala psikotik',
      'Gangguan bipolar tipe II',
      'Gangguan penyesuaian ringan',
      'Distimia (membutuhkan durasi >= 2 tahun)',
      'Skizofrenia residual',
    ],
    c: 0,
    e: 'Episode depresif (minimal 2 minggu hampir setiap hari) memiliki 3 gejala utama (afek depresif, hilang minat/anhedonia, mudah lelah/energi turun) ditambah gejala penyerta (konsentrasi turun, percaya diri turun, rasa bersalah/tak berguna, pesimis, ide bunuh diri, gangguan tidur, nafsu makan turun). Depresi berat memenuhi seluruh 3 gejala utama + >= 4 gejala tambahan.',
  },
  // 2
  {
    topic: 'Episode Depresi Berat Dengan Gejala Psikotik (Kongruen Mood)',
    v: 'Laki-laki 56 tahun sejak 6 minggu terakhir murung berat, tidak mau makan, berat badan turun 7 kg, menyalahkan dirinya habis-habisan, serta kini meyakini secara mutlak bahwa seluruh organ ususnya telah membusuk mati (waham somatik/nihilistik) dan mendengar satu suara berat menghinanya bahwa ia berdosa besar layak dihukum mati (halusinasi sejalan mood). Tidak pernah ada riwayat episode manik. Tata laksana farmakologi lini pertama paling efektif dibanding monoterapi adalah?',
    o: [
      'Benzodiazepin tunggal saja',
      'Haloperidol tunggal tanpa antidepresan selamanya',
      'Antidepresan ditambah Antipsikotik atipikal',
      'Litium tunggal tanpa obat lain',
      'Cukup konseling ringan rawat jalan 3 bulan lagi',
    ],
    c: 2,
    e: 'Episode depresif berat dengan ciri psikotik (sering berupa waham dosa, kemiskinan, penyakit/nihilistik yang sesuai mood depresif) memiliki respons sangat buruk bila hanya diberi antidepresan atau antipsikotik saja; kombinasi Antidepresan + Antipsikotik (atau ECT) adalah standar emas.',
  },
  // 3
  {
    topic: 'Gangguan Depresi Persisten (Distimia)',
    v: 'Laki-laki 34 tahun datang karena merasa dirinya "selalu hidup dalam awan mendung" hampir setiap hari selama lebih dari 3 tahun terakhir. Ia sering merasa kurang bertenaga, kurang percaya diri, pesimis, dan kurang menikmati hidup, tetapi masih sanggup bekerja rutin di kantor meski tidak maksimal, tidak pernah memenuhi kriteria penuh episode depresi berat, dan tidak pernah memiliki periode bebas gejala selama > 2 bulan berturut-turut sejak 3 tahun lalu. Diagnosis yang paling tepat adalah?',
    o: [
      'Siklotimia',
      'Gangguan panik',
      'Skizofrenia simpleks',
      'Episode depresif berat',
      'Distimia (Depresi menetap)',
    ],
    c: 4,
    e: 'Distimia (F34.1 / Persistent Depressive Disorder DSM-5) ditandai afek depresif kronis berderajat ringan-sedang yang berlangsung minimal 2 tahun pada dewasa (1 tahun pada anak/remaja) tanpa jeda bebas gejala melebihi 2 bulan.',
  },
  // 4
  {
    topic: 'Gangguan Bipolar Tipe I (Episode Kini Manik dengan/tanpa Psikotik)',
    v: 'Perempuan 27 tahun dibawa keluarganya karena sejak 10 hari terakhir tidak tidur sama sekali namun tetap penuh energi tanpa henti, berbicara sangat cepat tak bisa disela ("pressured speech"), melompat-lompat antar ide ("flight of ideas"), berdandan mencolok, menghabiskan seluruh limit kartu kredit untuk membeli 12 ponsel baru, serta mengaku sebagai pewaris tunggal perusahaan multinasional besar (waham kebesaran), sehingga terpaksa cuti dan hampir celaka menabrak mobil karena nekat mengebut. Setahun lalu ia pernah mengalami depresi berat 2 bulan. Diagnosisnya adalah?',
    o: [
      'ADHD dewasa',
      'Gangguan bipolar tipe II',
      'Bipolar I episode manik',
      'Skizofrenia hebefrenik',
      'Siklotimia',
    ],
    c: 2,
    e: 'Satu kali saja mengalami Episode Manik penuh (durasi >= 7 hari atau berapa hari pun bila sampai dirawat inap atau ada ciri psikotik, disertai hendaya berat fungsi sosial/pekerjaan) sudah mutlak menegakkan diagnosis Gangguan Bipolar Tipe I.',
  },
  // 5
  {
    topic: 'Gangguan Bipolar Tipe II (Hipomania + Depresi Mayor, Tanpa Pernah Mania)',
    v: 'Laki-laki 29 tahun datang ke klinik dalam kondisi tertekan berat selama 3 minggu terakhir (sedih mendalam, tidak berenergi, insomnia, putus asa — episode depresif mayor). Saat menggali riwayat masa lalu dengan cermat sebelum meresepkan obat, pasien mengaku 4 bulan lalu pernah mengalami periode selama 6 hari di mana ia tidur hanya 3 jam/malam tapi segar bugar, sangat produktif menyelesaikan proyek 1 bulan dalam semalam, lebih banyak bicara, dan lebih berani, namun TIDAK sampai berhalusinasi, tidak perlu dirawat inap, dan pekerjaannya justru dinilai baik saat itu. Diagnosisnya adalah?',
    o: [
      'Gangguan depresi unipolar biasa',
      'Gangguan Bipolar Tipe II',
      'Gangguan bipolar tipe I',
      'Gangguan kepribadian skizoid',
      'Siklotimia',
    ],
    c: 1,
    e: 'Membedakan Bipolar Tipe II (episode depresi mayor + riwayat hipomania >= 4 hari tanpa hendaya sosial berat/psikosis/rawat inap) dari depresi unipolar sangat krusial, karena pemberian antidepresan monoterapi pada bipolar berisiko memicu switch manik dan rapid cycling!',
  },
  // 6
  {
    topic: 'Siklotimia (Cyclothymic Disorder)',
    v: 'Perempuan 25 tahun sejak 2,5 tahun terakhir sering berganti-ganti suasana hati naik dan turun setiap beberapa minggu: kadang 5 hari sangat bersemangat, banyak ide, hemat tidur, dan banyak bicara (gejala hipomanik subthreshold), lalu berganti menjadi 2 minggu murung, lesu, pesimis, dan kurang percaya diri (gejala depresif ringan), namun BELUM PERNAH mencapai keparahan episode depresif mayor maupun mania penuh, tanpa periode stabil > 2 bulan. Diagnosisnya adalah?',
    o: [
      'Gangguan distimia murni tanpa fase naik',
      'Gangguan afektif bipolar tipe I episode manik',
      'Siklotimia (fluktuasi ≥ 2 thn gejala ringan)',
      'Gangguan kepribadian ambang (borderline)',
      'Gangguan skizoafektif tipe depresif kronis',
    ],
    c: 2,
    e: 'Siklotimia (F34.0) adalah ketidakstabilan mood menetap >= 2 tahun berupa banyak periode depresi ringan dan elevasi mood ringan di bawah ambang episode depresif mayor maupun manik.',
  },
  // 7
  {
    topic: 'Bahaya Pemberian Antidepresan Monoterapi pada Depresi Bipolar',
    v: 'Seorang pasien datang dengan episode depresi berat, namun saat ditanya riwayat keluarga ibunya menderita gangguan bipolar dan pasien sendiri 6 bulan lalu pernah mengalami periode hipomania 1 minggu. Mengapa dokter dilarang memberikan monoterapi antidepresan (mis. Fluoksetin tunggal) tanpa penstabil mood (mood stabilizer) atau antipsikotik atipikal?',
    o: [
      'Karena SSRI tidak bekerja sama sekali pada bipolar',
      'Karena antidepresan memicu gagal ginjal dalam 24 jam',
      'Karena menyebabkan parkinsonisme berat pada 80% kasus',
      'Antidepresan tunggal berisiko picu switch ke mania',
      'Karena antidepresan menurunkan tensi hingga syok berat',
    ],
    c: 3,
    e: 'Pilar pengobatan depresi bipolar adalah penstabil mood dan antipsikotik atipikal berbasis bukti (Quetiapin, Lurasidon, Litium, Lamotrigin, atau kombinasi Olanzapin-Fluoksetin); antidepresan monoterapi kontraindikasi pada Bipolar I karena memicu switch manik.',
  },
  // 8
  {
    topic: 'Litium Karbonat: Indikasi Emas, Efek Samping Kronis, dan Pemeriksaan Pra-Terapi',
    v: 'Laki-laki 30 tahun didiagnosis Gangguan Bipolar Tipe I dan dokter memutuskan memulai terapi pemeliharaan dengan Litium karbonat (baku emas pencegahan bunuh diri dan relaps manik-depresif). Mengingat indeks terapi Litium sangat sempit (0,6–1,2 mEq/L) dan diekskresikan utuh lewat ginjal, tiga pemeriksaan laboratorium WAJIB sebelum memulai Litium beserta dua efek samping jangka panjang terseringnya adalah?',
    o: [
      'Kadar enzim amilase pankreas saja; efek samping diare kronis',
      'Hanya hitung leukosit mingguan; efek samping agranulositosis',
      'Cek ginjal, TSH, elektrolit, EKG & hamil; ES hipotiroid/DI',
      'Foto toraks, audiometri & asam urat; efek samping alopecia',
      'Hanya glukosa darah dan HbA1c; efek samping hiperprolaktinemia',
    ],
    c: 2,
    e: 'Litium diekskresi ginjal (bersaing dengan reabsorpsi Na+), menumpuk di tiroid menghambat pelepasan hormon tiroid (hipotiroidisme ~10–20%), dan membuat duktus kolektivus resisten terhadap ADH (diabetes insipidus nefrogenik). Pada wanita hamil trimester I membawa risiko malformasi jantung Ebstein anomaly.',
  },
  // 9
  {
    topic: 'Intoksikasi Litium Akibat Interaksi OAINS / Diuretik / Dehidrasi',
    v: 'Perempuan 45 tahun penderita Bipolar I yang selama 2 tahun stabil memakai Litium 900 mg/hari mengalami nyeri lutut lalu selama 1 minggu terakhir rutin meminum Ibuprofen (atau mulai obat hipertensi Diuretik Tiazid / ACE-inhibitor dan mengalami muntah-diare dehidrasi). Ia datang ke IGD dengan tremor kasar berat di kedua tangan, ataksia berjalan sempoyongan, bicara pelo (disartria), muntah, kebingungan, dan hiperrefleksia; kadar Litium serum 2,4 mEq/L! Mekanisme penyebab dan tata laksananya adalah?',
    o: [
      'Berikan arang aktif oral karena efektif mengikat ion litium',
      'NSAID naikkan kadar litium; stop litium, NaCl IV & HD bila berat',
      'Ibuprofen turunkan kadar litium; naikkan dosis jadi 1.800 mg',
      'Tambahkan injeksi haloperidol intramuskular sebagai antidotum',
      'Berikan diuretik furosemid IV tanpa resusitasi cairan infus',
    ],
    c: 1,
    e: 'OAINS, thiazide, ACEi, dan deplesi natrium memicu retensi litium toksik. Catatan kritis IGD: activated charcoal tidak mengikat litium; tata laksana utama berupa hidrasi salin isotonik dan hemodialisis bila gejala neurologis berat, gangguan ginjal, atau kadar > 2,5–4,0 mEq/L.',
  },
  // 10
  {
    topic: 'Asam Valproat pada Bipolar: Bahaya Teratogenik pada Wanita Usia Subur',
    v: 'Perempuan 24 tahun yang baru menikah dan berencana memiliki anak terdiagnosis Gangguan Bipolar tipe I episode manik. Mengapa Natrium Divalproat / Asam Valproat sebaiknya DIHINDARI sebagai terapi rumatan jangka panjang pada wanita usia subur kecuali tidak ada alternatif lain dan memakai kontrasepsi sangat efektif?',
    o: [
      'Karena valproat menyebabkan menopause dini dalam waktu 1 bulan',
      'Karena valproat menyebabkan ginjal polikistik dominan janin',
      'Karena valproat hanya efektif bekerja pada pasien laki-laki',
      'Karena valproat memicu hipotiroidisme berat pada 90% wanita',
      'Valproat teratogenik kuat picu defek tuba neuralis & turun IQ',
    ],
    c: 4,
    e: 'Valproat memiliki risiko teratogenik tertinggi untuk spina bifida dan gangguan neurokognitif anak (serta berat badan naik, rambut rontok, hiperamonemia/hepatotoksisitas, dan PCOS), sehingga dihindari sebisa mungkin pada wanita usia subur.',
  },
  // 11
  {
    topic: 'Lamotrigin pada Depresi Bipolar & Risiko Sindrom Stevens-Johnson (SJS)',
    v: 'Seorang pasien Gangguan Bipolar tipe II yang didominasi episode depresi berulang mulai diberi penstabil mood Lamotrigin (yang sangat efektif mencegah relaps depresi bipolar, walau lemah untuk mania akut). Mengapa dosis awal Lamotrigin WAJIB dititrasi sangat perlahan selama beberapa minggu (mis. mulai 25 mg/hari, apalagi bila dikombinasikan dengan Asam Valproat)?',
    o: [
      'Karena lamotrigin menyebabkan akatisia motorik berat',
      'Agar kadar natrium plasma pasien tidak turun drastis',
      'Untuk mencegah pembentukan batu empedu pada minggu ke-1',
      'Agar pasien tidak mengantuk berlebihan di siang hari',
      'Titrasi cepat tingkatkan risiko ruam fatal SJS/TEN',
    ],
    c: 4,
    e: 'Lamotrigin unggul sebagai pemeliharaan pencegahan episode depresi bipolar, namun wajib titrasi sangat lambat (dan dosis diturunkan 50% bila bersama valproat) guna mencegah ruam kulit serius SJS/TEN.',
  },
  // 12
  {
    topic: 'Farmakologi Antidepresan Lini Pertama (SSRI) & Mekanisme Kerja',
    v: 'Perempuan 28 tahun datang dengan episode depresi sedang pertama kali (tanpa riwayat mania) dan memilih memulai terapi obat sekaligus psikoterapi CBT. Golongan antidepresan lini pertama paling aman karena profil efek samping ringan, tidak kardiotoksik pada overdosis dibanding antidepresan trisiklik, serta tidak memerlukan pantangan makanan tiramin seperti MAOI adalah?',
    o: [
      'Haloperidol oral',
      'Alprazolam jangka panjang sebagai monoterapi depresi',
      'Selective Serotonin Reuptake Inhibitor',
      'Fenelzin (MAOI)',
      'Amitriptilin 150 mg',
    ],
    c: 2,
    e: 'SSRI adalah terapi farmakologis lini pertama untuk depresi mayor dan sebagian besar gangguan cemas karena efektivitas baik, tolerabilitas tinggi, dan keamanan relatif bila terjadi overdosis dibanding TCA/MAOI.',
  },
  // 13
  {
    topic: 'Waktu Onset Efek Terapeutik Antidepresan & Durasi Terapi Pemeliharaan Depresi',
    v: 'Pasien depresi mayor yang baru 5 hari minum Sertralin 50 mg/hari kembali ke klinik dengan kecewa karena merasa sedihnya belum membaik sama sekali, dan hanya merasakan sedikit mual ringan. Konseling penting dokter mengenai onset kerja antidepresan serta berapa lama obat harus diteruskan setelah gejala depresi membaik penuh pada episode pertama adalah?',
    o: [
      'Langsung naikkan dosis menjadi 400 mg mulai hari ini juga',
      'Hentikan sertralin hari ini karena dianggap obat gagal total',
      'Ganti antidepresan dengan alkohol ringan setiap malam hari',
      'Efek penuh 2–4 mgg; lanjutkan min 6–9 bln usai remisi',
      'Cukup minum selama 2 minggu lalu berhenti secara mendadak',
    ],
    c: 3,
    e: 'Edukasi krusial saat meresepkan SSRI: butuh waktu 2–6 minggu untuk melihat respons klinis bermakna (meski tidur/energi membaik lebih dulu), dan fase pemeliharaan minimal 6–12 bulan setelah sembuh mencegah relaps; penghentian harus bertahap (tapering) agar tidak terjadi discontinuation syndrome.',
  },
  // 14
  {
    topic: 'Sindrom Serotonin (Serotonin Syndrome) Akibat Kombinasi Obat Serotonergik',
    v: 'Laki-laki 33 tahun yang rutin meminum Fluoksetin 40 mg/hari baru saja meminum Tramadol berulang (atau Linezolid / Dekstrometorfan dosis tinggi / Litium / Sumatriptan) 6 jam lalu, lalu dibawa ke IGD dalam kondisi gelisah bingung, berkeringat deras, demam 39,2°C, pupil melebar, takikardia, tekanan darah 170/100 mmHg, diare bising usus hiperaktif, serta pemeriksaan tungkai bawah memperlihatkan KLONUS PERGELANGAN KAKI SPONTAN/TERINDUKSI dan hiperrefleksia mencolok! Diagnosis kegawatan dan antidotum antagonis serotonin yang diberikan adalah?',
    o: [
      'Sindrom neuroleptik maligna; beri bromokriptin',
      'Hipertiroidisme subklinis; berikan propiltiourasil',
      'Sindrom Serotonin; stop obat & Siproheptadin',
      'Sindrom putus opioid akut; beri metadon segera',
      'Distonia akut berat; cukup difenhidramin tunggal',
    ],
    c: 2,
    e: 'Perbedaan klasik IGD: Sindrom Serotonin (onset sangat cepat < 24 jam pascakombinasi serotonergik, hiperaktif neuromuskular: KLONUS, hiperrefleksia, tremor, diare/bising usus meningkat) vs SNM (onset hari–minggu pasca antipsikotik, rigiditas pipa timah, refleks turun, CK sangat tinggi). Terapi: stop pemicu, benzodiazepin, dan siproheptadin.',
  },
  // 15
  {
    topic: 'Kegawatan Bunuh Diri: Faktor Risiko Tertinggi & Penanganan Segera',
    v: 'Laki-laki 62 tahun duda yang baru pensiun dan baru didiagnosis kanker paru lanjut datang dengan wajah datar tanpa harapan, sudah membagikan seluruh jam tangan kesayangannya kepada tetangga kemarin, serta mengaku tadi pagi telah membeli tali dan menulis surat wasiat untuk mengakhiri hidupnya malam ini. Tingkat risiko dan keputusan klinis mutlak saat ini adalah?',
    o: [
      'Risiko bunuh diri tinggi; awasi ketat & rawat inap',
      'Tunggu 3 minggu lagi lihat apakah niat bunuh diri hilang sendiri',
      'Sarankan jalan-jalan ke pantai sendirian agar pikiran tenang',
      'Beri resep alprazolam 30 butir dan pulangkan sore ini juga',
      'Berikan metilfenidat dosis tinggi agar semangat hidup kembali',
    ],
    c: 0,
    e: 'Menanyakan niat/rencana bunuh diri secara langsung dan empatik TIDAK memicu pasien bunuh diri melainkan menyelamatkan nyawa; adanya rencana spesifik, sarana tersedia, keputusasaan mendalam, dan tindakan perpisahan mengharuskan pengamanan dan rawat inap segera.',
  },
  // 16
  {
    topic: 'Antidepresan Khusus: Mirtazapin pada Pasien Depresi + Insomnia + Nafsu Makan Turun',
    v: 'Seorang pasien lansia atau pasien kanker dengan depresi mayor mengeluh sangat sulit tidur (insomnia berat), mual, dan berat badan turun drastis karena tidak ada nafsu makan sama sekali. Antidepresan atipikal (agonis alfa-2 presinaptik/antagonis 5-HT2 & 5-HT3 & H1 kuat) yang sangat menguntungkan karena efek sampingnya justru MENINGKATKAN NAFSU MAKAN/BERAT BADAN dan BERSIFAT SEDATIF MEMBANTU TIDUR (tanpa disfungsi seksual) adalah?',
    o: [
      'Amitriptilin dosis sangat tinggi pada lansia',
      'Fluoksetin dosis pagi ditambah kafein',
      'Mirtazapin (lebih sedatif & naikkan nafsu makan)',
      'Haloperidol 10 mg',
      'Bupropion (justru menurunkan nafsu makan/berat badan, mengaktifkan/insomnia, dan bebas efek seksual)',
    ],
    c: 2,
    e: 'Pemilihan antidepresan disesuaikan profil pasien: Mirtazapin ideal untuk depresi dengan insomnia + anoreksia/berat badan turun; Bupropion ideal untuk depresi dengan kelelahan/hipersomnia atau yang menghindari disfungsi seksual/kenaikan berat badan (hindari pada kejang/anoreksia/bulimia); Duloksetin/Venlafaxin (SNRI) membantu depresi + nyeri neuropatik/fibromialgia.',
  },
  // 17
  {
    topic: 'Kontraindikasi Bupropion (Antidepresan NDRI)',
    v: 'Perempuan 23 tahun dengan episode depresi sedang dan riwayat Bulimia Nervosa (sering muntah paksa 4×/minggu dan gangguan elektrolit) meminta antidepresan yang tidak menyebabkan kenaikan berat badan sama sekali maupun gangguan seksual. Mengapa dokter HARUS MENGHINDARI Bupropion pada pasien ini?',
    o: [
      'Bupropion menimbulkan sindrom serotonin paling berat',
      'Bupropion menyebabkan agranulositosis pada 30% pasien',
      'Bupropion menyebabkan kenaikan berat badan 15 kg sebulan',
      'Bupropion turunkan ambang kejang (kontraindikasi bulimia)',
      'Bupropion menyebabkan hipertensi pulmonal primer fatal',
    ],
    c: 3,
    e: 'Bupropion (inhibitor reuptake norepinefrin-dopamin) dikontraindikasikan pada pasien dengan riwayat kejang, bulimia/anoreksia nervosa, atau putus alkohol/benzodiazepin mendadak karena meningkatkan risiko kejang tonik-klonik.',
  },
  // 18
  {
    topic: 'Overdosis Antidepresan Trisiklik (TCA — Amitriptilin/Imipramin) di IGD',
    v: 'Perempuan 26 tahun dibawa ke IGD 2 jam setelah menelan 40 tablet Amitriptilin (TCA) dalam percobaan bunuh diri. Saat tiba: pasien koma somnolen, kulit sangat merah kering hangat ("red as a beet, dry as a bone"), pupil dilatasi midriasis, bising usus menghilang, kejang fokal, dan EKG menunjukkan QRS melebar (145 ms) serta gelombang R tinggi di sadapan aVR! Selain stabilisasi jalan napas (intubasi bila koma/kejang) dan arang aktif bila dini, antidotum penstabil membran jantung Paling Krusial untuk mengatasi pelebaran QRS > 100 ms adalah?',
    o: [
      'Atropin IV yang justru tambah efek antikolinergik',
      'Antidotum flumazenil IV untuk benzodiazepin',
      'Obat antiaritmia kelas Ia/III amiodaron/prokainamid',
      'Antidotum nalokson IV untuk overdosis opioid',
      'Natrium Bikarbonat IV cegah toksisitas kanal Na+ jantung',
    ],
    c: 4,
    e: 'Trias toksisitas fatal overdosis TCA (3 C): Coma, Convulsions, dan Cardiotoxicity (blokade kanal Na+ → QRS > 100 ms → ventrikel takikardia/fibrilasi); Natrium bikarbonat IV adalah terapi penyelamat nyawa spesifik untuk menyempitkan QRS dan mencegah aritmia fatal.',
  },
  // 19
  {
    topic: 'SNRI (Duloksetin/Venlafaxin) pada Depresi Disertai Nyeri Kronis / Neuropatik',
    v: 'Laki-laki 54 tahun penderita DM tipe 2 mengeluh nyeri terbakar kesemutan di kedua kakinya sejak 1 tahun (neuropati diabetika) yang membuatnya putus asa, sedih, sulit tidur, kehilangan minat, dan merasa tak berguna selama 2 bulan terakhir (episode depresif). Obat golongan antidepresan yang memiliki bukti kuat sekaligus mengobati depresi mayor DAN nyeri neuropatik kronis adalah?',
    o: [
      'SNRI (Duloksetin/Venlafaxin)',
      'Ansiolitik buspiron monoterapi',
      'Penstabil mood litium karbonat',
      'Benzodiazepin alprazolam saja',
      'Antipsikotik haloperidol oral',
    ],
    c: 0,
    e: 'Duloksetin (SNRI) dan Amitriptilin (TCA, walau lebih banyak efek samping pada lansia/DM) efektif ganda mengatasi depresi maupun nyeri neuropatik diabetik, fibromialgia, dan nyeri muskuloskeletal kronis.',
  },
  // 20
  {
    topic: 'Krisis Hipertensi ("Cheese Reaction") pada Penggunaan MAOI',
    v: 'Pasien depresi refrakter yang mengonsumsi antidepresan penghambat MAO (Phenelzine/Tranylcypromine) tiba-tiba datang ke IGD dengan sakit kepala oksipital berdenyut hebat, nyeri dada, mimisan, berkeringat, dan tekanan darah 230/130 mmHg setelah makan keju tua fermentasi dan daging asap. Mekanisme dan obat antihipertensi pilihannya adalah?',
    o: [
      'Hipoglikemia berat; bolus cairan dekstrosa 40% IV',
      'Sindrom serotonin akut; ganti langsung hari itu ke SSRI',
      'Hipotensi ortostatik berat; beri cairan oral banyak',
      'Alergi laktosa tablet; injeksi difenhidramin segera',
      'Krisis hipertensi akibat tiramin; alfa-bloker/Nikardipin IV',
    ],
    c: 4,
    e: 'MAOI ireversibel menghambat pemecahan tiramin di usus sehingga konsumsi keju tua, anggur merah, sosis fermentasi, atau kecap memicu lonjakan norepinefrin krisis hipertensi; kombinasi langsung MAOI + SSRI juga memicu sindrom serotonin fatal sehingga wajib jeda washout >= 2 minggu (5 minggu dari fluoksetin).',
  },
  // 21
  {
    topic: 'Sindrom Putus Antidepresan (Antidepressant Discontinuation Syndrome)',
    v: 'Perempuan 29 tahun yang minum Paroksetin (atau Venlafaxin) secara teratur selama 1 tahun tiba-tiba berhenti meminum obatnya sama sekali sejak 3 hari lalu karena obat habis di perjalanan luar kota. Ia datang cemas mengeluh sensasi pusing melayang seperti tersengat listrik kecil di kepala ("brain zaps"), mual, malaise mirip flu, sulit tidur, dan mudah tersinggung. Apa yang paling mungkin terjadi dan bagaimana penanganannya?',
    o: [
      'SSRI Discontinuation Syndrome; ulang & tapering lambat',
      'Meningitis bakterialis purulenta awitan mendadak',
      'Sindrom neuroleptik maligna akibat putus obat',
      'Relaps depresi berat sejati muncul dalam 48 jam',
      'Stroke iskemik akut pada wilayah batang otak',
    ],
    c: 0,
    e: 'Penghentian mendadak antidepresan berwaktu paruh pendek (Paroksetin, Venlafaxin) sering menimbulkan gejala mirip flu, pusing vertigo ringan, dan sensasi kejutan listrik "brain zaps" dalam 1–3 hari (berbeda dengan relaps depresi yang muncul berminggu-minggu kemudian); teratasi cepat dengan melanjutkan obat lalu tapering perlahan.',
  },
  // 22
  {
    topic: 'Baby Blues (Postpartum Blues) vs Depresi Pascapersalinan (Postpartum Depression)',
    v: 'Ibu 27 tahun hari ke-4 pascamelahirkan anak pertama mengeluh sejak kemarin mudah menangis tanpa sebab jelas, cemas merasa kewalahan merawat bayi, dan sedikit sulit tidur, namun ia tetap sayang dan mampu menyusui serta merawat bayinya bersama suaminya, tidak ada waham ataupun keinginan bunuh diri. Berbeda dengan Depresi Pascapersalinan sejati, bagaimana perjalanan alamiah dan penanganan kondisi ini?',
    o: [
      'Diagnosis gangguan afektif bipolar tipe I episode manik',
      'Postpartum Blues; dukungan keluarga & pantau > 2 minggu',
      'Psikosis pascapersalinan berat; rawat ICU & pisahkan bayi',
      'Wajib dilakukan terapi kejang listrik (ECT) minggu ini',
      'Langsung hentikan ASI dan beri haloperidol 15 mg/hari',
    ],
    c: 1,
    e: 'Postpartum Blues muncul pada minggu pertama pascasalin dan mereda spontan dalam <= 14 hari hanya dengan edukasi serta dukungan keluarga; bila gejala menetap > 2 minggu, mengganggu fungsi pengasuhan, atau ada anhedonia berat/pikiran membahayakan diri/bayi → Depresi Pascapersalinan (lini pertama psikoterapi/CBT dan SSRI aman laktasi seperti Sertralin).',
  },
  // 23
  {
    topic: 'Antidepresan Pilihan Paling Aman pada Ibu Menyusui (Depresi Postpartum)',
    v: 'Seorang ibu 6 minggu pascasalin mengalami Depresi Pascapersalinan sedang-berat (skor EPDS 18, selalu sedih, cemas berat, sulit tidur meski bayi tidur, merasa gagal jadi ibu) dan ingin tetap menyusui bayinya secara eksklusif. Selain psikoterapi (CBT/IPT), SSRI yang paling banyak direkomendasikan sebagai lini pertama karena ekskresinya ke dalam ASI dan kadar plasma bayi SANGAT RENDAH (hampir tak terdeteksi) adalah?',
    o: [
      'Klorpromazin dosis tinggi dikombinasikan dengan haloperidol',
      'Berikan litium karbonat dosis tinggi sejak minggu ke-1',
      'Asam valproat dosis tinggi sebagai terapi depresi menyusui',
      'Sertralin (hindari Fluoksetin paruh panjang)',
      'Hentikan semua obat dan cukup berikan diazepam 10 mg',
    ],
    c: 3,
    e: 'Sertralin merupakan pilihan farmakologis utama pada depresi pascapersalinan bagi ibu menyusui karena rasio transfer ke ASI sangat kecil dan umumnya tidak menimbulkan efek samping pada bayi.',
  },
  // 24
  {
    topic: 'Gangguan Afektif Musiman (Seasonal Affective Disorder / Depresi Pola Musiman)',
    v: 'Seorang mahasiswa Indonesia yang sedang kuliah di Eropa Utara datang karena setiap bulan November hingga Februari (musim dingin dengan siang hari sangat pendek dan gelap) selama 3 tahun berturut-turut selalu mengalami episode depresi dengan ciri khas tidur berlebihan (hipersomnia), ngidam karbohidrat/makanan manis, berat badan naik, dan lemas berat, lalu selalu pulih ceria normal kembali setiap memasuki musim semi/panas. Terapi lini pertama spesifik selain antidepresan/CBT untuk pola atipikal musiman ini adalah?',
    o: [
      'Terapi Cahaya Terang ± SSRI/Bupropion',
      'Hanya tidur 16 jam sehari',
      'Kurung diri di ruangan gelap total agar makin tenang',
      'Injeksi klorpromazin',
      'Berikan antihistamin sedatif pagi hari',
    ],
    c: 0,
    e: 'Seasonal Affective Disorder (gangguan depresi berulang dengan pola musiman) khas ditandai gejala atipikal (hipersomnia, hiperfagia karbohidrat, lemas berat seperti timah) dan berespons sangat baik terhadap Bright Light Therapy pagi hari serta SSRI/bupropion.',
  },
  // 25
  {
    topic: 'Depresi dengan Ciri Atipikal (Atypical Depression) — Gejala Khas',
    v: 'Perempuan 26 tahun datang dengan keluhan depresi menahun sejak remaja, namun berbeda dengan depresi melankolis klasik (insomnia dini hari dan tak nafsu makan), pasien ini justru tetap bisa tertawa sejenak bila ada kabar gembira dari sahabatnya ("mood reactivity"), tidur berlebihan 11 jam/hari (hipersomnia), nafsu makan meningkat & berat badan naik, merasa kedua kaki-tangannya sangat berat seperti timah ("leaden paralysis"), serta sangat sensitif sakit hati berlebih bila merasa ditolak teman ("rejection sensitivity"). Ciri depresi ini dan antidepresan lini pertamanya saat ini adalah?',
    o: [
      'Skizofrenia katatonik; lorazepam saja',
      'Depresi melankolis; litium tunggal',
      'Depresi ciri atipikal; SSRI ditambah CBT',
      'Episode manik akut; haloperidol',
      'Demensia frontotemporal',
    ],
    c: 2,
    e: 'Depresi atipikal memiliki reaktivitas mood yang masih utuh terhadap kejadian positif ditambah >= 2 ciri atipikal: hipersomnia, hiperfagia/berat naik, paralisis timah (leaden paralysis), dan hipersensitivitas penolakan interpersonal.',
  },
  // 26
  {
    topic: 'Gangguan Berduka Normal vs Episode Depresi Mayor (Bereavement)',
    v: 'Perempuan 42 tahun datang 3 minggu setelah suaminya meninggal mendadak. Ia masih sering menangis rindu setiap melihat foto almarhum (gelombang kesedihan datang bergelombang terkait kenangan almarhum diselingi senyum hangat saat mengenang momen lucu bersama), masih bisa tertawa saat mengasuh anaknya, tidak merasa dirinya sampah yang tidak berharga, dan tidak ada keinginan bunuh diri atau psikosis. Bagaimana membedakan dukacita normal (normal grief/bereavement) dengan Episode Depresi Mayor?',
    o: [
      'Dukacita normal selalu disertai halusinasi suara menghina dirinya berdosa',
      'Episode depresi mayor hanya berlangsung 1 jam usai pemakaman lalu hilang',
      'Menangis > 3 hari pascakematian pasti depresi mayor dan wajib SSRI 1 tahun',
      'Dukacita fokus rindu almarhum; Depresi mayor rasa tak berharga/bunuh diri',
      'Keduanya wajib diterapi suntikan antipsikotik intramuskular dosis tinggi',
    ],
    c: 3,
    e: 'Dukacita wajar ditandai fokus pada kenangan almarhum dengan harga diri terjaga dan respons suportif baik tanpa antidepresan rutin (kecuali berkembang menjadi episode depresi mayor penuh atau Prolonged Grief Disorder menetap > 6–12 bulan).',
  },
  // 27
  {
    topic: 'Episode Campuran (Mixed Features) pada Gangguan Bipolar / Depresi',
    v: 'Laki-laki 33 tahun datang dalam kondisi sangat gelisah, energi berlebih berbicara sangat cepat tidak berhenti dan ide meloncat-loncat, NAMUN di saat bersamaan ia terus menangis pilu, merasa hidupnya hancur tidak berguna, dan memiliki dorongan kuat untuk bunuh diri hari ini juga ("depresi penuh energi"). Kondisi berbahaya dengan risiko bunuh diri sangat tinggi ini disebut?',
    o: [
      'Hipomania ringan yang sangat produktif',
      'Episode afektif campuran',
      'Skizofrenia simpleks',
      'Distimia sederhana',
      'Gangguan penyesuaian ringan',
    ],
    c: 1,
    e: 'Keadaan campuran (koeksistensi gejala mania/energi tinggi bersamaan dengan gejala depresi/putus asa) sangat berisiko tinggi bunuh diri karena pasien memiliki dorongan keputusasaan sekaligus energi impulsif untuk melaksanakannya; diterapi dengan valproat/antipsikotik atipikal.',
  },
  // 28
  {
    topic: 'Hipotiroidisme Subklinis/Klinis sebagai Penyebab Depresi Resisten Obat',
    v: 'Perempuan 47 tahun datang karena pengobatan depresinya dengan dua jenis antidepresan adekuat selama 4 bulan hanya memberikan hasil minimal. Pasien juga mengeluh berat badan naik, mudah lelah, kulit kering, dan sulit BAB. Sebelum menyimpulkan depresi resisten murni, tes laboratorium skrining medis paling penting yang wajib diperiksa dan bila ditemukan terbukti mengoptimalkan terapi depresi adalah?',
    o: [
      'Cek fungsi tiroid (TSH/fT4) singkirkan hipotiroid',
      'Pemeriksaan kadar enzim amilase dalam urin',
      'Pemeriksaan kadar asam urat dan lipid darah',
      'Uji tuberkulin kulit Mantoux untuk TB laten',
      'Pemeriksaan rekaman EKG ulang setiap hari',
    ],
    c: 0,
    e: 'Hipotiroidisme adalah penyebab organik klasik gejala depresi dan kegagalan respons antidepresan; suplementasi levotiroksin (atau T3 sebagai augmentasi pada beberapa kasus refrakter) memulihkan fungsi mood.',
  },
  // 29
  {
    topic: 'Rapid Cycling Bipolar Disorder — Definisi & Pilihan Obat',
    v: 'Seorang pasien Gangguan Bipolar Tipe I mengalami 5 kali pergantian episode mood penuh (3 kali depresi mayor dan 2 kali episode manik) secara bergantian dalam kurun waktu 12 bulan terakhir, yang diperparah setelah sebelumnya minum antidepresan jangka panjang. Pola perjalanan klinis bipolar ini disebut dan penatalaksanaannya adalah?',
    o: [
      'Depresi unipolar berulang; tambah antidepresan kedua',
      'Rapid Cycling Bipolar; stop antidepresan & cek tiroid',
      'Siklotimia ringan; naikkan dosis fluoksetin harian',
      'Gangguan penyesuaian; cukup konseling 6 bulan sekali',
      'Skizofrenia residual; kurangi semua dosis obat',
    ],
    c: 1,
    e: 'Rapid cycling didefinisikan sebagai minimal 4 episode mood (manik, hipomanik, atau depresif mayor) terpisah remisi >= 2 bulan atau peralihan ke kutub berlawanan dalam 1 tahun; dipicu oleh hipotiroidisme dan antidepresan, dan lebih responsif terhadap valproat/lamotrigin/antipsikotik atipikal.',
  },
  // 30
  {
    topic: 'Terapi Mania Akut Berat di IGD / Rawat Inap',
    v: 'Laki-laki 31 tahun dengan Bipolar Tipe I datang diantar polisi dan keluarga dalam kondisi mania akut berat: sangat agresif merasa kebal, bernyanyi keras terus-menerus, belum tidur 5 hari, dan menghancurkan perabotan rumah. Obat apa yang paling cepat menenangkan mania akut berat dalam jam–hari pertama sementara Litium/Valproat mulai bekerja (karena Litium butuh ~5–7 hari mencapai efek anti-mania penuh)?',
    o: [
      'SGA + Mood stabilizer + BZD singkat',
      'Metilfenidat',
      'Lamotrigin dosis tinggi mendadak',
      'Fluoksetin 40 mg pagi hari',
      'Amitriptilin IV',
    ],
    c: 0,
    e: 'Untuk mania akut berat, kombinasi Antipsikotik + Penstabil Mood (Litium atau Valproat) bekerja jauh lebih cepat dan efektif daripada monoterapi, dibantu benzodiazepin sementara memulihkan pola tidur.',
  },
  // 31
  {
    topic: 'Depresi pada Pasien Pasca-Infark Miokard / Penyakit Jantung Koroner',
    v: 'Laki-laki 58 tahun yang baru 4 minggu pulih dari serangan jantung akut (STEMI pasca pemasangan stent koroner) mengalami episode depresi mayor (sering terbukti memperburuk mortalitas kardiovaskular bila tidak diobati!). Dari semua obat antidepresan berikut, mana yang paling AMAN dari sisi kardiovaskular vs mana yang WAJIB DIHINDARI karena aritmia dan hipotensi ortostatik?',
    o: [
      'Klomipramin dosis maksimal agar efek antikolinergik tercapai',
      'Citalopram dosis tinggi 80 mg/hari dikombinasi haloperidol IV',
      'Litium karbonat tanpa pemantauan kadar serum serta fungsi ginjal',
      'Amitriptilin dosis tinggi 150 mg/hari setiap malam sebelum tidur',
      'Sertralin/Escitalopram (hindari TCA & Citalopram > 40 mg)',
    ],
    c: 4,
    e: 'Depresi pasca-infark miokard meningkatkan mortalitas jantung 2–3 kali lipat; Sertralin terbukti sangat aman pada studi SADHART tanpa efek aritmogenik berarti, sedangkan TCA merupakan kontraindikasi relatif-absolut pascainfark akut.',
  },
  // 32
  {
    topic: 'Depresi pada Lansia ("Pseudodementia Depresif" vs Demensia Sejati)',
    v: 'Kakek 69 tahun dibawa keluarganya karena sejak 6 minggu terakhir mendadak tampak sangat pelupa, lambat merespons, enggan mengurus diri, dan sering menjawab "Saya tidak tahu, saya bodoh..." setiap kali ditanya tes memori MMSE (tidak berusaha menjawab), padahal 2 bulan lalu sesaat setelah istrinya meninggal beliau masih aktif mengurus keuangan keluarga dengan tajam. Perbedaan paling khas "Pseudodemensia akibat Depresi" dibandingkan Penyakit Alzheimer sejati adalah?',
    o: [
      'Pseudodemensia berkembang lambat 8 tahun & pasien menutupi lupa',
      'Pseudodemensia tidak pernah membaik dengan terapi antidepresan',
      'Pseudodemensia hanya terjadi pada anak usia di bawah 8 tahun',
      'Pseudodemensia onset cepat, jawab "tak tahu" & pulih obat',
      'Pada Alzheimer pasien selalu menangis mengeluh ingatannya menurun',
    ],
    c: 3,
    e: 'Pseudodemensia depresif pada lansia muncul relatif subakut, memperlihatkan keluhan subjektif memori lebih besar daripada defisit objektif ("I don’t know" answers tanpa berusaha), kesadaran defisit utuh, riwayat depresi/stresor jelas, dan reversibel dengan pengobatan depresi.',
  },
  // 33
  {
    topic: 'Disfungsi Seksual Akibat SSRI & Strategi Mengatasinya',
    v: 'Laki-laki 33 tahun dengan depresi mayor mengalami perbaikan mood sempurna setelah 3 bulan minum Sertralin 100 mg/hari, namun ia mengeluh sejak minum obat ini sulit mengalami ejakulasi (anorgasmia) dan penurunan gairah seksual yang membuat istrinya kecewa. Strategi farmakologi yang efektif mengatasi efek samping seksual SSRI tanpa mengorbankan kesembuhan depresinya adalah?',
    o: [
      'Turunkan dosis, tambah/ganti Bupropion/Mirtazapin',
      'Ganti antidepresan menjadi Paroksetin dosis maksimal',
      'Hentikan seluruh obat mendadak hari ini tanpa tapering',
      'Ganti terapi ke Litium karbonat dosis tinggi harian',
      'Tambahkan Haloperidol 5 mg agar gairah seksual naik',
    ],
    c: 0,
    e: 'Disfungsi seksual (anorgasmia/ejakulasi tertunda/penurunan libido) merupakan penyebab utama ketidakpatuhan SSRI jangka panjang; Bupropion, Mirtazapin, dan Vortioksetin memiliki insidensi efek samping seksual jauh lebih rendah.',
  },
  // 34
  {
    topic: 'Tanda Bahaya Efek Samping Paroksetin dan Escitalopram/Citalopram Khusus',
    v: 'Dalam meresepkan masing-masing agen SSRI secara rasional sesuai komorbiditas, pasangan karakteristik KHAS yang benar adalah?',
    o: [
      'Sertralin merupakan SSRI yang paling sering memanjangkan interval QTc',
      'Fluvoksamin sepenuhnya bebas dari interaksi enzim sitokrom hati CYP450',
      'Fluoksetin paruh terpanjang; Paroksetin antikolinergik; Citalopram QTc',
      'Fluoksetin paruh paling singkat 12 jam sehingga sering discontinuation',
      'Paroksetin sama sekali tidak pernah menimbulkan sindrom putus obat',
    ],
    c: 2,
    e: 'Pengetahuan profil tiap SSRI: Sertralin/Escitalopram paling bersih interaksinya; Fluoksetin paling panjang t1/2; Paroksetin paling tinggi antikolinergik/putus obat/kehamilan; Fluvoksamin inhibitor kuat CYP1A2/2C19; Citalopram berbatas dosis maksimal 40 mg (20 mg pada lansia) karena risiko QTc.',
  },
  // 35
  {
    topic: 'Sindrom Penolakan Diri / Psikomotor Retardasi Berat (Stupor Depresif)',
    v: 'Perempuan 58 tahun datang digotong keluarganya karena sejak 1 minggu terakhir sama sekali tidak mau bangkit dari tempat tidur, tidak mau makan dan minum (bibir pecah-pecah, turgor menurun, urin pekat), wajah murung penuh air mata membisu, dan sebelumnya mengatakan hidupnya tak berguna lagi lebih baik mati kelaparan. Penanganan darurat terbaik yang menyelamatkan jiwa dengan respons tercepat adalah?',
    o: [
      'Beri tablet diazepam 10 mg 3×/hari selama di rumah',
      'Rawat inap koreksi cairan & pertimbangkan ECT segera',
      'Beri psikoterapi bicara 1 kali seminggu dari rumah saja',
      'Hanya minta keluarga menyuapi pasien paksa di rumah',
      'Pulangkan pasien cukup dengan suplementasi vitamin B12',
    ],
    c: 1,
    e: 'Ketika depresi berat mencapai stupor atau penolakan makan-minum yang membahayakan fisik, rawat inap + koreksi cairan dan ECT merupakan intervensi paling cepat mengembalikan asupan oral dan meredakan depresi mengancam nyawa.',
  },
  // 36
  {
    topic: 'Hiperkalemia / Hiponatremia Akibat SSRI pada Pasien Lansia (SIADH)',
    v: 'Nenek 76 tahun yang baru 2 minggu mulai mengonsumsi Escitalopram untuk depresi ringan-sedang tiba-tiba menjadi lemas mengantuk, mual, dan bingung (delirium ringan). Hasil lab darurat: Natrium serum 119 mEq/L, osmolalitas serum rendah, osmolalitas urin tinggi (380 mOsm/kg), tanpa edema ataupun dehidrasi (euvolemik). Kondisi gangguan elektrolit khas akibat SSRI/SNRI pada lansia ini adalah?',
    o: [
      'Hiperkalsemia paraneoplastik',
      'Diabetes insipidus nefrogenik akibat Litium',
      'Dehidrasi hipernatremik',
      'Asidosis metabolik akibat metformin',
      'SIADH hiponatremia akibat SSRI',
    ],
    c: 4,
    e: 'SSRI dan SNRI (terutama pada wanita lansia yang juga memakai diuretik tiazid) dapat merangsang pelepasan ADH berlebihan memicu hiponatremia euvolemik (SIADH) dalam 2–4 minggu pertama terapi.',
  },
  // 37
  {
    topic: 'Karbamazepin pada Bipolar: Pemantauan Agranulositosis, Hiponatremia & HLA-B*1502',
    v: 'Dokter berencana meresepkan Karbamazepin sebagai penstabil mood alternatif pada pasien pria Asia Tenggara penderita Bipolar tipe I yang gagal dengan litium dan valproat. Tiga risiko penting spesifik Karbamazepin (selain efeknya sebagai penginduksi kuat enzim CYP450 hati — menurunkan kadar pil KB & obat lain, serta otoinduksi dirinya sendiri!) adalah?',
    o: [
      'SJS/TEN, agranulositosis/aplastik & hiponatremia SIADH',
      'Tardive dyskinesia berat pada minggu pertama obat',
      'Diabetes insipidus nefrogenik & hipotiroid 30% kasus',
      'Hiperprolaktinemia, galaktorea & naik BB 20 kg',
      'Katarak bilateral & ketulian mendadak dalam 2 hari',
    ],
    c: 0,
    e: 'Karbamazepin berisiko SJS/TEN berat (skrining HLA-B*1502 dianjurkan pada keturunan Asia), diskrasia darah/leukopenia, hiponatremia, dan menginduksi metabolisme enzim CYP450 termasuk dirinya sendiri (autoinduksi) serta menggagalkan pil KB.',
  },
  // 38
  {
    topic: 'Psikoterapi Berbasis Bukti Lini Pertama untuk Depresi Ringan-Sedang',
    v: 'Mahasiswi 20 tahun mengalami episode depresif ringan pertama kali setelah putus cinta dan beban akademik, tidak ada ide bunuh diri maupun gangguan psikotik, dan fungsi hariannya masih cukup terjaga meski terasa berat. Menurut panduan NICE/APA, modalitas psikoterapi lini pertama yang paling teruji efektivitasnya (atau dapat dikombinasi SSRI bila sedang-berat) adalah?',
    o: [
      'Terapi kejang listrik (ECT) langsung',
      'Terapi antipsikotik haloperidol depot',
      'Hipnosis paksa melupakan seluruh masa lalu',
      'Psikoterapi CBT atau IPT',
      'Rawat isolasi di ruang tertutup',
    ],
    c: 3,
    e: 'Depresi ringan dapat ditangani efektif dengan psikoterapi lini pertama saja (CBT, aktivasi perilaku, atau terapi interpersonal), sedangkan depresi sedang-berat lebih baik menggunakan kombinasi psikoterapi + antidepresan (SSRI).',
  },
  // 39
  {
    topic: 'Distorsi Kognitif Beck pada Depresi (Triad Kognitif Depresi)',
    v: 'Dalam model kognitif depresi Aaron Beck yang menjadi landasan psikoterapi CBT, pasien depresi cenderung memiliki "Triad Kognitif Negatif" yang memandang tiga aspek secara pesimistis dan terdistorsi, yaitu pandangan negatif terhadap?',
    o: [
      'Agama, sains, dan seni',
      'Diri sendiri, Dunia/Lingkungan sekitar, dan Masa Depan',
      'Tubuh fisik, makanan, dan pakaian',
      'Cuaca, politik negara, dan harga saham',
      'Orang tua, saudara kandung, dan tetangga saja',
    ],
    c: 1,
    e: 'Beck Cognitive Triad terdiri atas pandangan negatif yang persisten terhadap (1) diri sendiri, (2) pengalaman dunia saat ini, dan (3) masa depan (hopelessness — yang merupakan prediktor kuat risiko bunuh diri!).',
  },
  // 40
  {
    topic: 'Gangguan Mood Akibat Penggunaan Obat Medis (Antihipertensi/Interferon/Steroid)',
    v: 'Laki-laki 48 tahun penderita Hepatitis C kronis yang sedang menjalani terapi Interferon-alfa (atau pasien muda yang mengonsumsi Isotretinoin / Kortikosteroid jangka panjang / pasien hipertensi lama memakai Reserpin atau Penghambat Beta lipofilik tinggi) tiba-tiba mengalami depresi berat yang mengganggu fungsi kerja tanpa riwayat gangguan mood sebelumnya. Apa makna temuan ini?',
    o: [
      'Tidak ada hubungan sama sekali antara obat medis dan mood',
      'Merupakan Gangguan Mood Diinduksi Zat/Obat',
      'Diagnosis gangguan kepribadian skizoid',
      'Pasti murni skizofrenia paranoid',
      'Terapi cukup dengan menaikkan dosis steroid',
    ],
    c: 1,
    e: 'Sejumlah obat medis terkenal dapat mencetuskan episode depresi (interferon-alfa, kortikosteroid, reserpin, penghambat beta tertentu, isotretinoin, alkohol/sedatif kronis) sehingga tinjauan obat wajib dilakukan pada setiap kasus depresi awitan baru.',
  },
  // 41
  {
    topic: 'Risiko Perdarahan Saluran Cerna pada Kombinasi SSRI + OAINS / Antikoagulan',
    v: 'Kakek 70 tahun penderita osteoartritis lutut kronis yang rutin mengonsumsi Ibuprofen/Aspirin setiap hari baru saja didiagnosis depresi dan dokter memberikan SSRI (Fluoksetin/Sertralin). Efek samping hematologi-saluran cerna spesifik yang harus diwaspadai oleh dokter pada kombinasi SSRI + OAINS/Warfarin adalah?',
    o: [
      'Hemolisis akut defisiensi enzim G6PD',
      'Polisitemia vera primer mendadak',
      'Perdarahan akibat blokade SERT',
      'Agranulositosis berat dalam 2 hari',
      'Pembekuan darah vena dalam masif',
    ],
    c: 2,
    e: 'Trombosit bergantung pada ambilan serotonin via SERT untuk membentuk agregasi bekuan; penggunaan SSRI bersamaan dengan OAINS, aspirin, clopidogrel, atau antikoagulan meningkatkan risiko perdarahan saluran cerna sehingga disarankan proteksi PPI.',
  },
  // 42
  {
    topic: 'Disforia Pra-Menstruasi (PMDD) vs Eksaserbasi Pra-Menstruasi Gangguan Depresi Mayor',
    v: 'Perempuan 30 tahun dengan gejala murung dan iritabilitas berat datang ke poli psikiatri. Untuk membedakan secara tepat antara PMDD murni dengan Gangguan Depresi Mayor (MDD) yang kebetulan memburuk menjelang haid, temuan kunci pada catatan harian prospektif gejala 2 siklus berturut-turut adalah?',
    o: [
      'Episode depresi mayor hanya terjadi pada wanita pascamenopause',
      'Keduanya wajib diterapi antipsikotik haloperidol depot seumur hidup',
      'PMDD selalu disertai halusinasi auditorik perintah yang membahayakan',
      'PMDD hanya fase luteal & bebas haid; MDD menetap folikular',
      'Pada PMDD gejala sedih berlangsung tanpa jeda 30 hari penuh tiap bulan',
    ],
    c: 3,
    e: 'Keberadaan periode bebas gejala yang jelas ("symptom-free interval") setelah selesainya menstruasi pada pencatatan prospektif 2 siklus membedakan PMDD dari gangguan depresi mayor kronis.',
  },
  // 43
  {
    topic: 'Gangguan Mood dengan Pola Peripartum (Screening EPDS)',
    v: 'Seorang ibu baru melahirkan 2 bulan lalu datang membawa bayinya kontrol imunisasi ke Puskesmas. Meskipun ia tampak tersenyum sopan, perawat/dokter melakukan skrining rutin kesehatan mental ibu menggunakan kuesioner 10 butir yang tervalidasi luas baik selama hamil maupun pascasalin dan menemukan skor 15 (nilai potong curiga depresi >= 12–13 atau ada jawaban positif pada item no. 10 tentang menyakiti diri!). Instrumen skrining standar ini disebut?',
    o: [
      'Skor MMSE (Mini-Mental State Examination)',
      'Skala PANSS (Positive and Negative Syndrome Scale)',
      'Skor Apgar',
      'Edinburgh Postnatal Depression Scale (EPDS)',
      'Skor CIWA-Ar',
    ],
    c: 3,
    e: 'Edinburgh Postnatal Depression Scale (EPDS) adalah alat skrining standar internasional dan nasional untuk mendeteksi dini depresi perinatal (tidak memakai gejala somatik seperti kelelahan/tidur yang membingungkan pada ibu baru melahirkan).',
  },
  // 44
  {
    topic: 'Membedakan Episode Manik dengan ADHD atau Gangguan Kepribadian Ambang (BPD)',
    v: 'Seorang remaja akhir/dewasa muda datang dengan keluhan impulsif, banyak bicara, dan sering berganti emosi. Manakah pembeda klinis paling kuat antara Episode Manik pada Gangguan Bipolar dibandingkan ADHD maupun Gangguan Kepribadian Ambang (BPD)?',
    o: [
      'Mania hanya berlangsung 2 jam usai bertengkar lalu normal kembali',
      'Mania episodik kurang butuh tidur; ADHD < 12 thn; BPD reaktif',
      'Pasien ADHD selalu memiliki waham kebesaran merasa jadi presiden',
      'Pasien BPD tidak pernah menunjukkan perilaku impulsif sama sekali',
      'Episode mania klasik selalu muncul sejak usia bayi 1 tahun',
    ],
    c: 1,
    e: 'Tiga ciri pembeda kunci episode manik/hipomanik: sifatnya episodik (jelas berbeda dari baseline), menurunnya kebutuhan tidur tanpa rasa lelah ("decreased need for sleep"), serta grandiositas/peningkatan aktivitas bertujuan yang menetap konstan minimal 4–7 hari.',
  },
  // 45
  {
    topic: 'Depresi Mayor pada Anak dan Remaja (Presentasi Afek Iritabel)',
    v: 'Anak laki-laki usia 12 tahun dibawa orang tuanya karena prestasi sekolah anjlok, menolak ikut sepak bola bersama teman-temannya (anhedonia), berat badan turun, dan di rumah sangat mudah marah membanting pintu atau membentak tanpa sebab jelas sejak 1 bulan terakhir (tidak tampak menangis sedih seperti orang dewasa). Menurut kriteria DSM-5, penyesuaian kriteria afek khusus untuk mendiagnosis Episode Depresi Mayor pada anak/remaja adalah?',
    o: [
      'Langsung diagnosis skizofrenia anak dan berikan obat klozapin',
      'Pada anak/remaja mood depresi sering tampak sebagai iritabel',
      'Anak-anak selalu bermanifestasi mania setiap merasa sedih',
      'Wajib menunggu anak usia 18 tahun baru boleh diagnosis depresi',
      'Anak-anak tidak mungkin menderita depresi secara biologis',
    ],
    c: 1,
    e: 'Dalam kriteria depresi anak dan remaja, iritabilitas menetap sering menjadi manifestasi utama pengganti kesedihan klasik, disertai kemunduran akademik, keluhan somatik (sakit perut/kepala), dan kegagalan naik berat badan.',
  },
  // 46
  {
    topic: 'Kegawatan Overdosis Litium Kronis (Acute-on-Chronic) vs Akut Tunggal',
    v: 'Pasien Bipolar yang sudah 3 tahun rutin mengonsumsi Litium mengalami demam tinggi tifoid, diare berat, dan penurunan asupan cairan selama 4 hari sehingga mengalami toksisitas litium akut-pada-kronik (acute-on-chronic) meski hasil kadar litium darah saat itu hanya 1,7 mEq/L, namun pasien sudah tampak bingung berat, ataksia nyata, dan mioklonus! Mengapa keputusan hemodialisis pada keracunan kronis tidak boleh hanya menunggu kadar darah sangat tinggi (> 4 mEq/L)?',
    o: [
      'Karena litium berubah menjadi sianida saat suhu tubuh naik',
      'Karena alat pemeriksaan kadar litium di lab selalu keliru',
      'Karena hidrasi cairan NaCl dilarang pada pasien demam',
      'Karena tindakan hemodialisis tidak bisa menyaring litium',
      'Konsumsi kronis picu akumulasi intraseluler otak neurotoksik',
    ],
    c: 4,
    e: 'Overdosis akut pada orang belum pernah minum litium dapat menoleransi kadar serum > 3 mEq/L dengan gejala ringan karena belum tersebar ke otak; sebaliknya pada intoksikasi kronis/akut-pada-kronis jaringan otak sudah jenuh sehingga keputusan klinis (gangguan neurologis/ginjal) jauh lebih menentukan indikasi hemodialisis daripada angka serum semata.',
  },
  // 47
  {
    topic: 'Terapi Pemeliharaan Bipolar pada Kehamilan & Menyusui: Pilihan Relatif Lebih Aman',
    v: 'Perempuan 29 tahun dengan Gangguan Bipolar Tipe I (riwayat episode manik berat beberapa kali bila lepas obat) kini merencanakan kehamilan dan ingin berdiskusi bersama suaminya mengenai penyesuaian obat sebelum konsepsi. Bila dibandingkan dengan Asam Valproat (paling teratogenik), opsi penstabil mood atau antipsikotik dengan profil risiko teratogenik jauh lebih rendah selama kehamilan adalah?',
    o: [
      'Berikan Karbamazepin dosis sangat tinggi saja di trimester I',
      'Ganti seluruh obat dengan Fluoksetin tunggal dosis maksimal',
      'Naikkan dosis Asam Valproat menjadi 2.000 mg/hari di trimester I',
      'Beralih ke SGA lebih aman/Lamotrigin + folat & USG janin',
      'Wajib lakukan sterilisasi tuba tanpa alternatif terapi lain',
    ],
    c: 3,
    e: 'Prinsip psikofarmaka bipolar prakonsepsi: hindari valproat (risiko spina bifida & neurokognitif tertinggi) dan karbamazepin sebisa mungkin; gunakan antipsikotik atipikal (quetiapin/olanzapin) atau lamotrigin, atau litium dengan pemantauan kadar ketat + USG/ekokardiografi janin bila manfaat jauh melampaui risiko.',
  },
  // 48
  {
    topic: 'Ketamin / Esketamin Intranasal pada Depresi Resisten Terapi (TRD) & Krisis Bunuh Diri',
    v: 'Pada pasien dengan Gangguan Depresi Mayor Resisten Terapi (gagal >= 2 uji antidepresan berbeda dengan dosis dan durasi adekuat) atau pasien dengan ideasi bunuh diri akut berat yang membutuhkan efek antidepresan sangat cepat dalam hitungan jam hingga 1 hari sementara menunggu SSRI/psikoterapi bekerja, modalitas farmakologi antagonis reseptor glutamat NMDA modern yang telah disetujui adalah?',
    o: [
      'Klorpromazin oral',
      'Haloperidol dekanoat IM',
      'Propranolol 10 mg',
      'Diazepam 10 mg IV tiap 4 jam',
      'Ketamin IV / Esketamin nasal',
    ],
    c: 4,
    e: 'Esketamin intranasal / ketamin dosis subanestesi merupakan terobosan antidepresan kerja cepat (antagonis NMDA) untuk Treatment-Resistant Depression dan krisis bunuh diri akut bila ECT belum tersedia atau ditolak.',
  },
  // 49
  {
    topic: 'Skrining Bipolar Sebelum Memulai Antidepresan (Kuesioner MDQ & Riwayat Keluarga)',
    v: 'Sebelum meresepkan antidepresan SSRI kepada pasien baru berusia 23 tahun yang datang dengan keluhan depresi mayor pertamanya, dokter umum/psikiater wajib menanyakan secara aktif riwayat episode "terlalu bersemangat / tidak butuh tidur / banyak bicara / belanja impulsif" sebelumnya serta riwayat gangguan jiwa keluarga. Tanda klinis berikut pada pasien depresi yang memberi petunjuk kuat kemungkinan besar sebenarnya adalah DEPRESI BIPOLAR ("bipolarity clues") adalah?',
    o: [
      'Onset dini (< 20–25 thn), riwayat keluarga bipolar & switch obat',
      'Riwayat rutin berolahraga teratur sejak masa sekolah dasar hingga kini',
      'Onset episode depresi pertama usia 60 thn dengan fungsi masa muda baik',
      'Memiliki pemeriksaan tekanan darah istirahat normal 120/80 mmHg',
      'Kebiasaan tidak menyukai minum kopi hitam pada pagi hari sebelum kerja',
    ],
    c: 0,
    e: 'Sekitar 20–40% pasien bipolar awalnya datang ke klinik dalam fase depresi sehingga sering salah didiagnosis depresi unipolar; mengenali petunjuk bipolaritas (onset usia muda, riwayat keluarga bipolar, postpartum berat, hipersomnia/psikosis, atau switch akibat antidepresan) mencegah kesalahan terapi.',
  },
  // 50
  {
    topic: 'Gangguan Disregulasi Mood Disruptif (DMDD) vs Bipolar pada Anak',
    v: 'Anak laki-laki usia 9 tahun dibawa orang tuanya karena sejak hampir 2 tahun terakhir terus-menerus mengalami ledakan amarah verbal maupun fisik hebat (melempar barang, berteriak) 4–5 kali seminggu yang tidak sebanding dengan pemicunya, DAN di antara ledakan amarah tersebut suasana hati dasarnya HAMPIR SETIAP HARI tetap tampak iritabel/pemarah sepanjang hari di rumah maupun di sekolah (bersifat KRONIS non-episodik, tanpa periode grandiositas atau penurunan kebutuhan tidur seperti mania!). Diagnosis DSM-5 untuk membedakan anak ini dari overdiagnosis Gangguan Bipolar anak adalah?',
    o: [
      'Skizofrenia katatonik',
      'Gangguan panik dengan agorafobia',
      'Fobia sekolah ringan',
      'Gangguan Bipolar Tipe I episode manik klasik',
      'Disruptive Mood Dysregulation Disorder',
    ],
    c: 4,
    e: 'DMDD dimasukkan dalam DSM-5 khusus untuk anak dengan iritabilitas kronis persisten dan ledakan amarah berat berulang tanpa sifat episodik klasik mania, guna mencegah diagnosis berlebihan gangguan bipolar anak dan paparan antipsikotik/litium yang tidak perlu (mayoritas DMDD berkembang menjadi depresi/cemas saat dewasa).',
  },
];

export const PSIKIATRI_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `psikiatri-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
