import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const CASES: CompactCase[] = [
  // 01
  {
    topic: 'Definisi Infertilitas Primer vs Sekunder dan Kapan Evaluasi Dimulai',
    v: 'Sepasang suami istri (istri berusia 29 tahun, suami 31 tahun) telah menikah selama 14 bulan, berhubungan seksual teratur 2–3 kali seminggu tanpa kontrasepsi namun belum pernah terjadi kehamilan sebelumnya. Kapan definisi klinis infertilitas terpenuhi dan apakah pasangan ini sudah memenuhi indikasi memulai pemeriksaan kesuburan lengkap (serta bagaimana bila usia istri >= 35 tahun)?',
    o: [
      'Belum infertil, wajib menunggu minimal 5 tahun pernikahan untuk semua usia',
      'Sudah memenuhi definisi Infertilitas Primer (>= 12 bulan hubungan teratur tanpa kontrasepsi pada usia istri < 35 tahun); sedangkan bila usia istri >= 35 tahun evaluasi segera dimulai setelah 6 bulan tanpa keberhasilan!',
      'Masuk kategori Infertilitas Sekunder',
      'Hanya istri yang perlu diperiksa, suami tidak perlu diperiksa karena merasa sehat',
      'Langsung lakukan bayi tabung (IVF) pada bulan pertama menikah',
    ],
    c: 1,
    e: 'Infertilitas primer adalah gagal hamil setelah >= 12 bulan hubungan seksual teratur tanpa proteksi (atau >= 6 bulan bila usia wanita >= 35 tahun karena penurunan cepat cadangan ovarium), sedangkan infertilitas sekunder bila pernah hamil sebelumnya (baik lahir hidup maupun abortus).',
  },
  // 02
  {
    topic: 'Tiga Pilar Pemeriksaan Dasar Pasangan Infertil',
    v: 'Dalam tata laksana diagnostik awal pasangan infertil di klinik kesuburan, tiga komponen evaluasi dasar utama yang wajib dinilai secara bersamaan meliputi?',
    o: [
      'Foto toraks, EKG, dan audiometri',
      '(1) Analisis sperma suami (faktor pria), (2) Konfirmasi ovulasi dan cadangan ovarium istri (riwayat haid teratur/progesteron mid-luteal/AMH/FSH hari ke-2–3), serta (3) Evaluasi patensi tuba dan anatomi uterus (HSG atau HyCoSy/laparoskopi)',
      'Pap smear, tes fungsi hati, dan gastroskopi',
      'MRI otak, kadar asam urat, dan ureum kreatinin',
      'Cukup tes kehamilan urin dan kadar Hb',
    ],
    c: 1,
    e: 'Penyebab infertilitas terbagi seimbang (~30–40% faktor pria, ~30–40% faktor wanita berupa disfungsi ovulasi/tuba/endometriosis, dan kombinasi/unexplained); evaluasi wajib mencakup analisis semen, fungsi ovulasi, dan patensi tuba-uterus.',
  },
  // 03
  {
    topic: 'Interpretasi Analisis Sperma WHO: Oligoasthenoteratozoospermia (OAT)',
    v: 'Seorang laki-laki 32 tahun menjalani analisis semen setelah abstinensi seksual 3 hari. Hasil laboratorium menunjukkan: volume semen 2,5 mL, konsentrasi sperma 7 juta/mL (normal WHO >= 15–16 juta/mL), motilitas progresif 18% (normal >= 30–32%), dan morfologi normal 2% (kriteria Kruger >= 4%). Istilah diagnosis analisis sperma dan kelainan fisik skrotum paling sering yang dapat dikoreksi sebagai penyebabnya adalah?',
    o: [
      'Normozoospermia; hidrokel ringan',
      'Oligoasthenoteratozoospermia (OAT — jumlah rendah, gerak lambat, bentuk abnormal menurun); sering disebabkan Varikokel ("bag of worms" di skrotum terutama sisi kiri), infeksi, atau paparan panas/rokok',
      'Azoospermia obstruktif total; agenesis vas deferens',
      'Aspermia; ejakulasi retrograd',
      'Polizoospermia; hipotiroidisme',
    ],
    c: 1,
    e: 'Oligozoospermia (< 15–16 juta/mL), Asthenozoospermia (motilitas progresif < 30–32%), dan Teratozoospermia (morfologi normal < 4%) secara bersamaan disebut OAT; varikokel meningkatkan suhu testis dan stres oksidatif sperma sehingga sering menyebabkan OAT.',
  },
  // 04
  {
    topic: 'Azoospermia Obstruktif vs Non-Obstruktif (Nilai FSH & Testis)',
    v: 'Dua hasil analisis sperma terpisah seorang pria 33 tahun sama sekali TIDAK menemukan spermatozoa bahkan setelah sentrifugasi (azoospermia). Pemeriksaan fisik menunjukkan volume kedua testis normal keras (18 mL), kadar testosteron dan FSH serum normal, namun pada palpasi kedua duktus vas deferens TIDAK TERABA (CBAVD — Congenital Bilateral Absence of Vas Deferens). Penyebab azoospermia ini dan kaitan genetiknya adalah?',
    o: [
      'Azoospermia non-obstruktif (kegagalan testis primer, ditandai FSH tinggi dan testis kecil lembek)',
      'Azoospermia OBSTRUKTIF akibat CBAVD yang sangat berkaitan erat dengan mutasi gen CFTR (Cystic Fibrosis) — testis tetap memproduksi sperma sehingga dapat diambil lewat TESA/PESA untuk ICSI setelah konseling genetik!',
      'Hipogonadisme hipogonadotropik Sindrom Kallmann (FSH sangat rendah)',
      'Ejakulasi retrograd akibat DM',
      'Infeksi gonore kemarin sore',
    ],
    c: 1,
    e: 'Azoospermia obstruktif memiliki ukuran testis dan kadar FSH normal karena spermatogenesis berlangsung baik namun jalannya tersumbat/absen (seperti CBAVD terkait mutasi CFTR atau pasca-infeksi/vasektomi); bedakan dari gagal testis primer (testis kecil, FSH sangat tinggi).',
  },
  // 05
  {
    topic: 'Histerosalpingografi (HSG): Waktu Pelaksanaan & Temuan Hydrosalpinx',
    v: 'Perempuan 30 tahun dengan riwayat PID sebelumnya dijadwalkan pemeriksaan Histerosalpingografi (HSG) untuk menilai patensi tuba fallopii. Kapan waktu paling tepat melaksanakan HSG dan apa temuan paling mungkin bila kedua tuba melebar berisi cairan tanpa aliran keluar kontras ke rongga peritoneum ("no peritoneal spill")?',
    o: [
      'Dilakukan saat fase luteal akhir menjelang haid atau ketika sedang hamil; diagnosis mioma subserosa',
      'Dilakukan pada fase folikuler dini (hari ke-6 hingga ke-11 siklus, SETELAH haid bersih tuntas dan SEBELUM ovulasi agar tidak mengganggu kehamilan dini); bila tuba melebar buntu tanpa spill disebut Hidrosalping bilateral!',
      'Dilakukan saat sedang haid deras hari ke-2 agar darah membantu kontras',
      'Bila tampak spill bebas di kedua sisi berarti kedua tuba buntu total',
      'HSG dapat menggantikan fungsi analisis sperma pria',
    ],
    c: 1,
    e: 'HSG wajib dilakukan pasca-haid dan pra-ovulasi (hari 6–11) dengan kontraindikasi kehamilan dan infeksi pelvik aktif; hidrosalping menurunkan keberhasilan IVF hingga 50% sehingga sering perlu salpingektomi/klip sebelum transfer embrio.',
  },
  // 06
  {
    topic: 'Penilaian Ovulasi dan Cadangan Ovarium (AMH & Antral Follicle Count)',
    v: 'Perempuan 37 tahun yang berencana program hamil ingin mengetahui jumlah cadangan sel telurnya ("ovarian reserve"). Dua pemeriksaan paling akurat yang TIDAK bergantung hari siklus haid (khususnya tes darah) serta USG hari ke-2–5 siklus haid adalah?',
    o: [
      'Kadar beta-hCG dan progesteron hari ke-21',
      'Kadar Anti-Mullerian Hormone (AMH) serum dan Antral Follicle Count (AFC) melalui USG transvaginal pada awal fase folikular (ditambah FSH & estradiol hari ke-2–3)',
      'Kadar CA-125 dan CEA',
      'Tes tuberkulin Mantoux dan LED',
      'Suhu basal tubuh saat tidur siang',
    ],
    c: 1,
    e: 'AMH diproduksi oleh sel granulosa folikel preantral dan antral kecil sehingga mencerminkan cadangan ovarium secara stabil sepanjang siklus, sedangkan progesteron hari ke-21 (mid-luteal >= 3–10 ng/mL) membuktikan apakah ovulasi telah terjadi.',
  },
  // 07
  {
    topic: 'Indikasi Inseminasi Intrauterin (IUI) vs Bayi Tabung (IVF-ICSI)',
    v: 'Sepasang suami istri datang dengan hasil evaluasi lengkap: istri 29 tahun ovulasi teratur, NAMUN kedua tuba fallopii tersumbat total bilateral (oklusi tuba proksimal & hidrosalping pada HSG serta laparoskopi). Analisis sperma suami normal. Pilihan program kehamilan yang paling realistis dan efektif untuk kondisi ini adalah?',
    o: [
      'Minum klomifen sitrat 12 siklus lagi',
      'Fertilisasi In Vitro (IVF / Bayi Tabung), karena pembuahan dan transfer embrio langsung ke rongga rahim melewati fungsi tuba yang buntu total (IUI mensyaratkan minimal 1 tuba paten!)',
      'Inseminasi Intrauterin (IUI) sebanyak 6 kali karena pasti menembus tuba yang buntu',
      'Cukup tunggu hamil alami tanpa tindakan apapun',
      'Pemberian antibiotik amoksisilin 7 hari',
    ],
    c: 1,
    e: 'IUI hanya bermanfaat jika minimal satu tuba paten (mis. infertilitas serviks, subfertilitas pria ringan, disfungsi ejakulasi, atau unexplained infertility); oklusi tuba bilateral dan faktor pria berat (OAT berat / TESA azoospermia) adalah indikasi utama IVF/ICSI.',
  },
  // 08
  {
    topic: 'Kontrasepsi Darurat (Emergency Contraception): Pilihan Paling Efektif',
    v: 'Perempuan 25 tahun datang panik karena 36 jam lalu kondom suaminya robek saat sedang masa subur dan pasien belum siap hamil lagi. Pasien sehat, belum melewatkan haid, plano test negatif. Pilihan kontrasepsi darurat yang tersedia dan mana metode yang memiliki efektivitas TERTINGGI sekaligus dapat digunakan hingga 5 hari (120 jam) pascakoitus?',
    o: [
      'Suntik DMPA tunggal tidak berfungsi sebagai kontrasepsi darurat; gunakan aborsi medis',
      'Pemasangan AKDR/IUD tembaga (Cu-IUD) memiliki efektivitas tertinggi (> 99%) hingga 5 hari pascakoitus dan langsung menjadi KB jangka panjang; pilihan pil darurat oral meliputi Ulipristal asetat 30 mg (hingga 120 jam) atau Levonorgestrel 1,5 mg dosis tunggal (paling baik dalam 72 jam)',
      'Pil KB minipil 1 tablet saja sudah cukup',
      'Cuci vagina dengan air soda dan cuka',
      'Asam traneksamat 500 mg selama 3 hari',
    ],
    c: 1,
    e: 'IUD tembaga adalah metode kontrasepsi darurat paling efektif (mencegah implantasi/fertilisasi hingga 5 hari pascahubungan tanpa proteksi); alternatif oral meliputi ulipristal asetat (efektif hingga 120 jam) dan levonorgestrel 1,5 mg (paling efektif <= 72 jam).',
  },
  // 09
  {
    topic: 'WHO MEC Kategori 4: Kontraindikasi Absolut Pil Kontrasepsi Kombinasi (COC)',
    v: 'Seorang perempuan 32 tahun meminta resep pil kontrasepsi oral kombinasi (mengandung estrogen + progestin). Dari anamnesis diketahui riwayat penyakit berikut pada beberapa kandidat pasien. Manakah kondisi yang masuk WHO Medical Eligibility Criteria (MEC) KATEGORI 4 (MUTLAK TIDAK BOLEH menggunakan pil mengandung estrogen)?',
    o: [
      'Riwayat dismenore primer ringan di usia remaja',
      'Migrain dengan aura fokal visual (risiko stroke iskemik melonjak tajam), riwayat DVT/emboli paru, hipertensi berat >= 160/100 mmHg, perokok >= 15 batang/hari usia >= 35 tahun, atau kanker payudara aktif',
      'Riwayat mioma uteri kecil 2 cm asimtomatik',
      'Riwayat pernah melahirkan secara seksio sesarea 2 tahun lalu',
      'Anemia defisiensi besi ringan akibat haid banyak',
    ],
    c: 1,
    e: 'Komponen etinilestradiol pada COC meningkatkan faktor prokoagulan dan risiko trombosis arteri/vena; migrain dengan aura pada usia berapapun, perokok >= 35 tahun (>= 15 btg/hr), riwayat VTE/stroke/PJK, hipertensi tak terkontrol, dan Ca mammae adalah kontraindikasi absolut (MEC 4).',
  },
  // 10
  {
    topic: 'Kontrasepsi pada Ibu Menyusui Eksklusif (< 6 Minggu – 6 Bulan)',
    v: 'Ibu pascasalin 4 minggu yang sedang menyusui bayinya secara eksklusif datang berkonsultasi ingin memulai kontrasepsi yang tidak mengurangi produksi ASI maupun meningkatkan risiko trombosis nifas dini. Pilihan kontrasepsi yang paling tepat dan aman adalah?',
    o: [
      'Pil kontrasepsi kombinasi dosis tinggi (mengandung estrogen, dapat mengurangi volume ASI & berisiko VTE bila < 21–42 hari pascasalin!)',
      'Metode Amenorea Laktasi (MAL — bila memenuhi 3 syarat penuh!), Mini-pil (Progestin-Only Pill), Implan, DMPA (biasanya ideal mulai >= 6 minggu pascasalin bila menyusui penuh), atau AKDR/IUD (dapat dipasang pascaplasenta < 48 jam atau >= 4 minggu pascasalin)',
      'Cincin vagina estrogen-progestin',
      'Koyo transdermal estrogen',
      'Spermisida saja sudah cukup sebagai pengganti implan tanpa syarat',
    ],
    c: 1,
    e: 'Estrogen menurunkan volume ASI dan meningkatkan risiko tromboemboli nifas; oleh sebab itu ibu menyusui dianjurkan memilih metode non-hormonal (IUD tembaga, kondom, MAL) atau metode progestin tunggal (minipil, implan, LNG-IUS, suntik DMPA >= 6 minggu nifas).',
  },
  // 11
  {
    topic: 'Tiga Syarat Mutlak Keberhasilan Metode Amenorea Laktasi (MAL)',
    v: 'Seorang ibu pascasalin 3 bulan mengandalkan Metode Amenorea Laktasi (MAL) sebagai kontrasepsi alami. Kapan efektivitas MAL (~98%) TERJAMIN dan ibu wajib segera beralih memakai kontrasepsi lain jika salah satu syarat gugur?',
    o: [
      'Bayi sudah usia 10 bulan dan diberi susu formula 3 kali sehari asal ibu belum haid',
      'Harus memenuhi KETIGA syarat sekaligus: (1) Ibu belum mendapat haid kembali sejak nifas (>= hari ke-56), (2) Menyusui secara penuh atau hampir penuh siang-malam tanpa jeda > 4–6 jam tanpa tambahan makanan/susu formula rutin, dan (3) Usia bayi masih < 6 bulan',
      'Ibu sudah haid 2 kali tetapi bayi baru berusia 2 bulan',
      'Hanya menyusui saat malam hari saja sambil bekerja penuh tanpa memerah',
      'Berlaku efektif hingga bayi berusia 2 tahun penuh',
    ],
    c: 1,
    e: 'Jika salah satu dari tiga syarat MAL tidak lagi terpenuhi (ibu mulai haid, bayi diberi MPASI/susu formula berkala, atau bayi genap berusia 6 bulan), risiko ovulasi kembali meningkat drastis sehingga harus segera menggunakan kontrasepsi lain.',
  },
  // 12
  {
    topic: 'Interaksi Obat Antiepilepsi/OAT (Rifampisin) Terhadap Efektivitas KB Hormonal',
    v: 'Perempuan 28 tahun yang menggunakan pil kontrasepsi oral kombinasi (atau implan levonorgestrel/etonogestrel) baru saja didiagnosis TB paru aktif dan wajib mengonsumsi OAT Kategori 1 termasuk Rifampisin selama 6 bulan. Konseling kontrasepsi yang WAJIB diberikan dokter adalah?',
    o: [
      'Teruskan pil kombinasi saja seperti biasa karena Rifampisin tidak berinteraksi dengan obat lain',
      'Rifampisin adalah penginduksi kuat enzim sitokrom P450 hati (CYP3A4) sehingga mempercepat metabolisme estrogen dan progestin, menurunkan efektivitas pil KB, koyo, maupun implan secara drastis! Alihkan sementara ke AKDR/IUD (tembaga/LNG) atau suntik DMPA (yang relatif tahan terhadap induksi enzim hati) ditambah kondom!',
      'Hentikan pengobatan TB sampai anak lahir',
      'Kurangi dosis pil KB menjadi setengah tablet sehari',
      'Ganti pil kombinasi menjadi minipil dosis lebih rendah saja',
    ],
    c: 1,
    e: 'Penginduksi enzim hati kuat (Rifampisin, Fenitoin, Karbamazepin, Fenobarbital, Topiramat, Ritonavir tertentu) meningkatkan klirens pil KB kombinasi, minipil, dan implan sehingga berisiko besar hamil; DMPA (injeksi depot dosis tinggi melewati first-pass) dan IUD tetap efektif.',
  },
  // 13
  {
    topic: 'Suntik DMPA (KB 3 Bulan): Efek Samping Amenorea & Penurunan BMD / Kembali Subur Lambat',
    v: 'Perempuan 26 tahun baru memakai KB suntik 3 bulanan (Depo-Medroxyprogesterone Acetate / DMPA) selama 1,5 tahun mengeluh sudah 6 bulan terakhir tidak mendapat haid sama sekali (plano test negatif), dan bertanya apakah aman serta berapa lama kesuburannya kembali jika ia memutuskan berhenti untuk program hamil tahun depan?',
    o: [
      'Amenorea akibat DMPA menyebabkan darah kotor menumpuk beracun di rahim sehingga harus segera dikuret',
      'Amenorea akibat atrofi endometrium oleh DMPA adalah efek yang umum dan TIDAK berbahaya (justru mengurangi risiko anemia/Ca endometrium); namun perlu diingat kembalinya kesuburan/ovulasi setelah berhenti DMPA rata-rata lebih lambat (sekitar 6–12 bulan, paling lambat dibanding metode lain) dan penggunaan > 2 tahun sedikit menurunkan densitas mineral tulang sementara',
      'Kesuburan langsung hilang permanen seumur hidup pada semua pengguna DMPA',
      'Kesuburan pasti langsung kembali dalam 24 jam setelah lewat tanggal suntik',
      'DMPA dapat diminum lewat mulut jika takut jarum',
    ],
    c: 1,
    e: 'Berbeda dengan pil KB, minipil, implan, dan IUD yang kesuburannya segera pulih cepat setelah dihentikan, DMPA disimpan di otot sehingga butuh rata-rata 9–10 bulan untuk ovulasi pulih; amenorea yang muncul bersifat jinak akibat endometrium tipis.',
  },
  // 14
  {
    topic: 'Kegagalan Meminum Pil KB Kombinasi (Aturan Lupa Minum 1 vs >= 2 Pil Aktif)',
    v: 'Seorang akseptor pil kontrasepsi kombinasi 28 hari (21 pil aktif + 7 plasebo) menelepon klinik karena ia baru sadar LUPA meminum 2 pil aktif berturut-turut pada minggu kedua kemasan (sudah terlambat > 48 jam). Apa instruksi CDC/WHO paling tepat untuknya?',
    o: [
      'Buang seluruh sisa kemasan dan jangan berhubungan selama 3 bulan',
      'Segera minum pil terakhir yang terlewat secepat mungkin (1 pil saja jika lupa >= 2, buang pil terlewat sebelumnya), lanjutkan sisa pil aktif harian seperti biasa, gunakan kontrasepsi cadangan (kondom) selama 7 hari ke depan, serta pertimbangkan kontrasepsi darurat jika sempat berhubungan tanpa kondom dalam 5 hari terakhir',
      'Minum langsung 5 pil sekaligus malam ini agar impas',
      'Tunggu sampai haid bulan depan tanpa pengaman apapun',
      'Hanya minum pil plasebonya saja',
    ],
    c: 1,
    e: 'Jika lupa 1 pil aktif (< 24–48 jam): langsung minum 1 pil yang terlupa dan lanjutkan jadwal normal tanpa perlu cadangan. Jika lupa >= 2 pil aktif berturut-turut (>= 48 jam): minum hanya pil terlupa paling baru, teruskan jadwal harian, wajib pakai kondom 7 hari (dan lanjut kemasan baru tanpa jeda plasebo bila terjadi di minggu ke-3).',
  },
  // 15
  {
    topic: 'Komplikasi Insersi AKDR/IUD: Benang IUD Tidak Teraba (Missing IUD Strings)',
    v: 'Perempuan 31 tahun pengguna IUD tembaga sejak 1 tahun lalu datang kontrol rutin karena tidak bisa meraba benang IUD dengan jarinya dan pada pemeriksaan spekulum benang juga tidak terlihat di ostium serviks. Langkah evaluasi berurutan yang paling tepat setelah memastikan tes kehamilan (beta-hCG) adalah?',
    o: [
      'Langsung anggap IUD sudah keluar dan tidak perlu dicek apapun lagi',
      'Coba sisir lembut kanalis servikalis memakai sikat endoserviks (cytobrush) lalu lakukan USG pelvik untuk memastikan posisi IUD berada di dalam kavum uteri (bisa benang tertarik naik); bila pada USG uterus kosong, lakukan foto polos abdomen-pelvis untuk menyingkirkan kemungkinan perforasi uterus (IUD migrasi ke rongga peritoneal)!',
      'Langsung pasang IUD kedua tanpa USG dulu',
      'Lakukan histerektomi segera',
      'Berikan antibiotik 1 bulan',
    ],
    c: 1,
    e: 'Hilangnya benang IUD berisiko tiga hal: benang melingkar masuk ke kanalis/kavum, ekspulsi spontan keluar tak disadari, atau perforasi dinding uterus ke rongga peritoneum. Urutannya: tes kehamilan → cek kanalis/USG transvaginal → jika tidak di uterus, lakukan rontgen abdomen-pelvis.',
  },
  // 16
  {
    topic: 'Kontrasepsi Darurat pada Pasien Obesitas (IMT > 30 kg/m2)',
    v: 'Perempuan 28 tahun dengan IMT 34 kg/m2 datang 48 jam pascahubungan seksual tanpa pengaman meminta kontrasepsi darurat. Manakah edukasi berbasis bukti yang paling penting mengenai pilihan kontrasepsi darurat pada wanita dengan obesitas berat?',
    o: [
      'Levonorgestrel dosis tunggal selalu 100% efektif berapapun berat badan pasien',
      'Efektivitas Levonorgestrel oral menurun bermakna pada IMT >= 25–30 kg/m2 (dan Ulipristal juga berkurang pada IMT >= 35), sehingga AKDR/IUD tembaga (Cu-IUD) merupakan pilihan PALING EFEKTIF tanpa dipengaruhi berat badan (atau Ulipristal asetat lebih unggul dibanding levonorgestrel bila memilih pil)',
      'Cukup minum obat pencahar agar sperma keluar',
      'Suntik DMPA 2 dosis sekaligus',
      'Gunakan pil kombinasi setengah tablet',
    ],
    c: 1,
    e: 'Penurunan efektivitas levonorgestrel akibat volume distribusi lemak tinggi menjadikan IUD tembaga (atau LNG-IUD 52 mg terbaru dalam panduan terkini) solusi paling andal pada pasien dengan IMT tinggi.',
  },
  // 17
  {
    topic: 'Efek Samping Klasik AKDR/IUD Tembaga vs AKDR Hormonal (LNG-IUS)',
    v: 'Perempuan 33 tahun ingin memilih antara IUD tembaga (CuT-380A) dan IUD hormonal pelepas levonorgestrel (LNG-IUS). Manakah perbedaan efek samping menstruasi paling khas yang membedakan kedua jenis IUD tersebut?',
    o: [
      'IUD tembaga membuat haid berhenti total (amenorea), sedangkan LNG-IUS membuat haid deras dan kram hebat',
      'IUD tembaga cenderung meningkatkan volume perdarahan haid dan dismenore terutama 3–6 bulan pertama (sehingga kurang cocok bila sudah anemia/menoragia berat), sedangkan LNG-IUS justru menurunkan volume darah haid hingga > 80–90%, meredakan kram haid, dan sering memicu bercak awal lalu oligomenorea/amenorea',
      'Keduanya bekerja dengan mematikan seluruh fungsi ovarium permanen',
      'IUD tembaga hanya bertahan 6 bulan sedangkan LNG-IUS 20 tahun',
      'IUD tembaga mengandung estrogen tinggi',
    ],
    c: 1,
    e: 'IUD tembaga non-hormonal bereaksi inflamasi steril ringan yang meningkatkan prostaglandin lokal (haid lebih banyak/nyeri); sebaliknya LNG-IUS menipiskan endometrium secara lokal sehingga sangat terapiutik untuk menoragia, adenomiosis, dan nyeri haid.',
  },
  // 18
  {
    topic: 'Kontrasepsi Mantap (MOW/Tubektomi vs MOP/Vasektomi)',
    v: 'Pasangan suami istri yang sudah memiliki 4 anak (istri 36 tahun, suami 39 tahun) sepakat tidak ingin menambah anak lagi dan berkonsultasi mengenai kontrasepsi mantap (sterilisasi). Jika membandingkan Vasektomi (MOP) pada pria dan Ligasi Tuba (MOW) pada wanita, manakah pernyataan yang paling akurat untuk konseling pasutri?',
    o: [
      'Vasektomi langsung membuat suami steril pada hari operasi itu juga tanpa pengaman tambahan',
      'Vasektomi adalah prosedur rawat jalan dengan anestesi lokal yang lebih aman, jauh lebih murah, risiko komplikasi bedah lebih rendah, dan angka kegagalan sedikit lebih rendah dibanding MOW — NAMUN suami TIDAK langsung steril sesaat setelah vasektomi sehingga wajib memakai kondom/kontrasepsi cadangan selama ~3 bulan / >= 20 ejakulasi hingga analisis semen membuktikan azoospermia!',
      'Vasektomi menurunkan kadar testosteron dan menghilangkan ereksi pria',
      'MOW harus dilakukan dengan histerektomi mengangkat seluruh rahim',
      'Setelah MOW wanita tidak akan pernah mengalami menstruasi lagi',
    ],
    c: 1,
    e: 'Vasektomi tidak memengaruhi kadar testosteron, libido, atau volume ejakulat secara bermakna, tetapi masih tersisa sperma hidup di saluran distal vas deferens dan vesikula seminalis selama ~8–12 minggu (20 ejakulasi) sehingga butuh konfirmasi analisis semen sebelum melepas kondom.',
  },
  // 19
  {
    topic: 'Kehamilan yang Terjadi Setelah Kegagalan Tubektomi atau Pemakaian IUD',
    v: 'Seorang perempuan usia 35 tahun dengan riwayat sudah menjalani ligasi tuba (MOW) 3 tahun lalu atau sedang terpasang AKDR/IUD datang terlambat haid 2 minggu disertai nyeri perut bawah kanan dan tes kehamilan (beta-hCG) positif. Kewaspadaan klinis nomor satu yang wajib segera dievaluasi oleh dokter adalah?',
    o: [
      'Mola hidatidosa parsial',
      'Kehamilan Ektopik (KE/KET)! Meskipun risiko kehamilan absolut pada pengguna IUD atau pasca-MOW sangat rendah, apabila sampai terjadi kehamilan maka proporsi kehamilan ektopiknya jauh lebih tinggi dibanding kehamilan normal',
      'Plasenta akreta segera di minggu ke-6',
      'Inversio uteri',
      'Kista Bartholin terinfeksi',
    ],
    c: 1,
    e: 'IUD mencegah kehamilan intrauterin jauh lebih efektif dibanding implantasi tuba, dan pasca-tubektomi re-kanalisasi parsial sering hanya bisa dilalui sperma/zigot namun gagal turun ke uterus — maka setiap kehamilan pada akseptor IUD atau pasca-MOW wajib menyingkirkan kehamilan ektopik lewat USG segera!',
  },
  // 20
  {
    topic: 'Mekanisme Kerja Utama Pil Kontrasepsi Kombinasi & Kontrasepsi Progestin',
    v: 'Seorang mahasiswa kedokteran menjelaskan mekanisme kerja kontrasepsi hormonal kepada calon akseptor. Perbedaan mekanisme kerja UTAMA antara komponen Estrogen-Progestin dalam Pil Kombinasi vs Pil Progestin Tunggal (Minipil konvensional) adalah?',
    o: [
      'Keduanya membunuh janin setelah usia kehamilan 12 minggu',
      'Pil Kombinasi terutama bekerja menekan lonjakan LH & FSH (menghambat OVULASI secara kuat, plus mengentalkan mukus serviks & menipiskan endometrium), sedangkan Minipil konvensional (levonorgestrel/noretisteron dosis sangat rendah) mekanisme utamanya mengentalkan mukus serviks menjadi barier sperma & mengubah endometrium (hanya menekan ovulasi ~50% siklus sehingga HARUS diminum tepat jam yang sama setiap hari!)',
      'Minipil merusak tuba secara permanen',
      'Pil kombinasi bekerja hanya dengan efek panas lokal',
      'Keduanya memiliki fungsi perlindungan 100% terhadap IMS dan HIV',
    ],
    c: 1,
    e: 'Karena minipil (progestin-only pill) memiliki jendela waktu ketat 3 jam (kecuali drospirenon/desogestrel tertentu) terutama untuk mempertahankan kekentalan mukus serviks, keterlambatan minum > 3 jam pada minipil konvensional sudah membutuhkan kondom cadangan 48 jam.',
  },
  // 21
  {
    topic: 'Kondom Lateks vs Non-Lateks dan Perlindungan Ganda Terhadap IMS',
    v: 'Seorang perempuan muda berusia 23 tahun aktif secara seksual dan belum menikah datang meminta metode kontrasepsi sekaligus menginginkan proteksi terhadap Infeksi Menular Seksual (HIV, gonore, klamidia). Dari seluruh pilihan alat kontrasepsi modern, manakah yang wajib dianjurkan baik tunggal maupun sebagai proteksi ganda ("dual protection")?',
    o: [
      'IUD tembaga tunggal sudah melindungi terhadap HIV dan gonore',
      'Kondom pria berbahan lateks (atau poliuretan/poliisoprena bila alergi lateks; hindari kondom membran alami kulit domba karena berpori besar masih bisa ditembus virus HIV/HBV!) baik tunggal maupun dikombinasi dengan metode kontrasepsi jangka panjang/hormonal (dual protection)',
      'Pil KB kombinasi mencegah penularan gonore dan sifilis',
      'Metode kalender mencegah HIV',
      'Spermisida nonoxynol-9 dosis tinggi tiap hari (justru mengiritasi mukosa dan meningkatkan risiko masuknya HIV!)',
    ],
    c: 1,
    e: 'Hanya kontrasepsi barier kondom (lateks atau sintetik poliuretan/nitril) yang efektif menurunkan risiko penularan IMS termasuk HIV; spermisida nonoxynol-9 tidak melindungi IMS bahkan memicu iritasi epitel vagina yang meningkatkan transmisi HIV.',
  },
  // 22
  {
    topic: 'Kontraindikasi Umum Pemasangan AKDR/IUD (WHO MEC 4)',
    v: 'Dari daftar pasien berikut yang datang ke Poli KIA untuk pemasangan AKDR tembaga (CuT-380A), manakah pasien yang MUTLAK TIDAK BOLEH dipasang AKDR hari ini juga?',
    o: [
      'Perempuan nulipara 22 tahun yang sehat (IUD aman untuk nulipara dan remaja!)',
      'Perempuan dengan servisitis mukopurulen akut akibat gonore/klamidia atau PID aktif, perdarahan vagina masif yang belum jelas penyebabnya, kehamilan yang sedang berlangsung, atau distorsi kavum uteri berat (seperti mioma submukosa besar yang menghalangi rongga)',
      'Ibu pascamelahirkan normal 8 minggu lalu yang sedang menyusui',
      'Perempuan penderita hipertensi terkontrol maupun migrain dengan aura',
      'Perempuan usia 38 tahun perokok berat',
    ],
    c: 1,
    e: 'Infeksi serviks purulen aktif (risiko mendorong bakteri naik ke kavum saat insersi), PID saat ini, kehamilan, kanker endometrium/serviks aktif, dan distorsi rongga uterus adalah kontraindikasi pemasangan IUD; sebaliknya hipertensi/migrain/merokok/menyusui aman memakai IUD.',
  },
  // 23
  {
    topic: 'Implan Subdermal (Implan 1 Batang Etonogestrel / 2 Batang Levonorgestrel)',
    v: 'Perempuan 29 tahun memilih kontrasepsi jangka panjang Implan (susuk KB) yang dipasang di bawah kulit lengan atas bagian dalam (sisi non-dominan). Selain efektivitasnya yang sangat tinggi (> 99%, angka kegagalan < 0,1% — setara atau melebihi sterilisasi!), efek samping paling umum yang menjadi alasan utama pasien meminta pelepasan dini bila tidak diberi konseling pra-pemasangan dengan baik adalah?',
    o: [
      'Peningkatan tinggi badan drastis',
      'Perubahan pola perdarahan haid yang tidak terduga (bercak berkepanjangan, jarang haid, atau amenorea)',
      'Kanker serviks dalam 6 bulan',
      'Trombosis vena dalam pada 30% pengguna',
      'Gangguan penglihatan permanen',
    ],
    c: 1,
    e: 'Gangguan pola perdarahan ireguler (spotting, memanjang, atau amenorea) merupakan efek samping tersering implan progestin akibat kadar progestin stabil; konseling sebelum pemasangan dan terapi simtomatik (OAINS atau estrogen pendek bila tak ada kontraindikasi) meningkatkan keberlanjutan pemakaian.',
  },
  // 24
  {
    topic: 'Anomali Uterus Kongenital pada Abortus Berulang: Uterus Septus vs Bikornis',
    v: 'Perempuan 28 tahun datang dengan riwayat tiga kali keguguran berulang di trimester I–II tanpa sebab infeksi atau sindrom antifosfolipid. HSG menunjukkan dua tanduk rongga rahim yang membelah ke bawah, namun MRI panggul dan USG 3D memperlihatkan kontur FUNDUS LUAR UTERUS RATA CEMBUNG NORMAL (tidak berlekuk > 1 cm) dengan sekat jaringan fibrosa avaskular di tengah rongga. Kelainan duktus Mulleri dengan risiko abortus tertinggi namun paling mudah dikoreksi lewat metroplasti histeroskopi adalah?',
    o: [
      'Uterus didelfis (dua serviks dan dua tanduk terpisah penuh)',
      'Uterus septus (kegagalan resorpsi septum median pascafusi duktus Mulleri; kontur luar fundus utuh normal dan diterapi histeroskopi reseksi septum)',
      'Uterus unikornis',
      'Sindrom MRKH (tidak ada uterus)',
      'Adenomiosis difus',
    ],
    c: 1,
    e: 'Uterus septus terbentuk karena septum tengah gagal diresorpsi; karena vaskularisasi septum sangat buruk, implantasi di atas septum mudah berujung keguguran berulang, dan reseksi septum lewat histeroskopi secara dramatis memperbaiki angka kelahiran hidup (berbeda dari uterus bikornis yang kontur luar fundusnya berlekuk jantung).',
  },
  // 25
  {
    topic: 'Kontrasepsi pada Pasien dengan Risiko Trombofilia / Riwayat DVT',
    v: 'Perempuan 31 tahun P1A0 memiliki riwayat trombosis vena dalam (DVT) saat hamil dahulu dan positif mutasi Faktor V Leiden. Saat ini ia ingin memakai kontrasepsi yang aman jangka panjang. Mana di antara pilihan kontrasepsi berikut yang PALING AMAN (WHO MEC kategori 1–2) baginya?',
    o: [
      'Pil kontrasepsi kombinasi (etinilestradiol + levonorgestrel)',
      'AKDR/IUD tembaga (MEC 1 — sama sekali tanpa hormon dan tidak menaikkan risiko trombosis!) atau kontrasepsi khusus progestin seperti minipil/implan/LNG-IUS (MEC 2 — aman secara relatif, menghindari estrogen sepenuhnya)',
      'Koyo kontrasepsi (transdermal patch estrogen-progestin)',
      'Cincin vagina (mengandung etinilestradiol)',
      'Suntik kombinasi bulanan',
    ],
    c: 1,
    e: 'Semua kontrasepsi kombinasi mengandung estrogen (pil, koyo, cincin vagina, suntik 1 bulan) dikontraindikasikan (MEC 4) pada riwayat VTE/trombofilia; AKDR tembaga bebas hormon (MEC 1) dan metode progestin-only (MEC 2) jauh lebih aman.',
  },
  // 26
  {
    topic: 'Sindrom Ovarium Polikistik & Infertilitas: Resistensi Klomifen (Clomiphene Resistance)',
    v: 'Pasien PCOS yang diinduksi ovulasi menggunakan Klomifen sitrat hingga dosis maksimal 150 mg/hari selama 5 hari ternyata tetap gagal berovulasi pada pemantauan USG folikel dan progesteron. Sebelum melangkah ke gonadotropin injeksi (risiko tinggi kehamilan kembar & OHSS) atau IVF, opsi terapi penginduksi ovulasi lini lanjut yang sangat efektif meliputi?',
    o: [
      'Naikkan dosis klomifen menjadi 500 mg/hari selama 30 hari',
      'Beralih ke Letrozol (bila belum dicoba), penambahan Metformin pada resistensi insulin jelas, gonadotropin dosis rendah ("step-up"), atau Laparoskopi Ovarian Drilling (LOD)',
      'Pemberian pil KB kombinasi selama 10 tahun',
      'Ooforektomi bilateral',
      'Pemasangan IUD tembaga',
    ],
    c: 1,
    e: 'Pada pasien anovulasi resisten klomifen, alternatif efektif meliputi letrozol, kombinasi metformin, gonadotropin injeksi dosis rendah dengan monitoring ketat folikel, atau laparoskopi ovarian drilling.',
  },
  // 27
  {
    topic: 'Metode Kalender / Pantang Berkala (Ogino-Knaus) pada Siklus Bervariasi',
    v: 'Perempuan 27 tahun tidak ingin memakai alat kontrasepsi apapun dan memilih metode pantang berkala kalender. Dari catatan 6 siklus terakhir, siklus terpendeknya adalah 26 hari dan siklus terpanjangnya adalah 32 hari. Menggunakan rumus klasik masa subur kalender (Siklus terpendek - 18 s.d. Siklus terpanjang - 11), pada rentang hari keberapa pasangan harus berpantang senggama atau memakai kondom?',
    o: [
      'Hari ke-1 sampai hari ke-5',
      'Hari ke-8 sampai hari ke-21 siklus menstruasi',
      'Hari ke-14 saja tepat satu hari',
      'Hari ke-22 sampai hari ke-28',
      'Tidak bisa dihitung karena selalu steril setelah hari ke-10',
    ],
    c: 1,
    e: 'Perhitungan masa subur metode kalender: awal masa subur = siklus terpendek - 18 (26 - 18 = hari ke-8), akhir masa subur = siklus terpanjang - 11 (32 - 11 = hari ke-21); angka kegagalan pemakaian tipikal metode alami cukup tinggi (~15–24%).',
  },
  // 28
  {
    topic: 'Efek Pemasangan AKDR Segera Pascapersalinan (Post-Placental IUD)',
    v: 'Seorang ibu baru saja melahirkan anak ketiganya secara normal pervaginam 15 menit yang lalu, plasenta lahir lengkap, kontraksi uterus baik, tidak ada perdarahan pascasalin atau tanda korioamnionitis. Pasien sudah menandatangani persetujuan pemasangan IUD tembaga pascaplasenta sejak masa ANC. Jendela waktu aman pemasangan IUD segera pascapersalinan vs masa tunda aman nifas menurut pedoman WHO/Kemenkes adalah?',
    o: [
      'Boleh dipasang sesuka hati kapan saja pada hari ke-5 sampai hari ke-14 pascasalin',
      'Dapat dipasang dalam 10 menit pascaplasenta (atau hingga 48 jam pascasalin), NAMUN bila lewat dari 48 jam HARUS DITUNDA hingga >= 4 minggu pascapersalinan (karena pemasangan antara 48 jam – 4 minggu memiliki risiko tinggi perforasi dan ekspulsi!)',
      'IUD pascaplasenta sama sekali tidak pernah boleh dilakukan',
      'Wajib menunggu 2 tahun pascamelahirkan',
      'Hanya boleh dipasang jika ibu mengalami endometritis aktif',
    ],
    c: 1,
    e: 'Pemasangan IUD aman pada < 48 jam (ideal < 10 menit pascaplasenta) atau setelah involusi uterus cukup >= 4 minggu nifas; di antara 48 jam sampai 4 minggu merupakan kontraindikasi relatif tinggi (MEC 3) karena dinding uterus rapuh dan angka ekspulsi/perforasi meningkat.',
  },
  // 29
  {
    topic: 'Kontrasepsi pada Remaja & Penilaian Keberhasilan Konseling Tanpa Bias',
    v: 'Remaja perempuan 19 tahun yang sudah menikah muda dan belum ingin hamil dalam 3 tahun ke depan datang berkonsultasi ingin memakai kontrasepsi yang paling jarang lupa (user-independent) dan langsung pulih kesuburannya bila dilepas nanti. Pilihan kontrasepsi yang direkomendasikan sebagai lini pertama oleh WHO/ACOG untuk wanita muda nulipara seperti ini adalah?',
    o: [
      'Tubektomi permanen (MOW)',
      'Long-Acting Reversible Contraception (LARC): Implan subdermal atau AKDR/IUD (karena angka kegagalan < 1%, tidak tergantung kepatuhan minum pil harian, aman bagi nulipara, dan reversibel cepat!)',
      'Senggama terputus (coitus interruptus)',
      'Hanya perhitungan suhu basal tubuh',
      'DMPA karena kesuburannya pulih dalam 2 hari',
    ],
    c: 1,
    e: 'LARC (IUD dan Implan) memiliki efektivitas tertinggi (> 99%) karena tidak bergantung kepatuhan pengguna setiap hari, sepenuhnya aman pada wanita muda/nulipara (tidak meningkatkan risiko infertilitas), dan kesuburan langsung kembali cepat setelah pencabutan.',
  },
  // 30
  {
    topic: 'Penyakit Celiac / Malabsorpsi & Diare Berat pada Pengguna Pil KB Oral',
    v: 'Perempuan 25 tahun pengguna rutin pil kontrasepsi kombinasi mengalami gastroenteritis akut dengan muntah hebat (2 jam setelah menelan pil) atau diare cair profus selama 3 hari berturut-turut. Bagaimana panduan klinis terkait perlindungan kontrasepsinya?',
    o: [
      'Pil sudah terserap sempurna di mulut dalam 5 menit sehingga aman 100%',
      'Muntah dalam 2–3 jam setelah menelan pil aktif atau diare cair berat > 24–48 jam mengganggu absorpsi hormon di saluran cerna (perlakuan seperti lupa minum pil: minum pil pengganti jika muntah cepat, dan gunakan kondom cadangan selama sakit + 7 hari setelah sembuh!)',
      'Ganti seluruh pil menjadi antibiotik kotrimoksazol',
      'Hentikan semua cairan minum agar pil tidak larut',
      'Pasti langsung mengalami menopause dini',
    ],
    c: 1,
    e: 'Muntah dalam waktu <= 2–3 jam pasca konsumsi atau diare/muntah berat persisten menurunkan kadar hormon serum di bawah ambang inhibisi ovulasi sehingga diperlakukan serupa aturan lupa pil dan membutuhkan proteksi kondom tambahan.',
  },
  // 31
  {
    topic: 'Faktor Pria pada Infertilitas: Varikokel & Indikasi Operasi Varikokelektomi',
    v: 'Laki-laki 30 tahun bagian dari pasangan infertil 2 tahun memiliki analisis sperma OAT (konsentrasi 9 juta/mL, motilitas 22%) dengan istri sepenuhnya normal sehat. Pada pemeriksaan skrotum berdiri teraba pleksus pampiniformis kiri melebar berbelok-belok seperti sekumpulan cacing ("bag of worms") yang lebih jelas saat manuver Valsalva (Varikokel derajat II–III). Kapan operasi ligasi varikokel (varikokelektomi mikroskopis) paling diindikasikan?',
    o: [
      'Pada semua pria meski analisis spermanya normal sempurna',
      'Bila varikokel teraba secara klinis pada pria dengan analisis sperma abnormal (OAT) dan pasangannya berpotensi subur atau memiliki penyebab infertilitas yang dapat ditangani (terbukti memperbaiki parameter sperma dalam 3–6 bulan pascaoperasi sesuai siklus spermatogenesis ~74 hari!)',
      'Tidak boleh dilakukan karena akan membuat azoospermia',
      'Cukup diberi testosteron injeksi eksogen (justru menekan LH/FSH dan membuat pasien menjadi azoospermia!)',
      'Hanya diobati dengan aspirin',
    ],
    c: 1,
    e: 'Varikokel klinis dengan kelainan semen membaik setelah varikokelektomi (dievaluasi ulang minimal 3–6 bulan karena satu siklus spermatogenesis butuh ~72–74 hari). JANGAN pernah memberi testosteron eksogen pada pria yang ingin punya anak karena umpan balik negatifnya menekan spermatogenesis menjadi oligo/azoospermia!',
  },
  // 32
  {
    topic: 'Bahaya Testosteron Eksogen pada Pria Program Hamil',
    v: 'Seorang pria 34 tahun binaragawan datang karena hasil analisis spermanya menunjukkan azoospermia (0 juta/mL), kedua testis teraba mengecil, dan ia mengaku rutin menyuntikkan steroid anabolik/testosteron eksogen selama 2 tahun terakhir untuk membentuk otot. Mekanisme penyebab infertilitasnya dan langkah pertama penanganannya adalah?',
    o: [
      'Testosteron eksogen merangsang sperma terlalu cepat hingga habis; tambahkan dosis testosteron 2 kali lipat',
      'Umpan balik negatif testosteron eksogen ke hipotalamus-hipofisis menekan sekresi GnRH, LH, dan FSH sehingga testosteron intratestikuler anjlok dan spermatogenesis berhenti total; HENTIKAN steroid/testosteron eksogen (pemulihan butuh 6–12 bulan, bila perlu dibantu hCG/klomifen oleh androlog/urolog)',
      'Terjadi sumbatan mekanik di uretra',
      'Langsung lakukan vasektomi bilateral',
      'Berikan pil kontrasepsi kombinasi pada pria',
    ],
    c: 1,
    e: 'Spermatogenesis bergantung pada kadar tinggi testosteron intratestikuler yang dirangsang oleh LH dan FSH endogen; suplemen testosteron eksogen/steroid anabolik menekan aksis HPG menyebabkan hipogonadisme hipogonadotropik dan azoospermia iatrogenik yang biasanya pulih bertahap setelah obat dihentikan.',
  },
  // 33
  {
    topic: 'Kontrasepsi pada Pasien dengan Hipertensi Terkontrol vs Tidak Terkontrol',
    v: 'Perempuan 37 tahun penderita hipertensi esensial dengan tekanan darah 155/95 mmHg (sedang dalam pengobatan amlodipin, tanpa komplikasi pembuluh darah organ) menginginkan kontrasepsi efektif. Metode mana yang boleh diberikan (aman) vs mana yang sebaiknya dihindari?',
    o: [
      'Berikan pil kontrasepsi kombinasi estrogen tinggi sebagai pilihan utama',
      'Hindari pil/koyo/cincin kombinasi estrogen (MEC 3–4 karena meningkatkan tekanan darah & risiko stroke/IMA); pilih AKDR tembaga (MEC 1) atau metode progestin-only seperti implan, minipil, atau LNG-IUS (MEC 1–2)!',
      'Semua kontrasepsi modern dilarang total bagi penderita hipertensi',
      'Berikan aspirin dosis tinggi sebagai kontrasepsi',
      'Gunakan senggama terputus sebagai metode terbaik',
    ],
    c: 1,
    e: 'Estrogen meningkatkan produksi angiotensinogen hati sehingga memperberat hipertensi dan risiko tromboemboli arteri pada TD >= 140/90 (terutama >= 160/100 mmHg = MEC 4); IUD tembaga (MEC 1) dan progestin non-injeksi aman bagi pasien hipertensi (DMPA MEC 3 bila >= 160/100).',
  },
  // 34
  {
    topic: 'Unexplained Infertility (Infertilitas Tidak Terjelaskan)',
    v: 'Pasangan usia 31 tahun telah mencoba hamil selama 2 tahun namun belum berhasil. Evaluasi lengkap menunjukkan suami normozoospermia, istri berovulasi teratur setiap 28 hari dengan kadar AMH normal, kedua tuba paten pada HSG, kavum uteri normal, dan tidak ada tanda klinis endometriosis/PID. Setelah dinyatakan Unexplained Infertility, pilihan terapi bertahap yang terbukti meningkatkan peluang hamil per siklus adalah?',
    o: [
      'Histerektomi dan adopsi langsung',
      'Modifikasi gaya hidup (henti rokok/alkohol, IMT optimal, hubungan teratur masa subur) diikuti stimulasi ovulasi ringan (klomifen/letrozol) dikombinasikan dengan Inseminasi Intrauterin (IUI) selama 3–4 siklus, dan beralih ke IVF bila gagal',
      'Antibiotik doksisiklin 3 bulan untuk kedua pasangan tanpa infeksi',
      'Tirah baring total selama fase luteal',
      'Kuretase endometrium sebelum ovulasi',
    ],
    c: 1,
    e: 'Sekitar 15–30% pasangan infertil tidak ditemukan kelainan pada tes standar (unexplained infertility); tata laksana berjenjang berbasis bukti dimulai dari induksi ovulasi + IUI sebelum IVF.',
  },
  // 35
  {
    topic: 'Antibodi Antisperma & Kegagalan Uji Pascasenggama vs Pendekatan Modern',
    v: 'Dalam penatalaksanaan infertilitas pria dan wanita modern (konsensus WHO/ESHRE/ASRM), pemeriksaan kuno "Post-Coital Test (PCT / Sims-Huhner test)" untuk menilai lendir serviks setelah hubungan kini TIDAK lagi direkomendasikan secara rutin karena?',
    o: [
      'Menyebabkan alergi berat pada suami',
      'Memiliki variabilitas tinggi, nilai prediktif yang buruk terhadap angka kehamilan, dan tidak mengubah pilihan tata laksana klinis (bila ada faktor serviks atau subfertilitas ringan tetap ditangani langsung dengan IUI melewati serviks)',
      'Sangat mahal seperti MRI',
      'Memerlukan anestesi umum di kamar operasi',
      'Membuat tuba fallopii tersumbat permanen',
    ],
    c: 1,
    e: 'Post-Coital Test sudah ditinggalkan pedoman modern karena reproduktibilitas dan validitas prediktifnya rendah; evaluasi tetap fokus pada analisis sperma, patensi tuba, dan konfirmasi ovulasi/cadangan ovarium.',
  },
  // 36
  {
    topic: 'Kista/Endometritis Kronis atau Polip Submukosa pada Abortus / Infertilitas',
    v: 'Seorang pasien infertilitas menjalani sonohisterografi (SIS) dan histeroskopi diagnostik sebelum IVF yang menemukan adanya polip endometrium 1,5 cm di dinding depan kavum uteri. Mengapa pengangkatan polip tersebut sebelum program hamil/IVF sangat dianjurkan?',
    o: [
      'Agar ukuran rahim membesar dua kali lipat',
      'Polip endometrium menimbulkan efek mekanik seperti "benda asing lokal" dan inflamasi/gangguan reseptivitas endometrium yang menurunkan keberhasilan implantasi embrio, dan polipektomi histeroskopik terbukti meningkatkan angka kehamilan klinis',
      'Karena 95% polip wanita muda adalah kanker ganas lanjut',
      'Agar pasien mengalami menopause dini',
      'Polip hanya mengganggu saat persalinan kala III',
    ],
    c: 1,
    e: 'Polip endometrium dan mioma submukosa mengganggu reseptivitas serta implantasi embrio; polipektomi histeroskopik sebelum IUI/IVF secara bermakna menaikkan peluang implantasi dan kehamilan.',
  },
  // 37
  {
    topic: 'Penggunaan AKDR Hormonal (LNG-IUS) Setelah Risiko Kanker Payudara vs Non-Hormonal',
    v: 'Perempuan 42 tahun riwayat baru selesai operasi dan terapi kanker payudara reseptor hormon positif (ER+) 1 tahun lalu sangat membutuhkan kontrasepsi yang andal karena sedang mengonsumsi Tamoksifen (masih bisa terjadi ovulasi/hamil walau haid kacau, sedangkan Tamoksifen bersifat teratogenik!). Pilihan kontrasepsi terbaik baginya adalah?',
    o: [
      'Pil kontrasepsi kombinasi atau implan etonogestrel (kontraindikasi absolut/relatif pada riwayat kanker payudara!)',
      'AKDR/IUD tembaga non-hormonal (CuT-380A) sebagai pilihan utama tanpa paparan hormon (atau sterilisasi mantap MOW/MOP pasangannya)',
      'Suntik DMPA 3 bulanan',
      'Pil progestin dosis tinggi tiap hari',
      'Koyo transdermal',
    ],
    c: 1,
    e: 'Kanker payudara aktif maupun riwayat kanker payudara merupakan kontraindikasi semua metode hormonal (baik kombinasi maupun progestin-only seperti DMPA/implan/LNG-IUS — MEC 4/3); AKDR tembaga bebas hormon (MEC 1) atau kontap merupakan pilihan aman terbaik.',
  },
  // 38
  {
    topic: 'Kontrasepsi Darurat & Laktasi: Kapan Boleh Kembali Menyusui Setelah Minum Pil Darurat',
    v: 'Seorang ibu yang masih menyusui bayinya usia 7 bulan (sudah mendapat haid pertama sehingga MAL gugur) mengalami kegagalan kondom 24 jam lalu dan mengonsumsi Levonorgestrel 1,5 mg dosis tunggal sebagai kontrasepsi darurat. Terkait kelanjutan menyusui bayinya, instruksi yang benar adalah?',
    o: [
      'Hentikan menyusui selamanya mulai hari ini karena ASI berubah beracun',
      'Boleh TETAP menyusui secara normal tanpa perlu membuang ASI (kadar levonorgestrel yang masuk ke ASI sangat minimal dan aman bagi bayi; berbeda bila memakai Ulipristal asetat di mana sebagian panduan menyarankan memerah & membuang ASI selama 24 jam–7 hari tergantung protokol lokal, atau langsung pasang Cu-IUD yang 100% aman menyusui!)',
      'Tunggu 30 hari tidak boleh memberi ASI sama sekali',
      'Ganti kontrasepsi darurat dengan estrogen 10 tablet per hari',
      'Bayi wajib dirawat di NICU selama 1 minggu',
    ],
    c: 1,
    e: 'Levonorgestrel kontrasepsi darurat maupun IUD tembaga sepenuhnya aman selama menyusui tanpa perlu menghentikan laktasi.',
  },
  // 39
  {
    topic: 'Efek Kontrasepsi Terhadap Siklus Menstruasi Pertama Pasca Penghentian Metode',
    v: 'Pasangan suami istri yang baru melepas Implan subdermal dan AKDR tembaga kemarin sore bertanya kapan mereka aman boleh mulai mencoba program kehamilan (apakah perlu "membersihkan tubuh dari sisa hormon" dulu selama 3–6 bulan sebelum hamil agar bayi tidak cacat?). Penjelasan berbasis bukti medis yang tepat adalah?',
    o: [
      'Wajib menunggu minimal 1 tahun untuk detoksifikasi hormon sebelum hamil kalau tidak janin pasti cacat berat',
      'Tidak perlu periode tunggu/washout khusus — setelah implan atau IUD dilepas (atau habis pil KB), efek kontrasepsi segera hilang cepat dan aman bagi janin jika langsung terjadi kehamilan pada siklus pertama; cukup mulai konsumsi asam folat 400 mcg/hari prakonsepsi sejak sekarang!',
      'IUD tembaga membuat dinding rahim tidak bisa hamil selama 2 tahun setelah dicabut',
      'Harus menjalani kuretase pembersihan sebelum mencoba hamil',
      'Implan harus dibiarkan di lengan selama kehamilan',
    ],
    c: 1,
    e: 'Tidak ada bukti peningkatan kecacatan janin bila kehamilan terjadi segera setelah penghentian pil KB, implan, atau IUD; suplementasi asam folat 400 mcg/hari dimulai minimal 1 bulan sebelum konsepsi sangat dianjurkan mencegah defek tuba neuralis.',
  },
  // 40
  {
    topic: 'Ejakulasi Retrograd pada Pasien Diabetes Melitus sebagai Penyebab Infertilitas Pria',
    v: 'Laki-laki 36 tahun penderita DM tipe 1 selama 15 tahun datang bersama istrinya karena belum punya anak selama 3 tahun. Ia mengeluh saat orgasme sensasinya normal tetapi hampir TIDAK ADA cairan semen yang keluar ("dry orgasm / aspermia"), dan urinnya sesaat setelah orgasme tampak keruh. Pemeriksaan urin pasca-ejakulasi menemukan banyak spermatozoa motil di dalam urin! Diagnosis dan tata laksananya adalah?',
    o: [
      'Azoospermia non-obstruktif berat; langsung donor sperma',
      'Ejakulasi retrograd akibat neuropati otonom diabetes (sfingter vesika interna gagal menutup saat ejakulasi sehingga semen masuk ke kandung kemih); terapi dengan agonis alfa-adrenergik (pseudoefedrin/imipramin) atau pengambilan sperma dari urin teralkalisasi untuk IUI/IVF',
      'Karsinoma prostat lanjut',
      'Varikokel derajat III',
      'Infeksi gonore kronis',
    ],
    c: 1,
    e: 'Kegagalan penutupan leher kandung kemih saat emisi-ejakulasi (akibat neuropati DM, pasca-TURP, atau alfa-bloker tamsulosin) menyebabkan ejakulasi retrograd; diagnosis dikonfirmasi dengan urinalisis pasca-ejakulasi yang menemukan sperma bermakna.',
  },
  // 41
  {
    topic: 'Infeksi Klamidia Asimtomatik & Infertilitas Faktor Tuba',
    v: 'Perempuan 30 tahun sehat tanpa riwayat operasi perut sebelumnya maupun nyeri panggul berat mendapati kedua tuba fallopii-nya tersumbat dan lengket parah dengan perlekatan "violin string" di sekitar hati pada laparoskopi diagnostik infertilitas. Bakteri patogen tersering penyebab kerusakan tuba diam-diam ("silent salpingitis") adalah?',
    o: [
      'Candida albicans',
      'Chlamydia trachomatis (sering bersifat asimtomatik/subklinis pada wanita namun memicu inflamasi kronis tuba, hidrosalping, oklusi tuba, dan risiko kehamilan ektopik tinggi!)',
      'Gardnerella vaginalis',
      'Staphylococcus epidermidis',
      'HPV tipe 6',
    ],
    c: 1,
    e: 'Chlamydia trachomatis menyebabkan sebagian besar PID subklinis/asimtomatik yang merusak silia endosalping dan memicu oklusi tuba serta perihepatitis Fitz-Hugh-Curtis.',
  },
  // 42
  {
    topic: 'Peran Progesteron Fase Luteal & Defek Fase Luteal pada Infertilitas',
    v: 'Untuk mengonfirmasi apakah seorang wanita dengan siklus haid 28–30 hari benar-benar mengalami OVULASI pada suatu siklus (tanpa melakukan USG serial setiap hari), pemeriksaan darah hormon tunggal yang paling bermakna dan hari pengambilannya adalah?',
    o: [
      'FSH pada hari ke-14',
      'Kadar progesteron serum pada pertengahan fase luteal (sekitar hari ke-21 pada siklus 28 hari, atau 7 hari sebelum perkiraan haid berikutnya; kadar > 3 ng/mL membuktikan telah terjadi ovulasi dan terbentuk korpus luteum)',
      'Estrogen pada hari ke-1 haid',
      'Prolaktin setelah makan malam',
      'Testosteron bebas saat haid hari ke-2',
    ],
    c: 1,
    e: 'Kadar progesteron serum melonjak tajam pascaovulasi dari korpus luteum; pengukuran 7 hari sebelum haid berikutnya (hari ke-21 pada siklus 28 hari) mengonfirmasi ovulasi secara biokimiawi.',
  },
  // 43
  {
    topic: 'Penanganan Kegagalan Kontrasepsi: Pil Lupa + Hubungan Berisiko di Minggu ke-1',
    v: 'Perempuan 24 tahun akseptor pil KB kombinasi baru memulai kemasan baru setelah 7 hari plasebo. Ia terlambat memulai kemasan baru selama 3 hari (sudah bebas pil selama 10 hari!) dan tadi malam berhubungan intim tanpa kondom. Mengapa jeda bebas pil yang memanjang di minggu ke-1 paling berisiko memicu ovulasi?',
    o: [
      'Karena pil plasebo berisi estrogen sangat tinggi',
      'Karena perpanjangan masa bebas hormon > 7 hari memberi waktu bagi FSH untuk merekrut folikel dominan hingga matang dan berovulasi, sehingga pasien berisiko tinggi hamil dari hubungan tadi malam dan perlu segera diberi kontrasepsi darurat serta proteksi kondom 7 hari saat mulai pil aktif kembali',
      'Karena sperma bertahan 3 bulan di serviks',
      'Karena endometrium langsung mengalami menstruasi ulang',
      'Tidak berisiko sama sekali karena minggu ke-1 selalu aman mutlak',
    ],
    c: 1,
    e: 'Jendela bebas hormon maksimal untuk menjaga supresi ovarium adalah 7 hari (atau 4 hari pada beberapa regimen dosis sangat rendah); memperpanjang jeda plasebo di awal kemasan baru sering berujung escape ovulation.',
  },
  // 44
  {
    topic: 'Efek Kontrasepsi Suntik DMPA & Risiko Infeksi Saluran Kemih / Tulang',
    v: 'Remaja perempuan 19 tahun ingin menggunakan KB suntik DMPA dalam jangka panjang selama 5 tahun berturut-turut. Selain perubahan pola haid, konseling efek metabolik khas DMPA yang perlu disampaikan oleh dokter sebelum pemakaian jangka panjang adalah?',
    o: [
      'Penurunan berat badan drastis hingga gizi buruk pada semua pengguna',
      'Potensi kenaikan berat badan bertahap pada sebagian pengguna dan penurunan sementara Densitas Mineral Tulang (BMD) akibat kondisi hipoestrogen ringan — yang akan pulih kembali setelah pemakaian DMPA dihentikan (edukasi asupan kalsium, vitamin D, dan olahraga beban)!',
      'Kanker endometrium pasti terjadi dalam 1 tahun',
      'Trombosis arteri koroner akut pada hari pertama suntik',
      'Hipertiroidisme berat',
    ],
    c: 1,
    e: 'DMPA menekan produksi estradiol ovarium sehingga penggunaan berkelanjutan menurunkan BMD sementara (reversible setelah stop) dan dapat meningkatkan nafsu makan/berat badan pada sebagian pasien, tanpa menaikkan risiko trombosis VTE secara bermakna.',
  },
  // 45
  {
    topic: 'Pemasangan AKDR/IUD pada Wanita dengan Riwayat Kehamilan Ektopik Sebelumnya',
    v: 'Perempuan 32 tahun pernah mengalami kehamilan ektopik di tuba kanan 2 tahun lalu (telah ditangani salpingektomi kanan). Saat ini ia belum ingin hamil dan meminta dipasang AKDR/IUD tembaga. Apakah riwayat kehamilan ektopik sebelumnya merupakan kontraindikasi pemasangan IUD menurut WHO MEC?',
    o: [
      'Ya, kontraindikasi absolut MEC 4 karena IUD menyebabkan kehamilan ektopik di masa lalu',
      'TIDAK (WHO MEC Kategori 1 — boleh dipasang tanpa batasan!), karena IUD sangat efektif mencegah kehamilan secara keseluruhan sehingga risiko absolut terjadinya kehamilan ektopik pada pengguna IUD sebenarnya jauh lebih rendah daripada tidak ber-KB sama sekali',
      'Hanya boleh memakai senggama terputus',
      'Wajib dilakukan histerektomi',
      'Harus menunggu 20 tahun baru boleh memakai IUD',
    ],
    c: 1,
    e: 'IUD TIDAK menyebabkan kehamilan ektopik (justru menurunkan risiko absolut terjadinya kehamilan maupun ektopik dibanding tanpa kontrasepsi), sehingga riwayat kehamilan ektopik termasuk MEC kategori 1; hanya saja jika sampai hamil dengan IUD terpasang, harus segera dicurigai lokasi ektopik.',
  },
  // 46
  {
    topic: 'Kontrasepsi pada Ibu dengan DM Tanpa Komplikasi vs Dengan Komplikasi Vaskular',
    v: 'Perempuan 34 tahun P2A0 menderita diabetes melitus tipe 2 sudah 22 tahun dan telah mengalami nefropati diabetik (proteinuria bermakna) serta retinopati diabetik (komplikasi mikrovaskular organ target). Pilihan kontrasepsi yang kontraindikasi (MEC 3/4) dan pilihan paling aman (MEC 1) untuknya adalah?',
    o: [
      'Aman menggunakan pil kombinasi dan DMPA, dilarang memakai IUD tembaga',
      'Pil kontrasepsi kombinasi (dan suntik DMPA) harus DIHINDARI karena DM dengan komplikasi vaskular/durasi > 20 tahun berisiko tinggi komplikasi trombosis arteri/kardiovaskular; pilihan paling aman adalah AKDR tembaga (MEC 1) atau metode mantap MOW/MOP (dan minipil/implan/LNG-IUS masuk MEC 2 relatif lebih aman tanpa estrogen)',
      'Suntik kombinasi sebulan sekali adalah lini pertama',
      'Kontrasepsi darurat setiap minggu',
      'Cincin vagina estrogen tinggi',
    ],
    c: 1,
    e: 'Pada DM lama (> 20 tahun) atau disertai nefropati/retinopati/neuropati/penyakit vaskular, semua metode kombinasi estrogen maupun DMPA (berefek pada lipid & vaskular) menjadi MEC 3–4; IUD tembaga bebas hormon (MEC 1) menjadi pilihan terbaik.',
  },
  // 47
  {
    topic: 'Oligozoospermia Idiopatik vs Pemeriksaan Genetik Mikrodelesi Kromosom Y',
    v: 'Seorang pria sehat 30 tahun dengan hasil analisis sperma menunjukkan konsentrasi sperma sangat rendah (< 5 juta/mL, oligozoospermia berat) hingga azoospermia non-obstruktif tanpa riwayat gondongan, trauma testis, varikokel, maupun paparan obat/panas, kadar FSH tinggi. Dua pemeriksaan genetik penting yang dianjurkan sebelum pasangan menjalani IVF-ICSI adalah?',
    o: [
      'Golongan darah ABO dan rhesus saja',
      'Pemeriksaan Kariotipe kromosom (untuk menyingkirkan Sindrom Klinefelter 47,XXY) DAN uji Mikrodelesi Kromosom Y (wilayah AZFa, AZFb, AZFc — karena anak laki-laki hasil ICSI akan mewarisi delesi kromosom Y tersebut!)',
      'Pemeriksaan Pap smear pria',
      'Kadar CA-125 serum',
      'Tes widal',
    ],
    c: 1,
    e: 'Pada azoospermia non-obstruktif atau oligozoospermia berat (< 5 juta/mL), terdapat peningkatan signifikan kelainan genetik berupa Sindrom Klinefelter (47,XXY) dan mikrodelesi Yq (AZFa/b/c; delesi AZFa/b memiliki prognosis sangat buruk untuk pengambilan sperma TESE).',
  },
  // 48
  {
    topic: 'Perawatan Luka dan Pelepasan Implan yang Tidak Teraba (Non-Palpable Implant)',
    v: 'Perempuan 29 tahun datang ke Puskesmas meminta pencabutan implan KB 1 batang yang telah dipasang 3 tahun lalu, namun saat dokter mempalpasi lengan atas kiri, batang implan SAMA SEKALI TIDAK TERABA di bawah kulit. Tindakan yang benar dan aman adalah?',
    o: [
      'Langsung sayat dalam secara membabi-buta di seluruh lengan atas dengan pisau bedah hingga ketemu',
      'JANGAN melakukan insisi eksplorasi tanpa lokasi pasti karena berisiko cedera saraf/pembuluh darah brakialis! Rujuk atau lakukan pencitraan USG resolusi tinggi (atau X-ray karena implan modern bersifat radiopak) untuk melokalisasi posisi implan (dan gunakan cadangan kondom bila sudah lewat masa aktif sambil menunggu pencabutan terpimpin)',
      'Pasang implan baru lagi tepat di atasnya tanpa mencari yang lama',
      'Berikan antibiotik 14 hari agar implan larut sendiri',
      'Lakukan foto toraks dulu baru histerektomi',
    ],
    c: 1,
    e: 'Implan yang tidak teraba (deep insertion atau migrasi jarang) tidak boleh dieksplorasi buta karena dapat merusak nervus medianus/ulnaris maupun arteri brakialis; lokalisasi wajib dengan USG berfrekuensi tinggi atau foto rontgen sebelum ekstraksi oleh tenaga terlatih.',
  },
  // 49
  {
    topic: 'Keguguran Berulang (Recurrent Pregnancy Loss): Uji Trombofilia Didapat (APS)',
    v: 'Selain kelainan kromosom embrio dan septum uterus, perempuan 30 tahun dengan riwayat 3 kali keguguran berturut-turut pada usia kehamilan 10–14 minggu (atau kematian janin > 10 minggu / preeklamsia berat < 34 minggu) wajib diskrining untuk kelainan autoimun didapat yang dapat diobati dengan aspirin dosis rendah + heparin selama hamil berikutnya, yaitu?',
    o: [
      'Sindrom Meigs',
      'Sindrom Antifosfolipid (APS — memeriksa Antikoagulan Lupus, Antibodi Antikardiolipin IgG/IgM, dan Anti-beta-2-glikoprotein I sebanyak 2 kali berjarak minimal 12 minggu!)',
      'Sindrom Asherman',
      'Penyakit Paget vulva',
      'Hiperprolaktinemia',
    ],
    c: 1,
    e: 'Antiphospholipid Syndrome (APS) adalah penyebab abortus berulang paling penting yang dapat diintervensi (terapi aspirin dosis rendah + heparin LMWH selama kehamilan secara drastis menaikkan angka kelahiran hidup).',
  },
  // 50
  {
    topic: 'Konseling Prakonsepsi Penting (Asam Folat, Skrining Rubella, & Kontrol Penyakit Kronis)',
    v: 'Pasangan muda sehat merencanakan kehamilan pertama dalam 2–3 bulan ke depan dan datang melakukan konsultasi prakonsepsi. Untuk mencegah cacat bawaan serius sistem saraf pusat janin (spina bifida / anensefali), intervensi suplementasi yang harus sudah dimulai sejak minimal 1 bulan sebelum konsepsi hingga akhir trimester I pada wanita risiko rata-rata adalah?',
    o: [
      'Vitamin A dosis sangat tinggi 50.000 IU/hari (justru teratogenik!)',
      'Asam folat 400 mcg (0,4 mg) setiap hari (atau 4.000 mcg / 4 mg pada ibu dengan riwayat anak sebelumnya menderita defek tuba neuralis)',
      'Doksisiklin 100 mg/hari',
      'Valproat 500 mg/hari (justru memicu spina bifida!)',
      'Isotretinoin oral',
    ],
    c: 1,
    e: 'Penutupan tuba neuralis terjadi sangat dini pada minggu ke-4–6 gestasi (hari ke-28 pascakonsepsi, sering sebelum ibu sadar hamil); karenanya asam folat 400 mcg/hari dimulai minimal 1 bulan prakonsepsi (4 mg/hari pada risiko tinggi riwayat NTD sebelumnya).',
  },
];

export const OBSGYN2_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn2-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
