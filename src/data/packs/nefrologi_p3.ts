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
    topic: 'Sindrom Nefrotik: Diagnosis Klinis',
    v: 'Anak laki-laki usia 5 tahun dibawa orang tua karena kelopak mata sembab saat bangun pagi sejak 5 hari lalu, kemudian perut membesar dan kedua tungkai bengkak. TD 100/65 mmHg (normal). Lab: albumin serum 1,8 g/dL, kolesterol total 340 mg/dL, urin dipstick protein +4 (proteinuria masif > 40 mg/m²/jam), tanpa hematuria nyata. Diagnosis sindrom klinis ini adalah?',
    o: [
      'Sindrom nefrotik',
      'Pielonefritis akut',
      'Sindrom nefritik akut',
      'Gagal jantung kongestif',
      'Batu ginjal',
    ],
    c: 0,
    e: 'Tetrad sindrom nefrotik: proteinuria masif (+3/+4 atau > 3,5 g/24 jam pada dewasa / > 40 mg/m²/jam pada anak), hipoalbuminemia (< 2,5–3,0 g/dL), edema anasarka, dan hiperkolesterolemia/hiperlipidemia.',
  },
  // 2
  {
    topic: 'Terapi Sindrom Nefrotik Anak (MCD)',
    v: 'Seorang anak usia 4 tahun baru pertama kali didiagnosis Sindrom Nefrotik idiopatik dengan fungsi ginjal normal, komplemen C3 normal, dan tanpa hipertensi maupun gross hematuria. Terapi farmakologis lini pertama (tanpa perlu biopsi ginjal terlebih dahulu) adalah?',
    o: [
      'Antibiotik seftriakson 14 hari',
      'Hemodialisis',
      'Siklosporin tanpa steroid',
      'Siklofosfamid IV langsung',
      'Kortikosteroid oral',
    ],
    c: 4,
    e: 'Mayoritas (> 85–90%) sindrom nefrotik anak adalah Minimal Change Disease yang sensitif steroid; terapi inisialnya adalah Prednison penuh 4 minggu diikuti tapering alternating 4 minggu sesuai konsensus IDAI/KDIGO.',
  },
  // 3
  {
    topic: 'Minimal Change Disease (MCD) Mikroskop Elektron',
    v: 'Pada pasien anak atau dewasa muda dengan sindrom nefrotik akibat Minimal Change Disease (MCD), gambaran mikroskop cahaya glomerulus tampak hampir normal, imunofluoresensi negatif, namun pada mikroskop elektron ditemukan kelainan patognomonik berupa?',
    o: [
      'Penebalan membran basal dengan gambaran spike and dome',
      'Kresen seluler di seluruh glomerulus',
      'Deposit IgA di mesangium',
      'Penyatuan / pendataran prosesus kaki podosit secara difus',
      'Endapan kompleks imun subepitelial berbentuk hump',
    ],
    c: 3,
    e: 'Minimal Change Disease ditandai mikroskop cahaya normal ("minimal change"), imunofluoresensi negatif, dan efacement prosesus kaki podosit difus pada mikroskop elektron.',
  },
  // 4
  {
    topic: 'Glomerulonefritis Akut Pascastreptokokus (GNAPS)',
    v: 'Anak laki-laki 8 tahun dibawa karena kencing berwarna merah kecokelatan seperti air cucian daging sejak 2 hari, wajah sembab di pagi hari, dan sakit kepala. Dua minggu lalu ia mengalami koreng/impetigo bernanah di kedua tungkai. Pemeriksaan fisik: TD 140/95 mmHg, edema periorbital. Urinalisis: protein +1, eritrosit penuh, silinder eritrosit (+), ASO meningkat, dan komplemen C3 MENURUN. Diagnosis paling tepat adalah?',
    o: [
      'Nefrolitiasis obstruksi ureter',
      'Nefropati IgA pascainfeksi napas',
      'Sindrom nefrotik kelainan minimal',
      'Infeksi saluran kemih bawah akut',
      'Glomerulonefritis akut (GNAPS)',
    ],
    c: 4,
    e: 'Sindrom nefritik akut (hematuria makroskopik, silinder eritrosit, edema, hipertensi, oliguria) muncul 1–3 minggu pasca faringitis atau pioderma Streptokokus beta-hemolitikus grup A dengan ASO tinggi dan C3 rendah.',
  },
  // 5
  {
    topic: 'Nefropati IgA (Penyakit Berger) vs GNAPS',
    v: 'Laki-laki 22 tahun datang karena sejak kemarin urinnya berwarna merah seperti teh/cola (gross hematuria) yang muncul HANYA 2 hari setelah ia terkena sakit tenggorokan (faringitis) dan demam ringan (synpharyngitic hematuria). Episode serupa pernah terjadi tahun lalu saat ia flu berat. TD 125/80 mmHg, kadar komplemen C3 dan C4 serum NORMAL. Diagnosis paling mungkin adalah?',
    o: [
      'Sistitis akut',
      'Sindrom Goodpasture',
      'Minimal Change Disease',
      'GNAPS (masa laten 10–21 hari dan C3 rendah)',
      'Nefropati IgA',
    ],
    c: 4,
    e: 'Nefropati IgA khas menampilkan episode gross hematuria yang terjadi bersamaan atau dalam 1–5 hari setelah infeksi saluran napas atas ("synpharyngitic") dengan kadar komplemen C3/C4 serum yang NORMAL.',
  },
  // 6
  {
    topic: 'Purpura Henoch-Schonlein (IgA Vasculitis)',
    v: 'Anak laki-laki 7 tahun datang dengan keluhan ruam bintik-bintik merah keunguan menonjol (palpable purpura) yang tersebar simetris di kedua bokong dan tungkai bawah, disertai nyeri sendi lutut-pergelangan kaki, nyeri perut kolik, serta hematuria mikroskopis dan proteinuria ringan, 1 minggu setelah batuk pilek. Jumlah trombosit NORMAL (290.000/µL). Diagnosis paling tepat adalah?',
    o: [
      'Purpura Henoch-Schonlein',
      'Demam berdarah dengue',
      'GNAPS tanpa vaskulitis',
      'ITP (Immune Thrombocytopenia)',
      'Lupus eritematosus sistemik',
    ],
    c: 0,
    e: 'Purpura Henoch-Schonlein (HSP / vaskulitis IgA) khas menampilkan tetrad: palpable purpura non-trombositopenik (predominan ekstremitas bawah & bokong), artritis/artralgia, nyeri abdomen kolik, dan keterlibatan ginjal (hematuria/proteinuria identik nefropati IgA).',
  },
  // 7
  {
    topic: 'Glomerulosklerosis Fokal Segmental (FSGS)',
    v: 'Laki-laki 34 tahun obesitas berat (atau riwayat infeksi HIV / penggunaan heroin) datang dengan sindrom nefrotik berat (proteinuria 7 g/hari, albumin 2,1 g/dL), hipertensi, dan sedikit hematuria mikroskopis yang tidak membaik dengan steroid jangka pendek. Biopsi ginjal menunjukkan sklerosis dan hialinosis hanya pada sebagian glomerulus (< 50%) dan hanya pada sebagian segmen kapiler glomerulus tersebut. Diagnosis histopatologi penyebab tersering sindrom nefrotik primer pada orang dewasa ras Afrika/kulit hitam adalah?',
    o: [
      'Glomerulonefritis pascastreptokokus',
      'Focal Segmental Glomerulosclerosis',
      'Sindrom Alport herediter',
      'Nefropati membranosa idiopatik',
      'Minimal Change Disease',
    ],
    c: 1,
    e: 'FSGS ditandai sklerosis yang mengenai sebagian glomerulus (fokal) dan sebagian jumbai kapiler (segmental); sering berkaitan dengan HIV, obesitas morbid, refluks, heroin, dan cenderung kurang responsif steroid serta progresif ke PGK.',
  },
  // 8
  {
    topic: 'Nefropati Membranosa (Membranous Nephropathy)',
    v: 'Laki-laki 52 tahun datang dengan edema anasarka, proteinuria 8 g/hari, albumin 1,9 g/dL, dan kolesterol 380 mg/dL, yang kemudian disertai nyeri pinggang kiri mendadak dan sesak napas ringan (trombosis vena renalis). Pemeriksaan antibodi anti-PLA2R positif, biopsi menunjukkan penebalan membran basal glomerulus difus dengan gambaran "spike and dome" pada pewarnaan perak dan deposit granular IgG/C3 subepitelial. Diagnosisnya adalah?',
    o: [
      'GNAPS',
      'Nefropati IgA',
      'Nefropati Membranosa',
      'Nefritis interstisial akut',
      'Minimal Change Disease',
    ],
    c: 2,
    e: 'Nefropati membranosa merupakan salah satu penyebab tersering sindrom nefrotik primer pada dewasa (terkait antibodi anti-PLA2R; bentuk sekunder terkait Hep B, SLE, OAINS, keganasan padat) dan berisiko tinggi trombosis vena renalis akibat hilangnya antitrombin III lewat urin.',
  },
  // 9
  {
    topic: 'Komplikasi Tromboemboli pada Sindrom Nefrotik',
    v: 'Pasien dewasa dengan sindrom nefrotik berat (albumin serum 1,4 g/dL) tiba-tiba mengeluh nyeri pinggang kiri hebat, hematuria makroskopik baru, pembesaran ginjal kiri akut, serta penurunan fungsi ginjal cepat (pada pria kadang muncul varikokel kiri baru). Mekanisme utama yang menyebabkan tingginya kejadian trombosis vena renalis/DVT/emboli paru pada sindrom nefrotik adalah?',
    o: [
      'Trombositopenia autoimun derajat berat',
      'Pengenceran darah intravaskular berlebih',
      'Hilangnya antikoagulan alami lewat urin',
      'Infeksi bakteri Streptokokus sistemik',
      'Kelebihan antitrombin III dalam darah',
    ],
    c: 2,
    e: 'Kebocoran protein besar di glomerulus membuang Antitrombin III dan Protein S ke urin sambil memicu kompensasi sintesis fibrinogen dan faktor V/VIII di hati, menciptakan kondisi hiperkoagulabilitas berat (risiko trombosis vena renalis paling tinggi pada nefropati membranosa).',
  },
  // 10
  {
    topic: 'Komplikasi Infeksi pada Sindrom Nefrotik',
    v: 'Anak 6 tahun penderita sindrom nefrotik kambuh berat dengan asites masif dibawa ke IGD karena demam tinggi, nyeri perut difus, dan muntah sejak 12 jam lalu. Analisis cairan asites menunjukkan hitung neutrofil > 250 sel/µL. Selain hilangnya IgG dan faktor B komplemen melalui urin, bakteri berkapsul penyebab tersering peritonitis bakterial spontan (SBP) pada anak sindrom nefrotik adalah?',
    o: [
      'Streptococcus pneumoniae',
      'Enterobius vermicularis',
      'Candida albicans',
      'Treponema pallidum',
      'Clostridium difficile',
    ],
    c: 0,
    e: 'Anak dengan sindrom nefrotik kehilangan imunoglobulin (IgG) dan faktor komplemen B (opsonisasi) melalui urin sehingga sangat rentan terhadap infeksi bakteri berkapsul seperti Streptococcus pneumoniae penyebab SBP dan selulitis.',
  },
  // 11
  {
    topic: 'Rapidly Progressive Glomerulonephritis (RPGN)',
    v: 'Laki-laki 46 tahun datang dengan sesak napas, hemoptisis (batuk darah), dan penurunan volume urin cepat dalam 2 minggu. Kreatinin serum melonjak dari 1,0 menjadi 5,4 mg/dL dalam 10 hari disertai silinder eritrosit. Foto toraks menunjukkan infiltrat alveolar bilateral. Biopsi ginjal memperlihatkan proliferasi kresen (crescents) di > 50% glomerulus dengan imunofluoresensi linear IgG di sepanjang membran basal glomerulus (anti-GBM positif). Diagnosisnya adalah?',
    o: [
      'Granulomatosis dengan poliangiitis (c-ANCA)',
      'Sindrom nefrotik MCD',
      'Nefropati diabetik',
      'GNAPS ringan',
      'Sindrom Goodpasture menyebabkan RPGN tipe I',
    ],
    c: 4,
    e: 'Sindrom Goodpasture (antibodi anti-kolagen tipe IV di GBM dan membran basal alveolus) menyebabkan sindrom pulmo-renal (hemoptisis + RPGN) dengan endapan IgG LINEAR pada imunofluoresensi; diterapi plasmaferesis segera + steroid IV + siklofosfamid.',
  },
  // 12
  {
    topic: 'RPGN Tipe III (Pauci-Immune / ANCA Vasculitis)',
    v: 'Laki-laki 54 tahun dengan riwayat sinusitis kronis berdarah, destruksi septum nasi ("saddle nose deformity"), nodul paru berkavitas, serta gagal ginjal progresif cepat dengan silinder eritrosit. Pemeriksaan darah menunjukkan c-ANCA (anti-PR3) positif kuat, komplemen normal, dan imunofluoresensi biopsi ginjal hampir tidak ada deposit imun (pauci-immune crescentic GN). Diagnosisnya adalah?',
    o: [
      'Glomerulonefritis pascastreptokokus',
      'Granulomatosis dengan Poliangiitis',
      'Nefritis lupus sistemik berat',
      'Amiloidosis ginjal sekunder',
      'Sindrom Goodpasture paru-ginjal',
    ],
    c: 1,
    e: 'Trias keterlibatan saluran napas atas (sinusitis/saddle nose), paru (nodul berkavitas/hemoptisis), dan ginjal (RPGN) dengan c-ANCA (PR3-ANCA) positif dan pauci-immune glomerulonefritis khas untuk Granulomatosis with Polyangiitis (GPA).',
  },
  // 13
  {
    topic: 'Lupus Nefritis',
    v: 'Perempuan 25 tahun dengan ruam kupu-kupu di wajah (malar rash), artritis simetris, sariawan mulut, dan ANA/anti-dsDNA positif kuat datang dengan edema tungkai, proteinuria 3,2 g/hari, hematuria dengan silinder eritrosit, serta kadar C3 dan C4 serum sangat rendah. Biopsi ginjal menunjukkan pola "full-house" imunofluoresensi (IgG, IgA, IgM, C3, C1q) dan proliferasi mesangial-endokapiler difus dengan "wire-loop lesions" (Kelas IV). Terapi induksinya adalah?',
    o: [
      'Observasi tanpa pemberian imunosupresan',
      'Terapi diuretik furosemid tunggal',
      'Steroid + MMF/Siklofosfamid + HCQ',
      'Antibiotik siprofloksasin selama 14 hari',
      'Prednison tunggal dosis rendah 5 mg/hari',
    ],
    c: 2,
    e: 'Lupus nefritis proliferatif difus (Kelas IV ISN/RPS) merupakan bentuk tersering sekaligus terberat ("wire-loop lesions", full-house IF, C3/C4 rendah) yang membutuhkan terapi induksi agresif: steroid dosis tinggi/pulse dikombinasikan MMF atau Siklofosfamid.',
  },
  // 14
  {
    topic: 'Nefropati Diabetik (Patologi & Skrining Dini)',
    v: 'Laki-laki 56 tahun penderita DM tipe 2 selama 14 tahun dengan retinopati diabetik non-proliferatif menjalani pemeriksaan urin rutin. Tanda laboratorium paling dini yang menunjukkan dimulainya keterlibatan ginjal diabetik (stadium mikroalbuminuria) adalah?',
    o: [
      'Penurunan tajam kadar komplemen C3',
      'Kenaikan kreatinin serum > 5 mg/dL',
      'Hematuria makroskopik setiap pagi hari',
      'UACR persisten 30–300 mg/g kreatinin',
      'Adanya silinder eritrosit yang masif',
    ],
    c: 3,
    e: 'Albuminuria dini (mikroalbuminuria: UACR 30–299 mg/g) adalah penanda paling awal nefropati diabetik (penurunan LFG dan glomerulosklerosis nodular Kimmelstiel-Wilson muncul pada fase lebih lanjut); diterapi ACEi/ARB dan SGLT2 inhibitor.',
  },
  // 15
  {
    topic: 'Sindrom Alport',
    v: 'Anak laki-laki 12 tahun dibawa karena hematuria mikroskopis persisten dan sesekali gross hematuria sejak kecil. Ia juga mulai memakai alat bantu dengar karena tuli sensorineural bilateral dan dokter mata menemukan kelainan bentuk lensa (lentikonus anterior). Paman dari pihak ibunya meninggal karena gagal ginjal di usia 28 tahun. Kelainan genetik rantai alfa kolagen tipe IV terkait kromosom X ini adalah?',
    o: [
      'Sindrom Goodpasture',
      'Minimal Change Disease',
      'Sindrom Alport',
      'Nefropati IgA',
      'Penyakit Fabry',
    ],
    c: 2,
    e: 'Sindrom Alport (mutasi gen COL4A5 terpaut X pada ~85% kasus) menimbulkan trias klasik: hematuria/glomerulonefritis progresif menuju gagal ginjal, tuli sensorineural frekuensi tinggi, dan kelainan mata (lentikonus anterior); mikroskop elektron menunjukkan pembelahan/basket-weave membran basal glomerulus.',
  },
  // 16
  {
    topic: 'Glomerulonefritis Membranoproliferatif (MPGN)',
    v: 'Laki-laki 43 tahun penderita Hepatitis C kronis mengalami campuran sindrom nefritik dan nefrotik (proteinuria 4 g/hari, hematuria, hipertensi, C3 dan C4 sangat rendah) disertai purpura teraba di tungkai bawah akibat krioglobulinemia campuran. Biopsi ginjal memperlihatkan penebalan dinding kapiler berpola ganda menyerupai rel kereta api ("tram-track appearance"). Diagnosis lesi glomerulus ini adalah?',
    o: [
      'Minimal Change Disease idiopatik',
      'MPGN terkait Hepatitis C',
      'Nefropati diabetik noduler',
      'Sindrom Alport terkait kromosom X',
      'Nefropati IgA pasca-ISPA',
    ],
    c: 1,
    e: 'MPGN menghasilkan gambaran khas "tram-track" (splitting membran basal glomerulus akibat interposisi sel mesangial) dan sering terkait infeksi kronis Hepatitis C/krioglobulinemia, endokarditis, atau SLE.',
  },
  // 17
  {
    topic: 'Tata Laksana Hipertensi & Edema pada GNAPS',
    v: 'Anak 9 tahun dirawat dengan GNAPS (TD 150/100 mmHg, edema periorbital dan tungkai, urin gelap sedikit, BUN 32 mg/dL, kreatinin 1,3 mg/dL). Selain restriksi garam/cairan dan pemberian antibiotik penisilin/eritromisin untuk mengeradikasi Streptokokus, obat lini pertama untuk mengatasi retensi cairan dan hipertensi pada GNAPS adalah?',
    o: [
      'Manitol IV untuk diuresis osmotik',
      'Prednison dosis tinggi pada semua kasus',
      'Infus albumin 25% dosis besar rutin',
      'Terapi imunosupresan siklofosfamid',
      'Diuretik loop dan antihipertensi',
    ],
    c: 4,
    e: 'Berbeda dengan sindrom nefrotik, edema dan hipertensi pada GNAPS terutama dipicu ekspansi volume cairan akibat retensi natrium-air di tubulus sehingga tidak perlu kortikosteroid rutin; terapi utamanya diuretik loop (Furosemid), restriksi natrium-air, dan antihipertensi bila perlu.',
  },
  // 18
  {
    topic: 'Nefropati Membranosa Sekunder: Etiologi',
    v: 'Seorang laki-laki 63 tahun perokok berat baru didiagnosis nefropati membranosa (anti-PLA2R negatif) setelah mengalami sindrom nefrotik awitan baru. Selain infeksi Hepatitis B dan obat OAINS/penisilamin, pemeriksaan skrining penting yang wajib dipertimbangkan pada pasien usia lanjut dengan nefropati membranosa adalah?',
    o: [
      'Operasi apendektomi profilaksis',
      'Skrining keganasan padat',
      'Pemberian antibiotik ampisilin',
      'Pemasangan stent arteri renalis',
      'Pemberian suplemen vitamin C tinggi',
    ],
    c: 1,
    e: 'Sekitar 10–20% nefropati membranosa pada dewasa usia > 60 tahun (terutama anti-PLA2R negatif) bersifat sekunder akibat keganasan padat tersembunyi (paru, kolon, payudara, prostat).',
  },
  // 19
  {
    topic: 'Antiproteinuria pada Penyakit Glomerular Kronis',
    v: 'Seorang pasien dewasa dengan nefropati IgA menetap memiliki proteinuria 1,6 g/hari dan tekanan darah 138/86 mmHg dengan eGFR 68 mL/menit. Kelas obat pilihan utama untuk menurunkan tekanan intraglomerular dan mengurangi proteinuria jangka panjang guna memperlambat progresi menjadi gagal ginjal adalah?',
    o: [
      'Furosemid tunggal',
      'ACEi atau ARB',
      'Asetazolamid oral',
      'Propranolol oral',
      'NSAID ibuprofen',
    ],
    c: 1,
    e: 'ACEi atau ARB mendilatasi arteriol eferen glomerulus sehingga menurunkan tekanan filtrasi intraglomerular, mengurangi proteinuria secara signifikan, dan memberikan efek nefroprotektif jangka panjang pada berbagai glomerulopati kronis.',
  },
  // 20
  {
    topic: 'Hematuria Glomerular vs Non-Glomerular',
    v: 'Pasien datang dengan temuan hematuria pada urinalisis. Pada pemeriksaan sedimen urin di bawah mikroskop kontras fase, ciri khas eritrosit yang membuktikan sumber perdarahan berasal dari GLOMERULUS (bukan dari batu ureter atau tumor buli) adalah?',
    o: [
      'Eritrosit seragam utuh berbentuk bikonkaf sempurna disertai bekuan darah besar di urin',
      'pH urin selalu 9,0',
      'Sel epitel skuamosa banyak',
      'Ditemukannya eritrosit dismorfik dan silinder eritrosit',
      'Hanya terdapat kristal asam urat',
    ],
    c: 3,
    e: 'Eritrosit yang melewati celah membran basal glomerulus dan tubulus menjadi terdistorsi (dismorfik/akantosit) dan terjebak dalam matriks protein Tamm-Horsfall membentuk silinder eritrosit (RBC casts); bekuan darah khas pada perdarahan saluran kemih bawah non-glomerular.',
  },
  // 21
  {
    topic: 'Nefropati Membrano-Diabetik: Lesi Patognomonik',
    v: 'Seorang pasien diabetes lama menjalani biopsi ginjal yang menemukan penebalan membran basal glomerulus, ekspansi mesangial, arteriolosklerosis hialin pada arteriol aferen maupun eferen, serta nodul aseluler eosinofilik PAS-positif khas di perifer jumbai kapiler glomerulus. Temuan patognomonik nefropati diabetik ini disebut?',
    o: [
      'Nodul Kimmelstiel-Wilson',
      'Gambaran spike and dome',
      'Badan Mallory',
      'Hump subepitelial',
      'Kresen fibroseluler',
    ],
    c: 0,
    e: 'Nodul Kimmelstiel-Wilson adalah lesi glomerulosklerosis nodular eosinofilik PAS-positif yang patognomonik untuk nefropati diabetik lanjut.',
  },
  // 22
  {
    topic: 'Indikasi Biopsi Ginjal pada Anak dengan Sindrom Nefrotik',
    v: 'Anak 6 tahun dengan sindrom nefrotik mendapat terapi prednison dosis penuh 2 mg/kgBB/hari selama 4 minggu penuh (bahkan ditambah pulse sesuai protokol), namun proteinuria masif (+4) tidak kunjung mengalami remisi (Steroid-Resistant Nephrotic Syndrome). Langkah selanjutnya yang tepat adalah?',
    o: [
      'Berikan antibiotik spektrum luas IV 1 bulan',
      'Lanjutkan prednison dosis penuh 2 tahun lagi',
      'Tindakan pemasangan nefrostomi bilateral',
      'Hentikan semua obat dan beri terapi herbal',
      'Rujuk nefrologi biopsi; pertimbangkan CNI',
    ],
    c: 4,
    e: 'Sindrom nefrotik anak yang resisten terhadap steroid (SRNS) tidak memiliki prognosis sebaik MCD; biopsi ginjal diperlukan untuk mengidentifikasi patologi (sering FSGS) dan terapi beralih ke siklosporin/takrolimus serta antiproteinuria.',
  },
  // 23
  {
    topic: 'Amiloidosis Ginjal',
    v: 'Laki-laki 62 tahun dengan mieloma multipel atau artritis reumatoid kronis bertahun-tahun datang dengan sindrom nefrotik masif, hepatomegali, neuropati perifer, dan kardiomiopati restriktif. Biopsi ginjal/lemak perut dengan pewarnaan Congo Red menunjukkan gambaran khas di bawah cahaya terpolarisasi berupa?',
    o: [
      'Birefringence hijau apel',
      'Kalsifikasi hitam pekat',
      'Fluoresensi biru terang',
      'Batang asam tahan (BTA) merah',
      'Cincin ganda',
    ],
    c: 0,
    e: 'Amiloidosis sistemik (AL pada mieloma atau AA pada inflamasi kronis) sering memicu sindrom nefrotik dengan pembesaran ginjal dan terkonfirmasi oleh pewarnaan Congo Red yang memancarkan apple-green birefringence pada mikroskop polarisasi.',
  },
  // 24
  {
    topic: 'Glomerulonefritis Terkait Infeksi Endokarditis',
    v: 'Laki-laki 36 tahun pengguna narkoba suntik mengalami demam lama, murmur regurgitasi trikuspid, vegetasi katup pada ekokardiografi, dan kultur darah Staphylococcus aureus positif. Ia juga mengalami hematuria, silinder eritrosit, serta penurunan komplemen C3. Terapi paling utama untuk menyembuhkan glomerulonefritis pada pasien ini adalah?',
    o: [
      'Antibiotik IV jangka panjang eradikasi infeksi',
      'Kortikosteroid pulse tinggi tanpa antibiotik',
      'Tindakan operasi nefrektomi bilateral',
      'Pemberian siklofosfamid IV dosis tunggal',
      'Pemberian imunosupresan siklosporin oral',
    ],
    c: 0,
    e: 'Pada glomerulonefritis terkait infeksi aktif (endokarditis infektif, abses viseral, shunt terinfeksi), eradikasi sumber infeksi dengan antibiotik IV/bedah katup adalah terapi definitif; pemberian steroid/imunosupresan dikontraindikasikan karena dapat memicu sepsis fatal.',
  },
  // 25
  {
    topic: 'Penyakit Anti-GBM vs ANCA vs Kompleks Imun pada Imunofluoresensi',
    v: 'Seorang mahasiswa merekap tiga pola pewarnaan imunofluoresensi IgG pada biopsi ginjal pasien glomerulonefritis progresif cepat (RPGN). Pasangan pola imunofluoresensi dengan penyakitnya yang PALING TEPAT adalah?',
    o: [
      'Semua tipe RPGN menunjukkan pola pewarnaan linear',
      'Pauci-immune merupakan ciri khas endokarditis',
      'Linear: Anti-GBM; Granular: Imun; Pauci: ANCA',
      'Semua tipe RPGN menunjukkan hasil negatif total',
      'Linear: Lupus; Granular: Goodpasture; Pauci: GNAPS',
    ],
    c: 2,
    e: 'Klasifikasi RPGN berdasarkan imunofluoresensi: Tipe I (Linear IgG = Goodpasture/anti-GBM), Tipe II (Granular = kompleks imun seperti SLE, GNAPS, IgA), Tipe III (Pauci-immune/tanpa endapan = vaskulitis ANCA).',
  },
  // 26
  {
    topic: 'Kontrol Tekanan Darah Target pada Penyakit Glomerular',
    v: 'Perempuan 38 tahun dengan nefropati IgA kronis mengalami proteinuria persisten 1,5 g/hari dan sedang mendapat Ramipril 10 mg/hari. Menurut pedoman KDIGO untuk manajemen penyakit glomerular dengan proteinuria > 1 g/hari, target tekanan darah sistolik yang dianjurkan (bila ditoleransi) adalah?',
    o: [
      'Target < 120 atau ≤ 125/75 mmHg',
      'Target TDS < 160 mmHg',
      'Target TD < 150/100 mmHg',
      'Pertahankan TDS di atas 140 mmHg',
      'Tidak perlu obati hipertensi',
    ],
    c: 0,
    e: 'Kontrol tekanan darah intensif (sistolik < 120 mmHg sesuai KDIGO 2021) disertai blokade RAAS maksimal yang ditoleransi terbukti memperlambat progresi PGK pada penyakit glomerular proteinurik.',
  },
  // 27
  {
    topic: 'Restriksi Garam & Diuretik pada Edema Nefrotik',
    v: 'Seorang pasien dewasa sindrom nefrotik mengalami edema anasarka berat (+12 kg kelebihan cairan). Terapi simtomatik yang paling tepat dan aman untuk memobilisasi cairan edema secara bertahap tanpa memicu syok hipovolemik adalah?',
    o: [
      'Infus NaCl 0,9% 3 liter setiap hari',
      'Pemberian antibiotik golongan aminoglikosida',
      'Tidak perlu diet rendah garam harian',
      'Pemberian NSAID dosis tinggi turunkan GFR',
      'Restriksi natrium-cairan + diuretik loop',
    ],
    c: 4,
    e: 'Retensi natrium primer di duktus koligens pada sindrom nefrotik membutuhkan restriksi garam (< 2 g Na/hari) dan loop diuretic (Furosemid, yang butuh dosis cukup tinggi karena hipoalbuminemia mengurangi penghantaran obat ke tubulus proksimal).',
  },
  // 28
  {
    topic: 'Indikasi Albumin IV pada Sindrom Nefrotik',
    v: 'Kapan pemberian infus Albumin manusia 20–25% (sering diikuti Furosemid IV) benar-benar diindikasikan pada pasien anak atau dewasa dengan sindrom nefrotik?',
    o: [
      'Rutin diberikan harian untuk menaikkan angka albumin',
      'Edema berat refrakter, edema paru, atau hipovolemia',
      'Sebagai terapi infeksi saluran kemih berulang',
      'Sebagai pengganti utama terapi kortikosteroid',
      'Diberikan pada seluruh pasien proteinuria +1 ringan',
    ],
    c: 1,
    e: 'Albumin IV tidak diberikan rutin hanya untuk menormalkan angka laboratorium karena akan cepat terbuang lagi lewat urin dan berisiko edema paru/hipertensi; indikasinya adalah hipovolemia simtomatik berat atau edema anasarka refrakter yang membahayakan napas.',
  },
  // 29
  {
    topic: 'Pencegahan Kekambuhan GNAPS (Apakah Perlu Antibiotik Jangka Panjang?)',
    v: 'Orang tua seorang anak yang baru sembuh dari GNAPS bertanya apakah anaknya perlu disuntik Penisilin Benzatin setiap bulan selama bertahun-tahun seperti pasien Demam Rematik Akut. Jawaban edukatif yang benar adalah?',
    o: [
      'Wajib minum prednison dosis penuh seumur hidup',
      'Wajib menjalani transplantasi ginjal elektif',
      'Tidak perlu profilaksis; kekambuhan sangat jarang',
      'Ya, wajib penisilin bulanan sampai usia 40 tahun',
      'Anak dilarang minum air putih sepanjang hari',
    ],
    c: 2,
    e: 'Imunitas spesifik terhadap protein M strain Streptokokus nefritogenik bersifat tahan lama dan kekambuhan GNAPS sangat jarang (< 1%), sehingga profilaksis penisilin jangka panjang tidak diperlukan (berbeda dengan Demam Rematik Akut).',
  },
  // 30
  {
    topic: 'Prognosis GNAPS pada Anak vs Dewasa',
    v: 'Sekitar sebulan setelah episode GNAPS, edema dan hipertensi anak usia 7 tahun sudah hilang sempurna dan C3 telah kembali normal dalam 6–8 minggu, namun masih tersisa hematuria mikroskopis ringan. Prognosis jangka panjang dan arti persistensi C3 rendah > 8–12 minggu adalah?',
    o: [
      'Prognosis pada anak sangat baik; namun bila C3 tetap rendah > 8–12 minggu perlu biopsi ginjal untuk menyingkirkan MPGN atau C3 glomerulopati/lupus',
      'C3 tidak akan pernah normal lagi',
      'Semua anak GNAPS pasti cuci darah dalam 6 bulan',
      'Hematuria mikroskopis harus hilang dalam 24 jam',
      'Langsung berikan siklofosfamid',
    ],
    c: 2,
    e: 'Prognosis GNAPS pada anak amat baik (C3 normal dalam 6–8 minggu, hematuria mikroskopis dapat bertahan 6–12 bulan); hipokomplementemia C3 persisten > 8–12 minggu menuntut biopsi menyingkirkan MPGN/lupus.',
  },
  // 31
  {
    topic: 'Vaksinasi pada Pasien Sindrom Nefrotik',
    v: 'Seorang anak dengan sindrom nefrotik sering relaps sedang dalam terapi imunosupresan (prednison dosis tinggi dan mikofenolat). Jenis vaksin yang harus DIHINDARI selama kondisi imunosupresi berat serta vaksin yang sangat dianjurkan untuk mencegah sepsis pneumokokus adalah?',
    o: [
      'Semua vaksin dilarang selamanya meski sudah remisi',
      'Hanya vaksin kolera oral yang boleh diberikan',
      'Hindari vaksin Pneumokokus; beri vaksin MMR hidup',
      'Hindari vaksin hidup; beri vaksin Pneumokokus inaktif',
      'Vaksin rotavirus hidup wajib diberikan tiap bulan',
    ],
    c: 3,
    e: 'Pasien sindrom nefrotik dalam terapi steroid dosis imunosupresif tidak boleh menerima vaksin hidup (risiko infeksi vaksin sistemik), namun sangat dianjurkan mendapat vaksin Pneumokokus dan Influenza inaktif setelah kondisi stabil.',
  },
  // 32
  {
    topic: 'Sindrom Nefrotik Akibat Obat (NSAID)',
    v: 'Perempuan 54 tahun dengan nyeri lutut kronis mengonsumsi ibuprofen dan diklofenak dosis tinggi hampir setiap hari selama 6 bulan. Ia datang dengan edema anasarka, proteinuria 5,2 g/hari, dan kreatinin 1,8 mg/dL. Selain nefritis interstisial akut, kelainan glomerular klasik yang dapat dipicu langsung oleh OAINS adalah?',
    o: [
      'Glomerulonefritis pascastreptokokus',
      'Minimal Change Disease akibat OAINS',
      'Kista ginjal soliter kortikal',
      'Sindrom Alport herediter',
      'Batu struvit saluran kemih',
    ],
    c: 1,
    e: 'OAINS secara klasik dapat menginduksi Minimal Change Disease (sering bersamaan dengan AIN) maupun Nefropati Membranosa; penghentian OAINS segera merupakan langkah terapeutik utama.',
  },
  // 33
  {
    topic: 'Hiperkalemia & Risiko Hipoaldosteronisme pada Nefropati Diabetik (RTA Tipe 4)',
    v: 'Laki-laki 60 tahun penderita DM tipe 2 dan nefropati diabetik derajat ringan (kreatinin 1,5 mg/dL, belum memerlukan dialisis) datang dengan kalium serum persisten 5,9 mEq/L, natrium 137 mEq/L, klorida 112 mEq/L, dan bikarbonat 17 mEq/L (asidosis metabolik gap anion normal). Kelainan tubuler klasik penyerta nefropati diabetik ini adalah?',
    o: [
      'Sindrom Fanconi (RTA Tipe 2)',
      'Sindrom Bartter',
      'Asidosis Tubulus Ginjal (RTA) Tipe 4',
      'Diabetes insipidus nefrogenik',
      'Asidosis Tubulus Ginjal (RTA) Tipe 1 hipokalemik',
    ],
    c: 2,
    e: 'RTA Tipe 4 (hiporeninemik hipoaldosteronisme) sangat khas pada nefropati diabetik akibat kerusakan aparatus jukstaglomerular sehingga aldosteron turun dan sekresi K⁺ serta H⁺ di duktus koligens terganggu (satu-satunya RTA hiperkalemik).',
  },
  // 34
  {
    topic: 'Nefropati HIV (HIVAN)',
    v: 'Laki-laki 34 tahun dengan infeksi HIV tidak patuh terapi ARV (CD4 85 sel/µL, viral load tinggi) datang dengan sindrom nefrotik berat (proteinuria 9 g/hari), pembesaran ginjal bilateral pada USG, dan penurunan fungsi ginjal cepat tanpa hipertensi menonjol. Biopsi menunjukkan kolaps kapiler glomerulus (collapsing variant of FSGS). Pilar terapi utama yang dapat memperbaiki fungsi ginjal adalah?',
    o: [
      'Kortikosteroid tunggal tanpa ARV',
      'Hentikan seluruh obat rutinnya',
      'Tindakan operasi nefrektomi segera',
      'Mulai ART segera bersama ACEi/ARB',
      'Terapi diuretik furosemid saja',
    ],
    c: 3,
    e: 'HIV-associated nephropathy (HIVAN) secara histologis khas berupa collapsing FSGS akibat infeksi langsung podosit oleh HIV; terapi paling menentukan adalah inisiasi ART segera disertai penghambat RAAS.',
  },
  // 35
  {
    topic: 'Sindrom Bartter vs Gitelman (Tubulopati Genetik)',
    v: 'Seorang pasien dewasa muda normotensi (TD 105/65 mmHg) ditemukan memiliki hipokalemia kronis (K⁺ 2,7 mEq/L), alkalosis metabolik, hipomagnesemia berat, dan hipokalsiuria (kalsium urin rendah) yang gambarannya identik dengan efek penggunaan diuretik tiazid jangka panjang. Sindrom tubulopati autosomal resesif di tubulus kontortus distal ini adalah?',
    o: [
      'Sindrom Liddle',
      'RTA Tipe 4',
      'Sindrom nefrotik',
      'Sindrom Bartter',
      'Sindrom Gitelman',
    ],
    c: 4,
    e: 'Sindrom Gitelman memengaruhi kotransporter Na⁺-Cl⁻ (NCCT) di tubulus distal (efek seperti tiazid: hipokalemia, alkalosis metabolik, hipomagnesemia, hipokalsiuria), sedangkan Bartter memengaruhi loop Henle asendens tebal (seperti furosemid: hiperkalsiuria).',
  },
  // 36
  {
    topic: 'Sindrom Fanconi (Disfungsi Tubulus Proksimal)',
    v: 'Anak 6 tahun (atau dewasa dengan paparan tenofovir/mieloma multipel) datang dengan gagal tumbuh/osteomalasia, poliuria, asidosis metabolik gap anion normal (RTA tipe 2), hipofosfatemia, hipourisemia, dan glikosuria (glukosa urin positif padahal gula darah normal 90 mg/dL) serta aminoasiduria. Kelainan reabsorpsi menyeluruh di tubulus kontortus proksimal ini disebut?',
    o: [
      'Sindrom Fanconi',
      'Nefropati IgA',
      'Sindrom Goodpasture',
      'Sindrom Alport',
      'Sindrom Bartter',
    ],
    c: 0,
    e: 'Sindrom Fanconi adalah disfungsi umum tubulus kontortus proksimal sehingga gagal mereabsorpsi glukosa (glikosuria normoglikemik), asam amino, fosfat (hipofosfatemia/rakitis), asam urat, dan bikarbonat (RTA tipe 2).',
  },
  // 37
  {
    topic: 'Glomerulonefritis Krioglobulinemia',
    v: 'Perempuan 50 tahun dengan infeksi Hepatitis C kronis datang dengan purpura di tungkai bawah, artralgia, neuropati perifer, faktor reumatoid positif kuat, kadar C4 sangat rendah, serta hematuria-proteinuria. Kelainan protein darah yang mengendap secara reversibel pada suhu dingin (< 37°C) adalah?',
    o: [
      'Hemoglobin S',
      'Protein Bence Jones',
      'Albumin',
      'Krioglobulin campuran',
      'Fibrinogen',
    ],
    c: 3,
    e: 'Krioglobulinemia campuran esensial paling sering dipicu Hepatitis C kronis; menyebabkan vaskulitis pembuluh kecil (purpura, artralgia, neuropati) dan MPGN dengan C4 sangat rendah. Terapi utamanya adalah eradikasi HCV dengan DAA.',
  },
  // 38
  {
    topic: 'Dislipidemia pada Sindrom Nefrotik',
    v: 'Laki-laki 42 tahun menderita sindrom nefrotik persisten akibat FSGS dengan kolesterol total 390 mg/dL dan LDL 260 mg/dL yang bertahan meskipun terapi sudah dimulai. Mengapa kadar lipid darah melonjak tinggi pada sindrom nefrotik?',
    o: [
      'Terapi furosemid memicu pembentukan kolesterol LDL',
      'Ginjal memproduksi kolesterol dalam jumlah masif',
      'Pasien mengonsumsi terlalu banyak telur tiap hari',
      'Hipoalbuminemia memicu sintesis lipoprotein hati',
      'Kolesterol bocor keluar dari sel darah merah',
    ],
    c: 3,
    e: 'Tekanan onkotik rendah pada hipoalbuminemia nefrotik memicu upregulation sintesis protein dan lipoprotein di hepar disertai gangguan katabolisme LDL/VLDL; bila proteinuria menetap, statin dianjurkan untuk mencegah penyakit kardiovaskular prematur.',
  },
  // 39
  {
    topic: 'Proteinuria Ortostatik Jinak',
    v: 'Remaja laki-laki 16 tahun tinggi kurus terdeteksi proteinuria +1/+2 pada skrining kesehatan sekolah siang hari, tanpa edema, TD normal, dan tanpa hematuria. Dokter meminta pemeriksaan rasio albumin-kreatinin urin DUA kali: sampel pertama tepat saat bangun pagi di tempat tidur (posisi berbaring) hasilnya NORMAL sempurna (< 30 mg/g), sementara sampel sore hari setelah berdiri lama menunjukkan sedikit proteinuria. Diagnosisnya adalah?',
    o: [
      'Pielonefritis kronis asimtomatik',
      'Sindrom nefrotik kelainan minimal dini',
      'Nefritis lupus kelas II',
      'Nefropati diabetik derajat awal',
      'Proteinuria ortostatik jinak; observasi',
    ],
    c: 4,
    e: 'Proteinuria ortostatik umum pada remaja/dewasa muda (< 30 tahun); ditandai proteinuria hanya muncul saat posisi tegak dan normal pada sampel urin pertama pagi hari (supinasi). Prognosisnya sangat baik tanpa terapi khusus.',
  },
  // 40
  {
    topic: 'Penyakit Perubahan Minimal vs FSGS pada Anak Remaja',
    v: 'Seorang pasien usia 15 tahun datang dengan sindrom nefrotik awitan baru namun disertai hipertensi, hematuria makroskopik/mikroskopis mencolok, dan penurunan fungsi ginjal (kreatinin 1,9 mg/dL). Berbeda dengan anak balita 3 tahun yang diterapi steroid dulu, mengapa pasien remaja atau dewasa dengan gambaran atipikal ini sering langsung dipertimbangkan biopsi ginjal?',
    o: [
      'Usia > 10 thn dengan fitur nefritik jarang MCD',
      'Karena seluruh remaja pasti mengalami GNAPS',
      'Steroid dilarang di atas usia 10 tahun',
      'Untuk mengevakuasi batu ginjal secara mekanis',
      'Biopsi langsung menyembuhkan sindrom nefrotik',
    ],
    c: 0,
    e: 'Pada anak 1–8 tahun dengan sindrom nefrotik tipikal, 90% adalah MCD sehingga steroid empiris langsung diberikan; pada remaja (> 12 tahun), dewasa, atau terdapat gejala atipikal (hipertensi menetap, hematuria berat, LFG turun, C3 rendah), biopsi ginjal sangat dianjurkan.',
  },
  // 41
  {
    topic: 'Penggunaan ACEi/ARB pada Ibu Hamil dengan Glomerulopati',
    v: 'Perempuan 29 tahun penderita nefropati IgA yang rutin mengonsumsi Lisinopril 10 mg/hari sebagai antiproteinuria datang membawa hasil tes kehamilan positif (usia kehamilan 5 minggu). Langkah paling mendesak terkait obat antihipertensi/antiproteinurianya adalah?',
    o: [
      'Teruskan Lisinopril hingga trimester III',
      'Tambahkan Losartan agar proteksi ganda',
      'Ganti dengan diuretik spironolakton oral',
      'Stop Lisinopril; ganti Nifedipin/Metildopa',
      'Naikkan dosis Lisinopril menjadi 40 mg/hari',
    ],
    c: 3,
    e: 'ACE inhibitor dan ARB kontraindikasi mutlak pada seluruh trimester kehamilan karena mengganggu perkembangan ginjal janin (fetopati RAAS: hipoplasia paru, oligohidramnion, gagal ginjal janin).',
  },
  // 42
  {
    topic: 'Tanda Klinis Sindrom Nefritik vs Sindrom Nefrotik',
    v: 'Seorang pasien datang ke poli penyakit dalam dengan keluhan sembab. Manakah pasangan temuan laboratorium berikut yang paling jelas membedakan Sindrom Nefritik dari Sindrom Nefrotik murni?',
    o: [
      'Sindrom nefritik tidak pernah menyebabkan hipertensi',
      'Nefritik: hematuria/hipertensi; Nefrotik: proteinuria >3,5g',
      'Keduanya selalu hadir tanpa adanya temuan proteinuria',
      'Keduanya selalu disertai kolesterol total > 500 mg/dL',
      'Nefritik: proteinuria > 3,5 g; Nefrotik: silinder eritrosit',
    ],
    c: 1,
    e: 'Sindrom nefritik mencerminkan inflamasi glomerulus akut (hematuria dismorfik/RBC cast, hipertensi, azotemia, proteinuria subnefrotik), sedangkan sindrom nefrotik mencerminkan kerusakan sawar filtrasi podosit dengan kebocoran protein masif (> 3,5 g/hari).',
  },
  // 43
  {
    topic: 'SGLT2 Inhibitor pada Penyakit Ginjal Proteinurik',
    v: 'Laki-laki 52 tahun penderita DM tipe 2 (eGFR 48 mL/menit, UACR 650 mg/g) sudah mendapat Metformin dan Losartan dosis maksimal. Penambahan kelas obat antihiperglikemia yang terbukti secara kuat memperlambat progresi PGK, menurunkan proteinuria, dan mengurangi gagal jantung/kematian renal (melalui mekanisme umpan balik tubuloglomerular dan konstriksi arteriol aferen) adalah?',
    o: [
      'Akarbose',
      'Sulfonilurea',
      'Insulin kerja singkat saja',
      'Penghambat SGLT2',
      'Tiazolidindion',
    ],
    c: 3,
    e: 'Penghambat SGLT2 (Dapagliflozin/Empagliflozin) meningkatkan hantaran NaCl ke makula densa sehingga mengembalikan umpan balik tubuloglomerular dan menurunkan hiperfiltrasi intraglomerular; direkomendasikan KDIGO pada PGK diabetik maupun non-diabetik proteinurik.',
  },
  // 44
  {
    topic: 'Vaskulitis Churg-Strauss (EGPA)',
    v: 'Perempuan 39 tahun dengan riwayat asma bronkial berat yang sulit terkontrol sejak dewasa dan rinitis alergi kronis/polip hidung datang dengan eosinofilia darah perifer sangat tinggi (32%), mononeuritis multipleks (foot drop), purpura kulit, serta hematuria-proteinuria dengan hasil p-ANCA (MPO) positif. Diagnosisnya adalah?',
    o: [
      'Sindrom Goodpasture paru-ginjal',
      'Glomerulonefritis akut pascastreptokokus',
      'Sindrom nefrotik Minimal Change Disease',
      'Eosinophilic Granulomatosis Polyangiitis',
      'Nefropati diabetik stadium lanjut',
    ],
    c: 3,
    e: 'EGPA (Churg-Strauss) khas menampilkan asma awitan dewasa, eosinofilia > 10%, poliposis sinonasal, mononeuritis multipleks, infiltrat paru berpindah, dan glomerulonefritis pauci-immune dengan p-ANCA/MPO positif pada ~40% kasus.',
  },
  // 45
  {
    topic: 'Nefritis Tubulointerstisial vs Glomerulonefritis pada Sedimen Urin',
    v: 'Bila ditemukan silinder berpigmen cokelat kotor ("muddy brown granular casts") pada pemeriksaan sedimen urin pasien dengan peningkatan kreatinin mendadak pasca syok sepsis atau pemakaian gentamisin, kondisi patologis yang terjadi adalah?',
    o: [
      'Sistitis akut',
      'Nekrosis Tubular Akut',
      'Sindrom nefrotik MCD',
      'Nefropati IgA',
      'Sindrom Alport',
    ],
    c: 1,
    e: 'Silinder granular kecokelatan (muddy brown casts) dan sel epitel tubulus renalis merupakan ciri khas Nekrosis Tubular Akut (ATN), sedangkan silinder eritrosit khas untuk glomerulonefritis.',
  },
  // 46
  {
    topic: 'Sindrom Nefrotik Relaps Sering & Ketergantungan Steroid',
    v: 'Anak 7 tahun dengan sindrom nefrotik selalu mengalami remisi baik setiap diberi prednison, tetapi selalu kambuh kembali dalam 2 minggu setelah prednison diturunkan ke dosis selang sehari atau segera setelah dihentikan (Steroid-Dependent Nephrotic Syndrome). Pilihan agen hemat-steroid (steroid-sparing agent) yang umum diberikan untuk mencegah toksisitas steroid kronis adalah?',
    o: [
      'Suplementasi vitamin K dosis tinggi',
      'MMF, Siklofosfamid, atau CNI',
      'Furosemid IV dosis toksik berulang',
      'Antibiotik siprofloksasin jangka panjang',
      'Analgetik NSAID diklofenak harian',
    ],
    c: 1,
    e: 'Pada sindrom nefrotik sering relaps atau dependen steroid pada anak, agen imunosupresan alternatif seperti levamisol, siklofosfamid, MMF, atau siklosporin/takrolimus (serta rituximab pada kasus refrakter) diberikan untuk memelihara remisi dan menghindari sindrom Cushing/stunting akibat steroid.',
  },
  // 47
  {
    topic: 'Monitoring Efek Samping Steroid Jangka Panjang pada Sindrom Nefrotik',
    v: 'Seorang anak dengan sindrom nefrotik relaps berulang telah mendapat prednison jangka panjang selama total 1 tahun terakhir. Komplikasi iatrogenik akibat steroid yang wajib dipantau secara berkala oleh dokter meliputi?',
    o: [
      'Hiperpigmentasi palmar penyakit Addison',
      'Tuli sensorineural dan kelainan lensa',
      'Cushingoid, gagal tumbuh, katarak',
      'Hipoglikemia berat dan penurunan BB',
      'Pembesaran payudara ginekomastia unilateral',
    ],
    c: 2,
    e: 'Pemantauan rutin efek samping kortikosteroid jangka panjang mencakup tinggi/berat badan, tekanan darah, glukosa darah, pemeriksaan mata berkala (katarak/glaukoma), serta tanda osteoporosis/infeksi.',
  },
  // 48
  {
    topic: 'Glomerulonefritis Akut vs Krisis Hipertensi Ensefalopati',
    v: 'Anak 8 tahun penderita GNAPS tiba-tiba mengalami sakit kepala hebat, muntah proyektil, penglihatan kabur, dan kejang tonik-klonik umum dengan TD 175/115 mmHg. Kondisi darurat ini merupakan ensefalopati hipertensif sekunder akibat retensi cairan dan vasokonstriksi. Tata laksana awal kegawatan yang paling tepat adalah?',
    o: [
      'Lakukan biopsi ginjal cito di ruang kejang',
      'Berikan infus NaCl 0,9% 2 liter cepat',
      'Pulangkan dengan obat penurun kolesterol',
      'Berikan prednison dosis rendah oral saja',
      'Atasi kejang, antihipertensi IV',
    ],
    c: 4,
    e: 'Ensefalopati hipertensif pada anak dengan GNAPS merupakan hipertensi emergensi: atasi kejang, berikan furosemid IV untuk diuresis, dan turunkan tekanan darah bertahap (~25% dalam 6–8 jam pertama) dengan antihipertensi IV (nikardipin/labetalol).',
  },
  // 49
  {
    topic: 'Pemeriksaan Proteinuria Kuantitatif 24 Jam vs Spot UPCR',
    v: 'Seorang pasien sindrom nefrotik sulit mengumpulkan seluruh urin selama 24 jam secara akurat di rumah. Pemeriksaan urin sewaktu (spot urine) yang memiliki korelasi sangat erat dengan ekskresi protein urin 24 jam (dalam gram/hari) dan jauh lebih praktis dilakukan di klinik adalah?',
    o: [
      'Rasio protein-kreatinin urin',
      'Derajat keasaman pH urin pagi',
      'Berat jenis urin sewaktu',
      'Kadar glukosa urin sewaktu',
      'Kadar bilirubin dalam urin',
    ],
    c: 0,
    e: 'Rasio Protein-Kreatinin urin sewaktu (UPCR) mengoreksi variasi pengenceran urin terhadap ekskresi kreatinin konstan (~1 g/hari), sehingga UPCR (mg/mg) secara praktis setara dengan proteinuria dalam gram per 24 jam.',
  },
  // 50
  {
    topic: 'Mieloma Multipel & Cast Nephropathy',
    v: 'Laki-laki 65 tahun datang dengan nyeri tulang punggung bawah, anemia normokrom normositer (Hb 8,2 g/dL), hiperkalsemia (Ca 12,4 mg/dL), dan kreatinin 3,8 mg/dL. Hasil dipstick urin hanya menunjukkan protein negatif/trace, TETAPI pemeriksaan asam sulfosalisilat (SSA) dan rasio protein-kreatinin urin sangat tinggi (3,8 g/g). Penyebab ketidaksesuaian hasil dipstick vs protein total urin ini adalah?',
    o: [
      'Gambaran khas sindrom nefrotik kelainan minimal',
      'Pasien minum terlalu banyak air sebelum tes',
      'Dipstick hanya deteksi albumin, bukan light chain',
      'Pasien mengalami sistitis bakterial ringan',
      'Dipstick rusak akibat kadar kalsium darah tinggi',
    ],
    c: 2,
    e: 'Dipstick urin standar bereaksi dengan albumin, sedangkan proteinuria berlebih pada mieloma multipel terdiri dari rantai ringan imunoglobulin (protein Bence Jones) yang lolos deteksi dipstick tetapi positif pada uji presipitasi asam sulfosalisilat atau elektroforesis protein urin (UPEP).',
  },
];

export const NEFROLOGI_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `nefrologi-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
