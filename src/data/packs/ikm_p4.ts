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
    topic: 'SKN (Perpres 72/2012) — 7 Subsistem Kesehatan Nasional',
    v: 'Kementerian Kesehatan merencanakan program penguatan kemandirian bahan baku obat esensial dalam negeri, pemangkasan rantai distribusi farmasi ke daerah 3T, dan pengendalian mutu alat diagnostik laboratorium puskesmas agar tidak bergantung pada impor. Kebijakan ini secara spesifik masuk ke dalam subsistem manakah pada Sistem Kesehatan Nasional (SKN)?',
    o: [
      'Subsistem Upaya Kesehatan',
      'Subsistem Penelitian dan Pengembangan Kesehatan',
      'Subsistem Sediaan Farmasi, Alat Kesehatan, dan Makanan',
      'Subsistem Pembiayaan Kesehatan',
      'Subsistem Pemberdayaan Masyarakat',
    ],
    c: 2,
    e: 'Tujuh subsistem SKN (Perpres 72/2012): (1) Upaya Kesehatan, (2) Penelitian & Pengembangan, (3) Pembiayaan Kesehatan, (4) SDM Kesehatan, (5) Sediaan Farmasi, Alkes & Makanan, (6) Manajemen, Informasi & Regulasi Kesehatan, (7) Pemberdayaan Masyarakat.',
    oe: [
      'Salah: Subsistem Upaya Kesehatan berfokus pada penyelenggaraan layanan UKP dan UKM di faskes dan masyarakat.',
      'Salah: Litbangkes mengurus riset ilmiah dan pengembangan inovasi kesehatan berbasis bukti.',
      'Benar: pengadaan, ketersediaan, pemerataan, dan pengawasan mutu obat serta alat kesehatan masuk dalam Subsistem Sediaan Farmasi, Alkes, dan Makanan.',
      'Salah: Pembiayaan Kesehatan mengatur mobilisasi dana JKN, APBN/APBD, dan sistem pembayaran klaim.',
      'Salah: Pemberdayaan Masyarakat menumbuhkan kemandirian warga lewat kader, posyandu, dan UKBM.',
    ],
  },
  // 2
  {
    topic: '4 Fungsi Pokok Sistem Kesehatan (WHO / SKN)',
    v: 'Dinas Kesehatan Kabupaten menerbitkan regulasi standar akreditasi klinik pratama, menetapkan pedoman audit medis wajib, serta mengawasi izin praktik tenaga kesehatan guna menjamin mutu layanan yang aman bagi masyarakat. Fungsi pokok sistem kesehatan apakah yang dijalankan Dinas Kesehatan tersebut?',
    o: [
      'Resource generation (Penyediaan sumber daya)',
      'Service provision (Penyediaan layanan)',
      'Stewardship / Governance (Pengaturan dan pengawasan)',
      'Risk pooling (Pengumpulan dana)',
      'Purchasing (Pembelian layanan)',
    ],
    c: 2,
    e: 'Empat fungsi pokok sistem kesehatan: (1) Service provision (pemberian layanan UKP/UKM), (2) Financing (penghimpunan & belanja dana), (3) Resource generation (penyiapan SDM, sarana, teknologi, alkes), (4) Stewardship/Governance (regulasi, kebijakan, perizinan, pengawasan mutu).',
    oe: [
      'Salah: Resource generation berfokus pada produksi dan distribusi tenaga medis, alat, obat, atau bangunan faskes.',
      'Salah: Service provision adalah pemberian layanan kesehatan langsung kepada pasien atau masyarakat.',
      'Benar: Stewardship mencakup penetapan regulasi, standar mutu, akreditasi, izin praktik, dan fungsi pengawasan pemerintah.',
      'Salah: Risk pooling adalah fungsi pengumpulan premi asuransi untuk menanggung risiko sakit bersama.',
      'Salah: Purchasing adalah fungsi pembayar (BPJS) dalam membeli paket layanan dari fasilitas kesehatan.',
    ],
  },
  // 3
  {
    topic: 'UKP vs UKM Esensial dan Pengembangan',
    v: 'Puskesmas Sukamaju hendak menganggarkan dua program baru: (A) Pembentukan pos kesehatan kerja bagi perajin batik yang terpapar zat warna kimia, serta (B) Penyuluhan gizi seimbang di posyandu balita untuk menekan prevalensi stunting kecamatan. Berdasarkan Permenkes tentang Puskesmas, klasifikasi kedua program UKM tersebut yang paling tepat adalah?',
    o: [
      'Keduanya merupakan UKM Esensial',
      'Program A adalah UKM Pengembangan dan Program B adalah UKM Esensial (Gizi)',
      'Program A adalah UKP Sekunder dan Program B adalah UKM Pengembangan',
      'Keduanya merupakan UKP Primer perseorangan',
      'Program A adalah UKM Esensial Kesling dan Program B adalah UKP Primer',
    ],
    c: 1,
    e: 'UKM Esensial wajib ada di setiap Puskesmas mencakup 5 program utama: Promkes, Kesehatan Lingkungan, KIA-KB, Gizi, dan Pencegahan & Pengendalian Penyakit (P2P). Sementara Kesehatan Kerja, Kesehatan Jiwa, Gigi-Mulut Masyarakat, Lansia/Olahraga termasuk UKM Pengembangan sesuai kekhasan masalah wilayah.',
    oe: [
      'Salah: kesehatan kerja pada pengrajin spesifik wilayah termasuk UKM Pengembangan, bukan UKM Esensial wajib.',
      'Benar: kesehatan kerja merupakan UKM Pengembangan sesuai potensi masalah lokal, sedangkan pelayanan gizi masyarakat termasuk 5 UKM Esensial wajib.',
      'Salah: program pos kesehatan kerja komunitas tergolong UKM, bukan UKP sekunder RS.',
      'Salah: penyuluhan posyandu dan pos kesehatan kerja menyasar kelompok/komunitas (UKM), bukan UKP perseorangan.',
      'Salah: layanan gizi masyarakat di posyandu adalah UKM Esensial, bukan UKP.',
    ],
  },
  // 4
  {
    topic: 'Puskesmas ILP (Permenkes 19/2024) — Pembagian 5 Klaster',
    v: 'Seorang remaja putri usia 16 tahun datang ke puskesmas mengeluh sering pusing dan lemah akibat anemia defisiensi besi, sedangkan di ruang lain seorang warga usia 45 tahun mengikuti skrining hipertensi dan kanker serviks IVA, dan petugas kesling melakukan surveilans vektor DBD di kelurahan. Penempatan layanan ketiganya pada sistem klaster Integrasi Layanan Primer (ILP) berturut-turut berada di klaster?',
    o: [
      'Klaster 1, Klaster 2, dan Klaster 3',
      'Klaster 2, Klaster 3, dan Klaster 4',
      'Klaster 3, Klaster 4, dan Klaster 5',
      'Klaster 2, Klaster 4, dan Klaster 5',
      'Klaster 1, Klaster 3, dan Klaster 5',
    ],
    c: 1,
    e: 'Lima Klaster ILP Puskesmas (Permenkes 19/2024): Klaster 1 (Manajemen), Klaster 2 (Ibu dan Anak: ibu hamil, bersalin, nifas, bayi, balita, anak prasekolah, usia sekolah & remaja), Klaster 3 (Usia Dewasa & Lanjut Usia), Klaster 4 (Penanggulangan Penyakit Menular & Kesehatan Lingkungan), Klaster 5 (Lintas Klaster: UGD, lab, farmasi, ranap, gigi).',
    oe: [
      'Salah: Klaster 1 adalah Manajemen Puskesmas, bukan pelayanan klinis remaja.',
      'Benar: remaja 16 tahun masuk Klaster 2 (Ibu, Anak & Remaja), pasien 45 tahun masuk Klaster 3 (Dewasa & Lansia), dan surveilans DBD masuk Klaster 4 (Penyakit Menular & Kesling).',
      'Salah: menggeser seluruh kelompok satu tingkat ke atas tidak sesuai nomenklatur 5 klaster ILP.',
      'Salah: pasien dewasa 45 tahun skrining PTM dan IVA berada di Klaster 3, bukan Klaster 4.',
      'Salah: Klaster 1 khusus manajemen internal dan Klaster 5 adalah dukungan lintas klaster (IGD/lab/farmasi).',
    ],
  },
  // 5
  {
    topic: 'Puskesmas ILP — Klaster 5 (Lintas Klaster)',
    v: 'Dalam tata kelola Puskesmas berbasis klaster Integrasi Layanan Primer (ILP), unit manakah yang dikelompokkan sebagai Klaster 5 (Lintas Klaster) karena melayani rujukan internal dari Klaster 2, 3, maupun 4?',
    o: [
      'Unit Kepegawaian, Keuangan, dan Sistem Informasi Manajemen Puskesmas',
      'Poli Ibu Hamil, Imunisasi Bayi, dan Kesehatan Remaja',
      'Pelayanan Kegawatdaruratan, Rawat Inap, Laboratorium, Farmasi, dan Kesehatan Gigi-Mulut',
      'Surveilans Epidemiologi Penyakit Menular dan Inspeksi Sanitasi Tempat Umum',
      'Skrining Penyakit Tidak Menular Usia Produktif dan Posbindu Lansia',
    ],
    c: 2,
    e: 'Klaster 5 (Lintas Klaster) mencakup layanan yang menopang dan melayani seluruh siklus hidup dari klaster 2–4, seperti pelayanan gawat darurat, rawat inap, kefarmasian, laboratorium, serta kesehatan gigi dan mulut.',
    oe: [
      'Salah: kepegawaian, keuangan, dan manajemen mutu merupakan lingkup Klaster 1 (Manajemen).',
      'Salah: ibu hamil, bayi, balita, dan remaja merupakan lingkup Klaster 2.',
      'Benar: IGD, rawat inap, laboratorium, farmasi, dan poli gigi-mulut bekerja lintas klaster melayani Klaster 2, 3, maupun 4.',
      'Salah: pengendalian penyakit menular dan kesehatan lingkungan adalah lingkup Klaster 4.',
      'Salah: skrining PTM dewasa dan lansia berada di Klaster 3.',
    ],
  },
  // 6
  {
    topic: 'Puskesmas — Kriteria Wilayah Kerja (Perdesaan vs Perkotaan vs Terpencil)',
    v: 'Sebuah puskesmas berlokasi di kecamatan dengan ciri: 70% penduduk bekerja di sektor agraris pertanian, rumah sakit terdekat berjarak 12 km, tidak ada fasilitas hotel/penginapan, jarak akses ke pasar terdekat 4 km, dan cakupan listrik rumah tangga masih 78%. Sesuai klasifikasi wilayah kerja puskesmas, puskesmas ini masuk kategori?',
    o: [
      'Kawasan Perkotaan',
      'Kawasan Perdesaan',
      'Kawasan Terpencil',
      'Kawasan Sangat Terpencil',
      'Kawasan Metropolitan Khusus',
    ],
    c: 1,
    e: 'Kriteria Perdesaan vs Perkotaan: Perdesaan (> 50% agraris/maritim, sekolah > 2,5 km, pasar > 2 km, RS > 5 km, hotel (-), listrik < 90%). Perkotaan (> 50% non-agraris, sekolah < 2,5 km, pasar < 2 km, RS < 5 km, hotel (+), listrik > 90%). Terpencil (akses sulit ke ibukota kab > 6 jam atau transport 1x/minggu); Sangat Terpencil (perbatasan/pulau terluar, > 8 jam atau transport 1x/bulan/pesawat).',
    oe: [
      'Salah: kawasan perkotaan mensyaratkan > 50% sektor non-agraris, jarak RS < 5 km, pasar < 2 km, hotel ada, dan listrik > 90%.',
      'Benar: mayoritas agraris (> 50%), jarak RS > 5 km (12 km), pasar > 2 km (4 km), tidak ada hotel, dan listrik < 90% (78%) memenuhi seluruh kriteria Kawasan Perdesaan.',
      'Salah: kawasan terpencil ditandai isolasi transportasi umum minimal 1x/minggu atau waktu tempuh > 6 jam ke ibukota kabupaten.',
      'Salah: kawasan sangat terpencil berada di pulau terluar/perbatasan dengan akses > 8 jam atau 1x/bulan.',
      'Salah: tidak ada klasifikasi kawasan metropolitan khusus dalam kriteria wilayah kerja puskesmas.',
    ],
  },
  // 7
  {
    topic: 'Puskesmas — Kriteria Terpencil vs Sangat Terpencil & Pustu Zero-Dose',
    v: 'Di sebuah kecamatan kepulauan terluar perbatasan negara, transportasi kapal reguler ke ibukota kabupaten hanya ada 1 kali per bulan dengan waktu tempuh laut lebih dari 10 jam. Selain itu, ditemukan puluhan bayi yang sama sekali belum pernah mendapat imunisasi rutin (zero-dose children). Untuk menjangkau kelompok zero-dose di gugus desa tersebut secara permanen sesuai kebijakan Kemenkes, struktur jaringan puskesmas minimal yang ditempatkan beserta tenaga minimalnya adalah?',
    o: [
      'Puskesmas Keliling dengan tenaga sopir saja',
      'Puskesmas Pembantu (Pustu) melayani 2–3 desa dengan minimal 1 perawat dan 1 bidan',
      'Rumah Sakit Tipe A langsung di tiap pulau kecil',
      'Klinik Estetika Swasta Mandiri',
      'Gudang Farmasi Pusat tanpa tenaga klinis',
    ],
    c: 1,
    e: 'Wilayah ini berkategori Sangat Terpencil (> 8 jam / transport 1x/bulan). Untuk meningkatkan jangkauan layanan primer dan menemukan zero-dose children melalui Electronic Immunization Registry (EIR), ditempatkan unit permanen Pustu (melayani 2–3 desa/kelurahan) dengan SDM minimal 1 perawat dan 1 bidan (serta kader pada era ILP).',
    oe: [
      'Salah: Pusling bersifat bergerak periodik dan tetap harus membawa tenaga medis/paramedis, bukan sopir saja.',
      'Benar: Pustu adalah jejaring layanan permanen di desa/kelurahan (2–3 desa) dengan tenaga minimal 1 perawat dan 1 bidan guna menjangkau populasi terpencil termasuk zero-dose children.',
      'Salah: RS Tipe A adalah rujukan nasional tersier di ibukota provinsi, bukan fasilitas desa kepulauan.',
      'Salah: klinik estetika tidak menangani imunisasi esensial masyarakat.',
      'Salah: gudang farmasi tidak menyelenggarakan pelayanan klinis imunisasi kepada bayi.',
    ],
  },
  // 8
  {
    topic: 'Puskesmas Pembantu (Pustu) vs Puskesmas Keliling (Pusling) & Standar Jumlah PKM',
    v: 'Dahulu berdasar Inpres 5/1974 satu puskesmas dipatok kaku per 30.000 penduduk, namun berdasarkan regulasi Puskesmas terbaru (Permenkes 19/2024), berapakah dasar ketetapan pendirian Puskesmas di wilayah administratif?',
    o: [
      'Satu Puskesmas hanya boleh berdiri jika jumlah penduduk minimal 100.000 jiwa',
      'Didirikan pada setiap kecamatan, dan dapat lebih dari 1 Puskesmas sesuai analisis jumlah penduduk, aksesibilitas, dan beban kerja',
      'Maksimal 1 Puskesmas untuk satu kabupaten/kota',
      'Hanya didirikan di kawasan perkotaan yang memiliki rumah sakit',
      'Wajib berdiri di setiap RW tanpa mempertimbangkan kecamatan',
    ],
    c: 1,
    e: 'Sesuai regulasi terbaru (Permenkes 19/2024 menggantikan patokan kaku 1 PKM/30.000 penduduk era Inpres 5/1974), Puskesmas didirikan pada setiap kecamatan, dan pada kondisi tertentu dapat didirikan lebih dari satu Puskesmas di satu kecamatan dengan pertimbangan kebutuhan pelayanan, jumlah penduduk, dan aksesibilitas.',
    oe: [
      'Salah: batas 100.000 jiwa tidak pernah menjadi syarat minimum berdirinya sebuah Puskesmas.',
      'Benar: setiap kecamatan wajib memiliki minimal 1 Puskesmas dan dapat ditambah > 1 unit berdasarkan populasi serta akses geografis wilayah.',
      'Salah: 1 kabupaten/kota terdiri atas banyak kecamatan yang masing-masing membutuhkan layanan puskesmas.',
      'Salah: puskesmas justru vital di kawasan perdesaan, terpencil, dan sangat terpencil yang jauh dari rumah sakit.',
      'Salah: unit pelayanan kesehatan di tingkat desa/kelurahan dilaksanakan oleh Pustu atau Posyandu, bukan mendirikan Puskesmas di tiap RW.',
    ],
  },
  // 9
  {
    topic: 'Laporan Bulanan & Tahunan Puskesmas (SP2TP / SIMPUS)',
    v: 'Setiap awal bulan Januari 2027, tim manajemen Puskesmas wajib menyusun laporan rekapitulasi tahunan mencakup data inventaris peralatan medis, kondisi gedung, kepegawaian ASN/PPPK, serta daftar sarana fasilitas kesehatan jejaring wilayah untuk dikirim ke Dinas Kesehatan Kabupaten. Di saat yang sama, poli umum merekap laporan bulanan data kesakitan (jumlah kasus penyakit per kode ICD) untuk periode Desember. Jenis formulir laporan tahunan dan laporan bulanan kesakitan tersebut adalah?',
    o: [
      'LT1-3 untuk laporan tahunan dan LB1 untuk laporan bulanan kesakitan',
      'LB2 untuk laporan tahunan dan W1 untuk laporan bulanan kesakitan',
      'LB1 untuk laporan tahunan dan LT1 untuk laporan bulanan kesakitan',
      'LB4 untuk laporan tahunan dan LB3 untuk laporan bulanan kesakitan',
      'W2 untuk laporan tahunan dan LB1S untuk laporan bulanan kesakitan',
    ],
    c: 0,
    e: 'Kode laporan SP2TP Puskesmas: LB1 (Laporan Bulanan Data Kesakitan), LB2/LPLPO (Pemakaian & Lembar Permintaan Obat), LB3 (Gizi, KIA, Imunisasi, P2P), LB4 (Kegiatan Puskesmas). Laporan Tahunan: LT1 (Data Dasar Puskesmas), LT2 (Kepegawaian), LT3 (Peralatan). Sementara LB1S (sentinel), W1 (KLB <= 24 jam), W2 (mingguan penyakit potensial wabah).',
    oe: [
      'Benar: LT1–3 (LT1 data dasar, LT2 kepegawaian, LT3 peralatan) adalah laporan tahunan, sedangkan LB1 adalah laporan bulanan data kesakitan.',
      'Salah: LB2 merupakan laporan pemakaian obat (LPLPO) bulanan, sedangkan W1 adalah laporan wabah dalam 24 jam.',
      'Salah: urutan terbalik; LB1 adalah laporan bulanan kesakitan dan LT1 adalah laporan tahunan data dasar.',
      'Salah: LB3 dan LB4 sama-sama laporan bulanan (LB3 Gizi-KIA-P2P, LB4 kegiatan PKM), bukan laporan tahunan.',
      'Salah: W2 adalah laporan mingguan potensial KLB dan LB1S adalah laporan bulanan sentinel diare/ISPA/PD3I tertentu.',
    ],
  },
  // 10
  {
    topic: 'Manajemen Fungsi POACE — Controlling vs Evaluating',
    v: 'Saat program imunisasi campak-rubella massal sedang berlangsung di minggu kedua, Kepala Puskesmas meninjau langsung penyimpanan rantai dingin, memastikan suhu lemari es tetap 2–8°C, serta mencocokkan logistik vaksin yang keluar agar sesuai rencana sebelum program selesai. Fungsi manajemen POACE manakah yang sedang dilakukan?',
    o: [
      'Planning (Perencanaan)',
      'Organizing (Pengorganisasian)',
      'Actuating (Penggerakan)',
      'Controlling (Pengawasan saat berjalan)',
      'Evaluating (Penilaian hasil akhir periode)',
    ],
    c: 3,
    e: 'Dalam fungsi POACE: Planning (merencanakan), Organizing (membagi tugas/struktur), Actuating (menggerakkan/eksekusi staf), Controlling (pengawasan dan koreksi deviasi SAAT kegiatan sedang berjalan), Evaluating (penilaian dampak dan pencapaian target SETELAH program/periode selesai).',
    oe: [
      'Salah: Planning dilakukan di awal sebelum pelaksanaan program untuk menyusun RUK/RPK.',
      'Salah: Organizing mengatur pembagian peran, jadwal, dan struktur pelaksana.',
      'Salah: Actuating adalah tindakan memotivasi dan menggerakkan tim menjalankan tugas.',
      'Benar: Controlling adalah pemantauan mutu, cold chain, dan kesesuaian pelaksanaan ketika program sedang berjalan.',
      'Salah: Evaluating menilai pencapaian output/outcome setelah seluruh siklus program berakhir.',
    ],
  },
  // 11
  {
    topic: 'Alur Sistem Pelayanan Kesehatan — Input, Proses, Output, Outcome, Impact',
    v: 'Puskesmas mengadakan kelas ibu hamil dengan dukungan anggaran BOK, bidan terlatih, dan media lembar balik. Setelah 6 bulan berjalan, tercatat 90% ibu hamil mengikuti minimal 4 kali kelas (Cakupan K4 naik dari 65% menjadi 92%), kepatuhan minum tablet tambah darah mencapai 88%, dan setelah 2 tahun angka anemia ibu hamil serta Angka Kematian Ibu (AKI) di kecamatan menurun signifikan. Pada alur sistem program kesehatan, kenaikan kepatuhan ibu serta penurunan AKI berturut-turut merupakan?',
    o: [
      'Input dan Proses',
      'Proses dan Output',
      'Output dan Outcome',
      'Outcome (perubahan perilaku kepatuhan) dan Impact (penurunan morbiditas/mortalitas AKI)',
      'Input dan Impact',
    ],
    c: 3,
    e: 'Alur sistem kesehatan: Input (5M/6M: anggaran BOK, bidan, lembar balik) -> Proses (POACE: pelaksanaan kelas bumil) -> Output (hasil langsung kegiatan: cakupan 90% kelas & K4 92%) -> Outcome (perubahan perilaku/pengetahuan jangka menengah: kepatuhan konsumsi TTD) -> Impact (dampak jangka panjang derajat kesehatan: turunnya angka kesakitan anemia dan kematian AKI).',
    oe: [
      'Salah: Input adalah sumber daya (dana, SDM, sarana) sedangkan Proses adalah pelaksanaan kegiatannya.',
      'Salah: Proses adalah penyelenggaraan kelas ibu hamil, sedangkan Output adalah jumlah peserta/cakupan K4.',
      'Salah: penurunan angka kesakitan dan kematian populasi (AKI) dalam jangka panjang merupakan Impact, bukan sekadar Outcome.',
      'Benar: peningkatan perilaku kepatuhan minum TTD adalah Outcome jangka menengah, sedangkan penurunan angka anemia dan AKI adalah Impact jangka panjang.',
      'Salah: Input berupa biaya, tenaga, dan alat peraga di awal kegiatan.',
    ],
  },
  // 12
  {
    topic: 'Manajemen Puskesmas — P1 (RUK/RPK), Lokmin Bulanan & Tribulanan',
    v: 'Setiap tiga bulan sekali, Kepala Puskesmas bersama Camat mengundang Kepala Desa, Koramil, Polsek, KUA, tokoh masyarakat, dan instansi lintas sektor kecamatan untuk mengevaluasi pencapaian indikator kesehatan wilayah, menyelaraskan program kerja sama, serta mengatasi hambatan non-medis di masyarakat. Forum manajemen puskesmas apakah yang sedang diselenggarakan?',
    o: [
      'Lokakarya Mini Bulanan Pertama',
      'Lokakarya Mini Bulanan Rutin',
      'Lokakarya Mini Tribulanan Lintas Sektor',
      'Survei Mawas Diri (SMD)',
      'Musyawarah Masyarakat Desa (MMD)',
    ],
    c: 2,
    e: 'Siklus manajemen puskesmas: P1 (Perencanaan: RUK disusun tahun n-1, RPK disusun tahun berjalan n), P2 (Penggerakan & Pelaksanaan: Lokmin Bulanan internal puskesmas untuk pembagian tugas & monitoring program, serta Lokmin Tribulanan Lintas Sektor bersama camat & lintas sektor setiap 3 bulan), P3 (Pengawasan, Pengendalian & Penilaian kinerja/PKP).',
    oe: [
      'Salah: Lokmin Bulanan Pertama bersifat internal staf puskesmas untuk membagi tugas awal tahun dan sosialisasi RPK.',
      'Salah: Lokmin Bulanan Rutin melibatkan staf internal puskesmas dan jejaringnya tiap bulan, bukan lintas sektor kecamatan.',
      'Benar: Lokakarya Mini Tribulanan melibatkan camat dan instansi lintas sektor kecamatan setiap 3 bulan sekali.',
      'Salah: SMD adalah pengumpulan data masalah kesehatan di desa oleh kader bersama warga.',
      'Salah: MMD adalah pertemuan warga tingkat desa untuk menyepakati prioritas masalah hasil SMD.',
    ],
  },
  // 13
  {
    topic: 'Prioritas Masalah Kesehatan — Metode USG vs Hanlon vs CARL',
    v: 'Dalam rapat perencanaan P1 Puskesmas terdapat tiga masalah prioritas: tingginya kasus DBD dengan angka kematian anak, kurangnya kader posbindu, dan atap ruang tunggu pustu bocor. Tim puskesmas menilai setiap masalah dengan skor 1–5 berdasarkan seberapa mendesak waktu penanganannya, seberapa parah akibatnya jika dibiarkan, dan seberapa cepat masalah akan membesar bila tak ditangani. Metode penentuan prioritas masalah apakah ini?',
    o: [
      'Metode CARL (Capability, Accessibility, Readiness, Leverage)',
      'Metode USG (Urgency, Seriousness, Growth)',
      'Metode Bryant',
      'Metode Delbeq',
      'Metode Fishbone Ishikawa',
    ],
    c: 1,
    e: 'Metode USG menilai skor 1–5 pada 3 kriteria: Urgency (seberapa mendesak waktunya), Seriousness (seberapa serius dampak/fatalitasnya), dan Growth (seberapa cepat masalah berkembang memburuk jika tidak segera ditangani).',
    oe: [
      'Salah: CARL menilai kesiapan dan kemampuan tim pemecah masalah (Capability, Accessibility, Readiness, Leverage).',
      'Benar: USG menilai tingkat kedaruratan waktu (Urgency), keparahan akibat (Seriousness), dan kecepatan eskalasi masalah (Growth).',
      'Salah: Metode Bryant memakai kriteria Community concern, Prevalence, Seriousness, Manageability.',
      'Salah: Metode Delbeq menentukan prioritas secara kualitatif melalui kesepakatan pakar dengan pembobotan bertahap.',
      'Salah: Fishbone Ishikawa digunakan mencari akar penyebab masalah (RCA), bukan memeringkat prioritas masalah.',
    ],
  },
  // 14
  {
    topic: 'Pemberdayaan Desa — SMD vs MMD',
    v: 'Kader desa bersama bidan desa dan tokoh warga baru saja selesai mengunjungi 200 rumah untuk mendata masalah sanitasi jamban dan ibu hamil berisiko tinggi (Survei Mawas Diri). Langkah lanjutan yang tepat untuk memaparkan temuan survei tersebut kepada warga dan menyepakati jadwal gotong royong pembangunan jamban sehat di balai desa disebut?',
    o: [
      'Lokakarya Mini Bulanan Puskesmas',
      'Musyawarah Masyarakat Desa (MMD)',
      'Audit Maternal Perinatal (AMP)',
      'Fogging fokus massal',
      'Akreditasi Puskesmas',
    ],
    c: 1,
    e: 'Urutan pemberdayaan desa Siaga/UKBM: Pengenalan kondisi desa -> Survei Mawas Diri (SMD: warga/kader mengumpulkan data masalah desa sendiri) -> Musyawarah Masyarakat Desa (MMD: forum warga membahas hasil SMD dan merencanakan solusi gotong royong).',
    oe: [
      'Salah: Lokakarya Mini Bulanan adalah rapat koordinasi internal staf puskesmas.',
      'Benar: Musyawarah Masyarakat Desa (MMD) menindaklanjuti hasil SMD bersama warga desa untuk menyepakati prioritas dan rencana aksi desa.',
      'Salah: AMP adalah audit medis lintas faskes atas kasus kematian ibu atau bayi.',
      'Salah: Fogging fokus merupakan intervensi vektor nyamuk DBD pada radius KLB, bukan forum musyawarah hasil SMD.',
      'Salah: Akreditasi merupakan penilaian standar mutu puskesmas oleh lembaga penilai eksternal.',
    ],
  },
  // 15
  {
    topic: 'Mutu Pelayanan — 5 Dimensi SERVQUAL',
    v: 'Sebuah klinik pratama menerima keluhan berulang dari pasien bahwa dokter jaga selalu datang terlambat 90 menit dari jadwal praktik yang tertera di papan pengumuman dan hasil pemeriksaan laboratorium sering meleset sehingga pasien harus mengulang tes di luar. Dimensi mutu pelayanan kesehatan (SERVQUAL) manakah yang paling bermasalah di klinik ini?',
    o: [
      'Tangibles (Bukti fisik)',
      'Reliability (Keandalan)',
      'Empathy (Empati)',
      'Responsiveness (Ketanggapan)',
      'Assurance (Jaminan)',
    ],
    c: 1,
    e: '5 Dimensi SERVQUAL (TERR-A): Tangibles (kebersihan ruang, seragam, alat fisik modern), Empathy (perhatian personal tulus), Reliability (keandalan: tepat janji/jadwal, hasil diagnosis/lab akurat dan konsisten sejak awal), Responsiveness (kecepatan & kesigapan merespons kebutuhan/komplain), Assurance (kompetensi, kesopanan, rasa aman & kepercayaan).',
    oe: [
      'Salah: Tangibles menyangkut aspek fisik kasatmata seperti gedung bersih, AC dingin, dan kelengkapan fasilitas.',
      'Benar: Reliability (keandalan) terganggu bila layanan tidak tepat waktu sesuai jadwal janji serta hasil pemeriksaan tidak akurat.',
      'Salah: Empathy berkaitan dengan kepedulian pribadi, sikap hangat, dan mendengar keluhan pasien.',
      'Salah: Responsiveness mengukur kecepatan merespons panggilan atau keluhan mendadak pelanggan.',
      'Salah: Assurance mencerminkan kepercayaan pasien atas kompetensi dan keramahan petugas.',
    ],
  },
  // 16
  {
    topic: 'Posyandu ILP (Permendagri 13/2024) — Perubahan Sistem 5 Meja',
    v: 'Pada pelaksanaan Posyandu Integrasi Layanan Primer (ILP) yang kini melayani seluruh siklus hidup mulai bayi hingga lansia, seorang ibu membawa balitanya ke Meja 1 (Pendaftaran), Meja 2 (Penimbangan/Pengukuran & Deteksi Risiko), lalu Meja 3 (Pencatatan). Setelah selesai dari Meja 3, kegiatan apakah yang kini dilakukan kader bersama nakes pada Meja 4 dan Meja 5 sesuai alur terbaru Posyandu ILP?',
    o: [
      'Meja 4 Penyuluhan Kesehatan, lalu Meja 5 Pelayanan Kesehatan',
      'Meja 4 Pelayanan Kesehatan (pemberian PMT, vitamin A, oralit, tablet Fe, obat cacing), lalu Meja 5 Penyuluhan Kesehatan',
      'Meja 4 Pengambilan nomor antrean ulang, lalu Meja 5 Pembayaran iuran',
      'Meja 4 Kunjungan rumah, lalu Meja 5 Pendaftaran kembali',
      'Meja 4 Bedah minor, lalu Meja 5 Rawat inap',
    ],
    c: 1,
    e: 'Perubahan krusial alur 5 Meja Posyandu ILP terbaru (Kemenkes 2023 / Permendagri 13/2024) membalik urutan meja 4 dan 5 dibanding format lama: (1) Pendaftaran, (2) Penimbangan/Pengukuran/Skrining, (3) Pencatatan, (4) Pelayanan Kesehatan (Oralit, PMT, Fe, Obat cacing, Vitamin A, imunisasi/KB nakes), (5) Penyuluhan Kesehatan perorangan/kelompok.',
    oe: [
      'Salah: urutan penyuluhan di meja 4 dan pelayanan kesehatan di meja 5 adalah format Posyandu lama sebelum integrasi ILP.',
      'Benar: pada Posyandu ILP terbaru, Meja 4 berfokus pada Pelayanan Kesehatan (obat cacing, Fe, Vit A, PMT, oralit) dan Meja 5 pada Penyuluhan Kesehatan.',
      'Salah: pendaftaran sudah dilakukan di Meja 1 dan posyandu UKBM tidak memungut bayaran komersial.',
      'Salah: kunjungan rumah dilakukan di luar hari buka posyandu, bukan di Meja 4.',
      'Salah: posyandu merupakan UKBM tingkat dusun/RW tanpa layanan bedah minor ataupun rawat inap.',
    ],
  },
  // 17
  {
    topic: 'Strata Posyandu (Pratama, Madya, Purnama, Mandiri)',
    v: 'Posyandu "Kenanga" dievaluasi oleh Puskesmas dengan hasil: memiliki 6 kader aktif, melaksanakan penimbangan 10 kali dalam setahun terakhir, cakupan rata-rata program utama (KIA, KB, Gizi, Imunisasi) mencapai 62%, memiliki program tambahan berupa Posbindu Lansia dan Toga, namun kepesertaan Dana Sehat masyarakat baru mencapai 35%. Strata apakah yang disandang Posyandu Kenanga?',
    o: [
      'Posyandu Pratama (Merah)',
      'Posyandu Madya (Kuning)',
      'Posyandu Purnama (Hijau)',
      'Posyandu Mandiri (Biru)',
      'Posyandu Paripurna',
    ],
    c: 2,
    e: 'Strata Posyandu: Pratama/Merah (kader < 5, timbang < 8x/thn, cakupan < 50%); Madya/Kuning (kader >= 5, timbang >= 8x/thn, cakupan < 50%); Purnama/Hijau (kader >= 5, >= 8x/thn, cakupan >= 50%, ada program tambahan, dana sehat < 50%); Mandiri/Biru (seperti Purnama namun dana sehat >= 50%).',
    oe: [
      'Salah: Pratama memiliki kader < 5 orang dan frekuensi penimbangan < 8 kali/tahun.',
      'Salah: Madya memiliki cakupan program utama masih di bawah 50%.',
      'Benar: kader >= 5 (6), penimbangan >= 8x (10), cakupan >= 50% (62%), ada program tambahan, namun dana sehat < 50% (35%) tepat memenuhi Strata Purnama (Hijau).',
      'Salah: Mandiri mensyaratkan cakupan Dana Sehat masyarakat mencapai >= 50%.',
      'Salah: Paripurna merupakan jenjang klasifikasi rumah sakit menurut PMK 6/2026, bukan strata posyandu.',
    ],
  },
  // 18
  {
    topic: 'Strata Kader Posyandu ILP — Purwa, Madya, Utama',
    v: 'Pada sistem pembinaan kader Posyandu ILP terbaru, seorang kader telah mengikuti pelatihan 25 keterampilan dasar kader kesehatan dan dinyatakan lulus penuh menguasai kompetensi pengelolaan Posyandu serta layanan bayi-balita. Selain dua kompetensi wajib tersebut, ia juga sudah menguasai kompetensi layanan ibu hamil-menyusui dan usia sekolah-remaja (total 4 kelompok kecakapan), namun belum menguasai kompetensi kelompok usia dewasa-lansia. Tingkatan strata kader apakah yang diraihnya?',
    o: [
      'Kader Pratama',
      'Kader Purwa',
      'Kader Madya',
      'Kader Utama',
      'Kader Purnama',
    ],
    c: 2,
    e: 'Tingkatan Kecakapan Kader Posyandu ILP: (1) Kader Purwa (menguasai 3 kelompok kecakapan: Pengelolaan Posyandu + Layanan Bayi/Balita + 1 kelompok siklus hidup lain); (2) Kader Madya (4 kecakapan: Pengelolaan + Bayi/Balita + 2 kelompok siklus hidup lain); (3) Kader Utama (5 kecakapan lengkap seluruh siklus hidup hingga dewasa-lansia).',
    oe: [
      'Salah: Pratama adalah strata kelembagaan Posyandu, bukan jenjang kompetensi kader ILP.',
      'Salah: Kader Purwa hanya menguasai 3 kelompok kecakapan (Pengelolaan Posyandu, Balita, dan 1 kelompok tambahan).',
      'Benar: menguasai 4 kelompok kecakapan (Pengelolaan + Balita + Ibu Hamil/Menyusui + Remaja) menjadikan statusnya Kader Madya.',
      'Salah: Kader Utama menuntut penguasaan penuh seluruh 5 kelompok kecakapan termasuk usia dewasa dan lansia.',
      'Salah: Purnama merupakan nama strata Posyandu, bukan tingkatan kecakapan individu kader.',
    ],
  },
  // 19
  {
    topic: 'Evaluasi Kinerja Posyandu — Indikator SKDN',
    v: 'Laporan bulanan Posyandu Anggrek menunjukkan data balita sebagai berikut: jumlah seluruh balita di wilayah kerja (S) = 200 anak, balita memiliki KMS (K) = 160 anak, balita datang ditimbang bulan ini (D) = 120 anak, dan balita yang naik berat badannya sesuai pita (N) = 90 anak. Nilai rasio D/K (60%) dan D/S (75% vs 60% — D/S = 120/200 = 60%, D/K = 120/160 = 75%) berturut-turut menggambarkan indikator apa?',
    o: [
      'Cakupan program (D/K) dan Status gizi balita (D/S)',
      'Kesinambungan penimbangan (D/K = 75%) dan Tingkat partisipasi masyarakat (D/S = 60%)',
      'Efektivitas penyuluhan (D/K) dan Cakupan KMS (D/S)',
      'Tingkat partisipasi masyarakat (D/K) dan Kesinambungan penimbangan (D/S)',
      'Keberhasilan program gizi (D/K) dan Capaian program total (D/S)',
    ],
    c: 1,
    e: 'Jembatan keledai indikator SKDN (`KaDeK GeNDut CaKepS CaNtikS PeDeS`): D/K = Kesinambungan penimbangan (kelangsungan balita yg punya KMS datang menimbang), N/D = Keberhasilan/Status gizi balita, K/S = Cakupan program KMS, N/S = Capaian program gizi keseluruhan, D/S = Partisipasi masyarakat datang ke posyandu.',
    oe: [
      'Salah: cakupan program diukur oleh K/S dan status gizi/keberhasilan penimbangan oleh N/D.',
      'Benar: D/K (120/160 = 75%) menilai kesinambungan penimbangan balita ber-KMS, sedangkan D/S (120/200 = 60%) menilai partisipasi masyarakat.',
      'Salah: tidak ada indikator SKDN bernama efektivitas penyuluhan murni dari rasio D/K.',
      'Salah: arti D/K dan D/S tertukar terbalik pada opsi ini.',
      'Salah: keberhasilan program diukur dengan N/D dan capaian total dengan N/S.',
    ],
  },
  // 20
  {
    topic: 'Klasifikasi Rumah Sakit Lama (Permenkes 3/2020) vs Terbaru (Permenkes 6/2026)',
    v: 'Pemerintah menerbitkan regulasi baru (Permenkes No. 6 Tahun 2026) yang menata ulang klasifikasi rumah sakit berbasis kompetensi layanan dari 24 kelompok layanan dan 5 dasar kemampuan pelayanan menggantikan sistem kelas A, B, C, D berbasis jumlah tempat tidur dengan masa transisi 2 tahun. Manakah urutan tingkatan klasifikasi rumah sakit terbaru yang benar menurut Permenkes 6/2026?',
    o: [
      'Rumah Sakit Tipe D, Tipe C, Tipe B, dan Tipe A',
      'Rumah Sakit Pratama, Madya, Purnama, dan Mandiri',
      'Rumah Sakit Dasar, Madya, Utama, dan Paripurna',
      'Rumah Sakit Primer, Sekunder, Tersier, dan Kuarter',
      'Rumah Sakit Umum, Khusus, Pendidikan, dan Rujukan',
    ],
    c: 2,
    e: 'Klasifikasi RS berdasarkan kemampuan pelayanan menurut Permenkes No. 6/2026 (menggantikan kelas D, C, B, A berdasar tempat tidur 50/100/200/250): RS Dasar (spesialis atau DU kompetensi tambahan + supervisi spesialis), RS Madya (spesialis + kompetensi tambahan/multidisiplin), RS Utama (subspesialis/kompetensi kompleksitas tinggi), RS Paripurna (subspesialis multidisiplin kompleksitas tertinggi).',
    oe: [
      'Salah: Tipe D, C, B, dan A adalah klasifikasi lama berbasis jumlah tempat tidur (50, 100, 200, 250 bed).',
      'Salah: Pratama, Madya, Purnama, Mandiri adalah nama strata kelembagaan Posyandu.',
      'Benar: PMK 6/2026 mengklasifikasikan kompetensi rumah sakit menjadi 4 tingkat yaitu Dasar, Madya, Utama, dan Paripurna.',
      'Salah: Primer-Sekunder-Tersier merujuk pada jenjang rujukan fasilitas kesehatan, bukan 4 kelas RS PMK 6/2026.',
      'Salah: Umum dan Khusus merupakan pembagian berdasar jenis pelayanan yang diberikan RS.',
    ],
  },
  // 21
  {
    topic: 'Klasifikasi RS Klasik (Tipe A, B, C, D) — Kapasitas Bed & Spesialis',
    v: 'Sebuah Rumah Sakit Umum Daerah memiliki 120 tempat tidur rawat inap dengan layanan lengkap 4 spesialis dasar (Penyakit Dalam, Bedah, Anak, Obgyn) dan 4 spesialis penunjang (Anestesi, Radiologi, Patologi Klinik, Patologi Anatomi/Rehab Medik), namun belum memiliki subspesialis ataupun 8 spesialis lain. Dalam klasifikasi rumah sakit klasik (berdasarkan tipe A–D), RSUD ini setara dengan?',
    o: [
      'RS Tipe A',
      'RS Tipe B',
      'RS Tipe C',
      'RS Tipe D',
      'Puskesmas Rawat Inap',
    ],
    c: 2,
    e: 'Standar jumlah tempat tidur & spesialis klasik: RS Tipe A (min 250 bed: 4 dasar + 5 penunjang + 12 lain + 13 subspesialis), Tipe B (min 200 bed: 4 dasar + 4 penunjang + 8 lain + 2 subspesialis), Tipe C (min 100 bed: 4 spesialis dasar + 4 penunjang), Tipe D (min 50 bed: minimal 2 dari 4 spesialis dasar).',
    oe: [
      'Salah: RS Tipe A mensyaratkan minimal 250 tempat tidur beserta 13 subspesialis konsultan.',
      'Salah: RS Tipe B mensyaratkan minimal 200 tempat tidur dan tambahan 8 spesialis lain serta 2 subspesialis.',
      'Benar: minimal 100 tempat tidur (120 bed) dengan 4 spesialis dasar dan 4 penunjang merupakan profil khas RS Tipe C.',
      'Salah: RS Tipe D hanya memiliki minimal 50 tempat tidur dan sekurang-kurangnya 2 spesialis dasar.',
      'Salah: Puskesmas rawat inap tidak memiliki pelayanan 4 spesialis dasar dan 4 penunjang menetap.',
    ],
  },
  // 22
  {
    topic: 'Sistem Rujukan — Rujukan Medis Individu vs Rujukan Kesehatan Masyarakat',
    v: 'Puskesmas terpencil mengalami wabah keracunan makanan berjemaah dan kekurangan dokter anestesi serta oksigen, sehingga Dinas Kesehatan mengirimkan tim gerak cepat penanggulangan KLB, unit ambulans tanggap darurat, dan pasokan cairan infus ke puskesmas tersebut. Sementara itu, sampel muntahan makanan dan tinja dikirim ke Balai Besar Laboratorium Kesehatan di provinsi untuk kultur toksin. Kedua bentuk rujukan tersebut berturut-turut termasuk?',
    o: [
      'Rujukan Medis (Kasus) dan Rujukan Kesehatan (Sarana)',
      'Rujukan Kesehatan Masyarakat (Operasional & Sarana) dan Rujukan Medis (Spesimen)',
      'Rujukan Horizontal dan Rujukan Split',
      'Rujukan Medis (Ilmu pengetahuan) dan Rujukan Kesehatan (Tenaga)',
      'Rujukan Interval dan Rujukan Collateral',
    ],
    c: 1,
    e: 'Rujukan Kesehatan Masyarakat mencakup 3 subjenis: Sarana/Logistik (cairan infus, oksigen, reagen), Operasional (bantuan penanganan KLB ke lokasi), dan Tenaga (bantuan dokter ahli/TGC). Rujukan Medis Individu mencakup 3 subjenis: Kasus/Pasien, Spesimen (darah, biopsi, swab, sampel toksin ke BBLK), dan Ilmu Pengetahuan (datangkan konsultan mengajari kasus sulit).',
    oe: [
      'Salah: pengiriman tim KLB serta pasokan cairan bukan Rujukan Medis pasien, dan pengiriman sampel muntahan bukan rujukan sarana.',
      'Benar: mobilisasi tim KLB dan logistik ke lokasi merupakan Rujukan Kesehatan Masyarakat (Operasional & Sarana), sedangkan pengiriman sampel muntahan ke lab rujukan adalah Rujukan Medis Spesimen.',
      'Salah: Split adalah pembagian dokter rujukan pasien individu, bukan pengiriman tim KLB maupun spesimen lab.',
      'Salah: pengiriman sampel laboratorium merupakan rujukan spesimen, bukan rujukan tenaga.',
      'Salah: Interval dan Collateral adalah hubungan koordinasi antar-dokter dalam merawat satu pasien.',
    ],
  },
  // 23
  {
    topic: 'Hubungan Dokter dalam Sistem Rujukan — Interval, Cross, Split, Collateral',
    v: 'Seorang pasien diabetes melitus tipe 2 yang rutin ditangani dokter umum klinik pratama mendadak mengalami penurunan tajam penglihatan akibat katarak matur. Dokter umum merujuk pasien ke dokter spesialis mata hanya untuk operasi katarak tersebut, sementara tata laksana gula darah, hipertensi, serta perawatan rutinnya tetap dipegang oleh dokter umum pengirim hingga operasi selesai. Jenis hubungan rujukan apakah yang diterapkan?',
    o: [
      'Cross referral',
      'Interval referral',
      'Split referral',
      'Collateral referral',
      'Back-referral',
    ],
    c: 3,
    e: 'Empat pola hubungan rujukan dokter: (1) Interval referral (menyerahkan penanganan SEMENTARA ke 1 dokter spesialis tertentu, dokter primer tidak ikut campur selama dirujuk); (2) Cross referral (menyerahkan SELAMANYA tanggung jawab pasien ke dokter lain); (3) Split referral (membagi pasien ke BEBERAPA dokter rujukan sekaligus, dokter primer tidak campur); (4) Collateral referral (konsul SATU masalah khusus saja ke spesialis, dokter primer tetap mengelola masalah utama lainnya).',
    oe: [
      'Salah: Cross referral berarti dokter pengirim melepaskan seluruh tanggung jawab perawatan pasien selamanya ke dokter tujuan.',
      'Salah: Interval referral berarti seluruh perawatan pasien selama masa rujukan dipegang sementara oleh spesialis tanpa keterlibatan dokter pengirim.',
      'Salah: Split referral melibatkan beberapa spesialis sekaligus untuk mengambil alih pasien tanpa dokter primer ikut menangani.',
      'Benar: Collateral referral mengonsulkan satu masalah spesifik (operasi katarak) sementara masalah primer (DM dan hipertensi) tetap dipegang dokter pengirim.',
      'Salah: Back-referral (rujuk balik) adalah pengembalian pasien dari spesialis RS ke FKTP setelah kondisi stabil.',
    ],
  },
  // 24
  {
    topic: 'Program Rujuk Balik (PRB) BPJS — 9 Penyakit Kronis Stabil',
    v: 'Setelah dirawat jalan stabil selama 4 bulan di poliklinik spesialis rumah sakit, manakah di antara pasien berikut yang memenuhi kriteria untuk dikembalikan ke FKTP dalam Program Rujuk Balik (PRB) BPJS Kesehatan?',
    o: [
      'Pasien TB Paru MDR yang masih BTA positif dan mendapat injeksi kanamisin harian',
      'Pasien stroke iskemik stabil, penyakit paru obstruktif kronik (PPOK) stabil, dan lupus eritematosus sistemik (SLE) terkontrol dengan surat keterangan stabil dari DPJP',
      'Pasien leukimia mieloid akut yang sedang menjalani kemoterapi siklus induksi',
      'Pasien gagal ginjal stadium 5 dengan hemodialisis rutin 2 kali seminggu',
      'Pasien apendisitis akut perforasi yang menunggu jadwal operasi emergensi',
    ],
    c: 1,
    e: 'Sembilan penyakit kronis dalam Program Rujuk Balik (PRB) BPJS Kesehatan apabila kondisi sudah stabil dari DPJP FKTL: (1) Diabetes Melitus, (2) Hipertensi, (3) Penyakit Jantung, (4) Asma, (5) PPOK, (6) Epilepsi, (7) Skizofrenia, (8) Stroke, (9) SLE (Lupus).',
    oe: [
      'Salah: TB MDR memerlukan pemantauan intensif fasilitas rujukan spesialistik TB RO, tidak masuk daftar 9 penyakit PRB.',
      'Benar: Stroke, PPOK, dan SLE (bersama DM, HT, Jantung, Asma, Epilepsi, Skizofrenia) merupakan 9 penyakit kronis resmi PRB BPJS saat stabil.',
      'Salah: keganasan darah aktif yang membutuhkan kemoterapi tetap ditangani di FKTL.',
      'Salah: penyakit ginjal kronis hemodialisis rutin harus ditangani di unit dialisis FKTL.',
      'Salah: kegawatdaruratan bedah akut tidak termasuk cakupan PRB penyakit kronis stabil.',
    ],
  },
  // 25
  {
    topic: 'Kompetensi Rujukan FKTP — Kriteria TACC',
    v: 'Seorang pasien dengan hipertensi derajat I berusia 45 tahun (Kompetensi 4A) ternyata setelah mendapat 3 kombinasi obat antihipertensi dosis optimal selama 2 bulan tekanan darahnya masih tetap 170/105 mmHg (resisten). Dokter FKTP kemudian merujuk pasien ke spesialis penyakit dalam. Unsur kriteria rujukan TACC apakah yang mendasari rujukan kasus 4A tersebut?',
    o: [
      'Time (ketidaksesuaian waktu penyembuhan yang diharapkan)',
      'Age (usia berisiko tinggi)',
      'Complication (timbul komplikasi)',
      'Comorbidity (penyakit penyerta lain)',
      'Financial constraint',
    ],
    c: 0,
    e: 'Kasus kompetensi 4A boleh dirujuk dari FKTP jika memenuhi salah satu kriteria TACC: Time (perjalanan penyakit melampaui batas waktu perbaikan atau tidak membaik dengan terapi optimal sesuai rentang waktu standar), Age (usia terlalu muda/tua berisiko tinggi), Complication (muncul komplikasi berat), Comorbidity (ada penyakit penyerta penyulit).',
    oe: [
      'Benar: gagal mencapai target tekanan darah setelah masa pengobatan optimal (time frame terapi 2 bulan) memenuhi kriteria Time pada TACC.',
      'Salah: usia 45 tahun adalah usia dewasa produktif dan tidak menjadi alasan tunggal rujukan hipertensi.',
      'Salah: skenario tidak menyebutkan adanya komplikasi akut seperti stroke atau edema paru.',
      'Salah: tidak dicantumkan adanya penyakit komorbid penyerta lain pada pasien.',
      'Salah: kendala finansial bukan bagian dari empat kriteria medis TACC.',
    ],
  },
  // 26
  {
    topic: 'Manajemen Risiko Pelayanan Kesehatan (ISO 31000) — Urutan Siklus',
    v: 'Rumah sakit menerapkan sistem manajemen risiko berstandar ISO 31000 untuk mencegah kejadian salah pemberian dosis kemoterapi. Setelah tim berhasil mengidentifikasi potensi bahaya lewat peta proses alur resep hingga penyuntikan, langkah tepat berikutnya dalam siklus manajemen risiko ISO 31000 sebelum menentukan strategi mitigasi adalah?',
    o: [
      'Langsung mengeksekusi penutupan poli onkologi',
      'Melakukan analisis risiko (menghitung Likelihood × Impact) dan evaluasi tingkat risiko pada Heat Map',
      'Membubarkan komite mutu dan keselamatan pasien',
      'Mengabaikan bahaya selama belum ada pasien yang meninggal',
      'Menyalahkan apoteker junior secara terbuka',
    ],
    c: 1,
    e: 'Tahapan Manajemen Risiko ISO 31000: (1) Identifikasi Risiko -> (2) Analisis Risiko (Risk Score = Likelihood [1–5] × Impact [1–5] dipetakan pada Risk Heat Map) -> (3) Evaluasi Risiko (menentukan prioritas yang tak dapat diterima) -> (4) Pengendalian Risiko (Mitigasi, Hindari, Alihkan, Terima) -> (5) Monitoring & Review berkala memakai KRI (Key Risk Indicators).',
    oe: [
      'Salah: menghentikan layanan tanpa analisis probabilitas dan dampak risiko merupakan respons tidak terukur.',
      'Benar: pasca identifikasi bahaya, tahap berikutnya ialah analisis skor risiko (Likelihood × Impact) lalu evaluasi prioritas risiko.',
      'Salah: komite mutu dan keselamatan justru berperan mengawal proses ISO 31000.',
      'Salah: manajemen risiko proaktif mencegah terjadinya insiden sebelum jatuh korban jiwa.',
      'Salah: budaya keselamatan pasien (just culture) berfokus memperbaiki sistem, bukan menyalahkan individu.',
    ],
  },
  // 27
  {
    topic: 'Identifikasi Risiko — FMEA (Prospektif) vs RCA (Retrospektif)',
    v: 'Sebelum meluncurkan layanan baru ruang persiapan obat sitostatika di instalasi farmasi, tim mutu RS menelaah setiap langkah proses peresepan, pengenceran, dan pelabelan guna menemukan kemungkinan titik kegagalan potensial dan menghitung nilai keparahan, frekuensi kejadian, serta kemampuan deteksinya sebelum pernah terjadi satu insiden pun. Metode identifikasi risiko prospektif apakah yang digunakan?',
    o: [
      'Root Cause Analysis (RCA) dengan diagram tulang ikan',
      'Failure Mode and Effects Analysis (FMEA)',
      'Audit Kematian Maternal Retrospektif',
      'Incident Report Pasca Kejadian Sentinel',
      'Fishbone Surveillance',
    ],
    c: 1,
    e: 'FMEA (Failure Mode and Effects Analysis) bersifat PROSPEKTIF (dilakukan sebelum insiden terjadi, saat merancang proses baru/berisiko tinggi) dengan menghitung Risk Priority Number = Severity × Occurrence × Detectability. Sebaliknya, RCA (Root Cause Analysis) dan Fishbone bersifat RETROSPEKTIF untuk menelusuri akar penyebab setelah insiden serius/sentinel benar-benar terjadi.',
    oe: [
      'Salah: RCA dan Fishbone dilakukan secara retrospektif setelah insiden nyaris cedera berat atau sentinel terjadi.',
      'Benar: FMEA adalah analisis prospektif sebelum sistem berjalan dengan menilai Severity, Occurrence, dan Detectability tiap titik potensi gagal.',
      'Salah: audit kematian bersifat retrospektif pasca peristiwa kematian terjadi.',
      'Salah: incident report mencatat kejadian yang sudah terlanjur muncul di lapangan.',
      'Salah: Fishbone (Ishikawa) merupakan alat bantu visual akar masalah dalam RCA retrospektif.',
    ],
  },
  // 28
  {
    topic: 'Root Cause Analysis (RCA) & Diagram Fishbone 5M',
    v: 'Sebuah rumah sakit mengalami kejadian salah transfusi golongan darah akibat antrean panjang di IGD dan kesalahan pembacaan label manual. Saat tim keselamatan pasien melakukan Root Cause Analysis (RCA) menggunakan diagram Fishbone (Man, Machine, Method, Material, Environment), ditemukan bahwa gangguan server Rekam Medis Elektronik (EMR) yang sering hang memaksa perawat menulis label kantong darah terburu-buru di ruang pencahayaan redup. Temuan server EMR macet dan pencahayaan redup berturut-turut masuk kategori Fishbone?',
    o: [
      'Man dan Method',
      'Machine dan Environment',
      'Material dan Man',
      'Method dan Material',
      'Environment dan Man',
    ],
    c: 1,
    e: 'Kategori Fishbone (Ishikawa) dalam RCA: Man (kelelahan, salah persepsi petugas), Machine (kerusakan alat medis, server EMR/IT macet, pompa infus eror), Method (SOP tidak jelas/tidak ada cek ganda), Material (stiker label buram, stok gelang kosong), Environment (pencahayaan redup, ruang sempit, kebisingan IGD).',
    oe: [
      'Salah: Man menyangkut SDM dan Method menyangkut prosedur SOP.',
      'Benar: gangguan server EMR termasuk faktor alat/teknologi (Machine) dan ruangan pencahayaan redup termasuk lingkungan kerja (Environment).',
      'Salah: Material berkaitan dengan mutu bahan habis pakai/stiker/form, bukan server IT dan lampu ruangan.',
      'Salah: Method adalah SOP dan Material adalah bahan baku/logistik fisik.',
      'Salah: pencahayaan memang Environment, namun gangguan server EMR bukan kesalahan manusia (Man) melainkan Machine.',
    ],
  },
  // 29
  {
    topic: 'JCI 2026 — Two Patient Identifiers yang Sah vs Dilarang',
    v: 'Sesuai standar keselamatan pasien JCI 2026 untuk mencegah kesalahan identifikasi saat pemberian transfusi darah atau obat risiko tinggi, petugas wajib memverifikasi minimal dua tanda pengenal pasien secara aktif. Pasangan penanda identitas manakah yang DILARANG atau TIDAK direkomendasikan sebagai dua identitas pasien yang sah?',
    o: [
      'Nama lengkap dan Tanggal lahir pasien',
      'Nama lengkap dan Nomor Rekam Medis (MRN)',
      'Nomor kamar pasien dan Nomor tempat tidur/lokasi ruangan',
      'Tanggal lahir dan Nomor Rekam Medis',
      'Nama lengkap dan Alamat domisili/nomor telepon terdaftar',
    ],
    c: 2,
    e: 'Standar JCI 2026 IPSG 1 (Two Patient Identifiers): wajib menggunakan minimal 2 dari pengenal sah (Nama lengkap, Tanggal lahir/DOB, Nomor Rekam Medis/MRN, Nomor telepon, Alamat). Nomor kamar dan lokasi fisik pasien DILARANG keras digunakan sebagai penanda identitas karena pasien sering berpindah kamar atau tertukar bed.',
    oe: [
      'Salah: nama lengkap dan tanggal lahir adalah pasangan dua identitas paling standar dan sah.',
      'Salah: nama lengkap dan nomor MRN merupakan kombinasi identifikasi pasien yang direkomendasikan JCI.',
      'Benar: nomor kamar maupun lokasi tempat tidur fisik dilarang dipakai sebagai patient identifier karena rentan berubah dan tertukar.',
      'Salah: tanggal lahir dan nomor rekam medis adalah dua penanda unik yang valid.',
      'Salah: nama lengkap bersama alamat/nomor telepon terdaftar termasuk opsi identifier yang diperbolehkan.',
    ],
  },
  // 30
  {
    topic: 'JCI 2026 — Independent Double Check (IDC) & Strategi Pengendalian Risiko',
    v: 'Untuk mencegah kesalahan dosis pemberian insulin intravena dan kalium klorida pekat (obat High-Alert), komite keselamatan RS mewajibkan dua perawat secara terpisah melakukan perhitungan dosis masing-masing tanpa saling memberi tahu hasil terlebih dahulu lalu mencocokkannya sebelum obat disuntikkan (Independent Double Check). Selain itu, RS membeli asuransi malpraktik profesi guna melindungi beban klaim hukum finansial. Tindakan IDC dan asuransi profesi tersebut dalam 4 strategi pengendalian risiko adalah?',
    o: [
      'Avoidance (Hindari) dan Acceptance (Terima)',
      'Mitigation (Mitigasi) dan Transfer (Alihkan)',
      'Transfer (Alihkan) dan Mitigation (Mitigasi)',
      'Acceptance (Terima) dan Avoidance (Hindari)',
      'Eliminasi dan Substitusi',
    ],
    c: 1,
    e: 'Empat strategi pengendalian risiko ISO 31000: (1) Mitigasi/Reduction (menurunkan peluang/dampak lewat SOP, double verification/IDC, pelatihan); (2) Hindari/Avoidance (menghentikan aktivitas berisiko tinggi); (3) Alihkan/Transfer (mengalihkan dampak finansial ke asuransi atau pihak ketiga); (4) Terima/Acceptance (menerima sisa risiko kecil terukur dengan pemantauan KRI).',
    oe: [
      'Salah: Avoidance berarti meniadakan tindakan/layanan sama sekali, sedangkan obat high-alert tetap dipakai dengan pengaman IDC.',
      'Benar: penerapan Independent Double Check menurunkan kemungkinan salah dosis (Mitigasi), sedangkan asuransi malpraktik memindahkan risiko finansial ke pihak asuransi (Transfer).',
      'Salah: urutan penempatan kedua strategi terbalik.',
      'Salah: IDC adalah upaya aktif menekan kesalahan, bukan sekadar menerima risiko pasif.',
      'Salah: Eliminasi dan Substitusi adalah istilah hierarki pengendalian bahaya K3 di tempat kerja, bukan 4 strategi ISO 31000.',
    ],
  },
  // 31
  {
    topic: 'Insiden Keselamatan Pasien — KPC, KNC, KTC, KTD, Sentinel',
    v: 'Seorang perawat hendak menyuntikkan antibiotik ceftriaxone kepada Pasien B, namun ketika memverifikasi gelang identitas sesuai protokol Two Patient Identifiers sebelum jarum menyentuh kulit pasien, ia menyadari bahwa vial tersebut sebenarnya ditujukan untuk Pasien A sehingga penyuntikan langsung dibatalkan dan tidak ada obat yang masuk ke tubuh pasien. Kategori Insiden Keselamatan Pasien apakah kejadian tersebut?',
    o: [
      'Kondisi Potensial Cedera (KPC)',
      'Kejadian Nyaris Cedera (KNC / Near Miss)',
      'Kejadian Tidak Cedera (KTC / No Harm Incident)',
      'Kejadian Tidak Diharapkan (KTD / Adverse Event)',
      'Kejadian Sentinel',
    ],
    c: 1,
    e: 'Klasifikasi IKP (Permenkes 11/2017): KPC (kondisi fisik/lingkungan berpotensi cedera, misal lantai licin, belum mengenai proses pasien); KNC/Near Miss (kesalahan sempat terjadi namun BERHASIL dicegah sebelum terpapar ke pasien); KTC (obat sudah terlanjur diminum/disuntikkan ke pasien tetapi pasien tidak mengalami cedera); KTD (terpapar dan menimbulkan cedera); Sentinel (KTD berakibat kematian, cedera permanen, atau operasi salah sisi/pasien).',
    oe: [
      'Salah: KPC baru berupa kondisi lingkungan atau alat rusak sebelum proses kesalahan pemberian obat ke pasien terjadi.',
      'Benar: kesalahan pemilihan obat sudah terjadi tetapi tertangkap saat verifikasi tepat sebelum menyentuh pasien sehingga termasuk Kejadian Nyaris Cedera (KNC).',
      'Salah: KTC terjadi bila obat yang salah sudah terlanjur masuk ke tubuh pasien namun kebetulan tidak memicu cedera.',
      'Salah: KTD mensyaratkan pasien terlanjur terpapar dan mengalami cedera klinis nyata.',
      'Salah: Sentinel adalah KTD paling fatal berupa kematian, cacat permanen berat, atau salah prosedur bedah.',
    ],
  },
  // 32
  {
    topic: 'Insiden Keselamatan Pasien — KTC vs KTD vs Sentinel',
    v: 'Seorang pasien anak salah diberikan sirup parasetamol dosis dewasa oleh perawat bangsal dan sudah diminumnya satu sendok. Setelah diobservasi ketat dan dilakukan pemeriksaan fungsi hati serial selama 48 jam oleh dokter spesialis anak, pasien tetap sehat tanpa keluhan, tanpa peningkatan SGOT/SGPT, dan tidak memerlukan perpanjangan hari rawat. Insiden ini diklasifikasikan sebagai?',
    o: [
      'Kondisi Potensial Cedera (KPC)',
      'Kejadian Nyaris Cedera (KNC)',
      'Kejadian Tidak Cedera (KTC)',
      'Kejadian Tidak Diharapkan (KTD)',
      'Kejadian Sentinel',
    ],
    c: 2,
    e: 'Karena paparan obat yang salah sudah terlanjur terjadi/masuk ke pasien tetapi tidak menimbulkan cedera fisik maupun perpanjangan masa rawat, insiden ini dikategorikan sebagai Kejadian Tidak Cedera (KTC).',
    oe: [
      'Salah: KPC belum melibatkan tindakan keliru pada individu pasien.',
      'Salah: KNC berarti obat batal diminum karena dicegah sebelum sampai ke pasien.',
      'Benar: obat salah sudah terlanjur diminum pasien tetapi hasil observasi memastikan tidak ada cedera atau dampak klinis (KTC).',
      'Salah: KTD terjadi apabila pasien mengalami efek cedera nyata seperti hepatotoksisitas atau reaksi anafilaksis.',
      'Salah: Sentinel adalah kejadian fatal kematian atau cedera permanen berat.',
    ],
  },
  // 33
  {
    topic: 'Indikator Efisiensi Rawat Inap RS — BOR, ALOS, TOI, BTO (Barber Johnson)',
    v: 'RSUD Harapan memiliki 100 tempat tidur rawat inap. Selama satu tahun (365 hari) tercatat total hari perawatan = 29.200 hari dan jumlah pasien keluar (hidup + mati) = 5.840 pasien. Berapakah nilai Bed Occupancy Rate (BOR) dan Average Length of Stay (ALOS) RSUD tersebut, serta bagaimana penilaian terhadap standar ideal Depkes?',
    o: [
      'BOR 60% (rendah) dan ALOS 3 hari (ideal)',
      'BOR 80% (dalam rentang ideal 60–85%) dan ALOS 5 hari (dalam rentang standar 6–9 hari sedikit cepat)',
      'BOR 80% (dalam rentang ideal 60–85%) dan ALOS 5 hari (lebih singkat dari standar ideal Depkes 6–9 hari)',
      'BOR 95% (overload) dan ALOS 12 hari (tidak efisien)',
      'BOR 50% dan ALOS 2 hari',
    ],
    c: 2,
    e: 'BOR = (Total Hari Perawatan / (Jumlah TT × Hari periode)) × 100% = (29.200 / (100 × 365)) × 100% = (29.200 / 36.500) × 100% = 80% (ideal Depkes 60–85%). ALOS = Total Hari Perawatan / Jumlah Pasien Keluar = 29.200 / 5.840 = 5 hari (standar ideal Depkes 6–9 hari).',
    oe: [
      'Salah: perhitungan BOR adalah 29.200 / 36.500 = 80%, bukan 60%, dan ALOS adalah 5 hari.',
      'Salah: nilai ALOS 5 hari berada sedikit di bawah rentang standar ideal Depkes (6–9 hari), bukan di dalam rentang 6–9 hari.',
      'Benar: BOR = 80% sesuai rentang ideal (60–85%), dan ALOS = 5 hari (di bawah standar klasik Depkes 6–9 hari).',
      'Salah: angka 95% dan 12 hari tidak sesuai dengan hasil perhitungan data soal.',
      'Salah: hasil pembagian yang tepat adalah BOR 80% dan ALOS 5 hari.',
    ],
  },
  // 34
  {
    topic: 'Indikator Efisiensi Rawat Inap RS — TOI (Turn Over Interval)',
    v: 'Bangsal Bedah berkapasitas 50 tempat tidur mencatat total hari perawatan dalam 1 tahun (365 hari) sebanyak 14.600 hari dengan 3.650 pasien keluar. Berapakah rata-rata waktu tempat tidur kosong dari satu pasien keluar sampai diisi pasien berikutnya (Turn Over Interval / TOI) dan bagaimana interpretasinya?',
    o: [
      'TOI = 1 hari (ideal sesuai standar Depkes 1–3 hari)',
      'TOI = 4 hari (terlalu lama/underutilized)',
      'TOI = 0 hari (tidak sempat sterilisasi)',
      'TOI = 10 hari (pasien sepi)',
      'TOI = 0,2 hari',
    ],
    c: 0,
    e: 'Rumus TOI = ((Jumlah TT × Hari periode) - Hari Perawatan) / Pasien Keluar = ((50 × 365) - 14.600) / 3.650 = (18.250 - 14.600) / 3.650 = 3.650 / 3.650 = 1 hari. Standar ideal TOI Depkes adalah 1–3 hari (cukup untuk membersihkan tempat tidur tetapi tidak menganggur terlalu lama).',
    oe: [
      'Benar: (18.250 - 14.600) / 3.650 = 1 hari, tepat berada dalam rentang ideal Depkes 1–3 hari.',
      'Salah: nilai 4 hari adalah ALOS (14.600 / 3.650 = 4 hari), bukan TOI.',
      'Salah: selisih kapasitas tempat tidur tidak sama dengan nol melainkan 3.650 hari kosong.',
      'Salah: 10 hari keliru pembagiannya.',
      'Salah: BTO (Bed Turn Over) per tahun = 3.650 / 50 = 73 kali, bukan TOI 0,2 hari.',
    ],
  },
  // 35
  {
    topic: 'Manajemen Logistik Farmasi — Kombinasi ABC dan VEN',
    v: 'Instalasi farmasi rumah sakit menghadapi pemotongan anggaran pengadaan obat 25%. Dalam analisis kombinasi ABC-VEN ditemukan kelompok obat AV (menghabiskan porsi anggaran besar dan vital penyelamat nyawa seperti epinefrin, insulin, dan antibiotik lini penyelamat sepsis) serta kelompok CN (porsi biaya kecil dan non-esensial seperti suplemen multivitamin ringan). Jika terpaksa memangkas item pengadaan terlebih dahulu tanpa mengorbankan nyawa pasien, kategori manakah yang pertama dikurangi/dihapus?',
    o: [
      'Kategori AV',
      'Kategori AE',
      'Kategori AN atau CN (prioritas penghapusan utama kategori N/Non-esensial, dimulai dari AN/BN/CN)',
      'Kategori BV',
      'Kategori CV',
    ],
    c: 2,
    e: 'Dalam matriks ABC-VEN (A=70–80% biaya, B=15–20%, C=5–10%; V=Vital penyelamat nyawa, E=Esensial penyakit terbanyak, N=Non-esensial penunjang/vitamin): kelompok V tidak boleh kosong kapan pun. Saat defisit anggaran, kategori Non-esensial (N) menjadi prioritas pertama untuk dipangkas (AN/BN/CN), khususnya AN bila mengejar penghematan anggaran terbesar.',
    oe: [
      'Salah: AV adalah obat vital penyelamat nyawa (misal epinefrin/trombolitik) yang wajib tersedia meski mahal.',
      'Salah: AE adalah obat esensial penyakit mayoritas beranggaran tinggi yang tetap dibutuhkan pasien.',
      'Benar: kelompok N (Non-esensial) seperti CN/AN merupakan prioritas pemangkasan pertama saat efisiensi anggaran tanpa membahayakan keselamatan pasien.',
      'Salah: BV bersifat Vital sehingga tidak boleh dikosongkan demi keselamatan nyawa.',
      'Salah: CV bersifat Vital meski murah, justru sangat efisien dipertahankan stoknya.',
    ],
  },
  // 36
  {
    topic: 'Sistem Penanggulangan Gawat Darurat Bencana — Triase START',
    v: 'Terjadi kecelakaan bus massal dengan 30 korban. Saat melakukan triase cepat metode START (Simple Triage and Rapid Treatment), dokter IGD memeriksa seorang pria 35 tahun yang tidak mampu berjalan, laju napas 26 kali/menit, pengisian kapiler (CRT) < 2 detik, tetapi saat diminta mengangkat tangan ia mengerang tidak mampu mengikuti perintah sederhana (penurunan kesadaran). Label warna triase apakah yang diberikan?',
    o: [
      'Hijau (Minor / Walking wounded)',
      'Kuning (Delayed)',
      'Merah (Immediate)',
      'Hitam (Expectant / Deceased)',
      'Biru (Observasi non-trauma)',
    ],
    c: 2,
    e: 'Algoritma Triase START (`30-2-Can Do`): (1) Bisa jalan? -> Hijau; (2) Tidak bernapas setelah buka jalan napas -> Hitam (jika bernapas setelah buka jalan napas -> Merah); (3) Frekuensi napas > 30 x/mnt -> Merah; (4) Perfusi CRT > 2 detik atau nadi radialis tak teraba -> Merah; (5) Status mental TIDAK mampu mengikuti perintah sederhana -> Merah. Jika semua normal (RR <= 30, CRT <= 2 dtk, ikuti perintah) barulah Kuning.',
    oe: [
      'Salah: Hijau hanya untuk korban yang mampu berjalan sendiri (walking wounded).',
      'Salah: Kuning baru diberikan jika korban tak bisa jalan namun RR <= 30, CRT < 2 detik, DAN masih mampu mengikuti perintah sederhana.',
      'Benar: kegagalan mengikuti perintah sederhana (gangguan kesadaran) dalam START langsung mengklasifikasikan korban ke prioritas Merah (Immediate).',
      'Salah: Hitam khusus korban henti napas yang tetap tidak bernapas sesudah airway dibuka.',
      'Salah: Biru bukan bagian dari empat warna baku triase bencana START.',
    ],
  },
  // 37
  {
    topic: 'Triase START — Korban Henti Napas Setelah Pembukaan Airway',
    v: 'Pada triase START di lokasi gempa bumi, dokter menemukan seorang korban wanita muda tergeletak tidak bergerak dan tidak bernapas saat diperiksa pertama kali. Dokter segera membersihkan rongga mulut dan melakukan manuver jaw-thrust untuk membuka jalan napas, lalu pasien langsung kembali bernapas spontan dengan laju napas 20 kali/menit. Label triase warna apakah yang harus dipasang?',
    o: [
      'Hitam (Deceased)',
      'Merah (Immediate)',
      'Kuning (Delayed)',
      'Hijau (Minor)',
      'Putih (Pulang)',
    ],
    c: 1,
    e: 'Dalam START: bila korban awalnya tidak bernapas, lakukan manuver buka jalan napas (head tilt-chin lift / jaw thrust). Jika tetap tidak bernapas -> Hitam. Jika langsung bernapas kembali sesudah airway dibuka -> langsung beri label MERAH (Immediate) untuk mempertahankan patensi jalan napas dan evakuasi prioritas 1.',
    oe: [
      'Salah: Hitam hanya diberikan bila korban tetap tidak bernapas sesudah jalan napas dibuka.',
      'Benar: korban tidak bernapas yang kembali bernapas spontan setelah pembukaan airway langsung dikategorikan Merah (Immediate).',
      'Salah: meskipun laju napasnya menjadi 20 x/menit, riwayat sumbatan jalan napas menuntut prioritas evakuasi segera (Merah), bukan Kuning.',
      'Salah: Hijau khusus untuk korban yang masih bisa berjalan mandiri.',
      'Salah: Putih bukan warna klasifikasi triase bencana START.',
    ],
  },
  // 38
  {
    topic: 'Siklus PDCA (Plan-Do-Check-Act) dalam Perbaikan Mutu Klinik',
    v: 'Klinik pratama mendapati angka keterlambatan pengantaran hasil lab darah rutin > 2 jam mencapai 40%. Tim mutu menguji coba alur pencatatan barcode otomatis baru di satu loket selama 2 minggu. Setelah itu, tim membandingkan data rata-rata waktu tunggu sebelum dan sesudah barcode dan menemukan waktu tunggu turun menjadi 35 menit. Tahap membandingkan hasil uji coba terhadap target standar sebelum menetapkan kebijakan permanen ini dalam siklus PDCA adalah?',
    o: [
      'Plan',
      'Do',
      'Check (Study)',
      'Act',
      'Organizing',
    ],
    c: 2,
    e: 'Siklus perbaikan mutu berkesinambungan PDCA: Plan (identifikasi masalah & susun rencana perubahan), Do (uji coba skala kecil), Check (evaluasi & bandingkan hasil data uji coba dengan target), Act (standarisasi permanen jika berhasil atau modifikasi ulang jika gagal).',
    oe: [
      'Salah: Plan adalah tahap penyusunan hipotesis masalah dan desain rencana intervensi.',
      'Salah: Do adalah tahap mengeksekusi uji coba sistem barcode selama 2 minggu tersebut.',
      'Benar: Check (Study) mengukur dan membandingkan data hasil uji coba terhadap standar yang ditargetkan.',
      'Salah: Act dilakukan sesudah tahap Check untuk membakukan prosedur secara luas ke seluruh klinik.',
      'Salah: Organizing adalah bagian fungsi manajemen POACE, bukan siklus PDCA.',
    ],
  },
  // 39
  {
    topic: 'Prinsip Dasar dan Asas Penyelenggaraan Puskesmas',
    v: 'Dalam menyelenggarakan pelayanan UKM dan UKP di wilayah kerjanya, Puskesmas wajib bekerja sama dengan camat, aparat desa, organisasi profesi, tokoh agama, serta fasilitas kesehatan swasta agar seluruh potensi wilayah bergerak selaras untuk tujuan kesehatan kecamatan. Asas penyelenggaraan Puskesmas apakah yang paling tepat menggambarkan hal tersebut?',
    o: [
      'Prinsip Pertanggungjawaban Wilayah',
      'Prinsip Keterpaduan dan Kesinambungan',
      'Prinsip Kemandirian Masyarakat',
      'Prinsip Pemerataan',
      'Prinsip Teknologi Tepat Guna',
    ],
    c: 1,
    e: 'Enam Prinsip Penyelenggaraan Puskesmas: (1) Paradigma sehat, (2) Pertanggungjawaban wilayah (PKM bertanggung jawab penuh atas masalah kesmas di wilayah kecamatannya), (3) Kemandirian masyarakat, (4) Pemerataan, (5) Teknologi tepat guna, (6) Keterpaduan dan kesinambungan (integrasi lintas program di dalam PKM dan lintas sektor di luar PKM secara berkesinambungan).',
    oe: [
      'Salah: Pertanggungjawaban wilayah menekankan kewajiban PKM membina dan menyelesaikan masalah kesehatan wilayah kerjanya sendiri.',
      'Benar: Keterpaduan dan kesinambungan menekankan integrasi erat antar-program internal dan lintas sektor eksternal secara kontinu.',
      'Salah: Kemandirian masyarakat berfokus pada pemberdayaan warga agar mampu hidup sehat mandiri.',
      'Salah: Pemerataan menjamin akses layanan mudah dijangkau seluruh lapisan termasuk 3T.',
      'Salah: Teknologi tepat guna berarti pemilihan sarana yang sesuai kondisi setempat dan terjangkau.',
    ],
  },
  // 40
  {
    topic: 'Puskesmas Rawat Inap vs Non-Rawat Inap — Syarat Lokasi',
    v: 'Kapan sebuah Puskesmas paling tepat ditetapkan dan diizinkan beroperasi sebagai Puskesmas Kawasan Rawat Inap menurut kriteria penyelenggaraan fasilitas pelayanan kesehatan tingkat pertama?',
    o: [
      'Terletak tepat di samping RSUD Tipe A pusat kota besar dengan jarak 500 meter',
      'Terletak di kawasan perdesaan, terpencil, atau sangat terpencil yang berjarak jauh (> 2 jam perjalanan) dari fasilitas rujukan rumah sakit',
      'Setiap puskesmas di pusat ibu kota provinsi wajib menyediakan 100 tempat tidur bedah saraf',
      'Boleh dibuka kapan saja asalkan memiliki ruang tunggu ber-AC',
      'Hanya diperuntukkan bagi pasien BPJS kelas 1 VIP',
    ],
    c: 1,
    e: 'Puskesmas Rawat Inap diprioritaskan di kawasan perdesaan, terpencil, dan sangat terpencil yang sulit atau jauh menjangkau rumah sakit rujukan untuk memberikan stabilisasi kegawatdaruratan, persalinan berisiko ringan-sedang (PONED), serta observasi rawat inap sementara.',
    oe: [
      'Salah: puskesmas di pusat kota yang berdekatan langsung dengan rumah sakit umumnya berfungsi sebagai non-rawat inap.',
      'Benar: Puskesmas Rawat Inap ditempatkan di kawasan jauh/terisolasi dari akses RS agar warga mendapat perawatan dasar dan stabilisasi darurat.',
      'Salah: bedah saraf dan kapasitas 100 bed merupakan kewenangan rumah sakit, bukan FKTP puskesmas.',
      'Salah: pendirian rawat inap harus memenuhi kajian akses geografis dan standar SDM-prasarana, bukan sekadar ruang tunggu ber-AC.',
      'Salah: puskesmas melayani seluruh masyarakat dan peserta JKN lintas segmen tanpa kelas VIP khusus.',
    ],
  },
  // 41
  {
    topic: 'PONED vs PONEK dalam Sistem Rujukan Kegawatdaruratan Maternal',
    v: 'Puskesmas Rawat Inap Melati memiliki tim dokter umum, bidan, dan perawat terlatih 24 jam yang siap menangani preeklampsia awal, perdarahan pascasalin ringan, distosia bahu, serta resusitasi asfiksia neonatus awal sebelum dirujuk jika perlu operasi sesar. Namun, bila ibu membutuhkan tindakan seksio sesarea darurat atau transfusi darah masif, ibu dirujuk ke RSUD terdekat. Status layanan maternal-neonatal di Puskesmas Melati dan RSUD rujukan berturut-turut disebut?',
    o: [
      'PONEK dan PONED',
      'PONED (Pelayanan Obstetri Neonatal Emergensi Dasar) dan PONEK (Komprehensif)',
      'POSBINDU dan Posyandu ILP',
      'UKM Pengembangan dan UKP Primer',
      'PRB dan Rujukan Horizontal',
    ],
    c: 1,
    e: 'PONED dilaksanakan di Puskesmas Rawat Inap mampu bersalin (penanganan emergensi dasar 24 jam: MgSO4, oksitosin, manual plasenta, ekstraksi vakum rendah, resusitasi BBL dasar). PONEK dilaksanakan di Rumah Sakit 24 jam dengan fasilitas operasi seksio sesarea, bank darah, dan NICU.',
    oe: [
      'Salah: urutannya terbalik; layanan dasar di puskesmas adalah PONED, sedangkan layanan komprehensif dengan kamar operasi di RS adalah PONEK.',
      'Benar: Puskesmas menyelenggarakan layanan dasar PONED, sementara RS rujukan menyelenggarakan layanan komprehensif PONEK.',
      'Salah: Posbindu dan Posyandu adalah UKBM masyarakat, bukan layanan emergensi obstetri-neonatal 24 jam.',
      'Salah: penanganan emergensi persalinan adalah UKP obstetri terstandar PONED/PONEK.',
      'Salah: PRB khusus penyakit kronis stabil, bukan kegawatdaruratan obstetri.',
    ],
  },
  // 42
  {
    topic: 'Strategi Manajemen Risiko — KRI (Key Risk Indicators) & Monitoring',
    v: 'Setelah rumah sakit menerapkan langkah mitigasi mencegah angka jatuh pasien lansia di ruang rawat inap (pemasangan palang bed, gelang kuning, lantai anti-slip), tim manajemen mutu menetapkan indikator peringatan dini berupa pemantauan bulanan persentase pasien berisiko tinggi yang tidak dipasang gelang kuning maupun keterlambatan perbaikan rel tempat tidur rusak. Indikator peringatan dini dalam siklus ISO 31000 ini dikenal sebagai?',
    o: [
      'FMEA (Failure Mode and Effects Analysis)',
      'KRI (Key Risk Indicators)',
      'BOR (Bed Occupancy Rate)',
      'SCREEM Score',
      'Attack Rate',
    ],
    c: 1,
    e: 'Pada tahap akhir ISO 31000 (Monitoring & Review), organisasi menetapkan KRI (Key Risk Indicators) sebagai parameter terukur peringatan dini untuk mendeteksi peningkatan eksposur risiko sebelum insiden aktual kembali melonjak.',
    oe: [
      'Salah: FMEA adalah metode identifikasi prospektif di tahap awal perancangan proses, bukan indikator pantau berkala pascamitigasi.',
      'Benar: Key Risk Indicators (KRI) berfungsi memonitor tren kelemahan kontrol keselamatan sebelum memicu kejadian cedera baru.',
      'Salah: BOR mengukur tingkat hunian tempat tidur rumah sakit.',
      'Salah: SCREEM merupakan instrumen pengkajian sumber daya keluarga.',
      'Salah: Attack Rate mengukur laju serangan penyakit pada wabah/KLB.',
    ],
  },
  // 43
  {
    topic: 'JCI 2026 — Verifikasi Ganda (Verbal+Visual vs Independent Double Check)',
    v: 'Manakah praktik verifikasi ganda (Double Verification) di rumah sakit yang memenuhi prinsip ketat Independent Double Check (IDC) untuk obat berisiko tinggi sesuai pembaruan standar keselamatan JCI?',
    o: [
      'Perawat senior menghitung dosis lalu langsung membacakan hasilnya agar perawat junior cukup mengangguk menyetujui',
      'Dua petugas secara independen meninjau order asli dokter, label obat, dan menghitung dosis secara terpisah sebelum membandingkan hasilnya bersama',
      'Satu perawat memeriksa pasiennya sendiri dua kali berturut-turut',
      'Menyerahkan verifikasi dosis obat intravena kepada petugas keamanan bangsal',
      'Mengandalkan nomor kamar sebagai satu-satunya penanda identitas saat menyuntik',
    ],
    c: 1,
    e: 'Independent Double Check (IDC) mewajibkan dua petugas kompeten melakukan pengecekan dan kalkulasi secara TERPISAH tanpa dipengaruhi hasil petugas pertama (mengurangi bias konfirmasi), berbeda dari sekadar konfirmasi verbal-visual searah.',
    oe: [
      'Salah: membacakan hasil hitungan terlebih dahulu memicu confirmation bias sehingga petugas kedua tidak mengecek independen.',
      'Benar: kedua petugas meninjau order, label, dan menghitung dosis secara terpisah sebelum mencocokkan kesesuaiannya (IDC).',
      'Salah: pengecekan berulang oleh satu orang yang sama tidak memenuhi prinsip verifikasi ganda independen.',
      'Salah: verifikasi obat high-alert wajib dilakukan tenaga kesehatan berwenang (dokter/apoteker/perawat).',
      'Salah: nomor kamar dilarang dipakai sebagai penanda identitas pasien.',
    ],
  },
  // 44
  {
    topic: 'Total Quality Management (TQM) di Puskesmas',
    v: 'Kepala Puskesmas menerapkan filosofi Total Quality Management (TQM) dengan melibatkan seluruh staf mulai dari petugas kebersihan, pendaftaran, perawat, apoteker, hingga dokter untuk rutin memberikan usulan perbaikan alur pelayanan serta menempatkan kepuasan dan keselamatan pasien sebagai ukuran keberhasilan bersama. Manakah yang merupakan pilar utama konsep TQM tersebut?',
    o: [
      'Kualitas hanya menjadi tanggung jawab tim akreditasi menjelang penilaian 5 tahunan',
      'Fokus pada pelanggan, keterlibatan menyeluruh seluruh karyawan (total employee involvement), dan perbaikan proses berkelanjutan',
      'Penghapusan sistem pelaporan kesalahan staf agar terlihat bebas insiden',
      'Pengutamaan keuntungan finansial klinik di atas standar prosedur klinis',
      'Sentralisasi seluruh keputusan teknis di tangan satu orang tanpa umpan balik',
    ],
    c: 1,
    e: 'Prinsip dasar Total Quality Management (TQM): berorientasi penuh pada kepuasan pelanggan/pasien, partisipasi menyeluruh semua level SDM, pendekatan berbasis proses dan data fakta, serta perbaikan mutu berkelanjutan (continuous improvement).',
    oe: [
      'Salah: kualitas TQM dijalankan setiap hari secara berkelanjutan, bukan sekadar seremonial saat jadwal akreditasi.',
      'Benar: keterlibatan seluruh staf di semua lini, orientasi pasien, dan perbaikan proses berkesinambungan merupakan jantung filosofi TQM.',
      'Salah: menutupi kesalahan merusak budaya keselamatan pasien dan menghambat perbaikan proses.',
      'Salah: TQM berfokus pada mutu klinis dan kepuasan layanan, bukan sekadar memaksimalkan laba.',
      'Salah: TQM mendorong pemberdayaan dan partisipasi aktif seluruh staf, bukan otoritarianisme tunggal.',
    ],
  },
  // 45
  {
    topic: 'Puskesmas — Layanan 24 Jam & Pembentukan Jaringan/Jejaring',
    v: 'Di wilayah kerja Puskesmas Jaya terdapat 3 klinik pratama swasta, 4 dokter praktik mandiri, 2 apotek, dan 5 bidan praktik mandiri, serta puskesmas sendiri mengoperasikan 2 Pustu dan 1 Pusling. Dalam tata kelola Puskesmas, pembagian yang tepat antara JARINGAN pelayanan Puskesmas dan JEJARING fasilitas pelayanan kesehatan adalah?',
    o: [
      'Klinik pratama swasta adalah Jaringan; Pustu dan Pusling adalah Jejaring',
      'Pustu, Pusling, dan Bidan Desa merupakan Jaringan Puskesmas; Klinik swasta, Dokter praktik mandiri, dan Apotek swasta merupakan Jejaring',
      'Semua fasilitas swasta dan Pustu sama-sama disebut Jejaring tanpa pembedaan',
      'RSUD Tipe A di kota lain adalah Jaringan internal Puskesmas',
      'Apotek swasta merupakan bagian struktur organisasi internal Klaster 1 Puskesmas',
    ],
    c: 1,
    e: 'Dalam peraturan Puskesmas: JARINGAN pelayanan Puskesmas adalah unit perpanjangan tangan internal milik Puskesmas sendiri (Pustu, Pusling, Praktik Bidan Desa). JEJARING fasilitas kesehatan adalah faskes mitra eksternal di wilayah kerjanya (klinik pratama, praktik mandiri dokter/bidan, apotek, laboratorium klinik swasta).',
    oe: [
      'Salah: definisinya terbalik antara Jaringan dan Jejaring.',
      'Benar: Pustu, Pusling, dan Bidan Desa adalah Jaringan internal Puskesmas, sedangkan klinik/apotek/praktik mandiri swasta merupakan Jejaring mitra.',
      'Salah: regulasi membedakan tegas antara Jaringan (milik internal Puskesmas) dan Jejaring (faskes mitra eksternal wilayah kerja).',
      'Salah: RSUD merupakan fasilitas rujukan tingkat lanjut (FKTL), bukan jaringan internal Puskesmas.',
      'Salah: apotek swasta adalah mitra Jejaring eksternal, sedangkan layanan farmasi internal masuk Klaster 5.',
    ],
  },
  // 46
  {
    topic: 'Puskemas — Keterlibatan Lintas Sektor vs Lintas Program',
    v: 'Untuk menurunkan kejadian diare pada anak SD, Koordinator Program Kesehatan Lingkungan Puskesmas berkoordinasi erat dengan Koordinator Program Promkes, Gizi, dan UKS di dalam gedung Puskesmas untuk melakukan penyuluhan CTPS dan pemeriksaan kantin sekolah secara bersamaan. Bentuk koordinasi internal antar-unit puskesmas ini disebut?',
    o: [
      'Kerja sama Lintas Sektor',
      'Kerja sama Lintas Program',
      'Rujukan Vertikal',
      'Advokasi Legislatif',
      'Bina Suasana Media',
    ],
    c: 1,
    e: 'Lintas Program adalah kolaborasi antar-penanggung jawab program atau klaster di DALAM internal Puskesmas/sektor kesehatan sendiri (misal Kesling + Promkes + Gizi + UKS). Lintas Sektor adalah kerja sama antara sektor kesehatan dengan instansi di LUAR kesehatan (Camat, Dinas Pendidikan, Dinas PU, Kemenag, TNI/Polri).',
    oe: [
      'Salah: Lintas Sektor melibatkan instansi di luar bidang kesehatan seperti kecamatan, dinas pendidikan, atau tokoh pemerintahan desa.',
      'Benar: kolaborasi antar-koordinator program di dalam Puskesmas (Kesling, Promkes, Gizi, UKS) disebut kerja sama Lintas Program.',
      'Salah: rujukan vertikal adalah pengalihan kasus pasien berjenjang dari FKTP ke FKTL.',
      'Salah: advokasi legislatif menargetkan pejabat pembuat undang-undang/Perda.',
      'Salah: bina suasana media menyasar jurnalis atau tokoh masyarakat untuk membangun opini publik.',
    ],
  },
  // 47
  {
    topic: 'Sistem Rujukan — Rujukan Horizontal Antar-Faskes Setara',
    v: 'Pasien trauma multipel diantar ke RS Tipe C Swasta A yang seluruh ruang operasi dan ICU-nya kebetulan penuh serta mesin CT-scan sedang rusak. Karena kondisi pasien butuh penanganan bedah umum segera dengan tingkat fasilitas setara, RS A menghubungi dan merujuk pasien ke RSUD Tipe C B yang berjarak 3 km dengan fasilitas bedah dan ICU tersedia. Jenis rujukan apakah yang dilakukan?',
    o: [
      'Rujukan Vertikal ke atas',
      'Rujukan Vertikal ke bawah (Rujuk Balik)',
      'Rujukan Horizontal',
      'Rujukan Kesehatan Operasional',
      'Split referral',
    ],
    c: 2,
    e: 'Rujukan Horizontal adalah rujukan antara fasilitas pelayanan kesehatan yang memiliki TINGKATAN SETARA (misal FKTP ke FKTP lain atau RS Tipe C ke RS Tipe C lain) akibat kendala fasilitas, ketiadaan tenaga, atau penuhnya kapasitas tempat tidur sementara.',
    oe: [
      'Salah: Rujukan Vertikal ke atas terjadi menuju faskes dengan tingkatan kompetensi lebih tinggi (misal FKTP -> RS Tipe C atau Tipe C -> Tipe B/A).',
      'Salah: Rujukan Balik terjadi dari faskes tingkat lanjut kembali ke faskes tingkat lebih rendah.',
      'Benar: merujuk antar-rumah sakit dengan tingkat kelas yang setara (RS Tipe C ke RS Tipe C lain) akibat kendala kapasitas ruang/alat merupakan Rujukan Horizontal.',
      'Salah: Rujukan Kesehatan Operasional adalah pengiriman bantuan tim KLB ke puskesmas/komunitas.',
      'Salah: Split referral adalah pembagian dokter rujukan pasien ke beberapa dokter spesialis sekaligus.',
    ],
  },
  // 48
  {
    topic: 'Manajemen Mutu — Audit Medis vs Audit Klinis',
    v: 'Untuk mengevaluasi kepatuhan dokter di IGD RS terhadap Panduan Praktik Klinis (PPK) tata laksana sindrom koroner akut—termasuk tercapainya waktu door-to-ECG < 10 menit dan door-to-balloon/fibrinolitik tepat waktu—komite medik meninjau 50 berkas rekam medis pasien STEMI 6 bulan terakhir. Kegiatan penjaminan mutu ini dikenal sebagai?',
    o: [
      'Audit Medis / Audit Klinis',
      'Survei Mawas Diri',
      'Analisis SWOT',
      'Lokakarya Mini Tribulanan',
      'Uji Petik Vaksin',
    ],
    c: 0,
    e: 'Audit Medis/Klinis menilai kesesuaian praktik pelayanan klinis aktual di rekam medis terhadap standar baku Panduan Praktik Klinis (PPK) dan Clinical Pathway guna menemukan kesenjangan dan memperbaikinya.',
    oe: [
      'Benar: evaluasi sistematis kepatuhan prosedur medis pada rekam medis terhadap standar PPK (seperti door-to-ECG) adalah Audit Medis/Klinis.',
      'Salah: Survei Mawas Diri merupakan pengumpulan data kesehatan di komunitas oleh kader desa.',
      'Salah: SWOT merupakan pemetaan kekuatan/kelemahan internal dan peluang/ancaman eksternal organisasi.',
      'Salah: Lokakarya Mini Tribulanan adalah forum rapat puskesmas bersama lintas sektor.',
      'Salah: Uji petik vaksin menguji mutu biologis sediaan vaksin di lapangan.',
    ],
  },
  // 49
  {
    topic: 'Pengendalian Risiko — Key Risk Indicator (KRI) vs Strategi Avoidance',
    v: 'Setelah analisis risiko menemukan bahwa tindakan bedah saraf kompleks tertentu memiliki angka kematian intraoperatif amat tinggi karena RS tipe dasar belum memiliki mikroskop bedah mikro maupun dokter spesialis anestesi konsultan neuroanestesi, manajemen rumah sakit memutuskan tidak membuka layanan bedah tersebut di RS mereka dan mengalihkannya ke RS Utama berizin. Strategi pengendalian risiko apakah yang diambil?',
    o: [
      'Risk Acceptance (Menerima risiko)',
      'Risk Avoidance (Menghindari risiko)',
      'Risk Transfer ke pasien',
      'Risk Retention',
      'FMEA pasca insiden',
    ],
    c: 1,
    e: 'Risk Avoidance (Menghindari risiko) adalah keputusan menghentikan atau tidak menjalankan aktivitas berisiko tinggi karena kapasitas organisasi tidak memadai untuk mengendalikan dampaknya secara aman.',
    oe: [
      'Salah: Risk Acceptance berarti membiarkan layanan tetap berjalan karena risiko dinilai kecil dan masih dapat ditoleransi.',
      'Benar: memutuskan tidak menyelenggarakan tindakan berisiko tinggi tanpa fasilitas dan SDM kompeten merupakan strategi Risk Avoidance.',
      'Salah: risiko keselamatan pasien tidak boleh dialihkan secara etis maupun hukum kepada pasien.',
      'Salah: Risk Retention (menanggung sendiri risiko) sinonim dengan menerima konsekuensi risiko di dalam organisasi.',
      'Salah: FMEA adalah metode identifikasi bahaya prospektif, bukan keputusan penghentian layanan.',
    ],
  },
  // 50
  {
    topic: 'Metode Penentuan Prioritas Masalah — Hanlon Kuantitatif',
    v: 'Dinas Kesehatan membandingkan tiga masalah kesehatan masyarakat menggunakan metode Hanlon dengan skor komponen A (besarnya masalah/prevalensi), B (kegawatan masalah/morbiditas-mortalitas), C (ketersediaan teknologi/efektivitas penanggulangan), serta komponen D (PEARL: Propriety, Economics, Acceptability, Resources, Legality). Apa makna apabila skor komponen D (PEARL) untuk salah satu intervensi bernilai 0 pada faktor Legality?',
    o: [
      'Masalah tetap menjadi prioritas utama nomor satu karena komponen A dan B tinggi',
      'Karena rumus Dasar Hanlon mengalikan NPD = (A + B) × C × D, nilai 0 pada faktor PEARL menggugurkan kelayakan intervensi tersebut',
      'Komponen D hanya dijumlahkan sehingga pengaruhnya kecil',
      'Masalah otomatis dialihkan menjadi Rujukan Vertikal',
      'Intervensi langsung dijalankan tanpa memperhatikan peraturan hukum',
    ],
    c: 1,
    e: 'Dalam metode Hanlon: Nilai Prioritas Dasar (NPD) = (A + B) × C, dan Nilai Prioritas Total (NPT) = (A + B) × C × D (PEARL, masing-masing bernilai 1 jika Ya / 0 jika Tidak). Jika salah satu faktor PEARL (misal Legalitas/Etik) bernilai 0, maka D = 0 dan total prioritas menjadi 0 (intervensi tidak layak dilaksanakan).',
    oe: [
      'Salah: skor tinggi pada A dan B tetap menghasilkan NPT = 0 bila dikalikan faktor kelayakan PEARL = 0.',
      'Benar: dalam rumus NPT = (A + B) × C × D, nilai 0 pada salah satu unsur PEARL (D) membatalkan kelayakan pelaksanaan intervensi tersebut.',
      'Salah: D merupakan faktor pengali (multiplier), bukan penjumlahan.',
      'Salah: metode Hanlon menilai prioritas program kesmas, bukan mekanisme rujukan klinis pasien.',
      'Salah: faktor Legality dalam PEARL melarang intervensi yang bertentangan dengan hukum yang berlaku.',
    ],
  },
];

export const IKM_P4_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm4-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
