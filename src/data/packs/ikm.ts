import { Question } from '../../types';

interface CompactIkmCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
  oe: [string, string, string, string, string];
}

const CASES: CompactIkmCase[] = [
  // 1
  {
    topic: 'Populasi Target vs Populasi Terjangkau',
    v: 'Seorang peneliti ingin mengevaluasi efektivitas suplemen besi pada ibu hamil dengan preeklampsia berat (PEB) berusia 20–30 tahun. Karena keterbatasan dana dan waktu, peneliti mengambil data ibu hamil PEB berusia 20–30 tahun yang berobat di RSUD Harapan selama periode Januari–Desember 2026 (dibatasi kondisi medis gagal ginjal dieksklusikan). Manakah yang merupakan "Populasi Terjangkau" pada penelitian ini?',
    o: [
      'Seluruh ibu hamil di Indonesia',
      'Ibu hamil dengan PEB usia 20–30 tahun di seluruh provinsi',
      'Ibu hamil dengan PEB usia 20–30 tahun di RSUD Harapan pada Januari–Desember 2026',
      'Ibu hamil PEB usia 20–30 tahun di RSUD Harapan yang bersedia ikut setelah gagal ginjal dieksklusikan',
      'Hanya ibu hamil yang mengalami perbaikan klinis setelah minum suplemen besi',
    ],
    c: 2,
    e: 'Populasi target dibatasi karakteristik demografis dan klinis (ibu hamil PEB usia 20–30 tahun). Populasi terjangkau adalah bagian dari populasi target yang dibatasi TEMPAT dan WAKTU tertentu (di RSUD Harapan tahun 2026). Setelah disaring kriteria inklusi-eksklusi dan teknik sampling barulah menjadi sampel penelitian.',
    oe: [
      'Salah: seluruh ibu hamil di Indonesia merupakan populasi umum tanpa pembatasan karakteristik klinis PEB, usia, tempat, maupun waktu.',
      'Salah: ibu hamil PEB usia 20–30 tahun tanpa batasan tempat faskes dan rentang waktu penelitian merupakan Populasi Target.',
      'Benar: Populasi Terjangkau adalah populasi target yang telah dibatasi oleh tempat (RSUD Harapan) dan waktu pengamatan (Januari–Desember 2026).',
      'Salah: kelompok yang sudah disaring kriteria eksklusi (tanpa gagal ginjal) dan menyatakan bersedia masuk dalam tahap penentuan Sampel/Subjek Penelitian.',
      'Salah: hanya memilih responden dengan luaran baik merupakan kesalahan seleksi dan bukan definisi populasi terjangkau.',
    ],
  },
  // 2
  {
    topic: 'Kriteria Inklusi vs Eksklusi',
    v: 'Dalam uji klinis obat antihipertensi baru pada pasien hipertensi esensial usia 40–65 tahun, peneliti mensyaratkan pasien terdiagnosis hipertensi derajat I–II dan menandatangani persetujuan. Pasien yang sedang hamil, memiliki penyakit ginjal kronis stadium 4, atau menolak berpartisipasi tidak diikutsertakan. Apakah kedudukan kondisi kehamilan dan penyakit ginjal kronis tersebut dalam metodologi penelitian?',
    o: [
      'Kriteria inklusi negatif',
      'Kriteria eksklusi karena dapat memengaruhi hasil penelitian dan alasan etis',
      'Variabel perancu bebas',
      'Teknik convenience sampling',
      'Attrition bias pasca randomisasi',
    ],
    c: 1,
    e: 'Kriteria inklusi adalah karakteristik umum syarat masuk subjek, sedangkan Kriteria Eksklusi adalah keadaan yang memengaruhi hasil penelitian (komorbid berat/penyakit lain seperti CKD stadium 4), hambatan etis (kehamilan pada obat uji), atau subjek menolak berpartisipasi.',
    oe: [
      'Salah: bukan merupakan bagian dari kriteria inklusi melainkan kriteria pengeluaran setelah memenuhi syarat awal.',
      'Benar: penyakit penyerta yang mengganggu validitas luaran (CKD 4) dan kondisi rentan secara etis (kehamilan) merupakan definisi baku Kriteria Eksklusi.',
      'Salah: variabel perancu adalah konsep analisis faktor pengganggu, bukan syarat penyaringan awal keikutsertaan subjek.',
      'Salah: convenience sampling adalah teknik pengambilan sampel kebetulan di tempat, bukan kriteria kelayakan medis subjek.',
      'Salah: attrition bias terjadi akibat subjek drop-out di tengah penelitian berjalan, bukan saat penyaringan awal.',
    ],
  },
  // 3
  {
    topic: 'Probability Sampling — Stratified Random Sampling',
    v: 'Dokter puskesmas meneliti prevalensi stunting balita di wilayah kerja yang terbagi menjadi 3 area berbeda karakteristik ekonomi dan mata pencaharian: pesisir pantai (nelayan), dataran rendah (pedagang), dan pegunungan (petani). Peneliti ingin memastikan setiap area tersebut terwakili secara proporsional sebelum memilih balita secara acak di tiap area. Metode sampling apakah ini?',
    o: [
      'Cluster random sampling',
      'Stratified random sampling',
      'Systematic random sampling',
      'Multistage random sampling',
      'Quota sampling',
    ],
    c: 1,
    e: 'Stratified random sampling membagi populasi heterogen ke dalam strata homogen berdasarkan karakteristik penting (pesisir, dataran rendah, pegunungan), lalu mengambil sampel acak secara proporsional dari SETIAP strata agar semua lapisan terwakili.',
    oe: [
      'Salah: cluster sampling memilih hanya SEDIKIT kelompok secara acak lalu mengambil semua anggotanya, sehingga belum tentu seluruh jenis area terwakili proporsional.',
      'Benar: membagi populasi ke dalam seluruh strata berbeda karakteristik lalu mengambil perwakilan acak dari tiap strata secara proporsional adalah Stratified Random Sampling.',
      'Salah: systematic sampling memilih responden menggunakan interval angka tetap (misal kelipatan 5) tanpa menjamin proporsi tiap area.',
      'Salah: multistage sampling melakukan pengacakan bertahap dari wilayah luas ke unit kecil (kabupaten -> kecamatan -> desa), bukan stratifikasi proporsional semua area.',
      'Salah: quota sampling termasuk non-probability sampling (tidak dilakukan pengacakan di dalam tiap kelompok).',
    ],
  },
  // 4
  {
    topic: 'Probability Sampling — Cluster Random Sampling',
    v: 'Peneliti Kementerian Kesehatan ingin mensurvei prevalensi karies gigi anak SD di Provinsi Jawa Barat. Pertama ia memilih 5 kabupaten/kota secara acak dari 27 kabupaten/kota, lalu dari tiap kabupaten terpilih dipilih 10 SD secara acak, dan seluruh siswa kelas 1–6 di 10 SD terpilih diperiksa semuanya tanpa diacak lagi. Metode sampling apakah yang paling tepat menggambarkan blok akhir tersebut?',
    o: [
      'Simple random sampling',
      'Stratified random sampling',
      'Cluster random sampling',
      'Systematic random sampling',
      'Snowball sampling',
    ],
    c: 2,
    e: 'Berbeda dengan stratified (ambil sedikit individu acak dari SEMUA kelompok), Cluster random sampling memilih SEDIKIT kelompok/klaster secara acak lalu memeriksa SEMUA anggota di dalam kelompok terpilih tersebut.',
    oe: [
      'Salah: simple random mengacak individu langsung dari kerangka daftar seluruh siswa SD se-Jawa Barat.',
      'Salah: stratified mengambil perwakilan acak dari semua strata, bukan memeriksa seluruh siswa di sekolah yang terpilih saja.',
      'Benar: memilih unit kelompok/blok secara acak lalu mengambil SEMUA individu di dalam blok terpilih merupakan prinsip utama Cluster Random Sampling.',
      'Salah: systematic random menggunakan interval kelipatan nomor urut.',
      'Salah: snowball sampling adalah metode non-probabilitas berbasis rekomendasi antarresponden untuk populasi tersembunyi.',
    ],
  },
  // 5
  {
    topic: 'Probability Sampling — Multiphase Sampling',
    v: 'Dalam suatu survei kesehatan jantung di Desa Maju, peneliti melakukan skrining tekanan darah pada 500 warga terlebih dahulu. Dari kelompok populasi yang sama tersebut, tahap kedua diambil subsampel warga dengan hipertensi untuk diperiksa kolesterol darah, lalu tahap ketiga sebagian lagi menjalani pemeriksaan EKG dan ekokardiografi. Apakah teknik pengambilan sampel bertahap dengan pengumpulan data berbeda pada populasi yang sama ini?',
    o: [
      'Multistage random sampling',
      'Multiphase random sampling',
      'Stratified random sampling',
      'Saturation sampling',
      'Purposive sampling',
    ],
    c: 1,
    e: 'Multiphase sampling adalah pengambilan sampel berjenjang dalam POPULASI YANG SAMA dengan metode pengumpulan data/pemeriksaan yang semakin spesifik di tiap fase (misal skrining TD -> kolesterol -> EKG/echo). Sedangkan Multistage berpindah dari unit wilayah luas ke unit wilayah lebih kecil.',
    oe: [
      'Salah: multistage sampling melakukan pengacakan berjenjang berdasarkan hirarki unit populasi/geografis luas ke kecil (provinsi -> kabupaten -> desa -> rumah).',
      'Benar: Multiphase sampling mengumpulkan informasi secara bertahap pada populasi yang sama menggunakan instrumen yang makin mendalam tiap fasenya.',
      'Salah: stratified membagi populasi berdasarkan kategori karakteristik lalu mengambil sampel acak sekali saja di tiap strata.',
      'Salah: saturation sampling mengambil seluruh anggota populasi sekaligus (sensus).',
      'Salah: purposive sampling memilih berdasarkan pertimbangan subjektif peneliti tanpa desain fase bertingkat acak.',
    ],
  },
  // 6
  {
    topic: 'Probability Sampling — Systematic Random Sampling',
    v: 'Dari daftar antrean lengkap 1.000 pasien di poliklinik RSUD tahun 2025 yang sudah diberi nomor urut 1 sampai 1.000, peneliti ingin mengambil 100 sampel. Peneliti mengundi angka awal secara acak dan mendapatkan nomor 7, lalu mengambil pasien nomor urut 17, 27, 37, dan seterusnya dengan selisih 10 hingga mencapai 100 sampel. Teknik sampling apakah ini?',
    o: [
      'Simple random sampling',
      'Systematic random sampling',
      'Consecutive sampling',
      'Convenience sampling',
      'Cluster sampling',
    ],
    c: 1,
    e: 'Systematic random sampling menentukan subjek pertama secara acak (nomor 7), kemudian subjek berikutnya diambil berdasarkan interval tetap (kelipatan k = N/n = 1000/100 = 10).',
    oe: [
      'Salah: simple random sampling mengacak seluruh 100 nomor tanpa pola interval tertentu.',
      'Benar: memilih titik awal secara acak lalu menggunakan interval teratur (+10) hingga kuota terpenuhi adalah Systematic Random Sampling.',
      'Salah: consecutive sampling memasukkan semua pasien yang datang berurutan di tempat layanan tanpa kerangka daftar nomor dan tanpa interval.',
      'Salah: convenience sampling mengambil siapa saja yang kebetulan dijumpai tanpa acak sistematis.',
      'Salah: cluster sampling memilih kelompok/blok utuh, bukan individu per interval.',
    ],
  },
  // 7
  {
    topic: 'Non-Probability Sampling — Consecutive vs Convenience',
    v: 'Seorang dokter penyakit dalam meneliti efektivitas balutan luka modern pada ulkus diabetikum. Untuk memenuhi target 50 sampel, dokter memasukkan setiap pasien ulkus diabetikum yang memenuhi kriteria inklusi-eksklusi dan datang berobat ke poliklinik secara berurutan dari hari ke hari sampai genap 50 pasien. Apakah teknik pengambilan sampelnya?',
    o: [
      'Purposive sampling',
      'Convenience / Accidental sampling',
      'Quota sampling',
      'Consecutive sampling',
      'Snowball sampling',
    ],
    c: 3,
    e: 'Consecutive sampling memasukkan SEMUA subjek yang datang dan memenuhi kriteria pemilihan secara berurutan hingga jumlah sampel minimal terpenuhi — merupakan teknik non-probability terbaik untuk riset klinis pasien RS.',
    oe: [
      'Salah: purposive sampling memilih subjek berdasarkan pertimbangan penilaian subjektif peneliti (misal memilih dokter berpengalaman >= 10 kasus syok).',
      'Salah: convenience/accidental mengambil subjek secara kebetulan/on the spot seadanya tanpa kepastian kriteria berurutan ketat hingga target sampel.',
      'Salah: quota sampling menetapkan jatah jumlah tertentu untuk masing-masing subkelompok/kategori terlebih dahulu (misal 70 perempuan dan 30 laki-laki).',
      'Benar: setiap pasien memenuhi kriteria yang datang secara berurutan dimasukkan sampai jumlah target 50 terpenuhi adalah definisi Consecutive Sampling.',
      'Salah: snowball sampling memakai rujukan berantai dari satu responden ke responden lain.',
    ],
  },
  // 8
  {
    topic: 'Non-Probability Sampling — Purposive vs Saturation',
    v: 'Untuk meneliti kendala tata laksana syok septik di ruang ICU, peneliti sengaja memilih hanya dokter spesialis anestesi dan penyakit dalam yang telah memiliki pengalaman menangani minimal 15 kasus syok septik berat dalam 2 tahun terakhir sebagai narasumber penelitian kualitatif. Teknik sampling apakah ini?',
    o: [
      'Convenience sampling',
      'Purposive / Judgmental sampling',
      'Quota sampling',
      'Saturation sampling (Sensus)',
      'Simple random sampling',
    ],
    c: 1,
    e: 'Purposive / Judgmental sampling menetapkan sampel berdasarkan pertimbangan subjektif dan keahlian/kriteria khusus yang ditetapkan peneliti agar sesuai tujuan studi.',
    oe: [
      'Salah: convenience sampling mengambil siapa pun yang kebetulan lewat/mudah diakses tanpa syarat keahlian khusus.',
      'Benar: peneliti secara sengaja memilih responden berdasarkan kriteria penilaian subjektif tertentu (pengalaman >= 15 kasus syok septik) -> Purposive/Judgmental sampling.',
      'Salah: quota sampling berfokus pada pemenuhan jatah proporsi jumlah tiap subkategori.',
      'Salah: saturation sampling/sensus memasukkan seluruh anggota populasi kecil sebagai sampel tanpa seleksi parsial.',
      'Salah: simple random mengacak seluruh anggota populasi dengan peluang setara.',
    ],
  },
  // 9
  {
    topic: 'Non-Probability Sampling — Snowball & Saturation',
    v: 'Di sebuah pulau kecil hanya terdapat 28 perawat yang bertugas di 1 RSUD setempat, sehingga peneliti mengambil seluruh 28 perawat tersebut sebagai sampel. Sementara pada studi terpisah mengenai perilaku berisiko HIV pada waria pekerja seks yang sulit didata, peneliti mewawancarai 2 subjek lalu meminta mereka mengajak kenalannya. Kedua teknik tersebut berturut-turut adalah?',
    o: [
      'Quota sampling dan Purposive sampling',
      'Saturation sampling (Sensus) dan Snowball sampling',
      'Cluster sampling dan Stratified sampling',
      'Consecutive sampling dan Systematic sampling',
      'Convenience sampling dan Multiphase sampling',
    ],
    c: 1,
    e: 'Mengambil semua anggota populasi yang berukuran kecil disebut Saturation Sampling (Sensus), sedangkan merekrut responden secara berantai dari mulut ke mulut/jaringan pada populasi tersembunyi disebut Snowball Sampling.',
    oe: [
      'Salah: quota dan purposive tidak mengambil seluruh populasi ataupun memakai perekrutan berantai dari responden awal.',
      'Benar: seluruh populasi kecil dijadikan sampel = Saturation sampling (Sensus); perekrutan berantai antar kenalan = Snowball sampling.',
      'Salah: cluster dan stratified adalah teknik probability sampling berbasis pengacakan.',
      'Salah: consecutive mengurutkan kedatangan pasien klinik, sedangkan systematic memakai interval daftar.',
      'Salah: convenience sekadar kebetulan, sedangkan multiphase mengumpulkan data bertahap pada populasi yang sama.',
    ],
  },
  // 10
  {
    topic: 'Kedudukan Variabel — Confounding vs Intervening',
    v: 'Peneliti menguji pengaruh pemberian Tablet Tambah Darah (TTD) terhadap kejadian stunting balita, namun dalam mekanisme biologisnya TTD terlebih dahulu menaikkan kadar hemoglobin (Hb) ibu yang kemudian memengaruhi pertumbuhan janin dan mencegah stunting. Di sisi lain, status diabetes melitus dan status ekonomi memengaruhi baik kepatuhan minum TTD maupun risiko stunting. Kedudukan "kadar Hb" dan "status ekonomi" secara berturut-turut adalah?',
    o: [
      'Variabel bebas; Variabel terikat',
      'Variabel antara (Intervening); Variabel pengganggu (Confounding)',
      'Variabel pengganggu (Confounding); Variabel antara (Intervening)',
      'Variabel terikat; Variabel bebas',
      'Variabel kontrol; Variabel nominal',
    ],
    c: 1,
    e: 'Variabel Antara (Intervening) berada di jalur sebab-akibat sebagai PENGHUBUNG terjadinya pengaruh variabel bebas terhadap variabel terikat (TTD -> Hb -> Stunting). Variabel Pengganggu (Confounding) memengaruhi baik variabel bebas maupun terikat namun bukan berada di jalur perantara.',
    oe: [
      'Salah: variabel bebasnya adalah TTD dan variabel terikatnya adalah stunting.',
      'Benar: kadar Hb adalah penghubung mekanistik (Intervening) antara TTD dan stunting, sedangkan status ekonomi berkaitan dengan pajanan sekaligus outcome sehingga berperan sebagai Confounding.',
      'Salah: terbalik — status ekonomi bukan perantara biologis TTD, melainkan perancu (confounding).',
      'Salah: stunting adalah variabel terikat dan TTD adalah variabel bebas.',
      'Salah: istilah variabel nominal merujuk pada skala pengukuran, bukan kedudukan kausalitas.',
    ],
  },
  // 11
  {
    topic: 'Skala Pengukuran Data — Interval vs Rasio vs Ordinal vs Nominal',
    v: 'Dalam sebuah penelitian, variabel suhu tubuh pasien dicatat dalam derajat Celsius (°C), berat badan dicatat dalam kilogram (kg), tingkat keparahan sesak dikelompokkan menjadi Ringan/Sedang/Berat, dan golongan darah dicatat sebagai A/B/AB/O. Mengapa suhu °C diklasifikasikan berbeda skala dengan berat badan kg?',
    o: [
      'Suhu °C adalah skala Ordinal, sedangkan berat badan adalah Nominal',
      'Suhu °C adalah skala Interval karena TIDAK memiliki titik nol alamiah (0°C tidak berarti tidak ada suhu dan 40°C bukan dua kali lebih panas secara mutlak dari 20°C), sedangkan berat badan kg adalah skala Rasio karena memiliki nol absolut',
      'Suhu °C adalah skala Rasio, sedangkan berat badan adalah Interval',
      'Keduanya sama-sama skala Kategorik dikotomis',
      'Berat badan bisa bernilai negatif sedangkan suhu tidak',
    ],
    c: 1,
    e: 'Ingat mnemonik Mediko: Nominal = No peringkat (golongan darah), Ordinal = Peringkat/Orde tanpa jarak pasti (Ringan-Sedang-Berat), Interval = Numerik tidak punya nol alamiah/bisa minus (suhu °C/°F), Rasio = Numerik punya nol alamiah/tidak bisa minus (berat badan, tinggi badan, kadar glukosa, jumlah anak).',
    oe: [
      'Salah: suhu °C dan berat badan keduanya berskala numerik (bisa dihitung rerata), bukan kategorik ordinal/nominal.',
      'Benar: skala Interval (suhu °C) memiliki jarak sama tetapi tidak mempunyai nol mutlak (0°C != ketiadaan suhu/energi panas), sementara skala Rasio (kg) punya nol mutlak.',
      'Salah: posisinya terbalik; skala Rasio memiliki nol alamiah seperti kg/cm/mg/dL.',
      'Salah: data dikotomis hanya memiliki 2 kategori (misal Ya/Tidak).',
      'Salah: justru suhu °C dapat bernilai negatif (di bawah titik beku), sedangkan berat badan tidak mungkin minus.',
    ],
  },
  // 12
  {
    topic: 'Jenis Data — Primer vs Sekunder',
    v: 'Seorang dokter puskesmas meneliti faktor risiko hipertensi dengan menggabungkan hasil pengukuran tekanan darah langsung di posbindu beserta wawancara kuesioner diet natrium yang diambil sendiri oleh timnya, lalu mencocokkannya dengan catatan riwayat diagnosis komplikasi stroke pasien dari buku register rekam medis RSUD 5 tahun terakhir. Jenis data untuk wawancara langsung vs catatan rekam medis tersebut berturut-turut adalah?',
    o: [
      'Data sekunder dan Data primer',
      'Data primer dan Data sekunder',
      'Data kualitatif dan Data rasio',
      'Data nominal dan Data interval',
      'Data tersensor dan Data retrospektif',
    ],
    c: 1,
    e: 'Data Primer adalah data yang dikumpulkan LANGSUNG oleh peneliti dari sumber pertama (wawancara, kuesioner, pengukuran fisik langsung). Data Sekunder adalah data yang sudah dikumpulkan/dicatat oleh pihak lain sebelumnya lalu dimanfaatkan peneliti (rekam medis, laporan SDKI/Riskesdas).',
    oe: [
      'Salah: urutannya terbalik antara data primer dan sekunder.',
      'Benar: hasil pengukuran langsung & kuesioner tim peneliti adalah Data Primer, sedangkan data historis dari rekam medis yang dicatat pihak RS sebelumnya adalah Data Sekunder.',
      'Salah: pembeda primer/sekunder merujuk pada sumber pengumpulan data, bukan skala variabel.',
      'Salah: nominal dan interval adalah klasifikasi skala pengukuran variabel.',
      'Salah: istilah data tersensor khusus analisis survival (Kaplan-Meier), bukan sumber pengumpulan data.',
    ],
  },
  // 13
  {
    topic: 'Desain Deskriptif — Case Report vs Case Series vs Case Study vs Epidemiology',
    v: 'Seorang dokter melaporkan profil klinis, hasil pemeriksaan CT scan, penatalaksanaan operasi, dan pemantauan selama 6 bulan dari 1 orang pasien dengan sindrom langka belum pernah dilaporkan di provinsinya. Apabila tahun depan ia mengumpulkan 8 pasien dengan sindrom serupa untuk memaparkan pola gejala tanpa kelompok pembanding, desain penelitian kedua publikasi tersebut berturut-turut adalah?',
    o: [
      'Case Study dan Kohort prospektif',
      'Case Report (1 pasien) dan Case Series (beberapa pasien)',
      'Cross-sectional dan Case-control',
      'Studi Ekologis dan Uji Klinis',
      'Case Series dan Case Report',
    ],
    c: 1,
    e: 'Dalam penelitian observasional deskriptif: laporan rinci dari 1 pasien individu = Case Report; kumpulan > 1 pasien (beberapa pasien) dengan karakteristik serupa tanpa kelompok kontrol = Case Series; laporan pasien + penjelasan sangat mendalam pada entitas/kejadian spesifik = Case Study; laporan berskala komunitas = Epidemiology deskriptif.',
    oe: [
      'Salah: kohort prospektif adalah desain analitik dengan kelompok pembanding terpajan vs tak terpajan yang diikuti ke depan.',
      'Benar: publikasi deskriptif 1 pasien = Case Report; kumpulan beberapa pasien serupa tanpa kontrol = Case Series.',
      'Salah: cross-sectional dan case-control adalah desain analitik untuk menguji hipotesis asosiasi.',
      'Salah: studi ekologis berbasis data populasi agregat, sedangkan uji klinis adalah eksperimen.',
      'Salah: urutannya terbalik antara 1 pasien (Case Report) dan >1 pasien (Case Series).',
    ],
  },
  // 14
  {
    topic: 'Desain Analitik — Cross-Sectional (Potong Lintang)',
    v: 'Peneliti ingin mengetahui prevalensi hipertensi sekaligus menilai apakah terdapat hubungan antara kadar gula darah puasa dengan tekanan darah pada pegawai kantor Kecamatan Timur dengan cara memeriksa gula darah dan mengukur tekanan darah pada satu hari kunjungan yang sama tanpa follow-up lanjutan. Apakah desain studi, ukuran asosiasi, dan kelemahan utamanya?',
    o: [
      'Kohort prospektif; RR; mahal dan lama',
      'Cross-sectional (potong lintang); Prevalence Ratio (PR); lemah menilai hubungan temporal (sebab-akibat)',
      'Case-control; Odds Ratio (OR); bias follow-up',
      'Quasi-experimental; NNT; tidak ada kontrol',
      'Case series; CFR; tidak ada randomisasi',
    ],
    c: 1,
    e: 'Cross-sectional (CrossLen = Prevalence Ratio) mengamati paparan dan efek sekaligus dalam 1 kali pengumpulan data. Kelebihannya cepat, murah, menggambarkan prevalensi; kekurangannya temporal relationship lemah (sulit tahu mana yang muncul lebih dulu) dan rentan bias diagnosis.',
    oe: [
      'Salah: kohort prospektif membutuhkan pengamatan ke masa depan (follow-up periode tertentu), bukan 1 hari pengumpulan data.',
      'Benar: pengamatan 1 waktu sekaligus untuk pajanan dan penyakit = Cross-sectional, ukuran asosiasinya Prevalence Ratio (PR), dengan kelemahan utama temporalitas rendah.',
      'Salah: case-control dimulai dari pemilihan kelompok sakit vs sehat lalu melihat riwayat paparan ke masa lalu.',
      'Salah: peneliti tidak memberikan intervensi apa pun pada pegawai kantor.',
      'Salah: case series hanya mendeskripsikan sekelompok kasus tanpa kelompok pembanding.',
    ],
  },
  // 15
  {
    topic: 'Desain Analitik — Case-Control vs Cohort Retrospektif',
    v: 'Dua peneliti sama-sama menggunakan data rekam medis RSUD tahun 2020–2025. Peneliti A mengambil 60 pasien kanker paru dan 60 pasien tanpa kanker paru di tahun 2025 lalu menelusuri riwayat merokok mereka di rekam medis 2020. Peneliti B mengambil daftar 200 perokok dan 200 bukan perokok yang tercatat pada pemeriksaan MCU 2020 lalu menelusuri berapa yang akhirnya terkena kanker paru hingga 2025. Desain studi A dan B adalah?',
    o: [
      'Keduanya Case-control karena sama-sama melihat data masa lalu',
      'Peneliti A = Case-control (berawal dari efek ke faktor risiko); Peneliti B = Cohort Retrospektif (berawal dari faktor risiko ke efek di rekam medis)',
      'Peneliti A = Cohort Retrospektif; Peneliti B = Case-control',
      'Peneliti A = Cross-sectional; Peneliti B = Cohort Prospektif',
      'Keduanya Cohort Prospektif',
    ],
    c: 1,
    e: 'Pembeda mutlak Case-control vs Cohort Retrospektif bukanlah apakah datanya masa lalu atau tidak, melainkan TITIK TOLAK identifikasi subjeknya! Case-control (ControlOR): dimulai dari STATUS PENYAKIT (Efek -> Faktor Risiko). Cohort Retrospektif (CohoRRt): dimulai dari STATUS PAPARAN di masa lalu lalu melacak munculnya penyakit (FR -> Efek lewat rekam medis).',
    oe: [
      'Salah: melihat data rekam medis masa lalu tidak otomatis menjadikan suatu studi case-control; titik tolak pemilihan subjek yang menentukan.',
      'Benar: Peneliti A berangkat dari kasus kanker paru vs sehat lalu menelusuri paparan (Case-control); Peneliti B berangkat dari status paparan rokok tahun 2020 lalu melihat insidensi kanker hingga 2025 (Cohort retrospektif).',
      'Salah: desain peneliti A dan B tertukar arah penentuan kelompok awalnya.',
      'Salah: cross-sectional hanya mengukur satu titik waktu, dan cohort prospektif mengamati ke masa depan.',
      'Salah: cohort prospektif melakukan follow-up ke masa mendatang, bukan membaca rekam medis 2020–2025.',
    ],
  },
  // 16
  {
    topic: 'Desain Analitik — Syarat Mutlak Awal Studi Kohort',
    v: 'Peneliti ingin mengetahui hubungan kepatuhan memakai APD terhadap kejadian keracunan pestisida pada petani selama 1 tahun ke depan (Cohort Prospektif) dengan membagi petani patuh vs tidak patuh APD. Apakah syarat metodologis PALING MENDASAR saat menyeleksi subjek di awal studi agar insidensi dapat dihitung valid?',
    o: [
      'Jumlah petani di kedua kelompok wajib tepat sama 1:1',
      'Memastikan seluruh subjek BELUM PERNAH mengalami keracunan pestisida (bebas dari outcome) pada saat pengamatan dimulai',
      'Memastikan usia petani semuanya tepat 40 tahun',
      'Mengharuskan petani tidak menandatangani informed consent agar alami',
      'Memilih hanya petani yang sudah bergejala mual muntah di awal',
    ],
    c: 1,
    e: 'Pada studi Cohort (menghitung insidensi/kasus BARU dan temporal relationship), semua subjek di kedua kelompok pada awal penelitian WAJIB bebas dari penyakit/outcome yang diteliti sehingga kasus yang muncul selama follow-up benar-benar insiden baru akibat paparan.',
    oe: [
      'Salah: rasio sampel 1:1 dapat meningkatkan efisiensi statistik, tetapi bukan syarat validitas kausal paling mendasar desain kohort.',
      'Benar: agar studi kohort mengukur kasus BARU (insidensi) dan memastikan pajanan mendahului penyakit, seluruh subjek wajib bebas dari keracunan pestisida pada titik awal (t0).',
      'Salah: homogenisasi usia membantu mengontrol perancu, tetapi tidak menggantikan keharusan bebas outcome di awal studi.',
      'Salah: setiap riset manusia wajib disertai informed consent secara etik, namun bukan ciri metodologis pembeda validitas desain kohort.',
      'Salah: memasukkan orang yang sudah sakit di awal akan merusak perhitungan insidensi sejati.',
    ],
  },
  // 17
  {
    topic: 'Perhitungan Cohort — Relative Risk & Interpretasi CI 95%',
    v: 'Studi kohort mengikuti 100 perokok dan 100 non-perokok selama 10 tahun. Pada akhir studi ditemukan 30 perokok menderita PPOK, sedangkan pada non-perokok hanya 10 orang menderita PPOK. Hasil analisis menunjukkan p = 0,002 dengan IK 95%: 1,55–5,80. Berapakah nilai Relative Risk (RR) dan kesimpulannya?',
    o: [
      'RR = 0,33; merokok bersifat protektif signifikan',
      'RR = 3,0; merokok merupakan faktor risiko bermakna (meningkatkan risiko PPOK 3 kali lipat)',
      'RR = 3,0; tidak signifikan secara statistik karena CI di atas 1',
      'RR = 4,28; hanya berlaku pada desain case-control',
      'RR = 2,0; hasil terjadi karena kebetulan saja',
    ],
    c: 1,
    e: 'Rumus RR = [a/(a+b)] / [c/(c+d)] = (30/100) / (10/100) = 0,30 / 0,10 = 3,0. Karena RR > 1 (faktor risiko) dan IK 95% (1,55–5,80) tidak melewati angka 1 serta p < 0,05, maka merokok bermakna secara statistik meningkatkan risiko PPOK 3 kali lipat.',
    oe: [
      'Salah: 0,33 adalah kebalikan perbandingan (Io/Ie); faktor protektif memiliki RR < 1 dan IK seluruhnya di bawah 1.',
      'Benar: Ie = 30/100 = 0,30; Io = 10/100 = 0,10; RR = 0,30/0,10 = 3,0 dengan IK 95% (1,55–5,80) tidak melintasi 1 (p < 0,05), sehingga signifikan meningkatkan risiko 3x lipat.',
      'Salah: hasil dikatakan signifikan bila p < 0,05 dan rentang IK 95% TIDAK melewati angka 1 (baik seluruhnya > 1 maupun seluruhnya < 1).',
      'Salah: 4,28 = (30×90)/(70×10) adalah hasil perhitungan rumus Odds Ratio (OR), bukan Relative Risk pada studi kohort.',
      'Salah: p = 0,002 jauh di bawah 0,05 sehingga kemungkinan hasil akibat kebetulan sangat kecil.',
    ],
  },
  // 18
  {
    topic: 'Perhitungan Case-Control — Odds Ratio (OR)',
    v: 'Penelitian kasus-kontrol mengevaluasi hubungan merokok dengan kanker paru pada 100 pasien kanker paru dan 100 kontrol sehat. Dari kelompok kanker paru, 80 orang memiliki riwayat merokok dan 20 tidak merokok. Pada kelompok sehat, 40 orang merokok dan 60 orang tidak merokok. Berapakah besar risiko (Odds Ratio) pada studi ini?',
    o: ['2', '4', '6', '8', '10'],
    c: 2,
    e: 'Tabel 2×2: a (kasus terpajan) = 80, b (kontrol terpajan) = 40, c (kasus tidak terpajan) = 20, d (kontrol tidak terpajan) = 60. OR = (a × d) / (b × c) = (80 × 60) / (40 × 20) = 4.800 / 800 = 6.',
    oe: [
      'Salah: angka 2 bukan hasil perkalian silang rasio odds (80×60)/(40×20), melainkan perbandingan kasar a/b saja.',
      'Salah: 4 adalah kesalahan pembagian atau substitusi sel tabel 2×2.',
      'Benar: OR = (a × d) / (b × c) = (80 × 60) / (40 × 20) = 4.800 / 800 = 6 (peluang terpajan rokok 6 kali lebih besar pada penderita kanker paru).',
      'Salah: 8 bukan hasil perhitungan OR dari data 80, 40, 20, 60.',
      'Salah: 10 tidak sesuai dengan kalkulasi matematis tabel 2×2 kasus ini.',
    ],
  },
  // 19
  {
    topic: 'Interpretasi Rasio Asosiasi & Confidence Interval',
    v: 'Suatu studi kohort menilai efektivitas aktivitas fisik rutin >= 150 menit/minggu terhadap kejadian sindrom metabolik dan menghasilkan RR = 0,65 dengan IK 95% (0,42–0,98) serta p = 0,038. Studi lain menilai konsumsi minuman manis menghasilkan PR = 1,45 dengan IK 95% (0,92–2,28) dan p = 0,11. Bagaimanakah interpretasi kedua hasil tersebut secara berturut-turut?',
    o: [
      'Aktivitas fisik faktor risiko signifikan; minuman manis faktor protektif signifikan',
      'Aktivitas fisik merupakan faktor protektif yang bermakna statistik; hubungan minuman manis tampak sebagai faktor risiko namun tidak signifikan secara statistik',
      'Keduanya tidak signifikan karena p < 0,05 pada salah satunya',
      'Minuman manis signifikan karena nilai titik PR = 1,45 > 1',
      'Aktivitas fisik tidak bermakna karena nilai RR < 1',
    ],
    c: 1,
    e: 'Nilai rasio < 1 menandakan faktor protektif; karena IK 95% (0,42–0,98) tidak melewati angka 1 dan p < 0,05, aktivitas fisik protektif bermakna. Nilai PR = 1,45 (> 1) namun IK 95% (0,92–2,28) MELINTASI angka 1 dan p = 0,11 (>= 0,05), sehingga belum bermakna secara statistik.',
    oe: [
      'Salah: RR < 1 adalah faktor protektif (menurunkan risiko), bukan faktor risiko; sedangkan PR 1,45 dengan CI melewati 1 tidak signifikan.',
      'Benar: RR = 0,65 dengan IK (0,42–0,98) di bawah 1 berarti protektif bermakna; PR = 1,45 dengan IK (0,92–2,28) melintasi 1 berarti tidak bermakna secara statistik.',
      'Salah: hasil pertama memiliki p = 0,038 (< 0,05) sehingga jelas signifikan.',
      'Salah: meskipun estimasi titik > 1, rentang Confidence Interval yang melintasi angka 1 (0,92 sampai 2,28) menandakan H0 gagal ditolak.',
      'Salah: RR < 1 menunjukkan arah hubungan protektif (menurunkan risiko), bukan ketidaksignifikanan.',
    ],
  },
  // 20
  {
    topic: 'Desain Eksperimental — Pra, Quasi, vs True Experimental',
    v: 'Seorang peneliti ingin menguji efektivitas senam ergonomis untuk menurunkan nyeri punggung pekerja kantor. Pada Klinik A, peneliti membagi 60 pekerja secara acak ke kelompok senam vs kelompok kontrol edukasi saja. Pada Pabrik B, peneliti mengambil Gedung 1 sebagai kelompok senam dan Gedung 2 sebagai kelompok kontrol tanpa pengacakan karena alasan operasional. Desain eksperimen di Klinik A dan Pabrik B masing-masing adalah?',
    o: [
      'Quasi-experimental dan Pra-experimental',
      'True experimental dan Quasi-experimental',
      'Cohort prospektif dan Case-control',
      'Pra-experimental dan True experimental',
      'Field trial tanpa kontrol dan Community trial',
    ],
    c: 1,
    e: 'Menurut metodologi eksperimen: Pra-experimental (tanpa kelompok kontrol, tanpa randomisasi); Quasi-experimental (ADA kelompok kontrol, tetapi TIDAK ADA randomisasi); True experimental (ADA kelompok kontrol DAN ADA randomisasi).',
    oe: [
      'Salah: di Klinik A ada kontrol dan ada pengacakan sehingga sudah masuk True Experimental, sementara Pabrik B punya kelompok kontrol (bukan pra-experimental).',
      'Benar: Klinik A memenuhi kontrol + randomisasi (True Experimental), sedangkan Pabrik B punya kelompok kontrol tanpa randomisasi (Quasi-Experimental).',
      'Salah: keduanya memberikan intervensi senam oleh peneliti, jadi termasuk studi eksperimental, bukan observasional.',
      'Salah: klasifikasi keduanya tertukar; True experimental wajib memiliki kontrol sekaligus randomisasi.',
      'Salah: di Pabrik B jelas disebutkan terdapat kelompok kontrol pada Gedung 2.',
    ],
  },
  // 21
  {
    topic: 'Desain Eksperimental Berdasarkan Setting — Clinical vs Field vs Community vs CRT',
    v: 'Kementerian Kesehatan ingin menguji efektivitas vaksin dengue baru pada 4.000 anak sekolah sehat di populasi terbuka yang dibagi secara acak mendapat vaksin atau plasebo. Di sisi lain, peneliti lain menguji edukasi gizi berbasis sekolah dengan mengacak 20 kecamatan untuk mendapat intervensi atau tidak di tingkat populasi komunitas. Apakah desain kedua studi tersebut secara berturut-turut?',
    o: [
      'Clinical trial dan Case series',
      'Field trial (eksperimen individu sehat di lapangan) dan Cluster Randomized Trial / CRT (intervensi acak tingkat komunitas)',
      'Community trial non-acak dan Clinical trial',
      'Case-control dan Cohort prospektif',
      'Pra-experimental dan Ecological study',
    ],
    c: 1,
    e: 'Pembagian uji eksperimental berdasarkan populasi & setting: Clinical Trial = setting klinik/RS pada INDIVIDU SAKIT; Field Trial = setting lapangan/publik pada INDIVIDU SEHAT (misal uji vaksin); Community Trial = intervensi langsung pada KOMUNITAS; Cluster Randomized Trial (CRT) = community trial yang pengacakannya dilakukan per kelompok/klaster komunitas.',
    oe: [
      'Salah: clinical trial menargetkan pasien/individu yang sudah sakit di RS/klinik, sedangkan uji vaksin menyasar individu sehat.',
      'Benar: uji vaksin pada individu sehat di masyarakat = Field Trial; pengacakan per wilayah/komunitas (20 kecamatan) = Cluster Randomized Trial (CRT).',
      'Salah: pengacakan 20 kecamatan secara eksplisit menandakan CRT (bukan non-acak).',
      'Salah: keduanya bersifat eksperimental intervensi peneliti, bukan observasional.',
      'Salah: kedua penelitian tersebut menggunakan pengacakan terkontrol.',
    ],
  },
  // 22
  {
    topic: 'Blinding pada RCT — Single vs Double vs Triple Blind vs Open Trial',
    v: 'Dalam uji klinis obat antidepresan baru terhadap plasebo yang identik bentuk dan rasanya, baik pasien maupun dokter penilai skor depresi tidak mengetahui isi kapsulnya, sementara hanya panitia penyelenggara/tim pengolah data yang memegang kode acak tersebut. Desain eksperimental apakah ini, dan apa yang berubah jika panitia/penganalisis data juga dibuat tidak tahu?',
    o: [
      'Single blind; menjadi Double blind',
      'Double blind (standar baik RCT); menjadi Triple blind',
      'Open trial; menjadi Single blind',
      'Triple blind; menjadi Double blind',
      'Quasi-experimental; menjadi True experimental',
    ],
    c: 1,
    e: 'Tingkatan penyamaran RCT: Open trial (partisipan & peneliti tahu), Single blind (hanya partisipan tak tahu), Double blind (partisipan & peneliti/penilai sama-sama tak tahu — standar baik RCT), dan Triple blind (partisipan, peneliti, dan panitia/penganalisis data semua tak tahu).',
    oe: [
      'Salah: pada skenario awal dokter penilai juga tidak tahu (bukan hanya partisipan), sehingga sudah Double blind.',
      'Benar: pasien + peneliti tidak tahu = Double blind; bila panitia/penganalisis data juga disamarkan = Triple blind.',
      'Salah: Open trial adalah uji terbuka di mana peneliti dan partisipan sama-sama tahu jenis intervensinya.',
      'Salah: pada kondisi awal panitia memegang kode acak (tahu), jadi masih Double blind, belum Triple blind.',
      'Salah: randomisasi menentukan True vs Quasi, sedangkan blinding mengurangi bias pengukuran/performa.',
    ],
  },
  // 23
  {
    topic: 'Evidence-Based Medicine — Meta-Analysis vs Systematic Review',
    v: 'Seorang dokter bedah saraf menyusun panduan cedera otak traumatik. Ia menemukan dua publikasi: Publikasi 1 merangkum dan menelaah secara kualitatif beberapa RCT sejenis tanpa menggabungkan angkanya secara statistik, sedangkan Publikasi 2 menggabungkan data mentah hasil 14 RCT secara kuantitatif statistik menjadi satu efek gabungan (pooled effect). Apakah nama kedua publikasi tersebut pada piramida EBM?',
    o: [
      'RCT dan Kohort prospektif',
      'Systematic Review (kualitatif) dan Meta-Analysis (kuantitatif, level puncak)',
      'Meta-Analysis dan Systematic Review',
      'Case Study dan Case Series',
      'Narrative review dan Cross-sectional',
    ],
    c: 1,
    e: 'Keduanya merupakan penelitian sekunder (mengolah studi primer). Systematic Review meninjau dan merangkum beberapa penelitian sejenis secara sistematis-kualitatif; Meta-Analysis melakukan perhitungan statistik kuantitatif (misal forest plot) menggabungkan hasil berbagai RCT dan menempati puncak tertinggi EBM.',
    oe: [
      'Salah: RCT dan kohort merupakan studi primer langsung pada subjek manusia, bukan telaah gabungan beberapa studi.',
      'Benar: perangkuman sistematis tanpa penggabungan angka statistik = Systematic Review; penggabungan kuantitatif statistik beberapa RCT = Meta-Analysis.',
      'Salah: definisi antara keduanya tertukar — Meta-Analysis justru yang melakukan perhitungan statistik kuantitatif.',
      'Salah: case study dan case series menempati bagian bawah piramida bukti deskriptif.',
      'Salah: narrative review bersifat tidak sistematis dan bukan standar bukti tinggi EBM.',
    ],
  },
  // 24
  {
    topic: 'Piramida EBM — Bukti Terbaik untuk Pertanyaan Etiologi/Harm dan Prognosis',
    v: 'Dokter ingin menelaah jurnal tentang prognosis jangka panjang dan bahaya paparan asap limbah merkuri pada ibu hamil (Etiologi/Harm). Mengingat tidak etis melakukan RCT memaparkan merkuri ke ibu hamil, desain studi primer apakah yang menempati posisi tertinggi dan paling sesuai pada piramida EBM untuk menjawab pertanyaan Etiologi/Harm dan Prognosis tersebut?',
    o: [
      'Case Report 1 pasien',
      'Cohort Study (Studi Kohort)',
      'Animal/Laboratory Study',
      'Case-Control Study di atas Cohort',
      'Randomized Controlled Trial wajib dilakukan',
    ],
    c: 1,
    e: 'Dalam piramida EBM: RCT menjawab pertanyaan Diagnosis dan Terapi; sementara untuk pertanyaan Etiologi/Harm dan Prognosis (di mana intervensi paparan berbahaya tidak etis diacak), desain terbaik adalah Cohort Study (baru kemudian Case-Control atau Case Series bila tidak ada Cohort).',
    oe: [
      'Salah: Case Report hanya digunakan untuk prognosis/etiologi bila sama sekali tidak ditemukan studi Cohort maupun Case-Control.',
      'Benar: Cohort Study merupakan desain studi primer terbaik untuk menjawab pertanyaan Etiologi/Harm dan Prognosis serta riwayat alamiah penyakit.',
      'Salah: studi hewan/laboratorium berada di dasar piramida EBM karena belum diuji langsung pada populasi manusia.',
      'Salah: dalam hierarki EBM, kekuatan bukti Case-Control berada di bawah studi Cohort (dipakai jika Cohort sulit dilakukan).',
      'Salah: mengacak ibu hamil untuk terpapar merkuri melanggar keras prinsip bioetika Non-Maleficence.',
    ],
  },
  // 25
  {
    topic: 'Uji Diagnostik — Perhitungan Spesifisitas & False Positive Rate',
    v: 'Dinas Kesehatan mengevaluasi alat Rapid Test HIV baru terhadap baku emas Western Blot pada 400 subjek: 100 orang benar sakit HIV+ dan 300 orang benar sehat HIV-. Dari 300 subjek sehat tersebut, Rapid Test memberi hasil negatif pada 270 orang dan positif pada 30 orang. Berapakah nilai Spesifisitas dan False Positive Rate (FPR) alat tersebut secara berturut-turut?',
    o: [
      'Spesifisitas 80%; FPR 20%',
      'Spesifisitas 90% (270/300); FPR 10% (30/300)',
      'Spesifisitas 75%; FPR 25%',
      'Spesifisitas 10%; FPR 90%',
      'Spesifisitas 67,5%; FPR 32,5%',
    ],
    c: 1,
    e: 'Spesifisitas (DBD = d / (b + d)) adalah kemampuan tes memberi hasil (-) pada semua subjek sehat = TN / (FP + TN) = 270 / (30 + 270) = 270 / 300 = 90%. Sedangkan False Positive Rate = FP / Total Sehat = 30 / 300 = 10% (= 1 - Spesifisitas).',
    oe: [
      'Salah: data tidak menyebutkan hasil tes pada 100 pasien HIV+ sehingga 80% dan 20% bukan rasio yang dapat dihitung dari kelompok sehat.',
      'Benar: dari 300 subjek sehat (b+d), 270 negatif benar (d) -> Spesifisitas = 270/300 = 90%, dan 30 positif palsu (b) -> FPR = 30/300 = 10%.',
      'Salah: 75% (300/400) hanya mencerminkan proporsi subjek sehat dalam sampel studi, bukan spesifisitas alat.',
      'Salah: nilainya terbalik — 10% adalah angka positif palsu, sedangkan 90% adalah spesifisitas.',
      'Salah: 270/400 membagi TN dengan total seluruh populasi (termasuk yang sakit), bukan total subjek sehat (b+d).',
    ],
  },
  // 26
  {
    topic: 'Uji Diagnostik — Sensitivitas, PPV & NPV Lengkap',
    v: 'Uji validasi rapid test antibodi Sifilis dilakukan pada 1.000 subjek memakai baku emas TPHA. Sebanyak 300 orang TPHA (+), di mana 240 orang positif pada rapid test dan 60 negatif. Sementara dari 700 orang TPHA (-), sebanyak 140 positif pada rapid test dan 560 negatif. Berapakah berturut-turut nilai Sensitivitas, PPV, dan NPV alat baru ini?',
    o: [
      'Sensitivitas 63%, PPV 80%, NPV 90%',
      'Sensitivitas 80% (240/300), PPV 63,2% (240/380), NPV 90,3% (560/620)',
      'Sensitivitas 80%, PPV 90%, NPV 63%',
      'Sensitivitas 20%, PPV 80%, NPV 80%',
      'Sensitivitas 56%, PPV 24%, NPV 38%',
    ],
    c: 1,
    e: 'Tabel 2×2: TP (a)=240, FP (b)=140, FN (c)=60, TN (d)=560. Sensitivitas (ACA) = a/(a+c) = 240/300 = 80%; PPV (ABA) = a/(a+b) = 240/(240+140) = 240/380 = 63,2%; NPV (DCD) = d/(c+d) = 560/(60+560) = 560/620 = 90,3%.',
    oe: [
      'Salah: menukar nilai Sensitivitas (80%) dengan PPV (63,2%).',
      'Benar: Sensitivitas = 240/300 (80%), PPV = 240/(240+140) = 240/380 (63,2%), dan NPV = 560/(60+560) = 560/620 (90,3%).',
      'Salah: menukar posisi PPV dan NPV.',
      'Salah: 20% (140/700) adalah False Positive Rate, bukan sensitivitas.',
      'Salah: angka 56% dan 24% membagi sel tunggal dengan total keseluruhan 1.000 subjek, bukan baris/kolom masing-masing.',
    ],
  },
  // 27
  {
    topic: 'Uji Diagnostik — Skrining (SnNOut) vs Konfirmasi (SpPIn)',
    v: 'Dalam alur penapisan penyakit menular di masyarakat, dokter puskesmas ingin memilih Uji X (Sensitivitas 99%, Spesifisitas 65%) sebagai tes awal skrining di posbindu dan Uji Y (Sensitivitas 75%, Spesifisitas 99%) untuk tes konfirmasi lanjutan bagi yang hasil awalnya positif. Mengapa urutan pemilihan tes tersebut paling tepat?',
    o: [
      'Uji X meminimalkan positif palsu di awal',
      'Sensitivitas tinggi Uji X (SnNOut) memastikan hampir tidak ada penderita sakit yang terlewat saat skrining; Spesifisitas tinggi Uji Y (SpPIn) memastikan hasil positif akhir benar-benar menandakan sakit',
      'Uji Y harus dipakai duluan agar tidak ada yang terlewat',
      'Sensitivitas dan spesifisitas tidak berubah jika diurutkan paralel',
      'Uji berbiaya paling mahal wajib selalu dipakai untuk skrining massal',
    ],
    c: 1,
    e: 'Tes Skrining memerlukan Sensitivitas tinggi (meminimalkan False Negative; SnNOut = Sensitive test when Negative rules OUT). Tes Konfirmasi memerlukan Spesifisitas tinggi (meminimalkan False Positive; SpPIn = Specific test when Positive rules IN).',
    oe: [
      'Salah: tes dengan spesifisitas sedang (65%) justru masih meloloskan cukup banyak positif palsu yang kemudian disaring oleh tes konfirmasi.',
      'Benar: prinsip seri diagnostik memasang tes ber-sensitivitas tinggi di depan untuk menjaring semua kasus (SnNOut) lalu tes ber-spesifisitas tinggi untuk memastikan diagnosis (SpPIn).',
      'Salah: jika Uji Y (sensitivitas 75%) dipasang di awal, 25% penderita sebenarnya akan menghasilkan negatif palsu dan terlewat.',
      'Salah: pengujian paralel meningkatkan sensitivitas gabungan sementara pengujian seri meningkatkan spesifisitas gabungan.',
      'Salah: tes skrining massal justru harus mudah, cepat, aman, dan murah.',
    ],
  },
  // 28
  {
    topic: 'Uji Diagnostik — Dampak Prevalensi terhadap PPV & NPV',
    v: 'Sebuah alat tes cepat memiliki sensitivitas 95% dan spesifisitas 95%. Alat ini digunakan di Klinik VCT dengan prevalensi HIV 30%, dan juga digunakan untuk skrining mahasiswa baru asrama yang prevalensi HIV-nya hanya 0,2%. Bagaimana perubahan karakteristik alat ketika berpindah ke lingkungan mahasiswa baru?',
    o: [
      'Sensitivitas dan spesifisitas turun menjadi 0,2%',
      'PPV meningkat tajam menjadi 99%, sedangkan NPV turun drastis',
      'Sensitivitas dan spesifisitas tetap ~95% (sifat intrinsik alat), tetapi PPV di kampus turun jauh (banyak positif palsu) sementara NPV justru sangat tinggi mendekati 100%',
      'Baik PPV maupun NPV keduanya sama-sama turun drastis',
      'Tidak ada perubahan PPV karena prevalensi tidak memengaruhi nilai prediksi',
    ],
    c: 2,
    e: 'Sensitivitas dan Spesifisitas tidak dipengaruhi prevalensi penyakit (selama spektrum penyakit sebanding). Sebaliknya, PPV berbanding LURUS dengan prevalensi (prevalensi sangat rendah 0,2% -> PPV turun tajam karena jumlah false positive melebihi true positive), sedangkan NPV berbanding TERBALIK dengan prevalensi.',
    oe: [
      'Salah: sensitivitas dan spesifisitas adalah sifat intrinsik alat uji yang relatif konstan, tidak berubah mengikuti prevalensi.',
      'Salah: hubungan prevalensi dan PPV berbanding lurus (prevalensi rendah -> PPV rendah), bukan naik menjadi 99%.',
      'Benar: pada prevalensi sangat rendah (0,2%), proporsi orang sehat sangat mendominasi sehingga meski spesifisitas 95%, jumlah positif palsunya melampaui positif benar (PPV anjlok) sementara hasil negatif hampir pasti benar (NPV mendekati 100%).',
      'Salah: NPV justru meningkat saat prevalensi penyakit menurun.',
      'Salah: secara matematis (Teorema Bayes), PPV dan NPV sangat bergantung pada prevalensi (pre-test probability) populasi.',
    ],
  },
  // 29
  {
    topic: 'Uji Diagnostik — Likelihood Ratio & Pre-Test/Post-Test Probability',
    v: 'Sebuah pemeriksaan D-dimer kuantitatif memiliki sensitivitas 96% dan spesifisitas 40% dalam mengevaluasi pasien suspek emboli paru. Berapakah Negative Likelihood Ratio (LR-) pemeriksaan ini dan kegunaan klinis utamanya?',
    o: [
      'LR- = 1,6; kuat untuk menegakkan emboli paru',
      'LR- = 0,10 [(1 - 0,96) / 0,40]; nilai LR- sangat kecil (< 0,1) menjadikannya kuat untuk MENYINGKIRKAN (rule out) diagnosis bila hasil tes negatif',
      'LR- = 10,0; tidak berguna sama sekali secara klinis',
      'LR- = 0,60; wajib diikuti angiografi pada semua hasil negatif',
      'LR- = 2,4; hanya berguna bila spesifisitas 100%',
    ],
    c: 1,
    e: 'Rumus LR- = (1 - Sensitivitas) / Spesifisitas = (1 - 0,96) / 0,40 = 0,04 / 0,40 = 0,10. Nilai LR- <= 0,1 sangat menurunkan probabilitas pasca-tes sehingga hasil D-dimer negatif efektif menyingkirkan emboli paru pada pasien risiko rendah-sedang.',
    oe: [
      'Salah: 1,6 = 0,96 / (1 - 0,40) adalah nilai Positive Likelihood Ratio (LR+), yang lemah untuk menegakkan diagnosis.',
      'Benar: LR- = (1 - Sensitivitas) / Spesifisitas = 0,04 / 0,40 = 0,10; LR- <= 0,1 memberi pergeseran probabilitas besar untuk rule-out saat tes negatif.',
      'Salah: kebalikan rumus; 10,0 bukan LR- dari data tersebut.',
      'Salah: 0,60 hanya berasal dari (1 - 0,40) tanpa pembagian.',
      'Salah: nilai 2,4 tidak sesuai perhitungan formula Likelihood Ratio.',
    ],
  },
  // 30
  {
    topic: 'Uji Terapeutik — Perhitungan NNH & Interpretasi Klinis',
    v: 'Uji klinis membandingkan antikoagulan baru X terhadap plasebo selama 1 tahun pada 1.000 pasien fibrilasi atrium: insidensi perdarahan saluran cerna pada kelompok obat X sebesar 15% (EER) dan pada kelompok plasebo sebesar 5% (CER). Berapakah nilai Absolute Risk Increase (ARI) dan Number Needed to Harm (NNH) obat X?',
    o: [
      'ARI = 5%; NNH = 20',
      'ARI = 10% (0,10); NNH = 10 pasien',
      'ARI = 15%; NNH = 6,7 pasien',
      'ARI = 20%; NNH = 5 pasien',
      'ARI = 10%; NNH = 100 pasien',
    ],
    c: 1,
    e: 'ARI = |EER - CER| = |15% - 5%| = 10% = 0,10. NNH = 1 / ARI = 1 / 0,10 = 10 pasien. Artinya setiap mengobati 10 pasien dengan obat X selama 1 tahun, muncul 1 tambahan efek samping perdarahan saluran cerna dibanding plasebo.',
    oe: [
      'Salah: 5% adalah angka kejadian efek samping dasar di kelompok plasebo (CER), bukan selisih risiko ARI.',
      'Benar: ARI = 15% - 5% = 10% (0,10), sehingga NNH = 1 / 0,10 = 10 pasien.',
      'Salah: 15% adalah insidensi kelompok obat (EER) tanpa dikurangi kelompok kontrol plasebo.',
      'Salah: menjumlahkan 15% + 5% = 20% adalah keliru; ARI dihitung dari selisih mutlak |EER - CER|.',
      'Salah: kesalahan menggeser koma desimal pada 1 / 0,10.',
    ],
  },
  // 31
  {
    topic: 'Uji Terapeutik — Perbandingan Efisiensi & Keamanan Obat (NNT vs NNH)',
    v: 'Dokter penyakit dalam membandingkan 4 obat kandidat berdasarkan tabel uji klinis: Obat A (NNT=2, NNH=15), Obat B (NNT=8, NNH=3), Obat C (NNT=90, NNH=3), Obat D (NNT=18, NNH=1). Apabila efek samping serius keempat obat sebanding, manakah obat yang paling ideal dipilih dan mana yang paling buruk (tidak efisien sekaligus berisiko tinggi)?',
    o: [
      'Paling ideal Obat C; paling buruk Obat A',
      'Paling ideal Obat A (NNT paling kecil & NNH paling besar); paling buruk Obat C (NNT sangat tinggi = 90 sehingga tidak efisien menyembuhkan, NNH sangat kecil = 3 sehingga sangat berisiko efek samping)',
      'Paling ideal Obat D; paling buruk Obat B',
      'Paling ideal Obat B; paling buruk Obat D',
      'Semua obat sama karena NNT dan NNH tidak memengaruhi keputusan klinis',
    ],
    c: 1,
    e: 'Ingat prinsip uji terapeutik ("Hati Besar Aman, Takut Kecil Efektif"): semakin KECIL nilai NNT maka semakin efektif/efisien obat menyembuhkan (butuh sedikit pasien untuk 1 sembuh); semakin BESAR nilai NNH maka semakin aman obat (butuh banyak pasien baru timbul 1 efek samping). Obat A (NNT=2, NNH=15) paling unggul, sedangkan Obat C (NNT=90, NNH=3) butuh 90 pasien untuk 1 sembuh namun setiap 3 pasien sudah timbul 1 efek samping.',
    oe: [
      'Salah: terbalik — NNT 90 sangat tidak efisien dan NNH 3 berarti sangat sering memicu efek samping.',
      'Benar: Obat A memiliki NNT terkecil (2 -> paling efektif) dan NNH terbesar (15 -> paling aman); sebaliknya Obat C sangat tidak efisien (NNT=90) dan sangat berisiko efek samping (NNH=3).',
      'Salah: Obat D memiliki NNH=1 yang berarti nyaris setiap pasien mendapat efek samping.',
      'Salah: Obat B memiliki NNT dan NNH lebih buruk daripada Obat A.',
      'Salah: NNT dan NNH merupakan parameter farmakoekonomi-keamanan inti dalam telaah kritis RCT.',
    ],
  },
  // 32
  {
    topic: 'Perhitungan NNT dari EER & CER (Absolute Risk Reduction)',
    v: 'Sebuah RCT mengevaluasi antibiotik profilaksis pra-operasi terhadap infeksi luka operasi (ILO): angka ILO pada kelompok kontrol plasebo (CER) sebesar 12% dan pada kelompok antibiotik (EER) sebesar 4%. Berapakah Relative Risk Reduction (RRR) dan Number Needed to Treat (NNT) secara berturut-turut?',
    o: [
      'RRR = 8%; NNT = 8 pasien',
      'RRR = 66,7% [(12-4)/12]; ARR = 8%; NNT = 12,5 (dibulatkan 13 pasien)',
      'RRR = 33,3%; NNT = 25 pasien',
      'RRR = 8%; NNT = 25 pasien',
      'RRR = 50%; NNT = 4 pasien',
    ],
    c: 1,
    e: 'ARR = CER - EER = 12% - 4% = 8% (0,08). RRR = ARR / CER = 8% / 12% = 66,7%. NNT = 1 / ARR = 1 / 0,08 = 12,5 (~13 pasien perlu diberi profilaksis untuk mencegah 1 kejadian ILO).',
    oe: [
      'Salah: 8% adalah nilai ARR (Absolute Risk Reduction), bukan RRR; sedangkan 1/0,08 = 12,5, bukan 8.',
      'Benar: RRR = (CER - EER)/CER = 8%/12% = 66,7%; NNT = 1/ARR = 1/0,08 = 12,5 (~13 pasien).',
      'Salah: 33,3% adalah EER/CER (Relative Risk = 0,33), bukan RRR (1 - RR = 66,7%).',
      'Salah: NNT = 25 hanya jika ARR-nya 4%, padahal ARR = 12% - 4% = 8%.',
      'Salah: 4% adalah insidensi akhir kelompok intervensi (EER), bukan NNT.',
    ],
  },
  // 33
  {
    topic: 'Telaah Kritis Jurnal — Komponen VIA (Validity, Importance, Applicability)',
    v: 'Saat membaca artikel RCT obat gagal jantung baru di jurnal internasional, dokter memeriksa apakah alokasi acak dilakukan dengan penyamaran (concealed allocation), apakah kelompok dasar seimbang, apakah dilakukan double blinding, serta apakah drop-out < 20% dan dianalisis dengan Intention-to-Treat. Aspek telaah kritis EBM manakah yang sedang dinilai dokter?',
    o: [
      'Importance (besarnya NNT dan IK 95%)',
      'Validity (Validitas internal metodologi penelitian)',
      'Applicability (kemungkinan penerapan pada pasien lokal kita)',
      'Cost-minimization',
      'Ecological validity',
    ],
    c: 1,
    e: 'Dalam EBM VIA: Validity menilai apakah hasil penelitian benar secara metodologis (randomisasi, allocation concealment, kesetaraan baseline, blinding, follow-up lengkap, ITT); Importance menilai besar & presisi efek klinis (ARR, RRR, NNT, p-value, IK 95%); Applicability menilai apakah hasil relevan, tersedia, dan sesuai nilai pasien kita.',
    oe: [
      'Salah: Importance menilai besaran klinis efek terapi (RR, ARR, NNT, lebar CI 95%), bukan keutuhan metode randomisasi/blinding.',
      'Benar: seluruh pertanyaan tentang randomisasi, kesamaan karakteristik dasar, blinding, drop-out, dan analisis ITT menilai aspek Validity (validitas internal).',
      'Salah: Applicability menanyakan kesesuaian karakteristik pasien lokal, keterjangkauan biaya, dan nilai pasien terhadap terapi.',
      'Salah: cost-minimization adalah metode evaluasi farmakoekonomi, bukan pilar VIA telaah kritis.',
      'Salah: ecological validity bukan pilar tiga serangkai VIA standar telaah kritis EBM.',
    ],
  },
  // 34
  {
    topic: 'Aplikasi Uji Klinis — Perbedaan Efikasi vs Efektivitas',
    v: 'Dalam uji klinis teracak terkontrol ketat (RCT) di rumah sakit pendidikan dengan pemantauan kepatuhan minum obat tiap hari, regimen obat X mencapai kesembuhan 92%. Namun saat diterapkan di puskesmas dalam praktik sehari-hari di mana banyak pasien lupa jadwal minum obat dan stok sering terlambat, angka kesembuhan hanya 64%. Kedua ukuran hasil tersebut berturut-turut menggambarkan?',
    o: [
      'Efisiensi dan Reliabilitas',
      'Efikasi (Efficacy — dalam kondisi ideal terkontrol) dan Efektivitas (Effectiveness — dalam kondisi praktik dunia nyata)',
      'Efektivitas dan Efikasi',
      'Sensitivitas dan Spesifisitas',
      'Validitas eksternal dan Reliabilitas antar-penilai',
    ],
    c: 1,
    e: 'Efficacy (Efikasi) mengukur seberapa baik intervensi bekerja dalam kondisi riset ideal/terkontrol ketat; Effectiveness (Efektivitas) mengukur manfaat nyata intervensi ketika dijalankan pada situasi pelayanan kesehatan rutin sehari-hari; Efficiency mempertimbangkan manfaat berbanding sumber daya/biaya.',
    oe: [
      'Salah: efisiensi terkait perbandingan hasil dengan biaya/sumber daya, bukan sekadar ideal vs dunia nyata.',
      'Benar: hasil dalam kondisi uji klinis ketat ideal = Efikasi (Efficacy); hasil pada layanan rutin masyarakat = Efektivitas (Effectiveness).',
      'Salah: urutannya terbalik antara efikasi dan efektivitas.',
      'Salah: sensitivitas dan spesifisitas merupakan metrik akurasi alat uji diagnostik.',
      'Salah: reliabilitas antar-penilai mengukur konsistensi dua pengamat terhadap objek yang sama.',
    ],
  },
  // 35
  {
    topic: 'RCT — Intention-to-Treat (ITT) vs Per-Protocol Analysis',
    v: 'Dalam suatu RCT obat anti-obesitas, 20 dari 100 peserta di kelompok obat berhenti minum obat karena mual lalu beberapa beralih ke program kontrol, sementara semua peserta tetap dipantau berat badannya di akhir bulan ke-6. Mengapa analisis utama RCT mewajibkan metode Intention-to-Treat (menganalisis semua subjek di kelompok acak semula)?',
    o: [
      'Agar angka efek samping terlihat lebih kecil di jurnal',
      'Untuk mempertahankan keseimbangan hasil randomisasi (mencegah bias seleksi pasca-acak) dan menggambarkan efektivitas klinis nyata di praktik',
      'Karena analisis per-protocol tidak boleh menghitung nilai p',
      'Agar jumlah sampel berkurang menjadi lebih kecil',
      'Untuk menghapus data peserta yang mengalami efek samping',
    ],
    c: 1,
    e: 'Mengeluarkan peserta yang putus berobat (Per-Protocol saja) merusak kesetaraan awal hasil randomisasi dan sering melebih-lebihkan manfaat terapi (karena yang bertahan hanyalah peserta yang toleran/patuh). Intention-to-Treat mempertahankan struktur acak awal.',
    oe: [
      'Salah: ITT justru bersifat konservatif dan transparan terhadap efek samping/ketidakpatuhan, bukan mengecilkannya.',
      'Benar: ITT menjaga integritas keseimbangan randomisasi awal antar kelompok sehingga estimasi efek terhindar dari bias seleksi akibat drop-out dan mencerminkan praktik klinis nyata.',
      'Salah: per-protocol tetap menghitung nilai p, tetapi lebih berisiko bias karena hanya menganalisis yang patuh penuh.',
      'Salah: ITT justru mempertahankan seluruh 100% subjek yang teracak di awal studi.',
      'Salah: peserta yang berhenti akibat efek samping tetap dianalisis di kelompok awalnya dalam ITT.',
    ],
  },
  // 36
  {
    topic: 'Uji Klinis — Tujuan Allocation Concealment vs Blinding',
    v: 'Sebelum pengacakan dimulai di sebuah klinik, peneliti memasukkan alokasi kelompok A/B ke dalam amplop tertutup bernomor urut buram kedap cahaya yang hanya boleh dibuka setelah pasien resmi menandatangani informed consent dan dinyatakan memenuhi kriteria. Langkah ini disebut Allocation Concealment. Apakah perbedaannya dengan Blinding?',
    o: [
      'Tidak ada bedanya, keduanya sinonim persis',
      'Allocation concealment mencegah bias seleksi saat PENDAFTARAN agar perekrut tidak memengaruhi alokasi; Blinding menyamarkan perlakuan SETELAH alokasi agar tidak terjadi bias performa/penilaian',
      'Blinding dilakukan sebelum pendaftaran, sedangkan allocation concealment setelah studi selesai',
      'Allocation concealment hanya dipakai pada studi kasus-kontrol',
      'Blinding hanya menyamarkan nama penulis jurnal',
    ],
    c: 1,
    e: 'Allocation concealment dilakukan SEBELUM/SAAT penentuan kelompok sehingga perekrut tidak dapat menebak atau memanipulasi pasien masuk ke kelompok tertentu (mencegah selection bias). Blinding dilakukan SETELAH randomisasi selama studi berlangsung agar pasien/penilai tidak tahu perlakuan yang diterima (mencegah information/performance bias).',
    oe: [
      'Salah: keduanya berbeda waktu pelaksanaan dan jenis bias yang dicegah.',
      'Benar: Allocation concealment menjaga keacakan saat pendaftaran/rekruitmen (mencegah selection bias), sedangkan Blinding menyamarkan terapi pasca-randomisasi (mencegah performance/detection bias).',
      'Salah: urutannya terbalik — allocation concealment wajib terjadi sebelum/saat alokasi subjek, bukan setelah selesai.',
      'Salah: kasus-kontrol adalah studi observasional tanpa alokasi perlakuan oleh peneliti.',
      'Salah: penyamaran nama penulis jurnal adalah blind peer-review saat publikasi, bukan blinding uji klinis.',
    ],
  },
  // 37
  {
    topic: 'Desain Studi — Crossover Trial & Washout Period',
    v: 'Peneliti membandingkan efektivitas dua bronkodilator kerja cepat pada 24 pasien asma stabil. Minggu 1–2 kelompok A mendapat Obat 1 sementara kelompok B mendapat Obat 2; minggu 3 seluruh pasien hanya memakai terapi dasar tanpa kedua obat uji; minggu 4–5 kedua kelompok bertukar obat. Apakah tujuan krusial minggu ke-3 dalam desain Crossover Trial ini?',
    o: [
      'Sebagai masa tunggu hasil akreditasi klinik',
      'Sebagai washout period untuk menghilangkan efek sisa (carry-over effect) obat periode pertama sebelum pasien menerima obat periode kedua',
      'Untuk menginduksi serangan asma berat',
      'Sebagai masa seleksi ulang kriteria inklusi',
      'Untuk mengubah desain menjadi kasus-kontrol',
    ],
    c: 1,
    e: 'Desain Crossover membuat tiap subjek menjadi kontrol bagi dirinya sendiri. Washout period wajib diberikan di antara fase terapi 1 dan 2 (umumnya >= 5 kali waktu paruh obat) untuk menghilangkan efek farmakologis sisa (carry-over effect).',
    oe: [
      'Salah: jeda minggu ke-3 merupakan komponen metodologi farmakologis eksperimental, bukan administrasi klinik.',
      'Benar: jeda tanpa obat uji berfungsi sebagai washout period guna mencegah efek sisa terapi pertama mencemari hasil terapi kedua (carry-over bias).',
      'Salah: pasien tetap mendapat terapi pelega/dasar aman sesuai etika; tujuannya bukan mencetuskan serangan.',
      'Salah: kriteria inklusi tidak diseleksi ulang di tengah crossover trial.',
      'Salah: crossover tetap merupakan rancangan uji klinis eksperimental.',
    ],
  },
  // 38
  {
    topic: 'Validitas Internal vs Validitas Eksternal (Generalisasi)',
    v: 'Suatu RCT baru obat antihipertensi dilakukan sangat ketat hanya pada laki-laki usia 30–45 tahun tanpa penyakit penyerta di 1 RS pusat dengan kepatuhan sempurna (hasil p < 0,001, tanpa bias). Namun ketika dokter puskesmas ingin menerapkannya pada mayoritas pasiennya yang lansia wanita usia > 70 tahun dengan penyakit ginjal kronis, hasilnya diragukan. Dimensi kualitas studi manakah yang kuat dan mana yang terbatas pada RCT tersebut?',
    o: [
      'Validitas eksternal tinggi; Validitas internal rendah',
      'Validitas internal tinggi (bebas bias metodologis pada sampel uji), tetapi Validitas eksternal/generalisabilitas rendah untuk populasi lansia wanita berkomorbid',
      'Keduanya sama-sama rendah',
      'Reliabilitas rendah; Presisi nol',
      'Terjadi Recall bias berat',
    ],
    c: 1,
    e: 'Validitas Internal menilai kebenaran kesimpulan hubungan kausal di dalam kelompok subjek yang diteliti (bebas bias seleksi, informasi, confounding). Validitas Eksternal (generalisabilitas) menilai sejauh mana hasil dapat diterapkan ke populasi dunia nyata yang lebih luas/berbeda karakteristik.',
    oe: [
      'Salah: terbalik — kontrol ketat justru membuat validitas internal sangat kuat namun membatasi generalisasi ke populasi luar.',
      'Benar: desain RCT sangat ketat menghasilkan validitas internal tinggi, namun kriteria inklusi terlalu sempit (hanya pria muda sehat) menurunkan validitas eksternal bagi lansia/komorbid.',
      'Salah: validitas internal studi tersebut justru kuat karena randomisasi ketat dan tanpa bias.',
      'Salah: presisi tidak nol karena sampel menghasilkan p < 0,001.',
      'Salah: tidak ada wawancara retrospektif paparan lampau dalam RCT prospektif.',
    ],
  },
  // 39
  {
    topic: 'Desain Studi — Studi Ekologis & Ecological Fallacy',
    v: 'Sebuah analisis data nasional di 34 provinsi menemukan bahwa provinsi dengan rata-rata konsumsi garam per kapita paling tinggi juga memiliki angka kematian stroke paling tinggi (r = 0,78). Seorang penulis artikel langsung menyimpulkan bahwa setiap individu yang makan makanan asin di provinsi tersebut pasti terkena stroke akibat garam tersebut. Apakah desain studi dan kekeliruan interpretasinya?',
    o: [
      'Case-control; Berkson bias',
      'Studi ekologis (berbasis data agregat wilayah); Ecological fallacy (menarik kesimpulan tingkat individu dari data agregat populasi)',
      'Cohort prospektif; Lead-time bias',
      'RCT; Hawthorne effect',
      'Cross-sectional individu; Neyman bias',
    ],
    c: 1,
    e: 'Studi ekologis menggunakan unit pengamatan populasi/kelompok geografis (negara/provinsi/kota), bukan individu. Menarik kesimpulan hubungan kausal pada tingkat individu hanya berdasarkan korelasi tingkat kelompok berisiko melakukan kekeliruan logika Ecological Fallacy.',
    oe: [
      'Salah: tidak ada pemilihan pasien kasus vs kontrol secara individual; datanya berupa angka rata-rata provinsi.',
      'Benar: unit analisis provinsi adalah Studi Ekologis, dan menyamaratakan hubungan kelompok agregat menjadi pasti berlaku bagi tiap individu disebut Ecological Fallacy.',
      'Salah: bukan kohort prospektif individu dan bukan bias deteksi skrining (lead-time).',
      'Salah: tidak ada intervensi acak maupun perubahan perilaku akibat diamati.',
      'Salah: unit datanya agregat provinsi, bukan sampel individu cross-sectional.',
    ],
  },
  // 40
  {
    topic: 'Teknik Perhitungan Besar Sampel Sederhana & Koreksi Drop-Out',
    v: 'Peneliti menghitung besar sampel minimal untuk uji komparasi dua proporsi independen dan memperoleh hasil n = 85 pasien per kelompok. Berdasarkan pengalaman klinik sebelumnya, diperkirakan sekitar 15% pasien akan pindah alamat atau mengundurkan diri sebelum akhir penelitian. Berapakah total minimal pasien (kedua kelompok) yang harus direkrut di awal?',
    o: [
      '170 pasien',
      '200 pasien [2 × (85 / (1 - 0,15))]',
      '196 pasien [2 × (85 + 15% × 85)]',
      '100 pasien',
      '185 pasien',
    ],
    c: 1,
    e: 'Rumus koreksi drop-out per kelompok adalah n_awal = n_hitung / (1 - proporsi drop-out) = 85 / (1 - 0,15) = 85 / 0,85 = 100 pasien per kelompok. Untuk 2 kelompok (intervensi dan kontrol), total sampel = 2 × 100 = 200 pasien.',
    oe: [
      'Salah: 170 (2 × 85) belum memperhitungkan koreksi drop-out sehingga akhir studi kekurangan sampel.',
      'Benar: n_per_kelompok = 85 / (1 - 0,15) = 100 pasien; total 2 kelompok = 200 pasien agar setelah 15% drop-out tersisa tetap >= 85 per kelompok.',
      'Salah: menambahkan 15% secara langsung (85 × 1,15 = 97,75) adalah kesalahan rumus karena pengurangan 15% dari 97,75 menyisakan 83 pasien (< 85)!',
      'Salah: 100 pasien hanya cukup untuk 1 kelompok, bukan total dua kelompok.',
      'Salah: tidak sesuai dengan perhitungan koreksi proporsi dua kelompok.',
    ],
  },
  // 41
  {
    topic: 'Uji Klinis — Tahapan Uji Klinis Obat Baru (Fase I–IV)',
    v: 'Sebuah kandidat obat antivirus baru selesai lolos uji keamanan awal pada hewan coba. Pada tahap pertama uji manusia, peneliti memberikannya pada 30 sukarelawan sehat untuk melihat farmakokinetik, tolerabilitas dosis aman maksimal, dan toksisitas akut. Kemudian pada tahap lanjut setelah izin edar terbit, obat dipantau pada ribuan pengguna di masyarakat untuk mendeteksi efek samping sangat langka. Kedua tahap tersebut adalah?',
    o: [
      'Fase II dan Fase III',
      'Uji Klinis Fase I dan Uji Klinis Fase IV (Post-marketing surveillance)',
      'Uji Praklinis dan Fase II',
      'Fase III dan Fase I',
      'Fase 0 dan Fase II',
    ],
    c: 1,
    e: 'Fase I (20–80 sukarelawan sehat: keamanan, farmakokinetik, rentang dosis aman); Fase II (ratusan pasien: efikasi awal & dosis optimal); Fase III (ribuan pasien RCT: konfirmasi efikasi & efek samping sebelum registrasi/izin edar); Fase IV (post-marketing surveillance: keamanan jangka panjang & efek samping jarang setelah dipasarkan).',
    oe: [
      'Salah: Fase II berfokus pada pasien sakit (bukan sukarelawan sehat), dan Fase III dilakukan sebelum izin edar terbit.',
      'Benar: penilaian keamanan/dosis pertama pada puluhan sukarelawan sehat = Fase I; surveilans efek samping langka setelah obat beredar luas = Fase IV.',
      'Salah: uji praklinis dilakukan pada sel in vitro dan hewan coba, bukan pada manusia sehat.',
      'Salah: urutannya terbalik dari definisi fase uji klinis.',
      'Salah: uji dosis mikro (Fase 0) tidak menentukan dosis aman maksimal terapeutik maupun post-marketing surveillance.',
    ],
  },
  // 42
  {
    topic: 'Uji Diagnostik — Cut-Off Point & Trade-Off Sensitivitas-Spesifisitas',
    v: 'Pada penentuan titik potong (cut-off) kadar gula darah puasa untuk alat skrining baru diabetes melitus, peneliti menggeser nilai ambang diagnosis dari >= 126 mg/dL diturunkan menjadi >= 100 mg/dL agar lebih banyak kasus prediabetes/DM dini terjaring. Bagaimanakah dampak pergeseran titik potong ke angka lebih rendah tersebut terhadap kinerja alat?',
    o: [
      'Sensitivitas menurun dan spesifisitas meningkat',
      'Sensitivitas MENINGKAT (negatif palsu turun), tetapi Spesifisitas MENURUN (positif palsu meningkat)',
      'Baik sensitivitas maupun spesifisitas keduanya naik menjadi 100%',
      'Tidak berpengaruh pada kedua nilai tersebut',
      'Jumlah negatif palsu meningkat tajam',
    ],
    c: 1,
    e: 'Menurunkan ambang batas positif (cut-off lebih longgar) membuat lebih banyak orang sehat maupun sakit masuk kategori "tes positif", sehingga true positive bertambah (Sensitivitas naik, FN turun) namun false positive juga bertambah (Spesifisitas turun). Inilah trade-off kurva ROC.',
    oe: [
      'Salah: penurunan sensitivitas dan peningkatan spesifisitas terjadi jika titik potong digeser ke angka yang lebih TINGGI/ketat.',
      'Benar: melonggarkan batas positif menurunkan angka negatif palsu (Sensitivitas naik) namun mengorbankan spesifisitas karena positif palsu bertambah.',
      'Salah: pada dua distribusi yang tumpang tindih, menaikkan sensitivitas lewat geseran cut-off selalu disertai penurunan spesifisitas.',
      'Salah: penentuan cut-off pada kurva ROC secara langsung mengubah sensitivitas dan spesifisitas.',
      'Salah: negatif palsu justru berkurang karena lebih banyak kasus terjaring positif.',
    ],
  },
  // 43
  {
    topic: 'Pengendalian Perancu (Confounding) — Tahap Desain vs Analisis',
    v: 'Seorang peneliti menduga bahwa faktor usia tua merupakan variabel pengganggu (confounder) kuat pada studi hubungan pola konsumsi daging merah dengan kejadian kanker kolon. Apabila peneliti memutuskan untuk membatasi kriteria inklusi HANYA pada peserta berusia 50–55 tahun (atau memasangkan kasus dan kontrol seumuran), metode pengendalian confounding ini dilakukan pada tahap apa?',
    o: [
      'Tahap Analisis data menggunakan Regresi Logistik',
      'Tahap Desain penelitian melalui Restriksi (pembatasan kriteria) dan Matching (pemadanan)',
      'Tahap Publikasi dengan menghilangkan variabel usia dari tabel',
      'Tahap Pengambilan data secara Convenience',
      'Tahap Evaluasi ROC curve',
    ],
    c: 1,
    e: 'Pengendalian variabel perancu dapat dilakukan pada dua tahap: (1) Tahap DESAIN: Randomisasi (RCT), Restriksi (membatasi rentang kriteria subjek), dan Matching (memadankan kasus-kontrol); (2) Tahap ANALISIS: Stratifikasi (Mantel-Haenszel) dan Analisis Multivariat (Regresi Logistik/Linier Berganda).',
    oe: [
      'Salah: regresi logistik adalah metode pengendalian perancu di tahap analisis statistik setelah data terkumpul.',
      'Benar: membatasi rentang usia (Restriksi) dan memasangkan usia kasus-kontrol (Matching) sebelum pengumpulan data merupakan pengendalian confounding di tahap Desain.',
      'Salah: menyembunyikan variabel pengganggu di laporan justru merupakan reporting bias, bukan pengendalian perancu.',
      'Salah: convenience sampling justru memperburuk bias seleksi dan perancu.',
      'Salah: kurva ROC digunakan untuk evaluasi akurasi uji diagnostik.',
    ],
  },
  // 44
  {
    topic: 'Pertanyaan Klinis EBM — Formulasi PICO untuk Diagnosis & Terapi',
    v: 'Seorang dokter umum di klinik pratama bingung apakah penggunaan prokalsitonin serum lebih akurat dibanding CRP dalam membedakan pneumonia bakterial dan viral pada anak balita guna mengurangi peresepan antibiotik yang tidak perlu. Komponen "I" (Intervention/Index test) dan "C" (Comparison) pada formulasi PICO yang tepat adalah?',
    o: [
      'P = Pneumonia viral; I = Antibiotik; C = Anak balita',
      'I = Pemeriksaan prokalsitonin serum; C = Pemeriksaan CRP (atau baku emas/standar pembanding)',
      'I = Mengurangi antibiotik; C = Anak balita',
      'I = CRP; C = Pemberian oksigen',
      'I = Anak balita; C = Prokalsitonin',
    ],
    c: 1,
    e: 'Dalam pertanyaan diagnostik PICO: P (Patient/Population) = Anak balita dengan suspek pneumonia; I (Intervention / Index test) = Pemeriksaan prokalsitonin serum; C (Comparison) = Pemeriksaan CRP; O (Outcome) = Akurasi pembedaan pneumonia bakterial vs viral / penurunan resep antibiotik.',
    oe: [
      'Salah: komponen P adalah populasi pasiennya (anak balita suspek pneumonia), bukan antibiotik sebagai intervensi.',
      'Benar: tes indeks yang ingin dinilai adalah prokalsitonin (I), dibandingkan terhadap CRP (C), pada pasien balita suspek pneumonia (P) untuk akurasi diagnostik (O).',
      'Salah: mengurangi antibiotik adalah Outcome (O) yang diharapkan.',
      'Salah: pemberian oksigen tidak sedang dibandingkan dalam pertanyaan diagnostik dokter tersebut.',
      'Salah: anak balita adalah Population (P), bukan Index test.',
    ],
  },
  // 45
  {
    topic: 'Desain Studi — Uji Klinis Non-Inferioritas vs Superioritas',
    v: 'Sebuah obat oral baru untuk infeksi saluran kemih dibuat cukup diminum sekali sehari (sangat nyaman bagi pasien), dan diuji klinis terhadap antibiotik standar yang diminum 3 kali sehari. Tujuan peneliti bukanlah membuktikan angka kesembuhannya lebih tinggi daripada standar, melainkan memastikan efektivitasnya TIDAK LEBIH BURUK melebihi batas margin klinis tertentu (delta 5%). Jenis uji klinis apakah ini?',
    o: [
      'Superiority trial',
      'Non-inferiority trial',
      'Case-control retrospektif',
      'Pra-experimental tanpa kontrol',
      'Ecological study',
    ],
    c: 1,
    e: 'Non-inferiority trial bertujuan membuktikan terapi baru (yang unggul di kenyamanan dosis, keamanan, atau harga) memiliki efektivitas yang tidak kalah lebih buruk melebihi batas toleransi margin non-inferioritas (delta) dibanding terapi standar aktif.',
    oe: [
      'Salah: superiority trial bertujuan membuktikan obat baru secara statistik lebih unggul daripada plasebo atau standar.',
      'Benar: menguji bahwa obat baru yang lebih praktis tidak kalah melebihi batas margin delta dibanding standar aktif adalah ciri Non-inferiority Trial.',
      'Salah: bukan studi observasional retrospektif.',
      'Salah: tetap menggunakan kelompok pembanding aktif teracak dengan kontrol kuat.',
      'Salah: bukan studi agregat populasi.',
    ],
  },
  // 46
  {
    topic: 'Epidemiologi — Standardisasi Angka (Direct vs Indirect Standardization)',
    v: 'Kabupaten A yang berpenduduk mayoritas lansia pensiunan mencatat angka kematian kasar (CDR) 14 per 1.000 penduduk, sementara Kabupaten B yang didominasi mahasiswa dan pekerja muda mencatat CDR 5 per 1.000 penduduk. Apakah kesimpulan bahwa mutu layanan kesehatan di Kabupaten B jauh lebih baik daripada Kabupaten A sah secara epidemiologi?',
    o: [
      'Sah langsung karena CDR Kabupaten B lebih rendah hampir tiga kali lipat',
      'Tidak sah sebelum dilakukan Age-Adjustment / Standardisasi Umur karena perbedaan struktur usia (confounder) sangat mendistorsi Crude Death Rate',
      'Sah asalkan memakai data sekunder sensus',
      'Harus langsung dibandingkan menggunakan Case Fatality Rate DBD saja',
      'Kabupaten A mengalami KLB penyakit menular',
    ],
    c: 1,
    e: 'Angka kasar (Crude Rate) dipengaruhi struktur komposisi umur populasi. Sebelum membandingkan tingkat kematian antar dua wilayah dengan piramida umur berbeda, wajib dihitung Age-Adjusted Mortality Rate (Direct/Indirect Standardization / Standardized Mortality Ratio).',
    oe: [
      'Salah: membandingkan Crude Rate mentah dua populasi berstruktur usia sangat timpang akan menghasilkan kesimpulan keliru akibat confounding usia.',
      'Benar: struktur umur penduduk lansia vs usia muda wajib dikendalikan dengan Standardisasi Umur (SMR / Age-Adjusted Rate) sebelum menilai kinerja kesehatan wilayah.',
      'Salah: kualitas data sensus tidak menghapus perbedaan komposisi usia antar daerah.',
      'Salah: CFR penyakit tunggal tidak mewakili angka kematian umum seluruh penyebab.',
      'Salah: tingginya proporsi kematian pada lansia mencerminkan struktur demografi menua, bukan otomatis KLB.',
    ],
  },
  // 47
  {
    topic: 'Validitas & Reliabilitas Pengukuran — Random Error vs Systematic Error',
    v: 'Sebuah alat pengukur tekanan darah digital baru di klinik diuji berulang pada pasien yang sama (tenang) dan berturut-turut menunjukkan hasil: 142/92, 143/91, 142/92 mmHg. Namun saat dibandingkan dengan spigmomanometer air raksa terkalibrasi, tekanan darah sebenarnya adalah 122/82 mmHg. Bagaimana status akurasi dan presisi alat baru tersebut?',
    o: [
      'Akurat (valid) dan presisi (reliabel)',
      'Presisi tinggi (reliabel/konsisten saat diulang), tetapi tidak akurat (tidak valid karena ada systematic error +20/10 mmHg)',
      'Akurat tetapi tidak presisi',
      'Tidak akurat dan tidak presisi',
      'Bebas dari measurement bias',
    ],
    c: 1,
    e: 'Presisi (reliabilitas) = konsistensi hasil saat pengukuran diulang berulang-ulang (berkaitan dengan rendahnya random error). Akurasi (validitas) = kedekatan hasil ukur terhadap nilai sebenarnya yang terkalibrasi (terganggu oleh systematic error / bias kalibrasi).',
    oe: [
      'Salah: alat menyimpang konsisten +20/+10 mmHg dari nilai baku sebenarnya sehingga tidak akurat/tidak valid.',
      'Benar: angka pengukuran ulang sangat rapat konsisten (Presisi/Reliabilitas tinggi), tetapi bergeser jauh dari nilai asli (Akurasi/Validitas rendah akibat systematic error kalibrasi).',
      'Salah: justru tidak akurat terhadap nilai sebenarnya, namun sangat konsisten antar ulangan.',
      'Salah: variasi antar pengukuran hanya 1 mmHg menunjukkan presisinya sebenarnya baik.',
      'Salah: deviasi konstan +20 mmHg merupakan wujud nyata measurement/instrument bias.',
    ],
  },
  // 48
  {
    topic: 'Uji Diagnostik — Dampak Pengujian Paralel terhadap Sensitivitas & Spesifisitas',
    v: 'Untuk menyingkirkan kemungkinan cedera serius pada pasien trauma, IGD menjalankan dua tes skrining (Tes A dengan sensitivitas 85% dan Tes B dengan sensitivitas 80%) secara PARALEL (pasien dianggap positif bila SALAH SATU atau kedua tes positif). Apakah efek strategi PARALEL ini dibanding memakai 1 tes saja?',
    o: [
      'Sensitivitas gabungan menurun, spesifisitas gabungan meningkat',
      'Sensitivitas gabungan MENINGKAT (lebih kecil kemungkinan negatif palsu), tetapi Spesifisitas gabungan menurun dan biaya bertambah',
      'Keduanya sama-sama meningkat menjadi 99%',
      'Positif palsu hilang sama sekali',
      'Negative Predictive Value menurun drastis',
    ],
    c: 1,
    e: 'Strategi Paralel ("OR" rule: positif jika A+ atau B+) meningkatkan Sensitivitas gabungan [1 - (1-SenA)(1-SenB) = 1 - (0,15×0,20) = 97%] dan NPV, cocok untuk situasi gawat darurat agar kasus tidak terlewat, dengan konsekuensi Spesifisitas gabungan menurun (positif palsu naik). Berlawanan dengan strategi Seri ("AND" rule) yang menaikkan Spesifisitas.',
    oe: [
      'Salah: peningkatan spesifisitas dengan penurunan sensitivitas adalah ciri pengujian secara SERI ("AND" rule), bukan paralel.',
      'Benar: pengujian Paralel meningkatkan sensitivitas gabungan (85% dan 80% menjadi 97%) sehingga lebih aman mendeteksi kasus gawat darurat, tetapi menurunkan spesifisitas.',
      'Salah: spesifisitas gabungan pasti lebih rendah dari masing-masing spesifisitas tunggal pada uji paralel.',
      'Salah: positif palsu justru meningkat karena positif di salah satu tes saja sudah dihitung positif.',
      'Salah: karena sensitivitas naik dan negatif palsu turun, NPV justru meningkat.',
    ],
  },
  // 49
  {
    topic: 'Desain Studi — Nested Case-Control dalam Kohort',
    v: 'Sebuah penelitian kohort jangka panjang telah menyimpan sampel darah beku dari 20.000 peserta sehat sejak tahun 2015. Pada tahun 2026 tercatat 120 peserta terkena kanker pankreas. Karena biaya pemeriksaan biomarker genetik sangat mahal untuk 20.000 sampel, peneliti hanya memeriksa darah beku milik 120 pasien kanker tersebut dan 360 peserta kohort lain yang tetap sehat sebagai kontrol. Desain hibrid apakah ini?',
    o: [
      'Ecological study',
      'Nested Case-Control Study (Kasus-Kontrol Bersarang dalam Kohort)',
      'Cross-sectional dua tahap',
      'Quasi-experimental berpasangan',
      'Case series komunitas',
    ],
    c: 1,
    e: 'Nested Case-Control menempatkan desain kasus-kontrol di dalam populasi kohort yang sudah terdefinisi dan menyimpan data/spesimen sejak awal (sebelum sakit). Kelebihannya: hemat biaya laboratorium mahal sekaligus bebas dari recall bias dan masalah temporalitas kasus-kontrol tradisional.',
    oe: [
      'Salah: analisis dilakukan pada sampel darah individu, bukan agregat populasi wilayah.',
      'Benar: memilih kasus insiden dan kontrol dari dalam kohort berjalan serta memakai sampel biologis prospektif yang disimpan sebelumnya adalah Nested Case-Control Study.',
      'Salah: ada riwayat follow-up 2015–2026 dari kohort yang berjalan, bukan 1 titik potong lintang.',
      'Salah: peneliti tidak memberikan intervensi terapeutik apa pun.',
      'Salah: terdapat 360 subjek sehat pembanding yang diambil dari kohort yang sama.',
    ],
  },
  // 50
  {
    topic: 'Pengukuran Hubungan — Attributable Risk (AR) vs Population Attributable Risk (PAR%)',
    v: 'Dinas Kesehatan menghitung dua angka risiko hipertensi terkait konsumsi natrium tinggi: Attributable Risk Percent (AR%) sebesar 60%, sedangkan Population Attributable Risk Percent (PAR%) sebesar 25%. Apakah perbedaan makna praktis bagi program kesehatan masyarakat dari kedua angka tersebut?',
    o: [
      'AR% dan PAR% memiliki arti identik',
      'AR% (60%) adalah proporsi kejadian hipertensi pada KELOMPOK PENGONSUMSI GARAM TINGGI yang disebabkan garam tinggi; PAR% (25%) adalah proporsi TOTAL hipertensi di SELURUH POPULASI yang dapat dicegah bila paparan garam tinggi dihilangkan',
      'PAR% selalu lebih besar daripada AR%',
      'AR% mengukur fatalitas kasus sedangkan PAR% mengukur prevalensi',
      'PAR% hanya dihitung dari studi uji klinis acak',
    ],
    c: 1,
    e: 'Attributable Risk % [AR% = (Ie - Io)/Ie] berfokus pada beban berlebih di kelompok TERPAJAN saja. Population Attributable Risk % [PAR% = (Ip - Io)/Ip] memperhitungkan juga seberapa luas prevalensi pajanan tersebut di masyarakat total, sehingga sangat krusial bagi pembuat kebijakan menentukan dampak intervensi kesehatan masyarakat.',
    oe: [
      'Salah: AR% hanya menilai dampak pada individu terpajan, sedangkan PAR% menilai dampak pada seluruh populasi total (dipengaruhi prevalensi pajanan).',
      'Benar: AR% (60%) menggambarkan fraksi etiologis pada kelompok terpajan saja, sedangkan PAR% (25%) menunjukkan persentase total kasus populasi yang hilang jika faktor risiko garam tinggi dieliminasi di masyarakat.',
      'Salah: PAR% tidak mungkin lebih besar daripada AR% karena dalam populasi total ada juga kelompok tidak terpajan (kecuali 100% populasi terpajan).',
      'Salah: fatalitas kasus diukur dengan Case Fatality Rate (CFR).',
      'Salah: PAR% dihitung dari data epidemiologi observasional (kohort atau survei prevalensi faktor risiko populasi).',
    ],
  },
];

export const IKM_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
