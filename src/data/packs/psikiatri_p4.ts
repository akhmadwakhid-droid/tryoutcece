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
    topic: 'Gangguan Panik (Panic Disorder) — Serangan Panik Spontan & Terapi',
    v: 'Perempuan 26 tahun datang ke IGD ketakutan hebat karena sejak 1 bulan terakhir sudah 5 kali mengalami serangan mendadak seperti hampir mati: jantung berdebar kencang, sesak tercekik, pusing melayang, keringat dingin, dan takut menjadi gila — memuncak hebat dalam 10 menit lalu mereda dalam 25 menit. Serangan sering muncul tanpa pemicu jelas, disertai kekhawatiran menetap takut serangan berulang. EKG, troponin, dan TSH normal. Diagnosis serta tata laksana jangka panjang dan akutnya adalah?',
    o: [
      'Infark miokard berulang; aspirin dan morfin tiap minggu',
      'Gangguan Panik; terapi pemeliharaan lini pertama SSRI (Sertralin/Escitalopram) + CBT, sedangkan Benzodiazepin hanya penenang singkat sementara menunggu SSRI bekerja 2–4 minggu',
      'Gangguan cemas menyeluruh (GAD)',
      'Fobia spesifik terhadap ruangan',
      'Skizofrenia paranoid; haloperidol',
    ],
    c: 1,
    e: 'Gangguan Panik ditandai serangan panik berulang tidak terduga diikuti >= 1 bulan kecemasan antisipatif atau penghindaran; SSRI + CBT adalah lini pertama definitif dan benzodiazepin dibatasi jangka pendek untuk mencegah ketergantungan.',
  },
  // 02
  {
    topic: 'Agorafobia',
    v: 'Laki-laki 30 tahun sejak 7 bulan terakhir takut dan menghindari naik kereta, masuk pusat perbelanjaan ramai, berdiri di antrean kasir, serta keluar rumah sendirian karena khawatir bila mendadak pingsan atau sesak di tempat umum ia sulit melarikan diri dan tidak ada pertolongan. Tidak ada gejala psikotik. Diagnosis paling tepat adalah?',
    o: [
      'Fobia sosial',
      'Agorafobia',
      'PTSD',
      'OCD',
      'Skizofrenia simpleks',
    ],
    c: 1,
    e: 'Agorafobia adalah ketakutan/penghindaran >= 6 bulan terhadap >= 2 situasi tempat umum/transportasi/antrean karena takut sulit keluar atau tak mendapat pertolongan bila terjadi gejala panik atau memalukan.',
  },
  // 03
  {
    topic: 'Gangguan Cemas Menyeluruh (GAD)',
    v: 'Perempuan 38 tahun sejak 8 bulan terakhir nyaris setiap hari diliputi rasa khawatir berlebihan yang sulit dikendalikan tentang berbagai hal sekaligus (pekerjaan, kesehatan anak, tagihan rumah — "free-floating anxiety"), disertai bahu tegang, mudah lelah, gelisah, mudah tersinggung, dan sulit memulai tidur. Diagnosis dan pilihan terapi lini pertamanya adalah?',
    o: [
      'Gangguan panik; alprazolam seumur hidup',
      'Gangguan Cemas Menyeluruh (GAD); lini pertama SSRI/SNRI (Sertralin, Escitalopram, Venlafaxin, Duloksetin) atau Buspiron + CBT',
      'Fobia spesifik; terapi eksposur',
      'Depresi melankolis; litium',
      'Hipokondriasis murni',
    ],
    c: 1,
    e: 'GAD berlangsung >= 6 bulan dengan kecemasan mengambang bebas multifokus disertai ketegangan otot dan hiperarousal; SSRI, SNRI, buspiron, dan CBT adalah lini pertama.',
  },
  // 04
  {
    topic: 'Gangguan Cemas Sosial (Fobia Sosial) vs Performance-Only',
    v: 'Mahasiswi 21 tahun selama > 1 tahun sangat takut dan menghindari situasi tampil atau berinteraksi dengan orang asing karena khawatir wajah memerah, suara gemetar, lalu dipermalukan atau dinilai bodoh. Terapi lini pertama tipe menyeluruh vs bantuan sesaat hanya untuk kecemasan tampil (pidato/panggung) adalah?',
    o: [
      'Agorafobia; haloperidol 5 mg',
      'Gangguan Cemas Sosial; tipe menyeluruh memakai SSRI/SNRI + CBT eksposur, sedangkan performance-only anxiety dapat dibantu Propranolol 10–40 mg 30–60 menit sebelum tampil',
      'Fobia spesifik hewan; penisilin',
      'Gangguan kepribadian antisosial',
      'Gangguan konversi',
    ],
    c: 1,
    e: 'Social Anxiety Disorder berfokus pada ketakutan evaluasi negatif; SSRI + CBT untuk tipe generalisata, sedangkan beta-blocker (propranolol) prn meredam gejala otonom saat tampil di depan umum.',
  },
  // 05
  {
    topic: 'Fobia Spesifik (Specific Phobia) — Terapi Paling Efektif',
    v: 'Laki-laki 29 tahun sehat mengalami ketakutan hebat tak terkendali setiap melihat jarum suntik atau darah hingga sering hampir pingsan (respons vasovagal) dan terpaksa selalu menunda tes darah meski sadar ketakutannya berlebihan. Terapi psikologis paling efektif adalah?',
    o: [
      'Antipsikotik risperidon 5 tahun',
      'CBT berbasis eksposur bertahap (Systematic Desensitization / Exposure Therapy) + teknik applied tension untuk fobia darah-suntik-luka',
      'Tirah baring di ruang gelap 1 bulan',
      'Litium karbonat',
      'ECT segera',
    ],
    c: 1,
    e: 'Fobia spesifik paling efektif disembuhkan dengan Exposure Therapy (terapi pemaparan bertahap); khusus fobia darah-jarum-luka memakai teknik applied muscle tension untuk mencegah pingsan vasovagal.',
  },
  // 06
  {
    topic: 'Gangguan Obsesif-Kompulsif (OCD) — Klinis & Tata Laksana',
    v: 'Perempuan 26 tahun datang dengan kulit tangan lecet karena selama 8 bulan mencuci tangan dengan sabun 50 kali sehari (> 3 jam/hari). Ia terus diserang pikiran mengganggu bahwa tangannya terkontaminasi kuman meski sadar pikiran itu berlebihan dan berasal dari dirinya (egodistonik), namun sangat cemas jika tidak mencuci. Diagnosis dan terapi baku emasnya adalah?',
    o: [
      'Gangguan kepribadian anankastik (OCPD)',
      'Gangguan Obsesif-Kompulsif (OCD); CBT Exposure and Response Prevention (ERP) + SSRI dosis lebih tinggi/evaluasi 8–12 minggu (atau Klomipramin lini kedua)',
      'Skizofrenia paranoid',
      'Fobia spesifik sabun',
      'Gangguan konversi',
    ],
    c: 1,
    e: 'OCD ditandai obsesi egodistonik dan kompulsi ritualistik untuk meredakan cemas sementara; terapi paling efektif adalah kombinasi CBT-ERP dan SSRI (atau TCA klomipramin).',
  },
  // 07
  {
    topic: 'Body Dysmorphic Disorder (Gangguan Dismorfik Tubuh)',
    v: 'Perempuan 23 tahun berwajah normal datang ke klinik bedah plastik karena yakin bentuk hidungnya sangat bengkok menjijikkan sehingga bercermin 4 jam sehari dan menolak kuliah padahal teman-temannya melihat hidungnya normal. Tindakan paling tepat adalah?',
    o: [
      'Lakukan operasi rinoplasti berulang sampai puas',
      'Diagnosis Body Dysmorphic Disorder (BDD); hindari bedah kosmetik tidak perlu dan rujuk untuk CBT + SSRI',
      'Diagnosis akromegali',
      'Berikan haloperidol 15 mg/hari saja',
      'Ejek pasien agar tidak percaya diri',
    ],
    c: 1,
    e: 'Pasien BDD umumnya tidak puas pascaoperasi kosmetik dan keluhannya berpindah tempat; penanganannya adalah CBT dan SSRI.',
  },
  // 08
  {
    topic: 'Trikotilomania (Hair-Pulling Disorder)',
    v: 'Mahasiswi 20 tahun datang dengan kebotakan tidak merata berambut patah berbagai panjang di puncak kepala tanpa peradangan jamur kulit kepala. Ia mengaku sejak 1 tahun mencabuti rambutnya satu per satu saat stres; tegang sebelumnya lalu lega setelah rambut tercabut. Diagnosis gangguan ini adalah?',
    o: [
      'Tinea kapitis (kerion)',
      'Trikotilomania (terapi utamanya Habit Reversal Training / HRT)',
      'Alopesia androgenetik',
      'Gangguan konversi',
      'Skizofrenia hebefrenik',
    ],
    c: 1,
    e: 'Trikotilomania adalah perilaku berulang mencabut rambut sendiri yang termasuk spektrum OCD; Habit Reversal Training adalah terapi perilaku pilihan utama.',
  },
  // 09
  {
    topic: 'Gangguan Stres Pascatrauma (PTSD) vs Gangguan Stres Akut (ASD)',
    v: 'Dua bulan setelah selamat dari kecelakaan bus maut, laki-laki 32 tahun masih mengalami mimpi buruk, flashbacks seakan-akan berada di dalam bus setiap mendengar suara rem, menghindari jalan raya, mati rasa emosional, dan selalu kaget berlebihan. Mengapa diagnosisnya kini PTSD dan bukan Gangguan Stres Akut?',
    o: [
      'PTSD selalu baru muncul 10 tahun setelah trauma',
      'Gejala pascatrauma berat sudah menetap MELEBIHI 1 BULAN pascatrauma (sedangkan bila 3 hari s.d. <= 1 bulan disebut Gangguan Stres Akut / ASD)',
      'Pada ASD tidak pernah ada mimpi buruk',
      'PTSD tidak bisa diterapi psikoterapi',
      'Karena usia pasien > 30 tahun',
    ],
    c: 1,
    e: 'Batas durasi ASD vs PTSD adalah 1 bulan (4 minggu) pascapaparan trauma mengancam nyawa/kekerasan seksual; terapi lini pertama PTSD adalah Trauma-Focused CBT/EMDR dan SSRI.',
  },
  // 10
  {
    topic: 'Prazosin untuk Mimpi Buruk pada PTSD',
    v: 'Veteran 35 tahun terdiagnosis PTSD sedang menjalani CBT-trauma dan Sertralin, tetapi masih sering terbangun tengah malam berkeringat dan jantung berdebar akibat mimpi buruk traumatik nyata. Obat tambahan penghambat alfa-1 adrenergik sentral yang paling khas meredakan mimpi buruk PTSD adalah?',
    o: [
      'Amitriptilin 150 mg',
      'Prazosin (antagonis alfa-1 adrenergik yang menekan lonjakan noradrenergik pemicu mimpi buruk REM)',
      'Haloperidol IM',
      'Metilfenidat malam',
      'Kafein dosis tinggi',
    ],
    c: 1,
    e: 'Prazosin secara khusus efektif menurunkan frekuensi dan intensitas trauma-related nightmares pada PTSD (pantau hipotensi ortostatik dosis awal).',
  },
  // 11
  {
    topic: 'Gangguan Penyesuaian (Adjustment Disorder)',
    v: 'Laki-laki 27 tahun sejak di-PHK 6 minggu lalu merasa sedih, cemas, dan kurang bersemangat melamar kerja baru (distres melebihi kewajaran), namun tidak memenuhi kriteria Depresi Mayor penuh maupun PTSD. Diagnosis yang paling tepat adalah?',
    o: [
      'PTSD',
      'Gangguan penyesuaian (Adjustment Disorder — muncul <= 1–3 bulan pascastresor non-katastrofik dan mereda <= 6 bulan setelah stresor usai/adaptasi)',
      'Episode depresif berat',
      'Gangguan panik',
      'Distimia',
    ],
    c: 1,
    e: 'Gangguan penyesuaian timbul sebagai reaksi maladaptif terhadap stresor kehidupan (PHK, putus cinta, pindah kota) tanpa memenuhi ambang gangguan mood atau cemas spesifik lain.',
  },
  // 12
  {
    topic: 'Gangguan Somatisasi (Somatic Symptom Disorder)',
    v: 'Perempuan 35 tahun selama > 3 tahun berpindah ke 8 rumah sakit mengeluhkan beragam gejala fisik nyata (sakit kepala, kembung-diare, nyeri pinggang, pegal sendi, lemas). Semua hasil lab, endoskopi, dan MRI normal, tetapi ia tetap sangat cemas mencari pengobatan tanpa berpura-pura. Diagnosisnya adalah?',
    o: [
      'Malingering',
      'Gangguan Somatisasi / Gangguan Gejala Somatik (Somatic Symptom Disorder)',
      'Gangguan Konversi',
      'Hipokondriasis murni (minimal gejala fisik)',
      'Fobia spesifik dokter',
    ],
    c: 1,
    e: 'Gangguan Somatisasi ditandai keluhan fisik multipel nyata dan distres/perilaku mencari pengobatan berlebihan meski tanpa temuan organik yang menjelaskan.',
  },
  // 13
  {
    topic: 'Hipokondriasis (Illness Anxiety Disorder)',
    v: 'Laki-laki 33 tahun membawa hasil tes HIV, CT kepala, dan foto toraks normal, namun tetap yakin tahi lalat kecil biasa atau kedutan pipinya adalah tanda awal kanker otak ganas atau HIV yang belum terdeteksi, tanpa keluhan nyeri fisik berat. Diagnosisnya adalah?',
    o: [
      'Gangguan somatisasi multipel',
      'Hipokondriasis (Illness Anxiety Disorder — preokupasi takut/yakin mengidap penyakit serius >= 6 bulan dengan gejala somatik minimal/tidak ada)',
      'Gangguan konversi',
      'Skizofrenia katatonik',
      'Factitious disorder',
    ],
    c: 1,
    e: 'Hipokondriasis / Illness Anxiety Disorder berfokus pada ketakutan/keyakinan menderita penyakit medis fatal tanpa keluhan somatik berat dan tetap menetap meski evaluasi medis negatif.',
  },
  // 14
  {
    topic: 'Gangguan Konversi (Functional Neurological Symptom Disorder)',
    v: 'Perempuan 22 tahun mendadak tidak bisa melihat kedua matanya ("buta mendadak") atau mendadak lumpuh kedua kaki beberapa jam setelah tunangannya membatalkan pernikahan. Ia tampak relatif tenang ("la belle indifference"), refleks pupil normal isokor, refleks patella normal, dan MRI otak normal. Diagnosisnya adalah?',
    o: [
      'Stroke batang otak akut',
      'Gangguan Konversi (Gangguan Gejala Neurologis Fungsional — defisit sensorik/motorik mendadak tak sesuai anatomi saraf pascastresor tanpa dibuat sadar)',
      'Hipokondriasis',
      'Malingering',
      'Glaukoma akut',
    ],
    c: 1,
    e: 'Gangguan konversi menimbulkan defisit neurologis fungsional (buta, bisu, lumpuh, kejang non-epileptik) yang tidak sesuai jalur neuroanatomi dan terjadi di luar kesadaran pasien.',
  },
  // 15
  {
    topic: 'Factitious Disorder (Sindrom Munchausen) vs Malingering',
    v: 'Perempuan 27 tahun berkali-kali masuk IGD dengan hipoglikemia berat misterius. Ternyata ia SENGAJA menyuntikkan insulin sendiri secara diam-diam demi mendapatkan perawatan dan simpati medis sebagai pasien, tanpa ada klaim asuransi, uang, atau penghindaran hukum. Perbedaan kondisi ini dengan Malingering adalah?',
    o: [
      'Malingering bertujuan internal psikologis; Factitious demi uang asuransi',
      'Factitious Disorder (Munchausen) sengaja memalsukan sakit demi peran pasien (tujuan INTERNAL psikologis), sedangkan Malingering sengaja berpura-pura sakit demi keuntungan EKSTERNAL nyata (uang asuransi, cuti kerja, obat narkotik, lolos hukum)',
      'Keduanya terjadi secara tidak sadar',
      'Factitious sama dengan hipokondriasis',
      'Malingering diobati antipsikotik dosis tinggi',
    ],
    c: 1,
    e: 'Factitious Disorder = produksi gejala sadar untuk motivasi internal psikologis memainkan peran sakit; Malingering = produksi gejala sadar demi keuntungan eksternal konkret (materi/hukum).',
  },
  // 16
  {
    topic: 'Amnesia Disosiatif vs Fuga Disosiatif',
    v: 'Laki-laki 34 tahun ditemukan polisi bingung di terminal kota lain berjarak 400 km dari rumahnya. Pemeriksaan medis dan CT kepala normal, ia bisa berbicara lancar, tetapi tidak ingat nama, alamat, maupun cara ia tiba di kota itu setelah bangkrut 2 hari lalu. Diagnosisnya adalah?',
    o: [
      'Delirium akut',
      'Fuga Disosiatif (Amnesia Disosiatif dengan Fuga — lupa identitas/memori pribadi pascastresor berat disertai perjalanan terarah menjauh dari rumah)',
      'Penyakit Alzheimer lanjut',
      'Epilepsi absans',
      'Sindrom Korsakoff',
    ],
    c: 1,
    e: 'Fuga disosiatif menggabungkan amnesia disosiatif (kehilangan memori otobiografis penting) dengan perjalanan mendadak meninggalkan lingkungan asal.',
  },
  // 17
  {
    topic: 'Gangguan Depersonalisasi / Derealisasi',
    v: 'Mahasiswi 21 tahun yang kurang tidur dan stres berat mengeluh selama 2 minggu merasa seperti "keluar dari tubuhnya melihat diri sendiri dari luar seperti robot", namun ia SADAR penuh sensasi itu tidak nyata (uji realitas utuh, bukan dikendalikan alien). Diagnosisnya adalah?',
    o: [
      'Skizofrenia paranoid',
      'Gangguan Depersonalisasi / Derealisasi',
      'Gangguan identitas disosiatif',
      'Gangguan waham menetap',
      'Fuga disosiatif',
    ],
    c: 1,
    e: 'Depersonalisasi (terasa asing terhadap diri/tubuh sendiri) dan derealisasi (lingkungan terasa tak nyata) memiliki ciri kunci bahwa reality testing tetap utuh.',
  },
  // 18
  {
    topic: 'Pembatasan Durasi Benzodiazepin pada Gangguan Kecemasan',
    v: 'Mengapa pemberian Benzodiazepin (Alprazolam, Diazepam, Lorazepam) pada pasien Gangguan Panik atau GAD sebaiknya hanya dibatasi sementara (< 2–4 minggu) sambil menunggu SSRI/CBT bekerja?',
    o: [
      'Benzodiazepin tidak bekerja pada hari pertama',
      'Penggunaan > 4 minggu berisiko tinggi menimbulkan toleransi, ketergantungan, gejala putus obat (rebound anxiety hingga kejang), gangguan memori, serta risiko jatuh pada lansia',
      'Benzodiazepin menyebabkan agranulositosis 50%',
      'Benzodiazepin lebih mahal daripada MRI',
      'Benzodiazepin memicu diabetes',
    ],
    c: 1,
    e: 'Benzodiazepin efektif meredakan kecemasan akut dengan cepat, tetapi pemakaian kronis menimbulkan toleransi, adiksi, sindrom putus obat berbahaya, dan penurunan kewaspadaan/jatuh.',
  },
  // 19
  {
    topic: 'Benzodiazepin Aman pada Sirosis Hati ("LOT" Drugs)',
    v: 'Pasien sirosis hati dekompensata mengalami agitasi/cemas akut atau putus alkohol yang memerlukan benzodiazepin sementara. Tiga benzodiazepin paling aman pada gagal hati/lansia karena hanya mengalami glukuronidasi langsung tanpa metabolit aktif hati adalah?',
    o: [
      'Diazepam, Klordiazepoksid, Flurazepam',
      'Lorazepam, Oxazepam, dan Temazepam ("LOT")',
      'Alprazolam dan Midazolam dosis tinggi',
      'Fenobarbital IV',
      'Klorpromazin',
    ],
    c: 1,
    e: 'Akronim LOT (Lorazepam, Oxazepam, Temazepam) dimetabolisme langsung lewat konjugasi glukuronida tanpa fase I CYP450 hati sehingga tidak menumpuk pada penyakit hati kronis.',
  },
  // 20
  {
    topic: 'Kejang Non-Epileptik Psikogenik (PNES) vs Epilepsi Sejati',
    v: 'Perempuan 24 tahun dibawa ke IGD karena "kejang kelojotan" 20 menit setelah dimarahi atasan. Saat diperiksa: kedua mata tertutup rapat melawan saat dibuka, kepala menggeleng kanan-kiri, gerakan panggul pelvic thrusting asinkron, tidak tergigit lidah, tidak ada bingung pascakejang, dan video-EEG normal. Diagnosis dan penanganannya adalah?',
    o: [
      'Status epileptikus refrakter; intubasi dan propofol ICU',
      'Kejang Non-Epileptik Psikogenik (PNES / gangguan konversi); hentikan eskalasi antiepilepsi tak perlu, validasi empatik bahwa gejala nyata akibat stres saraf (bukan kerusakan listrik epilepsi), dan rujuk CBT',
      'Malingering; usir dari IGD',
      'Tetani hipokalsemia',
      'Distonia haloperidol',
    ],
    c: 1,
    e: 'PNES adalah manifestasi gangguan konversi yang dibedakan dari epilepsi melalui mata tertutup rapat melawan pemeriksa, gerak asinkron/pelvic thrusting, tidak ada post-ictal confusion, dan video-EEG normal saat serangan.',
  },
  // 21
  {
    topic: 'Membedakan OCD dengan Gangguan Kepribadian Obsesif-Kompulsif (OCPD)',
    v: 'Akuntan pria 39 tahun sangat perfeksionis, kaku aturan, menyusun meja dengan penggaris, dan gila kerja. Namun ia TIDAK memiliki obsesi intrusif menyiksa maupun ritual cuci tangan, dan ia justru merasa sifat perfeksionisnya itu BENAR dan unggul (egosintonik). Diagnosis yang tepat adalah?',
    o: [
      'OCD berat',
      'Gangguan Kepribadian Obsesif-Kompulsif / Anankastik (OCPD)',
      'Skizofrenia paranoid',
      'GAD',
      'Trikotilomania',
    ],
    c: 1,
    e: 'OCD ditandai obsesi-kompulsi egodistonik yang menyiksa pasien, sedangkan OCPD merupakan sifat kepribadian kaku perfeksionis menetap yang egosintonik.',
  },
  // 22
  {
    topic: 'Hoarding Disorder (Gangguan Penimbunan Barang)',
    v: 'Laki-laki 58 tahun menumpuk koran lama, kardus rusak, dan kantong plastik hingga memenuhi seluruh kamar dan lorong rumahnya. Setiap kali anaknya mencoba membuang barang rusak tersebut, pasien marah dan sangat cemas merasa suatu saat akan dibutuhkan. Diagnosis gangguan ini adalah?',
    o: [
      'Gangguan dismorfik tubuh',
      'Hoarding Disorder (Gangguan Penimbunan)',
      'Gangguan penyesuaian',
      'Agorafobia',
      'Skizofrenia katatonik',
    ],
    c: 1,
    e: 'Hoarding disorder ditandai kesulitan persisten membuang benda tanpa nilai disertai distres hebat saat mencoba membuangnya hingga menumpuk mengganggu fungsi hunian aman.',
  },
  // 23
  {
    topic: 'Serangan Panik vs Feokromositoma / Hipertiroidisme',
    v: 'Seorang pasien datang dengan episode berdebar, keringat deras, dan sakit kepala berdenyut hebat disertai lonjakan tekanan darah paroksismal hingga 220/130 mmHg lalu turun kembali ke 110/70 mmHg sejam kemudian. Penyakit medis yang wajib disingkirkan sebelum mendiagnosis Gangguan Panik adalah?',
    o: [
      'Osteoartritis lutut',
      'Feokromositoma (cek metanefrin plasma/urin 24 jam!) serta hipertiroidisme, aritmia SVT, dan hipoglikemia',
      'Katarak senilis',
      'Rinitis alergi',
      'Batu empedu tenang',
    ],
    c: 1,
    e: 'Trias feokromositoma (nyeri kepala episodik, diaforesis, palpitasi + hipertensi paroksismal) dan tirotoksikosis sangat menyerupai serangan panik.',
  },
  // 24
  {
    topic: 'Gangguan Ansietas Perpisahan (Separation Anxiety Disorder)',
    v: 'Anak perempuan 8 tahun sejak 3 bulan terakhir setiap pagi hari sekolah menangis hebat, muntah, mengeluh sakit perut, memeluk kaki ibunya menolak dilepas ke sekolah, dan takut ibunya celaka saat terpisah — namun ceria bebas keluhan saat hari libur di rumah. Diagnosisnya adalah?',
    o: [
      'Apendisitis akut',
      'Gangguan Ansietas Perpisahan (Separation Anxiety Disorder)',
      'Fobia sosial',
      'Autisme berat',
      'Skizofrenia anak',
    ],
    c: 1,
    e: 'Separation Anxiety Disorder berlangsung >= 4 minggu pada anak dengan kecemasan ekstrem berpisah dari figur lekat utama, sering berupa keluhan somatik menjelang masuk sekolah.',
  },
  // 25
  {
    topic: 'Mutisme Selektif (Selective Mutism)',
    v: 'Anak perempuan 6 tahun lancar berbicara cerewet di rumah bersama keluarga, namun selama 4 bulan penuh di sekolah tidak pernah mengeluarkan sepatah kata pun kepada guru atau teman (kemampuan bahasa normal, bukan gagap/autisme). Diagnosisnya adalah?',
    o: [
      'Afasia Broca',
      'Mutisme Selektif',
      'Skizofrenia katatonik',
      'Tuli kongenital',
      'Disabilitas intelektual',
    ],
    c: 1,
    e: 'Mutisme selektif adalah kegagalan konsisten berbicara di situasi sosial spesifik (seperti sekolah) >= 1 bulan meski fasih berbicara di rumah, erat berkaitan dengan kecemasan sosial.',
  },
  // 26
  {
    topic: 'Profil Farmakologi Buspiron pada GAD',
    v: 'Mengapa Buspiron (agonis parsial 5-HT1A) sering dipilih untuk pasien GAD kronis dengan riwayat ketergantungan zat, namun tidak cocok sebagai obat penyelamat serangan panik mendadak?',
    o: [
      'Buspiron sangat adiktif seperti alprazolam',
      'Buspiron non-adiktif dan non-sedatif, tetapi memiliki onset lambat 2–4 minggu sehingga harus diminum rutin setiap hari dan tidak efektif diminum seperlunya (prn) atau untuk serangan panik akut',
      'Buspiron bekerja dalam 5 menit',
      'Buspiron adalah antipsikotik kuat',
      'Buspiron diminum sebulan sekali',
    ],
    c: 1,
    e: 'Buspiron unggul karena tidak menyebabkan sedasi, ketergantungan, atau sindrom putus obat, namun membutuhkan pemakaian harian 2–4 minggu untuk efek anxiolitik pada GAD.',
  },
  // 27
  {
    topic: 'PANDAS (OCD & Tic Awitan Akut Pasca-Infeksi Streptokokus)',
    v: 'Anak laki-laki 8 tahun mendadak dalam 48 jam mengalami obsesi kontaminasi berat dan gerakan tic motorik 2 minggu setelah faringitis eksudatif Streptococcus grup A (ASO meningkat tajam). Sindrom autoimun pediatrik ini disebut?',
    o: [
      'Sindrom Rett',
      'PANDAS (Pediatric Autoimmune Neuropsychiatric Disorders Associated with Streptococcal Infections)',
      'Sindrom Down',
      'Sindrom Kallmann',
      'Enuresis primer',
    ],
    c: 1,
    e: 'PANDAS adalah munculnya gejala OCD dan/atau tic secara mendadak dan dramatis pasca-infeksi Streptococcus beta-hemolitikus grup A akibat reaksi silang antibodi di ganglia basalis.',
  },
  // 28
  {
    topic: 'Hidroksizin sebagai Alternatif Anxiolitik Non-Adiktif Jangka Pendek',
    v: 'Untuk pasien dengan kecemasan akut ringan-sedang sementara menunggu antidepresan bekerja tanpa ingin meresepkan benzodiazepin, antihistamin generasi I yang disetujui sebagai anxiolitik non-adiktif adalah?',
    o: [
      'Diazepam IV',
      'Hidroksizin (antagonis H1 dengan efek anxiolitik cepat dan tanpa potensi adiksi)',
      'Metilfenidat',
      'Klozapin',
      'Litium',
    ],
    c: 1,
    e: 'Hidroksizin efektif meredakan kecemasan jangka pendek tanpa risiko ketergantungan benzodiazepin (perlu kewaspadaan kantuk dan efek antikolinergik pada lansia).',
  },
  // 29
  {
    topic: 'Sindrom Ganser ("Approximate Answers")',
    v: 'Seorang tahanan yang menunggu sidang pidana tampak berkabut kesadarannya dan selalu memberi jawaban meleset tipis ("approximate answers / vorbeireden"), misalnya 2 + 2 = 5 dan warna salju = hitam. Fenomena disosiatif ini disebut?',
    o: [
      'Sindrom Capgras',
      'Sindrom Ganser',
      'Sindrom Meigs',
      'Sindrom Serotonin',
      'Sindrom Cotard',
    ],
    c: 1,
    e: 'Sindrom Ganser khas dengan jawaban mendekati salah (vorbeireden), kesadaran berkabut, gejala konversi, dan stresor berat.',
  },
  // 30
  {
    topic: 'EMDR sebagai Psikoterapi Lini Pertama PTSD',
    v: 'Selain Trauma-Focused CBT, modalitas psikoterapi tervalidasi internasional yang menempati lini pertama untuk memproses memori trauma pada PTSD menggunakan stimulasi bilateral (gerakan mata/ketukan) adalah?',
    o: [
      'ECT tanpa anestesi',
      'EMDR (Eye Movement Desensitization and Reprocessing)',
      'Psikoanalisis 10 tahun',
      'Terapi insulin koma',
      'Hipnosis paksa massal',
    ],
    c: 1,
    e: 'Trauma-Focused CBT dan EMDR merupakan dua psikoterapi paling kuat bukti ilmiahnya sebagai lini pertama terapi PTSD.',
  },
  // 31
  {
    topic: 'Psychological First Aid (PFA) vs Debriefing Paksa Pasca Bencana',
    v: 'Sehari setelah gempa bumi besar, langkah dukungan psikososial awal yang DIANJURKAN bagi penyintas di pengungsian (dan apa yang harus DIHINDARI karena terbukti berpotensi memperburuk PTSD) adalah?',
    o: [
      'Paksa semua penyintas menceritakan ulang detail trauma mengerikan dalam satu sesi wajib di hari ke-1',
      'Berikan Psychological First Aid (PFA: pastikan rasa aman, kebutuhan dasar, dengarkan empatik TANPA memaksa menceritakan detail trauma, dan hindari benzodiazepin rutin)',
      'Beri alprazolam untuk seluruh pengungsi 6 bulan',
      'Isolasi semua penyintas di ruang gelap',
      'Hipnosis massal hari pertama',
    ],
    c: 1,
    e: 'Critical Incident Stress Debriefing paksa satu sesi dan benzodiazepin dini tidak dianjurkan; Psychological First Aid (PFA) adalah standar WHO pascabencana.',
  },
  // 32
  {
    topic: 'Manajemen Pasien Gangguan Gejala Somatik di Layanan Primer',
    v: 'Bagaimana strategi paling tepat bagi dokter layanan primer menangani pasien Gangguan Somatisasi yang terus kembali mengeluh nyeri berpindah-pindah meski hasil lab/MRI berulang normal?',
    o: [
      'Katakan sakitnya hanya bohong lalu tolak pasien',
      'Jadwalkan kunjungan kontrol singkat TERATUR tiap 2–4 minggu dengan SATU dokter tetap, pemeriksaan fisik terfokus tanpa mengulang tes invasif tak perlu, validasi keluhan nyata, dan arahkan ke CBT',
      'Lakukan CT scan ulang setiap bulan sesuai permintaan pasien',
      'Berikan analgesik morfin rutin',
      'Lakukan laparoskopi diagnostik berulang',
    ],
    c: 1,
    e: 'Kontrol terjadwal rutin dengan satu dokter mencegah "doctor shopping" dan pemeriksaan invasif/bedah iatrogenik yang tidak perlu.',
  },
  // 33
  {
    topic: 'Pregabalin sebagai Terapi Alternatif GAD',
    v: 'Selain SSRI/SNRI dan Buspiron pada GAD, obat modulator kanal kalsium presinaptik yang efektif meredakan kecemasan psikis maupun somatik dengan onset relatif cepat dalam 1 minggu adalah?',
    o: [
      'Fenitoin 300 mg',
      'Pregabalin',
      'Karbamazepin',
      'Etosuksimid',
      'Metilfenidat',
    ],
    c: 1,
    e: 'Pregabalin disetujui sebagai salah satu pilihan efektif pada GAD terutama bila disertai nyeri neuropatik atau tidak toleran SSRI.',
  },
  // 34
  {
    topic: 'Serangan Panik Nokturnal vs Sleep Terror (Night Terror)',
    v: 'Bagaimana membedakan serangan panik nokturnal dengan Sleep Terror pada anak yang duduk menjerit ketakutan dengan tanda otonom hebat pada sepertiga awal tidur malam?',
    o: [
      'Pada Sleep Terror anak langsung sadar penuh dan ingat detail mimpi',
      'Pada serangan panik nokturnal pasien terbangun SADAR PENUH mengingat ketakutan fisiknya; pada Sleep Terror (NREM N3) anak sulit ditenangkan lalu kembali tidur dengan AMNESIA TOTAL keesokan paginya',
      'Sleep Terror terjadi saat tidur REM subuh',
      'Sleep Terror selalu berkembang menjadi skizofrenia',
      'Keduanya sama persis',
    ],
    c: 1,
    e: 'Sleep terror terjadi di tidur gelombang lambat (NREM awal malam) dengan amnesia keesokan hari, berbeda dari mimpi buruk (REM akhir malam) dan serangan panik nokturnal (bangun sadar penuh).',
  },
  // 35
  {
    topic: 'Mekanisme Pertahanan Ego: Formasi Reaksi & Undoing',
    v: 'Seorang pasien OCD mengulang kalimat tertentu dalam hati untuk membatalkan pikiran agresifnya, sedangkan orang yang diam-diam sangat membenci rekannya justru bersikap manis memeluknya berlebihan. Kedua mekanisme pertahanan itu berturut-turut adalah?',
    o: [
      'Proyeksi dan regresi',
      'Undoing (membatalkan pikiran/tindakan simbolik) dan Reaction Formation (mengubah impuls menjadi perilaku berlawanan ekstrem)',
      'Sublimasi dan humor',
      'Splitting dan denial',
      'Intelektualisasi dan supresi',
    ],
    c: 1,
    e: 'Undoing dan isolation of affect khas pada OCD; Reaction Formation mengubah impuls yang tak diterima menjadi sikap berlawanan ekstrem.',
  },
  // 36
  {
    topic: 'Penanganan Klaustrofobia Sesaat Saat Pemeriksaan MRI',
    v: 'Seorang pasien dengan fobia spesifik ruang sempit (klaustrofobia) panik hebat saat masuk mesin MRI kepala hari ini. Opsi praktis yang aman untuk membantu penyelesaian MRI hari itu adalah?',
    o: [
      'Beri fluoksetin pagi itu agar 15 menit kemudian langsung sembuh',
      'Benzodiazepin dosis tunggal kerja pendek (mis. Lorazepam 0,5–1 mg oral 30–60 menit pra-MRI dengan pendamping pulang) atau mesin Open MRI',
      'Anestesi umum intubasi rutin pada semua kasus',
      'Ikat paksa pasien di dalam mesin tanpa obat',
      'Batalkan MRI selamanya',
    ],
    c: 1,
    e: 'Dosis tunggal benzodiazepin oral kerja pendek efektif untuk fobia spesifik situasional sesaat (seperti MRI atau penerbangan sekali waktu) disertai peringatan tidak menyetir.',
  },
  // 37
  {
    topic: 'Munchausen Syndrome by Proxy (Factitious Disorder Imposed on Another)',
    v: 'Bayi 10 bulan berulang kali masuk IGD dengan hipoglikemia dan diare misterius hanya saat dijaga berdua oleh ibunya, dan membaik setiap kali diawasi penuh perawat. Tes mendeteksi zat asing pada ASI botol pemberian ibu. Prioritas tindakan dokter adalah?',
    o: [
      'Pulangkan bayi berdua dengan ibu agar ibu tidak tersinggung',
      'Tangani sebagai KEKERASAN ANAK BERAT (Factitious Disorder Imposed on Another): lindungi & pisahkan bayi dalam pengawasan staf penuh serta laporkan segera ke tim perlindungan anak/berwajib',
      'Beri antibiotik saja tanpa memisahkan bayi',
      'Diagnosis gangguan konversi pada bayi',
      'Beri haloperidol pada bayi',
    ],
    c: 1,
    e: 'Munchausen by Proxy merupakan kekerasan anak berisiko mortalitas tinggi; keselamatan anak dan pelaporan perlindungan anak adalah kewajiban hukum dan etik utama.',
  },
  // 38
  {
    topic: 'OCD "Harm Obsessions" vs Niat Kekerasan / Psikosis',
    v: 'Laki-laki 29 tahun sangat ketakutan menyentuh pisau dapur karena muncul pikiran intrusif ngeri membayangkan ia menyakiti istrinya yang sangat disayanginya, disertai ritual berdoa berhitung dalam hati untuk menetralkan pikiran itu. Penilaian dan terapi yang tepat adalah?',
    o: [
      'Ia pasti psikotik pembunuh dan harus ditahan',
      'Ini adalah OBSESI EGODISTONIK pada OCD (pasien sangat takut pikiran tersebut tanpa niat atau keinginan nyata melakukannya); tangani dengan edukasi penenangan, CBT-ERP, dan SSRI',
      'Ia psikopat antisosial',
      'Ia mengalami halusinasi olfaktorik',
      'Ia menderita gangguan konversi',
    ],
    c: 1,
    e: 'Harm obsessions bersifat egodistonik (menimbulkan ketakutan/jijik hebat pada penderita OCD tanpa impuls kekerasan sejati), sangat berbeda dari waham perintah psikotik atau perilaku antisosial.',
  },
  // 39
  {
    topic: 'Fibromialgia & Terapi Modulator Nyeri Sentral',
    v: 'Perempuan 41 tahun mengalami nyeri otot pegal menyeluruh di kedua sisi tubuh atas dan bawah pinggang selama > 6 bulan, mudah lelah, tidur tidak nyenyak, dan gangguan konsentrasi; LED, CRP, ANA, RF, dan CK normal. Terapi komprehensif pilihan untuk Fibromialgia adalah?',
    o: [
      'Prednison dosis tinggi dan morfin IV',
      'Edukasi, olahraga aerobik bertahap, CBT, serta Duloksetin (SNRI), Pregabalin, atau Amitriptilin dosis rendah malam hari',
      'Antibiotik siprofloksasin 3 bulan',
      'Haloperidol IM',
      'Operasi sendi multipel',
    ],
    c: 1,
    e: 'Fibromialgia adalah sindrom nyeri sentral kronis dengan hasil laboratorium inflamasi normal; kombinasi olahraga aerobik, CBT, dan Duloksetin/Pregabalin/Amitriptilin paling efektif.',
  },
  // 40
  {
    topic: 'Hiperventilasi Psikogenik pada Serangan Panik (Tetani Alkalosis)',
    v: 'Remaja 19 tahun pascastres datang dengan napas cepat dalam 34×/menit, kesemutan perioral dan jari, serta spasme karpopedal tangan. SpO₂ 100%, foto toraks dan GDS normal. Mekanisme dan penanganan amannya adalah?',
    o: [
      'Hipoksia berat; intubasi segera',
      'Alkalosis respiratorik akibat hiperventilasi menurunkan kalsium terionisasi bebas darah sementara; tenangkan dan latih pernapasan lambat diafragma (jangan menutup wajah dengan kantong rapat sebelum menyingkirkan hipoksia/penyakit kardiopulmoner!)',
      'Asidosis metabolik; natrium bikarbonat',
      'Keracunan organofosfat; atropin',
      'Status epileptikus; fenitoin',
    ],
    c: 1,
    e: 'Hiperventilasi membuang CO₂ memicu alkalosis respiratorik yang meningkatkan ikatan Ca²⁺ dengan albumin sehingga Ca²⁺ bebas turun dan memicu parestesia serta spasme karpopedal.',
  },
  // 41
  {
    topic: 'Gangguan Trans dan Kesurupan (Trance and Possession Disorder)',
    v: 'Siswi 16 tahun setelah tekanan ujian mendadak berteriak suara berubah mengaku dikuasai roh leluhur selama 45 menit di luar kesadaran biasanya lalu kelelahan dan tidak ingat penuh kejadiannya; di luar episode itu normal tanpa psikosis. Diagnosis PPDGJ-III paling tepat adalah?',
    o: [
      'Skizofrenia paranoid',
      'Gangguan trans dan kesurupan (gangguan disosiatif)',
      'Epilepsi mioklonik',
      'Distonia akut',
      'Gangguan bipolar tipe I',
    ],
    c: 1,
    e: 'Gangguan trans dan kesurupan ditandai hilangnya penghayatan identitas dan kesadaran sekitar secara involunter sementara (sering dipicu stres psikososial/faktor sosiokultural) tanpa psikosis primer.',
  },
  // 42
  {
    topic: 'Klomipramin untuk OCD Resisten SSRI',
    v: 'Pasien OCD berat gagal merespons dua jenis SSRI dosis maksimal selama 12 minggu masing-masing ditambah CBT-ERP. Antidepresan golongan TCA penghambat reuptake serotonin paling poten yang menjadi pilihan klasik lini kedua OCD adalah?',
    o: [
      'Bupropion',
      'Klomipramin (pantau EKG dan efek antikolinergik khas TCA)',
      'Haloperidol tunggal',
      'Buspiron',
      'Alprazolam',
    ],
    c: 1,
    e: 'Klomipramin memiliki efektivitas sangat tinggi pada OCD refrakter SSRI (namun di lini kedua karena efek samping antikolinergik dan kardiotoksisitas TCA lebih tinggi dibanding SSRI).',
  },
  // 43
  {
    topic: 'Tanda Hoover (Hoover Sign) pada Kelemahan Tungkai Konversi',
    v: 'Pasien mengeluh tungkai kanan lumpuh 0/5 pascatrauma ringan. Saat tangan pemeriksa diletakkan di bawah tumit kanan yang lumpuh lalu pasien diminta mengangkat tungkai kiri sehat melawan tahanan ke atas, tumit kanan menekan keras ke bawah pada tangan pemeriksa! Tanda objektif kelemahan fungsional ini disebut?',
    o: [
      'Tanda Kernig',
      'Hoover Sign positif (membuktikan jalur motorik ekstensi sinergis utuh normal — khas gangguan konversi)',
      'Tanda Babinski',
      'Tanda Brudzinski',
      'Tanda Chvostek',
    ],
    c: 1,
    e: 'Hoover sign positif membuktikan kekuatan otot tungkai secara neurologis sebenarnya utuh pada gangguan konversi motorik.',
  },
  // 44
  {
    topic: 'Afonia Konversi vs Paralisis Pita Suara Organik',
    v: 'Penyanyi 23 tahun mendadak hanya bisa berbisik setelah bertengkar hebat. Laringoskopi menunjukkan kedua pita suara normal dan pasien mampu menghasilkan suara BATUK yang keras nyaring (pita suara merapat normal saat batuk!). Diagnosisnya adalah?',
    o: [
      'Karsinoma laring',
      'Afonia konversi / psikogenik (batuk tetap nyaring menandakan fungsi adduksi laring dan n. rekurens utuh)',
      'Difteri laring',
      'Nodul pita suara',
      'Epiglotitis akut',
    ],
    c: 1,
    e: 'Pada paralisis pita suara organik sejati suara batuk ikut melemah ("bovine cough"), sedangkan pada afonia konversi batuk tetap keras normal.',
  },
  // 45
  {
    topic: 'Neurastenia (Sindrom Kelelahan Kronis)',
    v: 'Laki-laki 34 tahun mengeluh kelelahan mental dan fisik menetap > 6 bulan bahkan setelah aktivitas mental ringan 15 menit, nyeri otot, sulit rileks, dan tidur tak menyegarkan tanpa kelainan laboratorium medis, depresi mayor, maupun cemas berat. Diagnosis PPDGJ-III-nya adalah?',
    o: [
      'Skizofrenia simpleks',
      'Neurastenia',
      'Gangguan panik',
      'OCD',
      'Delirium kronis',
    ],
    c: 1,
    e: 'Neurastenia (F48.0 PPDGJ-III) bercirikan kelelahan mental atau fisik berkepanjangan setelah usaha ringan tanpa penyakit organik atau gangguan afektif-ansietas dominan.',
  },
  // 46
  {
    topic: 'Menyingkirkan Hipertiroidisme pada Pasien "Cemas Menyeluruh"',
    v: 'Perempuan 30 tahun dirujuk karena "cemas berat, berdebar, tremor halus, keringat banyak, sulit tidur" 4 bulan, namun ditemukan penurunan BB 7 kg meski nafsu makan besar, takikardia istirahat 118×/menit, struma difus dengan bruit, dan eksoftalmus ringan. Pemeriksaan wajib pertama sebelum mendiagnosis GAD primer adalah?',
    o: [
      'Langsung beri alprazolam 3×1 mg tanpa tes lab',
      'Periksa TSH dan fT4 untuk menyingkirkan Hipertiroidisme / Penyakit Graves',
      'ECT segera',
      'Sertralin dosis maksimal',
      'Diagnosis gangguan konversi',
    ],
    c: 1,
    e: 'Hipertiroidisme meniru serangan panik dan GAD secara klinis sehingga pemeriksaan TSH dan fT4 wajib dilakukan sebelum menegakkan gangguan cemas primer.',
  },
  // 47
  {
    topic: 'Augmentasi Antipsikotik Dosis Rendah pada OCD Resisten Parsial',
    v: 'Pasien OCD yang sudah mendapat SSRI dosis maksimal 12 minggu dengan respons parsial (terutama bila disertai gangguan tic) paling sering mendapatkan tambahan manfaat klinis bermakna dengan strategi augmentasi berupa penambahan?',
    o: [
      'Metilfenidat dosis tinggi',
      'Antipsikotik atipikal dosis rendah (Risperidon atau Aripiprazol) sambil melanjutkan SSRI dan CBT-ERP',
      'Diazepam dosis besar',
      'Amitriptilin + MAOI bersamaan',
      'Litium tunggal',
    ],
    c: 1,
    e: 'Augmentasi dengan risperidon atau aripiprazol dosis rendah adalah strategi lini pertama terkuat bagi OCD yang merespons parsial terhadap SSRI.',
  },
  // 48
  {
    topic: 'Gangguan Cemas Diinduksi Stimulan (Kafein / Pseudoefedrin)',
    v: 'Mahasiswa 20 tahun tanpa riwayat cemas sebelumnya masuk IGD dengan palpitasi 130×/menit, gemetar, dan panik hebat setelah seminggu meminum 5 gelas espresso setiap hari ditambah obat flu pseudoefedrin. Diagnosis paling tepat adalah?',
    o: [
      'Gangguan panik idiopatik; minum SSRI 5 tahun',
      'Gangguan cemas diinduksi zat/medikasi (kafein + simpatomimetik pseudoefedrin) — hentikan zat pemicu dan tangani suportif',
      'Agorafobia kronis',
      'Skizofrenia akut',
      'Gangguan somatisasi',
    ],
    c: 1,
    e: 'Zat stimulan dan simpatomimetik sering memicu serangan panik akut sekunder yang membaik setelah penghentian pemicu.',
  },
  // 49
  {
    topic: 'Manifestasi PTSD pada Anak Prasekolah (< 6 Tahun)',
    v: 'Anak laki-laki 5 tahun korban banjir bandang 2 bulan lalu tidak mampu bercerita runtut, tetapi setiap hari kaku memainkan mobil-mobilannya tabrakan tenggelam berulang-ulang ("trauma reenactment play"), kembali mengompol, dan menjerit saat hujan turun. Kondisi ini merupakan?',
    o: [
      'Anak balita tidak bisa menderita PTSD',
      'Manifestasi khas PTSD pediatrik usia < 6 tahun (intrusi diekspresikan lewat permainan berulang bertema trauma dan regresi perilaku)',
      'Skizofrenia masa kanak',
      'Malingering anak',
      'Gangguan kepribadian antisosial',
    ],
    c: 1,
    e: 'Anak usia dini dengan PTSD menunjukkan reenactment play berulang bertema trauma, mimpi menakutkan, dan regresi perkembangan seperti enuresis kembali.',
  },
  // 50
  {
    topic: 'Model Kognitif CBT pada Gangguan Panik (Eksposur Interoseptif)',
    v: 'Dalam psikoterapi CBT untuk Gangguan Panik, apa target utama teknik "eksposur interoseptif" (misalnya pasien diminta memicu sensasi berdebar/pusing aman di klinik lalu membiarkannya turun sendiri)?',
    o: [
      'Melarang pasien berolahraga seumur hidup',
      'Memutus salah tafsir katastrofik ("catastrophic misinterpretation") pasien bahwa sensasi fisik normal berdebar/pusing berarti akan terkena serangan jantung atau mati seketika',
      'Membuat pasien bergantung alprazolam',
      'Membuktikan jantung pasien memang rusak',
      'Mengisolasi pasien di rumah',
    ],
    c: 1,
    e: 'CBT gangguan panik melatih pasien menghentikan interpretasi katastrofik terhadap sensasi tubuh otonom normal melalui eksposur interoseptif bertahap.',
  },
];

export const PSIKIATRI_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `psikiatri-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
