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
    topic: 'Klasifikasi PUA (PALM-COEIN) — Kategori Struktural vs Non-Struktural',
    v: 'Perempuan 39 tahun datang dengan keluhan haid sangat banyak dan memanjang hingga 10 hari setiap bulan sejak 6 bulan terakhir. Dalam sistem klasifikasi FIGO PALM-COEIN untuk Perdarahan Uterus Abnormal (PUA), manakah yang seluruhnya termasuk kelompok penyebab STRUKTURAL (PALM) yang dapat dinilai lewat pencitraan USG atau histopatologi?',
    o: [
      'Koagulopati, Disfungsi Ovulasi, Endometrial, Iatrogenik',
      'Polip, Adenomiosis, Leiomioma, Malignansi dan Hiperplasia',
      'Endometrial, Leiomioma, Koagulopati, Polip',
      'Disfungsi Ovulasi, Adenomiosis, Iatrogenik, Malignansi',
      'Not yet classified, Koagulopati, Polip, Endometrial',
    ],
    c: 1,
    e: 'Sistem FIGO PALM-COEIN membagi penyebab PUA menjadi kelompok struktural PALM (Polyp, Adenomyosis, Leiomyoma, Malignancy & hyperplasia) dan non-struktural COEIN (Coagulopathy, Ovulatory dysfunction, Endometrial, Iatrogenic, Not otherwise classified).',
  },
  // 02
  {
    topic: 'Polip Endometrium (PUA-P)',
    v: 'Perempuan 41 tahun mengeluh perdarahan bercak di antara siklus haid (metroragia/intermenstrual bleeding) dan pascasenggama ringan sejak 4 bulan. Plano test negatif, pemeriksaan spekulum serviks tampak licin. USG transvaginal pada fase proliferasi atau Sonohisterografi (SIS) menunjukkan lesi fokal hiperekoik berbatas tegas di dalam kavum uteri dengan satu tangkai pembuluh darah tunggal (feeding vessel) pada Doppler. Diagnosis dan tata laksana pilihannya adalah?',
    o: [
      'Adenomiosis; histerektomi total segera',
      'Polip endometrium (PUA-P); histeroskopi operatif polipektomi dan pemeriksaan histopatologi',
      'Sindrom Asherman; terapi estrogen dosis tinggi saja',
      'Koagulopati; transfusi trombosit',
      'PCOS; metformina tunggal',
    ],
    c: 1,
    e: 'Polip endometrium khas menimbulkan perdarahan intermenstrual atau pascamenopause; sonohisterografi/USG Doppler memperlihatkan lesi intrakaviter bertangkai pembuluh darah tunggal dan diterapi eksisi histeroskopi.',
  },
  // 03
  {
    topic: 'Adenomiosis (PUA-A)',
    v: 'Perempuan 42 tahun multipara P3A0 datang dengan dismenore progresif yang makin berat sejak 2 tahun disertai haid sangat banyak (hipermenore/menoragia). Pada pemeriksaan bimanual teraba uterus membesar simetris globular seukuran kehamilan 10 minggu, agak lunak dan nyeri tekan terutama saat haid, tanpa benjolan berbatas tegas. USG transvaginal menunjukkan penebalan miometrium dinding posterior asimetris, striae linier hiperekoik ("venetian blind"), dan kista-kista kecil miometrium tanpa simpai tegas. Diagnosisnya adalah?',
    o: [
      'Leiomioma uteri subserosa',
      'Adenomiosis (PUA-A)',
      'Polip endoserviks',
      'Endometriosis tuba bilateral saja',
      'Karsinoma serviks stadium IIB',
    ],
    c: 1,
    e: 'Adenomiosis (invasi kelenjar dan stroma endometrium ke dalam miometrium) khas pada wanita multipara usia 40-an dengan menoragia, dismenore berat, dan pembesaran uterus globular difus nyeri tekan tanpa kapsul tegas seperti mioma.',
  },
  // 04
  {
    topic: 'Tata Laksana Adenomiosis (Konservatif vs Definitif)',
    v: 'Perempuan 40 tahun P2A0 terdiagnosis adenomiosis simtomatik dengan menoragia dan dismenore berat, Hb 9,5 g/dL, namun pasien menolak operasi pengangkatan rahim. Selain suplemen besi dan asam mefenamat saat haid, pilihan terapi hormonal jangka panjang paling efektif untuk mengontrol perdarahan dan nyeri adenomiosis sambil mempertahankan uterus adalah?',
    o: [
      'Estrogen tunggal tanpa progestin',
      'AKDR pelepas levonorgestrel (LNG-IUS / Mirena) atau progestin/pil kombinasi kontinyu',
      'Klomifen sitrat 50 mg selama 5 hari',
      'Aspirin dosis tinggi tiap hari',
      'Antibiotik doksisiklin 21 hari',
    ],
    c: 1,
    e: 'LNG-IUS sangat efektif menekan proliferasi endometrium dan kelenjar ektopik adenomiosis sehingga mengurangi volume haid dan dismenore secara bermakna; histerektomi adalah terapi definitif bila tidak menginginkan fertilitas dan gagal medikamentosa.',
  },
  // 05
  {
    topic: 'Perdarahan Uterus Abnormal Akibat Disfungsi Ovulasi (PUA-O)',
    v: 'Remaja perempuan 16 tahun (menarke 1 tahun lalu) datang dengan haid tidak teratur dengan interval memanjang 45–90 hari lalu tiba-tiba keluar darah sangat banyak tanpa nyeri kram haid (haid anovulatorik), Hb 10,8 g/dL, vital stabil, tidak ada riwayat memar atau perdarahan gusi. USG pelvik normal. Patofisiologi utama keluhan ini adalah?',
    o: [
      'Defisiensi faktor VIII berat sejak lahir',
      'Stimulasi estrogen terus-menerus tanpa penyeimbang progesteron akibat belum matangnya aksis hipotalamus-hipofisis-ovarium (anovulasi) sehingga endometrium meluruh tidak sinkron',
      'Karsinoma endometrium invasif',
      'Ruptur kehamilan ektopik',
      'Atrofi endometrium pascamenopause',
    ],
    c: 1,
    e: 'Pada awal masa remaja (1–2 tahun pascamenarke) atau perimenopause, siklus anovulatorik membuat folikel gagal pecah sehingga tidak terbentuk korpus luteum penghasil progesteron; endometrium menebal rapuh akibat estrogen tak terimbangi (PUA-O).',
  },
  // 06
  {
    topic: 'Tata Laksana PUA Akut Berat Tanpa Gangguan Hemodinamik',
    v: 'Perempuan 24 tahun P0A0 datang ke IGD karena perdarahan pervaginam deras sejak 5 hari setelah terlambat haid 2 bulan. TD 110/70 mmHg, nadi 88 kali/menit, Hb 10,2 g/dL, plano test negatif, USG menyingkirkan kehamilan dan massa struktural. Terapi medikamentosa lini pertama untuk menghentikan PUA akut non-struktural pada pasien stabil secara hemodinamik ini adalah?',
    o: [
      'Langsung lakukan histerektomi cito',
      'Terapi hormonal dosis tinggi (misalnya pil kontrasepsi kombinasi monofasik 3×1 tablet selama 7 hari atau medroksiprogesteron asetat oral dosis terbagi) ditambah asam traneksamat bila perlu',
      'Oksitosin 40 IU IV tetes cepat',
      'Metotreksat intramuskular',
      'Laparoskopi diagnostik segera',
    ],
    c: 1,
    e: 'Bila hemodinamik stabil dan kehamilan/patologi struktural tersingkir, PUA-O akut dikontrol dengan pil kombinasi oral tappering atau progestin dosis tinggi (atau estrogen terkonjugasi IV bila perdarahan masif namun stabil) serta asam traneksamat.',
  },
  // 07
  {
    topic: 'Koagulopati (PUA-C): Penyakit Von Willebrand pada Menoragia Remaja',
    v: 'Remaja perempuan 15 tahun datang dengan keluhan sejak haid pertama (menarke) selalu mengalami perdarahan haid sangat banyak hingga harus mengganti pembalut setiap 1–2 jam dan sering disertai mimisan berulang serta lebam spontan di kaki. Hb 7,6 g/dL, jumlah trombosit normal (240.000/µL), PT normal, namun aPTT memanjang dan waktu perdarahan memanjang. Kemungkinan penyebab PUA-C tersering pada kelompok usia ini adalah?',
    o: [
      'Adenomiosis uteri',
      'Penyakit Von Willebrand (vWD)',
      'Polip endometrium',
      'Hiperprolaktinemia',
      'Sindrom Asherman',
    ],
    c: 1,
    e: 'Menorrhagia sejak menarke disertai epistaksis/ekimosis dan pemanjangan aPTT dengan trombosit normal mengarah kuat pada penyakit Von Willebrand sebagai koagulopati herediter tersering penyebab PUA-C pada remaja.',
  },
  // 08
  {
    topic: 'PUA Endometrial (PUA-E)',
    v: 'Perempuan 32 tahun mengalami siklus haid yang SANGAT TERATUR setiap 28 hari dengan gejala prahaid jelas dan bukti ovulasi positif (kadar progesteron fase luteal meningkat), namun volume darah haid sangat banyak (> 80 mL/siklus) tanpa ditemukan polip, mioma, adenomiosis, koagulopati, atau pemakaian obat hormonal. Dalam klasifikasi PALM-COEIN, kondisi gangguan mekanisme hemostasis lokal endometrium ini digolongkan sebagai?',
    o: [
      'PUA-O (Ovulatory dysfunction)',
      'PUA-E (Endometrial)',
      'PUA-I (Iatrogenic)',
      'PUA-A (Adenomyosis)',
      'PUA-N (Not yet classified)',
    ],
    c: 1,
    e: 'PUA-E merupakan diagnosis eksklusi pada perempuan dengan siklus ovulatorik teratur yang mengalami perdarahan haid berat akibat defek vasokonstriksi lokal atau peningkatan fibrinolisis di endometrium (berespons baik terhadap asam traneksamat, OAINS, atau LNG-IUS).',
  },
  // 09
  {
    topic: 'PUA Iatrogenik (PUA-I) akibat Kontrasepsi Progestin / Antikoagulan',
    v: 'Perempuan 28 tahun pengguna KB suntik DMPA 3 bulanan selama 6 bulan mengeluh keluar darah bercak (spotting) tidak menentu di luar jadwal yang membuatnya khawatir. Pemeriksaan plano test negatif dan inspekulo tidak ada massa serviks. Klasifikasi PUA serta penanganan awalnya adalah?',
    o: [
      'PUA-M; kuretase bertingkat segera',
      'PUA-I (Iatrogenik); konseling bahwa bercak sering terjadi akibat atrofi endometrium oleh progestin, dan bila mengganggu dapat diberi suplementasi estrogen jangka pendek atau OAINS',
      'PUA-C; transfusi FFP',
      'PUA-P; histerektomi',
      'PUA-A; antibiotik spektrum luas',
    ],
    c: 1,
    e: 'Perdarahan sela (breakthrough bleeding) akibat penggunaan kontrasepsi hormonal, AKDR, atau antikoagulan masuk kategori PUA-I; pada pengguna progestin jangka panjang ditangani edukasi dan estrogen jangka pendek atau asam mefenamat.',
  },
  // 10
  {
    topic: 'Indikasi Biopsi Endometrium pada PUA Usia >= 45 Tahun',
    v: 'Perempuan 48 tahun mengeluh perdarahan menstruasi memanjang dan tidak teratur sejak 4 bulan terakhir. Plano test negatif. Selain pemeriksaan USG transvaginal dan laboratorium dasar, tindakan diagnostik wajib untuk menyingkirkan hiperplasia atipik atau karsinoma endometrium (PUA-M) adalah?',
    o: [
      'Cukup berikan pil KB kombinasi tanpa evaluasi jaringan',
      'Biopsi endometrium (Pipelle atau kuretase diagnostik) terutama karena usia >= 45 tahun dengan PUA atau memiliki faktor risiko paparan estrogen tanpa progesteron',
      'MRI kepala segera',
      'Pap smear saja sudah cukup menyingkirkan kanker endometrium',
      'HSG dengan kontras',
    ],
    c: 1,
    e: 'Perempuan usia >= 45 tahun dengan PUA (atau < 45 tahun dengan obesitas, anovulasi kronik/PCOS, atau gagal terapi medis) wajib menjalani pengambilan sampel jaringan endometrium untuk menyingkirkan keganasan.',
  },
  // 11
  {
    topic: 'Sindrom Ovarium Polikistik (PCOS) — Kriteria Rotterdam',
    v: 'Perempuan 25 tahun P0A0 belum menikah datang dengan keluhan haid sangat jarang (oligomenore, 3–4 kali/tahun), berat badan berlebih (IMT 29 kg/m2), jerawat membandel, dan pertumbuhan rambut kasar di atas bibir dan dagu (skor Ferriman-Gallwey 11). USG transabdominal memperlihatkan masing-masing ovarium memiliki >= 12–20 folikel kecil perifer berukuran 2–9 mm ("string of pearls"). Berdasarkan Kriteria Rotterdam, berapa kriteria minimal yang menegakkan diagnosis PCOS setelah menyingkirkan penyebab lain?',
    o: [
      'Hanya butuh 1 dari 3 kriteria tanpa menyingkirkan penyakit tiroid',
      'Minimal 2 dari 3 kriteria: oligo-/anovulasi, hiperandrogenisme klinis atau biokimiawi, dan gambaran ovarium polikistik pada USG (setelah menyingkirkan CAH, hiperprolaktinemia, tumor penghasil androgen, dan hipotiroid)',
      'Wajib ditemukan peningkatan FSH > 40 mIU/mL',
      'Wajib terdapat kista tunggal ukuran 8 cm',
      'Harus disertai amenorea primer sejak lahir',
    ],
    c: 1,
    e: 'Kriteria Rotterdam untuk PCOS mensyaratkan minimal 2 dari 3 komponen (oligo/anovulasi, hiperandrogenisme klinis/biokimia, dan morfologi PCO pada USG) serta eksklusi diagnosis banding endokrin lain.',
  },
  // 12
  {
    topic: 'Tata Laksana Lini Pertama PCOS (Gaya Hidup + Regulasi Siklus vs Fertilitas)',
    v: 'Perempuan 26 tahun terdiagnosis PCOS dengan IMT 30 kg/m2, oligomenore, dan hirsutisme ringan. Saat ini pasien BELUM berencana hamil dan ingin siklus haidnya teratur serta mengurangi risiko jangka panjang hiperplasia endometrium. Langkah tata laksana utama yang paling tepat adalah?',
    o: [
      'Berikan klomifen sitrat langsung untuk memicu ovulasi tiap bulan meski belum ingin hamil',
      'Modifikasi gaya hidup (penurunan berat badan 5–10% lewat diet & olahraga) DAN pil kontrasepsi oral kombinasi (COC) untuk meregulasi haid, menurunkan androgen bebas, serta melindungi endometrium',
      'Ooforektomi bilateral',
      'Terapi bromokriptin rutin',
      'Pemberian testosteron eksogen',
    ],
    c: 1,
    e: 'Penurunan berat badan 5–10% memperbaiki resistensi insulin dan memulihkan ovulasi; bagi pasien PCOS yang belum ingin hamil, pil KB kombinasi merupakan lini pertama regulasi siklus, terapi jerawat/hirsutisme, dan proteksi endometrium.',
  },
  // 13
  {
    topic: 'Induksi Ovulasi Lini Pertama pada Pasien PCOS yang Ingin Hamil',
    v: 'Pasangan usia subur (istri 27 tahun dengan PCOS dan suami dengan analisis sperma normal serta kedua tuba paten pada HSG) telah mencoba program hamil selama 1,5 tahun namun tidak berhasil karena istri anovulasi kronik. Setelah modifikasi gaya hidup, obat induksi ovulasi oral yang menjadi pilihan pertama saat ini menurut pedoman internasional adalah?',
    o: [
      'Pil kontrasepsi kombinasi',
      'Letrozol (inhibitor aromatase) — atau Klomifen sitrat sebagai alternatif',
      'Medroksiprogesteron asetat kontinyu',
      'Leuprolid agonis GnRH jangka panjang',
      'Danazol oral',
    ],
    c: 1,
    e: 'Letrozol (aromatase inhibitor) terbukti menghasilkan angka ovulasi dan kelahiran hidup lebih tinggi dibanding klomifen sitrat dengan risiko kehamilan multipel lebih rendah sehingga direkomendasikan sebagai lini pertama induksi ovulasi pada PCOS.',
  },
  // 14
  {
    topic: 'Sindrom Hiperstimulasi Ovarium (OHSS) Pasca Induksi Ovulasi',
    v: 'Perempuan 29 tahun menjalani induksi ovulasi gonadotropin untuk IVF lalu 5 hari pasca penyuntikan hCG mengeluh perut membesar cepat, sesak napas, mual muntah, oliguria, dan kenaikan berat badan 4 kg dalam 3 hari. Pemeriksaan: asites masif, efusi pleura kanan ringan, ovarium bilateral membesar 10 cm, hematokrit 49%, dan hiponatremia. Diagnosis dan terapi utamanya adalah?',
    o: [
      'Kehamilan ektopik pecah; laparotomi segera',
      'Ovarian Hyperstimulation Syndrome (OHSS) derajat berat; rawat inap, pemantauan keseimbangan cairan ketat, profilaksis tromboemboli, koreksi elektrolit, dan parasentesis bila sesak/asites tegang',
      'Torsio mioma; miomektomi darurat',
      'Kanker ovarium akut; kemoterapi cito',
      'PID berat; pasang AKDR',
    ],
    c: 1,
    e: 'OHSS dicetuskan paparan hCG pada ovarium yang terstimulasi banyak folikel, melepaskan VEGF yang memicu peningkatan permeabilitas kapiler masif, hemokonsentrasi, asites, efusi pleura, oliguria, dan risiko trombosis.',
  },
  // 15
  {
    topic: 'Amenorea Primer dengan Seks Sekunder Normal vs Tidak Berkembang',
    v: 'Remaja perempuan 16 tahun datang karena belum pernah haid sama sekali (amenorea primer). Pertumbuhan payudara (Tanner IV) dan rambut pubis normal, tinggi badan 160 cm, namun tidak pernah ada nyeri siklik perut bawah. Pemeriksaan fisik & USG pelvik: vagina buntu pendek (vaginal dimple) dan uterus tidak ditemukan (agenesis duktus Mulleri), sedangkan ovarium normal bilateral dan kariotipe 46,XX. Diagnosisnya adalah?',
    o: [
      'Sindrom Turner (45,XO)',
      'Sindrom Mayer-Rokitansky-Kuster-Hauser (MRKH)',
      'Sindrom Insensitivitas Androgen Komplit (46,XY)',
      'Hiperplasia Adrenal Kongenital',
      'Himen imperforata',
    ],
    c: 1,
    e: 'Sindrom MRKH (agenesis Mulleri) ditandai amenorea primer dengan perkembangan payudara dan rambut pubis normal serta kariotipe 46,XX, namun uterus dan 2/3 atas vagina tidak terbentuk (bedakan dengan AIS 46,XY yang tidak memiliki rambut pubis/aksila dan memiliki testis tersembunyi).',
  },
  // 16
  {
    topic: 'Sindrom Insensitivitas Androgen Komplit (CAIS / 46,XY DSD)',
    v: 'Perempuan fenotipe cantik usia 17 tahun datang karena belum pernah haid. Payudara tumbuh baik (Tanner IV), namun rambut aksila dan rambut pubis SANGAT JARANG/TIDAK ADA. Uterus tidak tampak pada USG, vagina berakhir buntu pendek, teraba massa kecil di kedua kanalis inguinalis, dan kadar testosteron serum berada pada rentang laki-laki dewasa dengan kariotipe 46,XY. Diagnosis yang tepat adalah?',
    o: [
      'Sindrom MRKH (46,XX)',
      'Complete Androgen Insensitivity Syndrome (CAIS / Morris syndrome)',
      'Sindrom Turner (45,X)',
      'Sindrom Kallmann',
      'PCOS berat',
    ],
    c: 1,
    e: 'Pada CAIS (kariotipe 46,XY, mutasi reseptor androgen), testis mensekresi AMH sehingga duktus Mulleri (uterus & tuba) tidak terbentuk dan testosteron perifer diaromatisasi menjadi estrogen sehingga payudara berkembang, tetapi rambut pubis/aksila absen karena jaringan tak merespons androgen.',
  },
  // 17
  {
    topic: 'Sindrom Turner (45,X) pada Amenorea Primer',
    v: 'Anak perempuan 15 tahun dibawa karena belum haid dan belum tumbuh payudara. Tinggi badan pendek (< persentil 3), leher bersayap (webbed neck), batas rambut belakang rendah, dada lebar dengan jarak puting menjauh (shield chest), kubitus valgus, serta pada pemeriksaan jantung terdengar bising ejeksi sistolik koarktasio aorta. Hasil laboratorium menunjukkan FSH dan LH sangat tinggi (hipogonadisme hipergonadotropik). Kariotipe paling mungkin adalah?',
    o: [
      '47,XXY',
      '45,X (Sindrom Turner)',
      '46,XY',
      '47,XXX',
      '46,XX dengan sindrom Asherman',
    ],
    c: 1,
    e: 'Sindrom Turner (45,X atau mosaik) mengalami disgenesis gonad (streak ovaries) yang mengakibatkan amenorea primer hipogonadisme hipergonadotropik (FSH/LH tinggi, estradiol rendah), perawakan pendek, webbed neck, dan koarktasio aorta.',
  },
  // 18
  {
    topic: 'Sindrom Kallmann (Hipogonadisme Hipogonadotropik + Anosmia)',
    v: 'Remaja perempuan 16 tahun belum haid dan belum menunjukkan perkembangan tanda seks sekunder (payudara Tanner I). Dari anamnesis, sejak kecil pasien juga sama sekali tidak bisa mencium bau parfum atau bau makanan (anosmia). Kadar FSH, LH, dan estradiol sangat rendah, sedangkan MRI kepala menunjukkan aplasia bulbus olfaktorius tanpa tumor hipofisis. Diagnosisnya adalah?',
    o: [
      'Prolaktinoma',
      'Sindrom Kallmann',
      'Sindrom Turner',
      'Sindrom Sheehan',
      'Sindrom MRKH',
    ],
    c: 1,
    e: 'Sindrom Kallmann terjadi akibat kegagalan migrasi neuron penghasil GnRH bersama neuron olfaktorius dari plakoda olfaktoria saat embriogenesis, menimbulkan amenorea primer hipogonadotropik disertai anosmia.',
  },
  // 19
  {
    topic: 'Amenorea Sekunder: Langkah Awal Evaluasi Klinis',
    v: 'Perempuan 28 tahun yang sebelumnya haid teratur setiap bulan datang karena sudah 4 bulan tidak mendapat haid, tidak ada keluar ASI dari puting, dan tidak ada hot flashes. Pemeriksaan PENUNJANG PALING PERTAMA yang wajib dilakukan pada semua wanita usia reproduksi dengan amenorea sekunder adalah?',
    o: [
      'MRI otak dengan kontras',
      'Tes kehamilan (beta-hCG urin/serum)',
      'Biopsi endometrium',
      'Kariotipe kromosom',
      'Laparoskopi diagnostik',
    ],
    c: 1,
    e: 'Kehamilan adalah penyebab tersering amenorea sekunder pada wanita usia subur sehingga uji kehamilan (beta-hCG) selalu menjadi langkah diagnostik pertama sebelum memeriksa TSH, prolaktin, FSH/LH, dan uji progestin.',
  },
  // 20
  {
    topic: 'Hiperprolaktinemia / Prolaktinoma sebagai Penyebab Amenorea Sekunder',
    v: 'Perempuan 29 tahun datang dengan keluhan tidak haid selama 6 bulan, keluar cairan putih seperti susu dari kedua puting payudara saat dipencet (galaktorea), sakit kepala, dan penyempitan lapang pandang sisi temporal bilateral (hemianopsia bitemporal). Tes kehamilan negatif, kadar prolaktin serum 210 ng/mL, TSH normal. Tata laksana medis lini pertama yang paling efektif mengecilkan tumor dan memulihkan ovulasi adalah?',
    o: [
      'Kraniotomi darurat pada semua kasus',
      'Agonis dopamin: Kabergolin (pilihan utama karena efektivitas lebih tinggi & efek samping lebih ringan) atau Bromokriptin',
      'Pil kontrasepsi kombinasi saja',
      'Radioterapi kepala segera',
      'Tamoksifen oral',
    ],
    c: 1,
    e: 'Prolaktinoma menekan pulsasi GnRH sehingga memicu hipogonadisme hipogonadotropik (amenorea + galaktorea) dan kompresi kiasma optikum (hemianopsia bitemporal); agonis dopamin (kabergolin/bromokriptin) adalah terapi lini pertama yang mampu menormalkan prolaktin dan menyusutkan tumor.',
  },
  // 21
  {
    topic: 'Sindrom Sheehan (Nekrosis Hipofisis Pascaperdarahan)',
    v: 'Perempuan 32 tahun datang dengan keluhan sejak melahirkan anak keduanya 1 tahun lalu tidak pernah haid kembali dan TIDAK BISA MENYUSUI sama sekali karena ASI tidak keluar sejak hari pertama nifas. Riwayat persalinan dahulu mengalami perdarahan pascasalin masif hingga syok hipovolemik lama. Sekarang pasien juga sering lemas, tidak tahan dingin, hipotensi, serta rambut ketiak dan pubis rontok. Diagnosisnya adalah?',
    o: [
      'Sindrom Asherman',
      'Sindrom Sheehan',
      'Prolaktinoma',
      'Insufisiensi ovarium prematur',
      'Hipotiroidisme primer Hashimoto',
    ],
    c: 1,
    e: 'Sindrom Sheehan adalah nekrosis iskemik lobus anterior hipofisis akibat syok perdarahan obstetri berat (hipofisis yang membesar saat hamil sangat rentan iskemia); khas ditandai agalaktia pascapersalinan, amenorea sekunder, serta defisiensi TSH/ACTH.',
  },
  // 22
  {
    topic: 'Sindrom Asherman (Sinekia Intrauterin)',
    v: 'Perempuan 30 tahun datang karena tidak haid (amenorea sekunder) selama 7 bulan. Keluhan muncul tepat setelah pasien menjalani kuretase berulang akibat sisa plasenta dengan komplikasi infeksi pascaabortus. Tes kehamilan negatif, kadar FSH, LH, TSH, prolaktin normal, tetapi setelah diberi uji estrogen-progestin siklik pasien tetap TIDAK mengalami perdarahan lucut (withdrawal bleeding negative). Pemeriksaan baku emas dan terapinya adalah?',
    o: [
      'MRI otak; kabergolin',
      'Histeroskopi (tampak pita perlengketan/sinekia intrakaviter) sekaligus lisis sinekia histeroskopik diikuti pemasangan penyangga kavum/kateter sementara dan estrogen siklik',
      'Uji tiroid ulang; levotiroksin',
      'Kuretase tajam ulang segera',
      'Klomifen sitrat 5 hari',
    ],
    c: 1,
    e: 'Sindrom Asherman (adhesi intrauterin pascakuretase/endometritis) merupakan penyebab amenorea kompartemen outflow (endometrium gagal berespons terhadap stimulasi estrogen-progestin); didiagnosis dan diterapi langsung melalui histeroskopi adhesiolisis.',
  },
  // 23
  {
    topic: 'Insufisiensi Ovarium Prematur (POI / Menopause Dini)',
    v: 'Perempuan 33 tahun datang dengan tidak haid selama 7 bulan disertai rasa panas mendadak di wajah dan leher (hot flashes), keringat malam, dan vagina kering. Tes kehamilan negatif, prolaktin & TSH normal, namun kadar FSH serum dua kali pemeriksaan berjarak 1 bulan menunjukkan hasil sangat tinggi (68 dan 74 mIU/mL) dengan estradiol sangat rendah (< 20 pg/mL). Diagnosis dan pilar terapinya adalah?',
    o: [
      'PCOS; metformin',
      'Premature Ovarian Insufficiency (POI); terapi sulih hormon (estrogen + progestin siklik/kontinyu) minimal hingga usia rata-rata menopause alami (~50 tahun) untuk melindungi tulang dan kardiovaskular',
      'Sindrom Sheehan; hidrokortison',
      'Amenorea hipotalamik fungsional; turunkan berat badan',
      'Hiperplasia endometrium; kuretase',
    ],
    c: 1,
    e: 'Amenorea >= 4 bulan pada wanita usia < 40 tahun disertai FSH rentang menopause (> 25–40 mIU/mL pada dua kali ukur >= 4 minggu) menegakkan Premature Ovarian Insufficiency (POI); terapi sulih hormon mencegah osteoporosis dan penyakit jantung dini.',
  },
  // 24
  {
    topic: 'Amenorea Hipotalamik Fungsional (Female Athlete Triad)',
    v: 'Atlet pelari maraton perempuan usia 21 tahun (IMT 16,8 kg/m2) mengeluh sudah 6 bulan tidak haid saat menjalani latihan intensitas tinggi dan pembatasan kalori ketat. Tes kehamilan negatif, prolaktin dan TSH normal, LH & FSH rendah-normal, estradiol rendah. Komplikasi jangka panjang serius selain infertilitas sementara yang harus dicegah melalui perbaikan nutrisi dan pengurangan intensitas latihan adalah?',
    o: [
      'Kanker serviks',
      'Osteopenia hingga osteoporosis dini beserta fraktur stres (bagian dari Relative Energy Deficiency in Sport / Female Athlete Triad)',
      'Polisitemia vera',
      'Hipertensi maligna',
      'Adenomiosis uteri',
    ],
    c: 1,
    e: 'Amenorea hipotalamik fungsional akibat defisit energi/olahraga berat/stres menekan pulsatilitas GnRH → hipoestrogenemia → penurunan densitas mineral tulang progresif (triad atlet wanita: defisiensi energi, disfungsi haid, dan densitas tulang rendah).',
  },
  // 25
  {
    topic: 'Interpretasi Uji Tantang Progesteron (Progesterone Challenge Test)',
    v: 'Pada algoritma evaluasi amenorea sekunder setelah kehamilan, prolaktin, dan gangguan tiroid disingkirkan, pasien diberi medroksiprogesteron asetat (MPA) 10 mg/hari selama 5–10 hari lalu 5 hari setelah obat habis pasien MENGALAMI perdarahan lucut (hasil uji progestin POSITIF). Apa kesimpulan fisiologis dari hasil positif tersebut?',
    o: [
      'Terjadi sumbatan total pada kanalis servikalis',
      'Saluran keluar uterus paten, endometrium sehat, dan tubuh sudah memproduksi estrogen endogen cukup (kelainan utama hanya tidak terjadinya ovulasi/tidak ada progesteron, seperti PCOS)',
      'Kadar FSH pasti > 80 mIU/mL akibat kegagalan ovarium',
      'Pasien pasti menderita sindrom Asherman',
      'Hipofisis mengalami nekrosis total',
    ],
    c: 1,
    e: 'Perdarahan lucut setelah pemberian progestin membuktikan adanya endometrium yang sudah mengalami priming estrogen endogen serta saluran keluar yang paten, sehingga masalahnya adalah anovulasi.',
  },
  // 26
  {
    topic: 'Endometriosis — Gejala Klasik dan Temuan Pemeriksaan Fisik',
    v: 'Perempuan 28 tahun P0A0 belum memiliki anak selama 3 tahun menikah datang dengan keluhan nyeri haid yang makin memberat sejak 5 hari sebelum hingga selama haid (dismenore progresif), nyeri dalam saat berhubungan seksual (dispareunia profunda), dan nyeri saat buang air besar terutama ketika menstruasi (diskezia). Pada pemeriksaan bimanual/rektovaginal teraba nodul nyeri di ligamentum sakrouterina dan uterus terfiksasi retroversi. Diagnosis yang paling tepat adalah?',
    o: [
      'Adenomiosis tanpa keterlibatan pelvik',
      'Endometriosis pelvik',
      'Kista Bartholin',
      'Vaginosis bakterialis',
      'Leiomioma pedunkulata',
    ],
    c: 1,
    e: 'Endometriosis (jaringan menyerupai endometrium di luar kavum uteri) memiliki trias klasik dismenore progresif, dispareunia dalam, dan infertilitas (serta diskezia siklik bila mengenai kavum Douglasi/rektovagina) dengan temuan nodul ligamentum sakrouterina.',
  },
  // 27
  {
    topic: 'Endometrioma ("Kista Cokelat") pada USG vs Baku Emas Endometriosis',
    v: 'Pada pasien suspek endometriosis pelvik, USG transvaginal menemukan massa kistik ovarium kiri berukuran 5 cm berdinding teratur berisi ekogenisitas internal homogen berkabut halus ("ground-glass appearance") tanpa papil vaskular. Meskipun gambaran USG sangat khas untuk endometrioma, pemeriksaan BAKU EMAS (gold standard) untuk memastikan diagnosis endometriosis peritoneal superfisial dan menentukan derajat beratnya adalah?',
    o: [
      'Pemeriksaan kadar CA-125 tunggal',
      'Laparoskopi diagnostik (tampak lesi "powder-burn" biru-kehitaman) disertai biopsi histopatologi',
      'CT scan abdomen dengan kontras',
      'Pap smear serviks',
      'Foto rontgen pelvis AP',
    ],
    c: 1,
    e: 'USG transvaginal cukup akurat mengidentifikasi endometrioma ("ground-glass" kista cokelat) dan endometriosis dalam, namun baku emas diagnostik endometriosis tetap visualisasi laparoskopi disertai konfirmasi histopatologi kelenjar/stroma endometrium dan makrofag berhemosiderin.',
  },
  // 28
  {
    topic: 'Tata Laksana Medis Lini Pertama Nyeri Endometriosis',
    v: 'Perempuan 26 tahun dengan nyeri haid kronis mengarah pada endometriosis (USG menunjukkan nodul kecil, belum ada kista besar atau hidronefrosis) belum ingin segera hamil dan menolak tindakan operasi bila bisa dikontrol obat. Regimen terapi medikamentosa lini pertama yang efektif untuk menekan nyeri dan lesi adalah?',
    o: [
      'Estrogen tunggal dosis tinggi',
      'OAINS ditambah terapi hormonal penekan ovulasi (pil kontrasepsi kombinasi kontinyu/siklik atau progestin seperti Dienogest 2 mg/hari, DMPA, atau LNG-IUS)',
      'Antibiotik seftriakson setiap bulan',
      'Klomifen sitrat tiap bulan',
      'Asam traneksamat saja setiap hari',
    ],
    c: 1,
    e: 'Pengobatan empiris lini pertama endometriosis simtomatik adalah kombinasi analgesik OAINS dan penekanan hormonal estrogen/ovulasi (pil KB kombinasi atau progestin seperti Dienogest/DMPA); agonis GnRH (+ add-back therapy) menjadi lini kedua bila gagal.',
  },
  // 29
  {
    topic: 'Endometriosis + Infertilitas: Pilihan Penanganan Tepat',
    v: 'Perempuan 30 tahun terdiagnosis endometriosis derajat sedang dengan kista endometrioma 5 cm dan telah 2 tahun gagal hamil (analisis sperma suami normal). Manakah pernyataan yang PALING BENAR mengenai tata laksana fertilitas pada endometriosis?',
    o: [
      'Berikan pil kontrasepsi kombinasi atau agonis GnRH selama 1 tahun penuh karena obat hormonal meningkatkan peluang hamil spontan selama pengobatan',
      'Supresi hormonal TIDAK meningkatkan fertilitas dan hanya menunda konsepsi; bila gejala nyeri/massa mengganggu atau sesuai indikasi, pertimbangkan pembedahan laparoskopi konservatif (kistektomi/eksisi lesi hati-hati menjaga cadangan ovarium) atau teknologi reproduksi berbantu (IUI/IVF)',
      'Lakukan histerektomi dan ooforektomi bilateral agar cepat sembuh',
      'Berikan metronidazol 14 hari',
      'Wajib tirah baring total selama 6 bulan',
    ],
    c: 1,
    e: 'Obat penekan hormon (pil KB, dienogest, agonis GnRH) bersifat kontraseptif sehingga tidak meningkatkan angka kehamilan pada infertilitas terkait endometriosis; penanganannya berfokus pada stimulasi ovulasi/IUI, laparoskopi eksisi konservatif selektif, atau IVF.',
  },
  // 30
  {
    topic: 'Dismenore Primer vs Dismenore Sekunder',
    v: 'Mahasiswi 19 tahun mengeluh nyeri perut bawah kram setiap hari ke-1 sampai ke-2 haid sejak 6 bulan setelah menarke (usia 13 tahun). Nyeri selalu membaik dengan kompres hangat dan parasetamol/ibuprofen, siklus haid selalu teratur 28 hari, tidak ada keputihan berbau maupun nyeri di luar haid, dan pemeriksaan abdomen/USG normal. Mekanisme utama nyeri pada kondisi ini adalah?',
    o: [
      'Perlekatan tuba akibat PID kronis',
      'Pelepasan berlebih prostaglandin (PGF2-alfa) endometrium saat peluruhan luteal yang memicu kontraksi hipertonik miometrium dan iskemia sementara uterus (Dismenore primer)',
      'Kista ovarium terpuntir berulang tiap bulan',
      'Karsinoma serviks stadium awal',
      'Mioma submukosa besar',
    ],
    c: 1,
    e: 'Dismenore primer terjadi pada siklus ovulatorik tanpa patologi pelvik akibat peningkatan sintesis prostaglandin F2-alfa saat kadar progesteron turun, yang menyebabkan vasospasme dan kontraksi kuat uterus; lini pertamanya adalah OAINS (penghambat COX) dimulai menjelang/awal haid.',
  },
  // 31
  {
    topic: 'Premenstrual Syndrome (PMS) vs Premenstrual Dysphoric Disorder (PMDD)',
    v: 'Perempuan 31 tahun datang mengeluh setiap 5–7 hari menjelang menstruasi mengalami iritabilitas berat, suasana hati tertekan, rasa putus asa, kecemasan hebat, sulit berkonsentrasi, nyeri payudara, dan perut kembung sehingga mengganggu pekerjaan serta hubungan keluarga. Semua keluhan itu hilang total dalam 2–3 hari setelah darah haid keluar (terdokumentasi prospektif 2 siklus). Diagnosis dan farmakoterapi lini pertama paling efektif untuk gejala psikis berat tersebut adalah?',
    o: [
      'Skizofrenia paranoid; haloperidol',
      'Premenstrual Dysphoric Disorder (PMDD); penghambat ambilan kembali serotonin selektif (SSRI seperti Fluoksetin/Sertralin — bisa diberikan kontinyu atau fase luteal saja) serta modifikasi gaya hidup atau pil kombinasi drospirenon',
      'Gangguan bipolar fase manik; litium dosis toksik',
      'Hipertiroidisme; propiltiourasil',
      'Endometriosis berat; histerektomi',
    ],
    c: 1,
    e: 'PMDD adalah bentuk berat PMS yang didominasi gejala afektif/psikiatris siklik terbatas pada fase luteal akhir dan mereda segera setelah haid; SSRI memiliki respons sangat cepat pada PMDD sehingga efektif baik harian maupun hanya pada fase luteal.',
  },
  // 32
  {
    topic: 'Diagnosis Menopause vs Perimenopause',
    v: 'Perempuan 51 tahun datang berkonsultasi karena sudah tidak mengalami menstruasi sama sekali selama 14 bulan berturut-turut, disertai keluhan mudah berkeringat malam dan rasa panas di dada hingga wajah (hot flashes). Secara klinis, kapan diagnosis menopause ditegakkan pada wanita usia >= 45 tahun dengan uterus intak?',
    o: [
      'Setelah tidak haid 2 bulan dan wajib cek FSH/LH tinggi',
      'Secara retrospektif setelah mengalami 12 bulan berturut-turut amenorea tanpa sebab patologis/fisiologis lain (tidak perlu pemeriksaan FSH rutin pada usia >= 45 tahun dengan gejala khas)',
      'Segera setelah siklus haid memanjang 35 hari',
      'Hanya jika sudah dilakukan biopsi endometrium',
      'Jika kadar prolaktin > 100 ng/mL',
    ],
    c: 1,
    e: 'Menopause adalah diagnosis klinis retrospektif berupa berhentinya menstruasi selama 12 bulan berturut-turut akibat hilangnya aktivitas folikuler ovarium (rata-rata usia 50–51 tahun); kadar FSH tidak diperlukan untuk mendiagnosis menopause pada usia > 45 tahun.',
  },
  // 33
  {
    topic: 'Terapi Sulih Hormon (MHT/HRT): Kapan Estrogen Tunggal vs Estrogen + Progestin',
    v: 'Perempuan 50 tahun baru menopause mengalami hot flashes sangat mengganggu aktivitas dan tidur sehingga dokter berencana memberikan Terapi Hormon Menopause (MHT) sistemik jangka pendek dosis efektif terendah. Pasien MASIH MEMILIKI UTERUS (belum pernah histerektomi) dan tidak ada riwayat kanker payudara, trombosis, atau perdarahan vagina tak terdiagnosis. Regimen sistemik yang WAJIB dipilih adalah?',
    o: [
      'Estrogen sistemik tunggal tanpa progestin seumur hidup',
      'Kombinasi Estrogen + Progestin (penambahan progestin mutlak diperlukan untuk mencegah hiperplasia dan kanker endometrium akibat stimulasi estrogen tanpa lawan pada wanita beruterus utuh!)',
      'Progestin saja tanpa estrogen untuk mengatasi vagina kering',
      'Testosteron dosis tinggi',
      'Tamoksifen (justru memicu hot flashes dan hiperplasia endometrium!)',
    ],
    c: 1,
    e: 'Estrogen tunggal sistemik hanya diberikan pada wanita pascahisterektomi (tanpa uterus); bila uterus masih utuh, wajib dikombinasikan dengan progestin (atau bazedoksifen) guna melindungi endometrium dari hiperplasia dan keganasan.',
  },
  // 34
  {
    topic: 'Kontraindikasi Terapi Sulih Hormon & Alternatif Non-Hormonal Hot Flashes',
    v: 'Perempuan 52 tahun penyintas kanker payudara reseptor estrogen positif (ER+) yang kini mengonsumsi inhibitor aromatase datang dengan keluhan hot flashes berat yang mengganggu kualitas tidur. Pasien jelas memiliki kontraindikasi terhadap terapi estrogen sistemik. Pilihan farmakoterapi non-hormonal yang terbukti paling efektif mengurangi gejala vasomotor pada pasien ini adalah?',
    o: [
      'Estradiol oral dosis tinggi',
      'SSRI atau SNRI dosis rendah (seperti Venlafaxin, Desvenlafaxin, atau Paroksetin/Citalopram — hindari Paroksetin/Fluoksetin bila pasien memakai Tamoksifen karena menghambat CYP2D6!) atau Gabapentin/Fezolinetant',
      'Pil kontrasepsi kombinasi',
      'Medroksiprogesteron dosis tinggi',
      'Fitoestrogen tak terukur dosis besar tanpa konsultasi',
    ],
    c: 1,
    e: 'Kontraindikasi MHT mencakup riwayat kanker payudara/endometrium, tromboemboli vena/arteri, penyakit hati aktif, dan perdarahan genital tak jelas; untuk hot flashes pada pasien ER+, pilihan non-hormonal efektif adalah SNRI (venlafaxin), gabapentin, atau SSRI non-inhibitor CYP2D6 bila memakai tamoksifen.',
  },
  // 35
  {
    topic: 'Osteoporosis Pascamenopause: Skrining & Terapi Lini Pertama',
    v: 'Perempuan 64 tahun sudah menopause sejak usia 48 tahun, bertubuh kurus, tidak rutin berolahraga, datang setelah pergelangan tangannya patah akibat jatuh ringan dari posisi berdiri (fraktur fragilitas). Pemeriksaan densitas tulang DXA menunjukkan T-score lumbal -2,9 dan leher femur -2,7. Selain suplementasi kalsium dan vitamin D adekuat serta latihan beban, obat lini pertama paling sering untuk mencegah fraktur tulang lebih lanjut adalah?',
    o: [
      'Kortikosteroid prednison jangka panjang',
      'Bifosfonat oral (seperti Alendronat atau Risedronat — diminum pagi perut kosong dengan segelas penuh air putih dan posisi tetap tegak 30 menit) atau Zoledronat IV',
      'Furosemid setiap hari',
      'Levotiroksin dosis supresi',
      'Hanya minyak ikan saja',
    ],
    c: 1,
    e: 'T-score <= -2,5 (atau adanya fraktur fragilitas tulang belakang/panggul) menegakkan osteoporosis; bifosfonat merupakan lini pertama menghambat resorpsi tulang osteoklas.',
  },
  // 36
  {
    topic: 'Mittelschmerz (Nyeri Ovulasi Tengah Siklus)',
    v: 'Perempuan 24 tahun yang siklus haidnya selalu teratur 28 hari datang ke poli karena hampir setiap pertengahan siklus (sekitar hari ke-14) merasakan nyeri tajam atau tumpul ringan di perut kanan bawah atau kiri bawah bergantian sisi, berlangsung hanya 6–12 jam tanpa demam, mual hebat, atau leukositosis, plano test negatif, dan mereda sendiri. Penjelasan dan penanganannya adalah?',
    o: [
      'Apendisitis akut berulang; apendektomi segera',
      'Mittelschmerz (nyeri ovulasi fisiologis akibat regangan kapsul ovarium dan iritasi peritoneum ringan dari cairan folikel/sedikit darah saat folikel pecah); cukup edukasi penenangan dan analgesik ringan bila perlu',
      'Kehamilan ektopik terganggu berulang',
      'Torsio kista ovarium setiap bulan',
      'PID akut',
    ],
    c: 1,
    e: 'Mittelschmerz adalah nyeri abdomen bawah unilateral tengah siklus yang jinak dan singkat akibat ovulasi; tidak membutuhkan tindakan bedah kecuali disertai tanda kegawatan atau plano test positif.',
  },
  // 37
  {
    topic: 'Hiperplasia Endometrium Tanpa Atipia vs Dengan Atipia',
    v: 'Perempuan 44 tahun dengan obesitas dan siklus haid jarang datang karena PUA; hasil kuretase diagnostik (biopsi endometrium) menunjukkan Hiperplasia Endometrium DENGAN ATIPIA (EIN / Endometrial Intraepithelial Neoplasia). Mengingat risiko progresi menjadi adenokarsinoma endometrium sangat tinggi (~25–40%) dan pasien sudah memiliki 3 anak cukup, terapi definitif yang direkomendasikan adalah?',
    o: [
      'Observasi saja tanpa terapi selama 5 tahun',
      'Histerektomi total (mengingat risiko tinggi koeksistensi atau progresi ke kanker endometrium invasif; progestin dosis tinggi/LNG-IUS hanya dipertimbangkan bila pasien mutlak ingin mempertahankan fertilitas atau berisiko tinggi operasi dengan pengawasan biopsi ketat)',
      'Antibiotik doksisiklin 14 hari',
      'Pil estrogen tunggal',
      'Pap smear setiap bulan',
    ],
    c: 1,
    e: 'Hiperplasia endometrium tanpa atipia berisiko progresi rendah (< 5%) sehingga lini pertamanya progestin (LNG-IUS/oral), sedangkan hiperplasia dengan atipia (EIN) merupakan lesi prakanker berisiko tinggi sehingga histerektomi total menjadi terapi standar.',
  },
  // 38
  {
    topic: 'Hiperandrogenisme Mendadak & Virilisasi: Curiga Tumor Ovarium/Adrenal',
    v: 'Perempuan 32 tahun yang sebelumnya bersiklus haid teratur dan berwajah normal tiba-tiba dalam 4 bulan terakhir mengalami amenorea, suara memberat seperti laki-laki (deepening of voice), kebotakan pola pria (temporal balding), klitoromegali, dan pertumbuhan janggut tebal sangat cepat. Kadar testosteron total serum meningkat tajam mencapai 380 ng/dL (> 150–200 ng/dL). Kemungkinan terbesar penyebabnya dibandingkan PCOS biasa adalah?',
    o: [
      'PCOS klasik ringan',
      'Tumor penghasil androgen (androgen-secreting tumor ovarium seperti Sertoli-Leydig cell tumor, atau tumor korteks adrenal bila DHEA-S sangat tinggi)',
      'Hipotiroidisme ringan',
      'Sindrom Asherman',
      'Endometrioma kecil',
    ],
    c: 1,
    e: 'Onset hiperandrogenisme yang cepat disertai tanda virilisasi nyata (klitoromegali, suara berat, alopesia androgenetik cepat) dan testosteron > 150–200 ng/dL wajib dicurigai tumor penghasil androgen di ovarium atau adrenal (cek DHEA-S dan USG/CT).',
  },
  // 39
  {
    topic: 'Hiperteksis Ovarium vs Sindrom Cushing pada Oligomenore Obesitas',
    v: 'Perempuan 29 tahun datang dengan oligomenore, hipertensi, DM tipe 2 baru, penumpukan lemak wajah membulat ("moon face"), punuk kerbau di tengkuk ("buffalo hump"), kelemahan otot proksimal paha, dan striae lebar berwarna ungu keabuan (striae lividae) di abdomen. Sebelum menyimpulkan sebagai PCOS biasa, uji penapisan penting yang perlu dilakukan adalah?',
    o: [
      'Tes HOMA-IR tunggal',
      'Skrining Sindrom Cushing (uji supresi deksametason 1 mg semalam, kortisol bebas urin 24 jam, atau kortisol saliva larut malam)',
      'Kadar prolaktin tunggal saja',
      'HSG segera',
      'Pap smear',
    ],
    c: 1,
    e: 'Sindrom Cushing menyerupai PCOS (obesitas sentral, oligo/anovulasi, jerawat/hirsutisme) namun memiliki tanda khas katabolisme protein (striae ungu lebar > 1 cm, miopati proksimal, memar mudah, hipertensi) yang harus disingkirkan sebelum diagnosis PCOS.',
  },
  // 40
  {
    topic: 'Pubertas Prekoks Sentral vs Perifer pada Anak Perempuan',
    v: 'Anak perempuan usia 6 tahun dibawa orang tuanya karena payudara sudah mulai membesar (thelarche) sejak 6 bulan lalu, tumbuh rambut pubis, percepatan tinggi badan pesat, dan kemarin mulai keluar darah haid pertama. Kadar LH basal dan respons uji stimulasi GnRH meningkat (pola pubertas sentral), usia tulang maju 2 tahun. Pemeriksaan penunjang wajib untuk menyingkirkan penyebab struktural serius sebelum memberi agonis GnRH adalah?',
    o: [
      'Foto rontgen lutut saja',
      'MRI otak/hipotalamus-hipofisis dengan kontras (untuk menyingkirkan hamartoma hipotalamus atau tumor SSP sebelum memulai terapi supresi agonis GnRH seperti Leuprolid)',
      'Histeroskopi',
      'Pap smear anak',
      'Biopsi payudara',
    ],
    c: 1,
    e: 'Pubertas prekoks pada anak perempuan (< 8 tahun) terbagi atas sentral (GnRH-dependent, LH tinggi; meski mayoritas idiopatik tetap wajib evaluasi MRI otak menyingkirkan lesi SSP) dan perifer (GnRH-independent, mis. kista ovarium fungsional/McCune-Albright/CAH).',
  },
  // 41
  {
    topic: 'PUA Akibat Obat Antipsikotik / Metoklopramid (Hiperprolaktinemia Iatrogenik)',
    v: 'Perempuan 27 tahun penderita gangguan psikiatri yang baru 4 bulan mendapat terapi Risperidon mengeluh tidak haid sejak 3 bulan terakhir dan keluar cairan putih dari kedua payudara saat mandi. Tes kehamilan negatif, TSH normal, prolaktin serum 75 ng/mL, MRI hipofisis normal. Mekanisme terjadinya keluhan ini adalah?',
    o: [
      'Risperidon menghancurkan ovarium secara langsung',
      'Efek antagonis reseptor dopamin D2 pada jalur tuberoinfundibular hipofisis yang menghilangkan inhibisi tonik dopamin sehingga sekresi prolaktin meningkat dan menekan pulsasi GnRH',
      'Alergi penisilin',
      'Perforasi uterus',
      'Tumor sel granulosa ovarium',
    ],
    c: 1,
    e: 'Dopamin menghambat sekresi prolaktin; obat antidopaminergik (antipsikotik terutama risperidon/haloperidol, metoklopramid, domperidon) menaikkan prolaktin dan menekan GnRH sehingga menyebabkan amenorea dan galaktorea (konsultasikan psikiater untuk penyesuaian ke agen hemat-prolaktin seperti aripiprazol bila perlu).',
  },
  // 42
  {
    topic: 'Hiperplasia Adrenal Kongenital Non-Klasik (NCCAH) Menyerupai PCOS',
    v: 'Perempuan 22 tahun datang dengan jerawat berat, hirsutisme sejak remaja, dan haid tidak teratur (mirip PCOS). Karena berisiko membawa kelainan genetik resesif autosomal yang mirip PCOS, dokter memeriksa kadar 17-hidroksiprogesteron (17-OHP) serum pagi fase folikular yang hasilnya ternyata sangat tinggi (> 800 ng/dL). Diagnosis dan terapinya adalah?',
    o: [
      'Sindrom Turner; estrogen tinggi',
      'Non-Classic Congenital Adrenal Hyperplasia (defisiensi 21-hidroksilase awitan lambat); kortikosteroid dosis rendah (bila ingin hamil/menurunkan androgen adrenal) atau pil kontrasepsi/antiandrogen',
      'Sindrom Asherman; histeroskopi',
      'Prolaktinoma; kabergolin',
      'Adenomiosis; LNG-IUS',
    ],
    c: 1,
    e: 'NCCAH akibat defisiensi parsial enzim 21-hidroksilase meningkatkan 17-OHP dan androgen adrenal sehingga fenotipenya identik dengan PCOS; penting dibedakan sebelum program kehamilan untuk konseling genetik dan terapi.',
  },
  // 43
  {
    topic: 'Perdarahan Pascamenopause: Prioritas Diagnostik Pertama',
    v: 'Perempuan 58 tahun yang sudah berhenti haid sejak 6 tahun lalu datang karena kemarin keluar bercak darah merah segar dari vagina selama 2 hari tanpa nyeri. Dalam praktik ginekologi, setiap perdarahan pascamenopause wajib dicurigai sebagai gejala kanker endometrium sampai terbukti bukan. Pemeriksaan awal non-invasif dan invasif diagnostiknya adalah?',
    o: [
      'Berikan pil KB kombinasi langsung untuk mengatur haidnya kembali',
      'USG transvaginal untuk mengukur ketebalan endometrium (bila > 4–5 mm lanjutkan biopsi endometrium; pada banyak panduan dapat langsung dilakukan biopsi endometrium/histeroskopi bila berulang) + pemeriksaan spekulum serviks/vagina',
      'Pemberian asam traneksamat 1 tahun tanpa USG',
      'Cukup obati dengan krim antijamur',
      'Tunggu 1 tahun lagi untuk melihat berulang atau tidak',
    ],
    c: 1,
    e: 'Perdarahan pascamenopause adalah "red flag" keganasan endometrium (atau atrofi/polip/kanker serviks); penebalan endometrium > 4 mm pada USG transvaginal atau perdarahan berulang mengharuskan biopsi endometrium.',
  },
  // 44
  {
    topic: 'Asam Traneksamat vs OAINS pada Menoragia Fungsional',
    v: 'Perempuan 34 tahun P2A0 mengeluh haid sangat banyak setiap bulan (PUA-E) namun ingin segera hamil sehingga menolak semua kontrasepsi hormonal atau LNG-IUS. Terapi non-hormonal yang dapat diminum HANYA saat hari-hari haid deras untuk menurunkan volume darah haid secara signifikan (hingga 40–50%) tanpa mengganggu ovulasi dan kesuburan adalah?',
    o: [
      'Warfarin oral',
      'Asam traneksamat (antifibrinolitik, 3×1.000 mg/hari selama maksimal 4–5 hari saat haid deras — hindari bila ada riwayat tromboemboli aktif) dan/atau Asam mefenamat/Naproksen',
      'Aspirin 500 mg tiap 6 jam',
      'Leuprolid depot',
      'DMPA 150 mg IM',
    ],
    c: 1,
    e: 'Asam traneksamat menghambat aktivasi plasminogen lokal di endometrium sehingga menstabilkan bekuan darah selama haid tanpa mempengaruhi aksis hormon maupun fertilitas.',
  },
  // 45
  {
    topic: 'Sindrom Klippel-Feil / Disgenesis Ovarium vs Sindrom Insensitivitas Hormon Tiroid (Hipotiroid Primer)',
    v: 'Perempuan 29 tahun datang dengan keluhan siklus haid makin jarang lalu tidak haid 5 bulan, berat badan naik 6 kg, sering mengantuk, konstipasi, kulit kering, dan rambut rontok. Pemeriksaan lab menunjukkan beta-hCG negatif, TSH sangat tinggi (28 mIU/L), fT4 rendah, dan prolaktin sedikit meningkat ringan (34 ng/mL). Apa hubungan antara peningkatan TSH dengan hiperprolaktinemia ringan dan amenorea pada pasien ini?',
    o: [
      'Hipotiroidisme menyebabkan kista dermoid',
      'TRH hipotalamus yang meningkat tinggi untuk merangsang TSH juga merangsang sel laktotrof hipofisis melepaskan prolaktin → hiperprolaktinemia sekunder dan gangguan ovulasi; koreksi Levotiroksin menormalkan TSH, prolaktin, dan siklus haid!',
      'Harus segera operasi hipofisis sebelum memeriksa tiroid',
      'Berikan yodium radioaktif segera',
      'Lakukan kuretase hisap',
    ],
    c: 1,
    e: 'Hipotiroidisme primer menyebabkan lonjakan TRH hipotalamus yang ikut memicu sekresi prolaktin dan mengganggu pulsasi GnRH; karenanya TSH wajib diperiksa bersamaan dengan prolaktin pada evaluasi amenorea/PUA-O.',
  },
  // 46
  {
    topic: 'Galaktorea Normoprolaktinemik vs Ektasia Duktus',
    v: 'Perempuan 34 tahun P2A0 tidak hamil dan tidak menyusui selama 4 tahun mengeluh kadang keluar cairan bening-keputihan dari kedua puting jika dipencet keras. Siklus haid selalu teratur 28 hari, kadar prolaktin dan TSH dalam batas normal, pemeriksaan payudara serta USG payudara tidak ditemukan massa tumor. Apa edukasi yang paling tepat?',
    o: [
      'Segera mulai kabergolin dosis maksimal seumur hidup',
      'Hindari memencet/menstimulasi puting berulang-ulang (rangsangan mekanik puting dan bra ketat dapat mempertahankan refleks neurogenik laktasi ringan meski prolaktin basal normal); lanjutkan evaluasi hanya bila sekret unilateral/berdarah/disertai benjolan',
      'Mastektomi bilateral preventif',
      'MRI otak setiap 3 bulan',
      'Hentikan semua makanan berlemak',
    ],
    c: 1,
    e: 'Stimulasi mekanik puting payudara memicu refleks sekresi prolaktin sesaat dan cairan duktus bila siklus haid normal dan prolaktin normal; berbeda dengan nipple discharge unilateral berdarah spontan yang harus dicurigai papiloma intraduktal atau karsinoma payudara.',
  },
  // 47
  {
    topic: 'Sindrom McCune-Albright (Pubertas Prekoks Perifer)',
    v: 'Anak perempuan usia 5 tahun dibawa karena sudah mengalami perdarahan menyerupai haid berulang dan pembesaran payudara asimetris disertai makula hiperpigmentasi kulit berwarna cokelat susu dengan tepi bergerigi seperti garis pantai ("coast of Maine cafe-au-lait spots") serta kelainan tulang displasia fibrosa poliostotik. Kadar estradiol sangat tinggi, namun LH & FSH tersupresi sangat rendah. Diagnosisnya adalah?',
    o: [
      'Sindrom Kallmann',
      'Sindrom McCune-Albright',
      'Sindrom Turner',
      'Neurofibromatosis tipe 1 saja',
      'Hiperplasia endometrium pascamenopause',
    ],
    c: 1,
    e: 'Trias klasik Sindrom McCune-Albright (mutasi aktivasi somatik GNAS1): pubertas prekoks perifer (independen GnRH dengan LH/FSH tersupresi dan kista ovarium otonom), displasia fibrosa poliostotik tulang, dan bercak cafe-au-lait bertepi ireguler ("coast of Maine").',
  },
  // 48
  {
    topic: 'Hipertrikosis vs Hirsutisme (Penilaian Skor Ferriman-Gallwey)',
    v: 'Seorang perempuan datang mengeluh pertumbuhan bulu di tubuhnya. Dalam anamnesis dan pemeriksaan klinis ginekologi, perbedaan mendasar antara HIRSUTISME (tanda hiperandrogenisme seperti pada PCOS) dengan HIPERTRIKOSIS adalah?',
    o: [
      'Hirsutisme hanya terjadi pada telapak tangan dan telapak kaki',
      'Hirsutisme adalah pertumbuhan rambut terminal kasar berwarna gelap berpola distribusi laki-laki (wajah/dagu/atas bibir, dada, linea alba, paha dalam) yang dependen androgen, sedangkan hipertrikosis adalah pertumbuhan rambut halus/velus menyeluruh non-androgen (sering akibat obat seperti minoksidil/siklosporin/fenitoin atau genetik)',
      'Hipertrikosis selalu disertai klitoromegali dan testosteron > 200 ng/dL',
      'Hirsutisme tidak pernah berhubungan dengan kadar hormon androgen',
      'Keduanya identik dan selalu diterapi agonis GnRH',
    ],
    c: 1,
    e: 'Hirsutisme dinilai memakai modifikasi skor Ferriman-Gallwey pada 9 area sensitif androgen (skor >= 8 bermakna pada ras Asia-Kaukasia tertentu, >= 4–6 pada Asia Timur); penting membedakannya dari hipertrikosis umum agar tidak salah menegakkan diagnosis hiperandrogenisme.',
  },
  // 49
  {
    topic: 'Tamoksifen dan Risiko Patologi Endometrium',
    v: 'Perempuan 56 tahun yang mengonsumsi Tamoksifen selama 3 tahun sebagai terapi adjuvan kanker payudara ER+ mengeluh keluar bercak darah pervaginam sejak 1 minggu terakhir. Mengapa Tamoksifen yang bersifat antiestrogenik pada payudara justru dapat memicu polip, hiperplasia, dan karsinoma endometrium?',
    o: [
      'Tamoksifen menyebabkan infeksi sifilis di endometrium',
      'Tamoksifen adalah Selective Estrogen Receptor Modulator (SERM) yang bekerja sebagai antagonis estrogen di jaringan payudara tetapi bersifat AGONIS parsial estrogen di endometrium sehingga merangsang proliferasi endometrium',
      'Tamoksifen menurunkan suhu tubuh',
      'Tamoksifen memicu ovulasi ganda pascamenopause',
      'Tamoksifen merusak pembuluh darah ginjal',
    ],
    c: 1,
    e: 'Sebagai SERM, tamoksifen memblok reseptor estrogen di payudara namun mengaktifkan reseptor estrogen di endometrium; karena itu setiap perdarahan vagina atau penebalan endometrium bergejala pada pengguna tamoksifen wajib dievaluasi biopsi endometrium.',
  },
  // 50
  {
    topic: 'Penghentian Perdarahan Uterus Abnormal Masif dengan Syok Hipovolemik',
    v: 'Perempuan 35 tahun datang ke IGD dengan perdarahan pervaginam sangat banyak sejak 2 hari, tampak pucat sekali, akral dingin, TD 80/50 mmHg, nadi 124 kali/menit, Hb 6,1 g/dL, plano test negatif, tidak ada riwayat trauma. Selain akses 2 jalur infus kristaloid cepat, cross-match transfusi PRC, dan pemberian asam traneksamat/estrogen terkonjugasi IV bila stabil, tindakan cepat sekaligus diagnostik untuk menghentikan perdarahan intrauterin masif yang tidak merespons obat adalah?',
    o: [
      'Pulangkan pasien dengan resep tablet tambah darah saja',
      'Stabilisasi hemodinamik (resusitasi cairan + transfusi), tamponade balon intrauterin sementara (mis. kateter Foley/balon Bakri bila masif) atau kuretase hisap/histeroskopi operatif cito bila terapi medis gagal atau tidak stabil',
      'Berikan pil KB dosis rendah 1 tablet lalu tunggu 1 bulan',
      'Lakukan Pap smear dan suruh kontrol minggu depan',
      'Berikan klomifen sitrat segera',
    ],
    c: 1,
    e: 'Pada PUA dengan instabilitas hemodinamik (syok hipovolemik), prioritas absolut adalah resusitasi ABC/cairan/transfusi PRC disertai penghentian perdarahan cepat (estrogen IV/tamponade balon intrakaviter/kuretase evakuasi operatif sekaligus mengambil jaringan patologi).',
  },
];

export const OBSGYN2_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn2-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
