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
    topic: 'Otitis Eksterna Difusa ("Swimmer’s Ear") — Ciri Klinis & Terapi',
    v: 'Laki-laki 22 tahun datang dengan keluhan nyeri telinga kanan sejak 2 hari setelah berenang, disertai rasa penuh dan pendengaran agak berkurang. Pemeriksaan fisik: nyeri tekan tragus (+), nyeri tarik daun telinga (+), liang telinga luar (MAE) tampak sempit hiperemis difus berbatas tidak tegas disertai sekret encer kehijauan, membran timpani sulit dinilai jelas namun intak. Etiologi tersering dan terapi lini pertamanya adalah?',
    o: [
      'Streptococcus pneumoniae; amoksisilin oral 10 hari tanpa tetes telinga',
      'Pseudomonas aeruginosa (atau S. aureus); pembersihan liang telinga (aural toilet) + obat tetes telinga antibiotik-steroid topikal (mis. Ofloksasin atau Siprofloksasin-deksametason / Polimiksin B-neomisin-hidrokortison jika membran timpani yakin intak!)',
      'Aspergillus niger; langsung pasang tampon telinga 1 minggu',
      'Virus varisela zoster; asiklovir IV',
      'Kolesteatoma; mastoidektomi cito',
    ],
    c: 1,
    e: 'Otitis eksterna difusa (swimmer’s ear) khas dengan nyeri tekan tragus/tarik aurikula, penyempitan MAE difus, paling sering akibat Pseudomonas aeruginosa; diterapi pembersihan sekret dan tetes antibiotik-kortikosteroid topikal.',
  },
  // 02
  {
    topic: 'Otitis Eksterna Sirkumskripta (Furunkel Liang Telinga)',
    v: 'Perempuan 25 tahun mengeluh sangat nyeri di lubang telinga kiri sejak 3 hari setelah sering mengorek telinga dengan jepit rambut. Nyeri bertambah saat mengunyah makanan dan menekan tragus. Otoskopi memperlihatkan benjolan kecil bulat merah menonjol berfluktuasi terlokalisir di sepertiga LUAR (bagian kartilaginosa yang berambut) liang telinga tanpa penyempitan bagian dalam, membran timpani normal. Etiologi bakteri tersering dan terapinya adalah?',
    o: [
      'Pseudomonas aeruginosa; mastoidektomi',
      'Staphylococcus aureus (infeksi folikel rambut/kelenjar sebasea di 1/3 luar MAE); antibiotik topikal (mupirosin/basitrasin) + analgesik ± antibiotik antistafilokokus oral dan insisi drainase jika fluktuasi matang!',
      'Candida albicans; itrakonazol sistemik',
      'Virus herpes; valasiklovir',
      'Haemophilus influenzae; seftriakson',
    ],
    c: 1,
    e: 'Folikel rambut hanya terdapat di sepertiga lateral (kartilaginosa) MAE sehingga furunkel/otitis eksterna sirkumskripta hanya terjadi di 1/3 luar dan hampir selalu disebabkan S. aureus.',
  },
  // 03
  {
    topic: 'Otitis Eksterna Maligna / Nekrotikans (Kegawatan pada Lansia DM)',
    v: 'Laki-laki 68 tahun penderita Diabetes Melitus tidak terkontrol datang dengan nyeri telinga kanan sangat hebat berdenyut terutama malam hari sejak 3 minggu yang tidak membaik dengan tetes telinga biasa, disertai keluar cairan purulen dan wajah kanan mulai mencong (paresis n. VII perifer!). Otoskopi: tampak JARINGAN GRANULASI kemerahan rapuh di dasar sambungan tulang-kartilago liang telinga luar. Etiologi, pencitraan konfirmasi osteomielitis dasar tengkorak, dan terapinya adalah?',
    o: [
      'Aspergillus; cukup salep ketokonazol di rumah',
      'Otitis Eksterna Maligna (Pseudomonas aeruginosa pada lansia DM/imunokompromais); konfirmasi keterlibatan tulang temporal/basis kranii dengan CT scan/MRI, kontrol gula darah ketat, debridemen lokal, dan antibiotik anti-Pseudomonas sistemik jangka panjang (Siprofloksasin IV/oral dosis tinggi atau Seftazidim/Piperasilin-tazobaktam selama 4–6 minggu)!',
      'Otomikosis ringan; irigasi air keran hangat',
      'Otitis media efusi; observasi 3 bulan',
      'Otematoma; aspirasi jarum',
    ],
    c: 1,
    e: 'Otitis Eksterna Maligna adalah infeksi invasif Pseudomonas yang menembus ke tulang temporal/basis kranii (osteomielitis) pada lansia DM dengan tanda khas jaringan granulasi di lantai MAE dan paresis saraf kranial (tersering VII, IX–XII).',
  },
  // 04
  {
    topic: 'Otomikosis (Infeksi Jamur Liang Telinga)',
    v: 'Perempuan 32 tahun mengeluh telinga kiri terasa sangat GATAL hebat, penuh, dan berdengung sejak 2 minggu setelah memakai tetes telinga antibiotik-steroid berkepanjangan. Otoskopi menunjukkan massa hifa halus basah seperti kertas koran basah / kapas berbercak spora kehitaman ("black fungal debris") atau putih kekuningan menempel di dinding MAE. Etiologi dan tata laksananya adalah?',
    o: [
      'Pseudomonas aeruginosa; tambah tetes antibiotik-steroid lagi',
      'Otomikosis (tersering Aspergillus niger yang tampak bintik hitam, atau Candida albicans putih keju); bersihkan debris jamur teliti dengan suction/aural toilet kering (hindari irigasi basah bila curiga perforasi!), hentikan antibiotik/steroid topikal, dan beri tetes antijamur topikal (Klotrimazol 1%, Mikonazol, atau Asam asetat 2%)!',
      'Staphylococcus aureus; insisi drainase',
      'Kolesteatoma; timpanomastoidektomi',
      'Serumen obturan; ekstraksi paksa',
    ],
    c: 1,
    e: 'Otomikosis khas menimbulkan pruritus telinga dominan (dibanding nyeri hebat pada bakteri) dan gambaran filamen hifa berspora hitam (Aspergillus niger) atau putih (Candida); pembersihan mekanis menyeluruh plus klotrimazol topikal adalah kunci kesembuhan.',
  },
  // 05
  {
    topic: 'Herpes Zoster Otikus (Sindrom Ramsay Hunt)',
    v: 'Laki-laki 54 tahun datang dengan nyeri terbakar hebat di telinga kanan sejak 3 hari disertai munculnya gerombolan vesikel merah di daun telinga dan liang telinga kanan (konka/meatus), wajah kanan lumpuh tidak bisa menutup mata & dahi kanan tidak bisa berkerut (paresis n. VII perifer), serta vertigo dan tinitus. Diagnosis dan terapi terbaik yang ideal dimulai < 72 jam adalah?',
    o: [
      'Bell palsy idiopatik; kortikosteroid saja tanpa antivirus',
      'Sindrom Ramsay Hunt (Herpes Zoster Otikus akibat reaktivasi VZV di ganglion genikulatum); Antivirus dosis zoster (Asiklovir 5×800 mg atau Valasiklovir 3×1.000 mg selama 7–10 hari) DIKOMBINASI dengan Kortikosteroid oral (Prednison tapering) + pelindung kornea mata (air mata buatan/plester malam)!',
      'Otitis eksterna difusa; ofloksasin tetes telinga saja',
      'Otitis media akut; amoksisilin',
      'Perikondritis aurikula; insisi kartilago',
    ],
    c: 1,
    e: 'Sindrom Ramsay Hunt adalah trias otalgia hebat, vesikel herpetik di aurikula/MAE, dan paresis fasialis perifer ipsilateral (sering + gangguan n. VIII); prognosis lebih buruk daripada Bell palsy sehingga kombinasi Asiklovir/Valasiklovir + Prednison dini sangat krusial.',
  },
  // 06
  {
    topic: 'Otematoma (Hematoma Aurikula / "Cauliflower Ear") & Perikondritis',
    v: 'Pegulat pria 21 tahun datang 6 jam setelah daun telinga kirinya terbentur keras saat latihan. Daun telinga tampak bengkak berfluktuasi berwarna merah-keunguan di bagian skafa-antiheliks depan, lipatan tulang rawan hilang, nyeri tekan sedang. Mengapa benjolan ini TIDAK boleh dibiarkan atau hanya dikompres saja tanpa evakuasi segera?',
    o: [
      'Akan pecah menjadi karsinoma sel skuamosa dalam 2 minggu',
      'Darah yang terperangkap antara perikondrium dan kartilago memutuskan pasokan darah kartilago aurikula sehingga cepat memicu nekrosis tulang rawan, infeksi perikondritis, dan deformitas permanen telinga kembang kol ("cauliflower ear"); wajib insisi/aspirasi steril evakuasi darah + balut tekan bolster/jahit tekan menempelkan kembali perikondrium ke kartilago + antibiotik profilaksis!',
      'Menyebabkan tuli saraf bilateral total dalam 1 jam',
      'Karena merupakan furunkel di 1/3 luar MAE',
      'Cukup beri tetes telinga klotrimazol',
    ],
    c: 1,
    e: 'Kartilago aurikula tidak memiliki pembuluh darah sendiri melainkan diberi nutrisi oleh perikondrium; otematoma memisahkan perikondrium dari kartilago sehingga butuh evakuasi + penekanan (bolster dressing) segera untuk mencegah nekrosis cauliflower ear.',
  },
  // 07
  {
    topic: 'Perikondritis Aurikula Akut (Tindik Tulang Rawan Telinga Atas)',
    v: 'Remaja 18 tahun datang dengan daun telinga kanan sangat merah, bengkak, panas, dan nyeri hebat sejak 4 hari setelah melakukan tindik di bagian tulang rawan atas daun telinga (high ear piercing). Pemeriksaan: pembengkakan merah meluas di seluruh bagian bertulang rawan aurikula, NAMUN uniknya bagian cuping bawah telinga (lobulus yang hanya berisi lemak tanpa kartilago) TAMPAK BEBAS NORMAL! Diagnosis dan terapi antibiotik pilihannya adalah?',
    o: [
      'Selulitis kulit superfisial biasa (justru selulitis selalu melibatkan lobulus telinga juga!); cukup salep hidrokortison',
      'Perikondritis aurikula (khas menyelamatkan lobulus telinga; patogen utama Pseudomonas aeruginosa & S. aureus); berikan antibiotik sistemik anti-Pseudomonas (Siprofloksasin oral/IV atau sefalosporin antipseudomonal) + lepas anting + insisi drainase bila sudah terbentuk abses subperikondrial!',
      'Otomikosis; klotrimazol tetes',
      'Dermatitis kontak alergi; antihistamin saja',
      'Otematoma traumatik murni',
    ],
    c: 1,
    e: 'Tanda patognomonik Perikondritis vs Selulitis aurikula: perikondritis HANYA menyerang area berkartilago dan selalu MENYELAMATKAN lobulus ("lobule sparing"), paling sering akibat Pseudomonas pascatindik/trauma/luka bakar.',
  },
  // 08
  {
    topic: 'Serumen Obturan & Pilihan Pelunak Serumen vs Ekstraksi',
    v: 'Laki-laki 45 tahun datang mengeluh telinga kiri mendadak terasa penuh tersumbat dan pendengaran berkurang setelah mandi/berenang (serumen kering mengembang menyerap air!). Otoskopi: tampak massa kuning-kecokelatan keras padat menyumbat total liang telinga kiri. Kapan irigasi air hangat (spuling) KONTRAINDIKASI mutlak dan langkah aman pada serumen keras menempel tersebut adalah?',
    o: [
      'Lakukan spuling air dingin bertekanan tinggi pada semua pasien tanpa memeriksa riwayat telinga',
      'Irigasi KONTRAINDIKASI bila terdapat riwayat atau kecurigaan PERFORASI membran timpani, otitis media supuratif kronis (OMSK), atau tabung ventilasi (grommet)! Untuk serumen keras dapat dilunakkan terlebih dahulu dengan tetes serumenolitik (Karbogliserin 10% / Natrium dokusat / minyak zaitun/H₂O₂ 3%) selama beberapa hari lalu diekstraksi dengan pengait/kuret serumen atau suction di bawah visualisasi langsung!',
      'Korek dalam memakai cotton bud kapas setiap pagi',
      'Tetesi alkohol 96% tiap jam',
      'Berikan amoksisilin oral 7 hari agar serumen larut',
    ],
    c: 1,
    e: 'Jangan pernah mengirigasi telinga jika membran timpani dicurigai perforasi, ada riwayat operasi telinga/grommet, atau otitis eksterna aktif; serumen keras dilunakkan dulu dengan karbogliserin sebelum pengangkatan dengan kait/suction.',
  },
  // 09
  {
    topic: 'Benda Asing Serangga Hidup vs Biji-Bijian Kering di Liang Telinga',
    v: 'Dua pasien berbeda datang ke IGD: Pasien A kemasukan kecoa kecil yang masih hidup meronta-ronta di liang telinga kanan (sangat nyeri menggelegar), sedangkan Pasien B anak usia 4 tahun memasukkan biji kacang hijau kering ke telinga kirinya (membran timpani keduanya diperkirakan utuh). Penanganan awal yang TEPAT untuk masing-masing pasien secara berurutan adalah?',
    o: [
      'Pasien A langsung ditarik hidup-hidup pakai pinset sambil serangga menggigit; Pasien B langsung disemprot air banyak',
      'Pasien A (serangga hidup): MATIKAN serangga terlebih dahulu dengan meneteskan minyak mineral/baby oil/gliserin/lidokain 2% ke liang telinga hingga tenang tidak bergerak baru diekstraksi dengan forsep aligator/suction; Pasien B (biji nabati higroskopis): JANGAN diirigasi air karena biji akan menyerap air lalu membengkak terjepit makin keras — keluarkan secara mekanis memakai pengait/hook melewati belakang biji atau forsep!',
      'Keduanya wajib disemprot spuling air hangat bertekanan tinggi',
      'Pasien A ditetesi air garam; Pasien B diberi antibiotik tetes menunggu biji berkecambah',
      'Keduanya langsung dioperasi mastoidektomi di ruang bedah saraf',
    ],
    c: 1,
    e: 'Aturan emas benda asing telinga: (1) Serangga hidup harus dimatikan dulu (minyak mineral/lidokain, asalkan bukan perforasi MT), (2) Benda organik/biji nabati dan baterai kancing TIDAK BOLEH kena air/irigasi, (3) Baterai kancing adalah kedaruratan ekstraksi segera karena nekrosis likuefaksi cepat!',
  },
  // 10
  {
    topic: 'Otitis Media Akut (OMA) — 5 Stadium & Tata Laksana Tepat Tiap Stadium',
    v: 'Anak laki-laki 4 tahun dibawa ibunya karena rewel menangis kesakitan telinga kanan hebat disertai demam 39°C sejak tadi malam pasca batuk pilek 4 hari. Otoskopi telinga kanan: membran timpani tampak sangat hiperemis, menonjol ke arah luar ("bulging"), refleks cahaya menghilang, belum ada cairan keluar dari telinga. Stadium OMA anak ini dan tindakan terbaik selain antibiotik Amoksisilin dosis tinggi + antipiretik adalah?',
    o: [
      'Stadium Oklusi Tuba (membran timpani retraksi suram; terapi dekongestan tetes hidung + observasi)',
      'Stadium Supurasi (bulging membran timpani); jika nyeri hebat, demam tinggi toksik, atau ancaman komplikasi dapat dilakukan Miringotomi (insisi kecil di kuadran anteroinferior atau posteroinferior membran timpani yang aman) bersamaan dengan Amoksisilin oral!',
      'Stadium Hiperemis / Presupurasi (hanya pembuluh darah MT melebar merah tanpa bulging)',
      'Stadium Perforasi (cairan mukopurulen sudah keluar dan nyeri anak mendadak turun lega!)',
      'Stadium Resolusi',
    ],
    c: 1,
    e: 'Lima stadium OMA berurutan: (1) Oklusi tuba (MT retraksi), (2) Hiperemis/Presupurasi (MT merah melebar pembuluh darah), (3) Supurasi (eksudat purulen mendorong MT menonjol/bulging + nyeri/demam puncak → miringotomi + antibiotik!), (4) Perforasi (ruptur MT keluar sekret → nyeri/demam mereda → cuci telinga H₂O₂ 3% + tetes ofloksasin), (5) Resolusi.',
  },
  // 11
  {
    topic: 'OMA Stadium Perforasi — Pilihan Tetes Telinga & Higiene Telinga Aman',
    v: 'Melanjutkan kasus OMA anak usia 4 tahun: malam harinya tiba-tiba keluar cairan kekuningan-kehijauan dari telinga kanan anak tersebut, dan pagi ini panasnya turun serta anak tampak jauh lebih tenang tidak menangis kesakitan lagi. Otoskopi setelah dibersihkan menunjukkan perforasi kecil sentral di kuadran bawah membran timpani dengan sekret berdenyut. Pilihan obat tetes telinga yang AMAN (non-ototoksik) beserta terapi sistemiknya adalah?',
    o: [
      'Tetes telinga Kloramfenikol + Polimiksin-Neomisin-Gentamisin (berisiko OTOTOKSIK merusak koklea bila masuk lewat perforasi MT!)',
      'Pencucian telinga lembut dengan H₂O₂ 3% selama 3–5 hari, tetes telinga golongan kuinolon yang AMAN pada perforasi MT (Ofloksasin atau Siprofloksasin tetes), DAN lanjutkan antibiotik oral Amoksisilin (80–90 mg/kg/hari bila risiko resisten) selama 7–10 hari!',
      'Irigasi keras dengan air keran setiap pagi',
      'Hanya tetes lidokain benzokain (justru mengiritasi & kontraindikasi pada perforasi MT!)',
      'Langsung operasi timpanoplasti pagi ini juga',
    ],
    c: 1,
    e: 'Golongan aminoglikosida (neomisin, gentamisin, tobramisin) dan polimiksin bersifat ototoksik jika melewati perforasi membran timpani masuk ke telinga tengah/tingkap bundar; hanya kuinolon topikal (Ofloksasin/Siprofloksasin) yang aman bagi telinga dengan perforasi MT.',
  },
  // 12
  {
    topic: 'Otitis Media Efusi (OME / "Glue Ear") pada Anak dengan Hipertrofi Adenoid',
    v: 'Anak laki-laki 6 tahun dibawa orang tuanya karena guru melaporkan anak tampak sering tidak mendengar bila dipanggil pelan di kelas dan selalu menyalakan volume TV sangat keras sejak 3 bulan terakhir — TANPA keluhan demam, tanpa nyeri telinga (otalgia), dan tanpa keluar cairan dari telinga! Anak sering tidur mengorok dan bernapas lewat mulut. Otoskopi: membran timpani utuh tampak suram kekuningan dengan gelembung udara/garis batas cairan ("air-fluid level") di belakang gendang telinga serta retraksi ringan. Timpanometri menunjukkan kurva tipe B datar (flat). Diagnosis dan penatalaksanaannya adalah?',
    o: [
      'OMSK tipe bahaya; mastoidektomi radikal segera',
      'Otitis Media Efusi (OME); evaluasi hipertrofi adenoid/rinitis alergi, observasi aktif ("watchful waiting") selama 3 bulan karena banyak sembuh spontan, dan bila menetap > 3 bulan disertai gangguan pendengaran bilateral (> 25–40 dB) atau keterlambatan bicara dilakukan Miringotomi + Pemasangan Tabung Ventilasi (Grommet) ± Adenoidektomi!',
      'OMA stadium supurasi; beri amoksisilin 3 minggu (antibiotik & steroid/dekongestan tidak direkomendasikan rutin jangka panjang untuk OME tanpa infeksi akut!)',
      'Presbikusis dini',
      'Otomikosis berat',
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
      'Pasien X: OMSK Tipe Aman / Tubotimpanik (perforasi sentral pars tensa, tanpa kolesteatoma; terapi konservatif aural toilet + tetes ofloksasin saat fase aktif lalu timpanoplasti elektif bila kering); Pasien Y: OMSK Tipe Bahaya / Atikoantral dengan KOLESTEATOMA (perforasi atik/marginal; TERAPI MUTLAK PEMBEDAHAN Mastoidektomi untuk mengeradikasi kolesteatoma dan mencegah komplikasi intrakranial!)',
      'Keduanya cukup diberi amoksisilin 5 hari',
      'Pasien X adalah otomikosis; Pasien Y adalah OMA stadium resolusi',
      'Keduanya merupakan otitis eksterna difusa',
    ],
    c: 1,
    e: 'Pembeda kritis OMSK: Tipe Aman = perforasi sentral di pars tensa tanpa kolesteatoma (risiko komplikasi intrakranial sangat rendah); Tipe Bahaya = perforasi marginal/atik (pars flaksida) disertai KOLESTEATOMA (epitel skuamosa berkeratin yang merusak tulang secara enzimatik/tekanan → wajib operasi mastoidektomi!).',
  },
  // 14
  {
    topic: 'Mastoiditis Akut Koalesen sebagai Komplikasi OMA/OMSK',
    v: 'Anak 7 tahun yang 2 minggu lalu mengalami OMA tidak tuntas tiba-tiba mengalami demam tinggi lagi, nyeri hebat di belakang telinga kanan, daun telinga kanan tampak terdorong ke depan dan ke bawah ("protruding ear / aurikula terdorong anteroinferior"), lipatan belakang telinga menghilang dengan pembengkakan merah berfluktuasi dan nyeri ketok/tekan pada prosesus mastoideus, disertai turunnya dinding posterior-superior liang telinga pada otoskopi. Diagnosis kegawatan dan langkah penanganannya adalah?',
    o: [
      'Otematoma ringan; kompres es di rumah',
      'Mastoiditis Akut (dengan suspek abses subperiosteal retroaurikular); rawat inap, CT scan tulang temporal dengan kontras (menyingkirkan trombosis sinus lateral / abses otak / meningitis!), antibiotik spektrum luas IV (seftriakson/vankomisin atau sefotaksim+klindamisin), miringotomi drainase, dan Mastoidektomi bila abses subperiosteal atau gagal respons 48 jam!',
      'Perikondritis aurikula biasa; siprofloksasin tablet rawat jalan',
      'Parotitis mumps (parotitis mendorong lobulus ke atas-belakang dan mengisi sulkus mandibula, bukan di belakang tulang mastoid!)',
      'Furunkel liang telinga luar',
    ],
    c: 1,
    e: 'Mastoiditis akut (komplikasi ekstrakranial tersering OMA) khas mendorong aurikula ke anteroinferior dengan eritema/fluktuasi retroaurikular dan hilangnya sulkus retroaurikular; butuh antibiotik IV, pencitraan CT menyingkirkan komplikasi intrakranial, serta drainase/mastoidektomi.',
  },
  // 15
  {
    topic: 'Komplikasi Intrakranial OMSK dengan Kolesteatoma (Abses Otak / Meningitis / Tromboflebitis)',
    v: 'Laki-laki 30 tahun dengan riwayat telinga kiri keluar cairan berbau busuk bertahun-tahun (OMSK tipe bahaya) dibawa ke IGD dengan demam tinggi, nyeri kepala hebat progresif, muntah proyektil, kaku kuduk (+), serta kelemahan sisi tubuh kanan dan papiledema pada funduskopi. CT scan kepala dengan kontras menunjukkan lesi hipodens berdinding menyangat cincin ("ring-enhancing lesion") tunggal besar di lobus temporalis kiri berdekatan dengan tegmen timpani mastoid yang tererosi. Diagnosis komplikasi intrakranial paling klasik akibat perluasan OMSK adalah?',
    o: [
      'Stroke iskemik lakunar',
      'Abses Otak Otogenik (tersering di lobus temporalis atau serebelum melalui erosi tegmen timpani / sinus sigmoid — JANGAN langsung pungsi lumbal bila sudah ada tanda herniasi/papiledema dan massa pada CT!); tangani kolaborasi bedah saraf & THT dengan antibiotik IV menembus sawar darah otak (Seftriakson + Metronidazol ± Vankomisin), dekompresi/aspirasi abses otak, serta mastoidektomi setelah stabil!',
      'Otitis eksterna difusa ringan',
      'Tumor hipofisis',
      'Migrain dengan aura',
    ],
    c: 1,
    e: 'Kolesteatoma merusak tulang tegmen timpani (menembus ke fosa kranii media → abses lobus temporalis / meningitis) atau tulang di atas sinus sigmoid (fosa posterior → tromboflebitis sinus lateralis / abses serebelum); antibiotik IV spektrum anaerob-aerob dan evakuasi abses + eradikasi mastoid adalah standar.',
  },
  // 16
  {
    topic: 'Fistula Labirin (Tes Fistula Positif pada Kolesteatoma)',
    v: 'Seorang pasien OMSK tipe bahaya mengeluh setiap kali membersihkan telinganya atau saat menekan tragus telinga kiri masuk ke liang telinga, ia mendadak merasakan pusing berputar hebat sesaat ("vertigo") disertai gerakan bola mata menyentak (nistagmus ke arah telinga yang sakit) pada pemeriksaan otoskop pneumatik (Uji Fistula POSITIF / Hennebert sign). Kelainan anatomis erosi kolesteatoma ini paling sering terjadi pada struktur telinga dalam apa?',
    o: [
      'Koklea bagian apeks',
      'Kanalis semisirkularis LATERALIS / horizontalis (karena posisinya paling menonjol langsung ke kavum timpani/aditus ad antrum sehingga paling rentan tererosi oleh kolesteatoma menjadi fistula labirin!)',
      'Nervus olfaktorius',
      'Tuba Eustachius bagian faringeal',
      'Membran tektoria',
    ],
    c: 1,
    e: 'Erosi kanalis semisirkularis lateralis oleh kolesteatoma menyebabkan perubahan tekanan udara di MAE (otoskop pneumatik/tekan tragus) langsung diteruskan ke perilimf/endolimf labirin → vertigo dan nistagmus mendadak (Tanda Fistula positif) dan merupakan indikasi operasi mastoidektomi segera.',
  },
  // 17
  {
    topic: 'Miringitis Bulosa ("Bullous Myringitis")',
    v: 'Laki-laki 28 tahun datang setelah flu berat mengeluh nyeri telinga kanan SANGAT HEBAT menusuk secara mendadak. Otoskopi: tampak satu atau beberapa gelembung lenting berisi cairan jernih agak hemoragik (bula) menonjol langsung di permukaan membran timpani sendiri tanpa penyempitan MAE. Etiologi klasik dahulu sering dikaitkan dengan Mycoplasma pneumoniae (meski kini patogen tersering tetap virus/bakteri OMA seperti S. pneumoniae/H. influenzae). Diagnosisnya adalah?',
    o: [
      'Otomikosis bulosa',
      'Miringitis bulosa (Bullous myringitis — terapi analgesik adekuat + antibiotik empiris OMA seperti amoksisilin atau makrolid bila dicurigai Mycoplasma; hindari memecahkan bula secara paksa tanpa indikasi karena risiko perforasi atau infeksi sekunder kecuali nyeri ekstrem!)',
      'Kolesteatoma kongenital',
      'Herpes zoster otikus (vesikel terletak di aurikula/MAE disertai paresis VII!)',
      'Timpano-sklerosis',
    ],
    c: 1,
    e: 'Miringitis bulosa ditandai bula hemoragik/serosa menyakitkan di lapisan epitel luar membran timpani (nyeri mereda cepat bila bula pecah spontan keluar cairan berdarah ringan tanpa merusak telinga dalam); ditangani analgesia dan antibiotik empiris.',
  },
  // 18
  {
    topic: 'Timpanosklerosis (Plak Putih Kapur pada Membran Timpani)',
    v: 'Pada pemeriksaan otoskopi rutin seorang pasien berusia 40 tahun yang pernah sering mengalami infeksi telinga masa kecil tanpa keluhan aktif saat ini, tampak bercak putih mengilap berbatas tegas berbentuk seperti tapal kuda di kuadran anterior-posterior membran timpani yang utuh, tidak rapuh, tidak berbau, dan pendengaran pasien normal atau hanya tuli konduktif sangat ringan. Temuan kalsifikasi jinak lapisan fibrosa membran timpani pasca-radang lama ini disebut?',
    o: [
      'Kolesteatoma ganas atik',
      'Timpanosklerosis / Miringosklerosis (plak hialinisasi/kalsifikasi jinak di lamina propria membran timpani akibat riwayat otitis media berulang atau pemasangan grommet dahulu — tidak membutuhkan operasi bila tidak menyebabkan fiksasi tulang pendengaran!)',
      'Otomikosis Candida',
      'Benda asing kapur',
      'OMA stadium supurasi',
    ],
    c: 1,
    e: 'Miringosklerosis/timpanosklerosis adalah deposisi kalsium hialin putih kapur pada membran timpani utuh pasca-inflamasi lama (sering tanpa gejala; jangan keliru mengiranya sebagai kolesteatoma putih di balik perforasi atik/marginal!).',
  },
  // 19
  {
    topic: 'Perforasi Membran Timpani Traumatik (Tamparan / Ledakan / Cotton Bud)',
    v: 'Perempuan 24 tahun datang 3 jam setelah tertampar telapak tangan tepat mengenai telinga kirinya (atau tidak sengaja menusuk telinga dengan cotton bud). Ia mengeluh nyeri sesaat, berdengung, sedikit berdarah di liang telinga, dan agak kurang dengar. Otoskopi: tampak robekan membran timpani berbentuk celah linier tajam bertepi bekuan darah kecil, tidak ada tanda infeksi atau vertigo hebat/nistagmus. Sikap penanganan yang benar adalah?',
    o: [
      'Langsung lakukan miringoplasti bedah malam ini juga dan spuling air hangat',
      'KONSERVATIF: JANGAN dikorek atau disemprot/diirigasi air dan TIDAK perlu tetes telinga antibiotik kecuali ada kontaminasi kotor/infeksi! Jaga telinga tetap KERING mutlak saat mandi (sumbat kapas beroles vaselin saat mandi, hindari berenang dan jangan meniup hidung keras), serta evaluasi ulang 4–8 minggu karena ~80–90% perforasi traumatik kecil menutup spontan!',
      'Pasang tampon basah di telinga 2 minggu',
      'Berikan aminoglikosida tetes telinga 3×5 tetes',
      'Lakukan mastoidektomi segera',
    ],
    c: 1,
    e: 'Mayoritas besar perforasi membran timpani akibat trauma tumpul (tamparan/barotrauma/tusukan bersih) sembuh spontan dalam 1–3 bulan asalkan liang telinga dijaga tetap kering tanpa irigasi/tetes telinga ototoksik; timpanoplasti dipertimbangkan hanya bila gagal menutup > 3 bulan.',
  },
  // 20
  {
    topic: 'Barotrauma Telinga Tengah (Aerotitis Media Saat Pesawat Mendarat)',
    v: 'Laki-laki 33 tahun naik pesawat terbang saat sedang pilek berat hidung tersumbat. Ketika pesawat mulai turun hendak mendarat, ia merasakan nyeri menusuk hebat dan telinga kanan terasa tersumbat penuh disertai penurunan pendengaran. Otoskopi: membran timpani retraksi tajam hiperemis dengan efusi serohemoragik di kavum timpani. Mengapa barotrauma telinga paling sering terjadi saat pesawat TURUN (descent) bukan saat naik, dan cara pencegahannya?',
    o: [
      'Saat pesawat naik tekanan kabin meningkat drastis menghancurkan gendang telinga',
      'Saat pesawat TURUN tekanan udara luar kabin meningkat cepat sehingga mendorong/mengempeskan bagian membranosa tuba Eustachius menutup rapat ("flutter-valve effect"); bila mukosa tuba bengkak karena pilek, udara gagal masuk ke telinga tengah sehingga terjadi vakum negatif hebat! Pencegahan: gunakan dekongestan nasal/oral sebelum terbang/mendarat bila pilek, mengunyah permen/menelan, atau manuver Toynbee/Valsalva lembut saat turun!',
      'Akibat infeksi jamur di pesawat',
      'Harus memecahkan gendang telinga sebelum naik pesawat',
      'Cukup tutup kedua telinga rapat dengan air hangat',
    ],
    c: 1,
    e: 'Tuba Eustachius mudah mengeluarkan tekanan berlebih secara pasif saat pesawat naik (tekanan kabin turun), tetapi saat pesawat mendarat tekanan luar meningkat dan mengunci muara nasofaring tuba yang edema sehingga perlu penyeimbangan aktif (menelan/Valsalva lembut/dekongestan).',
  },
  // 21
  {
    topic: 'Kegawatan Anak: Benda Asing Baterai Kancing (Button Battery) di Liang Telinga',
    v: 'Anak perempuan 3 tahun terlihat memasukkan benda bulat pipih mengilap logam berdiameter 8 mm dari mainan jam tangan ke dalam liang telinga kanannya 1 jam lalu. Mengapa benda asing "baterai kancing" di liang telinga (maupun di hidung/esofagus) merupakan KEDARURATAN EKSTRAKSI SEGERA dibanding manik plastik biasa?',
    o: [
      'Karena bisa memicu alergi ringan setelah 2 minggu',
      'Karena kontak baterai kancing dengan kelembapan mukosa/serumen segera menciptakan arus listrik mikro yang memicu elektrolisis menghasilkan ion hidroksida basa kuat → NEKROSIS LIKUEFAKSI JARINGAN DALAM HITUNGAN JAM (merusak kulit MAE, perforasi membran timpani, osikula, hingga paresis n. fasialis!) — harus diekstraksi SEGERA dalam kondisi kering tanpa tetes air/irigasi apapun!',
      'Karena baterai akan meledak keras seperti petasan',
      'Karena cukup ditetesi air agar baterainya mati',
      'Bisa ditunggu kontrol 1 minggu lagi di poli',
    ],
    c: 1,
    e: 'Baterai kancing di hidung, telinga, atau esofagus menyebabkan luka bakar kimiawi basa dan nekrosis jaringan sangat cepat dalam beberapa jam; JANGAN ditetesi cairan/irigasi (justru mempercepat hantaran listrik!) melainkan ekstraksi mekanis darurat secepat mungkin.',
  },
  // 22
  {
    topic: 'Abses Bezold dan Abses Citelli (Komplikasi Ekstrakranial Mastoiditis Lanjut)',
    v: 'Seorang pasien dengan mastoiditis koalesen lanjut tidak diobati mengalami pembengkakan nyeri tekan dan tortikolis yang menjalar ke LEHER bagian atas sepanjang otot sternokleidomastoideus (karena pus menembus ujung/tip korteks medial mastoid di insisura digastrika). Komplikasi abses leher khas asal mastoid ini disebut?',
    o: [
      'Angina Ludwig',
      'Abses Bezold (pus menembus tip mastoid medial ke dalam selubung otot sternokleidomastoideus di leher — sedangkan bila menembus ke posterior arah oksipital disebut Abses Citelli, dan bila ke akar zigoma disebut Abses Luc!)',
      'Abses peritonsil (Quinsy)',
      'Kista duktus tiroglosus',
      'Limfoma Hodgkin',
    ],
    c: 1,
    e: 'Abses Bezold terjadi ketika infeksi mastoiditis merusak tulang tip mastoid di medial sehingga nanah turun ke jaringan lunak leher di bawah m. sternokleidomastoideus.',
  },
  // 23
  {
    topic: 'Sindrom Gradenigo (Petrositis Apeks Tulang Temporal)',
    v: 'Pasien dengan otitis media akut/kronis yang tidak membaik datang dengan trias gejala sangat khas: (1) otore/nyeri telinga berlanjut, (2) nyeri hebat dalam di sekitar belakang bola mata dan wajah atas sisi yang sama (iritasi n. V/trigeminal di ganglion Gasserian), serta (3) penglihatan ganda (diplopia) karena tidak mampu melirik ke arah lateral (paresis nervus VI / abdusens yang melintasi kanalis Dorello dekat apeks petrosa!). Trias klasik ini disebut?',
    o: [
      'Sindrom Ramsay Hunt',
      'Sindrom Gradenigo (Petrositis / osteomielitis apeks petrosa tulang temporal)',
      'Sindrom Meniere',
      'Sindrom Horner',
      'Sindrom Tolosa-Hunt',
    ],
    c: 1,
    e: 'Trias Sindrom Gradenigo (otore + nyeri retro-orbital/wajah cabang n. V + parese n. VI abdusens lateral) menandakan penyebaran infeksi telinga tengah/mastoid hingga sel-sel udara apeks petrosa tulang temporal yang butuh antibiotik IV dan drainase bedah.',
  },
  // 24
  {
    topic: 'Kegunaan Anatomi Tuba Eustachius: Mengapa Anak Jauh Lebih Rentan OMA Dibanding Dewasa?',
    v: 'Seorang ibu bertanya mengapa anak balitanya usia 2 tahun hampir setiap kali batuk pilek sering diikuti infeksi telinga tengah (OMA), sedangkan ia sendiri jarang mengalaminya. Penjelasan anatomi tuba Eustachius pada bayi/anak dibandingkan orang dewasa yang benar adalah?',
    o: [
      'Tuba anak jauh lebih panjang, vertikal tajam, dan sangat sempit kaku',
      'Pada bayi dan anak kecil, tuba Eustachius berukuran LEBIH PENDEK, LEBIH LEBAR, dan posisinya LEBIH HORIZONTAL (~10 derajat dibanding ~45 derajat pada dewasa) serta jaringan limfoid adenoid sering membesar dekat muaranya, sehingga bakteri dan mukus dari nasofaring sangat mudah naik ke kavum timpani saat ISPA atau minum susu sambil telentang datar!',
      'Anak kecil tidak memiliki membran timpani yang tertutup',
      'Karena anak kecil memiliki kolesteatoma bawaan pada 90% kasus',
      'Karena tuba anak langsung berhubungan dengan esofagus',
    ],
    c: 1,
    e: 'Karakteristik tuba Eustachius anak yang pendek, lebar, dan datar (horizontal) mempermudah refluks sekret nasofaring ke telinga tengah selama ISPA atau menyusu posisi datar.',
  },
  // 25
  {
    topic: 'Keratosis Obturans vs Kolesteatoma Liang Telinga Eksterna',
    v: 'Perempuan 29 tahun dengan riwayat bronkiektasis dan sinusitis kronis datang dengan nyeri telinga tumpul hebat dan kurang dengar konduktif. Otoskopi menemukan sumbatan massa keratin putih sangat keras padat yang memenuhi seluruh lumen tulang liang telinga luar bagian dalam hingga memperlebar kanal secara konsentris dengan hiperemia kulit di bawahnya (TANPA ada erosi fokal tulang setempat atau perforasi MT seperti kolesteatoma, dan sering bilateral!). Kondisi ini disebut?',
    o: [
      'Furunkel 1/3 luar',
      'Keratosis Obturans (akumulasi deskuamasi epitel keratin liang telinga luar yang menyumbat penuh MAE — butuh pengangkatan hati-hati di bawah mikroskop/anestesi dan pembersihan berkala karena mudah kambuh!)',
      'Otomikosis Aspergillus',
      'Serumen lunak biasa',
      'Exostosis ("Surfer’s ear")',
    ],
    c: 1,
    e: 'Keratosis obturans adalah penumpukan sumbat keratin berlapis di dalam MAE yang menyebabkan nyeri tajam dan tuli konduktif dengan pelebaran lumen MAE tanpa invasi/erosi fokal tulang seperti pada kolesteatoma liang telinga eksternal.',
  },
  // 26
  {
    topic: 'Exostosis Liang Telinga ("Surfer’s Ear") vs Osteoma MAE',
    v: 'Laki-laki 36 tahun peselancar air dingin bertahun-tahun datang karena telinga sering terperangkap air dan mudah infeksi setelah berselancar. Otoskopi kedua telinga memperlihatkan beberapa tonjolan tulang padat keras berselaput kulit tipis pucat dengan dasar lebar ("broad-based bilateral smooth bony swellings") di dinding MAE bagian dalam yang mempersempit liang telinga (berbeda dari osteoma soliter bertangkai unilateral). Kondisi jinak akibat paparan air dingin kronis ini adalah?',
    o: [
      'Karsinoma liang telinga',
      'Exostosis liang telinga eksternal ("Surfer’s ear" — umumnya bilateral, multipel, berdasar lebar; cukup konservatif jaga kering/pelindung telinga, atau kanaloplasti bedah hanya bila sumbatan berat berulang mengganggu!)',
      'Furunkel berulang',
      'Otematoma',
      'Kista dermoid',
    ],
    c: 1,
    e: 'Exostosis MAE timbul akibat hiperplasia tulang periosteal oleh iritasi air/angin dingin berulang (umumnya multipel, bilateral, broad-based), berbeda dengan osteoma yang soliter, unilateral, dan bertangkai di sutura timpanomastoid.',
  },
  // 27
  {
    topic: 'Kapan OMA pada Anak >= 2 Tahun Boleh Diobservasi vs Wajib Langsung Antibiotik?',
    v: 'Menurut pedoman AAP (American Academy of Pediatrics) mengenai manajemen Otitis Media Akut tanpa komplikasi, manakah kondisi pasien anak yang WAJIB SEGERA diberikan antibiotik oral (tidak boleh ditunda watchful waiting 48–72 jam)?',
    o: [
      'Anak usia 6 tahun dengan nyeri telinga ringan sepihak, tidak demam (< 38°C), orang tua kooperatif mudah kontrol',
      'Bayi usia < 6 bulan (semua kasus!), anak usia 6–23 bulan dengan OMA bilateral atau gejala berat (otalgia sedang-berat >= 48 jam atau demam >= 39°C), atau anak segala usia dengan OMA disertai otore/perforasi atau gejala toksemia berat!',
      'Semua anak dengan membran timpani agak suram namun tanpa nyeri atau demam sama sekali (OME)',
      'Hanya anak berusia di atas 15 tahun',
      'Anak yang hanya mengalami pilek bening 1 hari dengan MT normal',
    ],
    c: 1,
    e: 'Watchful waiting 48–72 jam hanya aman pada anak >= 2 tahun dengan OMA ringan unilateral tanpa otore/demam tinggi (atau 6–23 bln unilateral ringan) bila kontrol terjamin; bayi < 6 bulan dan semua gejala berat/otorrhea/bilateral usia muda wajib antibiotik segera (Amoksisilin 80–90 mg/kg/hari).',
  },
  // 28
  {
    topic: 'Polip Aural (Jaringan Granulasi/Polip Menutupi Liang Telinga pada OMSK)',
    v: 'Laki-laki 34 tahun dengan riwayat keluar cairan telinga berbau busuk menahun datang mengeluh liang telinganya sekarang seperti tertutup daging merah bertangkai. Pada otoskopi tampak massa daging lunak kemerahan menonjol keluar memenuhi bagian dalam MAE hingga membran timpani tak terlihat. Kesalahan FATAL yang tidak boleh dilakukan oleh dokter umum di Puskesmas terhadap massa polip telinga ini adalah?',
    o: [
      'Merujuk ke dokter spesialis THT untuk evaluasi CT mastoid dan penatalaksanaan telinga tengah',
      'MENARIK / MENGEKSTRAKSI PAKSA polip aural di poliklinik tanpa tahu asalnya (karena polip aural sering kali menempel erat pada tulang pendengaran stapes, kanalis fasialis, atau duramater melalui celah kolesteatoma sehingga tarikan buta dapat menyebabkan labirintitis supuratif, tuli total, paresis fasialis, hingga bocornya CSF!)',
      'Memberikan tetes telinga antibiotik kuinolon sementara menjelang rujukan',
      'Melakukan pemeriksaan tes garpu tala dasar',
      'Membersihkan sekret luar dengan kapas kering lembut',
    ],
    c: 1,
    e: 'Polip aural biasanya tumbuh dari mukosa telinga tengah/mastoid yang meradang kronis (sering menutupi kolesteatoma di belakangnya) dan dapat melekat pada osikula, n. VII, atau labirin — ekstraksi buta di layanan primer sangat berbahaya.',
  },
  // 29
  {
    topic: 'Pemberian Vaksinasi PCV & Influenza dalam Pencegahan OMA Berulang Anak',
    v: 'Orang tua seorang balita yang sudah mengalami 4 episode Otitis Media Akut dalam setahun terakhir bertanya langkah pencegahan terbaik selain menjauhi asap rokok dan tidak memberi susu botol posisi tidur telentang. Dua imunisasi rutin anak yang terbukti paling efektif menurunkan insidensi OMA bakteri berulang adalah?',
    o: [
      'Vaksin Hepatitis A dan Rabies',
      'Vaksin Pneumokokus Konjugat (PCV — menargetkan Streptococcus pneumoniae sebagai penyebab bakteri utama OMA!) dan Vaksin Influenza tahunan (mencegah infeksi virus saluran napas pencetus oklusi tuba!)',
      'Vaksin BCG dan Polio oral saja',
      'Vaksin HPV dan Meningokokus saja',
      'Serum anti-tetanus setiap 6 bulan',
    ],
    c: 1,
    e: 'Tiga bakteri teratas OMA adalah S. pneumoniae, non-typeable H. influenzae, dan Moraxella catarrhalis; vaksinasi PCV, Hib, serta influenza tahunan dan menghindari paparan asap rokok/dot telentang secara signifikan menurunkan rekurensi OMA.',
  },
  // 30
  {
    topic: 'Pilihan Antibiotik Lini Kedua OMA Bila Gagal Amoksisilin atau Alergi Penisilin',
    v: 'Anak 5 tahun dengan OMA supuratif kanan sudah minum Amoksisilin 90 mg/kgBB/hari dengan patuh selama 72 jam namun demam 39°C tetap tinggi dan nyeri telinga masih hebat (atau baru saja mendapat amoksisilin dalam 30 hari terakhir / disertai konjungtivitis purulen — curiga patogen penghasil beta-laktamase seperti H. influenzae atau M. catarrhalis!). Antibiotik oral pengganti lini kedua yang paling tepat adalah?',
    o: [
      'Tetap teruskan amoksisilin biasa dengan dosis dikurangi setengahnya',
      'Amoksisilin-Asam Klavulanat (Co-amoxiclav dosis tinggi komponen amoksisilin 90 mg/kg/hari) — atau Sefuroksim/Sefiksim/Seftriakson IM jika intoleransi/gagal muntah (serta Makrolid/Klindamisin bila alergi penisilin berat anafilaksis!)',
      'Siprofloksasin tablet dosis dewasa pada anak balita',
      'Kloramfenikol tetes mata diminum',
      'Metronidazol tunggal',
    ],
    c: 1,
    e: 'Kegagalan terapi amoksisilin dalam 48–72 jam atau adanya sindrom otitis-konjungtivitis (khas H. influenzae penghasil beta-laktamase) mengharuskan eskalasi ke penghambat beta-laktamase Amoksisilin-Klavulanat atau sefalosporin generasi II/III.',
  },
  // 31
  {
    topic: 'Dermatitis Kontak / Eksema Liang Telinga Kronis (Chronic Otitis Externa)',
    v: 'Perempuan 44 tahun mengeluh kedua liang telinganya terasa sangat gatal kering bersisik berbulan-bulan, kulit liang telinga menebal mengelupas kering tanpa sekret basah bernanah maupun hifa jamur, dan semakin sering kambuh setelah memakai tetes telinga neomisin atau earphone silikon baru. Terapi paling tepat untuk eksema/dermatitis liang telinga kronis non-infeksi ini adalah?',
    o: [
      'Teruskan tetes telinga neomisin selama 6 bulan (Neomisin justru alergen topikal tersering penyebab dermatitis kontak di telinga!)',
      'Hentikan semua pencetus (neomisin/earphone iritan), jaga telinga tetap kering tanpa dikorek, dan oleskan/teteskan KORTIKOSTEROID topikal (mis. salep hidrokortison/triamsinolon atau tetes steroid jangka pendek)!',
      'Lakukan mastoidektomi bilateral',
      'Spuling dengan H₂O₂ pekat setiap hari',
      'Berikan antibiotik IV 14 hari',
    ],
    c: 1,
    e: 'Gatal kronis bersisik kering di MAE tanpa hifa jamur/pus bakteri merupakan otitis eksterna ekzematosa/seboroik/alergi kontak (sering dipicu neomisin atau propilen glikol); hindari pemicu dan terapi kortikosteroid topikal.',
  },
  // 32
  {
    topic: 'Atresia Liang Telinga Kongenital & Mikrotia pada Bayi Baru Lahir',
    v: 'Seorang bayi baru lahir datang dibawa orang tuanya karena daun telinga kanan tampak kecil tidak terbentuk sempurna (mikrotia derajat III) disertai tidak adanya lubang liang telinga kanan (atresia meatus akustikus eksternus), sedangkan telinga kiri tampak normal. Prioritas pemeriksaan dan penanganan PALING AWAL pada masa bayi untuk mencegah keterlambatan bicara adalah?',
    o: [
      'Langsung operasi rekonstruksi plastik daun telinga dan kanaloplasti saat bayi berusia 1 minggu',
      'Segera evaluasi ambang pendengaran KEDUA telinga secara objektif dengan BERA/ASSR hantaran udara dan tulang (memastikan apakah telinga kiri normal serta mengukur fungsi koklea telinga kanan), lakukan pemasangan Alat Bantu Dengar Hantaran Tulang (Bone-Conduction Hearing Aid / BAHA headband) DINI terutama bila bilateral, sedangkan bedah rekonstruksi daun telinga (kartilago iga/Medpor) ditunggu saat usia ~6–10 tahun!',
      'Tunggu sampai anak berusia 12 tahun baru periksa pendengaran pertama kali',
      'Paksa korek membuat lubang telinga dengan jarum di Puskesmas',
      'Tidak perlu evaluasi pendengaran karena pasti bisa bicara normal walau tuli bilateral',
    ],
    c: 1,
    e: 'Pada mikrotia/atresia kongenital, penilaian fungsi koklea dan pendengaran telinga kontralateral dengan BERA harus segera dilakukan dalam bulan-bulan pertama (karena perkembangan bicara kritis < 6 bulan!), sementara operasi rekonstruksi daun telinga ditunggu hingga pertumbuhan tulang rusuk/kartilago cukup (usia >= 6–9 tahun).',
  },
  // 33
  {
    topic: 'Fistula Preaurikular Terinfeksi (Preauricular Sinus / Pit)',
    v: 'Anak perempuan 9 tahun datang dengan keluhan bengkak merah sangat nyeri dan keluar nanah berbau dari sebuah lubang kecil sebesar ujung jarum yang sudah ada sejak lahir tepat di depan atas heliks daun telinga kanannya ("lubang kecil di depan kuping"). Tata laksana fase akut yang benar vs pencegahan kekambuhan definitif adalah?',
    o: [
      'Langsung lakukan eksisi pengangkatan seluruh saluran sinus hari ini juga saat sedang bengkak abses merah menyala (risiko rekurensi dan kerusakan n. fasialis sangat tinggi bila eksisi saat infeksi akut!)',
      'Pada FASE AKUT abses: berikan antibiotik oral antistafilokokus (kloksasilin/sefadoksil/amoksiklav) + insisi drainase lembut/aspirasi pus; setelah radang akut mereda bersih sempurna baru lakukan EKSISI TOTAL (fistulektomi lengkap) saluran sinus preaurikular secara elektif agar tidak kambuh lagi!',
      'Cukup teteskan obat telinga ke dalam lubang tersebut seumur hidup',
      'Tutup lubang secara paksa dengan lem bedah',
      'Lakukan mastoidektomi',
    ],
    c: 1,
    e: 'Sinus/fistula preaurikular berasal dari kegagalan fusi sempurna tuberkel arkus brankialis ke-1 dan ke-2; bila asimtomatik tidak perlu dioperasi, bila menjadi abses akut diterapi antibiotik + drainase lalu fistulektomi elektif setelah infeksi tenang.',
  },
  // 34
  {
    topic: 'Karsinoma Sel Skuamosa Liang Telinga / Daun Telinga vs Basal Cell Carcinoma',
    v: 'Petani laki-laki 65 tahun yang sering terpapar sinar matahari tanpa topi mengeluh sejak 1 tahun lalu muncul luka borok tidak sembuh-sembuh berkrusta mengeras di tepi heliks daun telinga kanan (atau ulkus rapuh mudah berdarah di dalam MAE disertai nyeri hebat dan sekret berdarah pada penderita OMSK puluhan tahun). Tindakan diagnostik pasti dan prinsip tata laksananya adalah?',
    o: [
      'Oleskan salep antibiotik-steroid terus-menerus selama 2 tahun lagi',
      'Biopsi insisi/eksisi lesi kulit heliks atau jaringan MAE untuk menyingkirkan keganasan (Karsinoma Sel Skuamosa / Karsinoma Sel Basal akibat paparan UV atau inflamasi kronis OMSK) diikuti eksisi luas bedah dengan tepi bebas tumor (± diseksi KGB/radioterapi bila menginvasi tulang temporal)!',
      'Lakukan irigasi telinga berulang',
      'Tutup luka dengan perban basah saja',
      'Diagnosis otomikosis',
    ],
    c: 1,
    e: 'Ulkus kronis tak kunjung sembuh di aurikula (khas paparan matahari kronis) maupun massa berdarah nyeri hebat dalam MAE harus dicurigai karsinoma sel basal/skuamosa dan wajib segera dibiopsi.',
  },
  // 35
  {
    topic: 'Paresis Nervus Fasialis (N. VII) Sekunder Akibat OMA (Sering pada Anak)',
    v: 'Anak 6 tahun yang mengalami OMA supuratif akut kanan sejak 2 hari lalu tiba-tiba mengalami kelemahan otot wajah kanan (sudut mulut kiri tertarik, mata kanan tidak menutup rapat, dahi kanan rata tidak berkerut). Mengapa infeksi telinga tengah akut dapat melumpuhkan nervus VII tanpa kolesteatoma, dan apa tindakan segera terbaik?',
    o: [
      'Pasti mengalami stroke batang otak luas',
      'Karena kanalis Fallopii tempat berjalannya N. Fasialis di dinding medial kavum timpani sering memiliki celah tulang bawaan ("dehisensi kongenital") sehingga edema dan toksin bakteri OMA langsung menjalar ke saraf VII; tindakan segera adalah MIRINGOTOMI luas darurat untuk dekompresi pus telinga tengah + antibiotik IV (Seftriakson/Amoksisilin-klavulanat dosis tinggi) + Kortikosteroid sistemik jangka pendek!',
      'Cukup tunggu di rumah 3 minggu',
      'Langsung operasi pengangkatan saraf fasialis',
      'Berikan tetes telinga gentamisin saja',
    ],
    c: 1,
    e: 'Paresis n. VII akibat OMA adalah kedaruratan relatif THT yang membutuhkan drainase segera kavum timpani (miringotomi ± grommet), antibiotik parenteral, dan steroid sistemik (berbeda dengan paresis n. VII pada OMSK dengan kolesteatoma yang mutlak butuh mastoidektomi cito!).',
  },
  // 36
  {
    topic: 'Glomus Timpanikum / Glomus Jugulare (Paraganglioma Telinga Tengah)',
    v: 'Perempuan 45 tahun mengeluh TINITUS PULSATIL (bunyi berdenyut seirama detak jantungnya!) di telinga kiri sejak 1 tahun disertai penurunan pendengaran konduktif progresif. Otoskopi menemukan massa berwarna merah kebiruan berdenyut terlihat di balik kuadran bawah membran timpani yang utuh, dan saat ditekan dengan otoskop pneumatik massa tersebut tampak memucat berhenti berdenyut sesaat ("Brown’s sign positif"!). Langkah pemeriksaan pencitraan yang paling tepat sebelum mengambil tindakan adalah?',
    o: [
      'Langsung biopsi cubit besar melalui gendang telinga di poli tanpa CT/MRI (dapat memicu perdarahan arteri masif tak terkendali!)',
      'Jangan lakukan biopsi di poli maupun miringotomi! Lakukan CT scan tulang temporal dan MRI/MRA kepala-leher untuk mengonfirmasi tumor vaskular jinak Tumor Glomus (Paraganglioma timpanikum/jugulare) sebelum eksisi bedah/radioterapi terencana!',
      'Spuling telinga berulang',
      'Diagnosis OMA hiperemis dan berikan amoksisilin 6 bulan',
      'Berikan itrakonazol oral',
    ],
    c: 1,
    e: 'Tumor Glomus (paraganglioma kaya pembuluh darah) khas bergejala tinitus pulsatil sinkron nadi dan massa merah retrotimpani di balik MT utuh (tanda Brown +); mutlak DILARANG melakukan miringotomi/biopsi poli melainkan pencitraan CT/MRI dahulu.',
  },
  // 37
  {
    topic: 'Telinga Berdengung Sekunder Akibat Disfungsi Sendi Temporomandibular (TMJ Syndrome)',
    v: 'Perempuan 32 tahun mengeluh nyeri tumpul di depan dan di dalam telinga kirinya disertai suara "klik" di rahang saat mengunyah makanan keras dan sakit kepala pelipis. Pemeriksaan otoskopi membran timpani, MAE, dan audiometri nada murni sepenuhnya NORMAL, namun terdapat nyeri tekan tajam pada kapsul sendi tepat di depan tragus saat pasien membuka dan menutup mulut (riwayat sering menggemeretakkan gigi saat tidur/bruxism!). Penyebab paling tepat "otalgia sekunder" ini adalah?',
    o: [
      'OMA stadium awal',
      'Disfungsi Sendi Temporomandibular (TMJ / Sindrom Costen — nyeri alih melalui cabang nervus aurikulotemporalis n. V3; tangani dengan edukasi diet lunak sementara, kompres hangat, OAINS, pelindung gigi malam/night guard, dan relaksasi otot rahang!)',
      'Otitis eksterna maligna',
      'Tumor glomus',
      'Kolesteatoma',
    ],
    c: 1,
    e: 'Hingga 50% keluhan nyeri telinga dengan pemeriksaan otoskopi normal merupakan otalgia rujukan (referred otalgia), tersering dari gangguan TMJ (n. V3), nyeri gigi/impaksi molar (n. V), tonsilitis/faringitis/abses peritonsil (n. IX), atau keganasan faring/laring (n. IX–X — waspada pada perokok tua dengan otalgia unilateral & otoskopi normal!).',
  },
  // 38
  {
    topic: 'Otalgia Rujukan (Referred Otalgia) sebagai Tanda Bahaya Keganasan Faring/Laring',
    v: 'Laki-laki 61 tahun perokok berat dan peminum alkohol datang mengeluh nyeri telinga kanan menetap selama 2 bulan, suara mulai agak serak/sulit menelan ringan, dan terdapat satu benjolan keras tak nyeri di leher kanan atas. Otoskopi telinga kanan dan kiri SEPENUHNYA NORMAL jernih! Apa makna klinis paling penting dari skenario "otalgia dengan otoskopi normal" pada pasien lansia perokok?',
    o: [
      'Pasti hanya gangguan cemas ringan; pulangkan dengan parasetamol',
      'Wajib curiga OTALGIA RUJUKAN akibat keganasan di daerah faring, dasar lidah, tonsil, hipofaring, atau laring supraglotis (melalui persarafan sensorik bersama n. IX Glosofaringeus & n. X Vagus cabang Arnold) — lakukan pemeriksaan THT lengkap termasuk laringoskopi/nasofaringoskopi segera!',
      'Diagnosis otitis media efusi',
      'Cukup cabut gigi geraham sehat',
      'Berikan tetes telinga ofloksasin',
    ],
    c: 1,
    e: 'Nyeri telinga persisten unilateral dengan hasil pemeriksaan telinga normal pada pasien usia lanjut perokok/alkoholik merupakan tanda bahaya klasik keganasan orofaring/hipofaring/laring/nasofaring hingga terbukti bukan lewat endoskopi THT.',
  },
  // 39
  {
    topic: 'Oklusi Tuba Eustachius Akut Pada Rinitis Akut (OMA Stadium 1)',
    v: 'Perempuan 26 tahun baru pilek hidung tersumbat sejak 2 hari lalu datang mengeluh telinga kirinya terasa penuh seperti kemasukan air ("bindeng di telinga") tanpa nyeri hebat dan tanpa demam. Otoskopi: membran timpani masih utuh agak pucat/suram tampak TERTARIK KE DALAM (retraksi — prosesus brevis maleus tampak sangat menonjol dan refleks cahaya memendek/hilang). Diagnosis dan terapinya adalah?',
    o: [
      'OMA stadium supurasi; langsung miringotomi dan seftriakson IV',
      'OMA Stadium Oklusi Tuba (Disfungsi Tuba Eustachius akut); terapi utama menormalkan patensi tuba dengan obat tetes hidung dekongestan (Oksimetazolin maks. 3–5 hari agar tidak rinitis medikamentosa!) atau dekongestan oral/antihistamin-steroid intranasal bila dasar alergi, serta atasi rinitisnya!',
      'OMSK tipe bahaya; mastoidektomi',
      'Otomikosis; klotrimazol',
      'Herpes zoster otikus',
    ],
    c: 1,
    e: 'Pada stadium oklusi tuba, udara di telinga tengah terserap mukosa sehingga tekanan menjadi negatif dan menarik membran timpani masuk ke dalam (retraksi); pembukaan muara tuba di nasofaring lewat dekongestan jangka pendek dan penanganan rinitis memulihkan ventilasi.',
  },
  // 40
  {
    topic: 'Kolesteatoma Kongenital di Balik Membran Timpani Utuh',
    v: 'Anak laki-laki usia 5 tahun tanpa pernah punya riwayat keluar cairan telinga (otore), tanpa riwayat trauma maupun operasi telinga sebelumnya, ditemukan secara tidak sengaja saat pemeriksaan telinga rutin tampak massa bulat putih mutiara ("pearly white mass") terletak di kuadran anterosuperior DI BELAKANG membran timpani yang MASIH UTUH SEMPURNA! Diagnosis yang paling tepat adalah?',
    o: [
      'Timpanosklerosis di lapisan luar gendang telinga',
      'Kolesteatoma Kongenital (terperangkapnya sisa jaringan epitel ektoderm embrional di telinga tengah sejak lahir di balik MT utuh; tetap bersifat destruktif terhadap tulang pendengaran sehingga memerlukan pengangkatan bedah timpanoplasti/mastoidektomi!)',
      'OMA stadium hiperemis',
      'Serumen obturan',
      'Otomikosis Candida',
    ],
    c: 1,
    e: 'Kolesteatoma kongenital ditegakkan bila ditemukan massa keratin putih di balik membran timpani yang utuh tanpa riwayat otore, perforasi, ataupun pembedahan telinga sebelumnya (khas lokasi kuadran anterosuperior).',
  },
  // 41
  {
    topic: 'Indikasi & Fungsi Tabung Ventilasi Telinga (Grommet / Tympanostomy Tube)',
    v: 'Seorang anak dengan Otitis Media Efusi bilateral menetap selama 4 bulan disertai tuli konduktif 35 dB dan keterlambatan bahasa dijadwalkan pemasangan tabung Grommet pada membran timpani. Apa fungsi fisiologis utama tabung kecil tersebut dan perawatan telinga anak selama tabung masih terpasang (rata-rata keluar sendiri dalam 6–18 bulan)?',
    o: [
      'Tabung berfungsi untuk memasukkan air mandi ke telinga tengah',
      'Tabung grommet menggantikan sementara fungsi tuba Eustachius untuk menyeimbangkan tekanan dan mengalirkan udara langsung ke telinga tengah sehingga mukosa pulih dan pendengaran langsung membaik; selama terpasang, hindari masuknya air kotor/sabun bertekanan (pakai sumbat telinga saat berenang dalam air/menyelam)!',
      'Tabung terbuat dari besi permanen yang tidak pernah lepas seumur hidup',
      'Tabung harus diganti setiap minggu di Puskesmas',
      'Tabung mengobati tuli saraf koklea permanen',
    ],
    c: 1,
    e: 'Tabung timpanostomi memventilasi kavum timpani secara langsung, segera memulihkan pendengaran konduktif akibat OME/OMA rekuren; umumnya mengalami ekstrusi spontan dalam 6–18 bulan seiring migrasi epitel membran timpani.',
  },
  // 42
  {
    topic: 'Tanda Klinis Perforasi Membran Timpani Sentral vs Marginal vs Atik',
    v: 'Dalam menggambarkan lokasi perforasi membran timpani untuk menentukan tipe OMSK, perbedaan anatomis paling tepat antara perforasi SENTRAL dengan perforasi MARGINAL adalah?',
    o: [
      'Perforasi sentral selalu mengenai seluruh tulang mastoid tanpa sisa gendang telinga',
      'Perforasi SENTRAL terletak di pars tensa dan masih dikelilingi oleh sisa tepi membran timpani (anulus timpanikus utuh di sekeliling lubang), sedangkan perforasi MARGINAL merusak hingga ke tepi anulus fibrokartilaginosa/sulkus tulang sehingga memudahkan epitel kulit MAE bermigrasi masuk menjadi kolesteatoma (tipe bahaya)!',
      'Perforasi marginal hanya terletak tepat di umbo tengah',
      'Perforasi atik berada di kuadran anteroinferior pars tensa',
      'Semua perforasi pasti menjadi kolesteatoma dalam 3 hari',
    ],
    c: 1,
    e: 'Keutuhan anulus timpanikus di seluruh keliling perforasi menentukan perforasi sentral (aman), sedangkan hilangnya barier anulus di tepi tulang (marginal) atau perforasi di pars flaksida (atik) membuka jalan migrasi epitel menjadi kolesteatoma.',
  },
  // 43
  {
    topic: 'Kegawatan Tromboflebitis Sinus Lateralis (Sinus Sigmoid) Pada OMSK',
    v: 'Laki-laki 28 tahun dengan OMSK tipe bahaya telinga kiri datang dengan demam sangat tinggi naik-turun tajam bergelombang ("picket-fence fever") disertai menggigil hebat setiap hari, sakit kepala, dan nyeri tekan serta edema di atas daerah belakang mastoid tempat keluarnya vena emisaria mastoid ("Griesinger sign positif"!). Diagnosis komplikasi intrakranial fatal yang memicu demam septik ini adalah?',
    o: [
      'Malaria vivax tanpa kaitan telinga',
      'Tromboflebitis Sinus Lateralis / Sinus Sigmoid (infeksi mastoid menjalar ke dinding sinus vena dura menyebabkan trombus septik; konfirmasi MRI/MR venografi + CT kontras, antibiotik IV spektrum luas, dan mastoidektomi membuka & mendrainase area perisinus ± antikoagulan selektif!)',
      'Herpes zoster otikus',
      'Mastoiditis ringan saja',
      'Vertigo BPPV',
    ],
    c: 1,
    e: 'Demam "picket-fence" (melonjak tinggi lalu turun drastis berkeringat disertai rigor bakteremia) plus Griesinger sign (edema/nyeri di belakang mastoid akibat trombosis vena emisaria mastoid) khas untuk tromboflebitis sinus lateralis otogenik.',
  },
  // 44
  {
    topic: 'Cara Memeriksa Otoskopi yang Benar pada Anak vs Dewasa',
    v: 'Untuk meluruskan liang telinga luar (MAE) yang berlekuk agar membran timpani tampak jelas tanpa menyakiti pasien saat pemeriksaan otoskopi, arah tarikan daun telinga (pinna) yang benar pada PASIEN DEWASA dibandingkan BAYI/ANAK KECIL (< 3 tahun) adalah?',
    o: [
      'Pada keduanya ditarik ke bawah dan ke depan',
      'Pada DEWASA daun telinga ditarik ke ATAS dan BELAKANG (posterosuperior); sedangkan pada BAYI/ANAK KECIL (< 3 tahun) ditarik ke BAWAH dan BELAKANG (posteroinferior) karena bagian tulang MAE belum terbentuk penuh sehingga arah kanalnya lebih datar/miring ke bawah!',
      'Pada dewasa ditarik ke bawah; pada bayi ditarik ke atas',
      'Pada dewasa tidak perlu dipegang daun telinganya cukup ditekan tragus keras',
      'Pada bayi gunakan spekulum dewasa terbesar',
    ],
    c: 1,
    e: 'Pada dewasa dua pertiga dalam MAE adalah tulang yang mengarah anteroinferior sehingga penarikan aurikula ke atas-belakang meluruskan saluran; pada bayi tulang timpani belum berkembang baik sehingga MAE ditarik ke bawah-belakang.',
  },
  // 45
  {
    topic: 'Patensi Hidung & Telinga Tengah: Manuver Valsalva vs Manuver Toynbee',
    v: 'Dokter meminta pasien menutup kedua lubang hidung dengan jari sambil MENELAN ludah (tanpa meniup keras!) untuk menilai pergerakan lembut membran timpani pada otoskopi secara fisiologis yang lebih aman bagi tuba Eustachius. Manuver menelan dengan hidung tertutup ini disebut?',
    o: [
      'Manuver Valsalva (meniup udara paksa melawan hidung-mulut tertutup — kontraindikasi saat ISPA akut purulen karena bisa mendorong bakteri nasofaring ke telinga tengah atau merobek MT rapuh!)',
      'Manuver Toynbee',
      'Manuver Dix-Hallpike',
      'Manuver Epley',
      'Manuver Heimlich',
    ],
    c: 1,
    e: 'Manuver Toynbee (menelan sambil menjepit hidung) menguji fungsi pembukaan tuba secara fisiologis aman; manuver Valsalva (meniup paksa menutup hidung-mulut) meningkatkan tekanan tinggi mendadak dan berisiko saat hidung penuh sekret infeksi.',
  },
  // 46
  {
    topic: 'Anatomi Kuadran Membran Timpani dan Tempat Aman Miringotomi',
    v: 'Jika seorang dokter THT harus melakukan tindakan miringotomi (insisi membran timpani untuk mengeluarkan pus pada OMA supuratif berat atau memasang grommet pada OME), di kuadran manakah insisi PALING AMAN dilakukan serta kuadran manakah yang harus DIHINDARI karena terdapat rantai tulang pendengaran (inkus-stapes) dan korda timpani di baliknya?',
    o: [
      'Lakukan insisi tepat di kuadran posterosuperior karena kosong tanpa struktur penting',
      'Insisi aman dilakukan di kuadran ANTEROINFERIOR (atau posteroinferior); HINDARI keras kuadran POSTEROSUPERIOR karena tepat di baliknya terdapat sendi inkudostapedius, tingkap lonjong, serta saraf korda timpani dan kanalis fasialis!',
      'Lakukan di tengah umbo dan manubrium maleus',
      'Lakukan di pars flaksida atas (membran Shrapnell)',
      'Sembarang kuadran sama amannya',
    ],
    c: 1,
    e: 'Kuadran anteroinferior (atau posteroinferior) jauh dari rantai osikula dan saraf korda timpani/fasialis yang berjalan di kuadran posterosuperior, sehingga menjadi lokasi standar miringotomi dan pemasangan tabung ventilasi.',
  },
  // 47
  {
    topic: 'Ototoksisitas Tetes Telinga dan Pencegahan Keamanan Obat',
    v: 'Seorang pasien OMSK dengan perforasi membran timpani besar diberi obat tetes telinga kombinasi Neomisin-Polimiksin B oleh warung obat tanpa pemeriksaan otoskopi selama 3 minggu, lalu mulai mengeluh telinganya berdengung hebat, pusing berputar tidak stabil, dan pendengaran sarafnya menurun drastis. Kerusakan organ telinga dalam ini terjadi akibat?',
    o: [
      'Efek samping parasetamol oral',
      'Ototoksisitas (vestibulotoksisitas & kokleotoksisitas) antibiotik aminoglikosida topikal (Neomisin/Gentamisin) yang merembes melewati lubang perforasi MT masuk melalui membran tingkap bundar (round window) merusak sel rambut organ Corti dan vestibula!',
      'Alergi silikon',
      'Penutupan tuba Eustachius',
      'Kelebihan vitamin B12',
    ],
    c: 1,
    e: 'Aturan mutlak THT: sebelum meneteskan obat telinga apapun, periksa keutuhan membran timpani; bila ada perforasi atau dicurigai perforasi, hanya gunakan tetes telinga fluorokuinolon non-ototoksik (Ofloksasin atau Siprofloksasin)!',
  },
  // 48
  {
    topic: 'Telinga Kering vs Basah pada Otorrhea Mukoid vs Serosa Jernih (Otorrhea CSF)',
    v: 'Laki-laki 30 tahun dibawa ke IGD pascakecelakaan sepeda motor terbentur kepala bagian samping. Selain luka memar di belakang telinga kanan ("Battle sign"), dari liang telinga kanan keluar cairan bening encer kemerahan terus-menerus yang ketika diteteskan ke kasa putih membentuk lingkaran ganda ("Halo sign / Ring sign") — darah merah di tengah dikelilingi cincin jernih di tepi! Langkah yang BENAR adalah?',
    o: [
      'Sumbat rapat liang telinga kanan dengan kapas padat dan langsung lakukan spuling air hangat',
      'Curiga kebocoran Cairan Serebrospinal (CSF otorrhea) akibat fraktur basis kranii fosa media (tulang temporal); JANGAN memasang tampon/menyumbat liang telinga, JANGAN memasukkan benda/tetes telinga/spuling apapun ke telinga (risiko meningitis asendens!), tinggikan kepala tempat tidur 30 derajat, dan lakukan CT scan kepala-tulang temporal resolusi tinggi serta konsul bedah saraf!',
      'Diagnosis otomikosis akut',
      'Berikan tetes telinga hidrogen peroksida 3% langsung',
      'Lakukan miringotomi segera',
    ],
    c: 1,
    e: 'Hemotimpanum, Battle sign, dan Halo sign positif pascatrauma kepala merupakan tanda klasik fraktur basis kranii dengan kebocoran CSF; dilarang keras menyumbat liang telinga, mengirigasi, atau memasukkan selang NGT lewat hidung bila ada tanda fraktur basis kranii anterior.',
  },
  // 49
  {
    topic: 'Labirinitis Supuratif vs Serosa Akibat Penyebaran Infeksi Telinga Tengah',
    v: 'Pasien dengan riwayat OMSK kolesteatoma yang biasanya hanya mengeluh keluar cairan berbau tiba-tiba sejak tadi pagi mengalami serangan vertigo berputar sangat hebat disertai mual muntah tak tertahankan, nistagmus spontan, dan penurunan pendengaran sensorineural berat hingga tuli mendadak pada telinga yang sakit! Kemungkinan diagnosis kegawatan telinga dalam ini adalah?',
    o: [
      'BPPV biasa yang tidak berbahaya',
      'Labirinitis Akut (serosa atau supuratif akibat invasi toksin atau bakteri dari telinga tengah ke labirin telinga dalam — bila supuratif berisiko kehilangan pendengaran permanen dan meningitis sehingga wajib dirawat darurat antibiotik IV spektrum luas + kortikosteroid + eradikasi sumber infeksi telinga/mastoidektomi!)',
      'Presbikusis mendadak',
      'Cerumen impaction',
      'Otematoma',
    ],
    c: 1,
    e: 'Perbedaan kunci dengan BPPV/neuritis vestibularis: munculnya vertigo akut + nistagmus + tuli sensorineural baru pada pasien OMA/OMSK menandakan Labirinitis (bisa mengancam meningitis jika supuratif!).',
  },
  // 50
  {
    topic: 'Cara Pakai Obat Tetes Telinga yang Benar (Edukasi Pasien)',
    v: 'Pasien otitis eksterna sering merasa obat tetes telinganya tidak manjur karena tetesan obatnya terlalu dingin memicu pusing atau tumpah keluar sebelum masuk ke dalam liang telinga. Cara pemakaian tetes telinga paling benar yang wajib diajarkan kepada pasien adalah?',
    o: [
      'Simpan botol di freezer agar dingin lalu teteskan sambil berdiri tegak dan langsung dikorek dengan tisu',
      'Hangatkan botol obat di genggaman tangan 1–2 menit (mencegah rangsangan kalori dingin pada labirin yang memicu vertigo mendadak!), bersihkan sekret luar dengan tisu lembut, berbaring miring dengan telinga sakit menghadap ke atas, tarik daun telinga ke atas-belakang (dewasa) atau bawah-belakang (anak), teteskan sesuai dosis ke dinding liang telinga, tekan-lepas tragus perlahan beberapa kali, dan TETAP BERBARING MIRING selama 3–5 menit agar obat meresap!',
      'Masukkan pipet sejauh-jauhnya menyentuh gendang telinga',
      'Bilas dulu dengan air keran setiap sebelum meneteskan obat',
      'Teteskan sekaligus 1 botol dalam sekali pakai',
    ],
    c: 1,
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
