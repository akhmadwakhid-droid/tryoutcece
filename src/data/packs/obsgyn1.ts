import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const OBSGYN1_CASES: CompactCase[] = [
  // 1
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 24 tahun datang ke puskesmas karena terlambat haid 6 minggu disertai mual pagi hari. Pada pemeriksaan inspekulo tampak mukosa serviks dan vagina berwarna kebiruan, serta pada pemeriksaan bimanual teraba segmen bawah rahim melunak. Manakah pasangan tanda kehamilan probable yang ditemukan pada pasien ini?',
    o: [
      'Chadwick sign dan Goodell sign',
      'Goodell sign dan Hartman sign',
      'Chadwick sign dan Hegar sign',
      'Hegar sign dan Braxton Hicks',
      'Linea nigra dan Hartman sign',
    ],
    c: 2,
    e: 'Chadwick sign adalah perubahan warna kebiruan pada serviks/vagina akibat hipervaskularisasi, sedangkan Hegar sign adalah melunaknya segmen bawah rahim. Goodell sign adalah melunaknya portio serviks, dan Hartman sign adalah perdarahan pasca implantasi.',
  },
  // 2
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 27 tahun, G1P0A0, hamil 38 minggu menjalani pemeriksaan pelvimetri klinis. Dokter meraba promontorium dan mendapatkan hasil konjugata diagonalis 11,5 cm. Berapakah estimasi konjugata vera pada pasien ini dan bagaimana interpretasinya?',
    o: [
      '11,5 cm, ukuran pintu atas panggul normal',
      '13 cm, ukuran pintu atas panggul luas',
      '9 cm, ukuran pintu atas panggul sempit',
      '8,5 cm, indikasi mutlak seksio sesarea',
      '10 cm, ukuran pintu atas panggul normal',
    ],
    c: 4,
    e: 'Konjugata vera (CV) dihitung dari Konjugata Diagonalis (CD) dikurangi 1,5 cm (11,5 - 1,5 = 10 cm). Rentang normal CV adalah 9,5–11 cm.',
  },
  // 3
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Pada pemeriksaan panggul seorang primigravida hamil 39 minggu, ditemukan pintu atas panggul berbentuk lonjong memanjang ke depan dengan diameter anteroposterior jauh lebih besar daripada diameter transversa (AP > TV). Jenis bentuk panggul apakah yang dimiliki pasien ini?',
    o: [
      'Android',
      'Ginekoid',
      'Anthropoid',
      'Platypelloid',
      'Assimilated pelvis',
    ],
    c: 2,
    e: 'Panggul Anthropoid memiliki karakteristik AP > TV. Ginekoid memiliki AP = TV (paling ideal), Android AP = TV dengan TV dekat sakrum, dan Platypelloid TV > AP.',
  },
  // 4
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 29 tahun, G2P1A0, hamil 39 minggu datang dalam fase aktif persalinan. Pada pemeriksaan dalam didapatkan bagian terbawah kepala berada tepat sejajar dengan spina ischiadica. Bagaimana kesetaraan penurunan kepala tersebut menurut bidang Hodge, sistem station, dan perlimaan?',
    o: [
      'Hodge III, station 0, perlimaan 2/5',
      'Hodge I, station -2, perlimaan 4/5',
      'Hodge III, station +1, perlimaan 1/5',
      'Hodge IV, station +2, perlimaan 0/5',
      'Hodge II, station -1, perlimaan 3/5',
    ],
    c: 0,
    e: 'Bidang Hodge III sejajar spina ischiadica, yang setara dengan station 0 dan perlimaan 2/5 (menandakan kepala sudah masuk panggul/engagement).',
  },
  // 5
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 22 tahun, G1P0A0, datang ke poliklinik untuk memastikan kehamilannya setelah hasil tes urine positif. Manakah temuan berikut yang merupakan tanda pasti (definitif) kehamilan?',
    o: [
      'Tampak linea nigra dan melunaknya serviks',
      'Tampak kantung gestasi pada USG',
      'Kadar β-hCG serum meningkat',
      'Amenorea dan mual muntah pagi hari',
      'Perdarahan bercak pasca implantasi',
    ],
    c: 1,
    e: 'Tanda definitif kehamilan meliputi ditemukannya DJJ (+), kantung gestasi (gestational sac) pada USG, dan gerakan janin yang teraba/terlihat pemeriksa (usia kehamilan >16 minggu).',
  },
  // 6
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 28 tahun datang untuk kontrol ANC pertama kali. Hari Pertama Haid Terakhir (HPHT) pasien adalah 10 Februari 2026 dengan siklus menstruasi teratur setiap 35 hari. Berdasarkan rumus Parikh, kapankah Hari Perkiraan Lahir (HPL) pasien tersebut?',
    o: [
      '24 Oktober 2026',
      '10 November 2026',
      '17 November 2026',
      '17 Desember 2026',
      '24 November 2026',
    ],
    c: 4,
    e: 'Rumus Parikh untuk siklus ≠ 28 hari: selisih siklus = 35 - 28 = +7 hari. Untuk HPHT Januari–Maret: Tanggal + (7 + selisih) = 10 + 14 = 24; Bulan + 9 = 2 + 9 = 11 (November) → 24 November 2026.',
  },
  // 7
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang ibu hamil G1P0A0 lupa HPHT-nya. Pada pemeriksaan fisik didapatkan tinggi fundus uteri (TFU) 28 cm dari tepi atas simfisis pubis. Berapakah taksiran usia kehamilan pasien dalam bulan dan minggu menurut rumus McDonald?',
    o: [
      '8,5 bulan atau 34 minggu',
      '7,5 bulan atau 30 minggu',
      '9 bulan atau 36 minggu',
      '7 bulan atau 28 minggu',
      '8 bulan atau 32 minggu',
    ],
    c: 4,
    e: 'Rumus McDonald: Usia dalam bulan = TFU × 2/7 = 28 × 2/7 = 8 bulan. Usia dalam minggu = TFU × 8/7 = 28 × 8/7 = 32 minggu.',
  },
  // 8
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Berdasarkan Permenkes No. 21 Tahun 2021 tentang pelayanan antenatal terpadu, seorang ibu hamil tanpa komplikasi wajib menjalani kunjungan ANC minimal 6 kali. Pada kunjungan manakah pemeriksaan wajib dilakukan oleh dokter untuk skrining faktor risiko kehamilan dan persalinan?',
    o: [
      'K3 dan K6',
      'K1 dan K2',
      'K1 dan K5',
      'K2 dan K6',
      'K1 dan K4',
    ],
    c: 2,
    e: 'Sesuai Permenkes No. 21 Tahun 2021, ANC minimal 6 kali (1x T1, 2x T2, 3x T3), dengan pemeriksaan dokter wajib minimal pada K1 (skrining risiko kehamilan) dan K5 (skrining risiko persalinan).',
  },
  // 9
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 25 tahun, G1P0A0, hamil 16 minggu datang untuk ANC. Pasien mengaku belum pernah sama sekali mendapatkan imunisasi Tetanus Toksoid (TT) sebelumnya. Dokter memberikan suntikan TT1 hari ini. Kapan jadwal minimal pemberian TT2 dan berapa lama masa perlindungannya?',
    o: [
      '4 minggu kemudian, perlindungan 3 tahun',
      '6 bulan kemudian, perlindungan 5 tahun',
      '1 tahun kemudian, perlindungan 10 tahun',
      '2 minggu kemudian, perlindungan 1 tahun',
      '6 minggu kemudian, perlindungan 5 tahun',
    ],
    c: 0,
    e: 'Jarak minimal TT1 ke TT2 adalah 4 minggu dengan masa perlindungan 3 tahun (TT3: jarak 6 bulan, proteksi 5 tahun; TT4: jarak 1 tahun, proteksi 10 tahun; TT5: jarak 1 tahun, proteksi 25 tahun/seumur hidup).',
  },
  // 10
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 30 tahun, G2P1A0, datang untuk konseling prakonsepsi. Pada kehamilan pertamanya, bayi yang dilahirkan mengalami anensefali (neural tube defect). Berapakah dosis suplementasi asam folat harian yang harus direkomendasikan untuk kehamilan berikutnya?',
    o: [
      '1000 mcg/hari',
      '400 mcg/hari',
      '2000 mcg/hari',
      '4000 mcg/hari',
      '800 mcg/hari',
    ],
    c: 3,
    e: 'Dosis standar asam folat ibu hamil adalah 400 mcg/hari, namun pada ibu dengan riwayat melahirkan bayi neural tube defect (NTD), dosis dinaikkan menjadi 4000 mcg/hari.',
  },
  // 11
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Seorang perempuan 29 tahun, G1P0A0, hamil 10 minggu datang untuk ANC. Sebelum hamil, berat badannya 75 kg dengan tinggi badan 160 cm (IMT 29,3 kg/m²). Berapakah target kenaikan berat badan total selama kehamilan yang dianjurkan untuk pasien ini?',
    o: [
      '6,81 – 11,35 kg',
      '2,5 – 4,5 kg',
      '4,99 – 9,08 kg',
      '11,35 – 15,89 kg',
      '12,7 – 18 kg',
    ],
    c: 0,
    e: 'IMT 29,3 kg/m² termasuk kategori overweight (25 – 29,9 kg/m²), sehingga target kenaikan BB total selama hamil adalah 6,81 – 11,35 kg.',
  },
  // 12
  {
    topic: 'ANC & Fisiologi Kehamilan',
    v: 'Saat melakukan pemeriksaan ANC pada ibu hamil 34 minggu, dokter meletakkan kedua tangan di sisi kanan dan kiri abdomen ibu untuk meraba bagian yang rata, keras seperti papan di sisi kiri, serta bagian-bagian kecil di sisi kanan. Manakah manuver Leopold yang sedang dilakukan dan apa tujuannya?',
    o: [
      'Leopold IV; menentukan penurunan kepala janin',
      'Leopold I; menentukan bagian janin di fundus',
      'Leopold III; menentukan bagian terbawah janin',
      'Osborn test; menentukan disproporsi sefalopelvik',
      'Leopold II; letak punggung janin',
    ],
    c: 4,
    e: 'Palpasi sisi kanan dan kiri abdomen merupakan Leopold II untuk menilai posisi/letak punggung dan bagian kecil (ekstremitas) janin.',
  },
  // 13
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan 26 tahun, G2P1A0, hamil 39 minggu datang ke puskesmas dengan keluhan mulas teratur sejak 4 jam lalu. Hasil pemeriksaan: pembukaan serviks 5 cm, presentasi belakang kepala, DJJ 144x/menit, tidak ada penyulit. Manakah kriteria berikut yang TIDAK termasuk syarat Asuhan Persalinan Normal (APN)?',
    o: [
      'Lama persalinan berlangsung lebih dari 24 jam',
      'Tidak ada komplikasi pada ibu maupun janin',
      'Presentasi belakang kepala',
      'Persalinan berlangsung spontan',
      'Usia kehamilan 37 minggu – 41 minggu 6 hari',
    ],
    c: 0,
    e: 'Syarat APN meliputi usia kehamilan cukup bulan (37–41 minggu 6 hari), spontan, presentasi belakang kepala, berlangsung < 18 jam, dan tanpa komplikasi ibu/janin.',
  },
  // 14
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan 23 tahun, G1P0A0, hamil 39 minggu datang ke kamar bersalin. Pada pemeriksaan dalam pukul 08.00 didapatkan pembukaan serviks 4 cm. Berdasarkan kurva Friedman, jika persalinan berjalan normal, fase apakah yang sedang dialami pasien saat pembukaan meningkat cepat dari 4 cm menuju 9 cm?',
    o: [
      'Persalinan kala I fase laten',
      'Kala I fase aktif dilatasi maksimal',
      'Persalinan kala II aktif',
      'Kala I fase aktif akselerasi',
      'Kala I fase aktif deselerasi',
    ],
    c: 1,
    e: 'Pada kurva Friedman, fase aktif dibagi menjadi akselerasi (3–4 cm), dilatasi maksimal (4–9 cm) di mana pembukaan berlangsung paling cepat, dan deselerasi (9–10 cm).',
  },
  // 15
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan 31 tahun, G3P2A0, hamil 40 minggu berada di ruang bersalin. Tiba-tiba pasien merasa ingin buang air besar hebat dan dorongan kuat untuk meneran. Pada inspeksi tampak perineum menonjol serta vulva dan sfingter ani membuka. Tindakan paling tepat yang segera dilakukan penolong adalah...',
    o: [
      'Langsung memimpin ibu untuk meneran kuat',
      'Melakukan episiotomi mediolateral rutin',
      'Memasang infus cairan kristaloid cepat',
      'Periksa dalam pastikan pembukaan lengkap',
      'Menyuntikkan oksitosin 10 IU IM segera',
    ],
    c: 3,
    e: 'Gejala DORAN, TEKNUS, PERJOL, VULKA merupakan tanda klinis Kala II, namun sebelum memimpin meneran wajib dilakukan pemeriksaan dalam (VT) untuk memastikan pembukaan serviks sudah lengkap (10 cm).',
  },
  // 16
  {
    topic: 'APN & Masa Nifas',
    v: 'Dalam mekanisme persalinan normal, setelah kepala janin mengalami fleksi dan mencapai dasar panggul, oksiput berputar ke arah simfisis pubis agar sutura sagitalis sejajar dengan diameter anteroposterior pintu bawah panggul. Tahap apakah yang dimaksud?',
    o: [
      'Engagement',
      'External rotation',
      'Descent',
      'Extension',
      'Internal rotation',
    ],
    c: 4,
    e: 'Urutan kardinal persalinan: Engagement → Descent → Flexion → Internal rotation (oksiput memutar ke anterior/simfisis) → Extension → External rotation → Expulsion.',
  },
  // 17
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan P2A0 baru saja melahirkan bayi secara spontan 15 menit yang lalu. Injeksi oksitosin 10 IU IM pertama sudah diberikan 1 menit pasca lahir, namun plasenta belum juga lepas dan tidak ada perdarahan aktif. Apakah langkah tatalaksana selanjutnya yang paling tepat?',
    o: [
      'Segera lakukan manual plasenta',
      'Memberikan misoprostol 800 mcg per rektal',
      'Melakukan kompresi bimanual interna',
      'Injeksi oksitosin 10 IU IM dosis kedua',
      'Melakukan tarikan kuat pada tali pusat',
    ],
    c: 3,
    e: 'Pada manajemen aktif Kala III, jika plasenta belum lahir dalam 15 menit setelah bayi lahir, berikan injeksi oksitosin 10 IU IM dosis kedua. Manual plasenta dilakukan jika plasenta belum lahir dalam 30 menit.',
  },
  // 18
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan P1A0 baru saja menyelesaikan Kala III persalinan dengan plasenta lahir lengkap. Pasien kini memasuki Kala IV. Bagaimana jadwal pemantauan tanda vital (tekanan darah, nadi), kontraksi uterus, dan perdarahan yang benar pada Kala IV?',
    o: [
      'Setiap 1 jam selama 4 jam pasca persalinan',
      'Setiap 15 menit pada jam pertama, lalu setiap 30 menit pada jam kedua',
      'Hanya dilakukan satu kali pada akhir jam kedua',
      'Setiap 5 menit pada jam pertama, lalu setiap 15 menit pada jam kedua',
      'Setiap 30 menit pada jam pertama, lalu setiap 60 menit pada jam kedua',
    ],
    c: 1,
    e: 'Pemantauan Kala IV (2 jam pasca plasenta lahir) dilakukan setiap 15 menit pada 1 jam pertama dan setiap 30 menit pada 1 jam berikutnya (suhu dipantau tiap 1 jam).',
  },
  // 19
  {
    topic: 'APN & Masa Nifas',
    v: 'Setelah persalinan spontan bayi dengan berat 3900 gram, dokter melakukan evaluasi jalan lahir. Ditemukan robekan yang mengenai mukosa vagina, kulit perineum, otot perineum, serta lebih dari 50% sfingter ani eksternal, namun sfingter ani internal dan mukosa rektum masih utuh. Apakah diagnosis dan tatalaksana yang tepat di puskesmas?',
    o: [
      'Ruptur perineum derajat IV; rujuk ke rumah sakit',
      'Ruptur perineum derajat IIIC; rujuk ke rumah sakit',
      'Ruptur perineum derajat IIIB; rujuk ke rumah sakit',
      'Ruptur perineum derajat II; jahit di puskesmas',
      'Ruptur perineum derajat IIIA; jahit di puskesmas',
    ],
    c: 2,
    e: 'Robekan mengenai >50% sfingter ani eksternal (EAS) tanpa melibatkan sfingter ani internal (IAS) adalah derajat IIIB. Ruptur derajat III dan IV harus dirujuk ke fasilitas kesehatan rujukan.',
  },
  // 20
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang dokter umum di puskesmas mendapati robekan perineum pasca persalinan yang hanya mengenai mukosa vagina dan otot perineum tanpa melibatkan sfingter ani. Apakah derajat ruptur dan tindakan yang harus dilakukan?',
    o: [
      'Derajat II, rujuk ke dokter spesialis obgyn',
      'Derajat I, observasi tanpa penjahitan',
      'Derajat II, lakukan penjahitan perineorafi di puskesmas',
      'Derajat IIIA, rujuk ke rumah sakit',
      'Derajat IIIA, lakukan penjahitan perineorafi di puskesmas',
    ],
    c: 2,
    e: 'Robekan yang mengenai mukosa vagina dan otot perineum tanpa mengenai sfingter ani adalah derajat II, yang merupakan kompetensi dokter umum untuk dilakukan perineorafi.',
  },
  // 21
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan 27 tahun, P1A0, datang untuk kunjungan nifas hari ke-7 (KF 2). Ibu tidak ada keluhan demam atau nyeri perut. Pada pemeriksaan fisik normal, di manakah seharusnya tinggi fundus uteri teraba dan jenis lochia apa yang diharapkan keluar?',
    o: [
      'Pertengahan pusat–simfisis pubis, lochia sanguilenta',
      'Tidak teraba di atas simfisis pubis, lochia serosa',
      'Setinggi simfisis pubis, lochia rubra',
      'Setinggi pusat, lochia rubra',
      '2 jari di bawah pusat, lochia alba',
    ],
    c: 0,
    e: 'Pada 1 minggu (hari ke-7) pasca salin, TFU normal berada di pertengahan pusat–simfisis pubis (berat ≈ 750 gr) dan cairan yang keluar adalah lochia sanguilenta (hari 3–7, kuning dengan darah + lendir).',
  },
  // 22
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang perempuan 30 tahun, P2A0, datang ke IGD pada hari ke-10 pasca persalinan dengan keluhan demam tinggi 39°C, nyeri perut bagian bawah, dan keluar cairan kekuningan berbau busuk dari vagina. Pada palpasi, TFU masih teraba 2 jari di bawah pusat dan nyeri tekan. Kemungkinan diagnosis yang paling tepat adalah...',
    o: [
      'Trombosis vena dalam',
      'Endometritis nifas',
      'Lochia serosa fisiologis',
      'Atonia uteri sekunder',
      'Mastitis puerperalis',
    ],
    c: 1,
    e: 'Demam tinggi, nyeri abdomen bawah, subinvolusi uteri, dan pus/lochia berbau busuk merupakan tanda bahaya nifas yang sangat mengarah pada endometritis.',
  },
  // 23
  {
    topic: 'APN & Masa Nifas',
    v: 'Seorang ibu P1A0 datang pada hari ke-5 pasca salin dengan keluhan masih keluar darah merah segar bergumpal dari vagina, bukan lochia yang memudar. Tidak ada demam dan tanda vital stabil. Kondisi apakah yang paling perlu dicurigai pada pasien ini?',
    o: [
      'Ruptur uteri',
      'Koagulopati bawaan',
      'Lochia rubra normal',
      'Endometritis',
      'Sisa plasenta',
    ],
    c: 4,
    e: 'Keluarnya darah merah segar (bukan lochia yang berubah warna sesuai fase) setelah hari ke-2 pasca salin patut dicurigai sebagai sisa plasenta (plasenta restan).',
  },
  // 24
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 25 tahun, G1P0A0, hamil 39 minggu sedang dipantau dengan partograf. Pukul 10.00 pembukaan serviks 5 cm (di garis waspada). Empat jam kemudian, pukul 14.00, pembukaan serviks hanya menjadi 6 cm sehingga plot pembukaan berada di antara garis waspada dan garis bertindak. Apakah diagnosis kondisi ini?',
    o: [
      'Persalinan normal',
      'Kala I fase aktif memanjang',
      'Persalinan presipitatus',
      'Fase laten memanjang',
      'Kala II memanjang',
    ],
    c: 1,
    e: 'Kemajuan dilatasi fase aktif <1,2 cm/jam pada nulipara atau grafik pembukaan berada di antara garis waspada dan garis bertindak menandakan Kala I fase aktif memanjang.',
  },
  // 25
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 32 tahun, G3P2A0, hamil 39 minggu telah memasuki pembukaan lengkap sejak 1,5 jam yang lalu. Ibu tidak menggunakan anestesi epidural. Kepala janin masih berada di Hodge III dan belum lahir. Termasuk kondisi apakah kasus ini?',
    o: [
      'Persalinan presipitatus',
      'Distosia bahu',
      'Fase deselerasi memanjang',
      'Kala II memanjang',
      'Kala II normal',
    ],
    c: 3,
    e: 'Batas Kala II normal tanpa anestesi epidural adalah maksimal 2 jam pada nulipara dan 1 jam pada multipara. Karena sudah 1,5 jam pada multipara, diagnosisnya adalah Kala II memanjang.',
  },
  // 26
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 24 tahun, G1P0A0, hamil 39 minggu datang dengan inersia uteri (his 2x dalam 10 menit, durasi 15 detik). Tidak ada CPD dan kesejahteraan janin baik. Dokter memutuskan melakukan augmentasi dengan 5 IU oksitosin dalam 500 cc D5%. Berapakah tetesan awal dan batas maksimal tetesan per menit (tpm) yang dianjurkan?',
    o: [
      'Mulai 10 tpm, dinaikkan 5 tpm tiap 15 menit, maksimal 60 tpm',
      'Mulai 20 tpm, dinaikkan 10 tpm tiap 15 menit, maksimal 60 tpm',
      'Mulai 4 tpm, dinaikkan 2 tpm tiap 30 menit, maksimal 20 tpm',
      'Mulai 8 tpm, dinaikkan 4 tpm tiap 15 menit, maksimal 40 tpm',
      'Mulai 12 tpm, dinaikkan 4 tpm tiap 30 menit, maksimal 32 tpm',
    ],
    c: 3,
    e: 'Teknik induksi/augmentasi uterotonika (5 IU oksitosin dalam 500 cc D5%): dimulai 8 tpm, dinaikkan 4 tpm setiap 15 menit (8 → 12 → 16 tpm, dst.) hingga tercapai his adekuat, maksimal 40 tpm.',
  },
  // 27
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 28 tahun, G1P0A0, mengalami Kala II memanjang. Pembukaan serviks lengkap, ketuban sudah pecah, presentasi belakang kepala di Hodge IV, dan DJJ 140x/menit. Ibu masih tampak bugar dan belum kelelahan, namun kepala belum juga lahir. Tindakan persalinan buatan manakah yang paling tepat?',
    o: [
      'Seksio sesarea segera',
      'Versi ekstraksi',
      'Induksi misoprostol',
      'Ekstraksi forceps',
      'Ekstraksi vakum',
    ],
    c: 4,
    e: 'Pada Kala II memanjang dengan janin sudah di Hodge III/IV dan presentasi kepala, bila ibu belum lelah (masih ada tenaga meneran), pilihan utamanya adalah ekstraksi vakum. Bila ibu sudah lelah, pilih ekstraksi forceps.',
  },
  // 28
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 30 tahun, G2P1A0, hamil 39 minggu telah dipimpin meneran selama 1,5 jam. Kepala janin masih berada di Hodge II (belum turun ke dasar panggul) meskipun his sangat kuat. Terdapat kaput suksedaneum besar dan molase derajat 3. Apakah tatalaksana yang paling tepat?',
    o: [
      'Augmentasi oksitosin',
      'Ekstraksi vakum',
      'Seksio sesarea',
      'Ekstraksi forceps',
      'Dorongan fundus',
    ],
    c: 2,
    e: 'Syarat ekstraksi vakum/forceps adalah kepala sudah berada di Hodge III/IV. Jika kepala masih di Hodge II disertai tanda obstruksi (kaput besar, molase berat), lakukan seksio sesarea.',
  },
  // 29
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 26 tahun, G1P0A0, hamil 31 minggu datang ke IGD dengan kontraksi teratur 3x/10 menit. Pemeriksaan dalam: pembukaan serviks 2 cm, ketuban utuh. Tidak ada demam, tidak ada perdarahan, TD 110/70 mmHg, dan DJJ 148x/menit. Manakah paket tatalaksana konservatif (ekspektan) yang paling tepat?',
    o: [
      'Deksametason + Nifedipin + MgSO₄ IV',
      'Deksametason tunggal + Misoprostol',
      'Terminasi kehamilan segera dengan SC',
      'Ampisilin 2 g IV + Oksitosin drip',
      'Observasi saja tanpa pemberian obat',
    ],
    c: 0,
    e: 'Pasien memenuhi syarat terapi ekspektan preterm (UK 24–34 minggu, pembukaan <4 cm, tanpa korioamnionitis/PE/perdarahan/gawat janin). Terapi meliputi kortikosteroid (deksametason 6 mg IM/12 jam x 4 dosis), tokolitik lini pertama (nifedipin), dan MgSO₄ loading 4 g IV untuk neuroproteksi. Antibiotik tidak dianjurkan bila tanpa PPROM/infeksi.',
  },
  // 30
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 29 tahun, G2P1A0, hamil 33 minggu datang dengan kontraksi preterm dan pembukaan 3 cm. Dokter ingin memberikan kortikosteroid untuk pematangan paru janin dengan sediaan Betametason. Bagaimana regimen dosis yang tepat?',
    o: [
      'Betametason 24 mg IM dosis tunggal',
      'Betametason 6 mg IM setiap 12 jam sebanyak 4 dosis',
      'Betametason 4 mg PO setiap 8 jam selama 3 hari',
      'Betametason 12 mg IV setiap 12 jam sebanyak 4 dosis',
      'Betametason 12 mg IM setiap 24 jam sebanyak 2 dosis',
    ],
    c: 4,
    e: 'Total dosis kortikosteroid maturasi paru adalah 24 mg dalam 48 jam. Untuk Betametason, sediaan yang diberikan adalah 12 mg IM setiap 24 jam sebanyak 2 dosis.',
  },
  // 31
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 27 tahun, G1P0A0, hamil 32 minggu mengalami ancaman persalinan preterm. Pasien sudah mendapat terapi tokolitik lini pertama, namun kontraksi masih berlangsung. Dokter berencana mengganti ke tokolitik lini kedua. Obat apakah yang dimaksud?',
    o: [
      'Terbutalin',
      'Ergometrin',
      'Misoprostol',
      'Nifedipin',
      'Oksitosin',
    ],
    c: 0,
    e: 'Tokolitik lini pertama adalah Nifedipin, sedangkan lini kedua adalah Terbutalin sulfat (1000 µg dalam 500 ml NaCl).',
  },
  // 32
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 31 tahun, G1P0A0, hamil 42 minggu datang untuk kontrol kehamilan tanpa tanda inpartu. USG menunjukkan AFI 4 cm (oligohidramnion) dan taksiran berat janin 3400 gram. Pada pemeriksaan dalam: pembukaan 1 cm, pendataran 40%, station -2, konsistensi serviks sedang, dan posisi serviks searah sumbu jalan lahir. Berapakah skor Bishop pasien ini dan apa tatalaksana selanjutnya?',
    o: [
      'Skor Bishop 4; berikan tokolitik',
      'Skor Bishop 8; tunggu persalinan spontan',
      'Skor Bishop 3; seksio sesarea segera',
      'Skor Bishop 5; lakukan pematangan serviks terlebih dahulu',
      'Skor Bishop 6; langsung induksi persalinan dengan oksitosin',
    ],
    c: 3,
    e: 'Skor Bishop: pembukaan 1 cm (1) + pendataran 40% (1) + station -2 (1) + konsistensi sedang (1) + posisi searah sumbu/tengah (1) = 5. Karena skor Bishop <6, lakukan pematangan serviks terlebih dahulu sebelum induksi.',
  },
  // 33
  {
    topic: 'Persalinan Lama, Preterm & Postterm',
    v: 'Seorang perempuan 28 tahun, G1P0A0, hamil 42 minggu datang ke IGD. Hasil USG menunjukkan Single Deepest Pocket (SDP) 1,5 cm dan CTG menunjukkan deselerasi lambat berulang. Apakah tatalaksana yang paling tepat pada kasus ini?',
    o: [
      'Induksi persalinan dengan oksitosin',
      'Pematangan serviks dengan misoprostol',
      'Observasi ulang CTG 6 jam lagi',
      'Amniotomi dan tunggu partus spontan',
      'Seksio sesarea segera',
    ],
    c: 4,
    e: 'Pada kehamilan postterm (≥ 42 minggu) dengan adanya indikasi obstetri berupa gawat janin (deselerasi lambat berulang) disertai oligohidramnion berat (SDP < 2 cm), tatalaksana yang tepat adalah seksio sesarea segera.',
  },
  // 34
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Seorang perempuan 33 tahun, G3P2A0, dengan riwayat DM gestasional melahirkan secara spontan. Setelah kepala bayi lahir, tampak kepala tertarik kembali ke perineum (turtle sign) dan bahu tidak kunjung lahir setelah 60 detik. Dokter segera memanggil bantuan. Manakah langkah manuver awal (immediate management) yang paling tepat dilakukan?',
    o: [
      'Manuver Woods Screw dan ekstraksi lengan posterior',
      'Manuver McRoberts dan penekanan suprapubik (Massanti)',
      'Melakukan dorongan fundus uteri',
      'Menarik kepala bayi sekuat tenaga sambil memutar leher',
      'Memposisikan ibu knee-chest dan rujuk',
    ],
    c: 1,
    e: 'Sesuai algoritma HELPERR untuk distosia bahu, manuver awal (immediate management) adalah McRoberts (fleksi kuat paha ke abdomen) dan penekanan suprapubik (Massanti), tanpa menarik/memutar leher dan tanpa fundal pressure.',
  },
  // 35
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Pada kasus distosia bahu, manuver McRoberts dan penekanan suprapubik telah dilakukan namun bahu anterior masih tertahan. Penolong kemudian memasukkan tangan ke vagina untuk mendorong bagian belakang bahu anterior ke arah dada janin (adduksi) guna memperkecil diameter bisakromial. Manuver apakah yang sedang dilakukan?',
    o: [
      'Manuver McRoberts',
      'Manuver Gaskin',
      'Manuver Woods Screw',
      'Manuver Massanti',
      'Manuver Rubin',
    ],
    c: 4,
    e: 'Manuver Rubin adalah penekanan intravaginal pada bahu anterior ke arah dada janin (adduksi) untuk mengurangi diameter bahu. Woods Screw memutar bahu posterior ke posisi oblik.',
  },
  // 36
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Seorang bayi baru lahir dengan riwayat persalinan sulit disertai distosia bahu tampak lengan kanannya menggantung lemah di sisi tubuh dalam posisi adduksi, rotasi internal, dan pronasi lengan bawah (waiter\'s tip). Komplikasi apakah yang dialami bayi tersebut?',
    o: [
      'Fraktur humerus',
      'Cerebral palsy',
      'Klumpke palsy',
      'Erb\'s palsy',
      'Dislokasi sendi bahu',
    ],
    c: 3,
    e: 'Cedera pleksus brakialis bagian atas (C5–C6) akibat traksi pada distosia bahu menyebabkan Erb\'s palsy dengan posisi khas waiter\'s tip.',
  },
  // 37
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Seorang perempuan 29 tahun, G2P1A0, hamil 39 minggu datang dalam fase aktif persalinan. Pada pemeriksaan dalam teraba mulut, hidung, pipi, dan dagu janin mengarah ke sakrum (dagu posterior). Janin hidup dengan DJJ 145x/menit. Apakah diagnosis dan rencana persalinan yang paling tepat?',
    o: [
      'Presentasi belakang kepala; persalinan pervaginam',
      'Presentasi wajah dagu posterior; lakukan seksio sesarea',
      'Presentasi bokong; lakukan versi luar',
      'Presentasi wajah dagu anterior; persalinan pervaginam',
      'Presentasi dahi; persalinan pervaginam',
    ],
    c: 1,
    e: 'Pada presentasi wajah dengan dagu posterior, janin tidak dapat lahir pervaginam karena kepala tidak dapat mengalami fleksi melewati simfisis pubis, sehingga indikasi seksio sesarea.',
  },
  // 38
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Seorang perempuan 30 tahun, G3P2A0, hamil 38 minggu datang dalam persalinan dengan pembukaan 5 cm. Pada pemeriksaan dalam teraba satu kaki janin menumbung di jalan lahir mendahului bokong (footling breech). Bagaimanakah tatalaksana persalinan yang paling aman?',
    o: [
      'Seksio sesarea',
      'Mendorong kaki janin kembali ke dalam uterus',
      'Induksi oksitosin agar cepat lahir',
      'Persalinan pervaginam dengan ekstraksi forceps',
      'Persalinan pervaginam dengan manuver Bracht',
    ],
    c: 0,
    e: 'Pada presentasi bokong, complete dan frank breech masih dapat dipertimbangkan pervaginam bila syarat terpenuhi, namun footling breech (bokong tidak sempurna/kaki menumbung) memiliki risiko tinggi prolaps tali pusat dan aftercoming head tersangkut, sehingga harus seksio sesarea.',
  },
  // 39
  {
    topic: 'Distosia Bahu & Malpresentasi',
    v: 'Seorang perempuan 27 tahun, G2P1A0, hamil 39 minggu baru saja mengalami ketuban pecah spontan di puskesmas. Tiba-tiba DJJ turun drastis menjadi 80x/menit. Pada pemeriksaan dalam teraba tali pusat keluar melewati kepala janin di vagina dan masih berdenyut. Apakah rangkaian tatalaksana awal yang paling tepat sebelum merujuk?',
    o: [
      'Dorong tali pusat kembali ke dalam uterus, berikan oksitosin, segera rujuk',
      'Posisikan ibu litotomi, lakukan amniotomi ulang, tunggu pembukaan lengkap',
      'Berikan O₂ 4–6 L/menit, posisikan ibu knee-chest, berikan tokolisis',
      'Lakukan ekstraksi vakum segera di puskesmas',
      'Berikan O₂ 2 L/menit, posisikan ibu miring kanan, pimpin meneran',
    ],
    c: 2,
    e: 'Pada prolaps tali pusat dengan pulsasi (+), berikan O₂ 4–6 L/menit, jangan memindahkan/mendorong tali pusat secara manual, posisikan ibu knee-chest (untuk mengurangi kompresi), berikan tokolisis untuk mengurangi kontraksi, dan segera rujuk untuk SC emergensi.',
  },
  // 40
  {
    topic: 'Perdarahan Antepartum',
    v: 'Seorang perempuan 32 tahun, G3P2A0, hamil 32 minggu datang ke IGD dengan keluhan keluar darah merah segar dari vagina secara tiba-tiba saat bangun tidur, tanpa disertai rasa nyeri perut. Tanda vital ibu stabil dan DJJ 148x/menit. Pada USG tampak plasenta menutupi seluruh ostium uteri internum. Apakah pemeriksaan gold standard untuk mengukur batas plasenta dan bagaimana tatalaksana saat ini?',
    o: [
      'CT-Scan abdomen; berikan oksitosin drip',
      'Pemeriksaan inspekulo; lakukan amniotomi',
      'Kuldosintesis; beri tokolitik lalu pulang',
      'MRI; kortikosteroid paru & konservatif',
      'Pemeriksaan dalam (VT); lakukan SC cito',
    ],
    c: 3,
    e: 'MRI merupakan gold standard pengukuran batas plasenta dengan OUI. Pada plasenta previa dengan ibu-janin stabil di usia kehamilan 28–36 minggu, lakukan pematangan paru (kortikosteroid) dan konfirmasi USG ulang pada UK 36 minggu (SC elektif di 36–38 minggu).',
  },
  // 41
  {
    topic: 'Perdarahan Antepartum',
    v: 'Seorang perempuan 35 tahun, G4P3A0, hamil 36 minggu dengan riwayat hipertensi kronis datang ke IGD karena nyeri perut hebat mendadak dan gerakan janin menghilang. Keluar darah berwarna merah kehitaman dari vagina. Pada palpasi, uterus teraba sangat keras seperti papan (tegang), TD 90/60 mmHg, nadi 116x/menit, dan DJJ tidak terdengar. Komplikasi sistemik akut apakah yang paling mengancam nyawa ibu pada kasus ini?',
    o: [
      'Koagulopati DIC obstetri',
      'Ruptur tuba fallopii',
      'Emboli udara masif',
      'Krisis tiroid berat',
      'Infeksi korioamnionitis',
    ],
    c: 0,
    e: 'Trias solusio plasenta (perdarahan kehitaman + nyeri hebat + uterus tegang/penurunan gerak janin) memicu aktivasi koagulasi sistemik yang berisiko tinggi menyebabkan DIC, selain syok hipovolemik dan atonia uteri.',
  },
  // 42
  {
    topic: 'Perdarahan Antepartum',
    v: 'Seorang perempuan 30 tahun, G2P1A0, hamil 31 minggu mengalami solusio plasenta derajat ringan setelah terjatuh. Saat di IGD, perdarahan pervaginam minimal, tanda vital ibu stabil, uterus tidak tegang, dan DJJ 144x/menit reaktif. Apakah tatalaksana yang paling tepat pada pasien ini?',
    o: [
      'Pulangkan pasien dengan analgesik oral',
      'Induksi persalinan dengan oksitosin',
      'Konservatif, pantau ketat, kortikosteroid',
      'Tindakan operasi histerektomi total',
      'Tindakan seksio sesarea cito segera',
    ],
    c: 2,
    e: 'Pada solusio plasenta dengan UK <34 minggu tanpa gangguan ibu maupun janin, lakukan tatalaksana konservatif (monitoring ketat, kortikosteroid pematangan paru, tokolitik bila ada kontraksi).',
  },
  // 43
  {
    topic: 'Perdarahan Antepartum',
    v: 'Seorang perempuan 28 tahun, G1P0A0, hamil 38 minggu sedang dalam fase laten persalinan. Tiba-tiba ketuban pecah spontan disertai perdarahan merah segar tanpa nyeri, dan pada saat yang sama DJJ turun drastis menjadi 65x/menit. Tes Kleihauer-Betke menunjukkan darah berasal dari sirkulasi janin. Apakah diagnosis dan tatalaksana segera yang paling tepat?',
    o: [
      'Ruptur uteri; laparotomi eksplorasi',
      'Vasa previa; seksio sesarea emergensi segera',
      'Plasenta akreta; manual plasenta',
      'Solusio plasenta; persalinan pervaginam',
      'Plasenta previa; observasi dan pematangan paru',
    ],
    c: 1,
    e: 'Perdarahan mendadak tanpa nyeri segera setelah ketuban pecah yang disertai bradikardia janin akut dan tes Kleihauer-Betke (+) (darah janin) merupakan tanda khas vasa previa. Tatalaksananya adalah SC emergensi segera.',
  },
  // 44
  {
    topic: 'Perdarahan Antepartum',
    v: 'Seorang perempuan 36 tahun, G4P3A0, dengan riwayat 3 kali seksio sesarea menjalani USG Doppler pada usia kehamilan 30 minggu. Ditemukan plasenta previa disertai gambaran banyak lakuna vaskular seperti "Swiss cheese appearance". Kemungkinan apakah yang dialami pasien dan bagaimana rencana persalinannya?',
    o: [
      'Plasenta previa marginalis; induksi UK 38 mgg',
      'Plasenta akreta; SC elektif + histerektomi',
      'Solusio plasenta; SC cito + manual plasenta',
      'Vasa previa; persalinan normal pervaginam',
      'Mola hidatidosa; tindakan kuretase tumpul',
    ],
    c: 1,
    e: 'Riwayat SC berulang + plasenta previa + gambaran USG Doppler "Swiss cheese appearance" khas untuk spektrum plasenta akreta/inkreta/perkreta. Tatalaksananya adalah SC elektif tanpa melepaskan plasenta dilanjutkan histerektomi total + resusitasi perdarahan.',
  },
  // 45
  {
    topic: 'Perdarahan Antepartum',
    v: 'Pada pemeriksaan patologi anatomi uterus pasca histerektomi dari kasus implantasi plasenta abnormal, ditemukan vili korialis telah menembus seluruh lapisan miometrium hingga mencapai lapisan serosa uterus. Apakah klasifikasi spesifik dari kondisi ini?',
    o: [
      'Plasenta perkreta',
      'Plasenta sirkumvalata',
      'Plasenta previa totalis',
      'Plasenta akreta',
      'Plasenta inkreta',
    ],
    c: 0,
    e: 'Plasenta akreta = vili sampai batas atas miometrium; plasenta inkreta = vili masuk ke dalam lapisan miometrium; plasenta perkreta = vili menembus seluruh lapisan otot hingga mencapai serosa.',
  },
  // 46
  {
    topic: 'Perdarahan Trimester 1',
    v: 'Seorang perempuan 24 tahun, G1P0A0, hamil 11 minggu datang ke IGD dengan perdarahan pervaginam sedang disertai nyeri perut hebat seperti kram. Pada pemeriksaan inspekulo tampak ostium uteri terbuka 1 cm dan terlihat jaringan konsepsi menonjol di kanalis servikalis, namun belum ada jaringan yang keluar. TFU sesuai usia kehamilan. Apakah diagnosis yang paling tepat?',
    o: [
      'Abortus imminens',
      'Abortus komplit',
      'Abortus insipiens',
      'Abortus inkomplit',
      'Missed abortion',
    ],
    c: 2,
    e: 'Ostium serviks terbuka, nyeri perut sedang–hebat, TFU sesuai UK, dan belum ada ekspulsi jaringan konsepsi adalah ciri khas abortus insipiens.',
  },
  // 47
  {
    topic: 'Perdarahan Trimester 1',
    v: 'Seorang perempuan 28 tahun, G2P1A0, hamil 14 minggu datang dengan perdarahan pervaginam banyak dan keluar gumpalan daging sejak 2 jam lalu. Pemeriksaan menunjukkan ostium serviks terbuka, teraba sisa jaringan, dan TFU lebih kecil dari usia kehamilan. Tanda vital stabil. Apakah tatalaksana evakuasi yang paling tepat?',
    o: [
      'Tirah baring total dan USG 4 minggu lagi',
      'Tidak perlu evakuasi, cukup beri tablet besi',
      'Tindakan laparotomi eksplorasi darurat',
      'Evakuasi AVM atau kuretase tajam',
      'Infus oksitosin 40 IU tanpa tindakan mekanis',
    ],
    c: 3,
    e: 'Pasien mengalami abortus inkomplit pada UK <16 minggu dengan perdarahan berat. Tatalaksananya adalah evakuasi jaringan dengan AVM atau kuretase.',
  },
  // 48
  {
    topic: 'Perdarahan Trimester 1',
    v: 'Seorang perempuan 26 tahun, G1P0A0, hamil 12 minggu datang dengan keluhan mual muntah hebat dan perdarahan pervaginam sedikit-sedikit. Pemeriksaan fisik: TD 130/80 mmHg, nadi 112x/menit, TFU teraba setinggi pusat (sekitar 20 minggu), DJJ (-). Kadar β-hCG sangat tinggi (>100.000 mIU/mL) dan USG menunjukkan gambaran "snowstorm appearance". Apakah diagnosis dan tatalaksana awal yang tepat?',
    o: [
      'Hiperemesis gravidarum; rehidrasi cairan',
      'Mola komplit; kuretase + pantau β-hCG',
      'Abortus imminens; anjurkan tirah baring',
      'Mola hidatidosa parsial; cukup observasi',
      'Kehamilan ektopik terganggu; salpingektomi',
    ],
    c: 1,
    e: 'TFU > UK, mual muntah hebat, β-hCG sangat tinggi (>100.000), tidak ada janin, dan "snowstorm appearance" adalah khas mola hidatidosa komplit. Tatalaksana: evakuasi dengan kuretase tumpul, PA semua jaringan, cegah hamil minimal 1 tahun, dan monitoring β-hCG berkala.',
  },
  // 49
  {
    topic: 'Perdarahan Trimester 1',
    v: 'Seorang perempuan pasca kuretase mola hidatidosa komplit sedang menjalani pemantauan kadar β-hCG serum setiap 2 minggu. Pada dua kali pemeriksaan berturut-turut, kadar β-hCG justru terus meningkat dan tes hCG urine tetap positif setelah 8 minggu pasca evakuasi. Apakah langkah selanjutnya yang harus dilakukan dokter?',
    o: [
      'Berikan pil KB kombinasi dan ulang tes 1 bulan',
      'Lanjutkan observasi tiap 2 bulan selama 1 tahun',
      'Tes kehamilan ulang karena mungkin hamil baru',
      'Rujuk tersier curiga PTG untuk kemoterapi',
      'Berikan terapi antibiotik spektrum luas oral',
    ],
    c: 3,
    e: 'Bila pasca evakuasi mola kadar β-hCG menetap atau naik pada 2 kali pemeriksaan berturut-turut, atau hCG urine tetap (+) setelah >8 minggu, curigai penyakit trofoblas ganas (koriokarsinoma) dan rujuk ke fasilitas tersier untuk kemoterapi.',
  },
  // 50
  {
    topic: 'Perdarahan Trimester 1',
    v: 'Seorang perempuan 29 tahun datang ke IGD puskesmas dengan keluhan nyeri perut kanan bawah mendadak yang sangat hebat setelah terlambat haid 7 minggu, disertai bercak darah dari vagina. Pemeriksaan fisik: tampak pucat, TD 80/50 mmHg, nadi 124x/menit, nyeri goyang porsio (+), dan cavum Douglas menonjol. Apakah tindakan awal yang paling tepat dilakukan di IGD puskesmas sebelum merujuk?',
    o: [
      'Berikan injeksi metotreksat intramuskular',
      'Berikan analgesik oral dan USG elektif besok',
      'Kristaloid RL/NaCl 500 mL/15 mnt lalu rujuk',
      'Observasi ketat tanda vital selama 6 jam',
      'Lakukan tindakan kuretase segera di puskesmas',
    ],
    c: 2,
    e: 'Trias amenorea + nyeri perut hebat + perdarahan pervaginam disertai syok, chandelier sign (+), dan cavum Douglas menonjol adalah Kehamilan Ektopik Terganggu (KET). Tatalaksana awal di FKTP adalah restorasi cairan kristaloid NaCl 0,9%/RL 500 ml dalam 15 menit pertama (atau 2 L dalam 2 jam pertama) dan segera rujuk ke RS untuk laparotomi.',
  },
];

export const OBSGYN1_QUESTIONS: Question[] = OBSGYN1_CASES.map((item, idx) => ({
  id: `obsgyn1-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
