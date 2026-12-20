import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const OBSGYN2_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Infeksi Ginekologi',
    v: 'Perempuan 26 tahun mengeluh keputihan berwarna putih keabuan encer berbau amis menyengat (fishy odor) terutama setelah berhubungan seksual. Pemeriksaan mikroskopis ditemukan sel epitel vagina bertabur bakteri (clue cells) dan whiff test (+ dengan KOH 10%). Terapi pilihan utama adalah?',
    o: [
      'Nistatin ovula',
      'Metronidazol 2x500 mg 7 hari',
      'Asiklovir 5x200 mg',
      'Azitromisin 1 gram + Seftriakson',
      'Flukonazol 150 mg dosis tunggal',
    ],
    c: 1,
    e: 'Kriteria Amsel (keputihan homogen abu-abu, pH > 4,5, whiff test +, clue cells +) memastikan Vaginosis Bakterialis (Gardnerella vaginalis); terapi utamanya Metronidazol.',
  },
  // 2
  {
    topic: 'Infeksi Ginekologi',
    v: 'Perempuan 29 tahun penderita diabetes mengeluh gatal hebat di kemaluan dan keputihan kental putih bergumpal seperti susu pecah/keju cottage tanpa bau amis. Mikroskopis dengan KOH 10% menunjukkan pseudohifa dan sel ragi (blastospora). Terapi lini pertama adalah?',
    o: [
      'Metronidazol oral',
      'Antijamur azol',
      'Podofilin',
      'Penisilin G benzatin',
      'Doksisiklin 7 hari',
    ],
    c: 1,
    e: 'Keputihan seperti susu pecah sangat gatal dengan pseudohifa pada KOH 10% adalah Kandidiasis Vulvovaginalis; diobati dengan antijamur azol topikal/oral.',
  },
  // 3
  {
    topic: 'Infeksi Ginekologi',
    v: 'Perempuan 27 tahun mengeluh keputihan berwarna kuning kehijauan berbusa dan berbau tidak sedap disertai nyeri berkemih. Pemeriksaan inspekulo tampak serviks berbintik merah seperti stroberi ("strawberry cervix"). Apa diagnosis dan terapinya?',
    o: [
      'Trikomonas; Metronidazol 2 g',
      'Gonore; sefiksim oral',
      'Klamidia; azitromisin',
      'Kandidiasis; flukonazol',
      'Vaginosis bakterial',
    ],
    c: 0,
    e: 'Keputihan kuning-hijau berbuih, strawberry cervix, dan protozoa berflagel motil pada sediaan basah NaCl adalah Trikomoniasis; obati pasien dan pasangan dengan Metronidazol.',
  },
  // 4
  {
    topic: 'Infeksi Ginekologi',
    v: 'Perempuan 24 tahun datang dengan nyeri perut bawah, demam 38,5°C, dan keputihan mukopurulen sejak 4 hari lalu. Pemeriksaan dalam ditemukan nyeri tekan adneksa bilateral, nyeri tekan uterus, dan nyeri goyang serviks (chandelier sign positif), plano test negatif. Apa diagnosisnya?',
    o: [
      'PID (radang panggul)',
      'KET',
      'Kista Bartholin',
      'Mioma uteri',
      'Endometriosis ringan',
    ],
    c: 0,
    e: 'Nyeri perut bawah + nyeri goyang porsio + nyeri adneksa/uterus dengan tes kehamilan negatif dan demam/leukorea purulen khas PID; diterapi dengan Ceftriaxone IM + Doksisiklin (+ Metronidazol).',
  },
  // 5
  {
    topic: 'Tumor Jinak Ginekologi',
    v: 'Perempuan 25 tahun mengeluh benjolan sangat nyeri di bibir kemaluan kanan bawah sisi posterior (arah jam 5) sejak 3 hari hingga sulit berjalan dan duduk. Tampak massa fluktuatif, hangat, merah berukuran 3 cm di labium majus posterior kanan. Apa diagnosis dan tindakan paling tepat?',
    o: [
      'Kista Nabothi; observasi',
      'Polip serviks; ekstirpasi',
      'Kista Gartner; ekstirpasi',
      'Abses Bartholin; marsupialisasi',
      'Kondiloma; krioterapi',
    ],
    c: 3,
    e: 'Massa nyeri fluktuatif di posterolateral introitus vagina (arah jam 5 atau 7) adalah Abses Bartholin; tatalaksananya marsupialisasi (atau pemasangan kateter Word) + antibiotik.',
  },
  // 6
  {
    topic: 'Tumor Jinak Ginekologi',
    v: 'Perempuan 32 tahun tanpa keluhan keputihan menjalani pemeriksaan inspekulo dan terlihat beberapa benjolan kecil berwarna putih-kekuningan berisi mukus di permukaan ektoserviks, tanpa tanda peradangan maupun perdarahan kontak. Apa diagnosis kelainan jinak ini?',
    o: [
      'Ektropion serviks',
      'Kondiloma akuminata',
      'Kanker serviks stadium I',
      'Kista Nabothi',
      'Polip serviks',
    ],
    c: 3,
    e: 'Kista retensi jinak pada permukaan serviks akibat tersumbatnya kelenjar endoserviks oleh epitel skuamosa disebut Kista Nabothi (tidak memerlukan terapi khusus).',
  },
  // 7
  {
    topic: 'Tumor Jinak Ginekologi',
    v: 'Perempuan 38 tahun datang dengan keluhan haid sangat banyak dan memanjang (menoragia) selama 8 bulan terakhir disertai perut bawah terasa penuh. Palpasi bimanual teraba uterus membesar berbenjol-benjol padat kenyal tidak nyeri, plano test negatif. Apa diagnosis paling mungkin?',
    o: [
      'Kista ovarium',
      'Koriokarsinoma',
      'Adenomiosis difus tanpa benjolan',
      'Polip endoserviks',
      'Mioma uteri (Leiomioma)',
    ],
    c: 4,
    e: 'Perdarahan menstruasi banyak/lama dengan pembesaran uterus berbenjol padat kenyal pada wanita usia reproduktif khas untuk Mioma Uteri (terutama tipe submukosa/intramural).',
  },
  // 8
  {
    topic: 'Ginekologi & Endometriosis',
    v: 'Perempuan 29 tahun belum memiliki anak setelah 4 tahun menikah mengeluh nyeri haid hebat yang semakin memberat (dismenorea sekunder progresif), nyeri saat berhubungan seksual (dispareunia), dan nyeri saat BAB ketika haid. USG menunjukkan kista ovarium berisi cairan homogen ("ground-glass appearance"). Apa diagnosisnya?',
    o: [
      'Endometriosis',
      'Mioma subserosa',
      'Kista folikel fungsional',
      'PID akut',
      'Kista dermoid',
    ],
    c: 0,
    e: 'Dismenorea progresif, dispareunia, infertilitas, dan kista ground-glass pada USG adalah ciri klasik Endometriosis/Endometrioma.',
  },
  // 9
  {
    topic: 'Ginekologi & Adenomiosis',
    v: 'Perempuan 42 tahun multipara (P4A0) datang dengan nyeri haid hebat dan perdarahan haid sangat banyak. Pemeriksaan fisik teraba uterus membesar secara DIFUS, simetris, konsistensi agak lunak dan nyeri tekan saat haid, tanpa nodul berbatas tegas. Apa diagnosisnya?',
    o: [
      'Mioma uteri multipel',
      'PCOS',
      'Kista Bartholin',
      'Adenomiosis',
      'Kanker ovarium',
    ],
    c: 3,
    e: 'Pembesaran uterus simetris/globular (tidak berbenjol-benjol seperti mioma) disertai menoragia dan dismenorea berat pada multipara usia 40-an khas untuk Adenomiosis.',
  },
  // 10
  {
    topic: 'Kegawatan Ginekologi',
    v: 'Perempuan 24 tahun datang ke IGD dengan nyeri perut kanan bawah mendadak sangat hebat sejak 3 jam lalu disertai mual dan muntah setelah berolahraga lompat. TD 110/70 mmHg, suhu 37,1°C, plano test negatif. USG Doppler menunjukkan massa kistik ovarium kanan 7 cm tanpa aliran darah (absent Doppler flow). Apa diagnosis dan tindakannya?',
    o: [
      'Torsio ovarium; detorsi/kistektomi cito',
      'Nyeri ovulasi Mittelschmerz; analgetik oral',
      'Kehamilan ektopik terganggu; metotreksat',
      'Apendisitis akut perforasi; apendektomi cito',
      'Penyakit radang panggul akut; antibiotik oral',
    ],
    c: 0,
    e: 'Nyeri abdomen akut unilateral pada wanita usia subur dengan massa adneksa dan hilangnya aliran darah pada USG Doppler adalah Torsio Ovarium yang membutuhkan pembedahan segera untuk menyelamatkan ovarium.',
  },
  // 11
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 46 tahun P4A0 menikah usia 17 tahun mengeluh keluar darah dari vagina setiap kali selesai berhubungan seksual (post-coital bleeding) dan keputihan berbau busuk. Inspekulo tampak massa eksofitik rapuh mudah berdarah di porsio serviks. Pemeriksaan skrining massal sederhana di puskesmas untuk mendeteksi lesi prakanker serviks adalah?',
    o: [
      'IVA atau Pap smear',
      'HSG',
      'CA-125 serum',
      'USG transabdominal',
      'Mammografi',
    ],
    c: 0,
    e: 'Perdarahan pascakoitus dengan massa serviks rapuh mencurigai karsinoma serviks (perlu biopsi). Untuk skrining lesi prakanker di layanan primer digunakan Tes IVA (asam asetat 3–5%, positif bila acetowhite) atau Pap smear.',
  },
  // 12
  {
    topic: 'Onkologi Ginekologi',
    v: 'Pada pemeriksaan IVA seorang perempuan 35 tahun di puskesmas, setelah porsio diolesi asam asetat 5% selama 1 menit tampak plak putih berbatas tegas (acetowhite) di zona transformasi < 75% tanpa ekstensi ke dinding vagina. Tindakan terapi ablasi rawat jalan yang paling tepat di fasilitas primer/sekunder adalah?',
    o: [
      'Histerektomi radikal',
      'Kemoterapi sisplatin',
      'Observasi 5 tahun tanpa terapi',
      'Radioterapi pelvis',
      'Krioterapi',
    ],
    c: 4,
    e: 'Lesi IVA positif yang memenuhi syarat (tidak meluas ke kanalis/vagina, ukuran <75%, tidak curiga kanker invasif) langsung diterapi secara single-visit approach dengan Krioterapi.',
  },
  // 13
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 58 tahun sudah menopause 8 tahun lalu datang dengan keluhan keluar darah bercak dari vagina sejak 2 bulan terakhir. Pasien memiliki obesitas, hipertensi, dan DMT2 serta belum pernah melahirkan (nulipara). Diagnosis paling penting yang harus disingkirkan dengan biopsi endometrium adalah?',
    o: [
      'Atrofi endometrium saja tanpa evaluasi',
      'Kista Bartholin',
      'Mola hidatidosa',
      'KET',
      'Karsinoma endometrium',
    ],
    c: 4,
    e: 'Perdarahan pascamenopause pada wanita dengan faktor risiko paparan estrogen tak terlawan (obesitas, nulipara, DM, hipertensi) wajib dievaluasi USG ketebalan endometrium dan biopsi untuk menyingkirkan kanker endometrium.',
  },
  // 14
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 56 tahun mengeluh perut membesar cepat dalam 4 bulan terakhir, cepat kenyang, kembung, dan berat badan turun. Pemeriksaan fisik ditemukan asites dan massa padat kistik ireguler terfiksasi di adneksa kiri. Penanda tumor serum yang paling umum meningkat pada kondisi ini adalah?',
    o: [
      'CEA saja',
      'Beta-HCG',
      'PSA',
      'CA-125',
      'AFP',
    ],
    c: 3,
    e: 'Massa adneksa kompleks disertai asites dan gejala perut kembung pada wanita pascamenopause mencurigai karsinoma ovarium epitelial, dengan penanda tumor CA-125.',
  },
  // 15
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 28 tahun dengan riwayat melahirkan mola hidatidosa 4 bulan lalu datang dengan perdarahan pervaginam persisten, batuk darah, dan kadar beta-HCG serum melonjak sangat tinggi (> 100.000 mIU/mL) padahal USG tidak ada janin. Foto toraks menunjukkan nodul multipel ("cannonball"). Apa diagnosisnya?',
    o: [
      'Mioma uteri',
      'Tuberkulosis milier',
      'Koriokarsinoma',
      'Kehamilan normal baru',
      'Kanker serviks',
    ],
    c: 2,
    e: 'Peningkatan tajam beta-HCG pasca mola/kehamilan dengan metastasis paru (cannonball) khas untuk Koriokarsinoma; sangat kemosensitif (Metotreksat/EMA-CO).',
  },
  // 16
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Perempuan 26 tahun baru melahirkan 4 minggu yang lalu dan sedang menyusui bayinya secara eksklusif. Ia ingin menunda kehamilan dengan kontrasepsi hormonal yang TIDAK mengganggu produksi ASI. Kontrasepsi manakah yang tepat?',
    o: [
      'Pil KB kombinasi',
      'Progestin / AKDR',
      'Cincin vagina estrogen',
      'Koyo transdermal estrogen',
      'Suntik KB 1 bulan',
    ],
    c: 1,
    e: 'Estrogen pada kontrasepsi kombinasi menurunkan volume ASI dan meningkatkan risiko tromboemboli nifas; ibu menyusui direkomendasikan metode non-hormonal (MAL, AKDR, kondom) atau progestin-only.',
  },
  // 17
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Perempuan 34 tahun dengan riwayat hipertensi berat (TD 170/105 mmHg) dan migrain dengan aura datang meminta konsultasi KB jangka panjang. Metode kontrasepsi manakah yang DIKONTRAINDIKASIKAN mutlak (Kategori 4 WHO)?',
    o: [
      'Kondom lateks pria',
      'Metode tubektomi',
      'Implan levonorgestrel',
      'AKDR tembaga (Cu-IUD)',
      'Pil KB kombinasi estrogen',
    ],
    c: 4,
    e: 'Hipertensi berat (≥ 160/100 mmHg) dan migrain dengan aura merupakan kontraindikasi mutlak (WHO MEC 4) untuk kontrasepsi yang mengandung estrogen karena risiko stroke dan tromboemboli.',
  },
  // 18
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Seorang ibu yang melahirkan 2 bulan lalu ingin menggunakan Metode Amenorea Laktasi (MAL) sebagai kontrasepsi alami. Ketiga syarat mutlak agar MAL efektif > 98% adalah?',
    o: [
      'Hanya menyusui malam hari dan bayi < 9 bulan',
      'Sudah mendapat haid teratur dan bayi < 6 bulan',
      'Memberikan ASI perah memakai botol susu rutin',
      'Menyusui campur formula dan bayi < 12 bulan',
      'Amenorea, ASI penuh, bayi < 6 bulan',
    ],
    c: 4,
    e: 'Syarat mutlak efektivitas MAL: (1) Ibu belum haid lagi, (2) Bayi disusui secara eksklusif tanpa tambahan makanan/cairan lain (on demand), (3) Usia bayi kurang dari 6 bulan.',
  },
  // 19
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Perempuan 23 tahun mengalami hubungan seksual tanpa pengaman 36 jam yang lalu karena kondom robek dan sangat khawatir hamil. Jenis kontrasepsi darurat (kondar) yang paling efektif dan tersedia luas di Indonesia dalam 72–120 jam pascakoitus adalah?',
    o: [
      'Misoprostol',
      'Implan 2 batang',
      'Pil KB kombinasi 1 tablet saja',
      'Levonorgestrel 1,5 mg tunggal',
      'Suntik DMPA segera',
    ],
    c: 3,
    e: 'Kontrasepsi darurat dapat menggunakan Levonorgestrel 1,5 mg dosis tunggal (< 72 jam), Ulipristal asetat (< 120 jam), atau pemasangan AKDR Cu-T (< 5 hari).',
  },
  // 20
  {
    topic: 'Gangguan Haid & Endokrin',
    v: 'Perempuan 19 tahun datang dengan keluhan belum pernah mengalami haid sama sekali seumur hidupnya (amenorea primer). Tinggi badan 142 cm, leher berselaput (webbed neck), dada lebar dengan jarak puting berjauhan, dan tidak ada perkembangan payudara. Kariotipe pasien ini adalah?',
    o: [
      '47,XXX',
      '45,X (Turner)',
      '46,XX',
      '47,XXY',
      '46,XY (AIS)',
    ],
    c: 1,
    e: 'Perawakan pendek, webbed neck, shield chest, dan disgenesis gonad dengan amenorea primer adalah Sindrom Turner (kariotipe 45,X / 45,XO).',
  },
  // 21
  {
    topic: 'Gangguan Haid & Endokrin',
    v: 'Perempuan 20 tahun mengeluh belum pernah menstruasi, namun perkembangan payudara dan rambut pubis normal (Tanner IV). Pada pemeriksaan genitalia eksterna tampak selaput di introitus vagina menonjol kebiruan dan tegang, disertai nyeri perut bawah siklik tiap bulan. Apa diagnosis dan tindakannya?',
    o: [
      'Sindrom Turner; terapi sulih hormon',
      'Menopause prematur; terapi estrogen',
      'Himen imperforata; himenektomi',
      'Sindrom ovarium polikistik; pil kombinasi',
      'Agenesis Mulleri (MRKH); dilatasi vagina',
    ],
    c: 2,
    e: 'Amenorea primer dengan tanda seks sekunder normal, nyeri perut siklik bulanan, dan selaput kebiruan menonjol (hematokolpos) khas Himen Imperforata; terapinya insisi himen (himenektomi).',
  },
  // 22
  {
    topic: 'Gangguan Haid & Endokrin',
    v: 'Perempuan 28 tahun mengeluh tidak haid selama 8 bulan sejak menjalani kuretase agresif pasca abortus inkomplit yang terinfeksi. Tes kehamilan negatif, kadar FSH/LH/estrogen normal, namun tidak terjadi perdarahan setelah uji progestin maupun uji kombinasi estrogen-progestin. Apa diagnosisnya?',
    o: [
      'Prolaktinoma',
      'Kegagalan ovarium prematur',
      'PCOS',
      'Sindrom Asherman',
      'Sindrom Sheehan',
    ],
    c: 3,
    e: 'Amenorea sekunder pasca kuretase dengan kegagalan withdrawal bleeding setelah pemberian estrogen-progestin menunjukkan kelainan pada kompartemen uterus/endometrium berupa sinekia intrauterin (Sindrom Asherman).',
  },
  // 23
  {
    topic: 'Gangguan Haid & Endokrin',
    v: 'Perempuan 32 tahun mengalami perdarahan hebat saat melahirkan 1 tahun lalu hingga syok berkepanjangan. Sejak itu ASI tidak keluar sama sekali (agalaktia), tidak pernah haid lagi, rambut ketiak/pubis rontok, dan sering lemas serta kedinginan. Apa diagnosisnya?',
    o: [
      'Penyakit Addison primer',
      'Sindrom Asherman',
      'Sindrom Sheehan',
      'Tiroiditis postpartum',
      'PCOS',
    ],
    c: 2,
    e: 'Syok perdarahan obstetri hebat dapat menyebabkan infark kelenjar hipofisis anterior (Sindrom Sheehan), ditandai kegagalan laktasi, amenorea, dan panhipopituitarisme.',
  },
  // 24
  {
    topic: 'Perdarahan Uterus Abnormal',
    v: 'Remaja perempuan 15 tahun sejak menarke 1 tahun lalu haidnya sangat tidak teratur, terkadang memanjang 12 hari dengan darah banyak, kadang tidak haid 2 bulan. Pemeriksaan fisik, USG panggul, dan faktor koagulasi normal. Menurut klasifikasi FIGO PALM-COEIN, penyebab tersering pada remaja ini adalah?',
    o: [
      'A (adenomiosis dinding miometrium)',
      'P (polip kavum uteri atau endoserviks)',
      'L (leiomioma uteri submukosa)',
      'O (gangguan ovulasi/anovulatorik)',
      'M (malignansi atau hiperplasia atipik)',
    ],
    c: 3,
    e: 'Perdarahan uterus abnormal pada tahun-tahun awal pascamenarke paling sering disebabkan disfungsi ovulasi (AUB-O) akibat aksis hipotalamus-hipofisis-ovarium yang belum matur.',
  },
  // 25
  {
    topic: 'Infertilitas',
    v: 'Pasangan suami istri menikah 2 tahun rutin berhubungan tanpa kontrasepsi belum memiliki anak. Istri haid teratur 28 hari. Pemeriksaan awal terpenting untuk mengevaluasi faktor suami dan patensi tuba falopi istri secara berturut-turut adalah?',
    o: [
      'Biopsi testis dan laparotomi',
      'CT scan pelvis dan urinalisis',
      'Kultur darah dan foto polos abdomen',
      'Kadar testosteron saja dan Pap smear',
      'Analisis sperma dan HSG patensi tuba',
    ],
    c: 4,
    e: 'Evaluasi dasar pasangan infertil mencakup analisis semen untuk faktor pria, penilaian ovulasi, serta HSG untuk menilai patensi tuba falopi dan rongga uterus.',
  },
  // 26
  {
    topic: 'Prolaps Organ Panggul',
    v: 'Perempuan 62 tahun P6A0 mengeluh terasa ada benjolan keluar dari jalan lahir yang semakin menonjol saat mengejan atau berdiri lama. Pada pemeriksaan tampak seluruh bagian uterus keluar melewati introitus vagina (prosidensia uteri). Termasuk derajat berapakah prolaps uteri ini (sistem POP-Q / Baden-Walker)?',
    o: [
      'Prolaps uteri derajat I ringan',
      'Prolaps uteri derajat III lanjut',
      'Derajat IV (prosidensia)',
      'Prolaps uteri derajat II sedang',
      'Posisi anatomi dasar panggul normal',
    ],
    c: 2,
    e: 'Eversi lengkap seluruh panjang vagina dan seluruh korpus uteri menonjol keluar melewati himen/introitus disebut prolaps uteri derajat IV (prosidensia).',
  },
  // 27
  {
    topic: 'Uroginekologi',
    v: 'Perempuan 52 tahun P4A0 mengeluh sering keluar urin tanpa disadari setiap kali ia batuk, bersin, tertawa terbahak-bahak, atau mengangkat barang berat. Tidak ada rasa ingin kencing mendadak sebelumnya. Jenis inkontinensia urin dan latihan awal yang dianjurkan adalah?',
    o: [
      'Inkontinensia fungsional; furosemid',
      'Fistula vesikovaginal; antibiotik',
      'Urge incontinence; oksibutinin',
      'Stress urinary incontinence; Kegel',
      'Overflow incontinence; kateterisasi',
    ],
    c: 3,
    e: 'Kebocoran urin saat peningkatan tekanan intraabdomen (batuk/bersin) akibat kelemahan otot dasar panggul pada multipara adalah Stress Urinary Incontinence; lini pertama adalah senam Kegel.',
  },
  // 28
  {
    topic: 'Uroginekologi',
    v: 'Perempuan 34 tahun pasca persalinan macet yang lama di rumah 3 minggu lalu mengeluh urin terus-menerus merembes keluar melalui vagina sepanjang hari tanpa terasa ingin berkemih. Pemeriksaan inspekulo dengan pewarnaan metilen biru ke dalam kandung kemih menunjukkan cairan biru keluar melalui dinding anterior vagina. Apa diagnosisnya?',
    o: [
      'Overflow incontinence',
      'Urge urinary incontinence',
      'Fistula vesikovagina',
      'Stress urinary incontinence',
      'Prolaps uteri derajat IV',
    ],
    c: 2,
    e: 'Persalinan macet lama menyebabkan nekrosis tekanan antara kandung kemih dan vagina sehingga terbentuk Fistula Vesikovaginal (tes metilen biru/dye test positif keluar dari vagina).',
  },
  // 29
  {
    topic: 'IMS & Ulkus Genital',
    v: 'Perempuan 25 tahun datang dengan luka tunggal di labia mayora yang berbentuk bulat, dasar bersih, tepi rata dan keras (indurasi), serta TIDAK NYERI sama sekali, disertai pembesaran KGB inguinal bilateral tidak nyeri. Apa diagnosis dan terapi lini pertamanya?',
    o: [
      'Herpes genitalis primer; asiklovir oral',
      'Karsinoma sel skuamosa vulva; eksisi luas',
      'Sifilis primer; Benzatin Penisilin G',
      'Limfogranuloma venereum; doksisiklin',
      'Ulkus mole chancroid; azitromisin 1 g',
    ],
    c: 2,
    e: 'Ulkus soliter, dasar bersih, indurasi, tidak nyeri (chancre / ulkus durum) adalah Sifilis Primer (Treponema pallidum); terapi pilihan utama adalah Benzatin Penisilin G 2,4 juta IU IM dosis tunggal.',
  },
  // 30
  {
    topic: 'IMS & Ulkus Genital',
    v: 'Perempuan 27 tahun mengeluh luka borok multipel yang SANGAT NYERI di vulva dengan dasar kotor mudah berdarah dan tepi bergaung, disertai pembesaran KGB inguinal unilateral yang nyeri dan bernanah (bubo). Bakteri penyebab dan terapinya adalah?',
    o: [
      'HPV; podofilin topikal',
      'Haemophilus ducreyi; Azitromisin',
      'HSV-2; asiklovir 7 hari',
      'Treponema pallidum; penisilin',
      'Chlamydia; metronidazol oral',
    ],
    c: 1,
    e: 'Ulkus multipel kotor, tepi tidak rata/bergaung, dan sangat nyeri khas Ulkus Mole (Chancroid) akibat Haemophilus ducreyi.',
  },
  // 31
  {
    topic: 'IMS & Kutil Kelamin',
    v: 'Perempuan 23 tahun datang dengan benjolan-benjolan kecil multipel bertangkai dengan permukaan berjonjot-jonjot menyerupai jengger ayam / bunga kol di sekitar vulva dan perineum yang tidak nyeri. Apa etiologi terseringnya?',
    o: [
      'Bakteri spiroketa Treponema pallidum',
      'HPV risiko rendah tipe 6 dan 11',
      'Poxvirus penyebab moluskum kontagiosum',
      'Virus herpes simpleks tipe 1 dan 2',
      'Human papillomavirus tipe 16 dan 18',
    ],
    c: 1,
    e: 'Kondiloma akuminata (kutil kelamin) disebabkan terutama oleh HPV risiko rendah tipe 6 dan 11 (berbeda dengan HPV 16 dan 18 yang menyebabkan kanker serviks).',
  },
  // 32
  {
    topic: 'Kista & Tumor Ovarium',
    v: 'Perempuan 25 tahun ditemukan memiliki kista ovarium kanan berdiameter 6 cm pada USG dengan gambaran hiperekoik kompleks, bayangan akustik (kalsifikasi gigi/tulang), dan lapis lemak-cairan. Pada operasi ditemukan rambut, lemak sebasea, dan gigi di dalam kista. Apa diagnosisnya?',
    o: [
      'Teratoma matur',
      'Disgerminoma',
      'Endometrioma',
      'Kistadenoma serosum',
      'Kista korpus luteum',
    ],
    c: 0,
    e: 'Tumor sel germinal jinak tersering pada wanita muda yang berisi jaringan dari tiga lapis germinal (rambut, sebum, gigi, tulang) adalah Teratoma Kistik Matur (kista dermoid).',
  },
  // 33
  {
    topic: 'Menopause & Hormon',
    v: 'Perempuan 53 tahun tidak haid selama 14 bulan mengeluh sering merasa semburan panas mendadak di wajah dan dada (hot flashes), berkeringat malam, dan vagina terasa kering serta nyeri saat berhubungan. Pemeriksaan hormon khas menopause menunjukkan?',
    o: [
      'Prolaktin sangat tinggi',
      'Beta-HCG positif',
      'FSH sangat rendah, estradiol tinggi',
      'TSH tinggi',
      'FSH meningkat tinggi & Estradiol rendah',
    ],
    c: 4,
    e: 'Penurunan fungsi folikel ovarium menyebabkan hilangnya umpan balik negatif ke hipofisis sehingga kadar FSH meningkat tajam sementara estradiol turun.',
  },
  // 34
  {
    topic: 'Ginekologi Remaja',
    v: 'Perempuan 22 tahun mengeluh nyeri haid sejak pertama kali menstruasi, muncul beberapa jam sebelum hingga hari ke-2 haid berupa kram perut bawah yang membaik setelah minum ibuprofen. Pemeriksaan panggul dan USG uterus/adneksa sepenuhnya normal. Apa diagnosis dan mekanismenya?',
    o: [
      'Mioma uteri submukosa bertangkai',
      'Dismenorea primer (prostaglandin)',
      'Penyakit radang panggul kronis berulang',
      'Adenomiosis difusa dengan pembesaran uterus',
      'Dismenorea sekunder akibat endometriosis',
    ],
    c: 1,
    e: 'Nyeri haid tanpa kelainan patologi panggul pada usia muda adalah Dismenorea Primer akibat pelepasan prostaglandin F2-alfa yang memicu kontraksi miometrium berlebih; responsif terhadap NSAID.',
  },
  // 35
  {
    topic: 'Kegawatan Ginekologi',
    v: 'Perempuan 24 tahun datang ke klinik setelah menjadi korban kekerasan seksual 18 jam yang lalu. Selain visum et repertum dan dukungan psikologis, paket tata laksana medis pencegahan yang wajib ditawarkan adalah?',
    o: [
      'Hanya antibiotik topikal pada luka luar',
      'Tindakan kuretase kavum uteri profilaksis',
      'Vaksinasi campak rubela dan polio ulang',
      'Kontrasepsi darurat, IMS & PEP HIV',
      'Menunggu putusan pengadilan terlebih dahulu',
    ],
    c: 3,
    e: 'Korban kekerasan seksual < 72 jam memerlukan penatalaksanaan komprehensif meliputi pencegahan kehamilan (kondar), profilaksis IMS, profilaksis pasca-pajanan (PEP) HIV, dan perawatan trauma.',
  },
  // 36
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Perempuan 35 tahun akseptor AKDR (IUD) Copper-T datang mengeluh nyeri perut ringan dan saat diperiksa inspekulo benang AKDR tidak terlihat di OUE. Tes kehamilan negatif. Langkah pemeriksaan awal yang paling tepat adalah?',
    o: [
      'Kuretase',
      'Pemeriksaan USG panggul',
      'Pasang AKDR baru tanpa mencari yang lama',
      'Berikan misoprostol',
      'Langsung laparoskopi',
    ],
    c: 1,
    e: 'Benang AKDR hilang (missing IUD strings) setelah menyingkirkan kehamilan dievaluasi dengan USG untuk melihat apakah AKDR masih di dalam kavum uteri (benang tergulung), sudah ekspulsi, atau mengalami translokasi ke rongga abdomen (foto polos).',
  },
  // 37
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Perempuan 30 tahun menggunakan suntik KB 3 bulan (DMPA) selama 1 tahun datang dengan keluhan sudah 6 bulan tidak mengalami menstruasi sama sekali. Hasil tes kehamilan negatif dan pemeriksaan fisik normal. Bagaimana edukasi yang tepat?',
    o: [
      'Amenorea wajar; lanjutkan DMPA',
      'Segera ganti pil kombinasi meski menyusui',
      'Segera kuretase karena darah kotor menumpuk',
      'Pasien mengalami menopause dini permanen',
      'Minum obat pelancar haid dosis tinggi bulanan',
    ],
    c: 0,
    e: 'Progestin kerja panjang (DMPA/implan) menyebabkan atrofi endometrium sehingga sering menimbulkan amenorea; ini bukan penumpukan darah kotor dan tidak berbahaya bila kehamilan telah disingkirkan.',
  },
  // 38
  {
    topic: 'Infeksi Ginekologi',
    v: 'Perempuan 28 tahun datang dengan benjolan kecil di labium majus yang tidak nyeri, permukaan licin dengan cekungan di tengah (delle/umbilikasi sentral), dan bila dipencet keluar massa putih seperti nasi (badan moluskum). Penyebabnya adalah?',
    o: [
      'HPV tipe 6 & 11',
      'Treponema pallidum',
      'Poxvirus (Moluskum kontagiosum)',
      'Jamur Candida albicans',
      'Virus herpes simpleks 2',
    ],
    c: 2,
    e: 'Papul berbentuk kubah dengan umbilikasi sentral (delle) berisi badan moluskum adalah Moluskum Kontagiosum yang disebabkan oleh Poxvirus.',
  },
  // 39
  {
    topic: 'Sindrom Premenstruasi',
    v: 'Perempuan 27 tahun selalu mengalami iritabilitas berat, suasana hati tertekan, cemas, nyeri payudara, dan kembung selama 5–7 hari sebelum menstruasi yang segera menghilang 1–2 hari setelah haid keluar, hingga mengganggu pekerjaannya setiap bulan. Terapi farmakologis lini pertama untuk PMDD adalah?',
    o: [
      'Metotreksat tunggal',
      'SSRI kontinu atau fase luteal',
      'Antipsikotik tipikal',
      'Histerektomi total',
      'Hormon testosteron',
    ],
    c: 1,
    e: 'Premenstrual Dysphoric Disorder (PMDD) ditatalaksana efektif secara farmakologis dengan SSRI (lini pertama) maupun pil KB kombinasi mengandung drospirenon.',
  },
  // 40
  {
    topic: 'Kelainan Anatomi Ginekologi',
    v: 'Perempuan 21 tahun datang karena belum pernah haid. Payudara dan rambut pubis berkembang normal, tidak ada nyeri perut siklik. Pada pemeriksaan, vagina tampak buntu (pendek 2 cm) dan pada USG tidak ditemukan adanya uterus maupun sepertiga atas vagina, sementara ovarium normal dan kariotipe 46,XX. Apa diagnosisnya?',
    o: [
      'Sindrom insensitivitas androgen (AIS)',
      'Sindrom Kallmann',
      'Himen imperforata',
      'Sindrom Turner',
      'Sindrom Mayer-Rokitansky-Kuster-Hauser',
    ],
    c: 4,
    e: 'Agenesis uterus dan vagina proksimal pada wanita 46,XX dengan ovarium dan ciri seks sekunder normal adalah Sindrom MRKH (berbeda dengan AIS yang berkariotipe 46,XY dan tanpa rambut pubis).',
  },
  // 41
  {
    topic: 'Ginekologi & Payudara',
    v: 'Perempuan 32 tahun mengeluh kedua payudaranya terasa nyeri dan berbenjol-benjol seperti butiran halus menjelang menstruasi, kemudian nyeri dan ukuran benjolan berkurang setelah haid selesai. Apa diagnosis yang paling sesuai?',
    o: [
      'Fibrokistik payudara',
      'Mastitis tuberkulosis',
      'Karsinoma mammae bilateral',
      'Tumor Phyllodes',
      'Penyakit Paget puting',
    ],
    c: 0,
    e: 'Benjolan dan nyeri payudara siklik bilateral yang dipengaruhi fluktuasi hormon menstruasi merupakan kondisi jinak Perubahan Fibrokistik Payudara.',
  },
  // 42
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 23 tahun dengan riwayat kista ovarium fungsional berukuran 4 cm berdinding tipis anekoik tanpa septa maupun bagian padat pada pemeriksaan USG, tidak ada keluhan nyeri. Bagaimana penanganan yang paling tepat?',
    o: [
      'Pemberian kemoterapi sistemik neoadjuvan',
      'Tindakan laparotomi eksplorasi diagnostik',
      'Observasi dan USG ulang 2–3 siklus',
      'Terapi radioterapi pelvis dosis penuh',
      'Tindakan ooforektomi unilateral segera',
    ],
    c: 2,
    e: 'Kista ovarium simpel/fungsional ukuran < 5–7 cm pada wanita premenopause umumnya regresi spontan dalam 1–3 siklus haid sehingga cukup diobservasi.',
  },
  // 43
  {
    topic: 'Ginekologi & Fertilitas',
    v: 'Perempuan 29 tahun penderita PCOS ingin hamil namun mengalami siklus anovulatorik (haid hanya 3 kali setahun). Obat induksi ovulasi oral lini pertama yang direkomendasikan untuk meningkatkan keberhasilan ovulasi adalah?',
    o: [
      'Metotreksat',
      'DMPA',
      'Letrozole atau Klomifen sitrat',
      'Levonorgestrel',
      'Bromokriptin tunggal pada prolaktin normal',
    ],
    c: 2,
    e: 'Letrozole kini menjadi lini pertama induksi ovulasi pada PCOS (dengan Klomifen sitrat sebagai alternatif utama).',
  },
  // 44
  {
    topic: 'Komplikasi Operasi Ginekologi',
    v: 'Perempuan 45 tahun pasca histerektomi total 5 hari lalu mengeluh nyeri pinggang kanan dan demam. Pada pemeriksaan USG ditemukan hidronefrosis ginjal kanan yang sebelumnya tidak ada. Struktur anatomi apakah yang paling berisiko terligasi/cedera saat mengikat arteri uterina pada histerektomi?',
    o: [
      'Ureter (bawah a. uterina)',
      'Vena safena magna',
      'Rektum',
      'Nervus pudendus',
      'Arteri iliaka eksterna',
    ],
    c: 0,
    e: 'Ureter menyilang di bawah arteri uterina sekitar 1,5–2 cm lateral dari serviks ("water under the bridge"), menjadikannya struktur paling rentan cedera saat histerektomi.',
  },
  // 45
  {
    topic: 'Kelainan Haid',
    v: 'Seorang perempuan memiliki siklus haid yang selalu teratur namun jarak antara hari pertama haid ke hari pertama haid berikutnya hanya 18 hari (lebih pendek dari 21 hari). Istilah gangguan pola siklus haid ini adalah?',
    o: [
      'Polimenorea',
      'Hipomenorea',
      'Menoragia',
      'Oligomenorea',
      'Metroragia',
    ],
    c: 0,
    e: 'Siklus haid terlalu pendek (< 21 hari) disebut Polimenorea; siklus > 35 hari disebut Oligomenorea.',
  },
  // 46
  {
    topic: 'Onkologi Ginekologi',
    v: 'Perempuan 24 tahun belum menikah datang untuk pencegahan kanker serviks. Vaksinasi HPV (kuadrivalen/nonavalen) paling optimal bekerja mencegah infeksi tipe onkogenik utama mana?',
    o: [
      'HPV 1 dan 2',
      'HPV 16 dan 18',
      'HPV 6 dan 11 sebagai penyebab utama kanker',
      'HSV 1 dan 2',
      'EBV',
    ],
    c: 1,
    e: 'HPV tipe 16 dan 18 merupakan tipe onkogenik risiko tinggi yang bertanggung jawab atas ~70% kanker serviks di seluruh dunia.',
  },
  // 47
  {
    topic: 'Ginekologi Infeksi',
    v: 'Perempuan 26 tahun mengeluh keputihan purulen, disuria, dan nyeri perut bawah ringan. Pada pewarnaan Gram sekret endoserviks ditemukan diplokokus Gram-negatif intraseluler di dalam leukosit PMN. Regimen terapi lini pertama sesuai pedoman IMS adalah?',
    o: [
      'Asiklovir oral 5 × 200 mg selama 7 hari',
      'Penisilin V oral 4 × 500 mg selama 10 hari',
      'Flukonazol 150 mg oral dosis tunggal',
      'Seftriakson IM + Doksisiklin oral',
      'Metronidazol 2 gram oral dosis tunggal',
    ],
    c: 3,
    e: 'Diplokokus Gram-negatif intraseluler khas Neisseria gonorrhoeae; selalu diterapi ganda dengan regimen anti-klamidia (doksisiklin/azitromisin) karena tingginya ko-infeksi.',
  },
  // 48
  {
    topic: 'Ginekologi Payudara',
    v: 'Perempuan 54 tahun mengeluh puting payudara kanannya tampak merah, bersisik, gatal seperti eksim namun tidak membaik dengan salep kortikosteroid selama 2 bulan, disertai keluar cairan berdarah dan teraba massa di bawah areola. Apa diagnosis yang paling dicurigai?',
    o: [
      'Kandidiasis kutis',
      'Fibroadenoma',
      'Dermatitis kontak alergi',
      'Eksema atopik',
      'Penyakit Paget payudara',
    ],
    c: 4,
    e: 'Lesi menyerupai eksim kronis pada puting dan areola yang refrakter terhadap steroid topikal hampir selalu menandakan karsinoma duktus in situ/invasif di bawahnya (Penyakit Paget payudara).',
  },
  // 49
  {
    topic: 'Keluarga Berencana (KB)',
    v: 'Pasangan suami istri yang sudah memiliki 3 anak (anak terkecil usia 5 tahun) menginginkan metode kontrasepsi permanen untuk istri karena istri berusia 38 tahun dan tidak ingin hamil lagi. Metode apakah yang paling sesuai dan bagaimana syarat persetujuannya?',
    o: [
      'Kondom',
      'Pil darurat setiap minggu',
      'KB kalender',
      'Implan 3 tahun tanpa konseling',
      'Tubektomi (MOW) dengan persetujuan',
    ],
    c: 4,
    e: 'Tubektomi (Metode Operasi Wanita / MOW) adalah kontrasepsi mantap/permanen melalui oklusi tuba falopi yang memerlukan konseling matang dan persetujuan tindakan medis (informed consent).',
  },
  // 50
  {
    topic: 'Kelainan Endokrin Ginekologi',
    v: 'Seorang remaja perempuan 17 tahun dibawa ibunya karena belum haid, payudara berkembang normal, tinggi badan normal, namun rambut pubis dan ketiak sama sekali tidak tumbuh. Pemeriksaan genitalia eksterna tampak vagina pendek buntu dan tidak teraba uterus; terdapat benjolan kecil di kedua kanalis inguinalis. Kariotipe menunjukkan 46,XY. Apa diagnosisnya?',
    o: [
      'Sindrom Turner',
      'Sindrom MRKH',
      'Androgen Insensitivity (CAIS)',
      'Sindrom Klinefelter',
      'Hiperplasia adrenal kongenital',
    ],
    c: 2,
    e: 'Fenotipe wanita dengan payudara berkembang (aromatisasi testosteron menjadi estrogen), tidak ada rambut pubis/aksila, tidak ada uterus (AMH dari testis mengregresi duktus Mulleri), testis di inguinal, dan kariotipe 46,XY khas CAIS.',
  },
];

export const OBSGYN2_QUESTIONS: Question[] = OBSGYN2_CASES.map((item, idx) => ({
  id: `obsgyn2-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
