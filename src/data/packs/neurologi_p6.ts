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
    topic: 'Penyakit Parkinson: Gejala Kardinal & Terapi Awal',
    v: 'Laki-laki 67 tahun dibawa keluarga karena sejak 1 tahun terakhir tangan kanannya sering gemetar saat sedang istirahat di pangkuan ("pill-rolling tremor" 4–6 Hz yang berkurang saat hendak mengambil gelas), gerakannya menjadi sangat lambat saat mengenakan kancing baju (bradikinesia), wajah kurang berekspresi (mask face), otot lengan terasa kaku dengan tahanan berentak saat digerakkan pasif (cogwheel rigidity), dan berjalan langkah kecil-kecil menyeret dengan tubuh membungkuk (festinating gait). Patologi utama dan terapi paling efektif memperbaiki gejala motoriknya adalah?',
    o: [
      'Kelebihan dopamin di striatum; Haloperidol',
      'Penumpukan tembaga di hati; Penisilamin',
      'Degenerasi dopamin substansia nigra; Levodopa',
      'Demielinasi saraf tepi; imunoglobulin IVIG',
      'Hilangnya neuron kolinergik korteks; Donepezil',
    ],
    c: 2,
    e: 'Empat ciri kardinal Parkinson: Bradikinesia (wajib ada), Resting tremor (pill-rolling, asimetris), Rigiditas (cogwheel/lead-pipe), dan Instabilitas postural (biasanya muncul lebih lambat). Levodopa + penghambat dekarboksilase perifer (Karbidopa/Benserazid) adalah terapi simtomatik terkuat.',
  },
  // 2
  {
    topic: 'Parkinsonisme Akibat Obat vs Penyakit Parkinson Idiopatik',
    v: 'Perempuan 58 tahun mengeluh kedua tangannya gemetar kaku, gerakan lambat, dan wajah kaku sejak 2 bulan terakhir. Berbeda dengan Parkinson idiopatik yang awalnya asimetris, gejala pada pasien ini simetris bilateral, muncul cepat dalam beberapa minggu, dan dari anamnesis ia rutin meminum Metoklopramid 3×1 sejak 3 bulan untuk keluhan mual lambung (atau antipsikotik haloperidol/risperidon). Langkah tata laksana utamanya adalah?',
    o: [
      'Tambahkan Levodopa dosis maksimal sambil meneruskan Metoklopramid',
      'Berikan Haloperidol tambahan',
      'Operasi Deep Brain Stimulation segera',
      'Berikan Donepezil',
      'Hentikan atau ganti obat antagonis reseptor dopamin pemicu',
    ],
    c: 4,
    e: 'Drug-induced parkinsonism (antipsikotik tipikal/atipikal tertentu, metoklopramid, flunarizin, asam valproat) biasanya simetris subakut; penghentian obat pemicu merupakan langkah kuratif utama.',
  },
  // 3
  {
    topic: 'Tremor Esensial vs Tremor Parkinson',
    v: 'Laki-laki 48 tahun (ayah dan kakaknya mengalami hal serupa) mengeluh kedua tangannya gemetar saat ia memegang cangkir kopi untuk minum, menulis, atau merentangkan tangan ke depan (postural/kinetic tremor), namun tangannya TIDAK gemetar sama sekali ketika diletakkan rileks di pangkuan. Ia juga menyadari getaran sedikit mereda sementara setelah minum sedikit alkohol. Tidak ada bradikinesia maupun rigiditas. Terapi lini pertama pilihan untuk tremor esensial adalah?',
    o: [
      'Levodopa + Karbidopa',
      'Propranolol atau Primidon',
      'Triheksifenidil dosis tinggi',
      'Haloperidol',
      'Karbamazepin',
    ],
    c: 1,
    e: 'Tremor esensial merupakan gangguan gerak tersering (sering autosomal dominan): tremor aksi/postural simetris di kedua tangan (dan kadang kepala/suara), tanpa bradikinesia/rigiditas, mereda dengan etanol, dan diterapi lini pertama Propranolol atau Primidon.',
  },
  // 4
  {
    topic: 'Penyakit Huntington',
    v: 'Laki-laki 39 tahun datang karena gerakan-gerakan menyentak tidak disengaja, cepat, seperti menari tak teratur di jari tangan, wajah, dan bahu (korea) yang makin memberat sejak 1 tahun, disertai perubahan kepribadian mudah marah dan penurunan memori dini. Ayahnya pernah menderita gejala serupa dan meninggal bunuh diri di usia 48 tahun ("fenomena antisipasi genetik"). MRI menunjukkan atrofi nukleus kaudatus sehingga tanduk anterior ventrikel lateral tampak mengotak. Kelainan genetik dan neurotransmiter utama yang meningkat relatif sehingga memicu korea adalah?',
    o: [
      'Ekspansi CAG; inhibitor VMAT2',
      'Defisiensi kronis vitamin B12',
      'Mutasi gen APC di kromosom 5',
      'Infeksi bakteri Streptokokus',
      'Defisiensi dopamin striatum murni',
    ],
    c: 0,
    e: 'Penyakit Huntington diwariskan secara autosomal dominan akibat ekspansi pengulangan CAG (> 36–40 kali) gen HTT kromosom 4 dengan fenomena antisipasi (onset makin muda di generasi berikutnya); terapi simtomatik koreanya Tetrabenazin atau antagonis dopamin.',
  },
  // 5
  {
    topic: 'Demensia Alzheimer vs Demensia Vaskular vs Demensia Lewy Body',
    v: 'Perempuan 75 tahun dibawa keluarga karena sejak 2 tahun terakhir semakin pelupa terhadap kejadian yang baru saja terjadi (sering menanyakan pertanyaan sama berulang-ulang, lupa mematikan kompor, tersesat di jalan pulang dekat rumah, kesulitan menyebut nama benda/afasia anomik), sementara riwayat stroke mendadak tidak ada dan gejala memburuk secara perlahan-kontinu. Pemeriksaan fisik motorik dan gait normal. Diagnosis dan terapi farmakologis lini pertamanya adalah?',
    o: [
      'Gangguan depresi mayor berat pada lansia',
      'Demensia vaskular; aspirin dosis tunggal',
      'Delirium akut; injeksi haloperidol IV',
      'Hidrosefalus tekanan normal; asetazolamid',
      'Penyakit Alzheimer; penghambat kolinesterase',
    ],
    c: 4,
    e: 'Penyakit Alzheimer adalah penyebab demensia tersering (~60–70%): progresi perlahan-kontinu diawali gangguan memori episodik baru, disfungsi visuospasial, dan bahasa; Donepezil/Rivastigmin/Galantamin meningkatkan asetilkolin sinaptik untuk memperlambat perburukan gejala kognitif.',
  },
  // 6
  {
    topic: 'Demensia Badan Lewy (Dementia with Lewy Bodies / DLB)',
    v: 'Laki-laki 73 tahun datang dengan penurunan daya ingat yang sangat BERFLUKTUASI dari hari ke hari, sering melihat HALUSINASI VISUAL nyata dan detail (melihat anak-anak kecil atau binatang duduk di ruang tamu padahal tidak ada), gangguan perilaku tidur REM (berteriak/memukul saat bermimpi), serta baru-baru ini muncul kekakuan dan berjalan lambat (parkinsonisme), ditambah riwayat pingsan berulang. Hal penting yang HARUS dihindari bila mengobati halusinasi pasien ini adalah?',
    o: [
      'Melakukan evaluasi tajam penglihatan berkala',
      'Menggunakan jadwal jam tidur yang teratur',
      'Menjaga pencahayaan ruangan tetap optimal',
      'Hindari antipsikotik tipikal',
      'Menggunakan obat Rivastigmin atau Donepezil',
    ],
    c: 3,
    e: 'Demensia Badan Lewy (DLB) memadukan demensia + fluktuasi kognisi + halusinasi visual terstruktur dini + parkinsonisme spontan (dalam 1 tahun dari onset demensia); penghambat kolinesterase (Rivastigmin/Donepezil) cukup baik membantu kognisi dan halusinasi, sedangkan antipsikotik D2 kuat sangat berbahaya.',
  },
  // 7
  {
    topic: 'Hidrosefalus Tekanan Normal (Normal Pressure Hydrocephalus / NPH)',
    v: 'Laki-laki 71 tahun dibawa keluarga karena dalam 6 bulan terakhir sering terjatuh akibat berjalan sangat lambat dengan kaki terasa menempel lengket di lantai ("magnetic gait"), disertai kebingungan/pelupa progresif dan sering mengompol sebelum sampai ke kamar mandi (inkontinensia urin). MRI kepala memperlihatkan pembesaran seluruh ventrikel otak (Evans index > 0,3) TANPA penyumbatan aliran LCS dan tidak sebanding dengan atrofi sulkus korteks. Trias klasik ini disebut?',
    o: [
      'Penyakit Alzheimer stadium lanjut',
      'Penyakit Parkinson stadium dini',
      'Sindrom kompresi Cauda Equina',
      'Hidrosefalus tekanan normal',
      'Stroke iskemik lakunar tunggal',
    ],
    c: 3,
    e: 'NPH merupakan salah satu demensia yang berpotensi REVERSIBEL dengan trias klasik: gangguan cara berjalan (paling awal, ataksia apraxia/magnetic gait), inkontinensia urin, dan gangguan kognitif ringan-sedang. Tes tap LCS (pengeluaran 30–50 mL LCS menilai perbaikan gait sementara) memprediksi keberhasilan VP Shunt.',
  },
  // 8
  {
    topic: 'Pseudodemensia Depresif vs Demensia Organik',
    v: 'Laki-laki 68 tahun sejak istrinya meninggal 3 bulan lalu tampak sangat pelupa, malas beraktivitas, tidak nafsu makan, sulit tidur, dan lambat menjawab pertanyaan di klinik dengan sering mengatakan "saya tidak tahu / saya lupa" tanpa berusaha menebak, namun keluarganya mengatakan ingatannya masih baik bila sangat didorong dan onset keluhannya cukup jelas sejak berkabung. Kondisi yang dapat membaik total dengan terapi antidepresan (SSRI) ini adalah?',
    o: [
      'Pseudodemensia akibat Depresi Mayor',
      'Demensia lobus frontotemporal',
      'Demensia Alzheimer ireversibel',
      'Penyakit prion Creutzfeldt-Jakob',
      'Penyakit Huntington herediter',
    ],
    c: 0,
    e: 'Pada pseudodemensia depresif: onset relatif jelas terkait stresor/afek depresif, pasien menyadari dan mengeluhkan kemunduran memorinya, sering menjawab "tidak tahu" (vs pasien Alzheimer yang cenderung menyangkal/konfabulasi), dan membaik dengan antidepresan (SSRI).',
  },
  // 9
  {
    topic: 'Kompresi Medula Spinalis Akut / Sindrom Kauda Ekuina (Cauda Equina Syndrome)',
    v: 'Laki-laki 46 tahun dengan riwayat nyeri punggung bawah kronis sejak kemarin mendadak tidak bisa buang air kecil (retensi urin akut yang akhirnya meluber menetes), baal/mati rasa di sekitar bokong, perineum, dan paha bagian dalam seperti area duduk di atas pelana kuda ("saddle anesthesia"), kelemahan berat kedua tungkai bawah, serta tonus sfingter ani mengendor pada colok dubur. Tindakan pencitraan dan intervensi darurat yang tidak boleh ditunda > 24–48 jam adalah?',
    o: [
      'Pemasangan traksi kaki beban ringan saja',
      'Fisioterapi dan tirah baring di rumah 2 minggu',
      'Pemberian ibuprofen oral lalu kontrol 1 bulan',
      'Lakukan pemeriksaan pungsi lumbal lebih dulu',
      'MRI lumbosakral cito + Dekompresi Bedah',
    ],
    c: 4,
    e: 'Sindrom Kauda Ekuina (kompresi akar saraf di bawah L1–L2 akibat HNP masif sentral, tumor, atau abses epidural) adalah kegawatan bedah mutlak: saddle anesthesia + disfungsi kandung kemih/usus + paraparesis LMN -> MRI CITO + laminektomi dekompresi segera.',
  },
  // 10
  {
    topic: 'Sindrom Medula Spinalis: Brown-Sequard (Hemiseksi Medula)',
    v: 'Laki-laki 28 tahun datang setelah ditusuk pisau tepat di punggung setinggi vertebra torakal T8 sisi KANAN. Pemeriksaan neurologis tungkai menunjukkan: (1) Kelumpuhan tipe UMN dan hilangnya sensasi getar serta posisi sendi (propriosepsi) pada tungkai KANAN (ipsilateral), dan (2) Hilangnya sensasi nyeri serta suhu pada tungkai KIRI mulai 1–2 segmen di bawah T8 (kontralateral). Sindrom lesi medula spinalis ini adalah?',
    o: [
      'Sindrom Korda Anterior',
      'Sindrom Korda Sentral',
      'Sindrom Brown-Sequard',
      'Siringomielia',
      'Sindrom Kauda Ekuina',
    ],
    c: 2,
    e: 'Pada hemiseksi medula spinalis (Brown-Sequard): traktus kortikospinalis (motorik) dan kolumna dorsalis (getar/propriosepsi) sudah menyilang di batang otak sehingga defisitnya IPSILATERAL di bawah lesi, sedangkan traktus spinotalamikus (nyeri/suhu) menyilang 1–2 segmen di medula spinalis sehingga defisitnya KONTRALATERAL.',
  },
  // 11
  {
    topic: 'Sindrom Korda Sentral (Central Cord Syndrome)',
    v: 'Laki-laki 65 tahun dengan spondilosis servikalis jatuh tersungkur dengan dagu terbentur sehingga leher mengalami hiperekstensi mendadak. Di IGD ia mengalami kelemahan otot yang JAUH LEBIH BERAT pada kedua LENGAN dan TANGAN dibandingkan kedua tungkainya ("man-in-a-barrel" / diplegia brakialis), disertai gangguan sensasi nyeri-suhu berpola seperti jubah di bahu-lengan atas dan retensi urin ringan. Sindrom medula spinalis ini adalah?',
    o: [
      'Sindrom batang otak Wallenberg',
      'Sindrom Korda Sentral',
      'Sindrom Guillain-Barre akut',
      'Sindrom Brown-Sequard',
      'Anterior Cord Syndrome',
    ],
    c: 1,
    e: 'Pada somatotopi traktus kortikospinalis servikal, serabut penggerak ekstremitas atas berada di sisi paling medial dekat kanalis sentralis dan tungkai di lateral; trauma hiperekstensi pada lansia dengan kanalis servikal sempit merusak area sentral menghasilkan kelemahan lengan >> tungkai.',
  },
  // 12
  {
    topic: 'Siringomielia (Kista Kanalis Sentralis Medula)',
    v: 'Laki-laki 33 tahun dengan riwayat malformasi Arnold-Chiari tipe I datang karena sering tidak sadar tangannya terbakar rokok atau air panas tanpa merasa sakit sama sekali, disertai atrofi otot-otot kecil kedua tangan. Pemeriksaan menemukan hilangnya sensasi nyeri dan suhu secara simetris seperti pola mantel/jubah ("cape-like distribution") di kedua bahu dan lengan, SEMENTARA sensasi raba halus, getar, dan posisi sendi tetap UTUH (disosiasi sensorik). Lesi kavitas berisi cairan di dalam medula spinalis servikalis ini disebut?',
    o: [
      'Neuropati diabetik kaus kaki-sarung tangan',
      'Sklerosis lateral amiotrofik',
      'Sindrom Brown-Sequard',
      'Tabes dorsalis',
      'Siringomielia',
    ],
    c: 4,
    e: 'Ekspansi rongga cairan sentral medula (syrinx) memutus serabut traktus spinotalamikus yang menyilang di komisura anterior (menyebabkan hilangnya nyeri/suhu bilateral berpola jubah) dan merusak kornu anterior (kelemahan/atrofi tangan) dengan tetap menjaga kolumna dorsalis di posterior.',
  },
  // 13
  {
    topic: 'Degenerasi Kombinasi Subakut (Defisiensi Vitamin B12)',
    v: 'Perempuan 56 tahun dengan anemia pernisiosa (gastritis autoimun atau riwayat gastrektomi total/vegan ketat jangka panjang) datang dengan kesemutan di kedua kaki-tangan, jalan sempoyongan yang JAUH MEMBURUK saat memejamkan mata di ruang gelap (uji Romberg positif), hilangnya sensasi getar garputala dan posisi jari kaki (kolumna dorsalis), disertai kelemahan tungkai spastik dengan refleks Babinski positif (traktus kortikospinalis). Lab: Hb 8,9 g/dL, MCV 115 fL. Kelainan neurologis medula spinalis ini adalah?',
    o: [
      'Poliomielitis',
      'Siringomielia',
      'Tabes dorsalis',
      'Degenerasi kombinasi subakut',
      'Sindrom Guillain-Barre',
    ],
    c: 3,
    e: 'Defisiensi Vitamin B12 (kobalamin) mengganggu sintesis mielin (akumulasi asam metilmalonat dan homosistein) menyebabkan degenerasi kolumna dorsalis (hilang getar/propriosepsi, Romberg +) + traktus kortikospinalis (spastik, Babinski +) + neuropati perifer + anemia makrositik.',
  },
  // 14
  {
    topic: 'Hernia Nukleus Pulposus (HNP) Lumbalis & Tes Lasegue',
    v: 'Laki-laki 41 tahun buruh angkut mengeluh nyeri punggung bawah setelah mengangkat beban berat kemarin yang menjalar tajam seperti setrum menuruni bagian belakang paha dan betis sisi luar hingga telapak/sisi luar kaki kanan (radikulopati S1), disertai kesemutan, refleks tendon Achilles kanan MENURUN, dan kesulitan berjalan jinjit di atas ujung jari kaki kanan. Tes pengangkatan tungkai lurus (Straight Leg Raise / Lasegue) positif pada sudut 35°. Langkah tata laksana awal bila TIDAK ada red flag cauda equina/kelemahan progresif berat adalah?',
    o: [
      'Kortikosteroid IV dosis pulse 1.000 mg/hari 2 minggu',
      'Tindakan pemasangan kateter Foley menetap permanen',
      'Konservatif 4–6 mgg + analgesik; MRI bila tak membaik',
      'Tindakan pemasangan traksi tulang belakang leher',
      'Langsung operasi laminektomi besok pagi pada semua HNP',
    ],
    c: 2,
    e: 'Sebagian besar (> 80–90%) radikulopati lumbal akut akibat HNP membaik spontan dalam 4–6 minggu dengan terapi konservatif (tetap beraktivitas ringan, OAINS, fisioterapi); pencitraan MRI dini dan bedah segera dicadangkan untuk red flags (cauda equina, kelemahan motorik berat/progresif, curiga infeksi/keganasan/fraktur).',
  },
  // 15
  {
    topic: 'Lokalisasi Akar Saraf Radikulopati Lumbal (L4, L5, S1)',
    v: 'Laki-laki 44 tahun dengan nyeri pinggang menjalar ke tungkai kiri menunjukkan gejala khas: tidak mampu mengangkat punggung kaki ke atas / dorsofleksi pergelangan kaki dan ibu jari kaki ("foot drop"), disertai baal di punggung kaki dan sisi lateral betis (sela jari I–II), sementara refleks lutut dan Achilles relatif masih normal. Akar saraf yang terjepit pada HNP L4–L5 ini adalah?',
    o: [
      'Akar saraf L4',
      'Akar saraf C5',
      'Akar saraf S1',
      'Akar saraf L5',
      'Saraf ulnaris',
    ],
    c: 3,
    e: 'Pemetaan praktis radikulopati lumbal: L4 = ekstensi lutut (refleks patela turun, baal maleolus medial); L5 = dorsofleksi jempol/kaki (foot drop, baal punggung kaki/lateral betis, refleks normal); S1 = plantarfleksi/jinjit (refleks Achilles turun, baal lateral/telapak kaki).',
  },
  // 16
  {
    topic: 'Sindrom Terowongan Karpal (Carpal Tunnel Syndrome / CTS)',
    v: 'Perempuan 42 tahun penjahit dan pengguna komputer (atau ibu hamil trimester III / hipotiroidisme) mengeluh kesemutan, nyeri seperti tertusuk jarum, dan baal pada ibu jari, jari telunjuk, jari tengah, dan setengah sisi radial jari manis tangan kanan yang sering membangunkannya di malam hari sehingga ia harus mengibas-ngibaskan tangannya ("flick sign"). Ketukan pada pergelangan tangan bagian volar memicu kesemutan menjalar ke jari (Tinel sign +) dan menekuk pergelangan tangan 60 detik memicu gejala serupa (Phalen sign +), disertai atrofi otot tenar. Saraf yang terjepit adalah?',
    o: [
      'Nervus ulnaris di terowongan Guyon',
      'Nervus muskulokutaneus',
      'Nervus aksilaris',
      'Nervus radialis di sulkus spiralis humerus',
      'Nervus medianus di terowongan karpal',
    ],
    c: 4,
    e: 'CTS akibat kompresi N. medianus di bawah retinakulum fleksor pergelangan tangan mengenai 3,5 jari lateral palmar dan otot tenar (pollicis brevis); terapi awal derajat ringan-sedang adalah bidai netral pergelangan tangan malam hari (wrist splint) + kurangi aktivitas repetitif/injeksi steroid lokal, sedangkan atrofi tenar berat indikasi bedah release.',
  },
  // 17
  {
    topic: 'Cedera Nervus Radialis ("Wrist Drop" / Saturday Night Palsy)',
    v: 'Laki-laki 30 tahun tertidur semalaman dalam kondisi mabuk dengan lengan kanan menggantung menindih sandaran kursi keras (atau pasien pasca fraktur 1/3 tengah diafisis humerus). Pagi ini ia tidak mampu meluruskan pergelangan tangan dan jari-jari tangan kanannya sehingga pergelangan tangan jatuh terkulai lemas ("wrist drop") disertai baal ringan di punggung sela jari I–II. Saraf yang mengalami neuropati kompresi di sulkus spiralis humerus adalah?',
    o: [
      'Nervus ulnaris',
      'Nervus medianus',
      'Nervus peroneus komunis',
      'Nervus radialis',
      'Nervus aksilaris',
    ],
    c: 3,
    e: 'Nervus radialis berjalan melingkari sulkus spiralis humerus; kompresi ("Saturday night palsy") atau fraktur batang humerus melumpuhkan otot ekstensor pergelangan tangan dan jari sehingga terjadi wrist drop.',
  },
  // 18
  {
    topic: 'Cedera Nervus Peroneus Komunis ("Foot Drop")',
    v: 'Laki-laki 38 tahun setelah duduk bersila sangat lama atau mengalami fraktur kaput fibula/pemasangan gips lutut terlalu ketat datang dengan ketidakmampuan mengangkat ujung kaki kanannya saat melangkah sehingga berjalan dengan lutut diangkat tinggi-tinggi agar ujung sepatu tidak tersandung lantai ("steppage gait" / foot drop), disertai baal di punggung kaki. Berbeda dengan radikulopati L5 yang juga menyebabkan nyeri pinggang dan kelemahan inversi kaki, neuropati perifer murni yang terjadi di kaput fibula adalah?',
    o: [
      'Nervus obturatorius',
      'Nervus femoralis',
      'Nervus tibialis posterior',
      'Nervus iskiadikus total',
      'Nervus peroneus komunis',
    ],
    c: 4,
    e: 'Nervus peroneus komunis melingkari leher/kaput fibula secara superfisial sehingga rentan cedera tekan/fraktur fibula proksimal; menimbulkan kelemahan dorsofleksi + eversi kaki (sementara otot tibialis posterior untuk inversi masih utuh — membedakannya dari lesi akar L5!).',
  },
  // 19
  {
    topic: 'Polineuropati Diabetik (Pola Stocking-and-Glove)',
    v: 'Perempuan 58 tahun penyandang DM tipe 2 selama 12 tahun dengan HbA1c 9,2% datang mengeluh kedua telapak kaki terasa kebas seperti memakai kaus kaki tebal ("stocking distribution"), kadang terasa panas seperti terbakar dan kesemutan yang sangat mengganggu terutama malam hari, serta pemeriksaan monofilamen 10-g menunjukkan hilangnya sensasi protektif kedua kaki dan refleks Achilles turun bilateral. Terapi farmakologis lini pertama untuk meredakan nyeri neuropati diabetiknya selain kontrol glukosa adalah?',
    o: [
      'Kortikosteroid oral dosis tinggi jangka panjang',
      'Duloksetin, Pregabalin, atau Amitriptilin',
      'Terapi antibiotik oral spektrum luas 14 hari',
      'Vitamin B1 tunggal tanpa antinyeri atau antipsikotik',
      'Analgetik ibuprofen 3 × 800 mg jangka panjang',
    ],
    c: 1,
    e: 'Neuropati diabetik tersering adalah polineuropati sensorimotor simetris distal ("stocking-and-glove"); terapi nyeri neuropatik lini pertama adalah Pregabalin/Gabapentin, Duloksetin/Venlafaxine, atau Amitriptilin/Nortriptilin (hindari OAINS jangka panjang maupun opioid).',
  },
  // 20
  {
    topic: 'Sklerosis Lateral Amiotrofik (ALS)',
    v: 'Laki-laki 57 tahun datang dengan keluhan kelemahan otot-otot tangan yang makin parah dalam 8 bulan terakhir sehingga sering menjatuhkan barang, disertai suara cadel, kesulitan menelan, serta otot bahu dan paha sering berkedut halus tanpa nyeri (fasikulasi). Pemeriksaan neurologis memperlihatkan kombinasi tanda UMN (refleks patela/biseps hiperaktif, klonus, Babinski +) DAN tanda LMN (atrofi otot tangan, fasikulasi lidah & ekstremitas) secara bersamaan, NAMUN fungsi sensorik, gerakan bola mata, dan kontrol berkemih-BAB tetap UTUH sempurna. Diagnosisnya adalah?',
    o: [
      'Sklerosis lateral amiotrofik',
      'Miastenia gravis okulobulbar',
      'Siringomielia kanalis sentral',
      'Defisiensi kronis vitamin B12',
      'Sindrom Guillain-Barre akut',
    ],
    c: 0,
    e: 'ALS adalah penyakit neurodegeneratif progresif neuron motorik atas (UMN: spastik/hiperrefleksia/Babinski+) dan bawah (LMN: atrofi/fasikulasi) secara simultan di berbagai regio (bulbar, servikal, lumbosakral) dengan sensorik, otot ekstraokular, dan sfingter tetap utuh.',
  },
  // 21
  {
    topic: 'Delirium vs Demensia pada Rawat Inap Geriatri: Pengobatan Agitasi Berat',
    v: 'Laki-laki 80 tahun pasca operasi panggul mengalami delirium hiperaktif berat: sangat gelisah, berteriak mencabuti jalur infus dan kateter sehingga membahayakan keselamatan dirinya sendiri, meskipun pencahayaan/reorientasi keluarga telah dicoba dan sumber nyeri/hipoksia sedang ditangani. Bila intervensi non-farmakologis gagal dan keselamatan pasien/staf terancam, antipsikotik dosis rendah paling sering digunakan untuk kontrol jangka sangat pendek agitasi delirium berat (selama tidak ada DLB/Parkinson/pemanjangan QT) adalah?',
    o: [
      'Haloperidol/atipikal dosis rendah + atasi etiologi',
      'Antikolinergik triheksifenidil dosis penuh',
      'Antidepresan trisiklik amitriptilin sebelum tidur',
      'Antihistamin difenhidramin dosis tinggi IV',
      'Diazepam dosis tinggi diberikan secara rutin',
    ],
    c: 0,
    e: 'Prinsip terapi delirium: utamakan non-farmakologis (atasi hipoksia, infeksi, retensi urin, impaksi feses, hentikan obat antikolinergik/benzodiazepin); antipsikotik dosis rendah hanya dipakai sementara bila agitasi membahayakan dan kontraindikasi pada DLB/Parkinson (di mana Quetiapin dosis rendah lebih aman) atau QTc memanjang.',
  },
  // 22
  {
    topic: 'Sindrom Korda Anterior (Oklusi Arteri Spinalis Anterior)',
    v: 'Laki-laki 69 tahun pasca operasi perbaikan aneurisma aorta torakoabdominal mengalami kelumpuhan berat kedua tungkai (paraplegia akut), hilangnya sensasi nyeri dan suhu mulai setinggi T10 ke bawah, serta retensi urin, NAMUN sensasi getar garputala dan posisi jari kaki di kedua tungkai masih teraba NORMAL. Sindrom infark medula spinalis akibat oklusi arteri spinalis anterior (arteri Adamkiewicz) ini adalah?',
    o: [
      'Sindrom Brown-Sequard',
      'Central cord syndrome',
      'Anterior Cord Syndrome',
      'Tabes dorsalis',
      'Mielopati servikal ringan',
    ],
    c: 2,
    e: 'Arteri spinalis anterior memperdarahi 2/3 anterior medula spinalis (traktus kortikospinalis + traktus spinotalamikus), sementara 1/3 posterior (kolumna dorsalis) diperdarahi sepasang arteri spinalis posterior — menghasilkan paraplegia + hilang nyeri/suhu dengan propriosepsi/getar terjaga.',
  },
  // 23
  {
    topic: 'Sindrom Neuroleptik Maligna (NMS) vs Sindrom Serotonin',
    v: 'Laki-laki 29 tahun penderita skizofrenia yang baru dinaikkan dosis Haloperidol IM dua hari lalu dibawa dengan demam sangat tinggi 40,5°C, kekakuan otot seluruh tubuh yang sangat kaku seperti pipa timah ("lead-pipe rigidity"), kesadaran delirium, takikardia, tekanan darah labil, dan kadar Creatine Kinase (CK) serum 24.000 U/L. Diagnosis kegawatan iatrogenik ini dan dua terapi farmakologis spesifiknya adalah?',
    o: [
      'Distonia akut; beri difenhidramin lalu lanjut obat',
      'NMS; stop antipsikotik + Dantrolen/Bromokriptin',
      'Sindrom serotonin; berikan antidotum Siproheptadin',
      'Infeksi tetanus; berikan metronidazol intravena',
      'Meningitis viral akut; terapi antivirus asiklovir',
    ],
    c: 1,
    e: 'NMS dipicu antagonis dopamin (antipsikotik potensi tinggi) dengan tetrad FEVER: Fever, Encephalopathy, Vitals unstable, Elevated CK/lead-pipe rigidity. Berbeda dengan sindrom serotonin (hiperrefleksia & klonus pergelangan kaki), NMS khas menunjukkan kekakuan lead-pipe dan hiporefleksia; terapinya stop neuroleptik + suportif + Dantrolen + Bromokriptin.',
  },
  // 24
  {
    topic: 'Distonia Akut & Akatisia Akibat Antipsikotik / Antiemetik',
    v: 'Pemuda 22 tahun mendapat suntikan Haloperidol atau Metoklopramid 4 jam lalu di IGD, lalu tiba-tiba lehernya terpelintir kaku menengok ke satu sisi (tortikolis), bola matanya terus melirik ke atas tak terkendali (krisis okulogirik), dan rahang terasa kaku saat sadar penuh. Reaksi ekstrapiramidal akut ini dan terapi penyelamat instan dalam hitungan menit adalah?',
    o: [
      'Diskinesia tardiva permanen; tambah haloperidol',
      'Distonia akut; Difenhidramin / Triheksifenidil',
      'Kejang status epileptikus; fenitoin intravena',
      'Stroke iskemik batang otak; berikan rTPA',
      'Sindrom Neuroleptik Maligna; berikan dantrolen',
    ],
    c: 1,
    e: 'Distonia akut (tortikolis, krisis okulogirik, spasme lidah/laring) muncul dalam jam–hari pertama setelah blokade dopamin D2 akibat kelebihan relatif asetilkolin di ganglia basalis; merespons sangat dramatis cepat terhadap Difenhidramin IV/IM atau Benztropin/Triheksifenidil.',
  },
  // 25
  {
    topic: 'Demensia Frontotemporal (Penyakit Pick)',
    v: 'Laki-laki 56 tahun dibawa istrinya karena dalam 1 tahun terakhir sifatnya berubah drastis: menjadi kasar berbicara jorok tanpa rasa malu di depan umum (disinhibisi sosial), apatis, sering melakukan gerakan makan berulang atau membeli barang tak berguna secara kompulsif, dan gangguan bicara dini, NAMUN pada tahap awal ia masih ingat dengan sangat baik tanggal hari ini, jalan pulang, dan kejadian sehari-hari (memori episodik & visuospasial relatif terjaga). MRI menunjukkan atrofi mencolok lobus frontalis dan temporalis anterior. Diagnosisnya adalah?',
    o: [
      'Penyakit Parkinson',
      'Hidrosefalus tekanan normal',
      'Delirium',
      'Penyakit Alzheimer tahap awal',
      'Demensia Frontotemporal',
    ],
    c: 4,
    e: 'FTD umumnya berawitan lebih muda (usia 45–65 tahun) dibanding Alzheimer; gejala utamanya perubahan kepribadian-perilaku (disinhibisi, apati, perilaku kompulsif/hiperoralitas) atau afasia progresif primer dengan memori/visuospasial awal masih relatif utuh.',
  },
  // 26
  {
    topic: 'Pencegahan Neuropati Perifer Isoniazid (INH)',
    v: 'Seorang pasien penderita TB paru yang juga menderita diabetes melitus atau sedang hamil akan memulai regimen OAT kategori 1. Mengapa dokter rutin meresepkan suplemen Piridoksin (Vitamin B6) 10–50 mg/hari bersamaan dengan Isoniazid (INH) terutama pada kelompok berisiko (DM, malnutrisi, alkoholisme, HIV, hamil, PGK)?',
    o: [
      'Menggantikan peran antibiotik Etambutol',
      'Mencegah hiperurisemia oleh Pirazinamid',
      'Cegah neuropati perifer akibat Isoniazid',
      'Mencegah warna urin pasien menjadi merah',
      'Untuk membunuh kuman TB secara langsung',
    ],
    c: 2,
    e: 'Isoniazid meningkatkan ekskresi piridoksin lewat urin dan menghambat konversinya menjadi piridoksal fosfat aktif; suplementasi Vitamin B6 mencegah neuropati perifer pada pasien TB berisiko.',
  },
  // 27
  {
    topic: 'Penyakit Creutzfeldt-Jakob (CJD / Penyakit Prion)',
    v: 'Laki-laki 62 tahun mengalami kemunduran kognitif yang berkembang SANGAT CEPAT menjadi demensia berat hanya dalam waktu 3 bulan ("rapidly progressive dementia"), disertai sentakan otot mendadak di seluruh tubuh terutama saat kaget mendengar suara keras (startle myoclonus) dan ataksia serebelar berat. EEG menunjukkan kompleks gelombang tajam trifasik periodik (PSWC), dan MRI difusi (DWI) menunjukkan hiperintensitas pita korteks ("cortical ribboning") dan ganglia basalis. Etiologi fatal penyakit ini adalah?',
    o: [
      'Neuroborreliosis',
      'Penyakit Alzheimer biasa',
      'Infeksi bakteri Treponema pallidum',
      'Penyakit Prion',
      'Defisiensi Vitamin B1',
    ],
    c: 3,
    e: 'Trias klasik CJD sporadik adalah demensia progresif sangat cepat (< 6–12 bulan) + mioklonus (khususnya startle myoclonus) + tanda serebelar/visual, dengan temuan khas MRI cortical ribboning/pulvinar sign, protein 14-3-3/RT-QuIC LCS positif, dan degenerasi vakuolar spongiformis otak.',
  },
  // 28
  {
    topic: 'Parkinson Plus: Kelumpuhan Supranuklear Progresif (PSP)',
    v: 'Laki-laki 68 tahun mengalami kekakuan aksial leher/batang tubuh dan sering JATUH KE BELAKANG secara berulang sejak tahun pertama sakit, tatapan mata kaku jarang berkedip, kesulitan menggerakkan bola mata ke bawah ("vertical downgaze palsy" — sulit melihat makanan di piring atau menuruni tangga), dan hampir TIDAK merespons pemberian Levodopa. MRI menunjukkan atrofi mesensefalon khas ("hummingbird sign"). Sindrom Parkinson-plus ini adalah?',
    o: [
      'Progressive Supranuclear Palsy (PSP)',
      'Demensia vaskular',
      'Hidrosefalus tekanan normal',
      'Penyakit Parkinson idiopatik stadium awal',
      'Tremor esensial',
    ],
    c: 0,
    e: 'PSP ditandai instabilitas postural dini dengan jatuh ke belakang, oftalmoplegia supranuklear vertikal (terutama melihat ke bawah), disartria/disfagia dini, respons buruk terhadap levodopa, dan atrofi midbrain "hummingbird / penguin sign" di MRI sagital.',
  },
  // 29
  {
    topic: 'Atrofi Sistem Multipel (Multiple System Atrophy / MSA)',
    v: 'Laki-laki 61 tahun datang dengan gejala bradikinesia-rigiditas simetris yang tidak responsif optimal terhadap levodopa disertai disfungsi otonom berat yang muncul sangat dini: hipotensi ortostatik hebat (TD turun 50 mmHg saat berdiri membuat sering pingsan), inkontinensia urin, disfungsi ereksi, dan suara stridor inspirasi saat tidur. Sindrom Parkinson-plus dengan kegagalan otonom menonjol ini adalah?',
    o: [
      'Bell palsy',
      'Penyakit Alzheimer',
      'Sindrom Terowongan Karpal',
      'Multiple System Atrophy',
      'Miastenia gravis',
    ],
    c: 3,
    e: 'MSA merupakan sinukleinopati yang memadukan parkinsonisme (atau ataksia serebelar) yang buruk respons levodopanya dengan kegagalan otonom berat dini (hipotensi ortostatik nyata, gangguan berkemih/seksual) dan stridor laring.',
  },
  // 30
  {
    topic: 'Penyakit Wilson (Degenerasi Hepatolentikular) pada Dewasa Muda',
    v: 'Pemuda 19 tahun datang dengan keluhan tremor kasar di lengan seperti gerakan mengepakkan sayap ("wing-beating tremor"), distonia bicara pelo, perubahan perilaku agresif/depresif, disertai riwayat peningkatan SGOT/SGPT dan sirosis hati tak jelas sebabnya. Pemeriksaan lampu celah mata (slit-lamp) menunjukkan cincin cokelat kehijauan di tepi kornea (cincin Kayser-Fleischer). Pemeriksaan penunjang dan terapi pengkelat pilihan adalah?',
    o: [
      'Kadar amonia darah sangat rendah',
      'Seruloplasmin rendah; pengkelat',
      'Levodopa dosis maksimal seumur hidup',
      'Pemeriksaan antibodi anti-AChR',
      'Kadar feritin serum sangat tinggi',
    ],
    c: 1,
    e: 'Penyakit Wilson adalah kelainan resesif autosomal (mutasi ATP7B) menyebabkan akumulasi tembaga toksik di hati dan ganglia basalis/kornea. Diagnosis: seruloplasmin rendah, tembaga bebas/urin 24 jam meningkat, Kayser-Fleischer ring. Terapi: D-penisilamin/trientin dan zink.',
  },
  // 31
  {
    topic: 'Chorea Sydenham vs Chorea Huntington',
    v: 'Anak perempuan 10 tahun 6 minggu setelah sembuh dari radang tenggorok berat yang tidak diobati antibiotik datang dengan gerakan tak terkendali menyentak cepat tak beraturan di tangan, kaki, dan wajah menyeringai ("dancing movements") disertai emosi labil dan bising jantung regurgitasi mitral baru. Diagnosisnya?',
    o: [
      'Penyakit Huntington',
      'Penyakit Parkinson juvenil',
      'Chorea Sydenham',
      'Sindrom Tourette genetik',
      'Distonia servikalis',
    ],
    c: 2,
    e: 'Chorea Sydenham muncul beberapa minggu–bulan pascainfeksi faringitis GAS sebagai manifestasi autoimun terhadap ganglia basalis (merupakan salah satu kriteria mayor Jones demam reumatik); membutuhkan profilaksis penisilin jangka panjang untuk mencegah penyakit jantung reumatik.',
  },
  // 32
  {
    topic: 'Sindrom Tourette (Gangguan Tic Motorik & Vokal Kronis)',
    v: 'Anak laki-laki 11 tahun sejak 2 tahun terakhir terus-menerus melakukan gerakan berkedip keras, mengedutkan bahu, dan menyentakkan kepala secara cepat berulang disertai suara mendehem keras, mendengus, dan sesekali berteriak kata-kata singkat tak terkendali yang didahului sensasi dorongan mendesak ("premonitory urge") dan memburuk saat stres. Ia juga punya riwayat OCD dan ADHD. Terapi farmakologis lini pertama/utama bila tic sangat mengganggu?',
    o: [
      'Antikonvulsan karbamazepin dosis tinggi',
      'CBIT ± agonis alfa-2',
      'Tindakan operasi pemasangan pirau VP shunt',
      'Terapi prekursor dopamin levodopa tinggi',
      'Antikolinesterase piridostigmin oral rutin',
    ],
    c: 1,
    e: 'Diagnosis Sindrom Tourette memerlukan minimal 2 tic motorik multipel dan >= 1 tic vokal berlangsung > 1 tahun dengan onset < 18 tahun. Penatalaksanaan mencakup edukasi/CBIT, klonidin/guanfasin (lini awal aman terutama bersama ADHD), atau antagonis reseptor D2 (aripiprazol/risperidon/haloperidol).',
  },
  // 33
  {
    topic: 'Sindrom Kaki Gelisah (Restless Legs Syndrome / Penyakit Willis-Ekbom)',
    v: 'Perempuan 42 tahun penderita anemia defisiensi besi dan PGK mengeluh setiap malam saat berbaring ingin tidur kedua betisnya terasa sangat tidak nyaman seperti dirayapi semut atau berdenyut dalam, memunculkan dorongan tak tertahankan untuk menggerak-gerakkan kaki; keluhan langsung hilang sesaat ketika ia bangkit berjalan-jalan namun muncul kembali saat tidur! Pemeriksaan darah penting & terapi utama?',
    o: [
      'Hormon tiroid TSH basal',
      'Cek feritin + agonis dopamin',
      'Kadar kreatinin kinase',
      'Pemeriksaan elektromiografi',
      'Kadar asam urat darah',
    ],
    c: 1,
    e: 'RLS khas dengan dorongan menggerakkan tungkai disertai sensasi tak nyaman yang memburuk saat istirahat/malam hari dan membaik segera saat digerakkan/berjalan. Sangat erat terkait defisiensi besi otak (cek feritin!) dan uremia; lini pertama farmakologi modern adalah gabapentinoid (risiko augmentasi lebih rendah dibanding agonis dopamin).',
  },
  // 34
  {
    topic: 'Kompresi Nervus Ulnaris di Siku (Cubital Tunnel Syndrome)',
    v: 'Seorang pelukis/pekerja kantor yang sering menumpu sikunya di meja keras datang dengan keluhan kesemutan dan baal menetap pada jari KELINGKING (jari ke-5) dan separuh sisi medial jari MANIS (jari ke-4), disertai kelemahan menjepit kertas di antara ibu jari dan jari telunjuk ("tanda Froment positif" — ibu jari fleksi kompensatorik oleh M. flexor pollicis longus) serta atrofi otot interoseus dorsal pertama. Lokasi jepitan saraf ini adalah?',
    o: [
      'Area leher tulang fibula lateral',
      'Bawah ligamentum inguinale',
      'Terowongan kubital di siku',
      'Terowongan karpal pergelangan',
      'Sulkus spiralis tulang humerus',
    ],
    c: 2,
    e: 'Nervus ulnaris mempersarafi sensasi jari ke-5 dan separuh ulnar jari ke-4 (termasuk sisi dorsal ulnar tangan bila jepitan di siku!) serta otot-otot intrinsik tangan (Froment sign positif akibat kelemahan adduktor pollicis). Terapi awal: edukasi hindari menekuk/menumpu siku + bidai malam ekstensi siku.',
  },
  // 35
  {
    topic: 'Tarsal Tunnel Syndrome (Jepitan N. Tibialis Posterior di Pergelangan Kaki)',
    v: 'Pelari jarak jauh 35 tahun mengeluh rasa terbakar, kesemutan, dan baal di seluruh TELAPAK KAKI kiri hingga jari-jari kaki yang memburuk setelah berdiri lama atau berlari, disertai tanda Tinel positif saat dokter mengetuk bagian belakang tepat di bawah MALEOLUS MEDIALIS pergelangan kaki kiri. Saraf yang terjepit di bawah fleksor retinakulum ini adalah?',
    o: [
      'N. tibialis posterior (tarsal)',
      'Nervus peroneus komunis di kaput fibula',
      'Nervus obturatorius',
      'Nervus femoralis',
      'Nervus kutaneus femoris lateralis',
    ],
    c: 0,
    e: 'Tarsal tunnel syndrome adalah jepitan N. tibialis posterior di bawah retinakulum fleksor di posterior-inferior maleolus medialis, menimbulkan nyeri/parestesia plantar telapak kaki dan Tinel positif di terowongan tarsal.',
  },
  // 36
  {
    topic: 'Miopati Akibat Kortikosteroid vs Polimiositis/Dermatomiositis',
    v: 'Perempuan 45 tahun mengeluh selama 3 bulan terakhir sangat sulit bangkit berdiri dari posisi jongkok/duduk di kursi tanpa bantuan tangan serta sulit menyisir rambut dan mengangkat barang ke rak tinggi (kelemahan otot PROKSIMAL simetris), namun tidak ada kesemutan atau baal sama sekali (sensorik normal) dan refleks tendon normal. Jika ditemukan ruam keunguan di kelopak mata ("heliotrope rash"), papul Gottron di buku jari, dan CK serum 3.800 U/L, diagnosis yang paling tepat adalah?',
    o: [
      'Sindrom Guillain-Barre',
      'Penyakit Parkinson',
      'Kompresi radiks S1',
      'Polineuropati diabetik distal',
      'Dermatomiositis',
    ],
    c: 4,
    e: 'Kelemahan motorik proksimal simetris (sulit bangun dari kursi/naik tangga/angkat lengan atas kepala) dengan sensorik dan refleks utuh menunjuk pada gangguan otot (miopati) atau NMJ. Adanya heliotrope rash, Gottron papules, dan lonjakan kreatin kinase (CK) memastikan Dermatomiositis.',
  },
  // 37
  {
    topic: 'Distrofi Otot Duchenne (DMD) & Tanda Gowers pada Anak Laki-Laki',
    v: 'Anak laki-laki usia 5 tahun dibawa karena sering terjatuh, berjalan bergoyang seperti bebek ("waddling gait"), betis tampak membesar berotot keras palsu ("pseudohipertrofi betis"), dan saat diminta berdiri dari lantai anak membalik tengkurap lalu bertumpu kedua tangan memanjati kedua tungkai dan pahanya sendiri untuk bisa berdiri tegak ("Gowers sign positif"). Kadar kreatin kinase (CK) > 15.000 U/L. Pola pewarisan genetik penyakit defek protein distrofin ini adalah?',
    o: [
      'Mitokondrial maternal saja',
      'Defisiensi vitamin D murni',
      'Infeksi virus menular langsung',
      'Autosomal dominan',
      'Resesif terpaut kromosom X',
    ],
    c: 4,
    e: 'Duchenne Muscular Dystrophy (DMD) diwariskan X-linked recessive akibat mutasi gen distrofin sehingga hampir selalu mengenai anak laki-laki (onset usia 2–5 tahun), dengan tanda Gowers positif, pseudohipertrofi betis (jaringan lemak-ikat menggantikan otot), dan CK sangat tinggi.',
  },
  // 38
  {
    topic: 'Sindrom Conus Medullaris vs Sindrom Kauda Ekuina (Perbedaan Klinis Kunci)',
    v: 'Berbeda dengan sindrom kauda ekuina (lesi radiks saraf LMN di bawah L1–L2 yang menimbulkan nyeri radikular berat asimetris, refleks patela/Achilles menghilang, dan gangguan miksi belakangan), pasien trauma vertebra L1 pada batas ujung distal medula spinalis mengalami trias: gangguan berkemih/BAB inkontinensia dan disfungsi ereksi MUNCUL SANGAT DINI sekaligus simetris, anestesia pelana simetris, tanpa nyeri radikular tungkai yang hebat, serta kombinasi tanda UMN (refleks Babinski positif) dan LMN! Lokasi lesi ini adalah?',
    o: [
      'Sindrom Conus Medullaris',
      'Sindrom Terowongan Karpal',
      'HNP servikal C5',
      'Miopati steroid',
      'Plexopati brakialis atas',
    ],
    c: 0,
    e: 'Conus medullaris (setinggi L1) menimbulkan defisit simetris, disfungsi sfingter kandung kemih/anus mendadak dini, anestesia pelana simetris, dan gabungan UMN/LMN dengan nyeri radikular minimal; sedangkan Cauda equina (di bawah L1–L2) bersifat murni LMN asimetris dengan nyeri radikular berat.',
  },
  // 39
  {
    topic: 'Trauma Medula Spinalis Akut: Syok Spinal vs Syok Neurogenik',
    v: 'Pasien trauma jatuh dari atap mengalami fraktur-dislokasi vertebra C6 dengan tetraplegia. Di IGD tekanan darah pasien turun menjadi 78/45 mmHg, kulit ekstremitas terasa hangat kering, dan denyut NADI LAMBAT 48 ×/menit (bradikardia!), bukan takikardia seperti pada perdarahan. Jenis syok dan terapi vasopresor + cairan yang paling sesuai (setelah menyingkirkan perdarahan internal!) adalah?',
    o: [
      'Syok hipovolemik perdarahan',
      'Syok anafilaktik sistemik',
      'Syok neurogenik; Norepinefrin',
      'Syok kardiogenik infark luas',
      'Syok septik akibat infeksi',
    ],
    c: 2,
    e: 'Bedakan: Syok Spinal = hilangnya seluruh fungsi motorik, sensorik, dan refleks (refleks bulbokavernosus hilang) sementara pascacedera medula; Syok Neurogenik = gangguan hemodinamik (hipotensi + bradikardia + vasodilatasi hangat) akibat hilangnya outflow simpatis pada cedera di atas T6.',
  },
  // 40
  {
    topic: 'Encefalopati Wernicke vs Sindrom Korsakoff pada Alkoholisme / Hiperemesis',
    v: 'Laki-laki 49 tahun peminum alkohol berat menahun (atau ibu hamil dengan hiperemesis gravidarum berkepanjangan) masuk rumah sakit karena muntah hebat dan lemah lalu diberi infus Dekstrosa 10% terlebih dahulu tanpa vitamin. Dua jam kemudian pasien menjadi sangat bingung (konfusi akut), bola matanya tidak bisa melirik ke lateral (oftalmoplegia/nistagmus N. VI), dan berjalan sempoyongan (ataksia)! Mengapa pemberian glukosa mendahului Tiamin memicu kegawatan ini?',
    o: [
      'Glukosa kuras sisa tiamin memicu Wernicke; beri B1',
      'Pasien sebenarnya mengalami sindrom Guillain-Barre',
      'Cukup berikan vitamin B6 piridoksin tanpa tiamin',
      'Glukosa merusak saraf optikus langsung tanpa vitamin',
      'Tiamin hanya boleh diminum setelah pasien koma 1 minggu',
    ],
    c: 0,
    e: 'Trias Ensefalopati Wernicke (akibat defisiensi Vitamin B1/Tiamin): oftalmoplegia/nistagmus + ataksia + konfusi/ensefalopati. Infus glukosa tanpa tiamin menguras habis cadangan B1! Bila terlambat ditangani menjadi Sindrom Korsakoff ireversibel (amnesia anterograd-retrograd berat + konfabulasi akibat kerusakan korpus mamilaris).',
  },
  // 41
  {
    topic: 'Ataksia Serebelum vs Ataksia Sensorik (Uji Romberg)',
    v: 'Pasien A sempoyongan dengan langkah lebar ("wide-based gait") sejak awal baik saat mata TERBUKA maupun mata TERTUTUP, disertai dismetria pada uji jari-hidung (finger-to-nose) dan disdiadokokinesia. Pasien B penderita defisiensi B12/tabes dorsalis dapat berdiri cukup stabil saat mata TERBUKA melihat lantai, namun langsung jatuh goyah ketika diminta merapatkan kaki dan MENUTUP MATA ("Tes Romberg Positif"). Interpretasi kedua kondisi tersebut adalah?',
    o: [
      'Kedua pasien pasti menderita tumor kelenjar hipofisis',
      'Pasien A ataksia sensorik; Pasien B penyakit Parkinson',
      'Hasil pemeriksaan keseimbangan pasien B normal sempurna',
      'A: Ataksia Serebelar; B: Ataksia Sensorik',
      'Kedua pasien merupakan kasus BPPV kanalis posterior',
    ],
    c: 3,
    e: 'Uji Romberg positif sejati (stabil saat mata terbuka, langsung oleng/jatuh saat mata ditutup) menguji keutuhan jaras proprioseptif kolumna dorsalis (ataksia sensorik), karena penglihatan tidak bisa lagi mengompensasi; pada lesi serebelum pasien sudah tidak stabil sejak mata terbuka.',
  },
  // 42
  {
    topic: 'Pemeriksaan Fungsi Luhur: Mini-Mental State Examination (MMSE) vs MoCA',
    v: 'Dokter geriatri ingin melakukan skrining objektif terhadap seorang pasien usia 67 tahun lulusan sarjana dengan keluhan pelupa halus, disfungsi eksekutif ringan (sulit merencanakan keuangan bulanan), namun aktivitas harian dasar masih mandiri (dugaan Mild Cognitive Impairment / MCI atau demensia vaskular subkortikal awal). Instrumen skrining kognitif manakah yang LEBIH SENSITIF mendeteksi MCI dan gangguan fungsi eksekutif dibanding MMSE?',
    o: [
      'Skor prediksi Wells',
      'Glasgow Coma Scale (GCS)',
      'Skor klinis Centor',
      'Skor MoCA / MoCA-Ina',
      'Penilaian skor Apgar',
    ],
    c: 3,
    e: 'Meskipun MMSE sangat populer (skor normal umumnya ≥ 24/30), MMSE kurang sensitif mendeteksi gangguan eksekutif dan Mild Cognitive Impairment (MCI) pada individu berpendidikan tinggi; MoCA (skor normal ≥ 26/30) jauh lebih sensitif untuk MCI dan gangguan kognitif vaskular.',
  },
  // 43
  {
    topic: 'Pengobatan Penyakit Alzheimer & Kontraindikasi Relatif Antikolinergik pada Lansia',
    v: 'Nenek 75 tahun penderita Penyakit Alzheimer ringan-sedang mendapat obat Donepezil (penghambat asetilkolinesterase sentral untuk menaikkan asetilkolin otak). Mengapa dokter melarang keras pemberian obat antihistamin generasi pertama (difenhidramin/CTM), antispasmodik kandung kemih (oksibutinin), atau antidepresan trisiklik (amitriptilin) pada pasien demensia ini?',
    o: [
      'Karena menyembuhkan penyakit Alzheimer terlalu cepat',
      'Karena obat hanya bekerja efektif pada anak-anak',
      'Efek antikolinergik lawan Donepezil & picu delirium',
      'Obat tersebut memicu batu ginjal kalsium oksalat',
      'Obat tersebut menurunkan tekanan darah menjadi nol',
    ],
    c: 2,
    e: 'Defisit asetilkolin di nukleus basalis Meynert adalah patofisiologi utama gejala kognitif Alzheimer. Obat antikolinergik (difenhidramin, amitriptilin, oksibutinin, triheksifenidil) sangat mudah memicu delirium dan meniadakan manfaat Donepezil/Rivastigmin pada lansia.',
  },
  // 44
  {
    topic: 'Sindrom Pleksus Brakialis Atas (Erb-Duchenne) vs Bawah (Klumpke)',
    v: 'Bayi baru lahir setelah proses persalinan sulit distosia bahu tampak lengan kanannya menggantung lemas di samping badan dengan bahu memutar ke dalam (adduksi + rotasi internal), siku lurus ekstensi, lengan bawah pronasi, dan telapak tangan menghadap ke belakang seperti menerima uang tip ("waiter tip deformity"), sementara refleks menggenggam tangan kanan masih UTUH. Akar saraf yang cedera adalah?',
    o: [
      'Nervus fasialis (N. VII)',
      'Nervus ischiadikus',
      'Akar saraf C5–C6',
      'Akar saraf C8–T1',
      'Nervus frenikus tunggal',
    ],
    c: 2,
    e: 'Perbandingan klasik pleksopati brakialis: Erb-Duchenne palsy (C5–C6, traksi leher/bahu saat distosia bahu) -> lengan adduksi-endorotasi, siku ekstensi, pergelangan fleksi ("waiter tip"), refleks Moro hilang tapi grasp utuh; Klumpke palsy (C8–T1, tarikan lengan ke atas) -> "claw hand", refleks grasp hilang, sering disertai sindrom Horner ipsilateral.',
  },
  // 45
  {
    topic: 'Polineuropati Alkoholik vs Neuropati Leprosa (Kusta / Morbus Hansen)',
    v: 'Seorang laki-laki 34 tahun dari daerah endemik datang dengan bercak kulit keputihan mati rasa (hipoestesia/anestesia) di lengan bawah kiri, jari kelingking dan jari manis kiri lemah menekuk ("clawing"), disertai teraba pembesaran dan penebalan saraf perifer yang kenyal seperti tali di belakang epikondilus medial siku kiri (N. ulnaris) dan di leher/fibula. Penyebab tersering neuropati perifer menular dengan penebalan saraf tepi yang teraba nyata di dunia adalah?',
    o: [
      'Sindrom Guillain-Barre',
      'Defisiensi vitamin C',
      'Penyakit Parkinson',
      'Sklerosis multipel',
      'Penyakit Hansen / Lepra',
    ],
    c: 4,
    e: 'Kusta (Mycobacterium leprae) tetap merupakan penyebab tersering neuropati perifer infektif dengan pembesaran/penebalan saraf tepi yang dapat dipalpasi (N. ulnaris, N. aurikularis magnus, N. medianus, N. peroneus komunis) bersama bercak kulit hipopigmentasi mati rasa; wajib MDT (Rifampisin, Dapson, Klofazimin) segera untuk cegah kecacatan permanen.',
  },
  // 46
  {
    topic: 'Sindrom Neurotoksisitas Litium & Tremor Akibat Obat Umum',
    v: 'Laki-laki 42 tahun penderita gangguan bipolar yang rutin minum Litium karbonat mengalami diare dan dehidrasi berat selama 4 hari akibat gastroenteritis, ditambah baru minum Ibuprofen dosis tinggi untuk nyeri lutut. Hari ini ia tampak bingung, bicara pelo, muncul tremor kasar seluruh tubuh, hiperrefleksia, dan ataksia berat. Mengapa kedua faktor tadi memicu intoksikasi Litium akut?',
    o: [
      'Dehidrasi dan OAINS turunkan klirens Litium',
      'Litium berubah menjadi senyawa alkohol di dalam lambung',
      'Diare cair akut menyebabkan hipokalsemia derajat murni',
      'Ibuprofen menginduksi sindrom Parkinson idiopatik permanen',
      'Ibuprofen dan dehidrasi mempercepat ekskresi litium 10 kali',
    ],
    c: 0,
    e: 'Litium memiliki indeks terapi sangat sempit (0,6–1,2 mEq/L) dan diekskresikan hampir seluruhnya lewat ginjal paralel dengan natrium; dehidrasi, diuretik tiazid, ACE-inhibitor, dan OAINS menurunkan ekskresi litium -> intoksikasi litium (tremor kasar, ataksia, disartria, kejang, nefrogenik DI).',
  },
  // 47
  {
    topic: 'Tremor Ortostatik vs Asterixis (Flapping Tremor pada Ensefalopati Metabolik)',
    v: 'Pasien sirosis hepatis dekompensata (atau gagal napas hiperkapnia berat / uremia berat) diminta meluruskan kedua lengannya ke depan dengan kedua pergelangan tangan diangkat dorsofleksi seperti menahan dinding. Dalam 10 detik tampak kedua tangan tiba-tiba jatuh terkulai sebentar lalu tersentak balik berulang-ulang secara asinkron ("flapping tremor / asterixis"). Fenomena neurologis ini sebenarnya merupakan bentuk?',
    o: [
      'Koreoatetosis genetik',
      'Distonia servikalis',
      'Tremor Parkinson sejati akibat kurang dopamin',
      'Mioklonus negatif',
      'Tanda Trousseau hipokalsemia',
    ],
    c: 3,
    e: 'Asterixis (flapping tremor) adalah hilangnya tonus otot ekstensor secara singkat dan berulang (negative myoclonus), merupakan tanda kardinal ensefalopati metabolik (hepatikum, uremikum, hiperkapnia berat/COPD eksaserbasi, atau toksisitas obat seperti fenitoin/valproat).',
  },
  // 48
  {
    topic: 'Cedera Nervus Aksilaris pada Dislokasi Bahu Anterior',
    v: 'Pemuda 24 tahun jatuh saat bermain rugbi dan mengalami dislokasi bahu kanan ke anterior (kaput humerus bergeser di bawah prosesus korakoideus). Setelah reduksi maupun sebelum reduksi, dokter wajib memeriksa fungsi saraf tertentu yang melingkari kolum chirurgicum humerus, yaitu dengan menguji kekuatan otot abduksi bahu (15–90 derajat) dan sensasi kulit di daerah lateral bahu ("regimental badge area"). Saraf tersebut adalah?',
    o: [
      'Nervus radialis',
      'Nervus aksilaris',
      'Nervus ulnaris',
      'Nervus medianus',
      'Nervus muskulokutaneus',
    ],
    c: 1,
    e: 'Dislokasi bahu anterior maupun fraktur kolum chirurgicum humerus sangat sering mencederai N. aksilaris -> paralisis M. deltoideus (gangguan abduksi lengan > 15°) dan baal di kulit deltoid lateral ("regimental badge sign").',
  },
  // 49
  {
    topic: 'Kegawatan Status Distonik / Krisis Akinetik Parkinson ("Parkinsonism-Hyperpyrexia Syndrome")',
    v: 'Laki-laki 71 tahun penderita Penyakit Parkinson berat tiba-tiba kehabisan dan menghentikan seluruh obat Levodopa/karbidopanya selama 4 hari berturut-turut saat dirawat bedah tanpa terapi pengganti. Saat ini pasien mengalami kekakuan otot ekstrem menyeluruh (rigiditas hebat tak bisa bergerak), demam tinggi 39,8°C, kesadaran somnolen, takikardia, dan CK meningkat 8.500 U/L — sangat menyerupai Sindrom Neuroleptik Maligna! Penanganan kritis kondisi ini adalah?',
    o: [
      'Sindrom Parkinsonisme-Hiperpireksia putus obat',
      'Berikan obat piridostigmin oral dosis tinggi',
      'Berikan metoklopramid IV untuk mengatasi mualnya',
      'Tambahkan Haloperidol IV agar otot lebih rileks',
      'Biarkan saja sampai bisa menelan 2 minggu lagi',
    ],
    c: 0,
    e: 'Penghentian mendadak levodopa atau agonis dopamin pada pasien Parkinson memicu Parkinsonism-Hyperpyrexia Syndrome yang identik dengan SNM; jangan pernah beri antagonis dopamin (haloperidol/metoklopramid!), melainkan segera restorasi terapi dopaminergik via NGT/parenteral + hidrasi agresif.',
  },
  // 50
  {
    topic: 'Kompresi Medula Spinalis Metastatik (Kegawatan Onkologi-Neurologi)',
    v: 'Laki-laki 64 tahun dengan riwayat karsinoma prostat stadium lanjut mengalami nyeri punggung torakal yang makin berat terutama saat berbaring telentang malam hari sejak 3 minggu, dan hari ini mendadak kedua tungkainya lemas disertai kesulitan buang air kecil serta hilangnya sensasi dari puting susu (T4) ke bawah. Tindakan farmakologis segera SEBELUM atau SAMBIL menunggu MRI tulang belakang cito dan radioterapi/dekompresi bedah adalah?',
    o: [
      'Lakukan tindakan pungsi lumbal berulang',
      'Steroid IV tinggi + MRI cito',
      'Berikan terapi aspirin dosis tinggi saja',
      'Berikan fisioterapi pijat punggung bertenaga',
      'Cukup tunggu hasil foto polos 1 minggu lagi',
    ],
    c: 1,
    e: 'Metastatic Epidural Spinal Cord Compression (MESCC) adalah kegawatan onko-neurologi: pemberian segera Deksametason IV dosis tinggi bersama MRI cito seluruh tulang belakang dan dekompresi bedah/radioterapi menentukan apakah pasien dapat mempertahankan kemampuan berjalan dan kontrol sfingter.',
  },
];

export const NEUROLOGI_P6_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `neurologi-p6-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
