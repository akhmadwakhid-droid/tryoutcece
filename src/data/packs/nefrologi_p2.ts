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
    topic: 'Sistitis Akut Non-Komplikata',
    v: 'Perempuan 25 tahun baru menikah mengeluh nyeri perih saat buang air kecil (disuria), sering BAK sedikit-sedikit (polakisuria/frekuensi), dan rasa tidak nyaman di perut bawah sejak 2 hari tanpa demam, tanpa menggigil, dan tanpa nyeri pinggang. Suhu 36,8°C, nyeri ketok sudut kostovertebra (CVA) negatif. Urinalisis: leukosit esterase (+), nitrit (+), leukosit 20–30/LPB. Diagnosis dan terapi lini pertama adalah?',
    o: [
      'Sistitis; fosfomisin/nitrofurantoin',
      'Glomerulonefritis akut; prednison oral',
      'Batu buli obstruksi; litotripsi cito',
      'Pielonefritis akut; seftriakson IV 14 hari',
      'Uretritis gonore saja; azitromisin tunggal',
    ],
    c: 0,
    e: 'Gejala iritatif saluran kemih bawah (disuria, frekuensi, urgensi) tanpa demam atau nyeri ketok CVA merupakan sistitis akut tanpa komplikasi; lini pertamanya Fosfomisin dosis tunggal atau Nitrofurantoin 5 hari.',
  },
  // 2
  {
    topic: 'Etiologi Tersering ISK',
    v: 'Seorang perempuan muda didiagnosis sistitis akut non-komplikata di puskesmas. Mikroorganisme patogen yang menjadi penyebab tersering (sekitar 75–85%) infeksi saluran kemih di komunitas adalah?',
    o: [
      'Pseudomonas aeruginosa',
      'Streptococcus pyogenes',
      'Escherichia coli',
      'Staphylococcus epidermidis',
      'Candida albicans',
    ],
    c: 2,
    e: 'Escherichia coli (UPEC) merupakan etiologi tersering ISK baik sistitis maupun pielonefritis (~80% kasus komunitas), diikuti Klebsiella, Proteus, dan Staphylococcus saprophyticus.',
  },
  // 3
  {
    topic: 'ISK oleh Staphylococcus saprophyticus',
    v: 'Perempuan 21 tahun mahasiswi aktif secara seksual datang dengan gejala disuria akut dan urgensi setelah berhubungan intim. Kultur urin menumbuhkan bakteri kokus Gram-positif katalase-positif koagulase-negatif yang resisten terhadap novobiosin ("honeymoon cystitis"). Bakteri penyebab kedua tersering ISK pada wanita muda ini adalah?',
    o: [
      'S. saprophyticus',
      'Staphylococcus aureus',
      'Neisseria gonorrhoeae',
      'Proteus mirabilis',
      'Enterococcus faecalis',
    ],
    c: 0,
    e: 'Staphylococcus saprophyticus (koagulase-negatif, resisten novobiosin) adalah penyebab tersering kedua ISK pada perempuan muda aktif secara seksual setelah E. coli.',
  },
  // 4
  {
    topic: 'Pielonefritis Akut',
    v: 'Perempuan 32 tahun datang dengan demam tinggi 39,2°C disertai menggigil, mual muntah, dan nyeri pinggang kanan sejak 2 hari lalu, didahului nyeri saat BAK. Pemeriksaan fisik didapatkan nyeri ketok sudut kostovertebra (CVA) kanan positif kuat. Urinalisis menunjukkan piuria, nitrit positif, dan silinder leukosit (leukocyte casts). Diagnosis paling tepat adalah?',
    o: [
      'Pielonefritis akut',
      'Sindrom nefrotik',
      'Batu ginjal tanpa infeksi',
      'Apendisitis retrosekal saja',
      'Sistitis kronis',
    ],
    c: 0,
    e: 'Demam tinggi, menggigil, nyeri ketok CVA (+), dan temuan silinder leukosit (white blood cell casts) pada sedimen urin menunjukkan inflamasi parenkim tubulus ginjal akibat pielonefritis akut.',
  },
  // 5
  {
    topic: 'Tata Laksana Pielonefritis Rawat Jalan vs Rawat Inap',
    v: 'Perempuan 29 tahun dengan pielonefritis akut tampak sakit berat, tidak mampu minum karena muntah berulang, suhu 39,5°C, TD 95/60 mmHg, nadi 116 ×/menit, dan leukosit 19.000/µL. Langkah manajemen yang tepat adalah?',
    o: [
      'Berikan kortikosteroid dosis tinggi IV',
      'Pasang kateter Foley tanpa antibiotik',
      'Rawat inap, hidrasi, kultur, AB IV',
      'Pulangkan dengan fosfomisin dosis tunggal',
      'Berikan nitrofurantoin oral rawat jalan',
    ],
    c: 2,
    e: 'Pielonefritis akut dengan muntah persisten, sepsis, atau instabilitas hemodinamik wajib dirawat inap dan diberi antibiotik IV (sefalosporin gen 3 atau kuinolon IV); nitrofurantoin dikontraindikasikan untuk pielonefritis karena tidak mencapai konsentrasi jaringan ginjal/darah.',
  },
  // 6
  {
    topic: 'Bakteriuria Asimtomatik pada Ibu Hamil',
    v: 'Ibu hamil 26 tahun G1P0A0 usia kehamilan 14 minggu datang untuk pemeriksaan ANC rutin tanpa keluhan disuria, frekuensi, ataupun demam. Hasil kultur urin porsi tengah (midstream) menumbuhkan Escherichia coli > 10⁵ CFU/mL. Sikap tata laksana yang benar adalah?',
    o: [
      'Tunggu observasi sampai muncul demam',
      'Berikan tetrasiklin oral selama 5 hari',
      'Tidak perlu diobati karena tidak bergejala',
      'Berikan siprofloksasin oral selama 7 hari',
      'Antibiotik aman hamil cegah pielonefritis',
    ],
    c: 4,
    e: 'Bakteriuria asimtomatik pada umumnya tidak perlu diterapi, KECUALI pada dua kondisi utama: ibu hamil (risiko pielonefritis 20–30% dan kelahiran preterm/BBLR) dan sebelum prosedur urologi invasif berisiko perdarahan mukosa.',
  },
  // 7
  {
    topic: 'Bakteriuria Asimtomatik pada Non-Hamil / Lansia',
    v: 'Perempuan 76 tahun penghuni panti jompo datang untuk kontrol rutin hipertensi tanpa demam, tanpa disuria, dan tanpa perubahan status mental akut. Dari pemeriksaan urin didapatkan leukosit 15/LPB dan kultur urin E. coli > 10⁵ CFU/mL. Kebijakan antibiotik yang tepat adalah?',
    o: [
      'Ganti semua obat antihipertensi',
      'Berikan kotrimoksazol seumur hidup',
      'Berikan seftriakson IV 7 hari',
      'Berikan siprofloksasin 14 hari',
      'Tidak memberikan antibiotik',
    ],
    c: 4,
    e: 'Skrining dan terapi bakteriuria asimtomatik pada lansia sehat, penyandang diabetes, maupun pengguna kateter kronis asimtomatik TIDAK direkomendasikan karena tidak mencegah ISK simtomatik dan justru meningkatkan resistensi antibiotik serta kolitis C. difficile.',
  },
  // 8
  {
    topic: 'ISK Terkomplikasi (Complicated UTI)',
    v: 'Laki-laki 66 tahun penderita BPH (pembesaran prostat jinak) dan DM tipe 2 tidak terkontrol datang dengan disuria, demam, dan retensi urin parsial. Mengapa episode ISK pada pasien laki-laki dengan obstruksi saluran kemih ini diklasifikasikan sebagai ISK terkomplikasi?',
    o: [
      'Adanya kelainan saluran kemih, pria, atau DM',
      'Karena pasien diobati dengan obat oral',
      'Karena tidak ditemukan proteinuria bermakna',
      'Karena usia pasien sudah di atas 50 tahun',
      'Karena bakteri penyebabnya adalah E. coli',
    ],
    c: 0,
    e: 'ISK terkomplikasi terjadi pada individu dengan kelainan anatomis/fungsional saluran kemih (BPH, batu, kateter, refluks vesikoureter), kehamilan, pria, imunokompromais/DM tidak terkontrol, atau patogen resisten obat, sehingga membutuhkan evaluasi sumber dan durasi terapi lebih lama (7–14 hari).',
  },
  // 9
  {
    topic: 'Prostatitis Bakterial Akut',
    v: 'Laki-laki 42 tahun datang dengan demam tinggi menggigil, nyeri hebat di daerah perineum dan suprapubik, disuria, serta sulit BAK sejak 2 hari. Pada pemeriksaan colok dubur (DRE), prostat teraba membesar, hangat, lunak, dan SANGAT NYERI saat disentuh. Tindakan pemeriksaan dan terapi yang tepat adalah?',
    o: [
      'Berikan alfa-bloker saja tanpa antibiotik',
      'Lakukan reseksi prostat TURP darurat segera',
      'Lakukan pemijatan prostat keras keluarkan pus',
      'Hindari pijat prostat; fluorokuinolon 2–4 mgg',
      'Berikan kortikosteroid dosis tinggi IV',
    ],
    c: 3,
    e: 'Prostatitis bakterial akut ditandai demam, nyeri perineal, gejala ISK, dan prostat hangat sangat nyeri pada DRE. Pemijatan prostat dikontraindikasikan karena dapat memicu bakteremia masif; terapi menggunakan antibiotik IV bila berat lalu oral penetrasi prostat (kuinolon/TMP-SMX) 2–4 minggu.',
  },
  // 10
  {
    topic: 'Urosepsis',
    v: 'Perempuan 70 tahun pengguna kateter urin menetap jangka panjang dibawa dengan demam 39,5°C, menggigil, kesadaran menurun (somnolen), TD 80/50 mmHg, nadi 126 ×/menit, napas 28 ×/menit, akral dingin, dan urin di kantong kateter keruh berbau busuk. Langkah manajemen awal paling krusial dalam 1 jam pertama selain kultur darah/urin dan penggantian kateter adalah?',
    o: [
      'Kristaloid IV 30 mL/kg, vasopresor, antibiotik IV',
      'Berikan furosemid IV bolus segera di IGD',
      'Menunggu hasil kultur 3 hari sebelum antibiotik',
      'Lepas kateter tanpa memberi cairan/antibiotik',
      'Anjurkan minum air putih saja tanpa infus',
    ],
    c: 0,
    e: 'Syok sepsis bersumber saluran kemih (urosepsis) membutuhkan bundel sepsis 1 jam: kultur sebelum antibiotik, antibiotik spektrum luas IV segera (mempertimbangkan patogen terkait kateter seperti Pseudomonas/Enterobacterales resisten), resusitasi cairan kristaloid, kontrol sumber (ganti kateter/atasi obstruksi), dan norepinefrin bila MAP < 65 mmHg.',
  },
  // 11
  {
    topic: 'ISK oleh Proteus mirabilis & Batu Struvit',
    v: 'Seorang pasien dengan ISK berulang memiliki pH urin yang selalu tinggi/basa (pH 8,2) dan hasil foto polos abdomen menunjukkan batu cetak besar mengisi seluruh kaliks ginjal (batu staghorn). Bakteri penghasil enzim urease yang memecah urea menjadi amonia sehingga memicu batu magnesium amonium fosfat (struvit) adalah?',
    o: [
      'Proteus mirabilis',
      'Escherichia coli',
      'Streptococcus agalactiae',
      'Enterococcus faecalis',
      'Lactobacillus',
    ],
    c: 0,
    e: 'Proteus mirabilis (serta Klebsiella, Ureaplasma, dan Staphylococcus tertentu) memproduksi enzim urease yang mengalkalinisasi urin dan membentuk presipitat batu struvit (triple phosphate / staghorn calculus).',
  },
  // 12
  {
    topic: 'ISK Terkait Kateter (CAUTI)',
    v: 'Pasien laki-laki 65 tahun dirawat pasca stroke dengan kateter Foley terpasang selama 10 hari mengalami demam 38,5°C tanpa sumber infeksi lain, nyeri suprapubik, dan urin keruh dengan kultur > 10³ CFU/mL. Selain memulai antibiotik sesuai kultur/empiris, langkah kontrol sumber yang paling penting terhadap kateter lamanya adalah?',
    o: [
      'Tambahkan 2 kateter baru secara bersamaan',
      'Klem selang kateter selama 24 jam penuh',
      'Lepas atau ganti kateter baru sebelum kultur',
      'Irigasi kandung kemih dengan cairan alkohol',
      'Biarkan kateter lama terpasang hingga 3 bulan',
    ],
    c: 2,
    e: 'Biofilm bakteri cepat terbentuk pada permukaan kateter (> 7–14 hari); melepaskan kateter yang tidak diperlukan atau mengganti kateter lama secara aseptik meningkatkan keberhasilan eradikasi infeksi pada CAUTI.',
  },
  // 13
  {
    topic: 'Abses Ginjal / Perinefrik',
    v: 'Perempuan 45 tahun penderita DM tipe 2 yang awalnya didiagnosis pielonefritis akut tetap mengalami demam tinggi naik-turun, nyeri pinggang kanan menetap, dan massa pinggang yang nyeri setelah 5 hari mendapat antibiotik IV adekuat. CT scan abdomen dengan kontras menunjukkan koleksi cairan berbatas dinding tebal menyangat kontras di rongga perinefrik kanan berukuran 6 cm. Tata laksana utama kondisi ini adalah?',
    o: [
      'Berikan diuretik furosemid dosis tinggi',
      'Observasi konservatif selama 1 bulan',
      'Antibiotik IV + drainase perkutan',
      'Lanjutkan antibiotik oral saja di rumah',
      'Hentikan seluruh antibiotik secepatnya',
    ],
    c: 2,
    e: 'Pielonefritis yang gagal membaik setelah > 72 jam terapi antibiotik adekuat harus dicurigai komplikasi obstruksi (pionefrosis) atau abses renal/perinefrik; abses ukuran ≥ 3–5 cm memerlukan drainase perkutan di samping antibiotik IV.',
  },
  // 14
  {
    topic: 'Pielonefritis Emfisematosa',
    v: 'Perempuan 58 tahun dengan DM tipe 2 tidak terkontrol (GDS 480 mg/dL) datang dengan demam tinggi, nyeri pinggang kiri hebat, syok sepsis, dan krepitasi ringan di regio flank. CT abdomen tanpa kontras menunjukkan gambaran gas di dalam parenkim ginjal kiri. Diagnosis kegawatan nefro-urologi berangka mortalitas tinggi ini adalah?',
    o: [
      'Sistitis bakterial ringan',
      'Batu ginjal radiolusen masif',
      'Sindrom nefrotik kelainan minimal',
      'Kista ginjal simpel kortikal',
      'Pielonefritis emfisematosa',
    ],
    c: 4,
    e: 'Pielonefritis emfisematosa adalah infeksi nekrotikans pembentuk gas (tersering E. coli/Klebsiella) pada pasien DM tidak terkontrol/obstruksi; membutuhkan resusitasi, kontrol gula darah ketat, antibiotik spektrum luas IV, serta drainase perkutan atau nefrektomi darurat bila perlu.',
  },
  // 15
  {
    topic: 'Refluks Vesikoureter (VUR) pada Anak',
    v: 'Anak perempuan 3 tahun mengalami riwayat pielonefritis demam berulang 3 kali dalam 1 tahun terakhir. Pemeriksaan USG ginjal menunjukkan sedikit hidronefrosis dan penipisan korteks. Untuk mengevaluasi ada-tidaknya aliran balik urin dari kandung kemih ke ureter dan ginjal (vesicoureteral reflux), pemeriksaan baku emas yang dilakukan setelah infeksi akut sembuh adalah?',
    o: [
      'Pemeriksaan VCUG',
      'Foto polos abdomen',
      'Biopsi ginjal perkutan',
      'Sistoskopi fleksibel saja',
      'Kultur darah ulang serial',
    ],
    c: 0,
    e: 'Voiding Cystourethrography (VCUG) adalah pemeriksaan standar emas untuk mendeteksi dan menentukan derajat (I–V) refluks vesikoureter (VUR) maupun katup uretra posterior pada anak dengan ISK demam berulang.',
  },
  // 16
  {
    topic: 'Interpretasi Pemeriksaan Nitrit & Leukosit Esterase',
    v: 'Pada pemeriksaan dipstick urin seorang pasien suspek ISK didapatkan Leukosit Esterase (+) namun Nitrit (-). Manakah pernyataan yang paling tepat menjelaskan mengapa hasil Nitrit bisa negatif palsu meski pasien benar-benar mengalami ISK?',
    o: [
      'Pasien mengalami komplikasi diabetes insipidus',
      'Terlalu banyak sel darah merah dalam sedimen',
      'Pasien terlalu banyak mengonsumsi produk susu',
      'Bakteri non-pereduksi nitrat atau urin < 4 jam',
      'Nitrit tidak pernah positif pada infeksi E. coli',
    ],
    c: 3,
    e: 'Uji nitrit sensitif terhadap Enterobacteriaceae (E. coli, Klebsiella, Proteus) jika urin mengendap ≥ 4 jam di buli, tetapi negatif pada bakteri Gram-positif (Enterococcus, S. saprophyticus) atau jika pasien sering berkemih cepat.',
  },
  // 17
  {
    topic: 'Interpretasi Jumlah Koloni Kultur Urin',
    v: 'Cara pengambilan sampel urin sangat menentukan ambang batas bermakna (CFU/mL) pada kultur urin. Pada sampel urin yang diambil secara langsung melalui pungsi suprapubik (suprapubic aspiration) pada bayi atau pasien tertentu, berapakah pertumbuhan bakteri yang sudah dianggap bermakna infeksi?',
    o: [
      'Hanya bermakna bila ada jamur',
      'Pertumbuhan bakteri berapa pun',
      'Harus > 10⁹ CFU/mL urin',
      'Selalu dianggap kontaminasi kulit',
      'Harus > 10⁶ CFU/mL urin',
    ],
    c: 1,
    e: 'Aspirasi suprapubik adalah metode steril tanpa melewati uretra, sehingga pertumbuhan kuman patogen dalam jumlah berapa pun (atau ≥ 10²–10³ CFU/mL) dianggap diagnostik ISK sejati; berbeda dengan urin porsi tengah (≥ 10⁵ CFU/mL pada asimtomatik atau ≥ 10³ pada sistitis wanita bergejala).',
  },
  // 18
  {
    topic: 'Tuberkulosis Saluran Kemih (Sterile Pyuria)',
    v: 'Laki-laki 34 tahun mengeluh disuria kronis, frekuensi BAK, nyeri tumpul pinggang ringan, dan riwayat TB paru 5 tahun lalu yang putus obat. Urinalisis berulang menunjukkan piuria bermakna (leukosit > 50/LPB) dan hematuria mikroskopis dengan pH urin asam, namun kultur bakteri aerob standar selalu NEGATIF ("sterile pyuria"). Diagnosis yang wajib dicurigai dan pemeriksaan penunjangnya adalah?',
    o: [
      'Sistitis akut akibat E. coli biasa',
      'Batu asam urat murni di ureter',
      'Pielonefritis akut bakterial biasa',
      'Sindrom nefrotik kelainan minimal',
      'TB urogenital; BTA/TCM urin',
    ],
    c: 4,
    e: 'Piuria steril (leukosituria tanpa pertumbuhan bakteri pada kultur standar) disertai hematuria mikroskopis dan riwayat TB merupakan petunjuk klasik TB saluran kemih; penegakannya dengan BTA/TCM/kultur M. tuberculosis dari urin pagi.',
  },
  // 19
  {
    topic: 'Uretritis Gonore vs Non-Gonore sebagai Banding ISK',
    v: 'Laki-laki 24 tahun datang dengan nyeri saat BAK dan keluar cairan mukopurulen kental kekuningan dari ujung uretra sejak 3 hari setelah berhubungan seksual tanpa kondom dengan pasangan baru. Tidak ada demam atau nyeri pinggang. Pemeriksaan pewarnaan Gram sekret uretra menunjukkan diplokokus Gram-negatif intraseluler di dalam leukosit PMN. Regimen terapi lini pertama yang mencakup koinfeksi Chlamydia adalah?',
    o: [
      'Nitrofurantoin oral selama 5 hari',
      'Metronidazol oral 2 g tunggal',
      'Seftriakson IM + doksisiklin 7 hari',
      'Fosfomisin 3 g dosis tunggal',
      'Siprofloksasin oral dosis tunggal',
    ],
    c: 2,
    e: 'Diplokokus Gram-negatif intraseluler PMN adalah Neisseria gonorrhoeae; terapi standarnya Seftriakson IM dosis tunggal dikombinasikan terapi klamidia (Doksisiklin 7 hari atau Azitromisin 1 g tunggal).',
  },
  // 20
  {
    topic: 'ISK Berulang & Profilaksis Non-Antibiotik',
    v: 'Perempuan 58 tahun pascamenopause mengalami 4 kali episode sistitis akut dalam 1 tahun terakhir yang selalu terbukti kultur E. coli dan sembuh setelah terapi. Faktor predisposisi lokal pascamenopause adalah hilangnya laktobasilus vagina akibat defisiensi estrogen. Intervensi lokal non-antibiotik berbasis bukti untuk menurunkan kekambuhan pada wanita pascamenopause adalah?',
    o: [
      'Kortikosteroid oles pada mukosa vagina',
      'Konsumsi antibiotik IV rutin setiap bulan',
      'Pemasangan kateterisasi urin permanen',
      'Estrogen topikal pulihkan flora Lactobacillus',
      'Sabun antiseptik keras untuk bilas vagina',
    ],
    c: 3,
    e: 'Pada perempuan pascamenopause dengan ISK berulang, estrogen topikal vagina memulihkan kolonisasi Lactobacillus dan menurunkan pH vagina sehingga menekan kolonisasi uropatogen enterik secara signifikan tanpa efek samping sistemik besar.',
  },
  // 21
  {
    topic: 'Epididimitis Akut sebagai Komplikasi / Banding',
    v: 'Laki-laki 28 tahun datang dengan nyeri skrotum kanan progresif sejak 3 hari disertai demam ringan dan disuria. Pemeriksaan fisik didapatkan skrotum kanan bengkak, hangat, nyeri pada epididimis posterior, dan nyeri BERKURANG saat skrotum diangkat ke atas (tanda Prehn positif), dengan refleks kremaster tetap ada. Bakteri penyebab tersering pada pria usia < 35 tahun aktif seksual adalah?',
    o: [
      'Candida albicans',
      'Mycobacterium leprae',
      'Chlamydia / Gonorrhoeae',
      'Streptococcus mutans',
      'Treponema pallidum',
    ],
    c: 2,
    e: 'Epididimitis akut pada pria < 35 tahun paling sering disebabkan IMS (Chlamydia/Gonorrhea), sedangkan pada pria > 35 tahun sering disebabkan patogen urin (E. coli) akibat obstruksi BPH/instrumentasi; Prehn sign positif dan refleks kremaster utuh membedakannya dari torsio testis.',
  },
  // 22
  {
    topic: 'Pielonefritis pada Kehamilan',
    v: 'Ibu hamil 24 tahun G1P0A0 usia kehamilan 26 minggu datang dengan demam 39°C, menggigil, mual muntah, dan nyeri pinggang kanan (CVA + kanan). Urinalisis leukosit penuh, nitrit (+). Tata laksana yang tepat untuk mencegah komplikasi persalinan preterm dan sepsis maternal adalah?',
    o: [
      'Rawat jalan dengan kotrimoksazol oral',
      'Rawat jalan dengan siprofloksasin oral',
      'Rawat inap, hidrasi, antibiotik IV',
      'Nitrofurantoin oral saja di rumah',
      'Terminasi kehamilan segera di IGD',
    ],
    c: 2,
    e: 'Semua ibu hamil dengan pielonefritis akut wajib dirawat inap untuk hidrasi dan antibiotik IV (seperti seftriakson/sefotaksim/ampisilin-sulbaktam) serta pemantauan tanda partus prematurus dan ARDS.',
  },
  // 23
  {
    topic: 'ISK pada Anak: Pengumpulan Sampel & Tanda Klinis',
    v: 'Bayi laki-laki usia 7 bulan dibawa dengan demam tinggi 39,3°C selama 3 hari tanpa batuk, pilek, maupun diare (fever without focus). Mengapa urinalisis dan kultur urin wajib dikerjakan pada kasus demam tanpa fokus jelas pada bayi?',
    o: [
      'Karena bayi selalu mengeluh sakit saat berkemih',
      'Penyebab tersering infeksi serius tanpa gejala khas',
      'Untuk skrining dini diabetes melitus tipe 2',
      'Untuk mengecek fungsi hati melalui pemeriksaan urin',
      'Karena bayi di bawah 1 tahun tidak mungkin ISK',
    ],
    c: 1,
    e: 'Pada bayi/anak < 2 tahun, ISK jarang menimbulkan keluhan lokal saluran kemih dan sering hanya tampil sebagai demam tanpa sumber infeksi jelas (5–7% kasus demam tanpa fokus), sehingga pengambilan urin (kateterisasi/aspirasi) wajib dilakukan sebelum memberi antibiotik.',
  },
  // 24
  {
    topic: 'Sistitis Hemoragik',
    v: 'Pasien laki-laki 40 tahun yang sedang menjalani kemoterapi dengan siklofosfamid mengeluh nyeri saat berkemih, frekuensi tinggi, dan hematuria makroskopik berwarna merah terang disertai bekuan darah. Metabolit toksik siklofosfamid (akrolein) merusak urotelium kandung kemih. Obat protektor spesifik untuk mencegah sistitis hemoragik akibat siklofosfamid/ifosfamid adalah?',
    o: [
      'Furosemid IV saja',
      'Mesna + hidrasi agresif',
      'Spironolakton oral',
      'Nifedipin oral rutin',
      'Metronidazol intravena',
    ],
    c: 1,
    e: 'Akrolein dari metabolisme siklofosfamid/ifosfamid memicu sistitis hemoragik berat; Mesna mengikat akrolein di dalam urin menjadi senyawa non-toksik sehingga mencegah kerusakan mukosa buli.',
  },
  // 25
  {
    topic: 'Malakoplakia & Iskemia / Pielonefritis Xantogranulomatosa',
    v: 'Perempuan 53 tahun dengan riwayat ISK kronis oleh Proteus/E. coli dan batu staghorn datang dengan demam berkepanjangan, penurunan BB, massa ginjal unilateral yang pada CT tampak pembesaran ginjal non-fungsi dengan area kistik multipel menyerupai kaki beruang ("bear-paw sign") mirip kanker ginjal. Histopatologi pasca nefrektomi menemukan makrofag berbuih berisi lipid (xanthoma cells). Diagnosisnya adalah?',
    o: [
      'Sistitis akut tanpa komplikasi',
      'Karsinoma sel ginjal sel jernih',
      'Sindrom Alport terkait kromosom X',
      'Pielonefritis xantogranulomatosa',
      'Penyakit ginjal polikistik dominan',
    ],
    c: 3,
    e: 'Pielonefritis xantogranulomatosa merupakan infeksi granulomatosa kronis destruktif ginjal (sering terkait obstruksi batu staghorn dan Proteus/E. coli) dengan gambaran CT "bear-paw sign" dan sel makrofag berbuih lipid; terapinya nefrektomi dan antibiotik.',
  },
  // 26
  {
    topic: 'Sistitis Interstisialis (Bladder Pain Syndrome)',
    v: 'Perempuan 37 tahun mengeluh nyeri suprapubik/pelvis kronis selama > 6 bulan yang khas MEMBURUK saat kandung kemih terisi penuh dan MEREDA sementara setelah berkemih, disertai frekuensi BAK hingga 20 kali sehari termasuk malam hari. Kultur urin berkali-kali selalu steril dan antibiotik tidak memberi perbaikan. Diagnosis sindrom nyeri kandung kemih ini adalah?',
    o: [
      'Diabetes insipidus',
      'Sistitis interstisialis',
      'Sistitis bakterial berulang',
      'Pielonefritis akut',
      'Batu ureter distal',
    ],
    c: 1,
    e: 'Nyeri pelvis kronis yang terkait pengisian buli dan membaik pasca berkemih disertai frekuensi/nokturia dengan kultur urin negatif menandakan sistitis interstisialis (sering memperlihatkan glomerulasi atau ulkus Hunner pada sistoskopi).',
  },
  // 27
  {
    topic: 'Nefritis Tubulointerstisial Akut (ATIN) vs Pielonefritis',
    v: 'Laki-laki 48 tahun mulai demam ringan, muncul ruam makulopapular di badan, eosinofilia darah perifer (10%), serta kreatinin naik dari 1,0 menjadi 2,6 mg/dL sekitar 10 hari setelah mengonsumsi antibiotik beta-laktam/OAINS. Urinalisis menunjukkan piuria, silinder leukosit, dan eosinofiluria, dengan kultur urin NEGATIF. Diagnosis dan langkah pertama terbaik adalah?',
    o: [
      'Sindrom hepatorenal dekompensata',
      'Batu buli obstruksi saluran kemih',
      'Pielonefritis akut; tambahkan gentamisin',
      'Nefritis interstisial akut; hentikan pemicu',
      'Glomerulonefritis akut pascastreptokokus',
    ],
    c: 3,
    e: 'Trias klasik AIN akibat obat (antibiotik beta-laktam, sulfonamid, OAINS, PPI) adalah demam, ruam kulit, dan eosinofilia disertai AKI, piuria steril/silinder leukosit. Langkah terpenting adalah menghentikan obat penyebab (pertimbangkan steroid bila fungsi ginjal tidak segera pulih).',
  },
  // 28
  {
    topic: 'Sirkumsisi & Pencegahan ISK Bayi Laki-Laki',
    v: 'Pada bayi laki-laki usia < 1 tahun, faktor anatomis yang secara bermakna meningkatkan risiko kejadian infeksi saluran kemih berulang adalah?',
    o: [
      'Berat badan lahir normal cukup',
      'Sudah disirkumsisi sejak lahir',
      'Sering mendapat ASI eksklusif',
      'Belum disirkumsisi pada bayi laki',
      'Memiliki golongan darah tipe O',
    ],
    c: 3,
    e: 'Bayi laki-laki yang tidak disirkumsisi memiliki risiko ISK ~4–10 kali lebih tinggi pada tahun pertama kehidupan akibat kolonisasi bakteri di mukosa prepusium bagian dalam.',
  },
  // 29
  {
    topic: 'Faktor Risiko ISK berulang: Postcoital Voiding',
    v: 'Seorang perempuan 26 tahun baru menikah sering mengalami sistitis akut setiap kali beberapa hari setelah berhubungan seksual meski pasangan setia dan tidak ada kelainan anatomi. Edukasi perilaku sederhana yang paling membantu menurunkan risiko sistitis pasca-koitus adalah?',
    o: [
      'Berkemih pascakoitus, hidrasi, bilas depan-belakang',
      'Gunakan cairan pembilas vagina berparfum harian',
      'Menahan buang air kecil selama minimal 8 jam',
      'Mengonsumsi antibiotik IV setiap minggu rutin',
      'Menggunakan kontrasepsi diafragma dan spermisida',
    ],
    c: 0,
    e: 'Berkemih segera setelah hubungan seksual membantu membilas bakteri dari uretra distal sebelum berkolonisasi di buli; hindari kontrasepsi spermisida/diafragma yang mengubah flora normal vagina.',
  },
  // 30
  {
    topic: 'ISK oleh Enterococcus (Resistensi Sefalosporin)',
    v: 'Pasien laki-laki 72 tahun dengan ISK terkait kateter memiliki hasil kultur urin menumbuhkan Enterococcus faecalis dalam jumlah > 10⁵ CFU/mL. Mengapa dokter tidak boleh memilih Seftriakson (sefalosporin generasi ke-3) untuk mengobati infeksi Enterococcus ini?',
    o: [
      'Seftriakson sama sekali tidak masuk ke urin',
      'Enterococcus selalu sembuh sendiri tanpa obat',
      'Enterococcus resisten intrinsik sefalosporin',
      'Seftriakson menyebabkan pembentukan batu struvit',
      'Seftriakson hanya membunuh kuman virus',
    ],
    c: 2,
    e: 'Seluruh spesies Enterococcus secara intrinsik resisten terhadap sefalosporin dan kotrimoksazol in vivo; untuk Enterococcus sensitif pilihannya adalah ampisilin/amoksisilin (atau nitrofurantoin/fosfomisin pada sistitis bawah).',
  },
  // 31
  {
    topic: 'Prostatitis Bakterial Kronis',
    v: 'Laki-laki 48 tahun mengeluh ISK berulang yang selalu sembuh sementara saat minum antibiotik namun kambuh lagi dengan bakteri E. coli yang sama setiap beberapa minggu setelah obat habis, disertai nyeri tumpul perineum tanpa demam tinggi. Tes 4-tabung Meares-Stamey menunjukkan bakteri dan leukosit jauh lebih banyak pada cairan pijat prostat (EPS) atau urin pasca-pijat (VB3). Diagnosisnya adalah?',
    o: [
      'BPH derajat ringan tanpa infeksi',
      'Prostatitis kronis; kuinolon 4–6 mgg',
      'Karsinoma buli tanpa komplikasi',
      'Varikokel pleksus pampiniformis',
      'Sistitis non-komplikata terapi 3 hari',
    ],
    c: 1,
    e: 'Prostatitis bakterial kronis merupakan penyebab tersering ISK berulang pada pria dengan organisme yang sama (relapsing UTI); membutuhkan terapi fluorokuinolon jangka panjang (4–6 minggu) untuk menembus kapsul prostat.',
  },
  // 32
  {
    topic: 'ISK Jamur (Kandiduria)',
    v: 'Perempuan 68 tahun di ICU dengan kateter urin terpasang, DM, dan mendapat antibiotik spektrum luas ditemukan Candida albicans pada kultur urin tanpa demam ataupun gejala ISK baru. Langkah pertama yang tepat untuk menangani kandiduria asimtomatik pada pasien stabil ini adalah?',
    o: [
      'Irigasi kandung kemih dengan metronidazol',
      'Tindakan operasi sistektomi radikal segera',
      'Lepas/ganti kateter urin dan stop antibiotik',
      'Langsung beri Amfoterisin B IV selama 4 minggu',
      'Berikan mikafungin sebagai lini pertama di urin',
    ],
    c: 2,
    e: 'Kandiduria pada pasien berkateter umumnya hanya kolonisasi; terapi awal adalah melepas kateter. Bila kandiduria simtomatik/berisiko tinggi memerlukan obat, Flukonazol adalah pilihan karena mencapai kadar tinggi di urin (echinocandin seperti mikafungin/kaspofungin ekskresi urinnya sangat rendah).',
  },
  // 33
  {
    topic: 'Nekrosis Papila Ginjal (Papillary Necrosis)',
    v: 'Perempuan 55 tahun penderita DM tipe 2 lama dan infeksi ginjal berat (juga sering terjadi pada pemakai OAINS kronis atau anemia sel sabit) datang mendadak dengan nyeri pinggang kolik, demam, dan hematuria makroskopik disertai keluarnya jaringan nekrotik keabu-abuan di dalam urin. Urografi/CT menunjukkan gambaran "ring shadow" dan "lobster claw" di kaliks. Diagnosis komplikasi iskemia medula ginjal ini adalah?',
    o: [
      'Sindrom Liddle',
      'Polidipsia primer',
      'Nekrosis papila ginjal',
      'Kista ginjal simpel',
      'Sistitis ringan',
    ],
    c: 2,
    e: 'Piramida/papila medula ginjal paling rentan iskemia; faktor pemicu klasik ("POSTCARDS": Pyelonephritis, Obstruction, Sickle cell, TB, Cirrhosis, Analgesics/NSAIDs, Renal vein thrombosis, Diabetes) menyebabkan sloughing papila nekrotik.',
  },
  // 34
  {
    topic: 'Batu Ginjal Terinfeksi (Obstructive Pyelonephritis)',
    v: 'Perempuan 49 tahun datang dengan nyeri kolik pinggang kanan hebat, demam tinggi 39,5°C menggigil, dan TD 88/54 mmHg. USG & CT tanpa kontras menunjukkan batu ukuran 9 mm menyumbat total ureter proksimal kanan disertai hidronefrosis sedang. Prioritas tindakan urologis darurat bersama antibiotik IV dan resusitasi cairan adalah?',
    o: [
      'Hanya berikan parasetamol oral rawat jalan',
      'Dekompresi segera dengan DJ stent atau PCN',
      'ESWL darurat di tengah kondisi syok sepsis',
      'Berikan furosemid IV bolus dosis besar',
      'Menunggu batu keluar spontan selama 2 minggu',
    ],
    c: 1,
    e: 'Batu ureter obstruksi yang disertai infeksi/demam (obstructive pyelonephritis/pionefrosis) adalah kegawatan urologi mutlak; perlu antibiotik IV + dekompresi cepat (DJ stent atau nefrostomi perkutan), baru batu ditangani definitif setelah sepsis tuntas.',
  },
  // 35
  {
    topic: 'Sindrom Uretra Akut vs Sistitis',
    v: 'Seorang perempuan muda datang dengan disuria dan frekuensi ringan dengan leukosituria 10/LPB, namun kultur urin bakteri standar hanya tumbuh 10² CFU/mL atau negatif, dan ia juga mengeluh sedikit keputihan atau nyeri serviks. Patogen yang perlu dipikirkan pada piuria dengan kultur bakteri standar negatif selain TB adalah?',
    o: [
      'Infeksi menular seksual',
      'Aspergillosis',
      'Taenia solium',
      'Virus Hepatitis B',
      'Escherichia coli resisten',
    ],
    c: 0,
    e: 'Pada wanita muda aktif seksual dengan gejala disuria dan piuria namun kultur urin konvensional negatif, uretritis/servisitis akibat Chlamydia trachomatis atau N. gonorrhoeae (atau HSV) harus dievaluasi dengan pemeriksaan NAAT.',
  },
  // 36
  {
    topic: 'Pielonefritis Kronis & Jaringan Parut Kortikal',
    v: 'Seorang remaja 16 tahun yang sewaktu kecil sering mengalami ISK demam akibat refluks vesikoureter berat dilakukan pemeriksaan sidik nuklir DMSA (Dimercaptosuccinic acid) ginjal. Pemeriksaan DMSA scan merupakan baku emas untuk mendeteksi?',
    o: [
      'Tekanan otot detrusor buli',
      'Kadar kalsium darah kapiler',
      'Laju aliran darah vena cava',
      'Parut kortikal ginjal',
      'Batu buli jenis radiolusen',
    ],
    c: 3,
    e: 'Sidik nuklir ginjal DMSA (Tc-99m DMSA) merupakan standar emas pencitraan untuk menilai defek parenkim akut maupun pembentukan jaringan parut korteks ginjal (renal cortical scarring) pasca pielonefritis.',
  },
  // 37
  {
    topic: 'Pencegahan ISK: Konsumsi Cairan & Kebiasaan Berkemih',
    v: 'Sebuah uji klinis acak pada perempuan pramenopause yang sering mengalami sistitis berulang dan biasa minum < 1,5 L air per hari membuktikan bahwa satu intervensi gaya hidup sederhana dapat menurunkan frekuensi kekambuhan ISK hingga hampir 50%, yaitu?',
    o: [
      'Minum kopi hitam pekat 5 gelas sehari',
      'Menahan buang air kecil selama 12 jam',
      'Mengonsumsi suplemen kalium dosis tinggi',
      'Berendam rutin di air kolam renang umum',
      'Tambah minum air +1,5 L/hari bilas bakteri',
    ],
    c: 4,
    e: 'Peningkatan asupan air putih (+1,5 L/hari di atas asupan biasa) meningkatkan diuresis dan pembilasan bakteri dari saluran kemih sehingga secara signifikan mengurangi episode sistitis berulang tanpa efek samping.',
  },
  // 38
  {
    topic: 'Pielonefritis pada Pasien Transplantasi Ginjal',
    v: 'Laki-laki 44 tahun penerima cangkok ginjal 6 bulan lalu datang dengan demam, nyeri tekan pada area ginjal cangkok di fosa iliaka kanan, disuria, dan kreatinin serum meningkat dari 1,2 menjadi 2,1 mg/dL. Mengapa infeksi saluran kemih pada ginjal transplantasi harus ditangani sangat agresif dengan antibiotik IV dan evaluasi segera?',
    o: [
      'Karena ginjal cangkok terletak di rongga dada',
      'Karena bakteri tidak mampu masuk ginjal cangkok',
      'Karena pasien transplantasi tidak punya buli',
      'Karena antibiotik oral langsung memicu rejeksi',
      'Imunosupresi dan refluks alograf picu urosepsis',
    ],
    c: 4,
    e: 'Pada resipien transplantasi ginjal, ISK merupakan infeksi bakterial tersering; kondisi imunosupresi dan tidak adanya inervasi/katup antirefluks alami menyebabkan pielonefritis alograf cepat memicu urosepsis dan penurunan fungsi graft akut.',
  },
  // 39
  {
    topic: 'Pemberian Kotrimoksazol & Interaksi / Efek Samping',
    v: 'Seorang pasien perempuan dengan ISK mendapat Kotrimoksazol (TMP-SMX). Namun sebelum meresepkan obat ini pada pasien dengan riwayat penyakit jantung yang minum Warfarin atau pasien lansia dengan PGK stadium 4, dokter perlu mewaspadai dua interaksi/efek penting kotrimoksazol yaitu?',
    o: [
      'Menyebabkan katarak akut dalam 2 hari',
      'Meningkatkan efek Warfarin dan kalium',
      'Hipokalemia dan hipotensi ortostatik',
      'Menyebabkan diabetes melitus tipe 1',
      'Menurunkan tekanan intrakranial drastis',
    ],
    c: 1,
    e: 'Trimetoprim menghambat sekresi kalium di tubulus kolektivus (risiko hiperkalemia terutama bersama ACEi/ARB/PGK) dan menghambat sekresi kreatinin tubulus (naik palsu ringan), serta TMP-SMX mempotensiasi warfarin (menghambat CYP2C9).',
  },
  // 40
  {
    topic: 'Fluorokuinolon & Peringatan Keamanan (Black Box)',
    v: 'Mengapa Fluorokuinolon (Siprofloksasin, Levofloksasin) TIDAK lagi dianjurkan sebagai obat pilihan pertama untuk sistitis akut non-komplikata padahal spektrumnya sangat baik terhadap bakteri Gram negatif?',
    o: [
      'Tidak mampu membunuh E. coli sama sekali',
      'Harus dikonsumsi rutin selama 6 bulan penuh',
      'Menyebabkan ikterus kolestatik pada 90% kasus',
      'Hanya tersedia dalam sediaan supositoria',
      'Resistensi E. coli tinggi dan efek samping berat',
    ],
    c: 4,
    e: 'Guideline IDSA/EAU membatasi fluorokuinolon untuk pielonefritis atau ISK terkomplikasi (dan menghindari penggunaannya pada sistitis simpel) demi menjaga efektivitas antibiotik serta menghindari efek samping serius (tendinitis/ruptur tendon, aritmia, neuropati).',
  },
  // 41
  {
    topic: 'ISK pada Anak: Pemakaian Antibiotik Oral vs IV',
    v: 'Anak perempuan usia 4 tahun datang dengan demam 38,6°C, disuria, nyeri perut/pinggang, tanpa muntah, mampu minum dengan baik, dan kesadaran aktif (tidak toksik). Kultur urin dikumpulkan sebelum terapi. Terkait rute pemberian antibiotik pada anak usia > 3 bulan yang stabil dan bisa toleransi oral dengan ISK demam?',
    o: [
      'Berikan siprofloksasin sebagai pilihan mutlak',
      'Berikan tetrasiklin oral sebagai lini pertama',
      'Wajib antibiotik IV 14 hari di ICU semua anak',
      'Antibiotik oral setara IV bila anak stabil',
      'Tidak memerlukan pemberian antibiotik sama sekali',
    ],
    c: 3,
    e: 'Menurut pedoman AAP dan IDAI, anak dengan ISK demam yang tampak baik, terhidrasi baik, dan dapat menoleransi obat oral dapat diterapi dengan antibiotik oral selama 7–14 hari; terapi parenteral dipilih pada neonatus/bayi < 2–3 bulan, tampak toksik, muntah persisten, atau imunokompromais.',
  },
  // 42
  {
    topic: 'Fistula Enterovesikal (Pneumaturia & Fekaluria)',
    v: 'Laki-laki 65 tahun dengan riwayat divertikulitis berulang datang dengan keluhan ISK polimikrobial rekuren disertai sensasi keluar gelembung udara saat buang air kecil (pneumaturia) dan urin kadang bercampur serpihan feses (fekaluria). Diagnosis yang paling mungkin mendasari ISK polimikrobial ini adalah?',
    o: [
      'Nefrolitiasis asam urat tanpa infeksi',
      'Sistitis akut akibat E. coli tunggal',
      'Glomerulonefritis akut pasca streptokokus',
      'Pembesaran prostat jinak tanpa infeksi',
      'Fistula kolovesikal',
    ],
    c: 4,
    e: 'Pneumaturia dan fekaluria disertai ISK berulang polimikrobial flora usus adalah tanda patognomonik fistula enterovesikal/kolovesikal (penyebab tersering: divertikulitis sigmoid, disusul keganasan kolon dan penyakit Crohn).',
  },
  // 43
  {
    topic: 'Sistitis Pada Pria Muda vs BPH',
    v: 'Laki-laki 30 tahun sehat tanpa riwayat kateterisasi atau batu datang dengan disuria, frekuensi, dan tidak ada sekret uretra maupun nyeri prostat saat DRE. Walaupun jauh lebih jarang daripada wanita, bila terbukti kultur urin positif pada sistitis pria muda, hal penting yang harus dipikirkan dalam manajemen dan evaluasinya adalah?',
    o: [
      'Wajib tindakan operasi prostat langsung',
      'Cukup terapi 1 hari tanpa pemeriksaan lanjut',
      'Pria tidak mungkin terkena infeksi saluran kemih',
      'Sistitis pria dianggap terkomplikasi; terapi ≥ 7 hr',
      'Obati dengan obat antijamur oral saja',
    ],
    c: 3,
    e: 'Karena uretra pria panjang dan cairan prostat bersifat bakterisidal, ISK pada pria lebih jarang dan secara klasik diklasifikasikan sebagai terkomplikasi (durasi antibiotik minimal 7 hari; evaluasi IMS pada pria muda atau obstruksi/BPH pada pria tua).',
  },
  // 44
  {
    topic: 'Pielonefritis Akut vs Apendisitis Akut',
    v: 'Perempuan 22 tahun datang dengan nyeri perut kanan dan pinggang kanan sejak 1 hari, demam 38,5°C, mual muntah, dan leukosit 15.000/µL. Pada pemeriksaan fisik nyeri tekan lebih dominan di titik McBurney kuadran kanan bawah dengan Rovsing sign (+), sementara nyeri ketok CVA kanan hanya ringan dan urinalisis hanya menunjukkan 4 leukosit/LPB tanpa bakteri maupun silinder leukosit. Diagnosis banding yang harus diutamakan pada kasus ini adalah?',
    o: [
      'Kista ovarium simpel tanpa torsi',
      'Sindrom nefrotik',
      'Pielonefritis akut murni',
      'Batu buli',
      'Apendisitis akut',
    ],
    c: 4,
    e: 'Apendisitis letak retrosekal/pelvik yang menempel pada ureter dapat menyebabkan sedikit leukosituria/hematuria iritatif pada urinalisis sehingga menyerupai ISK; tidak adanya bakteriuria signifikan dan tanda perangsangan peritoneum lokal mengarah ke apendisitis akut.',
  },
  // 45
  {
    topic: 'Nitrofurantoin: Kontraindikasi pada Penurunan Fungsi Ginjal',
    v: 'Perempuan 71 tahun penderita Penyakit Ginjal Kronis (PGK) stadium 4 dengan estimasi LFG (eGFR) 22 mL/menit/1,73 m² mengalami sistitis akut tanpa demam. Dokter berencana meresepkan antibiotik oral yang aman. Mengapa Nitrofurantoin sebaiknya TIDAK dipilih pada pasien dengan eGFR < 30 mL/menit?',
    o: [
      'Karena mengikat hemoglobin dan picu anemia',
      'Ekskresi urin berkurang sehingga kadar tak cukup',
      'Karena menyebabkan hipoglikemia berat dalam 1 jam',
      'Karena memicu krisis hipertensi maligna mendadak',
      'Karena mempercepat pembentukan batu kalsium',
    ],
    c: 1,
    e: 'Nitrofurantoin membutuhkan filtrasi dan sekresi tubulus ginjal agar terkonsentrasi di urin; pada eGFR < 30 mL/menit kadarnya di urin gagal mengeradikasi bakteri dan risiko toksisitas sistemiknya meningkat.',
  },
  // 46
  {
    topic: 'Kultur Urin Sebelum Terapi pada Kasus Berisiko',
    v: 'Pasien manakah di antara berikut ini yang secara klinis DAPAT diobati secara empiris tanpa harus menunggu kultur urin rutin (selama gejala khas dan tidak ada faktor risiko), dan kelompok manakah yang WAJIB diambil kultur urin sebelum memulai antibiotik?',
    o: [
      'Sistitis simpel wanita muda dapat diobati empiris',
      'Tidak ada kondisi ISK yang memerlukan kultur urin',
      'Kultur urin baru diambil setelah antibiotik habis',
      'Semua wanita muda wajib dirawat untuk kultur darah',
      'Pielonefritis tanpa kultur; sistitis simpel wajib kultur',
    ],
    c: 0,
    e: 'Sistitis akut tipikal pada wanita sehat non-hamil tidak membutuhkan kultur urin rutin sebelum terapi empiris lini pertama; namun pielonefritis, kehamilan, pria, ISK terkait kateter, dan kegagalan terapi wajib kultur urin sebelum antibiotik.',
  },
  // 47
  {
    topic: 'Infeksi Saluran Kemih oleh Klebsiella pneumoniae',
    v: 'Laki-laki 60 tahun penderita DM tipe 2 dan BPH mengalami pielonefritis akut. Hasil kultur urin menumbuhkan batang Gram-negatif berkapsul mukoid tebal penghasil urease lemah yang memproduksi beta-laktamase spektrum luas (ESBL-producing Klebsiella pneumoniae) yang resisten terhadap Seftriakson dan Siprofloksasin. Kelas antibiotik IV pilihan utama untuk infeksi berat bakteri penghasil ESBL adalah?',
    o: [
      'Amoksisilin oral 5 hari',
      'Karbapenem (Meropenem)',
      'Sefadroksil oral 7 hari',
      'Metronidazol IV tunggal',
      'Klindamisin IV tunggal',
    ],
    c: 1,
    e: 'Bakteri Enterobacterales penghasil ESBL (seperti E. coli atau Klebsiella ESBL+) resisten terhadap penisilin dan hampir semua sefalosporin generasi 1–3; Karbapenem (Ertapenem/Meropenem/Imipenem) adalah terapi pilihan pada pielonefritis/sepsis ESBL.',
  },
  // 48
  {
    topic: 'Kateterisasi Bersih Berkala (CIC) pada Buli Neurogenik',
    v: 'Laki-laki 32 tahun dengan cedera medula spinalis setinggi T10 mengalami kandung kemih neurogenik (retensi urin kronis). Dibandingkan pemasangan kateter Foley menetap jangka panjang, metode drainase kandung kemih yang jauh lebih rendah risiko CAUTI, batu buli, dan kerusakan uretranya adalah?',
    o: [
      'Diuretik furosemid dosis tinggi setiap hari',
      'Kateterisasi bersih berkala mandiri setiap 4–6 jam',
      'Kateter Foley menetap diganti setahun sekali',
      'Memasang popok saja sambil membiarkan buli penuh 1,5 liter',
      'Ureterostomi permanen langsung pada semua kasus',
    ],
    c: 1,
    e: 'Clean Intermittent Catheterization (CIC) mengosongkan kandung kemih secara periodik meniru siklus fisiologis tanpa benda asing menetap di uretra/buli sehingga secara drastis menurunkan kejadian ISK terkait kateter, batu, dan striktur.',
  },
  // 49
  {
    topic: 'Evaluasi Pencitraan ISK pada Dewasa',
    v: 'Perempuan 30 tahun didiagnosis pielonefritis akut tanpa riwayat batu atau kelainan saluran kemih mendapat terapi antibiotik IV yang sesuai. Setelah 48 jam demam masih tetap 39°C, nyeri pinggang hebat menetap, dan leukositosis tidak membaik. Langkah diagnostik paling penting selanjutnya adalah?',
    o: [
      'Memberikan obat antidiare loperamid',
      'Melakukan biopsi jarum ginjal segera',
      'Mengganti tim dokter penanggung jawab',
      'Menghentikan seluruh pemberian antibiotik',
      'Pencitraan ginjal cari obstruksi/abses',
    ],
    c: 4,
    e: 'Sebagian besar pielonefritis tanpa komplikasi membaik klinis dalam 48–72 jam setelah antibiotik adekuat; jika demam/nyeri gagal turun setelah 72 jam, pencitraan (USG/CT) wajib dilakukan untuk mencari obstruksi, batu terinfeksi, atau abses.',
  },
  // 50
  {
    topic: 'Edukasi Tanda Kekambuhan & Kepatuhan Terapi ISK',
    v: 'Seorang pasien perempuan dengan sistitis akut yang diresepkan Nitrofurantoin 5 hari kembali bertanya apakah obat boleh dihentikan setelah hari ke-2 jika nyeri BAK sudah hilang total. Edukasi yang tepat adalah?',
    o: [
      'Simpan sisa antibiotik untuk anggota keluarga lain',
      'Gandakan dosis sisanya sekaligus dalam satu teguk',
      'Minum bersama susu agar obat tidak bekerja',
      'Habiskan resep meski membaik agar eradikasi tuntas',
      'Ya, langsung hentikan segera setelah tidak nyeri',
    ],
    c: 3,
    e: 'Gejala disuria sering membaik dalam 24–48 jam setelah antibiotik dimulai, namun pasien harus menyelesaikan seluruh durasi terapi yang diresepkan untuk memastikan eradikasi bakteri dan mencegah kekambuhan/resistensi.',
  },
];

export const NEFROLOGI_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `nefrologi-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Nefrologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
