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
    topic: 'Perdarahan Saluran Cerna Atas (SCBA)',
    v: 'Laki-laki 56 tahun datang dengan keluhan muntah hitam seperti ampas kopi (hematemesis) dan BAB hitam pekat seperti aspal berbau busuk (melena) sejak 6 jam lalu. Ia rutin minum obat pegal linu (ibuprofen dan deksametason) sejak 1 tahun. TD 90/60 mmHg, nadi 116 ×/menit, akral dingin, Hb 7,6 g/dL, ureum 68 mg/dL, kreatinin 0,9 mg/dL. Langkah prioritas pertama di IGD adalah?',
    o: [
      'Stabilisasi hemodinamik serta bolus PPI IV',
      'Pemasangan kateter dialisis',
      'Pemberian antasida cair oral',
      'Langsung melakukan endoskopi tanpa infus',
      'Foto polos abdomen 3 posisi sebagai terapi utama',
    ],
    c: 0,
    e: 'Pada perdarahan SCBA akut (hematemesis/melena dengan rasio BUN:kreatinin tinggi akibat pencernaan darah di usus), prioritas pertama adalah resusitasi cairan/transfusi hemodinamik (ABC) dan PPI intravena dosis tinggi sambil menyiapkan EGD dalam 24 jam.',
  },
  // 2
  {
    topic: 'SCBA vs SCBB',
    v: 'Seorang pasien datang dengan BAB darah merah segar dalam jumlah banyak (hematokezia masif) hingga syok hipovolemik (TD 80/50 mmHg, nadi 124 ×/menit), disertai riwayat ulkus peptikum berat. Walaupun hematokezia umumnya berasal dari saluran cerna bawah, sekitar 10–15% kasus hematokezia masif disertai instabilitas hemodinamik sebenarnya bersumber dari?',
    o: [
      'Polip rektum kecil',
      'Perdarahan SCBA masif',
      'Divertikulum Meckel saja',
      'Fisura ani kronis',
      'Hemoroid interna derajat I',
    ],
    c: 1,
    e: 'Sekitar 10–15% hematokezia masif dengan instabilitas hemodinamik berasal dari SCBA (seperti ulkus peptikum atau varises dengan perdarahan deras) karena waktu transit usus yang sangat cepat; aspirat NGT atau EGD dini dapat menyingkirkan sumber SCBA.',
  },
  // 3
  {
    topic: 'Klasifikasi Forrest Ulkus Peptikum',
    v: 'Pada endoskopi darurat pasien hematemesis akibat ulkus duodenum didapatkan pembuluh darah tampak menonjol di dasar ulkus tanpa perdarahan menyemprot saat ini (non-bleeding visible vessel). Klasifikasi Forrest ulkus ini serta tindakan endoskopis yang dianjurkan adalah?',
    o: [
      'Forrest III; tidak perlu terapi endoskopi',
      'Forrest Ia; observasi saja',
      'Forrest IIc; cukup antasida oral',
      'Forrest IIa; terapi endoskopis dan PPI IV',
      'Forrest Ib; antibiotik tunggal',
    ],
    c: 3,
    e: 'Stigmata risiko tinggi perdarahan ulang ulkus (Forrest Ia spurting, Ib oozing, IIa visible vessel, IIb adherent clot) memerlukan terapi hemostasis endoskopik ganda dan infus PPI IV dosis tinggi 72 jam.',
  },
  // 4
  {
    topic: 'Sindrom Mallory-Weiss vs Boerhaave',
    v: 'Laki-laki 33 tahun setelah pesta minuman keras mengalami muntah hebat berulang yang awalnya hanya berisi makanan, lalu pada muntahan ke-5 keluar darah merah segar. Tanda vital stabil (TD 120/80 mmHg, nadi 88 ×/menit), tidak ada nyeri dada hebat, tidak ada emfisema subkutis, dan rontgen toraks normal. Diagnosis paling tepat adalah?',
    o: [
      'Sindrom Boerhaave',
      'Akalasia',
      'Varises esofagus pecah',
      'Karsinoma lambung',
      'Robekan Mallory-Weiss',
    ],
    c: 4,
    e: 'Robekan mukosa longitudinal di taut gastroesofageal akibat muntah/retching hebat menimbulkan hematemesis tanpa perforasi (robekan Mallory-Weiss); mayoritas sembuh spontan dengan PPI dan antiemetik (berbeda dengan Boerhaave yang berupa ruptur transmural disertai emfisema subkutis dan pneumomediastinum).',
  },
  // 5
  {
    topic: 'Dieulafoy Lesion',
    v: 'Laki-laki 67 tahun tiba-tiba mengalami hematemesis masif berulang tanpa nyeri ulu hati dan tanpa riwayat OAINS maupun penyakit hati. Pada EGD pertama darah sangat banyak di fundus; saat EGD ulang ditemukan pembuluh darah arteri submukosa berkaliber besar yang menonjol keluar melalui defek mukosa yang sangat kecil di kurvatura minor proksimal tanpa adanya ulkus di sekitarnya. Diagnosis kelainan ini adalah?',
    o: [
      'Lesi Dieulafoy',
      'Sindrom Peutz-Jeghers',
      'Varises gaster',
      'Gastritis erosif',
      'Esofagus Barrett',
    ],
    c: 0,
    e: 'Lesi Dieulafoy adalah arteri submukosa persisten yang berkaliber abnormal dan menembus mukosa gaster normal tanpa ulserasi, menyebabkan perdarahan SCBA mendadak yang masif dan berulang; ditangani dengan klip/koagulasi endoskopik.',
  },
  // 6
  {
    topic: 'Perdarahan Saluran Cerna Bawah (SCBB)',
    v: 'Laki-laki 71 tahun dengan riwayat hipertensi datang dengan BAB darah merah marun mendadak tanpa nyeri perut (painless hematochezia), TD 115/75 mmHg, nadi 88 ×/menit, tidak ada riwayat penurunan berat badan atau perubahan pola BAB sebelumnya. Penyebab tersering perdarahan SCBB akut tanpa nyeri pada lansia adalah?',
    o: [
      'Fisura ani',
      'Polip juvenil',
      'Disentri basiler',
      'Hemoroid eksterna trombosis',
      'Perdarahan divertikular kolon',
    ],
    c: 4,
    e: 'Perdarahan divertikular (akibat ruptur vasa rekta di leher divertikulum, paling sering kolon kanan meski divertikula banyak di kiri) merupakan penyebab tersering perdarahan SCBB akut masif tanpa nyeri pada usia lanjut.',
  },
  // 7
  {
    topic: 'Iskemia Mesenterika Akut',
    v: 'Perempuan 76 tahun dengan riwayat fibrilasi atrium tidak rutin minum antikoagulan datang dengan nyeri perut difus sangat hebat yang muncul mendadak sejak 3 jam lalu. Pada pemeriksaan fisik, pasien tampak kesakitan luar biasa, namun perutnya teraba relatif LUNAK tanpa defans muskuler yang sepadan ("pain out of proportion to physical exam"). Laktat serum meningkat (4,8 mmol/L). Diagnosis dan pemeriksaan penunjang konfirmasi terbaik adalah?',
    o: [
      'IBS; kolonoskopi elektif',
      'Iskemia mesenterika; CT angiografi',
      'Gastritis akut; UBT',
      'Kolelitiasis; USG abdomen saja',
      'Konstipasi biasa; laksatif rektal',
    ],
    c: 1,
    e: 'Nyeri abdomen hebat mendadak yang tidak sebanding dengan temuan fisik awal pada pasien fibrilasi atrium/atherosklerosis disertai asidosis laktat merupakan tanda klasik iskemia mesenterika akut; konfirmasi tercepat adalah CT angiografi (CTA) sebelum terjadi nekrosis usus.',
  },
  // 8
  {
    topic: 'Kolitis Iskemik',
    v: 'Laki-laki 74 tahun pasca episode hipotensi akibat gagal jantung dekompensata mengalami nyeri kram perut kiri bawah ringan-sedang diikuti BAB bercampur darah merah gelap dalam 24 jam terakhir. Kolonoskopi terbatas menunjukkan mukosa pucat dan ulserasi kebiruan berbatas tegas di area fleksura lienalis ("watershed area"). Diagnosis paling sesuai adalah?',
    o: [
      'Kolitis iskemik',
      'Intususepsi',
      'Kanker sekum',
      'Penyakit Crohn',
      'Divertikulitis perforata',
    ],
    c: 0,
    e: 'Kolitis iskemik sering mengenai area watershed kolon (fleksura lienalis / titik Griffith dan taut rektosigmoid / titik Sudeck) pada lansia pasca hipoperfusi; umumnya diterapi suportif (istirahat usus, cairan IV, antibiotik bila berat).',
  },
  // 9
  {
    topic: 'Angina Abdominalis (Iskemia Mesenterika Kronis)',
    v: 'Laki-laki 68 tahun perokok berat dengan penyakit arteri koroner datang karena selalu merasa nyeri perut tumpul hebat 15–30 menit SETELAH makan ("intestinal angina"), sehingga pasien takut makan (sitophobia) dan mengalami penurunan berat badan 12 kg dalam 5 bulan. Terdengar bruit epigastrik. Diagnosis kelainan pembuluh darah ini adalah?',
    o: [
      'Iskemia mesenterika',
      'GERD',
      'Sindrom Gilbert',
      'Pankreatitis akut ringan',
      'Ulkus duodenum kronis',
    ],
    c: 0,
    e: 'Nyeri perut pasca-prandial yang dipicu kebutuhan aliran darah pencernaan, disertai takut makan (sitophobia) dan penurunan berat badan pada pasien aterosklerosis multipel, merupakan trias klasik iskemia mesenterika kronis.',
  },
  // 10
  {
    topic: 'Ileus Paralitik vs Ileus Obstruktif',
    v: 'Laki-laki 52 tahun hari ke-2 pasca operasi patah tulang panggul mengeluh perut kembung membesar, mual, dan belum bisa flatus maupun BAB. Nyeri bersifat tumpul tidak melilit hebat. Auskultasi abdomen menunjukkan BISING USUS MENGHILANG (silent abdomen). Elektrolit: K⁺ 2,6 mEq/L. Foto polos abdomen memperlihatkan dilatasi merata seluruh usus halus hingga kolon/rektum berisi gas. Diagnosis dan terapi utamanya adalah?',
    o: [
      'Ileus obstruktif total mekanik; laparotomi darurat',
      'Ileus paralitik; NGT, koreksi K, stop opioid',
      'Peritonitis TB; OAT',
      'Megakolon toksik; kolektomi',
      'Volvulus sigmoid; reseksi segera',
    ],
    c: 1,
    e: 'Ileus paralitik ditandai distensi difus tanpa nyeri kolik hebat, bising usus menurun/hilang, dan dilatasi gas merata termasuk di rektum pada foto polos; tata laksananya konservatif (koreksi elektrolit K⁺/Mg²⁺, hentikan opioid, NGT bila muntah).',
  },
  // 11
  {
    topic: 'Ileus Obstruktif Letak Tinggi vs Rendah',
    v: 'Perempuan 45 tahun dengan riwayat operasi seksio sesarea 3 tahun lalu datang dengan nyeri perut kolik hebat melilit hilang-timbul, muntah hijau-kekuningan berulang sejak dini, belum flatus dan belum BAB 2 hari. Auskultasi ditemukan bising usus meningkat bernada tinggi (metallic sound / borborygmi). Foto polos abdomen posisi tegak menunjukkan gambaran air-fluid levels bertingkat (step-ladder pattern) di sentral abdomen dan herring bone sign tanpa udara di kolon/rektum. Penyebab tersering kondisi ini adalah?',
    o: [
      'Divertikulum Meckel',
      'Fekaloma di rektum',
      'Hernia inguinalis saja',
      'Karsinoma rektum',
      'Adhesi pascaoperasi',
    ],
    c: 4,
    e: 'Adhesi intraabdomen pasca laparotomi/SC adalah penyebab tersering obstruksi usus halus (SBO) di negara maju/klinis bedah; ditandai muntah dini, nyeri kolik, metallic sound, dan step-ladder/herring bone sentral tanpa gas rektum.',
  },
  // 12
  {
    topic: 'Keracunan Makanan (Staphylococcus aureus)',
    v: 'Sekelompok peserta seminar mengalami mual hebat dan muntah-muntah proyektil mendadak hanya 2–4 jam setelah menyantap kue sus krim dan salad kentang mayones yang dibiarkan di suhu ruang, tanpa demam tinggi. Mekanisme dan bakteri penyebab tersering masa inkubasi super cepat ini adalah?',
    o: [
      'Infeksi invasif Shigella di kolon',
      'Infeksi Hepatitis A',
      'Enterotoksin Staphylococcus aureus',
      'Infeksi Entamoeba histolytica',
      'Infeksi Salmonella typhi',
    ],
    c: 2,
    e: 'Keracunan makanan dengan gejala muntah hebat dalam 1–6 jam pascamakan disebabkan oleh toksin siap pakai (preformed enterotoxin) dari S. aureus (makanan berbasis krim/susu/mayones) atau Bacillus cereus tipe emetik (nasi goreng hangat ulang).',
  },
  // 13
  {
    topic: 'Keracunan Botulisme',
    v: 'Laki-laki 41 tahun dibawa dengan keluhan penglihatan ganda (diplopia), kelopak mata turun (ptosis), sulit menelan, bicara pelo, mulut kering, dan kelemahan otot yang menurun simetris dari kepala ke tubuh (descending paralysis) tanpa demam 24 jam setelah makan makanan kaleng rumahan yang tutupnya menggembung. Mekanisme toksin bakteri penyebabnya adalah?',
    o: [
      'Meningkatkan pelepasan dopamin',
      'Toksin botulinum menghambat rilis asetilkolin',
      'Menghambat reseptor GABA di medula spinalis (tetanus)',
      'Merusak mielin saraf perifer secara autoimun',
      'Menghambat sintesis DNA',
    ],
    c: 1,
    e: 'Botulisme (Clostridium botulinum) menghambat pelepasan asetilkolin di presinaps menyebabkan paralisis flaksid desendens (saraf kranial terlebih dahulu diikuti otot napas); diterapi segera dengan antitoksin botulinum dan dukungan napas.',
  },
  // 14
  {
    topic: 'Keracunan Scombroid (Ikan Tuna/Tongkol)',
    v: 'Beberapa menit hingga 30 menit setelah menyantap ikan tongkol atau tuna yang kurang dingin penyimpanannya, seorang pasien mengalami wajah kemerahan menyeluruh (flushing), sakit kepala berdenyut, berdebar, urtikaria, dan diare ringan. Dokter memastikan ini bukan alergi ikan sejati melainkan keracunan Scombroid. Terapi simtomatik pilihannya adalah?',
    o: [
      'Dialisis segera',
      'Laksatif',
      'Antibiotik intravena',
      'Antihistamin',
      'Metronidazol',
    ],
    c: 3,
    e: 'Pada ikan famili Scombridae (tuna, tongkol, makarel) yang rusak akibat penyimpanan hangat, bakteri mengubah histidin menjadi histamin dalam kadar tinggi (tahan pemasakan); gejala menyerupai reaksi histamin dan membaik cepat dengan antihistamin.',
  },
  // 15
  {
    topic: 'Intoksikasi Asam Jengkolat (Jengkol)',
    v: 'Laki-laki 37 tahun datang ke IGD dengan nyeri pinggang dan suprapubik kolik sangat hebat, oliguria, serta hematuria, disertai bau napas dan urin menyengat khas jengkol setelah makan banyak semur jengkol 12 jam lalu. Kristal jarum asam jengkolat menyumbat tubulus ginjal dan ureter dalam suasana urin asam. Tata laksana awal selain analgesik dan hidrasi agresif adalah?',
    o: [
      'Antibiotik gentamisin dosis tinggi',
      'Alkalinisasi urin dengan natrium bikarbonat',
      'Operasi nefrektomi segera',
      'Pemberian diuretik paksa tanpa cairan',
      'Asamkan urin dengan vitamin C dosis tinggi',
    ],
    c: 1,
    e: 'Kristal asam jengkolat terbentuk pada urin asam; tata laksana intoksikasi jengkol meliputi hidrasi adekuat, analgesik/antispasmodik, dan alkalinisasi urin dengan Natrium Bikarbonat agar kristal larut kembali.',
  },
  // 16
  {
    topic: 'Intoksikasi Sianida Singkong (Linamarin)',
    v: 'Anak 9 tahun dibawa dengan sesak napas cepat dalam, kejang, dan penurunan kesadaran beberapa jam setelah makan singkong karet mentah/rebus kurang matang. Kulit tampak merah cerah, saturasi oksigen perifer masih terbaca baik namun laktat darah sangat tinggi (asidosis laktat berat). Antidotum spesifik yang mengikat sianida secara aman menjadi sianokobalamin atau membentuk methemoglobin adalah?',
    o: [
      'N-asetilsistein',
      'Nalokson',
      'Flumazenil',
      'Atropin + Pralidoksim',
      'Hidroksokobalamin IV',
    ],
    c: 4,
    e: 'Singkong pahit mengandung glikosida sianogenik (linamarin) yang melepaskan sianida penghambat sitokrom c oksidase (hipoksia histotoksik). Antidotum terbaiknya adalah Hidroksokobalamin atau kit Natrium Nitrit + Natrium Tiosulfat.',
  },
  // 17
  {
    topic: 'Keracunan Jamur Amanita phalloides',
    v: 'Seorang petani memetik jamur liar di hutan dan memasaknya. Awalnya tidak ada gejala, lalu 10 jam pascamakan muncul diare hebat berair, diikuti perbaikan semu pada hari ke-2, dan akhirnya gagal hati akut berat disertai gagal ginjal pada hari ke-3 akibat toksin amatoxin. Antidotum penunjang dan langkah utama meliputi?',
    o: [
      'Atropin sulfat intravena',
      'Loperamid dan rehidrasi oral',
      'Arang aktif, penisilin G, NAC',
      'Antibiotik oral',
      'Vitamin K saja',
    ],
    c: 2,
    e: 'Amanita phalloides memiliki fase laten panjang (6–24 jam) dengan toksin siklopeptida (amatoxin) yang merusak hepatosit/ginjal; atropin tidak efektif untuk amatoxin (berbeda dengan keracunan muskarinik cepat).',
  },
  // 18
  {
    topic: 'Tertelan Bahan Korosif (Asam/Basa Kuat)',
    v: 'Perempuan 23 tahun datang 1 jam setelah menelan cairan pembersih porselen/pemutih basa kuat (NaOH). Ia mengeluh nyeri dada-tenggorok, hipersalivasi, dan sulit menelan. Tindakan yang KONTRAINDIKASI MUTLAK dilakukan di IGD adalah?',
    o: [
      'Rangsang muntah, bilas lambung, arang aktif',
      'Memberikan PPI IV',
      'Konsultasi bedah/THT dan endoskopi dini (dalam 12–24 jam) bila stabil',
      'Observasi tanda perforasi',
      'Menjaga jalan napas dan memberi infus kristaloid IV',
    ],
    c: 0,
    e: 'Pada ingesti zat korosif (asam/basa kuat), dilarang keras menginduksi muntah, melakukan bilas lambung/NGT membabi buta, memberi arang aktif, maupun zat penetral (reaksi eksotermik!) karena memicu paparan ulang pada esofagus dan risiko perforasi.',
  },
  // 19
  {
    topic: 'Tertelan Baterai Kancing (Button Battery)',
    v: 'Balita 2 tahun dibawa orang tua setelah terlihat menelan baterai kancing (button battery) lithium 30 menit lalu dan kini rewel serta menolak minum. Foto toraks-abdomen menunjukkan bayangan benda bulat dengan tepi cincin ganda ("double rim / halo sign") tersangkut di esofagus proksimal. Tindakan darurat yang harus segera dilakukan adalah?',
    o: [
      'Tunggu keluar bersama BAB selama 1 minggu',
      'Ekstraksi endoskopis darurat < 2 jam',
      'Berikan pencahar laksatif kuat',
      'Observasi rawat jalan',
      'Berikan susu 1 liter lalu induksi muntah',
    ],
    c: 1,
    e: 'Baterai kancing yang tersangkut di esofagus menghasilkan arus listrik hidroksida (basa kuat) yang menembus dinding esofagus dalam 2 jam menuju aorta/trakea; wajib dikeluarkan via endoskopi CITO (madu oral boleh diberikan sbg pelapis sementara pada anak > 1 tahun sebelum tindakan bila sangat dini).',
  },
  // 20
  {
    topic: 'Skor Glasgow-Blatchford (GBS)',
    v: 'Pasien laki-laki 40 tahun datang dengan keluhan melena ringan tanpa riwayat sinkop, TD 125/80 mmHg, nadi 76 ×/menit, Hb 13,8 g/dL, BUN normal, tidak ada penyakit hati atau gagal jantung. Dokter menggunakan skor Glasgow-Blatchford (GBS = 0) untuk mengambil keputusan triase awal di IGD. Makna skor GBS = 0 adalah?',
    o: [
      'Risiko rendah; rawat jalan dan EGD elektif',
      'Wajib transfusi darah 4 kantong segera',
      'Harus langsung operasi laparotomi',
      'Wajib rawat ICU',
      'Pasien pasti memiliki varises pecah',
    ],
    c: 0,
    e: 'Glasgow-Blatchford Score (GBS) menilai parameter klinis dan lab pre-endoskopi (BUN, Hb, TD sistolik, nadi, melena, sinkop, penyakit hati/jantung); skor 0 (atau ≤ 1) menandakan risiko sangat rendah sehingga aman tanpa rawat inap darurat.',
  },
  // 21
  {
    topic: 'Transfusi Sel Darah Merah pada SCBA',
    v: 'Seorang pasien penderita perdarahan SCBA akibat ulkus peptikum (tanpa penyakit jantung koroner akut) memiliki kadar Hb 7,8 g/dL setelah resusitasi cairan dengan tekanan darah 112/70 mmHg dan nadi 86 ×/menit. Strategi transfusi darah yang terbukti menurunkan mortalitas dibanding transfusi liberal adalah?',
    o: [
      'Tidak pernah transfusi meski Hb 4 g/dL',
      'Transfusi trombosit rutin meski trombosit 200.000/µL',
      'Transfusi PRC hingga Hb mencapai 13 g/dL',
      'Berikan FFP 6 kantong pada semua pasien',
      'Transfusi restriktif bila Hb ≤7 g/dL',
    ],
    c: 4,
    e: 'Transfusi restriktif (ambang Hb < 7 g/dL, target 7–9 g/dL) pada perdarahan GI akut menurunkan risiko perdarahan ulang dan mortalitas, khususnya pada hipertensi portal/varises.',
  },
  // 22
  {
    topic: 'Penghentian & Restart Antiplatelet Pasca SCBA',
    v: 'Laki-laki 64 tahun dengan riwayat pemasangan stent koroner (DES) 4 bulan lalu mengalami perdarahan SCBA akibat ulkus gaster Forrest IIa yang kini telah berhasil diikat/klip secara endoskopis dan stabil dengan infus PPI. Terkait aspirin dosis rendah (pencegahan sekunder kardiovaskular), kapan obat tersebut sebaiknya dimulai kembali?',
    o: [
      'Lanjutkan kembali pasca hemostasis',
      'Diganti NSAID ibuprofen',
      'Diganti warfarin dosis tinggi',
      'Hanya diminum sebulan sekali',
      'Dihentikan selamanya selama 5 tahun',
    ],
    c: 0,
    e: 'Menghentikan aspirin pencegahan sekunder terlalu lama pada pasien pasca-stent koroner meningkatkan drastis risiko trombosis stent dan kematian kardiovaskular; pedoman menganjurkan melanjutkan/memulai ulang aspirin dini (dalam 1–3 hari pasca hemostasis endoskopik) dengan proteksi PPI.',
  },
  // 23
  {
    topic: 'Malnutrisi: Kwashiorkor vs Marasmus',
    v: 'Balita usia 2 tahun dibawa dari daerah pasca bencana dengan gejala apatis, rambut kemerahan tipis mudah dicabut (flag sign), wajah sembab bulat (moon face), edema pitting di kedua punggung kaki dan perut asites, hepatomegali, serta lesi kulit mengelupas seperti cat terkelupas (crazy pavement dermatosis). Diagnosis gizi buruk klinis ini adalah?',
    o: [
      'Skorbut defisiensi vit C',
      'Rakitis',
      'Obesitas sentral',
      'Marasmus murni',
      'Kwashiorkor',
    ],
    c: 4,
    e: 'Kwashiorkor ditandai edema bilateral (pitting dorsum pedis hingga anasarka), hipoalbuminemia, perlemakan hati (hepatomegali), perubahan rambut (flag sign), dan crazy pavement dermatosis; terapi awal gizi buruk mengikuti 10 langkah tata laksana anak gizi buruk WHO (F-75 lalu F-100).',
  },
  // 24
  {
    topic: 'Refeeding Syndrome',
    v: 'Laki-laki 29 tahun dengan anoreksia berat dan tidak makan berminggu-minggu mendapat nutrisi enteral/parenteral tinggi kalori secara agresif pada hari pertama rawat inap. Dua hari kemudian ia mendadak mengalami kelemahan otot berat, aritmia jantung, gagal napas, dan kejang. Kelainan elektrolit utama pemicu Refeeding Syndrome yang wajib dipantau dan disuplementasi (bersama Tiamin/B1) adalah?',
    o: [
      'Hipofosfatemia dan hipokalemia',
      'Hiperkalsemia dan hipernatremia',
      'Hiperfosfatemia',
      'Hiperkalemia dan hipermagnesemia',
      'Asidosis respiratorik saja',
    ],
    c: 0,
    e: 'Pemberian karbohidrat mendadak pada pasien kelaparan memicu lonjakan insulin yang mendorong fosfat, kalium, dan magnesium masuk ke intrasel sekaligus menguras tiamin. Pencegahan: beri tiamin (Vit B1) sebelum makan, mulai kalori rendah perlahan, dan pantau ketat PO₄³⁻, K⁺, Mg²⁺.',
  },
  // 25
  {
    topic: 'Defisiensi Vitamin B1 (Tiamin) pada Alkoholisme',
    v: 'Laki-laki 48 tahun peminum alkohol kronis dengan muntah-muntah lama dibawa ke IGD karena bingung akut, berjalan sempoyongan (ataksia), dan kelumpuhan gerakan bola mata/nistagmus (oftalmoplegia). Sebelum memberikan infus dekstrosa/glukosa, injeksi vitamin yang WAJIB diberikan lebih dulu untuk mencegah perburukan sindrom Wernicke-Korsakoff adalah?',
    o: [
      'Vitamin D3',
      'Tiamin 100 mg IV',
      'Vitamin C 1.000 mg',
      'Asam folat',
      'Vitamin K1',
    ],
    c: 1,
    e: 'Trias ensefalopati Wernicke (kebingungan, ataksia, oftalmoplegia) disebabkan defisiensi tiamin. Pemberian glukosa sebelum tiamin menguras sisa cadangan tiamin otak dan memperburuk kerusakan neurologis irreversibel (psikosis Korsakoff).',
  },
  // 26
  {
    topic: 'Defisiensi Niasin (Vitamin B3) / Pellagra',
    v: 'Seorang pasien malnutrisi kronis dengan diet hanya mengandalkan jagung mengalami lesi kulit hiperpigmentasi bersisik simetris pada area terpapar sinar matahari seperti leher (Casal necklace), disertai diare kronis dan gangguan kognitif/demensia. Sindrom 3D (Dermatitis, Diarrhea, Dementia) akibat defisiensi vitamin B3 (niasin) ini disebut?',
    o: [
      'Penyakit Wilson',
      'Kwashiorkor',
      'Beriberi basah',
      'Skorbut',
      'Pellagra',
    ],
    c: 4,
    e: 'Defisiensi niasin (Vitamin B3) atau triptofan (pada penyakit Hartnup/karsinoid/isoniazid) menimbulkan Pellagra dengan trias klasik Dermatitis (area terpapar matahari/Casal necklace), Diarrhea, dan Dementia.',
  },
  // 27
  {
    topic: 'Defisiensi Vitamin C (Skorbut)',
    v: 'Laki-laki 60 tahun hidup sendiri dan hanya makan roti/mi instan tanpa buah atau sayur selama 1 tahun datang dengan gusi bengkak mudah berdarah, gigi goyang, rambut melingkar seperti pembuka botol (corkscrew hair), perdarahan perifolikular di tungkai, dan penyembuhan luka sangat lambat. Kelainan sintesis kolagen ini disebabkan defisiensi?',
    o: [
      'Vitamin A',
      'Vitamin B12',
      'Vitamin C',
      'Vitamin E',
      'Vitamin B6',
    ],
    c: 2,
    e: 'Vitamin C merupakan kofaktor hidroksilasi prolin dan lisin dalam sintesis kolagen; defisiensinya (skorbut) menimbulkan fragilitas kapiler (perdarahan gusi, perifolikular petekie, hemartrosis) dan gangguan penyembuhan luka.',
  },
  // 28
  {
    topic: 'Pipa Nasogastrik (NGT): Lokasi & Kontraindikasi',
    v: 'Seorang pasien trauma wajah berat akibat kecelakaan motor mengalami fraktur dasar tengkorak (raccoon eyes, Battle sign, rinorea cairan serebrospinal) dan membutuhkan dekompresi lambung. Jalur pemasangan selang lambung yang harus dihindari serta alternatif amannya adalah?',
    o: [
      'Hindari orogastrik; pasang nasogastrik',
      'Pasang lewat trakea',
      'Hindari NGT; pasang selang OGT',
      'Pasang langsung tanpa selang',
      'Berikan minum air hangat',
    ],
    c: 2,
    e: 'Fraktur basis kranii atau fraktur midfasial berat merupakan kontraindikasi pemasangan NGT karena ujung selang dapat menembus masuk ke intrakranial; gunakan selang orogastrik (OGT).',
  },
  // 29
  {
    topic: 'Triase Kegawatan GI: Syok Hemoragik',
    v: 'Seorang pasien muntah darah masif datang dengan TD 70/40 mmHg, nadi 135 ×/menit lemah, napas 30 ×/menit, gelisah hampir somnolen, produksi urin < 5 mL/jam. Menurut klasifikasi syok perdarahan ATLS, pasien berada pada syok hemoragik kelas?',
    o: [
      'Kelas I',
      'Tidak mengalami syok',
      'Syok kardiogenik murni',
      'Kelas II (15–30%)',
      'Kelas III–IV',
    ],
    c: 4,
    e: 'Penurunan tekanan darah sistolik drastis, takikardia > 120–130 ×/menit, takipnea, oliguria-anuria, dan penurunan status mental menunjukkan syok hemoragik kelas III–IV yang membutuhkan resusitasi cairan dan transfusi darah segera.',
  },
  // 30
  {
    topic: 'Perdarahan Saluran Cerna Samar (OGIB)',
    v: 'Laki-laki 63 tahun mengalami anemia defisiensi besi berulang dengan hasil FOBT positif, namun hasil EGD (endoskopi atas) dan kolonoskopi (endoskopi bawah) yang berkualitas baik keduanya NORMAL tanpa sumber perdarahan. Lokasi dan pemeriksaan lanjutan pilihan untuk mencari sumber perdarahan saluran cerna tengah (small bowel bleeding) adalah?',
    o: [
      'Rektum; colok dubur ulang',
      'Hati; FibroScan',
      'Esofagus; ulangi manometri',
      'Usus halus; kapsul endoskopi',
      'Lambung; ulangi UBT',
    ],
    c: 3,
    e: 'Jika EGD dan kolonoskopi lengkap normal pada perdarahan GI/anemia defisiensi besi persisten, sumber paling mungkin adalah usus halus (seperti angiodisplasia/tumor GIST/NSAID enteropathy) dan pemeriksaan lini pertama terbaiknya adalah Kapsul Endoskopi (VCE).',
  },
  // 31
  {
    topic: 'Aortoenteric Fistula',
    v: 'Laki-laki 70 tahun dengan riwayat operasi cangkok (graft) aneurisma aorta abdominalis 4 tahun lalu datang karena mengalami "herald bleed" (muntah darah singkat dan melena yang sempat berhenti sendiri), lalu 6 jam kemudian terjadi hematemesis masif disertai hipotensi berat. Diagnosis yang mengancam nyawa pada pasien riwayat graft aorta adalah?',
    o: [
      'Akalasia',
      'Gastritis ringan',
      'Kolik bilier',
      'Fistula aortoenterik',
      'Hemoroid eksterna',
    ],
    c: 3,
    e: 'Setiap perdarahan GI pada pasien dengan riwayat graft/aneurisma aorta harus dicurigai sebagai fistula aortoenterik (umumnya di duodenum pars ketiga yang melintasi aorta); herald bleed sering mendahului perdarahan masif fatal sehingga membutuhkan CT angiografi dan intervensi bedah vaskular cito.',
  },
  // 32
  {
    topic: 'Benda Asing Esofagus (Food Bolus Impaction)',
    v: 'Laki-laki 48 tahun dengan riwayat sering tersedak makanan padat mendadak tidak bisa menelan sama sekali dan terus meludah (drooling) setelah makan daging steak 3 jam lalu. Tindakan terbaik untuk membebaskan sumbatan total esofagus oleh bolus daging ini adalah?',
    o: [
      'Pulangkan dan observasi 3 hari',
      'Minum soda bikarbonat 2 liter',
      'EGD segera dalam 6–24 jam',
      'Pijat leher keras',
      'Berikan antibiotik oral',
    ],
    c: 2,
    e: 'Impaksi bolus makanan di esofagus disertai ketidakmampuan menelan saliva (drooling) merupakan indikasi endoskopi darurat (< 6 jam, maksimal 24 jam) untuk mencegah aspirasi dan nekrosis tekanan dinding esofagus (sering mendasari esofagitis eosinofilik atau striktur Schatzki).',
  },
  // 33
  {
    topic: 'Sindrom Ogilvie (Pseudo-obstruksi Kolon Akut)',
    v: 'Laki-laki 75 tahun yang sedang dirawat di rumah sakit pasca operasi ortopedi dan mendapat opioid mengalami distensi abdomen masif dengan pelebaran sekum berdiameter 10,5 cm pada foto polos abdomen, namun CT scan kontras memastikan TIDAK ada lesi sumbatan mekanis (massa/volvulus). Bila terapi konservatif dan koreksi elektrolit gagal, obat parasimpatomimetik yang efektif memicu dekompresi kolon pada kondisi ini adalah?',
    o: [
      'Hiosin butilbromid',
      'Omeprazol',
      'Loperamid dosis tinggi',
      'Neostigmin IV',
      'Atropin IV',
    ],
    c: 3,
    e: 'Pseudo-obstruksi kolon akut (Sindrom Ogilvie) disebabkan ketidakseimbangan otonom (tonus simpatis berlebih/parasimpatis menurun); bila konservatif gagal dan diameter sekum ≥ 10–12 cm (risiko perforasi), Neostigmin IV (penghambat asetilkolinesterase) sangat efektif.',
  },
  // 34
  {
    topic: 'Volvulus Sigmoid',
    v: 'Laki-laki 72 tahun penghuni panti jompo datang dengan distensi perut hebat asimetris, nyeri abdomen, dan obstipasi total. Foto polos abdomen menunjukkan gambaran satu loop kolon sangat melebar berbentuk menyerupai biji kopi besar ("coffee bean sign") mengarah ke kuadran kanan atas. Tata laksana awal pada pasien tanpa tanda peritonitis/iskemia usus adalah?',
    o: [
      'Antibiotik saja',
      'Observasi tanpa tindakan',
      'Parasentesis',
      'Dekompresi endoskopis',
      'Pemberian laksatif kuat oral',
    ],
    c: 3,
    e: 'Coffee bean sign khas pada volvulus sigmoid. Jika tidak ada nekrosis/perforasi, detorsi endoskopis adalah lini pertama yang berhasil pada > 80% kasus, diikuti operasi definitif pada rawatan yang sama untuk mencegah rekurensi.',
  },
  // 35
  {
    topic: 'Kolik Abdomen & Antispasmodik vs Opioids',
    v: 'Seorang pasien datang dengan nyeri perut hebat mendadak dan dicurigai apendisitis akut atau perforasi organ berongga, menunggu evaluasi dokter bedah dalam 1 jam ke depan. Terkait pemberian analgesia pada nyeri abdomen akut yang belum jelas diagnosis bedahnya, bukti klinis terkini menyatakan?',
    o: [
      'Analgesia aman diberikan sambil evaluasi klinis',
      'Berikan steroid dosis tinggi',
      'Analgesia harus ditunda sampai pasien masuk ruang operasi',
      'Wajib beri aspirin 1.000 mg sebelum operasi',
      'Biarkan pasien kesakitan tanpa terapi',
    ],
    c: 0,
    e: 'Uji klinis membuktikan pemberian analgesia rasional setelah pemeriksaan awal dokter IGD tidak menutupi tanda peritonitis secara bermakna dan justru meningkatkan kenyamanan serta kerja sama pasien saat evaluasi.',
  },
  // 36
  {
    topic: 'Nutrisi Enteral vs Parenteral',
    v: 'Pasien pasca stroke berat dirawat di ruang perawatan dan memiliki fungsi saluran cerna yang masih utuh (bising usus normal, tidak ada obstruksi/iskemia/ileus), namun belum mampu menelan aman per oral karena disfagia berat. Jalur dukungan nutrisi yang jauh lebih diutamakan adalah?',
    o: [
      'Infus NaCl 0,9% murni selama 1 bulan',
      'Nutrisi enteral NGT jaga integritas mukosa',
      'Hanya air putih oral',
      'Nutrisi Parenteral Total (TPN) melalui vena sentral sejak hari ke-1',
      'Transfusi albumin harian sebagai sumber kalori',
    ],
    c: 1,
    e: 'Prinsip emas dukungan nutrisi: "If the gut works, use it." Nutrisi enteral mempertahankan trofisitas vili usus, imunitas GALT, dan jauh lebih sedikit komplikasi infeksi serta biaya dibanding TPN.',
  },
  // 37
  {
    topic: 'Asites Hemoragik & Ruptur HCC',
    v: 'Laki-laki 60 tahun penderita sirosis hati dengan nodul HCC besar di permukaan hati tiba-tiba mengalami nyeri perut hebat mendadak, distensi perut cepat membesar, pucat, TD 75/45 mmHg, nadi 128 ×/menit, dan Hb turun dari 11 menjadi 6,5 g/dL. Parasentesis menghasilkan darah segar yang tidak membeku. Kegawatan ini adalah?',
    o: [
      'Kolesistitis ringan',
      'SBP ringan',
      'Pankreatitis kronis',
      'Hemoroid interna',
      'Ruptur karsinoma hati',
    ],
    c: 4,
    e: 'Ruptur nodul HCC subkapsular merupakan kegawatan bedah/vaskular yang mengancam nyawa; ditangani dengan resusitasi syok dan embolisasi transarterial (TAE) darurat (atau laparotomi hemostasis bila TAE tidak tersedia).',
  },
  // 38
  {
    topic: 'Perforasi Organ Berongga (Ulkus Peptikum)',
    v: 'Laki-laki 49 tahun peminum jamu pegal linu rutin tiba-tiba mengalami nyeri ulu hati yang menyayat seperti ditusuk pisau 2 jam lalu dan cepat menyebar ke seluruh perut. Pasien berbaring diam tak bergerak karena setiap guncangan terasa amat sakit; perut teraba kaku seperti papan (board-like rigidity), pekak hati menghilang, dan foto toraks menunjukkan udara bebas subdiafragma. Terapi definitif utama adalah?',
    o: [
      'Endoskopi EGD diagnostik',
      'Parasentesis',
      'Resusitasi, NGT, laparotomi',
      'Rawat jalan dengan PPI oral',
      'Laksatif',
    ],
    c: 2,
    e: 'Peritonitis difus dengan pneumoperitoneum akibat perforasi ulkus peptikum merupakan kontraindikasi endoskopi dan indikasi mutlak stabilisasi cepat + antibiotik IV + pembedahan darurat (penutupan primer + omental/Graham patch).',
  },
  // 39
  {
    topic: 'Anemia Makrositik Akibat Defisiensi Asam Folat vs B12',
    v: 'Laki-laki 52 tahun alkoholik berat dengan asupan sayur sangat kurang mengalami anemia makrositik (Hb 8,4 g/dL, MCV 110 fL), glositis, namun TIDAK ada gangguan saraf/parestesia maupun ataksia. Kadar folat serum sangat rendah sedangkan vitamin B12 normal. Pentingnya membedakan defisiensi B12 dan folat sebelum terapi adalah?',
    o: [
      'Anemia membaik namun saraf memburuk',
      'Tidak ada bedanya',
      'Asam folat menyebabkan gagal ginjal akut',
      'Vitamin B12 menyebabkan perdarahan SCBA',
      'Keduanya menyebabkan sirosis',
    ],
    c: 0,
    e: 'Asam folat dapat mengoreksi anemia megaloblastik secara hematologis namun TIDAK menghentikan demielinasi kolumna dorsalis dan traktus kortikospinalis akibat defisiensi B12 (subacute combined degeneration), sehingga kadar B12 harus selalu dicek sebelum memberi folat.',
  },
  // 40
  {
    topic: 'Diare dengan Dehidrasi Berat (Plan C WHO)',
    v: 'Seorang anak usia 3 tahun (BB 14 kg) dibawa karena diare cair 15 kali dalam sehari. Anak tampak letargis/sulit dibangunkan, mata sangat cekung, tidak mau minum, dan cubitan kulit perut kembali sangat lambat (> 2 detik). Sesuai rencana terapi C WHO untuk anak usia ≥ 1 tahun, total cairan Ringer Laktat IV (100 mL/kgBB = 1.400 mL) diberikan dengan pembagian?',
    o: [
      'Seluruhnya dalam 10 menit pertama',
      '30 mL/kgBB 30 menit lalu 70 mL/kgBB 2,5 jam',
      '5 mL/kgBB selama 24 jam',
      '30 mL/kgBB dalam 1 jam, dilanjutkan 70 mL/kgBB dalam 5 jam',
      'Hanya oralit 1 gelas per hari',
    ],
    c: 1,
    e: 'Jadwal Plan C WHO: total 100 mL/kgBB RL/RA IV. Untuk anak ≥ 1 tahun hingga dewasa: 30 mL/kg dalam 30 menit pertama lalu 70 mL/kg dalam 2,5 jam. Untuk bayi < 12 bulan: 30 mL/kg dalam 1 jam pertama lalu 70 mL/kg dalam 5 jam.',
  },
  // 41
  {
    topic: 'Gastroenteritis Norovirus',
    v: 'Terjadi wabah muntah dan diare cair akut secara bersamaan di sebuah kapal pesiar/asrama dengan masa inkubasi 24–48 jam dan gejala sembuh sendiri dalam 2–3 hari. Virus RNA tanpa selubung yang sangat menular dan tahan terhadap alkohol hand-sanitizer biasa ini merupakan penyebab tersering wabah gastroenteritis akut pada semua usia, yaitu?',
    o: [
      'Poliovirus',
      'Rotavirus',
      'Adenovirus',
      'Norovirus',
      'Hepatitis E',
    ],
    c: 3,
    e: 'Norovirus adalah penyebab utama KLB gastroenteritis viral pada dewasa dan lingkungan tertutup (kapal, asrama, RS) dengan muntah menonjol dan diare cair; pencegahan membutuhkan cuci tangan pakai sabun dan air mengalir karena alkohol kurang efektif terhadap kapsid non-enveloped.',
  },
  // 42
  {
    topic: 'Gastroenteritis Rotavirus pada Bayi',
    v: 'Bayi usia 10 bulan mengalami diare cair tanpa darah sebanyak 10 kali/hari disertai muntah dan demam ringan pada musim pancaroba. Belum pernah mendapat imunisasi rotavirus. Penyebab tersering diare berat dehidrasi pada bayi/balita di seluruh dunia ini memiliki mekanisme patogenesis utama?',
    o: [
      'Hipersensitivitas tipe I',
      'Invasi dan abses mukosa kolon',
      'Atrofi vili dan enterotoksin NSP4',
      'Perforasi duodenum',
      'Pembentukan kista di hati',
    ],
    c: 2,
    e: 'Rotavirus merusak enterosit vili matur usus halus sehingga menurunkan disakaridase (laktase) serta melepaskan enterotoksin NSP4, memicu diare cair dehidrasi berat; dicegah secara efektif dengan vaksin rotavirus oral.',
  },
  // 43
  {
    topic: 'Sindrom Zollinger-Ellison & Diare Kronis',
    v: 'Laki-laki 48 tahun selain memiliki banyak ulkus peptikum refrakter hingga duodenum distal, juga mengeluh diare cair kronis berlemak yang membaik saat dipasang selang nasogastrik atau saat mendapat PPI dosis tinggi. Mekanisme diare pada gastrinoma ini adalah?',
    o: [
      'Hipertiroidisme',
      'Defisiensi faktor intrinsik',
      'Infeksi C. difficile',
      'Inaktivasi lipase oleh asam',
      'Obstruksi kolon',
    ],
    c: 3,
    e: 'Kelebihan HCl pada sindrom Zollinger-Ellison menurunkan pH lumen duodenum sehingga enzim lipase pankreas terinaktivasi dan asam empedu mengendap, menyebabkan diare dan steatore yang khas menghilang dengan aspirasi NGT atau PPI.',
  },
  // 44
  {
    topic: 'Konstipasi Fungsional pada Lansia (Skibala)',
    v: 'Perempuan 80 tahun tirah baring lama mengeluh tidak BAB padat sejak 10 hari, namun sejak kemarin keluar rembesan cairan feses encer terus-menerus di popok (overflow incontinence / spurious diarrhea). Colok dubur menemukan massa tinja keras membatu memenuhi ampula rektum (impaksi fekal/skibala). Tindakan yang paling tepat adalah?',
    o: [
      'Berikan loperamid untuk menghentikan cairan yang keluar',
      'Antibiotik siprofloksasin',
      'Operasi kolektomi',
      'Puasa 7 hari',
      'Evakuasi manual dan enema pelunak, lalu laksatif',
    ],
    c: 4,
    e: 'Impaksi fekal (skibala) dapat menyumbat rektum sehingga hanya cairan proksimal yang merembes melewati sumbatan (overflow diarrhea); pemberian obat antidiare sangat berbahaya dan memperberat impaksi. Terapinya adalah disimpaksi dan enema/laksatif.',
  },
  // 45
  {
    topic: 'Malrotasi & Volvulus Midgut Bayi',
    v: 'Bayi usia 6 hari mendadak muntah berwarna HIJAU (bilious vomiting), rewel hebat, dan perut bagian atas membuncit. Foto kontras saluran cerna atas menunjukkan duodenojejunal junction berada di sebelah kanan garis tengah dengan gambaran "corkscrew sign". Diagnosis kegawatan bedah anak ini adalah?',
    o: [
      'Stenosis pilorus hipertrofik',
      'Intoleransi laktosa',
      'Refluks fisiologis bayi',
      'Malrotasi dan volvulus midgut',
      'Atresia ani',
    ],
    c: 3,
    e: 'Muntah hijau pada neonatus yang sebelumnya sehat adalah malrotasi dengan volvulus midgut sampai terbukti bukan; kegawatan mutlak karena puntiran arteri mesenterika superior dapat menyebabkan nekrosis seluruh usus halus dalam hitungan jam (butuh prosedur Ladd CITO).',
  },
  // 46
  {
    topic: 'Pemberian Zinc pada Diare Anak',
    v: 'Seorang balita usia 2 tahun datang dengan diare akut tanpa dehidrasi. Selain edukasi oralit dan nutrisi, dokter meresepkan tablet Zinc. Dosis dan lama pemberian Zinc standar WHO untuk anak usia ≥ 6 bulan adalah?',
    o: [
      '10 mg/hari selama 10 hari',
      '10 mg/hari selama 3 hari',
      '20 mg/hari selama 10–14 hari',
      '50 mg dosis tunggal',
      '100 mg/hari selama 1 bulan',
    ],
    c: 2,
    e: 'Dosis Zinc WHO untuk diare anak: usia < 6 bulan diberikan 10 mg/hari, sedangkan usia ≥ 6 bulan diberikan 20 mg/hari selama 10–14 hari penuh guna mempercepat regenerasi epitel usus dan mencegah kekambuhan diare 2–3 bulan ke depan.',
  },
  // 47
  {
    topic: 'Pemeriksaan Laboratorium Awal SCBA',
    v: 'Pasien laki-laki 48 tahun datang dengan hematemesis dan melena. Pada pemeriksaan laboratorium didapatkan ureum (BUN) 74 mg/dL sementara kreatinin serum masih normal 0,9 mg/dL (rasio BUN : Kreatinin > 35:1). Mengapa hal ini khas terjadi pada perdarahan saluran cerna atas?',
    o: [
      'Efek samping omeprazol',
      'Metabolisme protein darah menjadi urea',
      'Hati memproduksi kreatinin berlebih',
      'Ginjal mengalami gagal ginjal permanen',
      'Terjadi hemolisis intravaskular',
    ],
    c: 1,
    e: 'Pencernaan hemoglobin (protein) dari perdarahan SCBA di usus halus dan absorbsi produk nitrogennya meningkatkan ureum darah secara disproporsional dibanding kreatinin (rasio BUN:Cr > 30–35:1) dibandingkan perdarahan SCBB.',
  },
  // 48
  {
    topic: 'Perdarahan Saluran Cerna & Koinfeksi NSAID',
    v: 'Pasien osteoartritis usia 68 tahun dengan riwayat pernah mengalami ulkus peptikum berdarah membutuhkan terapi antiinflamasi jangka menengah. Strategi paling aman untuk mencegah perdarahan ulang ulkus bila terapi NSAID tetap sangat diperlukan adalah?',
    o: [
      'Cukup antasida seminggu sekali',
      'Minum kopi sebelum NSAID',
      'Berikan prednison bersama aspirin',
      'Penghambat COX-2 selektif plus PPI',
      'Berikan ibuprofen dosis maksimal tanpa pelindung lambung',
    ],
    c: 3,
    e: 'Kombinasi penghambat COX-2 selektif (Celecoxib) ditambah PPI serta eradikasi H. pylori terbukti memberikan proteksi mukosa gastroduodenal terbaik pada pasien berisiko tinggi perdarahan GI yang wajib memakai antiinflamasi.',
  },
  // 49
  {
    topic: 'Kolangitis & Sepsis Bilier vs Perforasi',
    v: 'Pasien demam tinggi menggigil, ikterus, nyeri perut kanan atas, leukosit 21.000/µL, dan prokalsitonin 12 ng/mL, namun bising usus masih ada dan tidak ada udara bebas subdiafragma pada foto polos maupun defans muskuler difus. Manakah langkah yang paling menyelamatkan pasien dalam 6–12 jam pertama?',
    o: [
      'Laparotomi segera mencari perforasi kolon',
      'Observasi rawat jalan dengan parasetamol',
      'Resusitasi sepsis, antibiotik IV, dan ERCP',
      'Endoskopi kapsul',
      'Pemberian laktulosa saja',
    ],
    c: 2,
    e: 'Sepsis bilier akibat kolangitis akut tidak membaik hanya dengan antibiotik bila obstruksi bilier belum teratasi; stabilisasi sepsis + antibiotik IV + drainase bilier segera via ERCP/PTBD adalah kunci penurunan mortalitas.',
  },
  // 50
  {
    topic: 'Edukasi Diet Penyakit Divertikular Tanpa Radang',
    v: 'Laki-laki 60 tahun baru saja sembuh total dari episode divertikulitis kolon akut 6 minggu lalu (dikonfirmasi bukan keganasan melalui kolonoskopi tindak lanjut). Untuk mencegah kekambuhan serangan divertikulitis dan sembelit, edukasi diet jangka panjang yang dianjurkan berdasarkan bukti terkini adalah?',
    o: [
      'Diet tanpa serat seumur hidup',
      'Minum laksatif stimulan setiap hari',
      'Diet tinggi serat bertahap dan cukup cairan',
      'Puasa makanan padat',
      'Wajib menghindari kacang-kacangan dan biji-bijian selamanya',
    ],
    c: 2,
    e: 'Studi prospektif besar membuktikan kacang, jagung, dan biji-bijian TIDAK meningkatkan risiko divertikulitis; sebaliknya diet tinggi serat, hidrasi cukup, olahraga, dan menghindari rokok/NSAID berlebih menurunkan kekambuhan.',
  },
];

export const GEH_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `geh-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
