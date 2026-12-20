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
    topic: 'Kala I Persalinan: Fase Laten vs Fase Aktif',
    v: 'Perempuan 25 tahun G1P0A0 usia kehamilan 39 minggu datang dengan keluhan mules teratur sejak 4 jam lalu disertai keluar lendir bercampur darah (bloody show). Pada pemeriksaan dalam (VT): pembukaan serviks 3 cm, pendataran (effacement) 60%, ketuban utuh, presentasi kepala di Hodge I, kontraksi 2 kali dalam 10 menit lamanya 25 detik. Menurut kriteria klasik WHO/partograf lama maupun konsensus terbaru, fase persalinan saat ini adalah?',
    o: [
      'Kala II persalinan',
      'His palsu karena ada bloody show dan pendataran serviks',
      'Kala I fase aktif akselerasi',
      'Kala III persalinan',
      'Kala I fase laten',
    ],
    c: 4,
    e: 'Persalinan sejati (true labor) disertai kontraksi progresif yang memicu pendataran dan pembukaan serviks (sering disertai bloody show); pembukaan < 4 cm (partograf Kemenkes/WHO klasik) atau < 5 cm (WHO 2018) merupakan Kala I fase laten.',
  },
  // 2
  {
    topic: 'Tanda Kala II Persalinan & Pemimpin Persalinan',
    v: 'Ibu G2P1A0 yang sedang dalam pemantauan kala I tiba-tiba merasa ingin BAB kuat tidak tertahankan dan mulai meneran spontan di puncak his. Pada pemeriksaan fisik tampak perineum menonjol, vulva dan sfingter ani membuka ("doran, teknus, perjol, vulka"), serta pada VT pembukaan serviks 10 cm (lengkap), ketuban pecah jernih, kepala di Hodge IV (stasiun +3). Fase persalinan dan batas lama maksimal kala II normal pada multipara tanpa epidural menurut partograf adalah?',
    o: [
      'Pemantauan kala IV; batas waktu 2 jam',
      'Kala I fase aktif; batas maksimal 6 jam',
      'Persalinan kala III; batas waktu 30 menit',
      'Persalinan fase laten memanjang',
      'Kala II; batas normal ~1 jam multipara',
    ],
    c: 4,
    e: 'Tanda klinis kala II lengkap ("doran, teknus, perjol, vulka": dorongan meneran, tekanan pada anus, perineum menonjol, vulva membuka) dengan VT pembukaan 10 cm; lama kala II klasik maksimal 2 jam (primipara) dan 1 jam (multipara).',
  },
  // 3
  {
    topic: 'Tujuh Gerakan Kardinal Persalinan Normal',
    v: 'Saat kepala janin turun melewati rongga panggul hingga lahir pada presentasi belakang kepala (occiput anterior), janin melakukan serangkaian penyesuaian posisi pasif. Urutan 7 gerakan kardinal persalinan yang benar adalah?',
    o: [
      'Fleksi → Ekspulsi → Desensus → Putar paksi luar',
      'Engagement → Fleksi → Putar dalam → Ekstensi → Ekspulsi',
      'Ekstensi → Fleksi → Engagement → Putar dalam → Ekspulsi',
      'Putar paksi luar → Engagement → Ekstensi → Fleksi',
      'Ekspulsi → Putar paksi dalam → Engagement → Fleksi',
    ],
    c: 1,
    e: 'Urutan 7 gerakan kardinal: Engagement → Descent → Flexion (dagu menempel dada menyajikan diameter suboksipitobregmatika terkecil 9,5 cm) → Internal rotation (oksiput ke anterior di bawah simfisis) → Extension (kepala lahir) → External rotation/restitusi → Expulsion (bahu anterior lalu posterior & badan lahir).',
  },
  // 4
  {
    topic: 'Partograf WHO: Garis Waspada vs Garis Bertindak',
    v: 'Seorang ibu G1P0A0 masuk fase aktif pembukaan 5 cm pada pukul 08.00 WIB dengan kontraksi 3×/10 menit/40 detik. Empat jam kemudian (pukul 12.00 WIB), hasil VT menunjukkan pembukaan masih 6 cm (kemajuan < 1 cm/jam sehingga kurva pembukaan memotong ke sebelah kanan Garis Waspada pada partograf), ketuban jernih, DJJ normal 140 ×/menit, his masih hanya 2×/10 menit/30 detik (inergi/hipotonik). Langkah paling tepat pada fasilitas layanan dasar vs RS rujukan adalah?',
    o: [
      'Biarkan observasi 24 jam lagi tanpa intervensi medis',
      'Lakukan tindakan ekstraksi vakum pada pembukaan 6 cm',
      'Suntikkan ergometrin IV untuk memperkuat his persalinan',
      'Langsung pimpin ibu meneran sekuatnya di pembukaan 6 cm',
      'Evaluasi 3P; rujuk RS atau amniotomi + oksitosin',
    ],
    c: 4,
    e: 'Pada partograf WHO, kemajuan pembukaan fase aktif normal minimal 1 cm/jam. Bila melewati Garis Waspada (alert line), evaluasi Power-Passage-Passenger dan segera rujuk dari fasilitas primer; bila melewati Garis Bertindak (action line, 4 jam di kanan garis waspada), wajib intervensi aktif di RS (augmentasi oksitosin bila inersia tanpa CPD atau SC bila macet/CPD).',
  },
  // 5
  {
    topic: 'Manajemen Aktif Kala III (MAK III)',
    v: 'Bayi baru saja lahir spontan dan menangis kuat. Setelah memastikan tidak ada janin kedua di dalam rahim dengan palpasi abdomen, tiga langkah utama Manajemen Aktif Kala III (MAK III) untuk melahirkan plasenta dan mencegah perdarahan pascapersalinan adalah?',
    o: [
      'Berikan suntikan Metilergometrin IV sebelum bayi dilahirkan',
      'Langsung lakukan manual plasenta di menit ke-1 semua kelahiran',
      'Oksitosin 10 IU IM, PTT dorsokranial, masase fundus',
      'Menarik tali pusat kuat sebelum ada kontraksi dan tekan fundus',
      'Tunggu 3 jam penuh sampai plasenta membusuk keluar sendiri',
    ],
    c: 2,
    e: 'MAK III menurunkan risiko atonia uteri dan perdarahan postpartum > 60%: Oksitosin 10 IU IM dalam 1 menit setelah bayi lahir (pastikan tidak ada janin kedua), PTT saat uterus berkontraksi sambil menahan korpus dorsokranial (mencegah inversio uteri!), lalu masase fundus 15 detik pasca plasenta lahir.',
  },
  // 6
  {
    topic: 'Bidang Hodge & Penurunan Kepala Janin',
    v: 'Pada pemeriksaan dalam persalinan, dokter meraba bagian terbawah kepala janin berada sejajar dengan garis imajiner setinggi SPINA ISKIADIKA kanan dan kiri (atau stasiun 0 pada klasifikasi stasiun Amerika). Dalam sistem Bidang Hodge, posisi kepala tersebut berada pada?',
    o: [
      'Belum masuk pintu atas panggul',
      'Hodge I (tepi atas simfisis pubis)',
      'Hodge III (setinggi spina iskiadika sejajar Hodge I–II)',
      'Hodge IV (setinggi ujung tulang koksigeus)',
      'Hodge II (tepi bawah simfisis pubis sejajar Hodge I)',
    ],
    c: 2,
    e: 'Bidang Hodge: I (promontorium – tepi atas simfisis = PAP), II (tepi bawah simfisis), III (spina iskiadika = Stasiun 0), IV (ujung os koksigis = Stasiun +3/+4).',
  },
  // 7
  {
    topic: 'Disproporsi Sefalopelvik (CPD) & Partus Macet (Obstructed Labor)',
    v: 'Ibu G1P0A0 tinggi badan 142 cm dengan pembukaan serviks 7 cm sejak 5 jam lalu tidak bertambah sama sekali (arrest of dilation) meskipun his sangat kuat (5×/10 menit/50 detik). Kepala janin tetap tinggi di Hodge I–II, teraba kaput suksedaneum besar dan molase tulang kepala derajat 3 (tumpang tindih keras tak bisa dipisahkan), serta tampak lingkaran retraksi patologis Bandl (Bandl ring) melintang di perut bagian bawah disertai edema porsio dan hematuria. Diagnosis dan tindakan definitif mutlaknya adalah?',
    o: [
      'Inersia uteri hipotonik; naikkan tetesan oksitosin',
      'Lakukan ekstraksi vakum di pembukaan 7 cm Hodge I',
      'Pimpin ibu meneran sekuat mungkin di tempat tidur',
      'Partus macet CPD; stop oksitosin & SC cito',
      'Kemajuan persalinan normal; tunggu 4 jam lagi',
    ],
    c: 3,
    e: 'His adekuat/kuat disertai kegagalan dilatasi dan penurunan kepala, molase derajat 3, kaput besar, serta cincin Bandl patologis adalah tanda klasik partus macet (CPD) dan ancaman ruptur uteri; oksitosin kontraindikasi dan SC segera wajib dilakukan.',
  },
  // 8
  {
    topic: 'Indikasi & Syarat Persalinan Pervaginam Berbantu (Vakum vs Forsep)',
    v: 'Ibu G1P0A0 dalam kala II persalinan sudah dipimpin meneran selama 2 jam dengan kelelahan ibu berat, his baik, pembukaan LENGKAP (10 cm), ketuban sudah pecah, kepala sudah turun jauh di Hodge IV (stasiun +3, UUK di anterior) dengan tidak ada tanda CPD, dan DJJ mulai deselerasi ringan. Syarat MUTLAK sebelum melakukan ekstraksi vakum adalah?',
    o: [
      'Tidak memerlukan pembukaan serviks lengkap 10 cm',
      'Boleh dilakukan pada presentasi muka atau prematur 29 mgg',
      'Harus dilakukan selagi selaput ketuban masih utuh',
      'Pembukaan 10 cm, ketuban pecah, kepala dasar panggul',
      'Pembukaan serviks minimal 6 cm dan kepala di Hodge I',
    ],
    c: 3,
    e: 'Syarat persalinan instrumental (vakum/forsep): pembukaan lengkap (10 cm), ketuban pecah, kepala engaged rendah (≥ +2/Hodge III+), presentasi verks (forsep bisa pada muka mentoanterior atau aftercoming head), tidak ada CPD, dan buli kosong. Vakum DILARANG pada usia < 34 minggu (risiko perdarahan intraventrikular) dan presentasi muka/bokong.',
  },
  // 9
  {
    topic: 'Malpresentasi: Letak Sungsang (Klasifikasi & Persalinan)',
    v: 'Ibu G2P1A0 hamil 39 minggu datang inpartu pembukaan 4 cm. Pada pemeriksaan dalam teraba bagian lunak dengan sakrum dan lubang anus tanpa teraba kaki di sebelahnya (kedua paha janin fleksi di sendi panggul dengan kedua lutut ekstensi lurus ke atas dekat kepala = Frank Breech / bokong murni). Bila pasien G1P0A0 atau taksiran berat janin > 3.500–3.800 g atau tipe Footling breech (presentasi kaki), cara persalinan yang lebih aman adalah?',
    o: [
      'Lakukan versi luar saat ketuban sudah pecah dan pembukaan 8 cm',
      'Selalu tarik kaki janin keluar saat pembukaan 5 cm',
      'Berikan oksitosin dosis maksimal pada footling breech',
      'Selalu vakum bokong',
      'Seksio sesarea terencana',
    ],
    c: 4,
    e: 'Klasifikasi sungsang: Frank breech (bokong murni — paling aman bila pervaginam), Complete breech (bokong sempurna — kedua lutut fleksi bersila), dan Incomplete/Footling breech (satu/kedua kaki di bawah — risiko tinggi prolaps tali pusat dan head entrapment). Pada persalinan sungsang pervaginam spontan digunakan teknik Bracht/Lovset (bahu)/Mauriceau-Smellie-Veit (kepala).',
  },
  // 10
  {
    topic: 'Versi Luar (External Cephalic Version / ECV)',
    v: 'Ibu hamil G2P1A0 usia kehamilan 37 minggu datang ANC tanpa kontraksi persalinan dengan posisi janin sungsang (Frank breech), ketuban utuh (AFI cukup), plasenta di fundus (bukan plasenta previa), bekas SC tidak ada, dan DJJ normal. Prosedur memutar posisi janin menjadi presentasi kepala dari dinding abdomen ibu yang dapat ditawarkan pada usia 36–37 minggu adalah?',
    o: [
      'Induksi persalinan misoprostol di rumah pasien',
      'Pijat dukun bayi keras di rumah tanpa USG',
      'Versi Luar di RS dengan USG dan ruang operasi',
      'Versi ekstraksi internal pada usia 37 minggu dulu',
      'Tindakan evakuasi kuretase rongga rahim',
    ],
    c: 2,
    e: 'ECV pada usia ≥ 36–37 minggu di fasilitas berkapabilitas SC berhasil mengubah ~50–60% janin sungsang/lintang menjadi presentasi kepala; dikontraindikasikan pada plasenta previa, ketuban pecah, solusio, kehamilan ganda, atau gawat janin.',
  },
  // 11
  {
    topic: 'Letak Lintang (Transverse Lie) & Risiko Letak Lintang Kasep',
    v: 'Ibu G4P3A0 hamil 39 minggu datang dirujuk dari desa dalam persalinan dengan ketuban sudah pecah 8 jam lalu. Pemeriksaan abdomen: fundus uteri tampak lebih rendah dan perut melebar melintang (kosong di daerah fundus maupun suprapubik), kepala teraba di fosa iliaka kiri dan bokong di kanan. Pemeriksaan dalam teraba tulang iga seperti jeruji dan satu tangan janin menumbung keluar ke vagina disertai cincin retraksi Bandl dan bahu terjepit di panggul (letak lintang kasep). Tindakan mutlaknya adalah?',
    o: [
      'Pulangkan observasi',
      'Berikan oksitosin drip agar kontraksi lebih kuat',
      'Dorong tangan masuk lalu pimpin ibu meneran normal',
      'Lakukan ekstraksi vakum bahu',
      'Seksio Sesarea darurat segera',
    ],
    c: 4,
    e: 'Letak lintang dalam persalinan (terutama ketuban pecah/neglected transverse lie dengan bahu dan lengan menumbung) tidak mungkin lahir pervaginam hidup aterm dan berisiko sangat tinggi ruptur uteri; wajib SC cito.',
  },
  // 12
  {
    topic: 'Presentasi Muka (Face Presentation) vs Presentasi Dahi (Brow Presentation)',
    v: 'Pada pemeriksaan dalam persalinan kala II seorang ibu hamil aterm, dokter tidak meraba ubun-ubun besar/kecil maupun tulang dahi, melainkan meraba struktur orbita mata, pangkal hidung, tulang pipi, mulut, dan dagu (mentum) berada tepat di arah ANTERIOR di bawah simfisis pubis ("mentoanterior") dengan kemajuan penurunan baik. Pengetahuan kebidanan mengenai presentasi muka mentoanterior vs mentoposterior vs presentasi dahi adalah?',
    o: [
      'Seluruh kasus presentasi muka dilarang lahir pervaginam',
      'Presentasi dahi memiliki diameter kepala paling kecil',
      'Mentoanterior bisa normal; mentoposterior/dahi wajib SC',
      'Mentoanterior maupun mentoposterior wajib langsung vakum',
      'Presentasi muka harus langsung versi luar di pembukaan 10 cm',
    ],
    c: 2,
    e: 'Presentasi muka mentoanterior memungkinkan mekanisme fleksi leher melewati simfisis sehingga dapat lahir pervaginam; mentoposterior persisten (dagu terjepit ke sakrum tak bisa ekstensi) dan presentasi dahi persisten (diameter mentooksipital 13,5 cm) indikasi SC.',
  },
  // 13
  {
    topic: 'Distosia Bahu (Shoulder Dystocia): Diagnosis & Manuver Lini Pertama',
    v: 'Ibu hamil dengan diabetes gestasional (taksiran janin 4.200 g) baru saja melahirkan kepala janinnya, namun kepala langsung tertarik masuk kembali erat menempel di perineum vulva ("Turtle Sign") dan bahu depan gagal lahir setelah traksi ke bawah lembut normal serta his berikutnya (Distosia Bahu). Setelah meminta bantuan tim darurat, mengosongkan buli bila penuh, dan melarang keras menekan fundus (Kristeller DILARANG karena memperparah impaksi bahu dan memicu ruptur uteri!), manuver lini pertama paling efektif yang dilakukan segera adalah?',
    o: [
      'Manuver McRoberts dikombinasikan dengan Penekanan Suprapubik',
      'Mendorong fundus keras-keras',
      'Menarik kepala janin ke bawah sekuat tenaga dengan puntiran leher',
      'Memasang vakum di ketiak janin',
      'Memotong tali pusat sebelum bahu lahir',
    ],
    c: 0,
    e: 'Turtle sign menandakan distosia bahu (kegawatan obstetri karena risiko hipoksia asidosis janin, cedera pleksus brakialis/Erb palsy, fraktur klavikula). Urutan tindakan ("HELPERR"): Call for Help, Evaluate episiotomy, Legs in McRoberts + Suprapubic pressure (berhasil pada > 50–60% kasus), Enter maneuvers (Rubin II/Woods corkscrew), Remove posterior arm, Roll onto all fours (Gaskin). DILARANG melakukan fundal pressure!',
  },
  // 14
  {
    topic: 'Prolaps Tali Pusat (Umbilical Cord Prolapse)',
    v: 'Ibu G3P2A0 hamil 38 minggu dengan letak sungsang/hidramnion baru mengalami ketuban pecah spontan di ruang bersalin, pembukaan baru 5 cm. Saat dilakukan VT segera karena DJJ tiba-tiba anjlok menjadi 70 ×/menit, jari pemeriksa meraba gulungan tali pusat berdenyut menumbung di depan bagian terbawah janin di dalam vagina (prolaps tali pusat). Tindakan penyelamatan nyawa janin segera sambil membawa ibu ke kamar operasi untuk Seksio Sesarea CITO adalah?',
    o: [
      'Pimpin ibu mengejan cepat saat pembukaan serviks 5 cm',
      'Dorong bagian terbawah janin ke atas, Knee-Chest, SC cito',
      'Mencoba memasukkan paksa tali pusat kembali ke dalam rahim',
      'Jepit dan potong tali pusat yang menumbung sebelum lahir',
      'Pasang infus drip oksitosin dalam dosis maksimal segera',
    ],
    c: 1,
    e: 'Pada prolaps tali pusat yang masih berdenyut dengan pembukaan belum lengkap (atau tidak bisa lahir seketika), tindakan krusial adalah mengurangi kompresi tali pusat terus-menerus (tangan pemeriksa menahan kepala/bokong ke atas hingga di kamar operasi + posisi knee-chest/Trendelenburg + hentikan oksitosin) sambil SC emergensi secepatnya!',
  },
  // 15
  {
    topic: 'Ketuban Pecah Dini (KPD / PROM) vs Preterm (PPROM)',
    v: 'Ibu hamil G1P0A0 usia kehamilan 38 minggu 4 hari datang dengan keluhan keluar air ketuban jernih merembes membasahi kain sejak 2 jam lalu tanpa kontraksi persalinan reguler. Pada pemeriksaan inspekulo steril tampak cairan jernih menggenang di forniks posterior (pooling +) yang membirukan kertas lakmus merah (tes nitrazin + karena pH basa ketuban 7,0–7,5) dan mengering membentuk gambaran daun pakis di mikroskop (ferning test +); tidak ada demam, tidak berbau, dan DJJ baik. Penatalaksanaan terbaik pada KPD ATERM (≥ 37 minggu) tanpa kontraindikasi pervaginam adalah?',
    o: [
      'Lakukan VT berulang tiap 30 menit cek pembukaan',
      'Berikan obat nifedipin tokolitik tunda persalinan',
      'Wajib langsung Seksio Sesarea pada semua KPD aterm',
      'Pulangkan dan suruh kontrol 2 minggu menunggu his',
      'Induksi dini & antibiotik bila pecah ≥ 18 jam',
    ],
    c: 4,
    e: 'Pada Term PROM (≥ 37 minggu), menunggu terlalu lama (> 12–24 jam) meningkatkan risiko korioamnionitis tanpa keuntungan bagi janin yang sudah matur; induksi persalinan segera menurunkan infeksi ibu-bayi. Hindari VT berulang sebelum persalinan aktif!',
  },
  // 16
  {
    topic: 'Ketuban Pecah Dini Preterm (PPROM) Tanpa Korioamnionitis',
    v: 'Ibu hamil G1P0A0 usia kehamilan 30 minggu datang karena keluar cairan ketuban jernih sejak 3 jam lalu (inspekulo pooling +, lakmus biru, ferning +). Ibu tidak demam (36,6°C), nadi 82 ×/menit, tidak ada nyeri tekan uterus, cairan tidak berbau, leukosit 11.000/µL, janin aktif dengan DJJ 142 ×/menit. Karena usia gestasi masih 24–33+6 minggu tanpa tanda infeksi atau solusio/gawat janin, paket tata laksana konservatif berbasis bukti yang memperpanjang masa laten dan meningkatkan kelangsungan hidup neonatus adalah?',
    o: [
      'Induksi oksitosin segera di usia 30 mgg tanpa steroid',
      'Konservatif: steroid paru, antibiotik 7 hr, MgSO₄',
      'Tindakan evakuasi kehamilan dengan kuretase',
      'Berikan Amoksisilin-klavulanat dan misoprostol oral',
      'Pulangkan pasien ke rumah tanpa terapi obat apa pun',
    ],
    c: 1,
    e: 'Pada PPROM tanpa korioamnionitis di usia 24–33+6 minggu: manajemen ekspektatif dengan Kortikosteroid antenatal (paru janin) + Antibiotik latensi (Ampisilin + Makrolida seperti Eritromisin/Azitromisin — hindari Co-amoxiclav terkait NEC!), pemantauan ketat infeksi/DJJ, hingga usia 34 minggu atau muncul tanda infeksi.',
  },
  // 17
  {
    topic: 'Korioamnionitis (Infeksi Intrauterin)',
    v: 'Ibu hamil usia kehamilan 33 minggu dengan riwayat PPROM sejak 30 jam lalu mendadak mengalami demam 38,8°C, takikardia ibu 116 ×/menit, takikardia janin menetap 176 ×/menit (> 160 ×/menit), uterus terasa nyeri tekan di fundus, cairan ketuban keruh berbau busuk, dan leukosit 21.000/µL. Langkah tata laksana mutlak yang harus dilakukan tanpa memandang usia kehamilan adalah?',
    o: [
      'Observasi rawat jalan dengan obat parasetamol oral',
      'Pemberian kortikosteroid tunggal tanpa antibiotik',
      'Tunggu 5 hari sampai warna air ketuban jernih lagi',
      'Antibiotik spektrum luas IV + terminasi segera',
      'Berikan nifedipin agar kehamilan bertahan 4 minggu',
    ],
    c: 3,
    e: 'Korioamnionitis (demam ibu + takikardia ibu/janin + nyeri fundus + cairan keruh/berbau + leukositosis) adalah infeksi serius yang mengancam sepsis maternal dan asfiksia/sepsis janin: tokolisis KONTRAINDIKASI, mulai antibiotik IV segera dan lahirkan bayi (umumnya pervaginam bila memungkinkan, bukan menunda kehamilan!).',
  },
  // 18
  {
    topic: 'Persalinan Preterm & Tokolisis + Kortikosteroid + Neuroproteksi MgSO₄',
    v: 'Ibu hamil G1P0A0 usia kehamilan 30 minggu datang dengan kontraksi uterus teratur tiap 5 menit dan pembukaan serviks 3 cm dengan ketuban UTUH serta janin baik. Selain memberikan tokolitik sementara (Nifedipin) untuk memberi waktu kerja bagi Kortikosteroid pematangan paru janin (Deksametason/Betametason), terapi intravena khusus yang diberikan pada persalinan preterm < 32 minggu untuk melindungi otak janin dari risiko Cerebral Palsy adalah?',
    o: [
      'MgSO₄ IV (neuroproteksi)',
      'Diuretik furosemid IV',
      'Infus insulin reguler IV',
      'Injeksi vitamin K IV',
      'Penisilin intravena saja',
    ],
    c: 0,
    e: 'Untuk ancaman persalinan preterm < 32 minggu: (1) Kortikosteroid antenatal (24–34 minggu) mematangkan surfaktan paru & cegah IVH/NEC; (2) Tokolitik maksimal 48 jam (Nifedipin/Atosiban) memberi jeda steroid bekerja; (3) MgSO₄ IV (< 32 minggu) menurunkan kejadian Cerebral Palsy hingga ~30–40%.',
  },
  // 19
  {
    topic: 'Kegawatan Kehamilan Post-Term (Serotinus ≥ 42 Minggu)',
    v: 'Ibu G1P0A0 hamil 42 minggu 1 hari menurut USG trimester I datang untuk kontrol. Pada pemeriksaan janin ditemukan oligohidramnion (AFI 3,5 cm) dan deselerasi variabel ringan saat kontraksi ringan, dengan skor Bishop serviks 3 (serviks masih kaku tertutup). Komplikasi janin khas kehamilan post-term yang sangat diwaspadai adalah sindrom aspirasi mekonium dan insufisiensi plasenta. Langkah penanganan yang tepat adalah?',
    o: [
      'Berikan terapi tokolitik nifedipin oral',
      'Tunggu hingga usia 44 minggu agar lahir spontan',
      'Pematangan serviks + induksi oksitosin atau SC',
      'Lakukan tindakan kuretase rongga rahim',
      'Pulangkan pasien tanpa jadwal pemantauan',
    ],
    c: 2,
    e: 'Kehamilan post-term (≥ 42 minggu) atau late-term dengan oligohidramnion/penurunan fungsi plasenta harus segera diterminasi; bila skor Bishop < 6 dilakukan pematangan serviks dulu sebelum drip oksitosin, dengan pengawasan CTG ketat terhadap gawat janin/mekonium.',
  },
  // 20
  {
    topic: 'Skor Bishop untuk Menilai Kematangan Serviks Sebelum Induksi',
    v: 'Sebelum memutuskan apakah induksi persalinan dapat langsung dimulai dengan drip Oksitosin atau harus didahului pematangan serviks (ripening dengan Misoprostol/kateter balon Foley), dokter menilai 5 parameter Skor Bishop meliputi?',
    o: [
      'Dilatasi, Effacement, Konsistensi, Posisi, Station',
      'Kadar leukosit, trombosit, proteinuria, dan kreatinin',
      'Jumlah paritas, skor Apgar, ukuran panggul, berat janin',
      'Nilai DJJ, his, air ketuban, golongan darah, gestasi',
      'Usia ibu, berat badan, tinggi fundus, tensi, kadar Hb',
    ],
    c: 0,
    e: 'Lima komponen Skor Bishop (0–13): Dilatasi, Effacement, Station, Konsistensi, Posisi serviks. Skor Bishop ≥ 6–8 menandakan serviks matang siap langsung induksi oksitosin; skor < 6 menandakan serviks belum matang sehingga perlu pematangan mekanis/prostaglandin dulu.',
  },
  // 21
  {
    topic: 'Pematangan Serviks pada Bekas Seksio Sesarea (TOLAC / VBAC)',
    v: 'Ibu hamil G2P1A0 dengan riwayat satu kali Seksio Sesarea (insisi transversal segmen bawah rahim) 3 tahun lalu menginginkan persalinan normal (VBAC) pada kehamilan ini saat usia 41 minggu, namun skor Bishop-nya masih 3. Terkait pemakaian Misoprostol (prostaglandin E1) untuk pematangan serviks atau induksi pada ibu dengan bekas SC?',
    o: [
      'Bekas SC transversal 1× dilarang lahir normal meski inpartu',
      'Boleh diberi misoprostol 800 µg pervaginam sekali pakai',
      'Misoprostol kontraindikasi (risiko ruptur); pakai Foley',
      'Misoprostol dosis tinggi dianjurkan pada semua bekas SC',
      'Oksitosin tidak pernah boleh diberikan dalam kondisi apa pun',
    ],
    c: 2,
    e: 'Prostaglandin (khususnya Misoprostol) memicu kontraksi kuat dan pelunakan miometrium berparut sehingga sangat dilarang pada bekas SC/riwayat operasi rahim; pematangan mekanis (balon Foley) jauh lebih aman jika induksi diperlukan pada kandidat VBAC.',
  },
  // 22
  {
    topic: 'Presentasi Oksiput Posterior Persisten ("Back Labor")',
    v: 'Ibu G1P0A0 dalam kala I–II mengeluh nyeri punggung bawah yang luar biasa hebat menusuk saat setiap kontraksi ("back labor") dan kemajuan pembukaan serta penurunan kepala berjalan lambat. Pada pemeriksaan VT pembukaan 9 cm, ubun-ubun kecil (UUK) teraba berada di arah belakang menghadap sakrum (arah jam 6), sementara ubun-ubun besar (UUB) menghadap ke depan di bawah simfisis (Oksiput Posterior / OP). Pengetahuan mengenai posisi ini adalah?',
    o: [
      'Berikan tablet misoprostol agar posisi janin berputar',
      'Wajib langsung dilakukan versi luar di pembukaan 9 cm',
      'Umumnya berputar ke anterior; kala II agak lebih lama',
      'Posisi OP tidak pernah terjadi pada ibu primigravida',
      'Merupakan letak lintang yang mustahil lahir normal',
    ],
    c: 2,
    e: 'Malposisi Oksiput Posterior menyebabkan kepala kurang fleksi sempurna sehingga menyajikan diameter lebih lebar memicu back labor dan pemanjangan persalinan; mayoritas berotasi spontan menjadi OA atau lahir dengan bantuan rotasi manual/operatif bila macet.',
  },
  // 23
  {
    topic: 'Polihidramnion & Risiko Komplikasi Persalinan',
    v: 'Ibu hamil 37 minggu dengan Diabetes Melitus tidak terkontrol memiliki TFU 43 cm (lebih besar dari usia gestasi), bagian janin sulit diraba, dan USG menunjukkan AFI 32 cm (polihidramnion berat). Dua komplikasi gawat darurat intrapartum dan postpartum yang paling sering terjadi saat ketuban pecah atau setelah bayi lahir pada polihidramnion berat adalah?',
    o: [
      'Hipertensi kronis dan kehamilan ektopik lanjut',
      'Prolaps tali pusat, solusio, dan atonia',
      'Diabetes gestasional dan malformasi kongenital',
      'Kehamilan mola dan anemia makrositik maternal',
      'Kelahiran post-term dan oliguria janin berat',
    ],
    c: 1,
    e: 'Overdistensi uterus (polihidramnion, gemelli, makrosomia) menyebabkan his sering inersia, risiko tinggi prolaps tali pusat & solusio plasenta mendadak bila ketuban pecah deras, serta kelelahan miometrium memicu Atonia Uteri pascasalin.',
  },
  // 24
  {
    topic: 'Gawat Janin Intrapartum (Kategori III / Bradikardia / Deselerasi Lambat Berulang)',
    v: 'Ibu inpartu pembukaan 7 cm yang sedang mendapat infus drip Oksitosin memperlihatkan takisistol uterus (7 kontraksi dalam 10 menit) diikuti penurunan DJJ berulang hingga 85 ×/menit lambat pulih setelah kontraksi dengan variabilitas minimal. Empat langkah RESUSITASI INTRAUTERIN pertama yang segera dilakukan sambil bersiap kemungkinan SC darurat bila gagal membaik adalah?',
    o: [
      'Tunggu 4 jam lagi tanpa mematikan infus oksitosin',
      'Stop oksitosin, miring kiri, O₂, cairan IV, cek VT',
      'Posisikan ibu berbaring telentang rata tanpa bantal',
      'Berikan injeksi ergometrin intravena dosis tunggal',
      'Naikkan kecepatan tetesan oksitosin agar cepat lahir',
    ],
    c: 1,
    e: 'Resusitasi intrauterin cepat mengatasi gawat janin: hentikan uterotonika, miring kiri (bebaskan vena kava), hidrasi bolus kristaloid IV (bila tidak edema paru/PEB berat), oksigenasi ibu, dan VT menyingkirkan prolaps tali pusat; bila pola Kategori III menetap segera SC cito.',
  },
  // 25
  {
    topic: 'Penilaian Resusitasi Awal Bayi Baru Lahir & Skor APGAR',
    v: 'Seorang bayi baru lahir cukup bulan segera dinilai 3 pertanyaan awal di detik pertama (apakah cukup bulan, apakah tonus otot baik, apakah bernapas/menangis?). Pada menit ke-1 dan ke-5 dokter menilai skor APGAR untuk mengevaluasi kondisi adaptasi bayi (tanda vital 5 komponen: Appearance, Pulse, Grimace, Activity, Respiration). Jika bayi baru lahir tidak menangis/megap-megap dengan tonus lunglai setelah langkah awal (hangatkan, bersihkan jalan napas bila perlu, keringkan, stimulasi taktil), langkah paling menentukan dalam 60 detik pertama ("Golden Minute") apabila laju jantung < 100 ×/menit atau apneu adalah?',
    o: [
      'Tunggu penilaian skor APGAR menit ke-1 baru menolong',
      'Suntikkan obat epinefrin intravena pada detik ke-10',
      'Rendam tubuh bayi segera di dalam bak air hangat',
      'Mulai VTP balon-sungkup dalam ≤ 60 detik pertama',
      'Langsung pijat jantung luar sebelum VTP efektif dilakukan',
    ],
    c: 3,
    e: 'Resusitasi neonatus TIDAK pernah menunggu skor APGAR! Ventilasi paru dengan VTP efektif dalam 60 detik pertama ("Golden Minute") adalah langkah terpenting bila bayi apneu, megap-megap, atau frekuensi jantung < 100 ×/menit.',
  },
  // 26
  {
    topic: 'Amniotomi: Indikasi & Risiko',
    v: 'Dokter akan melakukan pemecahan selaput ketuban buatan (amniotomi) saat kala I fase aktif pembukaan 6 cm untuk mengakselerasi persalinan yang agak lambat atau melihat warna air ketuban. Kapan amniotomi sebaiknya DILAKUKAN di antara kontraksi dengan tekanan jari perlahan dan kondisi apa yang menjadi larangan amniotomi rutin?',
    o: [
      'Lakukan amniotomi segera pada kasus plasenta previa totalis',
      'Amniotomi wajib dilakukan di pembukaan 1 cm semua kasus',
      'Pastikan kepala terfiksir & tak ada vasa previa; cek DJJ',
      'Tidak perlu memeriksa DJJ setelah selaput ketuban dipecahkan',
      'Lakukan saat kepala masih tinggi agar tali pusat keluar',
    ],
    c: 2,
    e: 'Sebelum melakukan amniotomi, pastikan bagian terbawah janin sudah masuk panggul (engaged) untuk mencegah prolaps tali pusat, serta singkirkan vasa previa; selalu auskultasi DJJ segera sesudah ketuban pecah.',
  },
  // 27
  {
    topic: 'Episiotomi Selektif vs Rutin & Jenisnya',
    v: 'Ibu G1P0A0 sedang dalam kala II persalinan dengan perineum mulai meregang baik dan kemajuan kepala lancar tanpa gawat janin. Kebijakan terkini WHO/POGI mengenai tindakan episiotomi serta perbandingan dua jenis insisi episiotomi (Mediana vs Mediolateral) adalah?',
    o: [
      'Episiotomi wajib dilakukan rutin pada semua anak pertama',
      'Episiotomi dilakukan di dinding anterior atas klitoris',
      'Episiotomi selalu sembuh lebih cepat dari perineum utuh',
      'Episiotomi selektif; mediolateral lebih aman bagi sfingter',
      'Episiotomi mediana paling aman dari robekan sfingter ani',
    ],
    c: 3,
    e: 'Episiotomi selektif menurunkan trauma perineum, nyeri, dan perdarahan dibanding episiotomi rutin. Bila diperlukan, episiotomi mediolateral arah jam 4–5/7–8 menjauhi sfingter ani lebih aman terhadap risiko robekan derajat III–IV dibanding mediana.',
  },
  // 28
  {
    topic: 'Inersia Uteri Hipotonik vs Hipertonik (Disfungsi Kontraksi)',
    v: 'Seorang ibu hamil G1P0A0 fase aktif pembukaan 5 cm memiliki kontraksi jarang (< 2× dalam 10 menit), singkat (< 20 detik), dan lemah saat dipalpasi (inersia uteri hipotonik) setelah sebelumnya his cukup baik (inersia uteri sekunder), tanpa ada tanda CPD. Sebaliknya, pada pasien lain terdapat kontraksi sangat sering (> 5× dalam 10 menit), tonus basal antar kontraksi tidak relaks dan terasa sangat menyakitkan tanpa kemajuan dilatasi (inersia hipertonik/takisistol). Perbedaan tata laksananya adalah?',
    o: [
      'Keduanya langsung diberi oksitosin drip dosis maksimal',
      'Hipotonik: amniotomi/oksitosin; Hipertonik: hentikan oksitosin',
      'Inersia hipotonik diobati dengan tokolitik nifedipin',
      'Kedua jenis inersia cukup dipulangkan ke rumah pasien',
      'Inersia hipertonik perlu ditambah misoprostol oral',
    ],
    c: 1,
    e: 'Inersia hipotonik butuh stimulasi his (oksitosin setelah singkirkan CPD), sedangkan disfungsi hipertonik/takisistol terjadi terlalu kuat/sering tanpa relaksasi sehingga stimulasi oksitosin berisiko ruptur uteri & gawat janin — justru butuh penghentian oksitosin dan relaksasi/istirahat.',
  },
  // 29
  {
    topic: 'Sirkulasi Plasenta & Lilitan Tali Pusat (Nuchal Cord)',
    v: 'Saat kepala bayi lahir di kala II persalinan, penolong meraba bagian leher bayi dan menemukan satu lilitan tali pusat melingkari leher dengan cukup longgar sehingga masih bisa disisipkan dua jari di antara tali pusat dan leher bayi. Langkah yang benar adalah?',
    o: [
      'Berikan oksitosin IV saat kepala bayi masih di perineum',
      'Dorong kepala bayi masuk kembali ke rahim untuk SC cito',
      'Langsung jepit dan potong tali pusat meski masih longgar',
      'Longgarkan melewati kepala; potong hanya jika erat',
      'Tarik paksa tali pusat sekuatnya sampai lepas dari plasenta',
    ],
    c: 3,
    e: 'Nuchal cord longgar (ditemukan pada ~20–30% persalinan normal) cukup dilonggarkan melewati kepala atau membiarkan badan lahir lewat tali pusat yang kendur; pemotongan dini tali pusat hanya bila sangat ketat menghalangi kelahiran bahu (hindari pemotongan tidak perlu terutama jika berisiko distosia bahu!).',
  },
  // 30
  {
    topic: 'Pencegahan Trauma Jalan Lahir & Peran Posisi Ibu Bersalin',
    v: 'Seorang ibu inpartu kala I fase aktif dan kala II tanpa komplikasi bertanya apakah ia harus berbaring telentang kaku selama proses persalinan atau boleh mengubah posisi. Berdasarkan bukti terkini asuhan persalinan normal (APN) WHO?',
    o: [
      'Ibu dilarang minum air putih sepanjang persalinan fase laten',
      'Ibu wajib diikat telentang rata litotomi sejak pembukaan 2 cm',
      'Posisi miring kiri terbukti sering menyebabkan gawat janin',
      'Hanya posisi tengkurap telungkup yang boleh selama inpartu',
      'Bebas pilih posisi nyaman (tegak/miring kiri) cegah hipotensi',
    ],
    c: 4,
    e: 'Kebebasan mobilisasi/posisi tegak atau miring kiri selama kala I–II memperbaiki kenyamanan, kekuatan kontraksi, kesejajaran janin dengan panggul, serta perfusi uteroplasenta yang optimal.',
  },
  // 31
  {
    topic: 'Penjepitan Tali Pusat Tertunda (Delayed Cord Clamping)',
    v: 'Bayi cukup bulan baru lahir secara spontan, langsung menangis kuat dengan tonus otot aktif dan bugar (tidak membutuhkan resusitasi segera). Kapan waktu terbaik melakukan penjepitan dan pemotongan tali pusat menurut rekomendasi WHO/IDAI terkini?',
    o: [
      'Perah paksa tali pusat pada bayi prematur < 28 minggu',
      'Jepit seketika pada detik ke-0 sebelum bayi bernapas',
      'Tunda penjepitan tali pusat 1–3 menit tingkatkan Fe bayi',
      'Tunggu hingga hari ke-3 setelah tali pusat mengering',
      'Jepit tali pusat tepat menempel di tengah perut ibu',
    ],
    c: 2,
    e: 'Delayed cord clamping (1–3 menit pada bayi bugar cukup bulan atau 30–60 detik pada prematur stabil) memberikan transfusi fisiologis ~80–100 mL darah plasenta kaya zat besi dan sel punca kepada bayi tanpa memicu polisitemia berbahaya bermakna.',
  },
  // 32
  {
    topic: 'Sirkulasi Plasenta Kembar & Kelahiran Anak Kedua (Gemelli)',
    v: 'Ibu hamil G3P2A0 dengan kehamilan kembar dikorionik (janin A presentasi kepala, janin B presentasi kepala/sungsang) melahirkan bayi pertama secara spontan. Segera setelah tali pusat bayi pertama diklem dan dipotong (JANGAN beri oksitosin dulu karena masih ada janin kedua di dalam rahim!), langkah yang dilakukan terhadap janin kedua adalah?',
    o: [
      'Suntikkan Oksitosin IM lalu tarik plasenta sebelum janin II',
      'Paksa lakukan manual plasenta janin pertama lebih dulu',
      'Cek letak & DJJ janin II; amniotomi & lanjut normal',
      'Pulangkan ibu ke rumah sambil menunggu kontraksi muncul',
      'Biarkan janin kedua tetap di dalam rahim 2 minggu lagi',
    ],
    c: 2,
    e: 'Kesalahan fatal yang harus dihindari adalah menyuntikkan uterotonika (oksitosin MAK III) setelah bayi kembar pertama lahir sementara bayi kedua masih di dalam rahim! Pastikan janin kedua lahir lebih dulu baru MAK III dijalankan.',
  },
  // 33
  {
    topic: 'Induksi Persalinan vs Akselerasi (Augmentasi)',
    v: 'Ibu hamil G1P0A0 usia kehamilan 41 minggu 3 hari datang tanpa kontraksi sama sekali, tanpa keluar lendir darah, dan serviks masih tertutup rapat (belum inpartu). Tindakan memberikan obat/prosedur untuk memicu timbulnya persalinan sejak awal pada kasus ini disebut?',
    o: [
      'Tokolisis',
      'Induksi persalinan',
      'Versi luar',
      'Augmentasi persalinan',
      'Partus presipitatus',
    ],
    c: 1,
    e: 'Induksi = memulai kontraksi uterus pada kehamilan yang belum inpartu untuk mencapai persalinan pervaginam; Augmentasi = merangsang/memperkuat kontraksi uterus pada pasien yang sudah masuk dalam proses persalinan namun hisnya tidak adekuat.',
  },
  // 34
  {
    topic: 'Kontraindikasi Persalinan Pervaginam (Indikasi Mutlak Seksio Sesarea)',
    v: 'Manakah kondisi obstetrik berikut ini yang merupakan KONTRAINDIKASI MUTLAK persalinan pervaginam (dan kontraindikasi induksi oksitosin) sehingga mewajibkan Seksio Sesarea?',
    o: [
      'Plasenta previa, bekas SC klasik, lintang, herpes aktif',
      'Ibu hamil 36 minggu dengan presentasi belakang kepala tunggal',
      'KPD usia 39 minggu tanpa komplikasi dengan presentasi kepala',
      'Hipertensi gestasional ringan usia 38 mgg serviks matang',
      'Diabetes gestasional dengan taksiran berat janin 3.200 g',
    ],
    c: 0,
    e: 'Indikasi mutlak SC meliputi plasenta previa totalis, vasa previa, bekas SC klasik/miomektomi menembus kavum uteri/riwayat ruptur uteri, disproporsi sefalopelvik absolut, letak lintang inpartu, dan herpes genital aktif/kondiloma masif menyumbat jalan lahir.',
  },
  // 35
  {
    topic: 'Partus Presipitatus (Persalinan Terlalu Cepat)',
    v: 'Ibu G5P4A0 datang dengan kontraksi sangat hebat bertubi-tubi dan melahirkan bayinya secara sangat mendadak dalam waktu total hanya 1 jam 45 menit sejak awal mula mules pertama kali hingga bayi dan plasenta lahir (persalinan < 3 jam total). Komplikasi maternal maupun neonatal yang paling sering mengancam pasca partus presipitatus ini adalah?',
    o: [
      'Hanya keluhan sembelit ringan pada ibu nifas',
      'Robekan berat, atonia uteri, emboli, hipoksia janin',
      'Risiko kehamilan berlanjut menjadi post-term',
      'Terjadinya spektrum plasenta akreta di kehamilan ini',
      'Penurunan produksi ASI ibu secara permanen',
    ],
    c: 1,
    e: 'Partus presipitatus (total durasi persalinan < 3 jam) memberikan tekanan mendadak tak terkendali pada jalan lahir dan kepala janin sehingga meningkatkan laserasi serviks-perineum berat, atonia/PPH, solusio, dan perdarahan intrakranial neonatus.',
  },
  // 36
  {
    topic: 'Pemantauan DJJ Normal & Bradikardia vs Takikardia Janin',
    v: 'Selama persalinan kala I fase aktif, bidan melakukan auskultasi DJJ setiap 30 menit (dan setiap 15 menit pada kala II pada kehamilan risiko rendah, atau kontinu CTG pada risiko tinggi). Rentang denyut jantung janin basal NORMAL yang diharapkan pada janin aterm adalah?',
    o: [
      '110–160 ×/menit',
      '200–220 ×/menit',
      '80–110 ×/menit',
      '165–200 ×/menit',
      '60–100 ×/menit',
    ],
    c: 0,
    e: 'Baseline FHR normal menurut NICHD/ACOG/POGI adalah 110–160 denyut per menit; < 110 dpm selama ≥ 10 menit disebut bradikardia janin dan > 160 dpm selama ≥ 10 menit disebut takikardia janin (tersering akibat demam/korioamnionitis ibu atau hipoksia awal).',
  },
  // 37
  {
    topic: 'Kegawatan: Vakuum Terlepas (Pop-off) & Batas Maksimal Tarikan',
    v: 'Saat melakukan ekstraksi vakum pada kala II persalinan dengan indikasi kelelahan ibu, mangkuk vakum telah terpasang benar dan dilakukan tarikan sinkron dengan his, namun setelah 3 kali tarikan pada his yang adekuat kepala belum juga turun melewati dasar panggul (atau mangkuk terlepas / pop-off sebanyak 3 kali). Langkah keselamatan paling bijak yang wajib diambil operator adalah?',
    o: [
      'Pulangkan ibu ke rumah tanpa menyelesaikan persalinan',
      'Hentikan percobaan vakum dan alihkan ke SC darurat',
      'Dorong fundus dari atas dengan 3 orang penolong sekaligus',
      'Ganti langsung dengan tarikan forsep tinggi lebih keras',
      'Ulangi tarikan vakum terus sampai 10 kali hingga berhasil',
    ],
    c: 1,
    e: 'Kegagalan penurunan kepala setelah 3 kali tarikan pada kontraksi adekuat atau terlepasnya mangkuk vakum (pop-off) > 2–3 kali meningkatkan risiko hematoma subgaleal masif yang mematikan pada neonatus; wajib hentikan vakum dan lakukan SC segera.',
  },
  // 38
  {
    topic: 'Kapan Boleh Melakukan Induksi dengan Oksitosin: Pemantauan Takisistol',
    v: 'Seorang ibu hamil menjalani induksi/augmentasi persalinan dengan drip Oksitosin (5 IU dalam 500 mL RL dimulai tetesan rendah dinaikkan bertahap tiap 30 menit). Perawat melaporkan dalam 10 menit terakhir terjadi 6 kali kontraksi kuat (takisistol uterus; normal his adekuat maks 3–5 kontraksi dalam 10 menit) disertai deselerasi lambat berulang pada DJJ. Langkah segera yang harus dilakukan adalah?',
    o: [
      'Stop/turunkan oksitosin, miring kiri, O₂ & infus RL',
      'Lakukan amniotomi pemecahan selaput ketuban kasar',
      'Gandakan tetesan infus oksitosin agar cepat lengkap',
      'Berikan Misoprostol tambahan 100 µg pervaginam',
      'Biarkan tetesan oksitosin berjalan sambil tenangkan ibu',
    ],
    c: 0,
    e: 'Takisistol (> 5 kontraksi dalam 10 menit dirata-rata selama 30 menit) mengurangi waktu reoksigenasi ruang intervili plasenta antar-his memicu hipoksia janin dan risiko ruptur uteri; hentikan uterotonika segera dan lakukan resusitasi intrauterin.',
  },
  // 39
  {
    topic: 'Inkontinensia Urin / Retensi Urin Intrapartum (Mengapa Kandung Kemih Wajib Kosong)',
    v: 'Ibu G1P0A0 mengalami kemacetan penurunan kepala janin di kala I–II dengan teraba benjolan lunak kistik berfluktuasi di atas simfisis pubis setinggi umbilikus dan ibu merasa ingin kencing tapi tidak bisa keluar karena terjepit kepala janin. Mengapa kandung kemih yang penuh wajib segera dikosongkan dengan kateterisasi sebelum melanjutkan persalinan maupun pemasangan vakum/forsep?',
    o: [
      'Buli penuh halangi turunnya kepala & picu atonia',
      'Hanya untuk menjaga kenyamanan operator semata',
      'Karena kateterisasi mempercepat pematangan paru janin',
      'Agar tekanan darah ibu turun dengan drastis',
      'Agar janin lebih mudah meminum cairan urin',
    ],
    c: 0,
    e: 'Buli penuh menghalangi penurunan bagian terbawah janin, menghambat kontraksi uterus yang efektif pascamelahirkan (menyebabkan atonia uteri!), dan rentan trauma saat tindakan obstetri operatif; selalu anjurkan berkemih tiap 2 jam atau kateterisasi bila retensi.',
  },
  // 40
  {
    topic: 'Kontraindikasi Persalinan Pervaginam pada Bekas Operasi Miomektomi / SC Klasik',
    v: 'Ibu hamil G2P1A0 datang menginginkan persalinan normal. Dari rekam medis diketahui 2 tahun lalu ia menjalani operasi pengangkatan mioma multipel besar yang membuka hingga menembus kavum uteri (atau SC insisi korporal vertikal klasik karena plasenta previa terdahulu). Mengapa ia BUKAN kandidat Trial of Labor After Cesarean (TOLAC/VBAC) dan harus menjalani SC elektif pada 36–37 minggu?',
    o: [
      'Karena luka insisi transversal paling sering pecah 90%',
      'Karena posisi bayi dipastikan akan selalu letak sungsang',
      'Karena kontraksi his tak pernah muncul pascamiomektomi',
      'Insisi klasik atau miomektomi luas tinggi risiko ruptur',
      'Karena rahim pasien tidak lagi memiliki leher serviks',
    ],
    c: 3,
    e: 'Hanya riwayat 1 (atau maks 2) kali SC segmen bawah uterus transversal (low transverse) tanpa komplikasi yang aman untuk mencoba TOLAC/VBAC; bekas SC klasik, T-inverted, riwayat ruptur uteri, atau miomektomi luas menembus endometrium wajib SC ulang elektif.',
  },
  // 41
  {
    topic: 'Ketuban Bercampur Mekonium (Meconium-Stained Amniotic Fluid)',
    v: 'Ibu hamil 41 minggu mengalami ketuban pecah dengan cairan berwarna hijau kental bercampur mekonium, namun DJJ tetap normal 138 ×/menit dengan variabilitas baik. Saat bayi lahir beberapa jam kemudian, bayi langsung menangis keras, tonus otot baik, dan napas teratur (bayi bugar). Menurut pedoman resusitasi neonatus NRP/IDAI terbaru, apakah bayi bugar dengan riwayat ketuban mekonium masih perlu dilakukan pengisapan trakea/laringoskopi rutin?',
    o: [
      'Ya, wajib segera intubasi dan isap trakea sebelum bayi boleh bernapas meski bayi sudah menangis kuat',
      'Masukkan bayi ke air dingin',
      'Wajib bilas lambung bayi dengan NaCl',
      'Tunda pemberian oksigen meskipun sianosis berat',
      'Tidak; pengisapan trakea rutin dengan laringoskopi tidak lagi dianjurkan',
    ],
    c: 4,
    e: 'Pedoman NRP/AHA/IDAI terbaru menghapus rekomendasi intubasi + suction trakea rutin pada bayi dari ketuban bercampur mekonium karena menunda ventilasi tanpa mengurangi sindrom aspirasi mekonium; bila bayi tidak bernapas/lemas, langsung lakukan langkah awal dan VTP.',
  },
  // 42
  {
    topic: 'Pematangan Paru Antenatal: Kapan Maksimal Efektif dan Jenis Obatnya?',
    v: 'Seorang ibu hamil usia kehamilan 29 minggu terancam persalinan prematur (kontraksi teratur + pembukaan 2 cm) akan diberikan kortikosteroid antenatal. Regimen pilihan standar beserta jarak waktu setelah suntikan pertama agar efek pematangan surfaktan paru janin optimal adalah?',
    o: [
      'Deksametason 6 mg IM/12 j (4×) atau Betametason',
      'Deksametason bolus tunggal dosis 100 mg IV',
      'Kortikosteroid inhalasi semprot budesonid',
      'Hidrokortison 100 mg IV tiap minggu 3 bulan',
      'Prednison tablet oral 5 mg selama 1 hari saja',
    ],
    c: 0,
    e: 'Berbeda dengan prednison/hidrokortison yang diinaktivasi enzim 11β-HSD2 plasenta, Betametason dan Deksametason bebas menembus plasenta untuk merangsang pneumosit tipe II memproduksi surfaktan pada gestasi 24–34 minggu.',
  },
  // 43
  {
    topic: 'Asam Traneksamat vs Oksitosin Sebelum Persalinan?',
    v: 'Ibu hamil yang baru masuk kala I fase aktif pembukaan 4 cm dengan persalinan normal berisiko perdarahan rendah meminta obat penguat pembekuan dan penguat rahim lebih awal sebelum bayi lahir. Kebijakan pemberian oksitosin IM/IV dosis penuh MAK III dan asam traneksamat adalah?',
    o: [
      'Berikan metilergometrin saat pembukaan serviks 4 cm',
      'Berikan asam traneksamat rutin saat ketuban pecah',
      'Berikan misoprostol 1.000 µg sebelum janin lahir',
      'Oksitosin setelah bayi lahir; TXA hanya bila PPH',
      'Berikan oksitosin bolus 10 IU IV sebelum bayi lahir',
    ],
    c: 3,
    e: 'Oksitosin bolus 10 IU IM sebelum bayi lahir sangat berbahaya memicu kontraksi tetanik, asfiksia janin, dan ruptur uteri! Asam traneksamat 1 g IV menurunkan kematian akibat perdarahan bila diberikan dalam 3 jam pertama terjadinya PPH.',
  },
  // 44
  {
    topic: 'Pecah Ketuban Spontan dengan Bagian Kecil Janin / Presentasi Ganda (Compound Presentation)',
    v: 'Saat pemeriksaan VT pada ibu inpartu pembukaan 8 cm dengan kepala di Hodge III, dokter meraba adanya satu telapak tangan janin teraba menempel di samping kepala janin di jalan lahir (compound presentation) tanpa adanya prolaps tali pusat dan DJJ masih baik 144 ×/menit. Penanganan awalnya adalah?',
    o: [
      'Berikan infus oksitosin dalam dosis sangat tinggi segera',
      'Observasi atau dorong lembut tangan ke atas; SC jika macet',
      'Paksa lakukan tindakan episiotomi radikal ke belakang',
      'Tarik lengan janin ke bawah agar lahir sebelum kepala',
      'Lakukan ekstraksi vakum menjepit tangan dan kepala sekaligus',
    ],
    c: 1,
    e: 'Compound presentation (tersering kepala + tangan/lengan, lebih umum pada prematur/polihidramnion) umumnya dapat lahir pervaginam jika kepala terus turun atau tangan didorong lembut naik, selama tidak disertai prolaps tali pusat.',
  },
  // 45
  {
    topic: 'Asuhan Kala II: Pencegahan Cedera Perineum & Teknik Ritgen',
    v: 'Saat kepala janin mulai tampak membuka vulva berdiameter 5–6 cm (crowning) di akhir kala II persalinan, teknik asuhan persalinan normal untuk melindungi perineum dari robekan luas sekaligus mengendalikan lahirnya kepala secara perlahan tanpa terburu-buru adalah?',
    o: [
      'Memasang forsep secara rutin pada setiap crowning normal',
      'Suruh ibu meneran sekuat mungkin terus saat kepala keluar',
      'Melakukan pemotongan sfingter ani lebih dulu sebelum lahir',
      'Tahan perineum dengan kasa & cegah defleksi cepat',
      'Menekan perut bagian atas ibu sekuat tenaga ke bawah',
    ],
    c: 3,
    e: 'Kompres hangat perineum, penyangga perineum terkendali (hands-on/Ritgen), pengendalian kecepatan lahirnya kepala di sela kontraksi, dan komunikasi agar ibu tidak meneran terlalu meledak saat crowning membantu mencegah robekan sfingter ani.',
  },
  // 46
  {
    topic: 'Diagnosis Banding Kontraksi Asli (True Labor) vs Kontraksi Palsu (Braxton Hicks / False Labor)',
    v: 'Ibu hamil G1P0A0 usia kehamilan 37 minggu datang pukul 23.00 dengan keluhan perut kencang-kencang terasa tidak nyaman sejak sore hari. Kontraksi muncul setiap 15–25 menit dengan durasi singkat hanya 15–20 detik, intensitas tidak bertambah kuat, mereda setelah ia minum air hangat dan beristirahat berbaring miring, dan pada pemeriksaan VT serviks masih tebal kaku posterior dengan pembukaan 0 cm tanpa lendir darah. Diagnosis dan tindakan yang tepat adalah?',
    o: [
      'His palsu; tenangkan ibu, edukasi & pulangkan',
      'Partus macet; lakukan seksio sesarea cito',
      'Kala I fase aktif; lakukan amniotomi dan oksitosin',
      'Inersia uteri sekunder akibat kelelahan ibu',
      'Solusio plasenta akut dengan perdarahan',
    ],
    c: 0,
    e: 'Ciri his palsu (Braxton Hicks): interval ireguler, tidak bertambah frekuensi/intensitasnya, nyeri umumnya di perut depan bukan menjalar dari pinggang, mereda dengan istirahat/hidrasi/analgesia ringan, dan TIDAK menimbulkan pendataran serta pembukaan serviks.',
  },
  // 47
  {
    topic: 'Distosia Karena Kelainan Jalan Lahir (Bandl Ring / Lingkaran Retraksi Patologis)',
    v: 'Seorang ibu multipara mengalami partus macet terlantar akibat letak lintang selama 14 jam dengan his yang sangat kuat terus-menerus. Pada inspeksi abdomen tampak lekukan melintang nyata di antara umbilikus dan simfisis pubis yang naik ke atas menyerupai angka 8, disertai segmen bawah rahim sangat tegang nyeri tekan, takikardia ibu, dan gawat janin. Tanda klinis ancaman ruptur uteri ini dikenal sebagai?',
    o: [
      'Lingkaran Bandl patologis',
      'Tanda Chadwick',
      'Lingkaran Schultze',
      'Tanda Piskacek',
      'Tanda Hegar',
    ],
    c: 0,
    e: 'Lingkaran retraksi patologis Bandl menandakan peregangan ekstrem dan penipisan segmen bawah uterus akibat obstruksi persalinan mekanis — tanda bahaya ruptur uteri imminens yang menuntut penghentian uterotonika segera dan Seksio Sesarea cito.',
  },
  // 48
  {
    topic: 'Neuroproteksi Janin dengan MgSO₄ pada Persalinan Sangat Prematur',
    v: 'Ibu hamil usia kehamilan 28 minggu mengalami pembukaan serviks 5 cm dan diprediksi pasti melahirkan prematur dalam 6–12 jam ke depan (tidak lagi dapat ditahan tokolitik). Selain kortikosteroid pematangan paru, pemberian Magnesium Sulfat (MgSO₄) IV sebelum persalinan pada gestasi < 32 minggu bertujuan utama untuk?',
    o: [
      'Mematangkan surfaktan paru secara langsung',
      'Mencegah ikterus neonatorum',
      'Mengobati anemia ibu',
      'Mempercepat pembukaan serviks dari 5 cm ke 10 cm',
      'Neuroproteksi sistem saraf pusat janin',
    ],
    c: 4,
    e: 'Berdasarkan panduan WHO dan ACOG, pemberian MgSO₄ IV sebelum kelahiran prematur pada usia kehamilan < 32 minggu terbukti secara signifikan menurunkan kejadian Cerebral Palsy pada neonatus prematur.',
  },
  // 49
  {
    topic: 'Persalinan Sungsang Spontan: Manuver Bracht, Klasik/Deventer, dan Mauriceau',
    v: 'Pada pertolongan persalinan pervaginam letak sungsang murni di ruang bersalin, bokong dan kaki janin baru saja lahir hingga batas pusar dan skapula terlihat, tetapi kedua lengan janin terangkat menjungkit di samping kepala dan kepala janin masih tertahan di panggul (aftercoming head). Manuver berturut-turut untuk melahirkan lengan menjungkit lalu melahirkan kepala adalah?',
    o: [
      'Manuver Heimlich lalu manuver Ritgen',
      'Manuver McRoberts lalu Penekanan Suprapubik',
      'Tarik lurus langsung tali pusat sekuat tenaga',
      'Manuver Lovset/Klasik, lalu Mauriceau-Smellie-Veit',
      'Tindakan ekstraksi vakum langsung pada bokong',
    ],
    c: 3,
    e: 'Pada pertolongan sungsang parsial (manual aid): Bracht membiarkan bokong-badan-kepala lahir mengikuti sumbu panggul; bila bahu/lengan tersangkut atau menjungkit (nuchal arm) dipakai manuver Lovset/Klasik/Muller; untuk melahirkan aftercoming head dipakai Manuver Mauriceau (atau forsep Piper).',
  },
  // 50
  {
    topic: 'Distosia Bahu Lini Kedua: Manuver Woods Corkscrew, Jacquemier/Barnum & Zavanelli',
    v: 'Seorang bayi makrosomia lahir kepala namun terjadi distosia bahu ("turtle sign"). Dokter telah melakukan manuver McRoberts (hiperfleksi paha ibu ke dada) dan penekanan suprapubik (Massanti) dengan benar tetapi bahu depan tetap belum terlepas. Langkah lanjutan internal lini kedua yang paling efektif di jalan lahir adalah?',
    o: [
      'Memasang alat ekstraksi vakum di bagian dagu bayi',
      'Langsung memberikan oksitosin bolus 20 IU intravena',
      'Menarik leher dan kepala bayi ke bawah sekuat mungkin',
      'Membiarkan ibu menunggu 2 jam lagi tanpa tindakan',
      'Rotasi internal bahu atau lahirkan lengan posterior',
    ],
    c: 4,
    e: 'Pada distosia bahu setelah McRoberts + penekanan suprapubik gagal, lakukan manuver rotasi internal (Rubin II / Woods corkscrew) atau melahirkan lengan belakang (delivery of posterior arm) atau manuver Gaskin. Jangan pernah menarik kepala keras atau menekan fundus (meningkatkan risiko cedera pleksus brakialis/Erb dan ruptur uteri).',
  },
];

export const OBSGYN1_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn1-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
