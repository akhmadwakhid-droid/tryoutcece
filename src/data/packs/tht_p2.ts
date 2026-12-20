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
    topic: 'Otitis Eksterna Difusa ("Swimmer’s Ear") — Ciri Klinis & Terapi',
    v: 'Laki-laki 22 tahun datang dengan keluhan nyeri telinga kanan sejak 2 hari setelah berenang, disertai rasa penuh dan pendengaran agak berkurang. Pemeriksaan fisik: nyeri tekan tragus (+), nyeri tarik daun telinga (+), liang telinga luar (MAE) tampak sempit hiperemis difus berbatas tidak tegas disertai sekret encer kehijauan, membran timpani sulit dinilai jelas namun intak. Etiologi tersering dan terapi lini pertamanya adalah?',
    o: [
      'Kolesteatoma; mastoidektomi cito',
      'Aspergillus niger; langsung pasang tampon telinga 1 minggu',
      'Streptococcus pneumoniae; amoksisilin oral 10 hari tanpa tetes telinga',
      'Pseudomonas aeruginosa; aural toilet + tetes',
      'Virus varisela zoster; asiklovir IV',
    ],
    c: 3,
    e: 'Otitis eksterna difusa (swimmer’s ear) khas dengan nyeri tekan tragus/tarik aurikula, penyempitan MAE difus, paling sering akibat Pseudomonas aeruginosa; diterapi pembersihan sekret dan tetes antibiotik-kortikosteroid topikal.',
  },
  // 2
  {
    topic: 'Otitis Eksterna Sirkumskripta (Furunkel Liang Telinga)',
    v: 'Perempuan 25 tahun mengeluh sangat nyeri di lubang telinga kiri sejak 3 hari setelah sering mengorek telinga dengan jepit rambut. Nyeri bertambah saat mengunyah makanan dan menekan tragus. Otoskopi memperlihatkan benjolan kecil bulat merah menonjol berfluktuasi terlokalisir di sepertiga LUAR (bagian kartilaginosa yang berambut) liang telinga tanpa penyempitan bagian dalam, membran timpani normal. Etiologi bakteri tersering dan terapinya adalah?',
    o: [
      'Candida albicans; antijamur itrakonazol oral',
      'S. aureus; antibiotik topikal ± insisi drainase',
      'Virus herpes simpleks; antivirus valasiklovir',
      'Haemophilus influenzae; injeksi seftriakson',
      'Pseudomonas aeruginosa; tindakan mastoidektomi',
    ],
    c: 1,
    e: 'Folikel rambut hanya terdapat di sepertiga lateral (kartilaginosa) MAE sehingga furunkel/otitis eksterna sirkumskripta hanya terjadi di 1/3 luar dan hampir selalu disebabkan S. aureus.',
  },
  // 3
  {
    topic: 'Otitis Eksterna Maligna / Nekrotikans (Kegawatan pada Lansia DM)',
    v: 'Laki-laki 68 tahun penderita Diabetes Melitus tidak terkontrol datang dengan nyeri telinga kanan sangat hebat berdenyut terutama malam hari sejak 3 minggu yang tidak membaik dengan tetes telinga biasa, disertai keluar cairan purulen dan wajah kanan mulai mencong (paresis n. VII perifer!). Otoskopi: tampak JARINGAN GRANULASI kemerahan rapuh di dasar sambungan tulang-kartilago liang telinga luar. Etiologi, pencitraan konfirmasi osteomielitis dasar tengkorak, dan terapinya adalah?',
    o: [
      'Aspergillus niger; cukup oles salep ketokonazol di rumah',
      'Otematoma traumatik; aspirasi jarum tanpa balut tekan',
      'Otomikosis ringan; irigasi memakai air keran hangat',
      'Otitis Eksterna Maligna; kontrol DM & anti-Pseudomonas',
      'Otitis media efusi; observasi klinis selama 3 bulan',
    ],
    c: 3,
    e: 'Otitis Eksterna Maligna adalah infeksi invasif Pseudomonas yang menembus ke tulang temporal/basis kranii (osteomielitis) pada lansia DM dengan tanda khas jaringan granulasi di lantai MAE dan paresis saraf kranial (tersering VII, IX–XII).',
  },
  // 4
  {
    topic: 'Otomikosis (Infeksi Jamur Liang Telinga)',
    v: 'Perempuan 32 tahun mengeluh telinga kiri terasa sangat GATAL hebat, penuh, dan berdengung sejak 2 minggu setelah memakai tetes telinga antibiotik-steroid berkepanjangan. Otoskopi menunjukkan massa hifa halus basah seperti kertas koran basah / kapas berbercak spora kehitaman ("black fungal debris") atau putih kekuningan menempel di dinding MAE. Etiologi dan tata laksananya adalah?',
    o: [
      'Serumen obturan keras; ekstraksi paksa tanpa pelunak',
      'Staphylococcus aureus; tindakan insisi dan drainase',
      'Pseudomonas aeruginosa; tambah tetes antibiotik-steroid',
      'Kolesteatoma akuisita; tindakan timpanomastoidektomi',
      'Otomikosis; aural toilet & tetes antijamur',
    ],
    c: 4,
    e: 'Otomikosis khas menimbulkan pruritus telinga dominan (dibanding nyeri hebat pada bakteri) dan gambaran filamen hifa berspora hitam (Aspergillus niger) atau putih (Candida); pembersihan mekanis menyeluruh plus klotrimazol topikal adalah kunci kesembuhan.',
  },
  // 5
  {
    topic: 'Herpes Zoster Otikus (Sindrom Ramsay Hunt)',
    v: 'Laki-laki 54 tahun datang dengan nyeri terbakar hebat di telinga kanan sejak 3 hari disertai munculnya gerombolan vesikel merah di daun telinga dan liang telinga kanan (konka/meatus), wajah kanan lumpuh tidak bisa menutup mata & dahi kanan tidak bisa berkerut (paresis n. VII perifer), serta vertigo dan tinitus. Diagnosis dan terapi terbaik yang ideal dimulai < 72 jam adalah?',
    o: [
      'Bell palsy idiopatik; kortikosteroid saja tanpa antivirus',
      'Otitis eksterna difusa; ofloksasin tetes telinga saja',
      'Ramsay Hunt; Antivirus + Kortikosteroid oral',
      'Perikondritis aurikula; insisi kartilago',
      'Otitis media akut; amoksisilin',
    ],
    c: 2,
    e: 'Sindrom Ramsay Hunt adalah trias otalgia hebat, vesikel herpetik di aurikula/MAE, dan paresis fasialis perifer ipsilateral (sering + gangguan n. VIII); prognosis lebih buruk daripada Bell palsy sehingga kombinasi Asiklovir/Valasiklovir + Prednison dini sangat krusial.',
  },
  // 6
  {
    topic: 'Otematoma (Hematoma Aurikula / "Cauliflower Ear") & Perikondritis',
    v: 'Pegulat pria 21 tahun datang 6 jam setelah daun telinga kirinya terbentur keras saat latihan. Daun telinga tampak bengkak berfluktuasi berwarna merah-keunguan di bagian skafa-antiheliks depan, lipatan tulang rawan hilang, nyeri tekan sedang. Mengapa benjolan ini TIDAK boleh dibiarkan atau hanya dikompres saja tanpa evakuasi segera?',
    o: [
      'Akan berubah menjadi karsinoma sel skuamosa dalam 2 minggu',
      'Cegah nekrosis kartilago (cauliflower ear); insisi + bolster',
      'Cukup berikan tetes telinga antijamur klotrimazol rutin',
      'Karena merupakan furunkel aktif di sepertiga luar MAE',
      'Menyebabkan tuli sensorineural bilateral total dalam 1 jam',
    ],
    c: 1,
    e: 'Kartilago aurikula tidak memiliki pembuluh darah sendiri melainkan diberi nutrisi oleh perikondrium; otematoma memisahkan perikondrium dari kartilago sehingga butuh evakuasi + penekanan (bolster dressing) segera untuk mencegah nekrosis cauliflower ear.',
  },
  // 7
  {
    topic: 'Perikondritis Aurikula Akut (Tindik Tulang Rawan Telinga Atas)',
    v: 'Remaja 18 tahun datang dengan daun telinga kanan sangat merah, bengkak, panas, dan nyeri hebat sejak 4 hari setelah melakukan tindik di bagian tulang rawan atas daun telinga (high ear piercing). Pemeriksaan: pembengkakan merah meluas di seluruh bagian bertulang rawan aurikula, NAMUN uniknya bagian cuping bawah telinga (lobulus yang hanya berisi lemak tanpa kartilago) TAMPAK BEBAS NORMAL! Diagnosis dan terapi antibiotik pilihannya adalah?',
    o: [
      'Perikondritis; anti-Pseudomonas, lepas anting & drainase',
      'Otomikosis jamur; berikan tetes telinga klotrimazol',
      'Otematoma traumatik murni tanpa infeksi bakteri',
      'Dermatitis kontak alergi; antihistamin oral tunggal',
      'Selulitis kulit superfisial biasa; salep hidrokortison',
    ],
    c: 0,
    e: 'Tanda patognomonik Perikondritis vs Selulitis aurikula: perikondritis HANYA menyerang area berkartilago dan selalu MENYELAMATKAN lobulus ("lobule sparing"), paling sering akibat Pseudomonas pascatindik/trauma/luka bakar.',
  },
  // 8
  {
    topic: 'Serumen Obturan & Pilihan Pelunak Serumen vs Ekstraksi',
    v: 'Laki-laki 45 tahun datang mengeluh telinga kiri mendadak terasa penuh tersumbat dan pendengaran berkurang setelah mandi/berenang (serumen kering mengembang menyerap air!). Otoskopi: tampak massa kuning-kecokelatan keras padat menyumbat total liang telinga kiri. Kapan irigasi air hangat (spuling) KONTRAINDIKASI mutlak dan langkah aman pada serumen keras menempel tersebut adalah?',
    o: [
      'Kontraindikasi bila perforasi/OMSK; lunakkan lalu ekstraksi',
      'Korek dalam memakai cotton bud kapas setiap pagi usai mandi',
      'Berikan antibiotik amoksisilin oral 7 hari agar serumen larut',
      'Tetesi liang telinga dengan larutan alkohol 96% tiap jam',
      'Lakukan spuling air dingin bertekanan tinggi tanpa anamnesis',
    ],
    c: 0,
    e: 'Jangan pernah mengirigasi telinga jika membran timpani dicurigai perforasi, ada riwayat operasi telinga/grommet, atau otitis eksterna aktif; serumen keras dilunakkan dulu dengan karbogliserin sebelum pengangkatan dengan kait/suction.',
  },
  // 9
  {
    topic: 'Benda Asing Serangga Hidup vs Biji-Bijian Kering di Liang Telinga',
    v: 'Dua pasien berbeda datang ke IGD: Pasien A kemasukan kecoa kecil yang masih hidup meronta-ronta di liang telinga kanan (sangat nyeri menggelegar), sedangkan Pasien B anak usia 4 tahun memasukkan biji kacang hijau kering ke telinga kirinya (membran timpani keduanya diperkirakan utuh). Penanganan awal yang TEPAT untuk masing-masing pasien secara berurutan adalah?',
    o: [
      'Keduanya langsung dioperasi mastoidektomi di kamar bedah saraf',
      'Pasien A ditetesi air garam; Pasien B ditetesi antibiotik saja',
      'Serangga dimatikan minyak dulu; biji diekstraksi pengait kering',
      'Keduanya wajib disemprot spuling air hangat bertekanan tinggi',
      'Pasien A ditarik hidup-hidup; Pasien B langsung disemprot air banyak',
    ],
    c: 2,
    e: 'Aturan emas benda asing telinga: (1) Serangga hidup harus dimatikan dulu (minyak mineral/lidokain, asalkan bukan perforasi MT), (2) Benda organik/biji nabati dan baterai kancing TIDAK BOLEH kena air/irigasi, (3) Baterai kancing adalah kedaruratan ekstraksi segera karena nekrosis likuefaksi cepat!',
  },
  // 10
  {
    topic: 'Otitis Media Akut (OMA) — 5 Stadium & Tata Laksana Tepat Tiap Stadium',
    v: 'Anak laki-laki 4 tahun dibawa ibunya karena rewel menangis kesakitan telinga kanan hebat disertai demam 39°C sejak tadi malam pasca batuk pilek 4 hari. Otoskopi telinga kanan: membran timpani tampak sangat hiperemis, menonjol ke arah luar ("bulging"), refleks cahaya menghilang, belum ada cairan keluar dari telinga. Stadium OMA anak ini dan tindakan terbaik selain antibiotik Amoksisilin dosis tinggi + antipiretik adalah?',
    o: [
      'Stadium Supurasi; Amoksisilin ± Miringotomi',
      'Stadium Perforasi dengan sekret keluar ke MAE',
      'Stadium Resolusi saat membran timpani membaik',
      'Stadium Hiperemis / Presupurasi dengan pelebaran',
      'Stadium Oklusi Tuba dengan retraksi membran',
    ],
    c: 0,
    e: 'Lima stadium OMA berurutan: (1) Oklusi tuba (MT retraksi), (2) Hiperemis/Presupurasi (MT merah melebar pembuluh darah), (3) Supurasi (eksudat purulen mendorong MT menonjol/bulging + nyeri/demam puncak → miringotomi + antibiotik!), (4) Perforasi (ruptur MT keluar sekret → nyeri/demam mereda → cuci telinga H₂O₂ 3% + tetes ofloksasin), (5) Resolusi.',
  },
  // 11
  {
    topic: 'OMA Stadium Perforasi — Pilihan Tetes Telinga & Higiene Telinga Aman',
    v: 'Melanjutkan kasus OMA anak usia 4 tahun: malam harinya tiba-tiba keluar cairan kekuningan-kehijauan dari telinga kanan anak tersebut, dan pagi ini panasnya turun serta anak tampak jauh lebih tenang tidak menangis kesakitan lagi. Otoskopi setelah dibersihkan menunjukkan perforasi kecil sentral di kuadran bawah membran timpani dengan sekret berdenyut. Pilihan obat tetes telinga yang AMAN (non-ototoksik) beserta terapi sistemiknya adalah?',
    o: [
      'Tetes telinga Kloramfenikol-Neomisin-Gentamisin',
      'Langsung operasi timpanoplasti pada pagi ini juga',
      'Hanya berikan tetes anestesi lidokain benzokain',
      'Cuci H2O2 3%, tetes kuinolon & Amoksisilin oral',
      'Irigasi keras dengan air keran setiap pagi hari',
    ],
    c: 3,
    e: 'Golongan aminoglikosida (neomisin, gentamisin, tobramisin) dan polimiksin bersifat ototoksik jika melewati perforasi membran timpani masuk ke telinga tengah/tingkap bundar; hanya kuinolon topikal (Ofloksasin/Siprofloksasin) yang aman bagi telinga dengan perforasi MT.',
  },
  // 12
  {
    topic: 'Otitis Media Efusi (OME / "Glue Ear") pada Anak dengan Hipertrofi Adenoid',
    v: 'Anak laki-laki 6 tahun dibawa orang tuanya karena guru melaporkan anak tampak sering tidak mendengar bila dipanggil pelan di kelas dan selalu menyalakan volume TV sangat keras sejak 3 bulan terakhir — TANPA keluhan demam, tanpa nyeri telinga (otalgia), dan tanpa keluar cairan dari telinga! Anak sering tidur mengorok dan bernapas lewat mulut. Otoskopi: membran timpani utuh tampak suram kekuningan dengan gelembung udara/garis batas cairan ("air-fluid level") di belakang gendang telinga serta retraksi ringan. Timpanometri menunjukkan kurva tipe B datar (flat). Diagnosis dan penatalaksanaannya adalah?',
    o: [
      'OMSK tipe bahaya; tindakan mastoidektomi radikal segera',
      'OME; observasi 3 bulan lalu Miringotomi + Grommet',
      'OMA stadium supurasi; terapi amoksisilin 3 minggu penuh',
      'Otomikosis berat dengan hifa putih memenuhi liang',
      'Presbikusis dini dengan penurunan ambang nada tinggi',
    ],
    c: 1,
    e: 'OME ditandai akumulasi cairan serosa/mukoid steril di telinga tengah di belakang MT utuh tanpa tanda radang akut (sering akibat disfungsi tuba Eustachius/hipertrofi adenoid anak); timpanogram tipe B datar dan timpanostomi tabung grommet diindikasikan bila persisten >= 3 bulan dengan gangguan dengar.',
  },
  // 13
  {
    topic: 'OMSK Tipe Aman (Benigna / Tubotimpanik) vs OMSK Tipe Bahaya (Maligna / Atikoantral)',
    v: 'Dua pasien dewasa datang dengan keluhan keluar cairan kronis dari telinga (otore) hilang-timbul lebih dari 2 bulan disertai penurunan pendengaran. Pasien X keluar cairan mukoid jernih-kental tidak terlalu busuk, dan pada otoskopi tampak perforasi SENTRAL di pars tensa dengan mukosa telinga tengah tenang tanpa jaringan putih mutiara. Pasien Y keluar cairan sangat berbau busuk ("fetid otorrhea") bercampur darah dan serpihan putih seperti keju mengilap, dengan perforasi ATIK (pars flaksida/marginal) dan destruksi tulang di skutum! Diagnosis keduanya berturut-turut adalah?',
    o: [
      'Pasien X OMSK tipe bahaya; Pasien Y OMSK tipe aman',
      'Pasien X adalah otomikosis; Pasien Y adalah OMA stadium resolusi',
      'Keduanya merupakan otitis eksterna difusa',
      'Keduanya cukup diberi amoksisilin 5 hari',
      'X: OMSK Tipe Aman; Y: OMSK Bahaya (Kolesteatoma)',
    ],
    c: 4,
    e: 'Pembeda kritis OMSK: Tipe Aman = perforasi sentral di pars tensa tanpa kolesteatoma (risiko komplikasi intrakranial sangat rendah); Tipe Bahaya = perforasi marginal/atik (pars flaksida) disertai KOLESTEATOMA (epitel skuamosa berkeratin yang merusak tulang secara enzimatik/tekanan → wajib operasi mastoidektomi!).',
  },
  // 14
  {
    topic: 'Mastoiditis Akut Koalesen sebagai Komplikasi OMA/OMSK',
    v: 'Anak 7 tahun yang 2 minggu lalu mengalami OMA tidak tuntas tiba-tiba mengalami demam tinggi lagi, nyeri hebat di belakang telinga kanan, daun telinga kanan tampak terdorong ke depan dan ke bawah ("protruding ear / aurikula terdorong anteroinferior"), lipatan belakang telinga menghilang dengan pembengkakan merah berfluktuasi dan nyeri ketok/tekan pada prosesus mastoideus, disertai turunnya dinding posterior-superior liang telinga pada otoskopi. Diagnosis kegawatan dan langkah penanganannya adalah?',
    o: [
      'Otematoma traumatik ringan; cukup kompres es di rumah',
      'Perikondritis aurikula biasa; siprofloksasin tablet pulang',
      'Furunkel lokal di sepertiga luar liang telinga luar',
      'Parotitis epidemika (mumps) unilateral tanpa komplikasi',
      'Mastoiditis Akut; CT temporal, IV antibiotik & Mastoidektomi',
    ],
    c: 4,
    e: 'Mastoiditis akut (komplikasi ekstrakranial tersering OMA) khas mendorong aurikula ke anteroinferior dengan eritema/fluktuasi retroaurikular dan hilangnya sulkus retroaurikular; butuh antibiotik IV, pencitraan CT menyingkirkan komplikasi intrakranial, serta drainase/mastoidektomi.',
  },
  // 15
  {
    topic: 'Komplikasi Intrakranial OMSK dengan Kolesteatoma (Abses Otak / Meningitis / Tromboflebitis)',
    v: 'Laki-laki 30 tahun dengan riwayat telinga kiri keluar cairan berbau busuk bertahun-tahun (OMSK tipe bahaya) dibawa ke IGD dengan demam tinggi, nyeri kepala hebat progresif, muntah proyektil, kaku kuduk (+), serta kelemahan sisi tubuh kanan dan papiledema pada funduskopi. CT scan kepala dengan kontras menunjukkan lesi hipodens berdinding menyangat cincin ("ring-enhancing lesion") tunggal besar di lobus temporalis kiri berdekatan dengan tegmen timpani mastoid yang tererosi. Diagnosis komplikasi intrakranial paling klasik akibat perluasan OMSK adalah?',
    o: [
      'Abses Otak Otogenik; antibiotik IV & dekompresi',
      'Stroke iskemik lakunar kapsula interna',
      'Otitis eksterna difusa derajat ringan',
      'Serangan migrain klasik dengan aura visual',
      'Tumor kelenjar hipofisis non-fungsional',
    ],
    c: 0,
    e: 'Kolesteatoma merusak tulang tegmen timpani (menembus ke fosa kranii media → abses lobus temporalis / meningitis) atau tulang di atas sinus sigmoid (fosa posterior → tromboflebitis sinus lateralis / abses serebelum); antibiotik IV spektrum anaerob-aerob dan evakuasi abses + eradikasi mastoid adalah standar.',
  },
  // 16
  {
    topic: 'Fistula Labirin (Tes Fistula Positif pada Kolesteatoma)',
    v: 'Seorang pasien OMSK tipe bahaya mengeluh setiap kali membersihkan telinganya atau saat menekan tragus telinga kiri masuk ke liang telinga, ia mendadak merasakan pusing berputar hebat sesaat ("vertigo") disertai gerakan bola mata menyentak (nistagmus ke arah telinga yang sakit) pada pemeriksaan otoskop pneumatik (Uji Fistula POSITIF / Hennebert sign). Kelainan anatomis erosi kolesteatoma ini paling sering terjadi pada struktur telinga dalam apa?',
    o: [
      'Koklea bagian apeks helikotrema',
      'Kanalis semisirkularis lateralis',
      'Membran tektoria organon Corti',
      'Tuba Eustachius bagian faringeal',
      'Serabut saraf nervus olfaktorius',
    ],
    c: 1,
    e: 'Erosi kanalis semisirkularis lateralis oleh kolesteatoma menyebabkan perubahan tekanan udara di MAE (otoskop pneumatik/tekan tragus) langsung diteruskan ke perilimf/endolimf labirin → vertigo dan nistagmus mendadak (Tanda Fistula positif) dan merupakan indikasi operasi mastoidektomi segera.',
  },
  // 17
  {
    topic: 'Miringitis Bulosa ("Bullous Myringitis")',
    v: 'Laki-laki 28 tahun datang setelah flu berat mengeluh nyeri telinga kanan SANGAT HEBAT menusuk secara mendadak. Otoskopi: tampak satu atau beberapa gelembung lenting berisi cairan jernih agak hemoragik (bula) menonjol langsung di permukaan membran timpani sendiri tanpa penyempitan MAE. Etiologi klasik dahulu sering dikaitkan dengan Mycoplasma pneumoniae (meski kini patogen tersering tetap virus/bakteri OMA seperti S. pneumoniae/H. influenzae). Diagnosisnya adalah?',
    o: [
      'Timpano-sklerosis',
      'Kolesteatoma kongenital',
      'Miringitis bulosa',
      'Otomikosis bulosa',
      'Herpes zoster otikus',
    ],
    c: 2,
    e: 'Miringitis bulosa ditandai bula hemoragik/serosa menyakitkan di lapisan epitel luar membran timpani (nyeri mereda cepat bila bula pecah spontan keluar cairan berdarah ringan tanpa merusak telinga dalam); ditangani analgesia dan antibiotik empiris.',
  },
  // 18
  {
    topic: 'Timpanosklerosis (Plak Putih Kapur pada Membran Timpani)',
    v: 'Pada pemeriksaan otoskopi rutin seorang pasien berusia 40 tahun yang pernah sering mengalami infeksi telinga masa kecil tanpa keluhan aktif saat ini, tampak bercak putih mengilap berbatas tegas berbentuk seperti tapal kuda di kuadran anterior-posterior membran timpani yang utuh, tidak rapuh, tidak berbau, dan pendengaran pasien normal atau hanya tuli konduktif sangat ringan. Temuan kalsifikasi jinak lapisan fibrosa membran timpani pasca-radang lama ini disebut?',
    o: [
      'Benda asing kapur',
      'Otomikosis Candida',
      'Kolesteatoma ganas atik',
      'Timpanosklerosis MT',
      'OMA stadium supurasi',
    ],
    c: 3,
    e: 'Miringosklerosis/timpanosklerosis adalah deposisi kalsium hialin putih kapur pada membran timpani utuh pasca-inflamasi lama (sering tanpa gejala; jangan keliru mengiranya sebagai kolesteatoma putih di balik perforasi atik/marginal!).',
  },
  // 19
  {
    topic: 'Perforasi Membran Timpani Traumatik (Tamparan / Ledakan / Cotton Bud)',
    v: 'Perempuan 24 tahun datang 3 jam setelah tertampar telapak tangan tepat mengenai telinga kirinya (atau tidak sengaja menusuk telinga dengan cotton bud). Ia mengeluh nyeri sesaat, berdengung, sedikit berdarah di liang telinga, dan agak kurang dengar. Otoskopi: tampak robekan membran timpani berbentuk celah linier tajam bertepi bekuan darah kecil, tidak ada tanda infeksi atau vertigo hebat/nistagmus. Sikap penanganan yang benar adalah?',
    o: [
      'Pasang tampon kasa basah di liang telinga selama 2 minggu',
      'Lakukan operasi mastoidektomi radikal sesegera mungkin',
      'Konservatif, jaga kering mutlak & evaluasi 4–8 minggu',
      'Berikan aminoglikosida tetes telinga dosis 3 × 5 tetes',
      'Langsung lakukan miringoplasti bedah dan spuling air hangat',
    ],
    c: 2,
    e: 'Mayoritas besar perforasi membran timpani akibat trauma tumpul (tamparan/barotrauma/tusukan bersih) sembuh spontan dalam 1–3 bulan asalkan liang telinga dijaga tetap kering tanpa irigasi/tetes telinga ototoksik; timpanoplasti dipertimbangkan hanya bila gagal menutup > 3 bulan.',
  },
  // 20
  {
    topic: 'Barotrauma Telinga Tengah (Aerotitis Media Saat Pesawat Mendarat)',
    v: 'Laki-laki 33 tahun naik pesawat terbang saat sedang pilek berat hidung tersumbat. Ketika pesawat mulai turun hendak mendarat, ia merasakan nyeri menusuk hebat dan telinga kanan terasa tersumbat penuh disertai penurunan pendengaran. Otoskopi: membran timpani retraksi tajam hiperemis dengan efusi serohemoragik di kavum timpani. Mengapa barotrauma telinga paling sering terjadi saat pesawat TURUN (descent) bukan saat naik, dan cara pencegahannya?',
    o: [
      'Cukup menutup rapat kedua liang telinga dengan air hangat',
      'Saat pesawat naik tekanan kabin naik menghancurkan gendang telinga',
      'Tekanan kabin naik mendadak tekan tuba bengkak; dekongestan',
      'Harus melubangi gendang telinga secara sengaja sebelum terbang',
      'Akibat paparan spora jamur patogen di dalam udara kabin pesawat',
    ],
    c: 2,
    e: 'Tuba Eustachius mudah mengeluarkan tekanan berlebih secara pasif saat pesawat naik (tekanan kabin turun), tetapi saat pesawat mendarat tekanan luar meningkat dan mengunci muara nasofaring tuba yang edema sehingga perlu penyeimbangan aktif (menelan/Valsalva lembut/dekongestan).',
  },
  // 21
  {
    topic: 'Kegawatan Anak: Benda Asing Baterai Kancing (Button Battery) di Liang Telinga',
    v: 'Anak perempuan 3 tahun terlihat memasukkan benda bulat pipih mengilap logam berdiameter 8 mm dari mainan jam tangan ke dalam liang telinga kanannya 1 jam lalu. Mengapa benda asing "baterai kancing" di liang telinga (maupun di hidung/esofagus) merupakan KEDARURATAN EKSTRAKSI SEGERA dibanding manik plastik biasa?',
    o: [
      'Baterai picu elektrolisis basa & nekrosis likuefaktif cepat',
      'Karena baterai akan meledak keras seperti petasan di telinga',
      'Karena dapat memicu reaksi alergi ringan setelah 2 minggu',
      'Bisa ditunggu kontrol santai 1 minggu lagi di poliklinik',
      'Karena cukup ditetesi air garam agar baterai cepat mati',
    ],
    c: 0,
    e: 'Baterai kancing di hidung, telinga, atau esofagus menyebabkan luka bakar kimiawi basa dan nekrosis jaringan sangat cepat dalam beberapa jam; JANGAN ditetesi cairan/irigasi (justru mempercepat hantaran listrik!) melainkan ekstraksi mekanis darurat secepat mungkin.',
  },
  // 22
  {
    topic: 'Abses Bezold dan Abses Citelli (Komplikasi Ekstrakranial Mastoiditis Lanjut)',
    v: 'Seorang pasien dengan mastoiditis koalesen lanjut tidak diobati mengalami pembengkakan nyeri tekan dan tortikolis yang menjalar ke LEHER bagian atas sepanjang otot sternokleidomastoideus (karena pus menembus ujung/tip korteks medial mastoid di insisura digastrika). Komplikasi abses leher khas asal mastoid ini disebut?',
    o: [
      'Kista duktus tiroglosus',
      'Abses Bezold',
      'Angina Ludwig',
      'Limfoma Hodgkin',
      'Abses peritonsil (Quinsy)',
    ],
    c: 1,
    e: 'Abses Bezold terjadi ketika infeksi mastoiditis merusak tulang tip mastoid di medial sehingga nanah turun ke jaringan lunak leher di bawah m. sternokleidomastoideus.',
  },
  // 23
  {
    topic: 'Sindrom Gradenigo (Petrositis Apeks Tulang Temporal)',
    v: 'Pasien dengan otitis media akut/kronis yang tidak membaik datang dengan trias gejala sangat khas: (1) otore/nyeri telinga berlanjut, (2) nyeri hebat dalam di sekitar belakang bola mata dan wajah atas sisi yang sama (iritasi n. V/trigeminal di ganglion Gasserian), serta (3) penglihatan ganda (diplopia) karena tidak mampu melirik ke arah lateral (paresis nervus VI / abdusens yang melintasi kanalis Dorello dekat apeks petrosa!). Trias klasik ini disebut?',
    o: [
      'Sindrom Gradenigo',
      'Sindrom Meniere',
      'Sindrom Ramsay Hunt',
      'Sindrom Horner',
      'Sindrom Tolosa-Hunt',
    ],
    c: 0,
    e: 'Trias Sindrom Gradenigo (otore + nyeri retro-orbital/wajah cabang n. V + parese n. VI abdusens lateral) menandakan penyebaran infeksi telinga tengah/mastoid hingga sel-sel udara apeks petrosa tulang temporal yang butuh antibiotik IV dan drainase bedah.',
  },
  // 24
  {
    topic: 'Kegunaan Anatomi Tuba Eustachius: Mengapa Anak Jauh Lebih Rentan OMA Dibanding Dewasa?',
    v: 'Seorang ibu bertanya mengapa anak balitanya usia 2 tahun hampir setiap kali batuk pilek sering diikuti infeksi telinga tengah (OMA), sedangkan ia sendiri jarang mengalaminya. Penjelasan anatomi tuba Eustachius pada bayi/anak dibandingkan orang dewasa yang benar adalah?',
    o: [
      'Karena saluran tuba anak langsung bermuara ke lumen esofagus',
      'Karena 90% anak kecil terlahir membawa kolesteatoma kongenital',
      'Tuba anak lebih pendek, lebar & horizontal memudahkan kuman naik',
      'Tuba anak jauh lebih panjang, vertikal tajam, dan sangat sempit kaku',
      'Anak kecil belum memiliki membran timpani yang menutup sempurna',
    ],
    c: 2,
    e: 'Karakteristik tuba Eustachius anak yang pendek, lebar, dan datar (horizontal) mempermudah refluks sekret nasofaring ke telinga tengah selama ISPA atau menyusu posisi datar.',
  },
  // 25
  {
    topic: 'Keratosis Obturans vs Kolesteatoma Liang Telinga Eksterna',
    v: 'Perempuan 29 tahun dengan riwayat bronkiektasis dan sinusitis kronis datang dengan nyeri telinga tumpul hebat dan kurang dengar konduktif. Otoskopi menemukan sumbatan massa keratin putih sangat keras padat yang memenuhi seluruh lumen tulang liang telinga luar bagian dalam hingga memperlebar kanal secara konsentris dengan hiperemia kulit di bawahnya (TANPA ada erosi fokal tulang setempat atau perforasi MT seperti kolesteatoma, dan sering bilateral!). Kondisi ini disebut?',
    o: [
      'Otomikosis Aspergillus',
      'Exostosis ("Surfer’s ear")',
      'Serumen lunak biasa',
      'Furunkel 1/3 luar',
      'Keratosis Obturans',
    ],
    c: 4,
    e: 'Keratosis obturans adalah penumpukan sumbat keratin berlapis di dalam MAE yang menyebabkan nyeri tajam dan tuli konduktif dengan pelebaran lumen MAE tanpa invasi/erosi fokal tulang seperti pada kolesteatoma liang telinga eksternal.',
  },
  // 26
  {
    topic: 'Exostosis Liang Telinga ("Surfer’s Ear") vs Osteoma MAE',
    v: 'Laki-laki 36 tahun peselancar air dingin bertahun-tahun datang karena telinga sering terperangkap air dan mudah infeksi setelah berselancar. Otoskopi kedua telinga memperlihatkan beberapa tonjolan tulang padat keras berselaput kulit tipis pucat dengan dasar lebar ("broad-based bilateral smooth bony swellings") di dinding MAE bagian dalam yang mempersempit liang telinga (berbeda dari osteoma soliter bertangkai unilateral). Kondisi jinak akibat paparan air dingin kronis ini adalah?',
    o: [
      'Kista dermoid',
      'Karsinoma liang telinga',
      'Exostosis liang telinga eksternal',
      'Otematoma',
      'Furunkel berulang',
    ],
    c: 2,
    e: 'Exostosis MAE timbul akibat hiperplasia tulang periosteal oleh iritasi air/angin dingin berulang (umumnya multipel, bilateral, broad-based), berbeda dengan osteoma yang soliter, unilateral, dan bertangkai di sutura timpanomastoid.',
  },
  // 27
  {
    topic: 'Kapan OMA pada Anak >= 2 Tahun Boleh Diobservasi vs Wajib Langsung Antibiotik?',
    v: 'Menurut pedoman AAP (American Academy of Pediatrics) mengenai manajemen Otitis Media Akut tanpa komplikasi, manakah kondisi pasien anak yang WAJIB SEGERA diberikan antibiotik oral (tidak boleh ditunda watchful waiting 48–72 jam)?',
    o: [
      'Anak yang hanya mengalami pilek bening 1 hari dengan MT normal',
      'Anak usia 6 tahun nyeri telinga ringan sepihak tanpa demam',
      'Semua anak dengan membran timpani suram tanpa nyeri atau demam',
      'Hanya berlaku khusus bagi pasien anak berusia di atas 15 tahun',
      'Bayi < 6 bln, OMA bilateral < 24 bln atau otore/berat',
    ],
    c: 4,
    e: 'Watchful waiting 48–72 jam hanya aman pada anak >= 2 tahun dengan OMA ringan unilateral tanpa otore/demam tinggi (atau 6–23 bln unilateral ringan) bila kontrol terjamin; bayi < 6 bulan dan semua gejala berat/otorrhea/bilateral usia muda wajib antibiotik segera (Amoksisilin 80–90 mg/kg/hari).',
  },
  // 28
  {
    topic: 'Polip Aural (Jaringan Granulasi/Polip Menutupi Liang Telinga pada OMSK)',
    v: 'Laki-laki 34 tahun dengan riwayat keluar cairan telinga berbau busuk menahun datang mengeluh liang telinganya sekarang seperti tertutup daging merah bertangkai. Pada otoskopi tampak massa daging lunak kemerahan menonjol keluar memenuhi bagian dalam MAE hingga membran timpani tak terlihat. Kesalahan FATAL yang tidak boleh dilakukan oleh dokter umum di Puskesmas terhadap massa polip telinga ini adalah?',
    o: [
      'Merujuk ke dokter spesialis THT untuk evaluasi CT mastoid dan penatalaksanaan telinga tengah',
      'Membersihkan sekret luar dengan kapas kering lembut',
      'Melakukan pemeriksaan tes garpu tala dasar',
      'MENARIK / MENGEKSTRAKSI PAKSA polip aural di poliklinik tanpa tahu asalnya',
      'Memberikan tetes telinga antibiotik kuinolon sementara menjelang rujukan',
    ],
    c: 3,
    e: 'Polip aural biasanya tumbuh dari mukosa telinga tengah/mastoid yang meradang kronis (sering menutupi kolesteatoma di belakangnya) dan dapat melekat pada osikula, n. VII, atau labirin — ekstraksi buta di layanan primer sangat berbahaya.',
  },
  // 29
  {
    topic: 'Pemberian Vaksinasi PCV & Influenza dalam Pencegahan OMA Berulang Anak',
    v: 'Orang tua seorang balita yang sudah mengalami 4 episode Otitis Media Akut dalam setahun terakhir bertanya langkah pencegahan terbaik selain menjauhi asap rokok dan tidak memberi susu botol posisi tidur telentang. Dua imunisasi rutin anak yang terbukti paling efektif menurunkan insidensi OMA bakteri berulang adalah?',
    o: [
      'Vaksin Hepatitis A dan virus Rabies',
      'Vaksin BCG dan Polio oral rutin',
      'Vaksin PCV dan Influenza tahunan',
      'Serum anti-tetanus tiap 6 bulan',
      'Vaksin HPV dan Meningokokus saja',
    ],
    c: 2,
    e: 'Tiga bakteri teratas OMA adalah S. pneumoniae, non-typeable H. influenzae, dan Moraxella catarrhalis; vaksinasi PCV, Hib, serta influenza tahunan dan menghindari paparan asap rokok/dot telentang secara signifikan menurunkan rekurensi OMA.',
  },
  // 30
  {
    topic: 'Pilihan Antibiotik Lini Kedua OMA Bila Gagal Amoksisilin atau Alergi Penisilin',
    v: 'Anak 5 tahun dengan OMA supuratif kanan sudah minum Amoksisilin 90 mg/kgBB/hari dengan patuh selama 72 jam namun demam 39°C tetap tinggi dan nyeri telinga masih hebat (atau baru saja mendapat amoksisilin dalam 30 hari terakhir / disertai konjungtivitis purulen — curiga patogen penghasil beta-laktamase seperti H. influenzae atau M. catarrhalis!). Antibiotik oral pengganti lini kedua yang paling tepat adalah?',
    o: [
      'Amoksisilin-Asam Klavulanat',
      'Kloramfenikol tetes mata diminum',
      'Metronidazol tunggal',
      'Tetap teruskan amoksisilin biasa dengan dosis dikurangi setengahnya',
      'Siprofloksasin tablet dosis dewasa pada anak balita',
    ],
    c: 0,
    e: 'Kegagalan terapi amoksisilin dalam 48–72 jam atau adanya sindrom otitis-konjungtivitis (khas H. influenzae penghasil beta-laktamase) mengharuskan eskalasi ke penghambat beta-laktamase Amoksisilin-Klavulanat atau sefalosporin generasi II/III.',
  },
  // 31
  {
    topic: 'Dermatitis Kontak / Eksema Liang Telinga Kronis (Chronic Otitis Externa)',
    v: 'Perempuan 44 tahun mengeluh kedua liang telinganya terasa sangat gatal kering bersisik berbulan-bulan, kulit liang telinga menebal mengelupas kering tanpa sekret basah bernanah maupun hifa jamur, dan semakin sering kambuh setelah memakai tetes telinga neomisin atau earphone silikon baru. Terapi paling tepat untuk eksema/dermatitis liang telinga kronis non-infeksi ini adalah?',
    o: [
      'Lakukan spuling rutin dengan larutan H2O2 pekat tiap hari',
      'Teruskan pemakaian tetes telinga neomisin selama 6 bulan',
      'Berikan antibiotik intravena spektrum luas selama 14 hari',
      'Stop pencetus, jaga kering & kortikosteroid topikal',
      'Jadwalkan operasi bedah mastoidektomi radikal bilateral',
    ],
    c: 3,
    e: 'Gatal kronis bersisik kering di MAE tanpa hifa jamur/pus bakteri merupakan otitis eksterna ekzematosa/seboroik/alergi kontak (sering dipicu neomisin atau propilen glikol); hindari pemicu dan terapi kortikosteroid topikal.',
  },
  // 32
  {
    topic: 'Atresia Liang Telinga Kongenital & Mikrotia pada Bayi Baru Lahir',
    v: 'Seorang bayi baru lahir datang dibawa orang tuanya karena daun telinga kanan tampak kecil tidak terbentuk sempurna (mikrotia derajat III) disertai tidak adanya lubang liang telinga kanan (atresia meatus akustikus eksternus), sedangkan telinga kiri tampak normal. Prioritas pemeriksaan dan penanganan PALING AWAL pada masa bayi untuk mencegah keterlambatan bicara adalah?',
    o: [
      'Langsung operasi plastik daun telinga dan kanaloplasti usia 1 mgg',
      'Tunggu sampai anak berusia 12 tahun baru periksa pendengaran awal',
      'Paksa korek membuat lubang telinga dengan jarum di Puskesmas',
      'Tidak perlu evaluasi pendengaran karena pasti bisa bicara normal',
      'Uji BERA/ASSR dini, ABD hantaran tulang; rekonstruksi 6–10 thn',
    ],
    c: 4,
    e: 'Pada mikrotia/atresia kongenital, penilaian fungsi koklea dan pendengaran telinga kontralateral dengan BERA harus segera dilakukan dalam bulan-bulan pertama (karena perkembangan bicara kritis < 6 bulan!), sementara operasi rekonstruksi daun telinga ditunggu hingga pertumbuhan tulang rusuk/kartilago cukup (usia >= 6–9 tahun).',
  },
  // 33
  {
    topic: 'Fistula Preaurikular Terinfeksi (Preauricular Sinus / Pit)',
    v: 'Anak perempuan 9 tahun datang dengan keluhan bengkak merah sangat nyeri dan keluar nanah berbau dari sebuah lubang kecil sebesar ujung jarum yang sudah ada sejak lahir tepat di depan atas heliks daun telinga kanannya ("lubang kecil di depan kuping"). Tata laksana fase akut yang benar vs pencegahan kekambuhan definitif adalah?',
    o: [
      'Tutup paksa muara lubang sinus preaurikular memakai lem bedah',
      'Lakukan tindakan mastoidektomi radikal pada tulang temporal',
      'Cukup teteskan obat telinga ke dalam lubang tersebut seumur hidup',
      'Fase akut antibiotik + insisi; eksisi total setelah tenang',
      'Langsung lakukan eksisi pengangkatan seluruh sinus saat abses merah',
    ],
    c: 3,
    e: 'Sinus/fistula preaurikular berasal dari kegagalan fusi sempurna tuberkel arkus brankialis ke-1 dan ke-2; bila asimtomatik tidak perlu dioperasi, bila menjadi abses akut diterapi antibiotik + drainase lalu fistulektomi elektif setelah infeksi tenang.',
  },
  // 34
  {
    topic: 'Karsinoma Sel Skuamosa Liang Telinga / Daun Telinga vs Basal Cell Carcinoma',
    v: 'Petani laki-laki 65 tahun yang sering terpapar sinar matahari tanpa topi mengeluh sejak 1 tahun lalu muncul luka borok tidak sembuh-sembuh berkrusta mengeras di tepi heliks daun telinga kanan (atau ulkus rapuh mudah berdarah di dalam MAE disertai nyeri hebat dan sekret berdarah pada penderita OMSK puluhan tahun). Tindakan diagnostik pasti dan prinsip tata laksananya adalah?',
    o: [
      'Tetapkan diagnosis otomikosis kronis dan beri klotrimazol',
      'Tutup ulkus kulit dengan perban basah NaCl 0,9% saja',
      'Oleskan salep antibiotik-steroid terus selama 2 tahun lagi',
      'Biopsi lesi curiga ganas diikuti eksisi luas bebas tumor',
      'Lakukan irigasi liang telinga berulang dengan air hangat',
    ],
    c: 3,
    e: 'Ulkus kronis tak kunjung sembuh di aurikula (khas paparan matahari kronis) maupun massa berdarah nyeri hebat dalam MAE harus dicurigai karsinoma sel basal/skuamosa dan wajib segera dibiopsi.',
  },
  // 35
  {
    topic: 'Paresis Nervus Fasialis (N. VII) Sekunder Akibat OMA (Sering pada Anak)',
    v: 'Anak 6 tahun yang mengalami OMA supuratif akut kanan sejak 2 hari lalu tiba-tiba mengalami kelemahan otot wajah kanan (sudut mulut kiri tertarik, mata kanan tidak menutup rapat, dahi kanan rata tidak berkerut). Mengapa infeksi telinga tengah akut dapat melumpuhkan nervus VII tanpa kolesteatoma, dan apa tindakan segera terbaik?',
    o: [
      'Pasti mengalami stroke iskemik batang otak luas',
      'Dehisensi kanalis Fallopii; miringotomi + antibiotik + steroid',
      'Cukup tunggu perbaikan spontan di rumah 3 minggu',
      'Langsung lakukan operasi pengangkatan saraf fasialis',
      'Berikan tetes telinga gentamisin topikal saja',
    ],
    c: 1,
    e: 'Paresis n. VII akibat OMA adalah kedaruratan relatif THT yang membutuhkan drainase segera kavum timpani (miringotomi ± grommet), antibiotik parenteral, dan steroid sistemik (berbeda dengan paresis n. VII pada OMSK dengan kolesteatoma yang mutlak butuh mastoidektomi cito!).',
  },
  // 36
  {
    topic: 'Glomus Timpanikum / Glomus Jugulare (Paraganglioma Telinga Tengah)',
    v: 'Perempuan 45 tahun mengeluh TINITUS PULSATIL (bunyi berdenyut seirama detak jantungnya!) di telinga kiri sejak 1 tahun disertai penurunan pendengaran konduktif progresif. Otoskopi menemukan massa berwarna merah kebiruan berdenyut terlihat di balik kuadran bawah membran timpani yang utuh, dan saat ditekan dengan otoskop pneumatik massa tersebut tampak memucat berhenti berdenyut sesaat ("Brown’s sign positif"!). Langkah pemeriksaan pencitraan yang paling tepat sebelum mengambil tindakan adalah?',
    o: [
      'Lakukan spuling telinga berulang dengan air hangat',
      'Langsung biopsi cubit besar lewat gendang telinga di poli',
      'Diagnosis OMA hiperemis dan berikan amoksisilin 6 bulan',
      'Hindari biopsi poli; CT/MRI konfirmasi Tumor Glomus',
      'Berikan terapi antijamur itrakonazol oral 3 minggu',
    ],
    c: 3,
    e: 'Tumor Glomus (paraganglioma kaya pembuluh darah) khas bergejala tinitus pulsatil sinkron nadi dan massa merah retrotimpani di balik MT utuh (tanda Brown +); mutlak DILARANG melakukan miringotomi/biopsi poli melainkan pencitraan CT/MRI dahulu.',
  },
  // 37
  {
    topic: 'Telinga Berdengung Sekunder Akibat Disfungsi Sendi Temporomandibular (TMJ Syndrome)',
    v: 'Perempuan 32 tahun mengeluh nyeri tumpul di depan dan di dalam telinga kirinya disertai suara "klik" di rahang saat mengunyah makanan keras dan sakit kepala pelipis. Pemeriksaan otoskopi membran timpani, MAE, dan audiometri nada murni sepenuhnya NORMAL, namun terdapat nyeri tekan tajam pada kapsul sendi tepat di depan tragus saat pasien membuka dan menutup mulut (riwayat sering menggemeretakkan gigi saat tidur/bruxism!). Penyebab paling tepat "otalgia sekunder" ini adalah?',
    o: [
      'Otitis eksterna maligna',
      'Disfungsi sendi TMJ',
      'Tumor glomus',
      'Kolesteatoma',
      'OMA stadium awal',
    ],
    c: 1,
    e: 'Hingga 50% keluhan nyeri telinga dengan pemeriksaan otoskopi normal merupakan otalgia rujukan (referred otalgia), tersering dari gangguan TMJ (n. V3), nyeri gigi/impaksi molar (n. V), tonsilitis/faringitis/abses peritonsil (n. IX), atau keganasan faring/laring (n. IX–X — waspada pada perokok tua dengan otalgia unilateral & otoskopi normal!).',
  },
  // 38
  {
    topic: 'Otalgia Rujukan (Referred Otalgia) sebagai Tanda Bahaya Keganasan Faring/Laring',
    v: 'Laki-laki 61 tahun perokok berat dan peminum alkohol datang mengeluh nyeri telinga kanan menetap selama 2 bulan, suara mulai agak serak/sulit menelan ringan, dan terdapat satu benjolan keras tak nyeri di leher kanan atas. Otoskopi telinga kanan dan kiri SEPENUHNYA NORMAL jernih! Apa makna klinis paling penting dari skenario "otalgia dengan otoskopi normal" pada pasien lansia perokok?',
    o: [
      'Pasti gangguan cemas ringan; pulangkan dengan parasetamol',
      'Diagnosis otitis media efusi kronis dan observasi',
      'Cukup cabut gigi geraham sehat untuk redakan nyeri',
      'Berikan tetes telinga ofloksasin selama 10 hari',
      'Wajib curiga otalgia rujukan keganasan faring/laring',
    ],
    c: 4,
    e: 'Nyeri telinga persisten unilateral dengan hasil pemeriksaan telinga normal pada pasien usia lanjut perokok/alkoholik merupakan tanda bahaya klasik keganasan orofaring/hipofaring/laring/nasofaring hingga terbukti bukan lewat endoskopi THT.',
  },
  // 39
  {
    topic: 'Oklusi Tuba Eustachius Akut Pada Rinitis Akut (OMA Stadium 1)',
    v: 'Perempuan 26 tahun baru pilek hidung tersumbat sejak 2 hari lalu datang mengeluh telinga kirinya terasa penuh seperti kemasukan air ("bindeng di telinga") tanpa nyeri hebat dan tanpa demam. Otoskopi: membran timpani masih utuh agak pucat/suram tampak TERTARIK KE DALAM (retraksi — prosesus brevis maleus tampak sangat menonjol dan refleks cahaya memendek/hilang). Diagnosis dan terapinya adalah?',
    o: [
      'Otomikosis fungal; berikan tetes telinga klotrimazol',
      'Herpes zoster otikus; berikan asiklovir dosis tinggi',
      'OMA stadium supurasi; langsung miringotomi & seftriakson',
      'OMSK tipe bahaya; jadwalkan operasi mastoidektomi',
      'OMA Oklusi Tuba; dekongestan nasal & atasi rinitis',
    ],
    c: 4,
    e: 'Pada stadium oklusi tuba, udara di telinga tengah terserap mukosa sehingga tekanan menjadi negatif dan menarik membran timpani masuk ke dalam (retraksi); pembukaan muara tuba di nasofaring lewat dekongestan jangka pendek dan penanganan rinitis memulihkan ventilasi.',
  },
  // 40
  {
    topic: 'Kolesteatoma Kongenital di Balik Membran Timpani Utuh',
    v: 'Anak laki-laki usia 5 tahun tanpa pernah punya riwayat keluar cairan telinga (otore), tanpa riwayat trauma maupun operasi telinga sebelumnya, ditemukan secara tidak sengaja saat pemeriksaan telinga rutin tampak massa bulat putih mutiara ("pearly white mass") terletak di kuadran anterosuperior DI BELAKANG membran timpani yang MASIH UTUH SEMPURNA! Diagnosis yang paling tepat adalah?',
    o: [
      'Serumen obturan',
      'Kolesteatoma Kongenital',
      'Otomikosis Candida',
      'Timpanosklerosis di lapisan luar gendang telinga',
      'OMA stadium hiperemis',
    ],
    c: 1,
    e: 'Kolesteatoma kongenital ditegakkan bila ditemukan massa keratin putih di balik membran timpani yang utuh tanpa riwayat otore, perforasi, ataupun pembedahan telinga sebelumnya (khas lokasi kuadran anterosuperior).',
  },
  // 41
  {
    topic: 'Indikasi & Fungsi Tabung Ventilasi Telinga (Grommet / Tympanostomy Tube)',
    v: 'Seorang anak dengan Otitis Media Efusi bilateral menetap selama 4 bulan disertai tuli konduktif 35 dB dan keterlambatan bahasa dijadwalkan pemasangan tabung Grommet pada membran timpani. Apa fungsi fisiologis utama tabung kecil tersebut dan perawatan telinga anak selama tabung masih terpasang (rata-rata keluar sendiri dalam 6–18 bulan)?',
    o: [
      'Grommet ventilasi telinga tengah; cegah air masuk telinga',
      'Tabung berfungsi untuk memasukkan air mandi ke telinga tengah',
      'Tabung harus diganti setiap minggu secara rutin di Puskesmas',
      'Tabung menyembuhkan tuli saraf sensorineural koklea permanen',
      'Tabung terbuat dari besi permanen tak pernah lepas seumur hidup',
    ],
    c: 0,
    e: 'Tabung timpanostomi memventilasi kavum timpani secara langsung, segera memulihkan pendengaran konduktif akibat OME/OMA rekuren; umumnya mengalami ekstrusi spontan dalam 6–18 bulan seiring migrasi epitel membran timpani.',
  },
  // 42
  {
    topic: 'Tanda Klinis Perforasi Membran Timpani Sentral vs Marginal vs Atik',
    v: 'Dalam menggambarkan lokasi perforasi membran timpani untuk menentukan tipe OMSK, perbedaan anatomis paling tepat antara perforasi SENTRAL dengan perforasi MARGINAL adalah?',
    o: [
      'Perforasi atik selalu berada pada kuadran anteroinferior pars tensa',
      'Perforasi marginal hanya terletak tepat di area umbo bagian tengah',
      'Perforasi sentral selalu mengenai seluruh tulang mastoid tanpa sisa',
      'Semua jenis perforasi pasti menjadi kolesteatoma dalam 3 hari',
      'Sentral masih dikelilingi tepi MT; marginal rusak anulus/tulang',
    ],
    c: 4,
    e: 'Keutuhan anulus timpanikus di seluruh keliling perforasi menentukan perforasi sentral (aman), sedangkan hilangnya barier anulus di tepi tulang (marginal) atau perforasi di pars flaksida (atik) membuka jalan migrasi epitel menjadi kolesteatoma.',
  },
  // 43
  {
    topic: 'Kegawatan Tromboflebitis Sinus Lateralis (Sinus Sigmoid) Pada OMSK',
    v: 'Laki-laki 28 tahun dengan OMSK tipe bahaya telinga kiri datang dengan demam sangat tinggi naik-turun tajam bergelombang ("picket-fence fever") disertai menggigil hebat setiap hari, sakit kepala, dan nyeri tekan serta edema di atas daerah belakang mastoid tempat keluarnya vena emisaria mastoid ("Griesinger sign positif"!). Diagnosis komplikasi intrakranial fatal yang memicu demam septik ini adalah?',
    o: [
      'Herpes zoster otikus Ramsay Hunt',
      'Malaria vivax tanpa kaitan telinga',
      'Mastoiditis akut derajat ringan',
      'Vertigo posisional jinak BPPV',
      'Tromboflebitis Sinus Sigmoid',
    ],
    c: 4,
    e: 'Demam "picket-fence" (melonjak tinggi lalu turun drastis berkeringat disertai rigor bakteremia) plus Griesinger sign (edema/nyeri di belakang mastoid akibat trombosis vena emisaria mastoid) khas untuk tromboflebitis sinus lateralis otogenik.',
  },
  // 44
  {
    topic: 'Cara Memeriksa Otoskopi yang Benar pada Anak vs Dewasa',
    v: 'Untuk meluruskan liang telinga luar (MAE) yang berlekuk agar membran timpani tampak jelas tanpa menyakiti pasien saat pemeriksaan otoskopi, arah tarikan daun telinga (pinna) yang benar pada PASIEN DEWASA dibandingkan BAYI/ANAK KECIL (< 3 tahun) adalah?',
    o: [
      'Pada bayi selalu gunakan corong spekulum dewasa terbesar',
      'Pada dewasa tidak dipegang daun telinga cukup tekan tragus',
      'Dewasa tarik atas-belakang; bayi tarik bawah-belakang',
      'Pada keduanya daun telinga ditarik ke bawah dan ke depan',
      'Pada dewasa ditarik ke bawah; pada bayi ditarik ke atas',
    ],
    c: 2,
    e: 'Pada dewasa dua pertiga dalam MAE adalah tulang yang mengarah anteroinferior sehingga penarikan aurikula ke atas-belakang meluruskan saluran; pada bayi tulang timpani belum berkembang baik sehingga MAE ditarik ke bawah-belakang.',
  },
  // 45
  {
    topic: 'Patensi Hidung & Telinga Tengah: Manuver Valsalva vs Manuver Toynbee',
    v: 'Dokter meminta pasien menutup kedua lubang hidung dengan jari sambil MENELAN ludah (tanpa meniup keras!) untuk menilai pergerakan lembut membran timpani pada otoskopi secara fisiologis yang lebih aman bagi tuba Eustachius. Manuver menelan dengan hidung tertutup ini disebut?',
    o: [
      'Manuver Epley',
      'Manuver Valsalva',
      'Manuver Toynbee',
      'Manuver Heimlich',
      'Manuver Dix-Hallpike',
    ],
    c: 2,
    e: 'Manuver Toynbee (menelan sambil menjepit hidung) menguji fungsi pembukaan tuba secara fisiologis aman; manuver Valsalva (meniup paksa menutup hidung-mulut) meningkatkan tekanan tinggi mendadak dan berisiko saat hidung penuh sekret infeksi.',
  },
  // 46
  {
    topic: 'Anatomi Kuadran Membran Timpani dan Tempat Aman Miringotomi',
    v: 'Jika seorang dokter THT harus melakukan tindakan miringotomi (insisi membran timpani untuk mengeluarkan pus pada OMA supuratif berat atau memasang grommet pada OME), di kuadran manakah insisi PALING AMAN dilakukan serta kuadran manakah yang harus DIHINDARI karena terdapat rantai tulang pendengaran (inkus-stapes) dan korda timpani di baliknya?',
    o: [
      'Lakukan miringotomi pada dinding tulang liang telinga belakang',
      'Insisi tepat kuadran posterosuperior karena bebas struktur penting',
      'Insisi memanjang vertikal tepat melewati prosesus brevis maleus',
      'Insisi kuadran anteroinferior; hindari posterosuperior',
      'Gunakan kauter panas di seluruh permukaan pars flaksida atas',
    ],
    c: 3,
    e: 'Kuadran anteroinferior (atau posteroinferior) jauh dari rantai osikula dan saraf korda timpani/fasialis yang berjalan di kuadran posterosuperior, sehingga menjadi lokasi standar miringotomi dan pemasangan tabung ventilasi.',
  },
  // 47
  {
    topic: 'Ototoksisitas Tetes Telinga dan Pencegahan Keamanan Obat',
    v: 'Seorang pasien OMSK dengan perforasi membran timpani besar diberi obat tetes telinga kombinasi Neomisin-Polimiksin B oleh warung obat tanpa pemeriksaan otoskopi selama 3 minggu, lalu mulai mengeluh telinganya berdengung hebat, pusing berputar tidak stabil, dan pendengaran sarafnya menurun drastis. Kerusakan organ telinga dalam ini terjadi akibat?',
    o: [
      'Kelebihan suplementasi vitamin B12 oral',
      'Ototoksisitas aminoglikosida topikal lewat perforasi MT',
      'Efek samping konsumsi parasetamol oral',
      'Reaksi alergi kontak terhadap bahan silikon',
      'Penutupan mendadak muara tuba Eustachius',
    ],
    c: 1,
    e: 'Aturan mutlak THT: sebelum meneteskan obat telinga apapun, periksa keutuhan membran timpani; bila ada perforasi atau dicurigai perforasi, hanya gunakan tetes telinga fluorokuinolon non-ototoksik (Ofloksasin atau Siprofloksasin)!',
  },
  // 48
  {
    topic: 'Telinga Kering vs Basah pada Otorrhea Mukoid vs Serosa Jernih (Otorrhea CSF)',
    v: 'Laki-laki 30 tahun dibawa ke IGD pascakecelakaan sepeda motor terbentur kepala bagian samping. Selain luka memar di belakang telinga kanan ("Battle sign"), dari liang telinga kanan keluar cairan bening encer kemerahan terus-menerus yang ketika diteteskan ke kasa putih membentuk lingkaran ganda ("Halo sign / Ring sign") — darah merah di tengah dikelilingi cincin jernih di tepi! Langkah yang BENAR adalah?',
    o: [
      'Sumbat rapat liang telinga kanan dengan kapas padat dan spuling hangat',
      'Curiga kebocoran LCS (fraktur basis); cegah sumbat, tinggikan 30°',
      'Berikan tetes telinga hidrogen peroksida 3% tiga kali sehari rutin',
      'Lakukan tindakan miringotomi segera guna mengeluarkan cairan jernih',
      'Lakukan tamponade kasa betadin ketat lalu miringkan ke sisi sakit',
    ],
    c: 1,
    e: 'Hemotimpanum, Battle sign, dan Halo sign positif pascatrauma kepala merupakan tanda klasik fraktur basis kranii dengan kebocoran CSF; dilarang keras menyumbat liang telinga, mengirigasi, atau memasukkan selang NGT lewat hidung bila ada tanda fraktur basis kranii anterior.',
  },
  // 49
  {
    topic: 'Labirinitis Supuratif vs Serosa Akibat Penyebaran Infeksi Telinga Tengah',
    v: 'Pasien dengan riwayat OMSK kolesteatoma yang biasanya hanya mengeluh keluar cairan berbau tiba-tiba sejak tadi pagi mengalami serangan vertigo berputar sangat hebat disertai mual muntah tak tertahankan, nistagmus spontan, dan penurunan pendengaran sensorineural berat hingga tuli mendadak pada telinga yang sakit! Kemungkinan diagnosis kegawatan telinga dalam ini adalah?',
    o: [
      'Labirinitis Akut',
      'BPPV biasa yang tidak berbahaya',
      'Otematoma',
      'Presbikusis mendadak',
      'Cerumen impaction',
    ],
    c: 0,
    e: 'Perbedaan kunci dengan BPPV/neuritis vestibularis: munculnya vertigo akut + nistagmus + tuli sensorineural baru pada pasien OMA/OMSK menandakan Labirinitis (bisa mengancam meningitis jika supuratif!).',
  },
  // 50
  {
    topic: 'Cara Pakai Obat Tetes Telinga yang Benar (Edukasi Pasien)',
    v: 'Pasien otitis eksterna sering merasa obat tetes telinganya tidak manjur karena tetesan obatnya terlalu dingin memicu pusing atau tumpah keluar sebelum masuk ke dalam liang telinga. Cara pemakaian tetes telinga paling benar yang wajib diajarkan kepada pasien adalah?',
    o: [
      'Hangatkan botol, miring, tarik daun telinga, tekan tragus & diam 5 mnt',
      'Masukkan ujung pipet sejauh-jauhnya hingga menyentuh gendang telinga',
      'Teteskan langsung sekaligus 1 botol obat dalam satu kali pemakaian',
      'Bilas dulu dengan air keran mengalir setiap sebelum meneteskan obat',
      'Simpan botol di freezer agar dingin lalu teteskan sambil berdiri tegak',
    ],
    c: 0,
    e: 'Menghangatkan tetes telinga di telapak tangan mencegah refleks kalori pusing/vertigo, sedangkan posisi miring 3–5 menit dengan penekanan lembut tragus memastikan obat mencapai seluruh bagian dalam MAE.',
  },
];

export const THT_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `tht-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
