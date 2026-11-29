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
    topic: 'Karsinoma Nasofaring (KNF) — Presentasi Klasik & Fossa Rosenmuller',
    v: 'Laki-laki 48 tahun sering makan ikan asin sejak kecil datang dengan benjolan keras tidak nyeri di leher kanan bagian atas (submastoid/jugulodigastrik) sejak 4 bulan. Selain itu telinga kanannya terasa penuh/kurang mendengar (tuli konduktif unilateral), sering mimisan bercampur ingus pagi hari, dan akhir-akhir ini melihat ganda (diplopia) saat melirik ke kanan. Lokasi primer tersering keganasan ini dan saraf kranial pertama yang sering terkena adalah?',
    o: [
      'Pita suara sejati dan N. X',
      'Fossa Rosenmuller (resesus faringeus lateral) nasofaring; saraf kranial paling sering terkena pertama adalah N. VI (abdusens) melalui foramen laserum',
      'Dasar lidah dan N. XII',
      'Sinus maksilaris dan N. I',
      'Kelenjar submandibula dan N. VII',
    ],
    c: 1,
    e: 'Karsinoma nasofaring (tersering WHO tipe 3 non-keratinizing undifferentiated terkait EBV dan nitrosamin ikan asin) berasal tersering dari Fossa Rosenmuller menyumbat tuba Eustachius (OME unilateral) dan menginvasi basis kranii mengenai N. VI (diplopia) terlebih dahulu.',
  },
  // 02
  {
    topic: 'Pemeriksaan Baku Emas Diagnosis KNF',
    v: 'Seorang pasien berusia 52 tahun dengan kecurigaan tinggi Karsinoma Nasofaring (KNF) datang dengan massa leher level II–III, OME unilateral, dan epistaksis. Pemeriksaan apa yang WAJIB dilakukan sebagai baku emas penegakan diagnosis definitif sebelum memulai radioterapi?',
    o: [
      'Biopsi eksisi terbuka langsung benjolan KGB leher sebelum memeriksa nasofaring',
      'Nasoendoskopi dengan biopsi langsung tumor primer nasofaring (dipandu CT-scan/MRI untuk staging)',
      'Kadar IgM anti-EBV saja tanpa biopsi jaringan',
      'Foto polos Waters',
      'Audiometri nada murni saja',
    ],
    c: 1,
    e: 'Baku emas diagnosis KNF adalah pemeriksaan histopatologi dari biopsi langsung massa primer di nasofaring melalui nasoendoskopi. Hindari biopsi insisi/eksisi terbuka KGB leher sebelum lokasi primer dicari (dapat merusak rencana radiasi dan meningkatkan penyebaran lokal).',
  },
  // 03
  {
    topic: 'Modalitas Terapi Utama Karsinoma Nasofaring',
    v: 'Pasien didiagnosis Karsinoma Nasofaring tipe WHO-3 (undifferentiated carcinoma) stadium III (T2N2M0). Mengingat sifat radiosensitivitas tumor dan lokasi anatomis nasofaring yang dekat dasar tengkorak serta pembuluh darah besar, modalitas terapi utama pilihan pertama adalah?',
    o: [
      'Diseksi leher radikal dan nasofaringektomi primer pada semua kasus',
      'Radioterapi (IMRT) dikombinasikan dengan kemoterapi (kemoradiasi konkuren) dengan cisplatin',
      'Imunoterapi topikal hidung saja',
      'Kortikosteroid dosis tinggi 6 bulan',
      'Tonsilektomi radikal',
    ],
    c: 1,
    e: 'KNF tipe non-keratinizing/undifferentiated sangat radiosensitif dan sulit direseksi bersih secara bedah karena berdekatan dengan basis kranii dan A. karotis. Terapi standar stadium I = radioterapi; stadium II–IVB = kemoradiasi konkuren.',
  },
  // 04
  {
    topic: 'Angiofibroma Nasofaring Belia (JNA)',
    v: 'Remaja laki-laki 15 tahun datang dengan keluhan hidung kanan tersumbat progresif 8 bulan disertai episode mimisan merah segar masif dan berulang kali hingga Hb turun menjadi 7,8 g/dL. Rinoskopi posterior tampak massa kemerahan licin vaskular memenuhi nasofaring. Mengapa tindakan biopsi poliklinis DILARANG keras pada kasus ini?',
    o: [
      'Karena tumor akan langsung bermetastasis ke hati',
      'Karena JNA merupakan tumor vaskular sangat hipervaskular tanpa kapsul otot polos pada pembuluhnya sehingga biopsi memicu perdarahan profus tak terkendali yang mengancam nyawa!',
      'Karena tumor ini selalu jinak dan hilang pada usia 16 tahun',
      'Karena menyebabkan abses retrofaring',
      'Karena dapat dicegah dengan antibiotik',
    ],
    c: 1,
    e: 'Juvenile Nasopharyngeal Angiofibroma (JNA) khas eksklusif pada remaja laki-laki (terkait reseptor androgen), sumbatan hidung + epistaksis masif berulang. Kontraindikasi mutlak biopsi di poli! Diagnosis ditegakkan lewat CT/MRI + angiografi (Holman-Miller sign = penekanan dinding posterior sinus maksila ke anterior), diterapi embolisasi preoperatif lalu reseksi bedah.',
  },
  // 05
  {
    topic: 'Tanda Radiologis Khas JNA (Holman-Miller Sign)',
    v: 'Pada pemeriksaan CT-scan kontras kepala leher seorang remaja laki-laki dengan epistaksis berulang berat dan massa vaskular nasofaring yang meluas ke fossa pterigopalatina, tampak pembengkokan ke depan ("anterior bowing") dari dinding posterior sinus maksilaris. Tanda radiologis klasik tersebut disebut?',
    o: [
      'Steeple sign',
      'Holman-Miller sign (antral bowing sign)',
      'Thumbprint sign',
      'Bird-beak sign',
      'Sunburst sign',
    ],
    c: 1,
    e: 'Holman-Miller sign adalah pergeseran/lengkungan ke depan dinding posterior sinus maksilaris akibat perluasan Angiofibroma Nasofaring Belia dari foramen sfenopalatina ke fossa pterigopalatina.',
  },
  // 06
  {
    topic: 'Karsinoma Laring — Gejala Dini Glotis vs Supraglotis',
    v: 'Laki-laki 62 tahun perokok berat 40 tahun dan peminum alkohol mengeluh suara serak menetap lebih dari 4 minggu (semakin berat) tanpa riwayat ISPA, terkadang batuk bercampur bercak darah dan sesak saat berjalan jauh. Laringoskopi menunjukkan massa berbenjol kemerahan rapuh pada pita suara sejati kiri yang tampak terfiksasi. Apa gejala PALING DINI kanker laring lokasi glotis?',
    o: [
      'Pembesaran KGB leher masif sebelum gangguan suara',
      'Suara serak (disfonia) persisten > 2–4 minggu (pada tumor glotis, penyebaran limfatik sangat minim sehingga suara serak muncul paling awal)',
      'Odinofagia dan disfagia progresif sejak hari pertama',
      'Mimisan masif unilateral',
      'Tuli sensorineural bilateral',
    ],
    c: 1,
    e: 'Kanker laring glotis (tersering, 60–65%) menimbulkan suara serak sangat dini meskipun tumor masih kecil dan jarang bermetastasis ke KGB karena aliran limfatik glotis sangat sedikit. Sebaliknya kanker supraglotis sering terlambat terdiagnosis (disfagia, otalgia refleks, metastasis KGB leher dini).',
  },
  // 07
  {
    topic: 'Jenis Histopatologi Tersering Keganasan Kepala-Leher',
    v: 'Dari pemeriksaan biopsi massa ulseratif keras bertepi meninggi pada tepi lateral lidah, dasar mulut, maupun pita suara seorang pasien perokok dan penginang sirih, lebih dari 90% keganasan epitelial traktus aerodigestif atas (rongga mulut, orofaring, laring, hipofaring) berjenis histopatologi?',
    o: [
      'Adenokarsinoma musinosum',
      'Karsinoma sel skuamosa (Squamous Cell Carcinoma)',
      'Limfoma Burkitt',
      'Melanoma maligna amelanotik',
      'Kondrosarkoma derajat tinggi',
    ],
    c: 1,
    e: 'Sekitar > 90% tumor ganas rongga mulut, faring, dan laring adalah Karsinoma Sel Skuamosa (KSS), dengan faktor risiko utama rokok, alkohol, menginang sirih/pinang, dan HPV-16 (terutama KSS orofaring tonsil/pangkal lidah).',
  },
  // 08
  {
    topic: 'Eritroplakia vs Leukoplakia (Lesi Pra-Ganas Rongga Mulut)',
    v: 'Seorang perokok berat usia 58 tahun memiliki bercak plak putih menebal di mukosa bukal yang tidak hilang saat dikerok, dan di sebelahnya pada dasar mulut terdapat bercak datar merah terang seperti beludru (eritroplakia). Di antara kedua lesi mukosa mulut tersebut, manakah yang memiliki potensi transformasi ganas paling tinggi?',
    o: [
      'Leukoplakia homogen memiliki risiko ganas 90%',
      'Eritroplakia memiliki risiko displasia berat / karsinoma in situ atau invasif jauh lebih tinggi (~50–90%) dibanding leukoplakia (~2–5%)',
      'Keduanya pasti jinak dan hanya perlu kumur antiseptik',
      'Kandidiasis oral adalah lesi ganas utama',
      'Garis alba bukal memiliki risiko keganasan tertinggi',
    ],
    c: 1,
    e: 'Meskipun leukoplakia lebih sering dijumpai, eritroplakia (bercak merah beludru asimtomatik yang tidak bisa dijelaskan sebab lain) menunjukkan displasia berat atau karsinoma pada sebagian besar kasus saat dibiopsi sehingga wajib dibiopsi segera.',
  },
  // 09
  {
    topic: 'Karsinoma Sel Basal (Basalioma) vs KSS Kulit Hidung',
    v: 'Petani laki-laki 67 tahun sering terpapar sinar matahari memiliki luka tukak di sisi samping batang hidung sejak 2 tahun yang tidak kunjung sembuh, membesar perlahan dengan tepi mengkilap seperti mutiara bergulung ("rolled pearly border") dan teleangiektasia halus di permukaan serta bagian tengah agak cekung ("rodent ulcer"). Diagnosis paling mungkin?',
    o: [
      'Karsinoma Sel Basal (Basal Cell Carcinoma)',
      'Furunkel vestibulum nasi',
      'Herpes zoster nasalis',
      'Polip nasi menembus kulit',
      'Angiofibroma nasofaring',
    ],
    c: 0,
    e: 'Karsinoma sel basal paling sering mengenai kulit wajah terpapar UV (hidung, kantus medial), tampil sebagai nodul mengkilap pearly dengan teleangiektasis hingga ulkus rodent yang invasif lokal namun hampir tidak pernah bermetastasis jauh.',
  },
  // 10
  {
    topic: 'Karsinoma Sinonasal (Paparan Debu Kayu/Nikel)',
    v: 'Laki-laki 60 tahun bekerja 35 tahun sebagai tukang kayu dan pembuat furnitur tanpa masker datang dengan sumbatan hidung kiri kronis, mimisan berulang, pipi kiri menonjol membesar asimetris, gigi geraham atas kiri goyang tanpa karies, dan kebas pada pipi kiri (hipoestesia N. V2). Etiologi dan jenis histopatologi keganasan khas terkait debu kayu keras (hardwood dust) di etmoid/sinonasal adalah?',
    o: [
      'Polip nasi alergi',
      'Adenokarsinoma sinonasal (terutama sinus etmoid) akibat paparan kronis debu kayu keras, selain KSS sinus maksila sebagai lokasi tersering keseluruhan',
      'Osteoma jinak sinus frontal',
      'Mukokel sfenoid biasa',
      'Rinitis vasomotor',
    ],
    c: 1,
    e: 'Tumor ganas sinonasal paling sering berupa KSS sinus maksilaris, namun paparan industri debu kayu keras (carpenter/woodworkers) dan kulit sepatu secara klasik sangat berkaitan dengan Adenokarsinoma sinus etmoidalis. Tanda bahaya: epistaksis unilateral, parestesia N. V2, gigi atas goyang, dan massa orbita/pipi.',
  },
  // 11
  {
    topic: 'Kista Duktus Tiroglosus (Uji Menelan & Menjulurkan Lidah)',
    v: 'Anak laki-laki 8 tahun dibawa dengan benjolan bulat kistik tidak nyeri tepat di GARIS TENGAH leher anterior setinggi tulang hioid sejak 1 tahun. Saat pemeriksaan fisik, benjolan tampak ikut bergerak ke ATAS ketika anak diminta menelan ludah MAUPUN ketika anak menjulurkan lidahnya ke depan! Diagnosis paling tepat?',
    o: [
      'Kista brankialis celah kedua',
      'Kista duktus tiroglosus (sisa jalur migrasi tiroid dari foramen caecum ke leher depan)',
      'Higroma kistik',
      'Limfadenopati TB skrofuloderma',
      'Kista dermoid tanpa perlekatan hioid',
    ],
    c: 1,
    e: 'Kista duktus tiroglosus terletak di garis tengah leher (dekat os hioid) dan bergerak ke atas saat menelan DAN saat menjulurkan lidah karena melekat pada tulang hioid dan traktus yang berujung di foramen caecum pangkal lidah.',
  },
  // 12
  {
    topic: 'Tata Laksana Bedah Kista Duktus Tiroglosus (Prosedur Sistrunk)',
    v: 'Untuk mencegah kekambuhan pasca-operasi pada seorang anak dengan kista duktus tiroglosus yang belum terinfeksi, prosedur pembedahan standar yang wajib mengangkat kista bersama bagian tengah tulang hioid hingga pangkal lidah disebut?',
    o: [
      'Operasi Caldwell-Luc',
      'Prosedur Sistrunk (eksisi kista + traktus hingga foramen caecum + reseksi korpus sentral os hioid)',
      'Mastoidektomi radikal',
      'Tonsilektomi bilateral',
      'Diseksi leher radikal',
    ],
    c: 1,
    e: 'Sekadar enukleasi kista duktus tiroglosus memiliki angka kekambuhan ~50%. Prosedur Sistrunk mengangkat kista, saluran duktus sampai foramen caecum, dan bagian tengah (body) os hioid sehingga angka rekurensi turun drastis < 3–5%.',
  },
  // 13
  {
    topic: 'Kista Celah Brankialis Kedua (Branchial Cleft Cyst)',
    v: 'Perempuan 22 tahun datang dengan benjolan lunak tidak nyeri berfluktuasi di LEHER SISI LATERAL kanan, tepatnya di tepi anterior M. sternokleidomastoideus (pertemuan 1/3 atas dan 2/3 bawah), tidak bergerak saat menelan ataupun menjulurkan lidah. Terkadang membengkak setelah pasien sakit batuk pilek. Diagnosis yang paling sesuai?',
    o: [
      'Kista duktus tiroglosus',
      'Kista brankialis celah kedua (second branchial cleft cyst)',
      'Struma nodosa toksik',
      'Higroma kistik garis tengah',
      'Tumor glomus jugulare',
    ],
    c: 1,
    e: 'Kista brankialis kedua (~95% kelainan brankialis) terletak di leher lateral sepanjang batas anterior M. sternokleidomastoideus dan tidak ikut bergerak saat menelan atau menjulurkan lidah. Terapi: eksisi komplit setelah infeksi reda.',
  },
  // 14
  {
    topic: 'Higroma Kistik (Limfangioma Kavernosa Kistik) — Uji Transiluminasi',
    v: 'Bayi usia 4 bulan dibawa ibunya dengan benjolan sangat lunak, berlobus, dan besar di sisi leher belakang lateral (segitiga posterior leher tepat di atas klavikula) sejak lahir. Ketika ruang periksa digelapkan dan senter ditempelkan pada kulit benjolan, seluruh massa tampak menyala tembus cahaya terang ("transiluminasi positif terang"). Diagnosis?',
    o: [
      'Limfoma Hodgkin',
      'Higroma kistik (limfangioma kistik kongenital)',
      'Karsinoma tiroid anaplastik',
      'Lipoma padat',
      'Abses parafaring',
    ],
    c: 1,
    e: 'Higroma kistik (limfangioma kongenital) tersering muncul sejak lahir/< 2 tahun di segitiga posterior leher/supraklavikula, teraba sangat lunak kompresibel, dan uji transiluminasi sangat positif terang.',
  },
  // 15
  {
    topic: 'Parotitis Epidemika (Mumps / Gondongan) vs Komplikasi Orkitis',
    v: 'Anak laki-laki 11 tahun belum mendapat imunisasi MMR datang dengan demam, nyeri mengunyah, pembengkakan kelenjar parotis kiri lalu kanan yang mengisi cekungan di bawah telinga sehingga daun telinga terdorong sedikit ke atas-keluar (menghilangkan sudut mandibula), serta tampak orifisium duktus Stensen kemerahan bengkak tanpa pus. Etiologi dan kemungkinan komplikasi ekstra-THT tersering pada remaja/dewasa laki-laki adalah?',
    o: [
      'Staphylococcus aureus — abses paru',
      'Paramyxovirus (Mumps) — komplikasi paling sering pada laki-laki pascapubertas adalah orkitis (risiko atrofi testis/infertilitas bila bilateral), selain pankreatitis dan meningitis aseptik serta SNHL unilateral',
      'Virus rabies — hidrofobia',
      'Streptococcus pyogenes — glomerulonefritis',
      'Cytomegalovirus — sirosis hepatis',
    ],
    c: 1,
    e: 'Mumps (parotitis epidemika oleh Paramyxovirus) menyebabkan pembengkakan parotis yang mengangkat lobulus telinga keluar-atas (mengaburkan angulus mandibula). Komplikasi klasik: orkitis/ooforitis, meningitis aseptik, pankreatitis, dan SNHL unilateral mendadak.',
  },
  // 16
  {
    topic: 'Parotitis Supurativa Akut (Bakterial)',
    v: 'Kakek 78 tahun baru menjalani operasi besar abdomen dengan dehidrasi pascaoperasi dan higiene mulut buruk tiba-tiba mengalami pembengkakan pipi/rahang belakang kanan yang sangat nyeri, kulit kemerahan hangat, demam tinggi, dan saat kelenjar parotis dipijat keluar pus kental kekuningan dari muara duktus Stensen di mukosa pipi berseberangan gigi molar 2 atas. Penyebab tersering kondisi ini?',
    o: [
      'Staphylococcus aureus (tersering pada parotitis bakterial akut akibat stasis saliva dan dehidrasi)',
      'Paramyxovirus',
      'Candida albicans',
      'Helicobacter pylori',
      'Adenovirus',
    ],
    c: 0,
    e: 'Parotitis supurativa akut bakterial sering menyerang lansia dehidrasi/pascaoperasi dengan aliran liur berkurang; kuman tersering Staphylococcus aureus naik retrograd lewat duktus Stensen. Terapi: rehidrasi, higiene oral, kompres hangat, sialogogue, dan antibiotik anti-stafilokokus (serta insisi drainase jika terbentuk abses).',
  },
  // 17
  {
    topic: 'Sialolitiasis Duktus Wharton (Kelenjar Submandibula)',
    v: 'Laki-laki 39 tahun mengeluh benjolan di bawah rahang kanan yang selalu membengkak mendadak dan nyeri hebat ("kolik liur") setiap kali ia mulai mencium aroma makanan atau makan, lalu berangsur kempes 1–2 jam setelah makan. Pada palpasi bimanual dasar mulut teraba massa kecil keras seperti batu di sepanjang jalur duktus sisi kanan frenulum lidah. Kelenjar yang PALING SERING mengalami batu liur (80–90%) adalah?',
    o: [
      'Kelenjar parotis (duktus Stensen)',
      'Kelenjar submandibula (duktus Wharton — karena alirannya melawan gravitasi, liur lebih alkalis, kental banyak musin dan kalsium)',
      'Kelenjar sublingualis (duktus Bartholin)',
      'Kelenjar lakrimalis',
      'Kelenjar tiroid',
    ],
    c: 1,
    e: 'Sekitar 80–90% sialolitiasis terjadi pada kelenjar submandibula (duktus Wharton) karena muaranya lebih tinggi (aliran naik melawan gravitasi), duktus panjang berkelok, dan sekret kaya musin serta kalsium fosfat yang lebih alkalis. Gejala khas: pembengkakan nyeri prandial/postprandial.',
  },
  // 18
  {
    topic: 'Pleomorphic Adenoma Kelenjar Parotis (Tumor Jinak Tersering)',
    v: 'Perempuan 43 tahun memiliki benjolan di depan bawah daun telinga kiri sejak 4 tahun lalu yang tumbuh sangat lambat, padat kenyal, berbatas tegas, dapat digerakkan, tidak nyeri, dan fungsi wajah (N. VII) kedua sisi simetris normal. Tumor jinak kelenjar saliva yang paling sering ditemukan (~70–80% tumor parotis) ini adalah?',
    o: [
      'Karsinoma mukoepidermoid',
      'Adenoma pleomorfik (Mixed tumor jinak parotis)',
      'Kista brankialis',
      'Sialolitiasis parotis',
      'Karsinoma adenoid kistik',
    ],
    c: 1,
    e: 'Pleomorphic adenoma (benign mixed tumor) merupakan tumor kelenjar saliva terbanyak (~80% di parotis), bersifat jinak tumbuh lambat tanpa paralisis N. VII. Namun karena pseudopod kapsul tipis dan potensi transformasi ganas (carcinoma ex pleomorphic adenoma), terapinya adalah parotidektomi superfisial (bukan sekadar enukleasi) sambil melestarikan N. VII.',
  },
  // 19
  {
    topic: 'Tumor Warthin (Kistadenolimfoma Papiler Parotis)',
    v: 'Laki-laki 62 tahun perokok berat memiliki massa kenyal tidak nyeri di ekor parotis kanan dan massa serupa yang lebih kecil di parotis kiri (bilateral!). Tumor jinak parotis tersering kedua yang memiliki keterkaitan sangat kuat dengan kebiasaan merokok dan merupakan satu-satunya tumor parotis yang sering muncul BILATERAL adalah?',
    o: [
      'Tumor Warthin (Warthin tumor / papillary cystadenoma lymphomatosum)',
      'Karsinoma sel asinar',
      'Karsinoma adenoid kistik',
      'Schwannoma fasialis',
      'Lipoma parotis',
    ],
    c: 0,
    e: 'Tumor Warthin adalah tumor jinak parotis nomor 2 tersering, sangat berhubungan dengan merokok pada laki-laki usia paruh baya-tua, paling sering di kutub bawah (tail) parotis, dan khas dapat terjadi bilateral (~10%).',
  },
  // 20
  {
    topic: 'Tanda Keganasan Tumor Kelenjar Parotis & Sindrom Frey',
    v: 'Pasien dengan benjolan parotis kanan sejak 6 bulan yang membesar cepat, teraba keras terfiksasi ke kulit, nyeri menetap, disertai wajah kanan mencong dan kelopak mata kanan tidak bisa menutup rapat (paralisis N. VII). Adanya kelemahan nervus fasialis pada massa parotis menandakan?',
    o: [
      'Pleomorphic adenoma jinak murni',
      'Kecurigaan tinggi keganasan parotis (seperti karsinoma mukoepidermoid atau karsinoma adenoid kistik yang menginvasi perineural N. VII)',
      'Mumps viral ringan',
      'Sialolitiasis sederhana',
      'Higroma kistik',
    ],
    c: 1,
    e: 'Massa parotis yang disertai paralisis nervus fasialis (N. VII), nyeri, pertumbuhan cepat, fiksasi ke jaringan sekitar/kulit, atau pembesaran KGB regional merupakan tanda bahaya keganasan parotis (tersering karsinoma mukoepidermoid; karsinoma adenoid kistik sangat gemar invasi perineural).',
  },
  // 21
  {
    topic: 'Sindrom Frey (Gustatory Sweating) Pasca-Parotidektomi',
    v: 'Enam bulan setelah menjalani operasi parotidektomi superfisial kanan, seorang pasien mengeluh setiap kali ia mengunyah makanan asam atau makan besar, kulit pipi kanannya di depan telinga langsung memerah dan berkeringat deras! Mekanisme komplikasi khas pasca-parotidektomi ini adalah?',
    o: [
      'Infeksi jamur kulit pipi',
      'Regenerasi menyimpang serabut saraf parasimpatis sekretomotorik (N. aurikulotemporalis) yang tersambung ke kelenjar keringat dan pembuluh darah kulit pipi (Sindrom Frey)',
      'Cedera nervus hipoglosus',
      'Kekambuhan abses peritonsil',
      'Alergi benang jahit',
    ],
    c: 1,
    e: 'Sindrom Frey (auriculotemporal syndrome) terjadi karena serabut parasimpatis postganglionik yang terpotong saat parotidektomi tumbuh kembali secara menyimpang (aberrant reinnervation) menempel ke reseptor kelenjar keringat simpatis kulit, menyebabkan pipi berkeringat dan memerah saat makan.',
  },
  // 22
  {
    topic: 'Limfoma Kepala-Leher vs Limfadenitis TB (Skrofuloderma)',
    v: 'Perempuan 28 tahun datang dengan beberapa benjolan leher kiri berderet saling melekat satu sama lain ("matted nodes") kenyal, tidak nyeri, kadang melunak dengan abses dingin ("cold abscess") dan meninggalkan ulkus bergaung kehijauan sejak 4 bulan disertai keringat malam dan penurunan berat badan. Pemeriksaan awal yang paling relevan untuk membedakan limfadenitis TB vs keganasan adalah?',
    o: [
      'Langsung radioterapi leher',
      'FNAB (Biopsi Aspirasi Jarum Halus) pada KGB leher disertai pemeriksaan BTA/GeneXpert MTB/RIF serta rontgen toraks',
      'Insisi lebar tanpa biopsi jaringan',
      'Pemberian antihistamin',
      'Audiometri nada murni',
    ],
    c: 1,
    e: 'Limfadenopati servikal kronis multipel yang menyatu (matted), abses dingin, atau sinus kulit pada dewasa muda sangat mencurigakan limfadenitis tuberkulosis (tersering di rantai servikal posterior/supraklavikula). FNAB + pewarnaan BTA/Xpert serta evaluasi TB paru adalah langkah diagnosis tepat sebelum biopsi eksisi bila meragukan.',
  },
  // 23
  {
    topic: 'Metastasis Kelenjar Getah Bening Leher (Virchow Node)',
    v: 'Laki-laki 60 tahun dengan riwayat nyeri epigastrium kronis dan penurunan berat badan 10 kg datang karena teraba benjolan keras terfiksasi berukuran 2,5 cm di fossa SUPRAKLAVIKULA KIRI (level IV–VB leher). Lokasi KGB tersebut dikenal sebagai nodus Virchow (Troisier sign) yang secara klasik menandakan metastasis dari?',
    o: [
      'Otitis media akut kanan',
      'Keganasan viseral abdomen atau toraks (tersering karsinoma gaster/lambung via duktus torasikus yang bermuara ke pertemuan V. subklavia dan V. jugularis interna kiri!)',
      'Tonsilitis kronis hipertrofik',
      'Rinitis alergi persisten',
      'Kista tiroglosus terinfeksi',
    ],
    c: 1,
    e: 'Kelenjar getah bening supraklavikula kiri (Virchow node) menampung drainase limfatik duktus torasikus dari abdomen dan toraks sehingga pembesarannya sangat sering menandakan metastasis keganasan gastrointestinal (tersering lambung), ovarium, testis, ginjal, atau paru.',
  },
  // 24
  {
    topic: 'Fraktur Os Nasal — Waktu Reposisi Tertutup Optimal',
    v: 'Laki-laki 25 tahun terkena siku lawan saat bermain basket 2 jam lalu, hidung bengkak, nyeri tekan pangkal hidung, krepitasi tulang hidung, dan deviasi piramid hidung ke kanan (sudah dipastikan TIDAK ada hematoma septum). Jika edema jaringan lunak sangat hebat sehingga bentuk tulang belum dapat dinilai tepat, kapan batas waktu emas tindakan reposisi tertutup tulang hidung pada dewasa sebelum tulang menyatu kaku (malunion)?',
    o: [
      'Harus menunggu setelah 6 bulan',
      'Dalam 7–14 hari pascatrauma (ideal 3–7 hari pertama saat edema mulai surut, maksimal sebelum 14 hari pada dewasa dan < 7–10 hari pada anak)',
      'Harus menunggu 2 tahun',
      'Tidak pernah perlu direposisi',
      'Boleh direposisi tertutup mudah setelah 3 bulan tanpa osteotomi',
    ],
    c: 1,
    e: 'Jika tidak dilakukan dalam beberapa jam pertama sebelum bengkak muncul, evaluasi ulang dilakukan setelah bengkak mereda hari ke-3 hingga ke-7 dan reposisi tertutup fraktur nasal harus dikerjakan maksimal dalam 10–14 hari pada dewasa (lebih cepat pada anak, ~7 hari) sebelum kalus tulang mengeras.',
  },
  // 25
  {
    topic: 'Klasifikasi Fraktur Maksila Le Fort I, II, dan III',
    v: 'Korban kecelakaan lalu lintas berat datang dengan wajah membengkak seperti piring ("dish-face deformity") dan saat dokter memegang gigi seri rahang atas lalu menggoyangkannya sambil menahan dahi, seluruh blok gigi maksila, hidung, rima orbita inferior/lateral, serta tulang zigoma ikut bergerak melayang terlepas dari basis kranii (kraniofasial disjungsion)! Jenis fraktur Le Fort tersebut adalah?',
    o: [
      'Le Fort I (fraktur horizontal Guerin di atas akar gigi rahang atas)',
      'Le Fort II (fraktur piramidal mencakup hidung dan dinding medial/inferior orbita, zigoma masih diam)',
      'Le Fort III (disjungsi kraniofasial penuh — seluruh tulang wajah tengah + zigoma bergerak terlepas dari kranium)',
      'Fraktur mandibula simfisis saja',
      'Fraktur os nasal terisolasi',
    ],
    c: 2,
    e: 'Le Fort I = garis transversal memisahkan palatum/alveolus (floating palate); Le Fort II = piramidal melalui sutura nasofrontalis dan dasar orbita (zigoma tetap utuh); Le Fort III = craniofacial disjunction memutus sutura zigomatikofrontalis dan nasofrontalis sehingga seluruh wajah tengah terlepas dari kranium.',
  },
  // 26
  {
    topic: 'Fraktur Blowout Dasar Orbita (Trapdoor / Inferior Rectus Entrapment)',
    v: 'Laki-laki 23 tahun terkena hantaman bola tenis tepat mengenai bola mata kanannya. Tulang rima orbita teraba utuh, namun bola mata kanan tampak masuk agak cekung (enoftalmus), pasien mengeluh penglihatan ganda (diplopia) saat melihat ke ATAS karena bola mata kanan tertahan tidak bisa mendongak ke atas, dan pipi serta bibir atas kanan terasa baal! Diagnosisnya adalah?',
    o: [
      'Fraktur Le Fort I',
      'Fraktur blowout dasar orbita (orbital floor fracture dengan herniasi/jepitan otot rektus inferior dan cedera N. infraorbitalis)',
      'Fraktur mandibula kondilus',
      'Dislokasi lensa anterior saja',
      'Ruptur membran timpani',
    ],
    c: 1,
    e: 'Blowout fracture terjadi akibat peningkatan tekanan intraorbita mendadak yang memecahkan dinding tertipis (dasar orbita ke sinus maksila). Tanda khas: enoftalmus, hambatan gerak mata ke atas (diplopia vertikal akibat jepitan M. rektus inferior), hipoestesia N. infraorbitalis (pipi/bibir atas), dan "teardrop sign" pada foto/CT sinus maksila.',
  },
  // 27
  {
    topic: 'Fraktur Mandibula — Tanda Maloklusi & Lokasi Tersering',
    v: 'Seorang pengendara motor jatuh mengenai dagu kirinya. Saat ini pasien nyeri hebat rahang bawah, air liur bercampur darah mengalir, tidak bisa menggigit rapat karena gigi kanan-kiri tidak ketemu rata (maloklusi / step deformity), dan bibir bawah kiri serta dagu terasa baal (parestesia N. mentalis/alveolaris inferior). Pada kecurigaan fraktur mandibula, mengapa hampir selalu dicari kemungkinan fraktur KEDUA di sisi lain (konsep "ring bone")?',
    o: [
      'Karena mandibula berbentuk melengkung kaku seperti cincin (ring-like bone) bersama sendi TMJ sehingga benturan keras sering mematahkan 2 tempat sekaligus (misalnya korpus/angulus satu sisi + subkondilus kontralateral)',
      'Karena rahang atas selalu patah bersama tulang hidung',
      'Karena otot lidah mematahkan kondilus spontan',
      'Karena fraktur mandibula tidak pernah menyebabkan maloklusi',
      'Karena pemeriksaan fisik selalu keliru',
    ],
    c: 0,
    e: 'Seperti tulang cincin pelvis, mandibula hampir selalu patah pada >= 2 titik akibat gaya kontralateral (mis. parasimfisis satu sisi disertai subkondilus kontralateral). Gejala patognomoniknya adalah maloklusi akut dan hipoestesia N. alveolaris inferior; terapi berupa fiksasi MMF/ORIF plat.',
  },
  // 28
  {
    topic: 'Fraktur Tulang Temporal Longitudinal vs Transversal',
    v: 'Laki-laki 30 tahun jatuh dari sepeda motor dengan benturan sisi samping kepala (parietotemporal). Terdapat darah keluar dari liang telinga kanan (otoragia), laserasi kulit liang telinga, ruptur membran timpani, dan tuli konduktif kanan tanpa kelumpuhan saraf wajah maupun vertigo berat. Tipe fraktur tulang temporal yang paling umum (~80%) sesuai gambaran ini adalah?',
    o: [
      'Fraktur tulang temporal tipe LONGITUDINAL (sejajar sumbu panjang os petrosa — mengenai telinga luar/tengah -> otoragia, hemotimpanum/ruptur MT, tuli konduktif)',
      'Fraktur tulang temporal tipe TRANSVERSAL (tegak lurus os petrosa — lebih sering merusak labirin koklea/vestibular -> SNHL berat, vertigo, dan paralisis N. VII > 50% tanpa laserasi liang telinga)',
      'Fraktur Le Fort III murni',
      'Fraktur basis anterior kribrosa',
      'Fraktur os nasal sederhana',
    ],
    c: 0,
    e: 'Perbandingan fraktur os temporal: Longitudinal (80%) akibat pukulan temporoparietal -> sejajar saluran telinga/telinga tengah -> tuli konduktif + darah/CSS lewat liang telinga, N. VII jarang lumpuh (~10–20%); Transversal (20%) akibat pukulan oksipital/frontal -> memotong koklea/labirin -> SNHL total + vertigo berat + paralisis N. VII (~50%) dengan membran timpani sering utuh (hemotimpanum).',
  },
  // 29
  {
    topic: 'Trauma Laring Akut (Fraktur Kartilago Tiroid)',
    v: 'Pengendara sepeda motor menabrak tali jemuran/rantai yang membentang tepat setinggi leher depan ("clothesline injury"). Pasien datang suara serak, nyeri leher depan, batuk darah sedikit, dan saat diraba di leher anterior teraba krepitasi udara di bawah kulit (emfisema subkutis) serta jakun (prominensia laringis) rata menghilang. Tindakan pengamanan jalan napas yang paling disarankan jika terjadi distress napas pada trauma laring berat ini adalah?',
    o: [
      'Intubasi endotrakeal paksa berkali-kali secara buta (blind intubation)',
      'Trakeostomi di bawah anestesi lokal (awake tracheostomy) karena intubasi paksa berisiko memperparah disrupsi trakeolaring atau membuat jalur palsu ("false passage")',
      'Memberi minum air hangat dan pulangkan',
      'Memijat keras leher anterior untuk mengembalikan posisi jakun',
      'Menekan dada (Heimlich)',
    ],
    c: 1,
    e: 'Pada trauma tumpul/tajam laring berat (kehilangan kontur kartilago tiroid, emfisema subkutis leher, hemoptisis, stridor), intubasi endotrakeal paksa/buta dapat memisahkan laring-trakea total atau masuk ke jaringan lunak leher. Trakeostomi lokal atau intubasi fiberoptik terkontrol adalah metode teraman.',
  },
  // 30
  {
    topic: 'Indikasi & Lokasi Trakeostomi Standar vs Krikotirotomi',
    v: 'Pasien dewasa membutuhkan pembuatan lubang jalan napas bedah elektif/terencana akibat intubasi lama di ICU (sudah > 10–14 hari) guna mencegah stenosis subglotis dan memudahkan penyapihan ventilator. Pada posisi cincin trakea ke berapa insisi trakeostomi standar yang paling aman dibuat?',
    o: [
      'Membran krikotiroid (itu krikotirotomi darurat, bukan trakeostomi standar!)',
      'Setinggi cincin trakea ke-2 sampai ke-3 (atau ke-3–4), di bawah kartilago krikoid (hindari cincin ke-1 agar mencegah stenosis subglotis dan hindari terlalu rendah karena risiko erosi arteri inominata)',
      'Tepat menembus kartilago tiroid',
      'Setinggi cincin trakea ke-10 di dalam toraks',
      'Melalui ruang retrofaring',
    ],
    c: 1,
    e: 'Trakeostomi standar dibuat pada cincin trakea ke-2 sampai ke-3 (melalui insisi antara cincin atau di belakang ismus tiroid). Sebaliknya, krikotirotomi (membran krikotiroid) hanya untuk penyelamatan jalan napas darurat ("cannot intubate, cannot oxygenate") yang harus segera dikonversi ke trakeostomi dalam 24–72 jam bila masih dibutuhkan.',
  },
  // 31
  {
    topic: 'Komplikasi Fatal Lambat Trakeostomi (Tracheo-innominate Fistula)',
    v: 'Dua minggu pasca-trakeostomi yang letaknya agak rendah (cincin trakea ke-5), seorang pasien ICU tiba-tiba mengalami perdarahan merah terang sedikit ("sentinel bleed") dari stoma diikuti semburan darah arterial masif dan kanul trakeostomi tampak berdenyut seirama detak jantung! Komplikasi letal dan pertolongan pertama seketika di tempat tidur adalah?',
    o: [
      'Cabut seluruh kanul dan tutup stoma dengan kasa kering',
      'Fistula trakeo-inominata (erosi ke arteri brakhiosefalika) — over-inflasi balon kanul trakeostomi maksimal atau masukkan jari menekan arteri ke arah anterior terhadap sternum (Manuver Utley) sambil bawa ke kamar operasi!',
      'Pasang tampon hidung Bellocq',
      'Berikan vitamin K oral dan observasi besok',
      'Lakukan suction dalam berulang keras',
    ],
    c: 1,
    e: 'Tracheo-innominate artery fistula adalah komplikasi langka namun sangat mematikan bila trakeostomi dibuat terlalu rendah (< cincin 4). Tanda awal: sentinel bleed dan pulsasi kanul. Tindakan gawat darurat: kembangkan cuff ETT/kanul maksimal untuk tamponade, atau tekan arteri brakhiosefalika ke anterior manubrium (manuver jari Utley) sembari bedah cito.',
  },
  // 32
  {
    topic: 'Trakeomalasia / Fistula Trakeoesofageal vs Sumbatan Kanul Mendadak',
    v: 'Pasien dengan kanul trakeostomi di ruang perawatan mendadak sesak napas berat, gelisah, saturasi turun menjadi 78%, dan perawat tidak dapat memasukkan kateter penghisap (suction catheter) lebih dari beberapa sentimeter ke dalam lumen kanul trakeostomi. Langkah PALING CEPAT dan PERTAMA yang harus dilakukan adalah?',
    o: [
      'Menunggu hasil rontgen toraks 1 jam lagi',
      'Lepaskan inner cannula (anak kanul dalam) untuk mengecek sumbatan kerak mukus; bila sumbatan menetap atau kanul terlepas ke jaringan lunak, segera cabut seluruh kanul dan ganti dengan kanul baru / amankan jalan napas lewat stoma atau mulut',
      'Memberikan salbutamol oral',
      'Menyuntikkan antibiotik IV dulu',
      'Memeriksa gula darah sewaktu',
    ],
    c: 1,
    e: 'Obstruksi mendadak kanul trakeostomi (mucous plug / bekuan darah) atau dislokasi kanul adalah gawat darurat. Segera periksa/cabut inner cannula (biasanya sumbatan mukus mengering ada di situ); jika masih buntu atau false passage, cabut kanul trakeostomi utama dan ventilasi/pasang ulang.',
  },
  // 33
  {
    topic: 'Osteoradionekrosis Mandibula & Perawatan Pra-Radiasi Kepala-Leher',
    v: 'Pasien KNF sebelum memulai radioterapi kepala-leher dosis penuh 70 Gy dirujuk dokter THT ke dokter gigi untuk mencabut gigi geraham yang goyang dan karies berat minimal 2–3 minggu SEBELUM radiasi dimulai. Tujuan utama tindakan preventif ini adalah mencegah komplikasi berat pasca-radiasi berupa?',
    o: [
      'Sindrom Frey',
      'Osteoradionekrosis (ORN) mandibula akibat hipovaskularisasi, hiposelularitas, dan hipoksia tulang rahang pasca-radiasi',
      'Otitis media efusi',
      'Rinitis alergi',
      'Torus palatinus',
    ],
    c: 1,
    e: 'Radioterapi dosis tinggi merusak pembuluh darah tulang rahang (mandibula). Pencabutan gigi terinfeksi SETELAH radiasi sangat rentan memicu osteoradionekrosis (tulang rahang terbuka mati tak kunjung sembuh); oleh sebab itu skrining dan ekstraksi gigi bermasalah harus tuntas sebelum radiasi.',
  },
  // 34
  {
    topic: 'Karsinoma Tiroid Papiler dengan Metastasis KGB Leher',
    v: 'Perempuan 32 tahun mengeluh benjolan keras di leher depan bawah yang ikut bergerak naik saat menelan disertai beberapa benjolan keras di sisi leher kanan (level III–IV) sejak 6 bulan, tanpa gejala hipertiroid. FNAB nodul tiroid menunjukkan gambaran inti sel "Orphan Annie eye" dengan alur inti (nuclear grooves) dan psammoma bodies. Jenis keganasan tiroid paling umum dengan prognosis terbaik ini adalah?',
    o: [
      'Karsinoma tiroid anaplastik',
      'Karsinoma tiroid papiler (Papillary Thyroid Carcinoma — menyebar dominan lewat jalur limfatik ke KGB leher)',
      'Limfoma nasofaring',
      'Karsinoma sel skuamosa tiroid',
      'Paraganglioma karotis',
    ],
    c: 1,
    e: 'Karsinoma tiroid papiler (~80% kanker tiroid) paling sering mengenai perempuan muda-paruh baya dengan gambaran khas Orphan Annie eye nuclei, psammoma bodies, bermetastasis dominan limfogen ke KGB servikal namun memiliki angka kesintasan terbaik (> 95% 10-year survival).',
  },
  // 35
  {
    topic: 'Karsinoma Tiroid Meduler (Kalsitonin & MEN 2)',
    v: 'Laki-laki 36 tahun datang dengan nodul tiroid dan pembesaran KGB leher serta riwayat diare berulang dan anggota keluarga memiliki feokromositoma. Sel asal tumor tiroid dan penanda tumor serum spesifik yang wajib dipantau untuk kekambuhan adalah?',
    o: [
      'Sel folikuler — Tiroglobulin',
      'Sel parafolikuler C (C-cells) — Kalsitonin serum (sering terkait sindrom MEN 2A / 2B dan mutasi proto-onkogen RET!)',
      'Kelenjar parotis — Amilase',
      'Kelenjar timus — AFP',
      'Epitel laring — SCC antigen',
    ],
    c: 1,
    e: 'Karsinoma tiroid meduler berasal dari sel parafolikuler C yang mensekresi Kalsitonin (dan deposit amiloid pada histopatologi). Karena terkait MEN 2 (feokromositoma), wajib menyingkirkan feokromositoma sebelum operasi tiroid agar tidak memicu krisis hipertensi intraoperatif!',
  },
  // 36
  {
    topic: 'Tumor Badan Karotis (Carotid Body Tumor / Chemodectoma)',
    v: 'Perempuan 47 tahun (tinggal di pegunungan tinggi) memiliki benjolan tidak nyeri berdenyut di sisi lateral leher tepat setinggi percabangan arteri karotis (di tepi anterior M. sternokleidomastoideus setinggi tulang hioid). Pada pemeriksaan palpasi, massa HANYA dapat digerakkan ke arah LATERAL (horizontal kiri-kanan) tetapi TIDAK bisa digerakkan ke atas-bawah ("Fontaine sign positif") dan terdengar bruit di atasnya! Diagnosisnya?',
    o: [
      'Kista brankialis biasa',
      'Tumor badan karotis (Carotid body paraganglioma / chemodectoma)',
      'Kista duktus tiroglosus',
      'Lipoma subkutan',
      'Abses retrofaring',
    ],
    c: 1,
    e: 'Carotid body tumor terletak di bifurkasio karotis (tanda Lyre pada angiografi yang melebarkan sudut karotis interna-eksterna), berdenyut dengan bruit, dan memiliki Fontaine sign positif (mobile ke lateral/horizontal namun terfiksasi secara vertikal sepanjang sumbu pembuluh karotis). Kontraindikasi biopsi insisi/FNAB terbuka tanpa pencitraan vaskular!',
  },
  // 37
  {
    topic: 'Grading Sistem Level Kelenjar Getah Bening Leher',
    v: 'Pada pencatatan stadium TNM kanker kepala-leher, dokter THT menemukan pembesaran KGB metastasis keras di segitiga submandibula (Level I) dan sepanjang rantai vena jugularis interna bagian atas dari dasar tengkorak hingga tulang hioid atau bifurkasio karotis. Pembesaran KGB rantai jugularis superior tersebut termasuk dalam?',
    o: [
      'Level I (Submental & Submandibula)',
      'Level II (KGB Jugular Superior — lokasi tersering metastasis Karsinoma Nasofaring dan Orofaring!)',
      'Level V (Segitiga Posterior leher)',
      'Level VI (Kompartemen Sentral/Pretrakeal)',
      'Level VII (Mediastinum superior)',
    ],
    c: 1,
    e: 'Peta level KGB leher: Level I = submental/submandibula; Level II = jugular superior (batas bawah os hioid/bifurkasio karotis); Level III = jugular media (hioid–kartilago krikoid); Level IV = jugular inferior (krikoid–klavikula); Level V = segitiga posterior; Level VI = kompartemen sentral anterior.',
  },
  // 38
  {
    topic: 'Karsinoma Tonsil / Orofaring Terkait HPV-16',
    v: 'Laki-laki 49 tahun tidak merokok dan tidak minum alkohol datang dengan benjolan leher kanan level II (kistik metastasis) serta sedikit asimetri tonsil kanan tanpa nyeri hebat. Biopsi tonsil menunjukkan karsinoma sel skuamosa p16-positif. Perbedaan klinis terpenting kanker orofaring HPV-positif dibanding yang terkait rokok-alkohol adalah?',
    o: [
      'Prognosisnya jauh lebih buruk dan selalu gagal radiasi',
      'Usia pasien cenderung lebih muda, sering tanpa riwayat rokok/alkohol, sering datang dengan metastasis KGB kistik besar sementara tumor primer kecil tersembunyi di kriptus tonsil/pangkal lidah, namun memiliki respons terapi dan prognosis kelangsungan hidup yang JAUH LEBIH BAIK!',
      'Diterapi hanya dengan penisilin 10 hari',
      'Tidak pernah bermetastasis ke KGB leher',
      'Merupakan tumor jinak non-ganas',
    ],
    c: 1,
    e: 'KSS orofaring terkait HPV (terutama HPV-16, penanda imunohistokimia p16+) mengenai pasien lebih muda dan non-perokok, sensitif terhadap kemoradiasi/bedah robotik transoral, dengan angka kesintasan yang jauh lebih unggul dibanding KSS orofaring HPV-negatif akibat tembakau.',
  },
  // 39
  {
    topic: 'Ameloblastoma Mandibula (Soap Bubble Appearance)',
    v: 'Laki-laki 34 tahun mengeluh pembengkakan keras progresif tidak nyeri pada rahang bawah kiri belakang sejak 2 tahun hingga wajah asimetris dan beberapa gigi molar miring goyang. Foto panoramik mandibula memperlihatkan lesi radiolusen multilokular bersekat khas menyerupai busa sabun ("soap bubble appearance") disertai resorpsi akar gigi. Tumor odontogenik lokal agresif ini adalah?',
    o: [
      'Osteoma sederhana',
      'Ameloblastoma mandibula',
      'Ranula dasar mulut',
      'Kista brankialis',
      'Torus mandibularis',
    ],
    c: 1,
    e: 'Ameloblastoma adalah tumor epitelial odontogenik jinak namun agresif lokal paling sering di daerah molar-ramus mandibula posterior, memberi gambaran khas radiologi multilokular "soap bubble" atau "honeycomb". Terapi: reseksi segmental dengan margin tulang sehat agar tidak kambuh.',
  },
  // 40
  {
    topic: 'Kista Dermoid vs Kista Epidermoid Leher/Dasar Mulut',
    v: 'Remaja 18 tahun memiliki benjolan di bawah dagu garis tengah leher tepat di atas tulang hioid, teraba lunak kenyal seperti adonan roti (doughy), TIDAK ikut bergerak ke atas saat menelan maupun saat menjulurkan lidah, kulit di atasnya sehat. Histopatologi kelak menunjukkan epitel skuamosa berlapis dengan adneksa kulit (folikel rambut dan kelenjar sebasea). Diagnosisnya?',
    o: [
      'Kista duktus tiroglosus',
      'Kista dermoid garis tengah submental/dasar mulut',
      'Higroma kistik',
      'Abses Angina Ludwig',
      'Tumor parotis ganas',
    ],
    c: 1,
    e: 'Meskipun sama-sama terletak di garis tengah leher, kista dermoid mengandung elemen adneksa kulit (rambut, sebasea) sehingga teraba padat-kenyal/doughy dan TIDAK melekat pada tulang hioid (sehingga tidak bergerak naik saat menjulurkan lidah, berbeda dengan kista duktus tiroglosus!).',
  },
  // 41
  {
    topic: 'Hemangioma Infantil Jalan Napas (Subglotis) & Propranolol',
    v: 'Bayi perempuan usia 3 bulan datang dengan stridor bifasik progresif yang baru muncul sejak usia 6 minggu (sempat dikira croup berulang tetapi tidak ada demam!). Pada pemeriksaan kulit wajah di area dagu dan rahang bawah kanan-kiri ("beard distribution") terdapat hemangioma merah ceri datar! Terapi farmakologis lini pertama paling efektif untuk hemangioma subglotik adalah?',
    o: [
      'Radioterapi leher segera pada bayi',
      'Propranolol oral (penghambat beta non-selektif) terpantau di rumah sakit (dengan pemantauan nadi, tekanan darah, dan glukosa)',
      'Antibiotik ampisilin saja',
      'Tonsilektomi',
      'Eksisi laring total',
    ],
    c: 1,
    e: 'Hemangioma di area janggut (beard distribution: preaurikuler, dagu, bibir bawah, leher anterior) pada bayi usia 1–3 bulan berkorelasi tinggi (> 60%) dengan hemangioma subglotis! Propranolol oral saat ini merupakan terapi lini pertama yang sangat efektif mengecilkan hemangioma infantil.',
  },
  // 42
  {
    topic: 'Karsinoma Nasofaring — Sindrom Trotter',
    v: 'Seorang pasien KNF sisi kanan mengalami triad klinis spesifik berupa: (1) tuli konduktif unilateral kanan akibat OME, (2) neuralgia hebat atau hipoestesia rahang bawah/pelipis kanan (distribusi N. V3), dan (3) asimetri pergerakan palatum mole sisi kanan (tidak terangkat simetris akibat invasi M. levator veli palatini). Trias klinis klasik KNF infiltratif dinding lateral ini disebut?',
    o: [
      'Trias Samter',
      'Trias Trotter (Trotter triad)',
      'Trias Gradenigo',
      'Trias Virchow',
      'Trias Cushing',
    ],
    c: 1,
    e: 'Trias Trotter khas untuk tumor nasofaring yang menginfiltrasi dinding lateral melalui sinus Morgagni: tuli konduktif unilateral (sumbatan tuba Eustachius), nyeri/baal cabang mandibularis N. trigeminus (N. V3), dan imobilitas/asimetri palatum mole ipsilateral.',
  },
  // 43
  {
    topic: 'Trauma Tembus Leher — Pembagian Zona I, II, III',
    v: 'Korban penusukan pisau datang ke IGD dengan luka tusuk aktif mengeluarkan darah di sisi lateral leher setinggi kartilago tiroid (antara kartilago krikoid hingga angulus mandibula) disertai hematoma meluas dan suara serak. Zona anatomis trauma leher yang paling mudah diakses secara bedah langsung dan menjadi lokasi luka pasien ini adalah?',
    o: [
      'Zona I (antara klavikula/takik suprasternal hingga kartilago krikoid — berisiko mengenai pembuluh besar mediastinum dan apeks paru)',
      'Zona II (antara kartilago krikoid hingga angulus mandibula — zona paling sering terkena dan paling mudah dieksplorasi bedah)',
      'Zona III (di atas angulus mandibula hingga basis kranii — sangat sulit diakses bedah sehingga butuh angiografi/endovaskular)',
      'Zona IV (regio oksipital belakang)',
      'Zona V (rongga toraks bawah)',
    ],
    c: 1,
    e: 'Pembagian zona leher trauma tembus (Monson/Roon-Christensen): Zona I = klavikula hingga kartilago krikoid; Zona II = kartilago krikoid hingga angulus mandibula (paling sering terkena, akses bedah paling langsung; tanda "hard signs" seperti hematoma meluas/perdarahan aktif -> eksplorasi bedah segera); Zona III = di atas angulus mandibula sampai dasar tengkorak.',
  },
  // 44
  {
    topic: 'Komplikasi Diseksi Leher Radikal (Cedera Nervus Aksesorius N. XI)',
    v: 'Seorang pasien pasca-operasi diseksi leher untuk metastasis KGB level V mengeluh bahu kanannya terasa nyeri tumpul, jatuh merosot lebih rendah ("shoulder drop"), tidak mampu mengangkat lengan lurus di atas sudut 90 derajat (abduksi di atas bahu terganggu), dan terjadi "winging" skapula ringan. Saraf yang mengalami cedera saat operasi segitiga posterior leher adalah?',
    o: [
      'Nervus hipoglosus (N. XII)',
      'Nervus aksesorius spinalis (N. XI) yang mempersarafi M. trapezius dan M. sternokleidomastoideus',
      'Nervus frenikus (C3–C5)',
      'Nervus fasialis cabang marginal mandibula',
      'Nervus vagus (N. X)',
    ],
    c: 1,
    e: 'Nervus aksesorius (N. XI) berjalan dangkal tepat di bawah fasia atap segitiga posterior leher (Level V), sehingga sangat rentan cedera saat biopsi KGB posterior atau diseksi leher radikal -> kelumpuhan M. trapezius (bahu turun/shoulder drop, nyeri bahu, abduksi lengan > 90 derajat melemah).',
  },
  // 45
  {
    topic: 'Cedera Cabang Marginal Mandibula N. VII saat Insisi Submandibula',
    v: 'Saat dokter melakukan insisi abses submandibula atau pengangkatan kelenjar submandibula terlalu tinggi tepat di tepi rahang bawah tanpa menjaga bidang fascia servikalis profunda, komplikasi pascaoperasi yang tampak saat pasien tersenyum adalah?',
    o: [
      'Dahi tidak bisa berkerut',
      'Sudut bibir sisi operasi tidak bisa ditarik ke bawah/samping saat tersenyum atau menyeringai ("asymmetric lower lip") akibat cedera ramus marginalis mandibulae N. VII',
      'Lidah mencong ke sisi sehat',
      'Kelopak mata atas tidak bisa dibuka (ptosis)',
      'Suara hilang total',
    ],
    c: 1,
    e: 'Ramus marginalis mandibulae (cabang N. VII) melintas superficial tepat 1–2 cm di bawah tepi inferior mandibula di atas kelenjar submandibula; insisi submandibula harus dibuat >= 2 cm (2 jari) di bawah tepi mandibula agar tidak melukai saraf penggerak sudut bibir bawah (M. depressor anguli oris).',
  },
  // 46
  {
    topic: 'Cedera Nervus Hipoglosus (N. XII) Pasca-Operasi Leher',
    v: 'Setelah operasi massa leher dalam, dokter meminta pasien menjulurkan lidah lurus ke depan dan tampak ujung lidah berbelok menyimpang ke sisi KANAN ("deviasi ke kanan"), disertai fasikulasi dan atrofi lidah belahan kanan beberapa bulan kemudian. Di sisi manakah letak lesi saraf N. XII pasien ini?',
    o: [
      'Nervus hipoglosus KIRI (kontralateral)',
      'Nervus hipoglosus KANAN (lesi lower motor neuron N. XII selalu mendorong ujung lidah berdeviasi ke SISI YANG LUMPUH/LESI akibat dorongan M. genioglossus sehat dari sisi berlawanan!)',
      'Nervus glosofaringeus bilateral',
      'Nervus trigeminus kanan',
      'Nervus fasialis kiri',
    ],
    c: 1,
    e: 'Aturan klasik N. XII ("lick your wounds"): pada lesi perifer N. XII kanan, M. genioglossus kiri yang sehat mendorong dasar lidah ke depan sehingga ujung lidah terjulur berbelok ke sisi kanan (sisi lesi).',
  },
  // 47
  {
    topic: 'Sindrom Horner Pasca-Trauma atau Tumor Leher/Apeks Paru',
    v: 'Seorang pasien dengan massa tumor leher dalam yang menginvasi rantai simpatis servikalis kanan datang dengan keluhan kelopak mata kanan agak turun (ptosis ringan), pupil kanan lebih kecil daripada kiri (miosis, makin nyata di ruang gelap), dan kulit wajah kanan lebih kering tidak berkeringat (anhidrosis ipsilateral). Kumpulan gejala ini adalah?',
    o: [
      'Sindrom Gradenigo',
      'Sindrom Horner (triad: ptosis ringan otot Muller, miosis, anhidrosis ipsilateral akibat lesi jalur simpatis servikalis)',
      'Sindrom Ramsay Hunt',
      'Sindrom Frey',
      'Sindrom Meniere',
    ],
    c: 1,
    e: 'Sindrom Horner terjadi akibat kerusakan jaras simpatis oculosympathetic (hipotalamus -> C8–T2/ganglion stellata/rantai simpatis servikalis di belakang selubung karotis -> orbita), ditandai trias klasik: ptosis ringan, miosis, dan anhidrosis ipsilateral.',
  },
  // 48
  {
    topic: 'Mucocele / Kista Radikuler vs Odontogenik & Infeksi Leher',
    v: 'Pasien dewasa muda mengalami pembengkakan pipi dan rahang bawah nyeri tekan setelah membiarkan sisa akar gigi molar pertama bawah membusuk. Pemeriksaan THT/bedah mulut menunjukkan gigi goyang nyeri perkusi disertai abses vestibular bukal. Prinsip terpenting dalam pencegahan berulangnya infeksi ruang leher dalam (submandibula/parafaring/Angina Ludwig) maupun sinusitis dentogen adalah?',
    o: [
      'Hanya memberikan obat kumur setiap 6 bulan',
      'Eradikasi sumber fokal infeksi gigi (perawatan saluran akar atau pencabutan gigi penyebab setelah fase akut terkendali)',
      'Membiarkan gigi busuk karena takut berdarah selamanya',
      'Tonsilektomi bilateral',
      'Radioterapi mandibula',
    ],
    c: 1,
    e: 'Lebih dari 70–80% kasus Angina Ludwig, abses submandibula, dan abses ruang mastikator/parafaring dewasa bersumber dari infeksi odontogenik (terutama molar 2 dan 3 bawah yang akarnya berada di bawah perlekatan M. mylohioid). Eradikasi sumber gigi penyebab mutlak dilakukan.',
  },
  // 49
  {
    topic: 'Tatalaksana Awal Sialadenitis & Batu Kecil (Konservatif Sialogogue)',
    v: 'Perempuan 31 tahun datang dengan nyeri dan pembengkakan ringan kelenjar submandibula kanan saat makan sejak 2 hari; ultrasonografi menunjukkan satu batu sangat kecil (2 mm) di dekat muara anterior duktus Wharton tanpa tanda abses maupun sepsis. Terapi konservatif awal di rumah untuk mendorong keluarnya batu kecil tersebut adalah?',
    o: [
      'Reseksi seluruh kelenjar submandibula hari itu juga',
      'Hidrasi adekuat, kompres hangat, pijat lembut kelenjar ke arah muara duktus, serta pemberian perangsang produksi air liur (sialogogue seperti permen asam/irisan lemon) ditambah analgesik',
      'Puasa minum total 3 hari',
      'Kemoterapi intravena',
      'Pemasangan tampon Bellocq',
    ],
    c: 1,
    e: 'Batu kelenjar liur berukuran sangat kecil di muara distal duktus Wharton sering keluar spontan dengan terapi konservatif (hidrasi, sialogogue/asam sitrat, pijat milking kelenjar, kompres hangat, NSAID). Jika batu tetap tersangkut dilakukan sialendoskopi atau marsupialisasi transoral (sialolitotomi), dan eksisi kelenjar hanya bila batu proksimal intraglandular kronis berulang.',
  },
  // 50
  {
    topic: 'Skrining Dini Kanker Nasofaring & Red Flags Leher Dewasa',
    v: 'Seorang laki-laki usia 50 tahun datang ke poli umum dengan keluhan utama "benjolan di leher sisi samping atas sejak 6 minggu yang tidak terasa nyeri dan perlahan membesar", tidak ada sakit gigi atau radang tenggorok akut, sebelumnya pernah diberi antibiotik 1 minggu di klinik lain namun benjolan tetap tidak mengecil. Tindakan paling bijak dokter layanan primer adalah?',
    o: [
      'Memberikan ulang 3 siklus antibiotik berbeda selama 2 bulan lagi',
      'Mencurigai keganasan kepala-leher (KNF atau metastasis KSS primer tersembunyi) karena massa leher persisten > 2–4 minggu pada dewasa > 40 tahun tidak nyeri yang gagal mengecil dengan antibiotik; lakukan pemeriksaan lengkap hidung-tenggorok-telinga dan SEGERA RUJUK ke dokter Sp.THT-KL untuk nasoendoskopi dan biopsi/FNAB!',
      'Menyatakan itu hanya pegal otot biasa dan menyuruh pijat tradisional',
      'Langsung menyayat benjolan di ruang tindakan puskesmas tanpa pemeriksaan THT',
      'Memberikan kortikosteroid jangka panjang tanpa diagnosis',
    ],
    c: 1,
    e: 'Aturan emas massa leher dewasa: setiap benjolan leher lateral yang tidak nyeri, padat-keras, menetap > 2–4 minggu pada orang dewasa > 40 tahun (terutama gagal antibiotik) harus dianggap keganasan (sering KNF atau metastasis KSS) sampai terbukti bukan, dan wajib dirujuk untuk endoskopi THT menyeluruh serta FNAB sebelum tindakan bedah apapun!',
  },
];

export const THT_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `tht-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
