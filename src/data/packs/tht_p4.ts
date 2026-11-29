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
    topic: 'Rinitis Alergi — Klasifikasi ARIA & Terapi',
    v: 'Perempuan 22 tahun mengeluh bersin berulang, hidung gatal, rinore encer, dan hidung tersumbat sejak 4 bulan terakhir. Gejala terjadi hampir 6 hari/minggu dan mengganggu tidur serta prestasi kuliah. Terdapat riwayat asma ringan dan shiners alergi di bawah mata. Diagnosis menurut ARIA dan lini pertama adalah?',
    o: [
      'Rinitis alergi intermiten ringan — cukup dekongestan topikal 2 minggu',
      'Rinitis alergi persisten sedang-berat — kortikosteroid intranasal (INCS seperti flutikason/mometason) plus edukasi penghindaran alergen',
      'Rinitis vasomotor — antibiotik amoksisilin klavulanat',
      'Rinosinusitis bakterial akut — antijamur oral',
      'Polip nasi masif — kemoterapi sistemik',
    ],
    c: 1,
    e: 'Gejala > 4 hari/minggu DAN > 4 minggu berturut-turut = Persisten; mengganggu tidur/aktivitas = Sedang-Berat. Terapi utama ARIA untuk rinitis alergi persisten sedang-berat adalah kortikosteroid intranasal (INCS).',
  },
  // 02
  {
    topic: 'Pemeriksaan Fisik Khas Rinitis Alergi',
    v: 'Anak laki-laki 9 tahun sering menggosok-gosok hidung ke atas dengan telapak tangan hingga terbentuk garis melintang di sepertiga bawah dorsum nasi, disertai lingkar gelap infraorbital dan konka inferior pucat keunguan (livid) basah. Tanda klinis lipatan melintang di hidung dan lingkar mata tersebut berturut-turut adalah?',
    o: [
      'Battle sign dan Racoon eyes',
      'Allergic salute menghasilkan Allergic crease, serta Allergic shiners',
      'Nikolsky sign dan Hertoghe sign',
      'Chvostek sign dan Trousseau sign',
      'Tanda Kernig dan Brudzinski',
    ],
    c: 1,
    e: 'Menggosok hidung ke atas = allergic salute yang menimbulkan lipatan horizontal = allergic crease; bendungan vena periorbital = allergic shiners; ditambah garis lipatan kelopak bawah (Dennie-Morgan lines) dan konka livid pucat edema.',
  },
  // 03
  {
    topic: 'Uji Diagnostik Baku Emas Alergi Hidung',
    v: 'Mahasiswa 20 tahun dicurigai rinitis alergi persisten terhadap tungau debu rumah dan bulu kucing. Ia rutin minum cetirizin setiap hari hingga pagi sebelum kontrol. Untuk mengonfirmasi sensitisasi alergen spesifik dengan Skin Prick Test (SPT) agar hasil tidak negatif palsu, persiapan paling tepat adalah?',
    o: [
      'Menaikkan dosis cetirizin 2 kali lipat sebelum tes',
      'Menghentikan antihistamin minimal 3–7 hari sebelum dilakukan Skin Prick Test',
      'Melakukan foto polos Waters sebelum SPT',
      'Memberikan epinefrin subkutan sebelum tes tusuk kulit',
      'Langsung menyuntikkan kortikosteroid intramuskular',
    ],
    c: 1,
    e: 'Antihistamin (H1-blocker) menekan respons bentol dan eritema (wheal and flare) pada SPT, sehingga harus dihentikan minimal 3–7 hari sebelum SPT. Jika tidak bisa dihentikan, pilih pemeriksaan IgE spesifik serum (RAST/ImmunoCAP).',
  },
  // 04
  {
    topic: 'Rinitis Vasomotor vs Rinitis Alergi',
    v: 'Laki-laki 38 tahun mengeluh hidung tersumbat bergantian kanan dan kiri sejak 1 tahun, terutama saat pagi dingin atau mencium asap rokok dan parfum tajam. Tidak ada mata gatal, tidak ada riwayat atopi keluarga, uji tusuk kulit seluruh alergen negatif, eosinofil sekret hidung rendah. Konka tampak merah tua/hipertrofi. Diagnosis paling tepat?',
    o: [
      'Rinitis alergi persisten',
      'Rinitis vasomotor (non-alergik idiopatik akibat ketidakseimbangan otonom parasimpatis)',
      'Rinitis atrofi (ozena)',
      'Rinosinusitis jamur invasif',
      'Difteri nasal',
    ],
    c: 1,
    e: 'Rinitis vasomotor dipicu iritan non-imunologik (suhu dingin, bau menyengat, asap), hidung tersumbat bergantian, tanpa rasa gatal mata, SPT negatif, dan konka sering merah gelap/hipertrofi (beda dengan pucat livid pada rinitis alergi).',
  },
  // 05
  {
    topic: 'Rinitis Medikamentosa (Rebound Congestion)',
    v: 'Perempuan 29 tahun datang dengan keluhan hidung sangat tersumbat permanen. Selama 2 bulan terakhir pasien membeli sendiri semprot hidung oksimetazolin bebas di apotek dan memakainya 4–6 kali sehari agar bisa bernapas. Rinoskopi anterior menunjukkan konka sangat bengkak, merah daging (beefy red), dan tidak mengecil adekuat dengan vasokonstriktor topikal. Diagnosis dan tata laksana?',
    o: [
      'Rinitis alergi — naikkan frekuensi oksimetazolin tiap jam',
      'Rinitis medikamentosa — hentikan segera dekongestan topikal dan berikan kortikosteroid intranasal (plus steroid oral jangka pendek bila berat)',
      'Rinitis atrofi — irigasi NaCl + tetes glukosa',
      'Karsinoma nasofaring — radioterapi segera',
      'Rinitis bakterial — amoksisilin 10 hari',
    ],
    c: 1,
    e: 'Pemakaian dekongestan topikal (oxymetazoline/xylometazoline) > 3–5 hari memicu takifilaksis dan vasodilatasi rebound = rinitis medikamentosa. Terapinya menghentikan semprot dekongestan segera, ganti INCS, bila perlu tapering steroid oral singkat dan irigasi salin.',
  },
  // 06
  {
    topic: 'Rinitis Atrofi (Ozena)',
    v: 'Perempuan 45 tahun dikeluhkan bau busuk menyengat dari hidungnya yang justru tidak dirasakannya sendiri (anosmia), disertai sumbatan hidung dan kerak hijau tebal. Rinoskopi anterior memperlihatkan rongga hidung sangat lapang akibat atrofi berat konka inferior dan media, disertai krusta kehijauan berbau busuk. Etiologi tersering kondisi ini adalah?',
    o: [
      'Staphylococcus aureus dan Pseudomonas aeruginosa saja',
      'Klebsiella ozaenae pada rinitis atrofi primer (ozena)',
      'Haemophilus influenzae tipe b',
      'Corynebacterium diphtheriae',
      'Aspergillus fumigatus',
    ],
    c: 1,
    e: 'Trias rinitis atrofi (ozena): krusta kehijauan berbau busuk (fetor nasi), rongga hidung sangat lapang akibat atrofi konka, dan hiposmia/anosmia (pasien tidak sadar baunya sendiri). Bakteri klasik yang terkait adalah Klebsiella ozaenae.',
  },
  // 07
  {
    topic: 'Rinitis Kehamilan (Pregnancy Rhinitis)',
    v: 'Ibu hamil G2P1A0 usia kehamilan 26 minggu mengeluh hidung tersumbat sejak 6 minggu terakhir tanpa demam, tanpa sekret purulen, dan tidak pernah memiliki keluhan ini sebelum hamil. Rinoskopi anterior menunjukkan mukosa hidung edema hiperemis ringan tanpa polip. Terapi paling aman dan direkomendasikan sebagai lini awal adalah?',
    o: [
      'Pseudoefedrin oral dosis tinggi rutin tiap malam',
      'Oksimetazolin semprot rutin selama 3 bulan ke depan',
      'Irigasi hidung dengan larutan salin isotonik dan elevasi kepala saat tidur (plus budesonid intranasal bila sangat mengganggu)',
      'Doksisiklin oral 100 mg dua kali sehari',
      'Operasi konkotomi darurat',
    ],
    c: 2,
    e: 'Rinitis kehamilan terjadi akibat peningkatan estrogen/progesteron pada 6 minggu terakhir kehamilan dan membaik pascapersalinan. Penanganan teraman adalah non-farmakologis (cuci hidung NaCl 0,9%, olahraga ringan, elevasi kepala); hindari dekongestan kronik.',
  },
  // 08
  {
    topic: 'Rinosinusitis Akut Viral vs Bakterial (EPOS)',
    v: 'Laki-laki 33 tahun datang dengan hidung tersumbat dan ingus sejak 4 hari lalu disertai meriang ringan 1 hari di awal, sakit tenggorok ringan, dan kondisi perlahan membaik hari ini. Suhu saat ini 37,1 C, nyeri tekan wajah minimal. Diagnosis dan sikap terapi paling sesuai pedoman EPOS adalah?',
    o: [
      'Rinosinusitis bakterial akut — amoksisilin-klavulanat 14 hari',
      'Rinosinusitis viral akut (common cold) — terapi simtomatik, cuci hidung salin, analgesik, tanpa antibiotik',
      'Rinosinusitis jamur kronis — operasi FESS segera',
      'Abses subperiosteal orbita — seftriakson IV',
      'Rinitis medikamentosa — antijamur topikal',
    ],
    c: 1,
    e: 'Rinosinusitis akut < 10 hari yang tidak mengalami perburukan setelah hari ke-5 (double sickening) bersifat viral (common cold). Jangan berikan antibiotik; beri tata laksana simtomatik.',
  },
  // 09
  {
    topic: 'Kriteria Rinosinusitis Bakterial Akut (ABRS)',
    v: 'Perempuan 35 tahun awalnya pilek encer selama 4 hari dan sempat membaik di hari ke-5, namun sejak hari ke-6 mendadak demam 38,8 C, nyeri pipi kanan berat terutama saat menunduk, ingus kental kuning-hijau unilateral, dan LED meningkat. Pola perjalanan klinis tersebut mengindikasikan?',
    o: [
      'Rinitis alergi musiman',
      'Rinosinusitis bakterial akut (double sickening + >= 3 kriteria: demam > 38 C, nyeri lokal hebat unilateral, sekret purulen, peningkatan CRP/LED)',
      'Rinosinusitis viral biasa yang tidak butuh evaluasi',
      'Polip antrokoanal jinak tanpa infeksi',
      'Angiofibroma nasofaring belia',
    ],
    c: 1,
    e: 'Kriteria ABRS menurut EPOS terpenuhi bila ada >= 3 tanda: sekret berubah purulen/unilateral, nyeri wajah lokal berat, demam > 38 C, peningkatan LED/CRP, dan double sickening (membaik lalu memburuk lagi). Terapi lini pertama: amoksisilin atau amoksisilin-klavulanat.',
  },
  // 10
  {
    topic: 'Sinusitis Maksilaris Odontogenik',
    v: 'Laki-laki 42 tahun datang dengan keluhan pipi kanan nyeri tekan, keluar cairan kental sangat berbau busuk dari lubang hidung kanan saja, dan riwayat sakit gigi geraham atas kanan berlubang besar yang belum dicabut sejak 3 bulan lalu. Pemeriksaan mulut menunjukkan karies profunda M1 maksila kanan positif perkusi. Kondisi ini adalah?',
    o: [
      'Sinusitis frontalis bilateral primer',
      'Sinusitis maksilaris odontogenik unilateral kanan akibat penjalaran infeksi gigi premolar/molar rahang atas ke dasar antrum maksila',
      'Rinitis atrofi akibat alergi',
      'Karsinoma sinonasal stadium lanjut',
      'Mucocele sinus sfenoid',
    ],
    c: 1,
    e: 'Akar gigi P2, M1, M2 rahang atas berbatasan sangat dekat dengan dasar sinus maksilaris. Infeksi gigi (karies/abses periapikal) menembus ke antrum maksila menimbulkan sinusitis maksilaris dentogen yang bau busuk unilateral dan butuh eradikasi sumber gigi + antibiotik mencakup anaerob.',
  },
  // 11
  {
    topic: 'Pemeriksaan Penunjang Posisi Waters pada Sinusitis',
    v: 'Dokter puskesmas tanpa fasilitas CT-scan hendak mengevaluasi kecurigaan sinusitis maksilaris akut pada pasien dengan nyeri pipi, post-nasal drip purulen, dan nyeri kepala. Proyeksi foto polos kepala yang paling optimal menampakkan kedua sinus maksilaris tanpa tumpang tindih tulang petrosa adalah?',
    o: [
      'Posisi Caldwell (occipitofrontal)',
      'Posisi Waters (occipitomental) dengan sudut 37 derajat dan mulut terbuka',
      'Posisi Schuller lateral',
      'Posisi Stenvers',
      'Posisi Submentoverteks (Hirtz)',
    ],
    c: 1,
    e: 'Foto posisi Waters (occipitomental) paling baik memvisualisasi sinus maksilaris (tampak perselubungan atau air-fluid level); posisi Caldwell memvisualisasi sinus frontalis dan etmoidalis; posisi lateral menilai sinus sfenoidalis.',
  },
  // 12
  {
    topic: 'Kriteria Rinosinusitis Kronis (CRS)',
    v: 'Laki-laki 46 tahun mengeluh hidung tersumbat dan sekret hidung kental yang menetap tanpa henti selama 4 bulan penuh disertai penurunan penciuman dan rasa tertekan di dahi dan pipi. Menurut definisi EPOS, batasan durasi minimal untuk menegakkan Rinosinusitis Kronis adalah?',
    o: [
      'Lebih dari 10 hari',
      'Minimal 4 minggu (>= 28 hari)',
      'Minimal 12 minggu (>= 3 bulan) tanpa resolusi gejala total',
      'Minimal 6 bulan',
      'Minimal 1 tahun',
    ],
    c: 2,
    e: 'Definisi Rinosinusitis Kronis (EPOS): inflamasi mukosa hidung dan sinus paranasal dengan >= 2 gejala (salah satunya wajib hidung tersumbat atau sekret hidung/post-nasal drip) berlangsung >= 12 minggu tanpa perbaikan total.',
  },
  // 13
  {
    topic: 'FESS & Kompleks Ostiomeatal (KOM)',
    v: 'Seorang pasien rinosinusitis kronis tanpa respons setelah terapi medikamentosa maksimal menjalani CT-scan sinus paranasal potongan koronal sebelum tindakan FESS (Functional Endoscopic Sinus Surgery). Struktur kunci sebagai jalur drainase utama sinus maksila, etmoid anterior, dan frontal yang dievaluasi pada CT-scan adalah?',
    o: [
      'Resesus sfenoetmoidalis',
      'Kompleks ostiomeatal (meatus media, hiatus semilunaris, infundibulum etmoid, prosesus unsinatus, bula etmoidalis)',
      'Duktus nasolakrimalis di meatus inferior',
      'Foramen sfenopalatina',
      'Tuba Eustachius',
    ],
    c: 1,
    e: 'Kompleks Ostiomeatal (KOM) di meatus nasi media merupakan muara drainase gabungan sinus maksilaris, etmoid anterior, dan frontalis. Sumbatan KOM menjadi patofisiologi utama rinosinusitis dan target utama bedah FESS.',
  },
  // 14
  {
    topic: 'Komplikasi Orbita Sinusitis — Klasifikasi Chandler',
    v: 'Anak perempuan 10 tahun mengalami demam tinggi, ingus purulen sejak 1 minggu, lalu sejak kemarin kelopak mata kanan bengkak merah, proptosis bola mata terdorong ke inferolateral, nyeri hebat saat menggerakkan mata, keterbatasan gerak ekstraokular (oftalmoplegia), dan visus mulai turun. Menurut klasifikasi Chandler, kelainan ini minimal sudah mencapai stadium?',
    o: [
      'Stadium 1: Edema inflamatorius periorbital (selulitis preseptal)',
      'Stadium 2–4: Selulitis orbita / Abses subperiosteal / Abses orbita (sudah menembus septum orbita!)',
      'Rinitis alergi dengan edema kelopak mata saja',
      'Hordeolum eksternum sederhana',
      'Konjungtivitis viral ringan',
    ],
    c: 1,
    e: 'Tanda bahaya komplikasi post-septal (Chandler 2–4): proptosis, gangguan gerak bola mata (oftalmoplegia), kemosis berat, dan penurunan tajam penglihatan — membutuhkan rawat inap, antibiotik IV spektrum luas, CT-scan kontras, dan pertimbangan drainase bedah segera.',
  },
  // 15
  {
    topic: 'Trombosis Sinus Kavernosus (Komplikasi Sinusitis)',
    v: 'Pasien rinosinusitis sfenoid/etmoid akut berat datang dengan demam tinggi menggigil, nyeri kepala hebat, oftalmoplegia BILATERAL, proptosis progresif ke dua mata, kemosis, serta parestesia area nervus V1–V2. Keterlibatan saraf kranial bilateral dari satu fokus sinus sangat khas untuk?',
    o: [
      'Selulitis preseptal unilateral',
      'Trombosis sinus kavernosus (Chandler stadium V)',
      'Polip nasi bilateral',
      'Bell palsy bilateral',
      'Keratitis herpes simpleks',
    ],
    c: 1,
    e: 'Sinus kavernosus kiri dan kanan berhubungan lewat sinus interkavernosus; trombosis sinus kavernosus menimbulkan gejala oftalmoplegia (N. III, IV, VI), edema/proptosis yang cepat menjadi BILATERAL, dan toksisitas sistemik berat.',
  },
  // 16
  {
    topic: 'Mukokel Sinus Frontal (Komplikasi Lokal)',
    v: 'Laki-laki 50 tahun dengan riwayat sinusitis kronis menahun datang dengan benjolan lunak tidak nyeri tekan yang membesar perlahan di sudut superomedial orbita kanan sejak 1 tahun, mendorong bola mata bergeser ke bawah dan ke samping (inferolateral) disertai diplopia. Tidak ada demam. Diagnosis paling mungkin?',
    o: [
      'Mukokel sinus frontalis',
      'Selulitis orbita akut',
      'Karsinoma sel basal kelopak bawah',
      'Dakriosistitis akut',
      'Polip antrokoanal',
    ],
    c: 0,
    e: 'Mukokel merupakan kista berisi mukus akibat obstruksi ostium sinus kronis yang perlahan mengerosi tulang dinding sinus. Mukokel frontal/etmoid mendorong bola mata ke inferolateral tanpa tanda inflamasi akut (kecuali terinfeksi menjadi piokel).',
  },
  // 17
  {
    topic: 'Polip Nasi vs Hipertrofi Konka',
    v: 'Laki-laki 44 tahun mengeluh hidung tersumbat progresif bilateral dan penciuman hilang (anosmia) sejak 1 tahun. Pada rinoskopi anterior tampak massa bertangkai berwarna pucat keabuan, mengkilap seperti buah anggur/mutiara, lunak, tidak nyeri saat disentuh kapas, dan TIDAK mengecil setelah disemprot efedrin 1%. Diagnosisnya adalah?',
    o: [
      'Konka inferior hipertrofi',
      'Polip nasi (tidak nyeri, pucat mengkilap, tidak mengecil dengan vasokonstriktor)',
      'Angiofibroma nasofaring (mudah berdarah masif)',
      'Karsinoma sinonasal nekrotik',
      'Abses septum nasi',
    ],
    c: 1,
    e: 'Perbedaan kunci rinoskopi: Polip nasi berwarna pucat mengkilap transparan, bertangkai, mudah digerakkan, tidak nyeri tekan, dan tidak mengecil pada tes vasokonstriktor topikal; sedangkan konka hipertrofi berwarna kemerahan, menempel di dinding lateral, dan menyusut dengan dekongestan topikal.',
  },
  // 18
  {
    topic: 'Trias Samter (Aspirin-Exacerbated Respiratory Disease)',
    v: 'Perempuan 37 tahun datang dengan sumbatan hidung kronis akibat polip nasi bilateral berulang meski pernah dioperasi. Ia memiliki asma bronkial sulit terkontrol dan langsung mengalami serangan sesak napas berat disertai mengi 30 menit setelah minum aspirin atau ibuprofen. Sindrom ini dikenal sebagai?',
    o: [
      'Sindrom Kartagener',
      'Trias Samter (AERD: Asma + Polip Nasi + Hipersensitivitas Aspirin/OAINS)',
      'Sindrom Gradenigo',
      'Sindrom Horner',
      'Granulomatosis Wegener',
    ],
    c: 1,
    e: 'Trias Samter (Aspirin-Exacerbated Respiratory Disease) terdiri dari asma bronkial, rinosinusitis kronis dengan polip nasi, dan reaksi bronkospasme/rinore akibat penghambatan COX-1 oleh aspirin/OAINS (menggeser asam arakidonat ke jalur leukotrien).',
  },
  // 19
  {
    topic: 'Polip Antrokoanal (Polip Killian)',
    v: 'Remaja laki-laki 16 tahun mengeluh sumbatan hidung KIRI saja yang makin berat hingga napas mulut dan mendengkur. Rinoskopi anterior menunjukkan massa polipoid tunggal berasal dari meatus media kiri yang memanjang ke belakang memenuhi nasofaring (tampak massa pucat menggantung di belakang uvula saat orofaring diperiksa). Diagnosisnya adalah?',
    o: [
      'Polip nasi alergi bilateral multipel',
      'Polip antrokoanal (Killian polyp)',
      'Hipertrofi adenoid biasa',
      'Karsinoma nasofaring tipe WHO-3',
      'Papiloma inverted bilateral',
    ],
    c: 1,
    e: 'Polip antrokoanal (Killian polyp) khas terjadi pada remaja/dewasa muda, bersifat soliter dan UNILATERAL, berasal dari mukosa sinus maksilaris, keluar melalui ostium ke meatus media, dan tumbuh ke posterior menuju koana/nasofaring.',
  },
  // 20
  {
    topic: 'Klasifikasi Derajat Polip Nasi (Mackay/Lund)',
    v: 'Pada rinoskopi anterior pasien rinosinusitis kronis, terlihat massa polip nasi yang telah melewati batas bawah konka media namun belum menyentuh dasar rongga hidung (masih di atas tepi bawah konka inferior). Berdasarkan derajat polip nasi klasik, pasien ini berada pada?',
    o: [
      'Derajat 0 (tidak ada polip)',
      'Derajat 1 (polip masih terbatas di meatus media)',
      'Derajat 2 (polip keluar dari meatus media, tampak di rongga hidung tetapi belum mencapai dasar kavum nasi)',
      'Derajat 3 (polip masif memenuhi hampir seluruh rongga hidung sampai dasar)',
      'Derajat 4 (polip keluar menonjol keluar dari nares anterior)',
    ],
    c: 2,
    e: 'Klasifikasi Mackay/Lildholdt sederhana: Derajat 1 = polip hanya di meatus media (tidak melewati tepi bawah konka media); Derajat 2 = polip melewati tepi bawah konka media tetapi tidak menyentuh batas bawah konka inferior/dasar rongga hidung; Derajat 3 = polip masif menyentuh dasar/septum menutup total kavum nasi.',
  },
  // 21
  {
    topic: 'Rinosinusitis Jamur Alergi (AFRS) vs Bola Jamur (Fungus Ball)',
    v: 'Perempuan 52 tahun dengan diabetes terkontrol mengeluh nyeri pipi kiri kronis berulang. CT-scan sinus tanpa kontras menunjukkan satu sinus maksilaris kiri terisi massa heterogen hiperdens dengan gambaran kalsifikasi logam ("metallic density") tanpa erosi tulang dinding sinus. Kemungkinan besar diagnosisnya adalah?',
    o: [
      'Mukormikosis rinoserebral fulminan',
      'Fungus ball / mycetoma sinus maksilaris (rinosinusitis jamur non-invasif)',
      'Karsinoma sel skuamosa sinus maksila',
      'Polip alergi bilateral',
      'Rinitis vasomotor',
    ],
    c: 1,
    e: 'Fungus ball (misetoma) umumnya mengenai 1 sinus (tersering maksila) pada pasien imunokompeten, tanpa invasi jaringan maupun destruksi tulang, memberi gambaran hiperdens/kalsifikasi pada CT-scan, dan diterapi dengan evakuasi bedah endoskopik tanpa antijamur sistemik.',
  },
  // 22
  {
    topic: 'Mukormikosis Rinoserebral Invasif (Gawat Darurat)',
    v: 'Laki-laki 60 tahun penderita diabetes melitus tipe 2 tidak terkontrol (ketoasidosis diabetik) mengalami demam, nyeri wajah hebat, pembengkakan periorbital cepat, dan saat rinoskopi ditemukan krusta atau mukosa septum dan konka berwarna HITAM NEKROTIK tidak berdarah. Tindakan emergensi yang paling tepat?',
    o: [
      'Obat tetes hidung oksimetazolin dan pulangkan',
      'Rawat inap segera: kontrol gula darah/KAD agresif, Amfoterisin B intravena, dan debridemen bedah radikal jaringan nekrotik',
      'Irigasi NaCl hangat saja selama 2 minggu',
      'Pemberian kortikosteroid dosis tinggi tunggal',
      'Observasi rawat jalan dengan cetirizin',
    ],
    c: 1,
    e: 'Rinosinusitis jamur invasif akut (Mukormikosis) klasik menyerang pasien KAD/imunokompromais berat dengan eskar hitam nekrotik akibat trombosis angioinvasif. Harus segera diberi Amfoterisin B IV, koreksi hiperglikemia/asidosis, dan debridemen bedah.',
  },
  // 23
  {
    topic: 'Epistaksis Anterior — Plexus Kiesselbach',
    v: 'Anak laki-laki 8 tahun datang diantar ibunya karena mimisan dari lubang hidung kiri setelah mengorek hidung. Darah menetes keluar dari depan hidung, tampak titik perdarahan merah segar pada mukosa anterior septum nasi (area Little). Pembuluh darah yang menyusun plexus pada lokasi tersering epistaksis ini adalah?',
    o: [
      'Pleksus Woodruff di bagian posterior meatus media',
      'Pleksus Kiesselbach (anastomosis A. etmoidalis anterior, A. labialis superior, A. palatina mayor, A. sfenopalatina)',
      'Arteri karotis interna langsung',
      'Vena jugularis interna',
      'Arteri tiroidea superior',
    ],
    c: 1,
    e: 'Sekitar 90% epistaksis berasal dari bagian anterior septum nasi yaitu Plexus Kiesselbach (Little area), sedangkan 10% berasal dari bagian posterior yaitu Plexus Woodruff.',
  },
  // 24
  {
    topic: 'Pertolongan Pertama Epistaksis Anterior (Metode Trotter)',
    v: 'Seorang remaja mengalami mimisan anterior ringan yang baru berlangsung 3 menit. Posisi tubuh dan penekanan mekanis pertolongan pertama yang benar sebelum dilakukan tampon atau kauter adalah?',
    o: [
      'Mendongakkan kepala jauh ke belakang agar darah tidak menetes ke baju',
      'Duduk tegak agak mencondongkan kepala ke DEPAN dan menekan cuping hidung (ala nasi) kuat-kuat terhadap septum selama 10–15 menit sambil bernapas lewat mulut',
      'Berbaring telentang datar tanpa menekan hidung',
      'Memasukkan tisu kering kecil ke hidung lalu mendongak',
      'Kompres panas pada pangkal hidung',
    ],
    c: 1,
    e: 'Mencondongkan badan/kepala ke depan mencegah darah tertelan ke lambung (memicu muntah) atau masuk ke jalan napas/aspirasi; tekan bagian lunak cuping hidung secara kontinu 10–15 menit.',
  },
  // 25
  {
    topic: 'Tata Laksana Lanjutan Epistaksis Anterior Menetap',
    v: 'Laki-laki 28 tahun datang ke IGD karena mimisan hidung kanan sejak 30 menit tidak berhenti dengan penekanan jari. Setelah bekuan darah dibersihkan dan kapas berisikan lidokain + efedrin dimasukkan sementara, tampak jelas satu pembuluh darah kecil aktif merembes di area Kiesselbach anterior. Tindakan definitif paling tepat adalah?',
    o: [
      'Memasang tampon posterior Bellocq',
      'Kauterisasi kimia dengan perak nitrat (AgNO3) atau kauter elektrik di satu sisi septum, atau pasang tampon anterior kasa vaselin/antibiotik',
      'Ligasi arteri karotis eksterna',
      'Trakeostomi cito',
      'Embolisasi angiografi langsung',
    ],
    c: 1,
    e: 'Jika sumber perdarahan anterior terlihat jelas dan terlokalisasi, lakukan kauterisasi kimia (AgNO3) atau elektrokauter hanya pada sisi berdarah (hindari kauter bilateral septum serentak karena risiko perforasi septum). Bila difus/masif, pasang tampon anterior 2×24 jam.',
  },
  // 26
  {
    topic: 'Epistaksis Posterior — Tampon Bellocq',
    v: 'Laki-laki 64 tahun dengan hipertensi krisis (TD 200/115 mmHg) datang dengan perdarahan hidung hebat kedua lubang dan darah terus mengalir deras di dinding belakang faring meskipun sudah dipasang tampon anterior padat. Diagnosis dan tindakan invasif spesifik THT yang diindikasikan adalah?',
    o: [
      'Epistaksis anterior ringan — ulangi penekanan cuping hidung 5 menit',
      'Epistaksis posterior (Plexus Woodruff / cabang A. sfenopalatina) — pasang tampon posterior Bellocq (atau kateter Foley balon posterior) + kontrol tekanan darah + rawat inap',
      'Polip nasi berdarah — beri antihistamin oral',
      'Rinitis atrofi — irigasi NaCl',
      'Karsinoma laring — langsung laringektomi',
    ],
    c: 1,
    e: 'Darah mengalir masif ke orofaring meski tampon anterior terpasang baik menandakan epistaksis posterior (usia lanjut, hipertensi, berasal dari A. sfenopalatina / Plexus Woodruff). Tindakan THT adalah pemasangan tampon posterior Bellocq atau kateter Foley balon, plus kontrol hipertensi.',
  },
  // 27
  {
    topic: 'Komplikasi Tampon Posterior Bellocq & Lama Pemasangan',
    v: 'Seorang pasien hipertensi dipasang tampon posterior Bellocq dengan kateter balon karena epistaksis posterior refrakter dan dirawat di bangsal. Mengingat risiko nekrosis tekanan mukosa, infeksi sinus/tuba, dan syok toksik stafilokokus, berapa lama maksimal tampon posterior/anterior konvensional boleh dipertahankan sebelum dievaluasi atau dilepas?',
    o: [
      'Maksimal 6 jam saja',
      '2–3 hari (48–72 jam) disertai pemberian antibiotik profilaksis spektrum luas dan pemantauan saturasi oksigen',
      '14 hari penuh tanpa antibiotik',
      '30 hari terus menerus',
      'Boleh ditinggal selamanya hingga lepas sendiri',
    ],
    c: 1,
    e: 'Tampon anterior maupun posterior umumnya dipertahankan 2–3 hari (48–72 jam) dengan perlindungan antibiotik profilaksis guna mencegah rinosinusitis, otitis media akibat sumbatan tuba, nekrosis mukosa, maupun toxic shock syndrome.',
  },
  // 28
  {
    topic: 'Hematoma Septum Nasi (Kegawatdaruratan Rinoplasti/Trauma)',
    v: 'Laki-laki 19 tahun mengalami trauma tumpul hidung akibat terpukul bola futsal 6 jam lalu. Sekarang hidung tersumbat total kedua sisi. Pada rinoskopi anterior tampak pembengkakan septum nasi bilateral licin, merah gelap, berfluktuasi lunak saat disentuh spatel/kapas sehingga menyumbat kedua rongga hidung. Tindakan SEGERA yang wajib dilakukan adalah?',
    o: [
      'Kompres es dan beri obat tetes hidung lalu kontrol 2 minggu lagi',
      'Insisi dan drainase segera (evakuasi bekuan darah) dilanjutkan pemasangan tampon anterior bilateral + antibiotik profilaksis',
      'Pemberian antibiotik oral saja tanpa insisi',
      'Menunggu resorpsi spontan 1 bulan',
      'Rinoplasti kosmetik elektif 6 bulan kemudian',
    ],
    c: 1,
    e: 'Hematoma septum nasi memutus suplai darah mukoperikondrium ke kartilago kuadrangular septum! Jika tidak segera diinsisi dan didrainase + tampon penekan, dalam 48–72 jam terjadi abses septum dan nekrosis kartilago yang menimbulkan deformitas saddle nose.',
  },
  // 29
  {
    topic: 'Komplikasi Hematoma Septum Terlambat (Saddle Nose)',
    v: 'Pasien trauma hidung yang mengalami pembengkakan septum fluktuatif 1 minggu lalu datang kembali karena hidung semakin nyeri berdenyut, demam 38,9 C, keluar pus, dan tampak batang hidung bagian kartilago melesak turun ke dalam. Komplikasi struktural khas akibat abses/nekrosis septum ini adalah?',
    o: [
      'Deformitas saddle nose (hidung pelana)',
      'Hidung paruh burung kakatua (parrot beak)',
      'Bifid uvula',
      'Telekantus kongenital',
      'Mikrotia grade III',
    ],
    c: 0,
    e: 'Nekrosis kartilago septum akibat hematoma/abses septum yang terlambat didrainase menyebabkan kolaps penopang dorsum nasi dan menghasilkan deformitas khas saddle nose (hidung pelana).',
  },
  // 30
  {
    topic: 'Deviasi Septum Nasi',
    v: 'Laki-laki 26 tahun mengeluh hidung kiri terus tersumbat sejak bertahun-tahun dan sering mimisan ringan serta nyeri wajah unilateral di sisi kiri. Rinoskopi anterior menunjukkan septum nasi melengkung tajam (bentuk C/spina) menyentuh konka inferior kiri disertai hipertrofi kompensatorik konka kanan. Penanganan definitif untuk keluhan persisten ini adalah?',
    o: [
      'Antihistamin seumur hidup',
      'Septoplasti (koreksi bedah deviasi septum nasi)',
      'Pemberian dekongestan topikal tanpa batas waktu',
      'Kemoterapi sistemik',
      'Irigasi hidung antibiotik 3 bulan',
    ],
    c: 1,
    e: 'Deviasi septum nasi merupakan kelainan anatomis tulang/kartilago sehingga tidak sembuh dengan obat. Bila menimbulkan obstruksi jalan napas hidung berat, sinusitis berulang, atau epistaksis kontak, terapi definitif adalah septoplasti.',
  },
  // 31
  {
    topic: 'Benda Asing Hidung pada Anak (Corpus Alienum)',
    v: 'Anak perempuan 4 tahun dibawa ibunya karena lubang hidung KANAN mengeluarkan ingus kental kuning kehijauan berbau sangat busuk sejak 4 hari, sedangkan lubang hidung kiri bersih tanpa ingus. Ibu menyangkal anak demam tinggi. Kemungkinan paling sering dan prinsip ekstraksinya adalah?',
    o: [
      'Sinusitis maksilaris kronis bilateral — beri amoksisilin saja',
      'Benda asing (corpus alienum) hidung kanan — ekstraksi hati-hati dengan pengait tumpul (hook) atau forcep buaya di bawah visualisasi lampu kepala yang baik',
      'Karsinoma nasofaring — biopsi segera',
      'Polip nasi bilateral — steroid oral',
      'Rinitis alergi — cetirizin sirup',
    ],
    c: 1,
    e: 'Sekret hidung unilateral purulen dan sangat bau busuk pada balita hampir patognomonik untuk benda asing hidung hingga terbukti sebaliknya! Ekstraksi benda bulat memakai pengait (hook) dari belakang ke depan (hindari pinset biasa pada manik-manik licin karena bisa terdorong ke nasofaring/aspirasi).',
  },
  // 32
  {
    topic: 'Bahaya Baterai Kancing (Button Battery) di Hidung',
    v: 'Balita 3 tahun baru saja memasukkan baterai kancing jam tangan ke lubang hidung kirinya 2 jam lalu. Anak menangis kesakitan, tampak cairan kehitaman korosif keluar dari nares kiri. Sikap dokter yang paling tepat adalah?',
    o: [
      'Menunda ekstraksi sampai besok pagi di poli THT rutin',
      'Melakukan irigasi dengan NaCl 0,9% berulang sebelum mengambil baterai',
      'Ekstraksi SEGERA sebagai kasus gawat darurat absolut karena baterai kancing menimbulkan luka bakar kimia alkali dan nekrosis perforasi septum dalam hitungan jam',
      'Memberikan tetes telinga karbogliserin',
      'Memberikan antibiotik lalu observasi 3 hari',
    ],
    c: 2,
    e: 'Baterai kancing di rongga hidung (lingkungan lembap mukosa) membangkitkan arus listrik yang menghasilkan hidroksida (nekrosis likuefaksi alkali cepat), merusak mukosa dan septum dalam 2–4 jam! Wajib diekstraksi cito dan JANGAN diirigasi cairan sebelum benda diambil karena justru mempercepat konduksi arus.',
  },
  // 33
  {
    topic: 'Rinolit (Batu Hidung)',
    v: 'Perempuan 32 tahun mengeluh hidung kanan tersumbat bertahun-tahun dengan sekret mukopurulen unilateral dan bau busuk. Rinoskopi anterior menunjukkan massa berkapur keras berwarna keabu-abuan kasar yang berbunyi keras saat disentuh probe logam di dasar meatus inferior kanan. Diagnosis yang paling sesuai adalah?',
    o: [
      'Polip nasi lunak',
      'Rinolit (batu hidung akibat kalsifikasi di sekitar nidus benda asing lama/bekuan darah)',
      'Papiloma skuamosa',
      'Osteoma sinus frontal',
      'Mucocele sinus maksila',
    ],
    c: 1,
    e: 'Rinolit terbentuk dari deposisi garam kalsium dan magnesium di sekitar inti endogen (bekuan darah/mukus kental) atau eksogen (benda asing terabaikan bertahun-tahun). Teraba keras berbatu saat probing dan diterapi dengan ekstraksi bedah.',
  },
  // 34
  {
    topic: 'Atresia Koana Bilateral pada Bayi Baru Lahir',
    v: 'Bayi baru lahir langsung tampak sianosis dan retraksi dada berat setiap kali diam menutup mulut atau saat mencoba menyusu, namun tangisannya langsung membuat warna kulit bayi kembali merah muda! Kateter hisap No. 6F gagal masuk melewati rongga hidung lebih dari 3 cm bilateral. Kelainan kongenital dan tindakan jalan napas awal adalah?',
    o: [
      'Laringomalasia — observasi pulang',
      'Atresia koana bilateral (cyclical cyanosis yang membaik saat menangis!) — pasang segera oral airway (Guedel/McGovern nipple) dan rujuk untuk reparasi koanoplasti',
      'Atresia esofagus — pasang NGT segera',
      'Epiglotitis akut — antibiotik oral',
      'Tetralogi Fallot — prostaglandin IV saja tanpa jalan napas',
    ],
    c: 1,
    e: 'Bayi baru lahir adalah obligate nasal breathers. Atresia koana bilateral menyebabkan sianosis siklik yang membaik ketika bayi menangis lewat mulut. Pertolongan pertama segera adalah mempertahankan jalan napas oral (Guedel oral airway / dot McGovern) sebelum operasi pembukaan koana.',
  },
  // 35
  {
    topic: 'Papiloma Inverted Sinonasal (Schneiderian)',
    v: 'Laki-laki 56 tahun mengeluh hidung kanan tersumbat progresif 1 tahun dan kadang berdarah. Rinoskopi dan endoskopi menunjukkan massa berlobus abu-abu kemerahan seperti buah murbei berasal dari dinding lateral hidung kanan. Pada pemeriksaan histopatologi tampak pertumbuhan epitel ke arah stroma secara endofitik. Risiko utama tumor jinak lokal agresif ini adalah?',
    o: [
      'Sembuh spontan setelah pubertas',
      'Tingkat kekambuhan tinggi jika eksisi tidak tuntas dan potensi transformasi ganas menjadi karsinoma sel skuamosa (5–15%)',
      'Selalu bermetastasis ke tulang dalam 1 minggu',
      'Hilang sempurna hanya dengan kortikosteroid semprot',
      'Terjadi khusus akibat virus hepatitis B',
    ],
    c: 1,
    e: 'Inverted papilloma sinonasal umumnya unilateral dari dinding lateral hidung/kompleks ostiomeatal, bersifat agresif lokal merusak tulang, sangat mudah kambuh bila tidak dieksisi bersih sampai perlekatannya (subperiosteal), dan 5–15% berisiko transformasi menjadi KSS.',
  },
  // 36
  {
    topic: 'Anatomi Muara Sinus Paranasal (Meatus Nasi)',
    v: 'Seorang mahasiswa kedokteran sedang memetakan drainase rongga hidung pada kadaver. Saluran duktus nasolakrimalis yang mengalirkan air mata dari saccus lacrimalis ke kavum nasi bermuara secara anatomis di?',
    o: [
      'Meatus nasi superior',
      'Meatus nasi media',
      'Meatus nasi inferior',
      'Resesus sfenoetmoidalis',
      'Fossa Rosenmuller',
    ],
    c: 2,
    e: 'Peta muara hidung klasik: Meatus inferior = Duktus nasolakrimalis; Meatus media = Sinus frontal, maksila, dan etmoid anterior; Meatus superior = Sinus etmoid posterior; Resesus sfenoetmoidalis = Sinus sfenoidalis.',
  },
  // 37
  {
    topic: 'Rinosinusitis Jamur Alergi (AFRS — Kriteria Bent & Kuhn)',
    v: 'Perempuan 25 tahun dengan riwayat asma dan alergi berat mengalami sumbatan hidung kronis dengan keluar gumpalan mukus sangat kental kecokelatan seperti selai kacang ("peanut-butter allergic mucin"). CT-scan memperlihatkan perselubungan multipel sinus unilateral/asimetris hiperdens dengan ekspansi dinding sinus, banyak eosinofil, kristal Charcot-Leyden, dan hifa jamur non-invasif. Diagnosisnya adalah?',
    o: [
      'Allergic Fungal Rhinosinusitis (AFRS)',
      'Sinusitis akut viral',
      'Rinitis medikamentosa',
      'Mukormikosis invasif akut pada DM',
      'Polip antrokoanal biasa',
    ],
    c: 0,
    e: 'Kriteria Bent-Kuhn untuk Allergic Fungal Rhinosinusitis (AFRS): hipersensitivitas tipe I, poliposis nasi, temuan CT khas (hiperatenuasi sentral), musin alergik (eosinofil + Charcot-Leyden), dan pewarnaan jamur positif tanpa invasi jaringan.',
  },
  // 38
  {
    topic: 'Furunkel Vestibulum Nasi (Danger Triangle of Face)',
    v: 'Laki-laki 24 tahun datang dengan ujung hidung kanan sangat nyeri, merah, bengkak, disertai pustul di folikel rambut vestibulum nasi karena kebiasaan mencabut bulu hidung. Mengapa dokter melarang keras pasien memencet paksa bisul di area ini?',
    o: [
      'Karena dapat langsung berubah menjadi polip antrokoanal',
      'Karena vena fasialis dan vena angularis di area "danger triangle of the face" tidak berkatup dan terhubung ke vena oftalmika menuju sinus kavernosus (risiko trombosis sinus kavernosus)',
      'Karena menyebabkan abses retrofaring langsung',
      'Karena memicu tuli sensorineural',
      'Karena menyebabkan perforasi membran timpani',
    ],
    c: 1,
    e: 'Vestibulum nasi dan bibir atas termasuk segitiga berbahaya wajah (danger triangle): manipulasi furunkel/karbunkel dapat menyebarkan trombus septik Staphylococcus aureus secara retrograd melalui vena angularis dan oftalmika ke sinus kavernosus.',
  },
  // 39
  {
    topic: 'Granulomatosis dengan Poliangiitis (Wegener) di Hidung',
    v: 'Perempuan 40 tahun mengeluh hidung tersumbat kronis, krusta berdarah menetap, perforasi septum nasi, disertai batuk darah berulang dan hematuria mikroskopik (glomerulonefritis). Pemeriksaan autoantibodi paling spesifik untuk menyingkap penyakit vaskulitis pembuluh kecil yang mendasari kelainan THT ini adalah?',
    o: [
      'Anti-dsDNA',
      'c-ANCA (anti-proteinase 3 / PR3-ANCA)',
      'Anti-CCP',
      'IgE total serum',
      'Tes Paul-Bunnell',
    ],
    c: 1,
    e: 'Granulomatosis dengan poliangiitis (dahulu Wegener granulomatosis) klasik menyerang trias saluran napas atas (krusta hidung, perforasi septum, saddle nose), paru (nodul berkavitas), dan ginjal (RPGN), dengan penanda khas c-ANCA positif.',
  },
  // 40
  {
    topic: 'Mekanisme Kerja & Cara Pakai Steroid Intranasal',
    v: 'Dokter meresepkan semprot hidung mometason furoat untuk pasien rinitis alergi persisten. Edukasi teknik penyemprotan yang tepat agar obat efektif sekaligus meminimalkan efek samping epistaksis maupun perforasi septum adalah?',
    o: [
      'Menyemprotkan tegak lurus mengarah ke septum nasi medial dengan tangan ipsilateral',
      'Menggunakan teknik tangan menyilang (tangan kiri menyemprot lubang hidung kanan) mengarah sedikit ke dinding lateral/sudut luar mata, bukan ke arah septum nasi',
      'Menarik napas sekuat tenaga agar obat langsung masuk ke paru-paru',
      'Menggunakan bersama oksimetazolin setiap hari seumur hidup',
      'Hanya disemprot bila bersin muncul 1 minggu sekali',
    ],
    c: 1,
    e: 'Mengarahkan ujung semprot ke dinding lateral hidung (teknik tangan menyilang) menghindari trauma semprotan langsung ke mukosa septum (Kiesselbach) yang dapat menyebabkan iritasi, perdarahan, hingga perforasi septum.',
  },
  // 41
  {
    topic: 'Efek Samping Antihistamin Generasi 1 vs Generasi 2',
    v: 'Seorang sopir bus antarkota menderita rinitis alergi sedang dan membutuhkan antihistamin oral harian selama musim hujan. Pilihan antihistamin yang paling tepat agar tidak mengganggu kewaspadaan berkendara dan tidak menimbulkan efek antikolinergik berat adalah?',
    o: [
      'Klorfeniramin maleat (CTM) 4 mg tiga kali sehari',
      'Difenhidramin 50 mg tiga kali sehari',
      'Antihistamin generasi kedua non-sedatif seperti loratadin, fexofenadin, atau desloratadin',
      'Prometazin setiap 6 jam',
      'Hidroksizin dosis penuh siang hari',
    ],
    c: 2,
    e: 'Antihistamin generasi pertama (CTM, difenhidramin) menembus sawar darah otak sehingga menyebabkan kantuk hebat dan efek antikolinergik (berbahaya bagi pengemudi). Gunakan generasi kedua non-sedatif (loratadin, fexofenadin, bilastin, cetirizin bila ditoleransi — fexofenadin/bilastin paling minimal sedasi).',
  },
  // 42
  {
    topic: 'Kegagalan Terapi Medikamentosa Sinusitis Frontal — Pott Puffy Tumor',
    v: 'Remaja laki-laki 17 tahun dengan riwayat sinusitis frontalis yang tidak tuntas diobati datang dengan demam dan pembengkakan lunak berfluktuasi di dahi tepat di atas pangkal hidung disertai nyeri tekan tulang dahi hebat. Gambaran pembengkakan dahi ini dikenal sebagai?',
    o: [
      'Pott puffy tumor (osteomielitis tulang frontal disertai abses subperiosteal dahi)',
      'Lipoma dahi jinak',
      'Mukokel sfenoid',
      'Angioedema herediter',
      'Sindrom Melkersson-Rosenthal',
    ],
    c: 0,
    e: 'Pott puffy tumor adalah komplikasi serius sinusitis frontalis berupa osteomielitis tulang frontal dan abses subperiosteal di dahi, berisiko tinggi menimbulkan komplikasi intrakranial (abses epidural/subdural/meningitis).',
  },
  // 43
  {
    topic: 'Sinusitis pada Anak vs Perkembangan Sinus Paranasal',
    v: 'Bayi usia 8 bulan dirawat dengan demam tinggi, edema periorbital medial, dan keluar pus dari rongga hidung. Mengingat embriologi dan pneumatisasi sinus paranasal, sinus mana yang SUDAH ada sejak lahir dan paling sering menjadi sumber selulitis orbita pada bayi/anak kecil?',
    o: [
      'Sinus frontalis (baru mulai berkembang usia 6–8 tahun)',
      'Sinus sfenoidalis (baru tampak pneumatisasi usia 3–5 tahun)',
      'Sinus etmoidalis (dan maksilaris yang rudimenter sudah ada sejak lahir, etmoid melalui lamina papyracea tipis menjadi penyebab tersering komplikasi orbita anak)',
      'Seluruh sinus baru terbentuk saat pubertas',
      'Hanya sinus kavernosus',
    ],
    c: 2,
    e: 'Sinus etmoidalis dan maksilaris sudah ada sejak lahir (paling aktif secara klinis sejak bayi adalah etmoidalis, dinding lateralnya lamina papyracea sangat tipis menuju orbita); sinus sfenoid berkembang usia ~3–5 tahun; sinus frontalis baru berkembang usia ~6–8 tahun.',
  },
  // 44
  {
    topic: 'Kista Retensi Mukosa vs Mukokel Sinus Maksila',
    v: 'Seorang pasien tidak memiliki keluhan hidung sama sekali dan kebetulan menjalani foto rontgen gigi/CT kepala untuk implan. Tampak lesi berbentuk kubah licin ("dome-shaped opacity") di dasar sinus maksilaris kanan tanpa erosi tulang maupun pelebaran rongga sinus. Kemungkinan temuan insidental jinak ini adalah?',
    o: [
      'Kista retensi mukosa (mucous retention cyst) sinus maksilaris — cukup observasi bila asimtomatik',
      'Karsinoma sinus maksila stadium IV',
      'Mukormikosis invasif',
      'Abses subperiosteal',
      'Fraktur Le Fort III',
    ],
    c: 0,
    e: 'Kista retensi mukosa tampak sebagai bayangan bulat licin berbentuk kubah di dasar antrum maksila tanpa destruksi tulang dan umumnya asimtomatik sebagai temuan insidental (tidak memerlukan operasi jika tanpa gejala).',
  },
  // 45
  {
    topic: 'Hidung Tersumbat Bergantian Fisiologis (Nasal Cycle)',
    v: 'Seorang mahasiswa mengeluh saat sehat pun lubang hidung kanan dan kirinya terasa sedikit bergantian lebih lega setiap 2–5 jam, terutama lebih terasa ketika berbaring miring ke satu sisi. Secara fisiologis fenomena otonom normal mukosa konka hidung ini disebut?',
    o: [
      'Rinitis vasomotor patologis',
      'Siklus hidung fisiologis (nasal cycle) oleh aktivasi otonom simpatis-parasimpatis bergantian pada jaringan erektil konka',
      'Deviasi septum paradoks',
      'Trias Samter stadium awal',
      'Rinitis medikamentosa',
    ],
    c: 1,
    e: 'Nasal cycle adalah kongesti dan dekongesti bergantian secara fisiologis antara kavum nasi kanan dan kiri tiap ~2–6 jam (terjadi pada ~80% populasi sehat) yang dikontrol oleh hipotalamus/sistem saraf otonom.',
  },
  // 46
  {
    topic: 'Irigasi Hidung (Nasal Saline Irrigation) — Teknik & Keamanan',
    v: 'Pasien rinosinusitis kronis diedukasi untuk melakukan cuci hidung (nasal washing) secara rutin di rumah menggunakan spuit/botol pencet berisi NaCl 0,9%. Edukasi penting terkait cairan pencuci hidung buatan sendiri untuk mencegah infeksi amoeba otak yang fatal (Naegleria fowleri) adalah?',
    o: [
      'Boleh langsung menggunakan air keran mentah dari kamar mandi',
      'Wajib menggunakan cairan NaCl 0,9% steril kemasan, air distilasi, atau air yang sudah direbus mendidih minimal 3–5 menit dan didinginkan terlebih dahulu',
      'Harus mencampur cairan dengan alkohol 70%',
      'Menambahkan povidon iodin pekat 10% tanpa pengenceran',
      'Memakai air es batu langsung',
    ],
    c: 1,
    e: 'Air keran tidak steril berisiko mengandung protozoa Naegleria fowleri yang dapat menembus lamina kribrosa menyebabkan meningoensefalitis amebik primer yang fatal. Gunakan larutan NaCl 0,9% steril, air distilasi, atau air matang yang telah didinginkan.',
  },
  // 47
  {
    topic: 'Kebocoran Cairan Serebrospinal (CSF Rhinorrhea)',
    v: 'Laki-laki 31 tahun pascatrauma kepala depan 3 hari lalu mengeluh terus-menerus menetes cairan jernih encer seperti air dari lubang hidung kiri terutama bila membungkuk ke depan ("reservoir sign"). Saat diteteskan di kain kasa tampak bercak merah darah di tengah dikelilingi cincin jernih di tepi, dan kadar glukosa cairan tinggi mendekati glukosa CSF. Nama tanda cincin dan pemeriksaan laboratorium paling spesifik untuk memastikan CSF rhinorrhea adalah?',
    o: [
      'Tanda halo (halo sign / double ring sign) dan pemeriksaan Beta-2 Transferrin',
      'Allergic shiners dan uji IgE spesifik',
      'Tanda Nikolsky dan kultur jamur',
      'Tanda Battle dan CRP',
      'Tanda Chvostek dan kalsium serum',
    ],
    c: 0,
    e: 'Kebocoran CSS (CSF rhinorrhea) akibat fraktur lamina kribrosa/atap etmoid menunjukkan cairan jernih unilateral, Halo sign / double ring sign pada tisu/kasa, dan konfirmasi paling akurat adalah protein Beta-2 Transferrin (spesifik hanya ada di CSF/perilimfe/humor vitreus).',
  },
  // 48
  {
    topic: 'Perforasi Septum Nasi — Etiologi & Gejala',
    v: 'Laki-laki 34 tahun datang dengan keluhan hidung sering berbunyi siulan (whistling) saat menarik napas, berkrusta di bagian depan septum, dan riwayat penggunaan semprot hidung kortikosteroid tidak benar bertahun-tahun serta kebiasaan mengorek hidung kronis. Pada pemeriksaan rinoskopi tampak lubang tembus di kartilago septum anterior (sinar lampu tembus ke sisi sebelah). Diagnosisnya?',
    o: [
      'Deviasi septum biasa',
      'Perforasi septum nasi anterior',
      'Atresia koana',
      'Polip antrokoanal',
      'Rinitis alergi akut',
    ],
    c: 1,
    e: 'Perforasi septum anterior menimbulkan bunyi siulan (whistling) akibat turbulensi udara melewati celah kecil, pembentukan krusta, dan epistaksis berulang di tepi perforasi. Penyebab antara lain trauma/operasi septum, semprot steroid salah arah, inhalasi kokain, vaskulitis (GPA/Wegener), atau infeksi granulomatosa.',
  },
  // 49
  {
    topic: 'Anosmia Konduktif vs Sensorineural',
    v: 'Perempuan 30 tahun mengeluh sama sekali tidak bisa mencium bau kopi atau parfum sejak mengalami cedera kepala dengan benturan keras pada daerah oksipital 1 bulan lalu (mekanisme contrecoup merobek filamen saraf olfaktorius yang melewati lamina kribrosa os etmoid). Rinoskopi dan endoskopi hidung bersih tanpa polip atau sekret. Jenis gangguan penghidu pasien ini adalah?',
    o: [
      'Anosmia konduktif akibat obstruksi polip',
      'Anosmia sensorineural pascatrauma akibat putusnya serabut N. I (nervus olfaktorius) di lamina kribrosa',
      'Rinitis alergi sementara',
      'Rinitis medikamentosa',
      'Kakogeusia akibat karies gigi',
    ],
    c: 1,
    e: 'Trauma oksipital/frontal dapat menggeser otak terhadap tulang dasar tengkorak sehingga merobek fila olfaktoria di lamina kribrosa, menghasilkan anosmia sensorineural (berbeda dengan anosmia konduktif akibat sumbatan mekanik polip/edema mukosa).',
  },
  // 50
  {
    topic: 'Terapi Oksigenasi & Komplikasi Sindrom Obstruktif Tidur Hidung',
    v: 'Pasien dewasa dengan polip nasi derajat 3 bilateral dan deviasi septum berat mengeluh tidur mendengkur keras, henti napas disaksikan istri saat tidur (apnea), dan sangat mengantuk di siang hari meski tidur 8 jam. Pada pemeriksaan awal selain evaluasi THT lengkap (Friedman/Mallampati, endoskopi), pemeriksaan baku emas untuk memastikan Obstructive Sleep Apnea (OSA) adalah?',
    o: [
      'Foto Waters',
      'Polisomnografi (PSG) semalaman untuk mengukur Apnea-Hypopnea Index (AHI)',
      'Skin Prick Test',
      'Audiometri nada murni',
      'Tes garpu tala Rinne-Weber',
    ],
    c: 1,
    e: 'Baku emas diagnosis dan penentuan derajat OSA adalah Polisomnografi (PSG) untuk menghitung Apnea-Hypopnea Index (AHI), di mana obstruksi jalan napas atas termasuk hidung dan nasofaring/orofaring berperan memperberat resistensi jalan napas saat tidur.',
  },
];

export const THT_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `tht-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
