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
    topic: 'Abortus Iminens (Threatened Abortion)',
    v: 'Perempuan 26 tahun G1P0A0 usia kehamilan 10 minggu datang dengan keluhan keluar bercak darah merah segar sedikit dari jalan lahir sejak 6 jam lalu disertai mules perut bawah ringan. Pada pemeriksaan inspekulo tampak darah sedikit di kanalis servikalis dengan Ostium Uteri Internum (OUI) dan Eksternum (OUE) TERTUTUP rapat, ukuran uterus sesuai 10 minggu, dan USG menunjukkan janin tunggal hidup intrauterin dengan detak jantung janin (+) jelas. Diagnosis dan penatalaksanaannya adalah?',
    o: [
      'Abortus iminens; tirah baring & progesteron',
      'Abortus insipiens; lakukan kuretase cito',
      'Mola hidatidosa; tindakan histerektomi',
      'Kehamilan ektopik terganggu; laparotomi',
      'Abortus inkomplit; aspirasi vakum manual',
    ],
    c: 0,
    e: 'Abortus iminens ditandai perdarahan ringan sebelum usia 20 minggu dengan serviks TERTUTUP, ukuran uterus sesuai usia gestasi, dan janin masih hidup pada USG; tidak dilakukan evakuasi karena kehamilan masih dapat berlanjut.',
  },
  // 2
  {
    topic: 'Abortus Insipiens (Inevitable Abortion)',
    v: 'Perempuan 29 tahun G2P1A0 usia kehamilan 12 minggu datang dengan perdarahan pervaginam cukup banyak disertai nyeri kram perut bagian bawah hebat dan teratur. Pada pemeriksaan inspekulo dan vaginal toucher, OUE/OUI sudah TERBUKA melebar dan tampak selaput ketuban menonjol di kanalis servikalis, namun BELUM ada jaringan/konsepsi yang keluar. Diagnosis paling tepat adalah?',
    o: [
      'Kehamilan ektopik',
      'Abortus iminens',
      'Abortus insipiens',
      'Abortus komplit',
      'Missed abortion',
    ],
    c: 2,
    e: 'Abortus insipiens ditandai perdarahan sedang-banyak, mules kuat, serviks TERBUKA (dilatasi OUE/OUI), dengan hasil konsepsi masih seluruhnya berada di dalam kavum uteri; membutuhkan evakuasi uterus (AVM atau misoprostol) setelah stabilisasi karena kehamilan tidak dapat dipertahankan.',
  },
  // 3
  {
    topic: 'Abortus Inkomplit (Incomplete Abortion)',
    v: 'Perempuan 31 tahun G3P2A0 usia kehamilan 11 minggu datang dengan perdarahan pervaginam banyak hingga membasahi 4 pembalut penuh dan tampak lemas (TD 95/60 mmHg, nadi 112 ×/menit). Pasien mengaku keluar gumpalan daging/jaringan di rumah 2 jam lalu, namun perdarahan masih deras dan perut masih mules. Pemeriksaan dalam menemukan OUE terbuka dengan masih teraba sebagian jaringan terjepit di kanalis servikalis. Tindakan paling tepat selain resusitasi cairan IV adalah?',
    o: [
      'Evakuasi segera dengan AVM atau kuretase tajam',
      'Tindakan operasi laparotomi eksplorasi darurat',
      'Observasi tanpa tindakan medis selama 2 minggu',
      'Pulangkan dengan tirah baring untuk pertahankan janin',
      'Berikan antibiotik oral spektrum luas saja',
    ],
    c: 0,
    e: 'Abortus inkomplit (serviks terbuka, sebagian jaringan sudah keluar, sisa jaringan di kavum uteri menghalangi kontraksi uterus sehingga perdarahan terus deras) memerlukan resusitasi dan evakuasi sisa konsepsi segera (AVM lebih aman daripada kuretase tajam; atau misoprostol bila ringan dan stabil).',
  },
  // 4
  {
    topic: 'Abortus Komplit (Complete Abortion)',
    v: 'Perempuan 25 tahun G1P0A0 usia kehamilan 9 minggu datang karena tadi pagi mengalami kram perut dan mengeluarkan satu gumpalan jaringan utuh lengkap bersama darah, lalu saat tiba di IGD nyeri perut sudah HILANG dan perdarahan tinggal bercak sangat sedikit. Inspekulo: OUE TERTUTUP, uterus mengecil lebih kecil dari usia gestasi, dan USG transvaginal menunjukkan kavum uteri KOSONG bersih tanpa sisa konsepsi. Tata laksananya adalah?',
    o: [
      'Tindakan laparoskopi eksplorasi diagnostik',
      'Pemberian injeksi metotreksat intramuskular',
      'Tindakan operasi histerektomi total cito',
      'Tindakan kuretase tajam segera di IGD',
      'Tak perlu evakuasi; konseling, Fe, & pantau',
    ],
    c: 4,
    e: 'Pada abortus komplit seluruh produk konsepsi telah keluar sempurna sehingga serviks kembali menutup, nyeri mereda, perdarahan berhenti/tinggal flek, dan USG kavum uteri kosong; tidak perlu kuretase.',
  },
  // 5
  {
    topic: 'Missed Abortion (Keguguran Tertunda)',
    v: 'Perempuan 30 tahun G2P1A0 datang untuk kontrol ANC usia 15 minggu. Keluhan mual muntah yang dulu dirasakannya tiba-tiba menghilang sejak 2 minggu lalu, tidak ada nyeri perut maupun perdarahan banyak hanya sesekali flek cokelat, dan perut dirasa tidak membesar. OUE tertutup, TFU hanya setinggi simfisis (sesuai 10 minggu). USG menunjukkan janin dengan CRL sesuai 10 minggu tanpa denyut jantung janin (DJJ negatif). Diagnosis dan risiko komplikasi bila dibiarkan > 4 minggu di dalam rahim adalah?',
    o: [
      'Abortus imminens; kehamilan terus berlanjut',
      'Kehamilan normal dengan janin sedang tidur',
      'Solusio plasenta dini pada kehamilan muda',
      'Missed abortion; risiko DIC perlu evakuasi',
      'Mola hidatidosa; risiko krisis tirotoksikosis',
    ],
    c: 3,
    e: 'Missed abortion adalah kematian embrio/janin < 20 minggu yang tetap tertahan dalam rahim dengan serviks tertutup tanpa gejala ekspulsi spontan; retensi jaringan mati berkepanjangan (> 4 minggu) melepaskan tromboplastin memicu DIC sehingga direncanakan evakuasi terencana.',
  },
  // 6
  {
    topic: 'Abortus Septik (Septic Abortion)',
    v: 'Perempuan 23 tahun datang dengan demam tinggi menggigil 39,5°C, nyeri hebat perut bagian bawah, lemas, TD 85/55 mmHg, nadi 124 ×/menit, dan perdarahan pervaginam berbau sangat busuk 4 hari setelah melakukan upaya pengguguran kehamilan dengan dukun/alat tidak steril. Pemeriksaan fisik: nyeri tekan seluruh perut bawah, nyeri goyang portio (+), OUE terbuka keluar cairan purulen berbau busuk. Langkah manajemen darurat yang tepat adalah?',
    o: [
      'Observasi konservatif di rumah selama 1 minggu penuh',
      'Resusitasi, antibiotik IV luas, baru evakuasi AVM',
      'Langsung kuretase di menit ke-1 sebelum infus/antibiotik',
      'Pulangkan pasien dengan resep amoksisilin oral saja',
      'Berikan hormon progesteron untuk mempertahankan janin',
    ],
    c: 1,
    e: 'Abortus septik merupakan kegawatan sepsis polimikrobial (aerob + anaerob): prioritas utama adalah resusitasi hemodinamik + antibiotik IV spektrum luas segera (triple antibiotic: Ampisilin + Gentamisin + Metronidazol/Klindamisin), baru kemudian evakuasi uterus begitu stabil dalam beberapa jam agar sumber sepsis terangkat.',
  },
  // 7
  {
    topic: 'Abortus Habitualis (Recurrent Pregnancy Loss) & Inkompetensi Serviks',
    v: 'Perempuan 32 tahun G4P0A3 datang usia kehamilan 14 minggu sangat cemas karena riwayat 3 kali keguguran berturut-turut sebelumnya yang selalu terjadi di trimester II (usia 17–20 minggu) secara MENDADAK tanpa disertai rasa sakit/kontraksi hebat: serviks tiba-tiba membuka, selaput ketuban menonjol pecah, dan janin lahir hidup kecil tanpa kelainan. Penyebab paling khas dan tindakan profilaksisnya pada kehamilan ini adalah?',
    o: [
      'Inkompetensi serviks; cerclage usia 12–14 mgg',
      'Tindakan kuretase berulang pada usia 14 minggu',
      'Tirah baring total mulai usia kehamilan 40 minggu',
      'Kekurangan vitamin C; beri vitamin C dosis tinggi',
      'Infeksi rubela berulang; terapi antibiotik oral',
    ],
    c: 0,
    e: 'Keguguran trimester II berulang tanpa rasa mulas hebat (painless cervical dilation) merupakan ciri khas inkompetensi serviks; ditangani dengan cerclage serviks elektif pada usia 12–14 minggu atau berdasarkan pemantauan panjang serviks (< 25 mm) + progesteron.',
  },
  // 8
  {
    topic: 'Kehamilan Ektopik Terganggu (KET)',
    v: 'Perempuan 28 tahun terlambat haid 7 minggu dengan hasil plano test (+) tiba-tiba dibawa ke IGD karena nyeri perut bawah kanan sangat hebat mendadak hingga hampir pingsan saat berdiri dan nyeri menjalar sampai ke ujung bahu kanan (tanda Kehr). TD 80/50 mmHg, nadi 128 ×/menit, konjungtiva anemis, Hb 6,8 g/dL. Pemeriksaan abdomen ada defans dan nyeri tekan bawah, serta pemeriksaan dalam menemukan nyeri goyang serviks (nyeri goyang portio / Chandelier sign +) dan cavum Douglasi menonjol nyeri. Tindakan definitif paling mendesak selain resusitasi cairan/transfusi 2 jalur IV adalah?',
    o: [
      'Berikan suplementasi progesteron dan tirah baring',
      'Tindakan kuretase tajam rongga rahim secepatnya',
      'Observasi dulu menunggu hasil pemeriksaan USG besok',
      'Laparotomi/laparoskopi cito hentikan perdarahan',
      'Berikan injeksi Metotreksat IM dan pulangkan pasien',
    ],
    c: 3,
    e: 'Trias KET (Kehamilan Ektopik Terganggu): amenorea/tes hamil +, nyeri abdomen akut hebat (+ nyeri goyang portio & cavum Douglasi menonjol berisi hemoperitoneum mengiritasi diafragma → nyeri bahu Kehr sign), dan tanda syok hemoragik/anemia akut; wajib resusitasi + bedah emergensi segera (Metotreksat hanya untuk KE stabil belum ruptur!).',
  },
  // 9
  {
    topic: 'Kehamilan Ektopik Belum Terganggu (Terapi Medis Metotreksat)',
    v: 'Perempuan 27 tahun terlambat haid 6 minggu datang dengan nyeri ringan perut kiri bawah dan bercak darah. Tanda vital stabil sempurna (TD 120/75 mmHg, nadi 80 ×/menit, Hb 12,8 g/dL). USG transvaginal menunjukkan kavum uteri kosong, tampak massa adneksa kiri berukuran 2,2 cm (< 3,5 cm) TANPA aktivitas jantung janin dan TANPA cairan bebas hemoperitoneum; kadar β-hCG serum 1.800 mIU/mL (< 5.000), fungsi hati dan ginjal normal, dan pasien bersedia kontrol ketat. Pilihan terapi konservatif non-bedah yang dapat diberikan adalah?',
    o: [
      'Infus oksitosin intravena',
      'Antibiotik amoksisilin 7 hari',
      'Metotreksat IM + pantau serial β-hCG',
      'Kuretase rongga rahim segera',
      'Pemberian misoprostol per oral',
    ],
    c: 2,
    e: 'Syarat terapi Metotreksat pada kehamilan ektopik: pasien hemodinamik stabil tanpa ruptur, belum ada DJJ embrio, ukuran massa adneksa < 3,5–4 cm, kadar β-hCG < 5.000 mIU/mL, fungsi hati/ginjal/darah normal, tidak sedang menyusui/imunokompromais, dan patuh follow-up.',
  },
  // 10
  {
    topic: 'Zona Diskriminasi β-hCG & Evaluasi Kehamilan Lokasi Tak Diketahui (PUL)',
    v: 'Seorang pasien perempuan hamil muda dengan plano test (+) memiliki kadar β-hCG serum 2.900 mIU/mL (> zona diskriminasi USG transvaginal ~1.500–2.000 mIU/mL atau ~3.500 mIU/mL), namun pemeriksaan USG transvaginal yang teliti menunjukkan KAVUM UTERI KOSONG tanpa kantong gestasi intrauterin. Bila belum jelas adanya kehamilan kembar atau keguguran baru terjadi, kecurigaan klinis tertinggi dokter adalah?',
    o: [
      'Mola hidatidosa komplit besar',
      'Kehamilan intrauterin normal usia 36 minggu',
      'Kista dermoid saja',
      'Kehamilan Ektopik',
      'Plasenta previa totalis',
    ],
    c: 3,
    e: 'Pada kadar β-hCG serum di atas zona diskriminasi (> 1.500–3.500 mIU/mL), kantong gestasi intrauterin seharusnya sudah tampak pada USG transvaginal; kavum uteri kosong dengan β-hCG > zona diskriminasi menuntut kecurigaan tinggi kehamilan ektopik.',
  },
  // 11
  {
    topic: 'Mola Hidatidosa (Kehamilan Anggur)',
    v: 'Perempuan 23 tahun G1P0A0 usia kehamilan menurut HPHT 12 minggu datang dengan keluhan muntah-muntah sangat hebat, berdebar-debar, keluar darah merah-kecokelatan bercampur gelembung-gelembung jernih seperti anggur/mata ikan dari vagina. Pemeriksaan fisik: TD 155/95 mmHg (preeklampsia dini < 20 minggu!), TFU teraba setinggi PUSAT (sesuai 20 minggu — lebih besar dari usia kehamilan), tidak terdengar DJJ maupun balotemen, β-hCG sangat tinggi > 150.000 mIU/mL, dan USG menunjukkan gambaran "snowstorm appearance" (badai salju / sarang tawon) tanpa janin. Tata laksana definitif utamanya adalah?',
    o: [
      'Kuret Hisap + pantau β-hCG & kontrasepsi',
      'Observasi saja menunggu keluar spontan di rumah',
      'Berikan progesteron agar kehamilan berlanjut',
      'Kuretase tajam berulang setiap minggu rutin',
      'Histerektomi langsung pada semua wanita usia 23',
    ],
    c: 0,
    e: 'Mola hidatidosa komplit (diploid 46,XX murni paternal) khas menimbulkan uterus > usia gestasi, hiperemesis berat, preeklampsia < 20 minggu, tirotoksikosis (struktur hCG mirip TSH), kista teka-lutein bilateral ovarium, gelembung anggur, dan snowstorm USG. Terapinya evakuasi kuret hisap + pantau ketat β-hCG pascaevakuasi.',
  },
  // 12
  {
    topic: 'Penyakit Trofoblas Ganas (PTG / Koriokarsinoma Pasca Mola)',
    v: 'Perempuan 29 tahun menjalani kuret hisap untuk mola hidatidosa komplit 2 bulan lalu. Saat pemantauan rutin β-hCG serum, kadarnya bukannya turun mencapai nol malah menetap mendatar selama 3 minggu lalu kembali MENINGKAT tajam menjadi 45.000 mIU/mL (pasien menyangkal kehamilan baru dan memakai kondom/pil), disertai batuk bercak darah dan nodul bulat multipel "cannonball" di foto toraks. Diagnosis dan kemoterapi lini pertama pada kasus skor FIGO risiko rendah adalah?',
    o: [
      'Kehamilan kembar tiga normal intrauterin',
      'Infeksi tuberkulosis paru; regimen OAT',
      'Sisa darah haid biasa; terapi antibiotik',
      'Karsinoma serviks invasif stadium I',
      'Neoplasia Trofoblastik; sensitif kemoterapi',
    ],
    c: 4,
    e: 'Kenaikan atau plato β-hCG pasca evakuasi mola (dengan kehamilan baru disingkirkan) menegakkan diagnosis Penyakit Trofoblas Gestasional (GTN / PTG) yang kerap bermetastasis ke paru dan vagina namun sangat responsif terhadap kemoterapi (angka sembuh > 90–98%).',
  },
  // 13
  {
    topic: 'Plasenta Previa vs Solusio Plasenta',
    v: 'Ibu hamil G3P2A0 usia kehamilan 34 minggu datang ke IGD karena saat bangun tidur tiba-tiba keluar darah merah SEGAR banyak dari vagina membasahi kain tanpa disertai rasa nyeri perut ataupun mules sedikit pun (painless bright red bleeding). Pada pemeriksaan abdomen uterus teraba LUNAK tidak tegang, TFU sesuai 34 minggu, bagian terbawah janin masih tinggi mengapung, dan DJJ normal 144 ×/menit. Pemeriksaan yang DILARANG KERAS dilakukan di IGD sebelum lokasi plasenta dipastikan USG adalah?',
    o: [
      'Pemeriksaan dalam vagina (risiko robek plasenta)',
      'Pemasangan jalur infus IV dan cek darah rutin',
      'Inspekulo hati-hati jika mutlak perlu setelah USG',
      'Pemantauan denyut jantung janin dengan Doppler',
      'USG transabdominal untuk memastikan letak plasenta',
    ],
    c: 0,
    e: 'Perdarahan antepartum (> 20–22 minggu) berwarna merah segar TANPA nyeri dengan uterus lunak dan janin baik adalah khas Plasenta Previa. Vaginal touche (VT) dikontraindikasikan mutlak sampai USG menyingkirkan plasenta previa ("no VT in antepartum hemorrhage until placenta previa is ruled out").',
  },
  // 14
  {
    topic: 'Solusio Plasenta (Abruptio Placentae)',
    v: 'Ibu hamil G4P3A0 usia kehamilan 33 minggu penderita hipertensi berat dalam kehamilan (TD 175/110 mmHg, juga sering terkait trauma abdomen atau kokain/merokok) dibawa karena nyeri perut hebat yang menetap terus-menerus sejak 2 jam lalu disertai keluar darah merah KEHITAMAN sedikit dari vagina, pasien tampak sangat pucat dan syok tidak sebanding dengan jumlah darah yang keluar dari vagina! Abdomen teraba TEGANG KERAS seperti papan ("wooden/board-like uterus"), bagian janin sulit diraba, dan DJJ sudah tidak terdengar atau bradikardia berat. Diagnosis dan komplikasi hematologinya adalah?',
    o: [
      'Tanda kemajuan persalinan kala I fase aktif normal',
      'Solusio plasenta; resusitasi, transfusi, terminasi',
      'Vasa previa; tidak memerlukan transfusi darah',
      'Ruptur uteri dengan bagian janin di bawah kulit',
      'Plasenta previa totalis; komplikasi hiperglikemia',
    ],
    c: 1,
    e: 'Solusio plasenta ditandai nyeri abdomen menetap hebat, perdarahan merah gelap/tersembunyi (concealed hemorrhage → syok berat tak sebanding darah keluar), uterus keras tegang nyeri tekan (tetanik), gawat janin/IUFD, dan risiko cepat terjadinya DIC.',
  },
  // 15
  {
    topic: 'Vasa Previa (Kegawatan Janin Mendadak Saat Ketuban Pecah)',
    v: 'Ibu hamil usia kehamilan 38 minggu dalam persalinan awal baru saja mengalami ketuban pecah spontan, lalu seketika keluar darah merah segar sedang disertai penurunan drastis mendadak denyut jantung janin (bradikardia janin berat / pola sinusoidal) sementara kondisi ibu tetap baik, TD ibu normal, dan uterus relaks di antara kontraksi. Sumber darah pada kelainan insersi tali pusat velamentosa atau plasenta bilobata yang melintasi ostium uteri internum ini adalah?',
    o: [
      'Invasi plasenta akreta ke dalam miometrium',
      'Tanda keluarnya lendir darah pembukaan normal',
      'Vasa previa; robeknya pembuluh darah janin fatal',
      'Perdarahan ibu akibat robekan serviks ringan',
      'Pembentukan hematom vulva pasca trauma ringan',
    ],
    c: 2,
    e: 'Vasa previa adalah melintasnya pembuluh darah janin tanpa pelindung jelly Wharton melewati OUI; saat ketuban pecah, pembuluh janin robek memicu syok hemoragik janin instan (DJJ sinusoidal/bradikardia sementara ibu stabil). Hanya dapat diselamatkan dengan SC emergensi kategori 1 segera.',
  },
  // 16
  {
    topic: 'Ruptur Uteri Intrapartum',
    v: 'Ibu G4P3A0 usia kehamilan 39 minggu dengan riwayat bekas operasi seksio sesarea klasik sebelumnya yang sedang menjalani persalinan aktif (atau distosia macet dengan induksi oksitosin berlebihan) mendadak menjerit kesakitan luar biasa di perut, lalu seketika kontraksi rahim MENGHILANG TOTAL, muncul tanda syok berat pada ibu, perdarahan pervaginam, DJJ menghilang, bagian terbawah janin yang tadinya di bawah kembali naik ke atas ("loss of fetal station"), dan bagian tubuh janin teraba sangat jelas tepat di bawah kulit dinding perut. Diagnosis dan tindakan mutlaknya adalah?',
    o: [
      'Atonia uteri primer sebelum bayi dilahirkan',
      'Plasenta previa totalis; pemasangan laminaria',
      'His adekuat kala II; pimpin meneran dengan vakum',
      'Ruptur uteri; resusitasi & laparotomi cito',
      'Solusio plasenta ringan; observasi 6 jam dulu',
    ],
    c: 3,
    e: 'Ruptur uteri (faktor risiko terbesar: bekas luka operasi rahim/SC atau induksi oksitosin hiperstimulasi pada grandemultipara/CPD) ditandai nyeri robek hebat diikuti hilangnya his/kontur rahim, bagian janin teraba langsung di bawah kulit abdomen, loss of station, syok maternal, dan bradikardia/kematian janin.',
  },
  // 17
  {
    topic: 'Manajemen Plasenta Previa: Ekspektatif vs Terminasi',
    v: 'Ibu hamil G2P1A0 usia kehamilan 31 minggu mengalami bercak perdarahan pertama ringan (sekitar 50 mL) yang kini sudah berhenti total; tanda vital ibu stabil, tidak anemia, tidak ada kontraksi persalinan, janin sehat (DJJ 140 ×/menit), dan USG mengonfirmasi plasenta previa totalis menutupi seluruh OUI. Manajemen yang paling tepat saat ini adalah?',
    o: [
      'Lakukan induksi persalinan dengan drip oksitosin',
      'Tindakan evakuasi jaringan dengan kuretase hisap',
      'Tindakan amniotomi pemecahan selaput ketuban segera',
      'Konservatif di RS hingga 36–37 mgg lalu SC',
      'Langsung SC hari ini di usia 31 mgg meski berhenti',
    ],
    c: 3,
    e: 'Bila perdarahan plasenta previa minimal/berhenti dan ibu-janin stabil pada usia gestasi < 34–36 minggu, manajemen ekspektatif (dengan pematangan paru kortikosteroid) menyelamatkan janin dari prematuritas berat; SC darurat hanya dilakukan bila perdarahan aktif hebat/mengancam nyawa atau gawat janin, dan SC terencana pada plasenta previa totalis dijadwalkan di 36–37 minggu.',
  },
  // 18
  {
    topic: 'Spektrum Plasenta Akreta (PAS / Morbidly Adherent Placenta)',
    v: 'Ibu hamil G3P2A0 dengan riwayat DUA kali seksio sesarea sebelumnya kini pada USG trimester II–III diketahui mengalami plasenta previa anterior yang menempel tepat di atas jaringan parut SC lama, disertai hilangnya zona hipoekoik retroplasenta dan gambaran lakuna vaskular plasenta ("Swiss cheese appearance") serta aliran turbulen menembus miometrium hingga dinding kandung kemih. Kondisi risiko perdarahan masif saat persalinan ini dan rencana persalinannya adalah?',
    o: [
      'Tindakan kuretase tajam langsung setelah SC',
      'Lahir normal di bidan lalu tarik paksa plasenta',
      'Plasenta Akreta; SC terencana + histerektomi',
      'Pemberian obat metotreksat sebelum bayi lahir',
      'Induksi persalinan dengan misoprostol pervaginam',
    ],
    c: 2,
    e: 'Kombinasi riwayat bekas SC berulang + plasenta previa anterior adalah faktor risiko sangat tinggi Spektrum Plasenta Akreta (akreta = menempel miometrium superfisial, inkreta = menginvasi miometrium, perkreta = menembus serosa/buli). Mencoba melepas manual plasenta akreta memicu perdarahan katastrofik fatal; tata laksana standarnya SC + histerektomi terencana di usia 34–35+6 minggu.',
  },
  // 19
  {
    topic: 'Faktor Risiko Kehamilan Ektopik Terpenting',
    v: 'Dari berbagai kondisi medis berikut ini, manakah yang merupakan faktor risiko terkuat terjadinya kehamilan ektopik tuba (95% di tuba falopii terutama ampula)?',
    o: [
      'Riwayat KET, PID, operasi tuba, rokok, hamil IUD',
      'Usia menarke pertama kali pada usia 13 tahun',
      'Memiliki golongan darah tipe A rhesus positif',
      'Konsumsi suplemen asam folat sejak prakonsepsi',
      'Riwayat persalinan normal sebelumnya tanpa penyulit',
    ],
    c: 0,
    e: 'Kerusakan epitel bersilia dan jaringan parut lumen tuba (akibat PID klamidia/gonore, riwayat KE, operasi rekonstruksi tuba, endometriosis) mengganggu transportasi embrio sehingga implantasi terjadi di ampula (tersering) atau ismus (paling cepat pecah) tuba falopii.',
  },
  // 20
  {
    topic: 'Membedakan Tipe Mola Hidatidosa Komplit vs Parsial',
    v: 'Seorang pasien pasca evakuasi mola hidatidosa menerima hasil pemeriksaan histopatologi dan sitogenetika jaringan mola. Perbedaan khas antara Mola Hidatidosa Komplit dan Mola Hidatidosa Parsial adalah?',
    o: [
      'Mola komplit selalu memiliki kariotipe triploid 69,XXY',
      'Mola parsial sama sekali tidak butuh pantau β-hCG',
      'Komplit: diploid, tak ada janin; Parsial: triploid',
      'Mola komplit berisi janin sehat; mola parsial kosong',
      'Kedua jenis mola hanya dapat tumbuh di dalam ovarium',
    ],
    c: 2,
    e: 'Mola komplit (46,XX murni paternal, tanpa janin, risiko PTG ~15–20%) berbeda dengan mola parsial (69,XXY/XXX triploid, terdapat bagian janin/sel darah janin, vili hidropik fokal, risiko PTG ~1–5%). Keduanya wajib evaluasi kuret hisap dan pemantauan β-hCG.',
  },
  // 21
  {
    topic: 'Kematian Janin Intrauterin (IUFD / Stillbirth)',
    v: 'Ibu hamil G2P1A0 usia kehamilan 32 minggu datang karena sudah 2 hari tidak merasakan gerakan janin sama sekali. TFU terasa sedikit mengecil, DJJ dengan Doppler tidak terdengar, dan USG memastikan tidak ada gerakan maupun aktivitas jantung janin (tampak tumpang tindih tulang tengkorak / tanda Spalding pada usia lanjut). Bila tidak ada infeksi intrauterin atau koagulopati dan ibu stabil, penatalaksanaan persalinannya adalah?',
    o: [
      'Wajib seksio sesarea darurat cito pada semua IUFD',
      'Biarkan janin meninggal di rahim selama 3 bulan',
      'Lakukan tindakan kuretase tajam pada usia 32 minggu',
      'Berikan antibiotik IV meski tidak ada tanda infeksi',
      'Dukungan psikologis, cek koagulasi, induksi normal',
    ],
    c: 4,
    e: 'Pada kematian janin intrauterin (usia ≥ 20 minggu), persalinan pervaginam terinduksi jauh lebih aman bagi ibu daripada SC kecuali ada kontraindikasi pervaginam; pantau koagulopati (DIC berisiko bila retensi > 4 minggu) dan cari etiologi (plasenta, infeksi, antiphospholipid, DM/hipertensi, lilitan tali pusat sejati).',
  },
  // 22
  {
    topic: 'Syok Hemoragik pada Perdarahan Obstetri: Prinsip Resusitasi',
    v: 'Pasien perdarahan obstetri antepartum atau abortus inkomplit datang dengan TD 75/45 mmHg, nadi 134 ×/menit lemah, ekstremitas dingin pucat, dan kesadaran gelisah. Dua tindakan resusitasi cairan pertama yang harus dilakukan dalam hitungan menit sambil mengambil sampel crossmatch darah adalah?',
    o: [
      'Kirim pasien ke ruang radiologi foto polos dahulu',
      'Pasang satu jarum kecil 24G dan tunggu lab 2 jam dulu',
      'Berikan ergometrin IV saat janin masih di rahim',
      'Dua jalur vena besar, kristaloid hangat, O₂, PRC',
      'Berikan vasopresor dopamin sebelum cairan dimulai',
    ],
    c: 3,
    e: 'Pada syok hipovolemik/hemoragik obstetri, dua akses IV kaliber besar (16G–18G) untuk cairan kristaloid isotonik cepat dan transfusi darah dini (rasio 1:1:1 PRC:FFP:trombosit bila masif) + identifikasi/hentikan sumber perdarahan adalah prinsip utama penyelamatan nyawa.',
  },
  // 23
  {
    topic: 'Kontrasepsi Pasca Mola Hidatidosa & Alasannya',
    v: 'Seorang perempuan baru saja menjalani kuret hisap untuk mola hidatidosa komplit dan β-hCG-nya akan dipantau selama minimal 6 bulan ke depan setelah mencapai nilai normal. Mengapa dokter mewajibkan pasien menunda kehamilan dengan kontrasepsi efektif selama masa pemantauan β-hCG?',
    o: [
      'Karena rahim tidak akan pernah bisa hamil lagi selamanya',
      'Hamil mengaburkan β-hCG PTG; pilih Pil Kombinasi',
      'Agar pasien tidak mengalami menstruasi lagi seumur hidup',
      'Karena pil KB membunuh sel kanker trofoblas langsung',
      'Untuk menyembuhkan anemia defisiensi besi pascakuret',
    ],
    c: 1,
    e: 'Kenaikan β-hCG dari kehamilan baru tidak dapat dibedakan segera dari rekurensi PTG; kontrasepsi hormonal (pil KB) sangat aman dan efektif selama follow-up β-hCG 6 bulan pascanormalisasi, sementara AKDR/IUD ditunda hingga involusi uteri sempurna dan β-hCG negatif.',
  },
  // 24
  {
    topic: 'Sindrom Antiphospholipid (APS) pada Keguguran Berulang',
    v: 'Perempuan 31 tahun memiliki riwayat 3 kali keguguran berturut-turut pada usia gestasi 8–11 minggu (atau 1 kali IUFD janin normal > 10 minggu / preeklampsia berat < 34 minggu) serta riwayat DVT tungkai 2 tahun lalu. Hasil laboratorium mengonfirmasi Lupus Antikoagulan dan antibodi Antikardiolipin IgG/anti-β2-glikoprotein I positif persisten dalam dua pemeriksaan berjarak ≥ 12 minggu. Terapi kehamilan untuk menyelamatkan janin berikutnya adalah?',
    o: [
      'Pemberian preparat oksitosin per oral rutin',
      'Aspirin dosis rendah + Heparin profilaksis',
      'Kortikosteroid dosis tinggi sepanjang kehamilan',
      'Antikoagulan warfarin oral di trimester I–III',
      'Tidak ada terapi medis yang terbukti efektif',
    ],
    c: 1,
    e: 'Antiphospholipid Syndrome (APS) obstetrik memicu trombosis mikrovaskular plasenta dan gagal implantasi; kombinasi Aspirin dosis rendah + Heparin (LMWH/UFH) meningkatkan angka kelahiran hidup dari < 20% menjadi > 70–80% (warfarin dihindari karena teratogenik).',
  },
  // 25
  {
    topic: 'Komplikasi Solusio Plasenta: Uterus Couvelaire',
    v: 'Saat dokter obstetri melakukan seksio sesarea darurat pada kasus solusio plasenta berat, tampak seluruh permukaan miometrium rahim berwarna kebiruan-keunguan gelap berbintik akibat ekstravasasi darah meluas menembus otot miometrium hingga ke bawah serosa (Couvelaire uterus), yang membuat rahim menjadi atonik sulit berkontraksi pasca melahirkan. Langkah pertama yang diupayakan di kamar operasi sebelum memutuskan histerektomi adalah?',
    o: [
      'Stimulasi kontraksi intensif; pertahankan uterus',
      'Langsung histerektomi pada semua kasus tanpa dicoba',
      'Berikan antikoagulan heparin intravena segera',
      'Tutup dinding perut sambil biarkan rahim berdarah',
      'Pasang klem penjepit aorta abdominalis permanen',
    ],
    c: 0,
    e: 'Ekstravasasi darah ke miometrium pada solusio berat disebut apopleksi uteroplasenta (uterus Couvelaire); meski tampak biru-lembik, otot rahim sering masih dapat berkontraksi setelah koreksi koagulopati, uterotonika agresif, dan jahitan kompresi (B-Lynch).',
  },
  // 26
  {
    topic: 'Penggunaan Misoprostol vs AVM pada Abortus Inkomplit / Missed Abortion',
    v: 'Di fasilitas layanan kesehatan primer PONED, pasien perempuan 27 tahun datang stabil dengan abortus inkomplit pada usia kehamilan 10 minggu tanpa sepsis dan tanpa anemia berat (Hb 11,6 g/dL, TD 120/75 mmHg). Dua opsi tata laksana aktif lini pertama yang diakui WHO/FIGO untuk evakuasi uterus pada usia < 12–13 minggu adalah?',
    o: [
      'Kuretase tajam tanpa anestesi lokal',
      'AVM atau Misoprostol + pantau ekspulsi',
      'Tindakan histerektomi atau laparotomi',
      'Diberikan hormon progesteron oral',
      'Suntikan oksitosin saja tanpa alat',
    ],
    c: 1,
    e: 'AVM lebih aman daripada kuretase tajam (risiko perforasi dan sindrom Asherman lebih rendah); sementara pada pasien stabil secara hemodinamik tanpa infeksi, Misoprostol memiliki angka keberhasilan > 85–90% untuk abortus inkomplit.',
  },
  // 27
  {
    topic: 'Sindrom Asherman (Sinekia Intrauteri) Pasca Kuretase',
    v: 'Perempuan 28 tahun datang dengan keluhan tidak pernah haid lagi (amenorea sekunder) sejak menjalani kuretase tajam berulang akibat abortus inkomplit/infeksi pascapersalinan 8 bulan lalu, padahal sebelumnya haid teratur dan kadar hormon FSH, LH, TSH, prolaktin saat ini NORMAL serta tes progestin gagal memicu perdarahan. Kelainan perlengketan rongga rahim dan pemeriksaan sekaligus terapi baku emasnya adalah?',
    o: [
      'Mola hidatidosa; kemoterapi',
      'PCOS; metformin',
      'Prolaktinoma; bromokriptin',
      'Kegagalan ovarium prematur; terapi sulih hormon saja',
      'Sindrom Asherman; Histeroskopi',
    ],
    c: 4,
    e: 'Trauma endometrium pascakuretase agresif atau endometritis dapat menghilangkan lapisan basalis endometrium membentuk jaringan parut intrauteri (Sindrom Asherman); histeroskopi adalah standar emas diagnostik dan terapeutik.',
  },
  // 28
  {
    topic: 'Polip Endoserviks / Servisitis sebagai Banding Perdarahan Ringan Kehamilan',
    v: 'Ibu hamil usia kehamilan 22 minggu mengeluh keluar bercak darah segar sedikit setiap kali SELESAI berhubungan seksual (postcoital spotting) tanpa nyeri perut dan tanpa kontraksi. USG transabdominal menunjukkan letak plasenta normal di fundus jauh dari serviks dan janin sehat. Pada pemeriksaan inspekulo tampak benjolan kecil bertangkai merah licin berukuran 1 cm keluar dari ostium serviks yang mudah berdarah saat tersentuh kapas. Kemungkinan diagnosisnya adalah?',
    o: [
      'Mola hidatidosa',
      'Ruptur uteri',
      'Polip serviks',
      'Vasa previa',
      'Solusio plasenta',
    ],
    c: 2,
    e: 'Perdarahan bercak pasca-koitus pada kehamilan dengan plasenta letak normal sering berasal dari ektropion serviks fisiologis yang hipervaskular atau polip endoserviks (tetap lakukan skrining Pap smear/IMS jika belum dan evaluasi inspekulo hati-hati).',
  },
  // 29
  {
    topic: 'Kehamilan Heterotopik (Ektopik + Intrauterin Bersamaan)',
    v: 'Perempuan 32 tahun hamil 7 minggu hasil program bayi tabung (IVF) datang dengan nyeri perut bawah kanan dan tanda hemoperitoneum ringan pada USG (cairan bebas di cavum Douglasi dan massa adneksa kanan), NAMUN pada saat yang sama terlihat jelas kantong gestasi dengan embrio hidup di dalam kavum uteri. Fenomena yang risikonya meningkat drastis pada teknologi reproduksi berbantu (IVF/induksi ovulasi) ini dan larangan terapinya adalah?',
    o: [
      'Plasenta previa',
      'Mola parsial; lakukan kuretase rahim segera',
      'Abortus iminens; berikan misoprostol',
      'Kehamilan kembar monokorionik biasa; berikan metotreksat',
      'Kehamilan heterotopik',
    ],
    c: 4,
    e: 'Pada kehamilan heterotopik (jarang secara spontan 1:30.000, namun ~1:100 pada IVF), adanya embrio intrauterin hidup mengontraindikasikan Metotreksat dan kuretase; penanganannya eksisi bedah ektopik di tuba/adneksa dengan mempertahankan kehamilan intrauterin.',
  },
  // 30
  {
    topic: 'Pemeriksaan Anti-D Imunoglobulin Setelah Abortus atau KET pada Ibu Rh-Negatif',
    v: 'Seorang perempuan bergolongan darah B Rhesus NEGATIF (suami Rh positif) baru saja mengalami abortus komplit usia kehamilan 10 minggu (atau baru menjalani operasi salpingektomi karena Kehamilan Ektopik). Agar tidak terbentuk antibodi maternal yang menghancurkan janin pada kehamilan berikutnya, langkah profilaksis yang tidak boleh dilupakan dalam 72 jam adalah?',
    o: [
      'Tidak perlu tindakan karena baru 10 minggu',
      'Berikan suntikan vaksinasi tetanus ulang',
      'Berikan kemoterapi metotreksat profilaksis',
      'Berikan transfusi darah golongan Rh positif',
      'Injeksi Imunoglobulin Anti-D dalam < 72 jam',
    ],
    c: 4,
    e: 'Antigen Rhesus D sudah diekspresikan di eritrosit janin sejak minggu ke-6–8 kehamilan; sehingga setiap abortus, KET, mola, atau perdarahan obstetri pada ibu Rh-negatif yang belum tersensitisasi wajib menerima profilaksis Anti-D dalam 72 jam.',
  },
  // 31
  {
    topic: 'Plasenta Letak Rendah pada Trimester II ("Migrasi Plasenta")',
    v: 'Ibu hamil G1P0A0 usia kehamilan 20 minggu tanpa keluhan perdarahan menjalani USG skrining anatomi rutin dan ditemukan tepi bawah plasenta berjarak 1,2 cm dari OUI (plasenta letak rendah) atau sedikit menutupi tepi OUI. Penjelasan konseling yang tepat untuk pasien ini adalah?',
    o: [
      'Pasien 100% pasti harus SC darurat besok pagi',
      'Mulai tirah baring mutlak di ICU selama 4 bulan',
      'Langsung lakukan tindakan kuretase diagnostik',
      'Tenangkan ibu; ulangi USG evaluasi di 32–36 mgg',
      'Berikan terapi misoprostol pervaginam segera',
    ],
    c: 3,
    e: 'Sebagian besar (~80–90%) plasenta letak rendah yang terdeteksi saat USG 18–20 minggu mengalami "migrasi plasenta" relatif seiring pemanjangan segmen bawah uterus, sehingga wajib dilakukan USG ulang di usia 32–36 minggu sebelum menentukan cara persalinan.',
  },
  // 32
  {
    topic: 'Indikasi Rawat & Persiapan Persalinan pada Plasenta Previa Simtomatik Berulang',
    v: 'Perempuan G3P2A0 usia kehamilan 36 minggu 4 hari dengan plasenta previa totalis datang kembali dengan episode perdarahan merah segar ke-3 sebanyak 300 mL yang kini mulai disertai kontraksi awal dan Hb 9,5 g/dL. Langkah definitif terbaik saat ini adalah?',
    o: [
      'Berikan nifedipin tokolitik selama 1 bulan lagi',
      'Stabilisasi cairan, siapkan PRC, SC segera',
      'Lakukan induksi oksitosin untuk lahir normal',
      'Tunggu observasi hingga kehamilan 42 minggu',
      'Tindakan versi luar memutar posisi kepala',
    ],
    c: 1,
    e: 'Pada plasenta previa totalis dengan usia kehamilan ≥ 36–37 minggu atau perdarahan aktif bermakna berulang/kontraksi tak terhentikan, kehamilan diterminasi melalui Seksio Sesarea.',
  },
  // 33
  {
    topic: 'Kehamilan Ektopik Interstisial / Kornual',
    v: 'Pasien terlambat haid 11 minggu datang tiba-tiba dalam keadaan syok berat akibat ruptur kehamilan ektopik yang tertanam di segmen tuba paling proksimal yang menembus dinding otot uterus (pars interstisialis/kornual). Mengapa kehamilan ektopik jenis ini paling terlambat pecah namun paling mematikan dibanding ektopik ampula/ismus?',
    o: [
      'Karena janin ektopik dapat lahir normal pervaginam',
      'Karena hanya menimbulkan keputihan ringan saja',
      'Karena area kornu tidak memiliki pembuluh darah',
      'Tumbuh lebih besar & dekat arteri uterina-ovarika',
      'Karena pemeriksaan β-hCG urin selalu negatif',
    ],
    c: 3,
    e: 'Kehamilan ektopik interstisial (kornual) meski hanya ~2–4% kasus menyumbang proporsi kematian tertinggi karena miometrium tebal memungkinkan pertumbuhan lebih lama hingga akhirnya pecah di area vaskularisasi tinggi arteri uterina-ovarika.',
  },
  // 34
  {
    topic: 'Perdarahan Jalan Lahir Awal Sebelum Kuretase: Menyingkirkan Lesi Non-Obstetrik',
    v: 'Seorang ibu hamil usia 18 minggu mengalami perdarahan merah terang sedikit-sedikit selama 2 minggu. Dokter tidak boleh langsung menyimpulkan perdarahan berasal dari plasenta sebelum melakukan pemeriksaan inspekulo steril, karena penyebab non-obstetrik penting yang sering tampak pada pemeriksaan inspekulo serviks adalah?',
    o: [
      'Batu saluran kemih ginjal kanan',
      'Fistula ani pascaabses perianal',
      'Kista jinak di parenkim hati',
      'Karsinoma/polip serviks atau laserasi',
      'Apendisitis akut tanpa komplikasi',
    ],
    c: 3,
    e: 'Inspekulo lembut selalu membantu membedakan sumber perdarahan dari rongga rahim (OUE) vs patologi lokal serviks/vagina (polip, servisitis, ektropion, atau bahkan kanker serviks pada kehamilan).',
  },
  // 35
  {
    topic: 'Uji Kleihauer-Betke atau Tes Apt pada Dugaan Perdarahan Janin (Vasa Previa / Trauma)',
    v: 'Dalam kondisi darurat tanpa waktu menunggu lama, dokter perlu mengetahui apakah darah yang keluar dari vagina (pada kecurigaan vasa previa) berasal dari sirkulasi JANIN atau IBU. Prinsip uji laboratorium cepat berbasis ketahanan Hemoglobin janin (HbF) terhadap basa kuat (NaOH) adalah?',
    o: [
      'Tes benzidin',
      'Tes Apt',
      'Uji koagulasi APTT',
      'Uji Widal',
      'Tes Coombs langsung',
    ],
    c: 1,
    e: 'Hemoglobin F (janin) tahan terhadap denaturasi alkali maupun asam; tes Apt membedakan cepat darah janin (tetap pink) vs darah ibu (cokelat) secara bedside bila tidak mengancam penundaan SC cito pada gawat janin.',
  },
  // 36
  {
    topic: 'Kapan Terapi Progesteron Diberikan pada Abortus Iminens / Pencegahan Preterm?',
    v: 'Menurut pedoman obstetri berbasis bukti terbaru (seperti uji klinis PRISM & NICE), pasien dengan gejala abortus iminens (perdarahan kehamilan awal < 12–16 minggu dengan janin hidup intrauterin) yang PALING memperoleh peningkatan bermakna angka kelahiran hidup dari suplementasi progesteron mikronisasi vaginal adalah?',
    o: [
      'Pasien abortus inkomplit dengan serviks terbuka',
      'Semua wanita tanpa riwayat apa pun tanpa USG',
      'Pasien dengan kehamilan ektopik terganggu ruptur',
      'Perdarahan awal DENGAN riwayat keguguran dulu',
      'Pasien dengan gambaran mola hidatidosa komplit',
    ],
    c: 3,
    e: 'Uji klinis PRISM membuktikan bahwa pemberian progesteron mikronisasi vagina pada wanita dengan perdarahan awal kehamilan secara bermakna meningkatkan angka kelahiran hidup khususnya pada mereka yang memiliki riwayat keguguran sebelumnya.',
  },
  // 37
  {
    topic: 'Follow-up Pasca Evakuasi Mola Hidatidosa (Jadwal β-hCG)',
    v: 'Pasien pasca kuret hisap mola hidatidosa mengalami penurunan β-hCG secara bertahap hingga akhirnya mencapai kadar normal negatif (< 5 mIU/mL) pada minggu ke-7 pascatindakan. Mengapa pemantauan β-hCG tidak langsung dihentikan pada hasil negatif pertama tersebut?',
    o: [
      'Karena β-hCG harus naik kembali menjadi 50.000',
      'Pastikan negatif ≥ 6 bulan cegah PTG tertunda',
      'Karena wanita tidak bisa haid lagi 10 tahun',
      'Untuk menilai fungsi hormon kelenjar tiroid saja',
      'Agar pasien wajib kemoterapi profilaksis rutin',
    ],
    c: 1,
    e: 'Setelah mencapai nilai normal/negatif, β-hCG tetap dipantau berkala (umumnya tiap bulan selama 6 bulan pada mola komplit) sambil memakai kontrasepsi yang efektif sebelum diizinkan hamil kembali.',
  },
  // 38
  {
    topic: 'Faktor Risiko & Pencegahan Solusio Plasenta Berulang',
    v: 'Perempuan 30 tahun datang merencanakan kehamilan baru setelah kehamilan pertamanya mengalami solusio plasenta berat pada usia 34 minggu yang berkaitan dengan hipertensi kronis dan kebiasaan merokok. Faktor yang paling dapat dimodifikasi sebelum dan selama kehamilan berikutnya untuk menekan risiko kekambuhan solusio plasenta (~10–15%) adalah?',
    o: [
      'Menjalani tindakan kuretase sebelum konsepsi',
      'Stop rokok mutlak, kontrol TD aman, hindari kokain',
      'Melarang ibu minum air putih berlebihan saat hamil',
      'Mengonsumsi tablet aspirin dosis tinggi 1.000 mg',
      'Melakukan olahraga fisik intensitas sangat ekstrem',
    ],
    c: 1,
    e: 'Hipertensi kronis/preeklampsia, merokok, kokain, KPD lama, polihidramnion dekompresi cepat, trauma abdomen, dan riwayat solusio sebelumnya adalah faktor risiko utama solusio plasenta; pengendalian TD dan penghentian rokok sangat menurunkan risiko berulang.',
  },
  // 39
  {
    topic: 'Komplikasi Akhir Kehamilan dengan Plasenta Previa: Malpresentasi Janin',
    v: 'Pada pasien hamil trimester III dengan plasenta previa totalis, sering kali pada pemeriksaan Leopold ditemukan letak janin tidak memanjang kepala di bawah melainkan letak lintang atau letak sungsang, dengan bagian terbawah janin masih tinggi di atas PAP. Mengapa hal ini sangat sering menyertai plasenta previa?',
    o: [
      'Karena kadar hormon progesteron turun drastis',
      'Karena janin selalu berukuran kecil 500 gram',
      'Akibat defisiensi berat kalsium selama hamil',
      'Karena panjang tali pusat melebihi 3 meter',
      'Massa plasenta tutupi PAP halangi kepala masuk',
    ],
    c: 4,
    e: 'Adanya plasenta di segmen bawah rahim menyempitkan ruang masuk panggul sehingga bagian terbawah janin gagal berakomodasi dan menetap tinggi atau mengalami malpresentasi (sungsang/lintang); adanya kepala masih melayang di atas PAP atau malpresentasi pada multipara selalu mewaspadai plasenta previa.',
  },
  // 40
  {
    topic: 'Beda Abortus Imminens vs Servisitis/Polip pada Kehamilan Muda',
    v: 'Perempuan 24 tahun G1P0A0 hamil 9 minggu datang dengan keluhan keputihan agak berbau dan flek darah merah muda setelah berhubungan intim, tanpa nyeri perut sama sekali. Inspekulo menunjukkan serviks tertutup rapat, mukosa porsio tampak sangat merah meradang dan rapuh dengan cairan mukopurulen di ostium. Langkah terbaik adalah?',
    o: [
      'Tindakan laparoskopi diagnostik segera',
      'Kuretase segera karena dikira abortus inkomplit',
      'USG viabilitas + obati servisitis/vaginitis',
      'Berikan misoprostol 800 µg secara pervaginam',
      'Berikan antibiotik doksisiklin selama 14 hari',
    ],
    c: 2,
    e: 'Memeriksa dengan inspekulo membedakan perdarahan dari ostium (ancaman abortus) vs perdarahan permukaan serviks akibat servisitis/polip sehingga menghindari diagnosis keliru atau tindakan kuretase yang tidak perlu.',
  },
  // 41
  {
    topic: 'Klasifikasi Plasenta Previa Terbaru (Previa vs Letak Rendah)',
    v: 'Ibu hamil usia kehamilan 33 minggu menjalani USG transvaginal untuk mengevaluasi posisi plasenta setelah sebelumnya mengalami flek tanpa nyeri. Hasil USG menunjukkan tepi bawah plasenta tidak menutupi ostium uteri internum (OUI), tetapi berjarak hanya 1,2 cm (< 2 cm / 20 mm) dari OUI. Bagaimana klasifikasi dan rencana persalinan kondisi ini?',
    o: [
      'Plasenta letak rendah; SC jika tetap < 20 mm di 36 mgg',
      'Vasa previa melintasi ostium uteri internum',
      'Plasenta previa totalis menutupi seluruh serviks',
      'Solusio plasenta masif dengan gawat janin',
      'Letak plasenta normal di daerah fundus uteri',
    ],
    c: 0,
    e: 'Klasifikasi terminologi plasenta modern membagi hanya menjadi dua: Plasenta previa (menutupi OUI) dan Plasenta letak rendah (tepi plasenta ≤ 20 mm dari OUI tanpa menutupinya). Pada jarak ≤ 10–20 mm di kehamilan aterm, SC umumnya lebih aman karena risiko perdarahan intrapartum tinggi.',
  },
  // 42
  {
    topic: 'Abortus Inkomplit vs Abortus Komplit: Kriteria USG & Endometrium',
    v: 'Perempuan 27 tahun G1P0A0 hamil 10 minggu datang setelah keluar gumpalan darah besar dan jaringan menyerupai daging di rumah 6 jam lalu. Saat ini nyeri perut sudah mereda drastis, perdarahan tinggal bercak sedikit, dan pada pemeriksaan VT ostium serviks sudah MENUTUP serta USG transvaginal menunjukkan kavum uteri bersih dengan garis endometrium tipis (< 15 mm) tanpa sisa jaringan konsepsi maupun kantung gestasi. Diagnosis dan tata laksana yang tepat?',
    o: [
      'Abortus insipiens mengancam janin',
      'Kehamilan ektopik terganggu ruptur',
      'Abortus septik dengan syok endotoksin',
      'Penyakit trofoblas mola hidatidosa',
      'Abortus komplit; observasi & pantau infeksi',
    ],
    c: 4,
    e: 'Abortus komplit ditandai jaringan sudah keluar utuh, nyeri dan perdarahan mereda cepat, serviks menutup kembali, serta USG memperlihatkan kavum uteri kosong. Tidak dibutuhkan evakuasi/kuretase.',
  },
  // 43
  {
    topic: 'Kontraindikasi Pemeriksaan Dalam (VT) pada Perdarahan Antepartum!',
    v: 'Ibu hamil G3P2A0 usia kehamilan 32 minggu datang ke IGD dengan keluhan keluar darah merah segar cukup banyak dari kemaluan setelah bangun tidur, tanpa nyeri perut sama sekali. Kesadaran kompos mentis, TD 110/70 mmHg, nadi 92 ×/menit, DJJ 146 ×/menit. Mengapa dokter DILARANG KERAS langsung melakukan colok vagina (Vaginal Touche / VT) sebelum letak plasenta dipastikan lewat USG?',
    o: [
      'Karena pemeriksaan VT menyebabkan kehamilan kembar',
      'Karena VT dilarang pada seluruh trimester III inpartu',
      'Karena VT hanya menyakitkan ibu tanpa informasi',
      'Karena VT memicu preeklampsia berat dalam 5 menit',
      'Jari dapat merobek plasenta memicu perdarahan masif',
    ],
    c: 4,
    e: 'Pantangan emas obstetri pada perdarahan antepartum TM II–III: DILARANG melakukan colok vagina (VT) sebelum menyingkirkan plasenta previa menggunakan USG! (Bila sangat terpaksa di era pra-USG pun hanya dilakukan sebagai "double setup" di kamar operasi siap SC).',
  },
  // 44
  {
    topic: 'Kehamilan Ektopik Terganggu: Uji Kuldosentesis (Douglas Puncture)',
    v: 'Di puskesmas terpencil tanpa fasilitas USG memadai, seorang perempuan muda terlambat haid 6 minggu masuk dalam kondisi lemas pucat, nyeri perut bawah mendadak hebat, nyeri goyang porsio (+), kavum Douglas menonjol nyeri tekan, dan TD 80/50 mmHg. Bila dilakukan pungsi kavum Douglas (kuldosentesis), hasil khas yang memastikan perdarahan intraperitoneal akibat KET adalah?',
    o: [
      'Darah merah tua kecokelatan yang tidak membeku',
      'Cairan urin jernih steril berasal dari buli',
      'Udara bebas bertekanan dari perforasi usus',
      'Cairan jernih kekuningan 2 mL yang langsung membeku',
      'Cairan pus kuning kental berbau sangat busuk',
    ],
    c: 0,
    e: 'Pada kuldosentesis positif KET: didapatkan darah tua tidak membeku (akibat proses defibrinasi di rongga peritoneum). Saat ini di RS modern USG transvaginal menggantikan kuldosentesis, tetapi konsep darah tak membeku ini tetap penting secara klasik.',
  },
  // 45
  {
    topic: 'Blighted Ovum (Kehamilan Anembrionik)',
    v: 'Perempuan 28 tahun terlambat haid 9 minggu dengan tes kehamilan (+) datang dengan flek kecokelatan ringan. USG transvaginal menunjukkan kantung gestasi (GS) intrauterin berdiameter rata-rata (MSD) 28 mm yang tampak KOSONG sama sekali tanpa yolk sac dan tanpa pole janin (embrio). Diagnosis yang tepat adalah?',
    o: [
      'Mola hidatidosa komplit',
      'Kehamilan ektopik tuba',
      'Blighted ovum / Kehamilan anembrionik',
      'Kehamilan normal usia 5 minggu; evaluasi ulang 4 minggu lagi tanpa kecurigaan',
      'Abortus inkomplit',
    ],
    c: 2,
    e: 'Kriteria diagnostik pasti kegagalan kehamilan dini (blighted ovum/missed abortion): MSD ≥ 25 mm tanpa embrio, ATAU panjang CRL ≥ 7 mm tanpa denyut jantung janin, ATAU tidak munculnya embrio dengan detak jantung ≥ 2 minggu setelah terlihat kantung gestasi tanpa yolk sac.',
  },
  // 46
  {
    topic: 'Mola Hidatidosa: Tanda Khas "Snowstorm Appearance" & Kista Lutein Teka',
    v: 'Ibu hamil 14 minggu dengan hiperemesis berat, TFU setinggi pusat (20 minggu, lebih besar dari usia kehamilan), dan β-hCG > 250.000 mIU/mL menjalani USG. Selain gambaran vesikular multipel menyerupai badai salju ("snowstorm" / sarang lebah) tanpa janin di rongga rahim, kelainan penyerta jinak yang sering tampak di kedua ovarium pasien mola akibat rangsangan β-hCG ekstrem adalah?',
    o: [
      'Teratoma matur bilateral permanen',
      'Kista lutein teka bilateral',
      'Abses tubo-ovarium bilateral',
      'Mioma uteri subserosa ganda',
      'Kanker ovarium metastasis cepat',
    ],
    c: 1,
    e: 'Kadar β-hCG sangat tinggi (homolog dengan LH) merangsang sel teka ovarium membentuk kista lutein teka multiseptat bilateral; kondisi ini regresi spontan dalam beberapa bulan setelah evakuasi mola dan tidak boleh diangkat kecuali komplikasi torsio.',
  },
  // 47
  {
    topic: 'Inkompatibilitas Serviks (Cervical Insufficiency) & Tindakan Serklase (Cerclage)',
    v: 'Perempuan 31 tahun memiliki riwayat dua kali berturut-turut mengalami keguguran trimester II (usia 18 dan 20 minggu) yang berlangsung SANGAT CEPAT dan HAMPIR TANPA RASA NYERI kontraksi rahim (silent painless cervical dilation) dengan ketuban menonjol pecah dan lahir janin hidup sesaat. Untuk kehamilan ketiganya saat ini pada usia 13 minggu (janin hidup normal), intervensi bedah pencegahan yang paling tepat adalah?',
    o: [
      'Tindakan seksio sesarea pada usia 14 minggu',
      'Tindakan kuretase berulang pada usia 14 minggu',
      'Jahitan cerclage serviks di usia 12–14 minggu',
      'Pemberian suntikan oksitosin setiap minggu',
      'Tirah baring total terikat sepanjang 9 bulan',
    ],
    c: 2,
    e: 'Inkompetensi serviks klasik ditandai dilatasi serviks tanpa nyeri pada trimester II berulang menghasilkan kelahiran prematur/abortus lanjut. Terapi profilaksis berbasis riwayat atau panjang serviks < 25 mm pada kehamilan tunggal dengan riwayat preterm adalah cervical cerclage (McDonald/Shirodkar) plus suplementasi progesteron.',
  },
  // 48
  {
    topic: 'Tata Laksana Plasenta Akreta Spektrum (PAS) Pra-Persalinan',
    v: 'Ibu G3P2A0 bekas dua kali SC dengan plasenta previa totalis hasil USG Doppler/MRI menunjukkan hilangnya zona hipoekoik retroplasenta, lakuna vaskular luas ("Swiss cheese appearance"), dan pembuluh darah menembus hingga dinding kandung kemih (kecurigaan tinggi Plasenta Perkreta). Strategi kelahiran paling aman untuk menyelamatkan nyawa ibu?',
    o: [
      'Tindakan kuretase tajam pada usia 36 minggu',
      'Melahirkan normal lalu tarik paksa plasenta manual',
      'Drip infus oksitosin dosis tinggi selama 48 jam',
      'Tindakan versi luar memutar janin di poliklinik',
      'SC terencana + histerektomi tanpa lepas plasenta',
    ],
    c: 4,
    e: 'Mencoba melepaskan paksa plasenta akreta/inkreta/perkreta memicu perdarahan masif katastropik dalam hitungan detik! Penanganan baku emas adalah persiapan tim multidisiplin, SC terencana (insisi uterus menjauhi plasenta) diikuti histerektomi peripartum dengan plasenta dibiarkan di tempatnya.',
  },
  // 49
  {
    topic: 'Tanda Kematian Janin Intrauterin (IUFD) pada Foto/USG',
    v: 'Ibu hamil 30 minggu datang karena tidak merasakan gerakan janin sejak 3 hari lalu. Pada pemeriksaan USG tidak didapatkan aktivitas denyut jantung janin dan tidak tampak gerakan tubuh janin, serta terlihat tumpang tindih tulang-tulang tengkorak janin akibat likuefaksi otak (tanda Spalding pada foto/USG) dan halo edema kulit kepala. Langkah penting sebelum dan setelah induksi persalinan IUFD (terutama bila janin meninggal > 2–4 minggu)?',
    o: [
      'Biarkan janin meninggal di rahim 6 bulan lagi',
      'Berikan tokolitik nifedipin cegah kontraksi rahim',
      'Induksi pervaginam setelah cek profil koagulasi',
      'Berikan suntikan serum anti-tetanus dosis penuh',
      'Langsung lakukan SC darurat untuk selamatkan janin',
    ],
    c: 2,
    e: 'Retensi janin meninggal lama (> 2–4 minggu) melepaskan tromboplastin ke sirkulasi maternal yang dapat memicu Koagulopati Intravaskular Diseminata (DIC); evaluasi profil koagulasi dan utamakan persalinan pervaginam (bukan SC kecuali ada kontraindikasi obstetri mutlak seperti plasenta previa/bekas SC multipel).',
  },
  // 50
  {
    topic: 'Vasa Previa: Tes Cepat Membedakan Darah Janin vs Darah Ibu (Tes Apt / Kleihauer-Betke)',
    v: 'Saat ketuban seorang ibu inpartu pecah spontan, tiba-tiba keluar darah merah segar sedikit dari vagina dan dalam 2 menit DJJ langsung anjlok dari 140 menjadi 65 ×/menit lalu pola sinusoidal, sementara tanda vital ibu tetap stabil sempurna dan rahim tidak tegang! Selain segera melakukan Seksio Sesarea cito (karena curiga kuat vasa previa pecah), pemeriksaan cepat laboratorium di ruang bersalin untuk membedakan apakah darah berasal dari sirkulasi janin atau ibu adalah?',
    o: [
      'Tes Apt (denaturasi alkali)',
      'Skin Prick Test',
      'Tes Widal',
      'Tes Benedict urin',
      'Pemeriksaan kadar TSH',
    ],
    c: 0,
    e: 'Pada vasa previa yang ruptur, darah yang keluar adalah darah janin murni sehingga cepat terjadi syok hipovolemik fatal pada janin (DJJ anjlok/sinusoidal) walau TD ibu normal! Jangan tunggu hasil tes jika gawat janin akut — SC cito; bila stabil untuk konfirmasi, Tes Apt mendeteksi HbF resisten alkali.',
  },
];

export const OBSGYN1_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn1-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
