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
    topic: 'Status Epileptikus Konvulsif: Lini Pertama',
    v: 'Laki-laki 29 tahun dibawa ke IGD dalam keadaan kejang kelojotan seluruh tubuh terus-menerus sejak 15 menit lalu tanpa sempat sadar di antara kejang (Status Epileptikus). Setelah mengamankan jalan napas, memberi oksigen, dan mengecek glukosa darah kapiler (GDS 110 mg/dL), obat lini pertama yang harus segera diberikan dalam 5 menit pertama adalah?',
    o: [
      'Fenitoin oral lewat mulut saat masih kejang',
      'Sirup asam valproat diberikan per oral',
      'Benzodiazepin parenteral (Diazepam IV)',
      'Injeksi kortikosteroid deksametason IV',
      'Infus manitol 20% tunggal tanpa OAE',
    ],
    c: 2,
    e: 'Tatalaksana Status Epileptikus fase awal (menit 5–20): amankan ABC + cek GDS (beri tiamin + glukosa bila hipoglikemia), dan berikan Benzodiazepin cepat (Lorazepam IV, Diazepam IV/rektal, atau Midazolam IM); dosis boleh diulang 1 kali setelah 5 menit jika kejang menetap.',
  },
  // 2
  {
    topic: 'Status Epileptikus: Lini Kedua (Pasca Benzodiazepin)',
    v: 'Seorang pasien status epileptikus tetap mengalami kejang tonik-klonik setelah mendapat dua dosis penuh Diazepam IV. Obat antiepilepsi lini kedua (fase terapi mendesak, menit ke-20–40) dengan efektivitas setara yang harus segera diberikan melalui infus IV dosis muatan (loading dose) adalah?',
    o: [
      'Diazepam dosis ke-5 dan ke-6 terus-menerus',
      'Fenitoin/Valproat/Levetirasetam IV',
      'Injeksi antipiretik parasetamol intravena',
      'Pemberian karbamazepin supositoria rektal',
      'Injeksi antipsikotik haloperidol IM',
    ],
    c: 1,
    e: 'Uji klinis ESETT membuktikan Fenitoin/Fosfenitoin IV, Asam Valproat IV, dan Levetirasetam IV memiliki efektivitas ~50% dan keamanan setara sebagai terapi lini kedua status epileptikus yang gagal membaik dengan benzodiazepin (bila masih kejang > 40 menit = status epileptikus refrakter, butuh anestesi IV seperti Midazolam/Propofol/Tiopental & intubasi ICU).',
  },
  // 3
  {
    topic: 'Kejang Absans (Petit Mal) pada Anak',
    v: 'Anak perempuan 7 tahun dikeluhkan guru sering tampak melamun tiba-tiba selama 10 detik saat pelajaran, matanya berkedip-kedip halus, tidak menjawab panggilan, lalu langsung melanjutkan menulis seolah tidak terjadi apa-apa tanpa rasa bingung setelahnya (post-iktal negatif). Episode ini terjadi puluhan kali sehari dan dapat dipicu dengan meminta anak meniup kincir angin (hiperventilasi 3 menit). Gambaran EEG dan obat pilihan pertamanya adalah?',
    o: [
      'Paku-ombak 3 Hz; Etosuksimid',
      'Paku-ombak lambat 1,5 Hz; Fenitoin',
      'Gelombang datar; Diazepam seumur hidup',
      'Gelombang delta fokal; Karbamazepin',
      'Pola hipsaritmia; Fenobarbital oral',
    ],
    c: 0,
    e: 'Kejang absans tipikal muncul usia 4–10 tahun, sangat singkat (5–15 detik), tanpa fase post-iktal, diprovokasi hiperventilasi, EEG 3 Hz spike-and-wave, dan diterapi Etosuksimid atau Asam Valproat (JANGAN gunakan karbamazepin/fenitoin/okskarbazepin karena memperparah kejang absans!).',
  },
  // 4
  {
    topic: 'Epilepsi Mioklonik Juvenil (JME)',
    v: 'Remaja perempuan 16 tahun datang setelah mengalami kejang tonik-klonik umum pertama kali pagi tadi setelah begadang belajar. Ketika ditanya lebih lanjut, sejak 1 tahun terakhir ia sering mengalami kedutan/sentakan tiba-tiba singkat pada kedua lengan setiap pagi setelah bangun tidur hingga cangkir sarapannya sering terjatuh (myoclonic jerks). Obat antiepilepsi pilihan utama (pada pria/non-hamil) dan obat yang harus dihindari adalah?',
    o: [
      'Kortikosteroid prednison dosis tinggi jangka panjang',
      'Etosuksimid tunggal karena hanya efektif pada absans',
      'Asam valproat (alternatif wanita: levetirasetam)',
      'Metronidazol oral selama 14 hari berturut-turut',
      'Karbamazepin oral dosis tinggi sebagai lini pertama',
    ],
    c: 2,
    e: 'Juvenile Myoclonic Epilepsy (JME) muncul pada usia pubertas dengan trias sentakan mioklonik pagi hari, kejang tonik-klonik umum (tercetus kurang tidur/alkohol/cahaya), dan kadang absans. Asam valproat adalah yang paling efektif, namun pada wanita usia subur diutamakan Levetirasetam/Lamotrigin.',
  },
  // 5
  {
    topic: 'Spasme Infantil (Sindrom West)',
    v: 'Bayi usia 6 bulan dibawa karena sering mengalami serangan gerakan mendadak membungkukkan badan disertai kedua lengan terentang ke depan seperti memeluk ("salam/jackknife spasms") berkelompok saat bangun tidur sejak 3 minggu terakhir, disertai hilangnya kemampuan tersenyum dan menopang kepala (regresi perkembangan). EEG menunjukkan pola kacau bervoltase sangat tinggi yang disebut Hipsaritmia. Diagnosis dan terapi lini pertamanya adalah?',
    o: [
      'Kejang demam sederhana; parasetamol',
      'Sindrom West; ACTH atau Vigabatrin',
      'Meningitis bakterial; seftriakson saja',
      'Kejang absans tipikal; etosuksimid',
      'Refluks gastroesofageal; domperidon',
    ],
    c: 1,
    e: 'Trias Sindrom West: spasme infantil (salam/ekstensor/fleksor klaster), regresi perkembangan psikomotor, dan pola EEG hipsaritmia; terapi lini pertama paling efektif adalah ACTH/steroid dosis tinggi atau Vigabatrin (terutama jika disertai makula hipopigmentasi ash-leaf dari Tuberous Sclerosis).',
  },
  // 6
  {
    topic: 'Kejang Demam Sederhana vs Kompleks pada Anak',
    v: 'Anak laki-laki 2 tahun dibawa karena mengalami kejang kelojotan seluruh tubuh selama 4 menit saat demam 39,2°C akibat radang tenggorokan. Setelah kejang anak langsung menangis dan sadar penuh. Ini merupakan kejang pertama dalam 24 jam ini dan tanpa defisit neurologis fokal. Klasifikasi kejang demam dan terapi rumatan jangka panjangnya adalah?',
    o: [
      'Epilepsi lobus temporalis; karbamazepin selamanya',
      'Status epileptikus; indikasi intubasi di ICU',
      'Meningitis bakterial pasti tanpa tanda meningeal',
      'Kejang demam sederhana; tanpa OAE rumatan',
      'Kejang demam kompleks; wajib asam valproat 3 thn',
    ],
    c: 3,
    e: 'Kejang demam sederhana (< 15 menit, generalisata, 1× dalam 24 jam) memiliki prognosis neurologis sangat baik tanpa memengaruhi kecerdasan; tidak memerlukan OAE harian (cukup obati demam/infeksi dan edukasi diazepam rektal bila kejang > 5 menit).',
  },
  // 7
  {
    topic: 'Indikasi Pungsi Lumbal pada Kejang Demam Anak',
    v: 'Bayi usia 8 bulan dibawa setelah mengalami kejang disertai demam 39°C. Pada pemeriksaan anak tampak letargis, ubun-ubun besar membonjol, dan belum mendapat imunisasi Hib serta Pneumokokus (atau sudah sempat diberi antibiotik parsial sebelumnya). Menurut pedoman IDAI/AAP, keputusan mengenai Pungsi Lumbal pada bayi < 12 bulan dengan kejang dan demam adalah?',
    o: [
      'Dilarang keras melakukan pungsi lumbal pada semua anak < 5 tahun',
      'Pemberian parasetamol menggantikan pungsi lumbal',
      'Selalu langsung operasi kraniotomi',
      'Sangat DIANJURKAN mempertimbangkan pungsi lumbal',
      'Cukup cek foto polos abdomen',
    ],
    c: 3,
    e: 'Pada bayi < 12 bulan tanda kaku kuduk/Kernig/Brudzinski sering tidak muncul pada meningitis dini; oleh sebab itu pungsi lumbal sangat dianjurkan bila usia < 12 bulan dengan status imunisasi Hib/PCV tidak lengkap atau sudah terpapar antibiotik sebelumnya, dan mutlak bila ada gejala/tanda meningeal atau kejang demam kompleks disertai penurunan kesadaran.',
  },
  // 8
  {
    topic: 'Epilepsi Fokal dengan Kesadaran Terganggu (Lobus Temporalis)',
    v: 'Perempuan 26 tahun dengan riwayat kejang demam berkepanjangan saat balita sering mengalami sensasi aneh naik dari ulu hati ke dada disertai bau karet terbakar atau perasaan deja vu selama beberapa detik, kemudian ia tampak menatap kosong sambil mengecap-ngecapkan bibir dan meremas-remas pakaiannya (automatisme) selama 1 menit, diikuti kebingungan beberapa menit pasca kejadian. Lokasi fokus epileptogenik dan terapi pilihannya adalah?',
    o: [
      'Sinkop vasovagal; tidak perlu obat',
      'Gangguan serangan panik; alprazolam',
      'Sindrom West infantil; hormon ACTH',
      'Kejang absans; terapi etosuksimid',
      'Kejang fokal; Karbamazepin oral',
    ],
    c: 4,
    e: 'Aura epigastrik naik/olfaktori/deja vu diikuti gangguan kesadaran + automatisme oral/manual dan kebingungan pasca-iktal khas untuk epilepsi lobus temporalis (sering akibat sklerosis hipokampus mesial); lini pertama epilepsi fokal meliputi Lamotrigin, Levetirasetam, Karbamazepin, dan Okskarbazepin.',
  },
  // 9
  {
    topic: 'Pemilihan Obat Antiepilepsi pada Ibu Hamil / Wanita Usia Subur',
    v: 'Perempuan 25 tahun penyandang epilepsi yang berencana menikah dan hamil dalam waktu dekat saat ini menggunakan Asam Valproat karena sebelumnya mengalami kejang umum. Mengapa dokter saraf harus berdiskusi mengganti Asam Valproat ke Lamotrigin atau Levetirasetam sebelum kehamilan (serta memberi Asam Folat dosis cukup) jika masih terkendali?',
    o: [
      'Lamotrigin menyebabkan gagal ginjal pada janin',
      'Valproat sangat teratogenik; pilih Lamotrigin',
      'Ibu hamil dilarang minum OAE meski status epileptikus',
      'Asam valproat selalu memicu makrosomia berat',
      'Asam valproat tidak pernah bekerja pada wanita',
    ],
    c: 1,
    e: 'Valproat merupakan OAE paling teratogenik (terutama pada trimester 1 dan dosis tinggi) sehingga sebisa mungkin dihindari pada wanita usia subur dan diganti ke monoterapi aman kehamilan seperti Lamotrigin atau Levetirasetam jauh sebelum konsepsi, plus suplementasi asam folat.',
  },
  // 10
  {
    topic: 'Efek Samping Spesifik Obat Antiepilepsi (SJS & HLA-B*1502)',
    v: 'Laki-laki 30 tahun keturunan Asia Tenggara baru 12 hari memulai terapi Karbamazepin (atau Fenitoin/Lamotrigin) untuk epilepsi fokal/neuralgia trigeminal. Ia datang dengan demam, nyeri menelan, mata merah bernanah, serta ruam kulit melepuh keunguan yang mengelupas luas di badan dan mukosa bibir berkrusta (tanda Nikolsky positif). Reaksi hipersensitivitas berat terkait alel genetik HLA-B*1502 ini adalah?',
    o: [
      'Hiperplasia gingiva derajat ringan',
      'Urtikaria dingin; teruskan karbamazepin',
      'SSJ/TEN; hentikan pemicu permanen',
      'Sindrom Cushing akibat obat',
      'Kerontokan rambut alopesia sementara',
    ],
    c: 2,
    e: 'Karbamazepin (sangat terkait alel HLA-B*1502 pada populasi Asia Tenggara/Tionghoa), fenitoin, dan lamotrigin berisiko memicu SSJ/TEN; setiap kemunculan ruam mukokutan + demam menuntut penghentian permanen obat segera.',
  },
  // 11
  {
    topic: 'Efek Samping Klasik Fenitoin Jangka Panjang',
    v: 'Seorang pasien laki-laki 32 tahun yang mengonsumsi Fenitoin secara rutin selama 4 tahun datang dengan keluhan gusi membesar menutupi sebagian gigi namun tidak nyeri (hiperplasia gingiva), rambut tumbuh lebih lebat di wajah (hirsutisme), wajah tampak agak kasar, dan sedikit ataksia/nistagmus saat kadar darah terlalu tinggi. Selain menjaga kebersihan mulut, langkah jangka panjang bila efek kosmetik mengganggu adalah?',
    o: [
      'Ganti bertahap OAE baru & rawat gigi',
      'Lakukan pencabutan semua gigi segera',
      'Stop fenitoin mendadak hari ini tanpa ganti',
      'Berikan kortikosteroid dosis tinggi IV',
      'Tambahkan dosis fenitoin dua kali lipat',
    ],
    c: 0,
    e: 'Fenitoin memiliki farmakokinetika non-linear (zero-order pada dosis tinggi sehingga sedikit kenaikan dosis memicu toksisitas serebelar ataksia/nistagmus) dan efek kronis khas: hiperplasia gingiva, hirsutisme, osteomalasia, serta neuropati.',
  },
  // 12
  {
    topic: 'Kapan Memulai Terapi OAE Setelah Kejang Pertama (Unprovoked Seizure)?',
    v: 'Laki-laki 28 tahun mengalami kejang tonik-klonik umum pertama kali tanpa demam, tanpa trauma kepala, tanpa alkohol, dan tanpa kelainan elektrolit (kejang tanpa provokasi pertama). Hasil pemeriksaan EEG NORMAL dan MRI otak NORMAL, dan ia bukan pengendara profesi. Kebijakan memulai obat antiepilepsi (OAE) jangka panjang yang tepat adalah?',
    o: [
      'Wajib langsung minum 2 jenis OAE seumur hidup',
      'Langsung beri diazepam tablet 3×1 selama 5 tahun',
      'Berikan terapi kortikosteroid prednison oral',
      'Observasi kejang tunggal pertama bila EEG normal',
      'Tindakan operasi reseksi lobus temporalis dini',
    ],
    c: 3,
    e: 'Menurut definisi ILAE, epilepsi ditegakkan jika ≥ 2 kejang tanpa provokasi berjarak > 24 jam, atau 1 kejang tanpa provokasi dengan probabilitas kekambuhan ≥ 60% (mis. ada lesi struktural MRI seperti stroke/tumor lama atau gelombang epileptiform jelas pada EEG).',
  },
  // 13
  {
    topic: 'Kejang Akut Terprovokasi (Symptomatic Acute Seizure)',
    v: 'Laki-laki 52 tahun peminum alkohol berat yang baru berhenti minum alkohol mendadak 36 jam lalu datang ke IGD dengan dua kali kejang tonik-klonik umum singkat dalam 4 jam (alcohol withdrawal seizures). Kadar Na⁺ 136, Mg²⁺ 1,2 mg/dL, GDS 98 mg/dL, CT kepala normal tanpa lesi. Terapi paling tepat untuk menghentikan dan mencegah berulangnya kejang putus alkohol ini adalah?',
    o: [
      'Memulai terapi Karbamazepin selama 5 tahun',
      'Memberikan Fenitoin rumatan seumur hidup',
      'Memberikan antipsikotik Haloperidol dosis tinggi',
      'Melakukan operasi kraniotomi eksplorasi',
      'Benzodiazepin, tiamin IV; tanpa OAE rutin',
    ],
    c: 4,
    e: 'Kejang putus alkohol (terjadi 6–48 jam setelah berhenti minum) adalah kejang terprovokasi akut akibat hiperaktivitas glutamat/penurunan tonus GABA; benzodiazepin IV adalah terapi pilihan utama sekaligus pencegahan delirium tremens, sedangkan fenitoin tidak efektif dan OAE jangka panjang tidak diperlukan.',
  },
  // 14
  {
    topic: 'Sinkop Vasovagal vs Kejang Epilepsi',
    v: 'Mahasiswi 20 tahun tiba-tiba jatuh pingsan saat upacara bendera di lapangan panas setelah sebelumnya merasa mual, pandangan gelap berkunang-kunang (pre-sinkop), dan berkeringat dingin. Saksi melihat kakinya sempat bergetar sebentar selama 5 detik saat terbaring di lantai, namun ia langsung sadar penuh dalam 15 detik begitu dibaringkan, tahu di mana ia berada, dan tanpa lidah tergigit atau kebingungan lama. Diagnosis paling sesuai adalah?',
    o: [
      'Status epileptikus',
      'Kejang lobus temporalis',
      'Sinkop vasovagal',
      'Stroke batang otak',
      'Meningitis',
    ],
    c: 2,
    e: 'Sinkop khas didahului prodromal (pusing, berkeringat, mual, pandangan gelap) pada posisi berdiri/panas dan pulih kesadaran cepat (< 1 menit) tanpa kebingungan post-iktal berkepanjangan; sentakan mioklonik singkat (< 10 detik) saat pingsan sering keliru dikira epilepsi ("convulsive syncope").',
  },
  // 15
  {
    topic: 'Syarat Penghentian Obat Antiepilepsi (Tapering Off)',
    v: 'Laki-laki 26 tahun penyandang epilepsi telah rutin minum Levetirasetam dan TIDAK pernah kejang lagi sama sekali selama 3 tahun berturut-turut, dengan hasil EEG terbaru normal dan pekerjaan stabil. Bila pasien dan dokter sepakat mencoba menghentikan obat antiepilepsi, cara yang paling aman adalah?',
    o: [
      'Tetap minum dosis ganda 6 bulan lalu stop total',
      'Tapering bertahap lambat + edukasi keamanan',
      'Berhenti mendadak total pada hari ini juga',
      'Hanya minum obat saat malam bulan purnama',
      'Ganti dulu ke diazepam lalu hentikan mendadak',
    ],
    c: 1,
    e: 'Setelah bebas kejang ≥ 2–3 tahun tanpa faktor risiko tinggi rekurensi (seperti JME atau lesi struktural), penghentian OAE harus selalu dilakukan melalui penurunan dosis bertahap (tapering off) untuk menghindari status epileptikus akibat putus obat mendadak.',
  },
  // 16
  {
    topic: 'Penurunan Kesadaran: Koma Metabolik vs Struktural',
    v: 'Seorang pasien lansia dibawa dalam kondisi somnolen hingga sopor tanpa riwayat trauma. Saat pemeriksaan saraf didapatkan kedua pupil masih simetris kecil-sedang (2,5 mm) dan BEREAKSI baik terhadap cahaya, gerakan bola mata refleks okulosefalik masih utuh, serta tidak ada lateralisasi motorik (kedua sisi bergerak simetris terhadap rangsang nyeri), sementara ditemukan asterixis dan napas Kussmaul. Pola penurunan kesadaran ini paling mengarah pada?',
    o: [
      'Mati batang otak',
      'Infark MCA kanan luas',
      'Perdarahan pons masif',
      'Ensefalopati metabolik/toksik difus',
      'Herniasi unkus akibat hematoma epidural kanan',
    ],
    c: 3,
    e: 'Ensefalopati metabolik-toksik memengaruhi kedua hemisfer secara difus sambil umumnya mempertahankan refleks pupil terhadap cahaya ("pupillary light reflex preserved") dan tanpa defisit fokal asimetris (kecuali hipoglikemia/hiperglikemia nonketotik sesekali).',
  },
  // 17
  {
    topic: 'Evaluasi Skala Koma Glasgow (GCS)',
    v: 'Korban kecelakaan lalu lintas datang dengan kondisi: mata baru terbuka saat diberikan rangsangan nyeri di kuku/sternum (E2), pasien hanya mengeluarkan suara mengerang tanpa membentuk kata yang jelas (V2), dan saat dirangsang nyeri lengan pasien menekuk ke arah dada dengan posisi dekortikasi abnormal (M3). Total skor GCS pasien adalah?',
    o: [
      'GCS 12 (E3V4M5)',
      'GCS 9 (E2V2M5)',
      'GCS 7 (E2 V2 M3)',
      'GCS 5 (E1V1M3)',
      'GCS 10 (E3V3M4)',
    ],
    c: 2,
    e: 'Komponen GCS: Eye (1=tidak buka, 2=nyeri, 3=suara, 4=spontan), Verbal (1=tidak ada, 2=mengerang/suara tak jelas, 3=kata tak nyambung, 4=bingung/disorientasi, 5=orientasi baik), Motor (1=tidak ada, 2=ekstensi deserebrasi, 3=fleksi abnormal dekortikasi, 4=menarik/menghindar nyeri, 5=melokalisir nyeri, 6=ikut perintah). GCS ≤ 8 berarti koma dan wajib intubasi.',
  },
  // 18
  {
    topic: 'Postur Dekortikasi vs Deserebrasi',
    v: 'Seorang pasien cedera otak berat saat dirangsang nyeri memperlihatkan kedua lengan ekstensi kaku, adduksi, dan pronasi dengan pergelangan tangan tertekuk ke luar serta kedua tungkai ekstensi kaku (postur deserebrasi / M2). Dibandingkan postur dekortikasi (fleksi lengan atas terhadap dada = lesi di atas nukleus ruber/hemisfer), postur deserebrasi menunjukkan kerusakan yang lebih dalam, yaitu di?',
    o: [
      'Medula spinalis segmen lumbal L4',
      'Korteks serebri superfisial ringan',
      'Saraf tepi perifer radialis',
      'Batang otak bagian bawah (pons)',
      'Serabut otot biceps brakialis murni',
    ],
    c: 3,
    e: 'Postur dekortikasi (fleksi siku, lesi di atas nukleus ruber) prognosisnya relatif lebih baik dibanding postur deserebrasi (ekstensi kaku seluruh ekstremitas akibat lesi di bawah nukleus ruber / batang otak tengah-bawah).',
  },
  // 19
  {
    topic: 'Pemeriksaan Batang Otak: Doll Eyes vs Tes Kalori',
    v: 'Dokter memeriksa fungsi batang otak pasien koma tanpa kecurigaan fraktur servikal dengan memutar kepala pasien cepat ke kiri dan kanan (refleks okulosefalik / Doll’s eye phenomenon). Jika batang otak masih UTUH (positif normal pada pasien koma), bagaimana gerakan kedua bola mata pasien saat kepala diputar ke KANAN?',
    o: [
      'Kedua bola mata ikut menoleh kaku ke kanan mengikuti arah gerakan tulang tengkorak seperti mata boneka rusak',
      'Pupil langsung melebar maksimal 9 mm',
      'Satu mata ke atas satu ke bawah',
      'Kedua bola mata berdeviasi berlawanan arah melihat ke kiri',
      'Kedua kelopak mata menutup rapat',
    ],
    c: 3,
    e: 'Pada pasien koma dengan batang otak utuh (PPRF/N. VI/MLF/N. III intak), memutar kepala ke kanan memicu gerak kompensasi bola mata ke kiri (doll eyes positif/utuh). Jika bola mata terpaku diam mengikuti tengkorak ("absent oculocephalic reflex"), menandakan lesi berat batang otak (ingat: JANGAN uji okulosefalik sebelum fraktur servikal disingkirkan; gunakan tes kalori air dingin!).',
  },
  // 20
  {
    topic: 'Kriteria Penentuan Mati Batang Otak (Brain Death)',
    v: 'Pasien trauma kepala masif dengan penyebab koma ireversibel telah dikonfirmasi secara pencitraan. Sebelum melakukan pemeriksaan klinis penentuan mati batang otak (tidak ada respons motorik serebral terhadap nyeri, hilangnya seluruh refleks batang otak termasuk pupil, kornea, okulosefalik/okulo-vestibular, muntah/batuk, serta uji apnea positif), prasyarat mutlak yang HARUS disingkirkan terlebih dahulu adalah?',
    o: [
      'Hipotermia, sedatif, dan syok berat',
      'Kadar leukosit darah 12.000/µL',
      'Kadar albumin serum 3,2 g/dL',
      'Tekanan darah hipertensi derajat ringan',
      'Usia pasien sudah di atas 40 tahun',
    ],
    c: 0,
    e: 'Hipotermia, intoksikasi sedatif/opioid/blok neuromuskular, syok tak terkoreksi, dan koma metabolik berat dapat menyerupai hilangnya refleks batang otak secara reversibel sehingga wajib disingkirkan/dikoreksi sebelum menilai mati batang otak dan melakukan tes apnea.',
  },
  // 21
  {
    topic: 'Psychogenic Non-Epileptic Seizures (PNES)',
    v: 'Perempuan 23 tahun dengan riwayat stres psikologis berat sering dibawa ke IGD karena "kejang" berlangsung 25 menit berupa gerakan menggoyangkan kepala ke kiri-kanan ("side-to-side head shaking"), pinggul terangkat-turun (pelvic thrusting), dan keempat anggota gerak meronta asimetris. Saat kejang mata tertutup rapat dan melawan saat dokter mencoba membuka kelopak matanya; tidak ada sianosis dan pasien cepat sadar setelah diajak bicara. Diagnosis paling mungkin dan pemeriksaan konfirmasinya adalah?',
    o: [
      'Kejang absans atipikal; etosuksimid',
      'Tetanus generalisata; beri antitoksin',
      'Krisis miastenia gravis berat',
      'Status epileptikus refrakter; intubasi',
      'PNES; konfirmasi dengan Video-EEG',
    ],
    c: 4,
    e: 'Ciri klinis PNES meliputi durasi lama berfluktuasi, mata tertutup rapat melawan pemeriksa, gerakan kepala sisi-ke-sisi, dorongan panggul asimetris, menangis saat/pasca kejang, dan tidak adanya pelepasan listrik epileptiform pada Video-EEG. Hindari pemberian OAE dosis toksik atau intubasi yang tidak perlu.',
  },
  // 22
  {
    topic: 'Kejang Eklampsia pada Ibu Hamil',
    v: 'Ibu hamil usia kehamilan 34 minggu datang ke IGD dengan TD 180/115 mmHg, edema tungkai, proteinuria +3, dan mendadak mengalami kejang tonik-klonik umum di ruang bersalin. Obat pilihan utama lini pertama untuk menghentikan dan mencegah kejang ulang pada eklampsia adalah?',
    o: [
      'MgSO₄ IV + stabilisasi & terminasi',
      'Karbamazepin oral dosis terbagi',
      'Infus cairan manitol IV tunggal',
      'Fenitoin IV sebagai lini pertama',
      'Diazepam IV tunggal tanpa MgSO₄',
    ],
    c: 0,
    e: 'Sesuai uji klinis Eclampsia Trial dan pedoman POGI/WHO, MgSO₄ adalah obat anti-kejang paling superior pada preeklampsia berat dan eklampsia dibandingkan diazepam maupun fenitoin, sekaligus menurunkan mortalitas ibu dan janin.',
  },
  // 23
  {
    topic: 'Sindrom Paska-Kejang (Todd Paralysis)',
    v: 'Laki-laki 48 tahun dengan riwayat tumor jinak korteks motorik kiri mengalami kejang fokal pada lengan dan tungkai kanannya selama 5 menit. Begitu kejang berhenti dan ia sadar kembali, dokter menemukan lengan dan tungkai kanannya tampak lumpuh lemas (hemiparesis kanan), padahal 1 jam sebelumnya kekuatannya normal. Namun dalam 6 jam berikutnya kekuatan sisi kanannya berangsur pulih sempurna. Kelemahan fokal sementara pasca kejang ini disebut?',
    o: [
      'Stroke iskemik permanen',
      'Paralisis Todd',
      'Poliomielitis',
      'Paralisis periodik hipokalemik',
      'Sindrom Wallenberg',
    ],
    c: 1,
    e: 'Paralisis Todd adalah kelemahan motorik sementara (berlangsung beberapa menit hingga maksimal 24–48 jam) pada sisi tubuh yang baru mengalami kejang fokal atau umum akibat kelelahan/inhibisi aktif neuron kortikal pasca kejang, sering meniru stroke akut.',
  },
  // 24
  {
    topic: 'Kejang pada Tumor Otak / Metastasis Serebri',
    v: 'Laki-laki 58 tahun perokok berat dengan riwayat kanker paru mengalami kejang fokal pertama kali di tangan kiri. MRI otak dengan kontras menunjukkan dua massa intra-aksial di batas kortiko-subkortikal lobus frontalis kanan dengan penyangatan cincin (ring-enhancing) dan edema vasogenik perifokal yang sangat luas. Selain memulai Levetirasetam sebagai anti-kejang (minim interaksi kemoterapi), obat untuk mengurangi cepat edema vasogenik otak akibat tumor adalah?',
    o: [
      'Warfarin',
      'Aspirin dosis tinggi',
      'Kortikosteroid',
      'Vitamin B12',
      'Manitol sebagai terapi rumatan oral 1 bulan',
    ],
    c: 2,
    e: 'Berbeda dengan edema sitotoksik stroke yang tidak berespons terhadap steroid, edema vasogenik di sekitar tumor otak/metastasis merespons sangat dramatis dalam 24–48 jam terhadap Deksametason (menurunkan permeabilitas sawar darah otak).',
  },
  // 25
  {
    topic: 'Sinkop Kardiogenik (Bahaya Mengancam Nyawa)',
    v: 'Laki-laki 64 tahun dengan riwayat infark miokard lama tiba-tiba pingsan mendadak TANPA gejala peringatan (tanpa mual, pucat, atau pusing terlebih dahulu) saat sedang duduk menonton TV dan langsung pulih dalam 20 detik, namun saat bangun EKG menunjukkan blok AV derajat 3 (atau takikardia ventrikel nonsustained). Kategori sinkop berisiko henti jantung mendadak paling tinggi ini adalah?',
    o: [
      'Sinkop situasional pasca miksi',
      'Sinkop kardiogenik',
      'Sinkop vasovagal jinak',
      'Kejang absans',
      'Hipotensi ortostatik ringan',
    ],
    c: 1,
    e: 'Pingsan mendadak tanpa prodromal ("drop attack"), saat beraktivitas/berbaring, atau disertai riwayat penyakit jantung struktural/EKG abnormal (QT panjang, Brugada, blok AV, VT) merupakan red flag sinkop kardiogenik yang wajib rawat inap dan evaluasi kardiologi segera.',
  },
  // 26
  {
    topic: 'Delirium Akut vs Demensia pada Penurunan Kesadaran Ringan',
    v: 'Perempuan 78 tahun dirawat hari ke-2 karena pneumonia/ISK, tiba-tiba sejak tadi malam menjadi gelisah, bicara kacau berfluktuasi (pagi agak tenang, malam berhalusinasi melihat orang di ruangan), dan tidak mampu memusatkan perhatian (atensi terganggu), padahal 3 hari lalu sebelum sakit ia masih mandiri penuh mengingat cucu dan mengurus rumah. Kondisi gangguan kognitif akut yang reversibel ini adalah?',
    o: [
      'Keadaan koma dalam ireversibel',
      'Delirium akut akibat faktor organik',
      'Status epileptikus konvulsif umum',
      'Demensia Alzheimer awitan mendadak',
      'Skizofrenia paranoid awitan lambat',
    ],
    c: 1,
    e: 'Delirium (gangguan atensi dan kesadaran awitan akut-fluktuatif) berbeda dengan demensia (penurunan kognitif progresif kronis berbulan-tahun dengan kesadaran/atensi awal relatif jernih). Terapi utamanya mengatasi penyebab organik dasar (infeksi, hipoksia, retensi urin, obat antikolinergik) + reorientasi.',
  },
  // 27
  {
    topic: 'Ensefalopati Hipertensif / PRES (Posterior Reversible Encephalopathy Syndrome)',
    v: 'Perempuan 30 tahun dengan lupus nefritis yang mendapat siklosporin/takrolimus atau ibu hamil preeklampsia berat mengalami sakit kepala hebat, kebutaan kortikal mendadak (penglihatan kabur kedua mata dengan refleks pupil normal!), kebingungan, dan kejang dengan TD 210/125 mmHg. MRI otak T2/FLAIR memperlihatkan edema vasogenik simetris di substansia alba lobus PARIETAL dan OKSIPITAL bilateral. Diagnosisnya adalah?',
    o: [
      'Meningitis tuberkulosis kronis',
      'Penyakit degeneratif Parkinson',
      'Infark MCA bilateral masif',
      'Abses piogenik parenkim serebri',
      'Sindrom ensefalopati PRES',
    ],
    c: 4,
    e: 'PRES dipicu lonjakan TD mendadak/eklampsia/imunosupresan (tacrolimus, siklosporin) atau gagal ginjal; khas menimbulkan edema vasogenik simetris parieto-oksipital (kejang, sakit kepala, gangguan visual) yang bersifat reversibel bila TD segera dikendalikan bertahap dan obat pemicu distop.',
  },
  // 28
  {
    topic: 'Pencegahan Kejang pada Ensefalopati Hiponatremia / Hipokalsemia',
    v: 'Pasien dengan kejang fokal/umum yang baru datang di IGD ternyata memiliki kadar Natrium serum 112 mEq/L (hiponatremia berat). Mengapa pemberian OAE standar seperti Fenitoin atau Valproat saja sering gagal menghentikan kejang hiponatremia dan terapi utama yang menghentikannya adalah?',
    o: [
      'Obat antiepilepsi menyumbat pembuluh darah',
      'Harus langsung menjalani kraniektomi',
      'Edema osmotik; koreksi awal NaCl 3%',
      'Harus diberi cairan dekstrosa 5% 2 liter',
      'Harus diberi injeksi furosemid saja',
    ],
    c: 2,
    e: 'Kejang simtomatik akibat gangguan elektrolit akut (hiponatremia berat, hipokalsemia, hipomagnesemia, hipoglikemia) refrakter terhadap antikonvulsan biasa dan terapi definitifnya adalah koreksi gangguan metabolik pemicunya (NaCl 3% pada hiponatremia berat).',
  },
  // 29
  {
    topic: 'Hipotermia & Koma akibat Paparan atau Hipotiroidisme (Koma Miksedema)',
    v: 'Perempuan 72 tahun riwayat operasi tiroid dulu yang berhenti minum obat dibawa ke IGD dalam kondisi stupor/koma, suhu rektal 34,2°C, nadi 42 ×/menit, napas lambat (hipoventilasi dengan retensi CO₂), wajah bengkak non-pitting, kulit kering kasar, dan natrium 124 mEq/L. Kegawatan endokrin-neurologis ini memerlukan terapi segera berupa?',
    o: [
      'Penghangatan aktif super cepat air panas',
      'Tindakan pungsi lumbal diagnostik saja',
      'Injeksi penyekat beta propranolol IV',
      'Ventilasi, Levotiroksin + Hidrokortison IV',
      'Pemberian Propiltiourasil dosis tinggi',
    ],
    c: 3,
    e: 'Koma miksedema ditandai penurunan kesadaran, hipotermia, bradikardia, hipoventilasi, dan hiponatremia pada hipotiroidisme berat tak terobati; wajib beri Hidrokortison IV dulu/bersamaan dengan Levotiroksin IV (karena T4 mempercepat klirens kortisol) dan jaga jalan napas.',
  },
  // 30
  {
    topic: 'Kegawatan Overdosis Opioid vs Benzodiazepin pada Pasien Koma',
    v: 'Pemuda 24 tahun ditemukan tidak sadarkan diri di kamar mandi dengan bekas suntikan baru di lengan. Frekuensi napas hanya 5 ×/menit (depresi napas berat), TD 95/60 mmHg, nadi 58 ×/menit, dan kedua pupil tampak sangat kecil ("pinpoint pupils"). Setelah membantu ventilasi bag-valve-mask, antidotum spesifik yang langsung memulihkan napasnya adalah?',
    o: [
      'Natrium bikarbonat',
      'Atropin sulfat',
      'Nalokson intravena/intramuskular/intranasal',
      'Flumazenil (hati-hati memicu kejang pada pengguna kronis benzodiazepin/ko-ingesti TCA)',
      'N-asetilsistein',
    ],
    c: 2,
    e: 'Trias intoksikasi opioid: koma, depresi napas (< 12 ×/menit), dan miosis pinpoint; Nalokson (antagonis reseptor mu-opioid kerja cepat) segera memulihkan pusat napas (pantau ulang karena waktu paruh nalokson lebih singkat daripada banyak opioid seperti metadon/morfin).',
  },
  // 31
  {
    topic: 'Pencegahan Kekambuhan Kejang: Edukasi Pemicu Umum',
    v: 'Mahasiswa kedokteran berusia 21 tahun dengan epilepsi terkontrol baik menggunakan Lamotrigin bertanya tentang kebiasaan sehari-hari apa yang paling kuat menurunkan ambang kejang sehingga harus dihindari ketat agar tidak kambuh meskipun rutin minum obat?',
    o: [
      'Kebiasaan membaca buku di siang hari',
      'Minum air putih terlalu banyak harian',
      'Berolahraga aerobik ringan secara teratur',
      'Mengonsumsi buah-buahan segar setiap pagi',
      'Kurang tidur, alkohol, stres, lupa obat',
    ],
    c: 4,
    e: 'Kurang tidur (sleep deprivation), ketidakpatuhan minum obat, alkohol/putus alkohol, demam, dan stimulus fotik pada tipe tertentu merupakan pencetus kejang terkuat pada penyandang epilepsi.',
  },
  // 32
  {
    topic: 'Kejang Demam Berulang: Profilaksis Intermiten',
    v: 'Anak usia 2 tahun memiliki riwayat 3 kali kejang demam sederhana setiap kali terserang demam tinggi, dan orang tuanya sangat cemas namun tidak ada indikasi OAE rumatan harian 1–2 tahun. Strategi profilaksis intermiten jangka pendek saat anak mulai demam (suhu > 38,5°C) sesuai rekomendasi IDAI adalah?',
    o: [
      'Kompres tubuh dengan alkohol dingin segera',
      'Diazepam saat demam + sediaan rektal',
      'Asam valproat diberikan hanya 1 hari saja',
      'Parasetamol saja selalu cegah 100% kejang',
      'Fenitoin tablet rutin setiap hari 5 tahun',
    ],
    c: 1,
    e: 'Antipiretik tidak menurunkan risiko berulangnya kejang demam meski membuat anak lebih nyaman; pada anak dengan kejang demam berulang sering dan kecemasan orang tua tinggi, diazepam intermiten 48 jam awal saat demam (dosis 0,3 mg/kg/kali tiap 8 jam oral, waspadai efek samping ataksia/mengantuk) dapat diberikan.',
  },
  // 33
  {
    topic: 'Pemeriksaan EEG Interiktal pada Epilepsi',
    v: 'Seorang pasien dengan gejala klinis sangat khas kejang tonik-klonik umum dua kali tanpa provokasi menjalani pemeriksaan EEG rutin pertama di antara serangan (interiktal) dan hasilnya dilaporkan NORMAL. Kesimpulan yang benar adalah?',
    o: [
      'EEG interiktal normal tunggal tidak menyingkirkan epilepsi',
      'Wajib langsung menghentikan OAE pada hari itu juga',
      'Hasil EEG normal tunggal otomatis menyingkirkan diagnosis epilepsi',
      'Semua pasien epilepsi selalu menunjukkan kejang di rekaman EEG pertama',
      'Pasien pasti mengalami stroke',
    ],
    c: 0,
    e: 'Diagnosis epilepsi adalah diagnosis klinis; EEG interiktal rutin tunggal bisa normal pada hingga 40–50% pasien epilepsi sejati sehingga hasil normal tidak membatalkan diagnosis bila riwayat klinis sangat khas.',
  },
  // 34
  {
    topic: 'Sindrom Lennox-Gastaut',
    v: 'Anak 5 tahun dengan riwayat spasme infantil sebelumnya kini mengalami berbagai jenis kejang berat yang sulit dikendalikan (kejang atonik "drop attacks" sering jatuh membentur kepala, kejang tonik saat tidur, dan absans atipikal), disertai keterlambatan intelektual berat dan gambaran EEG gelombang paku-ombak lambat (< 2,5 Hz / slow spike-and-wave). Sindrom ensefalopati epileptik berat masa anak ini adalah?',
    o: [
      'Sinkop vasovagal',
      'Epilepsi absans masa anak murni',
      'Epilepsi Rolandik Jinak (BECTS)',
      'Sindrom Lennox-Gastaut',
      'Kejang demam sederhana',
    ],
    c: 3,
    e: 'Trias Sindrom Lennox-Gastaut: (1) onset usia 1–8 tahun dengan kejang multipel (tonik, atonik/drop attack, absans atipikal), (2) disabilitas intelektual, dan (3) EEG slow spike-and-wave (< 2,5 Hz); sering berevolusi dari Sindrom West.',
  },
  // 35
  {
    topic: 'Epilepsi Rolandik Jinak (Benign Epilepsy with Centrotemporal Spikes / BECTS)',
    v: 'Anak laki-laki 8 tahun yang tumbuh kembang dan kecerdasannya normal sempurna sering mengalami serangan saat baru tidur atau menjelang bangun pagi berupa kesemutan/kedutan di satu sisi wajah dan bibir, suara berkumur dari tenggorokan, serta keluar air liur tanpa mampu berbicara selama 1–2 menit sementara kesadarannya masih baik. EEG menunjukkan paku sentrotemporal (centrotemporal spikes). Prognosis sindrom epilepsi anak tersering ini adalah?',
    o: [
      'Memburuk progresif jadi demensia di usia 12 tahun',
      'Sangat baik; remisi spontan saat pubertas',
      'Selalu berujung pada kematian mendadak pasien',
      'Kejang seumur hidup tidak pernah bisa sembuh',
      'Wajib menjalani operasi hemisferektomi segera',
    ],
    c: 1,
    e: 'BECTS (Self-Limited Epilepsy with Centrotemporal Spikes) adalah sindrom epilepsi fokal jinak anak usia 3–13 tahun yang klasik muncul saat tidur mengenai otot orofaringeal-wajah dan hampir 100% mengalami remisi spontan saat remaja.',
  },
  // 36
  {
    topic: 'Hipoglikemia Berat sebagai Peniru Status / Koma',
    v: 'Laki-laki 65 tahun penderita DM tipe 2 pengguna glibenklamid ditemukan tidak sadar di pagi hari (GCS 6) disertai keringat dingin basah kuyup dan kadang kejang singkat atau hemiparesis sementara. Sebelum melakukan CT scan kepala atau memberi diazepam jangka panjang, tindakan paling cepat yang langsung membuktikan sekaligus menyembuhkan kondisi ini adalah?',
    o: [
      'Berikan mannitol',
      'Periksa GDS kapiler segera',
      'Pasang kateter Foley terlebih dulu',
      'Berikan fenitoin IV tanpa cek GDS',
      'Injeksi insulin reguler',
    ],
    c: 1,
    e: 'Hipoglikemia dapat meniru stroke hemiparesis maupun status epileptikus/koma; pemeriksaan glukosa kapiler (GDS) wajib dikerjakan di menit awal pada setiap kasus kejang atau penurunan kesadaran di IGD.',
  },
  // 37
  {
    topic: 'Narkolepsi & Katapleksi',
    v: 'Pemuda 22 tahun mengeluh serangan kantuk tak tertahankan di siang hari sehingga tertidur mendadak saat rapat, disertai episode lemas otot tubuh tiba-tiba (lutut tertekuk, kepala terjatuh) selama beberapa detik ketika ia TERTAWA keras atau kaget gembira sementara kesadarannya tetap penuh (katapleksi), plus halusinasi saat mulai tertidur dan kelumpuhan tidur (sleep paralysis). Tetrad ini khas untuk gangguan tidur akibat defisiensi hipokretin (oreksin) di hipotalamus lateral, yaitu?',
    o: [
      'Epilepsi absans',
      'Sinkop kardiak',
      'Insomnia primer',
      'Obstructive Sleep Apnea',
      'Narkolepsi tipe 1',
    ],
    c: 4,
    e: 'Tetrad Narkolepsi: rasa kantuk siang berlebih (excessive daytime sleepiness), katapleksi (hilangnya tonus otot mendadak dipicu emosi/tawa dengan kesadaran penuh), sleep paralysis, dan halusinasi hipnagogik/hipnopompik, akibat hilangnya neuron penghasil oreksin/hipokretin; diterapi Modafinil dan agen antikatapleksi.',
  },
  // 38
  {
    topic: 'Sudden Unexpected Death in Epilepsy (SUDEP)',
    v: 'Faktor risiko terkuat yang paling konsisten dikaitkan dengan kematian mendadak tak terduga pada penyandang epilepsi (SUDEP) serta cara terbaik menurunkannya adalah?',
    o: [
      'Kejang tonik-klonik tak terkontrol',
      'Minum kopi hitam 1 cangkir di pagi hari',
      'Kejang absans ringan 1 kali per tahun',
      'Tidur posisi telentang dengan lampu menyala',
      'Riwayat kejang demam sederhana masa bayi',
    ],
    c: 0,
    e: 'Kejang tonik-klonik generalisata berulang (terutama saat tidur malam dan ketidakpatuhan minum OAE) merupakan faktor risiko terbesar SUDEP; pengendalian tuntas kejang melalui kepatuhan terapi dan pengawasan malam hari menurunkan risiko ini secara bermakna.',
  },
  // 39
  {
    topic: 'Status Epileptikus Non-Konvulsif (NCSE)',
    v: 'Seorang pasien lansia pasca stroke atau pasien ICU setelah diberi obat sedatif tampak masih tidak kunjung sadar (koma persisten) atau bingung berat berjam-jam setelah kejang kelojotannya tampak sudah berhenti, hanya terlihat kedutan halus di kelopak mata atau jari. Mengapa pemeriksaan EEG cito sangat penting pada kondisi ini?',
    o: [
      'Untuk memantau fluktuasi kadar glukosa darah',
      'Untuk mengukur tekanan darah arteri sentral',
      'Untuk menggantikan CT scan perdarahan otak',
      'Untuk menilai fungsi filtrasi glomerulus ginjal',
      'Deteksi NCSE yang merusak neuron tanpa kejang',
    ],
    c: 4,
    e: 'Pada pasien yang tetap koma > 30–60 menit setelah kejang konvulsif berhenti (atau koma berkepanjangan tak jelas di ICU), Status Epileptikus Non-Konvulsif harus segera didiagnosis dengan EEG agar terapi antikonvulsan segera dilanjutkan.',
  },
  // 40
  {
    topic: 'Kejang pada Keracunan Isoniazid (INH)',
    v: 'Perempuan 26 tahun dalam pengobatan TB menelan 30 tablet Isoniazid (INH) sekaligus 2 jam lalu dan kini masuk IGD dengan status epileptikus hebat yang TIDAK mempan dengan diazepam maupun fenitoin berulang, disertai asidosis laktat berat. Antidotum spesifik yang segera memulihkan sintesis GABA untuk menghentikan kejang toksisitas INH adalah?',
    o: [
      'Piridoksin + diazepam',
      'Injeksi atropin sulfat',
      'Kalsium glukonas IV',
      'Antidotum flumazenil',
      'Injeksi nalokson IV',
    ],
    c: 0,
    e: 'Metabolit isoniazid menghambat enzim piridoksin fosfokinase dan glutamat dekarboksilase sehingga menghabiskan cadangan Piridoksin (Vit B6) dan menghentikan sintesis GABA; terapi penyelamat nyawa untuk kejang refrakter akibat INH adalah Piridoksin IV dosis tinggi (1 g B6 per 1 g INH, atau 5 g IV empiris).',
  },
  // 41
  {
    topic: 'Pemilihan OAE pada Lansia dengan Polifarmasi / Penyakit Jantung',
    v: 'Laki-laki 73 tahun pasca stroke iskemik mengalami epilepsi fokal; ia juga rutin mengonsumsi Warfarin untuk fibrilasi atrium, Amlodipin, dan Atorvastatin. Mengapa Levetirasetam lebih dipilih dibanding Karbamazepin atau Fenitoin sebagai antiepilepsi jangka panjang pada pasien ini?',
    o: [
      'Levetirasetam selalu menyembuhkan stroke dalam 1 hari',
      'Levetirasetam berfungsi sebagai pengganti warfarin',
      'Karbamazepin menaikkan kolesterol menjadi 1.000 mg/dL',
      'CYP450 induksi ganggu INR; Levetirasetam aman',
      'Fenitoin sama sekali tidak melewati sawar darah otak',
    ],
    c: 3,
    e: 'Karbamazepin, Fenitoin, dan Fenobarbital adalah penginduksi enzim CYP hati yang kuat sehingga menimbulkan banyak interaksi obat berbahaya pada lansia polifarmasi; Levetirasetam (atau Lamotrigin/Lakosamid) jauh lebih aman dalam hal interaksi obat.',
  },
  // 42
  {
    topic: 'Kejang Demam Sederhana vs Kejang Demam Kompleks pada Anak',
    v: 'Anak laki-laki usia 18 bulan mengalami demam 39,2°C akibat ISPA lalu kejang kelojotan seluruh tubuh (umum) selama 4 menit, berhenti sendiri, segera sadar menangis setelah kejang, dan tidak ada kejang ulang dalam 24 jam berikutnya maupun defisit neurologis. Berdasarkan definisi IDAI, diagnosis dan terapi rumatan profilaksis yang tepat adalah?',
    o: [
      'Epilepsi umum idiopatik; fenobarbital selamanya',
      'Kejang demam kompleks; wajib asam valproat 2 thn',
      'Kejang demam sederhana; tanpa OAE rumatan',
      'Meningitis bakterial murni tanpa bukti klinis',
      'Status epileptikus; indikasi intubasi di ICU',
    ],
    c: 2,
    e: 'Kriteria Kejang Demam Sederhana: usia 6 bulan–5 tahun, durasi < 15 menit, kejang umum (tonik/klonik tanpa fokal), dan tidak berulang dalam 24 jam. Prognosis sangat baik sehingga tidak dianjurkan profilaksis OAE rumatan.',
  },
  // 43
  {
    topic: 'Kriteria Diagnosis Kejang Demam Kompleks & Indikasi Pungsi Lumbal Anak',
    v: 'Seorang anak usia 2 tahun mengalami demam 38,8°C disertai kejang kelojot hanya pada lengan dan tungkai kanan saja selama 10 menit, dan terulang lagi 6 jam kemudian pada hari yang sama. Apa klasifikasi kejang demam anak ini dan pemeriksaan apakah yang wajib dipertimbangkan bila status imunisasi Hib/PCV belum lengkap atau anak tampak letargis pasca kejang?',
    o: [
      'Kejang hipokalsemia dewasa',
      'Sinkop vasovagal',
      'Kejang demam kompleks',
      'Kejang demam sederhana',
      'Epilepsi absans masa kanak',
    ],
    c: 2,
    e: 'Adanya salah satu ciri: durasi > 15 menit, kejang fokal/parsial, atau berulang > 1 kali dalam 24 jam mengklasifikasikan kejang sebagai Kejang Demam Kompleks.',
  },
  // 44
  {
    topic: 'Epilepsi Mioklonik Juvenil (Juvenile Myoclonic Epilepsy / JME)',
    v: 'Remaja perempuan 16 tahun mengeluh sering mengalami sentakan otot mendadak singkat pada kedua bahu dan lengan di pagi hari tak lama setelah bangun tidur ("cangkir sarapannya sering terlempar jatuh") sejak 1 tahun, terutama bila ia kurang tidur malam sebelumnya, disertai 2 kali kejang tonik-klonik umum pagi hari. EEG menunjukkan kompleks paku-ombak multipel (polyspike-wave) 4–6 Hz. OAE pilihan paling efektif (selain perhatian teratogenisitas bila hamil) dan obat yang HARUS DIHINDARI pada JME adalah?',
    o: [
      'Asam Valproat / Levetirasetam / Lamotrigin sangat efektif',
      'Pilih Karbamazepin sebagai lini pertama karena selalu menyembuhkan JME',
      'Etosuksimid dosis tunggal tanpa mengobati kejang tonik-klonik',
      'Fenobarbital suntik tiap pagi',
      'Tidak perlu terapi obat sama sekali',
    ],
    c: 0,
    e: 'JME ditandai sentakan mioklonik pagi hari (sering dipicu kurang tidur dan cahaya berkedip), kejang tonik-klonik umum, kadang absans. OAE spektrum luas (Levetirasetam, Lamotrigin, Valproat) efektif, sedangkan penghambat kanal natrium sempit (Karbamazepin, Fenitoin) justru dapat memicu eksaserbasi mioklonik.',
  },
  // 45
  {
    topic: 'Sindrom West (Spasme Infantil & Hipsaritmia)',
    v: 'Bayi usia 6 bulan dibawa ibunya karena sering mengalami serangan gerakan membungkuk mendadak ("jackknife / salaam spasms" — kedua lengan dan kepala tertekuk tiba-tiba ke depan selama 1–2 detik) berulang dalam kelompok/klaster terutama saat baru bangun tidur, disertai keterlambatan perkembangan yang mengalami kemunduran. EEG memperlihatkan gambaran kacau bervoltase tinggi ("hypsarrhythmia"). Pilihan terapi lini pertama spesifik untuk kondisi ini adalah?',
    o: [
      'ACTH, Prednisolon, atau Vigabatrin',
      'Antivirus asiklovir intravena',
      'Parasetamol sirup antipiretik saja',
      'Fenitoin infus kontinu 1 tahun',
      'Karbamazepin sirup per oral',
    ],
    c: 0,
    e: 'Trias Sindrom West: spasme infantil (salaam spasms), regresi/keterlambatan perkembangan, dan gambaran EEG hypsarrhythmia. Terapi lini pertama yang terbukti menghentikan spasme dan memperbaiki luaran perkembangan adalah terapi hormonal (ACTH / prednisolon dosis tinggi) atau Vigabatrin (terutama pada Tuberous Sclerosis).',
  },
  // 46
  {
    topic: 'Efek Samping Kosmetik & Metabolik Asam Valproat vs Fenitoin',
    v: 'Seorang remaja perempuan 17 tahun penderita epilepsi khawatir dengan perubahan fisik akibat obat epilepsinya. Mana pasangan efek samping kronis yang PALING TEPAT antara obat antiepilepsi dan dampaknya pada penampilan atau organ?',
    o: [
      'Karbamazepin selalu menurunkan berat badan hingga 20 kg',
      'Etosuksimid menyebabkan kebutaan permanen pada 90% kasus',
      'Levetirasetam menyebabkan hipertrofi gusi berat & hirsutisme',
      'Lamotrigin menyebabkan gagal ginjal akut dalam 2 jam',
      'Fenitoin: hipertrofi gusi; Valproat: gemuk/PCOS',
    ],
    c: 4,
    e: 'Mengenali profil efek samping khas OAE sangat sering diujikan: Fenitoin -> hiperplasia gusi, hirsutisme, osteomalasia; Valproat -> berat badan naik, rambut rontok, teratogenik (spina bifida), hepatotoksisitas; Karbamazepin -> hiponatremia/SIADH, agranulositosis, SJS pada HLA-B*1502; Lamotrigin -> ruam kulit/SJS bila titrasi terlalu cepat; Topiramat -> batu ginjal, penurunan BB, perlambatan kognitif ("Dopamax").',
  },
  // 47
  {
    topic: 'Risiko Sindrom Stevens-Johnson (SJS/TEN) Akibat Karbamazepin pada Populasi Asia',
    v: 'Pasien etnis Tionghoa-Indonesia atau Melayu baru didiagnosis epilepsi fokal dan direncanakan mendapat Karbamazepin. Alel genetik spesifik yang sangat disarankan diskrining sebelum memulai Karbamazepin (atau Okskarbazepin/Fenitoin) pada populasi Asia Tenggara karena berisiko tinggi memicu Sindrom Stevens-Johnson (SJS) / Nekrolisis Epidermal Toksik (TEN) fatal adalah?',
    o: [
      'HLA-B*1502',
      'HLA-B27',
      'Mutasi BRCA1',
      'HLA-DQ2',
      'Faktor V Leiden',
    ],
    c: 0,
    e: 'Alel HLA-B*1502 memiliki asosiasi sangat kuat dengan SJS/TEN yang diinduksi oleh karbamazepin pada individu keturunan Asia (termasuk Tionghoa, Indonesia, Melayu, Thailand). Jika positif, hindari karbamazepin dan pilih OAE alternatif seperti levetirasetam.',
  },
  // 48
  {
    topic: 'Sindrom Lennox-Gastaut vs Kejang Absans Atipikal',
    v: 'Anak laki-laki 5 tahun dengan disabilitas intelektual berat mengalami berbagai tipe kejang yang sulit dikendalikan obat sejak usia 3 tahun: terutama kejang tonik saat tidur, kejang atonik ("drop attacks" kepala atau tubuh tiba-tiba terjatuh membentur lantai hingga memakai helm pelindung), dan absans atipikal. EEG menunjukkan gelombang paku-ombak lambat (< 2,5 Hz). Sindrom ensefalopati epileptik berat masa anak ini adalah?',
    o: [
      'Epilepsi Rolandik Jinak (BECTS)',
      'Kejang demam sederhana',
      'Narkolepsi tipe 2',
      'Epilepsi absans tipikal anak',
      'Sindrom Lennox-Gastaut (LGS)',
    ],
    c: 4,
    e: 'Trias Sindrom Lennox-Gastaut: beberapa jenis kejang resisten obat (terutama tonik, atonik/drop attacks, dan absans atipikal), gangguan kognitif/disabilitas intelektual, dan gambaran EEG slow spike-and-wave (< 2,5 Hz).',
  },
  // 49
  {
    topic: 'Epilepsi Rolandik Jinak (Benign Epilepsy with Centrotemporal Spikes / BECTS)',
    v: 'Anak laki-laki 8 tahun yang tumbuh kembang serta kecerdasannya normal sempurna mengalami serangan saat baru tertidur malam hari: wajah sebelah kanan berkedut-kedut, mengeluarkan banyak air liur (hipersalivasi), lidah kaku berbunyi berkumur tidak bisa bicara sesaat meskipun anak masih agak sadar selama 1–2 menit. EEG menunjukkan paku sentrotemporal (centrotemporal spikes). Prognosis kondisi ini adalah?',
    o: [
      'Wajib terapi steroid intravena selama 6 bulan',
      'Selalu berakhir koma vegetatif di usia 12 tahun',
      'Memerlukan tindakan hemisferektomi bedah segera',
      'Selalu berubah menjadi Parkinson di usia 20 tahun',
      'Sangat baik; remisi total saat masa pubertas',
    ],
    c: 4,
    e: 'BECTS / SeLECTS adalah sindrom epilepsi fokal masa anak paling umum dengan prognosis sangat baik (remisi spontan sebelum dewasa/pubertas). Bila serangan jarang hanya malam hari, bahkan sering tidak selalu butuh OAE atau cukup dosis rendah levetirasetam/okskarbazepin.',
  },
  // 50
  {
    topic: 'Kapan Obat Antiepilepsi (OAE) Boleh Dipertimbangkan untuk Dihentikan (Tapering Off)?',
    v: 'Seorang pasien dewasa dengan epilepsi sudah mengonsumsi Levetirasetam secara teratur dan tercatat bebas kejang sama sekali selama 3 tahun terakhir dengan pemeriksaan fisik normal serta EEG kontrol terakhir normal. Bagaimana prinsip penghentian obat antiepilepsi yang aman?',
    o: [
      'Tidak boleh menurunkan dosis meski sudah 30 tahun bebas kejang',
      'Langsung hentikan obat mendadak dalam 1 hari saja agar bebas obat',
      'Minum obat antiepilepsi hanya saat pasien merasa pusing saja',
      'Pertimbangkan tapering usai ≥ 2 thn bebas kejang',
      'Ganti mendadak ke benzodiazepin dosis tinggi lalu stop besoknya',
    ],
    c: 3,
    e: 'Setelah pasien bebas kejang ≥ 2 tahun (pada sebagian sindrom/pasien dewasa 2–5 tahun), dokter bersama pasien dapat mendiskusikan uji coba penghentian OAE secara bertahap (tapering off lambat). Penghentian mendadak adalah pemicu utama status epileptikus!',
  },
];

export const NEUROLOGI_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `neurologi-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
