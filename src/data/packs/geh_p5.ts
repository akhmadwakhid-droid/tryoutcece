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
    topic: 'Disentri Basiler vs Amuba',
    v: 'Laki-laki 28 tahun datang dengan demam tinggi 39°C, nyeri perut melilit, tenesmus, dan diare berdarah bercampur lendir 10 kali/hari sejak 2 hari. Feses rutin menunjukkan banyak eritrosit dan leukosit (> 50/LPB), tanpa kista maupun trofozoit amuba. Etiologi tersering dan terapi lini pertama pada dewasa adalah?',
    o: [
      'Shigella; siprofloksasin 3 hari',
      'Clostridium difficile; Loperamid',
      'Giardia lamblia; Albendazol',
      'Entamoeba histolytica; Metronidazol 3 × 750 mg',
      'Vibrio cholerae; Doksisiklin 300 mg tunggal',
    ],
    c: 0,
    e: 'Disentri dengan awitan akut mendadak, demam tinggi, dan banyak leukosit feses khas untuk Shigella (disentri basiler); terapi lini pertamanya kuinolon (siprofloksasin) atau azitromisin/seftriakson jika resisten.',
  },
  // 2
  {
    topic: 'Disentri Amuba (Amebiasis)',
    v: 'Perempuan 32 tahun mengeluh diare berlendir dan berdarah 4–5 kali/hari yang timbul perlahan sejak 1 minggu tanpa demam tinggi, disertai nyeri perut bawah ringan. Pemeriksaan mikroskopis tinja segar menemukan trofozoit dengan inti tunggal dan sel darah merah yang terfagositosis di dalam sitoplasmanya. Diagnosis dan terapinya adalah?',
    o: [
      'Disentri amuba; metronidazol',
      'Giardiasis; Siprofloksasin',
      'Balantidiasis; Tetrasiklin',
      'Kolera; Azitromisin',
      'Shigellosis; Kotrimoksazol',
    ],
    c: 0,
    e: 'Trofozoit bergerak dengan pseudopodia dan mengandung eritrosit yang difagositosis (eritrofagositosis) adalah ciri patognomonik Entamoeba histolytica. Terapinya Metronidazol diikuti obat luminal untuk mengeradikasi kista.',
  },
  // 3
  {
    topic: 'Kolera (Diare Air Cucian Beras)',
    v: 'Laki-laki 30 tahun dibawa karena diare cair sangat banyak tanpa darah maupun mulas, tampak seperti air cucian beras (rice-water stool) dan berbau amis sejak 12 jam lalu, disertai mata sangat cekung, turgor kulit kembali sangat lambat, akral dingin, nadi lemah cepat, dan TD 75/50 mmHg. Selain resusitasi cairan Ringer Laktat cepat (plan C) dan Zinc, antibiotik pilihan pada dewasa adalah?',
    o: [
      'Albendazol 400 mg',
      'Loperamid saja tanpa cairan',
      'Metronidazol 10 hari',
      'Doksisiklin 300 mg tunggal',
      'Nistatin oral',
    ],
    c: 3,
    e: 'Diare sekretorik masif seperti air cucian beras hingga syok hipovolemik adalah ciri khas Vibrio cholerae. Rehidrasi agresif (RL IV) adalah penyelamat nyawa utama, ditambah doksisiklin 300 mg dosis tunggal (atau azitromisin pada ibu hamil/anak) untuk memperpendek durasi diare.',
  },
  // 4
  {
    topic: 'Giardiasis',
    v: 'Laki-laki 27 tahun pecinta alam mengeluh diare berbau sangat busuk, berminyak/berlemak tanpa darah, kembung, sering bersendawa berbau belerang, dan berat badan turun 3 kg sejak 2 minggu setelah minum air sungai yang tidak dimasak saat mendaki. Pemeriksaan tinja menemukan trofozoit berbentuk seperti buah pir berflagela dengan 2 inti dan 2 cakram isap ("wajah tersenyum"). Terapi pilihan adalah?',
    o: [
      'Siprofloksasin 3 hari',
      'Vankomisin oral',
      'Metronidazol 5–7 hari',
      'Praziquantel',
      'Ivermektin',
    ],
    c: 2,
    e: 'Giardia lamblia menempel pada mukosa duodenum/jejunum menimbulkan malabsorpsi lemak (steatore, tinja busuk berminyak, kembung); trofozoitnya tampak berflagela simetris bilateral dan diterapi dengan Metronidazol atau Tinidazol.',
  },
  // 5
  {
    topic: 'Kolitis Pseudomembran (C. difficile)',
    v: 'Perempuan 64 tahun dirawat di ruang penyakit dalam karena pneumonia dan telah mendapat antibiotik klindamisin serta seftriakson selama 9 hari. Kini ia mengalami demam, leukositosis 23.000/µL, kram perut bawah, dan diare cair berbau khas > 8 kali/hari. Uji toksin A/B feses positif Clostridioides difficile. Tata laksana yang paling tepat adalah?',
    o: [
      'Tambahkan dosis klindamisin dan berikan loperamid',
      'Berikan steroid dosis tinggi saja',
      'Berikan siprofloksasin IV',
      'Hentikan pencetus, beri vankomisin oral',
      'Berikan albendazol',
    ],
    c: 3,
    e: 'Kolitis Clostridioides difficile dicetuskan antibiotik spektrum luas (klindamisin, sefalosporin, fluorokuinolon). Pedoman terbaru menempatkan Vankomisin oral atau Fidaksomisin sebagai lini pertama (hindari antimotilitas seperti loperamid).',
  },
  // 6
  {
    topic: 'Demam Tifoid: Diagnosis & Terapi',
    v: 'Perempuan 24 tahun datang dengan demam naik bertahap (step-ladder) terutama sore-malam hari sejak 7 hari lalu, disertai nyeri kepala, anoreksia, konstipasi kemudian diare ringan, lidah kotor berselaput putih dengan tepi hiperemis (typhoid tongue), dan bradikardia relatif (suhu 39,2°C, nadi 82 ×/menit). Pemeriksaan baku emas penunjang yang sensitivitasnya paling tinggi pada minggu pertama adalah?',
    o: [
      'Kultur darah',
      'Kolonoskopi',
      'Foto polos abdomen',
      'Kultur feses minggu ke-1',
      'Uji Widal tunggal saja',
    ],
    c: 0,
    e: 'Pada minggu pertama demam tifoid (Salmonella typhi), kultur darah (Gall culture) merupakan baku emas diagnostik, sedangkan uji Tubex (IgM anti-O9) membantu deteksi cepat.',
  },
  // 7
  {
    topic: 'Demam Tifoid pada Ibu Hamil',
    v: 'Ibu hamil 26 tahun G1P0A0 usia kehamilan 20 minggu didiagnosis demam tifoid (demam 8 hari, lidah tifoid, Tubex RF +6). Pilihan antibiotik yang paling aman dan efektif untuk ibu hamil adalah?',
    o: [
      'Tetrasiklin',
      'Seftriakson IV',
      'Kloramfenikol 4 × 500 mg',
      'Kotrimoksazol',
      'Siprofloksasin 2 × 500 mg',
    ],
    c: 1,
    e: 'Kloramfenikol (risiko Gray baby syndrome/supresi sumsum tulang), fluorokuinolon (artropati janin), dan tetrasiklin kontraindikasi pada kehamilan; pilihan aman dan efektif adalah Seftriakson IV (atau Azitromisin/Amoksisilin bila sensitif).',
  },
  // 8
  {
    topic: 'Komplikasi Demam Tifoid',
    v: 'Laki-laki 29 tahun penderita demam tifoid hari ke-15 mendadak mengeluh nyeri perut kanan bawah yang cepat menyebar ke seluruh abdomen, perut teraba keras seperti papan (defans muskuler), bising usus menghilang, dan foto toraks tegak menunjukkan udara bebas berbentuk bulan sabit di bawah diafragma kanan. Komplikasi ini adalah?',
    o: [
      'Gastritis erosif',
      'Ileus paralitik ringan tanpa perforasi',
      'Kolesistitis akut',
      'Pankreatitis akut',
      'Perforasi usus dengan peritonitis umum',
    ],
    c: 4,
    e: 'Nekrosis plak Peyer di ileum terminal pada minggu ke-2–3 demam tifoid dapat menyebabkan perdarahan masif atau perforasi usus (pneumoperitoneum) yang menuntut resusitasi, antibiotik IV, dan laparotomi darurat.',
  },
  // 9
  {
    topic: 'Kolitis Ulseratif',
    v: 'Laki-laki 27 tahun mengeluh diare berdarah disertai lendir dan tenesmus yang hilang-timbul selama 5 bulan terakhir serta penurunan berat badan. Kolonoskopi menunjukkan inflamasi mukosa yang bersifat KONTINU dimulai dari rektum hingga kolon desendens dengan hilangnya pola vaskular, mukosa rapuh mudah berdarah, serta gambaran pseudopolip. Temuan biopsi khas menunjukkan abses kripta terbatas di mukosa/submukosa. Diagnosis paling tepat adalah?',
    o: [
      'Divertikulitis',
      'Kolitis Ulseratif',
      'Penyakit Crohn',
      'Irritable Bowel Syndrome (IBS)',
      'Karsinoma kolon ascenden',
    ],
    c: 1,
    e: 'Kolitis ulseratif ditandai inflamasi kontinu mulai dari rektum meluas ke proksimal, terbatas pada mukosa-submukosa, dengan gejala dominan diare berdarah dan temuan abses kripta/pseudopolip.',
  },
  // 10
  {
    topic: 'Penyakit Crohn',
    v: 'Perempuan 25 tahun mengeluh nyeri perut kanan bawah kronis, diare tanpa darah menonjol, demam subfebris, berat badan turun, dan ditemukan fistula perianal serta sariawan mulut berulang. Kolonoskopi menunjukkan ulkus dalam memanjang dan lesi melompat (skip lesions) berpola cobblestone di ileum terminal dan kolon asendens dengan inflamasi transmural dan granuloma non-kaseosa pada biopsi. Diagnosis adalah?',
    o: [
      'Apendisitis akut sederhana',
      'IBS tipe diare',
      'Kolitis Ulseratif',
      'Penyakit Crohn',
      'Hemoroid interna',
    ],
    c: 3,
    e: 'Penyakit Crohn dapat mengenai seluruh saluran cerna dari mulut hingga anus (paling sering ileum terminal), bersifat skip lesions, transmural (menimbulkan striktur/fistula), dan histologi menunjukkan granuloma non-kaseosa.',
  },
  // 11
  {
    topic: 'Terapi Induksi & Pemeliharaan IBD',
    v: 'Seorang laki-laki 30 tahun baru terdiagnosis kolitis ulseratif derajat ringan-sedang terbatas pada rektosigmoid (proktosigmoiditis) dengan gejala diare berdarah ringan tanpa demam atau takikardia. Terapi lini pertama untuk induksi dan pemeliharaan remisi adalah?',
    o: [
      'Siprofloksasin jangka panjang',
      'Kolektomi total segera',
      'Metotreksat tunggal',
      '5-ASA / Mesalamin',
      'Loperamid dosis tinggi',
    ],
    c: 3,
    e: 'Aminosalisilat (5-ASA / Mesalamin) oral dan/atau topikal (supositoria untuk proktitis, enema untuk kolon kiri) merupakan terapi lini pertama kolitis ulseratif derajat ringan-sedang.',
  },
  // 12
  {
    topic: 'Megakolon Toksik (Komplikasi UC)',
    v: 'Laki-laki 34 tahun penderita kolitis ulseratif berat datang dengan demam 39°C, nadi 124 ×/menit, nyeri abdomen hebat, dan distensi perut. Foto polos abdomen menunjukkan dilatasi kolon transversum berdiameter 8 cm (> 6 cm) dengan hilangnya haustra. Diagnosis komplikasi gawat darurat ini adalah?',
    o: [
      'Megakolon toksik',
      'Obstipasi fungsional',
      'Volvulus gaster',
      'Kista mesenterika',
      'IBS tipe konstipasi',
    ],
    c: 0,
    e: 'Megakolon toksik ditandai dilatasi kolon non-obstruktif > 6 cm disertai toksisitas sistemik (demam, takikardia, leukositosis, anemia/hipotensi); ditangani dekompresi NGT/puasa, cairan IV, antibiotik spektrum luas, steroid IV, dan kolektomi segera bila gagal dalam 24–72 jam atau ada perforasi.',
  },
  // 13
  {
    topic: 'Irritable Bowel Syndrome (IBS)',
    v: 'Perempuan 24 tahun mahasiswi tingkat akhir mengeluh nyeri perut kram bawah sejak 8 bulan lalu yang khas MEREDA setelah buang air besar, disertai perubahan frekuensi BAB menjadi lebih jarang dan feses keras saat sedang stres kuliah. Tidak ada darah di feses, tidak terbangun malam karena nyeri/diare, BB stabil, dan Hb 13,2 g/dL. Diagnosis klinis sesuai kriteria Roma IV adalah?',
    o: [
      'Kolitis ulseratif',
      'Disentri basiler',
      'Penyakit Crohn',
      'Karsinoma rektum',
      'IBS tipe konstipasi',
    ],
    c: 4,
    e: 'Nyeri perut berulang ≥ 1 hari/minggu selama ≥ 3 bulan yang berhubungan dengan defekasi dan perubahan frekuensi/konsistensi feses tanpa alarm symptoms merupakan ciri khas Irritable Bowel Syndrome (IBS).',
  },
  // 14
  {
    topic: 'Penyakit Celiac',
    v: 'Perempuan 29 tahun mengeluh diare kronis berminyak, kembung, penurunan berat badan, anemia defisiensi besi yang membandel terhadap suplementasi oral, serta ruam kulit lepuh sangat gatal simetris di siku dan lutut (dermatitis herpetiformis). Gejala memburuk setelah makan roti gandum/mi. Pemeriksaan serologi skrining pilihan dan temuan biopsi duodenumnya adalah?',
    o: [
      'Anti-mitochondrial antibody; granuloma hati',
      'Widal; nekrosis plak Peyer',
      'Urea breath test; gastritis antrum',
      'Anti-HAV IgM; hiperplasia kelenjar Brunner',
      'Anti-tTG IgA; atrofi vilus usus halus',
    ],
    c: 4,
    e: 'Penyakit Celiac (enteropati sensitif gluten) ditandai malabsorpsi, anemia defisiensi besi refrakter, dan dermatitis herpetiformis; skrining terbaik adalah anti-tTG IgA (disertai IgA total), dengan terapi diet bebas gluten seumur hidup.',
  },
  // 15
  {
    topic: 'Intoleransi Laktosa',
    v: 'Laki-laki 22 tahun mengeluh perut mulas, kembung, banyak buang angin, dan diare cair sekitar 1–2 jam setiap kali minum susu sapi atau es krim sejak beberapa bulan terakhir, namun tetap toleran terhadap yogurt dan keju keras. Feses tidak berdarah dan tidak ada penurunan berat badan. Uji napas hidrogen (hydrogen breath test) positif. Diagnosis dan penanganannya adalah?',
    o: [
      'Giardiasis; metronidazol',
      'Kolitis ulseratif; mesalamin',
      'Alergi protein susu sapi anafilaktik; epinefrin',
      'Intoleransi laktosa; batasi produk susu',
      'Penyakit Celiac; hentikan semua nasi',
    ],
    c: 3,
    e: 'Defisiensi enzim laktase menyebabkan laktosa tidak tercerna di usus halus dan difermentasi bakteri kolon menghasilkan gas H₂ dan efek osmotik (diare asam). Berbeda dengan alergi susu yang diperantarai imun, gejalanya bergantung dosis.',
  },
  // 16
  {
    topic: 'TB Usus / Ileosekal',
    v: 'Laki-laki 31 tahun datang dengan nyeri perut kanan bawah kronis sejak 4 bulan, demam subfebris malam hari, keringat malam, berat badan turun 9 kg, dan teraba massa padat di fosa iliaka kanan. Foto toraks menunjukkan infiltrat di apeks paru kanan dan kolonoskopi menemukan ulkus transversal melingkar disertai deformitas katup ileosekal. Diagnosis dan terapi utamanya adalah?',
    o: [
      'TB usus; terapi OAT kategori 1',
      'Apendisitis kronis; metronidazol saja',
      'Hemoroid; skleroterapi',
      'Penyakit Crohn; langsung berikan anti-TNF tanpa skrining',
      'Kanker kolon; kemoterapi segera',
    ],
    c: 0,
    e: 'TB gastrointestinal paling sering menyerang regio ileosekal akibat jaringan limfoid melimpah; membedakannya dari Crohn sangat krusial sebelum terapi imunosupresan. Terapinya adalah regimen OAT standar.',
  },
  // 17
  {
    topic: 'Divertikulosis vs Divertikulitis',
    v: 'Laki-laki 63 tahun dengan riwayat konstipasi kronis dan diet rendah serat datang dengan nyeri perut kuadran kiri bawah ("left-sided appendicitis"), demam 38,4°C, mual, dan leukositosis 16.500/µL. CT scan abdomen dengan kontras menunjukkan penebalan dinding kolon sigmoid dengan divertikula dan fat stranding perikolik tanpa abses besar. Diagnosis dan terapi awal adalah?',
    o: [
      'Kolitis ulseratif; mesalamin supositoria',
      'Divertikulitis ringan; antibiotik',
      'Intoleransi laktosa',
      'Apendisitis akut; apendektomi langsung',
      'Volvulus sekum; dekompresi NGT saja',
    ],
    c: 1,
    e: 'Divertikulitis akut tersering terjadi di kolon sigmoid (kuadran kiri bawah) dengan demam dan leukositosis; CT abdomen adalah modalitas diagnostik pilihan (hindari kolonoskopi pada fase akut karena risiko perforasi).',
  },
  // 18
  {
    topic: 'Karsinoma Kolorektal: Presentasi Sisi Kanan vs Kiri',
    v: 'Laki-laki 64 tahun datang dengan keluhan cepat lelah, pucat, dan sesak saat beraktivitas sejak 3 bulan. Pasien tidak mengalami perubahan pola BAB mencolok maupun darah merah segar di kloset. Lab menunjukkan Hb 7,4 g/dL, MCV 66 fL (anemia mikrositik hipokrom defisiensi besi), dan tes darah samar feses (FOBT) positif kuat. Lokasi karsinoma kolon yang paling khas menimbulkan gejala anemia tersembunyi tanpa obstruksi adalah?',
    o: [
      'Duodenum pars pertama',
      'Kolon sigmoid',
      'Kolon asendens',
      'Kanalis ani',
      'Rektum distal',
    ],
    c: 2,
    e: 'Kanker kolon kanan (lumen lebar, feses masih cair) jarang menimbulkan obstruksi dini dan lebih sering bermanifestasi sebagai perdarahan mikroskopis kronis sehingga muncul anemia defisiensi besi tak jelas pada pasien usia > 50 tahun.',
  },
  // 19
  {
    topic: 'Karsinoma Kolorektal Sisi Kiri',
    v: 'Laki-laki 61 tahun mengeluh susah BAB yang makin memberat sejak 4 bulan, ukuran feses menjadi kecil-kecil seperti kotoran kambing atau pita tipis, kadang disertai darah merah gelap bercampur feses, dan penurunan berat badan. Barium enema menunjukkan gambaran penyempitan lumen menyerupai "apple-core lesion". Lokasi lesi yang paling sesuai adalah?',
    o: [
      'Jejunum proksimal',
      'Kolon asendens',
      'Kolon sigmoid',
      'Fundus gaster',
      'Apendiks',
    ],
    c: 2,
    e: 'Kanker kolon kiri/rektosigmoid (lumen lebih sempit, feses padat) tumbuh melingkar (konstriktif "apple-core lesion") sehingga khas memicu perubahan kebiasaan BAB, konstipasi progresif, dan hematokezia.',
  },
  // 20
  {
    topic: 'Hemoroid Interna Derajat',
    v: 'Laki-laki 37 tahun mengeluh sering keluar darah merah segar menetes di akhir BAB sejak 6 bulan terakhir. Ia juga merasakan benjolan keluar dari anus setiap kali mengejan saat BAB, namun benjolan tersebut selalu dapat masuk kembali secara SPONTAN setelah selesai mengejan. Klasifikasi hemoroid pasien ini adalah?',
    o: [
      'Hemoroid interna derajat IV',
      'Hemoroid interna derajat III',
      'Hemoroid eksterna trombosis',
      'Hemoroid interna derajat II',
      'Hemoroid interna derajat I',
    ],
    c: 3,
    e: 'Derajat hemoroid interna: I (berdarah tanpa prolaps), II (prolaps saat mengejan, masuk spontan), III (prolaps, perlu didorong masuk dengan jari), IV (prolaps permanen tidak dapat dimasukkan kembali).',
  },
  // 21
  {
    topic: 'Hemoroid Eksterna Trombosis',
    v: 'Perempuan 31 tahun pasca melahirkan mengeluh nyeri anus yang sangat hebat dan mendadak sejak 18 jam lalu sehingga sulit duduk. Pemeriksaan fisik perianal menemukan benjolan kebiruan tegang sangat nyeri tekan di tepi anus di bawah linea dentata. Kondisi dan penanganan terbaik pada < 48–72 jam pertama adalah?',
    o: [
      'Fisura ani; antibiotik IV',
      'Hemoroid eksterna trombosis; eksisi bekuan',
      'Abses perianal; salep steroid',
      'Hemoroid interna derajat II; diet tinggi serat saja',
      'Kondiloma akuminata; podofilin',
    ],
    c: 1,
    e: 'Di bawah linea dentata dipersarafi saraf somatik sehingga trombosis hemoroid eksterna menimbulkan nyeri akut hebat dan benjolan kebiruan; eksisi (bukan sekadar insisi sederhana) dalam 72 jam pertama memberikan pereda nyeri tercepat.',
  },
  // 22
  {
    topic: 'Fisura Ani',
    v: 'Perempuan 28 tahun datang dengan keluhan nyeri tajam seperti tersayat kaca setiap kali BAB (terutama saat feses keras) yang tetap terasa perih berdenyut selama 1–2 jam setelah BAB, disertai sedikit darah merah segar di tisu. Inspeksi anus setelah membuka bokong secara lembut menemukan robekan linier mukosa di garis tengah posterior (arah jam 6) dan skin tag kecil (sentinel pile). Terapi awal pilihan adalah?',
    o: [
      'Antibiotik siprofloksasin 14 hari',
      'Kolostomi permanen',
      'Sitz bath, pelunak, salep nitrat',
      'Kortikosteroid oral',
      'Hemoroidektomi radikal',
    ],
    c: 2,
    e: 'Nyeri tajam saat dan setelah BAB akibat feses keras dengan robekan di garis tengah posterior (90%) adalah fisura ani; terapi awalnya melembutkan feses, sitz bath hangat, dan vasodilator topikal (GTN/CCB) untuk mengatasi spasme sfingter.',
  },
  // 23
  {
    topic: 'Abses Perianal & Fistula Ani',
    v: 'Laki-laki 35 tahun datang dengan keluhan nyeri berdenyut di sekitar anus yang terus memburuk selama 4 hari disertai demam 38,5°C. Pemeriksaan perianal menemukan pembengkakan kemerahan, hangat, dan berfluktuasi di sebelah kanan anus. Langkah tata laksana utama yang wajib segera dilakukan adalah?',
    o: [
      'Ligasi gelang karet',
      'Salep antijamur',
      'Antibiotik oral saja dan observasi 2 minggu',
      'Pemberian laksatif',
      'Insisi dan drainase abses perianal segera',
    ],
    c: 4,
    e: 'Abses anorektal tidak dapat sembuh hanya dengan antibiotik; insisi dan drainase segera wajib dilakukan untuk mencegah perluasan menjadi sepsis perineal (gangren Fournier) atau fistula kompleks.',
  },
  // 24
  {
    topic: 'Polip Familial Adenomatosa (FAP)',
    v: 'Seorang remaja 19 tahun menjalani kolonoskopi karena riwayat ayahnya meninggal akibat kanker kolon di usia 38 tahun. Hasil kolonoskopi menunjukkan ratusan hingga ribuan polip adenomatosa melapisi seluruh mukosa kolon dan rektum. Penyakit autosomal dominan akibat mutasi gen APC dengan risiko kanker kolon hampir 100% pada usia 40 tahun ini adalah?',
    o: [
      'Sindrom Lynch (HNPCC)',
      'Sindrom Peutz-Jeghers',
      'FAP',
      'Penyakit Hirschsprung',
      'Kolitis pseudomembran',
    ],
    c: 2,
    e: 'FAP (mutasi gen supresor tumor APC) ditandai ≥ 100 polip adenomatosa kolorektal sejak remaja dengan risiko transformasi ganas mendekati 100% sehingga memerlukan kolektomi profilaksis.',
  },
  // 25
  {
    topic: 'Sindrom Peutz-Jeghers',
    v: 'Seorang anak laki-laki 11 tahun sering mengalami nyeri perut kolik berulang akibat intususepsi usus halus. Pada pemeriksaan fisik tampak makula hiperpigmentasi kecokelatan-kehitaman multipel di bibir, mukosa bukal, dan jari tangan. Pemeriksaan endoskopi menemukan polip hamartomatosa di saluran cerna. Sindrom herediter ini adalah?',
    o: [
      'Sindrom Gardner',
      'Peutz-Jeghers',
      'Penyakit Crohn',
      'Sindrom Lynch',
      'FAP',
    ],
    c: 1,
    e: 'Sindrom Peutz-Jeghers (mutasi STK11) khas menampilkan pigmentasi mukokutan (bibir/bukal) dan polip hamartomatosa GI (sering memicu intususepsi serta meningkatkan risiko keganasan GI, payudara, pankreas, dan gonad).',
  },
  // 26
  {
    topic: 'Kolesistitis vs Askariasis Usus/Bilier',
    v: 'Anak 7 tahun tinggal di daerah sanitasi buruk datang dengan perut buncit, berat badan kurang, dan pernah muntah mengeluarkan cacing bulat panjang 20 cm berwarna putih kemerahan. Infeksi cacing gelang (Ascaris lumbricoides) dalam jumlah besar berisiko menyumbat lumen ileum hingga menimbulkan ileus obstruktif. Terapi antihelmintik pilihan untuk askariasis adalah?',
    o: [
      'Metronidazol',
      'Siprofloksasin',
      'Albendazol 400 mg',
      'Ivermektin topikal',
      'Praziquantel',
    ],
    c: 2,
    e: 'Askariasis diterapi dengan Albendazol 400 mg dosis tunggal (atau Mebendazol / Pirantel pamoat); obstruksi parsial tanpa strangulasi ditangani konservatif dan obat cacing diberikan setelah obstruksi teratasi/dekompresi agar tidak memperparah gumpalan cacing mati.',
  },
  // 27
  {
    topic: 'Ankilostomiasis (Cacing Tambang)',
    v: 'Laki-laki 34 tahun pekerja perkebunan yang sering bertelanjang kaki datang dengan pucat, lemas, Hb 7,8 g/dL, MCV 65 fL, eosinofilia, dan riwayat ruam gatal berkelok di telapak kaki sebelumnya. Pemeriksaan feses menemukan telur berdinding tipis transparan berisi 4–8 sel blastomer. Parasit penyebab dan terapinya adalah?',
    o: [
      'Schistosoma; Albendazol',
      'Taenia saginata; Klorokuin',
      'Trichuris trichiura; Metronidazol',
      'Enterobius vermicularis; Pirantel pamoat',
      'Cacing tambang; albendazol + zat besi',
    ],
    c: 4,
    e: 'Larva filariform cacing tambang menembus kulit kaki, menuju paru, lalu mengisap darah di usus halus menyebabkan anemia defisiensi besi berat. Terapinya albendazol/mebendazol ditambah koreksi besi.',
  },
  // 28
  {
    topic: 'Trikuriasis (Prolaps Rekti)',
    v: 'Anak laki-laki 5 tahun datang dengan riwayat diare berlendir-darah kronis, tenesmus berat, anemia ringan, dan saat mengejan tampak mukosa rektum menonjol keluar dari anus (prolaps rekti). Pemeriksaan feses menemukan telur berbentuk seperti tempayan/tong dengan sumbat mukoid menonjol di kedua kutubnya. Parasit penyebabnya adalah?',
    o: [
      'Ascaris lumbricoides',
      'Strongyloides stercoralis',
      'Giardia lamblia',
      'Trichuris trichiura',
      'Enterobius vermicularis',
    ],
    c: 3,
    e: 'Trichuris trichiura memiliki telur khas berbentuk tong (barrel-shaped) dengan sumbat kutub (polar plugs); infeksi berat menyebabkan sindrom disentri trikuris dan prolaps rekti pada anak.',
  },
  // 29
  {
    topic: 'Enterobiasis (Cacing Kremi)',
    v: 'Anak perempuan 6 tahun dikeluhkan sangat rewel dan sering menggaruk area duburnya terutama pada malam hari hingga sulit tidur. Pemeriksaan Scotch tape (adhesive cellophane tape swab) di perianal pagi hari sebelum mandi menemukan telur asimetris berbentuk seperti huruf D (planokonveks). Terapi yang tepat adalah?',
    o: [
      'Operasi hemoroidektomi',
      'Metronidazol untuk pasien saja',
      'Praziquantel IV',
      'Pirantel pamoat untuk sekeluarga',
      'Siprofloksasin 7 hari',
    ],
    c: 3,
    e: 'Enterobius vermicularis menyebabkan pruritus ani nokturnal; didiagnosis dengan Graham scotch tape test pagi hari. Pengobatan diberikan dosis tunggal (diulang hari ke-14) bagi seluruh anggota rumah untuk memutus autoinfeksi dan penularan.',
  },
  // 30
  {
    topic: 'Strongiloidiasis (Hiperinfeksi Steroid)',
    v: 'Seorang pasien dengan artritis berat akan memulai terapi kortikosteroid dosis tinggi jangka panjang. Ia berasal dari daerah endemik dan memiliki eosinofilia tanpa sebab jelas serta riwayat ruam urtikaria berpindah cepat di bokong (larva currens). Sebelum memulai imunosupresan, skrining cacing yang dapat menyebabkan sindrom hiperinfeksi fatal dan sepsis Gram negatif bila diberi steroid adalah?',
    o: [
      'Strongyloides stercoralis',
      'Trichuris trichiura',
      'Clonorchis sinensis',
      'Enterobius vermicularis',
      'Taenia saginata',
    ],
    c: 0,
    e: 'Strongyloides stercoralis dapat melakukan siklus autoinfeksi seumur hidup; pemberian kortikosteroid memicu sindrom hiperinfeksi yang membawa bakteri usus ke aliran darah. Obat pilihannya adalah Ivermektin.',
  },
  // 31
  {
    topic: 'Taeniasis & Sistiserkosis',
    v: 'Laki-laki 35 tahun gemar mengonsumsi daging babi setengah matang datang dengan keluhan keluarnya segmen pipih putih bergerak di celana dalamnya dan pemeriksaan feses menemukan telur bulat bergaris radier dengan 6 kait (onkosfer). Untuk mencegah risiko autoinfeksi menjadi neurosistiserkosis akibat Taenia solium, terapi pilihan utamanya adalah?',
    o: [
      'Albendazol dosis tunggal tanpa pengawasan',
      'Praziquantel 5–10 mg/kgBB dosis tunggal',
      'Metronidazol 10 hari',
      'Siprofloksasin',
      'Loperamid',
    ],
    c: 1,
    e: 'Infeksi cacing pita dewasa (taeniasis) di usus diobati dengan Praziquantel 5–10 mg/kgBB dosis tunggal atau Niklosamid; menelan telur Taenia solium memicu sistiserkosis jaringan/otak (neurosistiserkosis).',
  },
  // 32
  {
    topic: 'Skrining Kanker Kolorektal',
    v: 'Seorang laki-laki usia 50 tahun tanpa keluhan saluran cerna maupun riwayat keluarga kanker kolon datang berkonsultasi mengenai pencegahan kanker usus besar pada individu risiko rata-rata. Dua metode skrining utama yang direkomendasikan adalah?',
    o: [
      'Foto polos abdomen setiap 2 tahun',
      'Kolonoskopi tiap 10 tahun atau FIT',
      'USG abdomen setiap bulan',
      'Endoskopi atas (EGD) setiap tahun',
      'Pemeriksaan CA-125 tahunan',
    ],
    c: 1,
    e: 'Skrining kanker kolorektal pada populasi risiko rata-rata dilakukan mulai usia 45–50 tahun dengan kolonoskopi setiap 10 tahun atau tes feses FIT setiap tahun (atau uji DNA feses tiap 3 tahun).',
  },
  // 33
  {
    topic: 'Sindrom Lynch (HNPCC)',
    v: 'Perempuan 39 tahun didiagnosis adenokarsinoma kolon asendens; ibu dan kakaknya menderita kanker kolon dan kanker endometrium sebelum usia 50 tahun. Tidak ditemukan ratusan polip di kolonnya. Kondisi genetik akibat defek gen perbaikan ketidaksesuaian DNA (mismatch repair / MMR dengan instabilitas mikrosatelit tinggi) ini adalah?',
    o: [
      'Sindrom Peutz-Jeghers',
      'Penyakit Whipple',
      'Sindrom Lynch',
      'Familial Adenomatous Polyposis (FAP)',
      'Sindrom Zieve',
    ],
    c: 2,
    e: 'Sindrom Lynch (HNPCC) merupakan sindrom kanker kolon herediter tersering akibat mutasi gen MMR (MLH1, MSH2, MSH6, PMS2), khas mengenai kolon kanan pada usia muda dan berhubungan erat dengan kanker endometrium serta ovarium.',
  },
  // 34
  {
    topic: 'Sindrom Karsinoid',
    v: 'Laki-laki 54 tahun dengan riwayat tumor neuroendokrin ileum yang bermetastasis ke hati mengeluh serangan wajah memerah mendadak (cutaneous flushing), diare cair kronis, mengi (bronkospasme), dan ditemukan murmur regurgitasi trikuspid pada auskultasi jantung kanan. Pemeriksaan penunjang urin 24 jam yang paling khas meningkat adalah?',
    o: [
      'Kreatinin urin',
      'Kalsium urin',
      'VMA (Vanillylmandelic acid)',
      'Bilirubin urin',
      '5-HIAA urin',
    ],
    c: 4,
    e: 'Sindrom karsinoid terjadi bila tumor karsinoid GI bermetastasis ke hati sehingga serotonin lolos dari metabolisme hati masuk ke sirkulasi sistemik, menyebabkan flushing, diare, wheezing, fibrosis katup jantung kanan, dan ekskresi metabolit serotonin 5-HIAA urin 24 jam tinggi.',
  },
  // 35
  {
    topic: 'Penyakit Whipple',
    v: 'Laki-laki 50 tahun datang dengan diare kronis berlemak (steatore), penurunan berat badan, nyeri sendi berpindah (migratory arthralgia), demam berulang, serta kelainan saraf (demensia ringan dan gerakan mata konvergen-ritmik). Biopsi duodenum menunjukkan makrofag berbuih PAS-positif (Periodic Acid-Schiff) di lamina propria berisi basil Tropheryma whipplei. Terapi yang diperlukan adalah?',
    o: [
      'Kortikosteroid tunggal',
      'Diet bebas gluten saja',
      'Asam ursodeoksikolat',
      'Kolektomi total',
      'Antibiotik penembus sawar darah otak',
    ],
    c: 4,
    e: 'Penyakit Whipple disebabkan infeksi bakteri Tropheryma whipplei; khas menampilkan triad malabsorpsi, artralgia, dan gejala SSP dengan makrofag PAS-positif di biopsi usus halus. Memerlukan antibiotik fase awal IV (Ceftriaxone) lalu Kotrimoksazol oral 1 tahun.',
  },
  // 36
  {
    topic: 'Divertikulum Meckel',
    v: 'Anak laki-laki 4 tahun dibawa karena BAB berdarah merah marun tanpa rasa sakit dalam jumlah cukup banyak hingga Hb turun menjadi 8,5 g/dL. Kolonoskopi normal. Pemeriksaan sidik nuklir menggunakan Technetium-99m pertechnetate ("Meckel scan") menunjukkan fokus penangkapan radioisotop di ileum distal akibat adanya mukosa gaster ektopik. Kelainan kongenital sisa duktus omfalomesenterikus ini adalah?',
    o: [
      'Polip juvenil rektum',
      'Divertikulum Meckel',
      'Penyakit Hirschsprung',
      'Volvulus sigmoid',
      'Atresia ani',
    ],
    c: 1,
    e: 'Divertikulum Meckel mengikuti "Rule of 2s" (2% populasi, 2 kaki/60 cm dari katup ileosekal, panjang 2 inci, gejala sering usia < 2–5 tahun, 2 jenis mukosa ektopik tersering gaster/pankreas). Sekresi asam mukosa gaster ektopik memicu ulserasi dan perdarahan tanpa nyeri.',
  },
  // 37
  {
    topic: 'Malabsorpsi Pasca Reseksi Ileum Terminal',
    v: 'Pasien Penyakit Crohn berat yang telah menjalani reseksi ekstensif ileum terminal (sepanjang > 100 cm) datang beberapa tahun kemudian dengan anemia makrositik (MCV 112 fL), parestesia ekstremitas, serta riwayat batu empedu dan batu ginjal oksalat. Defisiensi nutrisi utama yang langsung terjadi akibat hilangnya lokasi spesifik absorpsinya di ileum terminal adalah?',
    o: [
      'Laktosa dan sukrosa',
      'Vitamin C saja',
      'Vitamin B12 dan garam empedu',
      'Protein albumin',
      'Zat besi dan asam folat secara oral',
    ],
    c: 2,
    e: 'Ileum terminal adalah lokasi eksklusif penyerapan kompleks Vitamin B12-faktor intrinsik serta reabsorpsi garam empedu; reseksinya memicu anemia megaloblastik (defisiensi B12) serta malabsorpsi asam empedu (steatore, batu empedu, hiperoksaluria enterik).',
  },
  // 38
  {
    topic: 'Angiodisplasia Kolon',
    v: 'Laki-laki 73 tahun penderita stenosis katup aorta berat mengalami perdarahan saluran cerna bawah berulang berupa hematokezia ringan-sedang yang berhenti sendiri (sindrom Heyde). Kolonoskopi menunjukkan lesi malformasi vaskular datar berwarna merah terang bercabang di sekum dan kolon asendens. Diagnosis penyebab perdarahan ini adalah?',
    o: [
      'Fisura ani',
      'Karsinoma rektum',
      'Kolitis amuba',
      'Angiodisplasia kolon',
      'Polip hiperplastik',
    ],
    c: 3,
    e: 'Angiodisplasia merupakan penyebab umum perdarahan GI bawah pada lansia (terutama di sekum/kolon kanan) dan berkaitan dengan stenosis aorta (Sindrom Heyde akibat konsumsi multimer vWF oleh aliran turbulen katup).',
  },
  // 39
  {
    topic: 'Diare Pelancong (Traveler Diarrhea)',
    v: 'Wisatawan laki-laki 30 tahun mengalami 6 kali BAB cair tanpa darah dengan sedikit kram perut 2 hari setelah tiba di daerah pedesaan dan makan salad mentah. Etiologi bakteri tersering penyebab traveler diarrhea akut ini adalah?',
    o: [
      'Enterotoxigenic E. coli',
      'Mycobacterium tuberculosis',
      'Treponema pallidum',
      'Clostridioides difficile',
      'Salmonella typhi',
    ],
    c: 0,
    e: 'ETEC (menghasilkan enterotoksin labil panas LT dan stabil panas ST) merupakan penyebab paling sering diare akut pelancong yang bersifat cair (watery diarrhea); hidrasi oral merupakan terapi utama.',
  },
  // 40
  {
    topic: 'Pencegahan Kekambuhan Ulkus Rektal / Solitary',
    v: 'Perempuan 42 tahun mengeluh sering mengejan lama karena konstipasi, rasa tidak lampias saat BAB, keluar lendir berdarah, dan sensasi penuh di rektum. Kolonoskopi menunjukkan satu ulkus berbatas tegas pada dinding anterior rektum sekitar 7 cm dari tepi anus, dengan biopsi menunjukkan hiperplasia fibromuskular lamina propria tanpa keganasan atau IBD. Kondisi ini adalah?',
    o: [
      'Kanker rektum stadium IV',
      'Penyakit Crohn',
      'Kolitis pseudomembran',
      'Fisura ani',
      'SRUS',
    ],
    c: 4,
    e: 'SRUS berkaitan dengan disinergia dasar panggul/mengejan kronis dan prolaps mukosa rektum; ditangani dengan edukasi tidak mengejan lama, diet serat/pelunak feses, dan biofeedback dasar panggul.',
  },
  // 41
  {
    topic: 'Diare Kronis & Hipertiroidisme',
    v: 'Perempuan 33 tahun datang dengan keluhan peningkatan frekuensi BAB menjadi 4–5 kali sehari selama 3 bulan tanpa darah, nafsu makan meningkat namun berat badan turun 6 kg, disertai berdebar-debar, tangan gemetar, dan benjolan leher yang ikut bergerak saat menelan. Mekanisme utama diare pada kondisi ini adalah?',
    o: [
      'Hipermotilitas tirotoksikosis',
      'Infeksi Shigella kronis',
      'Keganasan kolon',
      'Malabsorpsi gluten',
      'Kolitis iskemik',
    ],
    c: 0,
    e: 'Hipertiroidisme meningkatkan motilitas saluran cerna sehingga waktu transit usus memendek dan menimbulkan diare/hiperdefekasi kronis; terapi definitifnya mengobati hipertiroidisme.',
  },
  // 42
  {
    topic: 'Fistula Ani & Hukum Goodsall',
    v: 'Laki-laki 38 tahun memiliki lubang kecil keluar cairan nanah hilang-timbul di kulit perianal berjarak 2 cm di sisi ANTERIOR garis imajiner transversal anus (arah jam 11). Menurut Hukum Goodsall untuk memprediksi muara internal fistula ani di kanalis ani, jalur traktus fistula tersebut kemungkinan besar?',
    o: [
      'Lurus radial ke kripta anterior',
      'Berhenti di subkutis tanpa muara dalam',
      'Melengkung menuju garis tengah posterior (arah jam 6)',
      'Mengelilingi kolon sigmoid',
      'Menembus kandung kemih',
    ],
    c: 0,
    e: 'Hukum Goodsall: lubang eksternal di anterior garis transversal anus (biasanya < 3 cm) bermuara lurus radial ke kripta anterior terdekat; lubang eksternal di posterior garis transversal umumnya melengkung menuju garis tengah posterior (arah jam 6).',
  },
  // 43
  {
    topic: 'Bakteri Pertumbuhan Berlebih Usus Halus (SIBO)',
    v: 'Laki-laki 58 tahun penderita diabetes melitus lama dengan gastroparesis atau skleroderma datang dengan kembung berat setelah makan, flatulensi, diare kronis, serta lab menunjukkan defisiensi vitamin B12 disertai kadar asam folat serum yang justru TINGGI (bakteri memproduksi folat dan mengonsumsi B12). Kondisi ini adalah?',
    o: [
      'Abses hati',
      'Pankreatitis akut',
      'SIBO',
      'Kolitis ulseratif',
      'Sindrom Gilbert',
    ],
    c: 2,
    e: 'Stasis usus halus (pada DM neuropati, skleroderma, striktur, atau pascaoperasi) memicu pertumbuhan bakteri kolon berlebih di usus halus (SIBO). Terapinya menggunakan antibiotik non-absorbabel seperti Rifaximin.',
  },
  // 44
  {
    topic: 'Diare Infeksius: Campylobacter jejuni & GBS',
    v: 'Laki-laki 26 tahun baru sembuh dari diare berdarah disertai demam setelah menyantap daging unggas setengah matang 2 minggu lalu. Kini ia datang kembali karena kelemahan kedua tungkai yang merambat naik ke lengan disertai hilangnya refleks fisiologis. Bakteri penyebab gastroenteritis pemicu Sindrom Guillain-Barre ini adalah?',
    o: [
      'Vibrio cholerae',
      'Giardia lamblia',
      'Helicobacter pylori',
      'Enterobius vermicularis',
      'Campylobacter jejuni',
    ],
    c: 4,
    e: 'Campylobacter jejuni (terkait unggas mentah/kurang matang) merupakan infeksi saluran cerna pemicu tersering Sindrom Guillain-Barre akibat kemiripan molekuler (molecular mimicry) lipopolisakarida bakteri dengan gangliosida saraf perifer.',
  },
  // 45
  {
    topic: 'Kapan Tidak Memberikan Antibiotik pada Diare Akut',
    v: 'Anak atau dewasa sehat datang dengan diare cair akut 4 kali dalam 24 jam tanpa demam tinggi, tanpa darah/lendir pada feses, tanpa dehidrasi berat, dan bukan dari KLB kolera atau lansia imunokompromais. Tata laksana yang paling rasional adalah?',
    o: [
      'Puasakan selama 3 hari',
      'Berikan kortikosteroid oral',
      'Oralit, Zinc, dan lanjut makan tanpa antibiotik',
      'Berikan antibiotik injeksi',
      'Langsung berikan siprofloksasin dan metronidazol bersama-sama',
    ],
    c: 2,
    e: 'Sebagian besar diare akut cair ringan tanpa demam tinggi atau darah disebabkan virus (rotavirus/norovirus) dan bersifat swasirna; antibiotik tidak bermanfaat bahkan memicu resistensi serta kolitis C. difficile.',
  },
  // 46
  {
    topic: 'Proktitis Radiasi',
    v: 'Laki-laki 69 tahun yang 8 bulan lalu selesai menjalani radioterapi panggul untuk kanker prostat kini mengeluh keluar darah merah segar saat BAB dan tenesmus. Kolonoskopi menunjukkan mukosa rektum pucat dengan banyak telangiektasia rapuh yang mudah berdarah. Diagnosis paling tepat adalah?',
    o: [
      'Proktitis radiasi',
      'Penyakit Celiac',
      'Polip FAP',
      'Fisura ani',
      'Kolitis amuba',
    ],
    c: 0,
    e: 'Riwayat radioterapi panggul (kanker prostat/serviks) diikuti perdarahan rektal beberapa bulan hingga tahun kemudian dengan gambaran telangiektasia mukosa rektum merupakan ciri khas proktopati/proktitis radiasi kronis.',
  },
  // 47
  {
    topic: 'Kanker Anus (SCC Anus)',
    v: 'Perempuan 49 tahun dengan riwayat HIV positif dan infeksi HPV risiko tinggi (serotipe 16) datang dengan benjolan ulseratif nyeri di kanalis ani yang awalnya disangka wasir dan sering berdarah. Biopsi menunjukkan karsinoma sel skuamosa (SCC) anus. Tata laksana utama non-bedah lini pertama (protokol Nigro) untuk SCC anus terlokalisasi adalah?',
    o: [
      'Skleroterapi',
      'Amputasi abdominoperineal langsung pada semua pasien',
      'Salep hidrokortison',
      'Antibiotik oral saja',
      'Kemoradiasi definitif',
    ],
    c: 4,
    e: 'Karsinoma sel skuamosa kanalis ani (sangat terkait HPV 16/18 dan HIV) memiliki respons sangat baik terhadap kemoradiasi definitif (protokol Nigro) sehingga operasi reseksi (APR) hanya dicadangkan sebagai terapi penyelamatan bila gagal atau rekuren.',
  },
  // 48
  {
    topic: 'Diare Akibat Laksatif (Factitious Diarrhea)',
    v: 'Perempuan 28 tahun petugas kesehatan mengeluh diare cair kronis berbulan-bulan dengan hipokalemia, namun seluruh evaluasi infeksi, endoskopi, dan CT scan normal. Pada kolonoskopi, mukosa kolon tampak berwarna kecokelatan gelap menyeluruh menyerupai kulit macan tutul (melanosis coli). Kebiasaan tersembunyi pasien ini adalah?',
    o: [
      'Konsumsi suplemen besi',
      'Sering minum susu',
      'Infeksi Giardia kronis',
      'Penyalahgunaan laksatif kronis',
      'Konsumsi vitamin D berlebihan',
    ],
    c: 3,
    e: 'Melanosis coli (pigmentasi cokelat-hitam mukosa kolon akibat akumulasi lipofusin pada makrofag setelah apoptosis sel epitel) merupakan tanda khas penggunaan laksatif antrakuinon jangka panjang.',
  },
  // 49
  {
    topic: 'Kolitis Mikroskopik',
    v: 'Perempuan 57 tahun mengonsumsi OAINS dan PPI jangka panjang mengeluh diare cair kronis tanpa darah (termasuk malam hari) selama 6 bulan. Hasil kolonoskopi secara makroskopis tampak NORMAL sempurna, namun biopsi acak mukosa kolon menunjukkan peningkatan limfosit intraepitel dan pita kolagen subepitel menebal (> 10 µm). Diagnosis dan obat yang paling efektif menginduksi remisi adalah?',
    o: [
      'Penyakit Crohn; antibiotik',
      'Kolitis mikroskopik; budesonid',
      'IBS; loperamid seumur hidup',
      'Kolitis ulseratif; kolektomi',
      'Kanker kolon; kemoterapi',
    ],
    c: 1,
    e: 'Kolitis mikroskopik khas pada wanita usia paruh baya-lanjut dengan diare cair kronis, endoskopi makroskopis normal, namun terdapat inflamasi limfositik/kolagen pada biopsi. Terapi lini pertamanya adalah menghentikan pemicu (OAINS/PPI/SSRI) dan pemberian Budesonid oral.',
  },
  // 50
  {
    topic: 'Pemeriksaan Darah Samar vs Kolonoskopi pada Lansia',
    v: 'Seorang laki-laki 60 tahun datang dengan hematokezia (BAB darah segar menetes) sejak 2 minggu dan teraba benjolan hemoroid derajat II pada pemeriksaan colok dubur. Mengapa dokter tidak boleh langsung menyimpulkan perdarahan semata dari hemoroid tanpa evaluasi lebih lanjut pada pasien usia ≥ 50 tahun?',
    o: [
      'Harus selalu dilakukan CT kepala dulu',
      'Karsinoma kolorektal bisa tersamar hemoroid',
      'Semua hemoroid pasti berubah menjadi kanker dalam 1 bulan',
      'Hemoroid hanya terjadi pada anak',
      'Hemoroid tidak pernah berdarah',
    ],
    c: 1,
    e: 'Pada pasien usia ≥ 45–50 tahun dengan perdarahan rektal atau perubahan pola BAB, adanya hemoroid tidak menyingkirkan kemungkinan kanker kolorektal sehingga kolonoskopi tetap diperlukan.',
  },
];

export const GEH_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `geh-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `GEH (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
