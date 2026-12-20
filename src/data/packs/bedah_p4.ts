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
    topic: 'Ortopedi',
    v: 'Laki-laki 23 tahun terjatuh dengan tangan menumpu dalam posisi fleksi palmar (punggung tangan menghantam tanah). Pergelangan tangan tampak bengkok ke arah palmar (garden spade deformity) dengan fraktur radius distal angulasi volar. Diagnosisnya?',
    o: [
      'Fraktur Bennett',
      'Fraktur Colles',
      'Fraktur Galeazzi',
      'Fraktur Smith',
      'Fraktur Monteggia',
    ],
    c: 3,
    e: 'Fraktur radius distal dengan angulasi fragmen distal ke arah volar (palmar) menghasilkan deformitas sekop kebun (garden spade) dan disebut Fraktur Smith.',
  },
  // 2
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 10 tahun terjatuh dari pohon. Foto rontgen lengan bawah menunjukkan fraktur sepertiga proksimal tulang ulna disertai dislokasi kaput radii di sendi siku. Kombinasi fraktur-dislokasi ini dikenal sebagai?',
    o: [
      'Fraktur Colles',
      'Fraktur Monteggia',
      'Fraktur Essex-Lopresti',
      'Fraktur Galeazzi',
      'Fraktur Smith',
    ],
    c: 1,
    e: 'Fraktur Monteggia adalah fraktur ulna proksimal dengan dislokasi kaput radii (ingat MUGR: Monteggia = Ulna, Galeazzi = Radius).',
  },
  // 3
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 28 tahun mengalami fraktur sepertiga distal tulang radius kanan disertai dislokasi sendi radioulnar distal (DRUJ). Cedera ini disebut?',
    o: [
      'Fraktur Galeazzi',
      'Fraktur Boxer',
      'Fraktur Scaphoid',
      'Fraktur Barton',
      'Fraktur Monteggia',
    ],
    c: 0,
    e: 'Fraktur Galeazzi merupakan fraktur sepertiga distal radius disertai dislokasi distal radioulnar joint (DRUJ).',
  },
  // 4
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 20 tahun memukul dinding dengan kepalan tangan kanan dan mengeluh nyeri serta bengkak di punggung tangan sisi kelingking. Foto rontgen menunjukkan fraktur leher metakarpal ke-5. Diagnosisnya?',
    o: [
      'Fraktur Smith',
      'Fraktur Rolando',
      'Fraktur Bennett',
      'Boxer fracture',
      'Fraktur Scaphoid',
    ],
    c: 3,
    e: 'Fraktur leher metakarpal V akibat pukulan dengan tangan mengepal dikenal sebagai Boxer fracture.',
  },
  // 5
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 25 tahun jatuh bertumpu pada telapak tangan yang terentang. Nyeri tekan terlokalisir sangat jelas pada cekungan anatomis snuffbox (anatomical snuffbox) pergelangan tangan, namun foto rontgen awal tampak normal. Tulang apakah yang paling sering patah dan komplikasi jangka panjangnya?',
    o: [
      'Tulang hamatum; paralisis radialis',
      'Tulang triquetrum; non-union ringan',
      'Tulang pisiforme; ruptur tendon',
      'Tulang skafoid; nekrosis avaskular',
      'Tulang lunatum; sindrom terowongan karpal',
    ],
    c: 3,
    e: 'Nyeri pada anatomical snuffbox setelah jatuh menumpu tangan mencurigai fraktur skafoid; karena vaskularisasi retrograd dari distal ke proksimal, kutub proksimal berisiko tinggi mengalami nekrosis avaskular.',
  },
  // 6
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 24 tahun pengendara sepeda motor mengalami fraktur terbuka femur kanan sepanjang 14 cm dengan kerusakan otot luas, periosteal stripping berat sehingga tulang tidak dapat ditutup jaringan lunak dan membutuhkan flap bedah plastik, namun arteri femoralis/poplitea masih utuh. Derajat Gustilo-Anderson adalah?',
    o: [
      'Derajat IIIB',
      'Derajat II',
      'Derajat I',
      'Derajat IIIA',
      'Derajat IIIC',
    ],
    c: 0,
    e: 'Gustilo IIIB memiliki luka >10 cm dengan kerusakan jaringan lunak luas dan periosteal stripping sehingga tulang terekspos dan membutuhkan prosedur penutupan flap (sedangkan IIIC disertai cedera arteri yang butuh repair vaskular).',
  },
  // 7
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 29 tahun korban kecelakaan mobil mengalami nyeri hebat di panggul kanan. Tungkai kanan tampak memendek dengan posisi fleksi, adduksi, dan rotasi internal sendi panggul. Jenis dislokasi apakah yang terjadi dan saraf apa yang berisiko tertekan?',
    o: [
      'Dislokasi lutut; nervus tibialis',
      'Dislokasi panggul anterior; nervus femoralis',
      'Dislokasi panggul posterior; nervus iskiadikus',
      'Fraktur asetabulum ringan; tanpa risiko saraf',
      'Fraktur leher femur; nervus obturatorius',
    ],
    c: 2,
    e: 'Dislokasi panggul posterior (90% kasus, sering akibat dashboard injury) menampilkan posisi khas fleksi-adduksi-rotasi internal dan berisiko mencederai nervus iskiadikus.',
  },
  // 8
  {
    topic: 'Ortopedi',
    v: 'Perempuan 72 tahun terpeleset di kamar mandi dan tidak mampu berdiri. Tungkai kiri tampak memendek dan dalam posisi rotasi eksternal serta abduksi. Foto rontgen menunjukkan garis fraktur melewati leher femur intrakapsular. Risiko komplikasi utama pada fraktur leher femur intrakapsular adalah?',
    o: [
      'Sindrom kompartemen lengan',
      'Kalsifikasi ligamen patela',
      'Nekrosis avaskular kaput femur',
      'Osteomielitis hematogen akut',
      'Pertumbuhan tulang berlebih',
    ],
    c: 2,
    e: 'Fraktur kolum femur intrakapsular merusak pembuluh retinakular yang memperdarahi kaput femur sehingga sangat rentan mengalami nekrosis avaskular dan non-union.',
  },
  // 9
  {
    topic: 'Ortopedi',
    v: 'Pemain basket 27 tahun mendarat sambil memutar lutut tiba-tiba, terdengar bunyi "pop", lutut bengkak cepat dalam 2 jam (hemartrosis), dan terasa goyah saat berjalan. Pada pemeriksaan ditemukan anterior drawer test (+) dan Lachman test (+). Struktur apakah yang robek?',
    o: [
      'Ligamen patela',
      'Ligamen krusiatum posterior (PCL)',
      'Ligamen kolateral medial (MCL)',
      'Tendon kuadrisep',
      'Ligamen krusiatum anterior (ACL)',
    ],
    c: 4,
    e: 'Cedera non-kontak saat memutar lutut disertai bunyi "pop", hemartrosis cepat, dan Lachman/Anterior Drawer test positif merupakan tanda ruptur ACL.',
  },
  // 10
  {
    topic: 'Ortopedi',
    v: 'Seorang atlet bulu tangkis 32 tahun tiba-tiba merasakan sensasi seperti ditendang keras di belakang pergelangan kaki kanan saat melakukan smash, terdengar bunyi "snap". Pasien tidak mampu berjinjit, teraba celah di atas tumit, dan saat betis diremas (Thompson test) kaki tidak mengalami plantarfleksi. Diagnosisnya?',
    o: [
      'Ruptur tendon Achilles',
      'Fraktur kalkaneus',
      'Fasciitis plantaris',
      'Tendinitis tibialis posterior',
      'Sprain pergelangan kaki derajat I',
    ],
    c: 0,
    e: 'Thompson test positif (tidak adanya plantarfleksi pasif saat otot betis diremas) dan terabanya celah pada tendon di atas kalkaneus memastikan ruptur tendon Achilles.',
  },
  // 11
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 26 tahun terjatuh saat bermain sepak bola dengan lutut terpuntir dan terkunci (locking) sehingga tidak dapat diluruskan penuh. McMurray test positif disertai nyeri pada garis sendi medial lutut. Struktur yang paling mungkin robek adalah?',
    o: [
      'Tulang patela',
      'Arteri poplitea',
      'Meniskus medialis',
      'Tendon Achilles',
      'Ligamen kolateral lateral',
    ],
    c: 2,
    e: 'Sensasi lutut terkunci (locking), nyeri garis sendi, dan tes McMurray atau Apley grinding positif mengarah pada robekan meniskus.',
  },
  // 12
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 8 tahun mengalami demam tinggi 39,2°C dan sangat kesakitan pada tulang paha kanan distal sehingga menolak menggerakkan tungkai sejak 4 hari lalu, 1 minggu setelah sebelumnya mengalami bisul bernanah di kulit. Foto rontgen awal tampak normal (atau hanya pembengkakan jaringan lunak), leukosit 18.000/µL, LED meningkat. Diagnosis yang paling mungkin?',
    o: [
      'Fraktur greenstick',
      'Osteomielitis hematogen akut',
      'Transient synovitis ringan',
      'Rakitis',
      'Osteosarkoma',
    ],
    c: 1,
    e: 'Nyeri tulang terlokalisir + demam tinggi + riwayat infeksi kulit pada anak dengan leukositosis/LED tinggi khas osteomielitis hematogen akut (paling sering S. aureus pada metafisis tulang panjang); foto polos baru tampak setelah 10–14 hari.',
  },
  // 13
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 35 tahun dengan riwayat patah tulang tibia terbuka 1 tahun lalu datang dengan lubang sinus di kulit tungkai bawah yang terus mengeluarkan nanah dan serpihan tulang kecil. Foto rontgen menunjukkan fragmen tulang mati di tengah dikelilingi selubung tulang baru di luarnya. Istilah untuk tulang mati dan tulang baru tersebut adalah?',
    o: [
      'Brodie abscess dan garis Looser',
      'Kallus lunak dan kallus keras',
      'Osteofit dan sindesmofit',
      'Codman triangle dan sunburst',
      'Sekuestrum dan involukrum',
    ],
    c: 4,
    e: 'Pada osteomielitis kronis, fragmen tulang nekrotik yang terpisah disebut sekuestrum, sedangkan reaksi pembentukan tulang baru di sekelilingnya disebut involukrum.',
  },
  // 14
  {
    topic: 'Ortopedi',
    v: 'Remaja laki-laki 16 tahun mengeluh nyeri lutut kanan yang makin berat terutama malam hari selama 3 bulan, disertai benjolan keras di femur distal. Foto rontgen menunjukkan reaksi periosteal berbentuk segitiga (Codman triangle) dan spikula tegak lurus korteks (sunburst appearance). Diagnosisnya?',
    o: [
      'Osteoid osteoma',
      'Osteosarkoma',
      'Giant cell tumor',
      'Kondrosarkoma',
      'Sarkoma Ewing',
    ],
    c: 1,
    e: 'Tumor tulang ganas primer tersering pada metafisis sekitar lutut remaja dengan gambaran Codman triangle dan sunburst appearance adalah Osteosarkoma.',
  },
  // 15
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 12 tahun datang dengan nyeri paha tengah, massa hangat yang membesar cepat, dan demam 38,5°C serta leukositosis (sering menyerupai osteomielitis). Foto rontgen diafisis femur menunjukkan lesi litik permeatif dengan reaksi periosteal berlapis seperti kulit bawang (onion skin appearance). Diagnosisnya?',
    o: [
      'Osteomielitis tuberkulosa',
      'Kista tulang simpel',
      'Osteokondroma',
      'Sarkoma Ewing',
      'Osteosarkoma',
    ],
    c: 3,
    e: 'Sarkoma Ewing paling sering muncul di diafisis tulang panjang/pelvis anak dan remaja dengan reaksi periosteal berlapis "onion skin" dan gejala sistemik menyerupai infeksi.',
  },
  // 16
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 30 tahun mengeluh benjolan keras tidak nyeri yang tumbuh lambat di dekat lutut sejak remaja. Foto rontgen menunjukkan penonjolan tulang bertangkai keluar menjauhi sendi dengan korteks dan medula yang bersambung langsung dengan tulang induk, dilapisi tudung tulang rawan. Diagnosisnya?',
    o: [
      'Osteosarkoma',
      'Enkondroma',
      'Giant cell tumor',
      'Mieloma multipel',
      'Osteokondroma',
    ],
    c: 4,
    e: 'Osteokondroma adalah tumor tulang jinak tersering berupa penonjolan tulang bertangkai/sesil menjauhi fisis dengan kontinuitas korteks dan kavum medula.',
  },
  // 17
  {
    topic: 'Ortopedi',
    v: 'Perempuan 28 tahun mengeluh nyeri di sekitar lutut sejak 6 bulan. Foto rontgen epifisis femur distal menunjukkan lesi radiolusen berbatas tegas namun eksentrik meluas hingga tepat di bawah tulang subkondral dengan gambaran bersepta menyerupai gelembung sabun (soap bubble appearance). Diagnosisnya?',
    o: [
      'Sarkoma Ewing',
      'Giant cell tumor',
      'Kista aneurisma',
      'Osteosarkoma',
      'Osteoma',
    ],
    c: 1,
    e: 'Giant cell tumor biasanya mengenai dewasa muda pasca penutupan lempeng epifisis (usia 20–40 tahun) di epifisis sekitar lutut dengan gambaran khas "soap bubble appearance".',
  },
  // 18
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 34 tahun dengan riwayat batuk kronis 4 bulan datang dengan nyeri punggung bawah progresif dan kelemahan kedua tungkai. Pemeriksaan punggung menunjukkan penonjolan tulang belakang yang runcing (gibbus) di torakal bawah dan abses dingin paravertebral. Diagnosisnya?',
    o: [
      'HNP lumbalis',
      'Ankylosing spondylitis',
      'Spondilitis tuberkulosis',
      'Fraktur kompresi osteoporotik',
      'Spondilolistesis',
    ],
    c: 2,
    e: 'Infeksi TB pada korpus vertebra torakal/lumbal (Pott disease) merusak korpus anterior dan diskus sehingga menimbulkan deformitas kifosis tajam (gibbus), cold abscess, serta defisit neurologis.',
  },
  // 19
  {
    topic: 'Ortopedi',
    v: 'Bayi perempuan baru lahir anak pertama sungsang menjalani pemeriksaan panggul rutin. Saat paha difleksikan dan diadduksikan dengan tekanan lembut ke posterior terdengar bunyi "clunk" tanda kaput femur keluar dari asetabulum, lalu saat diabduksikan kembali terdengar "clunk" masuk lagi. Kedua manuver ini adalah?',
    o: [
      'Phalen dan Tinel test',
      'Tes Barlow dan Ortolani',
      'Thomas dan Ober test',
      'McMurray dan Lachman',
      'Galeazzi dan Trendelenburg saja',
    ],
    c: 1,
    e: 'Tes Barlow mendislokasikan panggul yang tidak stabil ke posterior, sedangkan tes Ortolani mereduksi kaput femur kembali masuk ke asetabulum pada Developmental Dysplasia of the Hip (DDH).',
  },
  // 20
  {
    topic: 'Ortopedi',
    v: 'Bayi baru lahir dibawa karena kedua telapak kakinya terpuntir ke dalam sejak lahir. Pemeriksaan menunjukkan deformitas CAVE: Cavus (lengkungan tinggi), Adductus (kaki depan ke dalam), Varus (tumit ke dalam), dan Equinus (pergelangan kaki menghadap ke bawah) yang kaku. Diagnosis dan terapi lini pertamanya?',
    o: [
      'Flat foot; sepatu khusus saja',
      'CTEV; serial casting Ponseti',
      'Metatarsus adduktus; amputasi',
      'Polidaktili; observasi',
      'Genu varum; vitamin D',
    ],
    c: 1,
    e: 'Deformitas CAVE merupakan ciri CTEV (clubfoot). Tata laksana standar emasnya dimulai sedini mungkin dengan manipulasi dan pemasangan gips serial metode Ponseti.',
  },
  // 21
  {
    topic: 'Ortopedi',
    v: 'Remaja putri 13 tahun dibawa orang tuanya karena bahu kanan tampak lebih tinggi dan tulang belikat menonjol saat membungkuk ke depan (Adam forward bend test menunjukkan rib hump positif). Foto rontgen tulang belakang AP menunjukkan sudut Cobb 28°. Penanganan yang paling sesuai adalah?',
    o: [
      'Kemoterapi',
      'Tirah baring total 6 bulan',
      'Pasang brace spinal dan observasi berkala',
      'Operasi fusi spinal segera karena sudut > 20°',
      'Tidak perlu tindakan maupun kontrol',
    ],
    c: 2,
    e: 'Pada skoliosis idiopatik remaja yang masih tumbuh dengan sudut Cobb 25°–40°, terapi utamanya adalah bracing untuk mencegah progresivitas (<20° observasi; >45°–50° operasi).',
  },
  // 22
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 6 tahun dibawa dengan keluhan nyeri paha yang menjalar ke lutut dan berjalan pincang tanpa demam sejak 1 bulan. Rotasi internal dan abduksi panggul kanan terbatas. Foto rontgen menunjukkan nekrosis avaskular dan pemipihan kaput femur kanan. Diagnosisnya?',
    o: [
      'Slipped Capital Femoral Epiphysis (SCFE)',
      'Transient synovitis akut',
      'Osteosarkoma',
      'Artritis septik',
      'Penyakit Legg-Calvé-Perthes',
    ],
    c: 4,
    e: 'Nekrosis avaskular idiopatik kaput femur pada anak usia 4–8 tahun menyebabkan pincang tanpa demam dan keterbatasan rotasi internal/abduksi (Legg-Calvé-Perthes disease).',
  },
  // 23
  {
    topic: 'Ortopedi',
    v: 'Remaja laki-laki 13 tahun bertubuh obesitas mengeluh nyeri paha dan panggul kanan serta pincang sejak 2 minggu, kaki kanan cenderung berotasi eksternal dan saat panggul difleksikan otomatis berotasi ke luar (Whitman sign). Foto rontgen menunjukkan pergeseran epifisis kaput femur terhadap lehernya (ice cream falling off a cone). Diagnosisnya?',
    o: [
      'Dislokasi panggul kongenital',
      'Slipped capital femoral epiphysis',
      'Fraktur batang femur',
      'Penyakit Legg-Calvé-Perthes',
      'Artritis reumatoid',
    ],
    c: 1,
    e: 'SCFE khas terjadi pada remaja obesitas usia 11–14 tahun (tanda radiologis es krim jatuh dari cone); ditangani dengan stabilisasi sekrup in-situ (pinning) dan tidak boleh menumpu berat badan.',
  },
  // 24
  {
    topic: 'Ortopedi',
    v: 'Remaja laki-laki 14 tahun aktif bermain sepak bola mengeluh nyeri tepat di bawah tempurung lutut yang memberat saat melompat atau berlari. Teraba benjolan tulang yang nyeri tekan di area tuberositas tibia. Diagnosisnya?',
    o: [
      'Osteomielitis tibia',
      'Sarkoma Ewing',
      'Artritis septik',
      'Ruptur ACL',
      'Osgood-Schlatter',
    ],
    c: 4,
    e: 'Apofisitis traksi pada tuberositas tibia akibat tarikan berulang tendon patela pada remaja atletik dikenal sebagai Osgood-Schlatter disease (terapi konservatif RICE/NSAID/istirahat).',
  },
  // 25
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 5 tahun datang dengan demam tinggi 39°C, sangat rewel, menolak berjalan sama sekali sejak 1 hari lalu, lutut/panggul kiri terfiksasi fleksi-abduksi-rotasi eksternal dan nyeri hebat saat digerakkan sedikit saja. Leukosit 19.000/µL, LED 70 mm/jam. Tindakan diagnostik dan terapi paling mendesak adalah?',
    o: [
      'Artrosentesis, drainase, dan antibiotik IV',
      'Pemberian alopurinol',
      'Pemberian NSAID dan pulangkan',
      'Fisioterapi peregangan pasif',
      'Gips spika selama 4 minggu',
    ],
    c: 0,
    e: 'Demam tinggi, tidak mampu menumpu beban, leukosit/LED tinggi, dan nyeri gerak sendi pasif hebat mencurigai Artritis Septik (kriteria Kocher), yang merusak kartilago secara cepat dan wajib artrosentesis + drainase bedah + antibiotik IV.',
  },
  // 26
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 42 tahun mengalami kecelakaan dengan patah tulang klavikula kanan di sepertiga tengah, pergeseran minimal (< 1 cm), tanpa luka terbuka, tanpa gangguan neurovaskular maupun tenting kulit. Tata laksana yang paling tepat adalah?',
    o: [
      'Eksisi klavikula',
      'ORIF dengan pelat dan sekrup cito',
      'Gips torakobrakial penuh 3 bulan',
      'Konservatif dengan arm sling dan analgetik',
      'Amputasi bahu',
    ],
    c: 3,
    e: 'Sebagian besar fraktur klavikula sepertiga tengah tanpa komplikasi (tertutup, pemendekan < 2 cm, kulit intak, neurovaskular baik) sembuh dengan baik secara konservatif memakai arm sling.',
  },
  // 27
  {
    topic: 'Ortopedi',
    v: 'Perempuan 32 tahun ibu menyusui mengeluh nyeri di pangkal ibu jari kanan sisi pergelangan tangan saat menggendong bayi. Nyeri tajam muncul ketika ibu jari ditekuk masuk ke dalam genggaman jari lain lalu pergelangan tangan dideviaskan ke arah ulnar (Finkelstein test positif). Diagnosisnya?',
    o: [
      'Tenosinovitis De Quervain',
      'Carpal Tunnel Syndrome',
      'Osteoartritis siku',
      'Trigger finger',
      'Guyon canal syndrome',
    ],
    c: 0,
    e: 'Tenosinovitis De Quervain menyerang kompartemen ekstensor pertama (tendon abductor pollicis longus dan extensor pollicis brevis) dengan Finkelstein test positif.',
  },
  // 28
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 50 tahun penderita diabetes datang dengan keluhan jari manis tangan kanannya tersangkut dalam posisi menekuk (fleksi) dan baru dapat diluruskan dengan bunyi "klik" yang nyeri. Teraba nodul kecil yang nyeri di telapak tangan setinggi sendi MCP jari manis. Diagnosisnya?',
    o: [
      'Gamekeeper thumb',
      'Trigger finger',
      'Mallet finger',
      'Boutonniere deformity',
      'Dupuytren contracture',
    ],
    c: 1,
    e: 'Trigger finger terjadi akibat penebalan selubung tendon fleksor pada katrol A1 sehingga jari mengunci saat fleksi dan berbunyi "klik" ketika diluruskan.',
  },
  // 29
  {
    topic: 'Ortopedi',
    v: 'Perempuan 26 tahun terkena bola voli tepat di ujung jari tengah kanan saat menangkap bola. Kini ruas jari paling ujung (sendi DIP) terkulai jatuh fleksi dan tidak bisa diluruskan secara aktif, namun masih dapat diluruskan secara pasif. Diagnosisnya?',
    o: [
      'Mallet finger',
      'Jersey finger',
      'Fraktur Boxer',
      'Trigger finger',
      'Deformitas swan-neck',
    ],
    c: 0,
    e: 'Mallet finger disebabkan oleh putusnya atau avulsi insersi tendon ekstensor pada falang distal akibat trauma aksial ujung jari; ditangani dengan bidai ekstensi sendi DIP selama 6–8 minggu.',
  },
  // 30
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 60 tahun bekerja di kantor mengetik lama mengeluh kesemutan dan nyeri di telapak ibu jari, telunjuk, jari tengah, dan sisi radial jari manis tangan kanan terutama malam hari. Mengetuk pergelangan tangan volar memicu setrum ke jari-jari tersebut (Tinel sign +) dan atrofi otot tenar mulai tampak. Saraf apakah yang terjepit?',
    o: [
      'Nervus ulnaris di kanal Guyon',
      'Nervus medianus di kanal karpal',
      'Nervus radialis di sulkus spiralis',
      'Nervus aksilaris',
      'Nervus muskulokutaneus',
    ],
    c: 1,
    e: 'Carpal Tunnel Syndrome (CTS) adalah kompresi nervus medianus di bawah retinakulum fleksor pergelangan tangan, menimbulkan baal 3,5 jari lateral dan atrofi tenar pada kasus lanjut.',
  },
  // 31
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 56 tahun datang dengan kontraktur fleksi progresif pada jari manis dan kelingking tangan kanan sehingga tidak dapat meletakkan telapak tangan rata di atas meja, disertai terabanya pita fibrosa menebal dan nodul tak nyeri di fasia palmaris. Kondisi ini adalah?',
    o: [
      'Tenosinovitis De Quervain',
      'Trigger finger',
      'Carpal Tunnel Syndrome',
      'Artritis gout',
      'Kontraktur Dupuytren',
    ],
    c: 4,
    e: 'Kontraktur Dupuytren adalah penebalan dan pemendekan fasia palmaris yang menyebabkan fleksi progresif jari IV dan V (sering terkait riwayat alkohol, DM, atau genetik Eropa Utara).',
  },
  // 32
  {
    topic: 'Ortopedi',
    v: 'Seorang pasien mengalami kecelakaan dengan fraktur tertutup korpus femur kanan yang sangat nyeri. Sekitar 36 jam pasca trauma sebelum operasi fiksasi dilakukan, pasien tiba-tiba sesak napas berat, takipnea, bingung/delirium, hipoksemia, dan muncul bintik merah petekie di aksila, dada anterior, serta konjungtiva. Diagnosisnya?',
    o: [
      'Sindrom Emboli Lemak',
      'Edema paru kardiogenik primer',
      'Syok anafilaktik',
      'Sepsis luka operasi',
      'Pneumotoraks iatrogenik',
    ],
    c: 0,
    e: 'Trias klasik Fat Embolism Syndrome (24–72 jam pasca fraktur tulang panjang/pelvis): gagal napas hipoksemik, gangguan neurologis, dan ruam petekie (aksila/dada atas/konjungtiva).',
  },
  // 33
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 29 tahun terkena trauma tumpul keras di punggung kaki kanan, lalu muncul nyeri sangat hebat, kaki tampak membengkak tegang, jari kaki baal, dan nyeri hebat saat ibu jari kaki digerakkan pasif. Pemeriksaan tekanan intrakompartemen menunjukkan 42 mmHg (TD diastolik 70 mmHg). Batas selisih tekanan (delta pressure) indikasi fasiotomi adalah?',
    o: [
      'Delta pressure > 80 mmHg',
      'Tekanan kompartemen harus > 120 mmHg',
      'Bila suhu tubuh > 40°C',
      'Hanya jika tulang patah terbuka',
      'Delta pressure ≤ 30 mmHg',
    ],
    c: 4,
    e: 'Diagnosis sindrom kompartemen akut ditegakkan secara klinis (pain out of proportion, pain on passive stretch), atau tekanan kompartemen > 30 mmHg / selisih tekanan diastolik dengan kompartemen (ΔP) ≤ 30 mmHg; terapi satu-satunya adalah fasiotomi.',
  },
  // 34
  {
    topic: 'Ortopedi',
    v: 'Anak perempuan 4 tahun ditarik tangannya ke atas dengan kuat oleh orang tuanya saat hampir jatuh di tangga. Sejak itu anak menangis kesakitan dan membiarkan lengan kanannya menggantung lurus dengan posisi sedikit pronasi tanpa mau memakainya, tanpa bengkak atau memar di siku. Diagnosis dan tindakan yang tepat?',
    o: [
      'Dislokasi bahu; operasi',
      'Fraktur suprakondilar; gips',
      'Fraktur klavikula; arm sling',
      'Pulled elbow; reduksi supinasi-fleksi',
      'Cedera pleksus brakialis; MRI',
    ],
    c: 3,
    e: 'Subluksasi kaput radii (nursemaid/pulled elbow) akibat tarikan longitudinal lengan anak di bawah 5 tahun mudah ditangani langsung dengan manuver reduksi supinasi-fleksi (atau hiperpronasi).',
  },
  // 35
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 34 tahun dengan riwayat fraktur femur tengah yang dilakukan pemasangan gips lama datang 4 bulan kemudian. Pasien masih merasa nyeri saat berjalan, dan pada foto rontgen tampak celah fraktur masih terbuka lebar dengan ujung tulang menebal halus sklerotik tanpa jembatan kalus sama sekali. Kondisi kegagalan penyembuhan ini disebut?',
    o: [
      'Osteoartritis',
      'Sudeck atrophy',
      'Non-union',
      'Malunion',
      'Delayed union dini',
    ],
    c: 2,
    e: 'Non-union adalah terhentinya proses penyembuhan tulang tanpa penyambungan (umumnya > 6–9 bulan atau tidak ada progresivitas 3 bulan berturut-turut) disertai ujung sklerotik atau pseudoartrosis.',
  },
  // 36
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 9 tahun jatuh dari sepeda dan foto rontgen lengan bawah menunjukkan tulang radius sedikit bengkok dengan satu sisi korteks retak/terputus namun sisi korteks lainnya tetap utuh melengkung seperti ranting muda. Jenis fraktur pediatrik ini adalah?',
    o: [
      'Fraktur avulsi',
      'Fraktur spiral',
      'Fraktur impaksi',
      'Fraktur kominutif',
      'Fraktur greenstick',
    ],
    c: 4,
    e: 'Tulang anak lebih elastis dengan periosteum tebal sehingga dapat mengalami fraktur inkomplit di mana satu korteks patah sementara korteks berlawanan hanya melengkung (fraktur greenstick).',
  },
  // 37
  {
    topic: 'Ortopedi',
    v: 'Anak laki-laki 7 tahun jatuh bertumpu pada pergelangan tangan. Foto rontgen menunjukkan garis fraktur transversal di sepanjang lempeng pertumbuhan (fisis) memanjang sebagian ke dalam metafisis membentuk fragmen segitiga (Thurston-Holland sign). Menurut klasifikasi Salter-Harris, ini termasuk tipe?',
    o: [
      'Salter-Harris tipe IV',
      'Salter-Harris tipe V',
      'Salter-Harris tipe II',
      'Salter-Harris tipe I',
      'Salter-Harris tipe III',
    ],
    c: 2,
    e: 'Ingat SALTER: I = Straight across (fisis saja), II = Above (fisis + Metafisis, tersering, tanda Thurston-Holland), III = Lower (fisis + Epifisis), IV = Through Everything (Metafisis + fisis + Epifisis), V = cRush (kompresi fisis).',
  },
  // 38
  {
    topic: 'Ortopedi',
    v: 'Perempuan 30 tahun mengeluh benjolan kenyal berbatas tegas berukuran 1,5 cm di punggung pergelangan tangan kanan yang muncul perlahan sejak 6 bulan, kadang sedikit nyeri bila tertekan. Benjolan tidak menempel pada kulit, membesar saat fleksi pergelangan tangan, dan menunjukkan hasil positif pada tes transiluminasi. Diagnosisnya?',
    o: [
      'Schwannoma',
      'Lipoma',
      'Kista ganglion',
      'Kista epidermoid',
      'Giant cell tumor selubung tendon',
    ],
    c: 2,
    e: 'Kista ganglion adalah massa jinak berisi cairan musin kental yang paling sering tumbuh di dorsal pergelangan tangan dan menunjukkan transiluminasi positif.',
  },
  // 39
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 48 tahun bekerja sebagai pelari mengeluh nyeri menusuk di telapak tumit kanan terutama pada beberapa langkah pertama saat bangun tidur di pagi hari, dan membaik setelah berjalan sebentar. Terdapat nyeri tekan di tuberkulum medial kalkaneus. Diagnosisnya?',
    o: [
      'Fasciitis plantaris',
      'Tarsal tunnel syndrome',
      'Fraktur talus',
      'Ruptur tendon Achilles',
      'Penyakit Sever',
    ],
    c: 0,
    e: 'Nyeri tumit plantarmedial yang paling berat pada langkah pertama di pagi hari (first-step pain) khas untuk fasciitis plantaris.',
  },
  // 40
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 33 tahun mengalami dislokasi bahu ke arah posterior setelah terkena kejang tonik-klonik hebat (atau sengatan listrik). Mengapa dislokasi bahu posterior sering terlewatkan pada foto rontgen AP standar?',
    o: [
      'Karena tulang klavikula menghalangi seluruh gambar',
      'Karena kaput humerus selalu berpindah ke bawah klavikula',
      'Karena lengan berotasi eksternal maksimal',
      'Karena tidak pernah terjadi pada manusia',
      'Kaput humerus tumpang tindih glenoid (lightbulb sign)',
    ],
    c: 4,
    e: 'Dislokasi bahu posterior (sering akibat kejang atau kejut listrik) menunjukkan lengan terkunci rotasi internal dan gambaran "lightbulb sign" pada proyeksi AP; wajib dikonfirmasi dengan foto aksilaris atau Y-skapula.',
  },
  // 41
  {
    topic: 'Ortopedi',
    v: 'Perempuan 55 tahun penderita kanker payudara mengeluh nyeri punggung tengah mendadak sangat berat setelah membungkuk ringan, disusul kelemahan kedua tungkai dan hilangnya sensasi dari pusar ke bawah. Foto rontgen menunjukkan kolaps korpus vertebra torakal 10. Tindakan awal di IGD sebelum MRI torakolumbal cito adalah?',
    o: [
      'Pulangkan dengan parasetamol',
      'Pasang traksi leher',
      'Masase punggung dengan salep hangat',
      'Kortikosteroid IV dosis tinggi dan konsul bedah',
      'Fisioterapi ekstensi punggung segera',
    ],
    c: 3,
    e: 'Kompresi medula spinalis akibat metastasis vertebra merupakan kedaruratan onkologi-ortopedi; deksametason IV segera diberikan sambil melakukan MRI seluruh tulang belakang cito dan dekompresi/radioterapi.',
  },
  // 42
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 41 tahun datang dengan nyeri punggung bawah menjalar hingga ke sisi lateral betis dan punggung kaki kanan, disertai kelemahan dorsofleksi ibu jari kaki kanan (ekstensor halucis longus) dan tes Lasegue (straight leg raise) positif pada sudut 40°. Akar saraf yang paling mungkin mengalami kompresi HNP adalah?',
    o: [
      'S1',
      'L4',
      'L5',
      'S2',
      'L3',
    ],
    c: 2,
    e: 'Kompresi radiks L5 (umumnya akibat HNP L4–L5) mengganggu kekuatan dorsofleksi ibu jari kaki (EHL) dan sensasi punggung kaki/sisi lateral betis (sedangkan S1 melemahkan plantarfleksi dan refleks Achilles).',
  },
  // 43
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 45 tahun dengan riwayat nyeri punggung bawah tiba-tiba tidak bisa BAK sejak 8 jam lalu (retensi urin), mengalami inkontinensia alvi, kelemahan kedua tungkai, dan mati rasa di area bokong serta perineum bagian dalam (saddle anesthesia). Diagnosis dan tindakan emergensinya?',
    o: [
      'Spondilosis ringan; korset lumbal',
      'Osteoartritis panggul; injeksi steroid intraartikular',
      'Lumbago mekanik biasa; istirahat 3 hari',
      'Sindrom kauda ekuina; MRI dan dekompresi cito',
      'Fibromialgia; amitriptilin',
    ],
    c: 3,
    e: 'Trias retensi urin/inkontinensia, saddle anesthesia, dan defisit motorik tungkai merupakan Sindrom Kauda Ekuina akibat kompresi masif kauda ekuina; merupakan kegawatan bedah ortopedi/saraf.',
  },
  // 44
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 26 tahun terjatuh saat bermain sepak bola, mengalami robekan ligamen talofibular anterior (ATFL) akibat mekanisme pergelangan kaki terputar ke dalam (inversi). Untuk menentukan perlu tidaknya foto rontgen pergelangan kaki menurut Ottawa Ankle Rules, kriteria manakah yang merupakan indikasi foto rontgen?',
    o: [
      'Adanya nyeri tekan hanya di betis atas',
      'Hanya jika ada luka terbuka',
      'Bila pasien merasa cemas saja',
      'Nyeri maleolus distal atau gagal tumpu 4 langkah',
      'Semua memar ringan di kaki harus selalu dirontgen',
    ],
    c: 3,
    e: 'Sesuai Ottawa Ankle Rules, foto rontgen pergelangan kaki diindikasikan bila ada nyeri tekan di zona maleolar (6 cm posterior tepi/ujung maleolus) atau ketidakmampuan berjalan 4 langkah berturut-turut.',
  },
  // 45
  {
    topic: 'Ortopedi',
    v: 'Perempuan 63 tahun dengan riwayat fraktur pergelangan tangan 3 bulan lalu yang sudah sembuh tulang kini mengeluh nyeri terbakar hebat tak tertahankan di tangan tersebut, kulit tampak mengkilap, bengkak, sangat sensitif terhadap sentuhan ringan (alodinia), dan perubahan suhu/keringat lokal. Diagnosisnya?',
    o: [
      'Tendinitis kuadrisep',
      'Osteomielitis rekuren',
      'Skleroderma',
      'Tromboflebitis superfisialis',
      'Complex Regional Pain Syndrome',
    ],
    c: 4,
    e: 'Nyeri neuropatik berat kronis dengan alodinia, hiperalgesia, perubahan vasomotor/sudomotor, dan atrofi kulit pasca trauma/imobilisasi disebut CRPS tipe I (distrofi simpatis refleks).',
  },
  // 46
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 30 tahun mengalami fraktur sepertiga tengah tibia tertutup dan menjalani operasi ORIF. Kapan seorang dokter umum dapat mencurigai terjadinya delayed union pada evaluasi pasien?',
    o: [
      'Tulang memanjang 5 cm',
      'Terbentuk tumor ganas di lokasi fraktur',
      'Penyembuhan melambat namun proses biologis berjalan',
      'Tulang belum tersambung dalam 3 hari pasca trauma',
      'Tulang sudah menyatu namun bengkok 30°',
    ],
    c: 2,
    e: 'Delayed union adalah perlambatan waktu penyembuhan fraktur melewati rata-rata waktu normal tanpa adanya tanda terhentinya proses penyembuhan (berbeda dengan non-union di mana penyembuhan berhenti total dan malunion di mana tulang menyatu dalam posisi salah).',
  },
  // 47
  {
    topic: 'Ortopedi',
    v: 'Seorang pasien mengalami patah tulang kering yang sembuh penuh dan kuat, namun secara klinis tungkai bawah tersebut tampak melengkung ke luar sebesar 25 derajat sehingga pasien berjalan pincang. Kondisi penyembuhan dalam posisi anatomis yang salah ini disebut?',
    o: [
      'Pseudoartrosis',
      'Malunion',
      'Delayed union',
      'Non-union',
      'Osteopenia',
    ],
    c: 1,
    e: 'Malunion adalah penyatuan fraktur dalam posisi angulasi, rotasi, atau pemendekan yang tidak anatomis dan mengganggu fungsi atau kosmetik.',
  },
  // 48
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 28 tahun datang dengan riwayat dislokasi bahu anterior ke-5 kalinya dalam 2 tahun terakhir setiap kali lengannya berada pada posisi abduksi dan rotasi eksternal. Kelainan robekan labrum glenoid anteroinferior yang paling sering menyebabkan dislokasi bahu berulang ini disebut?',
    o: [
      'Lesi Bankart',
      'Lesi Monteggia',
      'Lesi Malgaigne',
      'Lesi SLAP saja',
      'Lesi Hill-Sachs saja',
    ],
    c: 0,
    e: 'Lesi Bankart (avulsi labrum glenoid anteroinferior) merupakan penyebab tersering instabilitas dan dislokasi bahu anterior rekuren (sedangkan lesi Hill-Sachs adalah fraktur impaksi di kaput humerus posterolateral).',
  },
  // 49
  {
    topic: 'Ortopedi',
    v: 'Seorang anak laki-laki 11 tahun terjatuh dengan siku lurus dan mengalami nyeri hebat serta bengkak di atas lipat siku kanan. Pemeriksaan menunjukkan segitiga siku terganggu dan saat palpasi nadi radialis masih teraba hangat namun anak tidak bisa menekuk ujung ibu jari (gerakan "OK" menjadi datar). Saraf yang paling mungkin terdampak pada fraktur suprakondilar humerus tipe ekstensi ini adalah?',
    o: [
      'Nervus frenikus',
      'Nervus peroneus komunis',
      'Nervus aksilaris',
      'Nervus interoseus anterior',
      'Nervus obturatorius',
    ],
    c: 3,
    e: 'Nervus interoseus anterior (AIN, cabang motorik murni nervus medianus) adalah saraf yang paling sering cedera pada fraktur suprakondilar humerus tipe ekstensi; dinilai dengan kemampuan membuat tanda "OK" (fleksi IP ibu jari dan DIP telunjuk).',
  },
  // 50
  {
    topic: 'Ortopedi',
    v: 'Laki-laki 36 tahun mengalami cedera lutut sisi lateral (benturan pada kaput fibula kanan), kemudian mengeluh tidak mampu mengangkat telapak kaki kanan ke atas (foot drop) dan baal di punggung kaki serta sisi lateral betis. Saraf yang cedera adalah?',
    o: [
      'Nervus peroneus komunis',
      'Nervus femoralis',
      'Nervus iskiadikus di gluteus',
      'Nervus tibialis',
      'Nervus safena',
    ],
    c: 0,
    e: 'Nervus peroneus komunis melingkari leher fibula secara superfisial sehingga mudah cedera oleh trauma atau gips ketat di sisi lateral lutut, menyebabkan foot drop.',
  },
];

export const BEDAH_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `bedah-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
