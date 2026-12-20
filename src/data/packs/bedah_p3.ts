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
    topic: 'Apendisitis',
    v: 'Perempuan 21 tahun datang dengan nyeri perut kanan bawah sejak 12 jam, mual, anoreksia, suhu 38°C. Pada pemeriksaan, saat dokter melakukan ekstensi pasif sendi panggul kanan dalam posisi pasien berbaring miring ke kiri, timbul nyeri hebat di perut kanan bawah. Tanda apakah yang positif dan menunjukkan letak apendiks di mana?',
    o: [
      'Dunphy sign; perforasi lambung',
      'Psoas sign; apendiks letak retrosekal',
      'Murphy sign; kolesistitis',
      'Obturator sign; apendiks letak subhepatik',
      'Rovsing sign; apendiks letak pelvik',
    ],
    c: 1,
    e: 'Psoas sign (nyeri saat ekstensi pasif panggul kanan / fleksi aktif melawan tahanan) timbul karena iritasi otot iliopsoas oleh apendiks yang terletak retrosekal.',
  },
  // 2
  {
    topic: 'Apendisitis',
    v: 'Laki-laki 19 tahun datang dengan nyeri perut kanan bawah sejak 1 hari. Pada skor Alvarado didapatkan: nyeri berpindah (1), anoreksia (1), mual/muntah (1), nyeri tekan kuadran kanan bawah (2), nyeri lepas (1), suhu 37,9°C (1), leukosit 13.500/µL (2), shift to the left (1). Total skor 10. Interpretasi dan tata laksananya?',
    o: [
      'Berikan steroid dosis tinggi',
      'Observasi rawat jalan dengan antibiotik oral',
      'Kemungkinan kecil apendisitis; pulangkan',
      'Kemungkinan besar apendisitis; apendektomi',
      'Lakukan kolonoskopi terlebih dahulu',
    ],
    c: 3,
    e: 'Skor Alvarado 7–10 menunjukkan kemungkinan sangat kuat apendisitis akut yang memerlukan persiapan tindakan bedah apendektomi (selain resusitasi cairan dan antibiotik profilaksis).',
  },
  // 3
  {
    topic: 'Apendisitis',
    v: 'Laki-laki 34 tahun datang dengan keluhan nyeri perut kanan bawah sejak 6 hari lalu, demam 38,2°C, dan kini teraba massa padat berbatas agak tegas dengan nyeri tekan di regio iliaka kanan, tanpa tanda peritonitis umum. Diagnosis yang paling sesuai adalah?',
    o: [
      'Volvulus sekum',
      'Infiltrat / massa apendikularis',
      'Lipoma retroperitoneal',
      'Kista ovarium',
      'Hernia inguinalis inkarserata',
    ],
    c: 1,
    e: 'Gejala apendisitis yang berlangsung > 3–5 hari dan teraba massa terlokalisir di RLQ tanpa peritonitis difus menunjukkan infiltrat/abses apendikularis (ditangani awal konservatif antibiotik IV + apendektomi interval, atau drainase jika abses besar).',
  },
  // 4
  {
    topic: 'Bilier & Pankreas',
    v: 'Perempuan 44 tahun bertubuh gemuk datang dengan nyeri perut kanan atas hebat setelah makan makanan berlemak 4 jam lalu, menjalar ke punggung kanan, disertai demam 38,3°C. Saat dokter menekan titik di bawah arkus kosta kanan dan meminta pasien menarik napas dalam, pasien tiba-tiba menghentikan napas karena nyeri. Tanda tersebut adalah?',
    o: [
      'Cullen sign',
      'Grey-Turner sign',
      'Murphy sign positif',
      'Rovsing sign',
      'Courvoisier sign',
    ],
    c: 2,
    e: 'Murphy sign positif (nyeri dan terhentinya inspirasi saat palpasi subkostal kanan) khas untuk kolesistitis akut.',
  },
  // 5
  {
    topic: 'Bilier & Pankreas',
    v: 'Laki-laki 58 tahun datang dengan demam tinggi menggigil 39,5°C, nyeri perut kanan atas, kulit dan sklera ikterik, disertai penurunan kesadaran (konfusi) dan hipotensi 80/50 mmHg. Pentad gejala ini dikenal sebagai?',
    o: [
      'Trias Beck',
      'Pentad Cushing',
      'Trias Charcot',
      'Pentad Reynolds',
      'Trias Virchow',
    ],
    c: 3,
    e: 'Trias Charcot (demam, nyeri RUQ, ikterus) ditambah hipotensi dan gangguan kesadaran membentuk Pentad Reynolds yang menandakan kolangitis akut berat/supuratif; membutuhkan resusitasi, antibiotik IV, dan dekompresi bilier (ERCP) segera.',
  },
  // 6
  {
    topic: 'Bilier & Pankreas',
    v: 'Laki-laki 66 tahun datang dengan keluhan kulit menguning progresif sejak 1 bulan tanpa disertai nyeri perut maupun demam, BB turun 10 kg. Pada palpasi abdomen kanan atas teraba kantong empedu membesar, tegang, namun tidak nyeri tekan (Courvoisier sign positif). Diagnosis yang paling dicurigai adalah?',
    o: [
      'Karsinoma kaput pankreas',
      'Hepatitis A akut',
      'Kolesistitis akut kalkulosa',
      'Kolelitiasis tanpa komplikasi',
      'Abses hati amuba',
    ],
    c: 0,
    e: 'Hukum Courvoisier: ikterus obstruktif tanpa nyeri disertai pembesaran vesika felea yang teraba tidak nyeri mengarah kuat pada obstruksi maligna duktus koledokus distal (karsinoma kaput pankreas atau periampuler).',
  },
  // 7
  {
    topic: 'Bilier & Pankreas',
    v: 'Laki-laki 46 tahun peminum alkohol berat datang dengan nyeri epigastrium hebat menembus ke punggung, muntah berulang, dan tampak kebiruan di sekitar umbilikus serta kedua pinggang. Amilase dan lipase serum meningkat > 3 kali batas atas normal. Tanda ekimosis di sekitar umbilikus dan pinggang tersebut dinamakan?',
    o: [
      'McBurney sign dan Blumberg sign',
      'Murphy sign dan Boa sign',
      'Trousseau sign dan Chvostek sign',
      'Chandelier sign dan Kehr sign',
      'Cullen sign dan Grey-Turner sign',
    ],
    c: 4,
    e: 'Pada pankreatitis akut hemoragik/nekrotikans, rembesan darah retroperitoneal menimbulkan ekimosis periumbilikal (Cullen sign) dan ekimosis flank/pinggang (Grey-Turner sign).',
  },
  // 8
  {
    topic: 'Hernia Abdomen',
    v: 'Laki-laki 52 tahun mengeluh benjolan di lipat paha kanan yang muncul saat mengejan atau batuk dan hilang saat berbaring. Pada finger test (jari masuk ke kanalis inguinalis melalui skrotum) saat pasien batuk, ujung jari pemeriksa merasakan benturan impuls dari arah puncak jari, sedangkan saat cincin interna ditekan benjolan tidak keluar. Diagnosisnya?',
    o: [
      'Hidrokel komunikans',
      'Hernia inguinalis medialis (direkta)',
      'Hernia femoralis',
      'Hernia insisional',
      'Hernia inguinalis lateralis',
    ],
    c: 4,
    e: 'Pada hernia inguinalis lateralis (indirekta), kantong hernia melewati anulus inguinalis internus sehingga menekan ujung jari (tip) pada finger test dan tertahan bila anulus internus ditutup (Zieman/thumb test).',
  },
  // 9
  {
    topic: 'Hernia Abdomen',
    v: 'Perempuan 58 tahun multipara datang dengan benjolan nyeri yang tidak dapat dimasukkan kembali tepat di bawah ligamentum inguinale dan di sebelah medial vena femoralis, disertai muntah dan perut kembung. Jenis hernia apakah yang paling sering mengalami inkarserasi/strangulasi pada perempuan ini?',
    o: [
      'Hernia Spieghel',
      'Hernia epigastrika',
      'Hernia umbilikalis',
      'Hernia femoralis',
      'Hernia inguinalis direkta',
    ],
    c: 3,
    e: 'Hernia femoralis menonjol melalui kanalis femoralis di bawah ligamentum inguinale; lebih sering pada wanita dan memiliki leher sempit sehingga berisiko paling tinggi mengalami inkarserasi dan strangulasi.',
  },
  // 10
  {
    topic: 'Hernia Abdomen',
    v: 'Laki-laki 65 tahun penderita PPOK dan BPH memiliki benjolan di lipat paha kiri yang muncul saat berdiri dan masuk saat berbaring, tidak pernah turun hingga skrotum. Pada pemeriksaan, saat pasien batuk benjolan menyentuh sisi medial jari pemeriksa dan keluar melalui segitiga Hesselbach. Jenis hernia ini adalah?',
    o: [
      'Hernia inguinalis medialis',
      'Hernia pantalon',
      'Hernia inguinalis lateralis',
      'Hernia femoralis',
      'Hernia obturator',
    ],
    c: 0,
    e: 'Hernia inguinalis direkta (medialis) menonjol langsung melalui dinding posterior kanalis inguinalis (segitiga Hesselbach) akibat kelemahan fasia transversalis dan jarang turun ke skrotum.',
  },
  // 11
  {
    topic: 'Obstruksi Usus',
    v: 'Laki-laki 72 tahun datang dengan nyeri perut kolik, tidak bisa flatus/BAB sejak 5 hari, dan distensi abdomen asimetris yang masif. Foto polos abdomen menunjukkan gambaran satu lengkung usus besar sangat melebar berbentuk biji kopi raksasa (coffee bean sign) yang mengarah dari pelvis ke kuadran kanan atas. Diagnosisnya?',
    o: [
      'Perforasi gaster',
      'Volvulus sigmoid',
      'Ileus paralitik',
      'Stenosis pilorus',
      'Intususepsi ileokolika',
    ],
    c: 1,
    e: 'Distensi masif dengan gambaran radiologis "coffee bean sign" atau "bent inner tube sign" pada pasien lansia khas untuk volvulus sigmoid.',
  },
  // 12
  {
    topic: 'Obstruksi Usus',
    v: 'Laki-laki 50 tahun pasca laparotomi hari ke-2 mengeluh perut kembung, mual, dan belum bisa flatus. Perut distensi merata namun tidak ada nyeri kolik hebat, dan pada auskultasi bising usus sangat melemah/menghilang. Foto polos abdomen menunjukkan dilatasi merata seluruh usus halus dan usus besar hingga rektum. Kondisi ini adalah?',
    o: [
      'Iskemia mesenterika akut',
      'Volvulus sekum',
      'Hernia interna strangulata',
      'Ileus obstruktif total',
      'Ileus paralitik (adinamik)',
    ],
    c: 4,
    e: 'Hilangnya bising usus disertai dilatasi merata baik usus halus maupun kolon hingga rektum pascaoperasi merupakan ciri khas ileus paralitik; ditangani dengan puasa, NGT dekompresi, koreksi elektrolit (kalium), dan mobilisasi.',
  },
  // 13
  {
    topic: 'Obstruksi Usus',
    v: 'Perempuan 39 tahun dengan riwayat operasi sesar 2 kali datang dengan nyeri perut melilit hebat hilang-timbul, muntah kehijauan berulang sejak 8 jam lalu, perut sedikit kembung, bising usus hiperaktif bernada tinggi (borborigmi). Penyebab tersering obstruksi usus halus mekanik pada pasien dengan riwayat operasi abdomen adalah?',
    o: [
      'Divertikulum Meckel',
      'Tumor kolon asendens',
      'Batu empedu',
      'Adhesi peritoneal pascaoperasi',
      'Bezoar',
    ],
    c: 3,
    e: 'Adhesi pascaoperasi merupakan penyebab tersering (#1) ileus obstruktif usus halus pada orang dewasa, diikuti oleh hernia dan neoplasma.',
  },
  // 14
  {
    topic: 'Kolorektal & Anorektal',
    v: 'Laki-laki 42 tahun datang dengan benjolan keluar dari anus setiap kali BAB yang harus didorong masuk kembali dengan jari (reduksi manual), disertai darah menetes merah segar di akhir BAB. Diagnosis dan derajatnya adalah?',
    o: [
      'Hemoroid interna derajat IV',
      'Hemoroid interna derajat I',
      'Hemoroid interna derajat II',
      'Hemoroid eksterna',
      'Hemoroid interna derajat III',
    ],
    c: 4,
    e: 'Derajat hemoroid interna: I (perdarahan tanpa prolaps), II (prolaps saat mengejan, masuk spontan), III (prolaps harus didorong masuk dengan jari), IV (prolaps menetap tidak dapat dimasukkan kembali).',
  },
  // 15
  {
    topic: 'Kolorektal & Anorektal',
    v: 'Perempuan 28 tahun pasca persalinan mengeluh nyeri tajam seperti teriris kaca setiap kali BAB sejak 2 minggu, disertai darah merah segar sedikit di tisu dan konstipasi karena takut BAB. Pada inspeksi anus tampak robekan linier mukosa di garis tengah posterior (arah jam 6) disertai skin tag kecil di ujungnya. Diagnosisnya?',
    o: [
      'Fisura ani',
      'Fistula ani',
      'Abses perianal',
      'Hemoroid eksterna trombosis',
      'Kondiloma akuminata',
    ],
    c: 0,
    e: 'Nyeri hebat saat/setelah defekasi dengan sedikit darah merah segar dan ulkus/robekan linier di garis tengah posterior (90% kasus) adalah fisura ani.',
  },
  // 16
  {
    topic: 'Kolorektal & Anorektal',
    v: 'Laki-laki 36 tahun riwayat abses perianal berulang datang dengan keluhan lubang kecil di kulit perianal berjarak 2 cm sebelah anterior dari garis imajiner horizontal anus, yang terus mengeluarkan cairan nanah/seropurulen. Berdasarkan hukum Goodsall, bagaimana kemungkinan jalannya saluran fistula tersebut?',
    o: [
      'Menembus ke rongga pleura',
      'Tidak memiliki muara internal',
      'Berjalan lurus radial ke kripta anterior',
      'Berjalan melengkung menuju garis tengah posterior anus',
      'Selalu berakhir buntu di subkutis',
    ],
    c: 2,
    e: 'Menurut Hukum Goodsall, muara eksterna yang terletak di anterior garis transversal anus (dan < 3 cm) memiliki traktus lurus radial ke muara interna; sedangkan muara posterior memiliki traktus melengkung ke garis tengah posterior.',
  },
  // 17
  {
    topic: 'Kolorektal & Anorektal',
    v: 'Laki-laki 33 tahun datang dengan keluhan nyeri berdenyut di sekitar anus yang makin berat saat duduk sejak 4 hari disertai demam 38,6°C. Pada inspeksi teraba massa hangat, kemerahan, sangat nyeri, dan berfluktuasi di tepi anus kiri. Tata laksana definitif utamanya adalah?',
    o: [
      'Skleroterapi',
      'Ligasi gelang karet',
      'Cukup kompres dingin dan salep hemoroid',
      'Insisi dan drainase abses segera',
      'Antibiotik oral selama 1 bulan tanpa insisi',
    ],
    c: 3,
    e: 'Abses perianal yang sudah berfluktuasi membutuhkan tindakan insisi dan drainase segera untuk mencegah perluasan infeksi menjadi fistula kompleks atau Fournier gangrene.',
  },
  // 18
  {
    topic: 'Kolorektal & Anorektal',
    v: 'Laki-laki 64 tahun mengeluh perubahan pola BAB sejak 4 bulan terakhir berupa BAB semakin kecil seperti kotoran kambing, bercampur darah merah gelap, disertai anemia mikrositik dan penurunan BB 8 kg. Pada pemeriksaan barium enema tampak penyempitan lumen kolon sigmoid menyerupai "apple core lesion". Diagnosis yang paling mungkin?',
    o: [
      'Hemoroid interna',
      'Polip hiperplastik jinak',
      'Karsinoma kolorektal',
      'Ameboma ringan',
      'Divertikulosis tanpa komplikasi',
    ],
    c: 2,
    e: 'Perubahan kebiasaan BAB, feses kecil (pencil-like stool), penurunan BB pada usia lanjut, dan gambaran radiologis "apple core appearance" khas untuk karsinoma kolorektal obstruktif.',
  },
  // 19
  {
    topic: 'Esofagus & Gaster',
    v: 'Laki-laki 38 tahun mengeluh sulit menelan makanan padat maupun cair secara bersamaan sejak 1 tahun, disertai regurgitasi makanan yang belum tercerna. Foto esofagogram barium menunjukkan dilatasi esofagus proksimal dengan penyempitan halus di distal menyerupai paruh burung (bird beak sign). Diagnosisnya?',
    o: [
      'Karsinoma esofagus skuamosa',
      'Striktur peptik',
      'Hernia paraesofageal',
      'Esofagitis kandida',
      'Akalasia esofagus',
    ],
    c: 4,
    e: 'Disfagia makanan padat dan cair secara bersamaan akibat kegagalan relaksasi sfingter esofagus bawah dan aperistalsis esofagus memberi gambaran khas "bird beak appearance" pada akalasia.',
  },
  // 20
  {
    topic: 'Esofagus & Gaster',
    v: 'Seorang laki-laki 44 tahun pasca muntah-muntah hebat berulang karena intoksikasi alkohol tiba-tiba mengeluh nyeri dada retrosternal sangat hebat, sesak napas, demam, dan emfisema subkutis di leher (Trias Mackler). Diagnosis emergensi yang paling mengancam nyawa adalah?',
    o: [
      'Gastritis erosif',
      'Pankreatitis akut',
      'Infark miokard inferior',
      'Sindrom Mallory-Weiss ringan',
      'Sindrom Boerhaave',
    ],
    c: 4,
    e: 'Trias Mackler (muntah hebat, nyeri dada hebat, emfisema subkutis) menandakan ruptur esofagus transmural spontan (Sindrom Boerhaave) yang berisiko mediastinitis fatal.',
  },
  // 21
  {
    topic: 'Gastrointestinal',
    v: 'Laki-laki 67 tahun dengan riwayat atrial fibrilasi datang dengan nyeri perut sangat hebat mendadak di periumbilikal sejak 3 jam lalu, namun pada pemeriksaan fisik abdomen terasa lunak dan hampir tidak ada nyeri tekan atau defans ("pain out of proportion to physical exam"). Diagnosis yang paling harus dicurigai adalah?',
    o: [
      'Gastroenteritis akut',
      'Kolesistitis kronis',
      'Iskemia mesenterika akut',
      'Apendisitis akut',
      'Divertikulitis ringan',
    ],
    c: 2,
    e: 'Nyeri abdomen hebat tidak sebanding dengan temuan pemeriksaan fisik yang minimal (pain out of proportion) pada pasien atrial fibrilasi sangat khas untuk iskemia mesenterika akut.',
  },
  // 22
  {
    topic: 'Gastrointestinal',
    v: 'Perempuan 62 tahun datang dengan nyeri perut kuadran kiri bawah menetap sejak 3 hari, demam 38,5°C, dan leukositosis 15.200/µL ("apendisitis sisi kiri"). Kemungkinan diagnosis yang paling sesuai adalah?',
    o: [
      'Pankreatitis kaput',
      'Divertikulitis sigmoid',
      'Kolesistitis akut',
      'Torsio testis',
      'Ulkus duodenum',
    ],
    c: 1,
    e: 'Nyeri kuadran kiri bawah disertai demam dan leukositosis pada dewasa tua (> 50 tahun) paling sering disebabkan oleh divertikulitis kolon sigmoid.',
  },
  // 23
  {
    topic: 'Hepatobilier',
    v: 'Laki-laki 37 tahun dengan riwayat diare berdarah 3 minggu lalu datang dengan demam 38,8°C, nyeri perut kanan atas hebat menjalar ke bahu kanan, dan nyeri tekan di sela iga kanan bawah (Ludwig sign). USG menunjukkan lesi tunggal hipoekoik berbatas tegas di lobus kanan hati. Diagnosis dan terapi medikamentosa utamanya?',
    o: [
      'Abses hati amuba; metronidazol',
      'Hemangioma hati; observasi',
      'Karsinoma hepatoseluler; kemoterapi',
      'Kista hidatidosa; albendazol saja',
      'Abses hati piogenik; seftriakson saja',
    ],
    c: 0,
    e: 'Riwayat disentri, lesi soliter di lobus kanan hati, dan demam/nyeri RUQ khas abses hati amuba (Entamoeba histolytica); terapi utamanya Metronidazol 3×750 mg selama 7–10 hari.',
  },
  // 24
  {
    topic: 'Perdarahan Saluran Cerna',
    v: 'Laki-laki 56 tahun penderita sirosis hepatis datang dengan muntah darah merah segar masif sebanyak 600 mL, TD 85/55 mmHg, nadi 120x/menit, tampak ikterus dan asites. Selain resusitasi cairan/transfusi dan endoskopi ligasi, terapi farmakologis awal untuk menurunkan tekanan vena porta adalah?',
    o: [
      'Omeprazol saja tanpa vasoaktif',
      'Aspirin 80 mg',
      'Asam traneksamat tunggal',
      'Propranolol dosis tinggi saat syok',
      'Oktreotid IV dan antibiotik profilaksis',
    ],
    c: 4,
    e: 'Pada perdarahan varises esofagus akut, berikan agen vasoaktif splanknik (oktreotid atau terlipresin) dan antibiotik profilaksis (mencegah SBP) segera sebelum ligasi varises endoskopik.',
  },
  // 25
  {
    topic: 'Perdarahan Saluran Cerna',
    v: 'Laki-laki 74 tahun datang dengan keluhan keluar darah merah marun/segar tanpa nyeri dari rektum dalam jumlah banyak sejak 4 jam lalu, tanpa muntah darah. Penyebab tersering perdarahan saluran cerna bagian bawah masif tanpa nyeri pada usia lanjut adalah?',
    o: [
      'Fisura ani',
      'Hemoroid interna derajat I',
      'Divertikulosis dan angiodisplasia',
      'Varises esofagus',
      'Ulkus gaster',
    ],
    c: 2,
    e: 'Hematokezia masif tanpa nyeri pada pasien usia lanjut paling sering berasal dari perdarahan divertikulum kolon (divertikulosis) atau angiodisplasia kolon.',
  },
  // 26
  {
    topic: 'Bedah Digestif',
    v: 'Bayi laki-laki 4 bulan mengalami muntah hijau, rewel kesakitan hilang-timbul, dan BAB lendir darah seperti jeli kismis merah. Setelah resusitasi, tidak ada tanda peritonitis maupun perforasi usus. Tata laksana awal pilihan untuk mengoreksi kondisi ini adalah?',
    o: [
      'Pemasangan kolostomi permanen',
      'Reduksi enema hidrostatik atau pneumatik',
      'Reseksi usus segera tanpa mencoba reduksi',
      'Pemberian obat antimotilitas loperamid',
      'Pemberian antibiotik oral dan pulangkan',
    ],
    c: 1,
    e: 'Pada intususepsi tanpa tanda perforasi/peritonitis maupun syok refrakter, terapi lini pertama adalah reduksi non-operatif menggunakan enema pneumatik (udara) atau hidrostatik.',
  },
  // 27
  {
    topic: 'Bedah Digestif',
    v: 'Anak laki-laki 3 tahun datang dengan BAB berdarah merah gelap hingga merah segar dalam jumlah banyak tanpa nyeri perut. Pemeriksaan skintigrafi teknesium-99m (Meckel scan) menunjukkan penangkapan radioisotop positif di kuadran kanan bawah abdomen akibat adanya jaringan mukosa lambung ektopik. Diagnosisnya?',
    o: [
      'Divertikulum Meckel',
      'Penyakit Crohn',
      'Hemoroid anak',
      'Intususepsi kronis',
      'Polip juvenil',
    ],
    c: 0,
    e: 'Divertikulum Meckel (sisa duktus omfalomesenterikus/vitelinus, aturan "2") sering berisi mukosa gaster ektopik yang memicu ulserasi dan perdarahan GI tanpa nyeri pada anak.',
  },
  // 28
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 49 tahun dengan riwayat sirosis hepatis dan asites masif datang ke IGD dengan nyeri perut difus, demam 38,6°C, dan nyeri tekan abdomen ringan. Parasentesis diagnostik menunjukkan hitung neutrofil (PMN) cairan asites 480 sel/mm³. Diagnosis yang paling tepat?',
    o: [
      'Asites maligna',
      'Tuberkulosis peritoneal',
      'Sindrom Budd-Chiari',
      'Spontaneous Bacterial Peritonitis (SBP)',
      'Peritonitis sekunder akibat perforasi apendiks',
    ],
    c: 3,
    e: 'Pasien sirosis dengan asites disertai demam/nyeri perut dan PMN cairan asites ≥ 250 sel/mm³ menandakan SBP; diterapi dengan sefalosporin generasi ke-3 IV (sefotaksim/seftriakson), BUKAN laparotomi.',
  },
  // 29
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 40 tahun menjalani pemasangan NGT setelah operasi abdomen. Pada foto polos abdomen, terlihat gambaran udara berbentuk bulan sabit tepat di bawah kedua kubah diafragma setelah pasien duduk tegak 10 menit. Tanda radiologis ini disebut dan menandakan apa?',
    o: [
      'Chilaiditi sign; konstipasi',
      'Target sign; intususepsi',
      'Sentinel loop; pankreatitis',
      'Pneumoperitoneum; perforasi',
      'Rigler sign; ileus paralitik',
    ],
    c: 3,
    e: 'Udara bebas di bawah diafragma pada foto tegak (atau di atas hepar pada foto LLD) adalah tanda pneumoperitoneum akibat perforasi viskus berongga (misal ulkus peptikum perforata).',
  },
  // 30
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 58 tahun mengeluh benjolan di lipat paha yang muncul jika berdiri, tetapi pada saat operasi herniorafi ditemukan bagian dinding kandung kemih ikut menjadi salah satu sisi dinding kantong hernia tersebut. Jenis hernia ini disebut?',
    o: [
      'Hernia Littre',
      'Hernia Pantalon',
      'Hernia Amyand',
      'Hernia Richter',
      'Sliding hernia',
    ],
    c: 4,
    e: 'Sliding hernia terjadi bila organ retroperitoneal/ekstraperitoneal (seperti sekum, kolon sigmoid, atau vesika urinaria) membentuk sebagian dinding kantong hernia.',
  },
  // 31
  {
    topic: 'Bedah Digestif',
    v: 'Seorang pasien datang dengan benjolan hernia femoralis ireponibilis yang nyeri, namun anehnya pasien masih bisa BAB dan flatus seperti biasa serta tidak muntah. Saat operasi ditemukan hanya sebagian (satu sisi) dinding usus halus yang terjepit dan mengalami iskemia. Hernia jenis khusus ini disebut?',
    o: [
      'Hernia Littre',
      'Hernia Richter',
      'Hernia Pantalon',
      'Hernia Spieghel',
      'Hernia Maydl',
    ],
    c: 1,
    e: 'Hernia Richter menjepit hanya sebagian sisi antimesenterika dinding usus sehingga dapat mengalami strangulasi/perforasi tanpa gejala obstruksi usus lengkap.',
  },
  // 32
  {
    topic: 'Bedah Digestif',
    v: 'Seorang dokter bedah menemukan isi kantong hernia inguinalis pasien adalah apendiks vermiformis yang mengalami peradangan akut. Kondisi spesifik ini dikenal dengan nama?',
    o: [
      'Hernia Amyand',
      'Hernia Littre',
      'Hernia Richter',
      'Hernia Bochdalek',
      'Hernia Garengeot',
    ],
    c: 0,
    e: 'Apendiks di dalam hernia inguinalis disebut Hernia Amyand (sedangkan di dalam hernia femoralis disebut Hernia De Garengeot; divertikulum Meckel di dalam hernia disebut Hernia Littre).',
  },
  // 33
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 59 tahun mengeluh nyeri tumpul perut kanan atas, demam 38,5°C, dan berat badan turun. USG abdomen menunjukkan abses multipel berukuran kecil-kecil di kedua lobus hati disertai pelebaran saluran empedu akibat batu koledokus. Organisme penyebab tersering dan terapinya adalah?',
    o: [
      'Bakteri Gram negatif; drainase dan antibiotik',
      'Candida albicans; flukonazol saja',
      'Virus Hepatitis B; tenofovir',
      'Entamoeba histolytica; metronidazol tunggal',
      'Ascaris lumbricoides; albendazol',
    ],
    c: 0,
    e: 'Abses hati piogenik sering bersifat multipel dan berasal dari infeksi traktus bilier (kolangitis asendens) dengan kuman terbanyak E. coli dan Klebsiella pneumoniae.',
  },
  // 34
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 48 tahun mengeluh kolik bilier berulang (nyeri RUQ setelah makan berlemak selama 1–2 jam lalu mereda), tanpa demam dan tanpa ikterus. USG menunjukkan batu multipel di kantong empedu dengan dinding kantong empedu tipis normal (tidak menebal). Diagnosisnya?',
    o: [
      'Abses subfrenik',
      'Koledokolitiasis dengan kolangitis',
      'Kolelitiasis simtomatik',
      'Karsinoma kandung empedu',
      'Kolesistitis akut',
    ],
    c: 2,
    e: 'Nyeri kolik bilier episodik tanpa demam, tanpa leukositosis, dan dinding vesika felea normal pada USG menandakan kolelitiasis tanpa kolesistitis akut; terapi definitif adalah kolesistektomi laparoskopik elektif.',
  },
  // 35
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 60 tahun penderita batu empedu lama tiba-tiba datang dengan gejala ileus obstruktif (muntah, distensi). Foto polos abdomen menunjukkan adanya udara di saluran empedu (pneumobilia), dilatasi usus halus, dan bayangan batu kalsifikasi besar di fosa iliaka kanan (Trias Rigler). Diagnosisnya?',
    o: [
      'Volvulus sekum',
      'Gallstone ileus',
      'Apendisitis perforata',
      'Batu ginjal',
      'Pneumoperitoneum',
    ],
    c: 1,
    e: 'Trias Rigler (pneumobilia, obstruksi usus halus, dan batu empedu ektopik di ileum terminal/valvula ileosekal) merupakan tanda patognomonik gallstone ileus akibat fistula kolesistoenterik.',
  },
  // 36
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 31 tahun datang dengan benjolan nyeri yang keluar dari anus dan sama sekali tidak dapat dimasukkan lagi dengan jari sejak 12 jam lalu, tampak kebiruan, bengkak, dan mengalami trombosis. Diagnosis yang tepat?',
    o: [
      'Hemoroid interna derajat III',
      'Prolaps mukosa ringan',
      'Hemoroid interna derajat II',
      'Polip rektum bertangkai',
      'Hemoroid interna derajat IV',
    ],
    c: 4,
    e: 'Hemoroid interna yang prolaps menetap dan tidak dapat direposisi meskipun didorong jari, apalagi disertai trombosis/iskemia, termasuk derajat IV dan memerlukan hemoroidektomi.',
  },
  // 37
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 35 tahun datang dengan nyeri anus hebat mendadak sejak 1 hari lalu setelah mengangkat beban berat. Pada inspeksi tepat di tepi luar muara anus (di bawah linea dentata) tampak benjolan kebiruan tegang sebesar kacang, sangat nyeri tekan, dan tidak berdarah. Diagnosisnya?',
    o: [
      'Hemoroid eksterna trombosis',
      'Karsinoma anus',
      'Hemoroid interna derajat I',
      'Kondiloma lata',
      'Polip ani',
    ],
    c: 0,
    e: 'Hemoroid eksterna dilapisi epitel skuamosa yang kaya persarafan somatik sehingga trombosis akutnya sangat nyeri; bila datang dalam 48–72 jam dapat dilakukan eksisi trombus.',
  },
  // 38
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 72 tahun multipara mengeluh adanya massa mukosa kemerahan yang keluar dari anus saat mengejan dengan lipatan mukosa melingkar konsentris (seperti cincin konsentris, bukan lipatan radial). Diagnosis yang paling tepat adalah?',
    o: [
      'Lipoma perianal',
      'Fistula ani kompleks',
      'Fisura ani kronis',
      'Prolaps rekti penuh',
      'Hemoroid interna derajat IV',
    ],
    c: 3,
    e: 'Prolaps rekti menampilkan lipatan mukosa sirkumferensial (konsentris), sedangkan hemoroid prolaps memiliki celah/lipatan radial.',
  },
  // 39
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 48 tahun pasca kecelakaan lalu lintas mengalami nyeri perut hebat dan pada foto polos abdomen posisi supine terlihat kedua sisi (dinding dalam dan dinding luar) lumen usus tampak jelas sekali tergaris udara. Tanda radiologis pneumoperitoneum pada posisi supine ini disebut?',
    o: [
      'Target sign',
      'Rigler sign',
      'String of pearls sign',
      'Step ladder sign',
      'Whirlpool sign',
    ],
    c: 1,
    e: 'Rigler sign (double wall sign) terjadi ketika udara bebas berada di rongga peritoneum di luar usus sekaligus di dalam lumen usus, membuat dinding usus terlihat tajam dari kedua sisi.',
  },
  // 40
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 28 tahun datang dengan keluhan demam 38,5°C, nyeri epigastrium, mual, dan ditemukan cairan amilase meningkat 5x lipat. Setelah 4 minggu pasca episode pankreatitis akut tersebut, pasien kembali dengan rasa penuh di epigastrium dan teraba massa kistik berbatas tegas. CT scan menunjukkan kumpulan cairan berdinding non-epitel di belakang lambung. Diagnosisnya?',
    o: [
      'Kista duktus koledokus',
      'Limfangioma',
      'Duplikasi gaster',
      'Pseudokista pankreas',
      'Abses hepar',
    ],
    c: 3,
    e: 'Kumpulan cairan kaya enzim pankreas yang dikelilingi jaringan granulasi/fibrosa tanpa lapisan epitel sejati yang muncul > 4 minggu setelah pankreatitis akut adalah pseudokista pankreas.',
  },
  // 41
  {
    topic: 'Bedah Digestif',
    v: 'Seorang pasien pasca gastrektomi parsial (Billroth II) mengeluh keringat dingin, pusing, berdebar-debar, dan diare mendadak sekitar 20 menit setiap habis makan makanan tinggi karbohidrat sederhana. Kondisi ini disebut?',
    o: [
      'Penyakit Crohn',
      'Sindrom Zollinger-Ellison',
      'Early dumping syndrome',
      'Kolesistitis akalkulosa',
      'Akalasia rekuren',
    ],
    c: 2,
    e: 'Early dumping syndrome (15–30 menit pasca makan) terjadi akibat pengosongan cepat kimus hiperosmolar ke jejunum yang menarik cairan intravaskular ke lumen usus dan memicu gejala vasomotor/GI.',
  },
  // 42
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 35 tahun pengguna kronis antasida dan PPI karena ulkus duodenum rekuren tetap mengalami ulkus multipel di lokasi atipikal (jejunum) serta diare kronis berair. Kadar gastrin serum puasa > 1.000 pg/mL. Diagnosis yang paling sesuai adalah?',
    o: [
      'Sindrom Zollinger-Ellison',
      'Gastroenteritis eosinofilik',
      'Penyakit Menetrier',
      'Sindrom Peutz-Jeghers',
      'Akalasia',
    ],
    c: 0,
    e: 'Ulkus peptikum multipel/refrakter hingga ke duodenum distal/jejunum disertai diare dan hipergastrinemia ekstrem khas untuk gastrinoma (Sindrom Zollinger-Ellison).',
  },
  // 43
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 55 tahun dengan riwayat perdarahan gaster berat akibat ulkus peptikum di kurvatura minor lambung menjalani pemeriksaan lanjutan. Pembuluh darah arteri utama apakah yang paling sering mengalami erosi pada ulkus gaster posterior atau duodenum posterior?',
    o: [
      'Arteri iliaka eksterna',
      'Arteri renalis kanan',
      'Arteri gastroduodenalis',
      'Arteri mesenterika inferior',
      'Arteri epigastrika inferior',
    ],
    c: 2,
    e: 'Ulkus duodenum posterior berisiko tinggi mengerosi arteri gastroduodenalis yang berjalan tepat di belakang dinding posterior bulbus duodeni.',
  },
  // 44
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 23 tahun dengan riwayat nyeri perut kanan bawah sejak 24 jam lalu dilakukan pemeriksaan dengan menekan dalam kuadran kiri bawah abdomen, dan pasien merasakan nyeri alih di kuadran kanan bawah. Tanda ini disebut?',
    o: [
      'Rovsing sign',
      'Obturator sign',
      'Aaron sign',
      'Cullen sign',
      'Kehr sign',
    ],
    c: 0,
    e: 'Rovsing sign positif bila penekanan di kuadran kiri bawah mendorong udara/isi kolon dan mengiritasi peritoneum di kuadran kanan bawah sehingga memicu nyeri di titik McBurney.',
  },
  // 45
  {
    topic: 'Bedah Digestif',
    v: 'Pada pasien lain dengan kecurigaan apendisitis akut letak pelvik yang menempel pada otot obturator internus, nyeri di perut kanan bawah timbul ketika panggul kanan difleksikan 90° dan dilakukan gerakan apa?',
    o: [
      'Ekstensi panggul maksimal',
      'Fleksi leher ke dada',
      'Perkusi ginjal kanan',
      'Rotasi internal panggul kanan',
      'Abduksi bahu kanan',
    ],
    c: 3,
    e: 'Obturator sign dilakukan dengan memfleksikan panggul dan lutut 90° lalu melakukan rotasi internal panggul untuk meregangkan otot obturator internus.',
  },
  // 46
  {
    topic: 'Bedah Digestif',
    v: 'Seorang pasien usia 65 tahun datang dengan keluhan hematemesis melena berulang. Pada pemeriksaan fisik kulit bibir dan mukosa bukal tampak bintik-bintik hiperpigmentasi kehitaman sejak kecil, serta polip hamartomatosa multipel di usus halus saat endoskopi. Sindrom herediter ini adalah?',
    o: [
      'Sindrom Turcot',
      'Sindrom Lynch (HNPCC)',
      'Sindrom Peutz-Jeghers',
      'Sindrom Gardner',
      'Familial Adenomatous Polyposis (FAP)',
    ],
    c: 2,
    e: 'Pigmentasi mukokutaneus di bibir/mukosa mulut disertai polip hamartoma traktus GI (terbanyak di usus halus) khas Sindrom Peutz-Jeghers.',
  },
  // 47
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 25 tahun memiliki riwayat keluarga ayah meninggal karena kanker kolon di usia 40 tahun. Hasil kolonoskopi pasien menunjukkan ribuan (>100) polip adenomatosa melapisi seluruh mukosa kolon hingga rektum. Sindrom yang diderita pasien dan tatalaksana pencegahannya adalah?',
    o: [
      'Sindrom Peutz-Jeghers; observasi tiap 10 tahun',
      'IBS; loperamid',
      'FAP; kolektomi profilaksis',
      'Divertikulosis; diet tinggi serat saja',
      'Kolitis ulseratif; steroid',
    ],
    c: 2,
    e: 'Mutasi gen APC pada FAP menyebabkan ratusan hingga ribuan polip adenomatosa kolon dengan risiko kanker kolon hampir 100% di usia 40 tahun; indikasi kolektomi profilaksis.',
  },
  // 48
  {
    topic: 'Bedah Digestif',
    v: 'Laki-laki 22 tahun datang dengan benjolan kecil berulang di garis tengah lipatan bokong (cekungan sakrokoksigeal) yang sering mengeluarkan pus dan di dalamnya tampak beberapa helai rambut terjebak. Diagnosisnya adalah?',
    o: [
      'Fistula ani letak tinggi',
      'Kista/sinus pilonidal',
      'Teratoma sakrokoksigeal ganas',
      'Kista epidermoid skrotum',
      'Hemoroid eksterna',
    ],
    c: 1,
    e: 'Abses atau traktus sinus kronis berisi rambut di celah intergluteal (regio sakrokoksigeal) khas penyakit pilonidal (sinus/kista pilonidal).',
  },
  // 49
  {
    topic: 'Bedah Digestif',
    v: 'Perempuan 55 tahun datang dengan ikterus obstruktif dan riwayat penurunan BB. Pada pemeriksaan USG didapatkan dilatasi duktus biliaris intrahepatik namun duktus koledokus distal tampak kolaps dan vesika felea kosong, akibat massa di percabangan duktus hepatikus kanan dan kiri (konfluens). Tumor ini dikenal sebagai?',
    o: [
      'Insulinoma',
      'Tumor Pancoast',
      'Tumor Krukenberg',
      'Tumor Wilms',
      'Tumor Klatskin',
    ],
    c: 4,
    e: 'Kolangiokarsinoma yang terletak di percabangan (bifurkasio) duktus hepatikus komunis disebut Tumor Klatskin.',
  },
  // 50
  {
    topic: 'Bedah Digestif',
    v: 'Seorang anak laki-laki 11 tahun datang ke puskesmas karena nyeri perut kanan bawah sejak 12 jam yang dicurigai apendisitis akut. Kondisi di puskesmas tidak memiliki fasilitas bedah. Apa tindakan yang TIDAK boleh diberikan sebelum merujuk agar tidak mengaburkan tanda peritonitis atau memicu perforasi?',
    o: [
      'Pemasangan infus cairan kristaloid',
      'Pemberian obat laksatif/pencahar dan enema',
      'Pemberian informasi dan rujukan segera',
      'Pencatatan tanda vital dan nyeri berkala',
      'Puasakan pasien (NPO)',
    ],
    c: 1,
    e: 'Pemberian laksatif atau enema pada kecurigaan apendisitis akut meningkatkan peristaltik dan tekanan intraluminal sehingga mempercepat risiko perforasi apendiks.',
  },
];

export const BEDAH_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `bedah-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
