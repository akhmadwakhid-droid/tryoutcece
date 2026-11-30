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
    topic: 'Prinsip Penyelenggaraan JKN (BPJS Kesehatan)',
    v: 'Seorang peserta BPJS Kesehatan berdomisili dan terdaftar di FKTP Puskesmas Bandung mengalami serangan apendisitis akut perforasi saat sedang berkunjung kerja ke Makassar dan langsung mendapatkan operasi emergensi yang tetap dijamin penuh oleh JKN di RS Makassar. Prinsip penyelenggaraan SJSN/BPJS Kesehatan apakah yang paling tepat tercermin dari kasus tersebut?',
    o: [
      'Prinsip Nirlaba',
      'Prinsip Portabilitas',
      'Prinsip Kehati-hatian',
      'Prinsip Akuntabilitas',
      'Prinsip Dana Amanat',
    ],
    c: 1,
    e: 'Prinsip SJSN/BPJS: Kegotongroyongan (subsidi silang sehat ke sakit, kaya ke miskin), Nirlaba (surplus bukan untuk bagi dividen), Keterbukaan, Kehati-hatian, Akuntabilitas, Portabilitas (jaminan berkelanjutan di seluruh wilayah NKRI meski peserta berpindah domisili/sedang bepergian), Kepesertaan wajib, Dana amanat.',
    oe: [
      'Salah: Nirlaba bermakna pengelolaan dana tidak ditujukan mencari keuntungan komersial atau dividen pemegang saham.',
      'Benar: Portabilitas menjamin perlindungan JKN tetap berlaku berkelanjutan di seluruh wilayah Indonesia di luar domisili FKTP asal.',
      'Salah: Kehati-hatian berkaitan dengan pengelolaan investasi dan manajemen cadangan keuangan dana amanat.',
      'Salah: Akuntabilitas menekankan pertanggungjawaban pengelolaan program secara transparan kepada publik dan negara.',
      'Salah: Dana amanat berarti dana iuran adalah titipan peserta untuk dikelola sebesar-besarnya bagi manfaat peserta.',
    ],
  },
  // 2
  {
    topic: 'Segmen Kepesertaan JKN — PBI vs Non-PBI (PPU, PBPU, Pensiunan)',
    v: 'Seorang karyawan swasta berpenghasilan Rp8.000.000 per bulan memiliki satu istri dan empat anak kandung (anak ke-1 usia 22 tahun masih kuliah S1, anak ke-2 usia 18 tahun, anak ke-3 usia 12 tahun, anak ke-4 usia 5 tahun). Seluruh anggota keluarganya ingin dimasukkan dalam jaminan segmen Pekerja Penerima Upah (PPU). Berapakah komposisi iuran wajib per bulan dan berapa anggota keluarga yang ditanggung oleh iuran pokok 5% tersebut?',
    o: [
      '4% ditanggung pemberi kerja + 1% pekerja, menanggung maksimal 5 orang dalam KK (pekerja, 1 pasangan, dan 3 anak); anggota ke-6 ke atas ditambah 1% per orang',
      '5% ditanggung seluruhnya oleh pekerja, menanggung seluruh 6 orang anggota KK otomatis gratis',
      '3% ditanggung pemerintah + 2% pekerja, maksimal 3 orang dalam KK',
      'Rp42.000 per orang dibayar pemerintah pusat tanpa potongan gaji',
      'Rp150.000 per bulan per jiwa dibayar mandiri setiap tanggal 10',
    ],
    c: 0,
    e: 'Ketentuan iuran PPU BPJS Kesehatan: total 5% dari upah/bulan (4% dibayar pemberi kerja + 1% dipotong dari peserta), batas bawah upah UMR dan batas atas Rp12.000.000. Iuran 5% menanggung maksimal 5 orang (peserta + 1 suami/istri + maksimal 3 anak usia < 21 tahun atau < 25 tahun yang masih sekolah/kuliah dan belum menikah). Penambahan anak ke-4 dst dikenakan tambahan 1% per orang per bulan.',
    oe: [
      'Benar: iuran PPU sebesar 5% (4% pemberi kerja + 1% pekerja) menanggung maksimal 5 orang per KK, sedangkan anggota keluarga ke-6/anak ke-4 ke atas dikenakan tambahan 1% per jiwa.',
      'Salah: iuran PPU dibagi 4% perusahaan dan 1% pekerja serta dibatasi maksimal 5 jiwa pada iuran pokok.',
      'Salah: skema 3% pemberi kerja/pemerintah + 2% peserta adalah iuran bagi Penerima Pensiun, bukan PPU aktif.',
      'Salah: Rp42.000 dibayar pemerintah merupakan iuran segmen Penerima Bantuan Iuran (PBI) bagi fakir miskin/tidak mampu.',
      'Salah: Rp150.000 per jiwa adalah tarif iuran peserta mandiri PBPU Kelas 1.',
    ],
  },
  // 3
  {
    topic: 'Segmen Kepesertaan Khusus — Pensiunan, Veteran & PBPU Mandiri',
    v: 'Berapakah besaran iuran BPJS Kesehatan untuk segmen Penerima Pensiun PNS/TNI/Polri dan segmen Peserta Pekerja Bukan Penerima Upah (PBPU) Mandiri Kelas 1, Kelas 2, serta Kelas 3 saat ini?',
    o: [
      'Pensiunan 5% (3% pemerintah + 2% penerima pensiun); PBPU mandiri Kelas 1 Rp150.000, Kelas 2 Rp100.000, Kelas 3 Rp35.000 (subsidi Rp7.000 dari Rp42.000)',
      'Pensiunan Rp42.000 datar; PBPU mandiri Rp200.000, Rp120.000, Rp50.000',
      'Pensiunan 4% pemerintah + 1% peserta; PBPU mandiri gratis ditanggung pemda',
      'Pensiunan 10% gaji pokok; PBPU Kelas 3 Rp100.000',
      'Pensiunan tidak diwajibkan ikut JKN; hanya peserta swasta',
    ],
    c: 0,
    e: 'Tarif JKN sesuai Perpres 64/2020: PPU 5% (4% pemberi kerja + 1% pekerja); Pensiunan 5% (3% pemerintah + 2% penerima pensiun); Veteran/Perintis Kemerdekaan 5% dari 45% gaji pokok PNS gol III/a masa kerja 14 thn; PBI Rp42.000; PBPU Mandiri Kelas 1 Rp150.000, Kelas 2 Rp100.000, Kelas 3 Rp42.000 dengan subsidi pemerintah Rp7.000 sehingga peserta bayar Rp35.000.',
    oe: [
      'Benar: Penerima pensiun dikenakan 5% (3% pemerintah + 2% peserta), dan PBPU Mandiri berturut-turut Rp150.000 (Kls 1), Rp100.000 (Kls 2), dan Rp35.000 bayar bersih (Kls 3).',
      'Salah: nominal tarif PBPU dan pensiunan pada opsi ini tidak sesuai regulasi Perpres 64/2020.',
      'Salah: komposisi 4%+1% berlaku untuk PPU aktif, dan PBPU mandiri membayar iuran sendiri bukan gratis penuh kecuali masuk PBI/PBPU Pemda.',
      'Salah: iuran pensiunan bukan 10% dan PBPU Kelas 3 bukan Rp100.000.',
      'Salah: pensiunan termasuk segmen peserta wajib JKN.',
    ],
  },
  // 4
  {
    topic: 'Kondisi Khusus JKN — Bayi Baru Lahir, PHK, Meninggal & WNA',
    v: 'Seorang pekerja swasta peserta JKN PPU mengalami Pemutusan Hubungan Kerja (PHK) sah pada tanggal 1 Juni dan kini belum bekerja lagi, sedangkan istrinya baru saja melahirkan bayi di RS pada 10 Juni. Bagaimanakah status penjaminan JKN bagi pekerja pasca-PHK tersebut serta batas waktu maksimal pendaftaran bayi baru lahir peserta Non-PBI?',
    o: [
      'Kepesertaan pekerja langsung hangus di hari PHK; bayi baru lahir harus didaftarkan dalam 24 jam',
      'Pekerja tetap berhak mendapat manfaat JKN paling lama 6 bulan sejak di-PHK tanpa membayar iuran lalu dievaluasi bulan ke-7; bayi baru lahir wajib didaftarkan paling lambat 28 hari sejak lahir',
      'Pekerja tetap gratis seumur hidup tanpa lapor; bayi baru lahir menunggu usia 1 tahun',
      'Pekerja langsung didenda Rp20.000.000 saat hari PHK; bayi lahir tidak pernah bisa dijamin JKN',
      'Bayi dari ibu peserta PBI harus membayar iuran mandiri kelas 1 terlebih dahulu selama 14 hari',
    ],
    c: 1,
    e: 'Aturan kondisi khusus BPJS: (1) Pekerja mengalami PHK (atau cacat total tetap) tetap dijamin manfaat JKN selama paling lama 6 bulan sejak di-PHK tanpa bayar iuran, bulan ke-7 dievaluasi (bekerja lagi jadi PPU, tidak mampu diusulkan PBI, atau daftar mandiri PBPU); (2) Bayi Baru Lahir (BBL) dari peserta Non-PBI wajib didaftarkan dan bayar iuran paling lambat 28 hari setelah lahir, sedangkan BBL dari ibu PBI otomatis terdaftar sebagai PBI.',
    oe: [
      'Salah: hak JKN pasca-PHK tidak langsung hangus seketika dan batas daftar BBL adalah 28 hari, bukan 24 jam.',
      'Benar: pekerja ter-PHK dijamin hingga 6 bulan tanpa iuran (evaluasi bulan ke-7), dan BBL Non-PBI wajib didaftarkan maksimal 28 hari sejak lahir.',
      'Salah: penjaminan tanpa iuran hanya berlaku maksimal 6 bulan pasca-PHK, bukan seumur hidup.',
      'Salah: PHK bukan tunggakan pelanggaran sehingga tidak didenda, dan BBL berhak dijamin dengan pendaftaran <= 28 hari.',
      'Salah: bayi baru lahir dari ibu peserta PBI otomatis dijamin pemerintah sebagai peserta PBI.',
    ],
  },
  // 5
  {
    topic: 'Kondisi Khusus JKN — APS (Pulang Paksa), WNA & Peserta Meninggal',
    v: 'Manakah pernyataan yang BENAR mengenai ketentuan khusus penjaminan BPJS Kesehatan terkait Warga Negara Asing (WNA), pasien pulang paksa (Atas Permintaan Sendiri/APS), dan peserta yang meninggal dunia?',
    o: [
      'WNA tidak pernah wajib ikut BPJS meski menetap kerja 5 tahun, dan biaya rawat pasien APS ditanggung penuh',
      'WNA yang bekerja di Indonesia minimal 6 bulan wajib ikut JKN; pasien yang pulang paksa (APS) tidak dijamin BPJS; peserta meninggal iurannya berhenti setelah ahli waris melapor dengan surat kematian (dibayar sampai bulan meninggal)',
      'WNA cukup bekerja 1 minggu langsung wajib ikut PBI gratis',
      'Pasien APS tetap dijamin penuh oleh BPJS dan boleh pindah FKTP tiap minggu',
      'Peserta meninggal wajib terus dibayar iurannya selama 12 bulan ke depan',
    ],
    c: 1,
    e: 'Ketentuan khusus: WNA yang bekerja di Indonesia paling singkat 6 bulan wajib menjadi peserta JKN (PPU); pasien rawat inap yang pulang atas permintaan sendiri (APS) tidak dijamin BPJS (kecuali ketentuan gawat darurat berbeda, regulasi penjaminan menghentikan jaminan klaim APS); peserta meninggal dihentikan dengan pelaporan ahli waris membawa akta/surat kematian dan iuran tetap terhitung s/d bulan meninggal; pindah FKTP minimal setelah 3 bulan kecuali pindah domisili/tugas.',
    oe: [
      'Salah: WNA yang bekerja >= 6 bulan wajib menjadi peserta JKN dan pasien APS tidak dijamin JKN.',
      'Benar: WNA kerja >= 6 bulan wajib JKN, pulang paksa (APS) tidak dijamin, serta peserta meninggal dibayar sampai akhir bulan meninggal saat ahli waris melaporkan surat kematian.',
      'Salah: batas minimal kerja WNA adalah 6 bulan (bukan 1 minggu) dan tidak berstatus PBI fakir miskin.',
      'Salah: pasien APS tidak ditanggung JKN dan perpindahan FKTP normal minimal setelah 3 bulan.',
      'Salah: kewajiban iuran berakhir di bulan meninggalnya peserta setelah dilaporkan oleh ahli waris.',
    ],
  },
  // 6
  {
    topic: 'Sistem Pembiayaan Kesehatan — Prospektif vs Retrospektif',
    v: 'Pada skema asuransi komersial tertentu, rumah sakit menagihkan rincian seluruh item tindakan, pemeriksaan lab, kunjungan dokter, serta jumlah botol infus secara terpisah sesuai tarif yang terpakai pasca pasien selesai dirawat (Fee for Service). Sebaliknya, BPJS Kesehatan membayar FKTP setiap bulan berdasarkan jumlah peserta terdaftar dikalikan tarif tetap per jiwa, serta membayar RS per episode paket diagnosis terlepas dari rincian jumlah obat yang diberikan. Pola pembiayaan RS komersial, Kapitasi FKTP, dan INA-CBG FKTL tersebut berturut-turut bersifat?',
    o: [
      'Prospektif, Retrospektif, dan Retrospektif',
      'Retrospektif (Fee for Service), Prospektif (Kapitasi), dan Prospektif (Case Mix/INA-CBG)',
      'Prospektif semua karena sudah disepakati di awal',
      'Reimbursement, Retrospektif, dan Fee for Service',
      'Out-of-pocket, Global Budget, dan Per Diem',
    ],
    c: 1,
    e: 'Metode pembayaran faskes: Retrospektif (besaran biaya ditetapkan SETELAH layanan diberikan: Fee for Service, Reimbursement), yang berisiko overutilization/moral hazard faskes. Prospektif (besaran biaya ditetapkan SEBELUM layanan diberikan: Kapitasi, INA-CBG/Case Mix, Per Diem/Daily Charge, Global Budget), yang mendorong efisiensi kendali mutu & biaya.',
    oe: [
      'Salah: Fee for Service bersifat retrospektif (dibayar sesuai item setelah tindakan selesai), sedangkan Kapitasi dan INA-CBG bersifat prospektif.',
      'Benar: Fee for Service merupakan pembayaran retrospektif, sedangkan Kapitasi FKTP dan Case Mix/INA-CBG FKTL merupakan pembayaran prospektif.',
      'Salah: Fee for Service menghitung total biaya aktual sesudah pelayanan dilakukan sehingga tergolong retrospektif.',
      'Salah: INA-CBG tidak sama dengan Fee for Service karena dibayar dalam paket tarif per kelompok diagnosis.',
      'Salah: Global Budget dan Per Diem adalah metode prospektif RS, bukan nama spesifik untuk Kapitasi dan INA-CBG.',
    ],
  },
  // 7
  {
    topic: 'Mekanisme Pembayaran BPJS FKTP — Kapitasi vs Non-Kapitasi',
    v: 'Sebuah Puskesmas yang bekerja sama dengan BPJS Kesehatan menangani pasien peserta JKN berikut dalam bulan ini: (1) Pasien ISPA berobat jalan di poli umum, (2) Ibu hamil melahirkan normal (APN) di ruang bersalin Puskesmas PONED, (3) Pengantaran pasien syok sepsis menggunakan ambulans rujukan ke RSUD, dan (4) Pelayanan Program Rujuk Balik (PRB). Manakah layanan yang diklaim dengan skema NON-KAPITASI oleh FKTP tersebut?',
    o: [
      'Hanya layanan poli umum ISPA',
      'Persalinan normal (APN), layanan ambulans rujukan, dan obat PRB (ditambah KB, skrining riwayat/tertentu, serta rawat inap indikasi medis FKTP)',
      'Hanya pengobatan demam tifoid rawat jalan',
      'Hanya pemeriksaan tekanan darah rutin di poli umum',
      'Puskesmas tidak pernah boleh menagih klaim Non-Kapitasi untuk ambulans atau persalinan',
    ],
    c: 1,
    e: 'Di FKTP (Permenkes 3/2023): Pembayaran KAPITASI mencakup pelayanan rawat jalan tingkat pertama rutin (konsultasi poli umum, tindakan medis dasar non-spesifik, obat RJTP, promkes/preventif rutin). Pembayaran NON-KAPITASI (diklaim terpisah berbasis layanan/tarif paket) mencakup: Ambulans darat/air rujukan antar-faskes, Pelayanan Kebidanan & Neonatal (ANC, APN/persalinan, PNC, penanganan komplikasi kebidanan/neonatal), KB (IUD/implan/MOP/suntik), Rawat Inap Tingkat Pertama indikasi medis, Skrining Kesehatan tertentu (IVA/Pap smear, Gula darah/PTM tertentu), dan Obat PRB.',
    oe: [
      'Salah: pengobatan poli umum rawat jalan rutin seperti ISPA sudah tercakup di dalam dana Kapitasi bulanan.',
      'Benar: persalinan APN/kebidanan, ambulans rujukan, obat PRB, KB, skrining tertentu, dan ranap FKTP diklaim sebagai Non-Kapitasi.',
      'Salah: pengobatan rawat jalan demam tifoid tanpa rawat inap termasuk cakupan kapitasi poli umum.',
      'Salah: pemeriksaan fisik rutin poli umum merupakan bagian dari paket kapitasi.',
      'Salah: justru persalinan APN dan ambulans rujukan merupakan komponen utama klaim Non-Kapitasi FKTP.',
    ],
  },
  // 8
  {
    topic: 'Pembayaran Klaim FKTL — INA-CBG vs Non-INA-CBG & Special CMG',
    v: 'Pada klaim BPJS Kesehatan di Rumah Sakit (FKTL), selain paket tarif dasar INA-CBG terdapat pembayaran tambahan (top-up) kelompok Special Casemix Main Groups (Special CMG) dan klaim terpisah Non-INA-CBG. Manakah pasangan yang tepat mengenai kelompok cakupan Special CMG dan klaim Non-INA-CBG menurut ketentuan tarif JKN?',
    o: [
      'Special CMG mencakup kacamata dan protesa gigi; Non-INA-CBG mencakup biaya kamar VIP',
      'Special CMG meliputi Special drug (misal streptokinase, albumin, deferoksamin), Special procedure (PCI, radioterapi, vitrektomi), Special prosthese, Special investigation, Subacute & Chronic case; sedangkan Non-INA-CBG meliputi alat bantu kesehatan, obat kemoterapi/kronis, CAPD, dan PET-Scan',
      'Special CMG berlaku di Puskesmas; Non-INA-CBG berlaku di Bidan Desa',
      'Keduanya sudah dihapus sejak 2023 dan hanya boleh ditagihkan langsung ke kantong pasien',
      'Non-INA-CBG hanya mencakup obat parasetamol dan amoksisilin poli umum',
    ],
    c: 1,
    e: 'Dalam regulasi tarif FKTL (PMK 3/2023): (1) INA-CBG adalah tarif paket diagnosis rawat jalan/inap; (2) Top-up Special CMG (6 kelompok): Special drug (streptokinase, albumin, deferoksamin, faktor koagulasi), Special procedure (PCI jantung, radioterapi, vitrektomi), Special prosthese, Special investigation, Subacute case, dan Chronic case; (3) Non-INA-CBG (klaim fee-for-tarif di luar paket): Alat bantu kesehatan (kacamata, korset, kruk, protesa), Obat kronis/kemoterapi tertentu, CAPD, dan PET-Scan.',
    oe: [
      'Salah: kacamata dan protesa gigi termasuk klaim Non-INA-CBG alat kesehatan, bukan Special CMG; kamar VIP juga tidak diklaimkan ke BPJS.',
      'Benar: 6 cakupan Special CMG (drug, procedure, prosthese, investigation, subacute, chronic) menjadi top-up INA-CBG, sedangkan alkes, obat kemo/kronis, CAPD, dan PET-Scan masuk Non-INA-CBG.',
      'Salah: INA-CBG, Special CMG, dan Non-INA-CBG seluruhnya merupakan skema klaim FKTL (Rumah Sakit), bukan Puskesmas.',
      'Salah: fasilitas tambahan tersebut dijamin BPJS dalam tarif FKTL dan tidak boleh dibebankan ke pasien sesuai indikasi medis.',
      'Salah: obat dasar seperti parasetamol dan amoksisilin sudah tercakup dalam paket INA-CBG atau kapitasi FKTP.',
    ],
  },
  // 9
  {
    topic: 'Tunggakan Iuran JKN & Perhitungan Denda Rawat Inap 45 Hari',
    v: 'Seorang peserta PBPU mandiri Kelas 2 menunggak iuran selama 15 bulan sehingga kepesertaannya berstatus non-aktif. Pada 1 Juni ia melunasi tunggakan lalu kartunya aktif kembali. Lima belas hari kemudian (16 Juni), ia harus menjalani rawat inap di RSUD akibat demam berdarah dengan tarif awal paket INA-CBG sebesar Rp4.000.000. Berapakah total tagihan tunggakan maksimal yang dibayar saat mengaktifkan kartu serta besaran denda rawat inap yang wajib dibayarkan?',
    o: [
      'Tunggakan dibayar 15 bulan; Denda 5% × Rp4.000.000 × 15 bulan = Rp3.000.000',
      'Tunggakan dibayar maksimal 24 bulan (dalam kasus ini 15 bulan + bulan berjalan); Denda rawat inap dihitung maksimal 12 bulan yakni 5% × Rp4.000.000 × 12 = Rp2.400.000',
      'Tidak ada denda sama sekali karena status kartu sudah aktif saat masuk RS',
      'Denda rawat inap langsung dipukul rata maksimal Rp20.000.000',
      'Hanya membayar denda jika berobat rawat jalan di poliklinik dalam 45 hari',
    ],
    c: 1,
    e: 'Aturan Tunggakan & Denda JKN: (1) Kartu non-aktif sejak tanggal 1 bulan berikutnya bila telat bayar; (2) Untuk aktif kembali wajib bayar tunggakan MAKSIMAL 24 bulan + bulan berjalan; (3) Apabila dalam 45 HARI sejak status aktif kembali peserta menjalani RAWAT INAP (rawat jalan tidak kena denda), dikenai denda: `5% × biaya awal INA-CBG × jumlah bulan tertunggak`, dengan batas maksimal bulan tertunggak untuk denda adalah 12 BULAN dan nominal denda maksimal Rp20.000.000 (dilunasi dalam 3×24 jam). Hitungan soal: 5% × Rp4.000.000 × 12 = Rp2.400.000.',
    oe: [
      'Salah: pengali bulan tertunggak pada rumus denda rawat inap dibatasi maksimal 12 bulan, bukan 15 bulan.',
      'Benar: tunggakan dilunasi hingga maks 24 bulan + bulan berjalan, dan karena dirawat inap <= 45 hari pasca aktif, denda = 5% × Rp4.000.000 × 12 (maks) = Rp2.400.000.',
      'Salah: meskipun kartu sudah aktif, rawat inap yang terjadi dalam jendela 45 hari setelah aktivasi ulang tetap dikenakan denda pelayanan.',
      'Salah: Rp20.000.000 adalah plafon batas atas denda tertinggi bila hasil kali melebihi 20 juta, sedangkan hasil hitung kasus ini Rp2.400.000.',
      'Salah: pelayanan rawat jalan dalam 45 hari tidak dikenakan denda; denda hanya berlaku pada layanan rawat inap.',
    ],
  },
  // 10
  {
    topic: 'Denda Pelayanan BPJS Kesehatan — Rawat Jalan vs Plafon Maksimal Denda',
    v: 'Pasca melunasi tunggakan iuran selama 30 bulan (dibayar 24 bulan + 1 bulan berjalan), seorang peserta JKN langsung berobat ke poliklinik mata rumah sakit (rawat jalan) pada hari ke-10 setelah kartu aktif dengan tagihan INA-CBG rawat jalan Rp350.000. Tiga bulan kemudian (hari ke-100 setelah aktif) ia baru masuk rawat inap karena hernia. Berapa total denda pelayanan yang dikenakan kepadanya pada kedua kunjungan tersebut?',
    o: [
      'Rp0 pada kunjungan rawat jalan hari ke-10, dan Rp0 pada rawat inap hari ke-100',
      '5% × Rp350.000 × 12 pada rawat jalan hari ke-10, dan Rp0 pada rawat inap hari ke-100',
      'Rp0 pada rawat jalan, dan Rp20.000.000 pada rawat inap hari ke-100',
      'Wajib bayar tunggakan sisa 6 bulan di hari ke-100',
      'Denda 50% dari biaya obat poliklinik mata',
    ],
    c: 0,
    e: 'Denda pelayanan 5% × biaya INA-CBG awal × jumlah bulan tertunggak (maks 12 bulan, maks Rp20 juta) HANYA berlaku apabila peserta menjalani RAWAT INAP dalam kurun waktu 45 hari kalender sejak kepesertaan aktif kembali. Pelayanan rawat jalan dalam 45 hari tidak dikenai denda, dan rawat inap setelah lewat 45 hari (hari ke-100) juga bebas denda.',
    oe: [
      'Benar: rawat jalan di poliklinik mata dalam 45 hari bebas denda, dan rawat inap pada hari ke-100 sudah melewati batas 45 hari sehingga dendanya Rp0.',
      'Salah: pelayanan rawat jalan tingkat lanjut di poliklinik tidak dikenai denda 45 hari.',
      'Salah: rawat inap pada hari ke-100 telah melampaui masa penalti 45 hari pasca reaktivasi.',
      'Salah: kewajiban pelunasan tunggakan dibatasi maksimal 24 bulan + bulan berjalan, sisa di atas 24 bulan tidak ditagihkan lagi.',
      'Salah: tidak ada aturan denda 50% obat poliklinik mata dalam JKN.',
    ],
  },
  // 11
  {
    topic: 'Aturan Naik Kelas Rawat Inap BPJS Kesehatan',
    v: 'Seorang pasien peserta BPJS Kesehatan Non-PBI hak rawat Kelas 2 dirawat inap di RSUD karena demam tifoid dan meminta pindah ke kamar Kelas VIP atas keinginannya sendiri. Tarif INA-CBG hak Kelas 2 pasien sebesar Rp3.000.000, tarif INA-CBG Kelas 1 sebesar Rp4.000.000, dan tarif riil RS Kelas VIP sebesar Rp9.000.000. Berapakah batas maksimal selisih biaya yang harus dibayar oleh pasien untuk naik dari Kelas 2 ke Kelas VIP sesuai aturan BPJS?',
    o: [
      'Membayar selisih penuh tarif RS VIP dikurangi INA-CBG Kelas 2 (Rp6.000.000)',
      'Membayar selisih tarif INA-CBG Kelas 1 terhadap Kelas 2 (Rp1.000.000) ditambah paling banyak 75% dari tarif INA-CBG Kelas 1 (Rp3.000.000) = maksimal Rp4.000.000',
      'Membayar 75% dari tarif INA-CBG Kelas 2 saja (Rp2.250.000)',
      'Gratis karena seluruh kenaikan kelas ditanggung BPJS selama kamar kelas 2 kosong',
      'Pasien Kelas 2 dilarang keras naik ke Kelas VIP dengan alasan apa pun',
    ],
    c: 1,
    e: 'Aturan Naik Kelas Rawat Inap (PMK 3/2023): (1) PBI Kelas 3 tidak boleh naik kelas; (2) Non-PBI Kelas 3 -> 2/1 atau Kelas 2 -> 1 membayar selisih tarif INA-CBG antarkelas; (3) Kelas 1 -> VIP membayar paling banyak 75% dari tarif INA-CBG Kelas 1; (4) Kelas 2 atau 3 -> VIP membayar selisih (INA-CBG Kelas 1 - INA-CBG kelas hak) + maksimal 75% tarif INA-CBG Kelas 1; (5) Di atas VIP (VVIP/Suite) membayar selisih penuh tarif RS - INA-CBG hak.',
    oe: [
      'Salah: rumus selisih tarif RS dikurangi tarif INA-CBG hak hanya berlaku untuk kenaikan kelas di atas VIP (misal VVIP/Suite), bukan VIP.',
      'Benar: naik dari Kelas 2 ke VIP dikenai selisih INA-CBG Kelas 1 dan 2 (Rp1.000.000) + maksimal 75% tarif INA-CBG Kelas 1 (Rp3.000.000) = maksimal Rp4.000.000.',
      'Salah: naik kelas 2 ke VIP tetap memperhitungkan selisih INA-CBG antara Kelas 1 dan Kelas 2 ditambah maks 75% tarif Kelas 1.',
      'Salah: bila pasien meminta sendiri kamar lebih tinggi, pasien membayar selisih sesuai aturan; jika kamar hak penuh, RS wajib menitipkan sementara tanpa tambahan biaya pasien.',
      'Salah: peserta Non-PBI (termasuk Kelas 2 atau 3 mandiri/PPU) diperbolehkan naik kelas ke VIP; hanya segmen PBI yang dilarang naik kelas.',
    ],
  },
  // 12
  {
    topic: 'Aturan Naik Kelas — Segmen PBI & Kenaikan Di Atas VIP (VVIP)',
    v: 'Manakah pasangan kondisi berikut yang sesuai dengan ketentuan naik kelas rawat inap pada program JKN?',
    o: [
      'Peserta PBI Kelas 3 bebas naik ke VIP asalkan mampu membayar selisih tunai dari keluarga',
      'Peserta PBI tidak diperbolehkan naik kelas rawat inap; sedangkan peserta Non-PBI Kelas 1 yang naik ke kamar VVIP/Suite (di atas VIP) membayar selisih antara tarif riil RS dengan tarif INA-CBG Kelas 1',
      'Peserta Non-PBI Kelas 1 yang naik ke VIP wajib membayar seluruh tagihan rumah sakit tanpa ditanggung BPJS sepeser pun',
      'Peserta Non-PBI Kelas 3 yang naik ke Kelas 2 membayar tambahan 75% tarif INA-CBG Kelas 1',
      'Penitipan pasien di kamar kelas lebih tinggi karena kamar hak penuh membuat pasien wajib bayar selisih 75%',
    ],
    c: 1,
    e: 'Sesuai aturan naik kelas JKN: peserta PBI maupun peserta yang didaftarkan Pemda tidak boleh naik kelas perawatan. Bagi Non-PBI yang naik kelas di atas VIP (VVIP/Suite), selisih yang dibayar adalah tarif riil RS dikurangi tarif INA-CBG kelas haknya. Sedangkan naik antar kelas 3->2/1 atau 2->1 cukup selisih INA-CBG.',
    oe: [
      'Salah: regulasi JKN secara tegas melarang segmen PBI melakukan naik kelas rawat inap.',
      'Benar: PBI dilarang naik kelas, sedangkan naik ke kelas di atas VIP (VVIP/Suite) oleh Non-PBI dikenai selisih tarif RS dikurangi INA-CBG kelas haknya.',
      'Salah: hak paket INA-CBG Kelas 1 tetap ditanggung BPJS, pasien Kelas 1 yang naik ke VIP hanya menambah maksimal 75% tarif INA-CBG Kelas 1.',
      'Salah: naik kelas 3 ke 2 hanya membayar selisih INA-CBG Kelas 2 dikurangi Kelas 3 tanpa tambahan 75%.',
      'Salah: apabila kamar hak penuh, rumah sakit wajib meminjamkan/menitipkan di kelas lebih tinggi sementara tanpa memungut selisih biaya apa pun dari pasien.',
    ],
  },
  // 13
  {
    topic: 'Kelas Rawat Inap Standar (KRIS) — Perpres 59/2024',
    v: 'Pemerintah memberlakukan kebijakan Kelas Rawat Inap Standar (KRIS) JKN melalui Perpres Nomor 59 Tahun 2024 yang mengatur standar fasilitas ruang perawatan inap rumah sakit (seperti luas per tempat tidur, jarak antartempat tidur, maksimal 4 bed per kamar, kamar mandi dalam, tirai, outlet oksigen). Unit pelayanan rawat inap rumah sakit manakah yang DIKECUALIKAN dari penerapan ruang KRIS tersebut?',
    o: [
      'Bangsal penyakit dalam dewasa dan bangsal bedah umum',
      'Bangsal anak reguler dan bangsal kebidanan kelas reguler',
      'Pelayanan rawat inap bayi/perinatologi, perawatan intensif (ICU/ICCU/NICU/PICU), pelayanan jiwa, dan ruang fasilitas khusus (seperti isolasi/tahanan)',
      'Seluruh RSUD tipe B dan tipe C di kabupaten',
      'Semua kamar rawat inap rumah sakit swasta di ibu kota provinsi',
    ],
    c: 2,
    e: 'KRIS (Perpres 59/2024, dengan target implementasi penuh 30 Juni 2025) menetapkan 12/10 kriteria standar ruang rawat inap reguler di seluruh RS kerja sama BPJS. Pengecualian ruang yang tidak wajib memenuhi KRIS reguler adalah ruang perinatologi/bayi, ruang perawatan intensif (ICU/NICU/PICU), ruang rawat jiwa, serta ruang fasilitas khusus (misalnya ruang isolasi penyakit menular ketat atau ruang tahanan).',
    oe: [
      'Salah: bangsal rawat inap reguler dewasa dan bedah justru menjadi sasaran utama standar KRIS.',
      'Salah: bangsal anak dan kebidanan reguler tetap menerapkan ketentuan KRIS.',
      'Benar: ruang perinatologi, ICU/intensif, jiwa, dan fasilitas khusus dikecualikan dari standar kamar KRIS reguler.',
      'Salah: RSUD maupun RS swasta kelas apa pun yang bekerja sama dengan BPJS wajib memenuhi standar KRIS pada bangsal reguler.',
      'Salah: RS swasta mitra JKN termasuk objek penerapan standar KRIS.',
    ],
  },
  // 14
  {
    topic: 'Alat Kesehatan yang Dijamin BPJS — Plafon & Masa Klaim',
    v: 'Pasien peserta BPJS Kesehatan Kelas 2 datang ke optik mitra dengan resep kacamata dari dokter spesialis mata menunjukkan kelainan refraksi OD S -0,75 D dan OS S -0,50 D. Pasien lain di RS berbeda mendapat resep alat bantu dengar akibat tuli sensorineural bilateral. Berapakah nilai plafon penggantian BPJS dan periode minimal pengulangan klaim untuk Kacamata (Kelas 2) serta Alat Bantu Dengar tersebut?',
    o: [
      'Kacamata Kelas 2 Rp200.000 (minimal S 0,50 D / C 0,25 D) setiap 2 tahun sekali; Alat bantu dengar Rp1.000.000 setiap 5 tahun sekali',
      'Kacamata Kelas 2 Rp300.000 setiap 1 tahun; Alat bantu dengar Rp2.500.000 setiap 2 tahun',
      'Kacamata tidak dijamin sama sekali; Alat bantu dengar Rp350.000 setiap 1 tahun',
      'Kacamata Kelas 2 Rp150.000 setiap 5 tahun; Alat bantu dengar Rp500.000 setiap 2 tahun',
      'Kacamata gratis penuh tanpa batas plafon berapa pun harga bingkainya',
    ],
    c: 0,
    e: 'Daftar plafon Alkes JKN (PMK 3/2023): (1) Kacamata (syarat min S 0,5 D / C 0,25 D, tiap 2 thn): Kls 3 Rp150rb, Kls 2 Rp200rb, Kls 1 Rp300rb; (2) Alat bantu dengar: Rp1.000.000 (5 thn); (3) Protesa alat gerak/ekstremitas: Rp2.500.000 (5 thn); (4) Protesa gigi: maks Rp1.000.000 full / Rp500.000 per rahang (2 thn); (5) Korset tulang belakang: Rp350.000 (2 thn); (6) Collar neck: Rp150.000 (2 thn); (7) Kruk: Rp350.000 (5 thn).',
    oe: [
      'Benar: plafon Kacamata Kelas 2 adalah Rp200.000 per 2 tahun (syarat min S 0,50 D atau C 0,25 D), dan Alat Bantu Dengar Rp1.000.000 per 5 tahun.',
      'Salah: Rp300.000 adalah plafon Kacamata Kelas 1 dan Rp2.500.000 adalah plafon Protesa Alat Gerak.',
      'Salah: kedua alat bantu kesehatan tersebut secara resmi dijamin dalam manfaat JKN sesuai plafon.',
      'Salah: Rp150.000 adalah plafon Kacamata Kelas 3 dan periode kacamata adalah 2 tahun, bukan 5 tahun.',
      'Salah: penggantian alat kesehatan BPJS memiliki plafon maksimal sesuai tarif kelas masing-masing.',
    ],
  },
  // 15
  {
    topic: 'Alat Kesehatan Dijamin JKN — Protesa Gigi, Korset & Protesa Ekstremitas',
    v: 'Pasien pria usia 58 tahun peserta JKN mengalami amputasi transtibial kanan akibat trauma kerja non-JKK sehingga membutuhkan kaki palsu (protesa ekstremitas). Pasien lain berusia 64 tahun membutuhkan gigi tiruan penuh kedua rahang atas dan bawah (protesa gigi). Plafon penjaminan maksimal dan frekuensi klaim masing-masing dari BPJS Kesehatan adalah?',
    o: [
      'Protesa ekstremitas Rp1.000.000 (2 tahun) dan Protesa gigi Rp2.500.000 (5 tahun)',
      'Protesa ekstremitas Rp2.500.000 (setiap 5 tahun sekali) dan Protesa gigi maksimal Rp1.000.000 untuk kedua rahang / Rp500.000 per rahang (setiap 2 tahun sekali)',
      'Protesa ekstremitas Rp5.000.000 (setiap 1 tahun) dan Protesa gigi Rp350.000 (5 tahun)',
      'Keduanya tidak dijamin karena dianggap tindakan estetika kosmetik',
      'Keduanya dijamin tanpa batas maksimal dan boleh diganti setiap 6 bulan',
    ],
    c: 1,
    e: 'Sesuai regulasi JKN, Protesa alat gerak (ekstremitas palsu) mendapat plafon maksimal Rp2.500.000 per 5 tahun, dan Protesa gigi mendapat plafon maksimal Rp1.000.000 untuk 2 rahang (atau Rp500.000 per satu rahang) setiap 2 tahun sekali.',
    oe: [
      'Salah: nominal plafon dan jangka waktu kedua jenis protesa tertukar terbalik.',
      'Benar: Protesa ekstremitas dijamin maksimal Rp2.500.000 setiap 5 tahun, dan Protesa gigi maksimal Rp1.000.000 penuh (Rp500.000 per rahang) setiap 2 tahun.',
      'Salah: Rp350.000 adalah plafon untuk Korset tulang belakang atau Kruk, bukan gigi tiruan.',
      'Salah: keduanya diakui sebagai rehabilitasi fungsi medis, bukan tindakan estetika murni seperti pemutihan gigi atau behel.',
      'Salah: seluruh alat kesehatan JKN memiliki batas nominal plafon dan masa kedaluwarsa 2 atau 5 tahun.',
    ],
  },
  // 16
  {
    topic: 'Pelayanan yang TIDAK Dijamin BPJS Kesehatan',
    v: 'Dari daftar pelayanan medis berikut ini, kelompok kasus manakah yang SECARA RESMI TIDAK DIJAMIN oleh BPJS Kesehatan menurut Perpres Jaminan Kesehatan?',
    o: [
      'Operasi katarak senilis, hemodialisis gagal ginjal kronis, dan persalinan normal di FKTP',
      'Perawatan ortodensi pemasangan kawat behel gigi untuk perapihan kosmetik, bayi tabung/pengobatan infertilitas, gangguan akibat sengaja menyakiti diri sendiri, serta pengobatan kecanduan alkohol/narkotika',
      'Kateterisasi jantung (PCI) pada pasien STEMI dan kemoterapi kanker payudara',
      'Pelayanan gawat darurat apendisitis perforasi di RS non-mitra BPJS',
      'Pemeriksaan IVA tes skrining kanker serviks dan pemasangan KB IUD di puskesmas',
    ],
    c: 1,
    e: 'Pelayanan yang TIDAK dijamin JKN antara lain: pelayanan tidak sesuai prosedur, pelayanan luar negeri, tujuan estetik, mengatasi infertilitas (bayi tabung), meratakan gigi (ortodensi), gangguan akibat ketergantungan obat/alkohol, sengaja menyakiti diri/hobi berbahaya, pengobatan komplementer/alternatif belum teruji HTA, uji coba/eksperimen, alat kontrasepsi/kosmetik/susu bayi, perbekalan kes RT, kecelakaan lalu lintas/kerja tanggungan program lain, bencana masa tanggap darurat, bakti sosial.',
    oe: [
      'Salah: katarak, hemodialisis rutin, dan persalinan normal sesuai indikasi medis dijamin penuh JKN.',
      'Benar: ortodensi (meratakan gigi), terapi infertilitas, menyakiti diri sendiri, dan ketergantungan alkohol/napza termasuk daftar layanan yang tidak dijamin JKN.',
      'Salah: PCI jantung koroner dan kemoterapi kanker merupakan layanan rujukan berbiaya besar yang ditanggung penuh BPJS.',
      'Salah: kondisi gawat darurat medis tetap wajib ditangani dan diklaimkan BPJS meski terjadi di RS non-jejaring.',
      'Salah: skrining IVA dan pemasangan KB IUD termasuk layanan preventif FKTP yang dijamin BPJS.',
    ],
  },
  // 17
  {
    topic: 'Gawat Darurat di RS Non-Mitra BPJS & Larangan Uang Muka',
    v: 'Seorang peserta aktif BPJS Kesehatan mengalami serangan nyeri dada hebat akibat STEMI anterior saat bepergian di kota kecil dan langsung dibawa ke IGD rumah sakit swasta terdekat yang BELUM bekerja sama dengan BPJS Kesehatan. Petugas administrasi IGD meminta keluarga menyerahkan uang muka Rp5.000.000 terlebih dahulu sebelum pasien boleh mendapat terapi trombolitik atau masuk ruang resusitasi. Bagaimanakah aturan hukum kesehatan dan JKN yang berlaku pada situasi ini?',
    o: [
      'RS non-mitra berhak penuh menolak pasien BPJS atau wajib meminta deposit Rp5 juta dahulu',
      'Dalam kondisi gawat darurat, seluruh faskes (baik mitra maupun non-mitra BPJS) DILARANG menolak pasien serta DILARANG meminta uang muka; biaya penanganan emergensi tersebut nantinya ditagihkan RS ke BPJS sesuai tarif INA-CBG sampai pasien stabil lalu dirujuk ke RS mitra jika lanjut rawat',
      'Pasien wajib mencari surat rujukan berjenjang dari puskesmas asal di kota lain sebelum masuk IGD',
      'Keluarga harus membayar lunas 100% seluruh tindakan emergensi tanpa bisa diklaimkan RS ke BPJS',
      'Dokter IGD hanya boleh memeriksa tekanan darah lalu memulangkan pasien',
    ],
    c: 1,
    e: 'Sesuai UU Kesehatan dan Perpres JKN: dalam keadaan GAWAT DARURAT, faskes mana pun (termasuk RS non-mitra BPJS) WAJIB memberikan pertolongan penyelamatan nyawa, dilarang menolak pasien dan dilarang meminta uang muka terlebih dahulu. Pelayanan emergensi di faskes non-mitra tetap dibayar oleh BPJS Kesehatan (tarif INA-CBG kelas 3 / sesuai ketentuan) dan setelah stabil pasien dirujuk ke faskes mitra BPJS.',
    oe: [
      'Salah: menolak pasien gawat darurat atau meminta uang muka melanggar UU Kesehatan dan dapat dikenai sanksi pidana maupun pencabutan izin.',
      'Benar: seluruh faskes wajib menolong kondisi gawat darurat tanpa uang muka; RS non-mitra tetap dapat menagih biaya penanganan emergensi ke BPJS dan merujuk pasca stabil.',
      'Salah: sistem rujukan berjenjang dikecualikan pada kasus kegawatdaruratan medis.',
      'Salah: RS non-mitra yang menangani kasus gawat darurat peserta aktif dapat mengajukan klaim penggantian ke BPJS Kesehatan.',
      'Salah: memulangkan pasien STEMI tanpa penanganan darurat merupakan pelanggaran berat keselamatan dan hukum.',
    ],
  },
  // 18
  {
    topic: 'Kecurangan (Fraud) JKN (PMK 16/2019) — Upcoding Diagnosis',
    v: 'Tim verifikator dan pencegahan kecurangan menemukan pola mencurigakan pada klaim sebuah rumah sakit: pasien dengan diagnosis klinis bronkitis akut ringan tanpa komplikasi gagal napas yang hanya dirawat 2 hari berulang kali dikodekan dalam sistem INA-CBG sebagai "Pneumonia Berat dengan Sepsis dan Komplikasi Sistemik" sehingga nilai klaim naik tiga kali lipat. Jenis kecurangan (fraud) JKN manakah yang dilakukan?',
    o: [
      'Phantom billing',
      'Upcoding diagnosis / prosedur',
      'Unbundling / Fragmentation',
      'Self-referral',
      'Repeat billing',
    ],
    c: 1,
    e: 'Bentuk Fraud JKN (PMK 16/2019): (1) Upcoding (mengubah kode diagnosis/prosedur menjadi kode lebih berat/kompleks untuk mendapat tarif INA-CBG lebih tinggi); (2) Phantom billing (menagih pasien/tindakan fiktif yang tidak pernah ada); (3) Mark-up (menggelembungkan tarif obat/alkes); (4) Unbundling (memecah paket menjadi klaim terpisah); (5) Readmission (memulangkan lalu merawat ulang pasien demi klaim baru); (6) Self-referral.',
    oe: [
      'Salah: Phantom billing adalah penagihan layanan fiktif bagi pasien atau tindakan yang sama sekali tidak pernah diberikan.',
      'Benar: Upcoding menaikkan kode diagnosis atau prosedur dari kondisi klinis ringan menjadi berat agar tarif paket INA-CBG melonjak.',
      'Salah: Unbundling memecah tindakan yang seharusnya satu paket menjadi klaim terpisah.',
      'Salah: Self-referral adalah merujuk pasien dari faskes pemerintah ke klinik/praktik pribadi milik dokter itu sendiri demi keuntungan pribadi.',
      'Salah: Repeat billing menagihkan klaim yang sama lebih dari satu kali.',
    ],
  },
  // 19
  {
    topic: 'Fraud JKN — Phantom Billing vs Readmission vs Unbundling',
    v: 'Dalam audit investigasi JKN, ditemukan sebuah klinik menagihkan 40 klaim kunjungan ANC dan USG fiktif menggunakan NIK peserta yang sebenarnya tidak pernah datang ke klinik pada bulan tersebut. Di RS lain, ditemukan praktik sengaja memulangkan pasien gagal jantung sebelum sembuh sempurna pada hari ke-3 lalu menyuruhnya mendaftar lewat IGD esok harinya agar terhitung sebagai dua episode klaim INA-CBG terpisah. Kedua kecurangan tersebut berturut-turut adalah?',
    o: [
      'Upcoding dan Mark-up',
      'Phantom billing dan Readmission (Rawat inap berulang tidak sesuai indikasi)',
      'Cloning dan Self-referral',
      'Time shifting dan Kickback',
      'No-show billing dan Ghost capping',
    ],
    c: 1,
    e: 'Menagihkan layanan terhadap pasien atau tindakan yang tidak pernah ada disebut Phantom billing. Memulangkan paksa sebelum sembuh lalu memasukkan pasien kembali pada hari berikutnya untuk mencetak klaim episode INA-CBG baru adalah Readmission (Readmisi terencana tidak sesuai indikasi).',
    oe: [
      'Salah: Upcoding menaikkan derajat kode penyakit pasien yang nyata dirawat, sedangkan Mark-up menaikkan harga satuan obat/alkes.',
      'Benar: penagihan klaim kunjungan fiktif tanpa pelayanan nyata adalah Phantom billing, sedangkan pemulangan lalu masuk ulang demi dua klaim adalah Readmission.',
      'Salah: Cloning adalah menyalin catatan rekam medis pasien satu ke pasien lain dan Self-referral adalah rujukan ke praktik pribadi.',
      'Salah: Kickback merupakan pemberian suap/komisi ilegal antar-pihak.',
      'Salah: istilah Ghost capping bukan terminologi resmi kecurangan pada PMK 16/2019.',
    ],
  },
  // 20
  {
    topic: 'Kelembagaan Pencegahan Fraud JKN — Tim Pencegahan Kecurangan & WBS',
    v: 'Berdasarkan Permenkes No. 16 Tahun 2019 tentang Pencegahan dan Penanganan Kecurangan (Fraud) dalam JKN, instansi manakah yang wajib tergabung dalam Tim Pencegahan Kecurangan JKN di tingkat Kabupaten/Kota sekaligus mekanisme pelaporan whistleblower terpadu?',
    o: [
      'Hanya tim internal apoteker rumah sakit tanpa pengawas eksternal',
      'Dinas Kesehatan Kabupaten/Kota, BPJS Kesehatan, Asosiasi Fasilitas Kesehatan, Organisasi Profesi, dan unsur terkait; serta sistem pelaporan terintegrasi WBS bersama KPK/Inspektorat',
      'Kepolisian lalu lintas dan Jasa Raharja saja',
      'Kader Posyandu dan ketua RT setempat',
      'Asuransi swasta komersial saja',
    ],
    c: 1,
    e: 'PMK 16/2019 mengamanatkan Tim Pencegahan Kecurangan JKN yang terdiri atas Dinkes Kab/Kota, BPJS Kesehatan, Asosiasi Faskes (PERSI/ARSADA/ASKLIN), Organisasi Profesi (IDI/PDGI/IBI/PPNI), dan unsur terkait lainnya. Pelaporan rahasia pelanggaran terintegrasi dengan Whistleblowing System (WBS) BPJS-KPK dengan sanksi administratif hingga pidana.',
    oe: [
      'Salah: pencegahan fraud melibatkan struktur eksternal lintas unsur, tidak hanya apoteker internal RS.',
      'Benar: Tim Pencegahan Fraud melibatkan Dinkes, BPJS, asosiasi faskes, organisasi profesi, dan unsur terkait didukung WBS bersama KPK.',
      'Salah: Jasa Raharja dan Polisi Lalu Lintas khusus menangani kecelakaan lalu lintas jalan.',
      'Salah: kader posyandu tidak memiliki kewenangan audit medis maupun hukum klaim JKN.',
      'Salah: asuransi komersial berada di luar mekanisme tata kelola JKN nasional.',
    ],
  },
  // 21
  {
    topic: 'Koordinasi Asuransi Kecelakaan — Jasa Raharja (Santunan & Cakupan)',
    v: 'Sebuah bus angkutan umum antar-kota bertabrakan beruntun dengan truk di jalan raya sehingga seorang penumpang bus mengalami patah tulang paha terbuka dan dirawat intensif di RSUD, sedangkan seorang penumpang lain meninggal dunia di tempat kejadian. Berapakah batas maksimal santunan biaya perawatan dan santunan kematian dari PT Jasa Raharja (Persero) sebagai penjamin pertama?',
    o: [
      'Biaya perawatan maksimal Rp5.000.000 dan santunan kematian Rp10.000.000',
      'Biaya perawatan maksimal Rp20.000.000 dan santunan kematian atau cacat tetap permanen maksimal Rp50.000.000',
      'Tidak ditanggung Jasa Raharja karena bukan kecelakaan di dalam pabrik',
      'Biaya perawatan maksimal Rp100.000.000 dan santunan kematian Rp2.000.000',
      'Langsung ditanggung BPJS Ketenagakerjaan tanpa keterlibatan Jasa Raharja',
    ],
    c: 1,
    e: 'Sesuai PMK 15 & 16 Tahun 2017 tentang Besar Santunan Jasa Raharja: (1) Meninggal dunia: Rp50.000.000; (2) Cacat tetap (maksimal): Rp50.000.000; (3) Biaya perawatan/luka-luka: maksimal Rp20.000.000; (4) Biaya penguburan (bila tak ada ahli waris): Rp4.000.000; (5) P3K maksimal Rp1.000.000 + Ambulans Rp500.000. Bila biaya perawatan melebihi Rp20 juta, kelebihannya dilanjutkan oleh BPJS Kesehatan/BPJS TK sesuai kepesertaan.',
    oe: [
      'Salah: batas santunan Jasa Raharja sejak 2017 adalah Rp20 juta perawatan dan Rp50 juta meninggal/cacat tetap.',
      'Benar: Jasa Raharja menjamin biaya perawatan maksimal Rp20.000.000 dan santunan meninggal/cacat tetap maksimal Rp50.000.000.',
      'Salah: kecelakaan penumpang angkutan umum dan tabrakan beruntun >= 2 kendaraan justru cakupan utama Jasa Raharja.',
      'Salah: plafon perawatan Jasa Raharja maksimal Rp20 juta (bukan 100 juta), dan santunan kematian Rp50 juta.',
      'Salah: dalam koordinasi manfaat KLL di jalan raya, Jasa Raharja menjadi penjamin pertama sebelum BPJS TK/BPJS Kesehatan.',
    ],
  },
  // 22
  {
    topic: 'Pengecualian Jasa Raharja vs Penjaminan Kecelakaan Tunggal oleh BPJS Kesehatan',
    v: 'Seorang mahasiswa berusia 21 tahun peserta aktif BPJS Kesehatan Kelas 2 mengendarai sepeda motor pribadi sepulang kuliah di malam hari, tergelincir sendiri akibat jalan berlubang (kecelakaan tunggal tanpa melibatkan kendaraan lain dan tidak dalam kondisi mabuk maupun balapan liar), lalu mengalami fraktur klavikula yang membutuhkan operasi ORIF di RSUD. Siapakah penjamin utama pembiayaan operasinya dan apa dokumen wajib yang harus dilengkapi?',
    o: [
      'Ditanggung penuh oleh Jasa Raharja tanpa perlu surat polisi',
      'Ditanggung oleh BPJS Kesehatan karena kecelakaan tunggal bukan merupakan ruang lingkup Jasa Raharja, dengan syarat wajib melampirkan Surat Laporan Kepolisian dan surat keterangan tidak dijamin Jasa Raharja',
      'Ditanggung oleh BPJS Ketenagakerjaan karena mahasiswa termasuk pekerja formal',
      'Tidak ditanggung oleh asuransi mana pun sehingga harus membayar 100% tunai',
      'Ditanggung pemerintah sebagai bencana alam nasional',
    ],
    c: 1,
    e: 'Jasa Raharja hanya menanggung korban angkutan umum, pejalan kaki tertabrak kendaraan, tabrakan >= 2 kendaraan, dan tabrak lari; Jasa Raharja TIDAK menanggung kecelakaan lalu lintas tunggal, balapan liar, menerobos palang rel kereta api, mabuk/narkoba, atau bunuh diri. Kecelakaan tunggal (selain ulah melanggar hukum/hobi berbahaya) dijamin oleh BPJS Kesehatan dengan syarat melampirkan Laporan Polisi (LP) dan Surat Keterangan penolakan/tidak dijamin dari Jasa Raharja.',
    oe: [
      'Salah: Jasa Raharja mengecualikan kecelakaan lalu lintas tunggal kendaraan pribadi dari skema santunannya.',
      'Benar: kecelakaan lalu lintas tunggal non-pekerja ditanggung oleh BPJS Kesehatan asalkan dilengkapi Laporan Kepolisian dan surat keterangan dari Jasa Raharja.',
      'Salah: mahasiswa bukan peserta PPU BPJS Ketenagakerjaan (kecuali peserta magang/BPU terdaftar aktif) dan kejadian bukan kecelakaan kerja.',
      'Salah: BPJS Kesehatan menjamin kecelakaan tunggal peserta aktif yang melengkapi persyaratan administrasi kepolisian dan surat penolakan JR.',
      'Salah: kecelakaan lalu lintas tunggal bukan status bencana nasional.',
    ],
  },
  // 23
  {
    topic: 'Jasa Raharja — Kejadian yang Dikecualikan Mutlak',
    v: 'Manakah skenario kecelakaan lalu lintas berikut ini yang TETAP TIDAK AKAN DITANGGUNG oleh PT Jasa Raharja karena melanggar syarat mutlak pengecualian polis?',
    o: [
      'Pejalan kaki yang tertabrak lari oleh mobil tak dikenal saat menyeberang zebra cross',
      'Penumpang bus antarprovinsi yang terguling di jalan tol akibat ban pecah',
      'Pengendara sepeda motor yang menerobos palang pintu perlintasan kereta api yang sudah berbunyi hingga tertabrak kereta api, atau kecelakaan saat lomba balap liar',
      'Dua pengendara motor yang bertabrakan dari arah berlawanan di persimpangan jalan',
      'Penumpang kapal feri penyeberangan resmi yang mengalami luka bakar akibat kebakaran mesin kapal',
    ],
    c: 2,
    e: 'Kondisi yang TIDAK ditanggung Jasa Raharja: kecelakaan lalu lintas tunggal kendaraan pribadi, korban penyebab utama dalam kendaraan penyebab tabrakan pada skema tertentu sesuai kategori, kecelakaan akibat menerobos palang pintu kereta api, perlombaan kecepatan/balapan, mabuk/narkoba, percobaan bunuh diri, bencana alam, serta peperangan.',
    oe: [
      'Salah: korban tabrak lari termasuk pejalan kaki wajib mendapat santunan Jasa Raharja.',
      'Salah: penumpang sah angkutan umum resmi yang kecelakaan ditanggung penuh oleh Jasa Raharja (iuran wajib penumpang).',
      'Benar: menerobos palang pintu perlintasan kereta api dan lomba balap liar termasuk pengecualian mutlak yang menggugurkan hak santunan Jasa Raharja.',
      'Salah: tabrakan yang melibatkan >= 2 kendaraan bermotor ditanggung Jasa Raharja.',
      'Salah: penumpang angkutan laut resmi yang membayar tarif tiket mencakup iuran wajib Jasa Raharja tetap ditanggung.',
    ],
  },
  // 24
  {
    topic: 'BPJS Ketenagakerjaan — JKK vs JKM vs JP (Masa Iur 15 Tahun)',
    v: 'Seorang pekerja pabrik peserta aktif BPJS Ketenagakerjaan mengalami kecelakaan sepeda motor saat sedang menempuh perjalanan rutin berangkat dari rumah menuju pabrik melalui rute jalan biasanya hingga kakinya harus diamputasi. Di sisi lain, seorang rekannya meninggal dunia mendadak di rumah akibat serangan jantung saat hari libur di luar jam kerja (usia kepesertaan 4 tahun). Program BPJS Ketenagakerjaan apakah yang membiayai perawatan amputasi pekerja pertama dan santunan kematian ahli waris pekerja kedua?',
    o: [
      'Keduanya masuk Jaminan Hari Tua (JHT)',
      'Jaminan Kecelakaan Kerja (JKK) untuk pekerja pertama, dan Jaminan Kematian (JKM) untuk pekerja kedua',
      'BPJS Kesehatan untuk pekerja pertama dan Jasa Raharja untuk pekerja kedua',
      'Jaminan Pensiun (JP) untuk keduanya karena sudah bekerja > 3 tahun',
      'Jaminan Kehilangan Pekerjaan (JKP) untuk keduanya',
    ],
    c: 1,
    e: 'Program BPJS Ketenagakerjaan: (1) JKK (menjamin biaya pengobatan medis unlimited sesuai kebutuhan medis, santunan sementara tak mampu bekerja/STMB, dan cacat atas kecelakaan di tempat kerja, akibat PAK, maupun kecelakaan perjalanan berangkat/pulang kerja rute wajar); (2) JKM (santunan tunai kepada ahli waris bagi peserta meninggal dunia bukan akibat kecelakaan kerja); (3) JHT (tabungan hari tua, cair usia 56 thn/PHK/resign/cacat/mati); (4) JP (pensiun bulanan jika minimal masa iur >= 15 tahun / 180 bulan).',
    oe: [
      'Salah: JHT adalah tabungan hari tua yang dicairkan saat pensiun/berhenti bekerja/meninggal, bukan asuransi biaya perawatan kecelakaan.',
      'Benar: kecelakaan lalu lintas rute wajar pergi/pulang kerja dijamin JKK, sedangkan kematian bukan akibat kerja di hari libur dijamin santunan JKM.',
      'Salah: kecelakaan berangkat kerja termasuk lingkup JKK BPJS TK, dan serangan jantung di rumah bukan kecelakaan lalu lintas Jasa Raharja.',
      'Salah: Jaminan Pensiun (JP) bulanan mensyaratkan masa iur minimal 15 tahun (180 bulan), bukan 3–4 tahun.',
      'Salah: JKP khusus memberi manfaat uang tunai/pelatihan bagi pekerja yang terkena PHK.',
    ],
  },
  // 25
  {
    topic: 'BPJS Ketenagakerjaan — Syarat Jaminan Pensiun (JP) vs Pencairan JHT',
    v: 'Karyawan berusia 58 tahun memasuki usia pensiun setelah bekerja dan menjadi peserta BPJS Ketenagakerjaan selama tepat 10 tahun (120 bulan iuran). Ia bermaksud mencairkan manfaat Jaminan Hari Tua (JHT) serta menanyakan apakah ia berhak menerima uang pensiun bulanan seumur hidup dari program Jaminan Pensiun (JP). Bagaimanakah ketentuan haknya?',
    o: [
      'Berhak atas JHT sekaligus uang pensiun bulanan JP seumur hidup',
      'Berhak mencairkan seluruh saldo JHT (sekaligus), namun untuk JP karena masa iur masih < 15 tahun (180 bulan), manfaat JP diberikan berupa pengembalian akumulasi iuran plus hasil pengembangannya secara sekaligus (lump sum), bukan bulanan seumur hidup',
      'Hangus keduanya karena masa kerja kurang dari 25 tahun',
      'Hanya boleh mengambil JP bulanan sedangkan JHT ditahan sampai usia 70 tahun',
      'Harus menunggu di-PHK terlebih dahulu baru bisa mencairkan JHT di usia 58 tahun',
    ],
    c: 1,
    e: 'Dalam BPJS Ketenagakerjaan: JHT dapat dicairkan penuh saat usia 56 tahun, pensiun, cacat total tetap, meninggal, atau berhenti kerja (resign/PHK). Sementara hak manfaat pensiun berkala (bulanan seumur hidup) pada Jaminan Pensiun (JP) mensyaratkan masa iuran minimal 15 tahun (180 bulan); bila < 15 tahun saat mencapai usia pensiun, peserta menerima seluruh akumulasi iuran JP ditambah hasil pengembangannya secara sekaligus (lump sum).',
    oe: [
      'Salah: uang pensiun bulanan seumur hidup pada JP mensyaratkan masa iur minimal 15 tahun (180 bulan).',
      'Benar: JHT cair penuh sesuai usia pensiun, sedangkan JP yang iurannya < 180 bulan dibayarkan secara sekaligus (lump sum) bukan bulanan.',
      'Salah: iuran peserta di BPJS TK tidak pernah hangus meski di bawah 15 tahun.',
      'Salah: usia pencairan JHT minimal 56 tahun tanpa perlu ditahan hingga 70 tahun.',
      'Salah: pekerja yang sudah mencapai usia 56 tahun atau pensiun normal berhak mencairkan JHT tanpa syarat PHK.',
    ],
  },
  // 26
  {
    topic: 'Ekonomi Kesehatan — Cost-Effectiveness Analysis (CEA) vs CUA (QALY)',
    v: 'Dinas Kesehatan membandingkan dua strategi pengendalian hipertensi di puskesmas: Strategi A (obat generik plus edukasi kader) membutuhkan biaya Rp120.000.000 per tahun dan berhasil mencegah 40 kasus stroke; Strategi B (obat paten tanpa kader) menelan biaya Rp200.000.000 per tahun dan mencegah 50 kasus stroke. Jika peneliti selanjutnya ingin menilai intervensi dengan menggabungkan lama harapan hidup dan kualitas hidup (QALY), pasangan jenis analisis ekonomi kesehatan yang digunakan berturut-turut adalah?',
    o: [
      'Cost-Minimization Analysis (CMA) dan Cost-Benefit Analysis (CBA)',
      'Cost-Effectiveness Analysis (CEA) — luaran alami kasus stroke dicegah; dan Cost-Utility Analysis (CUA) — luaran QALY/DALY',
      'Cost-Benefit Analysis (CBA) dan Cost-of-Illness (COI)',
      'Cost-Utility Analysis (CUA) dan Cost-Minimization Analysis (CMA)',
      'Net Present Value dan Break-Even Point',
    ],
    c: 1,
    e: 'Empat analisis farmakoekonomi utama: (1) CMA (efek/efektivitas klinis kedua terapi SAMA PERSIS -> cari biaya termurah); (2) CEA (luaran diukur dalam unit klinis alami/natural units seperti kasus dicegah, mmHg turun, atau tahun hidup diselamatkan); (3) CUA (luaran gabungan kuantitas + kualitas hidup berupa QALY atau DALY); (4) CBA (biaya dan manfaat sama-sama dikonversi ke nilai UANG/Rupiah, misal Benefit-Cost Ratio).',
    oe: [
      'Salah: CMA hanya dipakai bila efektivitas kedua intervensi terbukti identik 100%, sedangkan CBA mengukur luaran dalam satuan mata uang.',
      'Benar: mengukur biaya per kasus stroke yang dicegah adalah CEA (unit klinis alami), sedangkan memakai satuan QALY adalah CUA.',
      'Salah: CBA mengonversi manfaat kesehatan ke dalam satuan moneter (Rupiah/Dolar).',
      'Salah: posisinya terbalik; QALY adalah ciri khas CUA, bukan CMA.',
      'Salah: istilah akuntansi bisnis tersebut bukan klasifikasi baku evaluasi luaran klinis QALY.',
    ],
  },
  // 27
  {
    topic: 'Ekonomi Kesehatan — Cost-Minimization Analysis (CMA) & CBA',
    v: 'Rumah sakit hendak memilih antara obat generik bermerek X (Rp15.000/tablet) dan obat paten Y (Rp85.000/tablet) yang mengandung zat aktif, dosis, bioavailabilitas, serta efektivitas klinis dan profil efek samping yang terbukti identik secara statistik pada uji klinis acak. Metode analisis ekonomi kesehatan yang paling efisien dan tepat digunakan oleh Komite Farmasi dan Terapi adalah?',
    o: [
      'Cost-Minimization Analysis (CMA)',
      'Cost-Utility Analysis (CUA)',
      'Cost-Benefit Analysis (CBA)',
      'Cost-Effectiveness Analysis (CEA) dengan ICER',
      'Risk-Benefit Ratio Non-Finansial',
    ],
    c: 0,
    e: 'Ketika dua intervensi memiliki efektivitas klinis dan keamanan yang sama (setara/ekuivalen), Cost-Minimization Analysis (CMA) digunakan untuk langsung memilih alternatif dengan total biaya paling rendah.',
    oe: [
      'Benar: CMA adalah analisis paling tepat saat luaran klinis dua obat terbukti ekuivalen sehingga pilihan jatuh pada biaya termurah.',
      'Salah: CUA digunakan bila ada perbedaan kualitas dan lamanya hidup (QALY).',
      'Salah: CBA mengonversi keuntungan kesehatan menjadi nilai finansial uang.',
      'Salah: CEA membandingkan terapi dengan perbedaan besaran efektivitas klinis menggunakan rasio ICER.',
      'Salah: tidak mengukur penghematan biaya antar dua terapi berefektivitas identik.',
    ],
  },
  // 28
  {
    topic: 'Perhitungan ACER dan ICER pada CEA',
    v: 'Dari data uji farmakoekonomi terapi kanker: Obat Standar berbiaya Rp50.000.000 menghasilkan rata-rata harapan hidup 2,0 QALY, sedangkan Obat Baru berbiaya Rp110.000.000 menghasilkan 3,5 QALY. Berapakah nilai Incremental Cost-Effectiveness Ratio (ICER) Obat Baru terhadap Obat Standar per tambahan 1 QALY?',
    o: [
      'Rp25.000.000 per QALY',
      'Rp40.000.000 per QALY',
      'Rp60.000.000 per QALY',
      'Rp31.428.000 per QALY',
      'Rp110.000.000 per QALY',
    ],
    c: 1,
    e: 'Rumus ICER = (Biaya Baru - Biaya Lama) / (Efektivitas Baru - Efektivitas Lama) = (110.000.000 - 50.000.000) / (3,5 - 2,0) = Rp60.000.000 / 1,5 QALY = Rp40.000.000 per tambahan 1 QALY.',
    oe: [
      'Salah: Rp25.000.000 adalah ACER dari Obat Standar (Rp50 juta / 2,0 QALY), bukan nilai inkremental ICER.',
      'Benar: selisih biaya (Rp60.000.000) dibagi selisih efektivitas (1,5 QALY) menghasilkan ICER sebesar Rp40.000.000 per QALY.',
      'Salah: Rp60.000.000 barulah selisih total biaya sebelum dibagi tambahan 1,5 QALY.',
      'Salah: Rp31.428.000 merupakan ACER Obat Baru (Rp110 juta / 3,5), bukan ICER.',
      'Salah: Rp110.000.000 adalah total biaya kotor Obat Baru.',
    ],
  },
  // 29
  {
    topic: 'Ekonomi Asuransi — Moral Hazard & Adverse Selection',
    v: 'Setelah terdaftar sebagai peserta aktif asuransi kesehatan komersial dengan cakupan penuh tanpa urun biaya (co-payment), seorang pasien menjadi jauh lebih sering meminta pemeriksaan laboratorium lengkap dan obat bermerek setiap kali hanya mengalami flu ringan, sementara perusahaan asuransi juga mendapati mayoritas pendaftar baru asuransi mandiri adalah individu yang memang sudah tahu dirinya mengidap penyakit kronis berat. Kedua fenomena perilaku pasar asuransi ini berturut-turut disebut?',
    o: [
      'Adverse selection dan Moral hazard',
      'Moral hazard (permintaan berlebihan karena merasa gratis ditanggung asuransi) dan Adverse selection (kecenderungan orang berisiko sakit tinggi paling aktif mendaftar asuransi)',
      'Risk pooling dan Catastrophic spending',
      'Upcoding dan Phantom billing',
      'Portabilitas dan Subsidi silang',
    ],
    c: 1,
    e: 'Moral hazard terjadi setelah peserta berasuransi: merasa biaya ditanggung penuh pihak ketiga sehingga mengabaikan pencegahan atau memanfaatkan layanan secara berlebihan (overutilization). Adverse selection terjadi sebelum kontrak asuransi: asimetri informasi menyebabkan individu berisiko tinggi paling bersemangat ikut asuransi sementara yang sehat enggan (diatasi oleh JKN lewat asas kepesertaan wajib seluruh penduduk).',
    oe: [
      'Salah: posisi definisi kedua fenomena pada opsi ini tertukar terbalik.',
      'Benar: pemanfaatan layanan berlebih karena merasa sudah ditanggung asuransi adalah Moral hazard, sedangkan dominannya pendaftar berisiko tinggi akibat asimetri informasi adalah Adverse selection.',
      'Salah: Risk pooling adalah penghimpunan premi bersama dan Catastrophic spending adalah pengeluaran kesehatan rumah tangga yang memiskinkan.',
      'Salah: Upcoding dan Phantom billing adalah fraud yang dilakukan penyedia layanan (faskes), bukan fenomena perilaku pendaftar/pasien asuransi.',
      'Salah: Portabilitas dan subsidi silang merupakan prinsip positif penyelenggaraan JKN.',
    ],
  },
  // 30
  {
    topic: 'Catastrophic Health Expenditure & Out-of-Pocket (OOP)',
    v: 'Seorang kepala keluarga berpenghasilan pas-pasan yang belum memiliki JKN harus menjual sawah satu-satunya dan berutang untuk membayar biaya operasi jantung istrinya senilai 65% dari total pengeluaran non-pangan rumah tangga tahun itu hingga keluarganya jatuh di bawah garis kemiskinan. Dampak pembiayaan kesehatan ini dikenal sebagai?',
    o: [
      'Kapitasi prospektif',
      'Catastrophic health expenditure akibat tingginya belanja Out-of-Pocket (OOP)',
      'Universal Health Coverage optimal',
      'Risk sharing sempurna',
      'Cost-Minimization sukses',
    ],
    c: 1,
    e: 'Pengeluaran kesehatan katastropik (Catastrophic health expenditure) terjadi bila pembayaran tunai langsung dari kantong sendiri (Out-of-Pocket/OOP) melampaui proporsi kritis anggaran rumah tangga (umumnya >= 40% kapasitas pengeluaran non-makanan atau >= 10% total pengeluaran) sehingga mendorong kemiskinan. Tujuan utama UHC/JKN adalah melindungi penduduk dari risiko ini.',
    oe: [
      'Salah: kapitasi prospektif adalah skema pembayaran asuransi sosial kepada FKTP.',
      'Benar: pembayaran tunai langsung OOP yang menghabiskan 65% pengeluaran non-pangan hingga memiskinkan keluarga adalah Catastrophic health expenditure.',
      'Salah: tercapainya UHC justru mencegah terjadinya pengeluaran katastropik penduduk.',
      'Salah: Risk sharing membagi risiko melalui asuransi/pooling, bukan ditanggung sendiri.',
      'Salah: Cost-Minimization adalah analisis perbandingan obat ekuivalen di RS.',
    ],
  },
  // 31
  {
    topic: 'Fraud JKN — Mark-Up Biaya vs Unbundling vs Self-Referral',
    v: 'Sebuah RS swasta mitra BPJS membebankan biaya penagihan ekstra di atas tarif resmi paket INA-CBG kepada pasien peserta JKN yang sebenarnya tidak meminta naik kelas dengan alasan "selisih biaya obat paten dan jasa dokter bedah di luar standar", padahal seluruh indikasi klinis pasien tersebut sudah tercakup dalam paket JKN. Tindakan memungut biaya tambahan ilegal (iur biaya tidak sah) atau menagih melebihi tarif yang seharusnya ini termasuk?',
    o: [
      'Pelayanan sukarela yang diizinkan aturan JKN',
      'Kecurangan (Fraud) JKN berupa penarikan biaya tambahan tidak sah/mark-up di luar ketentuan resmi',
      'Skema Non-Kapitasi Puskesmas yang legal',
      'Denda pelayanan rawat inap 45 hari',
      'Subsidi silang gotong royong',
    ],
    c: 1,
    e: 'Dalam PMK 16/2019, faskes DILARANG menarik iur biaya tambahan dari peserta untuk layanan sesuai kelas hak dan indikasi medis yang sudah ditanggung paket INA-CBG (kecuali naik kelas resmi sesuai aturan, alkes di atas plafon, atau layanan tidak dijamin). Penarikan selisih harga atau penggelembungan tagihan (mark-up) termasuk fraud JKN.',
    oe: [
      'Salah: faskes mitra BPJS dilarang memungut biaya tambahan di luar ketentuan resmi pada peserta yang dirawat sesuai hak kelasnya.',
      'Benar: menarik iur biaya tambahan ilegal di luar ketentuan kelas atau menggelembungkan biaya klaim melampaui tarif resmi merupakan bentuk fraud JKN.',
      'Salah: Non-Kapitasi berlaku di FKTP untuk layanan resmi tertentu, bukan pungutan tambahan ke pasien RS.',
      'Salah: denda 45 hari hanya berlaku bila pasien baru melunasi tunggakan dan dirawat inap <= 45 hari, bukan alasan penarikan jasa bedah/obat paten.',
      'Salah: subsidi silang bukan memungut biaya ganda dari pasien yang sedang sakit.',
    ],
  },
  // 32
  {
    topic: 'Pencairan JHT BPJS Ketenagakerjaan (Permenaker 4/2022 / Aturan Aktif)',
    v: 'Seorang pekerja berusia 34 tahun mengundurkan diri (resign) dari perusahaan dan ingin mencairkan saldo Jaminan Hari Tua (JHT) miliknya dari BPJS Ketenagakerjaan. Kapankah klaim JHT miliknya dapat dicairkan?',
    o: [
      'Harus menunggu wajib berusia genap 56 tahun tanpa pengecualian apa pun',
      'Dapat dicairkan setelah melewati masa tunggu 1 bulan terhitung sejak tanggal berhenti kerja / terbitnya surat keterangan pengunduran diri atau PHK',
      'Langsung hangus total karena berhenti sebelum usia 50 tahun',
      'Hanya dapat dicairkan 10% saja seumur hidup',
      'Dialihkan seluruhnya menjadi iuran Jasa Raharja',
    ],
    c: 1,
    e: 'Berdasarkan regulasi pencairan JHT (Permenaker 4/2022 yang mencabut syarat usia 56 tahun Permenaker 2/2022): peserta yang mengundurkan diri (resign) atau terkena PHK dapat mencairkan seluruh saldo JHT-nya setelah melewati masa tunggu 1 bulan sejak tanggal berhenti kerja.',
    oe: [
      'Salah: syarat mutlak usia 56 tahun telah dicabut oleh Permenaker 4/2022 bagi pekerja yang resign atau terkena PHK.',
      'Benar: pekerja yang resign atau di-PHK berhak mencairkan seluruh saldo JHT setelah masa tunggu 1 bulan sejak berhenti bekerja.',
      'Salah: saldo JHT adalah hak tabungan milik pekerja sendiri dan tidak pernah hangus.',
      'Salah: pencairan 10% atau 30% adalah skema pengambilan sebagian saat MASIH aktif bekerja dengan masa kepesertaan minimal 10 tahun, bukan saat resign.',
      'Salah: BPJS Ketenagakerjaan terpisah pengelolaannya dari Jasa Raharja.',
    ],
  },
  // 33
  {
    topic: 'Jaminan Kecelakaan Kerja (JKK) — Penyakit Akibat Kerja (PAK) & Batas Waktu Lapor',
    v: 'Seorang pekerja tambang mengalami tuli sensorineural bilateral menetap akibat kebisingan mesin bor bertahun-tahun yang terbukti sebagai Penyakit Akibat Kerja (PAK) oleh dokter spesialis okupasi. Jika pekerja tersebut masih aktif terdaftar di BPJS Ketenagakerjaan atau baru berhenti kerja tidak lebih dari 3 tahun sejak didiagnosis PAK, program apakah yang menanggung santunan cacat dan perawatan medisnya?',
    o: [
      'Jaminan Kecelakaan Kerja (JKK) BPJS Ketenagakerjaan (mencakup PAK hingga 3 tahun pasca berakhirnya hubungan kerja)',
      'Jaminan Kematian (JKM) saja',
      'Jasa Raharja lalu lintas',
      'Klaim Non-Kapitasi Ambulans FKTP',
      'Tidak dijamin karena penyakit berkembang bertahun-tahun',
    ],
    c: 0,
    e: 'Program JKK BPJS Ketenagakerjaan (PP 82/2019 & Perpres 7/2019) menjamin bukan hanya kecelakaan kerja mendadak, tetapi juga Penyakit Akibat Kerja (PAK) yang timbul selama hubungan kerja hingga paling lama 3 tahun terhitung sejak hubungan kerja berakhir apabila terbukti disebabkan pajanan tempat kerja tersebut.',
    oe: [
      'Benar: JKK BPJS Ketenagakerjaan menanggung perawatan dan santunan cacat akibat Penyakit Akibat Kerja (PAK) termasuk bila baru terdiagnosis maksimal 3 tahun setelah berhenti kerja.',
      'Salah: JKM hanya diberikan jika peserta meninggal dunia bukan akibat kecelakaan kerja/PAK.',
      'Salah: Jasa Raharja tidak menanggung penyakit akibat kerja di tambang.',
      'Salah: Non-Kapitasi ambulans adalah layanan FKTP BPJS Kesehatan, bukan santunan PAK.',
      'Salah: perkembangan penyakit menahun akibat pajanan kerja tetap dijamin sebagai PAK selama memenuhi 7 langkah diagnosis okupasi.',
    ],
  },
  // 34
  {
    topic: 'Jaminan Kehilangan Pekerjaan (JKP) BPJS Ketenagakerjaan',
    v: 'Manfaat apa sajakah yang diterima oleh pekerja swasta korban Pemutusan Hubungan Kerja (PHK) yang memenuhi syarat masa iur program Jaminan Kehilangan Pekerjaan (JKP) BPJS Ketenagakerjaan?',
    o: [
      'Penggantian kacamata gratis Rp300.000 setiap bulan seumur hidup',
      'Manfaat uang tunai selama maksimal 6 bulan, akses informasi pasar kerja, dan pelatihan kerja (upskilling/reskilling)',
      'Pengalihan langsung menjadi ASN di puskesmas setempat',
      'Santunan kematian Rp50.000.000 bagi seluruh anggota keluarganya',
      'Hanya surat keterangan tidak mampu dari kelurahan',
    ],
    c: 1,
    e: 'Program JKP (PP 37/2021) memberi 3 pilar manfaat bagi pekerja terdampak PHK (di luar pengunduran diri sukarela/pensiun/cacat tetap/meninggal) yang memiliki masa iur min 12 bulan dalam 24 bulan terakhir: (1) Uang tunai selama maksimal 6 bulan (bulan 1–3 sebesar 45% upah, bulan 4–6 sebesar 25% upah, batas upah Rp5 juta), (2) Akses informasi pasar kerja, dan (3) Pelatihan kerja.',
    oe: [
      'Salah: kacamata adalah manfaat alat bantu kesehatan di BPJS Kesehatan setiap 2 tahun sekali.',
      'Benar: JKP memberikan tiga manfaat terpadu yaitu uang tunai hingga 6 bulan, akses informasi lowongan pasar kerja, dan pelatihan keterampilan kerja.',
      'Salah: JKP membantu transisi pasar kerja, bukan pengangkatan otomatis menjadi ASN.',
      'Salah: santunan kematian adalah manfaat program JKM/JKK atau Jasa Raharja, bukan JKP.',
      'Salah: JKP adalah program asuransi sosial ketenagakerjaan resmi, bukan penerbitan SKTM.',
    ],
  },
  // 35
  {
    topic: 'Koordinasi Manfaat (Coordination of Benefit / CoB) JKN & Asuransi Swasta',
    v: 'Seorang manajer perusahaan memiliki kepesertaan wajib BPJS Kesehatan (Hak Kelas 1) dan sekaligus dibelikan asuransi kesehatan komersial swasta oleh kantornya dengan skema Coordination of Benefit (CoB). Saat ia harus dirawat inap operasi batu empedu dan memilih kamar VIP serta dokter spesialis tertentu sesuai polis asuransi swastanya, bagaimanakah mekanisme pembayaran biaya di rumah sakit?',
    o: [
      'BPJS Kesehatan membayar 100% tarif VIP penuh tanpa batas',
      'BPJS Kesehatan menanggung sesuai tarif paket INA-CBG Kelas 1 sebagai pembayar utama, sedangkan selisih biaya ke kamar VIP serta layanan tambahan di luar paket ditanggung oleh asuransi kesehatan tambahan (swasta) sesuai plafon polis CoB',
      'Asuransi swasta membayar ganda kepada pasien sebagai hadiah tunai dan BPJS tidak membayar',
      'Kedua asuransi saling melempar tanggung jawab sehingga pasien membayar penuh 100%',
      'Peserta wajib membatalkan BPJS Kesehatan jika ingin memakai asuransi swasta',
    ],
    c: 1,
    e: 'Dalam skema Coordination of Benefit (CoB) BPJS Kesehatan dan Asuransi Kesehatan Tambahan (AKT/swasta), total penjaminan tidak boleh melebihi total tagihan (prinsip non-profit/indemnitas). BPJS Kesehatan menanggung porsi sesuai tarif INA-CBG kelas haknya (first payer), lalu selisih biaya naik kelas/layanan sesuai manfaat polis dibayarkan oleh AKT.',
    oe: [
      'Salah: BPJS Kesehatan tetap membatasi penjaminannya sesuai hak kelas peserta (INA-CBG Kelas 1), bukan tarif VIP RS.',
      'Benar: melalui skema CoB, BPJS menjamin porsi INA-CBG hak kelas peserta dan selisih naik kelas/manfaat tambahan dilunasi oleh asuransi swasta mitra.',
      'Salah: asuransi kesehatan menganut prinsip indemnitas sehingga tidak boleh terjadi klaim ganda melebihi biaya medis sebenarnya.',
      'Salah: CoB justru dibuat agar terjadi sinergi pembayaran yang jelas dan bebas duplikasi.',
      'Salah: kepesertaan JKN bersifat wajib bagi seluruh penduduk sehingga tidak boleh dibatalkan meski punya asuransi swasta.',
    ],
  },
  // 36
  {
    topic: 'Aturan Pindah FKTP & Perbedaan Kapitasi Berbasis Kinerja (KBK)',
    v: 'Seorang peserta BPJS Kesehatan baru saja mendaftar ulang di Puskesmas X pada bulan Januari, namun pada bulan Februari ia ingin langsung pindah memilih Klinik Pratama Y semata-mata karena dokter di Klinik Y lebih muda, padahal ia tidak berpindah domisili maupun tempat tugas kerja. Bagaimana aturan perpindahan FKTP tersebut serta komponen penentu besaran tarif kapitasi puskesmas dalam skema Kapitasi Berbasis Kinerja (KBK)?',
    o: [
      'Boleh pindah FKTP setiap hari; KBK dinilai dari banyaknya obat mahal yang diresepkan',
      'Perpindahan FKTP normal baru dapat dilakukan setelah minimal 3 bulan terdaftar (kecuali pindah domisili/tugas); sedangkan pencapaian target KBK dinilai dari Angka Kontak, Rasio Rujukan Non-Spesialistik, dan Rasio Peserta Prolanis Terkendali',
      'Harus menunggu minimal 5 tahun baru boleh mengganti FKTP',
      'Perpindahan FKTP hanya diizinkan lewat izin Presiden Direktur RSUD',
      'KBK dihitung dari jumlah pasien yang langsung dirujuk ke rumah sakit tanpa diperiksa',
    ],
    c: 1,
    e: 'Peserta JKN dapat mengganti FKTP pilihannya minimal setelah 3 bulan terdaftar di FKTP sebelumnya (dikecualikan jika ada surat keterangan pindah domisili/mutasi dinas kerja atau penutupan faskes). Sementara pembayaran Kapitasi Berbasis Kinerja (KBK) di FKTP menilai 3 indikator mutu: (1) Angka Kontak (>= 150 per mil), (2) Rasio Rujukan Non-Spesialistik (< 2%), dan (3) Rasio Peserta Prolanis Terkendali (>= 5%).',
    oe: [
      'Salah: peserta tidak dapat berpindah FKTP setiap hari dan KBK tidak menilai mahalnya resep obat.',
      'Benar: perpindahan FKTP tanpa alasan domisili/tugas mensyaratkan minimal 3 bulan, dan kinerja kapitasi KBK diukur lewat Angka Kontak, Rujukan Non-Spesialistik, serta Prolanis Terkendali.',
      'Salah: batas tunggu penggantian FKTP normal adalah 3 bulan, bukan 5 tahun.',
      'Salah: penggantian FKTP dilakukan langsung oleh peserta melalui aplikasi Mobile JKN atau kantor BPJS setelah 3 bulan.',
      'Salah: merujuk kasus kompetensi FKTP (non-spesialistik) secara berlebihan justru menurunkan skor indikator KBK dan memangkas pembayaran kapitasi.',
    ],
  },
  // 37
  {
    topic: 'Global Budget vs Daily Charge (Per Diem) vs Case Mix',
    v: 'Kementerian Kesehatan sebuah negara memberikan anggaran tetap tahunan sebesar Rp40 miliar di awal tahun kepada sebuah rumah sakit pemerintah untuk membiayai seluruh kebutuhan operasional dan pelayanan kesehatan pasien selama satu tahun anggaran penuh tanpa memandang berapa jumlah pasien atau tindakan yang dilakukan. Metode pembayaran prospektif apakah yang diterapkan negara tersebut?',
    o: [
      'Fee for Service (FFS)',
      'Global Budget',
      'Daily Charge (Per Diem)',
      'Reimbursement retrospektif',
      'Out-of-Pocket murni',
    ],
    c: 1,
    e: 'Metode pembayaran prospektif rumah sakit: Global Budget (alokasi anggaran total di muka per periode waktu tertentu untuk mengendalikan belanja makro RS), Daily Charge/Per Diem (tarif tetap per hari rawat tanpa rinci obat/tindakan), Case Mix/DRG/INA-CBG (tarif paket per episode diagnosis), dan Kapitasi (tarif per jiwa terdaftar per bulan).',
    oe: [
      'Salah: Fee for Service membayar per satuan item tindakan sesudah layanan diberikan (retrospektif).',
      'Benar: Global Budget menetapkan pagu anggaran lump sum tetap di awal tahun bagi seluruh operasional layanan RS.',
      'Salah: Daily Charge/Per Diem dibayar berdasar tarif tetap harian dikali jumlah hari rawat pasien.',
      'Salah: Reimbursement mengembalikan tagihan biaya aktual sesudah pasien membayar lebih dulu.',
      'Salah: Out-of-Pocket adalah pembayaran tunai dari saku pasien sendiri.',
    ],
  },
  // 38
  {
    topic: 'Kebijakan Health Technology Assessment (HTA) dalam Manfaat JKN',
    v: 'Sebuah perusahaan farmasi mengajukan obat terapi target imunoterapi kanker paru terbaru seharga Rp45 juta per siklus agar masuk dalam formularium nasional dan dijamin BPJS Kesehatan. Sebelum Kementerian Kesehatan mengambil keputusan menyetujui atau menolak penjaminan obat baru tersebut dalam paket manfaat JKN, kajian ilmiah multidisiplin apakah yang wajib dilakukan terlebih dahulu guna menilai efektivitas klinis, keamanan, farmakoekonomi, serta dampak anggaran?',
    o: [
      'Health Technology Assessment (HTA / Penilaian Teknologi Kesehatan)',
      'Analisis Fishbone Ishikawa',
      'Survei Mawas Diri (SMD)',
      'Uji Petik Vaksin Cold Chain',
      'Metode Triase START',
    ],
    c: 0,
    e: 'Health Technology Assessment (HTA / PTK) adalah evaluasi sistematis berbasis bukti mengenai efektivitas klinis, keamanan, biaya-efektivitas (ICER), dan dampak anggaran suatu obat/alat/prosedur medis baru sebelum dimasukkan atau dikeluarkan dari paket manfaat JKN/Fornas.',
    oe: [
      'Benar: Health Technology Assessment (HTA) menilai aspek klinis, keamanan, ekonomi (CEA/CUA), dan budget impact sebelum teknologi kesehatan baru dijamin JKN.',
      'Salah: Fishbone digunakan untuk menelusuri akar penyebab insiden keselamatan pasien.',
      'Salah: SMD adalah pendataan masalah kesehatan warga tingkat desa.',
      'Salah: uji petik menilai mutu biologis penyimpanan vaksin.',
      'Salah: Triase START adalah pemilahan korban bencana.',
    ],
  },
  // 39
  {
    topic: 'BPJS Kesehatan — Peserta Veteran & Perintis Kemerdekaan',
    v: 'Bagaimanakah perhitungan besaran iuran BPJS Kesehatan bagi segmen peserta Veteran dan Perintis Kemerdekaan (termasuk janda, duda, atau anak yatim piatunya) menurut ketentuan iuran JKN?',
    o: [
      'Membayar Rp150.000 per bulan dari uang pribadi seperti PBPU Kelas 1',
      'Sebesar 5% dari 45% gaji pokok Pegawai Negeri Sipil golongan ruang III/a dengan masa kerja 14 tahun per bulan yang dibayar oleh Pemerintah',
      'Sebesar 10% dari total tunjangan pensiun pribadi',
      'Tidak berhak menjadi peserta BPJS Kesehatan seumur hidup',
      'Membayar Rp35.000 per bulan sebagai PBPU Kelas 3 mandiri',
    ],
    c: 1,
    e: 'Sesuai Perpres Jaminan Kesehatan, iuran bagi Veteran, Perintis Kemerdekaan, dan janda/duda/anak yatim piatu dari Veteran/Perintis Kemerdekaan ditetapkan sebesar 5% dari 45% gaji pokok PNS golongan ruang III/a dengan masa kerja 14 tahun per bulan, dan seluruhnya dibayar oleh Pemerintah (serta berhak atas manfaat rawat inap Kelas 1).',
    oe: [
      'Salah: Veteran tidak membayar mandiri Rp150.000 melainkan ditanggung oleh pemerintah.',
      'Benar: iuran Veteran dan Perintis Kemerdekaan ditetapkan sebesar 5% × 45% gaji pokok PNS golongan III/a masa kerja 14 tahun per bulan yang ditanggung pemerintah.',
      'Salah: rumus 10% tunjangan tidak sesuai regulasi Perpres JKN.',
      'Salah: Veteran dan Perintis Kemerdekaan merupakan peserta JKN yang dijamin negara.',
      'Salah: mereka masuk kategori khusus dibayari pemerintah dengan hak perawatan Kelas 1, bukan PBPU mandiri Kelas 3.',
    ],
  },
  // 40
  {
    topic: 'Klaim Non-INA-CBG — Obat Kemoterapi & CAPD',
    v: 'Seorang pasien gagal ginjal kronis stadium 5 menjalani terapi Continuous Ambulatory Peritoneal Dialysis (CAPD) di rumah dengan rutin mengambil cairan dialisat di RS rujukan, sementara pasien lain mendapat kemoterapi sistemik rejimen khusus kanker payudara. Mengapa rumah sakit menagihkan cairan CAPD dan obat kemoterapi tertentu terpisah di luar paket dasar INA-CBG?',
    o: [
      'Karena kedua layanan tersebut tidak dijamin JKN sehingga harus dibayar penuh oleh pasien',
      'Karena cairan CAPD dan obat kemoterapi termasuk dalam komponen klaim Non-INA-CBG yang ditagihkan terpisah oleh RS ke BPJS sesuai tarif e-katalog tanpa membebani pasien',
      'Karena cairan CAPD termasuk dalam komponen Kapitasi Puskesmas',
      'Karena obat kemoterapi termasuk tindakan Phantom billing ilegal',
      'Karena pasien wajib melunasi denda 45 hari terlebih dahulu setiap kali mengambil cairan CAPD',
    ],
    c: 1,
    e: 'Untuk mencegah rumah sakit merugi pada terapi berbiaya tinggi dan menjaga akses pasien, BPJS Kesehatan menetapkan daftar klaim Non-INA-CBG (di luar paket INA-CBG namun TETAP dijamin JKN tanpa iur biaya pasien), yaitu: Alat bantu kesehatan tertentu, Obat penyakit kronis/kemoterapi tertentu, Pelayanan CAPD, dan pemeriksaan PET-Scan sesuai indikasi.',
    oe: [
      'Salah: kedua terapi tersebut dijamin oleh BPJS Kesehatan dan tidak boleh dibebankan ke pasien.',
      'Benar: CAPD dan obat kemoterapi/kronis merupakan item klaim Non-INA-CBG yang ditagihkan RS secara terpisah kepada BPJS sesuai ketentuan.',
      'Salah: CAPD adalah layanan spesialistik RS (FKTL), bukan cakupan kapitasi FKTP.',
      'Salah: pengajuan klaim Non-INA-CBG sesuai prosedur resmi adalah legal dan sah, bukan Phantom billing.',
      'Salah: denda 45 hari hanya terkait aktivasi ulang pasca tunggakan dan rawat inap awal.',
    ],
  },
  // 41
  {
    topic: 'Perbedaan Sanksi Fraud JKN (PMK 16/2019)',
    v: 'Sebuah klinik terbukti secara sah melakukan manipulasi klaim fiktif (phantom billing) senilai Rp180 juta secara berulang terhadap dana amanat JKN meski telah diperingatkan Tim Pencegahan Fraud kabupaten. Jenis sanksi apakah yang dapat dijatuhkan kepada faskes atau pelaku kecurangan tersebut?',
    o: [
      'Hanya teguran lisan tanpa pengembalian uang kerugian',
      'Sanksi administratif (teguran tertulis, pengembalian dana kerugian ke BPJS/negara, denda hingga maksimal 50% dari nilai kerugian, hingga pencabutan kerja sama/izin praktik) dan dapat dilanjutkan ke sanksi pidana',
      'Penghargaan klinik berprestasi karena menghemat kunjungan pasien',
      'Dibatalkan status akreditasinya lalu uang Rp180 juta menjadi hak klinik',
      'Hanya pasien yang wajib mengembalikan uang Rp180 juta tersebut',
    ],
    c: 1,
    e: 'PMK 16/2019 mengatur sanksi berjenjang untuk pelaku fraud JKN: sanksi administratif berupa teguran tertulis, perintah pengembalian kerugian dana kepada pihak dirugikan (BPJS/DJS), denda administratif tambahan, pemutusan kontrak kerja sama BPJS atau rekomendasi pencabutan SIP/izin operasional faskes, serta tidak menghapus tuntutan pidana korupsi/penipuan apabila memenuhi unsur pidana.',
    oe: [
      'Salah: dana kerugian wajib dikembalikan beserta denda administratif dan tidak cukup sekadar teguran lisan.',
      'Benar: fraud JKN berulang dikenakan sanksi administratif tegas (teguran tertulis, pengembalian kerugian, denda, pemutusan kerja sama/izin) hingga proses pidana.',
      'Salah: klaim fiktif adalah pelanggaran hukum serius, bukan efisiensi layanan.',
      'Salah: dana hasil kecurangan wajib dikembalikan sepenuhnya kepada pengelola dana amanat JKN.',
      'Salah: pelaku penagihan fiktif (faskes/oknum) yang bertanggung jawab mengembalikan kerugian, bukan pasien.',
    ],
  },
  // 42
  {
    topic: 'Naik Kelas Rawat Inap — Kelas 3 ke Kelas 2 atau Kelas 1',
    v: 'Seorang peserta JKN Non-PBI (PPU) dengan hak rawat inap Kelas 3 mengalami demam dengue dan meminta naik ke kamar Kelas 1 agar mendapat privasi lebih tenang. Diketahui tarif INA-CBG untuk diagnosis tersebut di Kelas 3 adalah Rp2.400.000, di Kelas 2 Rp2.900.000, dan di Kelas 1 Rp3.500.000. Berapakah iur biaya maksimal yang harus dibayar peserta atas kenaikan kelas tersebut?',
    o: [
      'Rp1.100.000 (selisih tarif INA-CBG Kelas 1 dikurangi Kelas 3)',
      'Rp1.100.000 ditambah 75% dari tarif INA-CBG Kelas 1',
      'Rp3.500.000 penuh karena pindah dua tingkat sekaligus',
      'Rp500.000 saja seperti naik ke Kelas 2',
      'Rp0 karena peserta PPU bebas memilih kelas apa saja secara gratis',
    ],
    c: 0,
    e: 'Jika peserta Non-PBI naik kelas antar-kelas standar (Kelas 3 -> 2, Kelas 3 -> 1, atau Kelas 2 -> 1), selisih yang dibayar cukup sebesar selisih tarif INA-CBG antara kelas yang dipilih dengan kelas haknya: Rp3.500.000 - Rp2.400.000 = Rp1.100.000. Tambahan maksimal 75% tarif INA-CBG Kelas 1 baru berlaku jika naik ke Kelas VIP.',
    oe: [
      'Benar: naik dari Kelas 3 ke Kelas 1 cukup membayar selisih paket INA-CBG antarkelas yakni Rp3.500.000 - Rp2.400.000 = Rp1.100.000.',
      'Salah: tambahan 75% tarif INA-CBG Kelas 1 hanya diterapkan jika peserta naik sampai ke Kelas VIP.',
      'Salah: hak kelas 3 senilai Rp2.400.000 tetap ditanggung oleh BPJS Kesehatan.',
      'Salah: selisih Rp500.000 adalah untuk naik ke Kelas 2, sedangkan pasien memilih naik ke Kelas 1.',
      'Salah: peserta PPU memiliki kelas hak sesuai batas kepesertaannya dan wajib membayar selisih bila meminta naik kelas sendiri.',
    ],
  },
  // 43
  {
    topic: 'Hak Kelas Rawat Inap — Kondisi Kamar Hak Penuh di RS',
    v: 'Seorang pasien peserta BPJS Kesehatan Kelas 2 datang membawa surat rujukan rawat inap dan membutuhkan perawatan segera, namun saat di bagian admisi seluruh kamar rawat inap Kelas 2 rumah sakit mitra tersebut dalam keadaan penuh terisi. Hanya tersedia kamar kosong di Kelas 1. Apa tindakan RS yang paling sesuai dengan regulasi JKN terkait hak pasien?',
    o: [
      'Menolak pasien di IGD dan menyuruh pulang tanpa perawatan',
      'Wajib merawat/menitipkan pasien sementara di kamar Kelas 1 tanpa memungut selisih biaya apa pun selama maksimal 3 hari atau sampai kamar Kelas 2 tersedia',
      'Memaksa pasien menandatangani surat persetujuan membayar selisih VIP 75% jika tidak ingin terlantar',
      'Menagihkan seluruh tarif umum non-BPJS secara tunai kepada keluarga',
      'Menempatkan pasien di ruang operasi steril agar tidak dihitung kamar kelas 1',
    ],
    c: 1,
    e: 'Apabila kamar rawat inap sesuai hak kelas peserta penuh, RS mitra BPJS wajib menitipkan pasien di kelas perawatan setingkat lebih tinggi (atau kelas di bawahnya jika pasien menyetujui) tanpa memungut tambahan biaya selisih apa pun dari peserta selama belum ada kamar haknya (bila tetap tidak tersedia setelah 3 hari dapat dikoordinasikan rujukan ke RS lain atau tetap sesuai kebijakan tarif hak).',
    oe: [
      'Salah: menolak pasien yang membutuhkan rawat inap melanggar kewajiban kerja sama RS dan prinsip keselamatan.',
      'Benar: karena penuhnya kamar bukan permintaan pasien, RS wajib menitipkan di kelas lebih tinggi sementara tanpa memungut biaya tambahan dari pasien.',
      'Salah: memaksa pasien membayar selisih naik kelas saat kamar hak penuh adalah pelanggaran aturan BPJS Kesehatan.',
      'Salah: pasien peserta aktif BPJS tetap dijamin hak paket INA-CBG-nya dan tidak boleh dialihkan menjadi pasien umum paksa.',
      'Salah: ruang operasi steril bukan tempat penampungan rawat inap pasien.',
    ],
  },
  // 44
  {
    topic: 'Tarif Ina-CBG & Special CMG — Special Drug & Special Procedure',
    v: 'Manakah contoh obat dan tindakan medis spesifik pada pelayanan RS rujukan yang berhak diklaimkan sebagai kelompok top-up Special CMG (Special Drug dan Special Procedure) di atas tarif paket dasar INA-CBG?',
    o: [
      'Amoksisilin oral dan jahit luka laserasi kulit sederhana',
      'Pemberian Streptokinase/Albumin/Deferoksamin (Special Drug) serta tindakan Percutaneous Coronary Intervention/PCI, Radioterapi, dan Vitrektomi (Special Procedure)',
      'Suplemen vitamin C injeksi dan nebulisasi salbutamol poli umum',
      'Pemasangan kateter urin dan infus NaCl 0,9% harian',
      'Pemeriksaan kadar asam urat darah dan kolesterol total skrining',
    ],
    c: 1,
    e: 'Dalam skema tarif FKTL JKN, Special Drug mencakup obat khusus berbiaya tinggi seperti streptokinase, human albumin, dan deferoksamin (kelasi besi thalassemia). Special Procedure mencakup tindakan kompleks seperti PCI jantung, radioterapi onkologi, dan vitrektomi retina.',
    oe: [
      'Salah: amoksisilin dan jahit luka sederhana adalah prosedur rutin yang masuk kapitasi atau tarif INA-CBG dasar.',
      'Benar: Streptokinase, albumin, dan deferoksamin (Special Drug) serta PCI, radioterapi, dan vitrektomi (Special Procedure) merupakan bagian Special CMG.',
      'Salah: nebulisasi dan vitamin C termasuk tindakan standar dalam paket INA-CBG dasar.',
      'Salah: pemasangan infus dan kateter urin sudah termasuk dalam tarif paket rawat dasar.',
      'Salah: pemeriksaan kimia darah dasar termasuk dalam pemeriksaan penunjang rutin paket rawat.',
    ],
  },
  // 45
  {
    topic: 'Ekonomi Kesehatan — Cost-Benefit Analysis (CBA)',
    v: 'Pemerintah kota hendak menilai kelayakan pembangunan instalasi pengolahan air bersih terpusat senilai Rp15 miliar. Dalam kalkulasinya, tim ekonom kesehatan mengestimasi bahwa program ini akan menghemat pengeluaran biaya rawat inap kasus diare-tifoid serta meningkatkan produktivitas kerja warga yang seluruhnya dikonversi ke dalam satuan nilai rupiah sebesar Rp45 miliar selama 5 tahun (Benefit-Cost Ratio = 3,0). Jenis analisis ekonomi apakah yang digunakan?',
    o: [
      'Cost-Minimization Analysis (CMA)',
      'Cost-Effectiveness Analysis (CEA)',
      'Cost-Utility Analysis (CUA)',
      'Cost-Benefit Analysis (CBA)',
      'Cost-of-Illness Study saja',
    ],
    c: 3,
    e: 'Cost-Benefit Analysis (CBA) adalah metode analisis ekonomi kesehatan di mana baik sisi biaya (cost) maupun seluruh manfaat hasil kesehatannya (benefit, seperti turunnya hari sakit dan hilangnya biaya pengobatan) sama-sama dihitung dan dikonversi menjadi satuan moneter (Rupiah/Dolar) sehingga menghasilkan rasio Benefit/Cost (layak bila > 1).',
    oe: [
      'Salah: CMA membandingkan biaya dua intervensi yang efek klinisnya identik.',
      'Salah: CEA membandingkan biaya dalam rupiah terhadap luaran klinis alami (bukan rupiah), seperti jumlah kasus yang dicegah.',
      'Salah: CUA mengukur luaran klinis dalam bentuk utilitas gabungan lama dan kualitas hidup (QALY/DALY).',
      'Benar: mengonversi manfaat penurunan sakit dan peningkatan produktivitas ke dalam nilai uang (Rp45 miliar) lalu menghitung Benefit-Cost Ratio adalah CBA.',
      'Salah: Cost-of-Illness hanya menghitung beban kerugian akibat suatu penyakit tanpa membandingkan rasio manfaat intervensi proyek.',
    ],
  },
  // 46
  {
    topic: 'Alat Kesehatan JKN — Collar Neck, Korset & Kruk',
    v: 'Pasien trauma servikal ringan pasca cedera olahraga non-lalu-lintas dan pasien spondilolistesis lumbal membutuhkan alat penyangga leher (collar neck) serta korset tulang belakang berdasarkan resep dokter spesialis orthopedi rumah sakit mitra BPJS. Berapakah nilai maksimal plafon penggantian dan batas jangka waktu klaim ulang kedua alat tersebut di JKN?',
    o: [
      'Collar neck Rp150.000 (tiap 2 tahun) dan Korset tulang belakang Rp350.000 (tiap 2 tahun)',
      'Collar neck Rp500.000 (tiap 5 tahun) dan Korset tulang belakang Rp1.000.000 (tiap 5 tahun)',
      'Collar neck Rp1.000.000 (tiap 1 tahun) dan Korset Rp2.500.000 (tiap 2 tahun)',
      'Keduanya tidak termasuk dalam daftar alat kesehatan JKN',
      'Keduanya gratis tanpa batas maksimal setiap bulan',
    ],
    c: 0,
    e: 'Plafon 3 alat penyangga orthopedik JKN (PMK 3/2023): Collar neck = paling banyak Rp150.000 per 2 tahun; Korset tulang belakang = paling banyak Rp350.000 per 2 tahun; Kruk (penopang berjalan) = paling banyak Rp350.000 per 5 tahun.',
    oe: [
      'Benar: Collar neck dijamin maksimal Rp150.000 dan Korset tulang belakang maksimal Rp350.000, masing-masing diberikan paling cepat setiap 2 tahun sekali.',
      'Salah: nominal Rp1.000.000 (5 tahun) adalah plafon Alat Bantu Dengar, bukan korset lumbal.',
      'Salah: plafon Rp2.500.000 adalah batas untuk Protesa ekstremitas.',
      'Salah: collar neck, korset tulang belakang, dan kruk merupakan tiga dari tujuh alat kesehatan resmi yang dijamin JKN.',
      'Salah: seluruh alat kesehatan JKN memiliki batas plafon rupiah dan periode ulang 2 atau 5 tahun.',
    ],
  },
  // 47
  {
    topic: 'Batas Atas & Bawah Perhitungan Iuran PPU BPJS Kesehatan',
    v: 'Seorang direktur perusahaan swasta menerima gaji pokok plus tunjangan tetap sebesar Rp30.000.000 per bulan. Berapakah dasar upah maksimal yang digunakan untuk menghitung potongan iuran wajib 5% segmen PPU BPJS Kesehatan bagi dirinya serta keluarga inti (istri dan 2 anak)?',
    o: [
      '5% × Rp30.000.000 = Rp1.500.000 per bulan',
      '5% × batas atas gaji maksimal Rp12.000.000 = Rp600.000 per bulan (4% atau Rp480.000 perusahaan + 1% atau Rp120.000 peserta)',
      '5% × Rp4.000.000 tetap untuk seluruh manajer',
      'Rp42.000 datar ditanggung pemerintah',
      'Tidak boleh ikut JKN karena gaji melebihi batas atas Rp12.000.000',
    ],
    c: 1,
    e: 'Sesuai Perpres 64/2020: batas bawah perhitungan upah PPU adalah Upah Minimum Kabupaten/Kota/Provinsi (UMR) dan batas paling tinggi (plafon upah) adalah Rp12.000.000 per bulan. Karena gaji Rp30 juta melampaui plafon Rp12 juta, dasar hitungnya dikunci pada Rp12.000.000 (5% = Rp600.000/bulan: Rp480.000 pemberi kerja + Rp120.000 peserta).',
    oe: [
      'Salah: upah di atas Rp12.000.000 tidak dikalikan penuh melainkan dipatok pada batas atas gaji Rp12.000.000.',
      'Benar: batas atas dasar upah PPU adalah Rp12.000.000 sehingga iuran totalnya 5% × Rp12 juta = Rp600.000 (Rp480 ribu perusahaan + Rp120 ribu pekerja).',
      'Salah: batas bawah mengikuti UMR setempat, sedangkan batas atas yang berlaku adalah Rp12.000.000.',
      'Salah: Rp42.000 adalah iuran segmen PBI bagi penduduk miskin.',
      'Salah: seluruh pekerja formal bergaji berapapun tetap wajib menjadi peserta JKN PPU.',
    ],
  },
  // 48
  {
    topic: 'Alur Koordinasi Penjaminan Kecelakaan Lalu Lintas Ganda (JR + BPJS TK + BPJS Kes)',
    v: 'Seorang karyawan pabrik peserta aktif BPJS Kesehatan dan BPJS Ketenagakerjaan sedang mengendarai motor pulang kerja melalui rute normal lalu ditabrak oleh mobil truk (kecelakaan ganda 2 kendaraan bermotor) sehingga membutuhkan operasi bedah saraf dan ortopedi senilai total Rp75.000.000. Bagaimana urutan penjaminan biaya medisnya oleh ketiga badan asuransi sosial tersebut?',
    o: [
      'BPJS Kesehatan menanggung seluruh Rp75.000.000 dari rupiah pertama',
      'PT Jasa Raharja menanggung sebagai penjamin pertama hingga plafon perawatan Rp20.000.000, dan sisa tagihan Rp55.000.000 seluruhnya dijamin penuh oleh JKK BPJS Ketenagakerjaan (karena terjadi pada rute pulang kerja), bukan BPJS Kesehatan',
      'Jasa Raharja menanggung Rp50.000.000 biaya rawat inap, sisanya pasien bayar tunai',
      'Pasien wajib memilih salah satu saja dan sisa tagihan menjadi utang pribadi',
      'BPJS Ketenagakerjaan memotong gaji 10 tahun ke depan untuk mengganti biaya RS',
    ],
    c: 1,
    e: 'Dalam koordinasi manfaat (CoB) kecelakaan lalu lintas yang sekaligus merupakan kecelakaan perjalanan kerja: (1) Penjamin Pertama = PT Jasa Raharja (menanggung biaya perawatan KLL maks Rp20.000.000 karena melibatkan >= 2 kendaraan); (2) Penjamin Lanjutan = JKK BPJS Ketenagakerjaan (menanggung sisa tagihan di atas plafon JR secara penuh sesuai kebutuhan medis tanpa plafon rupiah karena terjadi di rute wajar pergi/pulang kerja); BPJS Kesehatan baru bertindak menanggung sisa bila pasien BUKAN peserta/bukan kasus JKK.',
    oe: [
      'Salah: BPJS Kesehatan tidak menanggung risiko kecelakaan lalu lintas ganda dan kecelakaan kerja selama dijamin oleh Jasa Raharja serta JKK BPJS TK.',
      'Benar: Jasa Raharja menanggung pertama hingga Rp20 juta, dan selisih sisanya Rp55 juta dijamin JKK BPJS Ketenagakerjaan karena berstatus kecelakaan perjalanan kerja.',
      'Salah: Rp50 juta pada Jasa Raharja adalah santunan kematian/cacat permanen, sedangkan batas biaya perawatan medisnya maksimal Rp20 juta.',
      'Salah: koordinasi penjaminan antar-asuransi sosial berjalan berurutan sehingga peserta terlindungi penuh tanpa beban tunai.',
      'Salah: manfaat JKK merupakan hak asuransi atas iuran rutin tanpa memotong gaji di masa depan.',
    ],
  },
  // 49
  {
    topic: 'Pelayanan Kesehatan Tradisional & Eksperimental dalam JKN',
    v: 'Pasien dengan stroke iskemik sekuele meminta dokter RSUD rujukan BPJS untuk memberikan terapi injeksi sel punca (stem cell) yang masih berstatus uji klinis eksperimental serta terapi akupunktur kecantikan estetik agar diklaimkan ke BPJS Kesehatan. Bagaimana status penjaminan kedua prosedur tersebut?',
    o: [
      'Dijamin penuh oleh BPJS Kesehatan sebagai bagian Special CMG',
      'Tidak dijamin oleh BPJS Kesehatan karena termasuk pengobatan/tindakan yang masih dalam taraf percobaan/eksperimen dan layanan komplementer/estetik yang belum ditetapkan manfaat HTA-nya',
      'Dijamin sebagai layanan Non-Kapitasi Puskesmas',
      'Otomatis ditanggung Jasa Raharja apabila pasien mengalami stroke setelah pensiun',
      'Wajib disetujui dokter RSUD agar tidak mendapat sanksi fraud',
    ],
    c: 1,
    e: 'Pelayanan kesehatan tradisional/alternatif/komplementer yang belum dinyatakan efektif berdasarkan Penilaian Teknologi Kesehatan (HTA), pelayanan percobaan/eksperimen, serta pelayanan untuk tujuan estetik secara eksplisit termasuk layanan yang TIDAK dijamin oleh program JKN.',
    oe: [
      'Salah: Special CMG hanya mencakup obat/prosedur standar berbiaya tinggi yang sudah terbukti klinis dan masuk regulasi JKN, bukan terapi eksperimental.',
      'Benar: terapi percobaan/eksperimen yang belum lolos HTA dan layanan tujuan estetik dikecualikan dari jaminan BPJS Kesehatan.',
      'Salah: Non-Kapitasi FKTP hanya mencakup layanan esensial seperti persalinan, ambulans rujukan, KB, PRB, dan skrining terstandar.',
      'Salah: stroke bukan kecelakaan lalu lintas Jasa Raharja.',
      'Salah: menagihkan terapi yang tidak dijamin JKN ke BPJS dengan kode menyimpang justru berisiko dikategorikan sebagai kecurangan (fraud).',
    ],
  },
  // 50
  {
    topic: 'Ketentuan Iuran & Status Aktif Kepesertaan BPJS Kesehatan (Tanggal 10)',
    v: 'Seorang peserta PBPU mandiri membayar iurannya secara rutin, namun pada bulan Maret ia lupa membayar iuran hingga melewati akhir bulan Maret. Kapan status kepesertaannya mulai berstatus non-aktif sementara oleh sistem BPJS Kesehatan, dan apa syarat agar kartu aktif kembali?',
    o: [
      'Non-aktif seketika pada pukul 00.00 tanggal 11 Maret',
      'Kepesertaan diberhentikan sementara sejak tanggal 1 bulan berikutnya (1 April), dan langsung aktif kembali segera setelah membayar seluruh tunggakan (maks 24 bulan) ditambah iuran bulan berjalan (tanpa masa tunggu 14 hari aktivasi ulang lagi)',
      'Baru non-aktif setelah menunggak tepat 12 bulan berturut-turut',
      'Kartu dihapus permanen dan wajib mendaftar ulang dari nol dengan menunggu 30 hari',
      'Tetap aktif berobat rawat inap gratis tanpa batas waktu meski menunggak 2 tahun',
    ],
    c: 1,
    e: 'Batas waktu pembayaran iuran PBPU mandiri tiap bulan adalah paling lambat tanggal 10. Apabila gagal bayar melewati akhir bulan, status kepesertaan menjadi NON-AKTIF terhitung mulai TANGGAL 1 BULAN BERIKUTNYA. Untuk aktif kembali, peserta cukup membayar tunggakan (maks 24 bulan + bulan berjalan), dan kartu langsung aktif tanpa masa tunggu lagi (hanya dikenai denda bila dirawat inap <= 45 hari pasca aktif).',
    oe: [
      'Salah: penonaktifan sistem berlaku sejak tanggal 1 bulan berikutnya, bukan seketika pada tanggal 11 bulan yang sama.',
      'Benar: telat melewati akhir bulan menonaktifkan kartu per tanggal 1 bulan berikutnya, dan kartu aktif lagi setelah melunasi tunggakan maks 24 bulan + bulan berjalan.',
      'Salah: menunggak 1 bulan melewati batas akhir bulan sudah cukup menonaktifkan status kepesertaan pada tanggal 1 bulan berikutnya.',
      'Salah: peserta tidak perlu mendaftar dari awal dan tidak ada masa tunggu baru setelah melunasi tunggakan.',
      'Salah: saat berstatus non-aktif, penjaminan biaya pengobatan BPJS dihentikan sementara hingga tunggakan dilunasi.',
    ],
  },
];

export const IKM_P5_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm5-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
