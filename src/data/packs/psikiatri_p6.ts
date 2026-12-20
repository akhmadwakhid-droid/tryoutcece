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
    topic: 'ADHD (Attention-Deficit/Hyperactivity Disorder) — Kriteria & Terapi Lini Pertama',
    v: 'Anak laki-laki 8 tahun dibawa orang tuanya atas saran wali kelas karena di sekolah maupun di rumah ia tidak pernah bisa duduk diam di kursinya, terus memanjat/berlari, menjawab sebelum pertanyaan selesai, selalu memotong pembicaraan, sangat ceroboh tugas sekolah, dan sering kehilangan alat tulis sejak usia 5 tahun. Pendengaran dan IQ normal. Diagnosis dan farmakoterapi lini pertama (usia >= 6 tahun) di samping terapi perilaku adalah?',
    o: [
      'Disabilitas intelektual berat; tidak bisa diobati',
      'Autisme berat; haloperidol 5 mg',
      'Gangguan bipolar manik; litium',
      'ADHD; terapi stimulan SSP + modifikasi perilaku',
      'Skizofrenia anak; risperidon dosis tinggi',
    ],
    c: 3,
    e: 'Diagnosis ADHD mensyaratkan gejala inatensi dan/atau hiperaktivitas-impulsivitas menetap >= 6 bulan dengan onset < 12 tahun dan tampak di minimal 2 lingkungan (mis. rumah dan sekolah). Stimulan (Metilfenidat — pantau nafsu makan, berat badan, pertumbuhan tinggi, dan tekanan darah/nadi!) merupakan terapi paling efektif pada anak >= 6 tahun.',
  },
  // 2
  {
    topic: 'ADHD Alternatif Non-Stimulan (Atomoksetin / Guanfasin) & Efek Samping Metilfenidat',
    v: 'Anak laki-laki 9 tahun dengan ADHD mengalami penurunan nafsu makan berat, berat badan turun, dan tic motorik bertambah parah sejak minum Metilfenidat (atau memiliki riwayat keluarga penyalahgunaan stimulan kuat). Alternatif obat NON-STIMULAN utama yang efektif untuk ADHD adalah?',
    o: [
      'Diazepam 3×5 mg',
      'Klorpromazin 100 mg',
      'Amitriptilin dosis tinggi',
      'Fluoksetin tunggal',
      'Atomoksetin atau alfa-2 agonis',
    ],
    c: 4,
    e: 'Atomoksetin (SNRI selektif norepinefrin) serta Guanfasin/Klonidin ER adalah lini kedua non-stimulan yang efektif untuk ADHD tanpa potensi penyalahgunaan dan aman pada penderita gangguan tic.',
  },
  // 3
  {
    topic: 'Gangguan Spektrum Autisme (ASD / Autism Spectrum Disorder)',
    v: 'Anak laki-laki 3 tahun dibawa orang tuanya karena belum bisa berbicara satu kalimat pun dan tidak menoleh saat dipanggil namanya meski tes pendengaran BERA normal sempurna. Ia jarang melakukan kontak mata, tidak pernah menunjuk benda untuk berbagi ketertarikan dengan ibunya ("lack of joint attention"), lebih suka berjam-jam menyusun mobil-mobilannya memanjang sejajar sambil mengepak-ngepakkan tangan ("hand flapping"), serta marah hebat jika rute jalan pulangnya berubah sedikit saja. Diagnosis dan intervensi utamanya adalah?',
    o: [
      'Tuli kongenital',
      'Gangguan Spektrum Autisme; terapi perilaku dini',
      'Mutisme selektif ringan',
      'Gangguan kepribadian skizoid',
      'ADHD murni; langsung berikan metilfenidat pada usia 3 tahun',
    ],
    c: 1,
    e: 'Dua domain utama ASD: (1) defisit komunikasi & interaksi sosial (kurang kontak mata, tidak ada joint attention, gagal timbal balik sosial) dan (2) perilaku/minat terbatas dan repetitif (stereotipi motorik, rutinitas kaku). Deteksi dini M-CHAT-R pada usia 18–24 bulan dan terapi perilaku ABA/wicara dini sangat menentukan luaran.',
  },
  // 4
  {
    topic: 'Sindrom Rett (Regresi Neurologis pada Anak Perempuan)',
    v: 'Anak perempuan usia 2,5 tahun mengalami perkembangan normal hingga usia 8 bulan (sempat bisa duduk, mengoceh kata bermakna, dan meraih benda). Namun sejak usia 1 tahun ia perlahan kehilangan kemampuan bicara serta keterampilan tangannya yang bertujuan, digantikan gerakan stereotipik khas kedua tangan meremas-remas dan mencuci di depan dada ("hand-wringing / washing movements"), pertumbuhan lingkar kepala melambat (mikrosefali didapat), dan jalan ataksik. Kelainan genetik terkait kromosom X (mutasi MECP2) ini adalah?',
    o: [
      'Sindrom Rett',
      'ADHD tipe inatentif',
      'Sindrom Asperger',
      'Disleksia spesifik',
      'Sindrom Tourette',
    ],
    c: 0,
    e: 'Sindrom Rett (mutasi gen MECP2 dominan terkait-X) ditandai perkembangan awal normal diikuti regresi motorik/bahasa antara usia 6–18 bulan, perlambatan pertumbuhan kepala, ataksia, dan stereotipi khas meremas tangan di garis tengah.',
  },
  // 5
  {
    topic: 'Sindrom Tourette (Gangguan Tic Kronis Motorik + Vokal)',
    v: 'Anak laki-laki 11 tahun sejak 1,5 tahun terakhir sering mengedipkan mata kuat berkali-kali, mengedikkan bahu, dan menyeringai, DISERTAI suara mendeham-deham keras atau menggerutu dan kadang tak sengaja mengucapkan kata umpatan (koprolalia) di sekolah yang muncul mendadak di luar kehendaknya (dirasakan ada sensasi mendesak sebelumnya dan bisa ditahan sebentar dengan usaha keras sebelum akhirnya meledak). Diagnosis dan obat yang disetujui untuk menguranginya adalah?',
    o: [
      'Skizofrenia hebefrenik',
      'Epilepsi absans',
      'Korea Sydenham akut',
      'Distonia torsi progresif',
      'Sindrom Tourette',
    ],
    c: 4,
    e: 'Sindrom Tourette membutuhkan tic motorik multipel dan minimal satu tic vokal (tidak harus bersamaan) selama > 1 tahun sebelum usia 18 tahun; sering komorbid dengan OCD dan ADHD! Terapi pilihan awal non-antipsikotik yang aman adalah CBIT dan guanfasin/klonidin, atau aripiprazol/risperidon bila berat.',
  },
  // 6
  {
    topic: 'Disabilitas Intelektual (Intellectual Disability) — Klasifikasi & Etiologi Tersering',
    v: 'Anak usia 7 tahun dibawa karena keterlambatan belajar menyeluruh: baru bisa berjalan usia 2,5 tahun, baru bicara kata tunggal usia 3 tahun, masih kesulitan memakai baju dan menghitung sederhana. Pemeriksaan IQ standar menunjukkan skor 58 disertai hendaya jelas fungsi adaptif (komunikasi, perawatan diri, kemandirian). Kategori tingkat Disabilitas Intelektual serta dua penyebab genetik terseringnya adalah?',
    o: [
      'Gangguan spektrum autisme tanpa keterlambatan adaptif',
      'Disabilitas Intelektual ringan (Sindrom Down / Fragile X)',
      'Disabilitas intelektual sangat berat dengan skor IQ < 20',
      'Gangguan belajar spesifik disleksia murni tanpa adaptif',
      'Attention-Deficit/Hyperactivity Disorder (ADHD) murni',
    ],
    c: 1,
    e: 'Disabilitas intelektual ditegakkan bila terdapat defisit fungsi intelektual (IQ < ~70) DAN defisit fungsi adaptif sejak masa perkembangan; derajatnya: Ringan (IQ 50–69), Sedang (35–49), Berat (20–34), Sangat Berat (< 20).',
  },
  // 7
  {
    topic: 'Enuresis Nokturnal Primer pada Anak — Penanganan Bertahap',
    v: 'Anak laki-laki 7 tahun sehat masih mengompol di tempat tidur 4 malam setiap minggu sejak bayi tanpa pernah kering selama 6 bulan berturut-turut, tidak ada keluhan mengompol siang hari, disuria, maupun konstipasi berat, dan urinalisis serta GDS normal. Setelah menyingkirkan ISK, DM, dan konstipasi, intervensi jangka panjang PALING EFEKTIF dengan angka kesembuhan tertinggi dan kekambuhan terendah untuk Enuresis Nokturnal Primer (usia >= 5 tahun) adalah?',
    o: [
      'Memberikan obat antipsikotik haloperidol sebelum tidur malam',
      'Memasang selang kateterisasi uretra setiap malam saat tidur',
      'Menghukum dan memarahi anak setiap pagi hari agar merasa jera',
      'Merencanakan tindakan operasi bedah sistoplasti buli-buli',
      'Edukasi tanpa hukuman, batasi minum malam & Enuresis Alarm',
    ],
    c: 4,
    e: 'Enuresis baru didiagnosis pada usia >= 5 tahun (frekuensi >= 2×/minggu selama >= 3 bulan); setelah menyingkirkan penyebab organik (ISK, DM, diabetes insipidus, konstipasi, spina bifida), Alarm Enuresis adalah terapi kuratif terbaik jangka panjang sementara Desmopresin efektif cepat jangka pendek.',
  },
  // 8
  {
    topic: 'Enkopresis (Buang Air Besar Tidak pada Tempatnya) Tersering Akibat Konstipasi',
    v: 'Anak laki-laki 6 tahun dibawa ibunya karena hampir setiap hari celana dalamnya selalu kotor berlepotan tinja cair/lembek tanpa disadari di sekolah dan rumah selama 4 bulan terakhir. Ibu mengira anaknya diare kronis atau nakal sengaja buang air besar di celana. Pada palpasi abdomen kiri bawah teraba massa feses keras memanjang dan colok dubur ampula rektum penuh skibala keras (konstipasi kronis dengan kebocoran meluap — "overflow encopresis"). Tata laksana utamanya adalah?',
    o: [
      'Jadwalkan operasi bedah kolostomi darurat secepatnya',
      'Hukum anak agar mencuci celananya sendiri di depan kelas',
      'Berikan obat anti-diare loperamid dosis tinggi tiap hari',
      'Evakuasi impaksi feses, PEG rumatan & latihan toilet',
      'Berikan antipsikotik haloperidol atau stimulan metilfenidat',
    ],
    c: 3,
    e: 'Mayoritas besar (> 80%) kasus enkopresis pada anak >= 4 tahun disebabkan konstipasi kronis dan retensi tinja ("retentive encopresis with overflow incontinence") di mana tinja cair merembes melewati sumbatan skibala keras; diterapi disimpaksi + laksatif PEG rumatan dan toilet training teratur.',
  },
  // 9
  {
    topic: 'Gangguan Kepribadian Klaster A (Aneh / Eksentrik): Paranoid vs Skizoid vs Skizotipal',
    v: 'Seorang pria 40 tahun bekerja sebagai penjaga mercusuar/arsip malam sendirian selama 15 tahun. Ia sama sekali tidak pernah berpacaran maupun punya teman dekat, tidak tertarik berinteraksi dengan siapapun ("cold, detached, flat affect"), tidak peduli apakah atasannya memuji ataupun mengkritik kerjanya, dan lebih memilih hobi menyendiri tanpa ada rasa kesepian atau pemikiran magis/halusinasi apapun. Tipe gangguan kepribadiannya adalah?',
    o: [
      'Gangguan kepribadian paranoid',
      'Gangguan kepribadian menghindar',
      'Gangguan kepribadian ambang',
      'Gangguan Kepribadian Skizoid',
      'Gangguan kepribadian skizotipal',
    ],
    c: 3,
    e: 'Klaster A ("Weird"): Paranoid (curiga/tidak percaya orang lain), Skizoid (tidak berminat dan dingin terhadap hubungan sosial, puas menyendiri), Skizotipal (pikiran magis/telepati, penampilan eksentrik, distorsi kognitif-perseptual).',
  },
  // 10
  {
    topic: 'Gangguan Kepribadian Klaster B: Antisosial vs Gangguan Tingkah Laku (Conduct Disorder)',
    v: 'Laki-laki 26 tahun datang dibawa pengadilan untuk evaluasi psikiatri forensik setelah berkali-kali menipu uang rekan bisnis, memalsukan identitas, berkelahi brutal, dan tidak menunjukkan penyesalan sedikit pun meski korbannya bangkrut. Dari riwayat masa kecilnya ternyata sejak usia 11 tahun ia sering membolos, menyiksa kucing tetangga, membakar gudang sekolah, dan mencuri motor sebelum usia 15 tahun. Diagnosis yang tepat dan prasyarat usia penegakannya adalah?',
    o: [
      'Gangguan Kepribadian Antisosial',
      'Skizofrenia paranoid',
      'ADHD murni tanpa masalah empati',
      'Gangguan kepribadian narsistik',
      'Gangguan kepribadian ambang (BPD)',
    ],
    c: 0,
    e: 'Pelanggaran hak orang lain kronis, manipulasi, agresi, ketidakbertanggungjawaban, dan ketiadaan penyesalan pada anak/remaja < 18 tahun didiagnosis Conduct Disorder; bila berlanjut hingga dewasa (>= 18 tahun, dengan bukti Conduct Disorder sejak < 15 tahun) barulah disebut Gangguan Kepribadian Antisosial.',
  },
  // 11
  {
    topic: 'Gangguan Kepribadian Ambang (Borderline Personality Disorder / BPD) & Terapi DBT',
    v: 'Perempuan 24 tahun sering masuk IGD karena luka sayat pergelangan tangan ("non-suicidal self-injury") setiap kali bertengkar dengan pacarnya karena ketakutan ekstrem akan ditinggalkan. Hubungannya selalu kacau ekstrem: hari ini memuja dokter atau pacarnya sebagai "orang paling sempurna di dunia", besok langsung membenci habis-habisan sebagai "monster kejam" ("splitting"), merasa hampa kosong kronis, impulsif, dan mood sangat labil berubah dalam hitungan jam. Diagnosis dan psikoterapi baku emasnya adalah?',
    o: [
      'Gangguan kepribadian histrionik',
      'Gangguan kepribadian dependen',
      'Skizofrenia hebefrenik',
      'Gangguan bipolar tipe I; cukup beri litium tunggal',
      'Kepribadian Ambang (BPD); terapi DBT',
    ],
    c: 4,
    e: 'Ciri khas BPD: ketakutan intens ditinggalkan (nyata/khayalan), pola hubungan tidak stabil (idealisasi vs devaluasi / splitting), citra diri rapuh, impulsivitas berbahaya, perilaku melukai diri/ancaman bunuh diri berulang, afek sangat labil dalam jam, dan rasa hampa kronis; DBT adalah terapi pilihan utama.',
  },
  // 12
  {
    topic: 'Gangguan Kepribadian Histrionik vs Narsistik',
    v: 'Perempuan 29 tahun selalu berpakaian sangat mencolok dan bersikap menggoda secara tidak pantas di setiap kesempatan termasuk di ruang kerja dan saat periksa dokter, berbicara sangat dramatis teatrikal penuh emosi namun dangkal isinya, dan menjadi sangat kesal merajuk bila ia tidak menjadi pusat perhatian seluruh ruangan. Diagnosis gangguan kepribadian klaster B ini dan perbedaannya dengan Narsistik adalah?',
    o: [
      'Gangguan kepribadian menghindar',
      'Gangguan kepribadian paranoid',
      'Gangguan kepribadian skizoid',
      'Gangguan Kepribadian Histrionik',
      'Gangguan kepribadian obsesif-kompulsif',
    ],
    c: 3,
    e: 'Klaster B ("Wild"): Antisosial (melanggar hak orang lain), Ambang/Borderline (takut ditinggalkan, splitting, self-harm), Histrionik (emosionalitas berlebihan dan cari perhatian dramatis/seduktif), Narsistik (grandiositas, haus pujian, merasa berhak istimewa, nihil empati).',
  },
  // 13
  {
    topic: 'Gangguan Kepribadian Klaster C (Cemas / Takut): Avoidant vs Dependen vs OCPD',
    v: 'Laki-laki 31 tahun sebenarnya sangat mendambakan punya banyak teman dan pasangan hidup yang akrab, namun menolak promosi jabatan dan menghindari pesta karena merasa dirinya "tidak kompeten, bodoh, jelek" dan takut sekali dikritik atau ditolak orang sehingga tidak mau bergaul kecuali yakin 100% orang itu akan menyukainya. Di sisi lain, perempuan 27 tahun tidak berani memilih baju makan siang sendiri, tidak sanggup mengambil keputusan harian apapun tanpa saran berulang ibunya, dan langsung buru-buru mencari pasangan baru begitu putus karena takut tak mampu mengurus dirinya sendiri. Kedua diagnosis klaster C tersebut berturut-turut adalah?',
    o: [
      'Kepribadian Narsistik dan Anankastik',
      'Kepribadian Paranoid dan Ambang',
      'Kepribadian Skizoid dan Antisosial',
      'Kepribadian Avoidant dan Dependen',
      'Kepribadian Skizotipal dan Histrionik',
    ],
    c: 3,
    e: 'Klaster C ("Worried"): Avoidant (ingin relasi sosial tetapi lumpuh oleh rasa rendah diri dan takut penolakan), Dependen (kebutuhan ekstrem diurus orang lain, patuh melekat, tak mampu buat keputusan sendiri), dan OCPD/Anankastik (perfeksionis kaku kontrol egosintonik).',
  },
  // 14
  {
    topic: 'Delirium Akut vs Demensia — Pembeda Kunci & Penanganan Awal',
    v: 'Kakek 78 tahun yang dirawat inap hari ke-2 pascaoperasi patah tulang panggul tiba-tiba malam ini berteriak bingung, mencabut selang infusnya, tidak mengenali cucunya, melihat orang berdiri di sudut kamar (halusinasi visual), perhatiannya sangat mudah teralihkan tidak fokus, dan kondisinya memburuk saat malam ("sundowning") namun sempat agak jernih tadi siang (fluktuatif). Sebelum operasi, beliau selalu mandiri dan ingatannya masih baik. Diagnosis paling tepat dan tata laksana nomor satunya adalah?',
    o: [
      'Episode depresi mayor akut; amitriptilin 100 mg',
      'Demensia Alzheimer mendadak; beri donepezil & pulang',
      'Delirium akut; atasi penyebab medis & reorientasi',
      'Skizofrenia awitan sangat lambat; klozapin 300 mg',
      'Fuga disosiatif pascaoperasi ortopedi mayor',
    ],
    c: 2,
    e: 'Delirium = kegawatan medis dengan onset akut (jam-hari), kesadaran & atensi terganggu berat, perjalanan fluktuatif (memburuk malam), sering disertai halusinasi visual, dan REVERSIBEL bila penyebab organik (akronim I WATCH DEATH) cepat diatasi; hindari benzodiazepin dan obat antikolinergik!',
  },
  // 15
  {
    topic: 'Penyakit Alzheimer vs Demensia Vaskular vs Demensia Lewy Body',
    v: 'Seorang kakek 73 tahun dibawa keluarganya karena sejak 1,5 tahun terakhir mengalami penurunan fungsi kognitif yang BERFLUKTUASI sangat mencolok antarhari ("kadang tampak tajam lalu jam berikutnya bingung kosong"), sering mengalami halusinasi visual terperinci melihat anak-anak kecil dan hewan di ruang tamu sejak tahap awal penyakit, disertai tanda-tanda parkinsonisme (jalan menyeret pelan, rigiditas, sering jatuh), dan ketika diberi Haloperidol dosis kecil oleh dokter luar tubuhnya langsung kaku hebat dan memburuk drastis ("neuroleptic hypersensitivity")! Diagnosis paling tepat adalah?',
    o: [
      'Demensia Frontotemporal',
      'Demensia Vaskular',
      'Delirium akut akibat ISK 2 hari',
      'Penyakit Alzheimer klasik',
      'Demensia Lewy Body',
    ],
    c: 4,
    e: 'Demensia dengan Badan Lewy (DLB) dibedakan dari Alzheimer oleh fluktuasi atensi/kesadaran harian, halusinasi visual rekuren dini, parkinsonisme (< 1 tahun dari gejala kognitif), dan sensitivitas fatal terhadap antipsikotik (bila benar-benar butuh obat psikosis sangat berat hanya boleh Quetiapin/Pimavanserin/Klozapin hati-hati, atau Rivastigmin sering membantu!).',
  },
  // 16
  {
    topic: 'Demensia Frontotemporal (Penyakit Pick) vs Alzheimer',
    v: 'Laki-laki 56 tahun sebelumnya direktur bank yang sopan dan sangat tertib, selama 1 tahun terakhir mendadak mengalami perubahan drastis perilaku dan kepribadian: berbicara sangat kasar tidak senonoh, sering melontarkan lelucon seksual di depan anak-anak tanpa rasa malu (disinhibisi sosial), apatis, makan rakus makanan manis terus-menerus (hiperoralitas), dan sering mengulang ucapan klise — NAMUN daya ingat kejadian baru serta orientasi ruang waktunya masih relatif utuh di tahap awal! MRI otak memperlihatkan atrofi lobus frontal dan temporal anterior ("knife-blade atrophy"). Diagnosisnya adalah?',
    o: [
      'Delirium akut',
      'Demensia Frontotemporal',
      'Hidrosefalus tekanan normal',
      'Gangguan kepribadian antisosial baru muncul di usia 56 tahun',
      'Penyakit Alzheimer dini',
    ],
    c: 1,
    e: 'FTD menyerang lobus frontal/temporal anterior pada usia relatif lebih muda (45–65 tahun), diawali perubahan perilaku sosial mencolok (disinhibisi, apatis, hilang empati, perilaku kompulsif/hiperoralitas) atau afasia progresif sementara memori dan visuospasial masih relatif baik pada awalnya.',
  },
  // 17
  {
    topic: 'Hidrosefalus Tekanan Normal (NPH) — Demensia Reversibel Penting!',
    v: 'Kakek 70 tahun dibawa karena selama 5 bulan terakhir mengalami trias gejala progresif khas "Wacky, Wobbly, and Wet": penurunan daya ingat/lambat berpikir (demensia), cara berjalan kedua kaki seperti menempel lengket di lantai ("magnetic gait / gait apraxia") dan mudah jatuh, serta sering mengompol tanpa terasa (inkontinensia urin). CT/MRI kepala memperlihatkan pelebaran ventrikel otak (ventrikulomegali) yang tidak sebanding dengan atrofi sulkus korteks. Kondisi ini serta tes diagnostiknya adalah?',
    o: [
      'Penyakit Alzheimer stadium akhir; beri memantin saja',
      'Pseudodemensia depresif berat pada usia lanjut',
      'NPH; evaluasi perbaikan pasca-LP sebelum VP Shunt',
      'Demensia Lewy Body dengan halusinasi visual berat',
      'Tumor serebelum dengan herniasi tonsilar akut',
    ],
    c: 2,
    e: 'Trias klasik NPH ("Wet, Wobbly, Wacky": inkontinensia urin, gangguan gait magnetik, demensia subkortikal) disebabkan gangguan resorpsi CSF dengan tekanan pembukaan LP normal; fungsi berjalan sering membaik nyata pasca-VP shunt bila tap test positif.',
  },
  // 18
  {
    topic: 'Penyakit Alzheimer: Farmakoterapi Penahan Gejala (AChEI & Memantin)',
    v: 'Nenek 76 tahun didiagnosis Penyakit Alzheimer derajat sedang (MMSE 16/30, sulit mengingat kejadian baru namun masih mengenali wajah anak, fungsi berjalan baik, lab tiroid dan vitamin B12 normal). Dua kelas obat utama yang tersedia untuk memperbaiki sementara dan memperlambat penurunan fungsi kognitif pada Demensia Alzheimer adalah?',
    o: [
      'AChEI + Memantin (antagonis NMDA)',
      'Haloperidol dan Triheksifenidil',
      'Asam valproat',
      'Diazepam dan Alprazolam',
      'Metilfenidat dosis tinggi',
    ],
    c: 0,
    e: 'Penyakit Alzheimer mengalami degenerasi neuron kolinergik nukleus basalis Meynert dan plak amiloid-beta/neurofibrillary tangles tau; inhibitor kolinesterase (Donepezil/Rivastigmin/Galantamin) menjadi terapi awal (hati-hati bradikardia/sinkop/mual) dan Memantin ditambahkan pada tahap sedang-berat.',
  },
  // 19
  {
    topic: 'Menyingkirkan Penyebab Demensia Reversibel Sebelum Diagnosis Demensia Primer',
    v: 'Sebelum menyatakan seorang pasien lansia menderita demensia degeneratif ireversibel seperti Alzheimer, panel pemeriksaan skrining laboratorium dan pencitraan minimal WAJIB untuk menyingkirkan penyebab gangguan kognitif yang dapat disembuhkan (reversibel) meliputi?',
    o: [
      'Pemeriksaan pungsi sumsum tulang dan bronkoskopi',
      'Lab metabolik, TSH, B12, skrining depresi/obat & CT/MRI',
      'Rekam EKG standar dan foto rontgen kedua lutut saja',
      'Hanya tes kecerdasan IQ dan uji skrining urin narkotika',
      'Tindakan biopsi jaringan otak rutin pada semua lansia',
    ],
    c: 1,
    e: 'Penyebab gangguan kognitif reversibel ("DEMENTIA" palsu) mencakup defisiensi B12, hipotiroidisme, depresi, hematoma subdural kronis, neurosifilis, hiperkalsemia/uremia, obat antikolinergik, dan NPH — semuanya wajib disaring pada evaluasi awal.',
  },
  // 20
  {
    topic: 'Kapasitas Pengambilan Keputusan Medis (Medical Decision-Making Capacity — 4 Pilar)',
    v: 'Seorang pasien skizofrenia paranoid atau lansia demensia ringan menolak tindakan amputasi kaki gangren yang direkomendasikan dokter bedah. Dokter tidak boleh langsung memaksakan tindakan maupun mengabaikan keselamatannya tanpa menilai "Kapasitas Pengambilan Keputusan Medis" pasien secara klinis saat itu (berbeda dengan istilah hukum "kompetensi" yang diputuskan pengadilan!). Empat komponen kemampuan klinis yang WAJIB dinilai dokter untuk menyatakan pasien memiliki kapasitas adalah?',
    o: [
      '(1) Understanding, (2) Appreciation, (3) Reasoning, dan (4) Expressing a Choice',
      'Kekayaan pasien, tingkat pendidikan S2, status pernikahan, dan kesamaan pendapat dengan dokter',
      'Selalu menuruti seluruh saran dokter bedah',
      'Tidak memiliki diagnosis gangguan jiwa apapun seumur hidup',
      'Skor MMSE harus 30/30 tanpa pengecualian',
    ],
    c: 0,
    e: 'Kapasitas medis bersifat spesifik untuk satu keputusan pada satu waktu (bukan permanen) dan dinilai dokter lewat 4 kemampuan Appelbaum: Understanding, Appreciation, Reasoning, dan Expressing a Choice; memiliki diagnosis psikiatri TIDAK otomatis menghilangkan kapasitas!',
  },
  // 21
  {
    topic: 'Kegawatan Psikiatri & Rawat Inap Paksa (Involuntary Hospitalization / Kewajiban Melindungi)',
    v: 'Seorang pasien psikotik akut dengan waham perintah bunuh diri (atau pasien mania mengancam membunuh istrinya dengan membawa senjata) menolak keras dirawat di rumah sakit dan hendak memaksa pulang sendiri. Dalam hukum kesehatan jiwa dan etika kedokteran di hampir seluruh yurisdiksi, kondisi yang membenarkan rawat inap tanpa persetujuan pasien sementara ("involuntary psychiatric hold") beserta prinsip pelaporannya adalah?',
    o: [
      'Pasien menolak membayar biaya administrasi parkir rumah sakit',
      'Bahaya iminen diri/orang lain atau tak mampu rawat diri',
      'Keluarga kesal karena pasien memilih baju warna mencolok',
      'Pasien menolak meminum suplemen vitamin di poliklinik',
      'Semua pasien gangguan cemas ringan di layanan primer',
    ],
    c: 1,
    e: 'Otonomi pasien dapat dibatasi sementara secara etis-legal apabila gangguan jiwa berat menghilangkan kapasitas keselamatan hingga menimbulkan bahaya langsung bagi diri sendiri, ancaman kekerasan nyata terhadap orang lain (kewajiban melindungi), atau disabilitas perawatan diri yang mengancam nyawa.',
  },
  // 22
  {
    topic: 'Masalah Tidur & Perilaku Anak: Night Terrors vs Mimpi Buruk vs Epilepsi Nokturnal',
    v: 'Anak perempuan 6 tahun sekitar 90 menit setelah tertidur nyenyak tiba-tiba bangkit duduk di kasur, mata melotot terbuka, berteriak histeris ketakutan, jantung berdebar 140×/menit, dan berkeringat deras. Ketika ibunya memeluk dan memanggil namanya, anak tidak merespons atau menolak ditenangkan selama 4 menit, lalu kembali tidur lelap dan keesokan paginya tidak ingat sama sekali kejadian tersebut. Diagnosisnya adalah?',
    o: [
      'Skizofrenia anak',
      'Autisme mendadak',
      'Nightmare disorder',
      'Gangguan panik dewasa',
      'Sleep Terror / Night Terror',
    ],
    c: 4,
    e: 'Sleep terror terjadi pada sepertiga awal malam selama tidur gelombang lambat (NREM), anak tampak panik otonom hebat tetapi tidak responsif terhadap penghiburan dan amnesia total paginya (berbeda dari nightmare saat REM akhir malam).',
  },
  // 23
  {
    topic: 'Gangguan Belajar Spesifik (Disleksia / Diskalkulia / Disgrafia)',
    v: 'Anak kelas 3 SD memiliki tingkat kecerdasan umum sangat baik (IQ 112), penglihatan dan pendengaran normal, bersemangat berhitung matematika dan olahraga, serta selalu ceria di rumah — NAMUN nilainya sangat tertinggal jauh khusus pada pelajaran membaca dan mengeja (sering tertukar huruf b-d atau p-q dan membaca lambat terpatah-patah meski sudah diajari intensif > 6 bulan). Diagnosis paling tepat adalah?',
    o: [
      'Disabilitas intelektual derajat sedang',
      'Gangguan spektrum autisme derajat berat',
      'Skizofrenia simpleks awitan masa kanak',
      'Specific Learning Disorder membaca',
      'Perilaku malas belajar situasional biasa',
    ],
    c: 3,
    e: 'Specific Learning Disorder (membaca/disleksia, menulis/disgrafia, berhitung/diskalkulia) menunjukkan kesenjangan nyata antara prestasi akademik spesifik tersebut dengan usia serta IQ normal anak tanpa kelainan sensorik.',
  },
  // 24
  {
    topic: 'Oppositional Defiant Disorder (ODD) vs Conduct Disorder (CD)',
    v: 'Anak laki-laki 10 tahun selama > 1 tahun sangat sering marah membantah, berdebat dengan guru serta ibunya, sengaja menjengkelkan adiknya, dan menyalahkan orang lain atas kesalahannya — TETAPI ia TIDAK PERNAH mencuri, membakar barang, menyiksa hewan/manusia, membolos parah, maupun merusak properti orang lain. Diagnosis yang tepat membedakannya dari Conduct Disorder adalah?',
    o: [
      'Conduct Disorder',
      'Skizofrenia paranoid',
      'Oppositional Defiant Disorder',
      'Sindrom Tourette',
      'Gangguan kepribadian antisosial',
    ],
    c: 2,
    e: 'ODD berpusat pada emosi pemarah/mudah tersinggung, perilaku argumentatif membangkang figur otoritas, dan dendam tanpa kekerasan fisik kejam terhadap manusia/hewan atau pelanggaran hukum berat khas Conduct Disorder; terapi utamanya pelatihan pengasuhan orang tua (Parent Management Training).',
  },
  // 25
  {
    topic: 'Skrining Perkembangan Sosial Dini: Tanda Bahaya ("Red Flags") Autisme Bayi-Batita',
    v: 'Pada pemeriksaan tumbuh kembang rutin di Posyandu/Puskesmas, manakah temuan "red flag" spesifik yang mengindikasikan evaluasi segera untuk Gangguan Spektrum Autisme (ASD) menggunakan instrumen skrining M-CHAT-R pada anak usia 18–24 bulan?',
    o: [
      'Anak senang bermain petak umpet bersama saudara kandungnya',
      'Anak belum mampu mengendarai sepeda roda dua usia 18 bulan',
      'Anak sudah bisa memanggil mama namun belum hafal perkalian',
      'Tak menoleh/menunjuk 16 bln, tak ada 2 kata di 24 bln',
      'Anak agak malu selama 5 menit bertemu orang baru lalu bermain',
    ],
    c: 3,
    e: 'AAP merekomendasikan skrining ASD spesifik (M-CHAT-R/F) pada usia 18 dan 24 bulan; tidak adanya joint attention/menunjuk berbagi minat, tidak ada babbling/gestur menunjuk di 12 bulan, tidak ada kata di 16 bulan, atau regresi bahasa/sosial di usia berapapun adalah tanda bahaya mutlak.',
  },
  // 26
  {
    topic: 'Gangguan Kelekatan Reaktif (Reactive Attachment Disorder) vs Disinhibited Social Engagement',
    v: 'Balita usia 3 tahun yang dibesarkan di panti asuhan sangat terlantar dengan banyak pergantian pengasuh datang ke klinik anak. Ia tampak sangat murung menarik diri, tidak pernah mencari penghiburan kepada pengasuhnya saat menangis terjatuh atau takut, dan tidak responsif secara emosional terhadap senyuman maupun pelukan hangat (setelah disingkirkan autisme). Kondisi akibat pengabaian berat pada masa bayi dini ini adalah?',
    o: [
      'Reactive Attachment Disorder',
      'Sindrom Rett',
      'Gangguan panik',
      'Disinhibited Social Engagement Disorder',
      'Sindrom Tourette',
    ],
    c: 0,
    e: 'Penelantaran ekstrem di awal kehidupan memunculkan dua gangguan trauma kelekatan berbeda: RAD (inhibisi menarik diri tak mencari nyaman pada pengasuh) dan DSED (terlalu akrab sembrono tanpa batas dengan orang asing).',
  },
  // 27
  {
    topic: 'Sindrom Neurokognitif Terkait HIV (HAND / HIV-Associated Dementia)',
    v: 'Laki-laki 39 tahun dengan HIV positif lama yang putus obat ARV selama 2 tahun (CD4 65 sel/µL) datang perlahan mengalami perlambatan berpikir dan bergerak (bradifrenia & bradikinesia), pelupa, kesulitan konsentrasi, apatis berat, serta langkah goyah (trias gangguan kognitif-motorik-perilaku subkortikal). MRI kepala menunjukkan atrofi otak difus dan hiperintensitas substansia alba tanpa lesi massa penyangat cincin (toksoplasmosis negatif). Tata laksana paling mendasar untuk memperbaiki atau menghentikan progresi ini adalah?',
    o: [
      'Optimalkan ART penetrasi SSP baik',
      'Haloperidol dosis tinggi tunggal tanpa ARV',
      'Hanya meminum vitamin E',
      'Radioterapi seluruh otak',
      'ECT setiap minggu',
    ],
    c: 0,
    e: 'HIV-Associated Neurocognitive Disorder (HAND) merupakan demensia subkortikal akibat replikasi HIV langsung di mikroglia/makrofag otak; pemulihan supresi virus melalui cART secara bermakna memperbaiki dan mencegah perburukan kognitif.',
  },
  // 28
  {
    topic: 'Neurosyphilis (General Paresis of the Insane) sebagai Penyebab Demensia/Psikosis',
    v: 'Laki-laki 51 tahun datang dengan penurunan kognitif progresif selama 1 tahun disertai perubahan kepribadian, waham kebesaran merasa paling kaya raya, tremor lidah-bibir, disartria, dan pada pemeriksaan mata ditemukan kedua pupil kecil ireguler yang TIDAK bereaksi terhadap cahaya langsung maupun tak langsung namun MASIH MENYEMPIT saat melihat objek dekat ("Argyll Robertson pupils / accommodation reflex present, light reflex absent"). Pemeriksaan laboratorium diagnostik konfirmasinya adalah?',
    o: [
      'Pemeriksaan kultur feses mencari infeksi parasit',
      'Pemeriksaan kadar hormon prolaktin serum tunggal',
      'Tes RPR/TPHA & CSF-VDRL (Neurosifilis); Penisilin G IV',
      'Pemeriksaan skrining kadar hormon tiroid TSH saja',
      'Pemeriksaan uji serologi widal demam enterik',
    ],
    c: 2,
    e: 'Neurosifilis tersier dapat menyamar sebagai demensia, psikosis paranoid/grandiose, atau tabes dorsalis dengan tanda klasik Argyll Robertson pupil ("prostitute pupil": accommodates but does not react to light); terapi standar adalah Penisilin G akuosa IV dosis tinggi.',
  },
  // 29
  {
    topic: 'Gangguan Penyesuaian vs Delirium pada Pasien ICU ("ICU Psychosis")',
    v: 'Pasien 65 tahun pascabedah jantung koroner (CABG) di ICU hari ke-3 mengalami agitasi malam hari, mencabuti selang monitor, tidak tahu ia sedang berada di rumah sakit, dan melihat bayangan orang di atap. Faktor lingkungan non-farmakologis terbukti paling efektif mencegah dan meringankan delirium ICU (bundel ABCDEF / HELP) meliputi?',
    o: [
      'Melarang seluruh anggota keluarga menjenguk pasien selama 1 bulan',
      'Pulihkan siklus tidur, kacamata/ABD, mobilisasi & stop sedatif',
      'Matikan lampu siang hari, naikkan lorazepam & ikat keempat ekstremitas',
      'Memasang kateter urin menetap permanen meski pasien bisa ke toilet',
      'Berikan suntikan difenhidramin IV 3×50 mg secara rutin tiap malam',
    ],
    c: 1,
    e: 'Intervensi multikomponen non-farmakologis (tidur higienis, bantuan indra kacamata/alat dengar, mobilisasi dini, hidrasi, minimalkan sedatif & pengikatan fisik) merupakan pencegahan dan terapi utama delirium rumah sakit.',
  },
  // 30
  {
    topic: 'Penggunaan Antipsikotik pada Pasien Lansia Demensia dengan Agitasi (Black Box Warning)',
    v: 'Kakek 81 tahun dengan Penyakit Alzheimer berat sering bingung gelisah dan mondar-mandir sore hari di rumah. Mengapa dokter tidak boleh langsung meresepkan antipsikotik (baik risperidon, olanzapin, quetiapin, maupun haloperidol) sebagai pilihan pertama untuk BPSD (Behavioral and Psychological Symptoms of Dementia) ringan-sedang?',
    o: [
      'Black Box Warning peningkatan risiko kematian pada demensia',
      'Karena antipsikotik meningkatkan skor IQ lansia terlalu tinggi',
      'Karena antipsikotik menyembuhkan Alzheimer dalam 2 minggu',
      'Karena antipsikotik menyebabkan akromegali cepat pada lansia',
      'Karena antipsikotik memicu diabetes insipidus pada 90% kasus',
    ],
    c: 0,
    e: 'FDA Black Box Warning: antipsikotik meningkatkan angka kematian 1,6–1,7× (kardiovaskular, stroke, pneumonia) pada lansia dengan psikosis terkait demensia sehingga hanya dipakai bila intervensi perilaku gagal dan ada risiko bahaya serius.',
  },
  // 31
  {
    topic: 'Mekanisme Pertahanan Pada Gangguan Kepribadian Ambang: Splitting & Projective Identification',
    v: 'Saat dirawat di bangsal psikiatri, seorang pasien BPD memuji perawat shift pagi sebagai "malaikat paling peduli di bumi" lalu menuduh perawat shift sore sebagai "penjahat kejam yang membencinya", sehingga kedua kelompok staf hampir bertengkar membela atau menyalahkan pasien tersebut. Mekanisme pertahanan primitif khas BPD ini adalah?',
    o: [
      'Mekanisme pertahanan intelektualisasi',
      'Mekanisme matur sublimasi dan humor',
      'Splitting & Identifikasi Proyektif',
      'Sikap altruisme dan antisipasi matang',
      'Supresi sadar atas emosi tak nyaman',
    ],
    c: 2,
    e: 'Splitting adalah mekanisme pertahanan imatur klasik pada Gangguan Kepribadian Ambang (BPD) yang kerap memecah belah kekompakan tim perawat/dokter bila tidak dilakukan komunikasi tim terkoordinasi dan batasan tegas konsisten.',
  },
  // 32
  {
    topic: 'Psikiatri Forensik: Penilaian Pertanggungjawaban Pidana ("Not Guilty by Reason of Insanity")',
    v: 'Dalam evaluasi psikiatri forensik (pembuatan Visum et Repertum Psychiatricum) terhadap terdakwa kasus penyerangan yang mengidap gangguan jiwa, prinsip dasar yang dinilai dokter psikiatri untuk membantu hakim menentukan pertanggungjawaban pidana saat perbuatan dilakukan (mengacu Pasal 44 KUHP / kaidah M’Naghten) adalah?',
    o: [
      'Apakah latar belakang ekonomi keluarga terdakwa tergolong mampu?',
      'Apakah saat tindak pidana terdakwa mampu bedakan salah & kendalikan diri?',
      'Apakah terdakwa terlihat bersedih saat sidang 6 bulan kemudian?',
      'Apakah terdakwa pernah mengalami flu 1 minggu sebelum kejadian?',
      'Apakah terdakwa memiliki gelar pendidikan sarjana perguruan tinggi?',
    ],
    c: 1,
    e: 'Pertanggungjawaban pidana dalam psikiatri forensik berfokus pada kondisi mental pelaku TEPAT PADA SAAT PERISTIWA pidana terjadi — yakni apakah gejala penyakit jiwa aktif meniadakan pemahaman moral-hukum atau kemampuan mengarahkan kehendak.',
  },
  // 33
  {
    topic: 'Gangguan Kepribadian vs Perubahan Kepribadian Organik Pascacedera Kepala',
    v: 'Laki-laki 37 tahun yang sebelumnya penyabar, sangat bertanggung jawab, dan berprestasi di kantor mengalami trauma kepala berat (kecelakaan motor dengan kontusio lobus frontal bilateral 6 bulan lalu). Sejak sembuh secara fisik ia berubah menjadi sangat impulsif, kasar, jorok tidak peduli aturan sosial, apatis, dan sering melontarkan kata-kata tidak pantas tanpa merasa bersalah. Diagnosis yang jauh lebih tepat dibanding Gangguan Kepribadian Antisosial adalah?',
    o: [
      'Malingering',
      'Perubahan kepribadian akibat cedera otak',
      'Gangguan konversi',
      'Skizofrenia hebefrenik',
      'Gangguan Kepribadian Antisosial primer',
    ],
    c: 1,
    e: 'Gangguan kepribadian primer selalu berpola stabil sejak masa remaja/dewasa awal; perubahan kepribadian mendadak setelah usia dewasa wajib dicurigai cedera/tumor lobus frontal, stroke, infeksi SSP, atau demensia frontotemporal.',
  },
  // 34
  {
    topic: 'Kegawatan Overdosis Agen Antikolinergik / Kecubung / Difenhidramin',
    v: 'Remaja 17 tahun dibawa ke IGD dalam kondisi delirium gelisah, mengigau berbicara dengan benda tak nyata sambil melakukan gerakan memetik benang udara ("carphologia"), kulit sangat merah hangat tanpa keringat, mulut kering kerontang, retensi urin, bising usus menghilang, takikardia 142×/menit, dan pupil midriasis lebar — setelah menelan biji tanaman kecubung atau puluhan tablet mabuk perjalanan dimenhidrinat. Sindrom toksik klasik ini dan antidotumnya (bila berat tanpa kontraindikasi TCA/QRS lebar!) adalah?',
    o: [
      'Toksidrom antikolinergik; suportif, BZD & Fisostigmin',
      'Sindrom serotonin berat; berikan antidotum siproheptadin',
      'Sindrom putus alkohol berat; berikan vitamin tiamin saja',
      'Overdosis opioid akut; berikan antidotum nalokson IV',
      'Sindrom kolinergik akut; berikan antidotum atropin IV',
    ],
    c: 0,
    e: 'Toksidrom antikolinergik khas menimbulkan midriasis, kulit merah hangat kering anhidrosis, delirium dengan gerakan memetik udara, ileus, dan retensi urin; berbeda dengan simpatomimetik (amfetamin/kokain) di mana kulit pasien BASAH berkeringat deras dan bising usus normal/meningkat!',
  },
  // 35
  {
    topic: 'Gangguan Komunikasi: Gagap (Childhood-Onset Fluency Disorder)',
    v: 'Anak laki-laki 5 tahun sejak 8 bulan lalu mengalami pengulangan suku kata awal ("sa-sa-sa-saya mau ma-makan") dan jeda tegang saat mulai berbicara di depan teman, namun membaik saat bernyanyi atau berbicara berbisik sendirian. Sikap orang tua yang paling tepat dan intervensi terbaiknya adalah?',
    o: [
      'Lakukan pembedahan rekonstruksi pita suara di rumah sakit',
      'Sela terus ucapannya dan marahi anak agar bicara cepat',
      'Dengar tenang tanpa menyela & perlambat tempo bicara',
      'Berikan obat antipsikotik haloperidol 2 mg per hari',
      'Larang anak mengikuti kegiatan belajar di sekolah',
    ],
    c: 2,
    e: 'Disfluensi perkembangan ringan pada usia 2–4 tahun sering membaik spontan, namun gagap yang menetap > 6 bulan, disertai ketegangan motorik/menghindar bicara, atau setelah usia 5 tahun membutuhkan terapi wicara dini dengan lingkungan rumah suportif tidak terburu-buru.',
  },
  // 36
  {
    topic: 'Penyakit Huntington sebagai Penyebab Demensia, Korea, dan Depresi/Psikosis',
    v: 'Laki-laki 42 tahun datang dengan keluhan gerakan menyentak cepat tak terkendali seperti menari di jari tangan dan wajahnya (korea) yang makin berat sejak 2 tahun, disertai perubahan kepribadian menjadi sangat murung mudah marah dan penurunan kemampuan eksekutif kognitif. Ayahnya dahulu mengalami gejala serupa dan meninggal pada usia 52 tahun. Pada MRI otak tampak atrofi mencolok nukleus kaudatus dengan pembesaran tanduk frontal ventrikel lateral ("boxcar ventricles"). Kelainan genetik penyakit ini adalah?',
    o: [
      'Penyakit Huntington',
      'Defisiensi tiamin akibat alkohol',
      'Mutasi terkait-X resesif pada gen distrofin',
      'Infeksi prion sporadik',
      'Trisomi 21 resesif',
    ],
    c: 0,
    e: 'Penyakit Huntington (ekspansi CAG kromosom 4, autosomal dominan) memiliki trias gerakan koreoatetoid, gangguan psikiatri berat (depresi, iritabilitas, psikosis, risiko bunuh diri tinggi), dan demensia subkortikal progresif dengan atrofi nukleus kaudatus.',
  },
  // 37
  {
    topic: 'Prinsip Penanganan Restraint (Pengikatan Fisik) yang Aman dan Etis di IGD Psikiatri',
    v: 'Seorang pasien agitasi psikotik ekstrem terus menendang staf dan membenturkan kepalanya ke dinding setelah de-eskalasi verbal dan tawaran obat oral gagal, sehingga tim dokter memutuskan melakukan pengikatan fisik (restraint) sementara sembari menyuntikkan obat penenang. Aturan keamanan dan etika WAJIB dalam melakukan restraint fisik adalah?',
    o: [
      'Ikat pasien posisi tengkurap menekan dada 24 jam tanpa cek lagi',
      'Pasang fiksasi restraint pada seluruh pasien gangguan cemas ringan',
      'Restraint hanya pilihan akhir sementara dengan pantau TTV ketat',
      'Cukup ikat bagian leher dan satu kaki lalu tinggalkan pulang',
      'Tidak perlu memberi obat ataupun pemantauan pernapasan pasien',
    ],
    c: 2,
    e: 'Pengikatan/seklusi fisik merupakan tindakan terakhir jangka sangat pendek yang diawasi ketat terus-menerus (pantau jalan napas, sirkulasi distal, hidrasi, dan evaluasi medis berkala) serta haram dilakukan dalam posisi tengkurap menekan toraks.',
  },
  // 38
  {
    topic: 'Penyakit Creutzfeldt-Jakob (CJD) — Demensia Progresif Sangat Cepat',
    v: 'Perempuan 61 tahun yang 4 bulan lalu masih sehat bekerja sebagai guru mendadak mengalami penurunan kognitif sangat cepat dalam hitungan minggu hingga tidak mampu mengenali keluarganya dalam 3 bulan, disertai sentakan otot mioklonus yang mudah tercetus suara kaget ("startle myoclonus") dan ataksia berat. EEG memperlihatkan gelombang kompleks trifasik tajam periodik 1 Hz dan MRI DWI menunjukkan hiperintensitas kortikal ("cortical ribboning") dan nukleus kaudatus-putamen ("hockey stick sign"). Diagnosisnya adalah?',
    o: [
      'Penyakit Alzheimer klasik',
      'Penyakit Creutzfeldt-Jakob',
      'Pseudodemensia depresif',
      'Demensia vaskular ringan',
      'Sindrom Rett',
    ],
    c: 1,
    e: 'Berbeda dari Alzheimer atau FTD yang berlangsung menahun, Creutzfeldt-Jakob Disease (prion) berkembang amat cepat dalam hitungan minggu hingga bulan menuju mutisme akinetik dan kematian disertai startle myoclonus dan kompleks trifasik periodik pada EEG.',
  },
  // 39
  {
    topic: 'Sindrom Diogenes (Penelantaran Diri Berat pada Lansia)',
    v: 'Kakek 79 tahun hidup sendirian dibawa tetangga karena rumah bau busuk penuh sampah menumpuk, pakaian kotor penuh kutu, kuku panjang melengkung, malnutrisi, dan sama sekali tidak merasa malu atau bersalah atas keadaannya — bahkan menolak keras seluruh bantuan pembersihan maupun perawatan medis yang ditawarkan (padahal tidak selalu miskin). Sindrom klinis pengabaian diri ekstrem pada lansia ini disebut?',
    o: [
      'Sindrom Ganser',
      'Sindrom Capgras',
      'Sindrom Munchausen',
      'Sindrom Diogenes',
      'Sindrom Meigs',
    ],
    c: 3,
    e: 'Sindrom Diogenes ditandai pengabaian kebersihan diri & lingkungan secara ekstrem, penimbunan sampah, isolasi sosial, tanpa tilikan rasa malu pada lansia; dapat bersifat primer atau sekunder akibat demensia/psikosis.',
  },
  // 40
  {
    topic: 'Evaluasi Nyeri Psikis vs Nyeri Fisik pada Anak & Gangguan Somatik Pediatrik',
    v: 'Anak perempuan 10 tahun setiap pagi hari Senin–Jumat mengeluh sakit kepala atau sakit perut di sekitar pusar, tidak pernah membangunkannya dari tidur malam, tidak ada demam, berat badan naik baik sesuai kurva, dan semua hasil lab serta USG perut normal. Namun diketahui ia baru pindah sekolah dan sering diejek teman sekelasnya di hari masuk sekolah. Langkah paling bijaksana untuk dokter dan keluarga adalah?',
    o: [
      'Izinkan anak berhenti bersekolah total di rumah selama 1 tahun',
      'Berikan antibiotik spektrum luas dan antispasmodik dosis tinggi',
      'Lakukan laparoskopi diagnostik dan CT kepala ulang tiap bulan',
      'Berikan obat antipsikotik haloperidol 5 mg setiap pagi hari',
      'Yakinkan tak ada sakit organik, akui nyeri & atasi bullying',
    ],
    c: 4,
    e: 'Keluhan nyeri perut berulang fungsional/psikogenik pada anak sekolah khas memuncak pagi hari sekolah dan menghilang saat libur tanpa gejala bahaya ("red flags" seperti nyeri malam membangunkan tidur, turun BB, darah feses); atasi stresor (misal bullying) dan pertahankan kehadiran sekolah.',
  },
  // 41
  {
    topic: 'Transference dan Countertransference dalam Hubungan Dokter-Pasien',
    v: 'Seorang pasien perempuan 28 tahun selama sesi konseling tiba-tiba menjadi sangat marah atau terlalu bergantung memandang dokter laki-laki paruh baya seolah-olah dokter itu adalah ayahnya yang dulu otoriter dan dingin ("memindahkan perasaan terhadap figur masa lalu kepada dokter"). Sebaliknya, sang dokter merasa sangat jengkel tidak wajar atau justru terlalu ingin melindungi pasien secara emosional karena pasien mirip adiknya. Kedua fenomena psikodinamika tersebut secara berurutan disebut?',
    o: [
      'Splitting dan denial',
      'Proyeksi dan regresi',
      'Sublimasi dan humor',
      'Transferensi dan Kontratransferensi',
      'Formasi reaksi dan undoing',
    ],
    c: 3,
    e: 'Transferensi (dari pasien ke terapis/dokter) dan Kontratransferensi (dari dokter ke pasien) terjadi secara alamiah dalam relasi terapeutik; dokter wajib menyadari kontratransferensinya agar tetap objektif profesional dan menjaga batas etik.',
  },
  // 42
  {
    topic: 'Gangguan Kepribadian Paranoid vs Skizofrenia Paranoid',
    v: 'Laki-laki 45 tahun sejak muda dikenal amat pendendam, sulit percaya siapapun, selalu curiga istrinya mungkin menyembunyikan sesuatu, menafsirkan pujian tulus temannya sebagai sindiran tersembunyi, dan tidak pernah mau bercerita hal pribadi karena takut dimanfaatkan. Namun ia tetap bekerja baik, tidak pernah mendengar suara halusinasi, dan tidak memiliki waham aneh sistematis bahwa CIA menanam chip di otaknya. Diagnosis yang tepat adalah?',
    o: [
      'Gangguan waham menetap',
      'Gangguan Kepribadian Paranoid',
      'Gangguan skizotipal',
      'Gangguan kepribadian dependen',
      'Skizofrenia paranoid',
    ],
    c: 1,
    e: 'Gangguan Kepribadian Paranoid berada pada tingkat kecurigaan dan ketidakpercayaan kronis terhadap motif orang lain tanpa kehilangan uji realitas penuh berupa waham tetap atau halusinasi.',
  },
  // 43
  {
    topic: 'Sindrom Sundowning (Perburukan Sore-Malam pada Demensia/Delirium)',
    v: 'Keluarga pasien Penyakit Alzheimer mengeluhkan kakeknya selalu tenang kooperatif di pagi dan siang hari, namun tepat menjelang matahari terbenam pukul 17.00–21.00 malam ia menjadi sangat bingung, curiga rumahnya bukan rumahnya ("mau pulang ke rumah orang tua"), dan mondar-mandir gelisah. Fenomena ini disebut "Sundowning" dan intervensi lingkungan pertama yang paling membantu adalah?',
    o: [
      'Berdebat keras membuktikan sertifikat rumah di depannya',
      'Berikan tablet alprazolam 2 mg rutin setiap jam 5 sore',
      'Jaga rutinitas terstruktur & maksimalkan cahaya terang sore',
      'Matikan seluruh lampu rumah sejak jam 4 sore agar gelap',
      'Ikat pasien di kursi ruang tamu setiap sore menjelang magrib',
    ],
    c: 2,
    e: 'Sundowning sering muncul akibat kelelahan akhir hari dan berkurangnya petunjuk visual ruangan saat gelap; perbaikan pencahayaan, rutinitas terprediksi, aktivitas siang cukup, dan validasi lembut menenangkan tanpa obat sedatif berbahaya.',
  },
  // 44
  {
    topic: 'Kekerasan Rumah Tangga (KDRT) & Sikap Dokter Terhadap Kerahasiaan vs Keselamatan',
    v: 'Perempuan 31 tahun datang berobat luka memar berulang di lengan dan wajah yang awalnya ia katakan "jatuh terpeleset di kamar mandi", namun setelah dokter menanyakan secara empatik berdua saja di ruang tertutup (tanpa suami menunggu di dalam!) ia menangis mengaku dipukul suaminya saat mabuk. Langkah klinis yang benar adalah?',
    o: [
      'Abaikan memarnya dan hanya beri parasetamol tanpa bertanya apapun',
      'Panggil suaminya masuk ke ruangan langsung untuk memarahi keduanya',
      'Validasi, obati & dokumentasikan cedera, beri layanan perlindungan',
      'Suruh pasien lebih menuruti suaminya agar tidak dipukul kembali',
      'Laporkan foto luka pasien ke media sosial resmi klinik pratama',
    ],
    c: 2,
    e: 'Pada dugaan KDRT dewasa, wawancara wajib dilakukan secara privat tanpa kehadiran terduga pelaku; fokus pada keselamatan, dokumentasi medis akurat, pemberian sumber rujukan rumah aman/konseling, dan menghargai keputusan pasien tanpa menyalahkan korban.',
  },
  // 45
  {
    topic: 'Gangguan Pemusatan Perhatian pada Dewasa (Adult ADHD)',
    v: 'Laki-laki 28 tahun datang mengeluh sepanjang karier kerjanya sering dimarahi atasan karena terus-menerus menunda tugas detail, ceroboh salah ketik, sering lupa jadwal rapat, dan gelisah tak sabar saat mengantre. Saat digali masa kecilnya dan ditanya rapor SD, ternyata sejak usia 7 tahun ia memang sudah dikenal sangat pelamun tidak fokus, sering hilang buku, dan sangat hiperaktif tidak bisa diam di kelas (tetapi belum pernah terdiagnosis saat kecil). Kesimpulan klinisnya adalah?',
    o: [
      'ADHD mustahil ada di dewasa karena hilang 100% di usia 18 thn',
      'Demensia degeneratif awitan sangat dini pada usia produktif',
      'Gangguan skizofrenia awitan baru yang dominan gejala negatif',
      'Gangguan kepribadian skizoid dengan penyempitan afek sosial',
      'Adult ADHD (gejala menetap sejak usia < 12 tahun)',
    ],
    c: 4,
    e: 'ADHD bukan gangguan yang semata menghilang saat dewasa; banyak pasien baru terdiagnosis di perguruan tinggi atau dunia kerja saat tuntutan fungsi eksekutif meningkat, dengan bukti historis gejala sudah ada sebelum usia 12 tahun.',
  },
  // 46
  {
    topic: 'Pseudoseizure vs Delirium vs Katatonia Organik pada Lansia / Medis',
    v: 'Seorang pasien perempuan 67 tahun dirawat karena pneumonia berat tiba-tiba mengalami stupor membisu tidak bergerak (mutisme, posturing, mempertahankan posisi ekstremitas saat diangkat — katatonia) dan diketahui sebelumnya menderita depresi berat. Apakah katatonia hanya bisa terjadi pada Skizofrenia Katatonik?',
    o: [
      'Katatonia adalah tanda patognomonik gangguan kepribadian histrionik',
      'Katatonia selalu disebabkan oleh fobia spesifik',
      'Tidak; pengobatan awalnya tetap singkirkan sebab organik + uji Lorazepam',
      'Katatonia tidak pernah merespons benzodiazepin',
      'Ya, 100% katatonia hanya ada pada skizofrenia',
    ],
    c: 2,
    e: 'Dalam DSM-5 katatonia menjadi specifier yang dapat menyertai gangguan bipolar, depresi mayor, gangguan psikotik, maupun kondisi medis umum (mis. ensefalitis anti-NMDA, putus obat); respons cepat terhadap lorazepam membantu konfirmasi sekaligus terapi.',
  },
  // 47
  {
    topic: 'Gangguan Kepribadian Narsistik (Kerentanan Tersembunyi Terhadap Depresi/Amarah)',
    v: 'Laki-laki 38 tahun eksekutif perusahaan selalu memamerkan pencapaiannya sebagai "jenius tak tertandingi", meremehkan pegawai bawahan sebagai orang bodoh, tidak mau mengantre seperti masyarakat umum karena merasa berhak mendapat perlakuan istimewa ("sense of entitlement"), serta tidak berempati saat temannya berduka. Namun ketika proyeknya gagal dan ia mendapat kritik objektif ringan, ia mendadak mengamuk ("narcissistic rage") atau jatuh murung merasa hancur. Diagnosis gangguan kepribadian ini adalah?',
    o: [
      'Gangguan kepribadian menghindar',
      'Gangguan kepribadian skizoid',
      'Gangguan kepribadian dependen',
      'Gangguan Kepribadian Narsistik',
      'OCD',
    ],
    c: 3,
    e: 'Di balik topeng grandiositas, arogansi, dan kurangnya empati, penderita Gangguan Kepribadian Narsistik sebenarnya memiliki harga diri yang sangat rapuh dan amat sensitif terhadap kritik maupun kegagalan.',
  },
  // 48
  {
    topic: 'Penilaian Risiko Kekerasan Terhadap Orang Lain (Tarasoff Duty)',
    v: 'Dalam sesi psikoterapi, seorang pasien dengan waham cemburu paranoid berat secara spesifik mengancam sambil menunjukkan foto dan alamat: "Sepulang dari klinik ini saya akan langsung ke kantor mantan pacar saya si Sinta untuk membunuhnya hari ini dengan pisau di tas saya!" Meskipun dokter terikat sumpah kerahasiaan medis pasien, tindakan etis dan hukum yang WAJIB segera dilakukan dokter adalah?',
    o: [
      'Berikan resep alprazolam lalu biarkan pasien membawa pisau keluar',
      'Tetap diam menjaga rahasia medis tanpa memperingatkan pihak manapun',
      'Suruh pasien menyelesaikan masalahnya sendiri secara cepat di rumah',
      'Cukup mendoakan keselamatan calon korban tanpa menelepon siapapun',
      'Kecualikan rahasia demi keselamatan: peringatkan korban & lapor polisi',
    ],
    c: 4,
    e: 'Kerahasiaan dokter-pasien memiliki pengecualian etis-hukum universal apabila ada ancaman bahaya serius, spesifik, dan iminen terhadap keselamatan jiwa orang lain yang dapat diidentifikasi atau terhadap diri pasien sendiri.',
  },
  // 49
  {
    topic: 'Delirium Akibat Obat Antikolinergik pada Lansia ("Polypharmacy")',
    v: 'Nenek 79 tahun dengan riwayat gangguan tidur, alergi, dan sering kencing tiba-tiba menjadi bingung di rumah, berhalusinasi melihat benang di selimut, mulut kering, dan sulit kencing setelah seminggu mengonsumsi kombinasi obat baru dari tiga klinik berbeda: Amitriptilin, Difenhidramin, dan Oksibutinin. Penyebab iatrogenik klasik delirium ini adalah?',
    o: [
      'Beban antikolinergik polifarmasi',
      'Hipertiroidisme berat',
      'Defisiensi vitamin C',
      'Infeksi cacing tambang',
      'Kelebihan dopamin',
    ],
    c: 0,
    e: 'Obat-obatan dengan sifat antimuskarinik kuat (antihistamin gen 1 seperti difenhidramin/CTM, antidepresan trisiklik amitriptilin, antispasmodik buli oksibutinin, dan triheksifenidil) merupakan penyebab tersering delirium iatrogenik pada pasien geriatri.',
  },
  // 50
  {
    topic: 'Kegawatan Psikiatri pada Kehamilan & Menyusui: Prinsip "Healthy Mother, Healthy Baby"',
    v: 'Seorang ibu hamil trimester II mengalami Gangguan Depresi Mayor Berat disertai pikiran bunuh diri dan tidak sanggup makan atau merawat diri karena takut semua obat psikiatri akan meracuni bayinya. Edukasi konseling risiko-manfaat paling seimbang dari dokter kandungan dan psikiater adalah?',
    o: [
      'Wajib minum asam valproat & litium dosis tinggi sekaligus selama hamil',
      'Penyakit jiwa berat ibu hamil tak pengaruhi janin; tahan tanpa obat',
      'Wajib konsumsi diazepam 30 mg/hari terus-menerus hingga persalinan',
      'Selalu lakukan terminasi kehamilan pada setiap depresi trimester II',
      'Depresi berat tak diobati bahayakan ibu-janin; CBT/obat aman/ECT',
    ],
    c: 4,
    e: 'Dalam psikiatri perinatal, keputusan terapi selalu menimbang risiko paparan obat (yang umumnya sangat kecil pada SSRI tertentu seperti sertralin) dibandingkan risiko besar penyakit jiwa berat yang dibiarkan tak tertangani terhadap keselamatan ibu dan perkembangan janin.',
  },
];

export const PSIKIATRI_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `psikiatri-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
