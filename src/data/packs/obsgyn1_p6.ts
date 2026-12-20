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
    topic: 'Perdarahan Postpartum (PPH): Definisi & Etiologi "4T"',
    v: 'Perempuan 31 tahun P4A0 baru saja melahirkan bayi 4.100 g secara spontan 30 menit lalu disertai plasenta lahir lengkap. Tiba-tiba darah segar mengalir sangat deras (> 600 mL) disertai tanda awal syok (nadi 118 ×/menit, TD 90/60 mmHg). Pada palpasi abdomen, tinggi fundus uteri setinggi 2 jari di atas pusat dengan konsistensi rahim TERABA LEMBIK TIDAK BERKONTRAKSI. Etiologi tersering (~70–80% seluruh kasus PPH) dan langkah mekanis-farmakologis pertamanya adalah?',
    o: [
      'Atonia uteri; KBI/masase, 2 jalur IV, uterotonika',
      'Inversio uteri; tarik tali pusat segera',
      'Robekan serviks; observasi biarkan saja',
      'Retensio plasenta; lakukan kuretase langsung',
      'Gangguan koagulasi; berikan heparin IV',
    ],
    c: 0,
    e: 'Definisi klasik PPH: perdarahan ≥ 500 mL pervaginam atau ≥ 1.000 mL pada SC (atau kehilangan darah berapapun disertai tanda instabilitas hemodinamik dalam 24 jam pertama = PPH Primer). Atonia uteri (Tone) merupakan penyebab tersering (~75%) dari 4T (Tone, Trauma, Tissue, Thrombin).',
  },
  // 2
  {
    topic: 'Urutan Algoritma Uterotonika & Kompresi pada Atonia Uteri',
    v: 'Pada kasus atonia uteri berat pascamelahirkan normal, dokter telah melakukan masase fundus, mengosongkan kandung kemih, serta memberikan Oksitosin IV 20 IU dalam RL 500 mL, Metilergometrin 0,2 mg IM, Misoprostol 800 µg sublingual/rektal, dan Asam Traneksamat 1 g IV dalam 3 jam pertama, namun perdarahan masih terus merembes deras dan pasien belum di meja operasi. Tindakan tamponade sementara yang sangat efektif menekan dinding kavum uteri dari dalam sambil menyiapkan rujukan/laparotomi adalah?',
    o: [
      'Pemberian obat nifedipin untuk merelaksasi otot rahim',
      'Tamponade balon / KBE-KBI terus hingga operasi B-Lynch',
      'Memasukkan kasa gulung kering 1 lembar lalu pulangkan',
      'Menjahit menutup rapat lubang vagina dari luar saja',
      'Menghentikan seluruh infus cairan kristaloid pasien',
    ],
    c: 1,
    e: 'Tamponade balon intrauterin (Bakri balloon atau modifikasi kondom kateter steril) memberikan tekanan hidrostatik ke dalam dinding endometrium untuk menghentikan perdarahan sinus vena miometrium dan sangat efektif menyelamatkan nyawa sebelum/pengganti bedah B-Lynch/ligasi arteri uterina/hipogastrika.',
  },
  // 3
  {
    topic: 'PPH Trauma: Robekan Jalan Lahir (Laserasi Serviks/Vagina Saat Kontraksi Baik)',
    v: 'Ibu P1A0 baru saja melahirkan bayi 3.600 g dengan bantuan ekstraksi vakum, plasenta lahir utuh lengkap. Lima belas menit kemudian darah merah terang terus mengalir deras dari vagina. Saat diperiksa di perut, fundus uteri teraba KERAS BULAT BERKONTRAKSI BAIK 2 jari di bawah pusat! Penyebab paling mungkin dan tindakan segera yang wajib dilakukan adalah?',
    o: [
      'Retensio plasenta total; lakukan plasenta manual',
      'Koagulopati kongenital pasti akibat faktor VIII',
      'Trauma jalan lahir; eksplorasi inspekulo & jahit',
      'Atonia uteri berat; beri oksitosin 80 IU lagi tanpa cek',
      'Karsinoma serviks stadium lanjut berdarah',
    ],
    c: 2,
    e: 'Jika uterus berkontraksi KERAS dengan baik dan plasenta telah dipastikan lahir lengkap utuh, namun darah merah segar tetap mengalir deras, hampir pasti sumbernya adalah TRAUMA robekan serviks atau robekan vagina dalam yang wajib dieksplorasi dengan spekulum dan dijahit.',
  },
  // 4
  {
    topic: 'Derajat Robekan Perineum (Klasifikasi Sultan / ACOG)',
    v: 'Setelah melahirkan bayi cukup bulan, pemeriksaan robekan perineum menemukan laserasi yang mengenai kulit perineum, mukosa vagina, otot-otot perineum transversus (bulbokavernosus), DAN merobek lebih dari 50% ketebalan otot sfingter ani eksterna (EAS), namun otot sfingter ani interna dan mukosa rektum masih utuh. Klasifikasi derajat robekan perineum dan cara penanganannya adalah?',
    o: [
      'Derajat I; cukup kompres tanpa perlu dijahit',
      'Derajat II; jahit biasa tanpa cek sfingter',
      'Fistula rektovaginalis bawaan kongenital',
      'Derajat IIIb; jahit sfingter di OK + antibiotik',
      'Derajat IV dengan robekan mukosa rektum',
    ],
    c: 3,
    e: 'Derajat robekan perineum: I (mukosa vagina/kulit saja), II (otot perineum, sfingter ani utuh), III (mengenai sfingter ani: IIIa <50% EAS, IIIb >50% EAS, IIIc sampai IAS), IV (menembus epitel/mukosa rektum). Derajat III–IV wajib rekonstruksi sfingter teliti + antibiotik + laksatif untuk mencegah inkontinensia alvi.',
  },
  // 5
  {
    topic: 'Retensio Plasenta vs Sisa Plasenta (Tissue)',
    v: 'Seorang ibu P2A0 baru melahirkan bayi 35 menit lalu. Penolong telah memberikan Oksitosin 10 IU IM pada menit pertama serta mengulangi 10 IU IM di menit ke-15 dan melakukan PTT berkala, namun plasenta masih BELUM LAHIR (> 30 menit pasca kelahiran bayi) dan kini tampak darah mulai merembes keluar dari vagina. Diagnosis dan tindakan definitifnya adalah?',
    o: [
      'Retensio plasenta; infus, antibiotik, plasenta manual',
      'Lakukan tindakan kuretase tumpul di pembukaan 1 cm',
      'Berikan obat tokolitik nifedipin untuk relaksasi',
      'Tunggu hingga 6 jam lagi sampai plasenta keluar sendiri',
      'Tarik tali pusat sekuat mungkin hingga plasenta putus',
    ],
    c: 0,
    e: 'Retensio plasenta (> 30 menit pasca bayi lahir dengan MAK III) ditangani dengan Manual Plasenta secara lembut dan aseptik setelah analgesia/antibiotik profilaksis; jika saat eksplorasi tangan tidak ditemukan bidang pembelahan karena menempel erat di miometrium (akreta), jangan memaksa melepaskan!',
  },
  // 6
  {
    topic: 'PPH Sekunder (Late Postpartum Hemorrhage)',
    v: 'Perempuan 29 tahun datang ke IGD hari ke-11 pascapersalinan normal karena tiba-tiba keluar perdarahan merah segar bergumpal cukup banyak sejak tadi pagi disertai demam subfebris 37,9°C, bau lokia agak menyengat, dan uterus masih teraba agak besar lunak di pertengahan simfisis-pusat (subinvolusi uteri). Dua penyebab utama PPH sekunder (> 24 jam hingga 6–12 minggu pascapersalinan) dan tindakan konfirmasinya adalah?',
    o: [
      'Sisa plasenta; USG, antibiotik, kuretase',
      'Hiperemesis gravidarum awitan lambat',
      'Atonia uteri primer pada menit ke-5 pascasalin',
      'Robekan selaput himen superfisial ringan',
      'Karsinoma ovarium lanjut dan apendisitis akut',
    ],
    c: 0,
    e: 'PPH sekunder (24 jam–12 minggu pascasalin) tersering akibat tertinggalnya fragmen kotiledon plasenta dan/atau infeksi endometritis yang menghambat involusi uterus; USG menyingkirkan sisa plasenta sebelum kuretase lembut dengan perlindungan antibiotik dan uterotonika.',
  },
  // 7
  {
    topic: 'Inversio Uteri Akut (Kegawatan Paling Nyeri & Syok Neurogenik)',
    v: 'Seorang ibu baru melahirkan bayi pertama dan asisten melakukan tarikan tali pusat yang terlalu kuat sementara uterus masih lembek belum berkontraksi dan mendorong fundus dari atas. Seketika ibu menjerit kesakitan luar biasa, TD langsung anjlok ke 65/40 mmHg (syok neurogenik-hemoragik berat), tidak teraba sama sekali fundus uteri di palpasi abdomen ("dimpling/kosong di perut"), dan tampak massa daging bulat berwarna merah gelap berdarah menonjol keluar dari vagina dengan plasenta masih menempel di permukaannya! Tindakan penyelamatan nyawa paling cepat adalah?',
    o: [
      'Cabut plasenta di luar lalu suntik oksitosin dosis besar',
      'Pulangkan pasien ke rumah dengan resep antibiotik',
      'Jangan lepas plasenta/uterotonika; reposisi manual dulu',
      'Pasang kateter balon tepat di atas massa terbalik',
      'Tarik massa rahim ke bawah dan potong di vagina',
    ],
    c: 2,
    e: 'Inversio uteri akut (fundus tak teraba di abdomen + massa merah menonjol keluar vagina + syok berat disproporsional) terjadi akibat tarikan tali pusat pada rahim atonik. Reposisi manual segera (manuver Johnson) sebelum cincin serviks mengonstriksi; lepaskan plasenta dan berikan uterotonika HANYA SETELAH uterus kembali ke rongga abdomen agar tidak terjadi atonia/perdarahan ulang.',
  },
  // 8
  {
    topic: 'Hematoma Jalan Lahir (Hematoma Vulva / Vagina / Paravaginal)',
    v: 'Ibu P1A0 4 jam pasca melahirkan normal dengan episiotomi mengeluh NYERI HEBAT berdenyut di area vulva/bokong kanan yang makin tak tertahankan dan sulit kencing, disertai nadi naik 116 ×/menit, TD 95/60 mmHg, pucat, padahal perdarahan yang keluar dari vagina tampak sangat sedikit dan uterus berkontraksi keras di bawah pusat! Pemeriksaan perineum menemukan pembengkakan tegang berwarna ungu kebiruan berukuran 9 cm di labium kanan hingga meluas ke vagina. Penanganannya adalah?',
    o: [
      'Resusitasi, insisi di OK, evakuasi bekuan, ligasi',
      'Pasang kondom kateter balon di dalam rongga kavum uteri',
      'Lakukan tindakan kuretase tajam pada rongga rahim',
      'Berikan infus oksitosin intravena dalam dosis tinggi',
      'Beri parasetamol oral dan kompres hangat karena darah sedikit',
    ],
    c: 0,
    e: 'Nyeri perineal/rektal ekstrem disertai tanda hipovolemia tersembunyi tanpa darah luar maupun atonia uteri khas untuk hematoma vulva/paravaginal/retroperitoneal; hematoma besar/progresif wajib dievakuasi bedah, hemostasis, dan tamponade.',
  },
  // 9
  {
    topic: 'Emboli Cairan Ketuban (Amniotic Fluid Embolism / AFE)',
    v: 'Ibu G3P2A0 sedang dalam persalinan kala I akhir atau baru saja melahirkan mendadak mengalami sesak napas akut berat, sianosis, penurunan kesadaran kejang/henti jantung mendadak (kolaps kardiovaskular berat dalam beberapa menit), diikuti perdarahan hebat mengalir tak berhenti dari seluruh luka suntikan dan vagina akibat DIC berat! Diagnosis sindrom katastrofik berangka kematian tinggi yang hanya ditangani resusitasi suportif agresif segera (CPR, intubasi, vasopresor, transfusi masif 1:1:1, melahirkan bayi segera jika masih in utero) adalah?',
    o: [
      'Atonia uteri ringan saja',
      'Mastitis akut',
      'Serangan panik ringan',
      'Endometritis nifas',
      'Emboli Cairan Ketuban',
    ],
    c: 4,
    e: 'AFE adalah reaksi anafilaktoid sistemik akibat masuknya cairan ketuban/antigen janin ke sirkulasi maternal melalui laserasi vena endoserviks/uterus, menimbulkan trias mendadak: kolaps kardiorespirasi/hipoksia + gangguan kesadaran/kejang + koagulopati DIC fulminan.',
  },
  // 10
  {
    topic: 'Endometritis Postpartum (Infeksi Nifas Terpenting)',
    v: 'Perempuan 26 tahun hari ke-4 pasca Seksio Sesarea darurat setelah ketuban pecah lama 24 jam datang dengan demam tinggi 39°C, menggigil, nyeri hebat perut bagian bawah, fundus uteri masih tinggi terasa lunak dan SANGAT NYERI TEKAN, serta lokia berwarna keruh-kecokelatan berbau sangat busuk. Diagnosis dan regimen antibiotik standar emas (gold standard) untuk infeksi polimikrobial aerob-anaerob ini adalah?',
    o: [
      'Endometritis; Klindamisin-Gentamisin',
      'ISK ringan; fosfomisin oral tunggal',
      'Endometriosis; pil KB kombinasi',
      'Mastitis laktasi; kloksasilin oral',
      'Bendungan ASI; kompres hangat saja',
    ],
    c: 0,
    e: 'Faktor risiko terbesar endometritis nifas adalah SC darurat (terutama pasca ketuban pecah lama/VT berulang). Gejala khas: demam pascasalin (> 24 jam pertama), nyeri tekan uterus, subinvolusi, dan lokia berbau busuk; regimen klasik pilihan adalah Klindamisin + Gentamisin IV.',
  },
  // 11
  {
    topic: 'Involusi Uteri Normal & Karakteristik Lokia Pascasalin',
    v: 'Seorang ibu nifas normal kontrol pada hari ke-6 pascapersalinan. Secara fisiologis, tinggi fundus uteri pada hari ke-6 hingga ke-7 berada sekitar pertengahan simfisis-pusat (dan tidak teraba lagi di atas simfisis pada hari ke-10–14), sementara cairan nifas (lokia) berubah warna bertahap. Urutan perubahan normal lokia sejak hari pertama hingga minggu ke-3 pascasalin adalah?',
    o: [
      'Lokia Purulenta → Rubra → Hijau',
      'Tidak ada lokia pada ibu menyusui',
      'Lokia Rubra → Lokia Serosa → Lokia Alba',
      'Alba (hari 1–3) → Rubra (hari 4–10) → Serosa (> 10 hari)',
      'Lokia Serosa → Rubra → Hitam',
    ],
    c: 2,
    e: 'Lokia Rubra (merah: darah + trofoblas/desidua, 3–4 hari), Serosa (pink-kecokelatan, hingga ~10 hari), Alba (putih krem, minggu ke-2 s/d 4–6); lokia berbau busuk atau kembalinya perdarahan rubra segar deras setelah minggu pertama menandakan infeksi atau sisa plasenta.',
  },
  // 12
  {
    topic: 'Bendungan Payudara (Breast Engorgement) vs Mastitis vs Abses Payudara',
    v: 'Ibu nifas hari ke-4 pascamelahirkan mengeluh KEDUA payudaranya terasa penuh, tegang, hangat, sedikit nyeri, dan agak demam subfebris (37,7°C) sejak semalam, tanpa area kulit merah berbentuk baji terlokalisasi maupun benjolan fluktuatif, dan bayi belum optimal menyusu sejak lahir. Diagnosis dan penanganannya yang tepat adalah?',
    o: [
      'Kanker payudara inflamatorik agresif',
      'Bendungan ASI; terus menyusui, kompres hangat-dingin',
      'Mastitis infektif berat; stop menyusui selamanya',
      'Endometritis pascapersalinan lanjut',
      'Abses payudara bilateral; insisi drainase keduanya',
    ],
    c: 1,
    e: 'Breast engorgement khas bilateral pada hari ke-3–5 pascasalin akibat kongesti vaskular-limfatik dan produksi ASI penuh yang kurang terkosongkan; diatasi pengosongan ASI efektif (menyusui sering), kompres hangat/dingin, dan analgesik tanpa antibiotik.',
  },
  // 13
  {
    topic: 'Mastitis Laktasi vs Abses Payudara',
    v: 'Ibu menyusui minggu ke-3 pascasalin mengeluh demam tinggi 39°C menggigil, malaise seperti flu, dan nyeri tajam di payudara KANAN saja disertai area kemerahan berbentuk baji/segitiga yang panas, bengkak, dan nyeri tekan di kuadran luar atas, tanpa fluktuasi pus. Penyebab tersering dan tata laksana yang benar adalah?',
    o: [
      'Galaktokel; biopsi eksisi',
      'Candida albicans; hentikan menyusui permanen dan beri flukonazol saja',
      'Bendungan fisiologis; tanpa antibiotik',
      'Mastitis akut; jangan hentikan menyusui',
      'Abses payudara; langsung mastektomi',
    ],
    c: 3,
    e: 'Mastitis infektif bersifat unilateral (eritema berbentuk baji + demam > 38,5°C) paling sering oleh S. aureus; pengosongan payudara terus-menerus (tetap menyusui AMAN dan krusial!) ditambah antibiotik anti-stafilokokus merupakan terapi utama. Bila sudah terbentuk benjolan berfluktuasi (Abses Payudara), dilakukan aspirasi jarum berulang dipandu USG atau insisi drainase + antibiotik!',
  },
  // 14
  {
    topic: 'Putus ASI / Supresi Laktasi pada Kematian Bayi / Ibu HIV (Bila Diindikasikan)',
    v: 'Seorang ibu mengalami IUFD pada usia kehamilan 36 minggu dan ingin menghentikan produksi ASI yang membuat payudaranya sangat nyeri membengkak. Selain bra penyangga ketat, kompres dingin, dan analgesik (serta hindari stimulasi/pemompaan berlebih), obat agonis dopamin yang menekan sekresi prolaktin secara efektif bila diperlukan secara medis (kontraindikasi pada hipertensi/preeklampsia!) adalah?',
    o: [
      'Estrogen dosis toksik',
      'Domperidon (meningkatkan prolaktin dan ASI)',
      'Oksitosin nasal spray',
      'Metoklopramid',
      'Kabergolin atau Bromokriptin',
    ],
    c: 4,
    e: 'Dopamin hipotalamus menghambat sekresi prolaktin secara tonik; agonis dopamin (Kabergolin lebih disukai daripada bromokriptin) menekan laktasi secara efektif bila secara klinis dibutuhkan (kontraindikasi pada hipertensi/preeklampsia/penyakit jantung katup), sedangkan antagonis dopamin seperti metoklopramid/domperidon bekerja sebagai galaktagog!',
  },
  // 15
  {
    topic: 'Tromboflebitis Pelvis Septik (Septic Pelvic Thrombophlebitis)',
    v: 'Perempuan pasca Seksio Sesarea yang didiagnosis endometritis telah mendapat antibiotik penuh Klindamisin + Gentamisin (+ Ampisilin) selama 5 hari, namun demam tinggi berpola naik-turun ("picket-fence fever" hingga 39,5°C setiap sore-malam) tetap berlangsung meskipun nyeri uterus membaik, kondisi umum tampak relatif tidak terlalu toksik di antara demam, dan tidak ditemukan abses panggul atau infeksi luka operasi pada USG/CT. Diagnosis yang paling khas dan terapi tambahannya adalah?',
    o: [
      'Endometritis nifas akibat infeksi virus ringan',
      'Abses payudara profunda tersembunyi bilateral',
      'Malaria vivax tanpa riwayat bepergian ke endemis',
      'Tromboflebitis pelvis septik; heparin',
      'Reaksi alergi berat terhadap infus oksitosin',
    ],
    c: 3,
    e: 'Demam "picket-fence" persisten > 3–5 hari setelah terapi antibiotik adekuat pada endometritis pasca-SC tanpa temuan abses yang jelas sangat khas untuk tromboflebitis pelvis septik; respons cepat terhadap penambahan antikoagulasi (heparin/LMWH) menegakkan diagnosis sekaligus menyembuhkan.',
  },
  // 16
  {
    topic: 'Gangguan Mood Postpartum: Baby Blues vs Depresi Postpartum vs Psikosis Postpartum',
    v: 'Ibu P1A0 hari ke-5 pascamelahirkan tampak sering menangis tiba-tiba tanpa sebab jelas, mudah tersinggung, cemas merasa belum becus mengurus bayi, dan sulit tidur saat malam, namun ia masih mampu merawat bayinya dengan baik, tidak punya pikiran membahayakan diri atau bayinya, dan tidak ada waham maupun halusinasi. Kondisi ringan yang dialami ~50–80% ibu baru melahirkan ini adalah?',
    o: [
      'Demensia vaskular awitan sangat dini pada ibu',
      'Skizofrenia paranoid awitan mendadak pascasalin',
      'Delirium septik berat akibat infeksi luka jahitan',
      'Postpartum blues; edukasi & observasi',
      'Psikosis postpartum berat dengan gejala waham',
    ],
    c: 3,
    e: 'Spektrum mood nifas: (1) Baby blues (hari 3–14, ringan, swasirna dengan dukungan sosial); (2) Depresi postpartum (> 2 minggu, menetap, anhedonia, rasa bersalah berat → psikoterapi ± SSRI sertralin aman menyusui); (3) Psikosis postpartum (muncul cepat < 2–4 minggu, waham/halusinasi terhadap bayi, risiko infanticide/bunuh diri → rawat inap psikiatri darurat & pisahkan sementara pengawasan bayi!).',
  },
  // 17
  {
    topic: 'Kontrasepsi Metode Amenorea Laktasi (MAL / LAM)',
    v: 'Seorang ibu yang baru melahirkan 6 minggu lalu ingin menggunakan kontrasepsi alami Metode Amenorea Laktasi (MAL) sebelum memilih metode jangka panjang. Agar efektivitas proteksi kehamilan MAL tetap setinggi ~98%, TIGA syarat mutlak yang semuanya HARUS terpenuhi sekaligus adalah?',
    o: [
      'Amenorea nifas, menyusui eksklusif penuh, bayi < 6 bln',
      'Bayi sudah minum susu formula rutin 3 kali sehari',
      'Bayi di bawah 2 tahun, sudah MPASI, dan ibu sudah haid',
      'Cukup tidak pernah berhubungan intim dengan suami saja',
      'Ibu menyusui hanya malam hari dan usia bayi 10 bulan',
    ],
    c: 0,
    e: 'Metode Amenorea Laktasi (MAL) efektif mencegah ovulasi (~98%) hanya jika ketiga syarat terpenuhi bersamaan: (1) Belum haid lagi, (2) ASI eksklusif penuh (frekuensi tinggi siang-malam), dan (3) Bayi berusia < 6 bulan. Begitu salah satu syarat gagal, segera pakai kontrasepsi tambahan (seperti pil progestin/IUD/implan).',
  },
  // 18
  {
    topic: 'Pemilihan Kontrasepsi Hormonal pada Ibu Menyusui',
    v: 'Ibu menyusui eksklusif usia 6 minggu pascapersalinan datang ke puskesmas ingin memakai kontrasepsi yang sangat efektif namun TIDAK mengurangi volume produksi ASI-nya. Pilihan kontrasepsi hormonal yang aman untuk ibu menyusui mulai 6 minggu postpartum (atau segera setelah bersalin pada yang non-estrogen) adalah?',
    o: [
      'Pil KB Kombinasi pada minggu ke-3 pascasalin',
      'Semua hormon dilarang seumur hidup selama menyusui',
      'Koyo/patch kontrasepsi kombinasi estrogen',
      'Pil darurat estrogen dosis tinggi tiap minggu',
      'Kontrasepsi khusus progestin saja serta AKDR/IUD',
    ],
    c: 4,
    e: 'Komponen estrogen pada pil KB kombinasi menurunkan suplai ASI dan meningkatkan risiko tromboemboli vena di masa nifas dini (WHO MEC kategori 4 pada < 6 minggu menyusui). Progestin saja (minipil, DMPA, implan) dan IUD aman serta tidak mengganggu laktasi.',
  },
  // 19
  {
    topic: 'Atonia Uteri & Kompresi Bimanual Interna (KBI) vs Eksterna (KBE)',
    v: 'Pada teknik Kompresi Bimanual Interna (KBI) untuk menghentikan perdarahan masif atonia uteri sementara menunggu asisten menyiapkan cairan/uterotonika di fasilitas dasar, posisi kedua tangan penolong yang benar adalah?',
    o: [
      'Menekan perut di daerah epigastrium lambung',
      'Kedua tangan menekan kuat otot betis ibu',
      'Satu tangan menarik serviks ke luar vagina',
      'Memasukkan kedua tangan ke dalam rektum',
      'Kepalan di forniks anterior jepit uterus',
    ],
    c: 4,
    e: 'Kompresi Bimanual Interna (KBI) menjepit uterus antara kepalan tangan di forniks anterior vagina dan telapak tangan luar di belakang dinding posterior fundus uteri untuk menutup pembuluh spiralis miometrium yang terbuka selama ~5 menit hingga kontraksi menetap.',
  },
  // 20
  {
    topic: 'Atonia Uteri pada Pasien Asma Berat (Kontraindikasi Karboprost)',
    v: 'Seorang ibu penderita ASMA BRONKIAL berat (juga hipertensi ringan) mengalami atonia uteri yang gagal membaik dengan Oksitosin dosis awal. Di rumah sakit tersedia tiga obat uterotonika lini kedua: Metilergometrin, Misoprostol (prostaglandin E1), dan Karboprost (prostaglandin F2-alfa / 15-metil PGF2α). Obat uterotonika lini kedua manakah yang KONTRAINDIKASI pada penderita asma aktif karena memicu bronkospasme hebat?',
    o: [
      'Asam traneksamat intravena perlahan',
      'Misoprostol per rektal dosis terapi',
      'Oksitosin infus intravena lambat',
      'Karboprost (asma kontraindikasi)',
      'Resusitasi cairan Ringer Laktat hangat',
    ],
    c: 3,
    e: 'Kontraindikasi spesifik uterotonika wajib diingat: Metilergometrin dihindari pada Hipertensi/Preeklampsia/Penyakit Jantung; Karboprost (PGF2α) dihindari pada Asma aktif (bronkospasme berat); Oksitosin dan Misoprostol aman pada hipertensi maupun asma (perhatikan hipotensi/takikardia bila oksitosin bolus IV cepat tak diencerkan!).',
  },
  // 21
  {
    topic: 'Penggunaan Oksitosin IV yang Aman (Hindari Bolus Cepat Tanpa Encer)',
    v: 'Mengapa pada penatalaksanaan PPH atau sesudah kelahiran bayi pada SC, Oksitosin TIDAK boleh disuntikkan secara bolus intravena cepat (IV push 10–20 IU sekaligus tanpa pengenceran)?',
    o: [
      'Bolus IV picu vasodilatasi, hipotensi berat & henti jantung',
      'Karena oksitosin merusak ginjal dalam waktu 1 menit',
      'Karena menyebabkan pembekuan darah spontan di arteri otak',
      'Karena oksitosin menyebabkan krisis hipertensi mendadak',
      'Karena oksitosin hanya aman diberikan lewat oral',
    ],
    c: 0,
    e: 'Oksitosin memiliki efek relaksasi otot polos vaskular jika masuk bolus IV cepat sehingga memicu hipotensi tajam mendadak, selain kemiripan struktural dengan vasopresin/ADH (retensi air dan hiponatremia pada infus dekstrosa dosis besar berkepanjangan).',
  },
  // 22
  {
    topic: 'Fistula Obstetrik (Vesikovaginal) Pasca Partus Macet Terlantar',
    v: 'Perempuan 21 tahun dirujuk dari daerah terpencil 10 hari setelah mengalami persalinan macet berlangsung 3 hari di rumah sebelum akhirnya bayi lahir mati. Kini pasien mengeluh air kencing terus-menerus mengalir keluar membasahi kain lewat vagina tanpa henti baik siang maupun malam tanpa sensasi ingin berkemih. Diagnosis komplikasi iskemia nekrosis tekanan kepala janin antara dinding buli dan vagina ini serta uji diagnostik sederhananya adalah?',
    o: [
      'Infeksi saluran kemih; kultur urin pagi',
      'Fistula Vesikovaginal; uji metilen biru',
      'Inkontinensia stres; latihan senam Kegel',
      'Sistokel kompartemen anterior derajat I',
      'Infeksi endometritis pascamelahirkan',
    ],
    c: 1,
    e: 'Partus macet lama menekan septum vesikovaginal terhadap simfisis memicu nekrosis iskemik dan pembentukan fistula vesikovaginal beberapa hari-minggu pascapersalinan; uji 3-tampon metilen biru membedakan fistula vesikovaginal (tampon bawah biru), ureterovaginal (basah jernih tak biru), dan inkontinensia stres.',
  },
  // 23
  {
    topic: 'Sindrom Sheehan (Nekrosis Hipofisis Pascaperdarahan Masif)',
    v: 'Perempuan 32 tahun datang 6 bulan setelah melahirkan anak terakhirnya yang sempat mengalami syok perdarahan postpartum berat hingga butuh transfusi 6 kantong darah. Ia mengeluh sejak melahirkan ASI-nya TIDAK PERNAH KELUAR SAMA SEKALI untuk menyusui bayinya, sampai sekarang tidak pernah haid kembali (amenorea), rambut ketiak dan pubis rontok, mudah kedinginan, lesu, dan hipotensi. Kelainan endokrin ini terjadi akibat?',
    o: [
      'Tumor prolaktinoma yang sangat besar',
      'Sindrom Asherman',
      'Sindrom Sheehan',
      'Penyakit Graves',
      'Hiperprolaktinemia',
    ],
    c: 2,
    e: 'Hipertrofi laktotrof hipofisis anterior saat hamil meningkatkan kebutuhan oksigen sehingga sangat rentan infark iskemik saat syok PPH berat (Sindrom Sheehan): gejala tersering paling awal adalah gagal laktasi (agalaktia) + amenorea + hipotiroid + insufisiensi adrenal.',
  },
  // 24
  {
    topic: 'Infeksi Luka Operasi Seksio Sesarea & Dehisensi Luka',
    v: 'Perempuan obesitas hari ke-7 pasca Seksio Sesarea datang dengan demam 38,4°C dan nyeri tajam di bekas sayatan perut bagian bawah. Tampak tepi luka insisi Pfannenstiel kemerahan meluas > 2 cm, hangat, bengkak, dan keluar cairan nanah purulen keruh dari sudut luka saat ditekan ringan, sementara fasia di bawahnya masih utuh. Langkah tata laksana luka infeksi yang paling tepat adalah?',
    o: [
      'Tutup rapat plester kedap air baru tanpa membuka luka',
      'Buka jahitan area pus untuk drainase & rawat terbuka',
      'Berikan salep kortikosteroid topikal di atas jahitan',
      'Tindakan operasi histerektomi subtotal secepatnya',
      'Langsung jahit ulang mati luka di atas nanah tanpa bersih',
    ],
    c: 1,
    e: 'Abses luka insisi superfisial membutuhkan drainase pus dengan membuka jahitan lokal + irigasi/debridemen jaringan nekrotik dan perawatan luka berkala (antibiotik tidak akan menyembuhkan koleksi pus yang tertutup tanpa drainase); pastikan mengevaluasi keutuhan fasia atau nekrotikans fasia!',
  },
  // 25
  {
    topic: 'Pencegahan & Penilaian Risiko Tromboemboli Vena (DVT/PE) Pascasalin',
    v: 'Perempuan 36 tahun dengan obesitas (IMT 36 kg/m²), preeklampsia berat, dan baru saja menjalani Seksio Sesarea darurat disertai PPH (mendapat transfusi darah) berada pada masa nifas hari ke-2 dengan mobilitas terbatas. Dibanding masa kehamilan sendiri, risiko terjadinya trombosis vena dalam dan emboli paru per hari justru PALING TINGGI kapan, serta intervensinya pada risiko tinggi pasca-SC adalah?',
    o: [
      'Puncak risiko nifas 1–6 mgg; mobilisasi & LMWH 7–14 hr',
      'Berikan Warfarin di ruang pulihan menit ke-10 segera',
      'Berikan suplemen estrogen oral dosis tinggi harian',
      'Wajib tirah baring total 30 hari tanpa turun ranjang',
      'Risiko VTE menghilang menjadi nol detik plasenta lahir',
    ],
    c: 0,
    e: 'Risiko emboli paru/DVT mencapai puncak tertinggi pada masa nifas awal (terutama pasca SC darurat + obesitas + imobilisasi/PPH); mobilisasi dini dan tromboprofilaksis LMWH (setelah hemostasis tercapai) sangat menurunkan kematian maternal akibat emboli paru.',
  },
  // 26
  {
    topic: 'Kontrol Tekanan Darah Nifas & Pilihan Obat Aman Menyusui',
    v: 'Seorang ibu nifas dengan hipertensi gestasional/kronis pascamelahirkan masih memiliki TD 152/96 mmHg dan sedang menyusui bayinya secara eksklusif. Obat antihipertensi oral yang paling aman dan kompatibel dengan laktasi (sementara Metildopa sebaiknya dihindari pascapersalinan karena risiko memicu depresi postpartum!) adalah?',
    o: [
      'Diuretik furosemid dosis tinggi tunggal yang mengeringkan ASI',
      'Nifedipin LA, labetalol, atau ACE inhibitor',
      'Spironolakton dosis besar sebagai lini pertama',
      'Atenolol dosis tinggi',
      'Metildopa dosis tinggi sebagai pilihan terbaik postpartum',
    ],
    c: 1,
    e: 'Pentingnya transisi obat antihipertensi pascasalin: Enalapril/Kaptopril dan Nifedipin/Labetalol aman bagi bayi menyusu (kecuali bayi prematur berat/gangguan ginjal tertentu); Metildopa yang populer saat hamil sebaiknya diganti setelah melahirkan karena berkaitan dengan depresi postpartum.',
  },
  // 27
  {
    topic: 'Tanda Bahaya Neonatus Awal & Infeksi Tali Pusat (Omfalitis)',
    v: 'Ibu nifas membawa bayinya yang berusia 6 hari karena tali pusatnya tampak basah berbau busuk bernanah dan kulit dinding perut di sekitar pangkal pusar (periumbilikal) tampak merah bengkak meluas > 1 cm disertai demam 38,5°C dan bayi malas menyusu. Diagnosis kegawatan neonatus berisiko sepsis/fasciitis nekrotikans ini dan tindakannya adalah?',
    o: [
      'Tutup rapat dengan plester kedap udara setiap hari',
      'Cukup teteskan ASI di pusar bayi selama di rumah',
      'Gunakan kompres alkohol terus-menerus di rumah',
      'Bersihkan di rumah pakai bedak tabur atau ramuan daun',
      'Omfalitis; rawat inap & antibiotik IV spektrum luas',
    ],
    c: 4,
    e: 'Kemerahan dinding perut di sekitar pangkal tali pusat dengan pus/bau dan gejala sistemik adalah Omfalitis yang mudah menyebar lewat vena umbilikalis ke hati/sepsis neonatorum; butuh rawat inap & antibiotik IV segera.',
  },
  // 28
  {
    topic: 'Pemilihan Penjahitan Laserasi Perineum Derajat I & II',
    v: 'Pada penjahitan robekan perineum derajat II (mengenai mukosa vagina, kulit perineum, dan otot perineum tanpa mengenai sfingter ani), benang dan teknik penjahitan standar yang paling dianjurkan WHO/RCOG karena mengurangi nyeri perineum dan tidak perlu lepas jahitan adalah?',
    o: [
      'Benang sutra tidak terserap jahit simpul ketat',
      'Benang sintetik absorbable jahit jelujur tiap lapis',
      'Menggunakan kawat baja bedah standar ortopedi',
      'Membiarkan robekan derajat II terbuka tanpa jahitan',
      'Menggunakan stapler logam kulit di mukosa vagina',
    ],
    c: 1,
    e: 'Teknik jelujur kontinu dengan benang sintetik terserap (Poliglaktin 2-0/3-0) dari apeks robekan mukosa vagina (1 cm di atas puncak agar pembuluh retraksi terjahit!), otot perineum, dan subkutikuler kulit memberikan penyembuhan optimal dengan nyeri pascasalin paling minimal.',
  },
  // 29
  {
    topic: 'Kegawatan Nifas: Koagulopati (Thrombin) akibat Solusio Plasenta / Kematian Janin Lama',
    v: 'Seorang ibu baru melahirkan janin yang mengalami solusio plasenta berat dan mengalami perdarahan postpartum terus-menerus berwarna encer yang tidak mau membeku membentuk gumpalan di wadah ginjal bahkan setelah rahim berkontraksi keras dan tidak ada robekan jalan lahir. Lab: trombosit 48.000/µL, PT/aPTT sangat memanjang, fibrinogen 65 mg/dL (< 100–200 mg/dL), dan D-dimer sangat tinggi. Diagnosis komponen 4T dan transfusi spesifik untuk menormalkan fibrinogen adalah?',
    o: [
      'Retensio sisa plasenta di kavum uteri',
      'Berikan heparin dosis penuh saat berdarah',
      'Hanya berikan injeksi vitamin K oral',
      'Atonia uteri; beri oksitosin IM ulang',
      'DIC obstetrik; PRC, FFP, dan Kriopresipitat',
    ],
    c: 4,
    e: 'Pada DIC obstetrik (solusio berat, AFE, sepsis, retensi janin mati lama), kadar fibrinogen turun cepat di bawah ambang kritis (< 200 mg/dL); Kriopresipitat (kaya fibrinogen, faktor VIII, vWF, XIII) atau konsentrat fibrinogen + FFP + trombosit + PRC wajib diberikan segera.',
  },
  // 30
  {
    topic: 'Peran Vitamin A Nifas & Tablet Tambah Darah Pascasalin',
    v: 'Dalam pelayanan kunjungan nifas (KF1–KF4) program kesehatan ibu di Indonesia bagi ibu baru melahirkan yang tidak anemia berat namun berasal dari daerah endemik/populasi umum, dua suplementasi mikronutrien program nasional pada masa nifas yang masih/lazim diberikan meliputi?',
    o: [
      'Injeksi vitamin K untuk ibu selama 40 hari',
      'Antibiotik profilaksis oral 40 hari semua nifas',
      'Tablet Tambah Darah 1×/hari selama 40–42 hari',
      'Suplemen hormon estrogen tinggi selama 40 hari',
      'Kortikosteroid prednison dosis tinggi 1 bulan',
    ],
    c: 2,
    e: 'Suplementasi zat besi-folat selama minimal 40 hari (6–12 minggu) pascapersalinan mencegah anemia postpartum dan kelelahan ibu menyusui (edukasi jadwal kunjungan nifas Kemenkes KF1: 6 jam–2 hari, KF2: 3–7 hari, KF3: 8–28 hari, KF4: 29–42 hari).',
  },
  // 31
  {
    topic: 'Masalah Menyusui: Puting Lecet (Cracked Nipples) & Sariawan Jamur Payudara',
    v: 'Ibu menyusui minggu ke-2 mengeluh kedua putingnya nyeri perih lecet dan berdarah setiap kali mulai menyusui bayi. Saat diamati, bayi hanya mengisap ujung puting dengan bibir menekuk ke dalam tanpa memasukkan sebagian besar areola bawah. Penyebab tersering puting lecet dan solusinya adalah?',
    o: [
      'Cuci puting dengan alkohol 70% dan sabun keras tiap habis ASI',
      'Berikan antibiotik intravena dosis penuh selama 14 hari',
      'ASI ibu beracun; langsung hentikan dan ganti susu formula',
      'Salah posisi/perlekatan; perbaiki teknik & cek lidah',
      'Lakukan tindakan insisi bedah pada kedua puting payudara',
    ],
    c: 3,
    e: 'Mayoritas (> 90%) nyeri dan puting lecet disebabkan teknik perlekatan yang kurang tepat (juga memicu stasis ASI → mastitis); perbaikan latch merupakan intervensi kuratif terpenting tanpa menghentikan menyusui (jika terdapat bercak putih di mulut bayi & nyeri menusuk di payudara curigai infeksi Candida → obati keduanya dengan Nistatin bayi + Mikonazol krim puting ibu!).',
  },
  // 32
  {
    topic: 'Kontraindikasi Medis Menyusui (Kapan Ibu TIDAK Boleh Menyusui?)',
    v: 'Sebagian besar ibu (termasuk ibu dengan mastitis, demam biasa, Hepatitis B setelah bayi diberi HBIG+HB0, atau TB paru sensitif obat setelah ≥ 2 minggu OAT/memakai masker) TETAP dianjurkan menyusui. Kondisi ibu atau bayi manakah yang merupakan KONTRAINDIKASI SEJATI menyusui ASI langsung?',
    o: [
      'Ibu nifas pasca persalinan secara operasi Seksio Sesarea',
      'Galaktosemia, kemoterapi aktif, HTLV-1, atau HIV (AFASS)',
      'Ibu Hepatitis B yang bayinya sudah mendapat HBIG dan HB0',
      'Ibu menyusui dengan mastitis ringan tanpa abses payudara',
      'Ibu menyusui dengan flu biasa atau demam nifas ringan',
    ],
    c: 1,
    e: 'Kontraindikasi sejati ASI: Galaktosemia klasik pada bayi (defisiensi GALT — toksik terhadap laktosa/galaktosa), kemoterapi/radioisotop/obat sitotoksik ibu, penyalahgunaan narkotika aktif, infeksi HTLV-1/Ebola, lesi herpes aktif di puting payudara (boleh memerah dari sisi sehat atau setelah sembuh), serta kebijakan HIV sesuai pemenuhan AFASS vs penekanan viral load ART.',
  },
  // 33
  {
    topic: 'Perdarahan Postpartum: Teknik Kompresi Aorta Abdominalis',
    v: 'Jika Kompresi Bimanual Interna (KBI) maupun Eksterna (KBE) tidak cukup menahan perdarahan hebat atonia uteri atau penolong seorang diri sambil memindahkan pasien syok berat ke ruang tindakan, penolong dapat menekan kuat pembuluh darah utama pemasok seluruh sirkulasi pelvis dari luar dinding perut dengan kepalan tangan tepat di atas umbilikus sedikit ke kiri hingga pulsasi arteri femoralis tidak teraba lagi. Manuver penyelamatan darurat sementara ini disebut?',
    o: [
      'Manuver Valsalva dengan napas ditahan',
      'Kompresi aorta abdominalis',
      'Manuver Kristeller pada fundus uteri',
      'Manuver Epley pada kanalis posterior',
      'Manuver McRoberts dan suprapubik',
    ],
    c: 1,
    e: 'Kompresi Aorta Abdominalis menekan aorta abdominalis terhadap korpus vertebra lumbal tepat di atas umbilikus sedikit ke arah kiri hingga pulsasi arteri femoralis menghilang, efektif mengurangi drastis aliran darah menuju arteri uterina secara cepat sementara persiapan definitif disiapkan.',
  },
  // 34
  {
    topic: 'Jahitan Kompresi Uterus (B-Lynch Suture) pada Atonia Uteri di Kamar Operasi',
    v: 'Pada pasien atonia uteri berat yang terjadi saat operasi Seksio Sesarea atau setelah laparotomi akibat gagal terapi medikamentosa dan tamponade balon, sebelum memutuskan tindakan histerektomi pada wanita muda yang masih ingin mempertahankan rahimnya, teknik jahitan bedah melingkar menekan korpus uterus dari depan ke belakang menyerupai tali penyandang celana ("brace suture") yang sangat efektif disebut?',
    o: [
      'Jahitan McDonald cerclage',
      'Jahitan Lembert lambung',
      'Jahitan Episiotomi',
      'Jahitan kompresi B-Lynch',
      'Ligasi vena cava inferior',
    ],
    c: 3,
    e: 'Jahitan B-Lynch (sering dikombinasikan dengan ligasi arteri uterina bilateral O’Leary atau arteri hipogastrika interna) mengompresi mekanis seluruh korpus uterus untuk menghentikan perdarahan atonia berat sambil mempertahankan fertilitas pasien.',
  },
  // 35
  {
    topic: 'Sindrom Asherman vs Amenorea Laktasi pada Ibu Pascasalin',
    v: 'Seorang ibu berusia 30 tahun telah berhenti menyusui bayinya sejak 5 bulan lalu (total sudah 9 bulan pascamelahirkan), tetapi sampai sekarang belum juga mendapatkan menstruasi sama sekali padahal tes kehamilan negatif dan riwayatnya ia pernah menjalani kuretase berulang akibat sisa plasenta 2 minggu pascasalin. Pemeriksaan hormonal TSH, prolaktin, FSH, LH normal dan tes tantangan estrogen-progesteron TIDAK menghasilkan perdarahan lucut. Diagnosis paling mungkin adalah?',
    o: [
      'PCOS',
      'Amenorea laktasi normal',
      'Sindrom Asherman',
      'Sindrom Sheehan',
      'Menopause dini',
    ],
    c: 2,
    e: 'Uterus nifas sangat lunak sehingga kuretase pascasalin sangat rentan memicu Sindrom Asherman; profil hormon hipofisis-ovarium tetap normal namun endometrium gagal berespons terhadap pemberian estrogen + progestin (tes P+E negatif) sehingga dikonfirmasi dengan histeroskopi.',
  },
  // 36
  {
    topic: 'Retensio Urin Pascasalin (Postpartum Urinary Retention)',
    v: 'Perempuan 25 tahun P1A0 18 jam setelah melahirkan normal dengan analgesia epidural dan episiotomi mengeluh belum bisa buang air kecil sama sekali sejak bersalin, merasa nyeri tekan di perut bawah, dan uterus tampak terdorong naik ke atas kanan di atas umbilikus. Pengukuran kandung kemih dengan kateter atau USG buli menunjukkan residu urin 900 mL. Faktor risiko dan tata laksananya adalah?',
    o: [
      'Langsung operasi pemasangan sistostomi permanen',
      'Berikan obat antimuskarinik oksibutinin oral',
      'Beri furosemid IV agar cepat buang air kecil',
      'Retensio urin nifas; kateterisasi & analgesia',
      'Tunggu observasi 5 hari tanpa kateterisasi',
    ],
    c: 3,
    e: 'Retensio urin pascasalin bila dibiarkan memicu kerusakan permanen detrusor dan atonia uteri; bila gagal berkemih dalam 4–6 jam pascamelahirkan (atau residu > 150–200 mL), lakukan kateterisasi aseptik dan jaga manajemen nyeri.',
  },
  // 37
  {
    topic: 'Pencegahan PPH: Mengapa Perlu Memeriksa Kelengkapan Plasenta & Selaput Ketuban?',
    v: 'Setelah plasenta lahir utuh pada kala III, penolong wajib selalu meneliti sisi maternal (kotiledon) dan sisi fetal (selaput korion-amnion serta percabangan pembuluh darah di tepi korion) di permukaan datar. Jika ditemukan adanya pembuluh darah yang berjalan terputus mendadak di tepi selaput ketuban atau tampak defek satu kotiledon yang hilang, kondisi yang harus segera dicurigai dan ditindaklanjuti adalah?',
    o: [
      'Komplikasi vasa previa setelah bayi lahir',
      'Terjadinya inversio uteri parsial mendadak',
      'Bentuk plasenta normal sempurna tanpa kelainan',
      'Sisa kotiledon/lobus aksesorius; eksplorasi kavum',
      'Temuan normal tanpa perlu tindakan apa pun',
    ],
    c: 3,
    e: 'Pembuluh darah yang terpotong di tepi selaput ketuban menandakan lobus suksenturiata yang masih tertinggal di dalam rahim, sedangkan celah pada permukaan maternal menandakan retensi kotiledon; keduanya wajib dieksplorasi dan dikeluarkan untuk mencegah PPH primer maupun sekunder.',
  },
  // 38
  {
    topic: 'Diastasis Rekti Abdominis vs Hernia Insisional Pascasalin',
    v: 'Ibu 3 bulan pasca melahirkan anak ketiga datang khawatir karena muncul tonjolan memanjang lembut tanpa nyeri di garis tengah perut tepat di atas dan bawah umbilikus setiap kali ia mengangkat kepalanya dari posisi telentang, yang segera rata kembali saat ia berbaring rileks. Palpasi menemukan celah pemisahan selebar 3 cm di antara kedua otot rektus abdominis tanpa cincin defek hernia fasia yang menjepit dan tanpa nyeri tekan/obstruksi. Kondisi ini adalah?',
    o: [
      'Diastasis rekti; latihan otot inti bertahap',
      'Abses piogenik dalam dinding perut',
      'Pelebaran aneurisma aorta abdominalis',
      'Tumor ganas sarkoma otot dinding perut',
      'Hernia inguinalis inkarserata; operasi darurat',
    ],
    c: 0,
    e: 'Diastasis rekti abdominis merupakan pelebaran jaringan ikat linea alba tanpa defek cincin hernia sejati sehingga tidak berisiko strangulasi usus dan diterapi fisioterapi latihan otot transversal/dasar panggul.',
  },
  // 39
  {
    topic: 'Indikasi & Manfaat Pemeriksaan USG Cepat pada PPH di Ruang Bersalin',
    v: 'Seorang ibu mengalami perdarahan pascasalin berulang setelah melahirkan spontan 2 jam lalu, namun robekan serviks/vagina negatif dan kontraksi uterus berespons kurang optimal dengan oksitosin. Di ruang bersalin tersedia alat USG portabel. Temuan apa yang paling cepat dapat dikonfirmasi atau disingkirkan dengan USG samping tempat tidur pada PPH?',
    o: [
      'Penilaian skor APGAR pada menit kelima bayi',
      'Kadar asam urat darah ibu dan trombosit serum',
      'Sisa kotiledon atau cairan bebas',
      'Status skrining infeksi virus HIV dan sifilis',
      'Kadar hemoglobin dan golongan darah lengkap',
    ],
    c: 2,
    e: 'USG bedside (point-of-care ultrasound) di kamar bersalin membantu dengan cepat mengidentifikasi retensi sisa plasenta/hematometra maupun hemoperitoneum akibat ruptur uteri tersembunyi.',
  },
  // 40
  {
    topic: 'Protokol Pemberian Asam Traneksamat (Studi WOMAN) pada PPH',
    v: 'Berdasarkan hasil uji klinis internasional WOMAN Trial pada lebih dari 20.000 wanita dengan Perdarahan Postpartum (PPH), bagaimana aturan dosis dan jendela waktu pemberian Asam Traneksamat (TXA) yang terbukti menurunkan kematian akibat perdarahan hingga sepertiga?',
    o: [
      'Diberikan secara oral 3 hari setelah perdarahan berhenti',
      'Hanya boleh pada persalinan SC, dilarang persalinan normal',
      'Disuntikkan langsung menembus dinding perut ke otot rahim',
      'Dosis 10 gram diberikan secara bolus cepat dalam 1 menit',
      'Asam Traneksamat 1 g IV sesegera mungkin; ulang 30 mnt',
    ],
    c: 4,
    e: 'WOMAN Trial menetapkan TXA 1 g IV sesegera mungkin (< 3 jam dari onset perdarahan baik pasca partus normal maupun SC), dengan dosis kedua 1 g IV bila masih berdarah setelah 30 menit, secara aman menurunkan mortalitas perdarahan tanpa meningkatkan trombosis.',
  },
  // 41
  {
    topic: 'Komplikasi Nifas: Psikosis Postpartum (Kegawatan Psikiatri Ibu)',
    v: 'Ibu baru melahirkan anak pertama 8 hari lalu tiba-tiba sejak kemarin tidak bisa tidur sama sekali, berbicara melantur cepat menganggap bayinya adalah titisan roh jahat atau ia mendengar suara bisikan menyuruhnya menenggelamkan bayinya di bak mandi, dengan mood berubah cepat dari euforia ke ketakutan hebat. Langkah pertama paling mendesak oleh dokter IGD adalah?',
    o: [
      'Berikan obat stimulan amfetamin dosis harian',
      'Pulangkan dengan konseling santai berdua saja di kamar',
      'Jamin keselamatan ibu-bayi, rawat psikiatri + antipsikotik',
      'Cukup beri vitamin B kompleks dan edukasi baby blues',
      'Paksa ibu menyusui bayinya sendirian di ruang tertutup',
    ],
    c: 2,
    e: 'Psikosis postpartum (onset cepat hari ke-3 hingga minggu ke-4, sering terkait gangguan bipolar/riwayat psikosis postpartum sebelumnya) merupakan kegawatan psikiatri dengan risiko tinggi bunuh diri (5%) dan pembunuhan bayi (infanticide 4%) sehingga wajib proteksi bayi dan rawat inap segera.',
  },
  // 42
  {
    topic: 'Kegawatan Kehamilan & Nifas: Tiroiditis Postpartum',
    v: 'Perempuan 29 tahun 3 bulan pascamelahirkan mengeluh berdebar-debar, cemas, tangan gemetar, dan berat badan turun cepat (FT4 tinggi, TSH rendah), namun tidak ada eksoftalmus, antibodi TRAb negatif, dan ambilan yodium radioaktif (bila diuji) rendah (fase tirotoksikosis destruktif sementara 1–2 bulan, yang sering disusul fase hipotiroidisme sementara beberapa bulan kemudian). Penanganan yang tepat pada fase tirotoksikosis destruktif tiroiditis postpartum ini adalah?',
    o: [
      'Beta-bloker simtomatik & pantau fase hipotiroid',
      'Tindakan operasi tiroidektomi total segera',
      'Propiltiourasil atau Metimazol dosis maksimal',
      'Terapi ablasi I-131 saat sedang menyusui',
      'Kortikosteroid dosis tinggi selama 1 tahun',
    ],
    c: 0,
    e: 'Tiroiditis postpartum (~5–8% ibu pascasalin, terkait anti-TPO positif) merupakan tiroiditis autoimun tanpa nyeri dengan pola klasik hipertiroid sementara diikuti hipotiroid sementara; obat antitiroid (PTU/MMI) tidak berguna di fase tirotoksik sehingga cukup beta-bloker, baru beri levotiroksin bila fase hipotiroid berat.',
  },
  // 43
  {
    topic: 'Kompresi Uterus vs Penjahitan B-Lynch vs Ligasi Arteri & Histerektomi Peripartum',
    v: 'Pasien P5A0 mengalami perdarahan postpartum masif akibat atonia uteri refrakter yang terus berdarah hebat hingga TD 70/40 mmHg meski sudah mendapat seluruh uterotonika, tamponade balon, jahitan kompresi B-Lynch, dan ligasi arteri uterina, sementara transfusi terus berjalan. Tindakan bedah definitif terakhir yang menyelamatkan nyawa ibu agar tidak meninggal akibat koagulopati eksanguinasi adalah?',
    o: [
      'Pemberian tokolitik nifedipin sublingual',
      'Observasi di ruang pemulihan sampai pagi',
      'Pemberian oksitosin IM hingga ke-10 kali',
      'Tindakan kuretase ulang rongga rahim',
      'Histerektomi sebelum trias koagulopati',
    ],
    c: 4,
    e: 'Bila seluruh upaya konservatif dan bedah konservatif (B-Lynch, ligasi arteri uterina/hipogastrika) gagal menghentikan perdarahan masif atonia uteri atau pada plasenta akreta perkreta, Histerektomi peripartum harus segera dilakukan sebelum koagulopati ireversibel mengancam nyawa.',
  },
  // 44
  {
    topic: 'Pemantauan Kala IV Persalinan (2 Jam Pertama Pascamelahirkan)',
    v: 'Setelah plasenta lahir lengkap, ibu memasuki Kala IV (2 jam pertama pascapersalinan) — periode terjadinya sebagian besar kematian ibu akibat PPH primer. Bagaimana jadwal pemantauan tanda vital, tinggi/kontraksi fundus uteri, kandung kemih, dan perdarahan yang wajib dicatat di lembar belakang partograf?',
    o: [
      'Hanya diperiksa bila ibu mengeluh pusing berat',
      'Tiap 15 mnt di jam ke-1 & tiap 30 mnt di jam ke-2',
      'Dilakukan pemantauan rutin setiap 6 jam saja',
      'Diperiksa setiap 2 menit penuh selama 48 jam',
      'Cukup diperiksa 1 kali sebelum pulang esok hari',
    ],
    c: 1,
    e: 'Standar Asuhan Persalinan Normal (APN) pemantauan Kala IV: observasi TD, nadi, tinggi fundus, tonus kontraksi uterus, kandung kemih, dan jumlah perdarahan setiap 15 menit pada 1 jam pertama dan setiap 30 menit pada 1 jam kedua (suhu tubuh dicek tiap jam).',
  },
  // 45
  {
    topic: 'Masalah Nifas: Tromboflebitis Superfisialis vs DVT Tungkai pada Ibu Nifas',
    v: 'Ibu nifas hari ke-6 pasca Seksio Sesarea mengeluh betis dan paha kanannya membengkak hebat (selisih lingkar betis kanan vs kiri > 3 cm), tegang, nyeri berdenyut saat berdiri/berjalan, hangat, dan agak kemerahan. Langkah diagnostik dan terapi lini pertama segera adalah?',
    o: [
      'Berikan kontrasepsi pil KB kombinasi dosis tinggi',
      'Berikan antibiotik amoksisilin saja karena selulitis',
      'DVT nifas; USG Doppler & LMWH tanpa memijat kaki',
      'Kompres hangat dan anjurkan ibu lari pagi rutin',
      'Pijat kuat betis kanan agar bengkak cepat turun',
    ],
    c: 2,
    e: 'Pembengkakan tungkai unilateral asimetris (> 3 cm selisih lingkar), nyeri, dan hangat pada masa nifas harus dicurigai DVT sampai disingkirkan oleh USG Doppler kompresi; antikoagulan (LMWH atau Warfarin pascasalin — keduanya aman bagi bayi menyusu!) segera dimulai dan tungkai tidak boleh dipijat.',
  },
  // 46
  {
    topic: 'Perdarahan Pascasalin Akibat Penyakit Von Willebrand (vWD) sebagai Penyebab "Thrombin"',
    v: 'Perempuan 24 tahun P1A0 dengan riwayat sejak remaja sering mengalami menstruasi sangat banyak memanjang (menoragia), sering mimisan tanpa sebab, dan mudah lebam, mengalami PPH primer dan PPH sekunder hari ke-10 meskipun kontraksi uterus keras dan tidak ada robekan jalan lahir maupun sisa plasenta. Kelainan koagulasi herediter tersering yang mendasari PPH tipe "Thrombin" ini (yang kadar faktornya sempat naik selama hamil lalu anjlok kembali pascamelahirkan) adalah?',
    o: [
      'Defisiensi Vitamin C',
      'Thalassemia minor',
      'Penyakit Von Willebrand (vWD)',
      'Hemofilia A berat pada wanita homozigot',
      'Polisitemia vera',
    ],
    c: 2,
    e: 'Penyakit Von Willebrand adalah kelainan perdarahan bawaan tersering; selama hamil kadar vWF/faktor VIII naik secara fisiologis oleh estrogen, namun cepat anjlok pascamelahirkan memicu PPH primer maupun PPH sekunder khas; diterapi Desmopressin (DDAVP) dan/atau konsentrat vWF/FVIII + asam traneksamat.',
  },
  // 47
  {
    topic: 'Pencegahan Ruptur Perineum & Trauma Dasar Panggul Pasca Persalinan',
    v: 'Seorang ibu primipara usia 27 tahun pascapersalinan normal tanpa komplikasi bertanya latihan fisik apa yang paling dianjurkan sejak minggu-minggu awal masa nifas untuk memulihkan kekuatan otot dasar panggul dan mencegah inkontinensia urin stres maupun prolaps organ panggul di masa mendatang?',
    o: [
      'Angkat beban berat 40 kg mulai hari ke-2',
      'Mengonsumsi pil progestin dosis tinggi',
      'Mengedan keras berulang saat tidak BAB',
      'Dilarang berjalan kaki selama 6 bulan',
      'Latihan otot dasar panggul bertahap',
    ],
    c: 4,
    e: 'Pelvic floor muscle training (senam Kegel) terbukti secara klinis memperbaiki tonus levator ani pasca kehamilan/persalinan dan secara signifikan mencegah serta mengobati inkontinensia urin stres postpartum.',
  },
  // 48
  {
    topic: 'Ringkasan Manajemen 4T: Mengapa Eksplorasi Sistematis Tidak Boleh Dilewati',
    v: 'Dalam menangani Perdarahan Postpartum (PPH), kesalahan umum adalah hanya fokus menyuntikkan oksitosin berulang tanpa mencari penyebab lain yang terjadi bersamaan. Urutan pengecekan klinis cepat 4T saat menghadapi PPH di kamar bersalin yang paling sistematis adalah?',
    o: [
      'Langsung lakukan histerektomi pada menit ke-1',
      'Berikan heparin lebih dulu sebelum cek rahim',
      'Lakukan pemecahan selaput ketuban segera',
      'Tunggu hingga syok berat baru cek tanda vital',
      'Evaluasi Tone, Tissue, Trauma, dan Thrombin',
    ],
    c: 4,
    e: 'Penilaian cepat simultan 4T (Tone: atonia/inversio; Tissue: sisa/retensio plasenta; Trauma: laserasi serviks/vagina/ruptur uteri/hematoma; Thrombin: koagulopati/DIC/vWD) memastikan sumber perdarahan yang sebenarnya langsung ditangani tepat sasaran.',
  },
  // 49
  {
    topic: 'Kontrasepsi IUD Pascasalin (Post-Placental IUD)',
    v: 'Ibu P3A0 usia 33 tahun baru saja melahirkan anak ketiganya secara normal dengan kondisi rahim berkontraksi baik, tidak ada perdarahan PPH aktif, dan tidak ada korioamnionitis/infeksi nifas, serta menginginkan kontrasepsi jangka panjang tanpa mengganggu ASI. Waktu pemasangan AKDR/IUD tembaga pascasalin yang aman tanpa meningkatkan risiko perforasi atau ekspulsi ekstrem adalah?',
    o: [
      'Hanya boleh dipasang pada minggu ke-2 pascasalin',
      'Hanya boleh saat haid pertama 1 tahun kemudian',
      'Harus dipasang di rahim sebelum bayi dilahirkan',
      'Dalam 48 jam pascasalin atau tunda ≥ 4 minggu',
      'Tidak boleh memakai IUD jika melahirkan normal',
    ],
    c: 3,
    e: 'Menurut pedoman WHO MEC dan Kemenkes, IUD pascapersalinan sangat aman dan efektif dipasang dalam < 10 menit pasca-plasenta (atau maks < 48 jam) atau ditunggu ≥ 4 minggu postpartum (hindari interval 48 jam–4 minggu karena dinding uterus lunak dan tinggi risiko perforasi serta ekspulsi; kontraindikasi pemasangan segera adalah korioamnionitis, endometritis, dan PPH yang belum teratasi).',
  },
  // 50
  {
    topic: 'Skrining Depresi Postpartum dengan Skala EPDS',
    v: 'Ibu nifas hari ke-21 datang membawa bayinya kontrol imunisasi dengan keluhan sulit tidur meskipun bayinya tertidur nyenyak, sering menangis tanpa sebab, merasa tidak mampu menjadi ibu yang baik, dan tidak bergairah menyusui sejak 2 minggu terakhir (tanpa halusinasi/waham). Alat skrining baku yang dianjurkan untuk mendeteksi Depresi Postpartum pada kunjungan nifas adalah?',
    o: [
      'Penilaian skor Bishop',
      'Skor skrining EPDS',
      'Skor bayi Apgar',
      'Glasgow Coma Scale',
      'Skor risiko Wells DVT',
    ],
    c: 1,
    e: 'EPDS (10 pertanyaan sederhana) adalah instrumen skrining tervalidasi untuk depresi postpartum; gejala menetap > 2 minggu membedakan depresi postpartum dari baby blues yang fisiologis dan membaik dalam 10–14 hari.',
  },
];

export const OBSGYN1_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn1-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
