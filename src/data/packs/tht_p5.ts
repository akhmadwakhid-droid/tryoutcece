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
    topic: 'Skor Centor Modifikasi (McIsaac) pada Faringitis Akut',
    v: 'Laki-laki 21 tahun datang dengan nyeri menelan hebat sejak 2 hari, demam 38,7 C, tidak ada batuk maupun pilek, terdapat eksudat putih keabuan pada tonsil bilateral dan pembesaran KGB servikal anterior yang nyeri tekan (total skor Centor/McIsaac = 4). Terapi paling tepat?',
    o: [
      'Tonsilektomi darurat saat itu juga',
      'Antijamur flukonazol 7 hari',
      'Cukup obat kumur antiseptik tanpa antibiotik',
      'Antibiotik penisilin/amoksisilin 10 hari + antipiretik',
      'Antivirus asiklovir 5 hari',
    ],
    c: 3,
    e: 'Skor Centor modifikasi >= 4 (demam > 38 C, eksudat tonsil, limfadenopati servikal anterior nyeri tekan, tidak ada batuk, usia 15–44 tahun) menunjukkan probabilitas tinggi infeksi GAS; dianjurkan antibiotik penisilin V atau amoksisilin 10 hari untuk mencegah komplikasi demam reumatik.',
  },
  // 2
  {
    topic: 'Mononukleosis Infeksiosa vs Faringitis Bakterial',
    v: 'Mahasiswi 19 tahun mengeluh nyeri tenggorok berat, demam tinggi 1 minggu, lemas berkepanjangan, eksudat tonsil tebal, limfadenopati servikal POSTERIOR menyeluruh, dan splenomegali ringan. Saat sebelumnya diberi ampisilin oleh klinik luar, langsung muncul ruam makulopapular kemerahan di seluruh tubuh! Penyebab tersering kondisi ini adalah?',
    o: [
      'Neisseria gonorrhoeae',
      'Virus Epstein-Barr',
      'Corynebacterium diphtheriae',
      'Candida albicans',
      'Streptococcus pyogenes',
    ],
    c: 1,
    e: 'Trias mononukleosis infeksiosa (EBV): demam, faringitis eksudatif, limfadenopati (sering servikal posterior) disertai splenomegali/limfosit atipik, serta ruam makulopapular khas setelah pemberian ampisilin/amoksisilin.',
  },
  // 3
  {
    topic: 'Faringitis Kronis Atrofi vs Granular (Hiperplastik)',
    v: 'Seorang guru SMP mengeluh tenggorok sering terasa kering, mengganjal, berlendir lengket, dan berdehem sejak 6 bulan terakhir. Pada orofaring tampak dinding faring posterior menebal tidak rata dengan banyak benjolan limfoid kemerahan multipel ("cobblestone appearance") dan lateral bands menonjol. Diagnosisnya adalah?',
    o: [
      'Faringitis kronis granular',
      'Epiglotitis akut',
      'Abses retrofaring akut',
      'Kista brankialis',
      'Difteri faring',
    ],
    c: 0,
    e: 'Faringitis kronis hiperplastik ditandai hipertrofi nodul limfoid submukosa dinding faring posterior tampak berbenjol-benjol (granular/cobblestone) akibat iritasi kronis (post-nasal drip, refluks, debu/kapur, merokok, penyalahgunaan suara).',
  },
  // 4
  {
    topic: 'Gradasi Ukuran Tonsil (Brodsky)',
    v: 'Pada pemeriksaan orofaring seorang anak 8 tahun, kedua tonsil palatina terlihat membesar melewati pilar anterior dan mengisi lebih dari 50% sampai kurang dari 75% jarak antara kedua pilar tonsil, namun tidak sampai saling bersentuhan di garis tengah (belum "kissing tonsils"). Ukuran tonsil tersebut tercatat sebagai?',
    o: [
      'T1',
      'T0',
      'T3',
      'T4',
      'T2',
    ],
    c: 2,
    e: 'Skala Brodsky: T0 = tidak ada/pasca-tonsilektomi; T1 = < 25% lebar orofaring (dalam fosa tonsilaris); T2 = 25–50%; T3 = 50–75%; T4 = > 75% atau saling bersentuhan di tengah (kissing tonsils).',
  },
  // 5
  {
    topic: 'Indikasi Absolut Tonsilektomi (Paradise Criteria)',
    v: 'Anak perempuan 9 tahun dibawa ibunya karena tonsil T3–T3 berulang kali meradang, dan yang paling mengkhawatirkan ibu adalah anak mendengkur sangat keras tiap malam diselingi henti napas 10–15 detik saat tidur (OSAS), sulit makan hingga berat badan kurang, dan sempat terjadi kejang demam berulang. Indikasi absolut tonsilektomi (dan adenoidektomi) pada kasus ini adalah?',
    o: [
      'Rinitis alergi intermiten',
      'Keinginan kosmetik keluarga',
      'Sekadar tonsil T2 tanpa keluhan sama sekali',
      'Sekali episode faringitis ringan 6 bulan lalu',
      'Obstruksi napas saat tidur (OSA) hipertrofi adenotonsil',
    ],
    c: 4,
    e: 'Indikasi absolut tonsilektomi menurut AAO-HNS/Paradise: hipertrofi tonsil menimbulkan obstruksi jalan napas atas (OSAS), kor pulmonale, disfagia berat/gagal tumbuh, kecurigaan keganasan (asimetri unilateral mencurigakan), atau abses peritonsil berulang.',
  },
  // 6
  {
    topic: 'Kriteria Infeksi Berulang (Paradise) untuk Tonsilektomi',
    v: 'Menurut kriteria Paradise klasik, berapa frekuensi minimal episode tonsilitis akut terdokumentasi yang menjadi indikasi relatif/standar pertimbangan tonsilektomi pada anak?',
    o: [
      '≥ 7×/1 thn, ≥ 5×/thn (2 thn), atau ≥ 3×/thn (3 thn)',
      'Hanya bila muncul tonsilolit kecil satu kali saja',
      'Minimal 2 episode tonsilitis akut dalam 1 tahun terakhir',
      'Setiap kali pilek ringan sebanyak 2 kali setahun',
      'Minimal 1 episode tonsilitis setiap 5 tahun sekali',
    ],
    c: 0,
    e: 'Kriteria Paradise untuk tonsilektomi akibat infeksi rekuren: >= 7 episode pada tahun terakhir, >= 5 episode/tahun selama 2 tahun berurutan, atau >= 3 episode/tahun selama 3 tahun berurutan, disertai bukti klinis objektif (suhu > 38,3 C, eksudat, limfadenopati, atau GAS+).',
  },
  // 7
  {
    topic: 'Tonsilitis Difteri (Bull Neck & Pseudomembran)',
    v: 'Anak laki-laki 6 tahun belum pernah imunisasi lengkap datang dengan demam subfebris, lemas berat, suara serak seperti stridor, leher membengkak sangat besar di kedua sisi ("bull neck"), dan di tonsil-faring tampak selaput putih keabuan tebal kotor yang SANGAT SULIT diangkat dan langsung BERDARAH ketika dicoba dilepas dengan spatel. Tata laksana spesifik segera adalah?',
    o: [
      'Berikan obat kortikosteroid topikal semprot hidung rutin',
      'Tonsilektomi cito dan kupas paksa seluruh selaput sampai bersih',
      'Berikan obat antivirus asiklovir oral selama 7 hari penuh',
      'Hanya berkumur larutan antiseptik povidon iodin di rumah',
      'Isolasi ketat, ADS segera, penisilin/eritromisin & jalan napas',
    ],
    c: 4,
    e: 'Difteri (Corynebacterium diphtheriae) membentuk pseudomembran abu-abu melekat erat mudah berdarah bila dilepas dan limfadenitis servikal masif (bull neck). Toksin harus segera dinetralisasi dengan Anti-Difteri Serum (ADS) setelah uji kulit + antibiotik eritromisin/penisilin untuk mengeradikasi kuman.',
  },
  // 8
  {
    topic: 'Komplikasi Fatal Sistemik Difteri (Eksotoksin)',
    v: 'Seorang anak penderita difteri faring hari ke-10 tiba-tiba mengalami bradikardia berat, blok atrioventrikular total pada EKG, hipotensi, serta kelemahan palatum mole (suara sengau/regurgitasi cairan melalui hidung saat minum). Organ target utama eksotoksin difteri di luar jalan napas yang menyebabkan komplikasi paling sering menimbulkan kematian adalah?',
    o: [
      'Kartilago meniskus lutut',
      'Kornea dan retina perifer',
      'Glomerulus ginjal dan kolon desendens saja',
      'Miokardium dan saraf perifer/kranial',
      'Pankreas eksokrin',
    ],
    c: 3,
    e: 'Eksotoksin Corynebacterium diphtheriae menghambat faktor elongasi EF-2 (sintesis protein) sehingga merusak miokardium (miokarditis minggu ke-1 sampai ke-2, penyebab kematian tersering) dan saraf kranial/perifer (paralisis palatum mole, otot mata, hingga diafragma).',
  },
  // 9
  {
    topic: 'Tonsilitis Kronis & Detritus / Kriptus Melebar',
    v: 'Perempuan 24 tahun mengeluh napas berbau tidak sedap (halitosis) dan sering keluar butiran putih keju berbau busuk dari tenggorokannya sejak 1 tahun tanpa demam saat ini. Pemeriksaan fisik memperlihatkan permukaan tonsil tidak rata berbenjol, kriptus melebar terisi butiran putih kekuningan (detritus/tonsilolit), dan arkus anterior tampak hiperemis. Diagnosis yang tepat?',
    o: [
      'Karsinoma laring',
      'Abses peritonsil akut',
      'Tonsilitis kronis',
      'Angina Plaut-Vincent',
      'Difteri toksik',
    ],
    c: 2,
    e: 'Tanda klinis klasik tonsilitis kronis eksaserbasi tenang/menetap adalah kriptus tonsil melebar, terisi detritus (tonsilolit), mukosa permukaan tidak rata, dan arkus anterior hiperemis akibat proses inflamasi berulang.',
  },
  // 10
  {
    topic: 'Angina Plaut-Vincent (Fuso-spirochetal)',
    v: 'Laki-laki 29 tahun dengan kebersihan gigi dan mulut sangat buruk serta malnutrisi mengeluh nyeri tenggorok dan gusi berdarah bau busuk hebat sejak 5 hari. Pada pemeriksaan tampak ulkus nekrotik dalam berbatas jelas tertutup pseudomembran keabuan pada SATU tonsil dan gusi sekitarnya, mudah terangkat menyisakan dasar berdarah. Organisme penyebabnya adalah?',
    o: [
      'Virus varicella-zoster',
      'Klebsiella ozaenae',
      'Bordetella pertussis',
      'Fusobacterium & Borrelia',
      'Streptococcus pneumoniae',
    ],
    c: 3,
    e: 'Angina Plaut-Vincent (acute necrotizing ulcerative tonsillitis/gingivitis) disebabkan infeksi campuran fusospiroketal (Fusobacterium dan Borrelia vincentii) pada higiene oral buruk; diterapi antibiotik penisilin + metronidazol serta perbaikan higiene oral.',
  },
  // 11
  {
    topic: 'Abses Peritonsil (Quinsy) — Trias Khas & Terapi',
    v: 'Laki-laki 26 tahun datang dengan demam tinggi, nyeri menelan sangat hebat sisi kanan menjalar ke telinga kanan (otalgia refleks), suara bergumam seperti menelan kentang panas ("hot potato voice"), mengeluarkan banyak air liur (drooling), dan hanya mampu membuka mulut 1,5 cm (trismus). Orofaring menunjukkan pembengkakan supratonsilar kanan yang mendorong tonsil ke inferomedial dan uvula terdorong deviasi ke sisi KIRI. Tindakan definitif paling tepat?',
    o: [
      'Aspirasi/insisi superomedial palatum mole + antibiotik IV',
      'Pemasangan tampon posterior Bellocq selama 3 hari penuh',
      'Observasi rawat jalan hanya dengan tablet isap antiseptik',
      'Berkumur air garam hangat saja di rumah selama 7 hari',
      'Trakeostomi rutin pada semua kasus tanpa aspirasi pus',
    ],
    c: 0,
    e: 'Abses peritonsil (Quinsy) ditandai trismus, hot potato voice, drooling, dan deviasi uvula ke sisi kontralateral sehat. Tata laksana kunci adalah aspirasi jarum atau insisi-drainase abses segera ditambah antibiotik spektrum luas mencakup aerob-anaerob.',
  },
  // 12
  {
    topic: 'Abses Retrofaring pada Anak Kecil',
    v: 'Anak laki-laki 3 tahun pasca-ISPA 1 minggu lalu datang dengan demam tinggi, menolak makan/minum, leher kaku mendongak ke belakang (hiperekstensi/opistotonus leher), stridor inspirasi, dan suara parau-muffled. Orofaring memperlihatkan penonjolan licin dinding posterior faring di garis tengah/parasagital. Foto rontgen leher lateral menunjukkan pelebaran jaringan lunak prevertebral (> 7 mm setinggi C2 atau > 14 mm setinggi C6 pada anak). Diagnosisnya?',
    o: [
      'Abses retrofaring',
      'Hipertrofi tonsil T2 bilateral',
      'Laringomalasia kongenital',
      'Kista duktus tiroglosus',
      'Abses peritonsil',
    ],
    c: 0,
    e: 'Pada balita < 5 tahun, KGB retrofaring (node of Rouviere/Gillette) masih ada sehingga ISPA/nasofaringitis dapat bersupurasi menjadi abses retrofaring (leher kaku ekstensi, stridor, penonjolan dinding faring belakang, dan penebalan ruang prevertebral pada X-ray lateral). Membutuhkan drainase operatif + antibiotik IV dan proteksi jalan napas.',
  },
  // 13
  {
    topic: 'Abses Parafaring (Ruang Lateral Faring)',
    v: 'Perempuan 35 tahun pasca-pencabutan gigi molar bawah mengalami demam tinggi, trismus hebat, nyeri leher lateral, pembengkakan leher sisi luar di sekitar angulus mandibula mendorong dinding lateral faring dan tonsil ke arah medial (tanpa pembengkakan palatum mole seperti Quinsy), serta nyeri saat menggerakkan leher. Ruang leher dalam yang terlibat adalah?',
    o: [
      'Ruang tiroid medial',
      'Ruang parafaring',
      'Ruang retrofaring',
      'Ruang peritonsil',
      'Ruang mastikator murni',
    ],
    c: 1,
    e: 'Abses parafaring ditandai trias: (1) trismus akibat iritasi M. pterigoideus medialis, (2) pembengkakan angulus mandibula/leher lateral, dan (3) pergeseran tonsil/dinding lateral faring ke medial. Komplikasi vaskularnya fatal (tromboflebitis V. jugularis interna/sindrom Lemierre atau ruptur A. karotis).',
  },
  // 14
  {
    topic: 'Angina Ludwig (Selulitis Ruang Submandibula Bilateral)',
    v: 'Laki-laki 42 tahun dengan gigi geraham bawah kanan-kiri berlubang parah mengalami pembengkakan sangat keras seperti papan ("woody induration") di dasar mulut dan leher bawah dagu secara BILATERAL tanpa fluktuasi, lidah terdorong ke atas dan ke belakang menyentuh palatum sehingga sulit bernapas, sesak, dan stridor. Tindakan prioritas PERTAMA yang menyelamatkan nyawa pasien ini adalah?',
    o: [
      'Memijat keras area bawah dagu agar bengkak turun',
      'Pemberian parasetamol oral dan kontrol 3 hari',
      'Amankan jalan napas, antibiotik IV & insisi',
      'Pencabutan gigi langsung tanpa amankan jalan napas',
      'Pemasangan selang NGT paksa melalui lubang hidung',
    ],
    c: 2,
    e: 'Angina Ludwig adalah selulitis cepat dan mematikan pada ruang submandibula, sublingual, dan submental bilateral yang mendorong lidah ke posterior menyumbat jalan napas! Kematian terutama akibat asfiksia, sehingga proteksi jalan napas adalah prioritas mutlak nomor satu.',
  },
  // 15
  {
    topic: 'Hipertrofi Adenoid (Adenoid Facies)',
    v: 'Anak laki-laki 7 tahun selalu bernapas lewat mulut sejak kecil, tidur mendengkur keras, suara bindeng (hiponasal), sering terkena otitis media efusi bilateral. Tampak wajah anak memanjang sempit, mulut selalu terbuka, gigi seri atas tonggos/maju, palatum melengkung tinggi ("gothic arch palate"), dan ekspresi tampak tumpul. Gambaran klasik ini dan pemeriksaan penunjangnya adalah?',
    o: [
      'Karsinoma nasofaring',
      'Allergic shiners akibat rinitis alergi',
      'Sindrom Cushing',
      'Adenoid facies akibat hipertrofi adenoid',
      'Kretinisme tiroid',
    ],
    c: 3,
    e: 'Hipertrofi adenoid kronis menyumbat nasofaring dan tuba Eustachius sehingga memicu pernapasan mulut kronis yang membentuk wajah khas Adenoid facies (wajah sempit panjang, mulut terbuka, maloklusi gigi, palatum tinggi) serta suara hiponasal.',
  },
  // 16
  {
    topic: 'Epiglotitis Akut (Supraglotitis) — Thumbprint Sign',
    v: 'Anak laki-laki 4 tahun tiba-tiba demam sangat tinggi 39,5 C, tampak toksik berat, duduk membungkuk ke depan bertumpu pada kedua tangan dengan dagu maju ("tripod position"), terus meneteskan air liur (drooling) karena tak bisa menelan, dan suara redam (muffled), namun TIDAK disertai batuk menggonggong. Apa pantangan MUTLAK saat pemeriksaan awal sebelum jalan napas aman?',
    o: [
      'Menjaga anak tetap tenang di dalam pangkuan ibunya',
      'Memaksa periksa tenggorok pakai spatel lidah (spasme laring)',
      'Menghubungi tim anestesi dan THT untuk intubasi di kamar OK',
      'Menyiapkan antibiotik IV generasi ke-3 sefotaksim/seftriakson',
      'Memberikan oksigen aliran bebas dengan masker wajah',
    ],
    c: 1,
    e: 'Epiglotitis akut (Haemophilus influenzae tipe b) merupakan kegawatdaruratan jalan napas atas absolut (4D: Dyspnea, Dysphagia, Dysphonia, Drooling + tripod position + Thumbprint sign pada X-ray lateral). Jangan menekan lidah dengan spatel atau membuat anak menangis sebelum tim jalan napas (intubasi/trakeostomi) siap!',
  },
  // 17
  {
    topic: 'Croup (Laringotrakeobronkitis Akut) — Steeple Sign',
    v: 'Anak 2 tahun mengalami pilek dan demam subfebris sejak 2 hari, lalu malam ini tiba-tiba batuk keras berbunyi menggonggong seperti anjing laut ("barking cough"), suara serak, dan stridor inspirasi saat menangis maupun istirahat. Foto leher AP menunjukkan penyempitan subglotis simetris berbentuk menara gereja ("steeple sign"). Penyebab tersering dan terapi lini pertama Croup derajat sedang-berat adalah?',
    o: [
      'Haemophilus influenzae tipe b',
      'Virus Parainfluenza tipe 1',
      'Corynebacterium diphtheriae',
      'Staphylococcus aureus',
      'Streptococcus grup A',
    ],
    c: 1,
    e: 'Croup (laringotrakeobronkitis viral, tersering Parainfluenza virus) khas dengan barking cough + stridor + suara serak + steeple sign di foto AP. Deksametason dosis tunggal merupakan terapi utama semua derajat croup, ditambah nebulisasi epinefrin untuk croup sedang-berat (stridor saat istirahat).',
  },
  // 18
  {
    topic: 'Laringitis Akut & Terapi Voice Rest',
    v: 'Seorang penyiar radio berusia 27 tahun datang dengan keluhan suara mendadak serak berat bahkan hampir hilang (afonia) sejak 2 hari setelah mengalami batuk pilek. Tidak ada sesak napas maupun stridor. Laringoskopi menunjukkan kedua pita suara merah bengkak simetris dengan pergerakan aduksi dan abduksi normal. Anjuran tata laksana terpenting?',
    o: [
      'Sering berbisik keras saat siaran agar terlatih',
      'Tindakan biopsi pita suara segera di ruang poli',
      'Istirahat suara, hidrasi & stop iritan',
      'Antibiotik siprofloksasin 14 hari kasus viral',
      'Operasi trakeostomi preventif sesegera mungkin',
    ],
    c: 2,
    e: 'Pada laringitis akut viral non-komplikasi, kunci pemulihan adalah voice rest total (berbisik justru menegangkan pita suara lebih berat daripada bicara pelan normal!), hidrasi cukup, dan inhalasi uap; antibiotik tidak diperlukan kecuali ada kecurigaan superinfeksi bakterial.',
  },
  // 19
  {
    topic: 'Laringomalasia Kongenital',
    v: 'Bayi laki-laki usia 3 minggu dibawa ibunya karena napas berbunyi mengorok bernada tinggi saat menarik napas (stridor inspiratoar) sejak usia 1 minggu. Bunyi stridor mengeras saat bayi menangis, menyusu, atau berbaring telentang, namun berkurang nyata ketika bayi tengkurap (posisi prone). Tumbuh kembang baik tanpa sianosis. Temuan khas laringoskopi fleksibel dan prognosisnya?',
    o: [
      'Laringomalasia (epiglotis omega); membaik usia 12–24 bulan',
      'Celah laring posterior berat tipe IV kongenital',
      'Paralisis pita suara bilateral akibat trauma lahir',
      'Serangan croup laringotrakeobronkitis kronis menetap',
      'Massa tumor ganas subglotik pada bayi baru lahir',
    ],
    c: 0,
    e: 'Laringomalasia adalah penyebab tersering stridor kronik neonatus: stridor inspiratoris memburuk saat telentang/makan/menangis dan membaik saat tengkurap. Laringoskopi memperlihatkan epiglotis omega-shaped yang kolaps ke dalam. Sekitar 90% sembuh spontan usia 1–2 tahun; supraglotoplasti hanya pada kasus berat (gagal tumbuh/apnea/sianosis).',
  },
  // 20
  {
    topic: 'Vocal Cord Nodule (Singer Nodes)',
    v: 'Seorang guru taman kanak-kanak dan penyanyi paduan suara usia 31 tahun mengeluh suara serak persisten dan cepat lelah saat berbicara sejak 5 bulan terakhir. Pada laringoskopi videostroboskopi ditemukan benjolan kecil simetris BILATERAL berwarna keputihan di pertemuan sepertiga anterior dan dua pertiga posterior kedua pita suara sejati. Terapi lini pertama kondisi ini adalah?',
    o: [
      'Terapi suara; bedah mikrolaring hanya bila refrakter',
      'Pemberian antibiotik dosis tinggi selama 1 bulan',
      'Tindakan bedah laringektomi parsial secepatnya',
      'Tindakan radioterapi daerah leher sesegera mungkin',
      'Pemberian kortikosteroid sistemik jangka panjang',
    ],
    c: 0,
    e: 'Nodul pita suara (singer/screamer nodules) terletak simetris bilateral di batas 1/3 anterior dan 2/3 posterior (titik benturan mekanik maksimal saat fonasi). Lini pertamanya adalah terapi suara konservatif (voice therapy & higiene vokal), bukan langsung operasi.',
  },
  // 21
  {
    topic: 'Papilomatosis Laring Rekuren (RRP)',
    v: 'Anak laki-laki 5 tahun dibawa dengan suara serak progresif sejak 6 bulan yang kini disertai sesak napas dan stridor saat aktivitas ringan. Laringoskopi menunjukkan massa multipel bertangkai seperti buah anggur/kembang kol menutupi hampir seluruh pita suara. Riwayat ibu memiliki kutil kelamin saat persalinan pervaginam. Etiologi kelainan ini adalah?',
    o: [
      'Haemophilus influenzae',
      'Streptococcus viridans',
      'Virus Epstein-Barr (EBV)',
      'HPV tipe 6 dan 11',
      'Virus Herpes Simpleks 2',
    ],
    c: 3,
    e: 'Recurrent Respiratory Papillomatosis (RRP) pada anak ditularkan vertikal saat persalinan dari ibu terinfeksi HPV tipe 6 atau 11. Menimbulkan tumor jinak eksofitik berulang di laring yang dapat menyumbat jalan napas dan membutuhkan eksisi mikrolaring berulang.',
  },
  // 22
  {
    topic: 'Paralisis Pita Suara Unilateral Pasca-Tiroidektomi',
    v: 'Perempuan 40 tahun sehari setelah menjalani operasi tiroidektomi total mengeluh suara mendadak lemah serak berdesis ("breathy voice") dan sering tersedak saat minum cairan, tanpa sesak napas berat. Laringoskopi menunjukkan pita suara kiri terfiksasi diam di posisi paramedian sedangkan pita suara kanan bergerak normal. Saraf yang mengalami cedera adalah?',
    o: [
      'Nervus glosofaringeus (N. IX)',
      'Ramus eksternus N. laringeus superior bilateral',
      'Nervus fasialis (N. VII)',
      'Nervus laringeus rekurens kiri unilateral',
      'Nervus hipoglosus (N. XII)',
    ],
    c: 3,
    e: 'Cedera nervus laringeus rekurens unilateral menyebabkan pita suara ipsilateral diam (terfiksasi di posisi paramedian), menimbulkan suara lemah/breathy tanpa obstruksi napas berat. (Bila cedera BILATERAL, kedua pita suara berada di garis tengah -> stridor berat dan asfiksia akut!).',
  },
  // 23
  {
    topic: 'Paralisis Pita Suara Bilateral Pasca-Tiroidektomi (Kegawatdaruratan)',
    v: 'Sesaat setelah ekstubasi pasca-tiroidektomi total pada seorang pasien gondok besar, pasien langsung mengalami stridor inspiratoris sangat keras, retraksi suprasternal hebat, gelisah, dan saturasi oksigen anjlok cepat meskipun suara sebelum ekstubasi masih sempat terdengar. Laringoskopi cepat memperlihatkan kedua pita suara diam rapat di posisi garis tengah (median/paramedian). Diagnosis dan tindakan segera?',
    o: [
      'Hematoma septum nasi akut',
      'Cedera N. laringeus rekurens',
      'Laringitis akut derajat ringan',
      'Cedera nervus aksesorius XI',
      'Serangan asma bronkial akut',
    ],
    c: 1,
    e: 'Cedera N. laringeus rekurens bilateral menyebabkan kedua pita suara lumpuh pada posisi adduksi di garis tengah sehingga menutup rima glotis (stridor berat + obstruksi napas fatal). Harus segera diamankan dengan reintubasi endotrakeal atau trakeostomi.',
  },
  // 24
  {
    topic: 'Benda Asing Laring/Trakea & Manuver Heimlich (Usia > 1 Tahun)',
    v: 'Seorang anak laki-laki usia 6 tahun sedang makan bakso di kantin, tiba-tiba tersedak, langsung memegang lehernya ("universal choking sign"), wajah membiru sianosis, mulut terbuka tanpa bisa bersuara atau batuk sama sekali. Tindakan penyelamatan seketika yang paling tepat adalah?',
    o: [
      'Tepuk punggung sambil berbaring',
      'Menunggu ambulans tanpa tindakan',
      'Minum segelas air putih hangat',
      'Merogoh membabi-buta dengan jari',
      'Dorongan abdomen (Heimlich)',
    ],
    c: 4,
    e: 'Pada sumbatan jalan napas total (tidak bisa batuk, tidak bisa bicara/bersuara, memegang leher) pada anak >= 1 tahun atau dewasa sadar, lakukan Manuver Heimlich (abdominal thrusts) segera. (Pada bayi < 1 tahun: 5 back blows bergantian 5 chest thrusts; hindari blind finger sweep!).',
  },
  // 25
  {
    topic: 'Benda Asing Bronkus — Lokasi Tersering & Audible Slap',
    v: 'Anak 3 tahun tersedak kacang tanah 3 hari lalu, sempat batuk hebat lalu tenang ("asymptomatic interval"), sekarang datang lagi dengan batuk menetap dan mengi unilateral di hemitoraks kanan. Foto toraks ekspirasi menunjukkan hiperinflasi (emfisema obstruktif) paru kanan dan pergeseran mediastinum ke kiri. Mengapa benda asing bronkus jauh lebih sering masuk ke bronkus utama KANAN?',
    o: [
      'Bronkus kanan lebih lebar & vertikal',
      'Volume paru kanan lebih kecil dari kiri',
      'Bronkus kanan lebih sempit & horizontal',
      'Katup trakea selalu miring ke kanan',
      'Refleks batuk paru kanan tidak ada',
    ],
    c: 0,
    e: 'Bronkus utama kanan lebih lebar, lebih pendek, dan membentuk sudut lebih lurus (~25 derajat) dengan trakea dibandingkan bronkus utama kiri (~45 derajat), sehingga benda asing aspirasi mayoritas masuk ke bronkus utama kanan. Terapi definitif: bronkoskopi kaku/fleksibel ekstraksi.',
  },
  // 26
  {
    topic: 'Benda Asing Trakea — Audible Slap & Palpatory Thud',
    v: 'Anak 4 tahun tersedak biji semangka, mengeluh batuk paroksismal saat menarik dan mengembuskan napas. Saat dokter menempelkan stetoskop di trakea anterior terdengar bunyi tepukan berulang ("audible slap") dan jari yang diletakkan di depan trakea merasakan ketukan getaran ("palpatory thud") saat benda terlempar ke subglotis dan turun kembali. Lokasi benda asing tersebut adalah?',
    o: [
      'Esofagus pars servikalis',
      'Sinus piriformis',
      'Lumen trakea',
      'Kavum nasi posterior',
      'Bronkiolus terminalis paru kiri',
    ],
    c: 2,
    e: 'Trias khas benda asing mobile di trakea: audible slap (bunyi ketukan terdengar saat ekspirasi mengenai pita suara bawah), palpatory thud (teraba ketukan di leher anterior), dan asthmatoid wheeze.',
  },
  // 27
  {
    topic: 'Benda Asing Esofagus (Koin) — Orientasi Foto Polos AP',
    v: 'Anak 5 tahun diduga baru menelan uang logam Rp500. Foto polos servikotorakal proyeksi AP menunjukkan bayangan bulat logam datar menghadap penuh ke depan ("en face / full circle"), sedangkan pada foto lateral terlihat tipis memanjang. Mengapa koin di esofagus memberi posisi menghadap depan (koronal)?',
    o: [
      'Karena dinding trakea manusia tidak memiliki cincin kartilago',
      'Karena proyeksi foto polos AP selalu membalik bayangan logam',
      'Esofagus gepeng koronal karena tertekan trakea-vertebra',
      'Karena gerak peristaltik selalu memutar koin ke sagital trakea',
      'Karena pengaruh langsung gaya gravitasi lambung di bawahnya',
    ],
    c: 2,
    e: 'Koin di esofagus terletak pada bidang koronal (tampak bulat utuh "en face" di foto AP, tipis di foto lateral), biasanya tersangkut di penyempitan pertama (krikofaringeus/sfingter esofagus atas). Sebaliknya koin di trakea/glotis masuk pada bidang sagital (tipis di foto AP, bulat di foto lateral). Ekstraksi dengan esofagoskopi.',
  },
  // 28
  {
    topic: 'Penyempitan Anatomis Esofagus (Tempat Tersering Corpus Alienum)',
    v: 'Seorang kakek pemakai gigi palsu tertelan tulang ayam saat makan soto, langsung mengeluh nyeri tajam tepat di daerah takik suprasternal (leher bawah) setiap menelan ludah dan meneteskan air liur. Titik penyempitan anatomis esofagus PERTAMA yang menjadi lokasi tersering tersangkutnya benda asing tertelan adalah?',
    o: [
      'Sfingter esofagus atas',
      'Hiatus diafragma / sfingter esofagus bawah',
      'Pilorik antrum',
      'Persilangan arkus aorta',
      'Persilangan bronkus utama kiri',
    ],
    c: 0,
    e: 'Empat (3 anatomis + 1 fisiologis) penyempitan esofagus: (1) Sfingter krikofaringeus (~15 cm, lokasi tersering benda asing tertelan), (2) Arkus aorta (~22 cm), (3) Bronkus utama kiri (~27 cm), (4) Hiatus diafragma (~38–40 cm).',
  },
  // 29
  {
    topic: 'Refluks Laringofaringeal (LPR) vs GERD Klasik',
    v: 'Perempuan 38 tahun mengeluh tenggorok sering terasa ada yang mengganjal ("globus faringeus"), suara serak terutama saat bangun pagi, sering berdehem kronis ("throat clearing"), dan batuk kering 4 bulan tanpa nyeri dada panas (heartburn) berarti. Skor Reflux Symptom Index (RSI) = 21 (> 13), laringoskopi memperlihatkan edema aritenoideus dan eritema komisura posterior (RFS > 7). Diagnosis dan terapi utama?',
    o: [
      'Infeksi difteri faring kronis',
      'Laringomalasia awitan dewasa',
      'LPR; PPI 2×/hari 2–3 bulan',
      'Tonsilitis kronis hipertrofi',
      'Karsinoma tiroid berdiferensiasi',
    ],
    c: 2,
    e: 'LPR ("silent reflux") lebih sering menimbulkan gejala di posisi tegak siang/pagi berupa suara serak pagi, berdehem kronis, globus faringeus tanpa heartburn dominan (berbeda dengan GERD). Diobati dengan modifikasi diet/tidur + PPI 2x/hari selama minimal 8–12 minggu karena mukosa laring sangat peka asam/pepsin.',
  },
  // 30
  {
    topic: 'Akalasia Esofagus vs Corpus Alienum (Bird Beak)',
    v: 'Laki-laki 41 tahun mengeluh sulit menelan makanan padat MAUPUN cairan sekaligus (disfagia paradoksikal progresif) selama 1 tahun terakhir disertai regurgitasi makanan belum tercerna berbau asam bila berbaring malam. Pemeriksaan barium esofagogram menunjukkan dilatasi esofagus distal dengan penyempitan meruncing simetris seperti paruh burung ("bird-beak appearance"). Diagnosis?',
    o: [
      'Divertikulum Zenker esofagus atas',
      'Akalasia (hilang pleksus Auerbach)',
      'Abses ruang retrofaring akut berat',
      'Faringitis kronis tipe granular',
      'Benda asing daging tersangkut akut',
    ],
    c: 1,
    e: 'Akalasia ditandai disfagia terhadap makanan padat dan cair secara bersamaan akibat kegagalan relaksasi LES dan hilangnya peristaltik esofagus (degenerasi pleksus Auerbach), tampak "bird-beak" atau "rat-tail" pada esofagogram.',
  },
  // 31
  {
    topic: 'Divertikulum Zenker (Faringoesofageal)',
    v: 'Laki-laki 68 tahun mengeluh sulit menelan, rasa mengganjal di leher kiri, suara berkumur di tenggorok, dan sering memuntahkan kembali potongan makanan yang dimakan 1–2 hari sebelumnya masih utuh tanpa rasa pahit/asam lambung serta halitosis berat. Kondisi ini disebabkan herniasi mukosa pada area lemah segitiga Killian, yaitu?',
    o: [
      'Kista tiroglosus',
      'Divertikulum Zenker',
      'Papiloma laring',
      'Lipoma parafaring',
      'Sistokel faring',
    ],
    c: 1,
    e: 'Divertikulum Zenker adalah pulsion pseudodiverticulum di segitiga Killian (Killian dehiscence) di dinding faring posterior di atas M. krikofaringeus, menyebabkan disfagia, halitosis berat, dan regurgitasi makanan tak tercerna pada usia lanjut.',
  },
  // 32
  {
    topic: 'Infeksi Candidiasis Oral/Faring (Oral Thrush)',
    v: 'Pasien asma kronis pemakai inhaler budesonid rutin dan pasien HIV datang dengan keluhan rasa perih di mulut dan tenggorok saat menelan. Tampak plak putih seperti dadih susu menempel di mukosa bukal, lidah, dan palatum yang meninggalkan dasar eritematosa berdarah bila dikerok dengan spatel. Tata laksana paling sesuai adalah?',
    o: [
      'Berkumur larutan antiseptik alkohol pekat 70%',
      'Antibiotik amoksisilin oral 3 × 500 mg 10 hari',
      'Kortikosteroid sistemik prednison dosis tinggi',
      'Tindakan insisi dan drainase setiap plak putih',
      'Nistatin/mikonazol oral & kumur usai inhalasi steroid',
    ],
    c: 4,
    e: 'Kandidiasis pseudomembranosa oral (oral thrush) akibat Candida albicans klasik pada pengguna steroid inhalasi tanpa berkumur atau imunokompromais: plak putih dapat dikerok meninggalkan dasar merah berdarah. Terapi nistatin tetes/suspensi atau flukonazol sistemik bila berat/kandidiasis esofagus.',
  },
  // 33
  {
    topic: 'Torus Palatinus vs Tumor Ganas Palatum',
    v: 'Perempuan 45 tahun khawatir saat melihat benjolan keras di bagian tengah atap langit-langit mulutnya (sutura palatina mediana) yang tidak pernah nyeri, teraba keras seperti tulang sejak remaja, mukosa di atasnya sehat licin pucat normal. Penjelasan dokter untuk temuan jinak ini adalah?',
    o: [
      'Mukokel kelenjar ludah besar',
      'Torus palatinus',
      'Guma sifilis palatum',
      'Abses peritonsil median',
      'Karsinoma palatum stadium lanjut',
    ],
    c: 1,
    e: 'Torus palatinus adalah variasi anatomis jinak berupa eksostosis tulang kortikal di garis tengah palatum durum, bertumbuh sangat lambat, keras seperti tulang, bermukosa normal, asimtomatik, dan tidak perlu eksisi kecuali mengganggu prostesa gigi.',
  },
  // 34
  {
    topic: 'Ranula vs Plunging Ranula',
    v: 'Laki-laki 22 tahun datang dengan benjolan kebiruan translusen lunak berfluktuasi seperti perut katak tepat di dasar mulut sebelah kanan di bawah lidah, tidak nyeri, membesar perlahan sejak 3 bulan sehingga agak mengangkat lidah saat bicara. Kemungkinan diagnosis dan asal kelenjarnya?',
    o: [
      'Kista duktus tiroglosus',
      'Torus mandibularis bilateral',
      'Ranula duktus sublingualis',
      'Karsinoma sel skuamosa lidah',
      'Abses peritonsil sisi kanan',
    ],
    c: 2,
    e: 'Ranula adalah kista retensi/ekstravasasi mukus (pseudokista) berasal dari kelenjar sublingualis di dasar mulut sisi unilateral garis tengah, berwarna kebiruan jernih mirip perut katak. Terapinya marsupialisasi atau eksisi kelenjar sublingualis.',
  },
  // 35
  {
    topic: 'Trauma Inhalasi Luka Bakar & Stridor Laring',
    v: 'Laki-laki 36 tahun korban kebakaran di ruangan tertutup dibawa ke IGD dalam kondisi wajah penuh jelaga hitam, bulu hidung terbakar hangus, dahak bercampur jelaga, suara mulai serak, dan mulai terdengar stridor ringan meski saturasi SpO2 masih 97%. Prioritas tindakan airway paling aman adalah?',
    o: [
      'Melakukan nebulisasi budesonid tunggal',
      'Intubasi dini sebelum edema tutup jalan napas',
      'Memasang kanul hidung 2 liter/menit lalu tinggal tidur',
      'Menunggu sampai SpO2 turun di bawah 85% baru dipikirkan intubasi',
      'Memberikan obat batuk sirup dan observasi di ruang biasa',
    ],
    c: 1,
    e: 'Tanda cedera inhalasi jalan napas atas (jelaga di mulut/hidung, bulu hidung hangus, suara serak, stridor) akan memicu edema laring progresif cepat dalam 2–12 jam akibat resusitasi cairan maupun jejas termal, membuat intubasi terlambat menjadi mustahil. Lakukan intubasi profilaksis dini!',
  },
  // 36
  {
    topic: 'Tetanus pada Luka Orofaring / Trismus vs Quinsy',
    v: 'Seorang pekerja bangunan 40 tahun datang dengan keluhan sulit membuka mulut (trismus 1 cm) sejak 2 hari, otot wajah tampak menyeringai tegang ("risus sardonicus"), dan leher kaku, namun tonsil dan faringnya NORMAL tanpa pembengkakan unilateral dan tidak ada demam/nyeri menelan lokal seperti Quinsy. Riwayat tertusuk paku berkarat di kaki 10 hari lalu. Penyebab trismus ini adalah?',
    o: [
      'Dislokasi TMJ spontan',
      'Tonsilitis kronis hipertrofik',
      'Abses peritonsil tersembunyi',
      'Angina Ludwig bilateral',
      'Tetanus',
    ],
    c: 4,
    e: 'Meskipun abses peritonsil dan parafaring menyebabkan trismus, harus selalu dibedakan dengan tetanus (risus sardonicus, kaku kuduk/opistotonus, orofaring bersih normal, riwayat luka rentan tetanus) yang membutuhkan HTIG, metronidazol, dan kontrol spasme.',
  },
  // 37
  {
    topic: 'Kista Valecula / Papiloma Uvula / Mukokel Orofaring',
    v: 'Perempuan 33 tahun datang kontrol gigi dan tidak sengaja terlihat massa bulat kecil licin translusen kekuningan sebesar biji kacang hijau di bibir bawah bagian dalam setelah tidak sengaja sering tergigit sendiri. Tanpa rasa sakit dan tidak keras. Diagnosis paling umum lesi mulut ini adalah?',
    o: [
      'Mukokel (ekstravasasi kelenjar ludah minor)',
      'Karsinoma sel skuamosa bibir bawah',
      'Hemangioma kavernosa raksasa',
      'Torus palatinus',
      'Abses parafaring',
    ],
    c: 0,
    e: 'Mukokel di mukosa labial bawah adalah lesi kebiruan/translusen jinak tersering akibat putusnya duktus kelenjar liur minor karena tergigit. Jika menetap/mengganggu, diterapi dengan eksisi lengkap beserta kelenjar minor di bawahnya.',
  },
  // 38
  {
    topic: 'Komplikasi Abses Retrofaring ke Mediastinum (Danger Space)',
    v: 'Pasien dewasa dengan abses leher dalam yang tidak segera didrainase mulai mengeluh nyeri dada retrosternal hebat, sesak napas progresif, demam tinggi septik, dan foto rontgen toraks menunjukkan pelebaran mediastinum superior disertai pneumomediastinum/efusi pleura. Jalur penyebaran anatomis leher langsung menuju mediastinum posterior adalah?',
    o: [
      'Sinus maksilaris',
      'Ruang mastikator lateral',
      'Ruang peritonsil tertutup',
      'Vestibulum oris',
      'Danger space',
    ],
    c: 4,
    e: 'Infeksi di ruang retrofaring/parafaring dapat menembus fascia alar masuk ke "Danger Space" (antara fascia alar dan prevertebral) yang bebas hambatan ke bawah hingga diafragma, memicu Descending Necrotizing Mediastinitis dengan mortalitas tinggi.',
  },
  // 39
  {
    topic: 'Stridor Bifasik — Lokasi Anatomis Penyempitan',
    v: 'Anak 6 tahun mengalami keluhan bunyi napas tambahan keras baik saat menarik napas MAUPUN saat mengembuskan napas (stridor bifasik) setelah beberapa kali diintubasi lama di PICU akibat cedera kepala. Lokasi anatomis penyempitan jalan napas yang secara klasik menimbulkan stridor BIFASIK adalah?',
    o: [
      'Bronkiolus distal',
      'Nasofaring superior',
      'Supraglotis (stridor inspiratoar)',
      'Kavum nasi anterior',
      'Subglotis hingga trakea servikalis',
    ],
    c: 4,
    e: 'Kaidah lokalisasi stridor THT: Supraglotis/ekstratoraks lunak -> stridor inspiratoar (mis. laringomalasia, epiglotitis); Subglotis/trakea tetap (fixed stenosis subglotis, croup berat) -> stridor bifasik; Trakea intratorakal/bronkus -> mengi/stridor ekspiratoar.',
  },
  // 40
  {
    topic: 'Komplikasi Tonsilektomi — Perdarahan Primer vs Sekunder',
    v: 'Anak laki-laki 10 tahun menjalani tonsilektomi 7 hari lalu dan pulang dalam kondisi baik. Hari ini anak mendadak muntah darah segar dan meludah darah merah terang dari mulut setelah mulai makan keripik goreng keras di rumah. Jenis komplikasi pasca-tonsilektomi dan penanganan awal yang tepat adalah?',
    o: [
      'Epistaksis posterior',
      'Perdarahan sekunder',
      'Perdarahan primer (< 24 jam)',
      'Reaksi alergi makanan',
      'Efek normal penyembuhan tanpa perlu diperiksa dokter',
    ],
    c: 1,
    e: 'Perdarahan pasca-tonsilektomi primer (< 24 jam) umumnya akibat kegagalan teknik hemostasis; perdarahan sekunder (> 24 jam, puncak hari 5–10) terjadi akibat lepasnya jaringan nekrotik/eskar fosa tonsilaris (sering dipicu makanan keras atau infeksi) dan berisiko aspirasi/syok bila tidak segera dievaluasi THT.',
  },
  // 41
  {
    topic: 'Angina Ludovici vs Abses Submandibula (Perbedaan Kunci)',
    v: 'Laki-laki 36 tahun mengalami pembengkakan nyeri di bawah rahang kanan saja (unilateral), teraba lunak berfluktuasi di tengahnya, tidak ada pengangkatan lidah bilateral, dan trakea di garis tengah. Perbedaan utama kasus ini dibanding Angina Ludwig sejati adalah?',
    o: [
      'Angina Ludwig selalu hanya terjadi pada bayi baru lahir premature',
      'Angina Ludwig selalu teraba fluktuatif penuh pus sejak jam pertama',
      'Abses submandibula hampir selalu disebabkan infeksi jamur invasif',
      'Abses submandibula unilateral fluktuatif; Ludwig bilateral keras papan',
      'Keduanya merupakan kondisi yang identik tanpa perbedaan klinis',
    ],
    c: 3,
    e: 'Kriteria Angina Ludwig: (1) selulitis cepat menyebar tanpa pus/fluktuasi di awal, (2) mengenai ruang submandibula, sublingual, dan submental BILATERAL, (3) dasar mulut keras seperti papan + lidah terdorong ke superior-posterior. Jika hanya unilateral dan berfluktuasi, itu adalah abses submandibula.',
  },
  // 42
  {
    topic: 'Herpangina vs Gingivostomatitis Herpetik',
    v: 'Anak usia 4 tahun datang dengan demam tinggi mendadak 39 C, rewel, tidak mau makan, dan ditemukan vesikel-vesikel kecil yang pecah menjadi ulkus kemerahan berkelompok terbatas hanya di PALATUM MOLE, UVULA, dan PILAR TONSIL ANTERIOR, sedangkan gusi dan lidah depan bersih. Penyebab paling mungkin kondisi ini?',
    o: [
      'Corynebacterium diphtheriae',
      'Virus varicella di tulang belakang',
      'Streptococcus beta-hemolyticus grup A',
      'Coxsackievirus grup A',
      'Actinomyces israelii',
    ],
    c: 3,
    e: 'Herpangina (Coxsackievirus A) khas menimbulkan vesikel/ulkus nyaris eksklusif di orofaring posterior (palatum mole, uvula, pilar anterior), berbeda dengan gingivostomatitis herpetika (HSV-1) yang dominan mengenai gingiva, bibir, lidah anterior, dan mukosa bukal.',
  },
  // 43
  {
    topic: 'Disfonia Spasmodik vs Presbifonia',
    v: 'Kakek 78 tahun tanpa riwayat merokok mengeluh suaranya makin lama makin lemah, tipis, bergetar berdesis, dan cepat habis napas saat berbicara panjang sejak 2 tahun terakhir. Laringoskopi menunjukkan atrofi otot kedua pita suara sehingga saat fonasi tampak celah elips (glottic bowing / spindle-shaped glottic gap) tanpa massa tumor maupun paralisis. Diagnosis kondisi ini adalah?',
    o: [
      'Nodul pita suara akibat nyanyi',
      'Epiglotitis bakterial akut',
      'Papilomatosis laring berulang',
      'Karsinoma glotis bilateral',
      'Presbifonia (atrofi pita suara)',
    ],
    c: 4,
    e: 'Presbifonia terjadi pada lansia akibat atrofi M. tiroaritenoid (otot vokalis) dan berkurangnya elastin/hialuronat lamina propria pita suara, membentuk celah glotis melengkung (bowing) saat aduksi. Penatalaksanaan awal dengan terapi suara (voice therapy).',
  },
  // 44
  {
    topic: 'Reinke Edema pada Perokok Berat',
    v: 'Perempuan 54 tahun perokok berat 2 bungkus/hari selama 30 tahun mengeluh suaranya menjadi sangat berat, serak rendah menyerupai suara laki-laki sejak 1 tahun. Laringoskopi menunjukkan pembengkakan difus translusen penuh cairan seperti kantong agar-agar di seluruh panjang kedua pita suara sejati. Kondisi khas ini disebut?',
    o: [
      'Tonsilitis kronis',
      'Granuloma prosesus vokalis akibat TB',
      'Karsinoma nasofaring',
      'Reinke edema',
      'Laringomalasia',
    ],
    c: 3,
    e: 'Edema Reinke adalah akumulasi cairan gelatinosa pada ruang potensial Reinke (lamina propria superfisial pita suara) sangat erat kaitannya dengan merokok berat kronis (+ refluks/hipotiroid). Terapi terpenting: berhenti merokok mutlak + terapi suara atau mikrolaringoskopi reduksi mukosa.',
  },
  // 45
  {
    topic: 'Laringitis Tuberkulosis (Turbid / Mouse-Nibbled Appearance)',
    v: 'Laki-laki 48 tahun dengan TB paru aktif BTA positif mengeluh suara serak progresif sejak 3 bulan disertai nyeri hebat saat menelan (odinofagia menjalar ke telinga). Laringoskopi menunjukkan mukosa laring pucat edema ("turban epiglottis") dan ulserasi tepi tidak rata seperti digigit tikus pada komisura posterior dan pita suara. Diagnosisnya?',
    o: [
      'Polip antrokoanal',
      'Tonsilitis difteri',
      'Angioedema alergi',
      'Reinke edema akibat merokok saja',
      'Laringitis TB',
    ],
    c: 4,
    e: 'TB laring sekunder dari TB paru kavitas menimbulkan disfonia dan odinofagia berat; laringoskopi khas memperlihatkan epiglotis tebal membengkak pucat ("turban epiglottis") dan ulkus "mouse-nibbled" terutama di bagian posterior laring. Diterapi dengan OAT.',
  },
  // 46
  {
    topic: 'Kista Valecula & Kista Epiglotis Kongenital/Dewasa',
    v: 'Dewasa muda datang dengan rasa mengganjal di tenggorok saat menelan, tanpa suara serak berarti. Laringoskopi indirek tampak massa bulat licin berkilau kekuningan penuh cairan di cekungan antara pangkal lidah dan epiglotis sisi kiri. Lokasi dan diagnosis lesi jinak ini adalah?',
    o: [
      'Abses peritonsil',
      'Torus mandibularis',
      'Ranula dasar mulut',
      'Nodul pita suara',
      'Kista valekula',
    ],
    c: 4,
    e: 'Kista duktal laring paling sering terbentuk di valekula (lekukan antara dasar lidah dan permukaan lingual epiglotis) akibat sumbatan kelenjar mukosa. Umumnya asimtomatik atau menimbulkan sensasi mengganjal; bila besar atau menyebabkan stridor pada bayi dilakukan marsupialisasi/eksisi endoskopik.',
  },
  // 47
  {
    topic: 'Stenosis Subglotis Didapat & Klasifikasi Cotton-Myer',
    v: 'Seorang pasien yang baru dilepas selang intubasi setelah 3 minggu dirawat di ICU kembali sesak dengan stridor bifasik berat 2 minggu kemudian. Bronkoskopi menunjukkan jaringan parut melingkar di subglotis dengan penyempitan lumen sebesar 75% (sisa lumen 25%). Menurut sistem klasifikasi Cotton-Myer, derajat stenosis ini adalah?',
    o: [
      'Grade III (obstruksi 71–99%)',
      'Grade V (kolaps trakea total)',
      'Grade II (obstruksi 51–70%)',
      'Grade IV (obstruksi total 100%, tidak ada lumen terdeteksi)',
      'Grade I (obstruksi <= 50%)',
    ],
    c: 0,
    e: 'Skala Cotton-Myer stenosis subglotis: Grade I = 0–50% obstruksi lumen; Grade II = 51–70%; Grade III = 71–99%; Grade IV = 100% (atresia total tanpa lumen).',
  },
  // 48
  {
    topic: 'Kompresi Ekstrinsik Jalan Napas oleh Struma Tiroid Besar',
    v: 'Perempuan 58 tahun dengan benjolan gondok multinodular sangat besar masuk ke rongga dada atas (struma retrosternal) mengeluh sesak napas progresif terutama saat telentang dan saat mengangkat kedua lengan ke atas kepala, wajah tampak memerah kebiruan (plethora) dan vena leher melebar! Uji provokasi klinis yang positif tersebut adalah?',
    o: [
      'Chvostek sign positif',
      'Rinne positif',
      'Pemberton sign positif',
      'Trendelenburg positif',
      'Nikolsky sign positif',
    ],
    c: 2,
    e: 'Pemberton sign positif bila mengangkat kedua lengan di atas kepala selama ~1 menit menyebabkan kongesti wajah (plethora), distensi vena jugularis, dan stridor akibat massa tiroid retrosternal terjepit di pintu masuk toraks (thoracic inlet).',
  },
  // 49
  {
    topic: 'Klasifikasi Mallampati vs Friedman pada Evaluasi Jalan Napas',
    v: 'Saat memeriksa seorang pasien dewasa dengan keluhan mendengkur keras dan henti napas saat tidur (OSAS), dokter meminta pasien membuka mulut maksimal dan menjulurkan lidah tanpa bersuara (tanpa mengucapkan "aaah"). Ternyata hanya palatum durum saja yang terlihat, sedangkan palatum mole, uvula, dan pilar tonsil sama sekali tertutup pangkal lidah. Klasifikasi Mallampati pasien ini adalah?',
    o: [
      'Mallampati Kelas III',
      'Mallampati Kelas I',
      'Mallampati Kelas IV',
      'Mallampati Kelas II',
      'Brodsky T0',
    ],
    c: 2,
    e: 'Skor Mallampati modifikasi: Kelas I = palatum mole, fauses, uvula, dan pilar tonsil terlihat penuh; Kelas II = palatum mole, fauses, dan uvula terlihat (pilar tertutup); Kelas III = hanya palatum mole dan pangkal uvula terlihat; Kelas IV = palatum mole bahkan tidak terlihat (hanya palatum durum).',
  },
  // 50
  {
    topic: 'Keracunan Zat Korosif (Soda Api) — Kontraindikasi Awal',
    v: 'Balita 2 tahun tidak sengaja meminum cairan pembersih saluran pipa (natrium hidroksida / soda api) 1 jam lalu, tampak luka bakar putih keabuan di bibir dan mukosa mulut, anak terus meneteskan air liur, kesakitan menelan. Tindakan yang HARUS DIHINDARI karena memperparah trauma esofagus adalah?',
    o: [
      'Puasa sementara serta pemasangan infus cairan pemeliharaan IV',
      'Menilai patensi jalan napas laring untuk deteksi edema glotis',
      'Merencanakan esofagoskopi evaluasi dalam 12–24 jam bila stabil',
      'Merangsang muntah, bilas lambung, atau memberi penetral asam',
      'Memberikan obat analgesik intravena yang sesuai derajat nyeri',
    ],
    c: 3,
    e: 'Pada tertelan bahan kaustik (alkali/asam kuat), JANGAN pernah memicu muntah (risiko paparan korosif ulang ke esofagus dan aspirasi), jangan memasang NGT secara buta (risiko perforasi), dan jangan memberi penetral kimia (panas eksotermik memperparah nekrosis).',
  },
];

export const THT_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `tht-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
