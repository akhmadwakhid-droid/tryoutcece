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
    topic: 'Nefrolitiasis Akut (Kolik Renal)',
    v: 'Laki-laki 39 tahun datang ke IGD dengan keluhan nyeri pinggang kiri sangat hebat yang muncul mendadak, bersifat kolik hilang-timbul, menjalar ke perut bawah hingga ke lipat paha/skrotum kiri, membuat pasien berguling-guling tak bisa diam mencari posisi nyaman, disertai mual dan hematuria mikroskopis. Suhu 36,7°C, nyeri ketok CVA kiri (+). Analgesia lini pertama paling efektif sekaligus pemeriksaan pencitraan baku emas untuk mengonfirmasi batu ureter adalah?',
    o: [
      'OAINS IV/opioid dan CT abdomen non-kontras',
      'Aspirin oral dan pemeriksaan barium enema',
      'Morfin tanpa pencitraan lalu nefrektomi',
      'Antibiotik IV dan foto polos BNO saja',
      'Spironolakton oral dan USG kepala',
    ],
    c: 0,
    e: 'OAINS (ketorolak/diklofenak) sangat efektif pada kolik renal karena menurunkan tekanan intraluminal ureter melalui penghambatan prostaglandin (perhatikan fungsi ginjal). CT scan non-kontras adalah baku emas pencitraan mendeteksi hampir semua jenis batu termasuk asam urat (kecuali batu indinavir).',
  },
  // 2
  {
    topic: 'Terapi Ekspulsif Medis (MET) Batu Ureter',
    v: 'Laki-laki 35 tahun didiagnosis batu ureter distal kiri berukuran 6 mm tanpa hidronefrosis berat, tanpa demam/infeksi, fungsi ginjal normal, dan nyeri terkontrol baik dengan analgesik oral. Selain hidrasi cukup dan kontrol nyeri, obat yang terbukti membantu relaksasi otot polos ureter distal (Medical Expulsive Therapy) untuk meningkatkan angka keluarnya batu secara spontan (terutama ukuran 5–10 mm) adalah?',
    o: [
      'Antibiotik metronidazol oral',
      'Allopurinol terapi darurat',
      'Diuretik furosemid dosis tinggi',
      'Kortikosteroid prednison dosis tinggi',
      'Penyekat reseptor alfa-1 adrenergik',
    ],
    c: 4,
    e: 'Batu ureter < 5 mm keluar spontan pada ~70–85% kasus; untuk batu ureter distal 5–10 mm tanpa indikasi intervensi darurat, Tamsulosin (alfa-1 bloker) merelaksasi otot polos ureter distal sehingga mempercepat ekspulsi batu.',
  },
  // 3
  {
    topic: 'Jenis Batu Ginjal Tersering (Kalsium Oksalat)',
    v: 'Seorang laki-laki 45 tahun mengeluarkan batu berwarna cokelat gelap berduri tajam saat BAK. Analisis komposisi batu menunjukkan jenis batu saluran kemih yang menyumbang 75–80% seluruh kasus nefrolitiasis di dunia dan tampak radiopak pada foto polos BNO. Jenis batu tersebut dan tampilan kristalnya pada sedimen urin adalah?',
    o: [
      'Batu asam urat; kristal belah ketupat',
      'Batu xantin; bentuk amorf tidak khas',
      'Batu struvit; kristal tutup peti mati',
      'Batu sistin; kristal heksagonal simetris',
      'Kalsium oksalat; amplop/halter',
    ],
    c: 4,
    e: 'Batu kalsium oksalat (75–80% kasus) bersifat radiopak; bentuk kristalnya khas menyerupai amplop (kalsium oksalat dihidrat) atau halter/jam pasir (monohidrat).',
  },
  // 4
  {
    topic: 'Pencegahan Batu Kalsium Oksalat Berulang',
    v: 'Laki-laki 42 tahun mengalami batu kalsium oksalat berulang dengan temuan hiperkalsiuria idiopatik pada urin 24 jam serta hipositraturia ringan. Mengapa dokter tetap menganjurkan pasien mengonsumsi kalsium makanan dalam jumlah NORMAL (1.000–1.200 mg/hari) daripada diet bebas kalsium ketat, serta obat diuretik apa yang dapat menurunkan ekskresi kalsium urin?',
    o: [
      'Berikan furosemid karena menurunkan kalsium urin',
      'Berikan suplementasi vitamin C 4.000 mg/hari',
      'Hindari diet rendah Ca; beri tiazid ± K-sitrat',
      'Anjurkan minum susu tinggi garam setiap hari',
      'Wajib pantang asupan kalsium total seumur hidup',
    ],
    c: 2,
    e: 'Kalsium di lumen usus mengikat oksalat makanan mencegah penyerapannya; restriksi kalsium justru memicu hiperoksaluria enterik dan osteoporosis! Sementara tiazid meningkatkan reabsorpsi kalsium di tubulus distal sehingga menurunkan hiperkalsiuria.',
  },
  // 5
  {
    topic: 'Batu Asam Urat (Radiolusen)',
    v: 'Laki-laki 56 tahun penderita obesitas, DM tipe 2, dan gout artritis datang dengan kolik pinggang kanan. Foto polos BNO tampak NORMAL (tidak ada bayangan batu radiopak), namun USG ginjal menunjukkan hidronefrosis dengan bayangan batu 8 mm dan pH urin selalu asam (5,0). Jenis batu dan terapi medikamentosa yang dapat MELARUTKAN batu ini (kemolisis oral) adalah?',
    o: [
      'Batu kalsium oksalat; diuretik tiazid',
      'Batu sistin; terapi D-penisilamin',
      'Batu kalsium fosfat; asam askorbat',
      'Batu struvit; antibiotik jangka panjang',
      'Asam urat; hidrasi + K-sitrat',
    ],
    c: 4,
    e: 'Batu asam urat murni bersifat radiolusen pada foto polos BNO namun terlihat jelas pada USG dan CT scan non-kontras; batu asam urat adalah satu-satunya batu yang mudah larut dengan alkalinisasi urin menggunakan Kalium Sitrat.',
  },
  // 6
  {
    topic: 'Batu Struvit (Staghorn Calculus)',
    v: 'Perempuan 50 tahun dengan riwayat ISK kronis berulang oleh Proteus mirabilis memiliki batu cetak besar berbentuk tanduk rusa mengisi seluruh pelvis dan kaliks ginjal kanan pada BNO, dengan pH urin 8,3 dan kristal berbentuk "tutup peti mati" (coffin-lid). Komposisi batu dan terapi definitifnya adalah?',
    o: [
      'Asam urat; alkalinisasi kalium sitrat saja',
      'Batu sistin; pengkelat D-penisilamin oral',
      'Kalsium oksalat; diet rendah protein saja',
      'Struvit; angkat batu + eradikasi infeksi',
      'Batu silika; hentikan antasida magnesium',
    ],
    c: 3,
    e: 'Batu struvit tumbuh sangat cepat menjadi batu staghorn akibat infeksi bakteri pemecah urease (Proteus, Klebsiella); sisa fragmen sekecil apa pun menjadi nidus kekambuhan infeksi sehingga terapi utamanya pembersihan batu tuntas (biasanya PCNL) + antibiotik.',
  },
  // 7
  {
    topic: 'Batu Sistin (Sistinuria)',
    v: 'Pemuda 18 tahun datang dengan episode batu ginjal berulang sejak usia 12 tahun dan riwayat serupa pada saudara kandungnya. Pemeriksaan mikroskopis sedimen urin menemukan kristal heksagonal (segi enam) simetris yang patognomonik dan tes sianida-nitroprusid urin positif. Kelainan resesif autosomal transpor asam amino dibasik (COLA) ini paling baik ditangani secara pencegahan jangka panjang dengan?',
    o: [
      'Asamkan pH urin hingga menjadi 4,5',
      'Terapi allopurinol tunggal dosis rendah',
      'Pemberian furosemid dosis tinggi harian',
      'Hidrasi, alkalinisasi, diet metionin',
      'Restriksi air putih dan vitamin C tinggi',
    ],
    c: 3,
    e: 'Sistinuria menyebabkan gangguan reabsorpsi Sistin, Ornitin, Lisin, dan Arginin di tubulus proksimal sehingga sistin mengkristal membentuk kristal heksagonal; pencegahan utamanya diuresis masif, alkalinisasi agresif, dan kelator tiol (tiopronin).',
  },
  // 8
  {
    topic: 'Penyakit Ginjal Polikistik Dominan Autosomal (ADPKD)',
    v: 'Laki-laki 36 tahun datang dengan keluhan nyeri pinggang tumpul bilateral, massa ginjal kanan dan kiri teraba berbenjol di abdomen, hipertensi baru (TD 158/96 mmHg), serta episode kencing berdarah ringan. Ayahnya meninggal karena gagal ginjal di usia 52 tahun dan adiknya mengalami perdarahan otak mendadak. USG menunjukkan kedua ginjal sangat membesar dipenuhi puluhan kista berbagai ukuran, disertai beberapa kista di hati. Kelainan ekstra-renal yang paling berbahaya dan sering menyertai penyakit ini adalah?',
    o: [
      'Cincin Kayser-Fleischer pada kornea',
      'Tumor tulang osteosarkoma primer',
      'Aneurisma Berry dan kista hati',
      'Stenosis pilorus hipertrofik',
      'Atresia duktus biliaris ekstrahepatik',
    ],
    c: 2,
    e: 'ADPKD (mutasi PKD1/PKD2) ditandai pembesaran ginjal berkista bilateral, hipertensi dini, hematuria, kista hepar, prolaps katup mitral, dan aneurisma Berry serebral (skrining MRA kepala pada pasien dengan riwayat keluarga perdarahan subaraknoid/pekerjaan berisiko tinggi).',
  },
  // 9
  {
    topic: 'Terapi Hipertensi & Progresi pada ADPKD',
    v: 'Pasien dewasa usia 34 tahun dengan ADPKD yang masih memiliki eGFR 68 mL/menit mulai mengalami hipertensi (146/92 mmHg) dan pembesaran volume ginjal total yang cepat. Obat antihipertensi lini pertama pilihan utama sekaligus obat yang disetujui untuk memperlambat pertumbuhan kista pada ADPKD progresif cepat adalah?',
    o: [
      'Suplemen vitamin D dosis toksik harian',
      'ACEi/ARB + Tolvaptan (risiko tinggi)',
      'Analgetik OAINS jangka panjang rutin',
      'Diuretik furosemid dan Metformin oral',
      'Kortikosteroid dosis tinggi jangka lama',
    ],
    c: 1,
    e: 'Blokade RAAS (ACEi/ARB) mengendalikan hipertensi pada ADPKD; Tolvaptan memblok stimulasi vasopresin terhadap cAMP sehingga memperlambat ekspansi volume kista dan penurunan eGFR pada pasien dewasa ADPKD berisiko progresi cepat (pantau fungsi hati!).',
  },
  // 10
  {
    topic: 'Kista Ginjal Sederhana vs Kompleks (Klasifikasi Bosniak)',
    v: 'Perempuan 58 tahun menjalani USG untuk keluhan maag dan ditemukan satu kista ginjal soliter ukuran 3 cm berdinding sangat tipis, batas tegas, berisi cairan jernih anekoik tanpa septa, tanpa kalsifikasi, dan tanpa komponen padat menyangat kontras (Bosniak I). Tata laksana yang tepat adalah?',
    o: [
      'Tindakan biopsi jarum inti massa',
      'Aspirasi cairan kista tiap bulan',
      'Kemoterapi sitotoksik sistemik',
      'Reassurance tanpa perlu intervensi',
      'Tindakan nefrektomi radikal cito',
    ],
    c: 3,
    e: 'Kista ginjal simpel (Bosniak I) amat sering ditemukan insidental pada usia > 50 tahun dan hampir 0% ganas sehingga tidak memerlukan terapi kecuali menimbulkan nyeri berat/kompresi (Bosniak III–IV dicurigai ganas dan butuh evaluasi bedah urologi).',
  },
  // 11
  {
    topic: 'Karsinoma Sel Ginjal (Renal Cell Carcinoma / RCC)',
    v: 'Laki-laki 62 tahun perokok berat datang dengan hematuria makroskopik tanpa nyeri, nyeri pinggang kanan tumpul, dan teraba massa di flank kanan (Trias klasik RCC — meski hanya muncul lengkap pada < 15% kasus), disertai penurunan berat badan, demam tak jelas sebabnya, polisitemia sekunder (Hb 18,4 g/dL akibat sekresi EPO ektopik), serta varikokel kiri/kanan baru yang tidak mengempis saat berbaring. Diagnosis dan pemeriksaan terbaik untuk stadiumnya adalah?',
    o: [
      'Pielonefritis akut; kultur feses',
      'RCC; CT abdomen-pelvis kontras',
      'GNAPS; pemeriksaan titer ASO',
      'Kista simpel; observasi berkala',
      'Batu buli; foto BNO polos',
    ],
    c: 1,
    e: 'Trias hematuria, nyeri flank, dan massa abdomen + sindrom paraneoplastik (eritrositosis/EPO, hiperkalsemia/PTHrP, sindrom Stauffer disfungsi hati non-metastatik, varikokel baru akibat invasi trombus tumor vena renalis) khas untuk RCC. CT abdomen kontras adalah modalitas utama; RCC terlokalisasi diterapi nefrektomi parsial/radikal (bukan biopsi rutin sebelum reseksi bila klasik).',
  },
  // 12
  {
    topic: 'Tumor Wilms (Nefroblastoma) pada Anak',
    v: 'Anak perempuan usia 3 tahun dibawa ibunya karena perut kanan membesar cepat dan teraba massa padat di perut saat memandikan anak, tanpa rasa sakit dan anak tampak cukup aktif. Pemeriksaan fisik menemukan massa abdomen besar berbatas tegas yang TIDAK melewati garis tengah abdomen, disertai hipertensi ringan dan hematuria mikroskopis. Berbeda dengan neuroblastoma yang sering melewati garis tengah dan berkalsifikasi, diagnosis dan tindakan yang harus dihindari saat palpasi adalah?',
    o: [
      'Tumor Wilms; cegah palpasi keras',
      'Nefrolitiasis; tindakan ESWL segera',
      'Hepatoblastoma; biopsi hati langsung',
      'Kista duktus koledokus; pijat abdomen',
      'Penyakit Hirschsprung; enema berulang',
    ],
    c: 0,
    e: 'Tumor Wilms (usia puncak 2–5 tahun) berupa massa ginjal unilateral licin tidak melewati garis tengah (neuroblastoma: berbenjol, melewati garis tengah, kalsifikasi, gejala opsoklonus/katekolamin urin); palpasi berlebih pada Tumor Wilms berisiko merobek kapsul tumor sehingga meningkatkan stadium tumor.',
  },
  // 13
  {
    topic: 'Karsinoma Urotelial Kandung Kemih (Bladder Cancer)',
    v: 'Laki-laki 64 tahun pekerja pabrik pewarna/karet dan perokok 40 bungkus-tahun datang dengan keluhan kencing merah segar tanpa rasa nyeri sama sekali (painless gross hematuria) berulang sejak 2 bulan, tanpa demam dan tanpa keluhan batu. Pemeriksaan diagnostik baku emas untuk memvisualisasikan dan membiopsi lesi di mukosa buli adalah?',
    o: [
      'Pemeriksaan VCUG radiologis berulang',
      'Pemeriksaan kultur urin pagi saja',
      'Tindakan biopsi ginjal perkutan segera',
      'Sistoskopi, biopsi, CT urografi',
      'Foto polos toraks proyeksi PA saja',
    ],
    c: 3,
    e: 'Painless gross hematuria pada pria usia > 40–50 tahun terutama perokok atau terpajan amin aromatik/anilina adalah karsinoma sel transisional/urotelial buli sampai terbukti bukan; sistoskopi + TURBT dan pencitraan saluran kemih atas adalah standar diagnostik.',
  },
  // 14
  {
    topic: 'Retensi Urin Akut akibat BPH vs Striktur Uretra',
    v: 'Laki-laki 68 tahun dengan riwayat pancaran kencing melemah, menetes di akhir BAK, harus mengejan, dan nokturia 4×/malam (LUTS) selama 3 tahun, datang tidak bisa kencing sama sekali sejak 12 jam setelah minum obat flu mengandung pseudoefedrin. Colok dubur prostat membesar kenyal rata tanpa nodul keras. Dokter mencoba memasang kateter Foley 16F namun gagal tertahan di uretra anterior pada pasien lain yang pernah mengalami trauma selangkangan/uretritis gonore berulang. Tindakan dekompresi buli bila kateterisasi transuretra gagal (atau terdapat kontraindikasi seperti ruptur uretra/striktur berat) adalah?',
    o: [
      'Paksa dorong kateter logam dengan kuat sampai berdarah',
      'Dilatasi ginjal',
      'Berikan furosemid IV agar urin mendorong keluar',
      'Sistostomi suprapubik',
      'Berikan tamsulosin lalu pulang tanpa mengosongkan buli',
    ],
    c: 3,
    e: 'Pseudoefedrin (alfa-adrenergik) mencetuskan retensi urin akut pada BPH; bila kateterisasi transuretra gagal karena striktur uretra atau curiga cedera uretra (blood at meatus/high-riding prostate), jangan memaksa kateter — lakukan sistostomi suprapubik.',
  },
  // 15
  {
    topic: 'Terapi Medikamentosa Jangka Panjang BPH',
    v: 'Laki-laki 66 tahun dengan BPH derajat sedang (skor IPSS 17) dan volume prostat membesar (> 40 mL, PSA 2,8 ng/mL normal sesuai usia) menginginkan terapi oral yang tidak hanya meredakan gejala aliran kencing dalam hitungan hari, tetapi juga mengecilkan ukuran prostat untuk menurunkan risiko retensi urin akut dan operasi di masa depan. Kombinasi terapi yang tepat adalah?',
    o: [
      'Siprofloksasin seumur hidup',
      'Alfa-1 bloker + 5-ARI',
      'Kortikosteroid prednison oral',
      'Furosemid + Spironolakton',
      'Terapi testosteron injeksi',
    ],
    c: 1,
    e: 'Alfa-bloker (tamsulosin/silodosin) memperbaiki gejala LUTS cepat dalam beberapa hari tanpa mengecilkan prostat, sedangkan 5-ARI (finasterid/dutasterid) menghambat konversi testosteron menjadi DHT sehingga mengecilkan volume prostat ~20–30% dan menurunkan PSA darah ~50% (perlu diingat saat interpretasi PSA).',
  },
  // 16
  {
    topic: 'Kegawatan Urologi: Parafimosis',
    v: 'Anak laki-laki 9 tahun yang belum disirkumsisi dibawa ke IGD menangis kesakitan karena kulit kulup (preputium) ditarik ke belakang sulkus korona saat mandi 6 jam lalu dan tidak bisa dikembalikan ke depan. Tampak glans penis bengkak, merah keunguan gelap, dan cincin kulit preputium menjepit ketat di belakang glans. Diagnosis dan penanganan daruratnya adalah?',
    o: [
      'Torsio testis; elevasi skrotum dan kompres',
      'Fimosis fisiologis; observasi sampai usia 18 tahun',
      'Balanopostitis ringan; salep antijamur topikal saja',
      'Hipospadia; pasang kateter urin secepatnya',
      'Parafimosis; reduksi manual atau dorsumsisi cito',
    ],
    c: 4,
    e: 'Parafimosis terjadi saat preputium tertarik ke proksimal sulkus korona menjerat aliran vena/limfe glans; harus segera direduksi manual (dengan kompresi edema & gel anestesi/blok saraf) atau insisi dorsal (dorsumsisi) bila gagal agar glans tidak iskemia.',
  },
  // 17
  {
    topic: 'Priapismus Iskemik (Low-Flow)',
    v: 'Laki-laki 29 tahun penderita anemia sel sabit (atau pengguna obat disfungsi ereksi/trazodon) datang ke IGD dengan ereksi penis yang tegang kaku dan SANGAT NYERI terus-menerus selama 8 jam tanpa rangsangan seksual. Glans penis tampak relatif lunak sementara korpora kavernosa keras tegang. Analisis gas darah aspirat korpus kavernosum gelap dengan pH 7,05, PO₂ rendah, PCO₂ tinggi. Tata laksana darurat untuk mencegah disfungsi ereksi permanen akibat fibrosis kavernosa adalah?',
    o: [
      'Berikan sildenafil oral dosis tinggi segera',
      'Berikan antibiotik oral spektrum luas saja',
      'Aspirasi kavernosum + agonis alfa',
      'Pasang kateter Foley paksa tanpa aspirasi',
      'Kompres hangat dan observasi selama 48 jam',
    ],
    c: 2,
    e: 'Priapismus iskemik (low-flow, nyeri hebat, darah aspirat gelap asidotik-hipoksik) merupakan kegawatan urologi (> 4–6 jam berisiko fibrosis dan impotensi permanen); diterapi aspirasi darah kavernosa + irigasi salin + injeksi fenilefrin intrakavernosa.',
  },
  // 18
  {
    topic: 'Torsio Testis vs Epididimitis',
    v: 'Remaja laki-laki 15 tahun bangun tidur tiba-tiba mengalami nyeri hebat mendadak di skrotum kiri sejak 3 jam lalu disertai mual dan muntah tanpa demam maupun riwayat nyeri BAK. Pemeriksaan fisik: testis kiri tampak terletak lebih tinggi dan melintang horizontal (Bell-clapper deformity), nyeri TIDAK berkurang saat skrotum diangkat (Prehn sign negatif), dan refleks kremaster kiri MENGHILANG. Langkah paling menentukan untuk menyelamatkan testisnya adalah?',
    o: [
      'Eksplorasi skrotum, detorsi, orkidopeksi < 6 jam',
      'Kompres hangat skrotum lalu pasien dipulangkan',
      'Pasang kateter Foley menetap di ruang IGD',
      'Berikan terapi kortikosteroid oral dosis tinggi',
      'Berikan antibiotik oral dan USG Doppler minggu depan',
    ],
    c: 0,
    e: 'Torsio testis ditandai nyeri akut mendadak (< 6 jam golden period penyelamatan testis > 90%), testis tinggi melintang (angle of lie), Prehn sign (-), dan hilangnya refleks kremaster; eksplorasi bedah + orkidopeksi bilateral (karena kelainan Bell-clapper biasanya bilateral) adalah wajib tanpa menunda.',
  },
  // 19
  {
    topic: 'Katup Uretra Posterior (Posterior Urethral Valves / PUV)',
    v: 'Bayi laki-laki baru lahir (atau temuan USG antenatal oligohidramnion dengan tanda "keyhole sign" di buli-uretra proksimal serta hidronefrosis bilateral) menunjukkan pancaran urin sangat lemah menetes, distensi buli, dan gagal ginjal kongenital. Penyebab tersering obstruksi saluran kemih bawah dan PGK pada bayi laki-laki ini adalah?',
    o: [
      'Balanopostitis kandidiasis',
      'Varikokel sisi kanan',
      'Hidrokel komunikan ringan',
      'Katup uretra posterior',
      'Sistitis bakterial akut',
    ],
    c: 3,
    e: 'Katup uretra posterior adalah lipatan mukosa kongenital di uretra prostatika bayi laki-laki yang menyebabkan obstruksi aliran keluar buli, dilatasi uretra proksimal ("keyhole sign"), buli menebal trabekulasi, refluks VUR, dan displasia ginjal; terapi awalnya dekompresi kateter feeding tube kecil diikuti ablasi endoskopis katup.',
  },
  // 20
  {
    topic: 'Nefrotoksisitas OAINS (NSAID-Induced Renal Injury)',
    v: 'Seorang pasien osteoartritis usia lanjut mengonsumsi diklofenak dosis tinggi setiap hari. Selain sindrom nefrotik dan AIN, mekanisme utama bagaimana OAINS secara akut menurunkan LFG pada pasien dehidrasi, gagal jantung, atau sirosis adalah?',
    o: [
      'Meningkatkan sekresi hormon eritropoietin drastis',
      'Menyebabkan dilatasi arteriol aferen secara berlebihan',
      'Merusak langsung dinding mukosa kandung kemih',
      'Hambat prostaglandin picu vasokonstriksi arteriol aferen',
      'Membentuk kristal batu struvit di pelvis renalis',
    ],
    c: 3,
    e: 'Pada keadaan volume efektif turun (dehidrasi, gagal jantung, sirosis, PGK), ginjal bergantung pada prostaglandin lokal untuk menjaga dilatasi arteriol aferen; OAINS menghambat COX sehingga arteriol aferen konstriksi dan LFG turun mendadak.',
  },
  // 21
  {
    topic: 'Nefrotoksisitas Litium & Nefritis Interstisial Kronis',
    v: 'Pasien gangguan bipolar yang telah memakai Litium selama 15 tahun selain menderita diabetes insipidus nefrogenik juga ditemukan memiliki penurunan bertahap eGFR menjadi 35 mL/menit dan kista mikrokortikal multipel di kedua ginjal pada MRI. Efek ginjal jangka panjang litium yang memerlukan pemantauan eGFR berkala setiap 3–6 bulan ini adalah?',
    o: [
      'Nefropati tubulointerstisial kronis',
      'Sindrom Goodpasture paru-ginjal',
      'Glomerulonefritis pascastreptokokus',
      'Batu staghorn jenis struvit',
      'Karsinoma sel transisional buli',
    ],
    c: 0,
    e: 'Penggunaan litium kronis dapat menyebabkan tiga masalah utama ginjal: diabetes insipidus nefrogenik (tersering), nefritis tubulointerstisial kronis progresif (sering disertai mikrokista kortikal), dan sesekali hiperparatiroidisme/hiperkalsemia.',
  },
  // 22
  {
    topic: 'Nefropati Asam Urat Akut vs Nefrolitiasis Asam Urat',
    v: 'Berbeda dengan batu asam urat saluran kemih yang menyumbat ureter secara fokal, pada Sindrom Lisis Tumor berat (asam urat serum 22 mg/dL), pengendapan masif kristal asam urat secara langsung menyumbat lumen ribuan tubulus kolektivus ginjal bilateral memicu AKI anurik/oligurik berat. Kondisi ini disebut?',
    o: [
      'Sistitis bakterial',
      'Nefropati urat akut',
      'Sindrom Liddle',
      'Hidronefrosis fisiologis',
      'Batu sistin bawaan',
    ],
    c: 1,
    e: 'Presipitasi intratubular kristal asam urat pada sindrom lisis tumor (rasio asam urat : kreatinin urin sering > 1,0) menyebabkan AKI akut berat yang dicegah dengan hidrasi IV agresif dan allopurinol/rasburicase.',
  },
  // 23
  {
    topic: 'Indikasi Tindakan Urologi Aktif pada Batu Ginjal/Ureter (ESWL, URS, PCNL)',
    v: 'Pasien laki-laki 48 tahun memiliki batu ginjal soliter di kutub bawah/pelvis ginjal kanan berukuran sangat besar (2,8 cm) tanpa sepsis aktif, dengan fungsi ginjal baik. Dibandingkan ESWL (Extracorporeal Shock Wave Lithotripsy) yang angka bebas batunya rendah untuk batu besar > 2 cm, modalitas bedah endoskopis baku emas untuk batu ginjal berukuran > 2 cm atau batu staghorn adalah?',
    o: [
      'Observasi tanpa intervensi',
      'Nefrektomi total langsung',
      'Kateter Foley saja',
      'Pemberian tamsulosin tunggal',
      'Tindakan PCNL',
    ],
    c: 4,
    e: 'Pemilihan intervensi batu ginjal: batu < 2 cm (non-kutub bawah) umumnya ESWL atau RIRS (ureteroskopi fleksibel), sedangkan batu > 2 cm atau batu cetak staghorn indikasi utama PCNL karena angka stone-free rate paling tinggi.',
  },
  // 24
  {
    topic: 'Kontraindikasi ESWL (Extracorporeal Shock Wave Lithotripsy)',
    v: 'Seorang perempuan usia 27 tahun sedang hamil trimester II mengalami batu ginjal kanan berukuran 9 mm tanpa sepsis. Dokter tidak boleh melakukan tindakan ESWL pada pasien ini. Selain kehamilan, dua kontraindikasi mutlak ESWL lainnya adalah?',
    o: [
      'Usia di atas 40 tahun dan batu radiopak',
      'Batu berukuran 7 mm di pelvis renalis',
      'Riwayat hipertensi kronis yang terkontrol',
      'Jenis kelamin pria maupun wanita dewasa',
      'Koagulopati, sepsis, obstruksi distal',
    ],
    c: 4,
    e: 'ESWL dikontraindikasikan mutlak pada kehamilan (risiko trauma gelombang kejut pada janin), perdarahan/koagulopati tak terkoreksi (risiko hematoma perirenal masif), ISK aktif tak terkendali/sepsis, aneurisma aorta dekat jalur kejut, dan obstruksi anatomis distal batu.',
  },
  // 25
  {
    topic: 'Hidronefrosis & Penurunan Fungsi Ginjal Obstruktif',
    v: 'Seorang pasien perempuan 50 tahun dengan kanker serviks stadium lanjut datang dengan keluhan lemas, mual, dan hampir tidak keluar kencing (anuria) sejak 24 jam. Kreatinin meningkat dari 1,0 menjadi 6,4 mg/dL, kalium 6,1 mEq/L. USG menunjukkan hidronefrosis sedang-berat BILATERAL akibat kompresi kedua ureter distal oleh massa panggul, sementara buli kosong. Tindakan paling cepat untuk menyelamatkan fungsi ginjal dan membebaskan obstruksi supravesikal ini adalah?',
    o: [
      'Radioterapi cito sebelum dekompresi',
      'Hanya berikan analgetik morfin oral',
      'Nefrostomi perkutan atau DJ stent',
      'Berikan furosemid IV dosis tinggi',
      'Pasang kateter Foley biasa saja',
    ],
    c: 2,
    e: 'Jika buli kosong pada anuria dengan hidronefrosis bilateral, obstruksinya terletak di ureter (supravesikal, mis. kompresi tumor serviks/retroperitoneal); kateter Foley tidak menembus obstruksi ureter, sehingga diperlukan Nefrostomi Perkutan (PCN) atau DJ stent.',
  },
  // 26
  {
    topic: 'Nefropati Analgesik Kronis',
    v: 'Perempuan 58 tahun dengan riwayat sakit kepala migrain menahun mengonsumsi kombinasi obat sakit kepala bebas (parasetamol + kafein + fenasetin/aspirin/NSAID) bertahun-tahun datang dengan PGK kronis ringan-sedang, piuria steril, anemia berat, dan CT non-kontras menunjukkan kedua ginjal mengecil bertepi bergelombang disertai kalsifikasi papila ginjal. Kelainan ini adalah?',
    o: [
      'Nefropati IgA',
      'Kista ginjal simpel',
      'GNAPS',
      'Nefropati analgesik',
      'Sindrom Alport',
    ],
    c: 3,
    e: 'Nefropati analgesik klasik dipicu penggunaan jangka panjang (> 2–3 kg kumulatif) kombinasi analgesik (parasetamol/fenasetin + aspirin/NSAID + kafein) menghasilkan nekrosis papila + kalsifikasi papiler dan fibrosis interstisial kronis serta peningkatan risiko kanker urotelial.',
  },
  // 27
  {
    topic: 'Trauma Ginjal & Indikasi Pencitraan',
    v: 'Laki-laki 25 tahun jatuh dari motor dengan benturan keras di pinggang kanan. Tanda vital stabil, namun terdapat memar di flank kanan dan hematuria makroskopik (gross hematuria). Berdasarkan panduan trauma urologi dewasa, kapan pencitraan CT scan abdomen dengan kontras IV (fase portal + ekskresi lambat) wajib dikerjakan pada trauma tumpul ginjal?',
    o: [
      'Hanya dilakukan bila pasien anuria total 3 hari',
      'Tidak perlu CT bila pasien masih bisa berjalan',
      'Gross hematuria, syok, atau jejas flank',
      'Langsung tindakan laparotomi tanpa pencitraan',
      'Dilakukan foto IVP konvensional tanpa CT scan',
    ],
    c: 2,
    e: 'Pada dewasa, trauma tumpul dengan gross hematuria atau hematuria mikroskopis disertai hipotensi/syok (TDS < 90 mmHg) atau mekanisme deselerasi tinggi wajib menjalani CT abdomen-pelvis kontras (dengan fase urografi lambat) untuk menilai derajat trauma ginjal (AAST Grade I–V) dan ekstravasasi urin.',
  },
  // 28
  {
    topic: 'Ruptur Uretra Anterior vs Posterior pada Trauma Panggul',
    v: 'Laki-laki 30 tahun korban kecelakaan lalu lintas dengan fraktur tulang panggul datang dengan perdarahan dari meatus uretra eksterna (blood at the meatus), hematoma perineum kupu-kupu, distensi buli tidak bisa BAK, dan pada pemeriksaan colok dubur prostat teraba melayang tinggi (high-riding prostate). Pemeriksaan diagnostik pertama sebelum mencoba tindakan apa pun pada uretra adalah?',
    o: [
      'Uretrografi retrograd dulu',
      'Tindakan pemecahan batu ESWL',
      'Pemasangan stent ureter DJ cito',
      'Pemeriksaan USG transrektal prostat',
      'Langsung pasang kateter Foley 18F paksa',
    ],
    c: 0,
    e: 'Trias ruptur uretra: darah di meatus uretra, retensi urin/distensi buli, dan hematoma skrotal/perineal atau high-riding prostate (pada ruptur uretra posterior terkait fraktur pelvis). Pemasangan kateter Foley paksa dapat mengubah robekan parsial menjadi ruptur total; lakukan RUG dulu dan sistostomi suprapubik bila ada ekstravasasi.',
  },
  // 29
  {
    topic: 'Inkontinensia Urin: Stres vs Urgensi vs Overflow',
    v: 'Perempuan 52 tahun P4A0 riwayat persalinan normal anak besar mengeluh sering mengompol sedikit-sedikit setiap kali batuk, bersin, tertawa keras, atau mengangkat benda berat, tanpa rasa kebelet mendadak sebelumnya. Jenis inkontinensia urin dan latihan lini pertama yang dianjurkan adalah?',
    o: [
      'Inkontinensia stres; latihan panggul, turun BB, sling',
      'Inkontinensia urgensi; antimuskarinik oksibutinin langsung',
      'Enuresis nokturnal primer pada usia dewasa',
      'Inkontinensia overflow; pasang kateter menetap',
      'Fistula vesikovaginal pascapersalinan sulit',
    ],
    c: 0,
    e: 'Keluarnya urin saat peningkatan tekanan intraabdomen (batuk/bersin/tertawa) tanpa urgensi adalah Stress Urinary Incontinence (SUI); lini pertamanya konservatif (pelvic floor muscle training / Kegel, kontrol BB), sedangkan inkontinensia urgensi (OAB) diterapi bladder training dan antimuskarinik/beta-3 agonis.',
  },
  // 30
  {
    topic: 'Inkontinensia Overflow (Meluap)',
    v: 'Laki-laki 68 tahun penderita DM tipe 2 lama dengan neuropati diabetik berat dan BPH datang karena sering keluar tetesan urin terus-menerus di celana (dribbling) hampir sepanjang hari tanpa sensasi ingin berkemih yang kuat. Pada pemeriksaan fisik teraba buli membesar di suprapubik dan residu urin pasca berkemih (PVR) mencapai 650 mL. Jenis inkontinensia ini adalah?',
    o: [
      'Inkontinensia fungsional murni',
      'Inkontinensia overflow',
      'Fistula ureterovaginal',
      'Sistitis akut',
      'Inkontinensia stres',
    ],
    c: 1,
    e: 'Inkontinensia overflow ditandai kebocoran urin kontinu/menetes akibat kandung kemih penuh melampaui kapasitas (PVR sangat tinggi, > 200–300 mL) karena obstruksi (BPH) atau atonia detrusor (neuropati DM).',
  },
  // 31
  {
    topic: 'Kanker Prostat: Skrining & Diagnosis Awal',
    v: 'Laki-laki 67 tahun mengeluh nyeri tulang pinggul dan panggul progresif sejak 4 bulan disertai aliran kencing melemah. Colok dubur menemukan prostat teraba keras, berbenjol-benjol (noduler), asimetris, dengan sulkus medianus rata. Kadar PSA serum mencapai 64 ng/mL dan foto polos panggul menunjukkan lesi tulang OSTEOBLASTIK (sklerotik padat). Pemeriksaan konfirmasi diagnosis utama adalah?',
    o: [
      'Tindakan pemecahan batu dengan ESWL',
      'Langsung berikan finasterid 6 bulan tanpa biopsi',
      'Pemeriksaan kultur urin pagi berulang',
      'Biopsi prostat dipandu USG transrektal / MRI',
      'Sistoskopi diagnostik tanpa ambil jaringan',
    ],
    c: 3,
    e: 'Prostat berbenjol keras pada DRE dan PSA meningkat tajam mencurigakan adenokarsinoma prostat (sering bermetastasis osteoblastik/sklerotik ke tulang vertebra/pelvis); konfirmasi definitif memerlukan biopsi prostat.',
  },
  // 32
  {
    topic: 'Hematuria Terkait Obat Siklofosfamid & Antikoagulan',
    v: 'Laki-laki 70 tahun pengguna warfarin untuk fibrilasi atrium mengalami hematuria makroskopik (INR dalam rentang terapeutik 2,3). Kesalahan klinis umum yang harus dihindari adalah menganggap hematuria semata-mata "normal karena pengencer darah". Langkah yang benar adalah?',
    o: [
      'Lakukan tindakan biopsi jarum ginjal secara langsung',
      'Hentikan warfarin mendadak tanpa cek penyebab perdarahan',
      'Cukup turunkan dosis warfarin tanpa pemeriksaan saluran kemih',
      'Berikan injeksi vitamin K dosis besar setiap hari selamanya',
      'Evaluasi hematuria; antikoagulan buka lesi',
    ],
    c: 4,
    e: 'Pasien dengan antikoagulan atau antiplatelet yang mengalami hematuria memiliki prevalensi patologi saluran kemih bermakna (termasuk keganasan urotelial) yang sama tingginya dengan populasi umum sehingga tetap wajib dievaluasi lengkap.',
  },
  // 33
  {
    topic: 'Penyakit Ginjal Medularis Spons (Medullary Sponge Kidney)',
    v: 'Perempuan 35 tahun datang dengan riwayat nefrolitiasis kalsium berulang dan beberapa episode ISK ringan tanpa penurunan eGFR berarti. CT urografi / IVP menunjukkan dilatasi duktus kolektivus papilaris di piramida ginjal bilateral dengan batu-batu kalsifikasi kecil berkelompok di ujung papila menyerupai gambaran "bunga mekar" (bouquet of flowers) atau "kuas cat" (paintbrush appearance). Kelainan ini adalah?',
    o: [
      'Medullary Sponge Kidney',
      'ADPKD',
      'Tumor Wilms',
      'Hidronefrosis grade IV',
      'Nefropati diabetik',
    ],
    c: 0,
    e: 'Medullary Sponge Kidney adalah anomali jinak kongenital berupa ektasia duktus kolektivus medula yang menjadi predisposisi stasis urin, nefrokalsinosis medularis, batu kalsium, dan ISK berulang dengan prognosis fungsi ginjal umumnya baik.',
  },
  // 34
  {
    topic: 'Penilaian LFG (eGFR) vs Kreatinin Tunggal pada Lansia',
    v: 'Seorang perempuan kurus usia 82 tahun (BB 38 kg) memiliki kadar kreatinin serum 1,1 mg/dL — angka yang tertulis "normal" pada lembar laboratorium pria dewasa muda. Mengapa dokter tetap harus menghitung eGFR (CKD-EPI atau Cockcroft-Gault) sebelum meresepkan obat yang diekskresikan ginjal seperti Levofloksasin atau Enoksaparin?',
    o: [
      'Karena nilai eGFR selalu lebih tinggi dari 150 pada lansia',
      'Karena kreatinin serum tidak berasal dari metabolisme otot',
      'Agar seluruh pasien lansia wajib langsung menjalani dialisis',
      'Karena wanita tua memproduksi kreatinin otot dalam jumlah besar',
      'Massa otot rendah bikin kreatinin normal semu meski LFG turun',
    ],
    c: 4,
    e: 'Kreatinin serum bergantung pada massa otot dan usia; lansia dengan sarkopenia bisa mengalami penurunan GFR bermakna dengan kadar kreatinin tampak "normal" sehingga penghitungan eGFR/klirens kreatinin wajib sebelum pemberian dosis obat ginjal.',
  },
  // 35
  {
    topic: 'Trauma Buli Intraperitoneal vs Ekstraperitoneal',
    v: 'Laki-laki 34 tahun mengalami kecelakaan mobil dengan sabuk pengaman saat kandung kemihnya sedang penuh sesak sebelum kejadian. Ia mengeluh nyeri perut hebat difus dan tidak bisa berkemih (darah di meatus negatif). Sistografi retrogad menunjukkan ekstravasasi kontras bebas mengalir di antara lengkung-lengkung usus mengelilingi organ dalam rongga peritoneum. Tata laksana definitif ruptur buli tipe ini adalah?',
    o: [
      'Terapi antibiotik oral spektrum luas saja',
      'Observasi dan pasang kateter Foley 3 hari',
      'Ruptur intraperitoneal; bedah',
      'Ruptur buli ekstraperitoneal; kateter saja',
      'Tindakan pemecahan batu ginjal ESWL',
    ],
    c: 2,
    e: 'Ruptur buli ekstraperitoneal (umumnya akibat tusukan fragmen fraktur pelvis) ditangani konservatif dengan drainase kateter Foley 10–14 hari, sedangkan ruptur buli intraperitoneal (khas benturan saat buli penuh) memicu peritonitis kimiawi dan wajib reparasi bedah segera.',
  },
  // 36
  {
    topic: 'Uropati Obstruktif pada Batu Ureter Bilateral / Ginjal Tunggal',
    v: 'Laki-laki 50 tahun yang hanya memiliki satu ginjal fungsional (riwayat nefrektomi kiri 10 tahun lalu) datang ke IGD karena tidak keluar urin sama sekali (anuria) sejak 18 jam disertai nyeri pinggang kanan. CT non-kontras menunjukkan batu ukuran 6 mm menyumbat ureter kanan tengah dengan hidronefrosis kanan. Langkah tata laksana yang paling tepat adalah?',
    o: [
      'Tunggu sampai kreatinin mencapai 10 mg/dL',
      'Berikan tamsulosin lalu suruh pulang tunggu 2 minggu karena ukuran batu baru 6 mm',
      'Berikan furosemid 200 mg IV tanpa intervensi',
      'Pemasangan DJ stent atau nefrostomi perkutan segera',
      'Lakukan ESWL tanpa persiapan dalam keadaan anuria',
    ],
    c: 3,
    e: 'Indikasi intervensi/dekompresi darurat pada batu saluran kemih meliputi: (1) Obstruksi disertai infeksi/sepsis, (2) Obstruksi pada ginjal tunggal (soliter) atau obstruksi bilateral memicu AKI/anuria, dan (3) Nyeri refrakter/muntah tak terkendali.',
  },
  // 37
  {
    topic: 'Toksisitas Asetaminofen/OAINS vs Vankomisin & Pemantauan Kadar Obat',
    v: 'Laki-laki 56 tahun mendapat terapi Vankomisin IV dosis penuh untuk infeksi MRSA bakteremia. Untuk meminimalkan risiko nefrotoksisitas terkait vankomisin terutama bila diberikan bersama piperasilin-tazobaktam, pemantauan klinis-farmakokinetik yang tepat adalah?',
    o: [
      'Pantau kadar palung/AUC dan kreatinin serum berkala',
      'Mengganti seluruh antibiotik dengan NSAID ibuprofen',
      'Mengurangi asupan cairan harian pasien secara total',
      'Tidak perlu memantau kreatinin ataupun kadar obat',
      'Memberikan gentamisin tambahan agar lebih aman',
    ],
    c: 0,
    e: 'Nefrotoksisitas vankomisin bersifat dose/exposure-dependent (meningkat saat kadar palung > 15–20 µg/mL atau dikombinasikan dengan nefrotoksin lain seperti aminoglikosida/piperasilin-tazobaktam), sehingga pemantauan TDM (AUC/trough) dan fungsi ginjal esensial.',
  },
  // 38
  {
    topic: 'Nefrotoksisitas Asiklovir IV & Indinavir (Kristaluria Obat)',
    v: 'Pasien ensefalitis herpes mendapat infus Asiklovir IV dosis tinggi secara cepat tanpa hidrasi memadai, lalu kreatinin naik dari 0,8 menjadi 2,4 mg/dL dalam 2 hari dan pada sedimen urin ditemukan kristal berbentuk jarum (needle-shaped crystals) birefringent di dalam urin. Mekanisme AKI dan pencegahannya adalah?',
    o: [
      'Presipitasi kristal; infus lambat + hidrasi',
      'Nefritis lupus sistemik derajat berat',
      'Reaksi anafilaksis pada membran glomerulus',
      'Nekrosis papila ginjal akibat parasetamol',
      'Sindrom Alport herediter progresif',
    ],
    c: 0,
    e: 'Asiklovir IV (serta metotreksat dosis tinggi, sulfadiazin, dan indinavir) sulit larut di urin pekat sehingga mengkristal menyumbat lumen tubulus; hidrasi adekuat dan pemberian infus perlahan mencegah kristaluria obstruktif ini.',
  },
  // 39
  {
    topic: 'Penyakit Ginjal Polikistik Resesif Autosomal (ARPKD)',
    v: 'Bayi baru lahir mengalami distensi abdomen masif dengan kedua ginjal sangat besar dan licin teraba di kanan-kiri perut, disertai hipoplasia paru berat (sekuens Potter akibat oligohidramnion intrauterin). Jika bertahan melewati masa neonatus, komplikasi hati penyerta yang hampir selalu muncul pada masa kanak-kanak ARPKD adalah?',
    o: [
      'Batu empedu kolesterol murni',
      'Penumpukan besi hemokromatosis',
      'Fibrosis hepatik kongenital',
      'Abses hati amuba soliter',
      'Infeksi virus Hepatitis A kronis',
    ],
    c: 2,
    e: 'Berbeda dengan ADPKD dewasa yang menimbulkan kista hati jinak, ARPKD (mutasi PKHD1 pada neonatus/bayi) menyebabkan dilatasi duktus kolektivus ginjal bilateral masif (Potter sequence) DAN fibrosis hepatik kongenital dengan hipertensi portal.',
  },
  // 40
  {
    topic: 'Batu Saluran Kemih pada Ibu Hamil: Pencitraan Pilihan',
    v: 'Ibu hamil usia kehamilan 24 minggu datang dengan nyeri kolik pinggang kanan hebat menjalar ke lipat paha disertai hematuria mikroskopis. Mengingat pentingnya menghindari paparan radiasi pengion pada janin, pemeriksaan pencitraan lini pertama pilihan adalah?',
    o: [
      'Foto polos BNO 3 posisi berulang',
      'Sidik nuklir',
      'CT scan abdomen-pelvis dosis tinggi langsung',
      'IVP dengan kontras berulang',
      'Ultrasonografi (USG) ginjal dan saluran kemih',
    ],
    c: 4,
    e: 'USG adalah modalitas pencitraan lini pertama dan teraman untuk dugaan nefrolitiasis pada kehamilan (tatalaksana konservatif hidrasi + analgesia aman kehamilan berhasil pada ~70–80% kasus; bila perlu dekompresi dilakukan pemasangan stent ureter).',
  },
  // 41
  {
    topic: 'Varikokel Kiri Baru Muncul pada Pria Usia Lanjut ("Red Flag")',
    v: 'Laki-laki 60 tahun datang karena baru menyadari benjolan berkelok-kelok seperti kantong cacing di skrotum KIRI sejak 1 bulan terakhir yang TIDAK mengecil ketika ia berbaring telentang. Selain penyebab jinak pada pria muda (sudut tegak lurus vena spermatika kiri ke vena renalis kiri), keganasan tersembunyi yang wajib segera disingkirkan dengan USG/CT abdomen adalah?',
    o: [
      'Kanker kulit skrotum',
      'Karsinoma sel ginjal kiri',
      'Sistitis bakterial kronis',
      'Adenoma prostat jinak',
      'Kista duktus epididimis',
    ],
    c: 1,
    e: 'Varikokel akut awitan baru pada pria > 40 tahun — terutama sisi kanan atau varikokel kiri yang tidak mengempis saat berbaring — merupakan red flag obstruksi vena retroperitoneal akibat trombus tumor RCC di vena renalis atau massa retroperitoneal.',
  },
  // 42
  {
    topic: 'Balanopostitis & Kaitannya dengan Diabetes Melitus',
    v: 'Laki-laki 48 tahun belum disirkumsisi datang dengan keluhan ujung penis dan preputium kemerahan, gatal, nyeri, bengkak, dan terdapat lapisan putih berbau di sulkus korona yang berulang kali kambuh dalam 6 bulan terakhir. Kondisi inflamasi glans dan preputium akibat Candida albicans ini sering menjadi petunjuk klinis pertama dari penyakit sistemik apa?',
    o: [
      'Defisiensi Vitamin C',
      'Diabetes Melitus',
      'Sindrom Alport',
      'Penyakit Wilson',
      'Hipotiroidisme',
    ],
    c: 1,
    e: 'Balanopostitis kandida berulang pada pria dewasa (terutama yang tidak disirkumsisi) merupakan tanda klasik skrining Diabetes Melitus yang belum terdiagnosis; diterapi antijamur topikal (klotrimazol/mikonazol) + kontrol glikemik dan higiene/sirkumsisi.',
  },
  // 43
  {
    topic: 'Hidrokel Testis vs Hernia Skrotalis',
    v: 'Bayi atau pria dewasa datang dengan pembengkakan skrotum kiri tidak nyeri. Pada pemeriksaan fisik, batas atas massa MASIH DAPAT DIRABA di bawah cincin inguinalis eksternal, testis sulit diraba karena dikelilingi cairan, dan saat dilakukan tes transiluminasi dengan senter di ruang gelap seluruh skrotum tampak menyala merah merata (transiluminasi positif). Diagnosisnya adalah?',
    o: [
      'Torsio testis',
      'Seminoma testis padat',
      'Hernia skrotalis inkarserata',
      'Epididimitis supuratif',
      'Hidrokel testis',
    ],
    c: 4,
    e: 'Hidrokel adalah akumulasi cairan serosa di antara lapisan parietal dan viseral tunika vaginalis: batas atas teraba (membedakan dengan hernia skrotalis), tidak nyeri, fluktuatif, dan tes transiluminasi positif terang (tumor padat/hematokel transiluminasi negatif).',
  },
  // 44
  {
    topic: 'Kriptorkismus (Undescended Testis) & Usia Operasi',
    v: 'Bayi laki-laki usia 9 bulan dibawa kontrol karena sejak lahir kantong skrotum kanannya tampak kosong dan testis kanan teraba di kanalis inguinalis namun tidak dapat diturunkan ke skrotum. Kapan waktu optimal pelaksanaan operasi Orkidopeksi untuk menurunkan risiko infertilitas serta degenerasi menjadi kanker testis (seminoma)?',
    o: [
      'Antara usia 6 hingga 12–18 bulan',
      'Cukup beri terapi hormon testosteron pada semua bayi baru lahir',
      'Biarkan saja jika tidak nyeri',
      'Saat usia 40 tahun',
      'Menunggu hingga anak berusia 15 tahun pascapubertas',
    ],
    c: 0,
    e: 'Testis yang belum turun dapat turun spontan dalam 6 bulan pertama kehidupan; bila masih di luar skrotum setelah usia 6 bulan, orkidopeksi dilakukan optimal sebelum usia 12–18 bulan untuk mempertahankan spermatogenesis dan memudahkan deteksi dini tumor testis.',
  },
  // 45
  {
    topic: 'Hipospadia & Tindakan Sebelum Operasi',
    v: 'Bayi laki-laki baru lahir memiliki lubang muara uretra (meatus uretra eksternus) terletak di sisi ventral batang penis dekat korona, disertai penis agak melengkung ke bawah (chordee) dan preputium berlebih hanya di sisi dorsal ("dorsal hood"). Pesan terpenting yang wajib disampaikan dokter kepada orang tua terkait perawatan bayi ini sebelum usia koreksi bedah (6–18 bulan) adalah?',
    o: [
      'Pasang kateter Foley menetap seumur hidup',
      'Tunda sunat; kulit untuk uretroplasti',
      'Lakukan tindakan operasi orkidopeksi darurat',
      'Berikan terapi salep estrogen topikal harian',
      'Segera sirkumsisi bayi minggu ini agar bersih',
    ],
    c: 1,
    e: 'Pada hipospadia (meatus di sisi ventral + chordee + dorsal hood), sirkumsisi merupakan kontraindikasi mutlak sebelum koreksi bedah karena kulit preputium dipakai sebagai flap/graft uretroplasti.',
  },
  // 46
  {
    topic: 'Nefrektomi Donor Hidup & Prognosis Fungsi Ginjal Tunggal',
    v: 'Seorang perempuan sehat usia 35 tahun bersedia mendonorkan satu ginjalnya kepada saudara kandungnya yang menderita PGK stadium 5. Setelah nefrektomi donor, bagaimana perubahan fungsi ginjal (LFG) total donor dalam beberapa minggu berikutnya akibat hipertrofi kompensatorik ginjal yang tersisa?',
    o: [
      'Kadar LFG total donor akan tetap nol pasca operasi',
      'Ginjal baru akan tumbuh dari tulang rusuk dalam 1 bulan',
      'Satu ginjal hipertrofi kompensatorik pulihkan LFG ~70–75%',
      'Donor wajib menjalani hemodialisis rutin 1 kali seminggu',
      'LFG turun permanen menjadi 10% sehingga donor cuci darah',
    ],
    c: 2,
    e: 'Ginjal tunggal yang sehat mampu beradaptasi lewat hipertrofi nefron dan peningkatan aliran darah sehingga mempertahankan sekitar 70–75% LFG awal pre-donasi dengan angka kesintasan donor hidup yang sangat baik.',
  },
  // 47
  {
    topic: 'Komplikasi Jangka Panjang Batu Staghorn yang Dibiarkan',
    v: 'Seorang pasien memiliki batu cetak staghorn besar di ginjal kanan namun menolak tindakan pengangkatan batu selama 5 tahun karena hanya terasa pegal ringan. Risiko serius terbesar bila batu staghorn dibiarkan tidak diobati adalah?',
    o: [
      'Hanya menimbulkan keluhan nyeri haid ringan',
      'Membantu menyembuhkan penyakit hipertensi kronis',
      'Gagal ginjal, XGP, urosepsis, risiko karsinoma',
      'Batu ginjal berubah menjadi jaringan otot normal',
      'Batu 5 cm pasti larut sendiri dengan minum teh',
    ],
    c: 2,
    e: 'Batu staghorn tidak boleh diobservasi pasif; obstruksi dan infeksi urease kronis merusak parenkim ginjal secara permanen hingga non-fungsi, memicu urosepsis mematikan, XGP, dan keganasan skuamosa akibat iritasi kronis.',
  },
  // 48
  {
    topic: 'Terapi Gawat Darurat Pielonefritis Obstruktif vs Kolik Renal Tanpa Infeksi',
    v: 'Pasien A mengalami nyeri pinggang kolik dengan batu ureter 5 mm tanpa demam dan leukosit normal. Pasien B mengalami nyeri pinggang dengan batu ureter 5 mm disertai demam 39,4°C, menggigil, leukosit 20.000/µL, dan TD 85/55 mmHg. Perbedaan prinsip paling mendasar antara penanganan Pasien A dan Pasien B adalah?',
    o: [
      'Keduanya langsung dilakukan tindakan ESWL cito di IGD',
      'A konservatif; B rawat, AB, drainase',
      'Keduanya tidak boleh diberi antibiotik maupun cairan',
      'Pasien A wajib nefrostomi; Pasien B cukup minum air',
      'Pasien B cukup diberi tamsulosin lalu dipulangkan',
    ],
    c: 1,
    e: 'Kehadiran demam/infeksi atau urosepsis pada batu saluran kemih mengubah kasus kolik renal konservatif menjadi kegawatan urologi mutlak yang menuntut dekompresi drainase urin segera dan antibiotik IV.',
  },
  // 49
  {
    topic: 'Evaluasi Faktor Risiko Metabolik Batu Ginjal Berulang',
    v: 'Seorang laki-laki 36 tahun sudah mengalami 3 kali episode batu ginjal dalam 4 tahun terakhir (termasuk satu batu di kedua ginjal). Setelah episode akut berlalu (4–6 minggu pasca bebas batu/obstruksi saat makan pola biasa), pemeriksaan metabolik paling komprehensif untuk menentukan penyebab spesifik dan terapi pencegahan personalisasi adalah?',
    o: [
      'Cukup tes golongan darah',
      'Urin 24 jam, analisis batu, PTH',
      'Tindakan endoskopi lambung atas',
      'Pemeriksaan serologi tes Widal',
      'Tindakan biopsi ginjal perkutan',
    ],
    c: 1,
    e: 'Pada pembentuk batu berulang (recurrent stone formers), evaluasi metabolik dengan analisis komposisi batu, pemeriksaan darah (Ca, PO₄, asam urat, elektrolit, Cr, PTH bila Ca tinggi), dan pengumpulan urin 24 jam memandu pencegahan jangka panjang yang tepat.',
  },
  // 50
  {
    topic: 'Polikistik Ginjal Autosomal Dominan (ADPKD) — Komplikasi Ekstrarenal',
    v: 'Laki-laki 42 tahun dengan riwayat ayah meninggal akibat pecah pembuluh darah otak datang dengan nyeri pinggang tumpul bilateral, hematuria, hipertensi sulit dikontrol, dan teraba massa ginjal berbenjol-benjol besar kanan-kiri pada palpasi abdomen. USG menunjukkan kista multipel tak terhitung jumlahnya di kedua ginjal dan beberapa kista hati. Pemeriksaan skrining intrakranial yang perlu dipertimbangkan karena tingginya risiko kematian mendadak pada penyakit ini adalah?',
    o: [
      'Pemeriksaan EEG rutin setiap bulan',
      'Tindakan sistoskopi setiap bulan',
      'MRA/CTA kepala deteksi aneurisma',
      'Pemeriksaan kultur darah serial',
      'Tindakan pungsi lumbal setiap minggu',
    ],
    c: 2,
    e: 'ADPKD (mutasi PKD1/PKD2) ditandai pembesaran progresif ginjal berkista disertai kista hepar, hipertensi akibat aktivasi RAAS, dan aneurisma serebral (Berry aneurysm) pada ~5–10% pasien (jauh lebih tinggi bila ada riwayat keluarga SAH/ruptur aneurisma) yang diskrining memakai MRA kepala.',
  },
];

export const NEFROLOGI_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `nefrologi-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
