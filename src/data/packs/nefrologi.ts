import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const NEFROLOGI_CASES: CompactCase[] = [
  // 1
  {
    topic: 'Infeksi Saluran Kemih',
    v: 'Perempuan 25 tahun mengeluh nyeri saat berkemih, sering berkemih sedikit-sedikit, dan rasa tidak tuntas sejak 2 hari lalu tanpa demam maupun nyeri pinggang. Urinalisis menunjukkan leukosit esterase (+), nitrit (+). Apakah diagnosis dan terapi lini pertama?',
    o: [
      'Batu buli obstruksi; tindakan ESWL elektif',
      'Pielonefritis akut; ceftriaxone IV',
      'Uretritis gonore; sefiksim + doksisiklin',
      'Glomerulonefritis akut; steroid sistemik',
      'Sistitis akut; nitrofurantoin oral',
    ],
    c: 4,
    e: 'Disuria, frekuensi, urgensi tanpa demam/nyeri ketok CVA merupakan sistitis akut non-komplikata; diterapi antibiotik oral jangka pendek (nitrofurantoin 5 hari, fosfomisin dosis tunggal, atau kotrimoksazol 3 hari).',
  },
  // 2
  {
    topic: 'Infeksi Saluran Kemih',
    v: 'Perempuan 30 tahun datang dengan demam tinggi 39,2°C menggigil, mual muntah, dan nyeri pinggang kanan sejak 2 hari lalu. Nyeri ketok CVA kanan (+). Urinalisis: leukosit penuh, silinder leukosit (+). Apa diagnosisnya?',
    o: [
      'Sindrom nefrotik',
      'Sistitis akut',
      'Nefrolitiasis asimtomatik',
      'Pielonefritis akut',
      'Apendisitis retrosekal',
    ],
    c: 3,
    e: 'Demam tinggi, nyeri ketok CVA, dan adanya silinder leukosit (leukocyte casts) pada urinalisis membedakan pielonefritis akut (ISK atas) dari sistitis.',
  },
  // 3
  {
    topic: 'Glomerulopati',
    v: 'Anak laki-laki 8 tahun datang dengan bengkak di kelopak mata saat bangun pagi, kencing berwarna merah keruh seperti cucian daging, TD 145/95 mmHg, dan riwayat sakit tenggorokan atau impetigo 2 minggu sebelumnya. Lab: hematuria dismorfik, C3 menurun, ASTO meningkat. Apa diagnosisnya?',
    o: [
      'Pielonefritis kronis berulang',
      'Sindrom nefrotik kelainan minimal',
      'Glomerulonefritis akut pasca streptokokus',
      'Nefropati IgA post-infeksi saluran napas',
      'Sindrom Alport herediter',
    ],
    c: 2,
    e: 'Sindrom nefritik (hematuria, hipertensi, edema) 1–3 minggu pascainfeksi Streptococcus beta-hemolitikus grup A dengan ASTO naik dan komplemen C3 turun khas GNAPS.',
  },
  // 4
  {
    topic: 'Glomerulopati',
    v: 'Anak laki-laki 5 tahun datang dengan bengkak seluruh tubuh (anasarka), asites, proteinuria masif (+4 / > 40 mg/m²/jam), hipoalbuminemia (1,8 g/dL), dan hiperkolesterolemia. Tekanan darah normal. Apakah terapi lini pertama pilihan?',
    o: [
      'Siklosporin segera',
      'Furosemid saja tanpa steroid',
      'Antibiotik profilaksis saja',
      'Kortikosteroid',
      'Hemodialisis',
    ],
    c: 3,
    e: 'Anak dengan sindrom nefrotik idiopatik (tersering Minimal Change Disease) diterapi lini pertama dengan Prednison dosis penuh selama 4 minggu lalu tapering.',
  },
  // 5
  {
    topic: 'Glomerulopati',
    v: 'Laki-laki 22 tahun mengeluh kencing berwarna merah gelap (gross hematuria) yang muncul berulang kali tepat 1–2 hari setelah mengalami infeksi saluran napas atas (sinfaringitik). Kadar komplemen C3 dan C4 normal. Apa diagnosis paling mungkin?',
    o: [
      'Nefritis lupus',
      'GNAPS',
      'Granulomatosis dengan poliangiitis',
      'Nefropati IgA',
      'Sindrom Goodpasture',
    ],
    c: 3,
    e: 'Hematuria sinfaringitik (muncul bersamaan/1–2 hari setelah ISPA) dengan kadar komplemen C3/C4 normal khas Nefropati IgA.',
  },
  // 6
  {
    topic: 'Glomerulopati',
    v: 'Laki-laki 24 tahun mengeluh batuk darah (hemoptisis) dan kencing berwarna merah disertai penurunan fungsi ginjal cepat (kreatinin 4,5 mg/dL). Imunofluoresensi biopsi ginjal menunjukkan deposit IgG linear sepanjang membran basal glomerulus. Antibodi apakah yang ditemukan?',
    o: [
      'Antibodi anti-dsDNA',
      'Titer ASTO serum',
      'Antibodi p-ANCA',
      'Antibodi anti-PLA2R',
      'Antibodi anti-GBM',
    ],
    c: 4,
    e: 'Perdarahan alveolar difus (hemoptisis) + glomerulonefritis progresif cepat dengan deposit IgG linear khas Sindrom Goodpasture (antibodi terhadap kolagen tipe IV membran basal).',
  },
  // 7
  {
    topic: 'Glomerulopati',
    v: 'Perempuan 26 tahun dengan ruam kupu-kupu di wajah (malar rash), nyeri sendi, dan sariawan datang dengan edema tungkai, proteinuria +3, silinder eritrosit, dan kreatinin 2,1 mg/dL. Penanda serologis paling spesifik untuk kondisi ini adalah?',
    o: [
      'Antibodi c-ANCA dan PR3',
      'Antibodi anti-Jo-1 serum',
      'Faktor reumatoid IgM tinggi',
      'Antibodi anti-CCP serum',
      'Anti-dsDNA dan C3/C4 rendah',
    ],
    c: 4,
    e: 'Keterlibatan ginjal pada Lupus Eritematosus Sistemik (nefritis lupus) berkorelasi erat dengan tingginya kadar anti-dsDNA dan penurunan komplemen C3/C4.',
  },
  // 8
  {
    topic: 'Gangguan Ginjal Akut',
    v: 'Laki-laki 45 tahun mengalami diare berat dan muntah 3 hari tidak tertangani. Kini oliguria (urin 150 mL/24 jam), ureum 98 mg/dL, kreatinin 2,9 mg/dL, rasio BUN:Kreatinin > 20:1, natrium urin < 20 mEq/L, dan FENa < 1%. Jenis AKI dan tata laksananya adalah?',
    o: [
      'AKI postrenal; pemasangan nefrostomi segera',
      'AKI prerenal; resusitasi kristaloid IV',
      'AKI intrinsik (ATN); furosemid dosis tinggi',
      'Sindrom hepatorenal; laktulosa oral',
      'PGK stadium 5; hemodialisis rutin',
    ],
    c: 1,
    e: 'Dehidrasi dengan rasio BUN:Cr > 20:1, Na urin < 20, dan FENa < 1% menunjukkan AKI prerenal yang reversibel dengan rehidrasi cairan adekuat.',
  },
  // 9
  {
    topic: 'Gangguan Ginjal Akut',
    v: 'Laki-laki 60 tahun pasca syok septik dan mendapat gentamisin dosis tinggi mengalami anuria berkepanjangan. Lab: FENa > 2%, natrium urin > 40 mEq/L, dan sedimen urin menunjukkan silinder granular kecokelatan kotor ("muddy brown granular casts"). Apa diagnosisnya?',
    o: [
      'Nekrosis Tubular Akut',
      'Nefritis interstisial akut',
      'AKI prerenal',
      'GNAPS',
      'Obstruksi ureter bilateral',
    ],
    c: 0,
    e: 'Pascasyok atau pajanan nefrotoksin (aminoglikosida) dengan FENa > 2% dan muddy brown granular casts patognomonik untuk Nekrosis Tubular Akut (ATN).',
  },
  // 10
  {
    topic: 'Gangguan Ginjal Akut',
    v: 'Perempuan 38 tahun mengalami demam, ruam kulit makulopapular, dan penurunan fungsi ginjal 1 minggu setelah minum antibiotik golongan penisilin/NSAID. Lab menunjukkan eosinofilia darah perifer dan eosinofiluria (sel darah putih mengandung eosinofil) di urin. Apa diagnosisnya?',
    o: [
      'Sistitis hemoragik akibat obat',
      'Sindrom nefrotik kelainan minimal',
      'Nekrosis tubular akut iskemik',
      'Nefritis interstisial akut',
      'Nefrolitiasis obstruksi akut',
    ],
    c: 3,
    e: 'Trias demam, ruam kulit, dan eosinofilia/eosinofiluria setelah obat baru (beta-laktam, NSAID, PPI) khas Nefritis Interstisial Akut (AIN); terapi utamanya hentikan obat penyebab.',
  },
  // 11
  {
    topic: 'Gangguan Ginjal Akut',
    v: 'Laki-laki 68 tahun dengan riwayat gagal ginjal akut datang dengan sesak napas berat (edema paru akut tidak respons diuretik), kalium serum 7,1 mEq/L disertai gelombang T tinggi runcing pada EKG, dan pH darah 7,08. Indikasi apakah yang terpenuhi pada pasien ini?',
    o: [
      'Minum air 3 liter/hari',
      'Hemodialisis emergensi',
      'Pemberian kalium tambahan',
      'Observasi rawat jalan',
      'Pemberian spironolakton',
    ],
    c: 1,
    e: 'Indikasi dialisis cito (AEIOU): Acidosis berat (pH < 7,1), Electrolyte (hiperkalemia refrakter), Intoxication, Overload cairan (edema paru refrakter), Uremia (ensefalopati/perikarditis).',
  },
  // 12
  {
    topic: 'Penyakit Ginjal Kronis',
    v: 'Laki-laki 62 tahun penderita DMT2 dan hipertensi selama 15 tahun memiliki hasil eGFR stabil 36 mL/menit/1,73m² selama 6 bulan dan rasio albumin-kreatinin urin 450 mg/g. Berdasarkan klasifikasi KDIGO, berada di stadium G berapakah pasien ini?',
    o: [
      'Stadium G4',
      'Stadium G3b',
      'Stadium G3a',
      'Stadium G2',
      'Stadium G5',
    ],
    c: 1,
    e: 'Klasifikasi GFR PGK: G1 (≥90), G2 (60–89), G3a (45–59), G3b (30–44), G4 (15–29), G5 (<15). Nilai eGFR 36 masuk Stadium G3b.',
  },
  // 13
  {
    topic: 'Penyakit Ginjal Kronis',
    v: 'Perempuan 54 tahun penderita PGK stadium 4 datang dengan keluhan lemas dan pucat. Lab: Hb 8,2 g/dL, MCV 86 fL (normositik normokrom), feritin normal, saturasi transferin 28%. Apakah penyebab tersering dan terapi spesifik anemia pada PGK ini?',
    o: [
      'Defisiensi EPO; stimulator eritropoiesis',
      'Hemolisis autoimun; kortikosteroid',
      'Anemia aplastik; transplantasi sumsum',
      'Defisiensi vitamin B12; sianokobalamin',
      'Perdarahan akut; asam traneksamat',
    ],
    c: 0,
    e: 'Anemia normositik normokrom pada PGK dengan cadangan besi cukup terutama disebabkan berkurangnya produksi eritropoietin ginjal; diterapi dengan ESA (eritropoietin rekombinan).',
  },
  // 14
  {
    topic: 'Penyakit Ginjal Kronis',
    v: 'Laki-laki 59 tahun penderita PGK dengan proteinuria masif 2,5 g/hari dan TD 155/95 mmHg belum mendapat terapi antihipertensi. Golongan obat antihipertensi manakah yang menjadi lini pertama untuk efek nefroprotektif menurunkan tekanan intraglomerular?',
    o: [
      'Hidroklorotiazid',
      'Spironolakton',
      'Nifedipin lepas cepat',
      'ACEi atau ARB',
      'Furosemid tunggal',
    ],
    c: 3,
    e: 'ACEi/ARB melebarkan arteriol eferen glomerulus sehingga menurunkan hiperfiltrasi dan proteinuria serta memperlambat progresivitas PGK (pantau kreatinin & kalium).',
  },
  // 15
  {
    topic: 'Elektrolit & Asam Basa',
    v: 'Laki-laki 58 tahun penderita PGK datang dengan lemas berat dan bradikardia. Lab menunjukkan kalium serum 6,9 mEq/L. EKG memperlihatkan gelombang T tinggi dan runcing (tall peaked T wave) serta kompleks QRS melebar. Apakah obat PERTAMA yang harus segera disuntikkan IV untuk melindungi membran jantung?',
    o: [
      'Nebulisasi salbutamol dosis tinggi',
      'Natrium bikarbonat IV bolus',
      'Kalsium glukonas 10% IV pelan',
      'Insulin reguler + D40% IV',
      'Furosemid IV dosis tinggi',
    ],
    c: 2,
    e: 'Pada hiperkalemia dengan perubahan EKG, Kalsium glukonas 10% IV adalah langkah paling pertama untuk menstabilkan potensial membran miokard (mencegah aritmia fatal), baru diikuti insulin+glukosa/salbutamol.',
  },
  // 16
  {
    topic: 'Elektrolit & Asam Basa',
    v: 'Laki-laki 48 tahun dengan gagal jantung kongestif mendapat furosemid dosis tinggi datang dengan kelemahan otot dan kram. Kalium serum 2,4 mEq/L. Perubahan EKG khas apa yang paling mungkin terlihat?',
    o: [
      'Elevasi segmen ST difus seluruh sadapan',
      'Pemendekan interval QT mencolok',
      'Depresi ST, T datar/inversi, gelombang U',
      'Gelombang delta dan kompleks QRS lebar',
      'Gelombang T tinggi runcing, PR memendek',
    ],
    c: 2,
    e: 'Hipokalemia menghasilkan gambaran EKG khas berupa T mendatar/terbalik, depresi segmen ST, dan munculnya gelombang U yang prominen.',
  },
  // 17
  {
    topic: 'Elektrolit & Asam Basa',
    v: 'Laki-laki 65 tahun penderita hiponatremia berat (Na 112 mEq/L) dikoreksi terlalu cepat (> 12 mEq/L dalam 24 jam) menggunakan NaCl 3%. Dua hari kemudian pasien mengalami kuadriparesis, disartria, dan tidak bisa menelan (locked-in syndrome). Komplikasi apakah yang terjadi?',
    o: [
      'Stroke hemoragik intraserebral',
      'Edema serebri akut masif',
      'Meningitis bakterialis akut',
      'Osmotic Demyelination Syndrome',
      'Ensefalopati uremikum berat',
    ],
    c: 3,
    e: 'Koreksi hiponatremia kronis terlalu cepat (> 8–10 mEq/L/24 jam) memicu Osmotic Demyelination Syndrome pada pons.',
  },
  // 18
  {
    topic: 'Elektrolit & Asam Basa',
    v: 'Hasil Analisis Gas Darah seorang pasien sesak napas menunjukkan: pH 7,26, PaCO2 58 mmHg, HCO3- 25 mEq/L. Apakah interpretasi gangguan asam-basa tersebut?',
    o: [
      'Alkalosis metabolik',
      'Asidosis respiratorik akut',
      'Alkalosis respiratorik',
      'Asidosis metabolik terkompensasi penuh',
      'Asidosis metabolik murni',
    ],
    c: 1,
    e: 'pH turun (< 7,35) akibat PaCO2 naik (> 45 mmHg) sementara HCO3- masih dalam batas normal (22–26) menunjukkan asidosis respiratorik akut.',
  },
  // 19
  {
    topic: 'Elektrolit & Asam Basa',
    v: 'Hasil AGD pasien dengan muntah-muntah hebat selama 4 hari menunjukkan: pH 7,52, PaCO2 46 mmHg, HCO3- 36 mEq/L. Apa gangguan asam-basa primer pada pasien ini?',
    o: [
      'Alkalosis respiratorik',
      'Normal',
      'Alkalosis metabolik',
      'Asidosis respiratorik',
      'Asidosis metabolik',
    ],
    c: 2,
    e: 'Kehilangan asam lambung (HCl) akibat muntah menyebabkan kenaikan pH (> 7,45) dan HCO3- (> 26) yaitu alkalosis metabolik.',
  },
  // 20
  {
    topic: 'Batu & Obstruksi',
    v: 'Perempuan 42 tahun mengalami ISK berulang akibat bakteri pemecah urea (Proteus mirabilis). Foto BNO menunjukkan batu besar mengisi seluruh sistem pelvikalises ginjal kanan menyerupai tanduk rusa (staghorn stone). Komposisi batu apakah yang paling sering membentuk batu ini?',
    o: [
      'Batu xantin radiolusen',
      'Batu sistin herediter',
      'Batu kalsium oksalat murni',
      'Batu asam urat murni',
      'Batu struvit (Mg-NH4-PO4)',
    ],
    c: 4,
    e: 'Bakteri penghasil urease (Proteus, Klebsiella) membuat urin alkalis dan membentuk batu staghorn yang tersusun dari struvit (MgNH4PO4).',
  },
  // 21
  {
    topic: 'Batu & Obstruksi',
    v: 'Laki-laki 36 tahun datang dengan kolik ureter kiri sejak 3 jam lalu. CT urografi non-kontras menemukan batu berukuran 4 mm di ureter distal tanpa tanda infeksi (tidak ada demam) dan fungsi ginjal normal. Tata laksana awal paling tepat adalah?',
    o: [
      'Ureterolitotomi terbuka langsung',
      'Terapi ekspulsif + analgetik',
      'Antibiotik IV selama 14 hari',
      'Hemodialisis darurat cito',
      'Nefrolitotomi perkutan segera',
    ],
    c: 1,
    e: 'Batu ureter < 5 mm tanpa sepsis/obstruksi berat berpeluang tinggi keluar spontan; diberikan analgetik (NSAID) dan alfa-blocker (tamsulosin) sebagai Medical Expulsive Therapy.',
  },
  // 22
  {
    topic: 'Penyakit Ginjal Genetik',
    v: 'Laki-laki 39 tahun datang dengan hipertensi, nyeri pinggang bilateral, hematuria intermiten, dan teraba massa ginjal bilateral berbenjol-benjol pada palpasi bimanual. Ayahnya meninggal karena gagal ginjal di usia 50 tahun disertai pecah aneurisma otak. Apa diagnosisnya?',
    o: [
      'Nefropati diabetik stadium lanjut',
      'Tumor Wilms nefroblastoma bilateral',
      'Kista ginjal soliter kortikal',
      'Hidronefrosis bilateral kongenital',
      'Penyakit ginjal polikistik dominan',
    ],
    c: 4,
    e: 'Pembesaran ginjal bilateral akibat kista multipel, riwayat keluarga dominan, hipertensi, serta asosiasi dengan aneurisma Berry serebral khas ADPKD.',
  },
  // 23
  {
    topic: 'Hipertensi Renal',
    v: 'Perempuan 28 tahun datang dengan hipertensi berat (TD 190/110 mmHg) yang muncul mendadak tanpa riwayat keluarga. Pada auskultasi abdomen terdengar bruit sistolik-diastolik di regio paraumbilikal kanan. Angiografi menunjukkan gambaran "string of beads" pada arteri renalis kanan. Apa penyebabnya?',
    o: [
      'Displasia fibromuskular arteri renalis',
      'Feokromositoma kelenjar adrenal',
      'Glomerulonefritis akut pascainfeksi',
      'Aterosklerosis arteri renalis bilateral',
      'Sindrom nefrotik kelainan minimal',
    ],
    c: 0,
    e: 'Wanita muda dengan hipertensi renovaskular, bruit abdomen, dan gambaran angiografi "string of beads" khas Displasia Fibromuskular arteri renalis.',
  },
  // 24
  {
    topic: 'Hipertensi',
    v: 'Laki-laki 52 tahun penderita hipertensi baru (TD 158/94 mmHg) tanpa komorbid diabetes atau ginjal. Jika diobati dengan antagonis kanal kalsium (Amlodipin 10 mg), efek samping yang paling khas dan sering dikeluhkan pasien adalah?',
    o: [
      'Hiperkalemia berat refrakter',
      'Edema pretibial / pergelangan kaki',
      'Hipoglikemia berulang malam hari',
      'Bradikardia sinus berat simtomatik',
      'Batuk kering kronis persisten',
    ],
    c: 1,
    e: 'Amlodipin (CCB dihidropiridin) sering menyebabkan vasodilatasi arteriol prekapiler sehingga timbul edema perifer/pergelangan kaki; sedangkan ACEi khas menyebabkan batuk kering.',
  },
  // 25
  {
    topic: 'Hipertensi',
    v: 'Laki-laki 60 tahun datang dengan TD 220/130 mmHg disertai nyeri kepala hebat, pandangan kabur, mual muntah, dan edema papil (papiledema) pada funduskopi. Termasuk kategori apakah kondisi ini dan bagaimana target penurunan TD awalnya?',
    o: [
      'Hipertensi jas putih; ulangi pengukuran',
      'Hipertensi urgensi; turunkan normal dalam 1 jam',
      'Hipertensi emergensi; turunkan MAP 20–25%/jam IV',
      'Pseudohipertensi lansia; tidak perlu obat',
      'Hipertensi derajat II; observasi 1 minggu',
    ],
    c: 2,
    e: 'Kenaikan TD berat (≥ 180/120) dengan kerusakan organ target akut (ensefalopati/papiledema) adalah hipertensi emergensi; turunkan MAP maks 20–25% dalam jam pertama dengan obat IV (nikardipin/labetalol) untuk mencegah hipoperfusi serebral.',
  },
  // 26
  {
    topic: 'Toksikologi Renal',
    v: 'Laki-laki 40 tahun peminum alkohol oplosan datang dengan kebutaan mendadak, nyeri perut, asidosis metabolik anion gap tinggi, dan gagal ginjal akut dengan kristal kalsium oksalat berbentuk amplop di urin. Zat toksik apakah yang paling mungkin tertelan?',
    o: [
      'Keracunan parasetamol akut',
      'Keracunan gas sianida',
      'Metanol atau etilen glikol',
      'Intoksikasi etanol murni',
      'Intoksikasi organofosfat',
    ],
    c: 2,
    e: 'Etilen glikol (kristal oksalat) dan metanol (toksisitas retina/kebutaan) menyebabkan asidosis metabolik anion gap tinggi; antidotumnya adalah Fomepizole atau Etanol.',
  },
  // 27
  {
    topic: 'Penyakit Sistemik & Ginjal',
    v: 'Laki-laki 34 tahun dengan riwayat trauma remuk (crush injury) tertimpa reruntuhan bangunan selama 8 jam datang dengan urin berwarna cokelat tua seperti teh. Urinalisis: dipstik darah (+3) namun mikroskopis hanya 1–2 eritrosit/LPB. Kadar kreatin kinase (CK) 35.000 U/L. Apa penyebab AKI pada pasien ini?',
    o: [
      'GNAPS',
      'Sistitis bakterialis',
      'Hemolisis autoimun',
      'Batu ginjal',
      'Rabdomiolisis',
    ],
    c: 4,
    e: 'Crush injury dengan CK sangat tinggi, dipstik darah (+) tanpa eritrosit pada mikroskop menandakan mioglobinuria akibat rabdomiolisis; terapinya hidrasi agresif IV.',
  },
  // 28
  {
    topic: 'Gangguan Ginjal Akut',
    v: 'Laki-laki 67 tahun dengan riwayat penyakit ginjal kronis stadium 3 dijadwalkan menjalani kateterisasi jantung menggunakan zat kontras teriodinasi. Langkah pencegahan paling efektif terhadap Nefropati Akibat Kontras (CIN) adalah?',
    o: [
      'Hidrasi NaCl 0,9% IV sebelum-sesudah',
      'Kortikosteroid IV dosis tinggi',
      'Pembatasan cairan total 24 jam',
      'Furosemid dosis tinggi sebelum tindakan',
      'Pemberian manitol sebelum kontras',
    ],
    c: 0,
    e: 'Hidrasi kristaloid isotonik (NaCl 0,9%) pra- dan pasca-prosedur merupakan strategi pencegahan paling terbukti untuk Contrast-Induced Nephropathy.',
  },
  // 29
  {
    topic: 'Penyakit Ginjal Kronis',
    v: 'Laki-laki 55 tahun penderita PGK dengan keluhan nyeri dada tajam yang membaik saat duduk condong ke depan dan memberat saat berbaring. Auskultasi terdengar friction rub perikardial, ureum darah 230 mg/dL. Apa diagnosis dan indikasi terapinya?',
    o: [
      'Perikarditis uremikum; HD',
      'GERD berat; omeprazol IV',
      'STEMI akut; terapi trombolitik',
      'Diseksi aorta; labetalol IV',
      'Pleuritis TB; OAT kategori 1',
    ],
    c: 0,
    e: 'Perikarditis uremikum pada pasien uremia berat merupakan indikasi absolut untuk segera memulai hemodialisis.',
  },
  // 30
  {
    topic: 'Sindrom Nefrotik & Komplikasi',
    v: 'Anak perempuan 7 tahun penderita sindrom nefrotik relaps sering datang dengan nyeri pinggang kanan mendadak, hematuria makroskopis, dan pembesaran ginjal kanan. Kondisi tromboemboli khas akibat hilangnya antitrombin III melalui urin pada sindrom nefrotik adalah?',
    o: [
      'Diseksi arteri iliaka',
      'Trombosis arteri koroner',
      'Aneurisma aorta',
      'Emboli udara',
      'Trombosis vena renalis',
    ],
    c: 4,
    e: 'Kehilangan protein antikoagulan (terutama antitrombin III) melalui urin menyebabkan keadaan hiperkoagulabel dengan komplikasi khas trombosis vena renalis.',
  },
  // 31
  {
    topic: 'ISK & Kehamilan',
    v: 'Perempuan 27 tahun hamil 16 minggu menjalani skrining urinalisis rutin: tidak ada keluhan nyeri berkemih maupun demam, namun kultur urin menunjukkan pertumbuhan E. coli > 10⁵ CFU/mL. Bagaimana tata laksana yang tepat?',
    o: [
      'Antibiotik aman hamil cegah pielonefritis',
      'Berikan kotrimoksazol sepanjang kehamilan',
      'Berikan siprofloksasin oral 7 hari',
      'Tunggu observasi hingga persalinan',
      'Tidak perlu antibiotik karena asimtomatik',
    ],
    c: 0,
    e: 'Bakteriuria asimtomatik pada ibu hamil wajib diobati karena berisiko tinggi (20–40%) berkembang menjadi pielonefritis akut dan persalinan prematur. Hindari fluorokuinolon.',
  },
  // 32
  {
    topic: 'Uropati Obstruktif',
    v: 'Laki-laki 72 tahun mengalami retensi urin akut akibat BPH dengan volume residu kandung kemih 1.100 mL. Setelah dipasang kateter Foley, dalam 4 jam pertama keluar urin jernih sebanyak 1.800 mL dan TD turun menjadi 90/60 mmHg. Fenomena apa yang sedang terjadi?',
    o: [
      'Ruptur buli',
      'Diabetes insipidus sentral',
      'Diuresis pasca-obstruksi',
      'Sindrom nefrotik',
      'Syok septik',
    ],
    c: 2,
    e: 'Hilangnya obstruksi saluran kemih bilateral/bawah secara mendadak memicu diuresis osmotik masif (> 200 mL/jam) yang membutuhkan pemantauan elektrolit dan penggantian cairan bila hipotensi.',
  },
  // 33
  {
    topic: 'Gangguan Tubulus',
    v: 'Perempuan 32 tahun dengan sindrom Sjogren datang dengan kelemahan otot, hipokalemia berat (K 2,5 mEq/L), asidosis metabolik dengan anion gap normal, batu kalsium fosfat berulang, dan pH urin selalu > 5,5 meskipun sedang asidosis. Apa diagnosisnya?',
    o: [
      'RTA Tipe 1 (distal) hipokalemik',
      'Sindrom Bartter tubulopati ansa Henle',
      'Sindrom Liddle pseudoaldosteronisme',
      'RTA Tipe 2 (proksimal) bikarbonaturia',
      'RTA Tipe 4 (hiperkalemik) hipoaldosteron',
    ],
    c: 0,
    e: 'Ketidakmampuan tubulus distal mengekskresikan ion H+ menghasilkan asidosis metabolik non-anion gap, pH urin tetap basa (>5,5), hipokalemia, dan nefrokalsinosis/batu kalsium fosfat (RTA Tipe 1).',
  },
  // 34
  {
    topic: 'Gangguan Ginjal',
    v: 'Seorang pasien lansia datang dengan keluhan nyeri punggung kronis, anemia normositik, hiperkalsemia, dan peningkatan kreatinin serum 3,2 mg/dL. Elektroforesis protein serum menunjukkan lonjakan tajam monoklonal (M-spike) dan protein Bence Jones positif di urin. Apa diagnosisnya?',
    o: [
      'Mieloma Multipel',
      'Sindrom Goodpasture',
      'Amiloidosis primer saja',
      'Karsinoma sel ginjal',
      'GNAPS',
    ],
    c: 0,
    e: 'Kriteria CRAB (hyperCalcemia, Renal insufficiency, Anemia, Bone lytic lesions) dengan M-spike dan protein Bence Jones (rantai ringan bebas) khas untuk Mieloma Multipel.',
  },
  // 35
  {
    topic: 'Onkologi Ginjal',
    v: 'Laki-laki 60 tahun perokok berat datang dengan hematuria tanpa nyeri (painless hematuria), nyeri tumpul pinggang kanan, massa teraba di flank kanan, dan hasil lab menunjukkan polisitemia (Hb 19 g/dL) akibat sekresi EPO ektopik. Apakah diagnosis paling mungkin?',
    o: [
      'Onkositoma',
      'Karsinoma Sel Ginjal',
      'Batu ginjal',
      'Karsinoma urotelial buli',
      'Angiomiolipoma',
    ],
    c: 1,
    e: 'Trias klasik hematuria, nyeri flank, dan massa abdomen disertai sindrom paraneoplastik polisitemia (sekresi EPO) khas untuk Renal Cell Carcinoma.',
  },
  // 36
  {
    topic: 'Onkologi Urologi',
    v: 'Laki-laki 64 tahun bekerja di pabrik cat/tekstil dan perokok 30 tahun mengeluh kencing berdarah merah segar tanpa nyeri (painless gross hematuria) berulang sejak 2 bulan lalu. Pemeriksaan diagnostik baku emas untuk menegakkan diagnosis adalah?',
    o: [
      'Sistoskopi dan biopsi dinding buli',
      'Foto BNO-IVP tanpa sistoskopi',
      'USG ginjal dan saluran kemih saja',
      'Urinalisis rutin ulang 1 bulan',
      'Pemeriksaan kadar PSA serum',
    ],
    c: 0,
    e: 'Painless gross hematuria pada perokok/pekerja pewarna anilin sangat mencurigai karsinoma kandung kemih; diagnosis pasti ditegakkan melalui sistoskopi dan biopsi.',
  },
  // 37
  {
    topic: 'Nefropati Diabetik',
    v: 'Laki-laki 50 tahun penderita DMT2 selama 8 tahun menjalani pemeriksaan skrining komplikasi ginjal. Ureum/kreatinin masih normal (eGFR 95), namun rasio albumin-kreatinin urin (UACR) dua kali pemeriksaan adalah 85 mg/g dan 110 mg/g. Istilah dan terapi terbaik adalah?',
    o: [
      'Makroalbuminuria; mulai hemodialisis',
      'Temuan normal pada usia 50 tahun',
      'Sistitis bakterial; antibiotik oral',
      'Normoalbuminuria; tidak perlu terapi',
      'Mikroalbuminuria; ACEi/ARB + SGLT2i',
    ],
    c: 4,
    e: 'UACR 30–300 mg/g disebut mikroalbuminuria (kategori A2 KDIGO) yang merupakan tanda awal nefropati diabetik dan indikasi pemberian ACEi/ARB serta penghambat SGLT2.',
  },
  // 38
  {
    topic: 'Gangguan Elektrolit',
    v: 'Perempuan 45 tahun dengan muntah berat dan kecanduan alkohol datang dengan kelemahan, aritmia torsades de pointes pada EKG, dan hipokalemia serta hipokalsemia yang tetap sulit membaik meski sudah dikoreksi. Elektrolit apakah yang sering terlewat diperiksa dan harus dikoreksi dahulu?',
    o: [
      'Defisiensi zink berat',
      'Bikarbonat serum rendah',
      'Hipomagnesemia',
      'Hipokloremia',
      'Hipofosfatemia',
    ],
    c: 2,
    e: 'Hipomagnesemia menyebabkan pembuangan kalium di ginjal terus berlangsung dan menghambat sekresi/kerja PTH; hipokalemia dan hipokalsemia refrakter tidak akan membaik sebelum magnesium dikoreksi.',
  },
  // 39
  {
    topic: 'Nefrologi Anak',
    v: 'Anak perempuan 4 tahun dibawa karena hematuria, anemia hemolitik (skistosit pada apusan darah tepi), dan trombositopenia (trombosit 35.000/µL) serta penurunan kesadaran dan oliguria 5 hari setelah mengalami diare berdarah akibat E. coli O157:H7. Apa diagnosisnya?',
    o: [
      'Henoch-Schonlein Purpura',
      'Sindrom Nefrotik',
      'GNAPS',
      'Purpura Trombositopenik Imun (ITP)',
      'Sindrom Hemolitik Uremik (HUS)',
    ],
    c: 4,
    e: 'Trias anemia hemolitik mikroangiopati (skistosit), trombositopenia, dan AKI pascadiare berdarah (EHEC O157:H7 penghasil toksin Shiga) adalah Sindrom Hemolitik Uremik (HUS).',
  },
  // 40
  {
    topic: 'Nefrologi Anak',
    v: 'Anak laki-laki 7 tahun datang dengan bercak kemerahan menonjol (palpable purpura) di kedua tungkai dan bokong, nyeri sendi lutut, nyeri perut kolik, dan hematuria mikroskopis 1 minggu setelah batuk pilek. Trombosit normal (280.000/µL). Apa diagnosisnya?',
    o: [
      'Krioglobulinemia campuran',
      'Granulomatosis dengan poliangiitis',
      'Purpura Henoch-Schonlein',
      'Penyakit Fabry herediter',
      'Nefropati membranosa idiopatik',
    ],
    c: 2,
    e: 'Tetrada palpable purpura (terutama bokong/ekstremitas bawah) dengan trombosit normal, artralgia, nyeri abdomen, dan nefritis adalah Purpura Henoch-Schonlein (HSP).',
  },
  // 41
  {
    topic: 'Infeksi Ginjal',
    v: 'Laki-laki 48 tahun penderita DM dengan riwayat ISK berulang datang dengan demam tinggi, nyeri pinggang hebat, dan kesadaran menurun. Foto polos dan CT abdomen menunjukkan adanya udara di dalam parenkim ginjal kanan. Apa diagnosis gawat darurat ini?',
    o: [
      'Abses perinefrik sederhana',
      'Pielonefritis emfisematosa',
      'Kista ginjal terinfeksi',
      'Nefrolitiasis',
      'Hidronefrosis derajat II',
    ],
    c: 1,
    e: 'Infeksi nekrotikan ginjal penghasil gas (E. coli/Klebsiella) pada penderita DM tidak terkontrol disebut pielonefritis emfisematosa yang memerlukan antibiotik IV, drainase/nefrektomi.',
  },
  // 42
  {
    topic: 'Penyakit Ginjal Kronis',
    v: 'Pasien PGK stadium 5 dengan jadwal hemodialisis rutin disarankan menjalani pembuatan akses vaskular jangka panjang yang paling awet dan paling rendah risiko infeksinya. Akses vaskular pilihan pertama tersebut adalah?',
    o: [
      'Kateter vena subklavia',
      'Fistula arteriovenosa',
      'Kateter vena jugularis non-tunneled',
      'Kanul vena perifer',
      'Kateter vena femoralis',
    ],
    c: 1,
    e: 'AV fistula (seperti radiosefalika Cimino) memiliki patensi jangka panjang terbaik serta angka trombosis dan infeksi terendah untuk akses hemodialisis kronis.',
  },
  // 43
  {
    topic: 'Sindrom Nefrotik',
    v: 'Seorang anak penderita sindrom nefrotik yang mendapat terapi prednison mengalami remisi sempurna (protein urin negatif 3 hari berturut-turut), namun 2 bulan kemudian setelah obat dihentikan kembali mengalami proteinuria +3 dan edema. Apa klasifikasi kondisinya saat ini?',
    o: [
      'Relaps (kambuh)',
      'Remisi permanen',
      'Gagal ginjal akut',
      'Sindrom nefritik',
      'Resisten steroid',
    ],
    c: 0,
    e: 'Kembalinya proteinuria ≥ +2/+3 selama 3 hari berturut-turut setelah sebelumnya mencapai remisi disebut relaps pada sindrom nefrotik.',
  },
  // 44
  {
    topic: 'Gangguan Asam Basa',
    v: 'Laki-laki 35 tahun penderita KAD memiliki hasil elektrolit dan AGD: Na 136 mEq/L, Cl 98 mEq/L, HCO3- 12 mEq/L. Berapakah nilai Anion Gap pasien ini dan interpretasinya?',
    o: [
      '10 mEq/L (anion gap normal)',
      '16 mEq/L (batas atas normal)',
      '38 mEq/L (meningkat ekstrem)',
      '26 mEq/L (meningkat)',
      '8 mEq/L (anion gap rendah)',
    ],
    c: 3,
    e: 'Anion Gap = Na - (Cl + HCO3-) = 136 - (98 + 12) = 26 mEq/L (normal 8–12). Kenaikan anion gap terjadi akibat akumulasi badan keton (MUDPILES).',
  },
  // 45
  {
    topic: 'Batu Ginjal',
    v: 'Laki-laki 44 tahun dengan riwayat reseksi ileum luas (penyakit Crohn) sering mengalami batu saluran kemih kalsium oksalat berulang. Mekanisme utama penyebab tingginya oksalat urin pada kondisi malabsorpsi lemak tersebut adalah?',
    o: [
      'Asidosis laktat berat persisten',
      'Dehidrasi kronis akibat kurang minum',
      'Malabsorpsi lemak naikkan oksalat',
      'Infeksi saluran kemih Proteus berulang',
      'Kelebihan suplementasi vitamin C IV',
    ],
    c: 2,
    e: 'Pada malabsorpsi lemak/reseksi ileum, kalsium terikat oleh asam lemak (saponifikasi), meninggalkan oksalat bebas yang mudah diserap kolon dan diekskresikan ke ginjal.',
  },
  // 46
  {
    topic: 'Hipertensi',
    v: 'Perempuan 32 tahun penderita hipertensi berencana hamil dan saat ini mengonsumsi Lisinopril 10 mg. Obat antihipertensi manakah yang paling aman untuk menggantikan Lisinopril sebelum/selama kehamilan?',
    o: [
      'Aliskiren renin inhibitor',
      'Metildopa / Nifedipin LA',
      'Valsartan (ARB)',
      'Ramipril dosis rendah',
      'Spironolakton oral',
    ],
    c: 1,
    e: 'ACE inhibitor dan ARB bersifat teratogenik (toksik ginjal janin) dan dikontraindikasikan mutlak saat hamil. Pilihan aman kehamilan adalah Metildopa, Nifedipin, atau Labetalol.',
  },
  // 47
  {
    topic: 'Glomerulopati',
    v: 'Laki-laki 47 tahun datang dengan edema anasarka, proteinuria masif 6 g/hari, hiperkolesterolemia, dan riwayat infeksi Hepatitis B kronis. Hasil biopsi ginjal menunjukkan penebalan dinding kapiler glomerulus dengan gambaran "spike and dome" pada pewarnaan perak. Apa diagnosisnya?',
    o: [
      'GNAPS',
      'Glomerulosklerosis Fokal Segmental (FSGS)',
      'Nefropati IgA',
      'Nefropati Membranosa',
      'Penyakit Perubahan Minimal',
    ],
    c: 3,
    e: 'Nefropati membranosa adalah penyebab tersering sindrom nefrotik pada dewasa (terkait Hepatitis B/C, lupus, tumor padat, anti-PLA2R) dengan gambaran spike and dome.',
  },
  // 48
  {
    topic: 'Nefrologi Anak',
    v: 'Anak laki-laki 3 tahun dibawa karena ibunya meraba benjolan keras besar di perut kiri saat memandikan anak, tidak melewati garis tengah tubuh, disertai hipertensi ringan dan hematuria mikroskopis. Apa diagnosis tumor ginjal tersering pada usia ini?',
    o: [
      'Rabdomiosarkoma retroperitoneal',
      'Karsinoma sel ginjal pediatrik',
      'Neuroblastoma adrenal abdomen',
      'Limfoma Burkitt intraabdomen',
      'Tumor Wilms (Nefroblastoma)',
    ],
    c: 4,
    e: 'Massa flank unilateral licin yang tidak melewati garis tengah abdomen pada anak usia 2–5 tahun khas Tumor Wilms (berbeda dengan neuroblastoma yang sering melewati garis tengah).',
  },
  // 49
  {
    topic: 'Urologi & Ginjal',
    v: 'Laki-laki 33 tahun datang dengan nyeri pinggang mendadak hebat, berkeringat, mual, dan ditemukan miksi kemerahan. Mengapa pemberian NSAID (seperti Ketorolac atau Diklofenak) menjadi analgetik lini pertama pilihan pada kolik renal akut dibanding opioid saja?',
    o: [
      'NSAID membunuh bakteri saluran kemih akut',
      'Opioid sama sekali tidak punya efek analgetik',
      'NSAID meningkatkan laju filtrasi glomerulus',
      'NSAID hambat prostaglandin dan spasme ureter',
      'NSAID melarutkan batu kalsium secara langsung',
    ],
    c: 3,
    e: 'Prostaglandin meningkatkan aliran darah ginjal dan tekanan pelvis renalis serta memicu spasme ureter; NSAID menghambat prostaglandin sehingga efektif meredakan nyeri kolik renal.',
  },
  // 50
  {
    topic: 'Gangguan Elektrolit',
    v: 'Seorang pasien pasca reseksi transuretral prostat (TURP) menggunakan cairan irigasi hipotonik mengalami gelisah, bingung, mual, gangguan penglihatan sementara, dan natrium serum turun mendadak menjadi 118 mEq/L. Sindrom apakah yang terjadi?',
    o: [
      'Emboli lemak',
      'Krisis tiroid',
      'Sindrom nefrotik',
      'Sindrom TURP',
      'Syok anafilaktik',
    ],
    c: 3,
    e: 'Penyerapan sistemik cairan irigasi non-elektrolit selama TURP menyebabkan hipervolemia dan hiponatremia dilusional akut yang disebut Sindrom TURP.',
  },
];

export const NEFROLOGI_QUESTIONS: Question[] = NEFROLOGI_CASES.map((item, idx) => ({
  id: `nefrologi-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
