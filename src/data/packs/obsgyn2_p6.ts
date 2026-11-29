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
    topic: 'Prolaps Organ Panggul: Sistokel, Rektokel, dan Prolaps Uteri',
    v: 'Perempuan 63 tahun P5A0 semua persalinan normal bayi besar mengeluh ada rasa mengganjal seperti keluar bola dari kemaluan sejak 1 tahun yang makin menonjol saat berdiri lama atau mengejan dan masuk kembali saat berbaring. Pemeriksaan fisik: dinding ANTERIOR vagina menonjol keluar hingga 1 cm di luar introitus membawa dasar kandung kemih, sementara leher rahim tetap berada jauh di atas vagina dan dinding posterior rata. Diagnosis anatomis benjolan dinding depan tersebut adalah?',
    o: [
      'Rektokel',
      'Sistokel (prolaps kompartemen anterior)',
      'Enterokel',
      'Kista Bartholin',
      'Inversio uteri',
    ],
    c: 1,
    e: 'Prolaps kompartemen anterior melibatkan kandung kemih yang menonjol melalui dinding depan vagina (sistokel), kompartemen tengah melibatkan serviks/uterus atau puncak vagina (prolaps uteri/kubah vagina), dan kompartemen posterior melibatkan rektum (rektokel) atau usus halus (enterokel).',
  },
  // 02
  {
    topic: 'Klasifikasi POP-Q Sederhana & Penonjolan Dinding Posterior (Rektokel)',
    v: 'Perempuan 58 tahun multipara datang dengan keluhan sulit buang air besar (harus menekan dinding belakang vagina dengan jari dari dalam agar tinja bisa keluar — "splinting") disertai benjolan lunak di dinding POSTERIOR vagina bawah yang membesar saat pasien disuruh mengejan (Valsalva). Kondisi ini disebut?',
    o: [
      'Sistokel',
      'Rektokel (prolaps kompartemen posterior)',
      'Prolaps uretra',
      'Himen imperforata',
      'Mioma geburt',
    ],
    c: 1,
    e: 'Rektokel adalah herniasi rektum melalui fasia rektovaginal yang melemah ke dinding posterior vagina, menimbulkan benjolan dinding belakang serta disfungsi defekasi (sering membutuhkan penekanan jari/splinting untuk mengosongkan rektum).',
  },
  // 03
  {
    topic: 'Tata Laksana Konservatif vs Bedah pada Prolaps Organ Panggul (POP)',
    v: 'Perempuan 72 tahun P6A0 dengan diabetes, hipertensi, dan riwayat stroke ringan mengalami prolaps uteri derajat III (serviks keluar > 1 cm melewati himen) yang menimbulkan rasa mengganjal saat berjalan dan lecet ulkus dekubitus ringan di porsio. Pasien berisiko tinggi menjalani pembiusan operasi besar dan menginginkan opsi non-bedah terlebih dahulu. Tata laksana konservatif terbaik untuknya adalah?',
    o: [
      'Kuretase berulang tiap 3 bulan',
      'Pemasangan Pesarium vagina (cincin/Gellhorn pessary) berukuran pas + terapi estrogen topikal lokal vagina untuk mencegah erosi/ulkus mukosa + latihan otot dasar panggul (Kegel) bila derajat ringan',
      'Klomifen sitrat oral',
      'Suntikan oksitosin tiap pagi',
      'Pemasangan kateter Foley seumur hidup',
    ],
    c: 1,
    e: 'Pesarium vagina merupakan terapi non-bedah efektif bagi pasien POP yang menolak operasi, belum selesai rencana anak, atau berisiko tinggi anestesi/komorbid berat, dengan kontrol rutin pelepasan-pembersihan berkala serta estrogen lokal.',
  },
  // 04
  {
    topic: 'Stress Urinary Incontinence (SUI) vs Urge Urinary Incontinence',
    v: 'Perempuan 49 tahun P4A0 mengeluh sering mengompol sedikit-sedikit tanpa terasa ingin kencing setiap kali tertawa terbahak-bahak, batuk keras, bersin, atau mengangkat galon air. Tidak ada rasa anyang-anyangan, urgensi mendadak, atau demam; urinalisis normal dan tes batuk (cough stress test) tampak urin keluar memancar singkat dari meatus uretra saat batuk dengan kandung kemih terisi. Diagnosis dan terapi awal lini pertamanya adalah?',
    o: [
      'Urge incontinence (Overactive Bladder); berikan oksibutinin tanpa latihan Kegel',
      'Stress Urinary Incontinence (SUI — kelemahan otot dasar panggul/hipermobilitas uretra); terapi awal latihan otot dasar panggul terstruktur (senam Kegel), penurunan berat badan, serta pemasangan pita mid-uretra (TVT/TOT sling) bila gagal konservatif',
      'Fistula vesikovagina; kauterisasi',
      'Overflow incontinence akibat batu ginjal',
      'Diabetes insipidus; desmopresin',
    ],
    c: 1,
    e: 'SUI ditandai keluarnya urin sesaat akibat peningkatan tekanan intraabdomen (batuk, bersin, lari) melebihi tekanan penutupan uretra; lini pertamanya adalah latihan otot dasar panggul (Kegel), bukan obat antimuskarinik.',
  },
  // 05
  {
    topic: 'Urge Incontinence / Overactive Bladder (OAB) — Tata Laksana',
    v: 'Perempuan 56 tahun mengeluh tiba-tiba muncul dorongan ingin buang air kecil yang SANGAT KUAT dan tidak tertahankan sehingga sering kali baru berjalan setengah jalan ke kamar mandi air kencing sudah terlanjur keluar banyak (mengompol), disertai nokturia 4 kali semalam dan frekuensi > 10 kali/hari. Tidak mengompol saat batuk. Urinalisis & kultur urin steril (ISK negatif), residu urin pascaberkemih (PVR) hanya 15 mL. Diagnosis dan terapi lini pertamanya adalah?',
    o: [
      'Stress urinary incontinence; operasi sling segera',
      'Urge Urinary Incontinence / Overactive Bladder (aktivitas berlebih otot detrusor); terapi latihan kandung kemih (bladder training), kurangi kafein/minuman berkarbonasi, dan farmakoterapi antimuskarinik (Oksibutinin/Tolterodin/Solifenasin) atau agonis beta-3 (Mirabegron)',
      'Overflow incontinence akibat tumor pelvis besar',
      'Fistula vesikovagina kongenital',
      'Sistokel grade IV; langsung pasang pesarium',
    ],
    c: 1,
    e: 'OAB disebabkan kontraksi involunter otot detrusor kandung kemih setelah menyingkirkan ISK dan retensi urin; ditangani bladder training serta obat antimuskarinik (perhatikan efek samping mulut kering/konstipasi) atau mirabegron.',
  },
  // 06
  {
    topic: 'Overflow Incontinence (Retensi Urin Kronis & PVR Tinggi)',
    v: 'Perempuan 55 tahun penderita DM tipe 2 tidak terkontrol lama (disertai kebas di kedua kaki) datang karena selalu merembes urin sedikit-sedikit terus-menerus baik siang maupun malam tanpa sensasi kandung kemih penuh. Pada palpasi suprapubik teraba massa kistik besar setinggi di bawah umbilikus yang merupakan kandung kemih sangat distensi, dan saat dipasang kateter pasca usaha berkemih keluar residu urin (PVR) 950 mL! Tipe inkontinensia ini adalah?',
    o: [
      'Stress incontinence',
      'Overflow incontinence (inkontinensia luapan akibat kandung kemih hipotonik/neurogenik diabetik atau obstruksi saluran keluar sehingga tekanan intravesika melampaui uretra)',
      'Urge incontinence murni',
      'Fistula rektovagina',
      'Enuresis nokturnal psikogenik',
    ],
    c: 1,
    e: 'Inkontinensia luapan (overflow) ditandai residu pascaberkemih (PVR) sangat tinggi (> 150–200 mL) karena kandung kemih penuh melampaui kapasitas akibat detrusor lemah (neuropati DM) atau obstruksi uretra (prolaps berat/massa panggul); jangan diberi antikolinergik yang justru memperberat retensi!',
  },
  // 07
  {
    topic: 'Fistula Vesikovagina Pasca Persalinan Macet / Operasi Panggul',
    v: 'Perempuan 28 tahun datang 3 minggu setelah melahirkan sangat macet (partus lama 30 jam dengan riwayat persalinan sulit di rumah sebelum dirujuk SC) dengan keluhan SEJAK BEBERAPA HARI LALU AIR KENCING MEREMBES TERUS-MENERUS dari vagina tanpa disadari, tanpa keinginan berkemih normal sama sekali, hingga celana dalam selalu basah kuyup dan berbau pesing. Uji pewarnaan biru metilen (Methylene Blue / Three-Swab Test) dimasukkan lewat kateter ke kandung kemih: kasa di vagina langsung terwarnai BIRU! Diagnosis dan prinsip waktunya untuk reparasi bedah adalah?',
    o: [
      'Stress urinary incontinence ringan; beri oksibutinin saja',
      'Fistula Vesikovagina (sering akibat nekrosis iskemik septum vesikovaginal karena penekanan kepala janin lama saat partus kasep atau cedera pascahisterektomi); kecil kadang sembuh dengan drainase kateter Foley kontinu dini 4–6 minggu bila sangat kecil/baru, sedangkan umumnya membutuhkan operasi penutupan fistula setelah jaringan radang/edema mereda (~6–12 minggu pascatrauma/infeksi teratasi)',
      'Fistula ureterovagina (pada fistula ureterovagina, biru metilen kandung kemih TIDAK mewarnai kasa vagina melainkan urin tetap keluar jernih dari atas setelah diberi fenazopiridin/indigo karmin IV!)',
      'Prolaps uteri stadium IV',
      'Kandidiasis vulvovaginalis',
    ],
    c: 1,
    e: 'Fistula vesikovagina pascapersalinan macet memicu kebocoran urin kontinu lewat vagina; uji tiga kasa dengan biru metilen intravesika mewarnai kasa secara positif (berbeda dari fistula ureterovagina di mana kasa teratas basah urin jernih tanpa biru metilen).',
  },
  // 08
  {
    topic: 'Fistula Rektovagina Pasca Ruptur Perineum Derajat IV',
    v: 'Perempuan 26 tahun pascamelahirkan anak pertama 4 minggu lalu (riwayat robekan jalan lahir luas derajat IV hingga mukosa rektum) datang mengeluh keluar FLATUS (kentut) dan feses encer dari liang vagina sejak 2 minggu terakhir. Pemeriksaan inspekulo menemukan defek lubang kecil diameter 6 mm di dinding posterior vagina bawah yang berhubungan langsung dengan lumen rektum. Diagnosisnya adalah?',
    o: [
      'Fistula vesikovagina',
      'Fistula rektovagina',
      'Hemoroid interna grade II',
      'Kista Bartholin pecah',
      'Abses perianal sederhana',
    ],
    c: 1,
    e: 'Kegagalan penyembuhan atau infeksi pascapenjahitan ruptur perineum derajat III–IV merupakan penyebab tersering fistula rektovagina obstetrik (keluhan keluarnya gas atau feses melalui vagina).',
  },
  // 09
  {
    topic: 'Himen Imperforata (Hematokolpos / Hematometra pada Remaja)',
    v: 'Remaja perempuan 14 tahun dengan pertumbuhan payudara dan rambut pubis normal (Tanner IV) dibawa ke IGD karena belum pernah mendapat haid sama sekali (amenorea primer), NAMUN sudah 4 bulan berturut-turut mengalami nyeri perut bawah kram siklik setiap bulan yang makin lama makin berat hingga kini tidak bisa kencing (retensi urin akut). Pemeriksaan genital tampak selaput dara menutup utuh tanpa lubang dan MENONJOL KE DEPAN BERWARNA KEBIRUAN ("bulging bluish membrane") saat pasien mengejan, teraba massa kistik di pelvis/vagina pada colok dubur. Diagnosis dan tata laksananya adalah?',
    o: [
      'Sindrom MRKH; buat neovagina',
      'Himen Imperforata dengan hematokolpos (darah haid terbendung menumpuk di vagina menekan uretra); tindakan bedah himenektomi/insisi krusiat selaput himen untuk evakuasi darah lama + evaluasi drainase!',
      'Kista Bartholin; pasang kateter Word',
      'Karsinoma vagina; biopsi lalu kemoradiasi',
      'PCOS; berikan pil kontrasepsi kombinasi',
    ],
    c: 1,
    e: 'Himen imperforata menghalangi aliran darah haid keluar sehingga menumpuk di vagina (hematokolpos) dan uterus (hematometra), menimbulkan nyeri perut siklik bulanan, massa pelvik garis tengah, retensi urin, serta selaput biru menonjol di introitus.',
  },
  // 10
  {
    topic: 'Septum Vagina Transversa vs Himen Imperforata',
    v: 'Remaja 15 tahun mengalami nyeri perut bawah siklik bulanan tanpa haid (kriptomenorea), perkembangan seksual sekunder normal, dan teraba hematokolpos tinggi di pelvis. Namun berbeda dengan himen imperforata, pada inspeksi introitus vagina TAMPAK LUBANG HIMEN NORMAL terbuka dan vagina bagian luar masuk ~3 cm lalu buntu tanpa ada selaput biru menonjol di introitus. Penyebab paling mungkin adalah?',
    o: [
      'Himen imperforata klasik',
      'Septum vagina transversa (kegagalan kanalisasi antara sinus urogenitalis dan duktus Mulleri) sehingga darah haid terperangkap di belakang sekat di atas introitus; diterapi eksisi bedah septum secara hati-hati',
      'Sindrom Turner (45,X)',
      'Sindrom Kallmann',
      'Kista Gartner kecil',
    ],
    c: 1,
    e: 'Septum vagina transversa menyebabkan obstruksi saluran keluar haid pada vagina bagian atas atau tengah dengan himen introitus luar tampak normal dan tidak menonjol biru saat Valsalva.',
  },
  // 11
  {
    topic: 'Aglutinasi Labia Minora (Adhesi Labia) pada Anak Prapubertas',
    v: 'Anak perempuan usia 3 tahun dibawa ibunya karena melihat kemaluan anaknya tampak "tertutup rapat seperti tidak ada lubang vagina". Dari pemeriksaan hati-hati, klitoris dan garis tengah menyatu tipis oleh selaput membran translusen abu-abu di antara kedua labia minora tanpa massa maupun tanda kekerasan seksual, anak masih bisa kencing walau arahnya kadang menyemprot ke depan. Penyebab tersering kelainan jinak akibat hipoestrogen prapubertas disertai iritasi ringan popok ini serta tata laksananya adalah?',
    o: [
      'Sindrom MRKH; operasi plastik besar sekarang juga dengan anestesi umum',
      'Adhesi/Aglutinasi labia (labial fusion); jika asimtomatik dan kencing lancar cukup edukasi higiene (dapat membaik spontan saat pubertas), atau jika menyumbat aliran urin/ISK oleskan krim Estrogen topikal (atau betametason 0,05%) tipis selama 2–6 minggu di garis tengah hingga membuka lembut (hindari pemisahan paksa secara kasar tanpa topikal karena menyakitkan dan cepat lengket ulang!)',
      'Himen imperforata; himenektomi darurat',
      'Klitoromegali CAH; hidrokortison',
      'Skabies genital; permetrin',
    ],
    c: 1,
    e: 'Aglutinasi labia minora sering terjadi pada anak perempuan usia 3 bulan – 6 tahun akibat kadar estrogen rendah + iritasi kulit vulva; krim estrogen topikal (atau kortikosteroid) memisahkan perlekatan lembut tanpa trauma.',
  },
  // 12
  {
    topic: 'Pemeriksaan Korban Kekerasan Seksual (Forensik Klinis & Profilaksis)',
    v: 'Perempuan 21 tahun datang ke IGD ditemani polisi dan keluarga 8 jam setelah mengalami dugaan pemerkosaan (kekerasan seksual penetrasi vagina tanpa kondom). Selain anamnesis empatik, persetujuan tertulis (informed consent), dokumentasi forensik lengkap cedera & pengumpulan swab DNA/spermatozoa untuk Visum et Repertum, TIGA paket intervensi medis preventif mendesak yang WAJIB diberikan atau ditawarkan segera di IGD adalah?',
    o: [
      'Hanya beri parasetamol lalu tunggu hasil pengadilan 6 bulan',
      '(1) Kontrasepsi darurat segera (mencegah kehamilan tak diinginkan), (2) Antibiotik profilaksis IMS (gonore, klamidia, trikomoniasis), dan (3) Profilaksis Pasca Pajanan HIV (PEP antiretroviral <= 72 jam!) serta vaksinasi/HBIG Hepatitis B bila belum imun + dukungan psikologis',
      'Langsung kuretase rahim hari ini',
      'Mandikan pasien dan cuci seluruh pakaian pasien dengan pemutih sebelum diperiksa dokter (justru merusak barang bukti DNA!)',
      'Suntik DMPA saja tanpa tes/PEP HIV',
    ],
    c: 1,
    e: 'Tata laksana medis darurat korban kekerasan seksual mencakup pencegahan kehamilan (kontrasepsi darurat), pencegahan IMS bakteri/protozoa, PEP HIV (harus dimulai <= 72 jam pascapajanan), profilaksis Hep B/tetanus bila perlu, dokumentasi cedera/swab forensik tanpa merusak bukti, dan pendampingan psikososial.',
  },
  // 13
  {
    topic: 'Trauma Genitalia Eksterna: Hematoma Vulva Pascatrauma Tumpul ("Straddle Injury")',
    v: 'Perempuan 22 tahun jatuh terduduk mengangkang mengenai palang besi sepeda ("straddle injury") 2 jam lalu dan datang ke IGD karena pembengkakan hebat sangat nyeri di labium mayus kanan. Pemeriksaan: tampak hematoma vulva kanan ukuran 7 cm yang terus membesar progresif tegang mengilap, kulit mulai pucat teregang, pasien kesakitan tidak bisa BAK, TD 105/65 mmHg, nadi 104 kali/menit. Tindakan yang tepat adalah?',
    o: [
      'Pijat keras hematoma agar darahnya tersebar keluar',
      'Stabilisasi, pasang kateter urin bila perlu, evakuasi bedah (insisi, evakuasi bekuan darah, ligasi pembuluh darah yang pecah — terutama cabang a. pudenda interna — dan penutupan lapis demi lapis / drain) karena ukuran besar > 5 cm & ekspansif progresif!',
      'Pulangkan dengan salep antijamur saja',
      'Berikan warfarin supaya darah tidak membeku',
      'Lakukan histerektomi total',
    ],
    c: 1,
    e: 'Hematoma vulva kecil (< 3–5 cm) yang stabil dan tidak membesar cukup dikompres es, analgesia, dan observasi; bila ukurannya besar, membesar progresif, nyeri hebat tak tertahankan, atau mengganggu hemodinamik/mikturisi wajib dievakuasi dan diligasi sumber perdarahannya.',
  },
  // 14
  {
    topic: 'Laserasi Forniks Vagina Pascakoitus dengan Perdarahan Hebat',
    v: 'Perempuan 25 tahun baru menikah datang tengah malam ke IGD dengan perdarahan pervaginam deras segar dan pusing setelah berhubungan seksual untuk pertama kalinya dengan posisi terburu-buru (non-obstetrik). Plano test negatif, Hb 9,4 g/dL, TD 95/60 mmHg. Pemeriksaan inspekulo teliti dengan pencahayaan baik di bawah infus menunjukkan robekan dalam sepanjang 4 cm di forniks posterior vagina dengan pembuluh darah aktif memancar (serviks utuh normal). Tata laksananya adalah?',
    o: [
      'Kuretase kavum uteri segera karena dikira abortus',
      'Resusitasi cairan, eksplorasi baik (bila nyeri/dalam dapat dengan anestesi), dan penjahitan primer hemostatik luka robekan forniks vagina (serta pastikan robekan tidak menembus kavum Douglasi/peritoneum!)',
      'Tampon vagina dibiarkan 2 minggu tanpa dijahit',
      'Oksitosin IV dosis tinggi',
      'Berikan pil KB dosis tinggi 5 tablet',
    ],
    c: 1,
    e: 'Laserasi dinding vagina/forniks posterior merupakan penyebab umum perdarahan berat pascakoitus yang dapat memicu syok hipovolemik; setelah memastikan tidak ada kehamilan/abortus dan mengeksklusi perforasi kavum Douglasi, dilakukan penjahitan hemostatik.',
  },
  // 15
  {
    topic: 'Dispareunia Dangkal (Superfisial) vs Dispareunia Dalam (Profunda)',
    v: 'Dalam anamnesis nyeri saat berhubungan seksual (dispareunia), penting membedakan nyeri saat awal penetrasi di pintu masuk vagina (introitus) vs nyeri tumpul jauh di dalam panggul saat penetrasi dalam. Berikut ini merupakan penyebab klasik dispareunia DALAM (profunda), KECUALI?',
    o: [
      'Endometriosis pelvik (nodul ligamentum sakrouterina / kavum Douglasi)',
      'Penyakit Radang Panggul (PID) dan adenomiosis/mioma pelvik',
      'Kista ovarium besar atau perlekatan pelvis pascaoperasi',
      'Vulvodinia terlokalisir (vestibulodinia) atau vaginismus primer dan kista/abses Bartholin di introitus',
      'Sindrom kongesti pelvis',
    ],
    c: 3,
    e: 'Dispareunia superfisial/introitus disebabkan spasme otot dasar panggul (vaginismus/genito-pelvic pain penetration disorder), vulvodinia, abses Bartholin, episiotomi sensitif, atau atrofi vagina kering; sedangkan dispareunia profunda berkaitan dengan patologi organ panggul dalam seperti endometriosis dan PID.',
  },
  // 16
  {
    topic: 'Vaginismus (Genito-Pelvic Pain/Penetration Disorder)',
    v: 'Pasangan yang sudah menikah 1 tahun datang karena sampai hari ini belum pernah berhasil melakukan hubungan penetrasi vagina ("unconsummated marriage"). Setiap kali suami mencoba mendekat atau saat dokter hendak memeriksa spekulum kecil, otot sepertiga luar vagina dan paha istri langsung berkontraksi/spasme hebat tak terkendali (involunter) disertai rasa takut nyeri hebat, sementara hasrat seksual terhadap suaminya sebenarnya normal. Anatomi himen normal tanpa septum. Diagnosis dan tata laksananya adalah?',
    o: [
      'Himenektomi radikal dan histerektomi',
      'Vaginismus (Gangguan Nyeri Genito-Pelvik/Penetrasi); tata laksana multidisiplin meliputi edukasi anatomi & relaksasi tanpa paksaan, fisioterapi otot dasar panggul (desensitisasi bertahap menggunakan dilator vagina ukuran naik bertahap bersama teknik pernapasan), dan konseling psikoseksual/CBT bersama pasangan',
      'Berikan diazepam dosis tinggi paksa lalu lakukan penetrasi dalam keadaan pingsan',
      'Diagnosis sindrom MRKH',
      'Berikan klomifen sitrat segera',
    ],
    c: 1,
    e: 'Vaginismus adalah spasme involunter otot sepertiga luar vagina (pubokoksigeus/levator ani) yang menghalangi penetrasi meski anatomi normal; ditangani desensitisasi bertahap dengan dilator, relaksasi otot dasar panggul, dan psikoterapi perilaku kognitif.',
  },
  // 17
  {
    topic: 'Kista / Divertikulum Uretra ("Trias 3 D")',
    v: 'Perempuan 38 tahun mengeluh sudah 1 tahun mengalami nyeri panggul/uretra kronis dengan gejala khas "3 D": Disuria, Dispareunia, dan Dribbling (urin menetes sedikit-sedikit sesaat setelah selesai berkemih). Pada pemeriksaan teraba benjolan kistik lunak nyeri tekan di dinding ANTERIOR vagina tepat di bawah uretra (suburetral), dan ketika benjolan tersebut dipijat lembut keluar cairan pus/urin keruh dari meatus uretra! Diagnosis yang paling tepat adalah?',
    o: [
      'Kista Bartholin',
      'Divertikulum uretra',
      'Sistokel grade I tanpa isi',
      'Kista Gartner lateral atas',
      'Abses perianal',
    ],
    c: 1,
    e: 'Divertikulum uretra memiliki trias klasik "3 D" (dysuria, dyspareunia, post-void dribbling) serta massa suburetral di dinding anterior vagina yang mengeluarkan pus/urin saat diperah; dikonfirmasi dengan MRI pelvik atau uretroskopi dan diterapi divertikulektomi.',
  },
  // 18
  {
    topic: 'Inkontinensia Urin Tipe Campuran (Mixed Urinary Incontinence)',
    v: 'Perempuan 55 tahun P3A0 mengeluh mengompol saat batuk dan bersin sejak beberapa tahun lalu (stress component), DAN sejak 6 bulan terakhir juga sering mengalami kebelet BAK mendadak tak tertahankan sebelum sampai di toilet (urge component). Diagnosis tipe inkontinensia urin dan prinsip penatalaksanaan awalnya adalah?',
    o: [
      'SUI murni; langsung operasi tanpa melihat gejala urgensi',
      'Mixed Urinary Incontinence (kombinasi SUI + OAB/Urge); terapi awal dimulai secara konservatif menyeluruh (latihan otot dasar panggul Kegel + bladder training + modifikasi cairan/kafein) dan menangani komponen yang paling dominan mengganggu pasien terlebih dahulu',
      'Fistula vesikovagina',
      'Overflow incontinence akibat batu buli raksasa',
      'Anuria akibat gagal ginjal',
    ],
    c: 1,
    e: 'Inkontinensia urin campuran menggabungkan SUI dan OAB; pendekatan awal selalu kombinasi terapi perilaku (Kegel + bladder training) sebelum mempertimbangkan obat antimuskarinik atau bedah sling setelah gejala urge terkendali.',
  },
  // 19
  {
    topic: 'Persiapan Praoperasi Ginekologi Mayor & Pencegahan Infeksi Daerah Operasi',
    v: 'Perempuan 46 tahun dijadwalkan menjalani histerektomi abdominal elektif untuk mioma uteri simtomatik. Untuk menurunkan risiko infeksi daerah operasi (IDO/SSI) dan tromboemboli vena pascaoperasi, dua langkah standar berbasis bukti yang wajib dilakukan adalah?',
    o: [
      'Beri antibiotik profilaksis baru 3 hari setelah operasi dan tirah baring total 7 hari pascaoperasi',
      'Pemberian antibiotik profilaksis dosis tunggal (mis. Sefazolin 2 g IV + Metronidazol sesuai jenis operasi ginekologi) dalam 30–60 menit SEBELUM insisi kulit serta mobilisasi dini / stoking kompresi atau profilaksis heparin pada risiko sedang-tinggi pascaoperasi',
      'Mencukur bersih bulu kemaluan memakai pisau silet 2 hari sebelum operasi di rumah',
      'Menunda pemberian minum dan makan hingga hari ke-7 pascaoperasi',
      'Memasang dua IUD sebelum histerektomi',
    ],
    c: 1,
    e: 'Profilaksis antibiotik bedah (sefalosporin generasi 1 seperti sefazolin ± metronidazol untuk membuka vagina) harus mencapai kadar puncak jaringan sebelum insisi (< 60 menit pra-insisi), cukur dengan clipper hanya bila perlu tepat sebelum operasi, dan mobilisasi dini mencegah DVT.',
  },
  // 20
  {
    topic: 'Infeksi Saluran Kemih (ISK) Pasca Pemasangan Kateter / Pembedahan Ginekologi',
    v: 'Seorang pasien pascahisterektomi mengeluh demam 38,4°C, nyeri suprapubik, dan rasa panas saat berkemih 2 hari setelah kateter urin dilepas. Kultur urin menunjukkan pertumbuhan E. coli > 10^5 CFU/mL (CAUTI). Faktor pencegahan terpenting terhadap kejadian ISK terkait kateter di ruang rawat ginekologi adalah?',
    o: [
      'Membiarkan kateter tetap terpasang selama 14 hari pada semua pasien tanpa indikasi',
      'Meminimalkan durasi pemakaian kateter (lepas sesegera mungkin dalam 24 jam pascaoperasi bila stabil), mempertahankan sistem drainase tertutup dengan kantong selalu lebih rendah dari kandung kemih, serta teknik insersi aseptik ketat',
      'Membilas kateter dengan larutan iodin povidon setiap 2 jam',
      'Memberikan antibiotik propilaksis seumur hidup selama kateter terpasang',
      'Melarang pasien minum air putih',
    ],
    c: 1,
    e: 'Durasi kateterisasi urin merupakan faktor risiko terkuat CAUTI; menjaga sistem drainase tertutup steril dan melepas kateter sesegera mungkin pascaoperasi secara signifikan menurunkan insidensi ISK nosokomial.',
  },
  // 21
  {
    topic: 'Karunkula Uretra pada Wanita Pascamenopause',
    v: 'Perempuan 64 tahun pascamenopause datang karena melihat ada bintil kecil kemerahan sebesar biji kacang polong di bibir bawah muara saluran kencing (meatus uretra eksternum), terasa perih ringan saat tersentuh celana dalam dan kadang meninggalkan bercak darah merah muda di tisu, tidak demam dan urinalisis normal. Pemeriksaan: massa polipoid vaskular lembut berbatas tegas dari tepi posterior meatus uretra, vagina tampak kering pucat. Diagnosis dan terapi awalnya adalah?',
    o: [
      'Karsinoma serviks; kemoradiasi',
      'Karunkula uretra (lesi inflamasi jinak mukosa uretra distal akibat defisiensi estrogen pascamenopause); terapi lini pertama berupa krim ESTROGEN topikal lokal + sitz bath hangat (atau eksisi + biopsi bila tidak membaik / membesar atipik untuk menyingkirkan karsinoma uretra)',
      'Kondiloma lata; benzatin penisilin G',
      'Prolaps uteri stadium III; pesarium',
      'Divertikulum vesika; nefrostomi',
    ],
    c: 1,
    e: 'Karunkula uretra adalah lesi vaskular lunak jinak di tepi posterior meatus uretra wanita pascamenopause akibat hipoestrogenisme; berespons baik terhadap estrogen topikal lokal dan higiene lembut, namun biopsi/eksisi dilakukan jika curiga keganasan.',
  },
  // 22
  {
    topic: 'Inversio Uteri Non-Puerperalis Akibat Mioma Fundus',
    v: 'Meskipun paling sering terjadi pascapersalinan kala III akibat tarikan tali pusat, seorang perempuan 48 tahun belum pernah melahirkan baru-baru ini mengalami keluarnya massa bulat besar merah gelap dari vagina disertai nyeri hebat dan syok. Pada inspeksi uterus dari vagina tampak rongga rahim terbalik keluar dengan mioma bertangkai besar menempel di fundus terbalik, sementara pada palpasi abdomen fundus uteri TIDAK TERABA di tempatnya ("dimple" cekung pada USG/laparoskopi). Kondisi langka ini disebut?',
    o: [
      'Prolaps uteri biasa (pada prolaps uteri biasa tetap teraba lubang OUE serviks di ujung massa!)',
      'Inversio uteri non-puerperalis (tertariknya fundus uteri terbalik ke dalam kavum/vagina oleh tarikan massa mioma fundus besar)',
      'Kista Bartholin raksasa',
      'Rektokel komplit',
      'Sistokel grade IV',
    ],
    c: 1,
    e: 'Inversio uteri non-puerperalis umumnya dicetuskan oleh mioma submukosa besar atau sarkoma di fundus uteri yang menarik fundus ke bawah melalui serviks; dibedakan dari mioma geburt biasa lewat tidak terabanya fundus di abdomen serta tidak adanya cincin serviks mengelilingi tangkai di atas massa.',
  },
  // 23
  {
    topic: 'Sindrom Kongesti Pelvis (Pelvic Congestion Syndrome)',
    v: 'Perempuan 35 tahun P3A0 mengeluh nyeri tumpul pegal di perut bagian bawah dan panggul selama > 6 bulan (nyeri panggul kronis) yang khas MEMBURUK saat berdiri lama di sore hari, menjelang haid, serta rasa pegal berdenyut berjam-jam SETELAH berhubungan seksual, dan mereda bila berbaring mengangkat kaki. Pemeriksaan USG/CT/venografi menemukan dilatasi vena-vena ovarium dan pleksus vena pelvis > 6 mm berkelok-kelok dengan aliran refluks. Diagnosisnya adalah?',
    o: [
      'Adenomiosis akut',
      'Pelvic Congestion Syndrome (insufisiensi katup dan varises vena pelvik/ovarium kronis — terapi dapat menggunakan progestin/medroksiprogesteron dosis tinggi atau embolisasi vena ovarium oleh radiologi intervensi)',
      'Torsio ovarium akut',
      'Ulkus mole',
      'Divertikulum uretra',
    ],
    c: 1,
    e: 'Pelvic congestion syndrome merupakan analog varikokel pada perempuan (varises pleksus vena panggul/ovarium) yang memicu nyeri panggul kronis memburuk saat berdiri lama atau pascakoitus.',
  },
  // 24
  {
    topic: 'Sindrom Polikistik / Nyeri Panggul Kronis: Pendekatan Diagnosis Banding Multiorgan',
    v: 'Perempuan 33 tahun datang dengan nyeri perut bawah kronis berulang selama 8 bulan. Saat menyusun diagnosis banding nyeri panggul kronis (CPP) pada perempuan selain endometriosis, adenomiosis, dan perlengketan PID, tiga penyebab NON-GINEKOLOGI yang wajib selalu dieksplorasi oleh dokter umum maupun dokter obsgyn adalah?',
    o: [
      'Glaukoma, otitis media, dan rinitis alergi',
      'Sindrom Iritasi Usus Besar (IBS — saluran cerna), Sistitis Interstisial / Sindrom Kandung Kemih Nyeri (urologi), dan nyeri miofasial otot dinding perut/dasar panggul (muskuloskeletal)',
      'Skizofrenia, katarak, dan hernia inguinalis pria',
      'Asma bronkial, pneumonia, dan dermatitis kontak tangan',
      'Tinitus, vertigo sentral, dan tiroiditis',
    ],
    c: 1,
    e: 'Lebih dari separuh kasus nyeri panggul kronis wanita melibatkan penyebab non-ginekologis atau tumpang tindih: IBS (nyeri membaik/berubah bersama BAB), Interstitial Cystitis/Bladder Pain Syndrome (nyeri penuh kandung kemih membaik setelah BAK), dan nyeri miofasial panggul (Carnett sign positif).',
  },
  // 25
  {
    topic: 'Pemeriksaan Tanda Carnett (Membedakan Nyeri Dinding Perut vs Organ Viseral Pelvik)',
    v: 'Perempuan 34 tahun mengeluh nyeri terlokalisir di kuadran kiri bawah perut selama 5 bulan, hasil USG pelvik dan lab normal. Saat dokter menekan titik nyeri dengan jari lalu meminta pasien mengangkat kepala dan bahunya dari bantal (menegangkan otot rektus abdominis — Uji Carnett), rasa nyerinya justru SEMAKIN MENINGKAT TAJAM (Carnett Sign POSITIF). Kesimpulan klinis dari temuan ini adalah?',
    o: [
      'Sumber nyeri pasti berasal dari pecahnya kista ovarium dalam rongga perut',
      'Sumber nyeri berasal dari DINDING ABDOMEN (misalnya nyeri miofasial, jebakan saraf ilioinguinalis/iliohipogastrika pasca-insisi Pfannenstiel, atau hematoma selubung rektus), BUKAN dari organ viseral dalam pelvis!',
      'Pasien pasti menderita adenomiosis berat',
      'Harus segera laparoskopi darurat malam ini juga',
      'Indikasi kuat torsio adneksa',
    ],
    c: 1,
    e: 'Kontraksi otot dinding abdomen melindungi organ viseral di bawahnya sehingga nyeri viseral (endometriosis/kista/PID) akan berkurang saat kepala diangkat (Carnett negatif), sedangkan nyeri somatik dinding perut justru bertambah atau menetap (Carnett positif).',
  },
  // 26
  {
    topic: 'Erosi atau Ekspulsi Mesh / Komplikasi Operasi Uroginekologi',
    v: 'Perempuan 58 tahun yang menjalani pemasangan sling sintetis (TVT) 1 tahun lalu mengeluh nyeri tajam saat berhubungan intim ("hispareunia" — pasangan prianya merasa seperti tergores benda tajam di dalam vagina!) disertai bercak keputihan berbau. Pemeriksaan spekulum menemukan pita jaring putih sintetis menembus terbuka sepanjang 1 cm pada mukosa dinding anterior vagina ("mesh exposure/erosion"). Tata laksana awal pada paparan mesh kecil tanpa infeksi berat adalah?',
    o: [
      'Berikan antibiotik oral 3 hari dan biarkan saja',
      'Krim estrogen topikal vagina dan tunda hubungan seksual sementara pada paparan mesh sangat kecil (< 1 cm) tanpa gejala berat, atau eksisi/trimming bagian mesh yang terbuka dengan penutupan mukosa vagina di ruang operasi oleh uroginekolog',
      'Cabut seluruh kandung kemih',
      'Berikan flukonazol 1 minggu',
      'Lakukan kemoterapi',
    ],
    c: 1,
    e: 'Paparan/erosi mesh di mukosa vagina pascaoperasi SUI atau POP ditandai bercak vaginal, keputihan, atau pasangan merasa tajam saat koitus; terapi meliputi estrogen lokal untuk lesi sangat kecil atau reseksi parsial bagian mesh yang terpapar.',
  },
  // 27
  {
    topic: 'Retensi Urin Pascabedah atau Pasca Persalinan (Postpartum Urinary Retention)',
    v: 'Seorang ibu 12 jam pascapersalinan normal dengan jahitan episiotomi mediolateral mengeluh sangat nyeri perut bawah dan belum bisa berkemih sejak melahirkan (berkali-kali mencoba namun hanya keluar beberapa tetes). Palpasi abdomen menemukan fundus uteri terdorong naik miring ke kanan di atas umbilikus dan teraba kandung kemih penuh tegang di suprapubik. Tindakan segera untuk mencegah atonia uteri sekunder sekaligus cedera peregangan detrusor permanen ("overdistension injury") adalah?',
    o: [
      'Berikan diuretik furosemid 40 mg IV segera',
      'Kateterisasi kandung kemih segera untuk pengosongan urin (ukur volume urin; bila >= 500–700 mL pertahankan kateter sementara 24–48 jam sebelum uji coba lepas / trial without catheter) disertai analgesia adekuat dan kompres es perineum',
      'Suruh minum air 3 liter lagi tanpa memasang kateter',
      'Langsung lakukan histerektomi',
      'Lakukan masase fundus keras tanpa mengosongkan kandung kemih',
    ],
    c: 1,
    e: 'Edema periuretra dan nyeri jahitan perineum pascapersalinan sering memicu retensi urin akut yang menggeser uterus dan mengganggu kontraksinya (risiko PPH) serta merusak otot detrusor; pengosongan segera dengan kateter sangat penting (pada diuretik justru memperparah distensi!).',
  },
  // 28
  {
    topic: 'Kegunaan Latihan Otot Dasar Panggul (Senam Kegel) yang Benar',
    v: 'Dokter mengajarkan latihan otot dasar panggul (Pelvic Floor Muscle Training / Kegel) kepada pasien dengan inkontinensia stres dan prolaps derajat I. Cara mengidentifikasi otot yang benar serta prinsip latihan yang efektif adalah?',
    o: [
      'Menahan napas sambil mengejan keras ke bawah seperti saat BAB selama 10 menit',
      'Mengontraksikan otot seolah-olah sedang menahan keluarnya urin dan gas anus ke arah dalam/atas (tanpa mengencangkan bokong, paha, atau menahan napas!), tahan kontraksi 5–10 detik lalu rileks 10 detik, diulang 10–15 kali per sesi sebanyak 3 sesi setiap hari secara rutin minimal 8–12 minggu (JANGAN berlatih Kegel rutin saat benar-benar sedang berkemih di toilet agar tidak mengganggu refleks miksi!)',
      'Berdiri melompat-lompat cepat tanpa mengencangkan otot panggul',
      'Cukup dilakukan 1 kali saja sebulan sebelum haid',
      'Mengonsumsi furosemid sebelum latihan',
    ],
    c: 1,
    e: 'Senam Kegel menargetkan otot levator ani yang dikontraksikan ke atas/dalam secara teratur selama minimal 3 bulan; menghentikan pancaran urin di tengah kencing hanya boleh sesekali untuk mengenali otot, tidak dianjurkan sebagai kebiasaan latihan rutin karena memicu disfungsi berkemih.',
  },
  // 29
  {
    topic: 'Klasifikasi Derajat Prolaps Organ Panggul (Baden-Walker / POP-Q Sederhana)',
    v: 'Pada pemeriksaan ginekologi dengan posisi pasien mengejan maksimal (Valsalva), tampak serviks atau dinding vagina turun mencapai tepat setinggi introitus vagina/cincin himen (antara 1 cm di atas hingga 1 cm di bawah himen), namun belum sampai membalikkan seluruh uterus keluar total. Pada sistem klasifikasi POP-Q (Pelvic Organ Prolapse Quantification), posisi tersebut dikategorikan sebagai?',
    o: [
      'Stage 0 (tidak ada prolaps sama sekali)',
      'Stage II (titik paling distal prolaps berada di antara -1 cm di atas himen hingga +1 cm melewati cincin himen)',
      'Stage IV (prosidensia komplit — seluruh uterus keluar seluruhnya di luar vulva)',
      'Hanya varian anatomi normal tanpa prolaps',
      'Inversio uteri akut',
    ],
    c: 1,
    e: 'Dalam POP-Q, bidang himen menjadi titik 0: Stage 0 = normal, Stage I = titik distal < -1 cm (masih > 1 cm di atas himen), Stage II = -1 cm s.d. +1 cm (mencapai himen), Stage III = > +1 cm keluar himen tetapi belum komplit, Stage IV = eversi total seluruh panjang vagina (prosidensia uteri).',
  },
  // 30
  {
    topic: 'Ulkus Dekubitus Serviks pada Prosidensia Uteri Total',
    v: 'Nenek 75 tahun datang dengan seluruh rahim menonjol keluar menggantung di luar kemaluan sejak 2 tahun (prosidensia uteri / POP stage IV). Di permukaan bawah mukosa vagina/serviks yang bergesekan dengan celana dalam tampak luka lecet ulseratif berwarna kemerahan berbatas tegas. Langkah tepat sebelum operasi kolpokleisis atau pemasangan pesarium adalah?',
    o: [
      'Langsung paksa masukkan dan biarkan ulkus infeksi di dalam tanpa pengobatan',
      'Reposisi uterus lembut ke dalam vagina (bila bisa), lakukan biopsi bila ulkus tampak atipik curiga kanker serviks, berikan terapi estrogen topikal lokal & perawatan luka hingga ulkus sembuh bersih sebelum pemasangan pesarium permanen atau operasi korektif',
      'Berikan radioterapi pelvis segera',
      'Lakukan kemoterapi',
      'Oleskan asam asetat pekat setiap jam',
    ],
    c: 1,
    e: 'Prosidensia uteri sering mengalami ulserasi dekubitus akibat gesekan pakaian dan kongesti vena; singkirkan keganasan dengan biopsi bila mencurigakan, sembuhkan ulkus lewat reposisi/tampon estrogen lokal, baru lakukan pembedahan (seperti kolpokleisis LeFort bila pasien lansia sudah tidak aktif seksual).',
  },
  // 31
  {
    topic: 'Kolpokleisis (Operasi Penutupan Vagina) pada Pasien Lansia Prolaps Berat',
    v: 'Perempuan 78 tahun janda yang sudah tidak lagi aktif berhubungan seksual dan memiliki riwayat penyakit jantung koroner berat mengalami prolaps uteri derajat IV (prosidensia) yang gagal ditahan dengan pesarium karena introitus terlalu longgar. Prosedur bedah obliteratif minimal invasif berdurasi singkat, kehilangan darah minimal, dan tingkat kesembuhan > 90% yang menjadi pilihan ideal bagi pasien ini setelah konseling tuntas adalah?',
    o: [
      'Laparotomi rekonstruksi sakrokolpopeksi panjang berjam-jam',
      'Kolpokleisis (LeFort colpocleisis atau kolpektomi total) — menutup/mendekatkan dinding depan dan belakang saluran vagina sehingga organ tidak bisa turun lagi (hanya untuk pasien yang pasti tidak menginginkan hubungan seksual penetrasi vagina lagi!)',
      'Salpingektomi bilateral',
      'Miomektomi multipel',
      'Himenektomi',
    ],
    c: 1,
    e: 'Kolpokleisis adalah prosedur bedah obliteratif dengan angka keberhasilan sangat tinggi dan risiko perioperatif sangat rendah pada wanita lansia dengan komorbid berat yang tidak berencana melakukan hubungan seksual vaginal lagi (wajib menyingkirkan patologi serviks/endometrium dulu sebelum menutup akses!).',
  },
  // 32
  {
    topic: 'Pemeriksaan Dasar Kandung Kemih: Urodinamik vs Residu Urin (PVR) Sederhana',
    v: 'Sebelum merujuk atau memberikan obat antimuskarinik maupun merencanakan bedah sling untuk inkontinensia urin pada perempuan di layanan primer/poli obsgyn, tiga evaluasi awal paling praktis dan wajib sebelum tes urodinamik kompleks adalah?',
    o: [
      'Sistoskopi cito pada semua pasien dan MRI ginjal',
      '(1) Catatan harian berkemih (bladder diary 3 hari), (2) Urinalisis ± kultur urin untuk menyingkirkan ISK/hematuria, dan (3) Pengukuran residu urin pascaberkemih (PVR lewat USG atau kateterisasi sekali) + uji batuk (cough stress test)',
      'Kreatinin dan angiografi ginjal',
      'Biopsi kandung kemih segera',
      'Foto rontgen lumbosakral dan CT kepala',
    ],
    c: 1,
    e: 'Urinalisis wajib untuk menyingkirkan ISK (penyebab reversibel tersering inkontinensia akut), PVR menyingkirkan overflow incontinence (< 50–100 mL normal), dan bladder diary membedakan SUI dari urge/overaktif.',
  },
  // 33
  {
    topic: 'Infeksi Saluran Kemih Berulang Pascakoitus ("Honeymoon Cystitis")',
    v: 'Perempuan 25 tahun baru menikah mengeluh sudah 4 kali dalam 6 bulan terakhir mengalami anyang-anyangan, nyeri suprapubik, dan frekuensi tinggi tepat 1–2 hari setelah berhubungan seksual, selalu terbukti E. coli pada kultur urin tanpa kelainan ginjal. Selain menghindari spermisida/diafragma, edukasi perilaku sederhana serta opsi pencegahan medis efektif untuknya adalah?',
    o: [
      'Menahan kencing selama 12 jam setelah berhubungan intim',
      'Hidrasi adekuat, biasakan buang air kecil segera setelah berhubungan seksual (untuk membilas bakteri dari uretra distal), hindari vaginal douching/spermisida, serta pertimbangkan antibiotik profilaksis dosis tunggal pascakoitus (mis. Nitrofurantoin atau Kotrimoksazol/Sefaleksin) sesuai anjuran dokter bila terus berulang',
      'Minum antibiotik ciprofloxacin 30 hari tiap bulan tanpa putus',
      'Ganti seluruh cairan minum dengan kopi kental',
      'Lakukan operasi pengangkatan kandung kemih',
    ],
    c: 1,
    e: 'Uretra wanita yang pendek (~4 cm) memudahkan masuknya bakteri perianal saat gesekan koitus; berkemih segera pascakoitus, cukup minum, menghindari spermisida, dan profilaksis dosis tunggal pascakoitus (bila terkonfirmasi >= 2–3×/6 bln) efektif mencegah rekurensi.',
  },
  // 34
  {
    topic: 'Kehamilan Remaja (Adolescent Pregnancy): Risiko Obstetri Utama',
    v: 'Seorang remaja perempuan 15 tahun datang memeriksakan kehamilan pertamanya (usia kehamilan 14 minggu). Secara epidemiologi klinis, komplikasi obstetri dan sosial yang jauh lebih tinggi terjadi pada kehamilan remaja (< 18 tahun) dibandingkan wanita dewasa usia 20–30 tahun meliputi semua berikut, KECUALI?',
    o: [
      'Preeklamsia / eklamsia dan anemia defisiensi besi',
      'Persalinan prematur dan bayi berat lahir rendah (BBLR)',
      'Disproporsi sefalopelvik (CPD) / partus macet akibat panggul belum berkembang matang',
      'Risiko depresi pascapersalinan serta keterlambatan ANC',
      'Penurunan kejadian plasenta previa justru menjadi 0% namun risiko Sindrom Down meningkat 20 kali lipat (justru risiko trisomi 21 meningkat pada usia ibu >= 35 tahun!)',
    ],
    c: 4,
    e: 'Kehamilan remaja berisiko tinggi anemia, hipertensi/preeklamsia, persalinan preterm, BBLR, CPD/partus macet, dan komplikasi psikososial; sebaliknya risiko kelainan kromosom trisomi (seperti Sindrom Down) justru meningkat tajam pada kehamilan usia lanjut (>= 35 tahun).',
  },
  // 35
  {
    topic: 'Perbedaan Kista Epitelial Jinak vs Papiloma/Kondiloma Introitus Vagina (Vestibular Papillomatosis)',
    v: 'Pada pemeriksaan genitalia eksterna perempuan 23 tahun yang khawatir terkena kutil kelamin (kondiloma akuminata), tampak deretan tonjolan kecil lembut berbentuk jari/filiformis yang tersusun SIMETRIS di permukaan dalam labia minora dengan masing-masing pangkal tonjolan BERDIRI SENDIRI-SENDIRI (tidak bercabang dari satu tangkai seperti kembang kol), sewarna mukosa merah muda, tidak memutih dengan asam asetat, tidak gatal/nyeri. Diagnosis yang tepat adalah?',
    o: [
      'Kondiloma akuminata berat akibat HPV 6/11; harus segera dibakar kauter listrik semua',
      'Papilomatosis vestibularis (vestibular papillomatosis) — varian anatomi NORMAL mukosa vulva jinak yang tidak menular dan tidak memerlukan terapi apapun selain penenangan pasien!',
      'Kondiloma lata sifilis sekunder',
      'Karsinoma verukosa vulva',
      'Moluskum kontagiosum',
    ],
    c: 1,
    e: 'Papilomatosis vestibularis sering salah dikira kondiloma akuminata! Cirinya: papul filiformis lembut seragam, distribusi simetris di vestibulum bagian dalam, setiap papul bertangkai dasar terpisah (kondiloma berbentuk kembang kol ireguler bercabang dari satu tangkai), tidak membutuhkan terapi.',
  },
  // 36
  {
    topic: 'Polimenorea, Oligomenorea, Menoragia, dan Metroragia (Terminologi Klasik)',
    v: 'Pasangan istilah gangguan haid klasik sebelum atau bersanding dengan sistem PALM-COEIN yang benar untuk menggambarkan siklus haid dengan interval TERLALU PENDEK (< 21 hari) vs interval memanjang (> 35 hari) adalah?',
    o: [
      'Oligomenorea (< 21 hari) vs Polimenorea (> 35 hari)',
      'Polimenorea (< 21 hari) vs Oligomenorea (> 35 hari)',
      'Menoragia (< 21 hari) vs Amenorea (> 35 hari)',
      'Metroragia (haid sangat teratur) vs Hipermenore (darah sedikit)',
      'Kriptomenorea vs Dismenore',
    ],
    c: 1,
    e: 'Terminologi haid: Polimenorea = siklus sering (< 21 hari), Oligomenorea = siklus jarang (> 35 hari), Menoragia/hipermenore = darah banyak (> 80 mL) atau lama (> 7 hari) pada siklus teratur, Metroragia = perdarahan di antara dua siklus haid, Hipomenore = darah sangat sedikit.',
  },
  // 37
  {
    topic: 'Fistula Urogenital: Pembedaan Uji Tiga Kasa (Three-Swab Test)',
    v: 'Untuk membedakan lokasi kebocoran urin pada wanita pascaoperasi ginekologi antara Fistula Vesikovagina vs Fistula Ureterovagina vs Fistula Uretrovagina secara sederhana di klinik, dilakukan "Three-Swab Test": 3 buah kasa dimasukkan berurutan ke vagina (atas, tengah, bawah) lalu kandung kemih diisi cairan biru metilen melalui kateter (sambil pasien juga disuntik/minum pewarna urin kontras oranye/indigo karmin IV). Jika kasa PALING ATAS basah JERNIH/ORANYE tetapi TIDAK berwarna biru metilen sama sekali, letak kebocorannya adalah?',
    o: [
      'Fistula vesikovagina (kasa tengah/atas langsung biru terang!)',
      'Fistula ureterovagina (urin langsung bocor dari ureter ke puncak vagina sebelum masuk kandung kemih sehingga bebas dari biru metilen vesika!)',
      'Fistula uretrovagina (kasa paling bawah dekat introitus yang terwarnai biru)',
      'Keringat normal vagina',
      'Stress incontinence ringan (hanya meatus luar basah biru)',
    ],
    c: 1,
    e: 'Pada uji 3 kasa: kasa basah biru di puncak/tengah = fistula vesikovagina; kasa basah biru hanya di kasa bawah = fistula uretrovagina atau SUI; kasa atas basah namun TIDAK biru (terwarnai oranye/indigo karmin dari ginjal) = fistula ureterovagina!',
  },
  // 38
  {
    topic: 'Sistitis Interstisial (Bladder Pain Syndrome)',
    v: 'Perempuan 36 tahun selama 2 tahun mengalami nyeri suprapubik/pelvis kronis dan sering buang air kecil setiap 30 menit (baik siang maupun malam), dengan ciri khas NYERI SEMAKIN HEBAT SAAT KANDUNG KEMIH PENUH DAN MEREDA SEMENTARA SETELAH KENCING. Berulang kali dikultur urin selalu steril dan antibiotik tidak membantu, sistoskopi menunjukkan perdarahan pungtata glomerulasi / ulkus Hunner setelah distensi buli. Diagnosisnya adalah?',
    o: [
      'ISK bakterial berulang',
      'Sistitis interstisial / Bladder Pain Syndrome (kelainan kronis lapisan glikosaminoglikan dinding kandung kemih yang diterapi kombinasi edukasi diet pemicu asam/kafein, terapi fisik dasar panggul, amitriptilin/pentosan polisulfat, atau hidrodistensi/instilasi intravesika)',
      'Batu ureter distal kanan',
      'Prolaps uteri stadium IV',
      'Diabetes insipidus sentral',
    ],
    c: 1,
    e: 'Bladder Pain Syndrome / Interstitial Cystitis adalah penyebab nyeri panggul kronis penting pada wanita dengan kultur urin negatif yang khas memburuk saat pengisian kandung kemih dan membaik segera setelah berkemih.',
  },
  // 39
  {
    topic: 'Kista Skene (Abses Kelenjar Parauretra)',
    v: 'Perempuan 28 tahun datang dengan keluhan benjolan kecil sangat nyeri ukuran 2 cm di sisi kanan bawah tepat di samping lubang kencing (meatus uretra eksternum / arah jam 5–7 periuretra), membuat aliran kencing melenceng ke samping, demam ringan, tanpa keluhan di bagian posterior introitus. Diagnosis yang paling tepat adalah?',
    o: [
      'Abses kelenjar Bartholin (letaknya di introitus vagina posterolateral jam 4–5 atau 7–8!)',
      'Abses / Kista kelenjar Skene (kelenjar parauretra)',
      'Prolaps uteri',
      'Polip endometrium',
      'Kista Gartner dinding atas vagina',
    ],
    c: 1,
    e: 'Kelenjar Skene (homolog prostat pria) bermuara tepat di kanan-kiri meatus uretra eksternum; infeksinya memicu nyeri periuretra dan deviasi aliran kencing, ditangani insisi-drainase/marsupialisasi dan antibiotik spektrum IMS (gonore/klamidia).',
  },
  // 40
  {
    topic: 'Sirkumsisi Perempuan (P2GP / FGM) — Sikap Etik Medis',
    v: 'Seorang ibu membawa bayi perempuannya yang baru lahir ke praktik dokter umum dan meminta dilakukan tindakan pemotongan atau pelukaan sebagian klitoris/labia tanpa indikasi medis karena alasan tradisi. Berdasarkan konsensus medis global WHO, Kemenkes RI, dan kode etik kedokteran, sikap profesional dokter yang benar adalah?',
    o: [
      'Melakukan pemotongan klitoris parsial agar cepat selesai',
      'MENOLAK melakukan tindakan pemotongan/pelukaan genitalia perempuan (Female Genital Mutilation / P2GP) dalam bentuk apapun karena tidak ada manfaat medis sama sekali dan berisiko perdarahan, infeksi, nyeri kronis, dispareunia, serta komplikasi persalinan; berikan edukasi empatik kepada keluarga',
      'Melakukannya secara diam-diam dengan anestesi umum',
      'Merujuk ke dukun untuk dilakukan di rumah',
      'Menggantinya dengan pemasangan IUD pada bayi',
    ],
    c: 1,
    e: 'WHO dan Kemenkes RI secara tegas melarang praktik Pemotongan dan Pelukaan Genitalia Perempuan (P2GP/FGM) oleh tenaga kesehatan karena melanggar etik medis ("do no harm"), tanpa manfaat kesehatan, serta memicu komplikasi uroginekologi dan obstetri jangka panjang.',
  },
  // 41
  {
    topic: 'Genito-Pelvic Disorders: Vulvovaginitis Atrofik vs Lichen Planus Erosif',
    v: 'Perempuan 54 tahun mengeluh nyeri terbakar hebat di introitus vagina disertai keputihan purulen kekuningan dan perdarahan kontak yang tidak membaik dengan krim estrogen topikal saja selama 3 bulan. Pada pemeriksaan tampak erosi mukosa merah mengilap rapuh dengan tepi putih berpola renda ("Wickham striae") di labia minora dan vestibulum disertai adhesi penyempitan vagina (juga ditemukan lesi keputihan renda serupa di mukosa pipi mulut!). Diagnosis dermatosis inflamasi mukosa ini adalah?',
    o: [
      'Kandidiasis vulvovaginalis ringan',
      'Lichen Planus Erosif vulvovagina (berbeda dengan Lichen Sclerosus yang pucat perkamen dan umumnya tidak mengenai rongga mulut maupun vagina dalam! Terapi lini pertamanya kortikosteroid topikal poten / supositoria hidrokortison intravagina)',
      'Sifilis primer',
      'Kista Gartner',
      'Vaginosis bakterialis',
    ],
    c: 1,
    e: 'Lichen planus erosif dapat menyerang mukosa mulut (gingiva/bukal berpola renda Wickham) sekaligus mukosa vagina dan vestibulum, menimbulkan erosi merah sangat nyeri dan perlekatan vagina yang butuh kortikosteroid poten/supositoria hidrokortison.',
  },
  // 42
  {
    topic: 'Kista / Hematoma Vagina Pascasalin Tanpa Trauma Luar',
    v: 'Tiga jam pascapersalinan normal cepat dengan vakum, seorang ibu mengeluh nyeri tekan hebat di dubur disertai rasa ingin mengejan terus-menerus ("tenesmus/rectal pressure"), tampak gelisah, pucat, TD 90/60 mmHg, nadi 116 kali/menit. Namun kontraksi uterus teraba KERAS baik di bawah pusat dan darah yang keluar dari vagina hanya sedikit! Pemeriksaan dalam/rektal teraba massa besar tegang menonjol dari dinding lateral vagina hingga hampir menutup lumen. Diagnosis kegawatan ini adalah?',
    o: [
      'Atonia uteri berat',
      'Hematoma vagina / paravagina luas pascapersalinan (perdarahan tersembunyi di jaringan ikat paravagina yang memicu syok dan tekanan rektum hebat tanpa perdarahan keluar yang tampak!)',
      'Retensio plasenta',
      'Kista Nabothi',
      'Sistokel grade I',
    ],
    c: 1,
    e: 'Hematoma paravaginal/supralevator pascapersalinan dapat menampung > 1 liter darah di ruang retroperitoneal/paravagina tanpa tampak mengalir keluar dan uterus tetap berkontraksi keras; ciri khasnya nyeri perineum/tekanan rektum hebat dan tanda syok dini → resusitasi dan insisi evakuasi-ligasi segera.',
  },
  // 43
  {
    topic: 'Penilaian Risiko Jatuh dan Fraktur pada Lansia dengan Inkontinensia Urin',
    v: 'Seorang perempuan usia 74 tahun dengan prolaps ringan dan inkontinensia urin tipe urgensi (OAB) diresepkan dokter obat antimuskarinik generasi lama Oksibutinin dosis tinggi. Efek samping sistemik berbahaya yang sering dialami pasien geriatri bila diberi antimuskarinik non-selektif yang menembus sawar darah otak adalah?',
    o: [
      'Hipertiroidisme akut',
      'Efek antikolinergik sentral dan perifer: bingung/delirium, penglihatan kabur, pusing ortostatik (meningkatkan risiko jatuh dan patah tulang panggul saat berlari ke toilet malam hari!), retensi urin, serta konstipasi berat',
      'Keringat berlebihan dan diare profus',
      'Hipoglikemia berat',
      'Bradikardia fatal pada menit ke-5',
    ],
    c: 1,
    e: 'Oksibutinin oral mudah menembus sawar darah otak sehingga berisiko tinggi memicu gangguan kognitif/delirium dan jatuh pada lansia (Beers Criteria); alternatif lebih aman pada geriatri adalah agen lebih selektif (solifenasin/trospium) atau mirabegron (pantau tekanan darah).',
  },
  // 44
  {
    topic: 'Kelainan Saluran Reproduksi: Sindrom Rokitansky vs Septum Longitudinal Vagina',
    v: 'Perempuan 25 tahun mengeluh selalu mengalami kebocoran darah haid meskipun sudah memasang tampon dengan benar, dan saat pemeriksaan spekulum ditemukan DUA lubang vagina kanan-kiri terpisah oleh sekat membujur dari atas ke bawah serta DUA buah serviks di puncaknya (sering menyertai uterus didelfis). Selain koreksi septum vagina bila mengganggu koitus/persalinan, pemeriksaan organ lain yang WAJIB dilakukan karena asal embriologi yang berdekatan adalah?',
    o: [
      'Foto rontgen sinus paranasalis',
      'USG atau pencitraan Ginjal dan Saluran Kemih (KUB), karena hingga 30–40% anomali duktus Mulleri (terutama agenesis/duplikasi/OHVIRA syndrome) disertai kelainan kongenital saluran kemih seperti agenesis ginjal unilateral!',
      'Endoskopi lambung',
      'Audiometri nada murni',
      'Kadar tiroid rutin',
    ],
    c: 1,
    e: 'Perkembangan duktus Mulleri (paramesonefrikus) sangat bergantung pada induksi duktus Wolffii (mesonefrikus), sehingga pasien dengan anomali kongenital uterus/vagina wajib menjalani skrining USG ginjal untuk menyingkirkan agenesis atau ektopik ginjal (termasuk sindrom OHVIRA: Obstructed Hemivagina and Ipsilateral Renal Anomaly).',
  },
  // 45
  {
    topic: 'Sindrom OHVIRA (Herlyn-Werner-Wunderlich Syndrome)',
    v: 'Remaja perempuan 15 tahun sudah mengalami haid setiap bulan secara teratur sejak usia 13 tahun, NAMUN setiap kali haid juga muncul nyeri perut kanan bawah progresif sangat hebat sejak 6 bulan terakhir. Pemeriksaan menemukan uterus didelfis (dua korpus rahim), vagina sisi kanan buntu membengkak berisi darah (hematokolpos unilateral) sementara sisi kiri terbuka mengalirkan haid biasa, dan pada USG abdomen ginjal kanan TIDAK ADA (agenesis ginjal ipsilateral). Sindrom kongenital khas ini disebut?',
    o: [
      'Sindrom Kallmann',
      'Sindrom OHVIRA (Obstructed Hemivagina and Ipsilateral Renal Anomaly / Sindrom Herlyn-Werner-Wunderlich)',
      'Sindrom Meigs',
      'Sindrom Sheehan',
      'Sindrom Asherman',
    ],
    c: 1,
    e: 'Sindrom OHVIRA klasik memiliki trias uterus didelfis, hemivagina tersumbat (sehingga remaja tetap tampak haid normal dari satu sisi namun nyeri hebat akibat hematokolpos di sisi buntu!), dan agenesis ginjal ipsilateral; diterapi marsupialisasi/eksisi septum hemivagina yang tersumbat.',
  },
  // 46
  {
    topic: 'Kandidat Kontrasepsi dan Penanganan Dismenore + Inkontinensia pada Penderita Miastenia Gravis/Asma',
    v: 'Seorang perempuan penderita Asma bronkial persisten sedang datang dengan keluhan dismenore primer berat dan menoragia. Selain menilai kontraindikasi OAINS apabila pasien memiliki riwayat asma yang dicetuskan aspirin ("Samter triad / NERD"), pilihan terapi hormonal aman yang efektif meringankan dismenore sekaligus mengurangi darah haid adalah?',
    o: [
      'Aspirin 1.000 mg tiga kali sehari tanpa bertanya riwayat alergi obat',
      'Pil kontrasepsi kombinasi atau progestin/LNG-IUS (serta parasetamol aman bagi sebagian besar penderita asma sensitif OAINS)',
      'Metilergometrin setiap hari',
      'Ibuprofen dosis tinggi pada pasien alergi aspirin berat',
      'Prostaglandin E2 oral (justru memicu kontraksi uterus dan bronkospasme!)',
    ],
    c: 1,
    e: 'Sekitar 5–10% pasien asma mengalami bronkospasme berat akibat aspirin/OAINS (penghambat COX-1); alternatif pengontrol haid dan kram haid yang aman adalah kontrasepsi hormonal (pil kombinasi/progestin) dan parasetamol.',
  },
  // 47
  {
    topic: 'Perbedaan Kista Ovarium vs Hidrosalping Memanjang pada USG',
    v: 'Seorang perempuan dengan nyeri pelvik kronis dan infertilitas menjalani USG transvaginal yang memperlihatkan struktur kistik anekoik memanjang berbentuk seperti sosis atau huruf C berkelok-kelok ("beads-on-a-string / cogwheel sign") dengan sekat-sekat tak lengkap ("incomplete septations") di sebelah ovarium normal yang tampak terpisah. Diagnosis struktur tubular di adneksa ini adalah?',
    o: [
      'Kista folikuler ovarium biasa',
      'Hidrosalping (tuba fallopii melebar terisi cairan jernih akibat sumbatan ujung fimbria distal pasca-PID)',
      'Kehamilan intrauterin normal',
      'Mioma subserosa padat',
      'Divertikulum vesika',
    ],
    c: 1,
    e: 'Hidrosalping tampak pada USG sebagai struktur kistik memanjang tubular berkelok dengan septa inkomplit (lipatan dinding tuba yang menebal) dan "waist sign", terpisah dari jaringan ovarium yang sehat.',
  },
  // 48
  {
    topic: 'Inkontinensia Urin Sementara (DIAPPERS) yang Dapat Disembuhkan Tanpa Bedah',
    v: 'Seorang nenek 68 tahun yang sebelumnya selalu bisa menahan kencing tiba-tiba sejak 1 minggu terakhir menjadi sering ngompol di tempat tidur. Sebelum mendiagnosis inkontinensia urin menetap, dokter menyaring penyebab inkontinensia akut/reversibel (mnemonik DIAPPERS) yang mencakup semua hal berikut, KECUALI?',
    o: [
      'Delirium / kondisi bingung akut & Infeksi saluran kemih (ISK)',
      'Atrophic vaginitis/urethritis & Pharmaceuticals (seperti diuretik furosemid, penghambat alfa prazosin, antikolinergik, sedatif)',
      'Psychological (depresi berat) & Excess urine output (hiperglikemia DM tak terkontrol, gagal jantung)',
      'Restricted mobility (sulit berjalan cepat ke toilet) & Stool impaction (skibala/konstipasi berat menekan leher buli)',
      'Kista Nabothi kecil 3 mm pada serviks',
    ],
    c: 4,
    e: 'Mnemonik DIAPPERS merangkum seluruh penyebab inkontinensia urin transien/reversibel pada dewasa-lansia (Delirium, Infection, Atrophic urethritis/vaginitis, Pharmaceuticals, Psychological, Excess urine output, Restricted mobility, Stool impaction) yang wajib disingkirkan terlebih dahulu.',
  },
  // 49
  {
    topic: 'Penatalaksanaan Sindrom Shock Hipovolemik Akibat Kehamilan Ektopik vs Ruptur Kista pada Layanan Primer',
    v: 'Seorang perempuan usia subur dibawa ke Puskesmas dengan kesadaran menurun apatis, pucat konjungtiva, akral dingin basah, TD 75/45 mmHg, nadi 132 kali/menit lemah, perut bawah sangat tegang nyeri tekan serta nyeri goyang porsio hebat. Tes kehamilan urin cepat hasilnya POSITIF (KET). Tindakan paling krusial di layanan primer sebelum dan selama merujuk cito ke RS PONEK adalah?',
    o: [
      'Tunggu 3 jam di Puskesmas untuk melihat apakah tensi naik sendiri dengan teh manis',
      'Pasang segera dua jalur akses vena berdiameter besar (16G/18G), guyur resusitasi cairan kristaloid hangat cepat (RL/NaCl 0,9%), beri oksigen, pertahankan suhu hangat, hubungi RS rujukan PONEK untuk persiapan laparotomi dan transfusi darah cito, lalu segera rujuk sambil memantau tanda vital!',
      'Lakukan kuretase di Puskesmas sekarang juga (justru tidak menghentikan perdarahan tuba dan membuang waktu fatal!)',
      'Berikan suntikan metotreksat dan pulangkan pasien ke rumah',
      'Lakukan pemeriksaan HSG dulu',
    ],
    c: 1,
    e: 'Kehamilan Ektopik Terganggu dengan syok hemoragik adalah kegawatan bedah mutlak (kontraindikasi metotreksat); layanan primer wajib melakukan resusitasi ABC cepat (2 IV line besar, cairan kristaloid cepat, oksigen, darah rujukan siaga) dan merujuk emergensi ke fasilitas bedah segera.',
  },
  // 50
  {
    topic: 'Etika & Komunikasi Medis: Kerahasiaan Rekam Medis Pasien Ginekologi Dewasa',
    v: 'Seorang perempuan dewasa usia 24 tahun yang sudah bekerja datang berobat ke dokter karena infeksi menular seksual (IMS) dan meminta agar diagnosisnya tidak diberitahukan kepada kedua orang tuanya yang menunggu di luar ruangan. Sikap etis dokter sesuai kaidah kerahasiaan medis (konfidensialitas) dan otonomi pasien dewasa kompeten adalah?',
    o: [
      'Langsung memanggil orang tuanya masuk lalu membacakan diagnosis IMS tanpa izin pasien',
      'Menjaga penuh kerahasiaan medis pasien terhadap orang tua atau pihak ketiga tanpa persetujuan pasien dewasa tersebut, memberikan terapi tuntas, serta menyarankan secara persuasif dan sukarela agar pasangan seksualnya segera ikut berobat agar tidak terjadi penularan ulang',
      'Menolak mengobati pasien kecuali orang tuanya ikut menandatangani izin',
      'Mengunggah kasus pasien beserta fotonya di media sosial klinik sebagai edukasi',
      'Meminta petugas pendaftaran mengumumkan diagnosisnya melalui pengeras suara',
    ],
    c: 1,
    e: 'Pasien dewasa yang cakap secara hukum berhak penuh atas otonomi dan kerahasiaan informasi kesehatannya (termasuk status IMS/kontrasepsi/kehamilan); dokter wajib menjaga rahasia medis sambil memberi konseling pencegahan dan notifikasi pasangan secara aman dan etis.',
  },
];

export const OBSGYN2_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn2-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
