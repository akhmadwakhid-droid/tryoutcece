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
    topic: 'Five-Star Doctor — Care Provider',
    v: 'Seorang dokter muda di poliklinik umum puskesmas memeriksa pasien pria 55 tahun dengan keluhan sesak napas dan nyeri dada. Dokter melakukan anamnesis terarah, pemeriksaan fisik lengkap, merekam EKG, menegakkan diagnosis angina pektoris stabil, serta meresepkan obat sesuai formularium dan psikososial pasien. Peran Five-Star Doctor apakah yang paling dominan dijalankan dokter tersebut?',
    o: [
      'Community leader',
      'Decision-maker',
      'Communicator',
      'Manager',
      'Care provider',
    ],
    c: 4,
    e: 'Dalam konsep Five-Star Doctor (3C-DM: Care provider, Communicator, Community leader, Decision-maker, Manager), Care provider berfokus pada layanan klinis kuratif langsung di poli dengan memandang pasien secara holistik biopsikososial.',
    oe: [
      'Salah: Community leader berfokus pada penggerakan program kesehatan berbasis komunitas bersama tokoh masyarakat.',
      'Salah: Decision-maker berfokus pada pemilihan teknologi, pemeriksaan, atau terapi paling cost-effective.',
      'Salah: Communicator berfokus pada penyuluhan perubahan gaya hidup dan komunikasi terapeutik.',
      'Salah: Manager mengatur kerja tim multidisiplin, staf puskesmas, dan koordinasi lintas sektor.',
      'Benar: Care provider menonjol saat dokter memberikan pelayanan klinis paripurna langsung di poliklinik/IGD secara holistik.',
    ],
  },
  // 2
  {
    topic: 'Five-Star Doctor — Decision-Maker',
    v: 'Puskesmas di daerah terpencil menghadapi anggaran laboratorium terbatas untuk deteksi dini hepatitis B massal. Kepala puskesmas yang juga dokter praktik memilih menggunakan tes cepat HBsAg imunokromatografi berbiaya efisien dengan sensitivitas tinggi daripada mengirim seluruh sampel PCR ke kota besar, setelah menimbang efektivitas klinis dan beban biaya. Peran Five-Star Doctor manakah yang ditunjukkan?',
    o: [
      'Care provider',
      'Decision-maker',
      'Community leader',
      'Manager',
      'Communicator',
    ],
    c: 1,
    e: 'Decision-maker berperan memilih intervensi, teknologi diagnostik, dan terapi yang paling tepat guna dengan mempertimbangkan efektivitas medis serta efisiensi biaya (cost-effectiveness).',
    oe: [
      'Salah: Care provider lebih menekankan pelayanan klinis individu langsung di ruang periksa.',
      'Benar: Decision-maker menentukan pilihan teknologi diagnostik/terapi yang paling efektif secara klinis dan efisien biaya.',
      'Salah: Community leader menggerakkan dan memimpin masyarakat dalam agenda kesehatan wilayah.',
      'Salah: Manager lebih mengoordinasikan sumber daya manusia, jadwal staf, dan jejaring lintas sektor.',
      'Salah: Communicator berfokus pada edukasi pasien dan keluarga agar patuh serta mengubah perilaku.',
    ],
  },
  // 3
  {
    topic: 'Five-Star Doctor — Manager & Community Leader',
    v: 'Pasca banjir besar, dokter puskesmas memimpin rapat koordinasi lintas sektor bersama camat, koramil, BPBD, kader desa, serta membagi tugas tim perawat, sanitarian, dan gizi untuk membuka posko kesehatan serta dapur umum MP-ASI. Peran utama Five-Star Doctor dalam memobilisasi berbagai profesi dan sektor ini adalah?',
    o: [
      'Decision-maker',
      'Researcher',
      'Care provider',
      'Communicator',
      'Manager',
    ],
    c: 4,
    e: 'Manager (pengelola) dalam Five-Star Doctor menjalankan kerja sama harmonis antar-profesi medis (multidisiplin) maupun lintas sektor pemerintah/masyarakat guna mengoptimalkan layanan.',
    oe: [
      'Salah: Decision-maker memilih opsi diagnostik/terapi berdasarkan efektivitas dan biaya.',
      'Salah: Researcher bukan merupakan komponen dari lima peran Five-Star Doctor (Care provider, Communicator, Community leader, Decision-maker, Manager).',
      'Salah: Care provider berfokus pada asuhan medis individu di tempat praktik.',
      'Salah: Communicator menekankan pemberian konseling dan promosi gaya hidup sehat.',
      'Benar: Manager memimpin koordinasi kerja tim multidisiplin dan lintas sektor (camat, BPBD, koramil, tim nakes) untuk mencapai target layanan.',
    ],
  },
  // 4
  {
    topic: 'Five-Star Doctor — Community Leader & Communicator',
    v: 'Sebuah desa mengalami peningkatan angka hipertensi dan DM tipe 2 akibat kebiasaan konsumsi makanan tinggi natrium dan santan kental. Dokter puskesmas menginisiasi gerakan "Sabtu Senam Prolanis & Dapur Rendah Garam" dengan melibatkan kepala desa dan karang taruna sebagai penggerak warga. Peran Five-Star Doctor apakah yang paling menonjol?',
    o: [
      'Community leader',
      'Care provider',
      'Decision-maker',
      'Epidemiologist',
      'Health financier',
    ],
    c: 0,
    e: 'Community leader adalah peran dokter yang memahami kebutuhan dan determinan kesehatan komunitas lalu menginisiasi serta menggerakkan program kesehatan masyarakat bersama warga.',
    oe: [
      'Benar: Community leader menginisiasi dan menggerakkan program kesehatan komunitas di desa bersama perangkat serta pemuda setempat.',
      'Salah: Care provider ditujukan pada penanganan pasien secara individual di klinik.',
      'Salah: Decision-maker lebih berfokus pada pertimbangan cost-effectiveness dalam keputusan medis.',
      'Salah: Epidemiologist bukan bagian dari nomenklatur Five-Star Doctor.',
      'Salah: Health financier bukan salah satu dari lima peran Five-Star Doctor WHO.',
    ],
  },
  // 5
  {
    topic: 'Analisis SWOT — Internal vs Eksternal',
    v: 'Puskesmas Melati melakukan evaluasi program pengendalian TB. Ditemukan bahwa seluruh perawat TB telah tersertifikasi strategi DOTS, namun alat tes cepat molekuler (TCM) sering mengalami kerusakan komponen internal. Di sisi lain, pemerintah daerah baru saja menerbitkan dana hibah khusus TB, sementara banyak pasien pindah berobat ke pengobatan alternatif tradisional di luar puskesmas. Manakah pasangan komponen SWOT (Strength dan Threat) yang tepat?',
    o: [
      'Strength: dana hibah pemda; Threat: perawat tersertifikasi',
      'Strength: alat TCM; Threat: perawat tersertifikasi',
      'Strength: perawat DOTS; Threat: pengobatan alternatif',
      'Strength: dana hibah pemda; Threat: alat TCM sering rusak',
      'Strength: pengobatan alternatif; Threat: dana hibah pemda',
    ],
    c: 2,
    e: 'Dalam SWOT: faktor INTERNAL organisasi meliputi Strength (+) dan Weakness (-); faktor EKSTERNAL meliputi Opportunity (+) dan Threat (-). Perawat tersertifikasi adalah Strength (internal +), alat TCM rusak adalah Weakness (internal -), dana hibah pemda adalah Opportunity (eksternal +), dan pengobatan alternatif luar adalah Threat (eksternal -).',
    oe: [
      'Salah: kedua komponen tersebut keliru menempatkan sisi eksternal/internal dan nilai positif/negatifnya.',
      'Salah: TCM yang rusak adalah kelemahan internal (Weakness), bukan Strength.',
      'Benar: perawat tersertifikasi merupakan kekuatan internal (Strength), sedangkan minat pasien berpindah ke pengobatan alternatif luar adalah ancaman eksternal (Threat).',
      'Salah: dana hibah pemda adalah Opportunity (eksternal +), sedangkan alat TCM rusak adalah Weakness (internal -).',
      'Salah: pengobatan alternatif di masyarakat adalah ancaman eksternal bagi retensi pengobatan DOTS, bukan Strength.',
    ],
  },
  // 6
  {
    topic: 'Hubungan Dokter-Pasien — Mutualisme',
    v: 'Seorang pasien DM tipe 2 usia 48 tahun datang berkonsultasi mengenai pilihan terapi antara modifikasi pola makan ketat ditambah metformin atau kombinasi insulin basal. Dokter menjelaskan bukti ilmiah manfaat dan risiko tiap pilihan secara rinci, lalu pasien aktif menyampaikan preferensi kerja serta jadwal makannya hingga disepakati target HbA1c dan rencana terapi bersama. Jenis hubungan dokter-pasien apakah ini?',
    o: [
      'Konsumeristik',
      'Mutualisme',
      'Otoriter-pasif',
      'Paternalistik',
      'Default',
    ],
    c: 1,
    e: 'Berdasarkan matriks Kontrol Dokter vs Kontrol Pasien: Mutualisme terjadi bila kontrol dokter TINGGI dan kontrol pasien TINGGI (berdiskusi sejajar sebagai mitra untuk shared decision-making), yang merupakan model hubungan paling ideal.',
    oe: [
      'Salah: Konsumeristik terjadi jika kontrol dokter rendah dan pasien mendominasi tuntutan layanan seperti pembeli.',
      'Benar: Mutualisme menempatkan kontrol dokter tinggi dan kontrol pasien tinggi dalam diskusi setara menuju keputusan bersama.',
      'Salah: otoriter-pasif sinonim pola paternalistik ekstrem, bukan kemitraan bersama.',
      'Salah: Paternalistik terjadi jika kontrol dokter tinggi tetapi kontrol pasien rendah (pasien hanya menurut pasif).',
      'Salah: Default terjadi bila baik dokter maupun pasien sama-sama memiliki kontrol rendah sehingga tujuan klinis buntu.',
    ],
  },
  // 7
  {
    topic: 'Hubungan Dokter-Pasien — Konsumeristik & Paternalistik',
    v: 'Seorang pasien muda berpendapatan tinggi datang ke praktik dokter umum dan langsung mendikte: "Dok, tidak perlu diperiksa lama-lama, saya hanya mau minta resep antibiotik golongan karbapenem dan surat rujukan CT-scan kepala karena saya bayar penuh!" Jika dokter tersebut menuruti begitu saja tanpa edukasi atau otoritas klinis yang memadai, pola hubungan apakah yang terbentuk?',
    o: [
      'Default',
      'Paternalistik',
      'Konsumeristik',
      'Mutualisme',
      'Kolaboratif',
    ],
    c: 2,
    e: 'Pada pola Konsumeristik, kontrol pasien TINGGI sementara kontrol dokter RENDAH; pasien berperan layaknya konsumen yang menuntut/memerintah dan dokter hanya menuruti permintaan tanpa peran profesional yang seimbang.',
    oe: [
      'Salah: Default terjadi bila dokter dan pasien sama-sama pasif dan apatis tanpa arah terapi jelas.',
      'Salah: Paternalistik justru kebalikannya, yakni kontrol dokter tinggi sedangkan kontrol pasien sangat rendah.',
      'Benar: Konsumeristik terjadi saat pasien memegang kendali tinggi dengan tuntutan sepihak sementara kontrol medis dokter rendah.',
      'Salah: Mutualisme menuntut peran aktif tinggi dari kedua belah pihak secara seimbang dan berbasis indikasi medis.',
      'Salah: Kolaboratif merupakan prinsip kedokteran keluarga yang setara, bukan tunduk pada permintaan irasional.',
    ],
  },
  // 8
  {
    topic: 'Hubungan Dokter-Pasien — Default & Paternalistik',
    v: 'Pasien lansia datang dengan keluhan lemah badan kronis. Dokter merasa tidak punya cukup waktu sehingga hanya bertanya singkat tanpa menggali keluhan, sementara pasien juga takut bertanya dan tidak peduli terhadap pengobatannya sehingga kunjungan berakhir tanpa kesepakatan terapi. Pola hubungan dokter-pasien apakah ini?',
    o: [
      'Paternalistik',
      'Autonomistik',
      'Default',
      'Konsumeristik',
      'Mutualisme',
    ],
    c: 2,
    e: 'Hubungan Default terbentuk ketika kontrol dokter RENDAH dan kontrol pasien juga RENDAH, menyebabkan komunikasi terhenti dan tidak tercipta kesepakatan rencana perawatan.',
    oe: [
      'Salah: Paternalistik masih memiliki kontrol dokter yang tinggi dalam menentukan terapi.',
      'Salah: Autonomistik bukan istilah kuadran kontrol hubungan dokter-pasien baku.',
      'Benar: Default ditandai rendahnya kontrol dokter maupun pasien sehingga kedua pihak pasif dan tujuan terapi gagal dicapai.',
      'Salah: Konsumeristik ditandai pasien sangat aktif menuntut kendali pelayanan.',
      'Salah: Mutualisme adalah keterlibatan tinggi baik dari dokter maupun pasien secara harmonis.',
    ],
  },
  // 9
  {
    topic: 'Penghalang Komunikasi Efektif — Language & Cultural Barrier',
    v: 'Saat menjelaskan hasil ekokardiografi kepada pasien petani tamatan SD, dokter mengatakan: "Bapak mengalami hipertrofi ventrikel kiri konsentrik disertai disfungsi diastolik derajat II yang berisiko gagal jantung." Pasien hanya mengangguk kebingungan tanpa memahami artinya dan pulang tanpa meminum obat. Penghalang komunikasi apakah yang terutama terjadi?',
    o: [
      'Emotional barrier',
      'Physical barrier',
      'Cultural barrier',
      'Gender barrier',
      'Semantic barrier',
    ],
    c: 4,
    e: 'Penggunaan istilah/jargon medis teknis yang tidak dimengerti pasien awam termasuk dalam Language/semantic barrier (hambatan bahasa/semantik).',
    oe: [
      'Salah: Emotional barrier terjadi karena kondisi psikologis pasien seperti syok, marah, atau penyangkalan.',
      'Salah: Physical barrier berkaitan dengan kebisingan ruangan, jarak fisik jauh, atau sekat kaca.',
      'Salah: Cultural barrier timbul dari benturan nilai adat, mitos, atau kepercayaan tradisional pasien.',
      'Salah: Gender barrier terjadi saat perbedaan jenis kelamin menghambat pemeriksaan atau keterbukaan pasien.',
      'Benar: Language/semantic barrier muncul akibat pemakaian jargon medis rumit yang gagal dipahami bahasa pasien.',
    ],
  },
  // 10
  {
    topic: 'Penghalang Komunikasi — Perceptual, Cultural & Interpersonal Barrier',
    v: 'Seorang pasien perempuan datang dengan benjolan payudara yang sudah membesar dan berbau, tetapi menolak biopsi serta pengobatan medis karena meyakini benjolan tersebut akibat "kiriman santet tetangga" yang hanya bisa disembuhkan dukun. Penghalang komunikasi dokter-pasien apakah yang paling menonjol pada kasus ini?',
    o: [
      'Language barrier',
      'Organizational barrier',
      'Physical barrier',
      'Cultural barrier',
      'Gender barrier',
    ],
    c: 3,
    e: 'Keyakinan adat, kepercayaan spiritual, dan konsep sakit supranatural (santet/guna-guna) merupakan bentuk Cultural barrier (hambatan budaya) dalam komunikasi dokter-pasien.',
    oe: [
      'Salah: Language barrier menyangkut perbedaan bahasa atau penggunaan jargon medis sulit.',
      'Salah: Organizational barrier tidak termasuk tujuh hambatan komunikasi dokter-pasien klasik.',
      'Salah: Physical barrier berupa gangguan suara bising, jarak, atau halangan fisik ruangan.',
      'Benar: Cultural barrier terjadi karena perbedaan sistem keyakinan budaya mengenai penyebab penyakit (mistis vs biomedis).',
      'Salah: Gender barrier bila pasien menolak diperiksa karena perbedaan jenis kelamin dengan dokter.',
    ],
  },
  // 11
  {
    topic: 'Penghalang Komunikasi — Interpersonal, Emotional & Gender',
    v: 'Seorang remaja putri datang dengan keluhan keputihan berulang disertai nyeri berkemih. Namun karena malu dan takut dimarahi, ia sengaja menyembunyikan riwayat hubungan seksual di luar nikah, sementara dokter juga langsung terburu-buru menulis resep tanpa menggali riwayat secara empatik dan privat. Hambatan komunikasi apakah yang terjadi?',
    o: [
      'Cultural barrier',
      'Interpersonal barrier',
      'Perceptual barrier',
      'Physical barrier',
      'Language barrier',
    ],
    c: 1,
    e: 'Interpersonal barrier (hambatan interpersonal) terjadi bila pasien tidak terbuka/tidak jujur dalam menyampaikan data klinis dan dokter gagal menciptakan rasa aman untuk menggali informasi tersebut.',
    oe: [
      'Salah: Cultural barrier berkaitan dengan adat istiadat atau kepercayaan mistis tentang penyakit.',
      'Benar: Interpersonal barrier timbul saat pasien menyembunyikan riwayat sensitif dan dokter gagal membangun kedekatan untuk menggali fakta.',
      'Salah: Perceptual barrier adalah perbedaan persepsi/penafsiran makna atas suatu informasi kesehatan.',
      'Salah: Physical barrier berupa gangguan lingkungan fisik seperti kebisingan atau sekat.',
      'Salah: Language barrier menyangkut jargon medis atau bahasa daerah yang berbeda.',
    ],
  },
  // 12
  {
    topic: 'Protokol Breaking Bad News — SPIKES',
    v: 'Dokter akan menyampaikan hasil biopsi karsinoma nasofaring stadium lanjut kepada seorang pasien laki-laki 52 tahun beserta istrinya. Sebelum memberitahukan diagnosis, dokter terlebih dahulu meminta pasien menceritakan apa yang ia ketahui dan pahami mengenai keluhannya selama ini. Langkah manakah pada protokol SPIKES yang sedang dilakukan dokter?',
    o: [
      'Assessing patient Perception',
      'Addressing Emotions with empathic responses',
      'Giving Knowledge and information',
      'Setting up the interview',
      'Obtaining the patient Invitation',
    ],
    c: 0,
    e: 'Protokol SPIKES: S (Setting up — ruang privat, libatkan keluarga bila bersedia), P (Perception — tanyakan pemahaman pasien sejauh ini), I (Invitation — tanyakan sejauh mana pasien ingin tahu detail), K (Knowledge — sampaikan kabar buruk bertahap tanpa jargon), E (Emotions — validasi empatik), S (Strategy & summary).',
    oe: [
      'Benar: Perception (P) menilai pemahaman dan ekspektasi awal pasien mengenai penyakitnya sebelum kabar buruk disampaikan.',
      'Salah: Emotions (E) dilakukan sesudah berita buruk disampaikan untuk merespons reaksi emosional pasien dengan empati.',
      'Salah: Knowledge (K) adalah tahap penyampaian fakta diagnosis secara bertahap dengan bahasa sederhana.',
      'Salah: Setting up merupakan tahap persiapan ruang konsultasi yang tenang, privat, dan posisi duduk sejajar sebelum wawancara dimulai.',
      'Salah: Invitation (I) menanyakan izin seberapa detail pasien ingin mengetahui informasi diagnosis dan prognosisnya.',
    ],
  },
  // 13
  {
    topic: 'Protokol SPIKES — Invitation vs Knowledge',
    v: 'Setelah menyiapkan ruang konsultasi yang tenang dan mengetahui bahwa pasien menduga benjolan di lehernya hanya radang biasa, dokter bertanya: "Bapak, hasil laboratorium patologi sudah keluar. Apakah Bapak ingin saya jelaskan secara rinci sekarang, atau Bapak ingin membicarakan garis besarnya saja sambil didampingi putra Bapak?" Tahap SPIKES apakah pertanyaan tersebut?',
    o: [
      'Setting up',
      'Perception',
      'Invitation',
      'Knowledge',
      'Strategy and summary',
    ],
    c: 2,
    e: 'Menanyakan sejauh mana pasien siap menerima detail berita medis dan siapa yang ingin dilibatkan merupakan tahap I (Invitation) dalam protokol SPIKES.',
    oe: [
      'Salah: Setting up fokus pada kesiapan tempat privat, waktu cukup, dan kenyamanan fisik konsultasi.',
      'Salah: Perception menggali apa yang sudah diketahui dan diduga pasien tentang penyakitnya.',
      'Benar: Invitation (I) memberi kesempatan pasien menentukan kadar detail informasi yang siap ia terima saat itu.',
      'Salah: Knowledge (K) baru dilakukan setelah pasien menyatakan siap mendengar informasi diagnosis.',
      'Salah: Strategy and summary dilakukan di akhir sesi untuk merangkum rencana tindak lanjut.',
    ],
  },
  // 14
  {
    topic: 'Prinsip Kedokteran Keluarga — Koordinatif vs Kolaboratif',
    v: 'Seorang dokter keluarga menangani pasien usia 62 tahun dengan DM tipe 2 komplikasi neuropati, ulkus pedis, dan depresi ringan. Dokter keluarga aktif bekerja sama dengan dokter spesialis penyakit dalam untuk kendali glikemik, spesialis bedah untuk debridement luka, ahli gizi, serta psikiater dalam satu rencana asuhan terpadu. Prinsip pelayanan kedokteran keluarga apakah yang terutama ditunjukkan?',
    o: [
      'Kolaboratif',
      'Holistik',
      'Koordinatif',
      'Kontinyu',
      'Komprehensif',
    ],
    c: 2,
    e: 'Dalam 5 prinsip kedokteran keluarga: Koordinatif (KoorDInatif = meDIs) adalah koordinasi kerja sama antar-profesi medis/kesehatan (spesialis, ahli gizi, perawat). Sedangkan Kolaboratif (KoLaboratif = keLuarga) adalah kemitraan aktif dengan pasien dan keluarganya.',
    oe: [
      'Salah: Kolaboratif adalah pelibatan aktif pasien beserta anggota keluarganya dalam pengambilan keputusan dan perawatan di rumah.',
      'Salah: Holistik berfokus memandang pasien secara utuh dari aspek biopsikososial dan spiritual.',
      'Benar: Koordinatif menonjol saat dokter keluarga mengoordinasikan rujukan serta asuhan bersama antartenaga/spesialis medis lain.',
      'Salah: Kontinyu menekankan kesinambungan follow-up perawatan pasien dalam jangka panjang.',
      'Salah: Komprehensif mencakup spektrum upaya promosi, prevensi, kurasi, hingga rehabilitasi.',
    ],
  },
  // 15
  {
    topic: 'Prinsip Kedokteran Keluarga — Kolaboratif & Komprehensif',
    v: 'Untuk mencegah kekambuhan asma bronkial seorang anak SD, dokter keluarga tidak hanya meresepkan obat pelega napas, tetapi melibatkan kedua orang tua dan kakak pasien untuk bersepakat membersihkan debu kasur rutin, mengganti karpet wol, dan memantau buku harian puncak ekspirasi anak di rumah. Prinsip kedokteran keluarga apakah yang paling tepat menggambarkan kemitraan dengan keluarga ini?',
    o: [
      'Episodik',
      'Kolaboratif',
      'Sekunder',
      'Fragmented care',
      'Koordinatif',
    ],
    c: 1,
    e: 'Kolaboratif (KoLaboratif = keLuarga) adalah prinsip bekerja sama secara aktif dengan pasien dan seluruh anggota keluarga sebagai mitra perawatan.',
    oe: [
      'Salah: Episodik justru bertentangan dengan kedokteran keluarga yang bersifat kontinyu.',
      'Benar: Kolaboratif berarti dokter menggandeng pasien dan keluarganya langsung dalam menjalankan rencana pengendalian penyakit di rumah.',
      'Salah: Pelayanan kedokteran keluarga berada pada tingkat primer yang komprehensif.',
      'Salah: Fragmented care merupakan layanan terpisah-pisah yang dihindari dalam layanan primer terintegrasi.',
      'Salah: Koordinatif merujuk pada kerja sama antardokter atau antar-tenaga kesehatan multidisiplin.',
    ],
  },
  // 16
  {
    topic: 'Prinsip Kedokteran Keluarga — Holistik, Komprehensif & Kontinyu',
    v: 'Pasien lansia pasca stroke iskemik datang kontrol rutin ke klinik pratama tiap bulan selama 3 tahun terakhir. Setiap kunjungan, dokter tidak hanya mengevaluasi tekanan darah dan kelumpuhan, tetapi juga memberikan edukasi diet rendah garam (promotif), vaksinasi influenza tahunan (preventif), penyesuaian antihipertensi (kuratif), dan melatih ambulasi mandiri (rehabilitatif). Prinsip manakah yang paling menggambarkan spektrum upaya tersebut?',
    o: [
      'Pelayanan tersier subspesialistik',
      'Pelayanan komprehensif',
      'Pelayanan koordinatif',
      'Pelayanan karitatif',
      'Pelayanan akut episodik',
    ],
    c: 1,
    e: 'Pelayanan Komprehensif mencakup seluruh tingkat upaya pencegahan dan pengobatan (promotif, preventif, kuratif, dan rehabilitatif) secara paripurna, sedangkan kesinambungan kontrol selama 3 tahun mencerminkan prinsip Kontinyu.',
    oe: [
      'Salah: Dokter keluarga memberikan layanan primer, bukan tersier subspesialistik.',
      'Benar: Komprehensif berarti layanan mencakup keempat ranah lengkap yaitu promotif, preventif, kuratif, dan rehabilitatif.',
      'Salah: Koordinatif menekankan jejaring rujukan antar-profesi medis, bukan cakupan jenis upaya promotif-rehabilitatif.',
      'Salah: Karitatif bermakna bantuan sosial amal, bukan istilah prinsip baku kedokteran keluarga.',
      'Salah: Akut episodik hanya menangani keluhan sesaat tanpa tindak lanjut berkelanjutan.',
    ],
  },
  // 17
  {
    topic: 'Level of Prevention — Primordial Prevention',
    v: 'Pemerintah menerbitkan regulasi nasional penerapan cukai tinggi pada minuman berpemanis dalam kemasan serta mewajibkan larangan total iklan rokok di seluruh area sekolah dasar demi mencegah terbentuknya kebiasaan faktor risiko gaya hidup pada generasi anak yang masih sehat. Upaya ini termasuk tingkat pencegahan apakah?',
    o: [
      'Tertiary prevention',
      'Tertiary prevention',
      'Secondary prevention',
      'Primary prevention',
      'Primordial prevention',
    ],
    c: 4,
    e: 'Primordial prevention bertujuan mencegah munculnya paparan/faktor risiko itu sendiri pada populasi sehat pada level struktural, kebijakan publik, ekonomi, atau lingkungan (misalnya cukai minuman manis, perda kawasan tanpa rokok, regulasi lingkungan).',
    oe: [
      'Salah: Disability limitation mencegah komplikasi lanjut pada pasien yang telah terdiagnosis sakit.',
      'Salah: Rehabilitation memulihkan fungsi pasca kecacatan akibat penyakit.',
      'Salah: Secondary prevention menyasar skrining dan terapi dini pada kelompok yang sudah berisiko tinggi/bergejala awal.',
      'Salah: Specific protection ditujukan melindungi individu sehat terhadap agen spesifik (misalnya imunisasi, helm, kelambu) bukan regulasi hulu faktor risiko.',
      'Benar: Primordial prevention mencegah terbentuknya faktor risiko sejak tingkat kebijakan/lingkungan sebelum faktor risiko diadopsi populasi.',
    ],
  },
  // 18
  {
    topic: 'Level of Prevention — Primary (Health Promotion vs Specific Protection)',
    v: 'Di sebuah SD di daerah endemis difteri, tim puskesmas yang datang mendapati seluruh siswa kelas 1 dalam keadaan sehat walafiat dan langsung menyuntikkan vaksin Td dan MR sesuai jadwal BIAS agar tubuh anak membentuk antibodi spesifik. Tindakan imunisasi ini tergolong dalam tingkat pencegahan?',
    o: [
      'Tertiary prevention',
      'Primordial prevention',
      'Primary prevention',
      'Primary prevention',
      'Secondary prevention',
    ],
    c: 2,
    e: 'Primary prevention diberikan kepada individu SEHAT. Imunisasi, penggunaan APD, pemberian tablet tambah darah profilaksis, atau pemakaian kelambu berinsektisida termasuk Specific Protection (perlindungan khusus) terhadap penyakit tertentu.',
    oe: [
      'Salah: Tertiary prevention mencegah kecacatan pada penderita yang sudah sakit secara klinis.',
      'Salah: Primordial prevention mencegah terciptanya faktor risiko sosial/lingkungan lewat kebijakan hulu.',
      'Benar: Specific Protection pada tahap pencegahan primer memberikan perlindungan spesifik (vaksin) pada individu sehat terhadap kuman tertentu.',
      'Salah: Health Promotion lebih bersifat umum untuk meningkatkan derajat kesehatan (gizi seimbang, olahraga, sanitasi umum).',
      'Salah: Secondary prevention bertujuan deteksi dini dan pengobatan segera pada individu yang sudah mulai terinfeksi/sakit.',
    ],
  },
  // 19
  {
    topic: 'Level of Prevention — Secondary Prevention',
    v: 'Dokter puskesmas melakukan pemeriksaan inspeksi visual asam asetat (IVA) pada 150 wanita usia subur yang tampak sehat tanpa keluhan perdarahan, lalu merujuk 6 peserta dengan hasil IVA positif lesi prakanker untuk dilakukan krioterapi segera agar tidak berkembang menjadi kanker serviks invasif. Tindakan IVA + krioterapi dini tersebut merupakan?',
    o: [
      'Primary prevention',
      'Primordial prevention',
      'Secondary prevention',
      'Tertiary prevention',
      'Primary prevention',
    ],
    c: 2,
    e: 'Skrining (IVA, mammografi, pap smear, penelusuran kontak TCM TB) diikuti pengobatan dini pada kasus positif prakanker/stadium awal termasuk Secondary Prevention (Early Diagnosis & Prompt Treatment).',
    oe: [
      'Salah: Health Promotion berupa penyuluhan kespro umum sebelum dilakukan deteksi dini.',
      'Salah: Primordial prevention merupakan intervensi kebijakan/lingkungan sebelum muncul faktor risiko.',
      'Benar: Skrining IVA mendeteksi lesi prakanker sedini mungkin dan krioterapi segera menghentikan progresi ke kanker invasif (Secondary prevention).',
      'Salah: Tertiary prevention ditujukan pada pasien yang telah mengalami kanker serviks lanjut untuk membatasi kecacatan atau rehabilitasi.',
      'Salah: Specific Protection untuk kanker serviks adalah vaksinasi HPV, bukan tes skrining IVA.',
    ],
  },
  // 20
  {
    topic: 'Level of Prevention — Tertiary (Disability Limitation vs Rehabilitation)',
    v: 'Seorang pasien DM tipe 2 selama 10 tahun telah mengalami neuropati perifer dengan penurunan sensasi telapak kaki namun belum memiliki luka. Dokter meresepkan alas kaki khusus ortopedik diabetes dan mengajarkan pemeriksaan kaki harian memakai cermin agar tidak terbentuk ulkus diabetikum yang berujung amputasi. Tindakan ini termasuk?',
    o: [
      'Primary prevention',
      'Secondary prevention',
      'Tertiary prevention',
      'Tertiary prevention',
      'Primary prevention',
    ],
    c: 3,
    e: 'Disability limitation (pembatasan kecacatan) diberikan kepada pasien yang SUDAH sakit dengan komplikasi awal (neuropati DM) untuk mencegah progresi menuju kecacatan berat (ulkus, gangren, amputasi). Rehabilitation dilakukan bila kecacatan sudah telanjur terjadi (misal latihan berjalan memakai kaki palsu pasca amputasi).',
    oe: [
      'Salah: Health Promotion dilakukan sebelum individu menderita diabetes atau komplikasinya.',
      'Salah: Secondary prevention adalah skrining gula darah pada orang asimtomatik untuk diagnosis dini DM.',
      'Salah: Rehabilitation ditujukan untuk memulihkan fungsi setelah kecacatan terjadi (misal terapi okupasi pasca stroke atau amputasi).',
      'Benar: Pasien sudah mengalami penyakit dan neuropati; alas kaki ortopedik bertujuan membatasi progresi menuju ulkus dan amputasi (Disability limitation).',
      'Salah: Specific Protection diberikan pada individu sehat untuk mencegah timbulnya penyakit.',
    ],
  },
  // 21
  {
    topic: 'Faktor Perilaku Kesehatan Lawrence Green — Predisposisi, Pemungkin, Penguat',
    v: 'Di sebuah kecamatan, pengetahuan ibu tentang pentingnya imunisasi dasar sudah sangat baik dan jarak ke puskesmas dekat serta gratis. Namun cakupan imunisasi tetap rendah karena para suami dan tokoh adat setempat melarang ibu membawa bayi ke posyandu akibat isu miring kehalalan vaksin. Menurut teori Lawrence Green, faktor apakah yang menjadi penghambat utama?',
    o: [
      'Faktor biologis herediter',
      'Faktor pemungkin',
      'Faktor geografis absolut',
      'Faktor penguat',
      'Faktor predisposisi',
    ],
    c: 3,
    e: 'Teori Lawrence Green membagi determinan perilaku menjadi: (1) Predisposing (pengetahuan, sikap, keyakinan, tradisi individu); (2) Enabling (ketersediaan faskes, sarana, akses biaya, hukum); (3) Reinforcing (sikap/dukungan keluarga, suami, tokoh masyarakat, tokoh agama, petugas).',
    oe: [
      'Salah: Faktor genetik/biologis tidak masuk dalam tiga kategori determinan perilaku Lawrence Green.',
      'Salah: Faktor pemungkin (akses jarak dekat dan layanan gratis) juga sudah tersedia.',
      'Salah: Jarak geografis justru disebutkan dekat sehingga bukan penghambat utama.',
      'Benar: Larangan dari suami dan tokoh adat merupakan sikap orang sekitar yang memengaruhi perilaku (Reinforcing factors).',
      'Salah: Faktor predisposisi (pengetahuan ibu) di soal sudah baik.',
    ],
  },
  // 22
  {
    topic: 'Promosi Kesehatan — 3 Strategi (Advokasi, Bina Suasana, Pemberdayaan)',
    v: 'Angka kematian ibu akibat keterlambatan rujukan di Kabupaten X masih tinggi karena warga kesulitan biaya sewa kendaraan desa saat malam hari. Kepala puskesmas kemudian melakukan lobi formal dengan memaparkan data kasus ke Bupati dan DPRD hingga disahkan Peraturan Daerah tentang anggaran wajib Ambulans Desa di setiap kelurahan. Strategi promosi kesehatan apakah yang dilakukan?',
    o: [
      'Advokasi (Advocacy)',
      'Koersi administratif',
      'Pemberdayaan masyarakat',
      'Gerakan massa',
      'Bina suasana',
    ],
    c: 0,
    e: 'Tiga strategi Promkes: (1) Pemberdayaan (sasaran primer: individu/warga agar mampu mandiri); (2) Bina suasana (sasaran sekunder: tokoh masyarakat, media, organisasi untuk opini kondusif); (3) Advokasi (sasaran tersier: pengambil kebijakan/Bupati/DPRD untuk menghasilkan Perda, SK, atau alokasi anggaran).',
    oe: [
      'Benar: Advokasi menyasar sasaran tersier yaitu pembuat kebijakan (Bupati/DPRD) untuk melahirkan Perda atau dukungan anggaran.',
      'Salah: Koersi administratif bersifat paksaan sepihak, bukan pendekatan advokasi berbasis bukti.',
      'Salah: Pemberdayaan menyasar sasaran primer yaitu masyarakat langsung agar sadar dan mampu berdaya.',
      'Salah: Gerakan massa bukan nama strategi tripartit baku Promosi Kesehatan Kemenkes/WHO.',
      'Salah: Bina suasana menyasar sasaran sekunder seperti tokoh masyarakat atau media lokal guna menciptakan suasana sosial yang mendukung.',
    ],
  },
  // 23
  {
    topic: 'Promosi Kesehatan — Metode Kelompok Kecil (<=15 orang)',
    v: 'Dokter puskesmas hendak melatih 12 kader gizi desa agar mampu terampil memperagakan secara langsung teknik konseling menyusui dan menghadapi penolakan ibu di lapangan dengan membagi mereka memerankan tokoh "ibu menyusui" dan "kader konselor" secara bergantian. Metode edukasi kelompok kecil manakah yang paling tepat diterapkan?',
    o: [
      'Snowballing',
      'Seminar ilmiah',
      'Ceramah (Lecture)',
      'Brainstorming',
      'Role play',
    ],
    c: 4,
    e: 'Metode kelompok kecil (<= 15 orang): FGD (diskusi kelompok terarah), Brainstorming (curah pendapat bebas tanpa kritik), Buzz group (kelompok besar dipecah berdiskusi singkat 2-5 org lalu melapor), Role play (bermain peran menghayati situasi nyata), Simulation game (permainan simulasi). Untuk melatih keterampilan sikap/komunikasi interpersonal langsung, Role play paling efektif.',
    oe: [
      'Salah: Snowballing adalah teknik diskusi berpasangan bertahap membesar, bukan simulasi peran konselor-klien.',
      'Salah: Seminar diperuntukkan bagi kelompok besar dengan latar pendidikan tinggi oleh pakar.',
      'Salah: Ceramah digunakan pada kelompok besar (> 15 orang) dan bersifat satu arah tanpa melatih keterampilan komunikasi.',
      'Salah: Brainstorming hanya untuk menggali ide kreatif sebanyak-banyaknya tanpa melatih simulasi praktik komunikasi.',
      'Benar: Role play melatih peserta kelompok kecil (<= 15 orang) mempraktikkan peran langsung guna meningkatkan empati dan keterampilan konseling.',
    ],
  },
  // 24
  {
    topic: 'Promosi Kesehatan — Pemilihan Media Berdasarkan Sasaran & Hierarki Efektivitas',
    v: 'Seorang dokter puskesmas akan memberikan edukasi tentang pembuatan larutan gula-garam rehidrasi oral di sebuah dusun terpencil yang sebagian besar warga dewasanya tidak bisa membaca (buta huruf). Pilihan media atau alat bantu promosi kesehatan manakah yang paling efektif untuk digunakan?',
    o: [
      'Surat edaran resmi kepala desa',
      'Alat peraga langsung dan demonstrasi',
      'Poster dinding dengan rincian gramasi dalam teks kecil',
      'Leaflet dan booklet bergambar penuh teks instruksi',
      'Artikel edukasi di koran lokal kabupaten',
    ],
    c: 1,
    e: 'Untuk masyarakat buta huruf, media cetak tertulis gagal diterima. Sesuai kerucut efektivitas media promkes: Visual -> Auditorik -> Audio-visual -> Demonstrasi langsung (paling tinggi retensi dan keterampilan praktiknya).',
    oe: [
      'Salah: Surat edaran berbentuk tulisan tidak efektif bagi sasaran non-literat.',
      'Benar: Demonstrasi langsung dengan alat peraga nyata dan komunikasi lisan menempati puncak efektivitas terutama bagi warga buta huruf.',
      'Salah: Poster berfokus pada teks gramasi tidak ramah bagi warga yang tidak dapat membaca.',
      'Salah: Leaflet/booklet berbasis teks sulit dipahami kelompok sasaran buta huruf.',
      'Salah: Koran lokal tidak dapat dibaca oleh kelompok masyarakat buta huruf.',
    ],
  },
  // 25
  {
    topic: 'Promosi Kesehatan — Metode Kelompok Besar (>15) & Perseorangan',
    v: 'Sebanyak 45 ibu balita berkumpul di aula balai desa untuk mengikuti penyuluhan pencegahan diare. Agar seluruh peserta tetap aktif berpendapat sebelum materi ditutup, fasilitator membagi mereka sementara menjadi kelompok kecil beranggotakan 4–5 orang selama 10 menit untuk mendiskusikan kendala air bersih, lalu masing-masing perwakilan menyampaikan kesimpulan ke forum besar. Metode ini disebut?',
    o: [
      'Buzz group',
      'Seminar panel',
      'Konseling individu',
      'Focus Group Discussion murni',
      'Wawancara mendalam',
    ],
    c: 0,
    e: 'Buzz group adalah teknik membagi peserta kelompok besar (> 15 orang) menjadi subkelompok kecil (3–5 orang) berdiskusi singkat ("berdengung") sebelum merangkum hasilnya kembali ke forum pleno.',
    oe: [
      'Benar: Buzz group memecah kelompok besar (> 15 peserta) sementara menjadi kelompok diskusi singkat 4–5 orang lalu hasilnya dibawa ke pleno.',
      'Salah: Seminar panel melibatkan paparan pakar bagi audiens pendidikan tinggi.',
      'Salah: Konseling individu adalah metode perseorangan satu lawan satu di ruang konsultasi.',
      'Salah: FGD murni hanya melibatkan satu kelompok homogen kecil (6–12 orang) tanpa format rapat pleno besar.',
      'Salah: Interview adalah metode perseorangan untuk menggali alasan perilaku seseorang secara privat.',
    ],
  },
  // 26
  {
    topic: 'PHBS Rumah Tangga & 12 Indikator PIS-PK (IKS)',
    v: 'Dari hasil pendataan Program Indonesia Sehat dengan Pendekatan Keluarga (PIS-PK) pada 100 rumah tangga di RW 02, didapatkan 45 keluarga memiliki Indeks Keluarga Sehat (IKS) > 0,80; 35 keluarga memiliki IKS 0,50–0,80; dan 20 keluarga memiliki IKS < 0,50. Bagaimanakah kategori status keluarga bagi 35 rumah tangga dengan IKS 0,50–0,80 tersebut?',
    o: [
      'Keluarga Mandiri',
      'Keluarga Pra-Sehat',
      'Keluarga Sehat',
      'Keluarga Rawan Bencana',
      'Keluarga Tidak Sehat',
    ],
    c: 1,
    e: 'Interpretasi Indeks Keluarga Sehat (IKS) 12 indikator PIS-PK: > 0,800 = Keluarga Sehat; 0,500 – 0,800 = Keluarga Pra-Sehat; < 0,500 = Keluarga Tidak Sehat.',
    oe: [
      'Salah: Keluarga Mandiri adalah strata kelembagaan atau posyandu, bukan skor IKS.',
      'Benar: Skor IKS antara 0,500 hingga 0,800 diklasifikasikan sebagai Keluarga Pra-Sehat.',
      'Salah: Keluarga Sehat mensyaratkan skor IKS di atas 0,800.',
      'Salah: Keluarga Rawan Bencana bukan kategori skor IKS PIS-PK.',
      'Salah: Keluarga Tidak Sehat memiliki skor IKS kurang dari 0,500.',
    ],
  },
  // 27
  {
    topic: '10 Indikator PHBS Rumah Tangga',
    v: 'Sebuah keluarga yang terdiri atas ayah, ibu, dan dua anak balita telah melakukan persalinan di faskes, memberi ASI eksklusif, menimbang balita tiap bulan, menggunakan air bersih, mencuci tangan dengan air mengalir dan sabun, memakai jamban sehat, memberantas jentik seminggu sekali, dan rutin beraktivitas fisik. Namun ayah masih merokok di teras rumah dan keluarga jarang makan buah/sayur karena mahal. Berapa indikator PHBS Rumah Tangga yang BELUM terpenuhi?',
    o: [
      '2 indikator saja',
      '3 indikator',
      '4 indikator',
      '1 indikator saja',
      'Seluruh 10 indikator sudah terpenuhi',
    ],
    c: 0,
    e: '10 indikator PHBS Tatanan Rumah Tangga: (1) Persalinan ditolong nakes, (2) ASI eksklusif, (3) Menimbang bayi/balita, (4) Air bersih, (5) CTPS air mengalir+sabun, (6) Jamban sehat, (7) Memberantas jentik, (8) Makan buah & sayur tiap hari, (9) Aktivitas fisik tiap hari, (10) Tidak merokok di dalam rumah (termasuk area rumah tinggal berisiko paparan asap ke balita). Di soal ada 2 indikator bermasalah: tidak merokok dan konsumsi buah-sayur.',
    oe: [
      'Benar: 8 indikator sudah terpenuhi, sedangkan 2 indikator PHBS RT (makan buah dan sayur setiap hari serta tidak merokok di rumah) belum terpenuhi.',
      'Salah: delapan komponen lain telah dijalankan oleh keluarga tersebut.',
      'Salah: hanya dua komponen PHBS RT yang belum terpenuhi pada skenario.',
      'Salah: masih terdapat dua perilaku yang belum memenuhi standar yakni merokok di lingkungan rumah dan kurang konsumsi buah-sayur.',
      'Salah: tidak merokok serta konsumsi buah dan sayur harian termasuk bagian wajib dari 10 indikator PHBS Rumah Tangga.',
    ],
  },
  // 28
  {
    topic: 'Stage of Grief — DABDA',
    v: 'Seorang pasien laki-laki 42 tahun baru saja mendapat kabar bahwa kedua ginjalnya mengalami gagal ginjal kronis stadium 5 dan harus cuci darah seumur hidup. Ia berkata pelan kepada dokter: "Saya tidak percaya ini terjadi pada saya. Hasil lab laboratorium Bapak pasti tertukar dengan pasien lain, badan saya masih terasa sehat-sehat saja!" Tahap berduka Kubler-Ross manakah yang dialami pasien?',
    o: [
      'Depression',
      'Bargaining',
      'Anger',
      'Denial',
      'Acceptance',
    ],
    c: 3,
    e: 'Lima tahap berduka Kubler-Ross (DABDA): Denial (menyangkal/menganggap hasil salah), Anger (marah ke Tuhan/dokter/diri sendiri), Bargaining (tawar-menawar doa atau penundaan syarat), Depression (putus asa, menarik diri), Acceptance (menerima kenyataan dan beradaptasi).',
    oe: [
      'Salah: Depression berupa kesedihan mendalam, kehilangan minat, atau keputusasaan.',
      'Salah: Bargaining ditunjukkan lewat upaya tawar-menawar, misalnya berjanji berubah jika penyakit ditunda.',
      'Salah: Anger diekspresikan melalui kemarahan atau penyalahan terhadap dokter, keluarga, atau takdir.',
      'Benar: Denial ditandai penolakan terhadap fakta diagnosis dengan menganggap hasil lab keliru atau tertukar.',
      'Salah: Acceptance adalah fase berdamai dengan kondisi dan bersedia menjalani rencana terapi.',
    ],
  },
  // 29
  {
    topic: 'Stage of Grief — Bargaining vs Anger',
    v: 'Pasien wanita 39 tahun dengan kanker payudara stadium IV yang sebelumnya sangat marah pada dokter kini mulai berkata lirih: "Ya Tuhan, sembuhkanlah saya barang dua tahun saja agar saya sempat melihat anak bungsu saya lulus SMA, setelah itu saya ikhlas pergi dan berjanji akan bersedekah setiap hari." Pasien saat ini berada pada fase?',
    o: [
      'Anger',
      'Bargaining',
      'Acceptance',
      'Denial',
      'Depression',
    ],
    c: 1,
    e: 'Bargaining (tawar-menawar) ditandai upaya membuat perjanjian/syarat dengan Tuhan, diri sendiri, atau dokter demi memperoleh perpanjangan waktu atau keringanan nasib.',
    oe: [
      'Salah: Anger adalah fase kemarahan sebelumnya yang kini telah bergeser menjadi negosiasi.',
      'Benar: Bargaining terlihat dari kalimat tawar-menawar meminta tambahan waktu 2 tahun dengan janji berbuat kebaikan.',
      'Salah: Acceptance menunjukkan ketenangan menerima kenyataan tanpa syarat tambahan.',
      'Salah: Denial berupa penyangkalan awal bahwa penyakitnya tidak nyata atau salah diagnosis.',
      'Salah: Depression memunculkan rasa sedih berat dan menarik diri tanpa tawar-menawar.',
    ],
  },
  // 30
  {
    topic: 'Stages of Change (Prochaska) — Contemplation vs Preparation',
    v: 'Seorang ibu berusia 50 tahun dengan obesitas grade II berkata saat konseling: "Saya sadar berat badan ini membuat lutut saya makin nyeri dan gula darah naik. Saya ingin sekali memulai diet, tetapi bulan ini anak saya mau menikah jadi saya belum menyusun menu maupun jadwal olahraga apa pun." Tahap perubahan perilaku apakah yang sedang dijalani pasien?',
    o: [
      'Contemplation',
      'Maintenance',
      'Action',
      'Precontemplation',
      'Preparation',
    ],
    c: 0,
    e: 'Dalam skema Stages of Change (`Pre Ce Per A Man`): Precontemplation (niat -, rencana -), Contemplation (niat +, rencana konkret -), Preparation (niat +, rencana konkret +, aksi -), Action (aksi nyata + < 6 bln), Maintenance (aksi konsisten >= 6 bln).',
    oe: [
      'Benar: Contemplation ditandai sudah muncul niat dan kesadaran bahaya, namun belum ada perencanaan langkah konkret.',
      'Salah: Maintenance berarti perubahan perilaku telah dipertahankan stabil dalam jangka panjang (>= 6 bulan).',
      'Salah: Action berarti pasien sudah aktif menjalankan perubahan perilaku.',
      'Salah: Precontemplation belum menyadari masalah atau tidak memiliki niat berubah sama sekali.',
      'Salah: Preparation mensyaratkan pasien sudah membuat rencana aksi spesifik (misalnya sudah mendaftar klub senam atau menyiapkan menu).',
    ],
  },
  // 31
  {
    topic: 'Stages of Change — Action vs Maintenance & Relaps',
    v: 'Seorang pria 44 tahun perokok kronis berhasil berhenti total merokok selama 9 bulan terakhir setelah mengikuti klinik berhenti merokok. Saat menghadiri reuni kantor pekan ini, seluruh temannya merokok sehingga ia kembali merokok 1 bungkus sehari lagi. Peristiwa kembalinya perilaku lama sesudah sempat berada di tahap Maintenance disebut?',
    o: [
      'Relapse',
      'Preparation',
      'Action',
      'Amotivasi primer',
      'Precontemplation',
    ],
    c: 0,
    e: 'Setelah berhenti merokok > 6 bulan (Maintenance), kembalinya kebiasaan merokok disebut Relapse. Dokter keluarga harus menormalisasi relapse sebagai bagian siklus belajar dan membimbing pasien kembali ke Preparation/Action tanpa menghakimi.',
    oe: [
      'Benar: Relapse adalah kembalinya perilaku tidak sehat setelah sebelumnya sempat menjalankan perubahan pada tahap Action/Maintenance.',
      'Salah: Preparation adalah penyusunan rencana menjelang upaya berhenti.',
      'Salah: Action merujuk periode awal keberhasilan perubahan (< 6 bulan).',
      'Salah: Amotivasi adalah tidak adanya dorongan motivasi, bukan nama fase kembalinya kebiasaan.',
      'Salah: Precontemplation adalah tahap awal sebelum pernah memiliki niat berhenti.',
    ],
  },
  // 32
  {
    topic: 'Teori Motivasi (SDT) — Otonom, Terkontrol & Amotivasi',
    v: 'Dua pasien hipertensi sama-sama meminum amlodipin tiap pagi. Pasien A minum karena merasa obat itu menjaga dirinya tetap sehat demi merawat cucunya dengan tenang, sedangkan pasien B minum semata-mata karena takut gajinya dipotong mandor pabrik dan sering dimarahi istrinya. Jenis motivasi yang dimiliki Pasien A dan Pasien B berturut-turut adalah?',
    o: [
      'Amotivasi dan Motivasi otonom',
      'Motivasi terkontrol dan Motivasi otonom',
      'Amotivasi dan Motivasi terkontrol',
      'Motivasi otonom dan Motivasi terkontrol',
      'Motivasi otonom dan Amotivasi',
    ],
    c: 3,
    e: 'Self-Determination Theory membedakan: Motivasi Otonom (berasal dari kesadaran dan nilai internal diri sendiri sehingga bertahan lama), Motivasi Terkontrol (didorong tekanan eksternal, ancaman hukuman, atau hadiah), dan Amotivasi (tidak ada niat/dorongan melakukan).',
    oe: [
      'Salah: keduanya memiliki dorongan untuk bertindak sehingga tidak tergolong Amotivasi.',
      'Salah: urutannya terbalik; Pasien A berdasar nilai internal sedangkan Pasien B karena tekanan eksternal.',
      'Salah: Pasien A memiliki kesadaran internal tinggi sehingga tergolong Motivasi Otonom.',
      'Benar: Pasien A memiliki Motivasi Otonom (kesadaran internal menjaga kesehatan), sedangkan Pasien B digerakkan Motivasi Terkontrol (takut hukuman/omelan).',
      'Salah: Pasien B tetap minum obat karena faktor eksternal, bukan Amotivasi.',
    ],
  },
  // 33
  {
    topic: 'Health Belief Model — Self-Efficacy vs Perceived Barriers',
    v: 'Seorang pasien DM tipe 2 berusia 56 tahun memahami benar bahwa jika gula darahnya tidak terkontrol ia bisa mengalami kebutaan dan cuci darah, serta ia percaya olahraga lari pagi dan diet teratur bermanfaat menstabilkan gula darahnya. Namun ia tidak kunjung memulai karena merasa dirinya tidak sanggup menahan lapar dan tidak yakin mampu konsisten berlari setiap pagi. Komponen Health Belief Model manakah yang paling lemah?',
    o: [
      'Self-efficacy',
      'Cues to action',
      'Perceived benefits',
      'Perceived severity',
      'Perceived susceptibility',
    ],
    c: 0,
    e: '6 komponen Health Belief Model: Susceptibility (kerentanan kena), Severity (keparahan akibat), Benefits (manfaat tindakan), Barriers (hambatan biaya/waktu/akses), Self-efficacy (keyakinan diri sendiri mampu melakukan perilaku tersebut), dan Cues to action (pemicu langsung bertindak).',
    oe: [
      'Benar: Self-efficacy adalah keyakinan kemampuan diri sendiri untuk mengeksekusi dan mempertahankan perubahan perilaku.',
      'Salah: Cues to action berupa pemicu eksternal/internal mendadak (misal tetangga wafat akibat komplikasi DM).',
      'Salah: Perceived benefits (keyakinan manfaat olahraga dan diet) sudah diakui pasien.',
      'Salah: Perceived severity (kesadaran bahaya komplikasi berat) telah dipahami dengan baik oleh pasien.',
      'Salah: Perceived susceptibility dan severity pasien sudah tinggi karena ia tahu risiko kebutaan dan cuci darah.',
    ],
  },
  // 34
  {
    topic: 'Health Belief Model — Cues to Action',
    v: 'Selama bertahun-tahun, seorang pria 50 tahun dengan dislipidemia dan perokok menolak berhenti merokok maupun mengonsumsi statin meski sudah sering dinasihati dokter. Kemarin sahabat karibnya yang seumuran mendadak meninggal akibat serangan jantung akut, sehingga pagi ini ia langsung datang ke puskesmas meminta dicek profil lipid dan ikut klinik berhenti merokok. Peristiwa meninggalnya sahabat tersebut berfungsi sebagai?',
    o: [
      'Perceived barriers',
      'Self-efficacy',
      'Enabling factor',
      'Perceived benefits',
      'Cues to action',
    ],
    c: 4,
    e: 'Cues to action adalah peristiwa pemicu langsung (baik gejala fisik mendadak, kampanye media, maupun kejadian pada orang terdekat) yang menggerakkan niat lama menjadi tindakan nyata.',
    oe: [
      'Salah: Perceived barriers adalah rintangan biaya, efek samping, atau waktu.',
      'Salah: Self-efficacy adalah rasa percaya diri mampu menjalankan terapi.',
      'Salah: Enabling factor adalah istilah teori Lawrence Green untuk ketersediaan sarana/biaya, bukan HBM.',
      'Salah: Perceived benefits adalah penilaian keuntungan klinis dari perubahan gaya hidup.',
      'Benar: Kematian mendadak sahabat karib bertindak sebagai pemicu langsung (Cues to action) yang menginisiasi perubahan perilaku.',
    ],
  },
  // 35
  {
    topic: 'Health Belief Model — Perceived Severity vs Susceptibility',
    v: 'Seorang remaja putri menolak melakukan vaksinasi HPV karena menurutnya "penyakit menular atau kanker rahim memang ada, tetapi kalaupun terkena paling hanya keputihan ringan biasa seperti radang biasa yang gampang diobati antibiotik warung". Komponen Health Belief Model apakah yang rendah pada pasien tersebut?',
    o: [
      'Perceived barriers',
      'Cues to action',
      'Self-efficacy',
      'Perceived severity',
      'Perceived susceptibility',
    ],
    c: 3,
    e: 'Perceived severity menilai seberapa serius atau parah konsekuensi suatu penyakit di mata individu. Menganggap kanker serviks hanya seperti keputihan ringan menunjukkan rendahnya Perceived severity.',
    oe: [
      'Salah: Perceived barriers berkaitan dengan hambatan biaya, jarak, atau rasa nyeri suntikan vaksin.',
      'Salah: Cues to action adalah pemicu langsung yang mendorong pasien segera bertindak.',
      'Salah: Self-efficacy adalah keyakinan pasien mampu datang dan menyelesaikan seri vaksinasi.',
      'Benar: Meremehkan dampak klinis dan bahaya fatal suatu penyakit mencerminkan rendahnya Perceived severity.',
      'Salah: Perceived susceptibility berfokus pada keyakinan apakah dirinya berisiko tertular/terkena, bukan tingkat keparahannya.',
    ],
  },
  // 36
  {
    topic: 'Family Assessment — Interpretasi Family APGAR',
    v: 'Seorang dokter keluarga menilai fungsi keluarga pada pasien skizofrenia dalam masa remisi menggunakan instrumen Family APGAR. Skor yang diperoleh pasien adalah: Adaptation = 1, Partnership = 1, Growth = 1, Affection = 1, Resolve = 1 (total skor 5). Bagaimanakah interpretasi fungsi keluarga pasien berdasarkan skor tersebut?',
    o: [
      'Disfungsi keluarga ringan',
      'Tidak dapat dinilai dengan APGAR',
      'Keluarga sangat fungsional',
      'Disfungsi keluarga sedang',
      'Disfungsi keluarga berat',
    ],
    c: 3,
    e: 'Interpretasi skor Family APGAR (0–10): 8–10 = Fungsional tinggi (sangat fungsional); 4–7 = Disfungsi sedang; 0–3 = Disfungsi berat. Skor total 5 masuk kategori disfungsi keluarga sedang.',
    oe: [
      'Salah: Klasifikasi baku Family APGAR membagi menjadi Fungsional tinggi (8–10), Disfungsi sedang (4–7), dan Disfungsi berat (0–3).',
      'Salah: Family APGAR dapat digunakan menilai persepsi fungsi dukungan keluarga pasien psikiatri stabil.',
      'Salah: Keluarga sangat fungsional memiliki rentang skor APGAR 8–10.',
      'Benar: Total skor Family APGAR 5 berada dalam rentang 4–7 yang menunjukkan disfungsi keluarga sedang.',
      'Salah: Disfungsi keluarga berat memiliki total skor 0–3.',
    ],
  },
  // 37
  {
    topic: 'Family Assessment — Family Circle vs Genogram',
    v: 'Dalam penelusuran kasus tuberkulosis paru BTA positif serta skabies berulang di sebuah rumah padat penghuni yang dihuni tiga keluarga sekaligus beserta pengasuh anak, dokter keluarga menggambar diagram lingkaran untuk memetakan kedekatan relasi spasial-emosional serta cakupan individu yang tertular penyakit infeksius di rumah tersebut. Instrumen pengkajian keluarga apakah yang paling spesifik digunakan?',
    o: [
      'Family Lifeline',
      'Family APGAR',
      'Family Circle',
      'Indeks Barthel',
      'Genogram',
    ],
    c: 2,
    e: 'Genogram memetakan silsilah dan pola pewarisan penyakit genetik/kronis lintas >= 3 generasi. Family Circle memetakan lingkaran interaksi sehari-hari anggota rumah tangga dan efektif menilai cakupan penularan penyakit infeksius maupun posisi emosional.',
    oe: [
      'Salah: Family Lifeline mencatat urutan kronologis kejadian stresor hidup pasien sepanjang waktu.',
      'Salah: Family APGAR merupakan kuesioner 5 poin untuk menilai kepuasan fungsi dukungan keluarga.',
      'Benar: Family Circle digunakan untuk memetakan kedekatan interaksi rumah tangga sekaligus mengidentifikasi sebaran penyakit infeksius di keluarga.',
      'Salah: Indeks Barthel adalah instrumen kemandirian aktivitas sehari-hari (ADL) pasien lansia/disabilitas.',
      'Salah: Genogram berfokus pada pohon keluarga >= 3 generasi untuk melacak penyakit herediter/genetik atau kronis lintas generasi.',
    ],
  },
  // 38
  {
    topic: 'Family Assessment — Genogram vs Family Lifeline',
    v: 'Pasien pria 34 tahun datang dengan nyeri kepala migrain kronis yang makin berat sejak 6 bulan lalu. Dokter menggambar garis waktu horizontal mulai tahun 2015 hingga 2026 yang mencatat secara berurutan tahun ia lulus kuliah, menikah, di-PHK saat pandemi, kematian ibunya tahun 2024, dan perceraian awal tahun 2026 untuk melihat keterkaitan stresor hidup dengan eksaserbasi gejala. Instrumen apakah yang dibuat dokter?',
    o: [
      'Family MAP',
      'Genogram 3 generasi',
      'Family Circle',
      'Family Lifeline',
      'Family SCREEM',
    ],
    c: 3,
    e: 'Family Lifeline menggambarkan riwayat kronologis peristiwa kehidupan yang signifikan (krisis, kehilangan, pernikahan, PHK) beserta waktu munculnya gangguan kesehatan untuk menilai dampak stresor terhadap penyakit.',
    oe: [
      'Salah: Family MAP lebih mengacu pada penentuan fungsi klinis dasar atau bukan instrumen kronologis peristiwa.',
      'Salah: Genogram berbentuk bagan silsilah generasi vertikal untuk melihat pola pewarisan penyakit dan struktur keluarga.',
      'Salah: Family Circle berupa diagram lingkaran interaksi kedekatan dan cakupan penularan infeksi dalam rumah.',
      'Benar: Family Lifeline memetakan secara kronologis berbagai peristiwa/stresor kehidupan dan hubungannya dengan munculnya gejala klinis.',
      'Salah: Family SCREEM mengevaluasi enam sumber daya patologis/adaptif keluarga (Social, Cultural, Religious, Economic, Educational, Medical).',
    ],
  },
  // 39
  {
    topic: 'Family Lifecycle 8 Tahap Duvall — Tahap 5 & 6',
    v: 'Sepasang suami istri berusia 49 tahun datang berkonsultasi karena sering berselisih dan merasa cemas sejak anak pertama mulai merantau kuliah ke luar kota dan anak bungsu bersiap bekerja di provinsi lain, sehingga orang tua harus melepas ketergantungan peran pengasuhan dan menata ulang hubungan sebagai pasangan lagi. Menurut 8 tahap Family Lifecycle Duvall, keluarga ini berada pada tahap?',
    o: [
      'Tahap 6: Launching center family',
      'Tahap 4: Keluarga dengan anak usia sekolah',
      'Tahap 3: Keluarga dengan anak usia prasekolah',
      'Tahap 8: Aging family',
      'Tahap 5: Keluarga dengan anak remaja',
    ],
    c: 0,
    e: '8 Tahap Siklus Keluarga Duvall: (1) Keluarga awal tanpa anak (~2 thn); (2) Childbearing (anak < 30 bln); (3) Prasekolah (30 bln–6 thn); (4) Sekolah (6–13 thn); (5) Remaja (13–20 thn); (6) Launching/melepas anak dewasa muda (~8 thn); (7) Middle-aged parents/empty nest hingga pensiun (~15 thn); (8) Aging/pensiun hingga wafat.',
    oe: [
      'Benar: Tahap 6 (Launching) dimulai ketika anak pertama meninggalkan rumah untuk kuliah/bekerja hingga anak terakhir mandiri.',
      'Salah: Tahap 4 berlangsung saat anak tertua berusia 6 hingga 13 tahun.',
      'Salah: Tahap 3 berlangsung saat anak tertua berusia 2,5 hingga 6 tahun.',
      'Salah: Tahap 8 (Aging) dimulai sejak salah satu atau kedua orang tua memasuki masa pensiun hingga meninggal dunia.',
      'Salah: Tahap 5 berlangsung saat anak tertua berusia 13–20 tahun dan masih tinggal penuh dalam kendali orang tua.',
    ],
  },
  // 40
  {
    topic: 'Family Lifecycle Duvall — Tahap 7 Middle-Aged Parents',
    v: 'Pasangan suami-istri berusia 60 tahun kini tinggal berdua lagi setelah seluruh anaknya menikah dan berkeluarga sendiri. Suami baru akan memasuki masa purnabakti 6 bulan lagi, sementara istri mengalami gejala awal hipertensi dan kesepian (empty nest syndrome). Tahap siklus hidup keluarga Duvall manakah yang paling tepat?',
    o: [
      'Tahap 6: Launching family',
      'Tahap 2: Childbearing family',
      'Tahap 1: Newly married couple',
      'Tahap 8: Aging family',
      'Tahap 7: Middle-aged parents',
    ],
    c: 4,
    e: 'Tahap 7 Duvall (Middle-aged parents / empty nest to retirement) terjadi setelah seluruh anak lepas meninggalkan rumah orang tua hingga menjelang masa pensiun (± 15 tahun).',
    oe: [
      'Salah: Tahap 6 adalah proses pelepasan dari anak pertama keluar hingga anak terakhir keluar rumah.',
      'Salah: Tahap 2 adalah keluarga dengan kelahiran anak pertama hingga usia 30 bulan.',
      'Salah: Tahap 1 adalah pasangan baru menikah yang belum pernah memiliki anak.',
      'Salah: Tahap 8 baru dimulai setelah memasuki pensiun sampai salah satu/kedua pasangan meninggal.',
      'Benar: Tahap 7 (Middle-aged parents) dimulai saat rumah telah kosong dari anak-anak (empty nest) hingga masa pensiun.',
    ],
  },
  // 41
  {
    topic: '8 Jenis Keluarga — Blended Family vs Serial Family',
    v: 'Seorang anak perempuan usia 9 tahun dibawa berobat ke klinik keluarga. Dari anamnesis struktur keluarga diketahui ibu kandungnya menikah dengan seorang duda yang membawa dua anak laki-laki dari pernikahan sebelumnya, dan mereka tinggal bersama dalam satu atap tanpa memiliki anak baru dari pernikahan kedua ini. Jenis bentuk keluarga apakah ini?',
    o: [
      'Nuclear family',
      'Step family',
      'Extended family',
      'Commune family',
      'Composite family',
    ],
    c: 1,
    e: '8 Jenis Keluarga: (1) Nuclear (ayah+ibu+anak); (2) Blended/Step (keluarga tiri dari janda/duda yang menikah lagi); (3) Extended (nuclear + kakek/nenek/paman/keponakan); (4) Single parent; (5) Commune (berbagai individu berbagi rumah & sumber daya tanpa ikatan darah/nikah); (6) Common law/Cohabitation (tinggal bersama tanpa nikah); (7) Composite (poligami/poliandri); (8) Serial (bercerai lalu menikah lagi masing-masing punya anak).',
    oe: [
      'Salah: Nuclear family hanya terdiri dari pasangan suami-istri pernikahan utuh dengan anak kandung/adopsi bersama.',
      'Benar: Blended atau Step family terbentuk ketika dua orang tua menikah dengan membawa anak dari pernikahan sebelumnya.',
      'Salah: Extended family melibatkan keluarga besar lintas generasi (kakek, nenek, paman, tante) dalam satu rumah.',
      'Salah: Commune family berisi beberapa orang bukan kerabat yang hidup berbagi fasilitas bersama.',
      'Salah: Composite family adalah keluarga poligami atau poliandri dalam ikatan perkawinan majemuk.',
    ],
  },
  // 42
  {
    topic: '8 Jenis Keluarga — Commune, Common Law & Composite',
    v: 'Dalam survei wilayah binaan puskesmas ditemukan sebuah asrama pengungsian bencana yang dihuni oleh 12 kepala keluarga berbeda asal tanpa ikatan pernikahan atau darah satu sama lain, namun mereka bersama-sama memasak di satu dapur umum, membagi jatah air, dan saling menjaga anak-anak demi bertahan hidup. Bentuk keluarga apakah yang paling mendekati situasi tersebut?',
    o: [
      'Composite family',
      'Nuclear family',
      'Common law family',
      'Blended family',
      'Commune family',
    ],
    c: 4,
    e: 'Commune family adalah beberapa keluarga atau individu yang tidak memiliki hubungan perkawinan atau darah tetapi hidup bersama dan berbagi sumber daya serta pengasuhan (misalnya asrama, panti, pondokan, atau barak pengungsian jangka panjang).',
    oe: [
      'Salah: Composite family mengacu pada ikatan perkawinan poligami atau poliandri.',
      'Salah: Nuclear family hanya mencakup ayah, ibu, dan anak mereka sendiri.',
      'Salah: Common law/cohabitation adalah pasangan yang hidup bersama layaknya suami-istri tanpa ikatan pernikahan sah.',
      'Salah: Blended family adalah pernikahan dua individu dengan anak tiri dari pernikahan sebelumnya.',
      'Benar: Commune family terdiri atas sejumlah orang/keluarga tak sekerabat yang hidup bersama dan berbagi sumber daya harian.',
    ],
  },
  // 43
  {
    topic: '8 Jenis Keluarga — Composite vs Common Law vs Serial',
    v: 'Saat pendataan kesehatan keluarga, dokter menemukan pasien laki-laki berusia 48 tahun yang sah secara agama dan hukum memiliki dua istri serta lima anak dari kedua istrinya tersebut yang hidup berdampingan dan saling berbagi nafkah dalam satu lingkungan rumah tangga. Bentuk keluarga ini disebut?',
    o: [
      'Single parent family',
      'Serial family',
      'Blended family',
      'Common law family',
      'Composite family',
    ],
    c: 4,
    e: 'Composite family adalah bentuk keluarga dengan struktur perkawinan poligami (lebih dari satu istri) atau poliandri yang hidup sebagai kesatuan keluarga.',
    oe: [
      'Salah: Single parent family hanya memiliki satu orang tua akibat kematian atau perceraian.',
      'Salah: Serial family terjadi bila pasangan bercerai lalu masing-masing menikah lagi dengan orang lain secara terpisah.',
      'Salah: Blended family adalah penggabungan dua keluarga akibat pernikahan duda/janda dengan anak bawaan masing-masing.',
      'Salah: Common law family adalah pasangan hidup serumah tanpa ikatan perkawinan sah.',
      'Benar: Composite family merujuk pada bentuk keluarga majemuk akibat perkawinan poligami atau poliandri.',
    ],
  },
  // 44
  {
    topic: 'Family SCREEM — Analisis Komponen Kritis',
    v: 'Seorang pasien gagal jantung kongestif kelas III sering mangkir kontrol dan tidak menebus obat di luar paket sehingga berulang kali masuk IGD. Pengkajian Family SCREEM menemukan istri pasien hanya lulusan SD tidak paham cara membaca etiket dosis obat diuretik yang rumit dan menganggap sesak napas suaminya hal biasa akibat usia tua. Hambatan SCREEM manakah yang paling menonjol?',
    o: [
      'Educational (literasi kesehatan)',
      'Cultural tradisi daerah',
      'Medical access saja',
      'Economic semata',
      'Social dan Religious',
    ],
    c: 0,
    e: 'SCREEM menilai sumber daya dan patologi pada 6 aspek: Social (dukungan sosial/relasi komunitas), Cultural (nilai/kepercayaan budaya), Religious (keyakinan agama), Economic (kemampuan finansial), Educational (tingkat pendidikan/kemampuan memahami informasi medis), dan Medical (akses & ketersediaan faskes). Ketidakmampuan membaca etiket obat merupakan hambatan Educational.',
    oe: [
      'Benar: keterbatasan pendidikan dan literasi kesehatan istri dalam membaca dosis serta mengenali bahaya sesak termasuk aspek Educational.',
      'Salah: kasus ini tidak membahas tradisi adat/mistis daerah tertentu.',
      'Salah: layanan kesehatan tersedia, tetapi edukasi penggunaan obat gagal dipahami di rumah.',
      'Salah: masalah utama pada soal adalah ketidaktahuan membaca etiket dan salah paham klinis, bukan ketiadaan uang.',
      'Salah: tidak ada informasi konflik sosial tetangga atau larangan agama dalam kasus ini.',
    ],
  },
  // 45
  {
    topic: 'Community-Oriented Primary Care (COPC)',
    v: 'Klinik layanan primer mendapati tingginya kunjungan pasien lansia dengan fraktur panggul akibat jatuh di kamar mandi selama 1 tahun terakhir. Dokter tidak hanya merawat pasien yang datang berobat, melainkan mengidentifikasi seluruh lansia di RW sekitar klinik, memetakan rumah dengan lantai kamar mandi licin tanpa pegangan tangan, berdiskusi dengan ketua RW memasang pegangan dinding murah, dan mengevaluasi penurunan angka kejadian jatuh 1 tahun berikutnya. Pendekatan apakah ini?',
    o: [
      'Tertiary prevention rehabilitasi',
      'Pelayanan kuratif episodik konvensional',
      'Community-Oriented Primary Care (COPC)',
      'Hospital-based specialized care',
      'Defensive medicine',
    ],
    c: 2,
    e: 'COPC (Community-Oriented Primary Care) memadukan layanan klinis primer dengan prinsip kesehatan masyarakat/epidemiologi untuk suatu komunitas terdefinisi: mendefinisikan populasi -> diagnosis komunitas -> intervensi terencana -> evaluasi dampak populasi.',
    oe: [
      'Salah: pemasangan pegangan kamar mandi sebelum lansia jatuh bersifat pencegahan primer rumah tangga dalam kerangka COPC.',
      'Salah: pelayanan konvensional pasif menunggu pasien sakit datang tanpa intervensi komunitas sistematis.',
      'Benar: COPC mengintegrasikan praktik dokter layanan primer dengan surveilans komunitas, intervensi berbasis data populasi, dan evaluasi berkala.',
      'Salah: layanan rumah sakit berfokus pada rujukan tersier individu di ruang rawat RS.',
      'Salah: defensive medicine adalah praktik berlebihan demi menghindari tuntutan hukum.',
    ],
  },
  // 46
  {
    topic: 'Metode Edukasi Klinis — Teach-Back Method',
    v: 'Sebelum memulangkan pasien asma baru yang baru pertama kali diresepkan inhaler kortikosteroid, dokter ingin memastikan bahwa pasien benar-benar memahami cara menghirup, menahan napas 10 detik, serta berkumur sesudahnya agar terhindar dari kandidiasis oral. Teknik komunikasi edukasi terbaik yang harus dilakukan dokter adalah?',
    o: [
      'Bertanya "Apakah Ibu sudah mengerti semua penjelasan saya barusan?"',
      'Menyuruh perawat mengantarkan pasien langsung ke kasir',
      'Menyerahkan brosur farmasi tanpa penjelasan lisan',
      'Minta pasien mengulang dengan bahasanya sendiri',
      'Mengulangi instruksi dengan suara lebih keras',
    ],
    c: 3,
    e: 'Teach-Back Method adalah teknik memastikan pemahaman pasien dengan meminta pasien mengulang informasi/instruksi menggunakan bahasanya sendiri atau mempraktikkannya langsung ("Bisa Ibu tunjukkan kembali bagaimana cara memakai alat ini nanti di rumah?"). Pertanyaan tertutup "Apakah sudah mengerti?" sering dijawab "ya" demi kesopanan.',
    oe: [
      'Salah: pertanyaan tertutup "Apakah sudah mengerti?" sering menghasilkan jawaban ya palsu tanpa membuktikan pemahaman sebenarnya.',
      'Salah: melewatkan evaluasi pemahaman memicu kegagalan terapi dan efek samping sariawan oral.',
      'Salah: brosur saja tanpa verifikasi pemahaman tidak menjamin teknik pemakaian inhaler benar.',
      'Benar: Teach-Back Method meminta pasien menjelaskan atau mempraktikkan ulang instruksi sehingga dokter dapat langsung mengoreksi miskonsepsi.',
      'Salah: mengulang dengan suara keras tidak menilai pemahaman konsep di pihak pasien.',
    ],
  },
  // 47
  {
    topic: 'Manajemen Caregiver & Caregiver Burden',
    v: 'Seorang anak perempuan berusia 45 tahun merawat sendirian ibunya yang menderita demensia Alzheimer berat dan tirah baring selama 4 tahun. Saat membawa ibunya kontrol, anak tersebut tampak sangat lelah, mengeluh sering berdebar, sulit tidur, dan mengaku kadang hampir membentak ibunya karena kewalahan mengurus pekerjaan sekaligus membersihkan inkontinensia ibu. Langkah dokter keluarga yang paling tepat untuk mencegah kelelahan pengasuh (caregiver burden) adalah?',
    o: [
      'Menasihati anak bahwa ia berdosa jika mengeluh saat merawat orang tua',
      'Langsung meresepkan obat tidur dosis tinggi pada pengasuh tanpa menggali stresor',
      'Skrining stres pengasuh dan atur jadwal bergilir',
      'Hanya memeriksa tekanan darah sang ibu tanpa menyapa anak',
      'Menyarankan anak berhenti bekerja permanen tanpa solusi ekonomi',
    ],
    c: 2,
    e: 'Dalam kedokteran keluarga, pengasuh utama (caregiver) berisiko tinggi mengalami Caregiver Burden (kelelahan fisik, burnout emosional, depresi, dan risiko penelantaran pasien). Intervensi komprehensif mencakup skrining kondisi pengasuh, dukungan psikologis tanpa menghakimi, pelatihan teknik perawatan, dan mobilisasi dukungan keluarga/komunitas (respite care).',
    oe: [
      'Salah: menghakimi dan menyalahkan pengasuh justru memperberat rasa bersalah, burnout, dan risiko kekerasan pada lansia.',
      'Salah: pemberian sedatif tanpa mengatasi sumber kelelahan sosial-fisik bukan solusi holistik.',
      'Benar: evaluasi kondisi pengasuh secara empatik serta mengoordinasikan pembagian tugas keluarga atau respite care adalah inti manajemen caregiver burden.',
      'Salah: mengabaikan pengasuh berisiko menyebabkan kegagalan seluruh perawatan pasien demensia di rumah.',
      'Salah: menyuruh berhenti kerja tanpa jaminan nafkah akan memicu krisis ekonomi keluarga baru.',
    ],
  },
  // 48
  {
    topic: 'Home Visit (Kunjungan Rumah) Dokter Keluarga',
    v: 'Kapan indikasi paling tepat bagi dokter layanan primer untuk melakukan kunjungan rumah (home visit) dibanding memanggil pasien tetap datang kontrol ke klinik?',
    o: [
      'Pasien yang ingin meminta surat keterangan sehat untuk melamar kerja',
      'Seluruh pasien ISPA ringan yang masih mampu berjalan sendiri',
      'Pasien muda yang hanya malas mengantre di ruang tunggu puskesmas',
      'Pasien tirah baring untuk menilai keamanan rumah',
      'Pasien gawat darurat henti jantung yang membutuhkan resusitasi ICU segera',
    ],
    c: 3,
    e: 'Home visit dilakukan pada pasien dengan keterbatasan mobilitas/tirah baring, penyakit kronis kompleks yang tidak kunjung membaik, atau untuk menilai faktor lingkungan fisik, keamanan rumah, dan dinamika keluarga secara langsung (INHOMESSS checklist).',
    oe: [
      'Salah: surat sehat administratif dilakukan di klinik fasilitas kesehatan.',
      'Salah: ISPA ringan dengan mobilitas baik cukup ditangani di poli klinik.',
      'Salah: kunjungan rumah diindikasikan atas pertimbangan klinis/fungsional, bukan sekadar kenyamanan menghindari antrean.',
      'Benar: pasien disabilitas berat/tirah baring dengan komplikasi kronis memerlukan evaluasi langsung kondisi rumah, tempat tidur, dan kesiapan caregiver.',
      'Salah: henti jantung merupakan kegawatdaruratan akut yang harus segera ditangani/evakuasi ambulans ke IGD rumah sakit.',
    ],
  },
  // 49
  {
    topic: 'Integrasi Kunjungan Rumah — Mnemonic INHOMESSS',
    v: 'Saat melakukan kunjungan rumah pada pasien lansia pasca fraktur femur dengan riwayat jatuh berulang dan polifarmasi 8 jenis obat, dokter memeriksa kecukupan penerangan tangga, karpet yang tergulung, letak kamar mandi, serta meninjau lemari obat pasien untuk memastikan tidak ada obat kadaluarsa atau diminum ganda. Komponen checklist INHOMESSS manakah yang secara khusus diperiksa lewat tinjauan lemari obat dan pencahayaan tangga tersebut?',
    o: [
      'Other people saja',
      'Medications dan Home safety',
      'Immobility dan Spiritual health',
      'Services semata',
      'Nutrition dan Economic status',
    ],
    c: 1,
    e: 'Checklist Home Visit INHOMESSS: Immobility, Nutrition, Home environment (pencahayaan, tangga, kamar mandi), Other people (dukungan sosial), Medications (daftar & penyimpanan obat), Examination (PF), Safety (pencegahan jatuh/bahaya), Spiritual health, Services (akses layanan komunitas).',
    oe: [
      'Salah: Other people mengkaji kehadiran serta dukungan penghuni rumah atau tetangga.',
      'Benar: pemeriksaan isi lemari obat menilai komponen Medications, sedangkan pengecekan pencahayaan tangga dan karpet menilai Home environment serta Safety.',
      'Salah: Immobility menilai status fungsional gerak (ADL) dan Spiritual health menilai keyakinan nilai hidup.',
      'Salah: Services menilai keterhubungan pasien dengan layanan home care atau komunitas sekitar.',
      'Salah: Nutrition memeriksa asupan makanan di dapur dan Economic menilai kecukupan finansial.',
    ],
  },
  // 50
  {
    topic: 'Motivational Interviewing (MI) pada Pasien Ambivalen',
    v: 'Pasien pria 48 tahun pengidap penyakit jantung koroner berkata: "Dok, saya tahu saya harus berhenti merokok agar tidak kena serangan lagi, tapi rokok itu satu-satunya hiburan saat saya stres menanggung cicilan keluarga." Respons komunikasi Motivational Interviewing (MI) yang paling tepat dari dokter untuk menggali perubahan perilaku (change talk) tanpa memicu resistensi adalah?',
    o: [
      'Mengakhiri konsultasi lebih cepat tanpa membahas rencana tindak lanjut',
      'Langsung memberikan daftar 20 efek racun rokok dengan nada membentak',
      'Mengiyakan agar terus merokok karena stres jauh lebih berbahaya dari nikotin',
      'Menghakimi pasien: "Bapak ini keras kepala sekali Kalau tetap merokok silakan cari dokter lain saja."',
      'Refleksikan ambivalensi lalu tanyakan alasan berubah',
    ],
    c: 4,
    e: 'Motivational Interviewing (prinsip RULE: Resist righting reflex, Understand patient motivations, Listen with empathy, Empower the patient) menggali ambivalensi pasien secara empatik untuk memunculkan alasan perubahan dari diri pasien sendiri (change talk), bukan mendebat atau menakut-nakuti.',
    oe: [
      'Salah: mengabaikan isu merokok melewatkan kesempatan kritis pencegahan kekambuhan infark.',
      'Salah: ceramah satu arah dengan nada marah termasuk righting reflex agresif yang gagal mengubah perilaku kronis.',
      'Salah: membenarkan kebiasaan merokok bertentangan dengan bukti keselamatan klinis penyakit jantung koroner.',
      'Salah: mengancam dan mengonfrontasi pasien memicu resistensi psikologis sehingga pasien justru menutup diri.',
      'Benar: empati reflektif terhadap dua sisi ambivalensi pasien serta pertanyaan terbuka mendorong timbulnya motivasi otonom (change talk).',
    ],
  },
];

export const IKM_P3_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm3-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
