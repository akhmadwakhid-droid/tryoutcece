import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const THT_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Telinga Luar',
    v: 'Laki-laki 26 tahun perenang datang dengan keluhan nyeri telinga kanan hebat sejak 2 hari lalu, bertambah nyeri saat daun telinga ditarik atau tragus ditekan (nyeri tekan tragus +). Liang telinga tampak edema difus, hiperemis, dan terdapat sekret seropurulen sehingga membran timpani sulit dinilai. Apa diagnosis dan terapi lokal terbaik?',
    o: [
      'Mastoiditis; mastoidektomi',
      'Otitis media akut; amoksisilin oral',
      'Otomikosis; ketokonazol oral',
      'Otitis eksterna difusa; tetes telinga',
      'Furunkel; insisi',
    ],
    c: 3,
    e: 'Nyeri tekan tragus/tarik aurikula dan edema difus liang telinga pasca berenang khas Otitis Eksterna Difusa (Pseudomonas); terapi utamanya pembersihan liang telinga dan tetes telinga antibiotik-steroid.',
  },
  // 2
  {
    topic: 'Telinga Luar',
    v: 'Perempuan 32 tahun mengeluh telinga kiri terasa sangat gatal sejak 1 minggu lalu disertai rasa penuh. Otoskopi menunjukkan liang telinga berisi debris putih keabuan dengan titik-titik hitam menyerupai kertas koran basah / kapas berfilamen. Apa diagnosis dan terapi utamanya?',
    o: [
      'Otomikosis; aural toilet + antijamur',
      'Otitis eksterna bakterialis; ofloksasin',
      'Serumen prop keras; obat karbogliserin',
      'Kolesteatoma akuisita; bedah mastoidektomi',
      'Otitis media akut; antibiotik amoksisilin',
    ],
    c: 0,
    e: 'Pruritus dominan dengan hifa berfilamen/spora hitam ("wet newspaper") khas Otomikosis akibat Aspergillus niger; wajib pembersihan menyeluruh (ear toilet) dan antijamur topikal.',
  },
  // 3
  {
    topic: 'Telinga Luar',
    v: 'Laki-laki 28 tahun mengeluh nyeri tajam terlokalisir di telinga kanan saat mengunyah makanan. Otoskopi menunjukkan benjolan kemerahan sebesar kacang hijau dengan puncak pustul di sepertiga luar liang telinga bagian kartilaginosa, sementara dua pertiga dalam liang dan membran timpani normal. Apa diagnosisnya?',
    o: [
      'Otomikosis',
      'Otitis eksterna difusa',
      'Herpes zoster otikus',
      'Polip liang telinga',
      'OE sirkumskripta',
    ],
    c: 4,
    e: 'Infeksi folikel rambut oleh S. aureus pada 1/3 luar liang telinga (berambut) membentuk furunkel adalah Otitis Eksterna Sirkumskripta.',
  },
  // 4
  {
    topic: 'Telinga Luar',
    v: 'Laki-laki 64 tahun penderita DM tidak terkontrol datang dengan nyeri telinga kanan hebat yang memburuk malam hari, keluar cairan berbau, dan kini wajah sisi kanan mencong (parese N. VII). Otoskopi menunjukkan jaringan granulasi di dasar liang telinga pada perbatasan tulang-kartilago. Apa diagnosis dan bakteri terseringnya?',
    o: [
      'Otomikosis; Candida',
      'Kolesteatoma; Streptococcus',
      'Otitis eksterna sirkumskripta; S. aureus',
      'OE Maligna; Pseudomonas',
      'OMA; H. influenzae',
    ],
    c: 3,
    e: 'Lansia DM dengan otalgia hebat, jaringan granulasi di MAE, dan kelumpuhan saraf kranial (N. VII) merupakan Otitis Eksterna Maligna akibat invasi Pseudomonas aeruginosa ke dasar tengkorak.',
  },
  // 5
  {
    topic: 'Telinga Luar',
    v: 'Laki-laki 22 tahun pegulat mengalami benturan pada daun telinga kiri, kini daun telinga tampak membengkak lunak berfluktuasi di permukaan anterior tanpa kemerahan/demam. Tindakan segera apakah yang harus dilakukan untuk mencegah deformitas "cauliflower ear"?',
    o: [
      'Observasi konservatif selama 2 minggu',
      'Oleskan salep antijamur secara topikal',
      'Berikan obat antihistamin oral harian',
      'Berikan kompres hangat saja di rumah',
      'Aspirasi/insisi hematom aurikula + balut',
    ],
    c: 4,
    e: 'Othematoma harus segera dievakuasi dan dipasang balut tekan agar perikondrium menempel kembali ke kartilago dan mencegah nekrosis/fibrosis menjadi cauliflower ear.',
  },
  // 6
  {
    topic: 'Telinga Tengah',
    v: 'Anak laki-laki 4 tahun demam dan menarik-narik telinga kanannya setelah mengalami batuk pilek 3 hari. Otoskopi menunjukkan membran timpani kanan menonjol keluar (bulging), sangat hiperemis, dan refleks cahaya menghilang. Berada di stadium berapakah Otitis Media Akut (OMA) ini dan terapi utamanya?',
    o: [
      'Supurasi; Amoksisilin + miringotomi',
      'Stadium resolusi; tidak perlu obat',
      'Stadium oklusi tuba; dekongestan saja',
      'Stadium hiperemis; tetes H2O2',
      'Stadium perforasi; miringotomi',
    ],
    c: 0,
    e: 'Membran timpani menonjol (bulging) dan hiperemis disertai demam tinggi dan otalgia hebat menandakan OMA stadium supurasi (bila tidak segera diterapi/miringotomi dapat pecah menjadi perforasi).',
  },
  // 7
  {
    topic: 'Telinga Tengah',
    v: 'Anak perempuan 5 tahun sebelumnya mengalami nyeri telinga hebat dan demam tinggi, namun sejak pagi tadi keluar cairan kuning kental dari telinga kanan dan demam serta nyerinya langsung berkurang. Otoskopi menunjukkan perforasi kecil di membran timpani dengan sekret berdenyut. Stadium OMA dan cairan cuci telinga yang tepat adalah?',
    o: [
      'OMSK maligna; mastoidektomi',
      'Stadium resolusi; tampon kering',
      'Perforasi; cuci H2O2 3% + antibiotik',
      'Stadium oklusi; steroid oral',
      'Stadium supurasi; ofloksasin saja',
    ],
    c: 2,
    e: 'Keluarnya sekret setelah nyeri mereda dengan perforasi kecil berdenyut adalah OMA stadium perforasi; terapi meliputi ear toilet H2O2 3% dan antibiotik.',
  },
  // 8
  {
    topic: 'Telinga Tengah',
    v: 'Anak 6 tahun sering mengalami hidung tersumbat dan mendengkur, mengeluh pendengaran kedua telinga menurun tanpa demam dan tanpa nyeri telinga. Otoskopi menunjukkan membran timpani utuh, tampak suram/retraksi dengan gambaran gelembung udara atau garis cairan (air-fluid level) di belakang membran timpani. Timpanogram tipe B (mendatar). Apa diagnosisnya?',
    o: [
      'OMSK benigna',
      'Otitis media akut',
      'Otitis Media Efusi',
      'Otosklerosis',
      'Presbikusis',
    ],
    c: 2,
    e: 'Cairan steril di telinga tengah di balik membran timpani utuh tanpa tanda infeksi akut disertai timpanogram tipe B khas Otitis Media Efusi (sering terkait hipertrofi adenoid pada anak).',
  },
  // 9
  {
    topic: 'Telinga Tengah',
    v: 'Laki-laki 28 tahun mengeluh keluar cairan berbau sangat busuk dari telinga kiri hilang-timbul selama 4 tahun disertai penurunan pendengaran. Otoskopi menunjukkan perforasi membran timpani tipe atik/marginal dengan tampak massa putih mengkilat seperti mutiara (kolesteatoma). Jenis OMSK dan tata laksana definitifnya?',
    o: [
      'OMSK maligna; Mastoidektomi + timpanoplasti',
      'Otomikosis; klotrimazol',
      'OMA berulang; amoksisilin',
      'OMSK tipe aman (benigna); cuci telinga saja',
      'Serumen obsturan; irigasi',
    ],
    c: 0,
    e: 'Perforasi atik/marginal disertai sekret berbau busuk dan kolesteatoma (destruktif terhadap tulang) merupakan OMSK tipe bahaya (maligna) yang hanya dapat ditangani tuntas dengan pembedahan (mastoidektomi).',
  },
  // 10
  {
    topic: 'Telinga Tengah',
    v: 'Anak laki-laki 8 tahun dengan riwayat keluar cairan telinga kronis datang dengan demam tinggi, nyeri hebat di belakang telinga kanan, tampak benjolan kemerahan di belakang telinga yang mendorong daun telinga ke depan dan bawah, serta nyeri tekan mastoid. Apa diagnosis komplikasi ini?',
    o: [
      'Mastoiditis koalesen',
      'Parotitis akut',
      'Othematoma',
      'Otitis eksterna',
      'Limfadenitis servikalis',
    ],
    c: 0,
    e: 'Pembengkakan, nyeri tekan, dan eritema retroaurikular yang mendorong pinna ke anteroinferior merupakan komplikasi klasik OMSK/OMA berupa Mastoiditis Akut.',
  },
  // 11
  {
    topic: 'Pendengaran & Audiologi',
    v: 'Laki-laki 30 tahun mengeluh telinga kanan terasa tersumbat sejak 2 hari setelah kemasukan air saat mandi. Pada pemeriksaan garpu tala 512 Hz telinga kanan: tes Rinne negatif (BC > AC), tes Weber lateralisasi ke telinga kanan (yang sakit), dan tes Schwabach memanjang. Jenis gangguan pendengaran apakah ini dan penyebab tersering di layanan primer?',
    o: [
      'Normal; tidak ada kelainan',
      'Tuli konduktif kanan; serumen prop',
      'Tuli sensorineural kanan; presbikusis',
      'Tuli campuran; meniere',
      'Tuli sensorineural kiri; neuroma akustik',
    ],
    c: 1,
    e: 'Rinne negatif, Weber lateralisasi ke telinga sakit, dan Schwabach memanjang menandakan Tuli Konduktif telinga kanan (paling sering akibat serumen prop yang mengembang setelah kemasukan air).',
  },
  // 12
  {
    topic: 'Pendengaran & Audiologi',
    v: 'Laki-laki 68 tahun mengeluh pendengaran kedua telinga menurun perlahan sejak 3 tahun terakhir dan sulit memahami percakapan terutama di tempat yang ramai (cocktail party deafness). Otoskopi normal. Rinne positif bilateral, Weber tidak ada lateralisasi, Schwabach memendek. Audiometri menunjukkan tuli sensorineural simetris nada tinggi (down-sloping). Apa diagnosisnya?',
    o: [
      'Presbikusis',
      'Otosklerosis',
      'Penyakit Meniere',
      'OMSK',
      'Noise-induced hearing loss',
    ],
    c: 0,
    e: 'Penurunan pendengaran sensorineural simetris progresif pada frekuensi tinggi akibat degenerasi koklea terkait usia lanjut dengan cocktail party deafness khas Presbikusis.',
  },
  // 13
  {
    topic: 'Pendengaran & Audiologi',
    v: 'Laki-laki 42 tahun pekerja pabrik mesin tekstil selama 15 tahun tanpa alat pelindung telinga mengeluh telinga berdenging dan pendengaran berkurang. Audiometri nada murni menunjukkan penurunan ambang dengar sensorineural simetris berbentuk takik tajam pada frekuensi 4.000 Hz ("4 kHz notch"). Apa diagnosisnya?',
    o: [
      'Ototoksisitas gentamisin',
      'Otosklerosis',
      'Presbikusis',
      'Sudden deafness',
      'Tuli akibat bising',
    ],
    c: 4,
    e: 'Paparan bising kronis merusak sel rambut luar koklea di area frekuensi 4.000 Hz sehingga membentuk gambaran khas "notch 4 kHz" pada audiogram.',
  },
  // 14
  {
    topic: 'Pendengaran & Audiologi',
    v: 'Perempuan 32 tahun mengeluh pendengaran menurun progresif bilateral sejak hamil anak pertama dan semakin memburuk pada kehamilan kedua, namun ia justru merasa lebih mudah mendengar percakapan di ruangan yang agak bising (Paracusis Willisii). Otoskopi tampak membran timpani utuh dengan kemerahan di promontorium (Schwartze sign) dan takik Carhart pada frekuensi 2.000 Hz. Apa diagnosisnya?',
    o: [
      'Otosklerosis',
      'Penyakit Meniere',
      'NIHL',
      'Presbikusis',
      'OMSK',
    ],
    c: 0,
    e: 'Tuli konduktif progresif pada wanita muda yang memburuk saat hamil dengan membran timpani utuh, Paracusis Willisii, Schwartze sign, dan Carhart notch di 2 kHz khas Otosklerosis.',
  },
  // 15
  {
    topic: 'Pendengaran & Audiologi',
    v: 'Laki-laki 45 tahun tiba-tiba kehilangan pendengaran telinga kiri saat bangun tidur pagi ini (< 24 jam) disertai telinga berdenging tanpa riwayat trauma atau bising. Tes Rinne (+), Weber lateralisasi ke kanan, audiometri menunjukkan tuli sensorineural kiri > 30 dB pada ≥ 3 frekuensi berurutan. Terapi darurat lini pertama untuk Sudden Sensorineural Hearing Loss (SSNHL) ini adalah?',
    o: [
      'Irigasi telinga dengan air hangat',
      'Tetes telinga antibiotik kuinolon',
      'Kortikosteroid sistemik dosis tinggi',
      'Pemberian antihistamin oral saja',
      'Observasi dan tunggu selama 3 bulan',
    ],
    c: 2,
    e: 'Tuli mendadak (SSNHL) adalah kegawatan otologi; terapi lini pertama paling efektif adalah kortikosteroid sistemik (atau intratimpanik) yang dimulai sedini mungkin.',
  },
  // 16
  {
    topic: 'Tenggorok & Tonsil',
    v: 'Anak laki-laki 9 tahun datang dengan demam, nyeri menelan hebat, dan napas berbau. Pemeriksaan tenggorok tampak kedua tonsil membesar (T3–T3), hiperemis, permukaan berbenjol-benjol dengan kripta melebar berisi detritus. Terdapat pembesaran KGB servikal anterior nyeri tekan. Menurut kriteria Centor modifikasi, langkah konfirmasi bakteri GAS dan antibiotik pilihan pertamanya adalah?',
    o: [
      'Swab tenggorok / RADT; Amoksisilin atau Penisilin V',
      'Foto leher; siprofloksasin',
      'Endoskopi; omeprazol',
      'Biopsi tonsil; metronidazol',
      'Tidak pernah butuh antibiotik',
    ],
    c: 1,
    e: 'Tonsilofaringitis akut dengan skor Centor ≥ 3–4 (demam, eksudat/detritus, limfadenopati servikal anterior nyeri, tanpa batuk) mengarah pada Streptococcus pyogenes (GAS); antibiotik lini pertama adalah golongan penisilin (Amoksisilin/Penisilin V).',
  },
  // 17
  {
    topic: 'Tenggorok & Infeksi Khusus',
    v: 'Anak perempuan 6 tahun tidak pernah diimunisasi datang dengan demam tidak terlalu tinggi, nyeri tenggorok, pembengkakan leher sangat besar ("bull neck"), dan pada pemeriksaan tenggorok tampak selaput putih keabuan tebal menutupi tonsil dan faring yang SANGAT SULIT diangkat serta mudah berdarah bila dikerok. Terapi spesifik paling penting segera diberikan adalah?',
    o: [
      'Pemberian antivirus asiklovir intravena',
      'ADS + Eritromisin/Penisilin + isolasi',
      'Pemberian kortikosteroid sistemik tunggal',
      'Amoksisilin sirup dosis rawat jalan saja',
      'Tindakan tonsilektomi cito di ruang OK',
    ],
    c: 1,
    e: 'Pseudomembran putih keabuan melekat erat mudah berdarah disertai bull neck pada anak tidak tervaksinasi khas Difteri (Corynebacterium diphtheriae). Wajib segera beri ADS (antitoksin) untuk menetralisir toksin + antibiotik.',
  },
  // 18
  {
    topic: 'Tenggorok & Kegawatan',
    v: 'Laki-laki 26 tahun mengeluh nyeri tenggorok sisi kanan semakin hebat selama 5 hari disertai suara bergumam seperti menelan kentang panas ("hot potato voice"), sulit membuka mulut (trismus 2 jari), air liur menetes, dan pada pemeriksaan tampak pembengkakan di atas tonsil kanan yang mendorong uvula ke arah kiri. Apa diagnosis dan tindakan daruratnya?',
    o: [
      'Angina Ludwig; ekstraksi gigi',
      'Abses retrofaring; trakeostomi saja',
      'Difteri; ADS',
      'Quinsy; insisi drainase + IV',
      'Tonsilitis kronis; kumur antiseptik',
    ],
    c: 3,
    e: 'Trismus, hot potato voice, pembengkakan peritonsil unilateral, dan deviasi uvula ke sisi kontralateral adalah Abses Peritonsiler (Quinsy); diterapi dengan aspirasi/insisi drainase + antibiotik.',
  },
  // 19
  {
    topic: 'Tenggorok & Kegawatan',
    v: 'Laki-laki 42 tahun dengan riwayat karies berat gigi geraham bawah kanan datang dengan demam, nyeri menelan, lidah terdorong ke atas-belakang, dan pembengkakan keras seperti papan di bawah dagu serta leher bagian atas bilateral (regio submandibula, submental, sublingual) yang mengancam sumbatan jalan napas. Apa diagnosisnya?',
    o: [
      'Abses peritonsiler',
      'Struma tiroid toksik',
      'Parotitis supuratif',
      'Kista brankialis',
      'Angina Ludwig',
    ],
    c: 4,
    e: 'Selulitis progresif cepat ruang submandibula, sublingual, dan submental bilateral (sering bersumber dari infeksi odontogenik molar bawah) dengan indurasi keras dan elevasi lidah adalah Angina Ludwig; prioritas utama amankan jalan napas!',
  },
  // 20
  {
    topic: 'Tenggorok & Kegawatan Anak',
    v: 'Anak laki-laki 3 tahun dibawa malam hari dengan suara batuk menggonggong (barking cough), suara serak, dan stridor inspirasi saat tenang setelah mengalami pilek 2 hari sebelumnya. Foto leher AP menunjukkan penyempitan subglotis berbentuk menara gereja ("steeple sign"). Apa diagnosis dan terapi utamanya?',
    o: [
      'Asma bronkial akut; nebulisasi salbutamol',
      'Benda asing bronkus; bronkoskopi kaku',
      'Difteri faringotonsiler; injeksi ADS IV',
      'Epiglotitis akut; intubasi + seftriakson IV',
      'Croup; Deksametason ± nebulisasi Epinefrin',
    ],
    c: 4,
    e: 'Batuk menggonggong, serak, stridor inspirasi, dan steeple sign khas Croup (virus Parainfluenza); terapi utamanya kortikosteroid (deksametason) dan epinefrin inhalasi untuk croup sedang-berat.',
  },
  // 21
  {
    topic: 'Tenggorok & Kegawatan Anak',
    v: 'Anak 4 tahun tanpa imunisasi Hib mendadak demam sangat tinggi 39,8°C, tampak sangat toksik, nyeri tenggorok hebat, tidak bisa menelan sehingga air liur terus menetes (drooling), dan duduk condong ke depan dengan dagu terangkat ("tripod position"). Foto leher lateral menunjukkan pembengkakan epiglotis ("thumbprint sign"). Tindakan yang DILARANG dilakukan sebelum jalan napas aman adalah?',
    o: [
      'Antibiotik IV ceftriaxone usai napas aman',
      'Memeriksa tenggorok paksa pakai spatel',
      'Memanggil tim anestesi/THT untuk intubasi',
      'Menyiapkan krikotirotomi/trakeostomi darurat',
      'Memberikan oksigen tanpa membuat menangis',
    ],
    c: 1,
    e: 'Pada Epiglotitis Akut (thumbprint sign, drooling, tripod position), manipulasi faring dengan spatel lidah atau membaringkan anak dapat memicu laringospasme dan sumbatan jalan napas total yang fatal.',
  },
  // 22
  {
    topic: 'Hidung & Sinus',
    v: 'Perempuan 22 tahun mengeluh bersin-bersin > 5 kali berturut-turut setiap pagi saat membersihkan kamar berdebu, hidung meler encer, hidung gatal, dan mata berair hampir setiap hari (5 hari/minggu) selama 2 bulan hingga mengganggu tidur dan kuliahnya. Rinoskopi anterior menunjukkan konka edema pucat kebiruan (livid). Klasifikasi ARIA rinitis alerginya adalah?',
    o: [
      'Intermiten ringan',
      'Persisten ringan',
      'Persisten sedang-berat',
      'Intermiten sedang-berat',
      'Rinitis vasomotor',
    ],
    c: 2,
    e: 'Gejala > 4 hari/minggu DAN > 4 minggu = Persisten; disertai gangguan tidur/aktivitas harian/sekolah = Sedang-Berat. Terapi pilihannya Kortikosteroid Intranasal (+ antihistamin oral generasi ke-2).',
  },
  // 23
  {
    topic: 'Hidung & Sinus',
    v: 'Laki-laki 35 tahun mengeluh hidung tersumbat bergantian antara sisi kanan dan kiri sesuai posisi tidur atau perubahan suhu ruangan dingin dan bau menyengat tanpa rasa gatal di hidung/mata. Tes cukit kulit alergi (skin prick test) negatif, eosinofil normal. Apa diagnosisnya?',
    o: [
      'Rinitis medikamentosa',
      'Rinitis vasomotor',
      'Rinitis alergi persisten',
      'Sinusitis kronis',
      'Polip nasi',
    ],
    c: 1,
    e: 'Obstruksi hidung bergantian yang dipicu perubahan suhu/kelembapan/bau non-spesifik dengan hasil tes alergi negatif akibat ketidakseimbangan saraf otonom hidung adalah Rinitis Vasomotor.',
  },
  // 24
  {
    topic: 'Hidung & Sinus',
    v: 'Laki-laki 29 tahun sudah 3 bulan memakai semprot hidung oksimetazolin hampir setiap hari untuk hidung tersumbat. Kini hidungnya justru semakin mampet parah bila tidak menyemprot obat tersebut (rebound congestion) dan konka tampak merah gelap membengkak tidak mengecil dengan dekongestan topikal. Apa diagnosisnya?',
    o: [
      'Polip koanal',
      'Deviasi septum',
      'Rinitis alergi',
      'Rinitis atrofi (ozena)',
      'Rinitis medikamentosa',
    ],
    c: 4,
    e: 'Pemakaian dekongestan topikal vasokonstriktor > 5–7 hari memicu rebound vasodilation dan Rinitis Medikamentosa; terapinya hentikan oksimetazolin dan berikan steroid intranasal.',
  },
  // 25
  {
    topic: 'Hidung & Sinus',
    v: 'Perempuan 28 tahun mengeluh hidung berbau busuk sekali (yang tercium oleh orang sekitar namun pasien sendiri tidak menciumnya/anosmia). Rinoskopi anterior tampak rongga hidung sangat lapang, konka atrofi, dan banyak krusta kehijauan tebal berbau. Apa diagnosisnya?',
    o: [
      'Rinitis alergi',
      'Rinitis vasomotor',
      'Benda asing hidung',
      'Polip nasi',
      'Ozena (rinitis atrofi)',
    ],
    c: 4,
    e: 'Rongga hidung lapang akibat atrofi mukosa/konka disertai krusta hijau berbau busuk (foetor ex nasi) dan anosmia khas Rinitis Atrofi (Ozena, terkait Klebsiella ozaenae).',
  },
  // 26
  {
    topic: 'Hidung & Sinus',
    v: 'Perempuan 31 tahun mengeluh nyeri dan rasa tertekan di pipi kanan, hidung tersumbat, dan ingus kental kuning kehijauan sejak 12 hari setelah pilek berat, disertai demam 38°C dan nyeri mengetuk di area pipi. Post-nasal drip (+) di faring. Sinus manakah yang paling mungkin meradang dan posisi foto polos yang tepat?',
    o: [
      'Mastoiditis; posisi Towne',
      'Sinus frontalis; posisi Schuller',
      'Sinus maksilaris kanan; posisi Waters',
      'Sinus etmoidalis; posisi Stenvers',
      'Sinus sfenoidalis; posisi Caldwell',
    ],
    c: 2,
    e: 'Nyeri pipi/gigi atas adalah sinusitis maksilaris (sinus paling sering terkena pada dewasa); foto polos terbaik untuk melihat sinus maksilaris adalah proyeksi Waters (occipitomental).',
  },
  // 27
  {
    topic: 'Hidung & Sinus',
    v: 'Laki-laki 40 tahun mengeluh hidung tersumbat progresif bilateral dan penciuman hilang selama 1 tahun. Rinoskopi anterior menemukan massa bertangkai berwarna pucat keabuan, licin, mengkilat, tidak nyeri saat disentuh, dan tidak mudah berdarah di meatus medius. Apa diagnosis dan terapi medikamentosa awalnya?',
    o: [
      'Polip nasi; steroid nasal',
      'Karsinoma sinonasal; kemoterapi',
      'Papiloma inverted; radioterapi',
      'Angiofibroma nasofaring; biopsi di poli',
      'Hipertrofi konka; kauter',
    ],
    c: 0,
    e: 'Massa lunak bertangkai putih keabuan mengkilat yang tidak nyeri dan tidak mudah berdarah di meatus medius khas Polip Nasi.',
  },
  // 28
  {
    topic: 'Kegawatan Hidung',
    v: 'Anak laki-laki 8 tahun datang dengan perdarahan dari lubang hidung kiri sejak 20 menit lalu saat cuaca panas. Darah menetes dari hidung depan dan berhenti setelah cuping hidung dipencet. Sumber perdarahan tersering pada epistaksis anterior berasal dari?',
    o: [
      'Cabang arteri karotis interna',
      'Arteri sfenopalatina posterior',
      'Pleksus Kiesselbach septum',
      'Pleksus vena jugularis interna',
      'Arteri etmoidalis posterior',
    ],
    c: 2,
    e: 'Epistaksis anterior (>90% kasus, sering pada anak/remaja) berasal dari Pleksus Kiesselbach di septum anterior; pertolongan pertama tekan cuping hidung (metode Trotter) 10–15 menit dengan kepala sedikit menunduk ke depan.',
  },
  // 29
  {
    topic: 'Kegawatan Hidung',
    v: 'Laki-laki 65 tahun penderita hipertensi berat (TD 190/110 mmHg) datang dengan perdarahan masif dari kedua hidung dan terus mengalir ke tenggorokan sehingga pasien terus meludahkan darah meski hidung depan sudah ditekan dan dipasang tampon anterior. Sumber perdarahan dan tindakan selanjutnya adalah?',
    o: [
      'Fraktur os nasal; gips',
      'Pleksus Kiesselbach; kauterisasi AgNO3 saja',
      'Epistaksis posterior; tampon & kontrol TD',
      'Polip; steroid',
      'Rinitis alergi; antihistamin',
    ],
    c: 2,
    e: 'Epistaksis pada lansia hipertensi yang mengalir ke orofaring dan gagal dengan tampon anterior berasal dari arteri sfenopalatina/etmoidalis posterior; memerlukan tampon posterior (Bellocq).',
  },
  // 30
  {
    topic: 'Trauma Hidung',
    v: 'Laki-laki 24 tahun pasca terpukul wajahnya saat bertanding tinju mengeluh hidung tersumbat total kedua sisi dan nyeri hebat di batang hidung. Rinoskopi anterior tampak pembengkakan kemerahan lunak simetris yang berfluktuasi di kedua sisi septum nasi. Apa diagnosis dan risiko bila terlambat ditangani?',
    o: [
      'Polip nasi bilateral; kortikosteroid nasal',
      'Sinusitis maksilaris akut; antibiotik oral',
      'Deviasi septum nasi; terapi rinitis alergi',
      'Hematom septum; insisi & tampon bilateral',
      'Furunkel vestibuli nasi; salep antibiotik',
    ],
    c: 3,
    e: 'Pembengkakan septum bilateral lunak berfluktuasi pasca trauma hidung adalah Hematom Septum Nasi; harus segera diinsisi/aspirasi karena memutus suplai darah kartilago septum dan menyebabkan nekrosis (saddle nose deformity).',
  },
  // 31
  {
    topic: 'Benda Asing THT',
    v: 'Anak perempuan 3 tahun dibawa ibunya karena sejak 5 hari terakhir keluar ingus kental berbau sangat busuk HANYA dari lubang hidung kanan saja, kadang bercampur darah. Apa diagnosis paling mungkin dan cara pengeluarannya?',
    o: [
      'Polip nasi unilateral; kortikosteroid oral',
      'Sinusitis bakterial bilateral; antibiotik',
      'Atresia koana unilateral; observasi rutin',
      'Korpus alienum nasi; ekstraksi hook/forsep',
      'Rinitis alergi persisten; semprot steroid',
    ],
    c: 3,
    e: 'Rinorea purulen unilateral berbau busuk pada balita sangat patognomonik untuk benda asing hidung; benda bulat (manik/baterai) diekstraksi dengan pengait tumpul (hook) dari belakang benda agar tidak terdorong ke nasofaring.',
  },
  // 32
  {
    topic: 'Benda Asing THT',
    v: 'Laki-laki 27 tahun datang tengah malam dengan telinga kanan terasa sangat sakit dan terdengar suara gemuruh keras karena kemasukan kecoa kecil yang masih hidup dan bergerak di liang telinga. Langkah PERTAMA sebelum ekstraksi adalah?',
    o: [
      'Semprot dengan air bertekanan saat masih hidup',
      'Matikan serangga dengan minyak lalu ekstraksi',
      'Berikan antibiotik oral lalu tunggu esok pagi',
      'Langsung tarik paksa serangga hidup pakai pinset',
      'Lakukan tindakan miringotomi membran timpani',
    ],
    c: 1,
    e: 'Serangga hidup di liang telinga harus dimatikan dulu dengan minyak/gliserin/lidokain untuk mencegah serangga mencakar membran timpani sebelum diekstraksi.',
  },
  // 33
  {
    topic: 'Onkologi THT',
    v: 'Remaja laki-laki 15 tahun mengeluh hidung kiri sering tersumbat dan mengalami mimisan hebat berulang tanpa trauma sejak 6 bulan terakhir. Rinoskopi posterior tampak massa kemerahan kebiruan hipervaskular bertangkai di nasofaring. Tindakan diagnostik manakah yang DIKONTRAINDIKASIKAN dilakukan di poliklinik?',
    o: [
      'Konsultasi persiapan operasi ke dokter Sp.THT',
      'Biopsi insisional langsung di poliklinik',
      'Pemeriksaan laboratorium darah perifer lengkap',
      'Pemeriksaan tajam penglihatan visus dan lapang',
      'CT scan / MRI dengan kontras dan angiografi',
    ],
    c: 1,
    e: 'Remaja laki-laki dengan obstruksi nasi progresif, epistaksis masif berulang, dan massa hipervaskular nasofaring khas Angiofibroma Nasofaring Juvenilis (JNA); biopsi dilarang sebelum persiapan operasi/embolisasi karena memicu perdarahan tak terkendali.',
  },
  // 34
  {
    topic: 'Onkologi THT',
    v: 'Laki-laki 48 tahun gemar makan ikan asin mengeluh telinga kiri terasa penuh (OME unilateral), hidung tersumbat berdarah, penglihatan ganda (parese N. VI), dan muncul benjolan keras tidak nyeri di leher atas sisi kiri sejak 3 bulan lalu. Pemeriksaan endoskopi menemukan massa di fosa Rosenmuller. Diagnosis yang paling tepat adalah?',
    o: [
      'Karsinoma Nasofaring (KNF)',
      'Polip antrokoanal',
      'Angiofibroma nasofaring',
      'Limfoma Hodgkin',
      'Tuberkulosis kelenjar',
    ],
    c: 0,
    e: 'Massa di fosa Rosenmuller (terkait EBV dan nitrosamin ikan asin) dengan trias gejala telinga (OME unilateral), hidung (epistaksis/obstruksi), saraf kranial (diplopia/N.VI), dan metastasis KGB leher khas Karsinoma Nasofaring.',
  },
  // 35
  {
    topic: 'Laring & Suara',
    v: 'Perempuan 32 tahun seorang guru SD mengeluh suara serak kronis sejak 4 bulan terakhir tanpa nyeri menelan maupun sesak napas. Laringoskopi indirek tampak tonjolan kecil simetris bilateral berwarna putih pucat di perbatasan sepertiga anterior dan tengah kedua pita suara. Apa diagnosis dan tata laksana utamanya?',
    o: [
      'Polip pita suara unilateral; steroid',
      'Papiloma laring; kemoterapi',
      'Laringitis TB; OAT',
      'Nodul pita; terapi wicara',
      'Karsinoma laring; laringektomi',
    ],
    c: 3,
    e: 'Lesi bilateral simetris di pertemuan 1/3 anterior dan 2/3 posterior pita suara pada pengguna suara profesional adalah Nodul Pita Suara; terapi utama non-bedah adalah istirahat suara dan terapi wicara.',
  },
  // 36
  {
    topic: 'Laring & Anak',
    v: 'Bayi usia 2 bulan dibawa karena sejak lahir napasnya berbunyi ngorok/stridor inspirasi setiap kali bernapas, yang bertambah keras saat bayi menangis atau telentang dan berkurang saat tidur tengkurap. Bayi menyusu baik tanpa sesak berat. Laringoskopi fleksibel tampak epiglotis berbentuk omega (omega-shaped epiglottis). Apa diagnosisnya?',
    o: [
      'Paralisis pita suara bilateral',
      'Stenosis subglotis kongenital',
      'Laringomalasia',
      'Croup',
      'Hemangioma subglotis',
    ],
    c: 2,
    e: 'Penyebab tersering stridor inspirasi kongenital pada bayi baru lahir yang memburuk saat telentang/menangis dengan epiglotis berbentuk omega adalah Laringomalasia (umumnya membaik spontan usia 12–24 bulan).',
  },
  // 37
  {
    topic: 'Laring & Kegawatan',
    v: 'Laki-laki 60 tahun perokok berat datang dengan suara serak progresif 6 bulan disertai sesak napas berat, stridor inspirasi dan ekspirasi saat istirahat, serta retraksi suprasternal dan interkostal yang dalam (sumbatan laring Jackson stadium III). Penanganan jalan napas darurat yang paling tepat adalah?',
    o: [
      'Lakukan MRI leher dulu 1 jam',
      'Trakeostomi bebaskan napas',
      'Observasi inhalasi uap hangat',
      'Berikan antibiotik oral saja',
      'Pemberian antihistamin oral',
    ],
    c: 1,
    e: 'Pada obstruksi jalan napas atas derajat berat (Jackson stadium III–IV: stridor berat, retraksi hebat, gelisah/sianosis), trakeostomi segera merupakan tindakan penyelamatan nyawa.',
  },
  // 38
  {
    topic: 'Vertigo & Otologi',
    v: 'Laki-laki 46 tahun datang dengan keluhan pusing berputar mendadak selama 20 detik saat berguling ke kanan di tempat tidur, tanpa keluhan telinga berdenging maupun tuli. Pada tes Dix-Hallpike ke kanan muncul nistagmus rotatoar ke kanan. Apa diagnosis dan manuver terapinya?',
    o: [
      'Neuritis vestibularis; steroid',
      'Vestibular schwannoma; operasi',
      'Penyakit Meniere; diuretik',
      'BPPV posterior; Epley',
      'Otosklerosis; stapedektomi',
    ],
    c: 3,
    e: 'Vertigo posisional singkat (< 1 menit) tanpa gejala pendengaran dan Dix-Hallpike positif khas BPPV; diterapi efektif dengan Manuver Epley (reposisi otokonia/kanalit).',
  },
  // 39
  {
    topic: 'Telinga & Infeksi Virus',
    v: 'Laki-laki 52 tahun mengeluh nyeri telinga kanan hebat disertai munculnya vesikel berkelompok kemerahan di daun telinga dan liang telinga kanan, wajah kanan lumpuh (Bell-like N. VII), serta vertigo dan tuli sensorineural. Apa nama sindrom dan terapinya?',
    o: [
      'Furunkel; kloksasilin',
      'Kolesteatoma; mastoidektomi',
      'Otitis eksterna maligna; siprofloksasin',
      'Ramsay Hunt; Asiklovir + Kortikosteroid',
      'Bell’s palsy idiopatik; fisioterapi saja',
    ],
    c: 3,
    e: 'Reaktivasi VZV di ganglion genikulatum menyebabkan vesikel di aurikula/MAE disertai parese N. VII (dan sering N. VIII) disebut Sindrom Ramsay Hunt; diterapi dengan antivirus dosis zoster + kortikosteroid.',
  },
  // 40
  {
    topic: 'Tonsil & Indikasi Operasi',
    v: 'Anak 7 tahun dengan riwayat tonsilitis berulang 8 kali dalam 1 tahun terakhir dibawa karena kini mengalami henti napas sesaat saat tidur (sleep apnea obstruktif / OSAS) dan selalu bernapas lewat mulut. Pada pemeriksaan tampak tonsil T4–T4 hampir saling bertemu di garis tengah. Apa indikasi absolut tindakan pada anak ini?',
    o: [
      'Hanya beri obat kumur',
      'Pemberian benzatin penisilin tiap minggu seumur hidup',
      'Observasi sampai usia 18 tahun',
      'Radioterapi tonsil',
      'Tonsilektomi karena hipertrofi tonsil menyebabkan OSAS',
    ],
    c: 4,
    e: 'Hipertrofi tonsil yang menimbulkan sumbatan jalan napas saat tidur (OSAS), cor pulmonale, atau dugaan keganasan merupakan indikasi absolut tonsilektomi.',
  },
  // 41
  {
    topic: 'Telinga & Trauma',
    v: 'Laki-laki 25 tahun ditampar dengan telapak tangan tepat mengenai telinga kirinya, seketika merasa nyeri tajam, berdenging, dan pendengaran berkurang. Otoskopi menunjukkan perforasi membran timpani berbentuk celah memanjang dengan tepi berdarah segar tanpa cairan purulen. Tata laksana awal yang tepat adalah?',
    o: [
      'Korek dengan cotton bud',
      'Teteskan H2O2 3% tiap jam',
      'Langsung timpanoplasti hari ini',
      'Langsung cuci/irigasi telinga dengan air hangat',
      'Jaga telinga tetap kering dan observasi',
    ],
    c: 4,
    e: 'Perforasi membran timpani traumatik akut tanpa infeksi diobati secara konservatif dengan menjaga telinga tetap kering (hindari irigasi/tetes telinga) karena > 80–90% menutup spontan.',
  },
  // 42
  {
    topic: 'Hidung & Sinus',
    v: 'Anak 7 tahun mengalami pilek kental dan demam sejak 1 minggu lalu, kini mendadak datang dengan kelopak mata kanan bengkak merah hebat, bola mata terdorong ke depan (proptosis), nyeri saat menggerakkan bola mata, dan penglihatan buram. Komplikasi berbahaya apakah yang terjadi?',
    o: [
      'Kalazion palpebra superior kronis tenang',
      'Glaukoma sudut terbuka primer kronis',
      'Selulitis / abses orbita sekunder sinusitis',
      'Hordeolum eksterna pada margo palpebra',
      'Konjungtivitis alergi vernal bilateral',
    ],
    c: 2,
    e: 'Infeksi sinus etmoidalis pada anak mudah menembus lamina papyracea yang tipis ke rongga orbita menyebabkan selulitis/abses orbita (proptosis, oftalmoplegia, penurunan visus); perlu antibiotik IV segera dan CT orbita.',
  },
  // 43
  {
    topic: 'Hidung & Kongenital',
    v: 'Bayi baru lahir mengalami sianosis dan sesak napas berat saat tenang maupun saat menyusu, namun menjadi merah muda kembali dan membaik ketika menangis dengan mulut terbuka ("cyclic cyanosis"). Selang kateter kecil (NGT) gagal dimasukkan melalui kedua lubang hidung. Apa diagnosisnya?',
    o: [
      'Hernia diafragmatika',
      'Atresia esofagus',
      'Tetralogi Fallot',
      'Atresia koana bilateral',
      'Laringomalasia',
    ],
    c: 3,
    e: 'Bayi baru lahir adalah obligate nasal breather; sumbatan koana bilateral menyebabkan sianosis siklik yang membaik saat menangis lewat mulut dan kegagalan masuknya kateter lewat hidung.',
  },
  // 44
  {
    topic: 'Telinga & Tumor Saraf',
    v: 'Laki-laki 48 tahun mengeluh penurunan pendengaran sensorineural progresif HANYA pada telinga kanan disertai tinitus terus-menerus dan gangguan keseimbangan ringan sejak 1 tahun terakhir, serta mulai muncul baal di pipi kanan. MRI otak dengan kontras menunjukkan massa di sudut serebelopontin (cerebellopontine angle). Apa diagnosisnya?',
    o: [
      'Penyakit Meniere',
      'Schwannoma N. VIII',
      'Presbikusis',
      'Kolesteatoma',
      'Otosklerosis',
    ],
    c: 1,
    e: 'Tuli sensorineural unilateral progresif + tinitus + lesi N. V/VII di cerebellopontine angle khas untuk Schwannoma Vestibular (tumor jinak sel Schwann N. VIII).',
  },
  // 45
  {
    topic: 'Leher & Kelenjar Ludah',
    v: 'Laki-laki 36 tahun mengeluh muncul benjolan nyeri yang membengkak di bawah rahang kanan setiap kali melihat atau mulai makan makanan asam, lalu mengecil perlahan 1–2 jam kemudian. Palpasi bimanual dasar mulut teraba massa kecil keras di sepanjang duktus Wharton. Apa diagnosisnya?',
    o: [
      'Parotitis epidemika (mumps)',
      'Limfadenitis TB',
      'Angina Ludwig',
      'Kista duktus tiroglosus',
      'Sialolitiasis submandibula',
    ],
    c: 4,
    e: 'Pembengkakan kelenjar ludah berulang yang dipicu rangsang makan ("mealtime syndrome") paling sering akibat batu saluran ludah (sialolitiasis), 80% terjadi di duktus Wharton kelenjar submandibula.',
  },
  // 46
  {
    topic: 'Leher & Kongenital',
    v: 'Anak perempuan 9 tahun memiliki benjolan bulat kenyal berdiameter 2 cm tepat di garis tengah leher (midline) di bawah tulang hioid sejak 1 tahun, tidak nyeri. Benjolan tampak bergerak naik-turun saat anak menelan DAN saat menjulurkan lidah. Apa diagnosisnya?',
    o: [
      'Kista duktus tiroglosus',
      'Higroma kistik',
      'Lipoma leher',
      'Kista brankialis',
      'Limfadenopati servikalis',
    ],
    c: 0,
    e: 'Massa di garis tengah leher yang ikut bergerak ke atas saat menelan maupun menjulurkan lidah (karena melekat ke basis lidah/hioid) khas Kista Duktus Tiroglosus (tatalaksana: prosedur Sistrunk).',
  },
  // 47
  {
    topic: 'Leher & Kongenital',
    v: 'Laki-laki 20 tahun mengeluh benjolan lunak tidak nyeri di sisi LATERAL leher kanan tepat di tepi anterior otot sternokleidomastoideus, yang mulai membesar setelah mengalami radang tenggorokan. Tidak ikut bergerak saat menjulurkan lidah. Apa diagnosis paling mungkin?',
    o: [
      'Kista duktus tiroglosus',
      'Kista celah brankialis',
      'Tumor parotis',
      'Tiroid ektopik',
      'Struma nodosa',
    ],
    c: 1,
    e: 'Massa kistik kongenital di leher bagian lateral sepanjang tepi anterior m. sternokleidomastoideus adalah Kista Celah Brankialis (tersering celah ke-2).',
  },
  // 48
  {
    topic: 'Telinga & Obat Ototoksik',
    v: 'Seorang pasien TB paru MDR yang mendapat suntikan Kanamisin atau Streptomisin selama beberapa minggu mengeluh kedua telinganya mulai berdenging dan pendengarannya menurun disertai pusing goyang saat berjalan. Golongan antibiotik lain yang memiliki efek samping ototoksik/vestibulotoksik serupa adalah?',
    o: [
      'Aminoglikosida & Loop diuretik',
      'Antibiotik amoksisilin oral',
      'Azitromisin dosis tunggal',
      'Antibiotik klindamisin oral',
      'Antibiotik sefadroksil oral',
    ],
    c: 0,
    e: 'Golongan aminoglikosida, loop diuretik dosis tinggi, kemoterapi berbasis platinum, dan salisilat dosis tinggi bersifat ototoksik terhadap sel rambut koklea/vestibular.',
  },
  // 49
  {
    topic: 'Hidung & Benda Asing',
    v: 'Balita 2 tahun baru saja memasukkan baterai kancing (button battery) mainan ke dalam lubang hidung kanannya 1 jam lalu. Mengapa kasus benda asing baterai kancing di hidung/telinga merupakan kegawatan darurat yang harus diekstraksi SEGERA (tidak boleh ditunda atau diirigasi air)?',
    o: [
      'Karena memicu reaksi alergi serbuk sari berat',
      'Karena harga baterai pengganti cukup mahal',
      'Karena bau logam mengundang serangga ke hidung',
      'Kontak listrik & basa picu nekrosis likuefaktif',
      'Karena baterai mudah larut oleh air liur anak',
    ],
    c: 3,
    e: 'Baterai kancing menghasilkan arus listrik lokal dan kebocoran hidroksida alkali yang cepat membakar jaringan, menyebabkan perforasi septum nasi atau perforasi membran timpani bila tidak segera diangkat (jangan ditetes cairan!).',
  },
  // 50
  {
    topic: 'Tenggorok & Benda Asing',
    v: 'Laki-laki 35 tahun datang tersedak duri ikan saat makan 2 jam lalu dan mengeluh rasa mengganjal tajam di tenggorok sisi kanan setiap menelan ludah. Pada pemeriksaan laringoskopi/orofaring terlihat duri ikan menancap di kutub atas tonsil kanan. Tindakan yang tepat adalah?',
    o: [
      'Segera lakukan tindakan trakeostomi di ruang IGD',
      'Observasi dan tunggu selama 1 minggu hingga duri larut',
      'Ekstraksi langsung memakai forsep dengan lampu kepala',
      'Berikan antasida cair lalu pulangkan pasien ke rumah',
      'Suruh pasien menelan gumpalan nasi hangat berukuran besar',
    ],
    c: 2,
    e: 'Duri ikan paling sering tersangkut di tonsil, pangkal lidah, atau valekula. Menelan nasi justru dapat mendorong duri menembus mukosa lebih dalam atau ke esofagus; lakukan ekstraksi visual dengan forsep.',
  },
];

export const THT_QUESTIONS: Question[] = THT_CASES.map((item, idx) => ({
  id: `tht-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
