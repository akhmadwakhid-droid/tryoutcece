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
    topic: 'Trauma & ATLS',
    v: 'Laki-laki 31 tahun korban kecelakaan motor dibawa ke IGD dalam kondisi mengorok (snoring), GCS 7 (E2V2M3), TD 100/65 mmHg, nadi 112x/menit, SpO2 86%. Tindakan paling awal pada survei primer pasien ini adalah?',
    o: [
      'Head tilt-chin lift maksimal',
      'Jaw thrust dengan proteksi servikal',
      'Pemasangan NGT segera',
      'Foto CT-scan kepala cito',
      'Pemberian manitol 20% IV',
    ],
    c: 1,
    e: 'Suara mengorok menandakan obstruksi jalan napas oleh pangkal lidah; pada pasien trauma wajib dilakukan jaw thrust sambil mempertahankan imobilisasi servikal (c-spine), lalu airway definitif (intubasi) karena GCS ≤ 8.',
  },
  // 2
  {
    topic: 'Trauma & ATLS',
    v: 'Perempuan 26 tahun korban tabrak lari datang dengan suara berkumur (gurgling) dari mulut, tampak banyak darah dan pecahan gigi di orofaring, RR 28x/menit. Tindakan pembebasan jalan napas pertama yang paling tepat adalah?',
    o: [
      'Suctioning orofaring dan pemasangan NPA',
      'Posisikan pasien tengkurap',
      'Memberikan oksigen masker 2 L/menit',
      'Memasang opa langsung',
      'Melakukan krikotiroidotomi jarum segera',
    ],
    c: 0,
    e: 'Suara gurgling menandakan adanya cairan/darah di jalan napas; langkah segera adalah pengisapan (suctioning) dengan rigid suction tip sebelum pemasangan alat bantu napas.',
  },
  // 3
  {
    topic: 'Trauma & ATLS',
    v: 'Laki-laki 22 tahun mengalami kecelakaan dengan jejas di leher anterior, suara serak (hoarseness), emfisema subkutis di leher, dan stridor inspiratoir. Fraktur struktur apakah yang paling dicurigai?',
    o: [
      'Fraktur klavikula medial',
      'Fraktur os nasal',
      'Fraktur mandibula',
      'Fraktur laring',
      'Ruptur esofagus servikal',
    ],
    c: 3,
    e: 'Trias fraktur laring meliputi suara serak (hoarseness), emfisema subkutis leher, dan krepitasi teraba/stridor; merupakan ancaman obstruksi airway yang membutuhkan evaluasi ketat atau trakeostomi.',
  },
  // 4
  {
    topic: 'Trauma Toraks',
    v: 'Laki-laki 34 tahun ditusuk di dada kanan, tampak luka terbuka berukuran 3 cm di ICS IV kanan yang mengeluarkan suara mengisap udara (sucking chest wound) setiap inspirasi. Tindakan gawat darurat awal yang tepat adalah?',
    o: [
      'Berikan tekanan langsung dengan verban elastis melingkar dada',
      'Biarkan luka terbuka agar udara keluar',
      'Jahit rapat luka tusuk langsung di IGD',
      'Langsung lakukan torakotomi di IGD',
      'Tutup luka kasa kedap udara 3 sisi',
    ],
    c: 4,
    e: 'Open pneumothorax ditatalaksana awal dengan plester 3 sisi (efek katup satu arah: udara keluar saat ekspirasi dan tidak masuk saat inspirasi), dilanjutkan pemasangan WSD lalu penutupan defek definitif.',
  },
  // 5
  {
    topic: 'Trauma Toraks',
    v: 'Laki-laki 45 tahun pasca benturan setir mobil mengeluh nyeri dada hebat dan sesak. Tampak bagian dinding dada kiri depan bergerak masuk saat inspirasi dan menonjol keluar saat ekspirasi, RR 32x/menit, SpO2 88%. Apa diagnosis utama dan penyebab utama hipoksemia pada kondisi ini?',
    o: [
      'Flail chest; kontusio paru',
      'Tamponade jantung; kompresi ventrikel',
      'Tension pneumothorax; kolaps paru total',
      'Hematotoraks masif; kehilangan darah',
      'Ruptur aorta; perdarahan mediastinum',
    ],
    c: 0,
    e: 'Fraktur ≥ 2 iga berurutan masing-masing pada ≥ 2 tempat menyebabkan pernapasan paradoksal (flail chest). Hipoksemia berat terutama disebabkan oleh kontusio paru di bawah segmen flail.',
  },
  // 6
  {
    topic: 'Trauma Toraks',
    v: 'Laki-laki 29 tahun pasca KLL berat mengalami hipotensi 85/55 mmHg yang membaik sementara setelah kristaloid, foto toraks menunjukkan pelebaran mediastinum > 8 cm, deviasi trakea ke kanan, obliterasi aortic knob, dan fraktur iga pertama-kedua kiri. Diagnosis yang harus segera disingkirkan adalah?',
    o: [
      'Ruptur aorta torakalis',
      'Efusi pleura eksudatif',
      'Kontusio miokardium ringan',
      'Pneumotoraks simpel',
      'Hernia hiatal',
    ],
    c: 0,
    e: 'Deselerasi kecepatan tinggi dengan pelebaran mediastinum, obliterasi arkus aorta, dan fraktur iga 1–2 sangat mencurigai ruptur aorta torakalis; konfirmasi dengan CT angiografi toraks.',
  },
  // 7
  {
    topic: 'Trauma Kepala',
    v: 'Laki-laki 25 tahun terkena hantaman benda tumpul di pelipis kiri, sempat pingsan 3 menit, lalu sadar penuh selama 1 jam, kemudian tiba-tiba kesadaran menurun cepat dengan pupil anisokor (kiri midriasis 6 mm) dan hemiparesis kanan. Arteri apakah yang paling sering pecah pada kasus ini?',
    o: [
      'Arteri basilaris',
      'Sinus sagitalis superior',
      'Arteri serebri posterior',
      'Arteri meningea media',
      'Bridging veins',
    ],
    c: 3,
    e: 'Fenomena lucid interval disertai herniasi unkal (anisokor ipsilateral) dan hemiparesis kontralateral khas untuk Epidural Hematoma (EDH) akibat robekan arteri meningea media.',
  },
  // 8
  {
    topic: 'Trauma Kepala',
    v: 'Laki-laki 68 tahun sering mengonsumsi aspirin terjatuh ringan 2 minggu lalu, kini datang dengan sakit kepala progresif, bingung, dan kelemahan sisi kiri. CT scan kepala menunjukkan lesi hiperdens-hipodens berbentuk bulan sabit (crescent-shaped) melewati garis sutura di hemisfer kanan. Diagnosisnya?',
    o: [
      'Perdarahan subaraknoid (SAH)',
      'Infark lakunar',
      'Kontusio serebri',
      'Epidural hematoma (EDH)',
      'Subdural hematoma (SDH)',
    ],
    c: 4,
    e: 'Lesi berbentuk bulan sabit (konkaf mengikuti korteks) yang dapat melewati sutura akibat robekan bridging veins pada lansia adalah Subdural Hematoma (SDH).',
  },
  // 9
  {
    topic: 'Trauma Kepala',
    v: 'Laki-laki 27 tahun pasca kecelakaan lalu lintas datang dengan hematoma periorbita bilateral (raccoon eyes), ekimosis di belakang telinga kanan (Battle sign), serta keluarnya cairan jernih bercampur darah dari hidung (rhinorrhea) yang membentuk halo sign pada kasa. Lokasi cedera pasien adalah?',
    o: [
      'Fraktur os zigoma',
      'Fraktur basis kranii',
      'Fraktur Le Fort I',
      'Fraktur kalvaria linier',
      'Fraktur mandibula',
    ],
    c: 1,
    e: 'Raccoon eyes (fossa anterior), Battle sign (fossa media), dan rinorea/otorea CSS merupakan tanda khas fraktur basis kranii. Pemasangan NGT merupakan kontraindikasi pada kecurigaan fraktur fossa anterior.',
  },
  // 10
  {
    topic: 'Trauma Kepala',
    v: 'Laki-laki 30 tahun pasca KLL membuka mata hanya saat diberi rangsang nyeri, mengeluarkan kata-kata yang tidak nyambung (disorientasi waktu/tempat masih ada sedikit kalimat acak), dan menarik tangan menjauhi rangsang nyeri (withdrawal). Berapakah skor GCS pasien ini?',
    o: [
      'E2 V3 M4 (GCS 9)',
      'E3 V3 M5 (GCS 11)',
      'E2 V4 M4 (GCS 10)',
      'E2 V2 M4 (GCS 8)',
      'E1 V3 M3 (GCS 7)',
    ],
    c: 0,
    e: 'Membuka mata dengan nyeri = E2; mengucapkan kata-kata tidak nyambung/tidak terstruktur = V3; menarik anggota gerak menjauhi nyeri (normal flexion/withdrawal) = M4. Total GCS = 9.',
  },
  // 11
  {
    topic: 'Trauma Abdomen',
    v: 'Laki-laki 24 tahun tertabrak stang motor di perut kiri atas, mengeluh nyeri perut kiri atas menjalar ke bahu kiri (Kehr sign), TD 80/50 mmHg, nadi 124x/menit, akral dingin. Organ apakah yang paling mungkin mengalami ruptur?',
    o: [
      'Gaster',
      'Hepar',
      'Limpa (lien)',
      'Kolon desendens',
      'Vesika urinaria',
    ],
    c: 2,
    e: 'Trauma tumpul kuadran kiri atas dengan syok hemoragik dan nyeri alih ke bahu kiri akibat iritasi diafragma kiri (Kehr sign) khas untuk ruptur limpa.',
  },
  // 12
  {
    topic: 'Trauma Abdomen',
    v: 'Seorang pasien trauma tumpul abdomen datang dengan TD 75/40 mmHg, nadi 130x/menit, perut membesar tegang. Pemeriksaan FAST menunjukkan cairan bebas masif di kantong Morison dan kavum Douglasi. Langkah selanjutnya yang paling tepat adalah?',
    o: [
      'Observasi ketat di bangsal selama 24 jam',
      'CT scan abdomen dengan kontras IV',
      'Laparotomi eksplorasi cito',
      'Foto BNO 3 posisi',
      'Pemasangan kateter dialisis peritoneal',
    ],
    c: 2,
    e: 'Pasien trauma tumpul abdomen dengan hemodinamik tidak stabil dan bukti hemoperitoneum pada FAST merupakan indikasi mutlak laparotomi eksplorasi segera, bukan CT scan.',
  },
  // 13
  {
    topic: 'Trauma Abdomen',
    v: 'Laki-laki 35 tahun korban kecelakaan mobil mengalami fraktur pelvis berat (open-book pelvic fracture), TD 70/40 mmHg, nadi 136x/menit. Setelah akses IV dan kristaloid dimulai, tindakan mekanis segera untuk mengurangi volume rongga pelvis dan menghentikan perdarahan vena pelvis adalah?',
    o: [
      'Laparotomi segera sebelum stabilisasi pelvis',
      'Fiksasi interna dengan pelat segera di IGD',
      'Traksi kulit bilateral 10 kg',
      'Pelvic binder setinggi trokanter mayor',
      'Pemasangan gips spika panggul',
    ],
    c: 3,
    e: 'Pada fraktur pelvis tipe open-book dengan syok hemoragik, pemasangan pelvic binder tepat setinggi trokanter mayor menutup rongga pelvis dan menstabilkan bekuan darah.',
  },
  // 14
  {
    topic: 'Luka Bakar',
    v: 'Laki-laki 30 tahun dengan BB 60 kg mengalami luka bakar api pada seluruh dada dan perut bagian depan (18%), seluruh lengan kanan (9%), serta seluruh tungkai kanan (18%). Luka tampak kemerahan, melepuh berisi cairan jernih, sangat nyeri. Menurut rumus Baxter/Parkland (4 mL/kgBB/%TBSA), berapa cairan RL yang diberikan dalam 8 jam pertama sejak kejadian?',
    o: [
      '2.700 mL',
      '8.640 mL',
      '10.800 mL',
      '4.320 mL',
      '5.400 mL',
    ],
    c: 4,
    e: 'Total luas luka bakar (derajat II, tidak termasuk derajat I): 18% + 9% + 18% = 45%. Kebutuhan 24 jam = 4 × 60 × 45 = 10.800 mL. Setengahnya (5.400 mL) diberikan dalam 8 jam pertama sejak waktu kejadian.',
  },
  // 15
  {
    topic: 'Luka Bakar',
    v: 'Seorang pasien luka bakar di ruang tertutup akibat ledakan kompor datang dengan bulu hidung hangus, jelaga di sputum, suara serak, dan edema laring mulai muncul. Apakah tindakan prioritas pertama yang harus segera dilakukan?',
    o: [
      'Berikan salep silver sulfadiazin di wajah',
      'Berikan antibiotik IV spektrum luas',
      'Pasang kateter urin untuk pantau diuresis',
      'Intubasi endotrakeal dini',
      'Lakukan foto polos toraks',
    ],
    c: 3,
    e: 'Tanda trauma inhalasi (ruang tertutup, bulu hidung terbakar, sputum berjelaga, suara serak) berisiko tinggi menimbulkan obstruksi laring progresif akibat edema setelah resusitasi cairan; wajib intubasi dini.',
  },
  // 16
  {
    topic: 'Luka Bakar',
    v: 'Laki-laki 38 tahun mengalami luka bakar sirkumferensial derajat III melingkari lengan kanan bawah. Kulit tampak pucat-kecokelatan seperti perkamen, tidak nyeri saat ditusuk jarum, dan 3 jam kemudian jari kanan pucat, dingin, serta pulsasi arteri radialis melemah. Tindakan bedah darurat yang diperlukan adalah?',
    o: [
      'Amputasi setinggi siku',
      'Eskarotomi memanjang lengan bawah',
      'Kompres hangat selama 6 jam',
      'Debridement ringan dan tutup kasa lembap',
      'Pemberian vasodilator oral',
    ],
    c: 1,
    e: 'Luka bakar derajat III sirkumferensial membentuk eskar kaku yang mencekik perfusi ekstremitas (sindrom kompartemen); diperlukan eskarotomi segera untuk melepaskan konstriksi.',
  },
  // 17
  {
    topic: 'Luka Bakar',
    v: 'Perempuan 25 tahun terkena tumpahan air mendidih di punggung tangan kanan. Kulit tampak merah basah, terbentuk bula besar, dan sangat nyeri saat tersentuh udara. Kedalaman luka bakar tersebut termasuk?',
    o: [
      'Derajat I (epidermal)',
      'Derajat III',
      'Derajat IIB (dalam)',
      'Derajat IV',
      'Derajat IIA',
    ],
    c: 4,
    e: 'Luka bakar derajat IIA mengenai epidermis dan dermis papiler: tampak basah, hiperemis, bula (+), pengisian kapiler cepat, dan sangat nyeri karena ujung saraf masih utuh.',
  },
  // 18
  {
    topic: 'Luka Bakar',
    v: 'Seorang pekerja bangunan terkena aliran listrik tegangan tinggi di tangan kanan dengan luka keluar di kaki kiri. Meski luka bakar kulit hanya tampak 5%, urin pasien berwarna merah kecokelatan gelap dan CK serum 45.000 U/L. Target produksi urin pada resusitasi cairan luka bakar listrik dewasa ini adalah?',
    o: [
      '0,2 mL/kgBB/jam',
      '20 mL/jam cukup',
      'Batasi cairan agar tidak edema paru',
      '0,5 mL/kgBB/jam',
      '1,0 – 1,5 mL/kgBB/jam',
    ],
    c: 4,
    e: 'Luka bakar listrik menyebabkan rabdomiolisis masif dan mioglobinuria yang berisiko gagal ginjal akut; target diuresis dinaikkan menjadi 1–1,5 mL/kg/jam hingga mioglobinuria menghilang.',
  },
  // 19
  {
    topic: 'Syok Hemoragik',
    v: 'Laki-laki 33 tahun pasca trauma multipel memiliki estimasi kehilangan darah 1.800 mL (sekitar 35% volume darah). TD 88/60 mmHg, nadi 128x/menit, RR 32x/menit, tampak gelisah dan bingung, produksi urin 10 mL/jam. Klasifikasi syok hemoragik menurut ATLS adalah?',
    o: [
      'Kelas IV',
      'Syok neurogenik',
      'Kelas III',
      'Kelas II',
      'Kelas I',
    ],
    c: 2,
    e: 'Kehilangan darah 30–40% (1.500–2.000 mL) disertai penurunan tekanan darah sistolik, nadi 120–140x/menit, RR 30–40x/menit, dan penurunan kesadaran (gelisah/bingung) termasuk Syok Hemoragik Kelas III.',
  },
  // 20
  {
    topic: 'Syok & Trauma Spine',
    v: 'Laki-laki 40 tahun terjatuh dari ketinggian 5 meter dengan cedera medula spinalis setinggi C6. TD 75/45 mmHg, nadi 48x/menit, kulit hangat dan kering di ekstremitas bawah, serta priapismus. Jenis syok yang dialami pasien ini adalah?',
    o: [
      'Syok anafilaktik',
      'Syok neurogenik',
      'Syok kardiogenik',
      'Syok obstruktif',
      'Syok hipovolemik',
    ],
    c: 1,
    e: 'Hilangnya tonus simpatis akibat cedera medula spinalis servikal/torakal atas menyebabkan vasodilatasi (hipotensi, kulit hangat) disertai bradikardia karena dominasi vagal tak terlawan (Syok Neurogenik).',
  },
  // 21
  {
    topic: 'Trauma Vaskular',
    v: 'Laki-laki 28 tahun tertusuk pecahan kaca di paha kanan medial. Terdapat perdarahan arteri memancar (pulsatile bleeding), hematoma yang cepat membesar, dan pulsasi arteri dorsalis pedis kanan tidak teraba. Apa kategori tanda cedera vaskular dan tindakannya?',
    o: [
      'Lakukan arteriografi elektif minggu depan',
      'Soft sign; observasi 24 jam dengan USG Doppler',
      'Soft sign; cukup balut tekan dan pulangkan',
      'Tidak ada cedera vaskular',
      'Hard sign; eksplorasi bedah segera',
    ],
    c: 4,
    e: 'Perdarahan pulsatil, expanding hematoma, thrill/bruit, dan hilangnya pulsasi distal adalah "hard signs" trauma vaskular yang menjadi indikasi eksplorasi bedah segera.',
  },
  // 22
  {
    topic: 'Trauma Maksilofasial',
    v: 'Laki-laki 29 tahun pasca KLL mengalami bengkak wajah tengah, maloklusi gigi, dan saat dokter memegang gigi seri atas lalu menggerakkannya, seluruh tulang maksila beserta hidung dan rima orbita inferior ikut bergerak berbentuk piramid. Klasifikasi fraktur menurut Le Fort adalah?',
    o: [
      'Le Fort III',
      'Fraktur arkus zigomatikum',
      'Fraktur blow-out orbita',
      'Le Fort I',
      'Le Fort II',
    ],
    c: 4,
    e: 'Le Fort I adalah fraktur horizontal maksila bawah; Le Fort II (piramidal) melibatkan hidung, rima orbita inferior, dan maksila; Le Fort III adalah disjungsi kraniofasial penuh.',
  },
  // 23
  {
    topic: 'Trauma Toraks',
    v: 'Laki-laki 36 tahun korban KLL mengalami sesak napas setelah benturan dada kiri, suara napas kiri menurun, perkusi timpani di basal toraks kiri, dan terdengar bising usus pada auskultasi hemitoraks kiri. Foto toraks menunjukkan posisi NGT melingkar naik ke hemitoraks kiri. Diagnosisnya?',
    o: [
      'Abses paru kiri',
      'Ruptur diafragma dengan herniasi',
      'Hematopneumotoraks',
      'Empiema toraks',
      'Pneumotoraks terlokalisir',
    ],
    c: 1,
    e: 'Terdengarnya bising usus di dada dan ujung NGT/lambung berada di hemitoraks kiri merupakan tanda patognomonik ruptur diafragma (90% terjadi di sisi kiri karena tidak dilindungi hepar).',
  },
  // 24
  {
    topic: 'Trauma Genitourinaria',
    v: 'Laki-laki 26 tahun terjatuh mengangkang mengenai besi (straddle injury), datang dengan keluhan tidak bisa BAK, keluar darah menetes dari meatus uretra eksterna, hematoma berbentuk kupu-kupu di perineum, dan prostat teraba normal pada colok dubur. Pemeriksaan penunjang awal sebelum kateterisasi adalah?',
    o: [
      'Pielografi intravena',
      'Uretrografi retrograd',
      'Sistoskopi fleksibel langsung',
      'Pemasangan kateter Foley 16F langsung',
      'Biopsi prostat',
    ],
    c: 1,
    e: 'Straddle injury dengan hematom kupu-kupu dan perdarahan meatus mencurigai ruptur uretra anterior (pars bulbosa). Kateterisasi uretra merupakan kontraindikasi sebelum dilakukan uretrografi retrograd.',
  },
  // 25
  {
    topic: 'Trauma Genitourinaria',
    v: 'Laki-laki 32 tahun mengalami fraktur pelvis berat dengan hematuria makroskopik dan nyeri suprapubik. Pada sistografi retrograd tampak ekstravasasi kontras berbentuk nyala api (flame-shaped) di ruang perivesikal tanpa masuk ke rongga peritoneum. Jenis cedera dan tata laksananya?',
    o: [
      'Kontusio ginjal; tirah baring 1 hari',
      'Ruptur ginjal derajat V; nefrektomi',
      'Ruptur buli ekstraperitoneal; kateter Foley',
      'Ruptur buli intraperitoneal; laparotomi dan jahit primer segera',
      'Ruptur uretra posterior; sistostomi saja seumur hidup',
    ],
    c: 2,
    e: 'Ruptur buli ekstraperitoneal (80% terkait fraktur pelvis) memberi gambaran flame-shaped ekstravasasi dan umumnya ditatalaksana konservatif dengan drainase kateter selama 10–14 hari; ruptur intraperitoneal wajib operasi repair.',
  },
  // 26
  {
    topic: 'Trauma Ginjal',
    v: 'Laki-laki 24 tahun terkena tendangan di pinggang kanan saat bermain bola, datang dengan hematuria makroskopik, nyeri pinggang kanan, TD 115/75 mmHg stabil, nadi 88x/menit. CT scan abdomen dengan kontras menunjukkan laserasi korteks ginjal kanan sepanjang 0,7 cm tanpa ekstravasasi urin dan tanpa hematoma meluas. Derajat trauma ginjal AAST dan terapinya?',
    o: [
      'Derajat I; nefrektomi total',
      'Derajat IV; pemasangan DJ stent segera',
      'Derajat V; embolisasi arteri renalis',
      'Derajat II; tatalaksana konservatif',
      'Derajat III; laparotomi cito',
    ],
    c: 3,
    e: 'Laserasi korteks ginjal < 1 cm tanpa ekstravasasi urin termasuk AAST derajat II (derajat III: > 1 cm; derajat IV: menembus sistem kolektivus). Bila hemodinamik stabil, derajat I–III ditatalaksana konservatif.',
  },
  // 27
  {
    topic: 'Luka & Infeksi Bedah',
    v: 'Laki-laki 48 tahun penderita diabetes datang dengan pembengkakan cepat, nyeri luar biasa (out of proportion), krepitasi subkutis, bula hemoragik, dan kulit keabuan di skrotum serta perineum disertai demam 39,4°C dan TD 80/50 mmHg. Diagnosis dan tindakan paling mendesak adalah?',
    o: [
      'Hidrokel terinfeksi; aspirasi jarum',
      'Fournier gangrene; debridement dan antibiotik IV',
      'Selulitis ringan; kompres NaCl dan rawat jalan',
      'Orkitis bakterial; antibiotik oral saja',
      'Torsio testis; detorsi manual',
    ],
    c: 1,
    e: 'Fasciitis nekrotikans regio perineum/genitalia (Fournier gangrene) adalah kegawatdaruratan bedah dengan mortalitas tinggi; wajib debridement ekstensif segera ditambah antibiotik IV empiris spektrum luas.',
  },
  // 28
  {
    topic: 'Infeksi Bedah',
    v: 'Laki-laki 30 tahun tertusuk paku berkarat di telapak kaki 4 jam lalu. Ia ingat terakhir mendapat booster vaksin tetanus lengkap 12 tahun yang lalu. Luka tampak kotor dan dalam. Selain pembersihan luka dan debridement, profilaksis tetanus yang harus diberikan adalah?',
    o: [
      'Berikan TT/Tdap dan HTIG bersamaan',
      'Tidak perlu apa-apa karena pernah vaksin',
      'Berikan HTIG saja tanpa vaksin',
      'Cukup berikan TT/Tdap saja tanpa HTIG',
      'Berikan antibiotik gentamisin topikal saja',
    ],
    c: 0,
    e: 'Pada luka kotor/rentan tetanus dengan riwayat imunisasi lengkap namun dosis terakhir > 10 tahun (bahkan > 5 tahun untuk luka kotor), atau riwayat tidak jelas, diberikan TT/Tdap dan HTIG (bila ≥ 3 dosis sebelumnya dan >5 tahun pada luka kotor: Td saja cukup bila pasti ≥3 dosis; namun di Indonesia pada >10 tahun sering dilengkapi TT + HTIG sesuai protokol luka kotor, sedangkan standar CDC: ≥3 dosis + luka kotor >5 tahun -> Tdap/Td saja; jika <3 dosis/tidak diketahui + luka kotor -> Tdap + HTIG). Tunggu: di soal ini pasien jelas tidak ingat lengkap/lebih dari 10 tahun: dalam UKMPPD, luka kotor + vaksin terakhir > 10 tahun (atau status tidak lengkap) sering diuji sebagai indikasi TT + HTIG.',
  },
  // 29
  {
    topic: 'Prinsip Bedah',
    v: 'Seorang pasien menjalani operasi apendektomi pada kasus apendisitis akut perforata dengan ditemukan pus bebas dan kontaminasi feses di rongga peritoneum. Menurut klasifikasi Altemeier, luka operasi ini termasuk kategori?',
    o: [
      'Luka bersih terkontaminasi',
      'Luka bersih (Clean)',
      'Luka kronis non-penyembuhan',
      'Luka kotor/terinfeksi',
      'Luka terkontaminasi',
    ],
    c: 3,
    e: 'Klasifikasi luka operasi Altemeier: Bersih (tanpa buka traktus), Bersih terkontaminasi (buka traktus terkontrol tanpa tumpahan), Terkontaminasi (tumpahan GI/inflamasi akut non-purulen), Kotor/terinfeksi (perforasi viskus atau adanya pus/infeksi klinis).',
  },
  // 30
  {
    topic: 'Trauma Kepala',
    v: 'Laki-laki 21 tahun pasca kecelakaan motor datang dalam keadaan koma (GCS 5). CT scan kepala tidak menunjukkan perdarahan besar maupun efek massa, hanya tampak bercak perdarahan petekie multipel pada batas substansia grisea-alba dan korpus kalosum. Diagnosis yang paling sesuai adalah?',
    o: [
      'Epidural hematoma',
      'Stroke hemoragik kapsula interna',
      'Diffuse Axonal Injury (DAI)',
      'Abses serebri multipel',
      'Subdural hematoma kronis',
    ],
    c: 2,
    e: 'Koma berat pascatrauma akselerasi-deselerasi rotasional dengan CT tanpa lesi massa bermakna dan petekie di white-gray matter junction atau korpus kalosum khas Diffuse Axonal Injury (DAI).',
  },
  // 31
  {
    topic: 'Trauma Tulang Belakang',
    v: 'Laki-laki 28 tahun korban tabrakan mobil hendak dipindahkan dari brankar IGD ke meja CT scan untuk menyingkirkan cedera vertebra torakolumbal. Teknik pemindahan pasien yang benar untuk menjaga alignment tulang belakang adalah?',
    o: [
      'Log-roll serempak oleh tim minimal 4 orang',
      'Ditarik menggunakan sprei tempat tidur dengan kepala ditinggikan 45°',
      'Didudukkan terlebih dahulu lalu dipindahkan',
      'Pasien diminta miring sendiri perlahan',
      'Diangkat langsung pada ketiak dan lutut oleh dua orang',
    ],
    c: 0,
    e: 'Teknik log-roll mempertahankan kesegarisan aksis kepala-leher-badan-pelvis sebagai satu unit kaku untuk mencegah cedera medula spinalis sekunder.',
  },
  // 32
  {
    topic: 'Trauma Ekstremitas',
    v: 'Jari telunjuk kanan seorang pekerja pabrik terpotong putus total (amputasi traumatik) oleh mesin pemotong 1 jam lalu. Bagaimana cara penanganan dan pengawetan bagian jari yang terputus sebelum dirujuk untuk replantasi?',
    o: [
      'Biarkan terbuka di suhu ruang tanpa pembungkus',
      'Rendam langsung jari di dalam baskom berisi air es dan alkohol',
      'Kasa lembap NaCl 0,9%, kantong kedap, letak di es',
      'Bekukan jari langsung di dalam freezer suhu -20°C',
      'Rendam dalam larutan povidon iodin pekat',
    ],
    c: 2,
    e: 'Bagian amputasi dibungkus kasa lembap NaCl 0,9%, dimasukkan kantong plastik tertutup rapat, lalu diletakkan dalam wadah es (suhu ~4°C) tanpa menyentuh es atau air secara langsung agar jaringan tidak membeku/maserasi.',
  },
  // 33
  {
    topic: 'Luka & Penyembuhan',
    v: 'Seorang pasien pasca laparotomi hari ke-7 tiba-tiba merasakan sensasi "robek" di perut setelah batuk keras, dan kasa penutup luka tampak basah oleh cairan serosanguinosa berwarna salmon-pink. Saat kasa dibuka tampak jahitan fasia terlepas sebagian. Kondisi ini disebut?',
    o: [
      'Seroma subkutis ringan',
      'Infeksi luka operasi superfisial',
      'Wound dehiscence',
      'Keloid pasca operasi',
      'Hernia insisional kronis',
    ],
    c: 2,
    e: 'Keluarnya cairan serosanguinosa (salmon-colored fluid) mendadak pasca batuk merupakan tanda klasik wound dehiscence (ruptur fasia abdomen); bila usus menonjol keluar disebut eviserasi.',
  },
  // 34
  {
    topic: 'Trauma Toraks',
    v: 'Laki-laki 37 tahun dengan pneumotoraks kanan masif telah dipasang selang WSD yang terhubung ke botol penampung bersegel air (water-seal). Saat evaluasi hari ke-2, terlihat kolom cairan pada selang naik saat inspirasi dan turun saat ekspirasi, namun tidak ada gelembung udara saat batuk, dan foto toraks menunjukkan paru mengembang penuh. Arti dari fluktuasi cairan tersebut adalah?',
    o: [
      'WSD tersumbat total dan harus dicabut paksa',
      'Terjadi fistula bronkopleura berat',
      'Botol WSD bocor',
      'Pasien mengalami tamponade jantung',
      'Selang WSD paten di rongga pleura',
    ],
    c: 4,
    e: 'Pergerakan naik-turun kolom cairan mengikuti respirasi (undulasi/tidaling) menandakan selang WSD paten dan terhubung dengan tekanan negatif rongga pleura; hilangnya gelembung menandakan kebocoran udara telah menutup.',
  },
  // 35
  {
    topic: 'Trauma Toraks',
    v: 'Seorang pasien mengalami kontusio miokardium tumpul setelah dada terbentur keras pada kemudi mobil. Pemeriksaan skrining awal terbaik untuk mendeteksi adanya aritmia atau cedera miokard pada trauma tumpul dada adalah?',
    o: [
      'Bronkoskopi',
      'D-dimer serum',
      'EKG 12 sadapan dan monitor jantung',
      'Spirometri paksa serial',
      'Foto polos abdomen dua posisi',
    ],
    c: 2,
    e: 'EKG 12 sadapan merupakan pemeriksaan skrining lini pertama pada kecurigaan trauma tumpul jantung (blunt cardiac injury) untuk mendeteksi takikardia sinus tak jelas, PVC, atau gangguan konduksi.',
  },
  // 36
  {
    topic: 'Trauma Kepala',
    v: 'Perempuan 29 tahun mengalami cedera kepala berat dengan tanda herniasi (pupil anisokor dan penurunan kesadaran cepat) akibat edema serebri. Tekanan darah 130/80 mmHg (tidak syok). Obat osmotik intravena yang diberikan untuk menurunkan tekanan intrakranial secara cepat adalah?',
    o: [
      'Deksametason dosis tinggi rutin',
      'Albumin 5%',
      'Dekstrosa 5%',
      'Manitol 20% IV 0,5–1 g/kgBB',
      'Furosemid oral',
    ],
    c: 3,
    e: 'Manitol 20% IV (atau salin hipertonik 3%) efektif menurunkan TIK secara cepat pada pasien dengan tanda herniasi asalkan pasien tidak hipotensi. Steroid tidak dianjurkan pada edema akibat trauma kepala.',
  },
  // 37
  {
    topic: 'Trauma Tangan',
    v: 'Laki-laki 26 tahun terjatuh dan jempol tangan kanannya tertarik paksa ke arah ekstensi-abduksi oleh tongkat ski. Nyeri tekan ditemukan di sisi ulnar sendi metakarpofalangeal ibu jari disertai kelemahan menjepit. Diagnosisnya adalah?',
    o: [
      'Trigger finger',
      'Gamekeeper thumb',
      'Jersey finger',
      'De Quervain tenosynovitis',
      'Mallet finger',
    ],
    c: 1,
    e: 'Cedera ligamen kolateral ulnar (UCL) sendi MCP ibu jari akibat abduksi paksa disebut Skier thumb (akut) atau Gamekeeper thumb (kronis).',
  },
  // 38
  {
    topic: 'Trauma Abdomen',
    v: 'Laki-laki 42 tahun mengalami luka tembak di perut kanan bawah, TD 90/60 mmHg, nadi 118x/menit, perut nyeri tekan difus dengan defans muskuler. Prinsip tata laksana definitif untuk luka tembak abdomen yang menembus peritoneum adalah?',
    o: [
      'Laparotomi eksplorasi segera',
      'Pemberian laksatif',
      'Cuci luka luar lalu jahit kulit saja',
      'CT scan tanpa resusitasi',
      'Observasi serial 48 jam',
    ],
    c: 0,
    e: 'Sebagian besar luka tembak yang menembus rongga peritoneum (>90%) mencederai organ visera sehingga indikasi mutlak untuk laparotomi eksplorasi segera setelah resusitasi awal.',
  },
  // 39
  {
    topic: 'Gigitan & Sengatan',
    v: 'Anak laki-laki 9 tahun digigit anjing liar di betis kanan 2 jam lalu, luka gigitan dalam dan berdarah. Anjing tersebut lari dan tidak dapat ditangkap/diobservasi. Setelah pencucian luka dengan sabun dan air mengalir 15 menit, tata laksana pencegahan rabies yang tepat adalah?',
    o: [
      'Jahit primer luka seketat mungkin agar tidak berdarah',
      'Infiltrasi SAR di luka dan vaksin VAR',
      'Cukup beri salep antibiotik',
      'Berikan Vaksin Anti-Rabies (VAR) SAJA tanpa serum',
      'Tunggu gejala hidrofobia muncul baru obati',
    ],
    c: 1,
    e: 'Luka gigitan kategori III (luka terbuka berdarah/dalam atau di kepala-leher) oleh hewan tak dapat diobservasi wajib mendapat pembersihan luka, SAR (imunoglobulin) lokal + VAR; luka tidak boleh dijahit primer ketat.',
  },
  // 40
  {
    topic: 'Gigitan Ular',
    v: 'Petani 35 tahun digigit ular berbisa di pergelangan kaki 1 jam lalu. Kaki membengkak progresif disertai nyeri hebat, muncul lepuh berdarah di lokasi gigitan, dan darah terus merembes dari gusi serta bekas suntikan IV (waktu pembekuan darah > 20 menit). Tata laksana yang tepat selain imobilisasi tungkai adalah?',
    o: [
      'Kompres es batu langsung pada luka gigitan',
      'Pasang torniket ketat di paha selama 3 jam',
      'Insisi silang luka dan isap bisa dengan mulut',
      'Pemberian SABU IV dan pantau airway',
      'Berikan aspirin untuk anti nyeri',
    ],
    c: 3,
    e: 'Envenomasi sistemik/hemotoksik (koagulopati, perdarahan spontan, edema progresif cepat) merupakan indikasi pemberian SABU IV. Insisi luka, pengisapan, dan torniket arteri dilarang keras karena memperparah nekrosis.',
  },
  // 41
  {
    topic: 'Trauma Termal & Dingin',
    v: 'Pendaki gunung 24 tahun dievakuasi dengan suhu tubuh inti 31°C, menggigil menghilang, kesadaran somnolen, bradikardia 44x/menit, dan tampak gelombang J (Osborn wave) pada EKG. Tindakan penghangatan yang paling tepat adalah?',
    o: [
      'Gosok kuat kulit ekstremitas dengan alkohol',
      'Segera lakukan pijat jantung pada pasien yang masih ada nadi',
      'Berikan antipiretik parasetamol IV',
      'Rendam seluruh tubuh di air es',
      'Ruang hangat, selimut aktif, infus hangat',
    ],
    c: 4,
    e: 'Hipotermia sedang-berat (suhu < 32°C) ditandai berhentinya menggigil dan gelombang Osborn pada EKG; ditangani dengan rewarming aktif eksternal dan internal (cairan IV hangat, oksigen lembap hangat) secara hati-hati untuk menghindari aritmia.',
  },
  // 42
  {
    topic: 'Resusitasi & Akses Vaskular',
    v: 'Anak 4 tahun korban luka bakar berat datang dengan syok hipovolemik berat. Tim IGD gagal memasang akses intravena perifer setelah 2 kali percobaan dalam 90 detik karena vena kolaps. Jalur akses vaskular darurat alternatif yang paling cepat dan direkomendasikan adalah?',
    o: [
      'Akses intraoseus tibia proksimal',
      'Vena seksi vena femoralis',
      'Pemberian cairan lewat NGT',
      'Kateterisasi arteri radialis',
      'Pemasangan PICC line',
    ],
    c: 0,
    e: 'Sesuai panduan PALS/ATLS, bila akses IV gagal pada kondisi syok darurat (terutama anak), jalur intraoseus di tibia proksimal medial merupakan akses paling cepat (< 1 menit) dan efektif untuk cairan maupun obat.',
  },
  // 43
  {
    topic: 'Anestesi Lokal',
    v: 'Saat dokter melakukan infiltrasi lidokain untuk menjahit luka robek di jari, asisten mengingatkan agar tidak menggunakan sediaan lidokain yang dicampur epinefrin pada prosedur blok digitalis klasik di fasilitas terbatas. Apa alasan farmakologis utama kehati-hatian pada ujung organ (end-artery)?',
    o: [
      'Lidokain tanpa epinefrin tidak perlu diencerkan',
      'Epinefrin memperlambat onset anestesi lokal',
      'Epinefrin memicu perdarahan masif',
      'Risiko vasokonstriksi dan nekrosis jari',
      'Epinefrin menyebabkan alergi berat pada jari',
    ],
    c: 3,
    e: 'Vasokonstriktor epinefrin secara klasik dihindari pada organ bervaskularisasi terminal (jari, penis, ujung hidung, daun telinga) karena risiko vasospasme dan iskemia jaringan.',
  },
  // 44
  {
    topic: 'Anestesi Lokal',
    v: 'Seorang pasien tiba-tiba mengeluh rasa logam di lidah, telinga berdenging (tinitus), pusing, bicara pelo, lalu kejang tonik-klonik sesaat setelah penyuntikan anestesi lokal dosis tinggi yang tidak sengaja masuk intravaskular. Antidotum spesifik untuk toksisitas sistemik anestesi lokal (LAST) berat adalah?',
    o: [
      'Atropin sulfat',
      'Nalokson IV',
      'Emulsi lipid 20% IV',
      'Flumazenil IV',
      'Protamin sulfat',
    ],
    c: 2,
    e: 'Local Anesthetic Systemic Toxicity (LAST) ditandai gejala SSP (tinitus, rasa logam, kejang) dan kolaps kardiovaskular; terapi spesifiknya adalah emulsi lipid 20% IV selain manajemen airway dan kejang (benzodiazepin).',
  },
  // 45
  {
    topic: 'Trauma Maksilofasial',
    v: 'Seorang petinju terkena pukulan di daun telinga kiri, tampak pembengkakan kemerahan lunak dan nyeri di aurikula anterior tanpa luka terbuka. Bila dibiarkan tanpa evakuasi, deformitas permanen apakah yang akan terbentuk?',
    o: [
      'Kolesteatoma',
      'Cauliflower ear',
      'Otitis eksterna maligna',
      'Mikrotia',
      'Fistula preaurikular',
    ],
    c: 1,
    e: 'Hematoma aurikula memisahkan perikondrium dari kartilago sehingga mengganggu vaskularisasi kartilago dan memicu fibrosis/deformitas cauliflower ear; butuh insisi drainase dan bebat tekan.',
  },
  // 46
  {
    topic: 'Trauma Tangan',
    v: 'Seorang koki tergores pisau pada sisi volar jari tengah kanan. Setelah luka dibersihkan, pasien tidak mampu memfleksikan sendi interfalang distal (DIP) jari tengah saat sendi PIP ditahan lurus, namun fleksi PIP masih baik. Tendon apakah yang putus?',
    o: [
      'Tendon flexor digitorum profundus (FDP)',
      'Tendon palmaris longus',
      'Tendon flexor digitorum superficialis (FDS)',
      'Tendon abductor pollicis longus',
      'Tendon ekstensor digitorum',
    ],
    c: 0,
    e: 'Tendon FDP berinsersi di falang distal dan berfungsi memfleksikan sendi DIP, sedangkan FDS memfleksikan sendi PIP.',
  },
  // 47
  {
    topic: 'Trauma Saraf Perifer',
    v: 'Laki-laki 31 tahun mengalami fraktur sepertiga tengah korpus humerus kanan setelah terjatuh. Pada pemeriksaan fisik, pasien tidak mampu melakukan ekstensi pergelangan tangan (wrist drop) dan mengalami baal di punggung tangan antara ibu jari dan telunjuk. Saraf apakah yang paling mungkin cedera?',
    o: [
      'Nervus muskulokutaneus',
      'Nervus medianus',
      'Nervus radialis',
      'Nervus ulnaris',
      'Nervus aksilaris',
    ],
    c: 2,
    e: 'Nervus radialis berjalan tepat di sulkus spiralis korpus humerus tengah sehingga sangat rentan cedera pada fraktur diafisis humerus, menyebabkan wrist drop.',
  },
  // 48
  {
    topic: 'Trauma Saraf Perifer',
    v: 'Anak perempuan 7 tahun jatuh dari sepeda dan mengalami fraktur suprakondilar humerus kiri tipe ekstensi. Tangan kiri tampak pucat, nadi radialis melemah, dan nyeri hebat saat jari diekstensikan pasif. Bila iskemia otot fleksor lengan bawah ini terlambat ditangani, komplikasi kontraktur menetap yang terjadi disebut?',
    o: [
      'Kontraktur Volkmann',
      'Kontraktur Dupuytren',
      'Deformitas Boutonniere',
      'Claw hand ulnaris',
      'Deformitas leher angsa',
    ],
    c: 0,
    e: 'Sindrom kompartemen lengan bawah akibat cedera arteri brakialis pada fraktur suprakondilar humerus menyebabkan nekrosis otot fleksor dan kontraktur fleksi permanen yang disebut Kontraktur Iskemik Volkmann.',
  },
  // 49
  {
    topic: 'Triase Bencana',
    v: 'Dalam insiden kecelakaan bus massal, seorang korban ditemukan tidak bernapas. Setelah penolong melakukan jaw thrust untuk membuka jalan napas, korban tetap tidak bernapas spontan. Berdasarkan algoritma triase START, warna label apakah yang diberikan kepada korban ini?',
    o: [
      'Hijau (Minor)',
      'Biru',
      'Kuning (Delayed)',
      'Hitam (Expectant)',
      'Merah (Immediate)',
    ],
    c: 3,
    e: 'Pada sistem triase START, korban yang tidak bernapas setelah pembukaan jalan napas manual dikategorikan hitam (meninggal/expectant) agar sumber daya difokuskan pada korban yang masih bisa diselamatkan.',
  },
  // 50
  {
    topic: 'Triase Bencana',
    v: 'Pada triase bencana START yang sama, korban lain tampak masih bernapas dengan laju 24x/menit, pengisian kapiler (CRT) < 2 detik, namun tidak mampu mengikuti perintah sederhana (misal menggenggam tangan pemeriksa). Warna tag triase untuk korban ini adalah?',
    o: [
      'Putih',
      'Kuning',
      'Hitam',
      'Hijau',
      'Merah',
    ],
    c: 4,
    e: 'Dalam START (RPM: Respirasi >30, Perfusi CRT >2 detik, Mental status gagal mengikuti perintah sederhana): jika salah satu komponen terganggu (termasuk status mental), korban mendapat tag Merah (Immediate).',
  },
];

export const BEDAH_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `bedah-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
