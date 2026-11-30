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
    topic: 'Uji Normalitas — Pemilihan Uji Berdasarkan Besar Sampel',
    v: 'Peneliti mengukur kadar kolesterol LDL (mg/dL) pada 38 pasien dislipidemia sebelum analisis komparatif. Uji normalitas apakah yang paling tepat dipilih berdasarkan jumlah sampel dan berapa nilai p untuk menyatakan data terdistribusi normal?',
    o: [
      'Kolmogorov-Smirnov; p < 0,05',
      'Shapiro-Wilk (sampel < 50); data normal bila p >= 0,05',
      'Lilliefors (sampel < 50); data normal bila p < 0,05',
      'Chi-Square; p > 0,05',
      'Shapiro-Wilk; data normal bila p < 0,01',
    ],
    c: 1,
    e: 'Uji normalitas < 50 sampel memakai Shapiro-Wilk, 50–200 memakai Lilliefors, > 200 memakai Kolmogorov-Smirnov. Data dinyatakan normal bila p >= 0,05.',
    oe: [
      'Salah: Kolmogorov-Smirnov untuk sampel > 200 dan p < 0,05 berarti tidak normal.',
      'Benar: jumlah sampel 38 (< 50) memakai Shapiro-Wilk dan normal bila p >= 0,05.',
      'Salah: Lilliefors untuk sampel 50–200 dan batas normal adalah p >= 0,05.',
      'Salah: Chi-Square adalah uji hipotesis data nominal, bukan uji normalitas.',
      'Salah: p < 0,01 menandakan distribusi data tidak normal.',
    ],
  },
  // 2
  {
    topic: 'Uji Korelatif — Skala Ordinal vs Numerik (Somers D vs Spearman)',
    v: 'Seorang dokter meneliti hubungan tingkat keparahan akne vulgaris (Derajat Ringan, Sedang, Berat) dengan kualitas tidur (Buruk, Cukup, Baik) pada siswa asrama. Kedua variabel berskala kategorik ordinal berperingkat dan dokter ingin menilai asosiasi berarah antar dua variabel ordinal tersebut. Uji biometrik apakah yang paling akurat?',
    o: [
      'Chi-Square',
      'Uji Somers D (atau Gamma/Spearman untuk dua variabel ordinal)',
      'Uji Independent T-test',
      'Uji Korelasi Pearson',
      'Uji McNemar',
    ],
    c: 1,
    e: 'Sesuai matriks uji korelatif: dua variabel kategorik Ordinal (derajat ringan-sedang-berat vs kualitas tidur) paling akurat diuji dengan Somers D / Gamma / Spearman (Somers D khusus mengukur korelasi asimetris dua skala ordinal).',
    oe: [
      'Salah: Chi-Square untuk komparatif variabel Nominal tanpa memperhitungkan peringkat.',
      'Benar: hubungan dua skala kategorik ordinal berperingkat diuji paling akurat dengan Somers D (atau Gamma/Spearman).',
      'Salah: Independent T-test membandingkan rerata numerik 2 grup independen.',
      'Salah: Pearson khusus dua variabel numerik normal.',
      'Salah: McNemar adalah uji komparatif nominal berpasangan.',
    ],
  },
  // 3
  {
    topic: 'Uji Korelatif — Korelasi Pearson vs Spearman',
    v: 'Dokter puskesmas meneliti korelasi usia kehamilan ibu (minggu) dengan berat badan lahir bayi (gram) pada 50 subjek. Kedua variabel berskala rasio dan uji normalitas menunjukkan p = 0,150 pada keduanya. Uji statistik apakah yang paling tepat?',
    o: [
      'Uji Korelasi Spearman',
      'Uji Korelasi Pearson',
      'Uji Independent T-test',
      'Uji Chi-Square',
      'Uji Koefisien Kontingensi',
    ],
    c: 1,
    e: 'Mnemonik: "Nuri manusia biasa (Pearson); ketika tidak normal berubah menjadi Superman (Spearman)". Kedua variabel numerik normal (p = 0,150 >= 0,05) -> Korelasi Pearson.',
    oe: [
      'Salah: Spearman dipakai jika data numerik tidak normal (p < 0,05) atau ordinal.',
      'Benar: dua variabel numerik berdistribusi normal (p >= 0,05) memakai Korelasi Pearson.',
      'Salah: Independent T-test membandingkan rerata 2 kelompok, bukan korelasi.',
      'Salah: Chi-Square untuk variabel kategorik nominal.',
      'Salah: Koefisien kontingensi dipakai untuk korelasi dua variabel nominal.',
    ],
  },
  // 4
  {
    topic: 'Koefisien Korelasi (r) — Arah dan Kekuatan Hubungan',
    v: 'Dalam uji korelasi antara indeks massa tubuh (kg/m2) dengan skor kebugaran VO2 max, didapatkan p = 0,001 dan nilai r = -0,74. Bagaimanakah interpretasi paling tepat?',
    o: [
      'Tidak bermakna dengan korelasi sangat lemah berbanding lurus',
      'Bermakna (p < 0,05), arah negatif (berbanding terbalik), kekuatan korelasi KUAT (0,61–0,80)',
      'Arah berbanding lurus dengan kekuatan sangat kuat (0,81–1,00)',
      'Korelasi lemah berbanding terbalik (0,21–0,40)',
      'Nilai r negatif berarti tidak ada hubungan sama sekali',
    ],
    c: 1,
    e: 'Tanda (-) = berbanding terbalik; |r| 0,61–0,80 = kekuatan korelasi kuat; p = 0,001 (< 0,05) = bermakna secara statistik.',
    oe: [
      'Salah: p = 0,001 bermakna dan |r| = 0,74 termasuk kuat.',
      'Benar: p < 0,05 signifikan; tanda (-) berbanding terbalik; nilai 0,74 masuk rentang 0,61–0,80 (kuat).',
      'Salah: tanda (-) berbanding terbalik dan 0,74 belum masuk >= 0,81.',
      'Salah: rentang lemah hanya 0,21–0,40.',
      'Salah: r negatif tetap menunjukkan hubungan kuat dengan arah berlawanan (r = 0 yang berarti nihil).',
    ],
  },
  // 5
  {
    topic: 'Uji Komparatif — One-Way ANOVA vs Kruskal-Wallis',
    v: 'Peneliti membandingkan penurunan kadar kolesterol total (mg/dL) pada 3 kelompok diet berbeda di 3 desa berbeda (total 90 lansia, uji normalitas p = 0,250). Uji statistik apakah yang paling tepat?',
    o: [
      'Kruskal-Wallis',
      'One-Way ANOVA',
      'Independent T-test',
      'Repeated Measures ANOVA',
      'Friedman Test',
    ],
    c: 1,
    e: 'Lebih dari 2 kelompok tidak berpasangan (3 desa berbeda) dengan variabel numerik normal (p = 0,250 >= 0,05) diuji dengan One-Way ANOVA.',
    oe: [
      'Salah: Kruskal-Wallis dipakai jika > 2 kelompok tak berpasangan datanya tidak normal.',
      'Benar: komparasi numerik normal pada > 2 kelompok independen memakai One-Way ANOVA.',
      'Salah: Independent T-test hanya untuk tepat 2 kelompok.',
      'Salah: Repeated Measures ANOVA untuk > 2 kelompok berpasangan.',
      'Salah: Friedman Test adalah non-parametrik untuk > 2 kelompok berpasangan.',
    ],
  },
  // 6
  {
    topic: 'Uji Komparatif — Independent T-Test vs Wilcoxon',
    v: 'Studi 1 membandingkan TD sistolik (mmHg) antara kelompok ARB baru (n=40) vs obat standar (n=40) secara acak dengan normalitas p = 0,12. Studi 2 mengukur skor nyeri VAS pada 25 pasien yang sama sebelum dan sesudah terapi dengan normalitas selisih p = 0,008. Kedua uji hipotesisnya berturut-turut adalah?',
    o: [
      'Paired T-test dan Independent T-test',
      'Independent T-test dan Uji Wilcoxon',
      'Mann-Whitney dan Paired T-test',
      'Chi-Square dan McNemar',
      'One-Way ANOVA dan Friedman',
    ],
    c: 1,
    e: 'Studi 1: 2 kelompok tidak berpasangan numerik normal -> Independent T-test. Studi 2: 2 kelompok berpasangan numerik tidak normal (p < 0,05) -> Wilcoxon.',
    oe: [
      'Salah: studi 1 tidak berpasangan dan studi 2 tidak normal.',
      'Benar: 2 kelompok tak berpasangan normal = Independent T-test; 2 kelompok berpasangan tak normal = Wilcoxon.',
      'Salah: studi 1 normal (Independent T-test) dan studi 2 tak normal (Wilcoxon).',
      'Salah: Chi-Square dan McNemar khusus data kategorik nominal.',
      'Salah: ANOVA dan Friedman khusus > 2 kelompok.',
    ],
  },
  // 7
  {
    topic: 'Uji Komparatif Kategorik — Syarat Chi-Square vs Fisher',
    v: 'Peneliti menguji hubungan kebiasaan memakai masker (Selalu vs Jarang) dengan kejadian ISPA (Ya vs Tidak) pada 35 siswa SD. Pada tabel 2×2 terdapat 1 sel dengan nilai expected count sebesar 4. Uji apakah yang wajib digunakan?',
    o: [
      'Uji Chi-Square tetap wajib dipakai',
      'Uji Fisher (Fisher Exact Test)',
      'Uji McNemar',
      'Uji Kolmogorov-Smirnov',
      'Uji Mann-Whitney',
    ],
    c: 1,
    e: 'Syarat Chi-Square 2×2: n > 40, atau n = 20–40 dengan semua sel expected count > 5. Di sini n = 35 dan ada expected count = 4 (< 5) -> wajib Uji Fisher.',
    oe: [
      'Salah: syarat Chi-Square gagal karena n <= 40 dan ada expected count < 5.',
      'Benar: jika syarat expected count > 5 pada tabel 2×2 tidak terpenuhi, gunakan Uji Fisher.',
      'Salah: McNemar untuk data nominal 2 kelompok berpasangan.',
      'Salah: Kolmogorov-Smirnov untuk uji normalitas sampel > 200.',
      'Salah: Mann-Whitney untuk data ordinal atau numerik tak normal.',
    ],
  },
  // 8
  {
    topic: 'Uji Kategorik Berpasangan — McNemar vs Cochran',
    v: 'Klinik menilai perubahan status patuh cuci tangan (Patuh vs Tidak) pada 45 perawat yang sama pada 3 waktu (sebelum, 1 minggu sesudah, dan 3 bulan sesudah pelatihan), serta penelitian lain hanya 2 waktu (sebelum vs sesudah). Uji hipotesis untuk pengukuran 3 waktu dan 2 waktu tersebut adalah?',
    o: [
      'Friedman dan Wilcoxon',
      'Uji Cochran Q dan Uji McNemar',
      'Chi-Square dan Uji Fisher',
      'Repeated ANOVA dan Paired T-test',
      'Kruskal-Wallis dan Mann-Whitney',
    ],
    c: 1,
    e: 'Skala nominal dikotomus berpasangan: 2 waktu -> McNemar; > 2 waktu -> Cochran Q ("Nomi Chinta McD sampai makan 2x").',
    oe: [
      'Salah: Friedman dan Wilcoxon untuk skala ordinal/numerik tidak normal.',
      'Benar: nominal berpasangan > 2 kelompok = Cochran; nominal berpasangan 2 kelompok = McNemar.',
      'Salah: Chi-Square dan Fisher untuk kelompok independen (tidak berpasangan).',
      'Salah: Repeated ANOVA dan Paired T-test untuk data numerik normal.',
      'Salah: Kruskal-Wallis dan Mann-Whitney untuk kelompok independen.',
    ],
  },
  // 9
  {
    topic: 'Regresi — Regresi Linier vs Regresi Logistik',
    v: 'Peneliti membuat model prediksi pengaruh simultan HbA1c, lama sakit DM, dan usia terhadap: (1) kadar kreatinin serum (mg/dL, numerik), dan (2) kejadian kematian 1 tahun (Meninggal vs Hidup, kategorik). Uji multivariat yang tepat untuk (1) dan (2) adalah?',
    o: [
      'Korelasi Pearson dan Korelasi Spearman',
      'Regresi Linier dan Regresi Logistik',
      'Regresi Logistik dan Regresi Linier',
      'One-Way ANOVA dan Chi-Square',
      'Uji Friedman dan Uji Cochran',
    ],
    c: 1,
    e: 'Regresi memprediksi nilai variabel terikat: jika variabel terikat berskala NUMERIK -> Regresi Linier; jika berskala KATEGORIK -> Regresi Logistik.',
    oe: [
      'Salah: korelasi hanya menilai keeratan bivariat, bukan prediksi multivariat.',
      'Benar: outcome numerik memakai Regresi Linier, sedangkan outcome kategorik memakai Regresi Logistik.',
      'Salah: pasangan skala variabel terikatnya tertukar.',
      'Salah: ANOVA dan Chi-Square bukan model regresi multivariat.',
      'Salah: Friedman dan Cochran adalah uji komparatif berpasangan.',
    ],
  },
  // 10
  {
    topic: 'Bias Seleksi — Neyman Bias (Survivor Bias)',
    v: 'Studi kasus-kontrol hubungan merokok dengan infark miokard akut (IMA) hanya mengambil pasien IMA yang masih hidup di poli rawat jalan RS, sehingga perokok yang mengalami kematian mendadak sebelum tiba di RS tereksklusi dari studi. Bias seleksi apakah ini?',
    o: [
      'Berkson bias',
      'Neyman bias (Prevalence-Incidence / Survivor bias)',
      'Non-response bias',
      'Membership bias',
      'Recall bias',
    ],
    c: 1,
    e: 'Neyman bias terjadi saat individu yang sangat sakit/sudah meninggal atau sudah sembuh tereksklusi dari pemilihan sampel sehingga hasil penelitian melenceng.',
    oe: [
      'Salah: Berkson bias disebabkan pemilihan kasus-kontrol dari pasien rawat inap RS yang memiliki laju admisi berbeda.',
      'Benar: tereksklusinya pasien yang sudah meninggal (atau sembuh cepat) merupakan definisi Neyman / Survivor bias.',
      'Salah: non-response bias muncul jika subjek menolak berpartisipasi.',
      'Salah: membership bias terkait perbedaan karakteristik keanggotaan antar kelompok.',
      'Salah: recall bias merupakan bias informasi daya ingat masa lalu.',
    ],
  },
  // 11
  {
    topic: 'Bias Seleksi — Non-Response Bias vs Berkson Bias',
    v: 'Pada survei kepuasan daring klinik, dari 100 pasien hanya yang sangat puas yang mengisi sementara yang kecewa tidak mau mengisi (kepuasan tercatat 100%). Sementara pada studi RS lain, kontrol diambil dari pasien rawat inap penyakit lain yang ternyata juga berkaitan dengan paparan rokok. Kedua bias seleksi tersebut adalah?',
    o: [
      'Hawthorne effect dan Recall bias',
      'Non-response bias dan Berkson bias',
      'Observer bias dan Interviewer bias',
      'Publication bias dan Reporting bias',
      'Neyman bias dan Acquiescence bias',
    ],
    c: 1,
    e: 'Subjek menolak ikut serta -> Non-response bias. Kontrol pada case-control berbasis pasien rawat inap RS yang memiliki kondisi terkait paparan -> Berkson bias.',
    oe: [
      'Salah: Hawthorne dan Recall termasuk bias informasi, bukan seleksi.',
      'Benar: penolakan partisipasi yang timpang = Non-response bias; distorsi sampel rawat inap RS = Berkson bias.',
      'Salah: Observer dan Interviewer adalah bias dari pihak peneliti saat mengukur/wawancara.',
      'Salah: Publication dan Reporting adalah bias publikasi jurnal.',
      'Salah: Neyman terkait kematian kasus, Acquiescence terkait menjawab setuju tanpa kritis.',
    ],
  },
  // 12
  {
    topic: 'Bias Informasi — Observer Bias vs Detection Bias',
    v: 'Peneliti tanpa blinding cenderung mencatat tensi lebih rendah pada kelompok obat baru karena berharap hasilnya berhasil (1). Pada studi lain, kelompok obat diukur dengan tensimeter digital terkalibrasi sedangkan kelompok plasebo memakai tensimeter manual kendor (2). Jenis bias (1) dan (2) adalah?',
    o: [
      'Recall bias dan Hawthorne effect',
      'Observer bias dan Detection bias',
      'Interviewer bias dan Compliance bias',
      'Social desirability bias dan Acquiescence bias',
      'Selection bias dan Membership bias',
    ],
    c: 1,
    e: 'Distorsi akibat ekspektasi pribadi peneliti saat menilai data = Observer Bias. Perbedaan cara/alat pengumpulan data antarkelompok = Detection Bias.',
    oe: [
      'Salah: Recall dan Hawthorne berasal dari responden, bukan peneliti atau alat.',
      'Benar: harapan penilai memengaruhi pencatatan = Observer bias; perbedaan cara/alat ukur antar kelompok = Detection bias.',
      'Salah: Interviewer bias terkait sugesti wawancara; Compliance terkait ketaatan minum obat.',
      'Salah: Social desirability dan Acquiescence berasal dari sikap responden menjawab kuesioner.',
      'Salah: Selection dan Membership terjadi pada tahap pemilihan subjek awal.',
    ],
  },
  // 13
  {
    topic: 'Bias Informasi — Social Desirability & Publication Bias',
    v: 'Responden mengaku rajin olahraga tiap hari agar dipandang baik secara sosial padahal tidak (1). Sementara itu, dari 10 uji klinis suatu obat baru, hanya 7 studi yang signifikan yang diterbitkan di jurnal sedangkan 3 studi tidak signifikan tidak dipublikasikan (2). Kedua bias ini adalah?',
    o: [
      'Recall bias dan Neyman bias',
      'Social desirability bias dan Publication bias',
      'Acquiescence bias dan Analysis bias',
      'Hawthorne effect dan Berkson bias',
      'Interviewer bias dan Membership bias',
    ],
    c: 1,
    e: 'Menjawab agar diterima secara sosial = Social Desirability Bias. Jurnal cenderung hanya menerbitkan hasil signifikan = Publication Bias.',
    oe: [
      'Salah: Recall terkait lupa dan Neyman terkait eksklusi pasien meninggal.',
      'Benar: jawaban manis agar diterima sosial = Social Desirability Bias; hanya riset signifikan yang terbit = Publication Bias.',
      'Salah: Acquiescence adalah asal setuju tanpa membaca, Analysis adalah memilih data yang mendukung saat olah data.',
      'Salah: Hawthorne adalah perubahan perilaku nyata karena diamati.',
      'Salah: Interviewer berasal dari sugesti pewawancara.',
    ],
  },
  // 14
  {
    topic: 'Bias Informasi — Acquiescence Bias vs Compliance Bias',
    v: 'Responden kuesioner panjang asal menyetujui semua pernyataan tanpa membaca kritis (1). Di uji klinis lain, kelompok A patuh minum obat 95% sedangkan kelompok B sering lupa minum obat karena rasanya pahit (2). Kedua bias tersebut adalah?',
    o: [
      'Acquiescence bias dan Compliance bias',
      'Social desirability bias dan Detection bias',
      'Observer bias dan Berkson bias',
      'Analysis bias dan Publication bias',
      'Recall bias dan Selection bias',
    ],
    c: 0,
    e: 'Acquiescence bias = cenderung asal setuju tanpa kritis. Compliance bias = perbedaan ketaatan prosedur antar kelompok.',
    oe: [
      'Benar: asal menyetujui pernyataan kuesioner = Acquiescence bias; perbedaan ketaatan minum obat antar kelompok = Compliance bias.',
      'Salah: Social desirability terkait citra sosial; Detection terkait beda alat ukur.',
      'Salah: Observer dari peneliti penilai, Berkson dari sampel RS.',
      'Salah: Analysis dan Publication terjadi pada analisis statistik dan penerbitan.',
      'Salah: tidak terkait ingatan lampau maupun seleksi awal.',
    ],
  },
  // 15
  {
    topic: 'Pola Kejadian Epidemiologi — Sporadis, Endemis, Epidemi, Pandemi',
    v: 'Malaria di Papua menetap terus-menerus tak pernah menyentuh nol kejadian dalam waktu lama (1). Di Kecamatan Maju yang biasa 2 kasus DBD/bulan tiba-tiba melonjak jadi 45 kasus (2). Penyakit influenza baru menyebar serentak lintas negara dan benua (3). Ketiga pola ini adalah?',
    o: [
      'Sporadis – Pandemi – Endemis',
      'Endemis – Epidemi – Pandemi',
      'Epidemi – Endemis – Sporadis',
      'Re-emerging – Sporadis – Endemis',
      'Endemis – Sporadis – KLB lokal',
    ],
    c: 1,
    e: 'Endemis = konstan, tidak pernah nol dalam waktu lama ("never zero prevalence"); Epidemi = lonjakan tajam melebihi kebiasaan normal; Pandemi = menyebar lintas negara/benua.',
    oe: [
      'Salah: urutannya terbalik antara endemis, epidemi, dan pandemi.',
      'Benar: menetap konstan tak pernah nol = Endemis; lonjakan tajam lokal = Epidemi; lintas benua = Pandemi.',
      'Salah: lonjakan tajam bukan endemis.',
      'Salah: re-emerging adalah penyakit lama yang sempat hilang lalu muncul lagi.',
      'Salah: penyebaran lintas benua didefinisikan sebagai Pandemi.',
    ],
  },
  // 16
  {
    topic: 'Kriteria KLB — Permenkes 1501/2010 & Permenkes 1/2026',
    v: 'Rata-rata kasus diare di puskesmas bulan lalu adalah 15 kasus/bulan. Bulan ini dalam 3 minggu pertama tercatat lonjakan menjadi 35 kasus diare baru. Kriteria penetapan KLB manakah yang terpenuhi?',
    o: [
      'Rata-rata jumlah sakit per bulan meningkat > 2x lipat selama 1 tahun',
      'Penderita baru meningkat > 2x lipat dalam 1 bulan',
      'Kejadian sakit meningkat terus-menerus > 3 kurun waktu',
      'Case fatality rate meningkat > 50% dalam 1 kurun waktu',
      'Proportional rate penderita baru meningkat > 2x lipat',
    ],
    c: 1,
    e: 'Meskipun Permenkes 1501/2010 digantikan Permenkes 1/2026, 7 kriteria KLB tetap dipakai: 15 kasus -> 35 kasus baru dalam 1 bulan memenuhi kenaikan penderita baru > 2x lipat dalam 1 bulan.',
    oe: [
      'Salah: data hanya membandingkan 1 bulan terakhir, bukan tren rata-rata 1 tahun penuh.',
      'Benar: kenaikan dari 15 ke 35 kasus baru (> 2x lipat) dalam 1 bulan memenuhi kriteria KLB penderita baru naik > 2x dalam 1 bulan.',
      'Salah: tidak ada data peningkatan 3 kurun waktu berturut-turut.',
      'Salah: tidak ada data angka kematian (CFR).',
      'Salah: tidak ada data proporsi terhadap total seluruh penyakit.',
    ],
  },
  // 17
  {
    topic: 'Kriteria KLB Lainnya — Kenaikan 3 Kurun Waktu & CFR > 50%',
    v: 'Kasus DBD meningkat terus selama 3 minggu berturut-turut: Minggu 1 = 4 kasus, Minggu 2 = 9 kasus, Minggu 3 = 16 kasus, dengan kematian melonjak dari CFR 5% menjadi 18,75% pada minggu ke-3. Kriteria KLB manakah yang terpenuhi?',
    o: [
      'Munculnya penyakit baru yang belum pernah ada',
      'Kenaikan terus-menerus selama 3 kurun waktu berturut-turut dan peningkatan CFR > 50%',
      'Proportional rate naik 10%',
      'Belum KLB karena masih 16 kasus',
      'Sudah menjadi pandemi',
    ],
    c: 1,
    e: 'Kenaikan 3 minggu berturut-turut (4 -> 9 -> 16) dan kenaikan relatif CFR dari 5% ke 18,75% (> 50%) masing-masing memenuhi kriteria KLB.',
    oe: [
      'Salah: DBD sudah ada di periode sebelumnya.',
      'Benar: tren naik 3 kurun waktu berturut-turut serta lonjakan CFR > 50% memenuhi kriteria KLB.',
      'Salah: syarat proportional rate adalah naik >= 2x lipat.',
      'Salah: KLB ditetapkan bila minimal 1 kriteria terpenuhi tanpa menunggu angka ratusan.',
      'Salah: pandemi mencakup lintas negara/benua.',
    ],
  },
  // 18
  {
    topic: 'Tahap Investigasi KLB — Peran Dokter vs Dinas Kesehatan',
    v: 'Setelah menegakkan diagnosis kerja difteri dan memastikan kejadian memenuhi kriteria KLB, langkah operasional segera berikutnya yang wajib dilakukan dokter puskesmas sebelum Dinas Kesehatan turun melakukan studi analitik adalah?',
    o: [
      'Menerbitkan jurnal ilmiah terlebih dahulu',
      'Mengirim laporan cepat Form W1 ke Dinas Kesehatan dalam waktu <= 24 jam',
      'Menunggu rekap laporan bulanan LB1',
      'Menunggu Dinkes selesai uji statistik',
      'Hanya mengisi W2 bulan depan',
    ],
    c: 1,
    e: 'Tugas dokter/puskesmas di awal KLB: menentukan diagnosis -> tentukan KLB/bukan -> lapor Dinkes via Form W1 <= 24 jam. Selanjutnya Dinkes memimpin investigasi orang-tempat-waktu, hipotesis, analisis, dan intervensi.',
    oe: [
      'Salah: publikasi ilmiah bukan langkah kegawatan KLB.',
      'Benar: dokter/puskesmas wajib mengirim laporan awal Form W1 ke Dinkes <= 24 jam.',
      'Salah: laporan bulanan LB1 terlalu lambat untuk KLB.',
      'Salah: Dinkes baru turun setelah menerima laporan W1.',
      'Salah: W2 adalah laporan mingguan setelah W1 dikirim.',
    ],
  },
  // 19
  {
    topic: 'Laporan W1 vs Laporan W2 KLB',
    v: 'Setelah mengirim Laporan W1 dalam 24 jam (berisi data lengkap lokasi, jumlah sakit/mati, dan gejala), kapan dan apa isi Laporan W2 perkembangan KLB yang dikirim Kepala Puskesmas?',
    o: [
      'Sekali setahun berisi data pegawai',
      'Setiap minggu pada hari Senin/Selasa berisi jumlah penderita dan kematian selama 1 minggu',
      'Hanya dikirim setelah KLB selesai',
      'Berisi daftar pemakaian obat',
      'Hanya untuk penyakit tidak menular',
    ],
    c: 1,
    e: 'Laporan W1 = lengkap < 24 jam pertama. Laporan W2 = laporan mingguan tidak lengkap (jumlah sakit & mati dalam 1 minggu), dikirim rutin tiap Senin/Selasa selama KLB.',
    oe: [
      'Salah: data pegawai masuk ke LT2.',
      'Benar: W2 adalah laporan mingguan tiap hari Senin/Selasa mengenai jumlah penderita dan kematian selama 1 minggu.',
      'Salah: W2 justru memantau perkembangan mingguan selama KLB berjalan.',
      'Salah: pemakaian obat dicatat di LB2.',
      'Salah: W1 dan W2 khusus surveilans KLB/wabah.',
    ],
  },
  // 20
  {
    topic: 'Emerging vs Re-emerging Disease',
    v: 'Penyakit yang baru diketahui agen infeksius penyebabnya meski gejala sudah ada lama seperti Lyme disease dan tukak lambung H. pylori (1), serta wabah Polio dan Antraks yang kembali melonjak setelah turun signifikan di masa lampau (2), masing-masing tergolong?',
    o: [
      'Endemis dan Sporadis',
      'Emerging disease dan Re-emerging / Resurging disease',
      'Re-emerging disease dan Emerging disease',
      'Pandemi dan Point source',
      'Penyakit non-infeksi',
    ],
    c: 1,
    e: 'Emerging disease mencakup penyakit baru atau agen infeksius baru teridentifikasi (Lyme/gastric ulcer). Re-emerging/resurging disease adalah penyakit menular lama yang muncul kembali setelah sempat menurun tajam (Polio/Antraks).',
    oe: [
      'Salah: endemis/sporadis menilai pola sebaran waktu-tempat, bukan kebaruan agen.',
      'Benar: agen baru teridentifikasi = Emerging disease; wabah penyakit lama muncul kembali = Re-emerging / Resurging disease.',
      'Salah: klasifikasi keduanya tertukar.',
      'Salah: point source adalah tipe kurva epidemi.',
      'Salah: keempat penyakit tersebut merupakan penyakit infeksi.',
    ],
  },
  // 21
  {
    topic: 'Kurva Epidemi — Intermitten Common Source',
    v: 'Sebanyak 80 pekerja pabrik keracunan bahan kimia secara berulang: kasus melonjak hari ke-3–5, turun nol, lalu melonjak lagi hari ke-14–16 dan hari ke-25–27 mengikuti jadwal pembuangan limbah pabrik (tanpa penularan antarpekerja). Kurva epidemi apakah ini?',
    o: [
      'Point source epidemic',
      'Continuous common source epidemic',
      'Intermitten common source epidemic',
      'Propagated source epidemic',
      'Endemic plateau',
    ],
    c: 2,
    e: 'Paparan berulang secara terputus-putus dari sumber yang sama menghasilkan jumlah kasus fluktuatif berpuncak ganda -> Intermitten Common Source Epidemic.',
    oe: [
      'Salah: point source hanya berpuncak satu tajam akibat paparan sesaat.',
      'Salah: continuous source berpuncak satu datar karena paparan konstan terus-menerus.',
      'Benar: pemaparan berulang kali terputus dari sumber pencemar yang sama = Intermitten Common Source.',
      'Salah: propagated disebabkan penularan orang-ke-orang.',
      'Salah: endemic plateau bukan kurva lonjakan KLB berulang.',
    ],
  },
  // 22
  {
    topic: 'Kurva Epidemi — Propagated Epidemic',
    v: 'Pada wabah tifoid asrama padat, kasus muncul tanggal 1, lalu muncul gelombang kasus kedua tanggal 14, dan puncak gelombang ketiga lebih besar tanggal 28 akibat penularan antarpenghuni. Kurva epidemi apakah yang terbentuk?',
    o: [
      'Point source epidemic',
      'Continuous source epidemic',
      'Intermitten common source epidemic',
      'Propagated source epidemic',
      'Common vehicle singular',
    ],
    c: 3,
    e: 'Penularan dari orang ke orang menghasilkan kurva berpuncak banyak dengan jarak antarpuncak sekitar 1 masa inkubasi (14 hari) -> Propagated Source Epidemic.',
    oe: [
      'Salah: point source hanya terjadi dalam satu masa inkubasi.',
      'Salah: continuous source hanya berpuncak tunggal datar.',
      'Salah: intermitten bukan penularan estafet antarmanusia.',
      'Benar: penularan berantai orang-ke-orang berpuncak banyak berjarak 1 masa inkubasi = Propagated Source Epidemic.',
      'Salah: bukan kendaraan tunggal sesaat.',
    ],
  },
  // 23
  {
    topic: 'Angka Morbiditas — Attack Rate KLB Pangan',
    v: 'Investigasi keracunan makanan hajatan menghasilkan data: Gado-gado (40 makan, 6 sakit), Rujak buah (20 makan, 5 sakit), Es teh manis (50 makan, 5 sakit). Makanan manakah yang paling dicurigai sebagai sumber keracunan?',
    o: [
      'Gado-gado, karena jumlah yang sakit paling banyak (6 orang)',
      'Rujak buah, karena memiliki Attack Rate tertinggi (25%)',
      'Es teh manis, karena dimakan paling banyak orang (50 orang)',
      'Ketiganya memiliki risiko sama',
      'Tidak bisa ditentukan tanpa kultur tinja',
    ],
    c: 1,
    e: 'Attack Rate = (sakit / terpapar): Gado-gado 6/40 = 15%, Rujak buah 5/20 = 25%, Es teh 5/50 = 10%. Attack Rate tertinggi adalah Rujak buah (25%).',
    oe: [
      'Salah: Gado-gado hanya 15% (6/40).',
      'Benar: Rujak buah mencatat Attack Rate tertinggi (5/20 = 25%).',
      'Salah: Es teh memiliki Attack Rate terendah (5/50 = 10%).',
      'Salah: Attack Rate ketiganya berbeda jelas (25%, 15%, 10%).',
      'Salah: investigasi epidemiologi awal menentukan tersangka lewat Attack Rate tertinggi.',
    ],
  },
  // 24
  {
    topic: 'Angka Morbiditas — Secondary Attack Rate (SAR)',
    v: 'Dari 30 anak di pondok pesantren, 4 anak sakit infeksi pada minggu pertama (kasus primer). Dua minggu kemudian muncul 5 anak lain tertular penyakit sama. Berapakah Secondary Attack Rate kejadian tersebut?',
    o: ['13,3%', '16,7%', '19,2%', '20,0%', '23,8%'],
    c: 2,
    e: 'SAR = Kasus serangan kedua / (Populasi total - Kasus serangan pertama) = 5 / (30 - 4) = 5 / 26 × 100% = 19,2%.',
    oe: [
      'Salah: 13,3% (4/30) adalah Attack Rate serangan pertama.',
      'Salah: 16,7% (5/30) keliru tidak mengeluarkan 4 kasus primer dari penyebut.',
      'Benar: SAR = 5 / (30 - 4) = 5 / 26 × 100% = 19,2%.',
      'Salah: memakai penyebut 25, padahal 30 - 4 = 26.',
      'Salah: hasil tidak sesuai pembagian 5/26.',
    ],
  },
  // 25
  {
    topic: 'Angka Mortalitas — Maternal Mortality Rate (MMR)',
    v: 'Kabupaten X berpenduduk 500.000 jiwa memiliki 10.000 kelahiran hidup. Tercatat 15 kematian saat hamil, 5 saat persalinan, 10 saat nifas <= 42 hari akibat komplikasi obstetri, dan 2 ibu hamil meninggal karena kecelakaan lalu lintas. Berapakah MMR Kabupaten X?',
    o: [
      '30 per 100.000 kelahiran hidup',
      '150 per 100.000 kelahiran hidup',
      '200 per 100.000 kelahiran hidup',
      '300 per 100.000 kelahiran hidup',
      '320 per 100.000 kelahiran hidup',
    ],
    c: 3,
    e: 'Kematian ibu (tidak termasuk kecelakaan/bunuh diri) = 15 + 5 + 10 = 30. MMR = (30 / 10.000) × 100.000 = 300 per 100.000 kelahiran hidup.',
    oe: [
      'Salah: keliru mengalikan konstanta (seharusnya × 100.000, bukan × 10.000).',
      'Salah: hanya menghitung 15 kematian masa kehamilan.',
      'Salah: melupakan 10 kematian pada masa nifas.',
      'Benar: (15 + 5 + 10) / 10.000 × 100.000 = 300 per 100.000 kelahiran hidup (kecelakaan dikecualikan).',
      'Salah: keliru memasukkan 2 kematian kecelakaan lalu lintas.',
    ],
  },
  // 26
  {
    topic: 'Angka Mortalitas — CFR vs CSDR & Angka Kematian Anak',
    v: 'Kota dengan 100.000 penduduk dan 2.000 kelahiran hidup mencatat 40 pasien DBD dengan 4 kematian, serta 10 kematian bayi < 1 bulan dan 8 kematian anak usia 12–59 bulan. Berapakah CFR DBD, CSDR DBD (k=1.000), dan Angka Kematian Anak (12–59 bln)?',
    o: [
      'CFR 0,04%; CSDR 10; AKA 5 per 1.000 KH',
      'CFR 10%; CSDR 0,04 per 1.000 penduduk; AKA 4 per 1.000 KH',
      'CFR 10%; CSDR 4 per 1.000; AKA 9 per 1.000 KH',
      'CFR 2%; CSDR 0,4 per 1.000; AKA 5 per 1.000 KH',
      'CFR 40%; CSDR 4 per 100.000; AKB 4 per 1.000 KH',
    ],
    c: 1,
    e: 'CFR = 4/40 × 100% = 10%. CSDR = 4/100.000 × 1.000 = 0,04 per 1.000. Angka Kematian Anak (12–59 bln) = 8/2.000 × 1.000 = 4 per 1.000 KH.',
    oe: [
      'Salah: menukar nilai CFR dan CSDR.',
      'Benar: CFR = 4/40 (10%); CSDR = 4/100.000 × 1.000 (0,04); AKA = 8/2.000 × 1.000 (4 per 1.000 KH).',
      'Salah: 9 per 1.000 [(10+8)/2.000] adalah AKABA (0–59 bln), bukan AKA (12–59 bln).',
      'Salah: angka pembagian tidak sesuai data.',
      'Salah: 4/40 = 10%, bukan 40%.',
    ],
  },
  // 27
  {
    topic: 'Surveilans — Surveilans Sindromik vs Surveilans Aktif',
    v: 'Puskesmas mewajibkan rekap harian kumpulan gejala (demam akut, diare berdarah, batuk lama) tanpa menunggu diagnosis pasti (1). Sementara petugas Dinkes datang langsung ke bangsal RS tiap minggu menelusuri catatan kasus AFP polio (2). Kedua jenis surveilans ini adalah?',
    o: [
      'Kategorikal dan Pasif',
      'Surveilans Sindromik dan Surveilans Aktif',
      'Kebiasaan Berisiko dan Terintegrasi',
      'Pasif dan Individu',
      'Sentinel dan Farmakovigilans',
    ],
    c: 1,
    e: 'Pemantauan kumpulan gejala sebelum tegak diagnosis = Surveilans Sindromik; petugas mendatangi sumber data langsung = Surveilans Aktif.',
    oe: [
      'Salah: kategorikal memakai 1 diagnosis pasti dan pasif menunggu laporan masuk.',
      'Benar: kumpulan gejala = Surveilans Sindromik; petugas menjemput data ke RS = Surveilans Aktif.',
      'Salah: kebiasaan berisiko mengawasi perilaku seperti merokok/pola makan.',
      'Salah: di RS petugas turun aktif mencari data, bukan pasif.',
      'Salah: bukan surveilans efek samping obat pasca-pemasaran.',
    ],
  },
  // 28
  {
    topic: 'Ruang Lingkup Surveilans — Kesehatan Matra',
    v: 'Sesuai Permenkes No. 45 Tahun 2014, dokter hiperbarik dan tim KKP melakukan surveilans penyakit dekompresi penyelam (matra laut), kedaruratan medis penerbangan (matra udara), serta kesehatan jemaah haji dan pengungsi bencana. Ruang lingkup surveilans apakah ini?',
    o: [
      'Surveilans Penyakit Tidak Menular',
      'Surveilans Kesehatan Matra',
      'Surveilans Sindromik Perilaku',
      'Surveilans Kebiasaan Berisiko',
      'Surveilans Sentinel Neonatal',
    ],
    c: 1,
    e: 'Ruang lingkup surveilans meliputi PM, PTM, Kesehatan Lingkungan, Kesehatan Matra (haji, bencana, matra laut/penyelaman, matra udara/penerbangan), dan Masalah Lainnya.',
    oe: [
      'Salah: PTM mencakup DM, hipertensi, PJK, gangguan mental.',
      'Benar: penyelaman (matra laut), penerbangan (matra udara), haji, dan bencana masuk ruang lingkup Kesehatan Matra.',
      'Salah: bukan surveilans sindromik perilaku.',
      'Salah: tidak membahas kebiasaan merokok/alkohol.',
      'Salah: tidak membahas neonatus.',
    ],
  },
  // 29
  {
    topic: 'Surveilans DBD — Penyelidikan Epidemiologi & Fogging Fokus',
    v: 'Pasca 2 kasus konfirmasi DBD, tim PE memeriksa 200 rumah: ditemukan jentik pada 20 rumah serta 4 tetangga demam tanpa sebab jelas dalam radius 200 meter. Tindak lanjut pengendalian vektor paling tepat adalah?',
    o: [
      'Penyuluhan saja tanpa PSN atau fogging',
      'PSN 3M dan larvasidasi saja tanpa fogging',
      'Fogging Fokus 2 putaran interval 1 minggu radius 200 meter disertai PSN 3M Plus',
      'Fogging massal seluruh provinsi',
      'ORI vaksin DBD massal',
    ],
    c: 2,
    e: 'Syarat Fogging Fokus (2 putaran, interval 1 minggu, radius 200 m): ada >= 1 DBD lain atau >= 3 demam tanpa sebab, DAN HI >= 5% (ABJ < 95%). Di sini ada 2 DBD + 4 demam serta HI = 20/200 = 10% (ABJ 90%) -> wajib Fogging Fokus + PSN.',
    oe: [
      'Salah: penyuluhan saja hanya bila jentik (-) dan penderita tambahan (-).',
      'Salah: PSN/larvasidasi saja bila jentik (+) namun tidak ada kasus DBD/demam tambahan.',
      'Benar: syarat Fogging Fokus terpenuhi (kasus tambahan + HI 10% >= 5%), dilakukan 2 putaran interval 1 minggu radius 200 m.',
      'Salah: fogging massal untuk KLB luas multikelurahan.',
      'Salah: ORI khusus KLB PD3I seperti campak/difteri.',
    ],
  },
  // 30
  {
    topic: 'Surveilans DBD — ABJ, Container Index & Breteau Index',
    v: 'Pemeriksaan 100 rumah (300 wadah air) menemukan 20 rumah positif jentik dan 45 wadah positif jentik. Berapakah ABJ, Container Index (CI), dan Breteau Index (BI) secara berurutan?',
    o: [
      'ABJ 20%; CI 15%; BI 20',
      'ABJ 80%; CI 15%; BI 45',
      'ABJ 85%; CI 20%; BI 15',
      'ABJ 95%; CI 45%; BI 30',
      'ABJ 55%; CI 30%; BI 15',
    ],
    c: 1,
    e: 'HI = 20/100 = 20% -> ABJ = 100% - 20% = 80%. CI = 45/300 × 100% = 15%. BI = 45/100 × 100 = 45.',
    oe: [
      'Salah: 20% adalah HI, bukan ABJ.',
      'Benar: ABJ = 100% - 20% = 80%; CI = 45/300 = 15%; BI = 45/100 × 100 = 45.',
      'Salah: menukar angka CI dan HI.',
      'Salah: 95% adalah target ideal ABJ, bukan nilai aktual.',
      'Salah: tidak sesuai rumus indeks jentik.',
    ],
  },
  // 31
  {
    topic: 'Imunisasi Tambahan — Backlog Fighting, Crash Program & Catch-Up',
    v: 'Desa A gagal capai UCI 2 tahun berturut-turut sehingga menyasar anak < 3 tahun (1). Kabupaten B gagal capai UCI 3 tahun berturut-turut dengan AKB PD3I tinggi sehingga dilakukan intervensi cepat (2). Kampanye campak serentak menyasar semua anak SD kelas 1–6 di suatu wilayah (3). Ketiga program ini adalah?',
    o: [
      'Crash program – Backlog fighting – Sub-PIN',
      'Backlog fighting – Crash program – Catch-up Campaign',
      'PIN – ORI – Catch-up Campaign',
      'ORI – Backlog fighting – Pilihan',
      'Sub-PIN – Crash program – Backlog fighting',
    ],
    c: 1,
    e: 'Backlog Fighting (< 3 thn, tak capai UCI 2 tahun berturut-turut); Crash Program (tak capai UCI 3 tahun berturut-turut / AKB PD3I tinggi); Catch-up Campaign (massal kelompok umur/wilayah tertentu misal campak SD).',
    oe: [
      'Salah: definisi 2 tahun vs 3 tahun tertukar.',
      'Benar: gagal UCI 2 thn (< 3 thn) = Backlog fighting; gagal UCI 3 thn = Crash program; kelompok umur SD = Catch-up campaign.',
      'Salah: PIN dilakukan serentak nasional tanpa melihat riwayat UCI desa.',
      'Salah: ORI khusus saat KLB berlangsung.',
      'Salah: Sub-PIN dilakukan bila ada 1 kasus polio di kabupaten/provinsi tertentu.',
    ],
  },
  // 32
  {
    topic: 'Imunisasi Rutin Lanjutan (BIAS) & Imunisasi Khusus vs Pilihan',
    v: 'Pada jadwal BIAS SD terbaru, vaksin apa yang diberikan di kelas 1 SD, kelas 2–3 SD, dan kelas 5 SD (1)? Serta vaksin Meningokokus calon haji dan Influenza tahunan masing-masing tergolong imunisasi apa (2)?',
    o: [
      'BIAS: BCG, OPV, HepB; Dasar dan Tambahan',
      'BIAS: 1 SD (DT + MR), 2–3 SD (Td), 5 SD (Td + HPV); Meningokokus = Imunisasi Khusus, Influenza = Imunisasi Pilihan',
      'BIAS: Semua kelas Pentavalen; Keduanya Wajib Dasar',
      'BIAS: 1 SD (Td), 5 SD (BCG); Meningokokus = Pilihan',
      'BIAS: Hanya kelas 6 SD; Influenza = Khusus',
    ],
    c: 1,
    e: 'Jadwal BIAS: Kelas 1 SD = DT + MR; Kelas 2–3 SD = Td; Kelas 5 SD = Td + HPV. Haji/negara endemis = Imunisasi Khusus; di luar program wajib sesuai kebutuhan = Imunisasi Pilihan.',
    oe: [
      'Salah: BCG/OPV/HepB untuk bayi < 1 tahun.',
      'Benar: BIAS 1 SD (DT+MR), 2–3 SD (Td), 5 SD (Td+HPV); Haji = Khusus; Influenza = Pilihan.',
      'Salah: Pentavalen diberikan pada bayi & baduta < 2 tahun.',
      'Salah: Meningokokus haji wajib khusus perjalanan negara endemis.',
      'Salah: tidak sesuai program BIAS nasional.',
    ],
  },
  // 33
  {
    topic: 'Cold Chain — Suhu Simpan & Masa Simpan Vaksin',
    v: 'Vaksin manakah yang di tingkat pusat/provinsi/kabupaten disimpan di freezer -15°C s/d -25°C (sementara DPT-HB-Hib, DT, Td, IPV, HepB, BCG, Campak di chiller 2–8°C), dan berapa lama masa simpan stok vaksin di tingkat Puskesmas?',
    o: [
      'BCG di freezer -20°C; masa simpan PKM 6 bulan',
      'Polio (OPV) di freezer (-15°C s/d -25°C); masa simpan Puskesmas 1 bulan + 1 minggu toleransi',
      'DPT-HB-Hib wajib beku -20°C; masa simpan 3 bulan',
      'Semua vaksin di suhu ruang; masa simpan 2 bulan',
      'IPV di freezer; OPV di suhu ruang',
    ],
    c: 1,
    e: 'Polio OPV tahan beku (-15°C s/d -25°C); vaksin sensitif beku (HepB, DPT-HB-Hib, DT, Td, IPV) harus 2–8°C. Masa simpan: Provinsi 2+1 bln, Kab/Kota 1+1 bln, PKM/RS 1 bln + 1 minggu.',
    oe: [
      'Salah: masa simpan Puskesmas hanya 1 bulan + 1 minggu toleransi.',
      'Benar: OPV pada -15°C s/d -25°C (chiller PKM 2–8°C untuk vaksin sensitif beku), masa simpan PKM = 1 bulan + 1 minggu.',
      'Salah: DPT-HB-Hib rusak jika membeku.',
      'Salah: suhu ruangan hanya untuk HB0 bidan desa < 7 hari.',
      'Salah: IPV sensitif beku sehingga wajib 2–8°C.',
    ],
  },
  // 34
  {
    topic: 'Cold Chain — Evaluasi VVM Kategori C & Shake Test',
    v: 'Bidan menemukan (1) vial DPT-HB-Hib dengan VVM segi empat berwarna SAMA GELAPNYA dengan lingkaran (kedaluwarsa masih 4 bulan), dan (2) vial lain yang diduga beku menghasilkan endapan LEBIH LAMBAT dari vial kontrol beku pada Shake Test. Keputusan untuk (1) dan (2) adalah?',
    o: [
      '(1) Pakai lebih dulu; (2) Buang',
      '(1) Jangan gunakan (batas buang VVM C); (2) Masih boleh digunakan (uji kocok lebih lambat dari kontrol)',
      '(1) Uji kocok dulu; (2) Buang',
      '(1) Bekukan ke -20°C; (2) Pakai semua',
      'Keduanya tetap digunakan',
    ],
    c: 1,
    e: 'VVM C (sama gelap) dan D (lebih gelap) = JANGAN GUNAKAN. Shake Test mengendap lebih lambat dari kontrol beku = suspensi belum rusak -> GUNAKAN.',
    oe: [
      'Salah: keputusan terbalik — VVM C tidak boleh dipakai meski belum kedaluwarsa.',
      'Benar: VVM C batas buang (jangan pakai); Shake Test lebih lambat dari kontrol = masih layak pakai.',
      'Salah: VVM menilai kerusakan panas, tidak diuji ulang dengan shake test.',
      'Salah: membekukan DPT-HB-Hib justru merusak vaksin.',
      'Salah: VVM C melampaui batas panas aman meski tanggal kedaluwarsa masih jauh.',
    ],
  },
  // 35
  {
    topic: 'Surveilans — Surveilans Kebiasaan Berisiko',
    v: 'Dokter puskesmas merancang surveilans rutin oleh kader terlatih di rumah tangga yang khusus memantau pola konsumsi gula tinggi dan gorengan secara berkala lalu didiseminasikan untuk kebijakan pangan desa. Jenis fokus pengamatan surveilans ini adalah?',
    o: [
      'Surveilans Kategorikal',
      'Surveilans Kebiasaan Berisiko',
      'Surveilans Sindromik',
      'Surveilans Pasif kematian',
      'Surveilans Individu',
    ],
    c: 1,
    e: 'Surveilans Kebiasaan Berisiko mengawasi perilaku berisiko di populasi (pola makan tak sehat, merokok, alkohol, seks berisiko).',
    oe: [
      'Salah: kategorikal hanya memantau 1 penyakit yang sudah terdiagnosis.',
      'Benar: pemantauan perilaku/kebiasaan makan tinggi gula dan gorengan adalah Surveilans Kebiasaan Berisiko.',
      'Salah: sindromik mengawasi kumpulan gejala akut penyakit.',
      'Salah: kader turun aktif ke rumah tangga.',
      'Salah: individu memantau 1 orang kontak penyakit serius.',
    ],
  },
  // 36
  {
    topic: 'Metodologi — Mengatasi Recall Bias pada Case-Control',
    v: 'Studi kasus-kontrol kanker lambung terganggu karena pasien kanker mengingat riwayat makan lebih rinci daripada kontrol sehat (Recall bias). Mengapa memperbesar ukuran sampel atau melakukan double blinding saat analisis tidak cukup menghilangkan bias ini?',
    o: [
      'Karena recall bias adalah systematic error retrospektif yang tidak hilang oleh ukuran sampel besar; solusinya memakai data objektif prospektif terdokumentasi atau nested case-control',
      'Karena double blinding hanya untuk studi ekologis',
      'Memperbesar sampel menjadi 10.000 otomatis menghilangkan recall bias',
      'Cukup mengganti uji statistik ke Chi-Square',
      'Menghapus data pasien dengan ingatan baik',
    ],
    c: 0,
    e: 'Systematic error (bias) tidak hilang meski sampel diperbesar. Recall bias diatasi di desain menggunakan catatan historis objektif sebelum sakit atau desain nested case-control.',
    oe: [
      'Benar: bias informasi adalah kesalahan sistematis yang hanya dicegah di tingkat desain/sumber data objektif, bukan ukuran sampel.',
      'Salah: double blinding untuk RCT.',
      'Salah: memperbesar sampel hanya menekan random error, bukan bias sistematis.',
      'Salah: uji statistik tidak memperbaiki data wawancara yang sudah bias.',
      'Salah: menghapus responden malah memicu bias seleksi.',
    ],
  },
  // 37
  {
    topic: 'Biostatistik — Data Numerik Kurva 3 Puncak & Tidak Normal',
    v: 'Data numerik waktu tempuh warga (n=250) menghasilkan p = 0,001 pada Kolmogorov-Smirnov dan histogram menunjukkan 3 puncak jelas (trimodal). Dua pilihan sah untuk membandingkan 3 kecamatan tersebut adalah?',
    o: [
      'Tetap One-Way ANOVA karena n > 30',
      'Uji Kruskal-Wallis atau mengelompokkan data numerik menjadi skala ordinal 3 kategori sesuai 3 puncak kurva',
      'Membuang seluruh outlier agar tampak normal',
      'Mengganti uji normalitas ke Shapiro-Wilk',
      'Memakai Korelasi Pearson',
    ],
    c: 1,
    e: 'Data numerik tak normal > 2 grup independen -> Kruskal-Wallis, atau sesuai panduan normalitas bila kurva ber-3 puncak, data dapat dikelompokkan jadi variabel ordinal 3 tingkat.',
    oe: [
      'Salah: uji K-S jelas menunjukkan distribusi tidak normal (p = 0,001).',
      'Benar: pakai non-parametrik Kruskal-Wallis atau kategorisasi ordinal 3 kelompok sesuai 3 puncak kurva.',
      'Salah: menghapus data sepihak termasuk analysis bias.',
      'Salah: Shapiro-Wilk hanya untuk n < 50.',
      'Salah: Pearson mensyaratkan dua variabel numerik normal.',
    ],
  },
  // 38
  {
    topic: 'Biostatistik — Signifikansi Statistik vs Signifikansi Klinis',
    v: 'RCT dengan 10.000 subjek per kelompok menunjukkan suplemen menurunkan TD sistolik rata-rata 1,2 mmHg dengan p = 0,0001 (IK 95%: 0,8–1,6). Bagaimana interpretasi EBM yang tepat?',
    o: [
      'Mengganti seluruh obat hipertensi dengan suplemen tersebut',
      'Bermakna secara STATISTIK (p < 0,05 akibat sampel sangat besar), tetapi TIDAK bermakna secara KLINIS (selisih 1,2 mmHg terlalu kecil)',
      'Tidak bermakna statistik maupun klinis',
      'Terjadi kesalahan Tipe II',
      'Suplemen menaikkan tekanan darah',
    ],
    c: 1,
    e: 'Sampel sangat besar membuat selisih sangat kecil (1,2 mmHg) tampak signifikan secara statistik (p < 0,05), padahal secara klinis tidak relevan menurunkan risiko kardiovaskular.',
    oe: [
      'Salah: penurunan 1,2 mmHg terlalu kecil untuk terapi klinis.',
      'Benar: signifikan statistik karena n raksasa, namun tidak mencapai signifikansi klinis.',
      'Salah: secara statistik p = 0,0001 sangat signifikan.',
      'Salah: kesalahan Tipe II terjadi bila p >= 0,05.',
      'Salah: arahnya menurunkan TD, bukan menaikkan.',
    ],
  },
  // 39
  {
    topic: 'Surveilans — Surveilans Individu pada Kontak Penyakit Serius',
    v: 'Kantor Kesehatan Pelabuhan (KKP) memantau ketat 1 penumpang pesawat yang duduk tepat di sebelah kasus konfirmasi MERS-CoV selama masa inkubasi. Berdasarkan sasaran pengamatannya, surveilans ini disebut?',
    o: [
      'Surveilans Sindromik',
      'Surveilans Individu',
      'Surveilans Terintegrasi',
      'Surveilans Pasif',
      'Surveilans Kebiasaan Berisiko',
    ],
    c: 1,
    e: 'Surveilans Individu berfokus pada pengawasan ketat terhadap 1 individu yang kontak dengan penyakit menular sangat serius (Ebola, MERS-CoV, Rabies).',
    oe: [
      'Salah: sindromik memantau kumpulan gejala di populasi.',
      'Benar: memantau 1 individu kontak penyakit serius adalah Surveilans Individu.',
      'Salah: terintegrasi menggabungkan beberapa penyakit dalam 1 sistem.',
      'Salah: petugas aktif melacak kontak.',
      'Salah: tidak terkait kebiasaan gaya hidup.',
    ],
  },
  // 40
  {
    topic: 'Imunisasi — Catch-Up & Kontraindikasi Palsu Pilek Ringan',
    v: 'Bayi usia 10 bulan baru datang pertama kali untuk imunisasi DPT-HB-Hib dan Polio (belum pernah mendapatkannya) namun sedang batuk-pilek ringan suhu 36,7°C. Apa tindakan yang tepat?',
    o: [
      'Tunda semua vaksin sampai pilek hilang dan ulangi BCG',
      'ISPA ringan tanpa demam bukan kontraindikasi; langsung lakukan catch-up sesuai usia tanpa mengulang seri dari awal',
      'Hentikan imunisasi dasar hingga usia 7 tahun',
      'Berikan vitamin saja dan tunda 6 bulan',
      'Berikan DPT 3 dosis sekaligus hari ini',
    ],
    c: 1,
    e: 'Batuk-pilek ringan tanpa demam tinggi adalah kontraindikasi palsu. Catch-up melanjutkan dosis tertinggal tanpa pernah mengulang dari nol.',
    oe: [
      'Salah: pilek ringan bukan kontraindikasi dan BCG tak perlu diulang.',
      'Benar: langsung kejar imunisasi sesuai usia (catch-up) karena ISPA ringan tanpa demam bukan halangan.',
      'Salah: menunda hingga SD berisiko bayi terkena penyakit fatal.',
      'Salah: menunda memperbesar risiko drop-out dan tertular.',
      'Salah: tidak boleh memberi dosis multipel jenis vaksin sama dalam satu hari.',
    ],
  },
  // 41
  {
    topic: 'Epidemiologi — Perhitungan Insidensi vs Prevalensi',
    v: 'Di kecamatan berpenduduk 10.000 jiwa, awal tahun terdapat 150 kasus DM lama. Sepanjang tahun muncul 50 kasus DM baru (tanpa kematian). Berapakah Incidence Rate dan Prevalence Rate DM pada akhir tahun?',
    o: [
      'Insidensi 2,0%; Prevalensi 0,5%',
      'Insidensi 50/9.850 (~0,51%); Prevalensi 200/10.000 (2,0%)',
      'Insidensi 1,5%; Prevalensi 2,0%',
      'Insidensi 2,0%; Prevalensi 1,5%',
      'Keduanya 1,5%',
    ],
    c: 1,
    e: 'iNsidensi = New (kasus baru / populasi berisiko belum sakit = 50/9.850 = 0,51%). Prevalensi = (lama + baru) / total populasi = (150+50)/10.000 = 2,0%.',
    oe: [
      'Salah: angka kedua ukuran tertukar.',
      'Benar: Insidensi = 50/9.850 (0,51%); Prevalensi = (150+50)/10.000 (2,0%).',
      'Salah: 1,5% adalah prevalensi awal tahun.',
      'Salah: terbalik dan salah pembilang.',
      'Salah: prevalensi penyakit kronis selalu lebih tinggi daripada insidensi.',
    ],
  },
  // 42
  {
    topic: 'Epidemiologi — Hubungan Prevalensi, Insidensi & Durasi',
    v: 'Berkat keberhasilan terapi ARV gratis, kematian pasien HIV turun drastis dan pasien hidup jauh lebih lama sementara laju infeksi baru stabil. Mengapa data statistik 5 tahun kemudian menunjukkan PREVALENSI HIV meningkat?',
    o: [
      'Prevalensi tidak dipengaruhi angka kematian',
      'Prevalensi ≈ Insidensi × Durasi; memanjangnya kesintasan memperbesar jumlah penderita hidup di populasi',
      'ARV menularkan HIV ke orang sehat',
      'Insidensi pasti naik 10 kali lipat',
      'Terjadi Berkson bias',
    ],
    c: 1,
    e: 'Prevalensi ≈ Insidensi × Durasi sakit. Penurunan kematian akibat terapi efektif memperpanjang durasi sakit sehingga prevalensi kasus hidup meningkat.',
    oe: [
      'Salah: kematian mengeluarkan kasus dari prevalensi.',
      'Benar: memanjangnya harapan hidup (durasi) membuat akumulasi kasus hidup (prevalensi) meningkat.',
      'Salah: ARV justru menekan penularan.',
      'Salah: insidensi tetap stabil sesuai skenario.',
      'Salah: ini hubungan matematis epidemiologi sejati, bukan Berkson bias.',
    ],
  },
  // 43
  {
    topic: 'Laporan Puskesmas — Kode LB, LT & Sentinel',
    v: 'Petugas puskesmas menyiapkan: (1) laporan bulanan kasus penyakit rawat jalan, (2) laporan bulanan sentinel khusus PD3I, ISPA, dan Diare, serta (3) laporan tahunan data pegawai puskesmas. Kode ketiganya berturut-turut adalah?',
    o: [
      'LB2 – LBS2 – LT1',
      'LB1 – LB1S – LT2',
      'LB3 – W1 – LT3',
      'LB4 – LB1S – LT1',
      'W2 – LB3 – LT2',
    ],
    c: 1,
    e: 'LB1 (Penyakit), LB2 (Obat), LB3 (Gizi/KIA-KB/Imunisasi), LB4 (Kegiatan); LT1 (Data dasar), LT2 (Pegawai), LT3 (Sarpras); LB1S (PD3I, ISPA, Diare); LBS2 (KIA, gizi, tetanus neonatorum, PAK).',
    oe: [
      'Salah: LB2 untuk obat, LBS2 untuk KIA/gizi/PAK, LT1 untuk data dasar.',
      'Benar: LB1 = Kasus penyakit; LB1S = Sentinel PD3I/ISPA/Diare; LT2 = Data pegawai.',
      'Salah: LB3 untuk gizi/KIA/imunisasi dan W1 untuk laporan KLB.',
      'Salah: LB4 untuk kegiatan puskesmas.',
      'Salah: W2 untuk laporan mingguan KLB.',
    ],
  },
  // 44
  {
    topic: 'Biostatistik — Kesalahan Tipe II (Beta) & Statistical Power',
    v: 'Uji klinis kecil pada 16 pasien menghasilkan p = 0,22 sehingga peneliti menyimpulkan tidak ada perbedaan efek, padahal sebenarnya di populasi obat tersebut efektif 30%. Kesalahan inferensi statistik apakah ini dan cara mencegahnya?',
    o: [
      'Kesalahan Tipe I; perkecil sampel',
      'Kesalahan Tipe II (beta / negatif palsu); cegah dengan memperbesar ukuran sampel hingga power >= 80%',
      'Berkson bias; lakukan randomisasi',
      'Recall bias; pakai skala ordinal',
      'Ecological fallacy; pakai Chi-Square',
    ],
    c: 1,
    e: 'Gagal menolak H0 padahal efek sebenarnya ada (sering karena sampel terlalu kecil) = Kesalahan Tipe II (beta). Dicegah dengan memperbesar ukuran sampel agar power (1 - beta) >= 80%.',
    oe: [
      'Salah: Tipe I menolak H0 padahal benar; memperkecil sampel makin menurunkan power.',
      'Benar: negatif palsu akibat sampel terlalu kecil adalah Kesalahan Tipe II (beta), diatasi dengan memperbesar sampel.',
      'Salah: ini kesalahan statistik power rendah, bukan bias seleksi RS.',
      'Salah: bukan bias ingatan.',
      'Salah: bukan kesalahan data agregat.',
    ],
  },
  // 45
  {
    topic: 'Biostatistik — Uji Mann-Whitney (Skala Ordinal 2 Grup Independen)',
    v: 'Peneliti membandingkan tingkat nyeri (skala ordinal: Tidak Nyeri, Ringan, Sedang, Berat) antara 30 pasien blok saraf regional dan 30 pasien berbeda dengan analgesik IV. Uji statistik paling tepat adalah?',
    o: [
      'Uji Wilcoxon',
      'Uji Mann-Whitney',
      'Uji Paired T-test',
      'Uji Independent T-test',
      'Uji Chi-Square saja',
    ],
    c: 1,
    e: 'Dua kelompok tidak berpasangan dengan variabel terikat skala Ordinal (atau numerik tak normal) dianalisis memakai Uji Mann-Whitney.',
    oe: [
      'Salah: Wilcoxon untuk 2 kelompok BERPASANGAN.',
      'Benar: skala ordinal 2 kelompok tidak berpasangan = Uji Mann-Whitney.',
      'Salah: Paired T-test untuk numerik normal berpasangan.',
      'Salah: Independent T-test mensyaratkan numerik normal.',
      'Salah: Chi-Square mengabaikan tingkatan peringkat ordinal.',
    ],
  },
  // 46
  {
    topic: 'Mortalitas — Proportional Mortality Rate (PMR)',
    v: 'Di RSUD tercatat 500 kematian sepanjang tahun, di mana 125 kematian disebabkan oleh PJK. Berapakah Proportional Mortality Rate (PMR) PJK dan keterbatasannya?',
    o: [
      '25%; membuktikan insidensi PJK turun',
      '25% (125/500); hanya mengukur proporsi kematian RS, tidak mengukur risiko populasi karena bukan populasi berisiko sebagai penyebut',
      '0,25%; sama dengan CFR PJK',
      '50%; sama dengan prevalensi desa',
      '12,5%; sama dengan MMR',
    ],
    c: 1,
    e: 'PMR = (kematian penyakit X / total seluruh kematian) × 100% = 125/500 = 25%. PMR tidak mencerminkan risiko populasi sejati karena dipengaruhi penyebab kematian lain dan rujukan.',
    oe: [
      'Salah: PMR tidak bisa menyimpulkan tren insidensi penyakit.',
      'Benar: PMR = 125/500 (25%), sekadar proporsi antar-kematian dan dipengaruhi pola rujukan serta kematian penyakit lain.',
      'Salah: CFR memakai jumlah penderita PJK sebagai penyebut.',
      'Salah: salah hitung (25%, bukan 50%) dan salah definisi prevalensi.',
      'Salah: MMR memakai kelahiran hidup sebagai penyebut.',
    ],
  },
  // 47
  {
    topic: 'Indikator Program TB — Cure Rate vs Treatment Success Rate',
    v: 'Dari 120 pasien TB paru bakteriologis yang diobati: 90 sembuh (dahak akhir negatif), 12 pengobatan lengkap (tanpa dahak akhir), 6 meninggal, 8 putus berobat, dan 4 gagal. Berapakah Cure Rate dan Treatment Success Rate berturut-turut?',
    o: [
      'Cure Rate 85%; TSR 75%',
      'Cure Rate 75% (90/120); TSR 85% (102/120)',
      'Cure Rate 90%; TSR 100%',
      'Cure Rate 10%; TSR 85%',
      'Keduanya 75%',
    ],
    c: 1,
    e: 'Cure Rate = 90/120 = 75%. TSR = (Sembuh + Pengobatan Lengkap) / Total = (90+12)/120 = 85%.',
    oe: [
      'Salah: menukar posisi Cure Rate dan TSR.',
      'Benar: Cure Rate = 90/120 (75%); TSR = (90+12)/120 (85%).',
      'Salah: 90 adalah jumlah orang, bukan persentase, dan ada 18 kasus tidak berhasil.',
      'Salah: 10% tidak sesuai data.',
      'Salah: TSR memasukkan 12 pasien pengobatan lengkap sehingga 85%.',
    ],
  },
  // 48
  {
    topic: 'Pengendalian Wabah — Penetapan Berakhirnya KLB',
    v: 'Pada KLB Leptospirosis (masa inkubasi 2–30 hari), kasus terakhir sembuh pada 1 Juni dan lingkungan telah bersih. Berapa lama masa bebas kasus baru berturut-turut sebelum status KLB dapat dicabut?',
    o: [
      '10 hari',
      '60 hari (2 kali masa inkubasi terpanjang = 2 × 30 hari)',
      '14 hari',
      '30 hari (1 kali masa inkubasi terpanjang)',
      '3 hari',
    ],
    c: 1,
    e: 'Status KLB berakhir bila tidak ada kasus baru selama 2 kali masa inkubasi terpanjang penyakit penyebab KLB (2 × 30 = 60 hari).',
    oe: [
      'Salah: 10 hari hanya rata-rata 1 masa inkubasi.',
      'Benar: syarat berakhirnya KLB adalah nol kasus baru selama 2 × masa inkubasi terpanjang (2 × 30 = 60 hari).',
      'Salah: 14 hari bukan aturan baku untuk semua penyakit.',
      'Salah: 1 kali masa inkubasi terpanjang (30 hari) belum cukup aman.',
      'Salah: 3 hari terlalu pendek.',
    ],
  },
  // 49
  {
    topic: 'Epidemiologi Deskriptif — Orang, Tempat & Waktu',
    v: 'Tim Dinkes menyusun tabel umur dan kelamin penderita diare (1), memetakan lokasi rumah di peta desa hingga terlihat mengelompok di sekitar pipa PDAM bocor (2), serta menggambar grafik harian tanggal onset gejala (3). Ketiganya mencerminkan variabel deskriptif?',
    o: [
      'Waktu – Orang – Tempat',
      'Orang – Tempat (Spot Map) – Waktu (Kurva Epidemik)',
      'Tempat – Waktu – Orang',
      'Multivariat – Uji T – Regresi',
      'Pasif – VVM – Shake Test',
    ],
    c: 1,
    e: 'Variabel Orang (umur/kelamin), Tempat (Spot map sebaran rumah), dan Waktu (Kurva epidemik onset gejala).',
    oe: [
      'Salah: urutannya terbalik.',
      'Benar: umur/kelamin = Orang; peta rumah = Tempat (Spot map); grafik tanggal onset = Waktu (Kurva epidemik).',
      'Salah: menukar posisi tempat dan orang.',
      'Salah: ini masih analisis deskriptif, bukan inferensial multivariat.',
      'Salah: VVM dan shake test adalah kontrol kualitas vaksin.',
    ],
  },
  // 50
  {
    topic: 'Imunisasi — Herd Immunity Threshold (HIT) PD3I',
    v: 'Campak memiliki R0 sekitar 15. Menggunakan rumus ambang kekebalan kelompok HIT = 1 - (1 / R0), mengapa penurunan cakupan imunisasi MR dari 95% menjadi 82% langsung memicu KLB campak cepat?',
    o: [
      'Karena vaksin campak hanya bertahan 1 bulan',
      'Karena HIT campak mencapai ~93%–95% (1 - 1/15 = 93,3%), sehingga cakupan 82% sudah jatuh di bawah ambang kekebalan kelompok',
      'Karena campak menular lewat nyamuk',
      'Karena R0 tinggi menurunkan HIT menjadi 20%',
      'Karena imunisasi campak tidak membentuk kekebalan kelompok',
    ],
    c: 1,
    e: 'HIT = 1 - (1 / R0) = 1 - (1/15) = 93,3%. Cakupan 82% berada di bawah ambang kekebalan kelompok sehingga transmisi kembali meledak.',
    oe: [
      'Salah: vaksin campak memberi imunitas jangka panjang.',
      'Benar: R0 = 15 menuntut kekebalan kelompok ~93,3%–95%; turun ke 82% menjebol ambang HIT.',
      'Salah: campak menular lewat airborne/droplet, bukan vektor.',
      'Salah: R0 tinggi menuntut HIT lebih tinggi mendekati 95%.',
      'Salah: vaksinasi MR cakupan >= 95% sangat efektif menciptakan herd immunity.',
    ],
  },
];

export const IKM_P2_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm2-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
