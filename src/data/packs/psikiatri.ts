import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const PSIKIATRI_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Psikosis & Skizofrenia',
    v: 'Laki-laki 24 tahun dibawa keluarga karena sejak 4 bulan terakhir sering berbicara sendiri, meyakini tetangganya memasang alat penyadap di kepalanya untuk mengendalikan pikirannya, serta mendengar suara-suara yang mengomentari tindakannya setiap hari. Tidak ada gangguan mood menonjol maupun riwayat penyalahgunaan zat. Apa diagnosisnya?',
    o: [
      'Gangguan waham menetap',
      'Skizofrenia (paranoid)',
      'Gangguan psikotik akut',
      'Gangguan skizofreniform',
      'Gangguan skizoafektif',
    ],
    c: 1,
    e: 'Waham kendali/kejar + halusinasi auditorik komentar selama ≥ 1 bulan gejala aktif (dan total gangguan ≥ 6 bulan menurut DSM-5 atau ≥ 1 bulan menurut PPDGJ-III) tanpa episode mood dominan khas Skizofrenia.',
  },
  // 2
  {
    topic: 'Psikosis & Skizofrenia',
    v: 'Perempuan 22 tahun mengalami perilaku kacau, waham kejar, dan halusinasi auditorik secara mendadak sejak 10 hari yang lalu setelah mengalami putus cinta berat, namun tidak pernah ada gejala sebelumnya. Berdasarkan durasi gejala (< 1 bulan), apakah diagnosis sementara menurut PPDGJ-III / DSM-5?',
    o: [
      'Gangguan waham menetap',
      'Psikotik akut polimorfik',
      'Gangguan skizotipal',
      'Skizofrenia kronis',
      'Gangguan depresi berat',
    ],
    c: 1,
    e: 'Gejala psikotik jelas yang berlangsung mendadak selama kurang dari 1 bulan (sering dipicu stresor akut) disebut Gangguan Psikotik Akut.',
  },
  // 3
  {
    topic: 'Psikosis & Skizofrenia',
    v: 'Laki-laki 28 tahun telah mengalami gejala psikotik (halusinasi auditorik dan waham kebesaran) selama 2 minggu bersamaan dengan munculnya episode mania penuh (tidak tidur 4 hari, banyak bicara, hiperaktif, belanja berlebihan). Dua minggu setelah gejala mania mereda, waham dan halusinasi tetap bertahan. Apa diagnosisnya?',
    o: [
      'Siklotimia',
      'Gangguan psikotik akut',
      'Gangguan bipolar I dengan ciri psikotik',
      'Skizofrenia hebefrenik',
      'Gangguan Skizoafektif tipe manik',
    ],
    c: 4,
    e: 'Gejala kriteria Skizofrenia + episode mood mayor terjadi bersamaan, disertai adanya waham/halusinasi ≥ 2 minggu TANPA gejala mood menonjol khas untuk Gangguan Skizoafektif.',
  },
  // 4
  {
    topic: 'Psikosis & Skizofrenia',
    v: 'Laki-laki 42 tahun tampak tenang dalam pekerjaannya sebagai akuntan, namun sejak 1 tahun terakhir meyakini dengan teguh bahwa istrinya berselingkuh dengan atasannya tanpa bukti nyata (waham cemburu). Tidak ada halusinasi maupun perilaku kacau di bidang hidup lain. Apa diagnosisnya?',
    o: [
      'Gangguan Waham Menetap',
      'Skizofrenia paranoid',
      'Demensia dini',
      'Gangguan obsesif kompulsif',
      'Gangguan kepribadian paranoid',
    ],
    c: 0,
    e: 'Waham tunggal/tersistematis berlangsung ≥ 1–3 bulan tanpa halusinasi menonjol dan fungsi kehidupan di luar tema waham masih terjaga baik khas Gangguan Waham Menetap.',
  },
  // 5
  {
    topic: 'Efek Samping Antipsikotik',
    v: 'Laki-laki 25 tahun baru mendapat injeksi Haloperidol IM 2 hari lalu, kini datang dengan leher tertarik kaku menoleh ke satu sisi (tortikolis), mata melirik ke atas tidak terkendali (krisis okulogirik), dan lidah menonjol. Apa diagnosis dan terapi segera yang tepat?',
    o: [
      'Distonia akut; Difenhidramin/THP',
      'Tardive dyskinesia; hentikan semua obat',
      'Akatisia berat; berikan propranolol oral',
      'Sindrom neuroleptik maligna; dantrolen IV',
      'Kejang parsial fokal; injeksi diazepam IV',
    ],
    c: 0,
    e: 'Kontraksi otot mendadak (tortikolis, okulogirik) dalam jam–hari pertama terapi antipsikotik tipikal adalah Distonia Akut; diatasi cepat dengan antikolinergik (Difenhidramin IM/IV atau Triheksifenidil).',
  },
  // 6
  {
    topic: 'Efek Samping Antipsikotik',
    v: 'Laki-laki 30 tahun yang mendapat Risperidon dosis tinggi mengeluh sangat gelisah tidak bisa duduk diam, terus mondar-mandir atau menggerak-gerakkan kaki secara terus-menerus sejak 1 minggu terakhir. Apa nama efek samping ini dan terapi lini pertamanya?',
    o: [
      'Katatonia; ECT',
      'Parkinsonisme; levodopa',
      'Distonia akut; haloperidol tambahan',
      'Akatisia; turunkan dosis + Propranolol',
      'Sindrom serotonin; siproheptadin',
    ],
    c: 3,
    e: 'Rasa gelisah motorik subjektif dan objektif (tidak bisa diam) akibat antipsikotik adalah Akatisia; lini pertamanya adalah beta-blocker (Propranolol) dan penurunan dosis.',
  },
  // 7
  {
    topic: 'Efek Samping Antipsikotik',
    v: 'Laki-laki 32 tahun yang baru dinaikkan dosis Haloperidolnya datang dengan demam tinggi 40,2°C, otot sangat kaku seperti pipa timbal (lead-pipe rigidity), kesadaran menurun, TD labil, takikardia, dan peningkatan tajam kadar Creatine Kinase (CK 12.000 U/L). Apa diagnosis dan obat spesifiknya?',
    o: [
      'SNM; hentikan obat, Dantrolen & suportif',
      'Sindrom serotonin; antidotum siproheptadin',
      'Krisis tirotoksikosis akut; berikan obat PTU',
      'Meningitis bakterial akut; terapi seftriakson',
      'Distonia akut berat; injeksi difenhidramin',
    ],
    c: 0,
    e: 'Tetrada demam tinggi, rigiditas otot berat, disfungsi otonom, dan perubahan kesadaran dengan kenaikan CK pasca antipsikotik adalah Sindrom Neuroleptik Maligna (SNM).',
  },
  // 8
  {
    topic: 'Gangguan Mood',
    v: 'Perempuan 29 tahun datang dengan keluhan merasa sangat sedih hampir setiap hari selama 1 bulan terakhir, kehilangan minat pada semua hobinya (anhedonia), mudah lelah, sulit tidur bangun terlalu pagi, nafsu makan turun, dan merasa dirinya tidak berharga disertai pikiran ingin mati. Terapi farmakologis lini pertama yang paling aman adalah?',
    o: [
      'Haloperidol',
      'SSRI (Sertralin atau Fluoksetin)',
      'Litium karbonat monoterapi',
      'Amitriptilin dosis tinggi',
      'Alprazolam jangka panjang',
    ],
    c: 1,
    e: 'Episode Depresi Berat (≥ 2 minggu dengan gejala utama afek depresif, anhedonia, anergia + gejala tambahan) ditatalaksana lini pertama dengan SSRI karena profil keamanan dan tolerabilitas terbaik.',
  },
  // 9
  {
    topic: 'Gangguan Mood',
    v: 'Laki-laki 26 tahun dibawa keluarga karena sejak 10 hari terakhir tidak tidur sama sekali namun tetap sangat berenergi, bicara cepat tak terhentikan, merasa dirinya adalah utusan khusus yang bisa menyembuhkan dunia, dan menghambur-hamburkan uang tabungan hingga harus dirawat. Apa diagnosis dan terapi penstabil mood lini pertamanya?',
    o: [
      'Gangguan panik berulang; tablet alprazolam',
      'Skizofrenia katatonik akut; triheksifenidil',
      'Gangguan siklotimia kronis; psikoterapi saja',
      'Bipolar I manik psikotik; Mood stabilizer + SGA',
      'Episode depresi mayor berat; terapi fluoksetin',
    ],
    c: 3,
    e: 'Episode mania jelas (≥ 7 hari atau memerlukan rawat inap, dengan grandiositas/psikotik dan disfungsi berat) menegakkan diagnosis Gangguan Bipolar Tipe I.',
  },
  // 10
  {
    topic: 'Gangguan Mood',
    v: 'Perempuan 27 tahun pernah mengalami 1 episode depresi berat 6 bulan lalu. Saat ini selama 5 hari ia tampak sangat bersemangat, tidur berkurang menjadi 3 jam/hari, ide melompat-lompat, dan sangat produktif bekerja tanpa ada gejala psikotik dan tidak sampai mengganggu fungsi sosial/rawat inap. Diagnosis yang tepat adalah?',
    o: [
      'Skizoafektif',
      'Gangguan Bipolar I',
      'ADHD',
      'Distimia',
      'Gangguan Bipolar II',
    ],
    c: 4,
    e: 'Riwayat minimal 1 episode depresi mayor + minimal 1 episode hipomania (≥ 4 hari, tanpa ciri psikotik dan tanpa hendaya berat/rawat inap) tanpa pernah mengalami mania penuh khas Bipolar Tipe II.',
  },
  // 11
  {
    topic: 'Gangguan Mood',
    v: 'Laki-laki 38 tahun mengeluh suasana hatinya murung, pesimis, kurang percaya diri, dan cepat lelah hampir setiap hari selama lebih dari 3 tahun berturut-turut, namun masih dapat bekerja sehari-hari dan tidak pernah mencapai kriteria penuh episode depresi berat. Apa diagnosisnya?',
    o: [
      'Siklotimia',
      'Bipolar II',
      'Gangguan penyesuaian',
      'Distimia (Depresi menetap)',
      'Depresi mayor akut',
    ],
    c: 3,
    e: 'Afek depresif kronis yang berlangsung minimal 2 tahun secara terus-menerus dengan gejala lebih ringan dari depresi mayor disebut Distimia (Persistent Depressive Disorder).',
  },
  // 12
  {
    topic: 'Gangguan Cemas',
    v: 'Perempuan 24 tahun datang ke IGD karena mendadak mengalami serangan jantung berdebar kencang, sesak napas seperti tercekik, keringat dingin, gemetar, dan takut mati yang mencapai puncaknya dalam 10 menit dan mereda dalam 25 menit. Serangan serupa sudah berulang 4 kali sebulan terakhir tanpa pemicu jelas. EKG dan lab jantung normal. Diagnosis dan terapi jangka panjang lini pertamanya?',
    o: [
      'Fobia spesifik; beta-blocker saja',
      'GAD; litium',
      'Gangguan Panik; SSRI + CBT',
      'Gangguan somatoform; haloperidol',
      'Angina pektoris; nitrogliserin',
    ],
    c: 2,
    e: 'Serangan panik berulang tak terduga disertai kekhawatiran persisten akan serangan berikutnya adalah Gangguan Panik; terapi rumatan lini pertama adalah SSRI dan Cognitive Behavioral Therapy (CBT).',
  },
  // 13
  {
    topic: 'Gangguan Cemas',
    v: 'Perempuan 35 tahun mengeluh selalu merasa cemas dan khawatir berlebihan tentang berbagai hal sehari-hari (keuangan, kesehatan anak, pekerjaan) hampir setiap hari selama 8 bulan terakhir, sulit dikendalikan, disertai tegang otot, mudah lelah, dan sulit tidur. Apa diagnosisnya?',
    o: [
      'Gangguan stres pascatrauma',
      'Gangguan obsesif-kompulsif',
      'Gangguan Cemas Menyeluruh',
      'Gangguan panik tanpa agorafobia',
      'Gangguan fobia sosial menyeluruh',
    ],
    c: 2,
    e: 'Kecemasan mengambang (free-floating anxiety) tentang berbagai aspek kehidupan selama ≥ 6 bulan disertai gejala ketegangan motorik/otonom khas Generalized Anxiety Disorder (GAD).',
  },
  // 14
  {
    topic: 'Gangguan Cemas',
    v: 'Laki-laki 21 tahun mahasiswa kedokteran selalu merasa sangat ketakutan, berdebar, berkeringat, dan suara gemetar setiap kali harus presentasi di depan kelas atau berbicara dengan orang baru karena takut dinilai memalukan atau bodoh, sehingga sering bolos kuliah. Apa diagnosisnya?',
    o: [
      'Gangguan kepribadian skizoid',
      'Gangguan panik',
      'GAD',
      'Gangguan Cemas Sosial',
      'Agorafobia',
    ],
    c: 3,
    e: 'Ketakutan intens yang menetap terhadap situasi sosial/performa karena takut dipermalukan atau dinilai negatif oleh orang lain khas Fobia Sosial (Social Anxiety Disorder).',
  },
  // 15
  {
    topic: 'Gangguan Cemas',
    v: 'Perempuan 28 tahun tidak berani keluar rumah sendirian, tidak berani naik kereta, atau berada di keramaian pasar karena takut apabila terjadi serangan panik atau gejala memalukan tidak ada yang bisa menolong atau sulit melarikan diri. Apa diagnosisnya?',
    o: [
      'Fobia sosial',
      'Klaustrofobia saja',
      'Agorafobia',
      'Gangguan waham',
      'OCD',
    ],
    c: 2,
    e: 'Ketakutan berada di tempat/situasi di mana sulit melarikan diri atau mendapat pertolongan bila panik (transportasi umum, ruang terbuka, keramaian, luar rumah sendirian) adalah Agorafobia.',
  },
  // 16
  {
    topic: 'Gangguan Obsesif-Kompulsif',
    v: 'Laki-laki 26 tahun mengeluh selalu terganggu oleh pikiran berulang bahwa tangannya kotor terkontaminasi kuman meskipun tahu pikiran itu tidak masuk akal, sehingga ia harus mencuci tangannya hingga 40 kali sehari selama 2 jam hingga kulitnya lecet. Apa diagnosis dan terapi farmakologis pilihannya?',
    o: [
      'Fobia spesifik kontaminasi; propranolol oral',
      'OCD; SSRI dosis tinggi/Klomipramin + ERP',
      'Skizofrenia paranoid kronis; risperidon oral',
      'Gangguan kepribadian anankastik; diazepam',
      'Delirium hiperaktif akut; haloperidol IV',
    ],
    c: 1,
    e: 'Pikiran obsesif intrusif (ego-distonik) yang dinetralkan dengan perilaku kompulsif berulang (> 1 jam/hari) adalah OCD; diterapi dengan SSRI dan terapi perilaku Exposure and Response Prevention (ERP).',
  },
  // 17
  {
    topic: 'Gangguan Terkait Stresor',
    v: 'Laki-laki 30 tahun korban selamat gempa bumi besar 4 bulan lalu datang dengan keluhan sering mimpi buruk dan kilas balik (flashback) seolah gempa terjadi kembali saat mendengar suara gemuruh, menghindari bangunan tinggi, mati rasa emosional, dan selalu waspada/mudah terkejut. Apa diagnosisnya?',
    o: [
      'Gangguan penyesuaian',
      'Gangguan stres akut',
      'Malingering',
      'Gangguan cemas menyeluruh',
      'Gangguan stres pascatrauma (PTSD)',
    ],
    c: 4,
    e: 'Gejala intrusi (flashback/mimpi buruk), penghindaran, perubahan mood/kognisi negatif, dan hiperarousal berlangsung > 1 bulan pasca trauma berat khas PTSD (< 1 bulan disebut Gangguan Stres Akut).',
  },
  // 18
  {
    topic: 'Gangguan Terkait Stresor',
    v: 'Perempuan 23 tahun merasa sedih, sulit konsentrasi, dan cemas ringan sejak 3 minggu lalu setelah dipindah tugas ke kota lain. Gejala mengganggu aktivitasnya namun tidak memenuhi kriteria depresi mayor maupun gangguan cemas lain. Apa diagnosisnya?',
    o: [
      'Gangguan Penyesuaian',
      'PTSD',
      'Gangguan psikotik akut',
      'Gangguan somatisasi',
      'Distimia',
    ],
    c: 0,
    e: 'Gejala emosional/perilaku yang muncul dalam 1–3 bulan setelah stresor kehidupan non-traumatik berat (pindah kerja, putus cinta) dan membaik dalam 6 bulan setelah stresor berakhir adalah Gangguan Penyesuaian.',
  },
  // 19
  {
    topic: 'Gangguan Somatoform',
    v: 'Perempuan 36 tahun datang berulang kali ke berbagai dokter selama 3 tahun terakhir karena mengeluh nyeri kepala, nyeri dada, mual, kembung, nyeri sendi, dan kesemutan yang berpindah-pindah. Semua pemeriksaan fisik dan penunjang berkali-kali dinyatakan normal, namun pasien tetap tidak puas dan mencari pemeriksaan lagi. Apa diagnosisnya?',
    o: [
      'Factitious disorder',
      'Gangguan Somatisasi',
      'Gangguan konversi',
      'Malingering',
      'Hipokondriasis',
    ],
    c: 1,
    e: 'Keluhan fisik multipel berulang yang melibatkan berbagai sistem organ selama bertahun-tahun tanpa dasar medis yang memadai dan mencari banyak dokter khas Gangguan Somatisasi.',
  },
  // 20
  {
    topic: 'Gangguan Somatoform',
    v: 'Laki-laki 40 tahun sangat yakin bahwa dirinya menderita kanker usus besar yang mematikan hanya karena sesekali mengalami perut kembung, meskipun hasil kolonoskopi dan CT abdomen sudah dinyatakan bersih dan normal oleh 3 dokter spesialis. Fokus utama kekhawatiran pasien adalah keyakinan memiliki penyakit serius tersebut. Apa diagnosisnya?',
    o: [
      'Gangguan waham somatik',
      'Gangguan konversi',
      'Gangguan somatisasi',
      'Gangguan panik',
      'Hipokondriasis',
    ],
    c: 4,
    e: 'Preokupasi berlebihan dan rasa takut/yakin menderita satu penyakit berat tertentu meski pemeriksaan medis normal (berbeda dengan somatisasi yang berfokus pada banyak gejala fisik) adalah Hipokondriasis.',
  },
  // 21
  {
    topic: 'Gangguan Somatoform & Konversi',
    v: 'Perempuan 20 tahun tiba-tiba tidak bisa menggerakkan kedua tungkainya dan tidak bisa bersuara setelah menyaksikan pertengkaran hebat orang tuanya 2 hari lalu. Pemeriksaan neurologis: refleks fisiologis dan patologis normal, tonus normal, CT otak normal, dan pasien tampak tenang secara mengejutkan menghadapi kelumpuhannya ("la belle indifference"). Apa diagnosisnya?',
    o: [
      'Sindrom Guillain-Barre',
      'Skizofrenia katatonik',
      'Malingering',
      'Gangguan Konversi',
      'Stroke batang otak',
    ],
    c: 3,
    e: 'Defisit motorik/sensorik menyerupai kelainan neurologis yang muncul akut pasca konflik psikologis dengan pemeriksaan neurologis inkonsisten/normal dan la belle indifference khas Gangguan Konversi.',
  },
  // 22
  {
    topic: 'Gangguan Buatan vs Malingering',
    v: 'Seorang tahanan laki-laki mengaku mengalami nyeri dada dan pingsan berulang kali menjelang jadwal persidangan kasus hukumnya agar dipindahkan ke rumah sakit dan menunda sidang. Tidak ditemukan kelainan medis apa pun. Motif eksternal yang jelas untuk menghindari hukuman ini khas untuk?',
    o: [
      'Hipokondriasis',
      'Gangguan depresi',
      'Gangguan konversi',
      'Malingering',
      'Factitious Disorder',
    ],
    c: 3,
    e: 'Pura-pura sakit secara sadar demi keuntungan eksternal yang nyata (menghindari penjara/wajib militer, mendapat klaim asuransi/obat) disebut Malingering (bukan gangguan jiwa murni); bila motivasinya semata-mata ingin berperan sebagai orang sakit disebut Factitious Disorder.',
  },
  // 23
  {
    topic: 'Psikiatri Anak',
    v: 'Anak laki-laki 8 tahun dikeluhkan gurunya tidak bisa duduk tenang di kelas, selalu berlari-larian, memotong pembicaraan teman, sering kehilangan pensil/buku, dan ceroboh sejak usia 5 tahun baik di rumah maupun di sekolah. Diagnosis dan obat stimulan lini pertamanya adalah?',
    o: [
      'Depresi anak; fluoksetin',
      'ADHD; Metilfenidat',
      'Disabilitas intelektual; pirasetam',
      'Gangguan tingkah laku; haloperidol',
      'Gangguan spektrum autisme; risperidon',
    ],
    c: 1,
    e: 'Gejala inatensi dan hiperaktivitas-impulsivitas muncul sebelum usia 12 tahun di ≥ 2 lingkungan (rumah & sekolah) khas ADHD; terapi lini pertama adalah stimulan Metilfenidat (+ terapi perilaku).',
  },
  // 24
  {
    topic: 'Psikiatri Anak',
    v: 'Anak laki-laki 3,5 tahun belum bisa berbicara kata bermakna, tidak menoleh saat dipanggil namanya, menghindari kontak mata dengan orang tuanya, tidak mau bermain dengan teman sebaya, dan suka memutar-mutar roda mobil mainan secara berulang selama berjam-jam. Apa diagnosisnya?',
    o: [
      'ADHD',
      'Retardasi mental tanpa autisme',
      'Tuli sensorineural saja',
      'Mutisme selektif',
      'Gangguan Spektrum Autisme (ASD)',
    ],
    c: 4,
    e: 'Gangguan persisten komunikasi/interaksi sosial (kontak mata buruk, tidak menunjuk/berbagi minat) disertai pola perilaku/minat terbatas dan repetitif sebelum usia 3 tahun khas Gangguan Spektrum Autisme.',
  },
  // 25
  {
    topic: 'Psikiatri Anak',
    v: 'Anak laki-laki 11 tahun sejak 2 tahun terakhir sering mengedipkan mata dengan cepat dan menyentakkan bahunya secara tiba-tiba serta mengeluarkan suara berdeham dan menggonggong berulang yang sulit ditahan. Apa diagnosis dan obat pilihannya?',
    o: [
      'Korea Sydenham pasca-streptokokus; penisilin',
      'Epilepsi kejang mioklonik; asam valproat',
      'ADHD tipe campuran; metilfenidat tunggal',
      'Gangguan obsesif-kompulsif; sertralin saja',
      'Sindrom Tourette; Antipsikotik / Klonidin',
    ],
    c: 4,
    e: 'Kombinasi tic motorik multipel dan minimal 1 tic vokal yang berlangsung > 1 tahun dengan onset < 18 tahun adalah Sindrom Tourette.',
  },
  // 26
  {
    topic: 'Psikiatri Anak & Remaja',
    v: 'Anak laki-laki 14 tahun sejak 1 tahun terakhir sering membolos sekolah, mencuri uang orang tua, berkelahi dengan senjata, menyiksa hewan peliharaan, dan merusak properti tetangga tanpa rasa bersalah. Diagnosis yang tepat sebelum usia 18 tahun adalah?',
    o: [
      'Skizofrenia',
      'Gangguan kepribadian antisosial',
      'Gangguan Tingkah Laku',
      'ADHD',
      'Oppositional Defiant Disorder (ODD)',
    ],
    c: 2,
    e: 'Pola perilaku melanggar hak dasar orang lain atau norma sosial berat pada usia < 18 tahun adalah Conduct Disorder (bila berlanjut ≥ 18 tahun disebut Gangguan Kepribadian Antisosial).',
  },
  // 27
  {
    topic: 'Gangguan Makan',
    v: 'Perempuan 17 tahun dengan IMT 14,5 kg/m² dibawa karena tidak haid 5 bulan dan sangat kurus, namun saat bercermin pasien tetap merasa dirinya kegemukan dan sangat takut berat badannya naik sehingga menolak makan. Apa diagnosisnya?',
    o: [
      'Anoreksia nervosa',
      'Binge-eating disorder',
      'Bulimia nervosa',
      'Hipertiroidisme',
      'Depresi atipikal',
    ],
    c: 0,
    e: 'Restriksi asupan hingga berat badan sangat rendah (IMT < 17,5), ketakutan intens menjadi gemuk, dan distorsi citra tubuh (body image distortion) khas Anoreksia Nervosa.',
  },
  // 28
  {
    topic: 'Gangguan Makan',
    v: 'Perempuan 21 tahun dengan berat badan normal (IMT 21 kg/m²) sering mengalami episode makan dalam jumlah sangat banyak di malam hari dalam 2 jam, lalu merasa bersalah dan memuntahkan makanannya secara paksa atau minum obat pencahar. Tampak pembesaran kelenjar parotis, erosi email gigi, dan luka kapalan di punggung jari (Russell sign). Apa diagnosisnya?',
    o: [
      'Akhalasia',
      'Binge-eating disorder',
      'Bulimia nervosa',
      'GERD primer',
      'Anoreksia nervosa',
    ],
    c: 2,
    e: 'Episode binge eating diikuti perilaku kompensasi (muntah paksa, laksatif) minimal 1x/minggu selama 3 bulan dengan BB normal/lebih serta Russell sign dan erosi gigi khas Bulimia Nervosa.',
  },
  // 29
  {
    topic: 'Gangguan Tidur',
    v: 'Laki-laki 34 tahun mengeluh sulit memulai tidur hampir setiap malam sejak 4 bulan terakhir sehingga merasa lelah di siang hari dan pekerjaannya terganggu. Tidak ada gangguan mood, zat, maupun kondisi medis lain. Terapi non-farmakologis lini pertama terbaik adalah?',
    o: [
      'Kafein sore hari',
      'Benzodiazepin jangka panjang seumur hidup',
      'Tidur siang selama 3 jam tiap hari',
      'Konsumsi alkohol sebelum tidur',
      'Terapi CBT-I dan higiene tidur',
    ],
    c: 4,
    e: 'CBT-I (termasuk sleep hygiene, stimulus control, dan sleep restriction) adalah terapi lini pertama dengan efektivitas jangka panjang terbaik untuk insomnia kronis.',
  },
  // 30
  {
    topic: 'Gangguan Tidur',
    v: 'Anak laki-laki 6 tahun tiba-tiba duduk tegak di tempat tidur 1,5 jam setelah tertidur sambil menjerit ketakutan, berkeringat, napas cepat, dan pupil melebar selama 5 menit. Saat dibangunkan orang tuanya tampak bingung dan keesokan paginya ia TIDAK INGAT sama sekali kejadian tersebut. Apa diagnosis parasomnia tidur NREM ini?',
    o: [
      'Narkolepsi',
      'Somnambulisme',
      'Kejang lobus frontal',
      'Nightmare disorder',
      'Night terror',
    ],
    c: 4,
    e: 'Terjadi pada sepertiga awal malam (tidur NREM dalam), hiperaktivitas otonom hebat, sulit ditenangkan, dan amnesia total terhadap kejadian keesokan harinya khas Night Terror (berbeda dengan mimpi buruk/nightmare pada tidur REM di mana anak ingat detail mimpinya).',
  },
  // 31
  {
    topic: 'Gangguan Kognitif / Delirium',
    v: 'Laki-laki 75 tahun dirawat hari ke-2 pasca operasi fraktur panggul mendadak menjadi gelisah pada malam hari, tidak mengenali anaknya, disorientasi waktu dan tempat, serta melihat serangga merayap di dinding (halusinasi visual) yang gejalanya berfluktuasi antara pagi dan malam. Apa diagnosis dan obat pilihan bila sangat agitasi?',
    o: [
      'Delirium; atasi sebab medis + Haloperidol PRN',
      'Demensia Alzheimer lanjut; terapi donepezil',
      'Gangguan waham menetap; diazepam dosis tinggi',
      'Skizofrenia awitan lambat; klozapin oral',
      'Episode depresi berat lansia; amitriptilin',
    ],
    c: 0,
    e: 'Gangguan perhatian dan kesadaran berfluktuasi onset akut disertai disorientasi dan halusinasi visual khas Delirium; prinsip utamanya atasi etiologi organik (infeksi, hipoksia, elektrolit, obat) dan hindari benzodiazepin kecuali putus alkohol.',
  },
  // 32
  {
    topic: 'Penyalahgunaan Zat',
    v: 'Laki-laki 23 tahun dibawa ke IGD dalam keadaan tidak sadar, frekuensi napas sangat lambat (6 kali/menit), dan kedua pupil mengecil seperti titik jarum (pinpoint pupils). Ditemukan bekas suntikan di lipat sikunya. Antidotum spesifik yang harus segera diberikan adalah?',
    o: [
      'Atropin',
      'Nalokson IV/IM/IN',
      'N-asetilsistein',
      'Flumazenil',
      'Fisostigmin',
    ],
    c: 1,
    e: 'Trias intoksikasi opioid: koma/depresi kesadaran, depresi napas (< 12x/menit), dan miosis pinpoint pupil; antidotumnya adalah antagonis opioid Nalokson.',
  },
  // 33
  {
    topic: 'Penyalahgunaan Zat',
    v: 'Laki-laki 28 tahun pengguna heroin datang ke klinik dengan keluhan hidung dan mata berair, menguap terus-menerus, merinding (piloereksi/"cold turkey"), diare, nyeri otot hebat, dan pupil melebar (midriasis) karena sudah 1 hari tidak memakai zat. Terapi substitusi/detoksifikasi yang tepat untuk gejala putus opioid ini adalah?',
    o: [
      'Metadon atau Buprenorfin',
      'Amfetamin',
      'Nalokson',
      'Haloperidol dosis tinggi',
      'Flumazenil',
    ],
    c: 0,
    e: 'Gejala putus opioid (lakrimasi, rinorea, piloereksi, midriasis, diare, mialgia) bersifat tidak mengancam nyawa namun sangat tidak nyaman; diatasi dengan agonis/parsial opioid kerja panjang seperti Metadon atau Buprenorfin.',
  },
  // 34
  {
    topic: 'Penyalahgunaan Zat',
    v: 'Laki-laki 48 tahun pecandu alkohol kronis dihentikan minumnya secara mendadak saat dirawat karena patah tulang. Pada hari ke-3 ia mengalami tremor kasar, berkeringat hebat, takikardia, disorientasi berat, dan melihat banyak kecoa merayap di tempat tidurnya (Delirium Tremens). Terapi lini pertama untuk kondisi putus alkohol berat yang mengancam nyawa ini adalah?',
    o: [
      'Nalokson',
      'Propranolol tunggal',
      'Disulfiram segera',
      'Haloperidol tunggal tanpa benzodiazepin',
      'Benzodiazepin + Tiamin IV',
    ],
    c: 4,
    e: 'Delirium tremens (putus alkohol berat) merupakan kondisi mengancam nyawa yang diterapi lini pertama dengan Benzodiazepin (Diazepam/Lorazepam) serta tiamin untuk mencegah ensefalopati Wernicke.',
  },
  // 35
  {
    topic: 'Penyalahgunaan Zat',
    v: 'Laki-laki 22 tahun dibawa setelah pesta malam karena sangat berenergi, banyak bicara, agresif, berkeringat, tekanan darah 180/110 mmHg, nadi 136x/menit, dan kedua pupil melebar (midriasis). Zat apakah yang paling mungkin menyebabkan intoksikasi simpatomimetik ini?',
    o: [
      'Diazepam',
      'Alkohol',
      'Amfetamin atau Kokain',
      'Heroin / Morfin',
      'Ketamin dosis rendah',
    ],
    c: 2,
    e: 'Stimulan (amfetamin/metamfetamin/kokain) memicu sindrom simpatomimetik: hipertensi, takikardia, agitasi, hipertermia, diaforesis, dan midriasis.',
  },
  // 36
  {
    topic: 'Gangguan Kepribadian',
    v: 'Perempuan 25 tahun sering datang ke IGD karena melukai pergelangan tangannya (cutting) setiap kali merasa takut ditinggalkan oleh pacarnya. Hubungan interpersonalnya sangat tidak stabil (terkadang memuja lalu tiba-tiba sangat membenci orang yang sama), impulsif, serta merasa kehampaan kronis. Apa diagnosisnya?',
    o: [
      'Gangguan kepribadian histrionik',
      'Gangguan kepribadian skizoid',
      'Gangguan kepribadian obsesif-kompulsif',
      'Gangguan Kepribadian Ambang',
      'Gangguan kepribadian dependen',
    ],
    c: 3,
    e: 'Instabilitas intens dalam hubungan, citra diri, dan afek, impulsivitas, upaya menghindari penelantaran (abandonment), dan perilaku menyakiti diri berulang khas Borderline Personality Disorder (Klaster B).',
  },
  // 37
  {
    topic: 'Gangguan Kepribadian',
    v: 'Laki-laki 30 tahun selalu menyendiri di kamar, tidak memiliki teman dekat maupun pasangan, memilih pekerjaan yang dikerjakan sendirian malam hari, tampak dingin, datar, dan sama sekali tidak tertarik untuk menjalin hubungan sosial maupun pujian/kritik orang lain. Apa diagnosisnya?',
    o: [
      'Fobia sosial',
      'Gangguan Kepribadian Skizoid',
      'Gangguan kepribadian menghindar (avoidant)',
      'Gangguan kepribadian skizotipal',
      'Gangguan kepribadian paranoid',
    ],
    c: 1,
    e: 'Pola menyendiri karena benar-benar TIDAK TERTARIK pada hubungan sosial dan afek datar khas Gangguan Kepribadian Skizoid (berbeda dengan kepribadian menghindar yang sebenarnya ingin berteman namun takut ditolak).',
  },
  // 38
  {
    topic: 'Gangguan Kepribadian',
    v: 'Laki-laki 34 tahun datang ke pesta mengenakan pakaian mencolok, berbicara sangat dramatis namun dangkal, selalu berusaha menjadi pusat perhatian seluruh ruangan, dan sangat mudah tersinggung bila tidak diperhatikan. Masuk ke gangguan kepribadian apakah ini?',
    o: [
      'Gangguan kepribadian paranoid',
      'Gangguan kepribadian dependen',
      'Gangguan kepribadian skizoid',
      'Gangguan kepribadian narsisistik',
      'Gangguan Kepribadian Histrionik',
    ],
    c: 4,
    e: 'Perilaku mencari perhatian berlebihan, emosionalitas dramatis/teatrikal, dan ekspresi dangkal khas Gangguan Kepribadian Histrionik (Klaster B).',
  },
  // 39
  {
    topic: 'Gangguan Kepribadian',
    v: 'Perempuan 27 tahun tidak mampu mengambil keputusan sehari-hari tanpa nasihat dan persetujuan ibunya, selalu menempel pada pasangannya meski diperlakukan buruk karena sangat takut tidak mampu mengurus dirinya sendiri bila sendirian. Gangguan kepribadian apakah ini?',
    o: [
      'Kepribadian Narsisistik',
      'Kepribadian Anankastik',
      'Kepribadian Dependen',
      'Kepribadian Menghindar',
      'Kepribadian Ambang',
    ],
    c: 2,
    e: 'Kebutuhan berlebihan untuk diasuh sehingga menimbulkan perilaku submisif, melekat, dan takut berpisah khas Gangguan Kepribadian Dependen (Klaster C).',
  },
  // 40
  {
    topic: 'Psikiatri Perinatal',
    v: 'Perempuan 26 tahun 5 hari pasca melahirkan anak pertamanya mengeluh sering menangis tiba-tiba tanpa sebab jelas, mudah tersinggung, cemas merawat bayi, namun masih bisa merawat bayinya dan tidak ada pikiran menyakiti diri maupun bayi. Kondisi ini dialami selama 1 minggu lalu membaik sendiri. Apa diagnosisnya?',
    o: [
      'PTSD',
      'Baby Blues Syndrome',
      'Skizofrenia',
      'Depresi pascapersalinan',
      'Psikosis pascapersalinan',
    ],
    c: 1,
    e: 'Labilitas emosi ringan muncul hari ke-3 sampai ke-10 pascapersalinan dan membaik spontan dalam 2 minggu tanpa gangguan fungsi berat adalah Baby Blues Syndrome (butuh dukungan/edukasi, bukan obat).',
  },
  // 41
  {
    topic: 'Psikiatri Perinatal',
    v: 'Perempuan 29 tahun 2 minggu pasca melahirkan mendadak tidak tidur 4 hari, berbicara melantur, mendengar suara yang menyuruhnya membuang bayinya karena menganggap bayinya bukan manusia, dan sangat gelisah. Kondisi kegawatan psikiatri apakah ini?',
    o: [
      'Psikosis Pascapersalinan',
      'Delirium pasca anestesi',
      'Gangguan penyesuaian',
      'Gangguan obsesif ringan',
      'Baby blues syndrome',
    ],
    c: 0,
    e: 'Munculnya waham, halusinasi, atau perilaku kacau dalam beberapa minggu pertama pascamelahirkan adalah Psikosis Pascapersalinan (sering terkait bipolar) yang berisiko tinggi bunuh diri/infantisida sehingga wajib rawat inap dan pisahkan sementara dari bayi dengan pengawasan ketat.',
  },
  // 42
  {
    topic: 'Psikofarmakologi',
    v: 'Pasien gangguan bipolar yang mendapat terapi Litium karbonat jangka panjang datang dengan gejala mual, muntah, diare, tremor kasar, ataksia, dan bicara pelo setelah mengalami dehidrasi berat dan minum obat NSAID. Kadar litium serum 2,4 mEq/L. Bagaimana sifat litium terkait indeks terapinya?',
    o: [
      'Selalu menyebabkan krisis hipertensi berat akut',
      'Indeks terapi sangat lebar dan aman di dosis tinggi',
      'Metabolisme penuh di hati tanpa ekskresi lewat ginjal',
      'Indeks terapi sempit; NSAID/tiazid naikkan toksisitas',
      'Aman dikombinasikan dengan diuretik tiazid tanpa pantau',
    ],
    c: 3,
    e: 'Litium memiliki indeks terapi sangat sempit (0,6–1,2 mEq/L) dan diekskresikan oleh ginjal; dehidrasi, hiponatremia, NSAID, tiazid, dan ACEi menurunkan klirensnya sehingga memicu intoksikasi litium.',
  },
  // 43
  {
    topic: 'Psikofarmakologi',
    v: 'Laki-laki 33 tahun penderita depresi mendapat Fluoksetin kemudian secara tidak sengaja mengonsumsi Tramadol dan Suplemen St. John’s Wort bersamaan. Kini datang dengan demam, diaforesis, agitasi, hiperrefleksia, klonus okular/pergelangan kaki spontan, dan diare. Apa diagnosis dan antidotumnya?',
    o: [
      'Krisis kolinergik organofosfat; atropin IV',
      'Sindrom Serotonin; stop obat & Siproheptadin',
      'Sindrom neuroleptik maligna; bromokriptin',
      'Akatisia akibat antipsikotik; propranolol',
      'Sindrom putus opioid akut; terapi metadon',
    ],
    c: 1,
    e: 'Trias perubahan status mental, hiperaktivitas otonom, dan eksitabilitas neuromuskular (hiperrefleksia & KLONUS) akibat kombinasi agen serotonergik adalah Sindrom Serotonin (antidotum: Siproheptadin).',
  },
  // 44
  {
    topic: 'Psikofarmakologi',
    v: 'Laki-laki 29 tahun penderita skizofrenia resisten tidak membaik setelah mencoba 2 antipsikotik berbeda (haloperidol dan risperidon). Dokter mempertimbangkan memulai Klozapin. Efek samping hematologis serius yang mewajibkan pemantauan leukosit (ANC) secara rutin sebelum dan selama terapi Klozapin adalah?',
    o: [
      'Leukemia kronis',
      'Anemia hemolitik autoimun',
      'Agranulositosis',
      'Trombositosis reaktif',
      'Polisitemia vera',
    ],
    c: 2,
    e: 'Klozapin paling efektif untuk skizofrenia resisten pengobatan, namun memiliki risiko spesifik agranulositosis (~1%) sehingga wajib pemantauan hitung darah lengkap (ANC) berkala.',
  },
  // 45
  {
    topic: 'Mekanisme Pertahanan Ego',
    v: 'Seorang dokter yang baru dimarahi atasannya di rumah sakit melampiaskan kemarahannya dengan membentak sopir atau menendang tempat sampah saat tiba di rumah. Mekanisme pertahanan ego (defense mechanism) imatur apakah yang sedang digunakan?',
    o: [
      'Sublimasi',
      'Rasionalisasi',
      'Formasi reaksi',
      'Displacement',
      'Proyeksi',
    ],
    c: 3,
    e: 'Displacement adalah mengalihkan emosi/impuls dari objek asli yang mengancam (atasan) ke objek pengganti yang lebih aman/tidak berdaya.',
  },
  // 46
  {
    topic: 'Mekanisme Pertahanan Ego',
    v: 'Seorang pria yang diam-diam memiliki dorongan agresif tinggi justru memilih menyalurkan energinya secara positif menjadi atlet tinju profesional atau dokter bedah. Mekanisme pertahanan ego matur apakah ini?',
    o: [
      'Sublimasi',
      'Represi',
      'Regresi',
      'Supresi',
      'Denial',
    ],
    c: 0,
    e: 'Sublimasi adalah mekanisme pertahanan matur yang mengubah impuls tidak diterima secara sosial menjadi aktivitas produktif dan bernilai sosial tinggi.',
  },
  // 47
  {
    topic: 'Gangguan Psikotik & Katatonia',
    v: 'Perempuan 23 tahun dibawa karena sudah 4 hari hanya mematung diam membisu (mutisme), tidak mau makan/minum, mempertahankan posisi tubuh yang dibentuk pemeriksa meskipun aneh (fleksibilitas serea / waxy flexibility), dan tidak merespons panggilan namun tetap sadar. Terapi awal cepat lini pertama untuk sindrom katatonik ini adalah?',
    o: [
      'Haloperidol dosis sangat tinggi segera',
      'Litium',
      'Benzodiazepin dan/atau ECT',
      'Metilfenidat',
      'Fluoksetin',
    ],
    c: 2,
    e: 'Sindrom katatonik (mutisme, stupor, posturing, fleksibilitas serea) sangat responsif terhadap tantangan Benzodiazepin (Lorazepam) dosis adekuat atau ECT bila refrakter/mengancam nyawa.',
  },
  // 48
  {
    topic: 'Gangguan Identitas & Seksual',
    v: 'Laki-laki 30 tahun sering mencapai kepuasan seksual dengan cara menggosok-gosokkan alat kelaminnya pada tubuh perempuan yang tidak dikenal dan tidak memberi persetujuan di dalam bus atau kereta yang sangat penuh sesak. Jenis parafilia apakah ini?',
    o: [
      'Masokisme',
      'Fetisisme',
      'Frotteurisme',
      'Voyeurisme',
      'Ekshibisionisme',
    ],
    c: 2,
    e: 'Frotteurisme adalah gairah seksual berulang dari menyentuh atau menggesekkan tubuh pada orang lain tanpa persetujuan (sering di keramaian).',
  },
  // 49
  {
    topic: 'Gangguan Eksplosif / Kontrol Impuls',
    v: 'Laki-laki 26 tahun mengeluh selalu merasakan ketegangan emosional meningkat sebelum berjudi secara online berulang kali dengan jumlah uang yang terus bertambah untuk mengejar kekalahan (chasing losses), hingga menjual rumah dan terlilit utang besar namun gagal berhenti. Apa diagnosisnya?',
    o: [
      'Trikotilomania',
      'OCD',
      'Gangguan mania',
      'Gambling Disorder',
      'Kleptomania',
    ],
    c: 3,
    e: 'Perilaku berjudi persisten dan maladaptif yang merusak kehidupan pribadi/keluarga/finansial meski berupaya berhenti adalah Gambling Disorder.',
  },
  // 50
  {
    topic: 'Kegawatan Bunuh Diri',
    v: 'Perempuan 24 tahun dibawa ke IGD setelah meminum 30 tablet parasetamol 2 jam lalu karena depresi berat. Setelah penanganan toksikologi medis (bilas/arang aktif/NAC), langkah manajemen psikiatri paling penting sebelum pasien dipulangkan adalah?',
    o: [
      'Nilai risiko bunuh diri; rawat inap & antidepresan',
      'Langsung pulangkan dengan resep alprazolam 30 butir',
      'Cukup edukasi singkat lalu kontrol 3 bulan kemudian',
      'Berikan metilfenidat dosis tinggi untuk naikkan mood',
      'Marahi pasien dan keluarga agar tidak mengulanginya',
    ],
    c: 0,
    e: 'Riwayat percobaan bunuh diri baru merupakan faktor risiko tertinggi bunuh diri berulang; wajib dilakukan penilaian risiko bunuh diri dan pengamanan (rawat inap/observasi ketat) sebelum pulang.',
  },
];

export const PSIKIATRI_QUESTIONS: Question[] = PSIKIATRI_CASES.map((item, idx) => ({
  id: `psikiatri-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
