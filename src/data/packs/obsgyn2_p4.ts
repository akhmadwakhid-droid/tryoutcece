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
    topic: 'Leiomioma Uteri (Mioma) — Lokasi & Gejala Utama Submukosa vs Subserosa',
    v: 'Perempuan 37 tahun datang dengan keluhan haid sangat banyak bergumpal-gumpal (menoragia) hingga Hb 8,2 g/dL disertai keluhan nyeri kram seperti hendak melahirkan sesuatu saat menstruasi. USG transvaginal menunjukkan massa hipoekoik berbatas tegas ukuran 3,5 cm yang menonjol ke dalam kavum endometrium (> 50% intrakaviter). Tipe mioma uteri dan prosedur pengangkatan pilihan yang paling mempertahankan rahim adalah?',
    o: [
      'Mioma subserosa; histerektomi radikal',
      'Mioma submukosa (FIGO tipe 0–1); reseksi mioma secara histeroskopi (histeroskopi miomektomi)',
      'Mioma intramural; cukup berikan aspirin',
      'Kista ovarium fungsional; observasi',
      'Adenomiosis; kuretase tajam tunggal',
    ],
    c: 1,
    e: 'Mioma submukosa paling sering menyebabkan perdarahan menstruasi berat (menoragia/anemia) dan infertilitas karena mendistorsi kavum uteri; bila mayoritas menonjol intrakaviter dapat diangkat minimal invasif melalui histeroskopi.',
  },
  // 02
  {
    topic: 'Mioma Geburt (Mioma Submukosa Bertangkai yang Lahir Melalui Serviks)',
    v: 'Perempuan 38 tahun datang ke IGD karena perdarahan pervaginam banyak berbau disertai nyeri perut bawah kram hebat seperti kontraksi persalinan dan rasa ada daging menyembul di vagina. Pemeriksaan inspekulo: tampak massa bulat padat bertangkai keluar menonjol melewati ostium uteri eksternum (OUE) dengan permukaan sebagian nekrotik merah gelap, plano test negatif. Diagnosis yang paling tepat adalah?',
    o: [
      'Prolaps uteri derajat IV',
      'Mioma geburt (mioma submukosa bertangkai yang mengalami dilahirkan melalui kanalis servikalis)',
      'Inversio uteri postpartum',
      'Kista Bartholin pecah',
      'Karsinoma vulva stadium III',
    ],
    c: 1,
    e: 'Mioma geburt terjadi ketika kontraksi miometrium mendorong mioma submukosa bertangkai hingga prolaps keluar dari OUE ke vagina; tata laksananya berupa ekstirpasi/torsi atau ligasi tangkai mioma (hati-hati risiko inversio uteri dan infeksi sekunder).',
  },
  // 03
  {
    topic: 'Degenerasi Merah (Carneous Degeneration) Mioma pada Kehamilan',
    v: 'Ibu hamil G1P0A0 usia kehamilan 22 minggu yang diketahui memiliki mioma intramural ukuran 6 cm datang dengan nyeri perut fokal mendadak di lokasi benjolan mioma, nyeri tekan terlokalisir pada uterus, mual, demam subfebris 37,9°C, dan leukositosis ringan 13.000/µL, DJJ janin 144 kali/menit teratur tanpa kontraksi persalinan aktif. Diagnosis dan penatalaksanaannya adalah?',
    o: [
      'Mioma ganas sarkoma; histerektomi gravidarum segera',
      'Degenerasi merah (red/carneous degeneration) mioma akibat infark hemoragik karena pertumbuhan cepat saat hamil; tata laksana KONSERVATIF dengan analgetik aman kehamilan (parasetamol), hidrasi, dan istirahat (hindari miomektomi saat hamil kecuali sangat terpaksa karena risiko perdarahan masif!)',
      'Solusio plasenta masif; SC emergensi sekarang juga',
      'Apendisitis perforasi; laparotomi cito tanpa evaluasi USG',
      'Ruptur uteri; transfusi masif',
    ],
    c: 1,
    e: 'Degenerasi merah terjadi khas pada trimester II kehamilan saat aliran darah gagal mengimbangi pembesaran mioma sehingga timbul nekrosis iskemik hemoragik fokal; bersifat swasirna dengan terapi konservatif analgesia dan hidrasi.',
  },
  // 04
  {
    topic: 'Leiomioma vs Leiomiosarkoma Uteri pada Pascamenopause',
    v: 'Perempuan 61 tahun yang sudah menopause 11 tahun lalu datang dengan keluhan perut bawah membesar cepat sejak 4 bulan terakhir disertai perdarahan pervaginam dan penurunan berat badan. Sebagaimana diketahui, mioma jinak bergantung estrogen dan umumnya MENYUSUT setelah menopause. Pembesaran massa uterus yang sangat cepat pada wanita pascamenopause harus dicurigai kuat sebagai?',
    o: [
      'Mioma jinak biasa yang baru tumbuh karena menopause',
      'Leiomiosarkoma uteri (keganasan mesenkimal agresif miometrium)',
      'Kista folikuler fisiologis',
      'Adenomiosis ringan',
      'Endometritis ringan',
    ],
    c: 1,
    e: 'Mioma uteri jinak umumnya regresi pascamenopause; massa uterus yang tumbuh cepat setelah menopause memiliki kecurigaan tinggi leiomiosarkoma uteri dan tidak boleh dimorselasi bebas tanpa proteksi kantong spesimen.',
  },
  // 05
  {
    topic: 'Indikasi Miomektomi vs Histerektomi vs Terapi Medikamentosa Mioma',
    v: 'Perempuan 45 tahun P3A0 datang kontrol dengan keluhan mioma uteri intramural multipel ukuran total uterus setara kehamilan 18 minggu, menyebabkan menoragia refrakter (Hb 7,8 g/dL meski sudah diberi hormon & asam traneksamat) serta rasa menekan kandung kemih (sering berkemih). Pasien menyatakan sudah cukup anak dan menginginkan penyelesaian tuntas tanpa risiko mioma kambuh lagi. Pilihan tata laksana definitif terbaik adalah?',
    o: [
      'Observasi saja seumur hidup',
      'Histerektomi (pengangkatan uterus definitif)',
      'Klomifen sitrat 5 hari',
      'Pemberian estrogen dosis tinggi',
      'Marsupialisasi',
    ],
    c: 1,
    e: 'Mioma asimtomatik cukup diobservasi berkala; bila simtomatik berat dan pasien masih ingin hamil dilakukan miomektomi (atau UAE selektif), sedangkan bila keluarga sudah lengkap dan terapi medis gagal maka histerektomi adalah terapi kuratif definitif.',
  },
  // 06
  {
    topic: 'Kista Ovarium Fungsional (Kista Folikel / Korpus Luteum)',
    v: 'Perempuan 25 tahun P0A0 siklus haid teratur mengeluh rasa sedikit penuh di perut kanan bawah, tidak nyeri hebat, tidak demam. USG transvaginal menunjukkan kista ovarium kanan unilokuler berdinding sangat tipis licin, isinya anekoik jernih total tanpa septa atau papil padat, berukuran 4,5 cm, dan tidak ada cairan bebas. Langkah tata laksana paling tepat adalah?',
    o: [
      'Laparotomi ooforektomi segera karena berisiko kanker ganas',
      'Observasi konservatif dan ulang USG dalam 6–8 minggu (1–3 siklus haid) karena mayoritas kista simpel < 5–7 cm pada wanita usia reproduksi adalah kista fungsional yang akan regresi spontan',
      'Kemoterapi neoadjuvan',
      'Pungsi kista membabi-buta di poli',
      'Radioterapi pelvis',
    ],
    c: 1,
    e: 'Kista ovarium unilokuler berdinding tipis anekoik berukuran < 5–7 cm pada usia subur hampir selalu kista fungsional (folikel/korpus luteum) yang hilang spontan dalam 2–3 siklus haid tanpa operasi.',
  },
  // 07
  {
    topic: 'Kista Lutein Teka (Theca Lutein Cyst) Terkait hCG Tinggi',
    v: 'Perempuan 29 tahun yang sedang menjalani pemantauan pascaevakuasi mola hidatidosa (kadar beta-hCG awal 240.000 mIU/mL) pada pemeriksaan USG ditemukan kedua ovarium membesar simetris berukuran 8 cm masing-masing berisi banyak kista multilokuler berdinding tipis tanpa papil vaskular. Apa sifat dan penanganan kista ovarium bilateral ini?',
    o: [
      'Kanker ovarium bilateral stadium IV; langsung lakukan ooforektomi bilateral cito',
      'Kista teka lutein akibat stimulasi berlebihan kadar hCG yang sangat tinggi pada jaringan ovarium; akan MENGECIL dan menghilang SPONTAN seiring turunnya kadar beta-hCG sehingga TIDAK perlu dioperasi kecuali terjadi torsio atau ruptur berdarah!',
      'Abses tubo-ovarium; drainase segera',
      'Kista dermoid bilateral; kemoterapi',
      'Endometrioma maligna; radioterapi',
    ],
    c: 1,
    e: 'Theca lutein cysts (hiperreaktio luteinalis) muncul bilateral pada mola hidatidosa, koriokarsinoma, atau kehamilan ganda akibat stimulasi hCG masif; tata laksananya konservatif menunggu resolusi setelah hCG turun normal.',
  },
  // 08
  {
    topic: 'Teratoma Matur Kistik (Kista Dermoid Ovarium)',
    v: 'Perempuan 27 tahun datang dengan rasa begah di perut bawah; USG menunjukkan massa kistik kompleks ovarium kanan ukuran 6,5 cm dengan fokus hiperekoik terang menghasilkan bayangan akustik (tulang/gigi) serta garis-garis ekogenik halus melayang ("Rokitansky nodule" & "dot-dash sign"). Bila dilakukan foto polos/CT tampak kalsifikasi gigi dan lemak. Diagnosis dan risiko komplikasi mekanik paling sering dari tumor sel germinal jinak ini adalah?',
    o: [
      'Disgerminoma ganas; langsung radiasi seluruh abdomen',
      'Teratoma kistik matur (kista dermoid); merupakan tumor jinak berisi derivat ektoderm/mesoderm/endoderm dengan risiko tinggi mengalami TORSIO OVARIUM (terpelintir) sehingga dianjurkan kistektomi elektif laparoskopi',
      'Kistadenoma musinosa; pseudo-miksoma',
      'Kista fungsional; pasti hilang sendiri dalam 2 minggu',
      'Koriokarsinoma; metotreksat',
    ],
    c: 1,
    e: 'Kista dermoid (teratoma matur) adalah neoplasma ovarium jinak tersering pada wanita muda (< 40 tahun), kaya kandungan lemak/rambut/gigi sehingga beratnya tidak seimbang dan paling sering memicu torsio adneksa; ditangani kistektomi menjaga jaringan ovarium sehat.',
  },
  // 09
  {
    topic: 'Torsio Kista Ovarium (Kegawatan Ginekologi Akut)',
    v: 'Perempuan 24 tahun yang diketahui memiliki kista dermoid 7 cm mendadak mengalami nyeri perut bawah kanan sangat hebat setelah berolahraga lompat tali, disertai mual muntah berulang sejak 3 jam lalu. TD 110/70 mmHg, nadi 108 kali/menit, suhu 37,2°C, plano test negatif. Pemeriksaan: nyeri tekan hebat kuadran kanan bawah, USG Doppler memperlihatkan massa ovarium membesar dengan aliran darah vena/arteri intrastroma menghilang ("whirlpool sign" pada tangkai vaskular). Tindakan paling mendesak adalah?',
    o: [
      'Observasi pulang dengan antibiotik oral dan kontrol 1 minggu lagi',
      'Laparoskopi (atau laparotomi) EMERGENSI segera untuk detorsi adneksa (memutar kembali ovarium) dan kistektomi (jangan langsung ooforektomi kecuali jaringan benar-benar nekrotik hancur tidak layak!)',
      'Berikan pil KB kombinasi 1 bulan',
      'Lakukan Pap smear dan kuretase',
      'Analgesik morfin rutin selama 7 hari tanpa operasi',
    ],
    c: 1,
    e: 'Torsio adneksa/ovarium adalah kegawatan bedah ginekologi karena iskemia vena-arteri dapat merusak fungsi ovarium permanen; detorsi emergensi via laparoskopi terbukti mampu menyelamatkan ovarium bahkan yang tampak kebiruan kongestif.',
  },
  // 10
  {
    topic: 'Ruptur Kista Korpus Luteum Hemoragik vs Kehamilan Ektopik Terganggu',
    v: 'Perempuan 23 tahun datang dengan nyeri perut bawah kanan akut setelah berhubungan seksual pada hari ke-22 siklus haidnya. TD 100/65 mmHg, nadi 102 kali/menit, nyeri tekan perut bawah dengan cairan bebas di kavum Douglasi pada USG (hemoperitoneum ringan) dan kista ovarium kanan berdinding berkerut bertepi hipervaskular ("ring of fire"). Hasil tes beta-hCG serum NEGATIF (< 5 mIU/mL). Diagnosis yang paling tepat adalah?',
    o: [
      'Kehamilan ektopik terganggu',
      'Ruptur kista korpus luteum hemoragik',
      'Mola hidatidosa',
      'Abses apendiks lanjut',
      'Karsinoma serviks',
    ],
    c: 1,
    e: 'Ruptur kista korpus luteum hemoragik secara klinis sangat menyerupai KET (nyeri akut pascakoitus pada fase luteal + hemoperitoneum), namun dibedakan tegas oleh hasil beta-hCG yang NEGATIF; jika hemodinamik stabil dapat dipantau konservatif ketat.',
  },
  // 11
  {
    topic: 'Sindrom Meigs (Tumor Ovarium Jinak + Asites + Efusi Pleura)',
    v: 'Perempuan 54 tahun datang dengan sesak napas ringan dan perut membuncit. Pemeriksaan menemukan efusi pleura kanan masif (transudat/eksudat tanpa sel ganas), asites sedang, dan massa ovarium padat jinak berbatas tegas di sisi kanan. Setelah dilakukan operasi pengangkatan tumor ovarium padat (fibroma ovarii) tersebut, cairan asites dan efusi pleura menghilang sempurna tanpa kambuh. Sindrom klasik ini disebut?',
    o: [
      'Sindrom Fitz-Hugh-Curtis',
      'Sindrom Meigs',
      'Sindrom Asherman',
      'Sindrom Sheehan',
      'Sindrom Stein-Leventhal',
    ],
    c: 1,
    e: 'Sindrom Meigs adalah trias tumor ovarium padat jinak (tersering fibroma ovarii, atau tecoma/Brenner) disertai asites dan efusi pleura (tersering kanan) yang sembuh total setelah tumor diangkat.',
  },
  // 12
  {
    topic: 'Skrining Kanker Serviks: Metode IVA (Inspeksi Visual Asam Asetat)',
    v: 'Perempuan 35 tahun sudah menikah datang ke Puskesmas untuk skrining dini kanker serviks. Dokter mengoleskan larutan asam asetat 3–5% pada porsio serviks dan menunggu 1 menit. Hasil dinyatakan IVA POSITIF apabila terlihat gambaran?',
    o: [
      'Seluruh mukosa vagina tampak pucat mengilap licin tanpa warna putih',
      'Tampak plak putih tegas ("acetowhite lesion") pada zona transformasi / dekat sambungan skuamokolumnar (SSK)',
      'Keluar sekret berbuih hijau dengan bintik merah strawberry',
      'Serviks tertutup lendir bening elastis saja',
      'Ditemukan pembuluh darah normal berjalan sejajar',
    ],
    c: 1,
    e: 'Tes IVA mengaplikasikan asam asetat 3–5%; sel epitel serviks displastik dengan rasio inti-sitoplasma tinggi mengalami koagulasi protein sementara sehingga tampak bercak putih (acetowhite) di zona transformasi dan dapat langsung ditangani dengan krioterapi ("See and Treat") bila memenuhi syarat.',
  },
  // 13
  {
    topic: 'Krioterapi pada IVA Positif ("See and Treat") — Syarat & Kontraindikasi',
    v: 'Dari pemeriksaan IVA di Puskesmas pada seorang ibu 34 tahun, tampak lesi acetowhite jelas di bibir depan porsio serviks. Kapan pasien IVA positif BOLEH langsung menjalani krioterapi di fasilitas layanan primer dan kapan harus DIRUJUK ke Sp.OG untuk kolposkopi/biopsi?',
    o: [
      'Semua lesi termasuk yang sudah berdarah rapuh seperti bunga kol harus langsung dikrioterapi di Puskesmas',
      'Boleh dikrioterapi bila lesi acetowhite menutupi < 75% luas serviks, tidak meluas ke dinding vagina atau masuk ke kanalis endoserviks di luar jangkauan tip krio, SSK tampak seluruhnya, tidak ada kecurigaan kanker invasif, dan tidak hamil — bila meluas > 75% atau curiga invasif wajib dirujuk kolposkopi + biopsi!',
      'Krioterapi hanya boleh dilakukan pada ibu hamil trimester I',
      'Tidak perlu krioterapi maupun rujukan, cukup observasi 10 tahun',
      'Semua pasien IVA positif harus langsung histerektomi',
    ],
    c: 1,
    e: 'Syarat krioterapi program See and Treat adalah lesi terbatas (< 75% serviks), seluruh batas lesi & SSK terlihat, tidak masuk ke endoserviks/vagina, tidak ada ulkus/massa curiga kanker invasif, dan pasien tidak hamil.',
  },
  // 14
  {
    topic: 'Etiologi Utama & Sifat Molekuler Kanker Serviks (HPV 16 & 18)',
    v: 'Hampir seluruh (> 99%) kasus karsinoma serviks disebabkan oleh infeksi persisten Human Papillomavirus tipe risiko tinggi (terutama HPV 16 untuk karsinoma sel skuamosa dan HPV 18 untuk adenokarsinoma). Dua onkoprotein utama HPV yang masing-masing menginaktivasi protein penekan tumor p53 dan pRb inang adalah?',
    o: [
      'Protein L1 dan L2',
      'Onkoprotein E6 (mendegradasi p53 → menghambat apoptosis) dan E7 (menginaktivasi pRb → memacu siklus sel tak terkendali)',
      'Protein HBsAg dan HBcAg',
      'Toksin TSST-1 dan streptolisin',
      'Enzim aromatase dan 21-hidroksilase',
    ],
    c: 1,
    e: 'Onkoprotein virus HPV risiko tinggi yaitu E6 menargetkan p53 untuk degradasi dan E7 menonaktifkan retinoblastoma (pRb), menyebabkan proliferasi sel epitel zona transformasi tak terkendali.',
  },
  // 15
  {
    topic: 'Interpretasi Pap Smear: HSIL vs ASC-US & Langkah Lanjut',
    v: 'Perempuan 38 tahun melakukan skrining Pap smear rutin dengan hasil sitologi menunjukkan HSIL (High-Grade Squamous Intraepithelial Lesion) yang berkorelasi dengan lesi prakanker CIN 2/3. Tidak tampak massa besar pada inspekulo. Langkah diagnostik paling tepat selanjutnya adalah?',
    o: [
      'Ulang Pap smear 3 tahun lagi saja',
      'Rujuk untuk pemeriksaan Kolposkopi + Biopsi serviks terarah (atau langsung prosedur eksisi LEEP/LLETZ) guna menyingkirkan kanker invasif sebelum/sambil menentukan tata laksana definitif',
      'Berikan antibiotik metronidazol 7 hari lalu selesai',
      'Langsung kemoterapi sistemik tanpa biopsi',
      'Lakukan vaksinasi HPV saja tanpa biopsi',
    ],
    c: 1,
    e: 'Hasil sitologi Pap smear bersifat skrining, bukan diagnosis akhir; hasil HSIL memiliki risiko tinggi lesi CIN 2/3 atau invasif tersembunyi sehingga wajib dilanjutkan kolposkopi disertai biopsi atau terapi eksisi (LEEP/konisasi).',
  },
  // 16
  {
    topic: 'Gejala Klasik Kanker Serviks Invasif (Postcoital Bleeding)',
    v: 'Perempuan 46 tahun P4A1 riwayat menikah usia 16 tahun dan jarang skrining datang dengan keluhan keluar darah merah segar setiap selesai berhubungan intim (contact/postcoital bleeding) sejak 5 bulan terakhir, disertai keputihan encer bercampur darah yang berbau sangat busuk seperti daging membusuk. Pemeriksaan inspekulo: tampak massa eksofitik berbenjol-benjol rapuh mudah berdarah di porsio serviks ukuran 3 cm. Langkah diagnostik utama adalah?',
    o: [
      'Lakukan IVA ulang dan obati dengan krim mikonazol',
      'Biopsi jaringan massa serviks (punch biopsy pada tepi lesi yang representatif) untuk konfirmasi histopatologi sebelum penentuan stadium klinis FIGO dan rencana terapi',
      'Krioterapi langsung di Puskesmas',
      'Pemberian pil KB kombinasi selama 6 bulan',
      'Kuretase endometrium saja tanpa memeriksa serviks',
    ],
    c: 1,
    e: 'Apabila sudah tampak massa makroskopis eksofitik/ulseratif rapuh di serviks (khas keluhan perdarahan pascasenggama dan duh berbau busuk), skrining IVA/Pap smear tidak lagi memadai melainkan harus langsung dibiopsi untuk memastikan keganasan dan jenis histopatologi.',
  },
  // 17
  {
    topic: 'Penentuan Stadium & Prinsip Terapi Kanker Serviks (Operasi vs Kemoradiasi)',
    v: 'Seorang ibu 44 tahun terbukti secara histopatologi menderita karsinoma sel skuamosa serviks invasif. Pada pemeriksaan rektovaginal, tumor teraba melibatkan dinding vagina atas namun parametriun kanan dan kiri masih bebas (terbatas di serviks ukuran 2,5 cm — Stadium IB2), fungsi ginjal dan foto toraks normal. Pilihan terapi kuratif standar untuk stadium dini (IA2–IB2/IIA1) vs stadium lanjut lokal (IIB–IVA dengan infiltrasi parametrium) adalah?',
    o: [
      'Semua stadium I hingga IV cukup dikrioterapi',
      'Stadium dini terbatas (IB1–IB2/IIA1) umumnya ditangani Histerektomi Radikal (Wertheim) + limfadenektomi pelvis (atau radiasi); sedangkan bila sudah menginvasi parametrium atau meluas >= stadium IIB diterapi KEMORADIASI konkuren (radioterapi pelvis + sisplatin mingguan), bukan histerektomi primer!',
      'Stadium IIB ke atas diobati pil KB saja',
      'Stadium IB2 diterapi antibiotik 1 bulan',
      'Hanya kauterisasi listrik superfisial',
    ],
    c: 1,
    e: 'Secara prinsip onkologi ginekologi FIGO: kanker serviks operable (<= IB2/IIA1) ideal untuk histerektomi radikal + diseksi KGB pelvik, sedangkan penyakit bulky/infiltrasi parametrium (>= IIB) memiliki angka kesembuhan optimal dan komplikasi lebih rendah dengan kemoradiasi konkuren berbasis cisplatin.',
  },
  // 18
  {
    topic: 'Komplikasi Penyebab Kematian Tersering pada Kanker Serviks Lanjut',
    v: 'Perempuan 53 tahun dengan kanker serviks stadium IIIB (infiltrasi massa parametrium mencapai dinding panggul bilateral) datang ke IGD karena 2 hari terakhir tidak bisa kencing, mual muntah berat, sesak, kesadaran mulai menurun, ureum 190 mg/dL, kreatinin 8,4 mg/dL, kalium 6,5 mEq/L, dan USG ginjal menunjukkan hidronefrosis berat bilateral. Penyebab utama komplikasi fatal pada pasien ini adalah?',
    o: [
      'Metastasis langsung ke jantung saja',
      'Obstruksi ureter distal bilateral oleh infiltrasi massa parametrium yang menyebabkan uropati obstruktif, gagal ginjal akut pascarenal, dan uremia/hiperkalemia (memerlukan nefrostomi perkutan/stenting segera)',
      'Efek samping vaksinasi HPV',
      'Reaksi alergi antibiotik',
      'Anemia defisiensi besi ringan',
    ],
    c: 1,
    e: 'Infiltrasi kanker serviks ke parametrium lateral sering menjepit kedua ureter distal, menjadikan uropati obstruktif dan gagal ginjal akut (uremia) penyebab morbiditas dan mortalitas paling sering pada kanker serviks stadium lanjut.',
  },
  // 19
  {
    topic: 'Karsinoma Endometrium: Faktor Risiko Utama (Tipe I Estrogen-Dependent)',
    v: 'Perempuan 60 tahun P0A0 (nulipara), IMT 35 kg/m2, menderita hipertensi dan DM tipe 2 sejak 10 tahun lalu serta riwayat menarke dini (10 tahun) dan menopause lambat (55 tahun), datang karena perdarahan pascamenopause berulang. Biopsi Pipelle menunjukkan adenokarsinoma endometrioid grade 1. Faktor patofisiologi utama di balik tingginya risiko keganasan ini pada profil pasien tersebut adalah?',
    o: [
      'Infeksi HPV tipe 6 dan 11',
      'Paparan estrogen endogen berkepanjangan tanpa penyeimbang progesteron ("unopposed estrogen", termasuk konversi perifer androstenedion menjadi estron oleh enzim aromatase di jaringan adiposa obesitas serta siklus anovulatorik/nuliparitas)',
      'Pemakaian kontrasepsi pil kombinasi selama 10 tahun di usia muda (justru bersifat protektif!)',
      'Riwayat melahirkan 5 anak dan menyusui lama',
      'Merokok berat sejak remaja (ironisnya justru terkait penurunan metabolisme estrogen meski berbahaya bagi serviks/kardiovaskular)',
    ],
    c: 1,
    e: 'Faktor risiko klasik Ca endometrium tipe I: obesitas (aromatase lemak mengubah androgen menjadi estron), nuliparitas, anovulasi/PCOS, menarke dini, menopause lambat, DM/hipertensi, terapi estrogen tanpa progestin, dan tamoksifen.',
  },
  // 20
  {
    topic: 'Penatalaksanaan Primer Kanker Endometrium & Sindrom Lynch',
    v: 'Perempuan 57 tahun baru terdiagnosis adenokarsinoma endometrium berdiferensiasi baik melalui biopsi, serta memiliki riwayat keluarga ayah dan kakak menderita kanker kolon usia < 50 tahun (dicurigai Sindrom Lynch / HNPCC). Tata laksana bedah awal standar untuk penentuan stadium (surgical staging) kanker endometrium yang masih terbatas pada rahim adalah?',
    o: [
      'Kemoterapi tanpa operasi apapun',
      'Histerektomi total + salpingo-ooforektomi bilateral (TAH-BSO), sitologi/evaluasi peritoneum, serta penilaian kelenjar getah bening pelvis/para-aorta (sentinel node / limfadenektomi sesuai risiko)',
      'Krioterapi serviks',
      'Kuretase ulang setiap 3 bulan',
      'Pemasangan AKDR tembaga',
    ],
    c: 1,
    e: 'Penentuan stadium kanker endometrium bersifat surgical staging melalui TAH-BSO disertai evaluasi KGB regional; pasien dengan riwayat kanker kolorektal keluarga muda perlu skrining Sindrom Lynch (mutasi gen MMR: MLH1, MSH2, MSH6, PMS2).',
  },
  // 21
  {
    topic: 'Skrining & Kecurigaan Kanker Ovarium Epitelial pada Wanita Pascamenopause',
    v: 'Perempuan 62 tahun mengeluh perut terasa makin penuh/kembung menetap, cepat kenyang saat makan sedikit, sering buang air kecil, dan penurunan berat badan sejak 3 bulan. USG menunjukkan massa kistik-padat multilokuler ovarium kiri ukuran 9 cm dengan proyeksi papiler tebal berpembuluh darah di dalamnya, asites bebas, dan kadar CA-125 serum 680 U/mL. Langkah utama penanganannya adalah?',
    o: [
      'Pungsi cairan kista lewat dinding perut agar perut kempis lalu pulangkan',
      'Rujuk ke ginekologi onkologi untuk laparotomi eksplorasi/surgical staging lengkap dan operasi sitoreduksi (debulking) disertai kemoterapi adjuvan berbasis platinum-taxane (karboplatin + paklitaksel)',
      'Observasi USG ulang 6 bulan kemudian',
      'Berikan pil KB kombinasi untuk mengecilkan kista',
      'Biopsi kista secara transvaginal di Puskesmas',
    ],
    c: 1,
    e: 'Massa ovarium kompleks (multilokuler, komponen padat/papil, Doppler vaskular, asites) disertai CA-125 tinggi pada wanita pascamenopause sangat curiga kanker ovarium epitelial; JANGAN melakukan pungsi/aspirasi kista transabdominal/transvaginal karena berisiko menyebarkan sel ganas ke peritoneum.',
  },
  // 22
  {
    topic: 'Keterbatasan Penanda Tumor CA-125 pada Wanita Usia Subur',
    v: 'Seorang perempuan usia 28 tahun datang memeriksakan hasil lab mandiri karena nyeri haid dan teraba kista ovarium 5 cm: kadar CA-125 sedikit meningkat (72 U/mL). Sebelum panik menyimpulkan kanker ovarium ganas, dokter harus menjelaskan bahwa CA-125 TIDAK spesifik pada wanita premenopause karena juga sering meningkat pada kondisi jinak berikut, KECUALI?',
    o: [
      'Endometriosis / endometrioma',
      'Penyakit Radang Panggul (PID) dan kehamilan trimester I',
      'Leiomioma uteri besar dan menstruasi aktif',
      'Sirosis hati / asites non-maligna atau gagal jantung',
      'Karsinoma sel basal kulit tungkai',
    ],
    c: 4,
    e: 'CA-125 diproduksi jaringan derivat epitel selomik sehingga meningkat pula pada kondisi jinak premenopause (endometriosis, PID, mioma, haid, kehamilan, peradangan peritoneum/pleura/sirosis); pada wanita muda disarankan evaluasi marker sel germinal seperti AFP, beta-hCG, dan LDH bila massa padat mencurigakan.',
  },
  // 23
  {
    topic: 'Tumor Sel Germinal Ovarium Ganas (Disgerminoma & Yolk Sac Tumor)',
    v: 'Remaja perempuan 18 tahun datang dengan keluhan perut kanan bawah membesar cepat dan terasa massa padat 10 cm di adneksa kanan pada USG. Pemeriksaan penanda tumor menunjukkan kadar AFP (Alpha-Fetoprotein) sangat tinggi (3.200 ng/mL) sedangkan beta-hCG dan CA-125 normal, dan patologi menunjukkan struktur glomeruloid khas "Schiller-Duval bodies". Jenis tumor sel germinal ovarium ganas dan prinsip operasinya pada pasien usia muda ini adalah?',
    o: [
      'Kistadenokarsinoma musinosum; harus langsung histerektomi total dan ooforektomi bilateral',
      'Yolk Sac Tumor (Endodermal Sinus Tumor); pada tumor sel germinal wanita muda cukup dilakukan salpingo-ooforektomi UNILATERAL untuk mempertahankan uterus dan ovarium kontralateral (fertilitas) + kemoterapi BEP (Bleomisin, Etoposid, Cisplatin)!',
      'Disgerminoma (khas LDH tinggi, radiosensitif, tak ada Schiller-Duval body)',
      'Kista folikel jinak; observasi saja',
      'Tumor Krukenberg dari lambung',
    ],
    c: 1,
    e: 'Tumor sel germinal ovarium ganas khas menyerang remaja/dewasa muda dengan marker masing-masing (AFP → Yolk Sac Tumor dengan Schiller-Duval bodies; LDH/ALP → Disgerminoma; beta-hCG → Koriokarsinoma ovarium non-gestasional) dan umumnya unilateral sehingga terapi standar tetap mempertahankan fertilitas + kemoterapi BEP.',
  },
  // 24
  {
    topic: 'Tumor Sel Granulosa Ovarium (Penghasil Estrogen + Call-Exner Bodies)',
    v: 'Perempuan 55 tahun pascamenopause mengeluh payudaranya terasa kencang kembali dan keluar perdarahan pervaginam ulang akibat hiperplasia endometrium berat. USG memperlihatkan massa ovarium kanan padat-kistik ukuran 8 cm dan endometrium menebal 16 mm. Histopatologi tumor ovarium menemukan sel-sel kecil berinti alur biji kopi ("coffee-bean nuclei") tersusun membentuk roset mengelilingi ruang eosinofilik ("Call-Exner bodies") serta peningkatan serum inhibin B. Diagnosis tumor penghasil estrogen ini adalah?',
    o: [
      'Tumor sel Sertoli-Leydig (menghasilkan androgen/virilisasi)',
      'Tumor sel granulosa ovarium (Sex Cord-Stromal Tumor)',
      'Tumor Krukenberg',
      'Kistadenoma serosum jinak',
      'Yolk sac tumor',
    ],
    c: 1,
    e: 'Tumor sel granulosa adalah tumor stroma-korda seks ovarium tersering yang menyekresi estrogen berlebihan (memicu pubertas prekoks pada anak atau hiperplasia/Ca endometrium pada dewasa/menopause) dengan gambaran patognomonik Call-Exner bodies dan penanda inhibin.',
  },
  // 25
  {
    topic: 'Tumor Krukenberg (Metastasis Gaster ke Ovarium Bilateral)',
    v: 'Perempuan 49 tahun dengan riwayat dispepsia kronis, cepat kenyang, dan penurunan berat badan 10 kg datang dengan pembesaran perut akibat asites dan massa padat membesar BILATERAL di kedua ovarium. Biopsi massa ovarium memperlihatkan "signet-ring cells" penghasil musin yang khas berasal dari metastasis tumor primer di?',
    o: [
      'Karsinoma tiroid',
      'Adenokarsinoma lambung/saluran cerna (Tumor Krukenberg)',
      'Kanker serviks tipe skuamosa',
      'Kista Bartholin',
      'Glioblastoma otak',
    ],
    c: 1,
    e: 'Tumor Krukenberg adalah metastasis adenokarsinoma (paling sering dari gaster atau kolon/apendiks/payudara) ke kedua ovarium dengan ciri patologis klasik sel cincin stempel (signet-ring mucin-filled cells).',
  },
  // 26
  {
    topic: 'Kistadenoma Musinosa Ovarium & Pseudomiksoma Peritonei',
    v: 'Perempuan 43 tahun datang dengan perut membesar sangat masif hingga tampak seperti hamil cukup bulan. USG menunjukkan massa kistik multisepta raksasa ukuran 25 cm berasal dari ovarium/pelvis dengan ekogenisitas cairan kental mukoid. Risiko serius bila dinding tumor musinosa (atau neoplasma musinosa apendiks yang menyertai) pecah saat operasi atau spontan dan mengotori rongga perut adalah?',
    o: [
      'Osteoporosis cepat',
      'Pseudomyxoma peritonei (akumulasi berulang cairan lendir gelatinosa di seluruh rongga peritoneum)',
      'Sindrom Asherman',
      'Galaktorea persisten',
      'Sindrom Sheehan',
    ],
    c: 1,
    e: 'Kistadenoma/kistadenokarsinoma musinosa dapat mencapai ukuran raksasa multilokuler berisi musin; ruptur atau tumpahnya musin ke rongga peritoneum berisiko menimbulkan pseudomyxoma peritonei (sering juga berasal dari primer apendiks).',
  },
  // 27
  {
    topic: 'Karsinoma Vulva (Pruritus Kronis + Massa Ulseratif pada Lansia)',
    v: 'Perempuan 71 tahun mengeluh gatal menahun di bibir kemaluan yang selama 2 tahun terakhir hanya diberi salep sembarangan, lalu sejak 4 bulan muncul benjolan keras seperti bunga kol yang kemudian pecah menjadi borok ulseratif berbau di labium mayus kanan berdiameter 3 cm disertai pembesaran KGB inguinal kanan keras terfiksasi. Faktor risiko/jalur patogenesis dan langkah diagnostik wajib pertamanya adalah?',
    o: [
      'Langsung oleskan klotrimazol 3 bulan lagi',
      'Biopsi insisi tepi lesi vulva untuk menyingkirkan karsinoma sel skuamosa vulva (yang memiliki dua jalur: terkait lichen sclerosus/dVIN pada lansia atau terkait HPV 16/uVIN pada wanita lebih muda)',
      'Krioterapi langsung tanpa biopsi',
      'Cukup antibiotik doksisiklin 7 hari',
      'Histerektomi saja tanpa mengangkat lesi vulva',
    ],
    c: 1,
    e: 'Setiap lesi ulseratif kronis, nodul keras, atau plak menebal persisten pada vulva (khususnya wanita lanjut usia dengan riwayat lichen sclerosus) wajib dibiopsi guna menegakkan atau menyingkirkan karsinoma sel skuamosa vulva.',
  },
  // 28
  {
    topic: 'Penyakit Paget Ekstramammaria Vulva',
    v: 'Perempuan 66 tahun datang dengan bercak kemerahan berbatas tegas agak meninggi bersisik seperti eksim kronis yang sangat gatal dan perih di labia mayora dan perineum selama 1 tahun, sama sekali tidak membaik dengan kortikosteroid topikal maupun antijamur. Biopsi kulit vulva menunjukkan sel-sel besar pucat bervakuola intraepidermal positif musin ("Paget cells"). Diagnosis dan kewaspadaan penting terkait penyakit ini adalah?',
    o: [
      'Kandidiasis vulva biasa; ganti salep mikonazol',
      'Extramammary Paget Disease vulva (adenokarsinoma intraepitel); wajib dilakukan skrining adenokarsinoma invasif yang mendasari atau keganasan organ sekitar (rektum, kandung kemih, uretra, payudara, serviks) sebelum eksisi luas',
      'Herpes zoster genital; asiklovir 5 hari',
      'Psoriasis inversus; foto rontgen lutut',
      'Ulkus mole; azitromisin 1 g',
    ],
    c: 1,
    e: 'Penyakit Paget vulva menyerupai eksim kronis yang kebal terhadap steroid/antijamur; biopsi menunjukkan sel Paget pucat kaya musin dan mengharuskan evaluasi keganasan adenokarsinoma tersembunyi di adneksa kulit atau saluran cerna/kemih.',
  },
  // 29
  {
    topic: 'Kista Gartner (Kista Duktus Mesonefrikus) vs Kista Bartholin',
    v: 'Pada pemeriksaan ginekologi rutin perempuan 30 tahun tanpa keluhan, ditemukan sebuah kista lunak tak nyeri ukuran 2,5 cm menonjol di dinding ANTEROLATERAL bagian atas vagina (arah jam 11 atau jam 1–2), tidak mengganggu di dekat introitus posterior seperti kista Bartholin. Sisa embriologis asal kista dinding anterolateral vagina ini adalah?',
    o: [
      'Kelenjar Bartholin (vestibularis mayor)',
      'Sisa duktus mesonefrikus (duktus Wolffii / kista Gartner)',
      'Kelenjar Skene periuretra',
      'Sisa duktus omfalomesenterikus',
      'Divertikulum rektum',
    ],
    c: 1,
    e: 'Kista Gartner berasal dari sisa duktus mesonefrikus (Wolffii) dan secara klasik terletak di dinding ANTEROLATERAL vagina atas, sedangkan kista Bartholin berada di introitus posterolateral (arah jam 4–5 atau 7–8).',
  },
  // 30
  {
    topic: 'Mioma Uteri & Pengaruhnya Terhadap Kehamilan / Infertilitas',
    v: 'Perempuan 32 tahun P0A0 belum hamil selama 2 tahun dengan keluhan menoragia ringan memiliki tiga jenis mioma di rahim: (1) mioma subserosa bertangkai diameter 3 cm di fundus luar, (2) mioma intramural 2 cm yang tidak menekan rongga rahim, dan (3) mioma submukosa diameter 3,5 cm yang menonjol mendistorsi 60% rongga endometrium. Manakah di antara ketiganya yang PALING terbukti menurunkan peluang implantasi embrio sehingga pengangkatannya meningkatkan angka kehamilan?',
    o: [
      'Mioma subserosa 3 cm di permukaan luar',
      'Mioma submukosa 3,5 cm yang mendistorsi kavum endometrium',
      'Kedua-duanya tidak berpengaruh sama sekali, justru harus diangkat yang subserosa saja',
      'Hanya mioma intramural kecil 1 cm di luar kavum',
      'Harus dilakukan histerektomi agar bisa hamil',
    ],
    c: 1,
    e: 'Mioma submukosa (dan mioma intramural besar yang mendistorsi kavum uteri) paling bermakna mengganggu implantasi serta meningkatkan risiko keguguran berulang; miomektomi histeroskopik pada mioma submukosa terbukti memperbaiki kesuburan, sedangkan mioma subserosa kecil tidak mempengaruhi fertilitas.',
  },
  // 31
  {
    topic: 'Evaluasi Risiko Keganasan Massa Adneksa: Risk of Malignancy Index (RMI)',
    v: 'Dalam skrining praoperasi pasien dengan kista/massa adneksa di fasilitas layanan kesehatan, komponen skor Risk of Malignancy Index (RMI = U × M × CA-125) yang menggabungkan tiga parameter utama untuk memprediksi risiko keganasan ovarium adalah?',
    o: [
      'Umur suami × Menarche × Kadar Hb',
      'Gambaran USG (U: multilokuler, padat, bilateral, asites, metastasis) × Status Menopause (M: pre vs pascamenopause) × Kadar serum CA-125',
      'Tekanan darah × Indeks Massa Tubuh × Kadar kolesterol',
      'Tinggi fundus uteri × Denyut jantung janin × Prolaktin',
      'Hasil Pap smear × Leukosit darah × LED',
    ],
    c: 1,
    e: 'RMI I–IV menggabungkan skor morfologi USG (U), status menopause (M), dan nilai absolut CA-125 serum (bila RMI >= 200 atau IOTA ADNEX curiga ganas → rujuk ke spesialis ginekologi onkologi).',
  },
  // 32
  {
    topic: 'Karsinoma Vagina Primer (Khas Dinding Atas & Riwayat DES/HPV)',
    v: 'Perempuan 64 tahun datang dengan perdarahan pascamenopause berulang. Pada pemeriksaan inspekulo, porsio serviks dan hasil biopsi serviks maupun endometrium sepenuhnya NORMAL, tetapi di dinding posterior sepertiga atas vagina tampak lesi ulseratif keras berdiameter 2 cm. Setelah memastikan bukan penyebaran langsung dari serviks atau vulva, diagnosis massa primer ini (paling sering tipe sel skuamosa terkait HPV atau adenokarsinoma sel jernih bila riwayat paparan DES in utero) adalah?',
    o: [
      'Kista Gartner jinak',
      'Karsinoma vagina primer',
      'Vaginitis atrofik ringan',
      'Prolaps rektokel',
      'Kondiloma akuminata ringan',
    ],
    c: 1,
    e: 'Kanker vagina primer sangat jarang (~1–2% keganasan ginekologi); diagnosisnya baru ditegakkan setelah menyingkirkan penyebaran dari serviks, vulva, atau organ tetangga (karsinoma sel skuamosa tersering di sepertiga atas posterior vagina).',
  },
  // 33
  {
    topic: 'Keganasan Ovarium Hereditas: Mutasi BRCA1/BRCA2 dan Profilaksis',
    v: 'Perempuan 42 tahun yang sudah memiliki 3 anak datang berkonsultasi setelah hasil uji genetik menunjukkan mutasi patogenik BRCA1 (kakak dan ibunya menderita kanker payudara usia muda dan kanker ovarium). Karena skrining USG dan CA-125 saja belum terbukti menurunkan mortalitas kanker ovarium secara optimal, tindakan bedah pencegahan paling efektif yang direkomendasikan bagi pembawa mutasi BRCA1 sekitar usia 35–40 tahun setelah selesai bereproduksi adalah?',
    o: [
      'Vaksinasi HPV saja sudah mencegah kanker ovarium akibat BRCA1',
      'Risk-Reducing Bilateral Salpingo-Oophorectomy (RRBSO — pengangkatan kedua tuba fallopii dan ovarium secara profilaksis, karena banyak karsinoma serosa derajat tinggi berasal dari fimbria tuba)',
      'Krioterapi serviks setiap tahun',
      'Biopsi endometrium tiap 3 bulan',
      'Terapi estrogen tunggal dosis tinggi tanpa evaluasi',
    ],
    c: 1,
    e: 'Mutasi BRCA1/2 meningkatkan risiko seumur hidup kanker ovarium/tuba (hingga 40% pada BRCA1) dan kanker payudara; RRBSO setelah selesai rencana anak menurunkan risiko kanker ovarium/tuba hingga > 80–90% serta mortalitas keseluruhan.',
  },
  // 34
  {
    topic: 'Polip Endoserviks vs Prolaps Mioma/Kanker Serviks',
    v: 'Perempuan 36 tahun mengeluh keluar bercak darah ringan setiap habis senggama tanpa nyeri dan tanpa keputihan berbau busuk. Pemeriksaan inspekulo: tampak sebuah tonjolan kecil bertangkai lembut berwarna merah mengilap berukuran 1,2 cm keluar dari ostium serviks eksternum, jaringan serviks sekitarnya licin normal. Penanganan poliklinis yang tepat adalah?',
    o: [
      'Histerektomi total segera',
      'Ekstirpasi / polipektomi (dipuntir lembut memakai klem cincin/forsep polip atau eksisi tangkai) dan WAJIB kirim seluruh jaringan ke patologi anatomi untuk menyingkirkan keganasan tersembunyi',
      'Kemoterapi segera',
      'Pemberian antibiotik selama 3 minggu tanpa mengambil polip',
      'Krioterapi langsung di atas polip tanpa biopsi',
    ],
    c: 1,
    e: 'Polip endoserviks adalah proliferasi fokal jinak epitel endoserviks penyebab umum perdarahan pascasenggama/intermenstrual; ditangani polipektomi sederhana dan pemeriksaan histopatologi rutin untuk menyingkirkan neoplasia.',
  },
  // 35
  {
    topic: 'Efek Pelindung Pil Kontrasepsi Kombinasi Terhadap Kanker Ovarium & Endometrium',
    v: 'Perempuan 30 tahun bertanya mengenai efek jangka panjang penggunaan pil kontrasepsi oral kombinasi (COC) selama 5 tahun terhadap risiko kanker organ reproduksi wanita. Berdasarkan bukti epidemiologis besar, penggunaan pil KB kombinasi jangka panjang terbukti SECARA SIGNIFIKAN MENURUNKAN risiko terjadinya?',
    o: [
      'Kanker serviks dan kanker payudara (tidak menurun, justru sedikit meningkat selama pemakaian aktif)',
      'Karsinoma ovarium epitelial (menurun hingga ~40–50% karena supresi ovulasi berulang) DAN Karsinoma endometrium (menurun hingga ~50% karena efek progestin yang mengimbangi proliferasi endometrium)',
      'Tumor otak dan melanoma saja',
      'Kanker hati primer',
      'Kanker paru',
    ],
    c: 1,
    e: 'Penggunaan COC minimal 5 tahun memberi proteksi jangka panjang yang kuat terhadap kanker ovarium (mengurangi trauma epitel permukaan akibat ovulasi berulang) dan kanker endometrium (efek anti-proliferatif progestin).',
  },
  // 36
  {
    topic: 'Vaksinasi HPV Terkait Pemeriksaan Skrining Kanker Serviks Pascavaksin',
    v: 'Seorang perempuan 28 tahun telah mendapatkan 3 dosis lengkap vaksin HPV kuadrivalen saat kuliah 5 tahun lalu. Saat ini ia menikah dan bertanya apakah ia masih perlu melakukan tes Pap smear / HPV DNA / IVA seumur hidupnya. Jawaban edukasi yang paling akurat adalah?',
    o: [
      'Tidak perlu lagi skrining seumur hidup karena vaksinasi memberikan kekebalan 100% terhadap seluruh jenis kanker serviks',
      'TETAP WAJIB melakukan skrining kanker serviks berkala sesuai jadwal usia karena vaksin kuadrivalen (HPV 16/18) hanya mencegah ~70% kanker serviks sedangkan ~30% sisanya disebabkan tipe HPV onkogenik lain (atau lesi sudah ada sebelum vaksin)',
      'Harus menjalani histerektomi preventif di usia 35 tahun',
      'Cukup tes darah rutin setahun sekali',
      'Vaksinasi menyebabkan hasil Pap smear selalu negatif palsu',
    ],
    c: 1,
    e: 'Vaksin HPV bersifat pencegahan primer yang tidak mengobati infeksi yang sudah terjadi sebelumnya dan belum mencakup 100% seluruh subtipe HPV onkogenik, sehingga skrining serviks tetap wajib dijalankan.',
  },
  // 37
  {
    topic: 'Kista Nabothi Serviks (Temuan Jinak Insidental)',
    v: 'Pada pemeriksaan inspekulo perempuan 33 tahun tanpa keluhan untuk skrining rutin, tampak beberapa benjolan kecil bulat licin berdiameter 4–6 mm berwarna putih kekuningan jernih menonjol di permukaan ektoserviks, keras kenyal, tidak rapuh, dan tidak mudah berdarah saat disentuh lidi kapas. Hasil IVA negatif. Apakah temuan ini dan penanganannya?',
    o: [
      'Kanker serviks stadium IB1; histerektomi radikal',
      'Kista Nabothi (retensi kelenjar penghasil mukus endoserviks yang tertutup oleh epitel skuamosa metaplastik normal); merupakan temuan JINAK fisiologis yang tidak memerlukan terapi maupun biopsi bila khas',
      'Kondiloma lata sifilis; benzatin penisilin G',
      'Herpes serviks; asiklovir IV',
      'Polip ganas; kemoterapi',
    ],
    c: 1,
    e: 'Kista Nabothi adalah kista retensi mukus jinak pada zona transformasi serviks akibat metaplasia skuamosa menutupi muara kelenjar endoserviks; tidak berbahaya dan tidak butuh pengobatan kecuali sangat besar mengganggu pemeriksaan.',
  },
  // 38
  {
    topic: 'Fibroadenoma Mammae (FAM) vs Tumor Phyllodes vs Kanker Payudara pada Usia Muda',
    v: 'Dalam pemeriksaan ginekologi terpadu, perempuan 21 tahun mengeluh teraba satu benjolan di payudara kanan ukuran 2 cm, berbentuk bulat lonjong, sangat kenyal seperti karet, berbatas tegas, permukaan licin, SANGAT MUDAH DIGERAKKAN ("breast mouse"), tidak nyeri tekan, tanpa retraksi puting maupun kulit jeruk dan tidak ada pembesaran KGB ketiak. Kemungkinan diagnosis paling tepat adalah?',
    o: [
      'Karsinoma mammae stadium lanjut',
      'Fibroadenoma mammae (FAM)',
      'Mastitis supurativa',
      'Penyakit Paget puting',
      'Liposarkoma',
    ],
    c: 1,
    e: 'FAM adalah tumor jinak payudara tersering pada wanita muda (< 30 tahun) yang khas soliter, kenyal berbatas tegas, sangat mobile ("breast mouse"); bila tumbuh sangat cepat berukuran raksasa (> 5–10 cm) di usia 40-an perlu dicurigai tumor phyllodes.',
  },
  // 39
  {
    topic: 'Agonis GnRH Praoperasi Mioma Uteri Besar',
    v: 'Perempuan 35 tahun direncanakan miomektomi untuk mioma uteri besar berukuran setara kehamilan 18 minggu disertai anemia berat (Hb 7,2 g/dL). Untuk mengecilkan ukuran mioma sementara, mengurangi perdarahan intraoperasi, dan memberi waktu menaikkan Hb sebelum operasi dalam 2–3 bulan ke depan, obat suntik yang sering diberikan jangka pendek (< 6 bulan karena risiko pengeroposan tulang) adalah?',
    o: [
      'Estrogen terkonjugasi dosis tinggi',
      'Agonis GnRH (misalnya Leuprorelin asetat / Goserelin) sehingga menekan FSH/LH dan memicu keadaan hipoestrogen sementara (pseudomenopause) + suplementasi besi',
      'Oksitosin setiap pagi',
      'Klomifen sitrat 3 bulan berturut-turut',
      'Metilergometrin tiap minggu',
    ],
    c: 1,
    e: 'Pemberian agonis GnRH kontinyu selama 2–3 bulan sebelum operasi menyebabkan down-regulation reseptor GnRH hipofisis, menurunkan estradiol, memicu amenorea sementara untuk koreksi Hb, dan mengecilkan volume mioma ~30–50%.',
  },
  // 40
  {
    topic: 'Evaluasi Kista Ovarium Pada Kehamilan',
    v: 'Ibu hamil G1P0A0 usia kehamilan 10 minggu menjalani USG ANC pertama dan ditemukan kista ovarium kanan unilokuler anekoik berdinding tipis ukuran 5 cm tanpa nyeri. Bagaimana tata laksana yang benar untuk kista asimtomatik pada awal kehamilan ini?',
    o: [
      'Lakukan laparotomi pengangkatan kista segera di minggu ke-10 meskipun tidak ada gejala',
      'Observasi dan evaluasi ulang dengan USG di trimester II (usia 14–16 minggu) — mayoritas adalah kista korpus luteum gravidarum (yang menyuplai progesteron mempertahankan kehamilan hingga plasenta mengambil alih di minggu 10–12!) dan akan mengecil spontan; jika menetap > 6–8 cm atau dicurigai ganas/torsio baru dioperasi paling aman pada awal trimester II',
      'Terminasi kehamilan karena pasti kanker',
      'Lakukan kemoterapi segera',
      'Berikan pil KB kombinasi agar kista mengecil',
    ],
    c: 1,
    e: 'Jangan mengangkat kista korpus luteum sebelum usia 10–12 minggu kecuali darurat torsio/ruptur karena korpus luteum masih menjadi sumber utama progesteron penopang kehamilan awal; bila persisten > 6 cm atau kompleks, waktu operasi elektif paling aman adalah trimester II awal (14–20 minggu).',
  },
  // 41
  {
    topic: 'Kanker Serviks Pada Kehamilan (Penemuan CIN III vs Invasif)',
    v: 'Ibu hamil usia kehamilan 16 minggu datang dengan hasil Pap smear HSIL dan hasil kolposkopi-biopsi serviks memastikan CIN 3 (HSIL — lesi prakanker non-invasif), TIDAK ada bukti invasi stroma. Tindakan terbaik untuk ibu dan janin saat ini adalah?',
    o: [
      'Krioterapi atau konisasi serviks luas segera minggu ini juga',
      'KONSERVATIF: pemantauan kolposkopi setiap trimester selama kehamilan untuk memastikan tidak berprogresi menjadi invasif, izinkan persalinan pervaginam bila tidak ada indikasi obstetri lain, lalu evaluasi ulang dan lakukan terapi definitif (LEEP/konisasi) 6–12 minggu pascapersalinan!',
      'Histerektomi gravidarum darurat',
      'Kemoradiasi pelvis segera',
      'Aborsi medis',
    ],
    c: 1,
    e: 'Lesi prakanker serviks (CIN 2/3) selama kehamilan sangat jarang berkembang cepat menjadi invasif selama 9 bulan dan konisasi saat hamil berisiko perdarahan hebat serta persalinan prematur; penanganannya ditunda hingga 6–8 minggu nifas dengan observasi kolposkopi berkala.',
  },
  // 42
  {
    topic: 'Embolisasi Arteri Uterina (UAE) untuk Mioma Uteri Simtomatik',
    v: 'Perempuan 41 tahun P2A0 dengan mioma intramural multipel bergejala menoragia dan nyeri panggul ingin menghindari sayatan bedah besar maupun histerektomi, sehingga memilih prosedur radiologi intervensi Embolisasi Arteri Uterina (UAE) guna menyumbat pasokan darah ke mioma. Kontraindikasi absolut maupun peringatan penting sebelum tindakan UAE adalah?',
    o: [
      'Mioma intramural simtomatik',
      'Kehamilan saat ini, infeksi panggul aktif, atau kecurigaan keganasan uterus/adneksa (serta kurang disarankan sebagai pilihan utama pada wanita yang masih sangat menginginkan kehamilan di masa depan dibanding miomektomi)',
      'Anemia ringan Hb 10 g/dL',
      'Usia di atas 35 tahun',
      'Siklus haid teratur',
    ],
    c: 1,
    e: 'UAE efektif mengecilkan mioma dan mengurangi perdarahan tanpa operasi terbuka, tetapi dikontraindikasikan pada kehamilan, infeksi pelvik aktif, dan suspek keganasan; pasien yang masih ingin hamil umumnya lebih dianjurkan miomektomi.',
  },
  // 43
  {
    topic: 'Kista Endometrioma Ovarium & Risiko Transformasi Ganas Jarang',
    v: 'Perempuan 49 tahun dengan riwayat endometrioma lama yang mendadak menunjukkan pertumbuhan cepat disertai nodul mural padat berpembuluh darah vaskular pada USG di dalam dinding kista. Selain kistektomi/penanganan onkologis lengkap, dua subtipe histopatologi kanker ovarium epitelial yang paling erat berhubungan muncul dari dasar endometriosis kronis adalah?',
    o: [
      'Disgerminoma dan tumor Krukenberg',
      'Clear Cell Carcinoma dan Endometrioid Adenocarcinoma ovarium',
      'Koriokarsinoma dan mola hidatidosa',
      'Kista dermoid matur dan fibroma',
      'Karsinoma sel basal',
    ],
    c: 1,
    e: 'Meskipun jarang (< 1%), endometriosis ovarium merupakan lesi prekursor yang secara spesifik berhubungan erat dengan dua subtipe kanker ovarium yaitu Clear Cell Carcinoma dan Endometrioid Carcinoma.',
  },
  // 44
  {
    topic: 'Brenner Tumor & Struma Ovarii (Tumor Ovarium Unik)',
    v: 'Seorang perempuan menjalani kistektomi untuk massa ovarium jinak berukuran 6 cm. Secara mengejutkan sebelum operasi pasien memiliki gejala hipertiroidisme (berdebar, TSH tersupresi, fT4 tinggi) dengan kelenjar tiroid leher sepenuhnya normal, dan gejala tirotoksikosisnya sembuh total sesaat setelah kista ovarium diangkat. Histopatologi massa menunjukkan jaringan folikel tiroid matur dominan (> 50%) di dalam teratoma ovarium. Diagnosis tumor langka ini adalah?',
    o: [
      'Tumor sel Sertoli-Leydig',
      'Struma ovarii',
      'Sindrom Meigs',
      'Tumor sel granulosa',
      'Kistadenoma serosum',
    ],
    c: 1,
    e: 'Struma ovarii adalah teratoma monodermal yang tersusun dominan oleh jaringan tiroid ektopik (dapat memicu tirotoksikosis hingga 5–8% kasus), sedangkan tumor Brenner khas menunjukkan sarang epitel transisional dengan inti "coffee-bean" di stroma fibrosa padat.',
  },
  // 45
  {
    topic: 'Jadwal & Usia Skrining Kanker Serviks (Pap Smear vs Ko-Testing HPV)',
    v: 'Menurut panduan ginekologi standar (ACOG / USPSTF) pada wanita risiko rata-rata yang sehat dan imunokompeten, mulai usia berapakah skrining Pap smear dianjurkan dan kapan ko-testing (Pap smear + HPV DNA bersama-sama tiap 5 tahun) mulai direkomendasikan?',
    o: [
      'Mulai usia 12 tahun setiap 6 bulan sekali',
      'Mulai usia 21 tahun dengan sitologi (Pap smear) setiap 3 tahun (usia 21–29 tahun); pada usia 30–65 tahun dianjurkan ko-testing (Pap smear + tes HPV DNA tiap 5 tahun) atau tes HPV primer tiap 5 tahun atau Pap smear tunggal tiap 3 tahun',
      'Baru dimulai setelah usia 65 tahun',
      'Setiap 1 bulan sekali mulai usia 18 tahun',
      'Hanya dilakukan bila sudah menopause',
    ],
    c: 1,
    e: 'Di bawah usia 21 tahun tidak dilakukan Pap smear karena tingginya regresi spontan infeksi HPV; usia 21–29 tahun memakai sitologi tiap 3 tahun, dan usia 30–65 tahun memakai ko-testing/HPV DNA tiap 5 tahun atau sitologi tiap 3 tahun (program Indonesia memakai IVA/HPV DNA pada wanita usia 30–50 tahun yang pernah aktif seksual).',
  },
  // 46
  {
    topic: 'Uji Schiller (Larutan Lugol Iodin) dalam Kolposkopi Serviks',
    v: 'Pada pemeriksaan kolposkopi atau skrining serviks alternatif menggunakan larutan lugol iodin (Uji Schiller / VILI), bagaimana penampilan sel epitel skuamosa normal yang sehat vs area epitel displastik / kanker awal?',
    o: [
      'Sel normal berwarna kuning pucat, sel ganas berwarna cokelat tua',
      'Sel skuamosa matang normal kaya glikogen mengikat iodin sehingga berwarna COKELAT TUA MAHONI (Schiller negatif), sedangkan area displastik/CIN miskin glikogen TIDAK menyerap iodin sehingga tetap pucat/kuning mustar ("iodine-negative / Schiller positif" dan dicurigai untuk dibiopsi)',
      'Sel normal langsung larut dan berdarah',
      'Keduanya berubah warna menjadi biru terang',
      'Hanya mukus serviks yang berwarna merah',
    ],
    c: 1,
    e: 'Epitel skuamosa matur serviks menyimpan glikogen melimpah sehingga terwarnai cokelat gelap mahoni oleh Lugol iodin; epitel displastik (CIN), metaplasia imatur, atau keganasan kekurangan glikogen sehingga tampak area kuning pucat tidak beriodin (VILI/Schiller positif).',
  },
  // 47
  {
    topic: 'Leiomiomatosis Intravenosa / Mioma Parasitika vs Adenomiosis Fokal (Adenomioma)',
    v: 'Pada pencitraan MRI panggul dan patologi pascaoperasi seorang wanita dengan nyeri haid hebat, ditemukan sebuah lesi nodular di miometrium yang secara makroskopis agak mirip mioma tetapi TIDAK memiliki pseudokapsul yang jelas memisahkannya dari otot polos normal di sekitarnya dan bercampur kelenjar endometrium. Istilah yang tepat untuk lesi fokal tersebut adalah?',
    o: [
      'Polip endometrium bertangkai',
      'Adenomioma (bentuk fokal terlokalisir dari adenomiosis, tidak bisa dikupas bersih semudah leiomioma biasa karena batasnya menyatu dengan miometrium sekitar)',
      'Kista Gartner',
      'Teratoma kistik matur',
      'Fibroma ovarii',
    ],
    c: 1,
    e: 'Mioma uteri memiliki pseudokapsul sehingga relatif mudah dikupas (enukleasi) saat miomektomi, sedangkan adenomioma merupakan adenomiosis fokal tanpa kapsul tegas sehingga pengangkatannya lebih sulit dan batasnya kabur.',
  },
  // 48
  {
    topic: 'Komplikasi Pascahisterektomi atau Limfadenektomi Pelvis: Limfokel & Cedera Ureter',
    v: 'Sepuluh hari setelah menjalani histerektomi radikal dan limfadenektomi pelvis untuk kanker serviks stadium IB1, pasien datang dengan nyeri pinggang kiri, demam ringan, bengkak tungkai kiri, serta keluar cairan jernih sangat banyak secara konstan dari vagina yang kadar kreatinin cairannya sangat tinggi (jauh melebihi kreatinin serum). Komplikasi iatrogenik pascaoperasi yang paling mungkin terjadi adalah?',
    o: [
      'Infeksi jamur vagina ringan',
      'Fistula ureterovagina (cedera/iskemia ureter distal yang paling sering terancam pada ligasi arteri uterina — "water under the bridge" — atau saat diseksi parametrium/ligamentum infundibulopelvikum)',
      'Kambuhnya mioma dalam 10 hari',
      'Sindrom Meigs',
      'Kehamilan ektopik baru',
    ],
    c: 1,
    e: 'Ureter berjalan tepat di bawah arteri uterina ("water under the bridge"); cedera termal/iskemik atau ligasi tak sengaja pada histerektomi sering bermanifestasi 7–14 hari pascaoperasi sebagai urinoma atau fistula ureterovagina (cairan vagina dengan kadar kreatinin sangat tinggi).',
  },
  // 49
  {
    topic: 'Pengangkatan Massa Adneksa dengan Risiko Malignansi Rendah: Laparoskopi vs Spillage',
    v: 'Perempuan 32 tahun direncanakan kistektomi laparoskopi untuk kista dermoid ovarium ukuran 7 cm. Saat prosedur mengeluarkan isi kista dan dinding kista yang mengandung cairan sebasea kental dan rambut melalui lubang trokar kecil abdomen, langkah proteksi krusial untuk mencegah iritasi kimiawi peritoneum ("chemical peritonitis") sekaligus risiko implantasi bila ternyata terdapat fokus ganas tersembunyi adalah?',
    o: [
      'Biarkan cairan sebasea tumpah bebas di rongga perut tanpa dibilas',
      'Masukkan massa/kista utuh ke dalam kantong spesimen kedap air (endobag / retrieval bag) sebelum dekompresi dan ekstraksi, serta bilas rongga pelvis secara menyeluruh dengan salin hangat bila terjadi ruptur intraoperasi',
      'Hancurkan kista dengan kauter di tengah usus',
      'Gunakan alkohol 70% untuk mencuci kavum peritoneum',
      'Tutup langsung luka tanpa mengambil dinding kista',
    ],
    c: 1,
    e: 'Cairan sebasea/keratin kista dermoid sangat mengiritasi peritoneum dan dapat memicu peritonitis kimiawi granulomatosa berat; penggunaan endobag dan irigasi salin berulang mencegah komplikasi tersebut.',
  },
  // 50
  {
    topic: 'Vaksin HPV dan Skrining pada Pasien HIV / Imunokompromais',
    v: 'Perempuan 30 tahun yang hidup dengan HIV (CD4 280 sel/µL, rutin minum ARV) datang berkonsultasi mengenai pencegahan dan deteksi dini kanker serviks. Bagaimana jadwal skrining kanker serviks yang dianjurkan bagi perempuan dengan HIV dibandingkan populasi umum?',
    o: [
      'Cukup dilakukan sekali seumur hidup pada usia 40 tahun',
      'Frekuensi skrining JAUH LEBIH KETAT (dimulai dalam 1 tahun setelah aktif seksual atau saat terdiagnosis HIV, diulang setiap tahun hingga 3 kali hasil normal berturut-turut lalu tiap 1–3 tahun seumur hidup, serta vaksinasi HPV lengkap 3 dosis tanpa memandang usia muda)',
      'Tidak boleh di-Pap smear karena berisiko menularkan HIV',
      'Hanya diperiksa jika sudah perdarahan berat pascamenopause',
      'Langsung histerektomi saat didiagnosis HIV',
    ],
    c: 1,
    e: 'Infeksi HIV secara drastis menurunkan klirens HPV risiko tinggi dan mempercepat progresi lesi prakanker CIN menjadi kanker serviks invasif sehingga membutuhkan skrining jauh lebih dini dan lebih sering sepanjang hidup.',
  },
];

export const OBSGYN2_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn2-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
