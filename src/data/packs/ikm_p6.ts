import { Question } from '../../types';

interface CompactIkmCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
  oe: [string, string, string, string, string];
}

const CASES: CompactIkmCase[] = [
  // 1
  {
    topic: 'K3 — 5 Jenis Hazard & Tahap Pengkajian Bahaya',
    v: 'Seorang dokter perusahaan mengunjungi lini produksi pabrik tekstil dan mencatat adanya kebisingan mesin tenun 96 dBA, paparan uap pelarut toluena, posisi kerja duduk membungkuk berjam-jam, serta konflik jadwal lembur yang memicu stres pekerja. Sebelum melakukan pengukuran intensitas desibel dan kadar uap udara memakai sound level meter maupun gas detector, tahap pengkajian risiko kerja awal berupa penelusuran dan identifikasi sumber bahaya tersebut adalah?',
    o: [
      'Evaluation (Evaluasi tingkat pajanan)',
      'Recognition (Pengenalan potensi bahaya)',
      'Control (Pengendalian teknis)',
      'Return to Work assessment',
      'Rehabilitasi medik okupasi',
    ],
    c: 1,
    e: 'Tahapan pengkajian hazard K3 berurutan: (1) Recognition (mengidentifikasi jenis potensi hazard: Fisik/Mekanik, Kimia, Biologi, Ergonomi, Psikososial lewat walk-through survey & SDS); (2) Evaluation (mengukur kadar/intensitas di lapangan lalu dibandingkan NAB); (3) Control (pengendalian berdasar hierarki).',
    oe: [
      'Salah: Evaluation adalah tahap pengukuran kuantitatif (sound level meter/gas detector) dan perbandingan dengan Nilai Ambang Batas (NAB).',
      'Benar: pengidentifikasian awal keberadaan hazard fisik, kimia, ergonomi, dan psikososial saat survei lokasi kerja merupakan tahap Recognition.',
      'Salah: Control dilakukan setelah hasil evaluasi menunjukkan perlunya pengendalian risiko.',
      'Salah: Return to Work merupakan evaluasi pasca sakit/cedera pekerja, bukan pengkajian bahaya lingkungan kerja.',
      'Salah: Rehabilitasi merupakan bagian pencegahan tersier pada pekerja yang mengalami kecacatan.',
    ],
  },
  // 2
  {
    topic: 'K3 — Hierarki Pengendalian Risiko (Substitusi vs Engineering Control)',
    v: 'Pekerja bengkel kayu sering mengalami cedera amputasi jari akibat penggunaan gergaji genggam sirkular tanpa pelindung dan keracunan uap cat berbahan pelarut organik beracun. Manajer K3 mengganti jenis cat pelarut organik tersebut menjadi cat berbahan dasar air (water-based) yang aman, sekaligus memasang tudung penutup pisau otomatis serta sistem ventilasi penghisap lokal (exhaust fan) pada ruang semprot cat yang sama. Kedua langkah pengendalian ini berturut-turut termasuk?',
    o: [
      'Eliminasi dan APD',
      'Substitusi (mengganti bahan berbahaya dengan yang lebih aman) dan Rekayasa Teknik / Engineering Control (memodifikasi alat/ruangan dengan exhaust fan)',
      'Administrasi dan Eliminasi',
      'APD dan Substitusi',
      'Engineering Control dan Administrasi',
    ],
    c: 1,
    e: 'Hierarki Pengendalian Risiko K3 dari paling efektif ke paling akhir: (1) Eliminasi (menghilangkan total sumber bahaya), (2) Substitusi (mengganti bahan/alat kerja menjadi yang lebih aman, misal cat solvent -> water-based atau gergaji genggam -> table saw), (3) Perancangan/Engineering Control (memodifikasi alat/ruangan yang sama, misal pasang exhaust fan/enclosure/guarding), (4) Administrasi (SOP, rotasi jam kerja, pelatihan, rambu), (5) APD.',
    oe: [
      'Salah: proses pengecatan dan pemotongan kayu tetap ada sehingga bukan Eliminasi total, dan keduanya bukan APD.',
      'Benar: mengganti cat pelarut toksik dengan water-based adalah Substitusi, sedangkan memasang tudung pisau dan exhaust fan adalah Engineering Control.',
      'Salah: tidak ada pergantian shift atau SOP semata dalam tindakan teknis kedua langkah tersebut.',
      'Salah: respirator masker barulah APD, bukan modifikasi exhaust ruangan atau penggantian cat.',
      'Salah: urutan jenis kontrol tertukar dan bukan tindakan administratif.',
    ],
  },
  // 3
  {
    topic: 'K3 — Pengendalian Administratif vs APD',
    v: 'Di ruang boiler dengan kebisingan mesin tidak teredam sebesar 94 dBA, teknisi terpaksa bekerja memantau panel mesin. Sambil menunggu modifikasi peredam ruangan selesai bulan depan, manajer K3 mewajibkan rotasi kerja bergilir tiap 45 menit antar-operator, memasang rambu peringatan wajib zona bising, serta membagikan earplug NRR 25 dB kepada seluruh operator. Rotasi jam kerja serta earplug tersebut berturut-turut berada pada tingkat hierarki pengendalian keberapa?',
    o: [
      'Tingkat ke-1 (Eliminasi) dan Tingkat ke-2 (Substitusi)',
      'Tingkat ke-3 (Engineering) dan Tingkat ke-4 (Administrasi)',
      'Tingkat ke-4 (Pengendalian Administratif) dan Tingkat ke-5 (Alat Pelindung Diri/APD)',
      'Tingkat ke-2 (Substitusi) dan Tingkat ke-5 (APD)',
      'Keduanya merupakan Rekayasa Teknik (Engineering)',
    ],
    c: 2,
    e: 'Mengatur pembatasan waktu pajanan melalui rotasi shift kerja, pemasangan rambu peringatan, dan pelatihan SOP merupakan Pengendalian Administratif (peringkat ke-4), sedangkan pemakaian earplug pribadi merupakan Alat Pelindung Diri/APD (peringkat ke-5, benteng terakhir).',
    oe: [
      'Salah: Eliminasi (ke-1) dan Substitusi (ke-2) menyentuh sumber bahayanya langsung.',
      'Salah: rotasi kerja dan rambu tidak memodifikasi struktur fisik mesin/ruang sehingga bukan Engineering.',
      'Benar: rotasi jadwal kerja serta rambu merupakan Pengendalian Administratif (ke-4) dan penggunaan earplug adalah APD (ke-5).',
      'Salah: rotasi kerja bukan penggantian mesin/bahan sehingga bukan Substitusi.',
      'Salah: Engineering Control berfokus pada isolasi fisik atau peredam suara pada sumber mesin/ruangan.',
    ],
  },
  // 4
  {
    topic: 'K3 — Nilai Ambang Batas (NAB) Kebisingan (Permenaker 5/2018)',
    v: 'Berdasarkan hasil pengukuran evaluation di empat area pabrik manufaktur diperoleh data kebisingan berikut: Ruang A = 85 dBA, Ruang B = 91 dBA, Ruang C = 94 dBA, dan Ruang D = 100 dBA. Tanpa memakai alat pelindung pendengaran maupun peredam tambahan, berapakah batas waktu pemaparan harian maksimal (NAB) bagi pekerja di Ruang B (91 dBA) dan Ruang D (100 dBA)?',
    o: [
      'Ruang B maksimal 8 jam dan Ruang D maksimal 4 jam',
      'Ruang B maksimal 2 jam dan Ruang D maksimal 15 menit',
      'Ruang B maksimal 4 jam dan Ruang D maksimal 30 menit',
      'Ruang B maksimal 1 jam dan Ruang D maksimal 5 menit',
      'Ruang B maksimal 16 jam dan Ruang D maksimal 1 jam',
    ],
    c: 1,
    e: 'Aturan baku NAB Kebisingan (exchange rate 3 dB): 80 dBA = 24 jam; 82 dBA = 16 jam; 85 dBA = 8 jam; 88 dBA = 4 jam; 91 dBA = 2 jam; 94 dBA = 1 jam; 97 dBA = 30 menit; 100 dBA = 15 menit. Setiap kenaikan +3 dB, waktu pajanan maksimal dibagi dua.',
    oe: [
      'Salah: 8 jam adalah NAB untuk 85 dBA dan 4 jam untuk 88 dBA.',
      'Benar: 91 dBA (+6 dB di atas 85 dBA) membagi waktu 8 jam sebanyak dua kali menjadi 2 jam, dan 100 dBA batas maksimalnya tepat 15 menit.',
      'Salah: 4 jam untuk 88 dBA dan 30 menit untuk 97 dBA.',
      'Salah: 1 jam adalah batas untuk 94 dBA.',
      'Salah: 16 jam berlaku pada intensitas aman 82 dBA.',
    ],
  },
  // 5
  {
    topic: '5 Level Pencegahan K3 — Fit to Work & Return to Work',
    v: 'Seorang operator crane proyek gedung bertingkat baru saja pulih pasca operasi fraktur lengan kanan dan kelainan vertigo perifer ringan yang masih berisiko kambuh mendadak. Dokter okupasi melakukan evaluasi medis komprehensif guna menentukan apakah pekerja tersebut sudah aman kembali mengoperasikan crane di ketinggian (Fit to Work) atau perlu dialihkan sementara ke tugas administratif darat sambil menyesuaikan kapasitas fisiknya (Return to Work). Kedua penilaian klinis K3 ini termasuk tingkatan pencegahan?',
    o: [
      'Health Promotion dan Specific Protection',
      'Specific Protection dan Early Diagnosis',
      'Disability Limitation (Fit to Work) dan Rehabilitation (Evaluasi Kecacatan & Return to Work)',
      'Primordial Prevention dan Promosi Gizi Kerja',
      'Pengendalian Eliminasi dan Substitusi',
    ],
    c: 2,
    e: 'Dalam 5 Level Pencegahan Okupasi/K3: (1) Health Promotion (olahraga, edukasi ergonomi, promosi gizi); (2) Specific Protection (vaksinasi pekerja RS, APD, pembatasan jam bising); (3) Early Diagnosis & Prompt Treatment (pemeriksaan kesehatan pra-kerja, berkala tahunan, surveilans audiometri/spirometri); (4) Disability Limitation (evaluasi Fit to Work untuk mencegah kecelakaan/perburukan kecacatan kerja); (5) Rehabilitation (evaluasi kecacatan dan program Return to Work sesuai penyesuaian kerja).',
    oe: [
      'Salah: Health Promotion dan Specific Protection menyasar pekerja sehat sebelum menderita cedera/penyakit.',
      'Salah: pemeriksaan medis berkala pekerja asimtomatik (audiometri/spirometri tahunan) baru termasuk Early Diagnosis.',
      'Benar: penilaian kelayakan kerja mencegah cedera ulang (Fit to Work) masuk Disability Limitation, sedangkan adaptasi tugas pasca sakit/cacat (Return to Work) masuk Rehabilitation.',
      'Salah: Primordial adalah kebijakan nasional K3 di tingkat hulu regulasi.',
      'Salah: Eliminasi dan Substitusi merupakan hierarki pengendalian bahaya lingkungan kerja, bukan evaluasi klinis tingkat pencegahan.',
    ],
  },
  // 6
  {
    topic: '7 Langkah Diagnosis Penyakit Akibat Kerja (PAK)',
    v: 'Seorang pekerja pabrik penyamakan kulit datang dengan dermatitis kontak kronis di kedua punggung tangan yang membaik setiap cuti 2 minggu dan kambuh tiap kembali bekerja. Dokter perusahaan menegakkan diagnosis klinis dermatitis kontak, menentukan pajanan kromat di tempat kerja, membuktikan hubungan pajanan kromat dengan dermatitis, lalu menguji kecukupan jumlah/lama pajanan yang memicu penyakit. Sebelum menyimpulkan apakah kasus ini murni PAK atau bukan PAK, faktor apakah yang WAJIB disingkirkan dokter pada Langkah ke-5 dan ke-6?',
    o: [
      'Membeli alat pelindung diri mahal bagi seluruh pabrik terlebih dahulu',
      'Menyingkirkan faktor perancu individu (riwayat atopi/alergi pribadi) pada Langkah 5 dan pajanan di luar tempat kerja (hobi berkebun/deterjen rumah tangga) pada Langkah 6',
      'Langsung mengajukan klaim JKM BPJS Ketenagakerjaan pada langkah ke-2',
      'Mengukur tingkat kepuasan kerja melalui Family APGAR',
      'Melakukan uji chi-square kepada keluarga pasien',
    ],
    c: 1,
    e: '7 Langkah Diagnosis PAK: (1) Diagnosis klinis, (2) Pajanan di tempat kerja, (3) Hubungan pajanan-diagnosis (evidens ilmiah), (4) Kecukupan besarnya/lama pajanan, (5) Faktor individu pekerja (genetik, atopi, status gizi/imun, kebiasaan merokok), (6) Pajanan lain di luar tempat kerja (pekerjaan sambilan, hobi, lingkungan rumah), (7) Penetapan Diagnosis PAK atau bukan PAK.',
    oe: [
      'Salah: penentuan diagnosis klinis-okupasi 7 langkah harus tuntas sebelum kesimpulan kompensasi atau rekomendasi APD.',
      'Benar: Langkah 5 mengevaluasi kerentanan/faktor individu pekerja, dan Langkah 6 menyingkirkan kemungkinan pajanan serupa di luar tempat kerja.',
      'Salah: klaim PAK (JKK bukan JKM) baru diajukan setelah Langkah ke-7 menyimpulkan benar-benar PAK.',
      'Salah: Family APGAR tidak digunakan untuk penegakan kausalitas pajanan okupasi.',
      'Salah: uji chi-square bukan tahapan langkah diagnosis okupasi pasien individu.',
    ],
  },
  // 7
  {
    topic: 'Penyakit Akibat Kerja — Bisinosis vs Silikosis vs Asbestosis',
    v: 'Seorang pekerja pabrik pemintalan benang kapas berusia 38 tahun mengeluh dadanya terasa sesak berat disertai napas mengi dan batuk kering setiap hari Senin pagi beberapa jam setelah masuk bekerja (Monday chest tightness), lalu keluhan perlahan membaik menjelang akhir pekan. Di ruang radiologi klinik sebelah, pekerja pemecah batu kuarsa memiliki foto toraks pola retikulonodular lobus atas dengan kalsifikasi kulit telur (eggshell calcification) pada kelenjar hilus. Diagnosis PAK kedua pekerja tersebut berturut-turut adalah?',
    o: [
      'Asbestosis dan Antrakosis',
      'Bisinosis (penyakit debu kapas) dan Silikosis (debu silika kuarsa)',
      'Siderosis dan Bagasosis',
      'Silikosis dan Bisinosis',
      'Farmer lung dan Berylliosis',
    ],
    c: 1,
    e: 'Bisinosis disebabkan inhalasi debu kapas/linen pada pekerja tekstil dengan gejala klasik "Monday morning chest tightness". Silikosis akibat pajanan debu kristal silika (tambang batu, pemecah kuarsa, sandblasting) dengan gambaran eggshell calcification kelenjar limfe hilus serta peningkatan risiko infeksi tuberkulosis (silikotuberkulosis).',
    oe: [
      'Salah: Asbestosis dipicu serat asbes (plak pleura/mesotelioma) dan Antrakosis oleh debu batubara.',
      'Benar: pajanan debu kapas dengan gejala khas hari Senin adalah Bisinosis, sedangkan pajanan batu kuarsa dengan eggshell calcification adalah Silikosis.',
      'Salah: Siderosis akibat debu besi/las dan Bagasosis akibat ampas tebu.',
      'Salah: urutan penempatan kedua penyakit pada opsi ini tertukar.',
      'Salah: Farmer lung dipicu spora jerami berjamur (Actinomycetes) dan Berylliosis oleh logam berilium.',
    ],
  },
  // 8
  {
    topic: 'Toksikologi Okupasi — Timbal (Pb), Benzena & Organofosfat',
    v: 'Seorang pekerja pabrik daur ulang aki bekas datang dengan keluhan nyeri kolik abdomen berulang, kelemahan ekstensor kedua pergelangan tangan (wrist drop bilateral), garis kebiruan pada tepi gusi (Burton line), serta gambaran hapusan darah tepi eritrosit berbintik basofilik (basophilic stippling) dengan anemia mikrositik. Pajanan toksin kerja apakah yang paling mungkin dan pemeriksaan konfirmasi biologisnya?',
    o: [
      'Keracunan Benzena — pemeriksaan kromosom sumsum tulang',
      'Keracunan Timbal (Pb) — pemeriksaan kadar timbal darah (Blood Lead Level / BLL)',
      'Keracunan Organofosfat — pemeriksaan aktivitas enzim asetilkolinesterase serum',
      'Keracunan Karbon Monoksida — pemeriksaan kadar COHb darah',
      'Keracunan Asbes — pemeriksaan CT-scan pleura',
    ],
    c: 1,
    e: 'Intoksikasi Timbal (Pb) kronis (pekerja aki, cat lama, peleburan logam) menimbulkan trias/tanda khas: kolik abdomen, neuropati motorik perifer (wrist drop/foot drop), Burton blue line pada gusi, anemia dengan basophilic stippling. Pemeriksaan pemantauan biologis utama ialah Blood Lead Level (BLL).',
    oe: [
      'Salah: Benzena (pelarut lem/sepatu/bensin) merusak sumsum tulang menyebabkan pansitopenia, anemia aplastik, hingga leukemia.',
      'Benar: kolik abdomen, wrist drop, Burton line gusi, dan basophilic stippling adalah tanda klasik keracunan Timbal (Pb) yang dikonfirmasi melalui kadar BLL.',
      'Salah: Organofosfat (insektisida) menimbulkan krisis kolinergik akut (SLUDGE, miosis, hipersalivasi, bradikardia) dengan penurunan kolinesterase.',
      'Salah: Karbon Monoksida memicu hipoksia jaringan dengan warna kulit cherry-red dan peningkatan COHb.',
      'Salah: serat asbes menyebabkan fibrosis interstisial lobus bawah, plak pleura, dan mesotelioma.',
    ],
  },
  // 9
  {
    topic: 'Toksikologi Kerja — Pestisida Organofosfat & Biomonitoring Kolinesterase',
    v: 'Petani penyemprot hama kebun sayur dibawa ke puskesmas dengan keringat dingin berlebih, air liur menetes terus, pupil miosis pinpoint bilateral, mengi akibat bronkospasme, diare, serta bradikardia setelah 3 jam menyemprot tanpa masker dan baju lengan panjang. Antidotum farmakologis spesifik serta uji biomonitoring darah yang dilakukan untuk surveilans petani penyemprot adalah?',
    o: [
      'N-asetilsistein dan kadar SGPT darah',
      'Atropin sulfat (disertai pralidoksim bila tersedia) dan pemeriksaan aktivitas enzim kolinesterase darah',
      'Nalokson intravena dan kadar Timbal darah (BLL)',
      'Dimercaprol (BAL) dan kadar merkuri urin',
      'Oksigen hiperbarik dan kadar methemoglobin',
    ],
    c: 1,
    e: 'Keracunan pestisida organofosfat menghambat enzim asetilkolinesterase sehingga asetilkolin menumpuk dan memicu sindrom kolinergik (DUMBELS/SLUDGE + miosis + bradikardia + bronkore). Antidotum muskarinik penyelamat nyawa ialah Atropin Sulfat (+ pralidoksim reaktivator kolinesterase). Surveilans okupasi petani menilai aktivitas kolinesterase sel darah merah/plasma.',
    oe: [
      'Salah: N-asetilsistein adalah antidotum intoksikasi parasetamol.',
      'Benar: krisis kolinergik akibat organofosfat diterapi segera dengan Atropin sulfat (dan pralidoksim), sedangkan surveilans okupasi petani memeriksa aktivitas kolinesterase darah.',
      'Salah: Nalokson adalah antidotum keracunan opioid.',
      'Salah: Dimercaprol digunakan untuk kelasi logam berat arsenik/merkuri, bukan insektisida organofosfat.',
      'Salah: Methemoglobin ditangani dengan biru metilen (methylene blue).',
    ],
  },
  // 10
  {
    topic: 'K3 Radiasi & Fisik — Prinsip ALARA & HAVS vs Dekompresi',
    v: 'Seorang operator gergaji mesin penebang kayu (chainsaw) selama 8 tahun mengeluhkan jari-jari tangannya sering memutih pucat, kebas kesemutan, dan nyeri kaku terutama saat udara pagi dingin (Hand-Arm Vibration Syndrome / Raynaud fenomena sekunder). Sementara itu, pekerja bagian radiologi RS harus dilindungi dari paparan radiasi pengion dengan prinsip ALARA. Apakah tiga pilar teknis utama proteksi radiasi eksternal dalam prinsip ALARA?',
    o: [
      'Eliminasi, Substitusi, dan Vaksinasi',
      'Time (meminimalkan waktu pajanan), Distance (memperbesar jarak dari sumber), dan Shielding (memasang perisai pelindung Pb/beton)',
      'Lighting, Ventilation, dan Ergonomic chair',
      'Rotation, Sanitation, dan Hydration',
      'Masker bedah, Sarung tangan lateks, dan Sepatu boots',
    ],
    c: 1,
    e: 'Prinsip ALARA (As Low As Reasonably Achievable) dalam K3 radiasi eksternal menggunakan 3 kendali fisika dasar: (1) Time (batasi durasi berada di dekat sumber radiasi); (2) Distance (jauhkan jarak sesuai hukum kuadrat terbalik); (3) Shielding (gunakan apron timbal/Pb, kaca timbal, dinding beton).',
    oe: [
      'Salah: vaksinasi tidak memberikan perlindungan terhadap radiasi pengion.',
      'Benar: tiga pilar proteksi radiasi eksternal prinsip ALARA adalah pengendalian Waktu (Time), Jarak (Distance), dan Perisai (Shielding).',
      'Salah: pencahayaan dan ventilasi tidak menahan penetrasi sinar-X/sinar gamma.',
      'Salah: hidrasi dan sanitasi tidak mengurangi dosis serap radiasi eksternal.',
      'Salah: masker bedah dan sarung tangan lateks biasa tidak dapat menahan tembusan radiasi pengion.',
    ],
  },
  // 11
  {
    topic: 'K3 Tenaga Kesehatan — Profilaksis Pasca Pajanan (PPP) HIV & Hepatitis B',
    v: 'Seorang dokter muda tertusuk jarum berongga bekas pengambilan darah vena pasien dengan hasil laboratorium HBsAg (+) dan HIV (+). Dokter muda tersebut mengaku BELUM pernah mendapatkan vaksinasi Hepatitis B lengkap sebelumnya dan anti-HBs-nya 0 mIU/mL. Selain segera mencuci luka di bawah air mengalir tanpa memencet keras, apakah tata laksana Profilaksis Pasca Pajanan (PPP) kombinasi yang tepat dan batas waktu maksimal pemberian PPP HIV?',
    o: [
      'Berikan HBIG + dosis pertama vaksin Hepatitis B (di sisi otot berbeda) serta mulai rejimen ARV 3 obat sesegera mungkin dalam <= 72 jam selama 28 hari',
      'Tunggu hasil tes anti-HIV 3 bulan lagi baru mulai pengobatan ARV jika reaktif',
      'Cukup oleskan povidon iodin lalu minum antibiotik amoksisilin 5 hari',
      'Berikan vaksin Hepatitis B saja tanpa HBIG dan mulai ARV maksimal 14 hari pasca pajanan',
      'Peras luka tusukan sekuat tenaga lalu keluarkan darah sebanyak mungkin sebelum diplester',
    ],
    c: 0,
    e: 'Tata laksana NSI (Needle Stick Injury): (1) Bilas air mengalir + sabun (JANGAN memencet/menghisap luka karena memperluas trauma jaringan); (2) Untuk HBV pada nakes belum kebal terpapar sumber HBsAg(+): berikan segera Imunoglobulin Hepatitis B (HBIG) dosis tunggal idealnya <= 24 jam (maks 7 hari) BERSAMAAN dengan vaksin Hepatitis B seri lengkap di lokasi deltoid berbeda; (3) Untuk HIV: mulai ARV PPP 3 obat (misal TDF+3TC+DTG/EFV) secepatnya (< 4 jam paling optimal, batas mutlak <= 72 jam) selama 28 hari.',
    oe: [
      'Benar: korban yang belum kebal menerima HBIG plus mulai seri vaksin Hepatitis B, serta segera diberikan PPP ARV 3 obat dalam <= 72 jam selama 28 hari.',
      'Salah: menunggu 3 bulan melampaui jendela integrasi virus sehingga gagal mencegah serokonversi HIV.',
      'Salah: antibiotik dan antiseptik topikal tidak dapat mencegah infeksi virus HIV maupun HBV.',
      'Salah: individu yang belum pernah vaksin (anti-HBs negatif) wajib mendapat HBIG segera bersama vaksinasi, dan batas PPP HIV adalah <= 72 jam.',
      'Salah: memencet atau mengisap luka tusukan jarum dilarang karena mempercepat trauma mikro dan masuknya patogen.',
    ],
  },
  // 12
  {
    topic: 'K3 Ergonomi — Whole Body Vibration & Pengaturan Stasiun Kerja',
    v: 'Sopir truk pengangkut kontainer jarak jauh sering mengeluh nyeri punggung bawah (low back pain) akibat getaran seluruh tubuh kursi kemudi (Whole Body Vibration / WBV). Sementara itu, pekerja administrasi perkantoran mengeluh nyeri leher dan pergelangan tangan (Carpal Tunnel Syndrome) karena posisi monitor terlalu rendah dan keyboard terlalu tinggi. Apakah perbaikan ergonomi fisik yang paling tepat bagi pekerja kantor tersebut?',
    o: [
      'Mengharuskan karyawan berdiri membungkuk di depan meja rendah selama 8 jam',
      'Puncak layar monitor sejajar tinggi pandangan mata (jarak 45–70 cm), siku membentuk sudut 90–100 derajat sejajar meja/keyboard dengan pergelangan tangan netral, serta kedua telapak kaki menapak rata di lantai/footrest',
      'Menurunkan kursi serendah mungkin hingga lutut lebih tinggi dari dada dan menengadah ke layar',
      'Mengetik dengan posisi pergelangan tangan menekuk ekstrem 60 derajat ke atas sepanjang hari',
      'Menempatkan lampu sorot terang tepat di depan layar monitor agar menyilaukan mata',
    ],
    c: 1,
    e: 'Prinsip ergonomi stasiun kerja komputer yang benar: bagian atas layar monitor sejajar atau sedikit di bawah garis pandang mata horizontal (jarak ± 1 lengan), punggung tertopang sandaran kursi dengan sudut panggul 90–110°, siku rileks 90–100°, pergelangan tangan dalam posisi netral sejajar keyboard, serta kaki menapak penuh di lantai atau penyangga kaki.',
    oe: [
      'Salah: membungkuk berjam-jam meningkatkan tekanan diskus lumbal secara drastis.',
      'Benar: posisi netral tulang belakang, layar sejajar mata, siku 90–100°, pergelangan tangan netral, dan kaki menapak lantai mencegah nyeri leher serta CTS.',
      'Salah: kursi terlalu rendah menekan lipat paha dan membuat leher menengadah memicu nyeri servikal.',
      'Salah: ekstensi/fleksi ekstrem pergelangan tangan menekan saraf medianus di terowongan karpal memicu CTS.',
      'Salah: silau langsung (glare) memicu kelelahan mata (Computer Vision Syndrome).',
    ],
  },
  // 13
  {
    topic: 'Kesehatan Lingkungan — Jarak Aman Septic Tank Jamban Sehat',
    v: 'Sebuah keluarga di desa membangun rumah baru beserta jamban tipe leher angsa (angsa trine) dan tangki septik resapan. Agar memenuhi standar kesehatan lingkungan permukiman (Permenkes / SNI), berapakah jarak minimal aman tangki septik/penampungan tinja tersebut terhadap bangunan rumah, terhadap sumur resapan air hujan, dan terhadap sumur air bersih / sumber air minum?',
    o: [
      'Minimal 0,5 m dari bangunan; 2 m dari sumur resapan; 3 m dari sumur air bersih',
      'Minimal 1,5 m dari bangunan rumah; 5 m dari sumur resapan air hujan; dan minimal 10 m dari sumber air bersih/sumur pompa',
      'Minimal 10 m dari bangunan rumah; 1,5 m dari sumur air bersih',
      'Minimal 25 m dari bangunan; 1 m dari sumur pompa',
      'Tidak perlu memperhatikan jarak selama tangki septik dicat warna putih',
    ],
    c: 1,
    e: 'Standar jarak aman septic tank/jamban sehat (IKM-SKN 1 & SNI 2398): (1) Jarak ke bangunan rumah/pondasi >= 1,5 meter; (2) Jarak ke sumur resapan air hujan >= 5 meter; (3) Jarak ke sumur air bersih/pompa air minum >= 10 meter (ditempatkan lebih rendah/hilir aliran air tanah).',
    oe: [
      'Salah: jarak 3 meter ke sumur air bersih terlalu dekat dan berisiko tinggi mencemari air minum dengan E. coli.',
      'Benar: jarak aman baku tangki septik adalah >= 1,5 m dari bangunan, >= 5 m dari sumur resapan air hujan, dan >= 10 m dari sumur air bersih.',
      'Salah: posisi jarak ke bangunan dan ke sumur air minum tertukar terbalik.',
      'Salah: jarak 1 m dari sumur pompa mencemari langsung pasokan air bersih.',
      'Salah: warna cat tangki tidak mencegah rembesan kontaminasi bakteri tinja melalui tanah.',
    ],
  },
  // 14
  {
    topic: 'Kesehatan Lingkungan — Tipe Jamban Sehat & Konstruksi Sumur Sehat',
    v: 'Saat melakukan inspeksi sanitasi rumah tangga, petugas kesling menemukan sebuah sumur gali penduduk yang terletak 12 meter di hulu septic tank tetangga, namun dinding bagian atas sumur hanya dilapisi semen sedalam 1 meter dari permukaan tanah dan tidak memiliki bibir sumur di atas permukaan tanah. Agar memenuhi syarat Sumur Gali Sehat, berapakah kedalaman dinding kedap air minimal dari permukaan tanah dan tinggi bibir sumur yang dipersyaratkan?',
    o: [
      'Dinding kedap minimal 0,5 meter dan bibir sumur rata dengan tanah',
      'Dinding kedap minimal 3 meter dari permukaan tanah untuk mencegah rembesan air permukaan, dan tinggi bibir sumur sekitar 1 meter (± 0,8–1 m) disertai penutup serta lantai kedap',
      'Dinding kedap minimal 15 meter dan bibir sumur setinggi 3 meter',
      'Tidak perlu dinding kedap selama air diberi tawas setiap minggu',
      'Dinding terbuat dari bambu anyaman agar air cepat meresap',
    ],
    c: 1,
    e: 'Syarat konstruksi Sumur Gali Sehat: jarak dari sumber pencemar/septic tank >= 10 m (di hulu aliran air tanah), dinding bagian atas dibuat kedap air (disemen/buis beton) minimal sedalam 3 meter dari permukaan tanah, bibir sumur setinggi ± 1 meter (minimal 80 cm) untuk mencegah limpasan air kotor masuk, lantai kedap selebar >= 1–1,5 m bersaluran pembuangan, serta diberi atap/tutup dan timba bersih.',
    oe: [
      'Salah: dinding kedap hanya 0,5 meter dan bibir rata tanah membuat air limbah permukaan langsung merembes masuk mencemari sumur.',
      'Benar: konstruksi Sumur Sehat mensyaratkan dinding kedap minimal 3 meter dan bibir sumur setinggi sekitar 1 meter disertai lantai serta tutup pelindung.',
      'Salah: bibir sumur 3 meter mustahil dipakai menimba dan dinding kedap 15 meter akan menutup seluruh akuifer air.',
      'Salah: tawas hanya menjernihkan partikel kekeruhan tanpa membendung rembesan limbah dari permukaan tanah.',
      'Salah: anyaman bambu bersifat sangat pervious sehingga mudah memasukkan air selokan permukaan.',
    ],
  },
  // 15
  {
    topic: 'Syarat Kualitas Air Minum / Air Bersih (Permenkes No. 2 Tahun 2023)',
    v: 'Laboratorium kesling memeriksa sampel air sumur penduduk pasca keluhan gatal dan gangguan lambung warga. Hasil menunjukkan pH air = 4,8, berbau agak logam, suhu 22°C, sedikit keruh kekuningan, dan ditemukan 15 CFU/100 mL bakteri Escherichia coli. Berdasarkan Permenkes No. 2 Tahun 2023, berapakah standar syarat kimiawi pH normal, syarat fisik suhu/kekeruhan, serta syarat mikrobiologis E. coli untuk air minum?',
    o: [
      'pH 4,5–9,5; E. coli maksimal 50 CFU/100 mL',
      'pH 6,5–8,5; suhu sejuk/udara ± 3°C (atau ± 10–25°C sejuk tidak panas); tidak keruh/berwarna/berbau/berasa; dan E. coli wajib 0 CFU/100 mL',
      'pH 5,0–7,0; E. coli maksimal 10 CFU/100 mL',
      'pH 7,0–10,0; air minum boleh sedikit berasa asin asal jernih',
      'Syarat fisika saja cukup tanpa perlu memeriksa E. coli',
    ],
    c: 1,
    e: 'Standar Air Minum (Permenkes No. 2 Tahun 2023 & materi Kesling IKM-SKN 1): (1) Fisika: tidak berbau, tidak berasa, tidak berwarna, jernih/tak keruh, tanpa endapan, suhu sejuk (sekitar suhu udara ± 3°C / 10–25°C); (2) Kimiawi: pH 6,5–8,5, bebas logam berat berlebih; (3) Mikrobiologi: E. coli dan Total Coliform = 0 CFU per 100 mL sampel.',
    oe: [
      'Salah: pH 4,5 terlalu asam dan E. coli tidak boleh ada sama sekali (harus 0) pada air minum.',
      'Benar: air minum wajib ber-pH 6,5–8,5, tidak berbau/berwarna/berasa/keruh dengan suhu sejuk, serta bebas total dari E. coli (0 CFU/100 mL).',
      'Salah: pH < 6,5 terlalu asam/korosif dan batas E. coli bukan 10 CFU/100 mL.',
      'Salah: pH 10 terlalu basa dan air minum tidak boleh berasa asing.',
      'Salah: air yang tampak jernih secara fisik tetap bisa mengandung cemaran mikrobiologis berbahaya seperti E. coli atau Vibrio.',
    ],
  },
  // 16
  {
    topic: 'Pengolahan Limbah Cair RS (IPAL 6 Tahap) — Biologis vs Kimiawi',
    v: 'Sebuah rumah sakit membangun Instalasi Pengolahan Air Limbah (IPAL) medis yang terdiri dari enam tahap berurutan: Pre-Treatment, Primary (Fisika), Secondary (Biologis), Tertiary (Kimiawi), Disinfeksi, dan Sludge Treatment. Pada tahap Secondary Treatment (Biologis), unit lumpur aktif (activated sludge) dan saringan biologis (trickling filters) dioperasikan dengan tujuan spesifik untuk apa?',
    o: [
      'Menyaring sampah plastik, perban, dan benda padat besar terapung di awal aliran',
      'Menguraikan/menghilangkan bahan-bahan organik terlarut menggunakan mikroorganisme pengurai secara aerob/anaerob',
      'Membunuh kuman patogen sisa menggunakan gas klorin atau sinar UV sebelum dibuang ke sungai',
      'Mengendapkan pasir dan lumpur berat secara gravitasi awal',
      'Membakar limbah sitotoksik dalam insinerator suhu 1200°C',
    ],
    c: 1,
    e: 'Enam tahap IPAL Rumah Sakit: (1) Pre-Treatment (saringan bar screen memisahkan benda besar/terapung); (2) Primary/Fisika (pengendapan partikel padat tersuspensi gravitasi); (3) Secondary/Biologis (penguraian bahan organik dengan activated sludge & trickling filters); (4) Tertiary/Kimiawi (penyisihan senyawa nitrogen, fosfor, dan zat padat terlarut); (5) Disinfeksi (klorinasi/ozon/UV bunuh patogen); (6) Sludge Treatment (pengeringan/pembuangan akhir lumpur & efluen).',
    oe: [
      'Salah: penyaringan benda besar terapung di awal adalah fungsi tahap Pre-Treatment.',
      'Benar: tahap Secondary (Biologis) menggunakan activated sludge dan trickling filters untuk menguraikan bahan organik dalam air limbah.',
      'Salah: membunuh kuman patogen akhir menggunakan klorin adalah fungsi tahap ke-5 Disinfeksi.',
      'Salah: pengendapan padatan fisik awal secara gravitasi merupakan tahap Primary (Fisika).',
      'Salah: insinerasi suhu tinggi digunakan untuk limbah padat B3 medis, bukan proses IPAL biologis.',
    ],
  },
  // 17
  {
    topic: 'Pemilahan Limbah Padat Medis RS — 5 Warna Kantong (`PT FaceBook Di Buang`)',
    v: 'Di ruang kemoterapi dan farmasi rumah sakit terdapat empat jenis limbah: (1) kasa bernoda darah dan jaringan biopsi pasien, (2) botol sisa obat antibiotik kadaluarsa, (3) spuit dan botol infus bekas obat sitostatika kemoterapi, dan (4) sisa makanan kemasan pengunjung poli. Kode warna kantong pembuangan limbah yang benar untuk keempat limbah tersebut berturut-turut adalah?',
    o: [
      'Merah, Kuning, Hitam, Ungu',
      'Kuning, Cokelat, Ungu, Hitam',
      'Ungu, Hitam, Merah, Cokelat',
      'Kuning, Merah, Cokelat, Hitam',
      'Hitam semua agar praktis dikumpulkan di TPS',
    ],
    c: 1,
    e: 'Kode warna wadah limbah RS (`PT FaceBook Di Buang` / Patologi-Infeksius = Kuning, Farmasi = Cokelat, Domestik = Hitam, Radioaktif = Merah, Sitotoksik = Ungu): Kuning (infeksius/patologis), Cokelat (kimia & farmasi kedaluwarsa), Ungu (sitotoksik/kemoterapi), Merah (radioaktif), Hitam (domestik non-medis), serta Safety Box kuning tahan tusuk khusus benda tajam (jarum/ampul pecahan, ditutup jika terisi maksimal 3/4).',
    oe: [
      'Salah: Merah adalah limbah radioaktif, bukan kasa berdarah; dan Ungu bukan sisa makanan.',
      'Benar: kasa/jaringan (Kuning infeksius), sisa obat antibiotik (Cokelat farmasi), bekas kemoterapi (Ungu sitotoksik), dan sisa makanan (Hitam domestik).',
      'Salah: seluruh pasangan warnanya tertukar.',
      'Salah: limbah farmasi dimasukkan ke kantong Cokelat, sedangkan Merah khusus limbah radioaktif.',
      'Salah: mencampur limbah B3 infeksius/sitotoksik ke kantong hitam melanggar regulasi lingkungan dan membahayakan petugas kebersihan.',
    ],
  },
  // 18
  {
    topic: 'Limbah B3 Tajam & Penyimpanan TPS B3 Faskes',
    v: 'Seorang perawat hendak membuang jarum suntik bekas pasien Hepatitis B ke dalam Safety Box berwarna kuning tahan tusuk di pojok tindakan IGD. Pada tingkat kapasitas berapakah Safety Box tersebut wajib segera ditutup rapat dan disegel, serta berapa lama maksimal limbah B3 infeksius boleh disimpan di TPS B3 faskes pada suhu ruang biasa sebelum dimusnahkan?',
    o: [
      'Ditutup bila terisi penuh 100% sampai meluap dan disimpan maksimal 6 bulan di suhu ruang',
      'Ditutup rapat bila telah terisi maksimal 3/4 (75%) volume wadah dan tidak boleh ditutup ulang jarumnya (no recapping); limbah infeksius disimpan di TPS B3 maksimal 48 jam (2 hari) pada suhu ruang atau 90 hari pada suhu dingin <= 0°C',
      'Ditutup jika terisi 1/4 volume saja dan dibuang ke tempat sampah domestik biasa',
      'Jarum wajib ditutup ulang dengan kedua tangan (two-hand recapping) lalu dibuang ke kantong cokelat',
      'Safety box harus dikosongkan dan dipakai ulang terus-menerus setelah dicuci air hangat',
    ],
    c: 1,
    e: 'Sesuai PermenLHK P.56/2015: limbah tajam langsung dimasukkan ke safety box tahan tusuk/bocor tanpa recapping (atau teknik satu tangan jika terpaksa), wajib disegel bila terisi 2/3 hingga maksimal 3/4 (75%) kapasitas agar jarum tak menyembul keluar. Penyimpanan limbah infeksius di TPS B3 maksimal 2 hari (48 jam) pada suhu kamar > 0°C atau maksimal 90 hari pada suhu <= 0°C.',
    oe: [
      'Salah: membiarkan penuh 100% berisiko melukai tangan petugas dan penyimpanan 6 bulan di suhu ruang memicu pembusukan serta penularan.',
      'Benar: batas pengisian aman safety box adalah maksimal 3/4 penuh tanpa recapping, dan lama simpan limbah infeksius di suhu ruang maksimal 48 jam (<= 0°C maks 90 hari).',
      'Salah: limbah tajam medis B3 dilarang keras dibuang ke tempat sampah domestik.',
      'Salah: two-hand recapping adalah penyebab utama tertusuk jarum (needle stick injury) di RS.',
      'Salah: safety box adalah wadah sekali pakai yang dimusnahkan langsung di insinerator/autoklaf.',
    ],
  },
  // 19
  {
    topic: 'Sanitasi Total Berbasis Masyarakat (STBM) — 5 Pilar & Pemicuan ODF',
    v: 'Sebuah desa menyatakan diri telah mencapai status Open Defecation Free (ODF / Bebas Buang Air Besar Sembarangan) dan kini kader bersama sanitarian puskesmas bergerak mengimplementasikan empat pilar lanjutan Sanitasi Total Berbasis Masyarakat (STBM) secara menyeluruh. Keempat pilar STBM selain Stop BABS tersebut adalah?',
    o: [
      'Fogging fokus, Abatisasi, Pemberian vaksin tifoid, dan Pembuatan septic tank massal',
      'Cuci Tangan Pakai Sabun (CTPS), Pengelolaan Air Minum dan Makanan Rumah Tangga (PAMMRT), Pengamanan Sampah Rumah Tangga, serta Pengamanan Limbah Cair Rumah Tangga',
      'Pembangunan RS Tipe C, Pemberian PMT balita, Penanaman TOGA, dan Posbindu lansia',
      'Pembagian masker medis, Isolasi mandiri, Vaksinasi COVID-19, dan Penyemprotan disinfektan jalan',
      'Pembersihan selokan sebulan sekali, Pembakaran sampah plastik terbuka, dan Pengerukan sungai',
    ],
    c: 1,
    e: 'Lima Pilar STBM (Permenkes 3/2014): (1) Stop Buang Air Besar Sembarangan (Stop BABS / ODF); (2) Cuci Tangan Pakai Sabun (CTPS); (3) Pengelolaan Air Minum dan Makanan Rumah Tangga (PAMMRT); (4) Pengamanan Sampah Rumah Tangga; (5) Pengamanan Limbah Cair Rumah Tangga.',
    oe: [
      'Salah: fogging dan abatisasi adalah pengendalian vektor DBD, bukan pilar STBM.',
      'Benar: empat pilar STBM lainnya setelah Stop BABS adalah CTPS, PAMMRT, pengamanan sampah RT, serta pengamanan limbah cair RT.',
      'Salah: PMT, TOGA, dan Posbindu adalah program gizi/UKBM, bukan 5 pilar STBM.',
      'Salah: masker dan penyemprotan jalan bukan kerangka perilaku sanitasi permanen 5 pilar STBM.',
      'Salah: pembakaran sampah terbuka justru dilarang dalam pengamanan sampah ramah lingkungan.',
    ],
  },
  // 20
  {
    topic: 'Klasifikasi Dekontaminasi Alat Medis — Kriteria Spaulding',
    v: 'Di CSSD dan ruang tindakan poliklinik, terdapat tiga alat yang baru selesai dipakai: (1) Pinset bedah jaringan dan gunting episiotomi yang kontak langsung dengan darah/jaringan steril, (2) Endoskopi saluran cerna/spekulum vagina yang hanya menyentuh mukosa utuh tanpa menembus jaringan steril, dan (3) Manset tensimeter serta stetoskop yang menyentuh kulit utuh. Tingkat pemrosesan alat menurut Spaulding untuk ketiga alat tersebut berturut-turut adalah?',
    o: [
      'Disinfeksi tingkat rendah, Sterilisasi, Disinfeksi tingkat tinggi',
      'Sterilisasi (alat Kritikal), Disinfeksi Tingkat Tinggi / DTT (alat Semi-Kritikal), dan Disinfeksi Tingkat Rendah / pembersihan (alat Non-Kritikal)',
      'DTT semua cukup direbus 5 menit saja',
      'Sterilisasi untuk stetoskop dan cukup dicuci air untuk gunting episiotomi',
      'Pembuangan langsung ke kantong merah radioaktif',
    ],
    c: 1,
    e: 'Klasifikasi Spaulding: (1) Alat Kritikal (menembus jaringan steril atau sistem vaskular: instrumen bedah, jarum, implan) -> wajib STERILISASI (autoklaf/uap panas, etilen oksida); (2) Alat Semi-Kritikal (kontak selaput lendir/mukosa utuh atau kulit tidak utuh: endoskop, spekulum, laringoskop) -> minimal Disinfeksi Tingkat Tinggi (DTT); (3) Alat Non-Kritikal (kontak kulit utuh saja: manset tensi, stetoskop, termometer aksila) -> Disinfeksi Tingkat Rendah (alkohol/deterjen).',
    oe: [
      'Salah: instrumen bedah yang kontak darah wajib disterilkan penuh, tidak cukup disinfeksi rendah.',
      'Benar: gunting bedah adalah alat Kritikal (Sterilisasi), endoskop/spekulum adalah Semi-Kritikal (DTT), dan manset/stetoskop adalah Non-Kritikal (Disinfeksi tingkat rendah).',
      'Salah: alat kritikal menembus jaringan steril tidak aman jika hanya direbus (DTT tidak membunuh seluruh endospora bakteri).',
      'Salah: gunting episiotomi wajib disterilkan (bukan sekadar cuci air) sedangkan stetoskop cukup disinfeksi tingkat rendah.',
      'Salah: alat bedah pakai ulang diproses di CSSD, bukan dibuang ke limbah radioaktif.',
    ],
  },
  // 21
  {
    topic: 'Pencemaran Lingkungan — Minamata, Itai-Itai & Blue Baby Syndrome',
    v: 'Sebuah desa pesisir sekitar tambang ilegal melaporkan wabah kelainan saraf berat berupa ataksia, penyempitan lapang pandang, parestesia, dan kecacatan kongenital bayi akibat konsumsi ikan tercemar limbah metilmerkuri, sementara di desa pertanian dekat kawasan industri baterai ditemukan gagal ginjal disertai nyeri tulang multipel (osteomalasia/fraktur patologis) dan di desa lain bayi mengalami sianosis akibat air sumur tinggi nitrat dari pupuk. Ketiga toksin lingkungan penyebab kondisi tersebut berturut-turut adalah?',
    o: [
      'Merkuri (Penyakit Minamata), Kadmium (Penyakit Itai-Itai), dan Nitrat (Methemoglobinemia / Blue Baby Syndrome)',
      'Kadmium, Timbal, dan Arsenik',
      'Arsenik, Sianida, dan Benzena',
      'Merkuri, Fluorida, dan Klorin',
      'Nitrat, Merkuri, dan Asbes',
    ],
    c: 0,
    e: 'Pencemaran toksin lingkungan klasik: (1) Metilmerkuri -> Penyakit Minamata (neurotoksisitas sentral berat & teratogenik); (2) Kadmium -> Penyakit Itai-Itai (kerusakan tubulus ginjal dan osteomalasia/nyeri tulang hebat); (3) Nitrat tinggi pada air minum bayi -> Methemoglobinemia / Blue Baby Syndrome (oksidasi Fe2+ menjadi Fe3+ sehingga Hb gagal mengikat O2).',
    oe: [
      'Benar: Metilmerkuri menyebabkan penyakit Minamata, Kadmium menyebabkan penyakit Itai-Itai, dan kelebihan Nitrat memicu Blue Baby Syndrome (methemoglobinemia).',
      'Salah: gangguan saraf akibat ikan tercemar di Minamata adalah merkuri (bukan kadmium) dan nyeri tulang adalah kadmium (bukan timbal).',
      'Salah: ketiga zat ini tidak tepat dengan sindrom klasik Minamata, Itai-Itai, dan Blue Baby.',
      'Salah: Fluorida berlebih memicu fluorosis gigi/tulang, bukan sindrom nyeri tulang Itai-Itai.',
      'Salah: urutan zat penyebabnya tertukar.',
    ],
  },
  // 22
  {
    topic: 'Kesehatan Lingkungan Bencana — Standar Minimal Sphere Project',
    v: 'Pasca gempa bumi dahsyat, tim kesehatan pengungsian menyiapkan logistik air bersih dan sanitasi darurat bagi 1.000 pengungsi di tenda penampungan sesuai standar kemanusiaan internasional (Sphere Standards). Berapakah kebutuhan air minimal per orang per hari (untuk minum, masak, higiene dasar) serta rasio maksimal jumlah pengungsi per 1 unit jamban darurat beserta jarak minimalnya dari sumber air bersih?',
    o: [
      'Minimal 3 liter/orang/hari; 1 jamban untuk 100 orang berjarak 5 meter dari sumber air',
      'Minimal 15 liter/orang/hari; maksimal 20 orang per 1 unit jamban darurat dengan jarak minimal 30 meter dari sumber air bersih',
      'Minimal 100 liter/orang/hari; 1 jamban per 1 orang',
      'Minimal 5 liter/orang/hari; 1 jamban untuk 50 orang berjarak 10 meter dari sumber air',
      'Minimal 50 liter/orang/hari; jarak jamban 2 meter dari sumur pengungsian',
    ],
    c: 1,
    e: 'Standar Sphere Project pengungsian darurat: Kebutuhan air total minimal 15 liter/orang/hari (fase stabil >= 20 L, bertahan hidup minum-masak 2,5–3 L); Rasio jamban darurat maksimal 20 orang per 1 jamban (1:20, terpisah laki-laki & perempuan, jarak dari tenda <= 50 m dan dari sumber air bersih/sumur >= 30 meter); Luas ruang tinggal tertutup minimal 3,5 m2 per orang.',
    oe: [
      'Salah: 3 liter hanya batas minimal bertahan hidup minum-masak sesaat, dan rasio 1:100 serta jarak 5 meter tidak memenuhi standar aman Sphere.',
      'Benar: Standar Sphere menetapkan minimal 15 liter air/orang/hari, maksimal 20 orang per jamban, dan jarak jamban >= 30 meter dari sumber air.',
      'Salah: angka 100 L/orang dan rasio 1:1 merupakan fasilitas permukiman permanen mewah, bukan standar darurat pengungsian.',
      'Salah: rasio 1:50 hanya fase amat awal hari pertama sebelum turun ke target baku 1:20 dan jarak aman sumber air di pengungsian adalah >= 30 m.',
      'Salah: jarak 2 meter dari sumur berisiko memicu KLB kolera atau diare akut di kamp pengungsian.',
    ],
  },
  // 23
  {
    topic: 'Gizi Komunitas — Antropometri Stunting, Wasting & Underweight',
    v: 'Dari pengukuran antropometri posyandu seorang anak laki-laki usia 30 bulan didapatkan data z-score WHO: BB/U = -2,4 SD; PB atau TB/U = -3,2 SD; dan BB/TB = -0,8 SD tanpa edema tungkai. Bagaimana interpretasi status gizi anak tersebut menurut standar Kemenkes RI (Permenkes 2/2020)?',
    o: [
      'Gizi Buruk (Severely Wasted) dengan tinggi badan normal',
      'Severely Stunted (Sangat Pendek) dan Berat Badan Kurang (Underweight), namun status gizi proporsi berat terhadap tingginya (BB/TB) masih Gizi Baik (Normal)',
      'Obesitas dan Perawakan Tinggi',
      'Kwashiorkor tipe basah',
      'Gizi Kurang Akut (Wasted) dengan tinggi badan normal',
    ],
    c: 1,
    e: 'Interpretasi Antropometri Kemenkes: (1) BB/U -3 s/d < -2 SD = Berat badan kurang (Underweight); (2) TB/U < -3 SD = Sangat pendek (Severely Stunted, < -2 s/d -3 = Stunted); (3) BB/TB -2 s/d +1 SD = Gizi baik / Normal (-3 s/d < -2 = Gizi kurang / Wasted; < -3 = Gizi buruk / Severely wasted).',
    oe: [
      'Salah: kategori Gizi Buruk (Severely Wasted) ditentukan dari BB/TB < -3 SD atau edema bilateral, sedangkan BB/TB anak ini -0,8 SD (normal).',
      'Benar: TB/U -3,2 SD (< -3 SD) menunjukkan Severely Stunted, BB/U -2,4 SD menunjukkan Underweight, dan BB/TB -0,8 SD berada dalam rentang normal.',
      'Salah: semua indeks bernilai negatif, bukan kelebihan gizi.',
      'Salah: Kwashiorkor ditandai edema bilateral simetris yang tidak ditemukan pada kasus ini.',
      'Salah: Wasted berarti BB/TB < -2 SD, padahal BB/TB anak ini -0,8 SD.',
    ],
  },
  // 24
  {
    topic: '10 Langkah Tata Laksana Gizi Buruk — F-75 vs F-100 & Waktu Pemberian Besi',
    v: 'Seorang balita usia 18 bulan dirawat dengan gizi buruk tipe marasmus-kwashiorkor (BB/TB -3,6 SD dan edema bilateral dorsum pedis) disertai anemia ringan Hb 9,5 g/dL. Pada hari ke-1 sampai hari ke-7 perawatan (Fase Stabilisasi), dokter memberikan formula F-75 dan antibiotik serta koreksi elektrolit-hipoglikemia. Kapan suplementasi zat besi (Fe) BOLEH mulai diberikan kepada balita gizi buruk tersebut?',
    o: [
      'Langsung pada jam pertama bersama larutan ReSoMal',
      'Baru boleh diberikan setelah anak memasuki Fase Rehabilitasi (biasanya minggu ke-2 perawatan saat nafsu makan pulih, edema menyusut, dan formula sudah beralih ke F-100)',
      'Tidak pernah boleh diberikan seumur hidup pada penderita kwashiorkor',
      'Diberikan bersama suntikan diuretik furosemid di hari pertama',
      'Hanya diberikan jika anak menolak F-75 dan F-100',
    ],
    c: 1,
    e: 'Dalam 10 Langkah Tata Laksana Gizi Buruk (WHO/Kemenkes): pada Fase Stabilisasi (hari 1–7, pakai F-75) DILARANG memberi zat besi (Fe) karena besi bebas memicu stres oksidatif radikal bebas dan mendukung pertumbuhan bakteri sepsis fatal. Suplementasi Fe baru diberikan pada Fase Rehabilitasi (minggu ke-2 hingga ke-6 setelah anak stabil, infeksi teratasi, dan memakai F-100). Selain itu edema gizi buruk pantang diberi diuretik.',
    oe: [
      'Salah: pemberian zat besi pada hari-hari awal fase stabilisasi meningkatkan mortalitas akibat radikal bebas dan pertumbuhan patogen infeksi.',
      'Benar: zat besi wajib ditunda hingga Fase Rehabilitasi (biasanya minggu ke-2, sesudah infeksi terkendali dan formula beralih ke F-100).',
      'Salah: anak gizi buruk tetap membutuhkan koreksi anemia besi namun harus menunggu masuk Fase Rehabilitasi.',
      'Salah: edema pada kwashiorkor disebabkan hipoalbuminemia/disregulasi oksidatif dan pantang diberikan furosemid karena memicu syok hipovolemik.',
      'Salah: F-75 adalah formula wajib fase stabilisasi dan F-100 pada fase transisi-rehabilitasi.',
    ],
  },
  // 25
  {
    topic: 'Program Gizi KIA — Kapsul Vitamin A, KEK LILA & TTD Remaja/Bumil',
    v: 'Pada bulan Februari (Bulan Timbang & Vitamin A), puskesmas membagikan kapsul vitamin A untuk 25 bayi usia 8 bulan, 40 balita usia 24 bulan, serta 10 ibu nifas pascasalin 1 minggu. Selain itu, ditemukan seorang ibu hamil trimester I dengan Lingkar Lengan Atas (LILA) 21,5 cm. Warna serta dosis kapsul vitamin A yang diberikan kepada ketiga kelompok sasaran beserta status gizi ibu hamil tersebut adalah?',
    o: [
      'Semua kelompok mendapat kapsul Biru 100.000 IU; ibu hamil berstatus obesitas',
      'Bayi 8 bln: Kapsul Biru (100.000 IU); Balita 24 bln & Ibu Nifas: Kapsul Merah (200.000 IU); Ibu hamil LILA < 23,5 cm berstatus Kurang Energi Kronis (KEK)',
      'Bayi 8 bln: Kapsul Merah 200.000 IU; Ibu Nifas: Kapsul Biru 100.000 IU; batas LILA KEK < 28,5 cm',
      'Ibu hamil diberi kapsul Vitamin A merah setiap minggu sejak trimester 1',
      'Bayi < 6 bulan wajib diberi kapsul biru tiap bulan',
    ],
    c: 1,
    e: 'Program Vitamin A Kemenkes: Kapsul Biru (100.000 IU) diberikan 1x pada bayi usia 6–11 bulan; Kapsul Merah (200.000 IU) diberikan setiap Februari dan Agustus (2x/tahun) untuk anak usia 12–59 bulan serta 2 kapsul untuk ibu nifas (1 segera setelah lahir, 1 lagi selang 24 jam sebelum hari ke-42). Batas LILA Kurang Energi Kronis (KEK) WUS/ibu hamil adalah < 23,5 cm.',
    oe: [
      'Salah: balita 12–59 bulan dan ibu nifas membutuhkan dosis 200.000 IU (kapsul Merah), bukan 100.000 IU.',
      'Benar: bayi 6–11 bln mendapat kapsul Biru 100.000 IU, balita 12–59 bln dan ibu nifas mendapat kapsul Merah 200.000 IU, dan LILA < 23,5 cm adalah KEK.',
      'Salah: dosis warna kapsul antara bayi 8 bln dan ibu nifas tertukar, dan ambang KEK adalah 23,5 cm bukan 28,5 cm.',
      'Salah: Vitamin A dosis tinggi (200.000 IU) bersifat teratogenik sehingga dilarang diberikan rutin pada ibu hamil trimester I.',
      'Salah: bayi usia < 6 bulan memperoleh vitamin A cukup dari ASI eksklusif dan tidak diberi kapsul vitamin A.',
    ],
  },
  // 26
  {
    topic: 'Skrining Hipotiroid Kongenital (SHK) & Kunjungan Neonatal (KN)',
    v: 'Untuk mencegah retardasi mental ireversibel (kretinisme), setiap bayi baru lahir dilakukan pemeriksaan Skrining Hipotiroid Kongenital (SHK) dengan mengambil beberapa tetes darah dari tumit bayi pada kertas saring. Kapankah waktu ideal pengambilan sampel darah tumit SHK serta jadwal kunjungan pelayanan kesehatan neonatus lengkap (KN1, KN2, KN3)?',
    o: [
      'SHK diambil pada usia 6 bulan; KN1 hari 10, KN2 hari 20, KN3 hari 40',
      'SHK ideal diambil pada usia 48–72 jam setelah lahir (sebelum pulang dari faskes); KN1 (6–48 jam), KN2 (hari 3–7), dan KN3 (hari 8–28)',
      'SHK diambil segera saat menit pertama pemotongan tali pusat sebelum TSH fisiologis turun',
      'SHK hanya untuk bayi berat lahir > 4.000 gram; KN cukup 1 kali saja',
      'SHK diambil lewat pungsi lumbal pada usia 28 hari',
    ],
    c: 1,
    e: 'Waktu ideal pengambilan sampel SHK (darah kapiler tumit) adalah usia 48–72 jam pasca lahir (hindari < 24 jam karena lonjakan TSH fisiologis neonatus memicu positif palsu). Kunjungan Neonatal (KN) minimal 3 kali: KN1 (6–48 jam), KN2 (hari ke-3 s/d ke-7), dan KN3 (hari ke-8 s/d ke-28).',
    oe: [
      'Salah: menunggu usia 6 bulan sudah terlambat mencegah kerusakan otak permanen akibat hipotiroid kongenital.',
      'Benar: waktu terbaik pengambilan SHK adalah usia 48–72 jam menghindari lonjakan TSH awal, dan jadwal KN adalah KN1 (6–48 jam), KN2 (3–7 hari), serta KN3 (8–28 hari).',
      'Salah: pengambilan di menit pertama/di bawah 24 jam menghasilkan banyak hasil positif palsu akibat lonjakan TSH fisiologis pasca persalinan.',
      'Salah: SHK bersifat skrining universal untuk seluruh bayi baru lahir tanpa memandang berat badan.',
      'Salah: SHK memakai tetesan darah kapiler tumit (heel prick), bukan pungsi lumbal cairan serebrospinal.',
    ],
  },
  // 27
  {
    topic: 'Audit Maternal Perinatal (AMP), 3 Terlambat & 4 Terlalu',
    v: 'Seorang ibu berusia 41 tahun hamil anak ke-6 (jarak kelahiran terakhir 11 bulan) mengalami perdarahan pascasalin di rumah karena ditolong dukun beranak dan keluarga baru sepakat membawa ibu ke puskesmas 5 jam kemudian akibat menunggu izin sesepuh desa, lalu ambulans desa mogok di jalan sehingga ibu meninggal setibanya di RSUD. Faktor risiko non-medis klasik yang berperan besar dalam kematian ibu tersebut meliputi?',
    o: [
      'Hanya faktor kelalaian rumah sakit rujukan tersier',
      '4 Terlalu (Terlalu tua > 35 thn, Terlalu banyak anak > 3, Terlalu rapat jarak < 2 thn) dan 3 Terlambat (Terlambat mengambil keputusan merujuk dan Terlambat transportasi mencapai faskes)',
      '1000 HPK dan ASI Eksklusif gagal',
      'Moral hazard asuransi dan Adverse selection',
      'Bias informasi dan Recall bias',
    ],
    c: 1,
    e: 'Determinan kematian maternal di Indonesia: "4 Terlalu" (Terlalu muda < 20 thn, Terlalu tua > 35 thn, Terlalu sering/dekat jarak anak < 2 thn, Terlalu banyak anak > 3) serta model Maine "3 Terlambat" (1. Terlambat mengenali tanda bahaya & mengambil keputusan mencari pertolongan; 2. Terlambat transportasi/mencapai faskes rujukan; 3. Terlambat mendapat penanganan adekuat di faskes). Diubah/dicegah lewat program P4K dan AMP.',
    oe: [
      'Salah: keterlambatan sudah terjadi di tingkat keluarga (5 jam menunggu izin) dan transportasi desa sebelum ibu tiba di RSUD.',
      'Benar: usia 41 thn, anak ke-6, jarak 11 bln memenuhi 4 Terlalu, sementara lambat memutuskan izin rujukan dan ambulans mogok memenuhi 3 Terlambat.',
      'Salah: 1000 HPK dan ASI eksklusif lebih terkait pencegahan stunting anak.',
      'Salah: Moral hazard dan Adverse selection adalah konsep pasar asuransi kesehatan.',
      'Salah: Recall bias dan bias informasi adalah terminologi metodologi riset epidemiologi.',
    ],
  },
  // 28
  {
    topic: 'Demografi — Piramida Penduduk & Rasio Ketergantungan (Dependency Ratio)',
    v: 'Data demografi Kecamatan Sukasari mencatat struktur penduduk sebagai berikut: usia 0–14 tahun = 30.000 jiwa, usia 15–64 tahun = 60.000 jiwa, dan usia >= 65 tahun = 10.000 jiwa. Berapakah Angka Beban Tanggungan (Dependency Ratio) kecamatan tersebut serta jenis bentuk piramida penduduk negara berkembang dengan proporsi usia muda yang amat lebar?',
    o: [
      'Dependency Ratio = 40% dan Piramida Stasioner (Granat)',
      'Dependency Ratio = 66,7% (setiap 100 penduduk produktif menanggung ± 67 penduduk non-produktif) dan Piramida Ekspansif (Limas/Kerucut)',
      'Dependency Ratio = 50% dan Piramida Konstruktif (Batu nisan)',
      'Dependency Ratio = 150% dan Piramida Ekspansif',
      'Dependency Ratio = 16,7% dan Piramida Stasioner',
    ],
    c: 1,
    e: 'Rumus Dependency Ratio = ((Penduduk 0–14 thn + Penduduk >= 65 thn) / Penduduk produktif 15–64 thn) × 100% = ((30.000 + 10.000) / 60.000) × 100% = (40.000 / 60.000) × 100% = 66,7%. Negara berkembang berangka kelahiran tinggi dan piramida dasar lebar disebut Piramida Ekspansif (Limas/Muda).',
    oe: [
      'Salah: 40% adalah persentase penduduk non-produktif terhadap total 100.000 jiwa, bukan dibagi kelompok produktif 60.000.',
      'Benar: (30.000 + 10.000) / 60.000 × 100% = 66,7% (bonus demografi bila rendah), dan dasar penduduk muda lebar membentuk Piramida Ekspansif.',
      'Salah: Piramida Konstruktif terjadi di negara tua (Jepang/Eropa) dengan angka kelahiran sangat rendah sehingga dasarnya menyempit.',
      'Salah: 150% membalik pembilang dan penyebut rumus (60.000 / 40.000).',
      'Salah: 16,7% hanya menghitung penduduk lansia (10.000 / 60.000) tanpa memasukkan kelompok anak 0–14 tahun.',
    ],
  },
  // 29
  {
    topic: 'Bioetika Klinis — Prima Facie (Autonomy vs Non-Maleficence / Beneficence)',
    v: 'Seorang pasien perempuan usia 28 tahun sadar penuh dan kompeten secara mental datang dengan hamil ektopik terganggu yang mulai mengalami syok hipovolemik dan membutuhkan transfusi darah segera demi menyelamatkan nyawanya. Namun, atas keyakinan agama pribadi yang dianutnya, pasien dan suaminya secara tegas dan tertulis menolak transfusi darah meski dokter sudah menjelaskan risiko kematian. Kaidah bioetika dasar manakah yang berbenturan dalam dilema ini, dan apa yang harus diutamakan bila pasien kompeten menolak?',
    o: [
      'Benturan Justice vs Veracity; dokter menyuntikkan darah paksa diam-diam saat pasien dibius',
      'Benturan Beneficence/Non-Maleficence (menyelamatkan nyawa) vs Autonomy (hak pasien kompeten menentukan pilihan tubuhnya); pada pasien dewasa sadar kompeten, Autonomy wajib dihormati setelah informed refusal lengkap terdokumentasi',
      'Benturan Non-Maleficence vs Confidential; keluarga langsung dilaporkan ke polisi',
      'Justice selalu memaksa seluruh pasien menerima terapi tanpa persetujuan',
      'Dokter berhak membatalkan otonomi pasien dewasa sadar kapan pun demi efisiensi RS',
    ],
    c: 1,
    e: 'Dalam kaidah bioetika Beauchamp & Childress: terdapat dilema antara Beneficence (menyelamatkan nyawa lewat transfusi) dan Autonomy (hak menentukan nasib tubuh sendiri pada pasien dewasa sadar kompeten). Secara etik-hukum kedokteran, pasien dewasa yang kompeten berhak menolak tindakan medis (Informed Refusal) setelah mendapat penjelasan risiko lengkap (termasuk kematian) dan menandatangani surat penolakan, sedangkan dokter tetap berupaya memberi alternatif non-transfusi.',
    oe: [
      'Salah: menyuntikkan darah diam-diam pada pasien kompeten yang menolak merupakan pelanggaran berat Autonomy dan hukum informed consent.',
      'Benar: dilema mempertentangkan Beneficence dengan Autonomy; pada pasien dewasa kompeten, hak Autonomy dihormati lewat Informed Refusal terdokumentasi.',
      'Salah: tidak ada pelanggaran kerahasiaan medis atau kewajiban melapor polisi pada penolakan terapi pribadi pasien.',
      'Salah: prinsip Justice berkaitan dengan keadilan alokasi sumber daya, bukan pemaksaan tindakan medis.',
      'Salah: otonomi pasien kompeten tidak boleh dilanggar sepihak oleh dokter kecuali pasien tidak sadar/tidak kompeten dalam kondisi gawat darurat.',
    ],
  },
  // 30
  {
    topic: 'Bioetika — Doktrin Emergency (Tindakan Tanpa Wali pada Pasien Tidak Sadar)',
    v: 'Korban kecelakaan tunggal dibawa warga ke IGD dalam keadaan tidak sadar (GCS 6), tekanan darah 70/40 mmHg akibat ruptur limpa dan perdarahan intraabdomen masif yang mengancam nyawa dalam hitungan menit. Pasien tidak membawa identitas apa pun sehingga keluarga atau wali sah belum dapat dihubungi. Tindakan hukum dan etik yang paling tepat dilakukan dokter bedah IGD adalah?',
    o: [
      'Menunda laparotomi emergensi selama 24 jam menunggu polisi menemukan ahli waris resmi',
      'Langsung melakukan tindakan operasi penyelamatan nyawa (doktrin emergency / implied consent) tanpa menunggu persetujuan tertulis keluarga, didokumentasikan lengkap di rekam medis dan disaksikan tim medis',
      'Meminta warga pengantar yang tidak dikenal menandatangani persetujuan tindakan operasi',
      'Memulangkan pasien ke dinas sosial sebelum melakukan resusitasi cairan',
      'Menunggu keputusan sidang pengadilan negeri setempat',
    ],
    c: 1,
    e: 'Sesuai Permenkes 290/2008 tentang Persetujuan Tindakan Kedokteran & UU Kesehatan: dalam keadaan GAWAT DARURAT mengancam nyawa di mana pasien tidak kompeten/tidak sadar dan keluarga/wali tidak ada di tempat (doktrin emergency), persetujuan tindakan tidak diperlukan sebelum tindakan penyelamatan nyawa dilaksanakan (penjelasan diberikan sesudah tindakan saat pasien sadar atau keluarga datang). Kaidah prima facie mengutamakan Non-Maleficence/Beneficence penyelamatan nyawa.',
    oe: [
      'Salah: menunda operasi ruptur limpa mengancam nyawa pasien dan melanggar kewajiban penyelamatan darurat.',
      'Benar: pada kondisi gawat darurat tanpa wali yang dapat dihubungi, dokter berwenang melakukan tindakan penyelamatan nyawa (doktrin emergency) tanpa menunda consent.',
      'Salah: warga pengantar yang bukan keluarga/wali sah tidak berhak secara hukum memberikan persetujuan tindakan medis.',
      'Salah: menelantarkan pasien syok hemoragik adalah kelalaian berat dan tindak pidana.',
      'Salah: proses sidang tidak relevan dalam kegawatdaruratan bedah akut yang menyelamatkan nyawa.',
    ],
  },
  // 31
  {
    topic: 'Bioetika — Kaidah Justice vs Beneficence & Non-Maleficence',
    v: 'Pada puncak krisis pandemi atau bencana, hanya tersisa satu mesin ventilator di ICU sementara dua pasien kritis datang bersamaan. Dokter jaga memprioritaskan alokasi ventilator secara objektif berdasarkan peluang keberhasilan penyelamatan klinis dan kebutuhan medis yang setara tanpa membedakan jabatan politik, status kekayaan, maupun hubungan kekerabatan kedua pasien. Kaidah bioetika dasar manakah yang paling menonjol diterapkan?',
    o: [
      'Autonomy',
      'Beneficence semata',
      'Justice (Keadilan distributif / tidak diskriminatif)',
      'Veracity saja',
      'Paternalisme absolut',
    ],
    c: 2,
    e: 'Kaidah Justice menekankan perlakuan adil, setara, tidak diskriminatif berdasar status sosial/ekonomi/hubungan pribadi, serta distribusi adil sumber daya kesehatan yang terbatas (triase objektif berbasis kebutuhan dan manfaat medis).',
    oe: [
      'Salah: Autonomy berfokus pada hak pilihan bebas masing-masing pasien yang kompeten.',
      'Salah: Beneficence berfokus pada berbuat baik kepada individu pasien, sedangkan pembagian adil satu sumber daya terbatas di antara banyak orang adalah Justice.',
      'Benar: alokasi sumber daya ICU terbatas secara objektif tanpa diskriminasi status sosial atau kekerabatan mencerminkan kaidah Justice.',
      'Salah: Veracity adalah kewajiban berkata jujur kepada pasien.',
      'Salah: Paternalisme adalah pola pengambilan keputusan sepihak oleh dokter tanpa melibatkan kehendak pasien.',
    ],
  },
  // 32
  {
    topic: 'Kaidah Bioetika Non-Maleficence (Primum Non Nocere)',
    v: 'Seorang pasien datang meminta dokter memberikan surat keterangan sakit palsu selama 5 hari agar terhindar dari panggilan persidangan, atau meminta diresepkan antibiotik profilaksis kuat serta obat pelangsing amfetamin padahal hasil pemeriksaan normal tanpa indikasi klinis dan berisiko memicu aritmia fatal. Dokter tegas menolak permintaan tersebut demi mencegah bahaya pada pasien. Kaidah bioetika apakah yang menjadi landasan utama penolakan dokter?',
    o: [
      'Autonomy',
      'Non-Maleficence (Primum non nocere — tidak melakukan tindakan yang merugikan/membahayakan pasien)',
      'Justice distributif',
      'Confidentiality',
      'Fidelity finansial',
    ],
    c: 1,
    e: 'Non-Maleficence (do no harm / primum non nocere) mewajibkan dokter untuk tidak melakukan intervensi atau meresepkan obat yang tidak berindikasi dan berpotensi mencederai atau membahayakan pasien meski pasien memintanya.',
    oe: [
      'Salah: Autonomy bukan berarti dokter wajib menuruti permintaan medis yang merusak kesehatan pasien (konsumerisme).',
      'Benar: menolak meresepkan obat berbahaya tanpa indikasi klinis melindungi keselamatan pasien sesuai kaidah Non-Maleficence.',
      'Salah: Justice berhubungan dengan pembagian sumber daya dan keadilan layanan antar-pasien.',
      'Salah: Confidentiality adalah menjaga kerahasiaan data medis pasien.',
      'Salah: Fidelity berarti kesetiaan profesional menepati komitmen perawatan, bukan pemenuhan tuntutan ilegal.',
    ],
  },
  // 33
  {
    topic: 'Rahasia Medis & Pengecualian (Duty to Warn / Pelaporan Wajib)',
    v: 'Seorang pasien laki-laki terdiagnosis sifilis primer dan HIV positif meminta dokter berjanji merahasiakan kondisinya dari sang istri yang sedang hamil muda karena takut diceraikan. Pasien juga menolak memberitahu istrinya dan tetap aktif berhubungan seksual tanpa kondom. Setelah konseling intensif pasien tetap membahayakan nyawa dan kehamilan istrinya. Bagaimanakah batasan etik dan hukum terkait pembukaan rahasia medis menurut UU Kesehatan dan Kode Etik?',
    o: [
      'Rahasia medis bersifat mutlak sehingga dokter dilarang bertindak dan harus membiarkan istri tertular',
      'Rahasia medis boleh dibuka terbatas secara proporsional demi kepentingan keselamatan pihak ketiga yang terancam langsung bahaya serius (duty to warn / pencegahan penularan pasangan), setelah konseling membujuk pasien gagal',
      'Dokter langsung mengunggah foto diagnosis pasien ke media sosial agar semua warga kampung tahu',
      'Dokter berhak memanggil wartawan lokal untuk konferensi pers',
      'Dokter langsung mencabut berkas rekam medis lalu membakarnya',
    ],
    c: 1,
    e: 'Berdasarkan KODEKI, PP 10/1966, dan UU Kesehatan No. 17/2023, rahasia medis wajib dijaga namun DAPAT dibuka pada kondisi terbatas tertentu: (1) Atas persetujuan pasien, (2) Kepentingan kesehatan/keselamatan pasien, (3) Memenuhi perintah aparat penegak hukum/pengadilan, (4) Kepentingan umum / mencegah bahaya penularan serius kepada pihak lain yang berisiko langsung (partner notification / duty to warn bila konseling gagal, dilakukan secara tertutup dan bermartabat kepada pasangan/otoritas terkait).',
    oe: [
      'Salah: rahasia medis tidak bersifat absolut apabila kerahasiaan mengancam langsung nyawa/kesehatan serius orang lain (istri dan janin).',
      'Benar: pembukaan rahasia secara terbatas dan tertutup kepada pihak berisiko (duty to warn) dibenarkan bila upaya persuasi agar pasien jujur gagal dan terdapat ancaman penularan serius.',
      'Salah: menyebarluaskan status HIV/penyakit ke publik atau media sosial melanggar hukum privasi dan pidana.',
      'Salah: konferensi pers tanpa izin menghancurkan kerahasiaan dan hak privasi medis.',
      'Salah: pemusnahan rekam medis merupakan pelanggaran hukum administrasi dan pidana.',
    ],
  },
  // 34
  {
    topic: 'Kepemilikan Rekam Medis & Kewajiban RME (Permenkes 24/2022)',
    v: 'Setelah dirawat akibat demam berdarah, seorang pasien datang ke bagian rekam medis RSUD dan meminta membawa pulang seluruh berkas fisik dokumen rekam medis aslinya dengan alasan "itu adalah data kesehatan tubuh saya sendiri". Apa penjelasan hukum kesehatan yang benar kepada pasien mengenai kepemilikan dokumen fisik dan isi rekam medis?',
    o: [
      'Berkas fisik maupun isi rekam medis seluruhnya milik pasien sehingga wajib diserahkan aslinya pulang',
      'Dokumen/berkas fisik maupun sistem elektronik rekam medis adalah milik fasilitas pelayanan kesehatan, sedangkan ISI rekam medis adalah milik pasien sehingga pasien berhak mendapatkan ringkasan/salinan rekam medis secara tertulis atau elektronik',
      'Isi dan berkas rekam medis keduanya milik mutlak dokter sehingga pasien dilarang tahu hasil labnya sendiri',
      'Pasien hanya boleh membaca isi rekam medis jika sudah meninggal melalui pengacara',
      'Rekam medis dimusnahkan 1 hari setelah pasien pulang rawat inap',
    ],
    c: 1,
    e: 'Sesuai UU Praktik Kedokteran, UU Kesehatan 17/2023, dan Permenkes 24/2022 tentang Rekam Medis Elektronik (RME): BERKAS/DOKUMEN rekam medis adalah milik sarana fasilitas pelayanan kesehatan (wajib disimpan min 5 tahun atau 25 tahun utk RME sesuai aturan retensi), sedangkan ISI informasi rekam medis adalah milik PASIEN, sehingga pasien berhak meminta salinan/ringkasan riwayat klinisnya.',
    oe: [
      'Salah: dokumen asli tetap menjadi arsip hukum milik faskes dan tidak boleh dibawa pulang pasien.',
      'Benar: berkas/dokumen fisik maupun RME dimiliki oleh faskes sebagai bukti hukum, sedangkan isi informasi medisnya milik pasien yang berhak menerima salinan/ringkasan.',
      'Salah: pasien berhak penuh mengetahui dan memperoleh ringkasan isi data kesehatannya sendiri.',
      'Salah: pasien yang bersangkutan berhak meminta ringkasan medis kapan pun selama masih hidup.',
      'Salah: masa retensi rekam medis RS adalah bertahun-tahun (minimal 5 tahun fisik / 25 tahun RME), bukan 1 hari.',
    ],
  },
  // 35
  {
    topic: 'Malpraktik Medik (4D Elements) vs Risiko Medis yang Tak Terhindarkan',
    v: 'Seorang pasien menjalani operasi apendektomi dengan prosedur standar, antibiotik profilaksis tepat, dan teknik steril sesuai PPK setelah sebelumnya dijelaskan risiko infeksi luka operasi pada lembar informed consent. Meski prosedur sempurna, 4 hari pascaoperasi luka mengalami infeksi ringan akibat bakteri resisten rumah sakit yang segera sembuh setelah perawatan luka. Apakah kejadian ini memenuhi unsur kelalaian/malpraktik medik (4D)?',
    o: [
      'Ya, setiap hasil tidak sempurna pascaoperasi otomatis merupakan malpraktik pidana',
      'Tidak, karena tidak terpenuhinya unsur Dereliction of Duty (penyimpangan/pelanggaran standar prosedur operasional); infeksi tersebut termasuk risiko medis yang sudah diinformasikan (acceptable risk)',
      'Ya, karena adanya unsur Duty dan Damage sudah cukup menghukum dokter penjara',
      'Ya, karena Direct Causation tidak perlu dibuktikan dalam hukum kesehatan',
      'Tidak, karena dokter kebal terhadap seluruh aturan hukum meskipun melakukan salah sisi operasi',
    ],
    c: 1,
    e: 'Tuntutan kelalaian/malpraktik perdata maupun pidana mensyaratkan terpenuhinya keempat unsur 4D secara kumulatif: (1) Duty (kewajiban merawat pasien), (2) Dereliction of duty (pelanggaran/penyimpangan nyata dari standar profesi & SOP), (3) Direct causation (hubungan sebab-akibat langsung antara kelalaian dengan cedera), dan (4) Damage (kerugian/cedera nyata). Bila SOP sudah diikuti sempurna dan komplikasi masih muncul meski telah di-consent, hal itu termasuk Risiko Medis (untoward event), bukan malpraktik.',
    oe: [
      'Salah: hasil buruk yang timbul padahal seluruh SOP telah dipatuhi dan telah di-consent sebelumnya adalah risiko medis, bukan malpraktik.',
      'Benar: tanpa adanya pelanggaran standar prosedur (Dereliction of duty), kejadian infeksi meski merugikan tidak memenuhi syarat malpraktik (4D).',
      'Salah: keempat unsur 4D (Duty, Dereliction, Direct causation, Damage) wajib terpenuhi seluruhnya secara kumulatif.',
      'Salah: pembuktian hubungan sebab-akibat langsung (Direct causation) mutlak diperlukan.',
      'Salah: salah sisi operasi (wrong-site surgery) merupakan pelanggaran SOP berat (Dereliction) sehingga dokter tetap dapat dimintai pertanggungjawaban.',
    ],
  },
  // 36
  {
    topic: 'Peradilan Etik (MKEK), Disiplin (MKDKI / MDP UU 17/2023) & Hukum',
    v: 'Seorang dokter umum klinik melakukan tindakan bedah plastik pembesaran payudara tanpa sertifikat kompetensi bedah plastik dan tanpa fasilitas anestesi memadai hingga menimbulkan nekrosis jaringan berat pada pasien. Lembaga manakah yang berwenang memeriksa dan menjatuhkan sanksi pelanggaran DISIPLIN profesi (termasuk pencabutan sementara atau pencabutan rekomendasi STR/SIP) berdasarkan peraturan profesi kedokteran, terpisah dari sanksi etik organisasi dan pidana pengadilan?',
    o: [
      'Majelis Kehormatan Etik Kedokteran (MKEK) IDI yang menjatuhkan sanksi penjara',
      'Majelis Disiplin Profesi (MDP / dahulu MKDKI) untuk pelanggaran disiplin profesi; sedangkan MKEK menangani pelanggaran Kode Etik Kedokteran, dan Pengadilan Negeri memutus perkara hukum pidana/perdata',
      'Dinas Perhubungan dan Kepolisian Lalu Lintas',
      'Tim Pengelola Dana Kapitasi Puskesmas',
      'Komisi Pemilihan Umum Daerah',
    ],
    c: 1,
    e: 'Pembagian yurisdiksi pengawasan dokter di Indonesia: (1) Etik -> MKEK IDI (pelanggaran KODEKI, misal memuji diri berlebihan, mengambil pasien sejawat, ketidaksejawatan); (2) Disiplin Profesi -> Majelis Disiplin Profesi/MDP (UU No. 17/2023 menggantikan MKDKI; pelanggaran standar profesi/kompetensi/SOP klinis); (3) Hukum Pidana/Perdata -> Kepolisian, Kejaksaan, & Pengadilan Umum.',
    oe: [
      'Salah: MKEK hanya berwenang memeriksa dan menjatuhkan sanksi etik profesi, dan tidak memiliki kewenangan menjatuhkan hukuman penjara.',
      'Benar: Majelis Disiplin Profesi (dahulu MKDKI) memeriksa pelanggaran disiplin standar kompetensi/SOP, MKEK memeriksa etik, dan Pengadilan memeriksa ranah pidana/perdata.',
      'Salah: instansi perhubungan tidak berwenang mengadili disiplin kedokteran.',
      'Salah: pengelola kapitasi mengurus pembiayaan JKN di puskesmas, bukan sanksi disiplin praktik.',
      'Salah: KPUD tidak berkaitan dengan regulasi profesi kesehatan.',
    ],
  },
  // 37
  {
    topic: 'Medikolegal — Ketentuan Pembuatan Visum et Repertum (VeR)',
    v: 'Seorang perempuan datang seorang diri ke IGD RSUD dengan luka memar di pipi dan lengan mengaku baru dipukul suaminya 2 jam lalu, namun ia belum melapor ke kantor polisi dan langsung meminta dokter IGD menerbitkan Visum et Repertum (VeR) hari itu juga agar bisa ia simpan sendiri di rumah sebagai ancaman kepada suaminya. Tindakan dokter IGD yang paling tepat secara medikolegal adalah?',
    o: [
      'Langsung mengetik dan menyerahkan Visum et Repertum asli kepada istri tersebut tanpa surat polisi',
      'Mengobati lukanya dan mencatat semua temuan luka secara akurat dan lengkap di Rekam Medis, lalu menjelaskan bahwa VeR resmi baru dapat dibuat dan diserahkan langsung kepada penyidik setelah ada Surat Permintaan Visum (SPV) tertulis dari kepolisian',
      'Menolak memeriksa dan mengobati lukanya sebelum suami datang memohon maaf',
      'Menyerahkan berkas rekam medis asli agar difotokopi seluruh tetangga',
      'Meminta uang jasa pembuatan VeR sebesar Rp2.000.000 tunai kepada korban',
    ],
    c: 1,
    e: 'Visum et Repertum adalah alat bukti sah surat (Pasal 184 KUHAP) yang HANYA boleh diterbitkan berdasarkan Surat Permintaan Visum (SPV) resmi tertulis dari penyidik Polri (atau polisi militer), dan hasilnya diserahkan langsung ke penyidik (bukan ke pasien pribadi). Namun dokter WAJIB merawat pasien dan mencatat detail luka di rekam medis saat pasien datang sehingga bila 1–2 hari kemudian SPV polisi datang, VeR dapat dibuat mengacu rekam medis tersebut.',
    oe: [
      'Salah: VeR tidak boleh diterbitkan atau diserahkan langsung ke korban tanpa adanya Surat Permintaan Visum (SPV) tertulis dari penyidik.',
      'Benar: luka pasien dirawat dan didokumentasikan rinci di rekam medis saat itu juga, sambil mengedukasi pasien melapor ke polisi guna penerbitan SPV resmi.',
      'Salah: dokter wajib menolong kondisi klinis korban terlebih dahulu tanpa menunggu proses lapor polisi.',
      'Salah: mempublikasikan data rekam medis ke pihak luar melanggar rahasia kedokteran.',
      'Salah: tidak dibenarkan memungut pungutan liar pribadi atas penerbitan dokumen medikolegal.',
    ],
  },
  // 38
  {
    topic: 'Regulasi Praktik Kedokteran UU Kesehatan No. 17/2023 — STR & SIP',
    v: 'Berdasarkan ketentuan pembaruan UU Kesehatan Nomor 17 Tahun 2023 mengenai perizinan tenaga medis, bagaimanakah aturan masa berlaku Surat Tanda Registrasi (STR) serta batas maksimal jumlah tempat praktik Surat Izin Praktik (SIP) seorang dokter di Indonesia?',
    o: [
      'STR berlaku hanya 5 tahun dan SIP maksimal 1 tempat praktik',
      'STR berlaku seumur hidup (selama dokter masih memenuhi syarat regulasi dan tidak dicabut akibat sanksi berat), sedangkan SIP berlaku selama 5 tahun dan maksimal dapat dimiliki untuk paling banyak 3 tempat praktik',
      'STR dan SIP keduanya sudah dihapuskan sehingga dokter boleh praktik tanpa izin',
      'STR diperpanjang tiap 1 tahun dan SIP maksimal 10 tempat praktik',
      'SIP berlaku seumur hidup tanpa perlu pemenuhan SKP pendidikan berkelanjutan',
    ],
    c: 1,
    e: 'Sesuai UU No. 17 Tahun 2023 tentang Kesehatan: STR bagi tenaga medis/tenaga kesehatan kini berlaku SEUMUR HIDUP (diterbitkan oleh Konsil atas nama Menteri), sedangkan Surat Izin Praktik (SIP) tetap wajib diperpanjang setiap 5 tahun (dengan pemenuhan kecukupan Satuan Kredit Profesi/SKP) untuk maksimal paling banyak 3 tempat praktik.',
    oe: [
      'Salah: syarat pembaruan STR setiap 5 tahun telah diubah menjadi seumur hidup dalam UU 17/2023, dan batas SIP tetap 3 tempat.',
      'Benar: menurut UU 17/2023, STR berlaku seumur hidup sedangkan SIP berlaku 5 tahun (syarat SKP) dengan batas maksimal 3 tempat praktik.',
      'Salah: STR dan SIP tetap wajib dimiliki sebelum dokter memberikan pelayanan medis kepada pasien.',
      'Salah: masa berlaku SIP adalah 5 tahun dan dibatasi maksimal 3 tempat praktik.',
      'Salah: yang berlaku seumur hidup adalah STR, bukan SIP (SIP tetap diperbarui tiap 5 tahun dengan kecukupan SKP).',
    ],
  },
  // 39
  {
    topic: 'Bioetika — Veracity (Kejujuran Klinis) & Open Disclosure Pasca Kesalahan',
    v: 'Seorang perawat tanpa sengaja menyuntikkan antibiotik dosis ganda pada pasien rawat inap, menyebabkan pasien mengalami reaksi alergi ruam urtikaria dan harus dirawat tambah 2 hari namun berhasil pulih total tanpa sekuele. Beberapa dokter junior mengusulkan agar kejadian itu disembunyikan dari keluarga supaya RS tidak dituntut. Sikap dokter penanggung jawab pasien (DPJP) yang menjunjung tinggi prinsip Veracity dan budaya keselamatan Open Disclosure adalah?',
    o: [
      'Menyembunyikan fakta salah dosis dan mengatakan kepada keluarga bahwa ruam muncul murni karena penyakit bawaan pasien',
      'Menyampaikan kejadian kesalahan pemberian obat secara jujur, empatik, penuh penyesalan kepada pasien/keluarga (Open Disclosure), menjelaskan langkah penanganan pemulihan yang telah dilakukan serta upaya sistemik mencegah kejadian terulang, dan melaporkan insiden KTD ke komite mutu RS',
      'Memecat perawat di depan keluarga pasien tanpa memperbaiki sistem SOP',
      'Menghapus seluruh catatan perawat di rekam medis elektronik sebelum keluarga melihat',
      'Memaksa pasien menandatangani surat damai sebelum gejala ruam ditangani',
    ],
    c: 1,
    e: 'Open Disclosure dan kaidah Veracity (kejujuran) mewajibkan penyampaian fakta insiden medis yang menimbulkan cedera secara jujur, empatik, terbuka, tidak defensif, sambil menjelaskan upaya medis pemulihan dan evaluasi sistem pencegahan ulang (tanpa memalsukan rekam medis).',
    oe: [
      'Salah: menyembunyikan fakta klinis dan berbohong melanggar kaidah Veracity serta merusak kepercayaan pasien apabila terbongkar.',
      'Benar: komunikasi terbuka jujur dan empatik disertai penjelasan tindakan korektif sistemik dan pelaporan KTD mencerminkan Open Disclosure serta Veracity.',
      'Salah: menyalahkan dan memecat staf di depan publik bertentangan dengan just culture keselamatan pasien.',
      'Salah: mengubah atau menghapus rekam medis adalah tindak pidana pemalsuan dokumen.',
      'Salah: penolakan penanganan sebelum surat damai melanggar etik medis.',
    ],
  },
  // 40
  {
    topic: 'Bioetika Akhir Hayat — Do Not Resuscitate (DNR) & Palliative Care',
    v: 'Pasien pria usia 74 tahun pengidap kanker pankreas stadium IV metastasis multipel dengan prognosis harapan hidup sangat terbatas masih sadar penuh dan mampu mengambil keputusan. Didampingi istri dan anak-anaknya, pasien menyampaikan keinginan tertulis agar apabila jantung dan napasnya berhenti nanti, ia tidak ingin dilakukan resusitasi jantung paru (RJP) maupun pemasangan ventilator invasif, melainkan tetap diberikan pereda nyeri morfin serta pendampingan spiritual yang nyaman. Keputusan medis apakah ini dan kaidah etik apakah yang mendasarinya?',
    o: [
      'Euthanasia aktif; ilegal dan dilarang di Indonesia',
      'Perintah Do Not Resuscitate (DNR) / pembatasan intervensi hidup agresif yang sah berlandaskan Autonomy pasien, sambil tetap memberikan perawatan paliatif penuh (pain relief, kenyamanan, dan martabat)',
      'Penghentian seluruh perawatan medis termasuk pereda nyeri dan minum air',
      'Penelantaran pasien di ruang isolasi',
      'Malpraktik kelalaian dokter jaga IGD',
    ],
    c: 1,
    e: 'Do Not Resuscitate (DNR) berbeda tegas dengan euthanasia aktif. Pada pasien terminal yang kompeten (atau berdasar kesepakatan keluarga bila tak kompeten pada kondisi terminal tanpa harapan pulih/futile care), pasien berhak menolak intervensi RJP/intubasi yang memperpanjang penderitaan (Autonomy & Non-Maleficence), sementara layanan paliatif (analgetik, perawatan dasar, nutrisi sesuai kenyamanan, dukungan spiritual) TETAP diberikan penuh.',
    oe: [
      'Salah: Euthanasia aktif adalah pemberian zat yang sengaja mengakhiri nyawa; menolak RJP saat henti jantung alami pada fase terminal adalah DNR yang sah.',
      'Benar: DNR berdasar kehendak pasien kompeten (Autonomy) yang menghentikan RJP invasif sambil tetap menjamin perawatan paliatif paripurna.',
      'Salah: DNR hanya menolak tindakan resusitasi/intubasi, bukan menghentikan terapi pereda nyeri atau perawatan dasar paliatif.',
      'Salah: pasien DNR tetap dirawat bermartabat oleh tim paliatif bersama keluarganya.',
      'Salah: menghormati DNR yang terdokumentasi sah bukanlah kelalaian medis.',
    ],
  },
  // 41
  {
    topic: 'K3 Kimia — Lembar Data Keselamatan Bahan (SDS / MSDS)',
    v: 'Di laboratorium patologi klinik RS terjadi tumpahan cairan formalin dan xilena dalam jumlah cukup banyak di lantai ruang pemrosesan jaringan. Sebelum melakukan penanganan darurat, pemilihan alat pelindung pernapasan khusus, dan penetapan prosedur netralisasi tumpahan yang aman bagi petugas, dokumen standar K3 bahan kimia apakah yang wajib dirujuk segera di ruang laboratorium tersebut?',
    o: [
      'Daftar Tarif INA-CBG Rumah Sakit',
      'Safety Data Sheet (SDS / dahulu MSDS) masing-masing bahan kimia',
      'Kartu Menuju Sehat (KMS) Balita',
      'Formularium Nasional BPJS Kesehatan',
      'Buku Register KIA Puskesmas',
    ],
    c: 1,
    e: 'Setiap bahan kimia berbahaya (B3) di tempat kerja/laboratorium wajib dilengkapi Safety Data Sheet (SDS/MSDS — 16 bagian standar GHS) yang memuat sifat toksisitas, batas pajanan, APD wajib, prosedur penanganan tumpahan (spill kit), pertolongan pertama, hingga cara pembuangan limbahnya.',
    oe: [
      'Salah: tarif INA-CBG adalah standar klaim biaya pelayanan JKN di rumah sakit.',
      'Benar: Safety Data Sheet (SDS/MSDS) berisi informasi lengkap bahaya kimia, APD spesifik, pertolongan pertama, dan penanganan tumpahan B3.',
      'Salah: KMS adalah kartu pemantauan pertumbuhan berat badan balita.',
      'Salah: Formularium Nasional memuat daftar obat esensial JKN.',
      'Salah: Register KIA mencatat pelayanan ibu dan anak di puskesmas.',
    ],
  },
  // 42
  {
    topic: 'Gizi Komunitas — 1000 Hari Pertama Kehidupan (1000 HPK) & MP-ASI',
    v: 'Dokter puskesmas menyusun intervensi prioritas percepatan penurunan stunting desa berbasis jendela kritis 1000 Hari Pertama Kehidupan (HPK). Rentang waktu manakah yang dimaksud dengan 1000 HPK serta kapan waktu paling tepat memulai Makanan Pendamping ASI (MP-ASI) secara adekuat dan aman?',
    o: [
      'Sejak bayi lahir hingga usia 3 tahun; MP-ASI dimulai usia 2 bulan',
      'Sejak masa konsepsi di dalam kandungan (270 hari kehamilan) hingga anak genap berusia 2 tahun (730 hari pasca lahir); ASI eksklusif 0–6 bulan dan MP-ASI dimulai tepat pada usia 6 bulan',
      'Sejak anak masuk SD hingga lulus SMA; MP-ASI dimulai usia 12 bulan',
      'Sejak anak usia 1 tahun hingga 5 tahun; MP-ASI dimulai usia 4 bulan pada semua bayi',
      'Hanya selama 9 bulan kehamilan ibu saja',
    ],
    c: 1,
    e: '1000 Hari Pertama Kehidupan (Golden Period) dihitung sejak hari pertama terbentuknya janin saat konsepsi (9 bulan kehamilan = ~270 hari) ditambah 2 tahun pertama kehidupan anak (24 bulan = 730 hari). Intervensi kuncinya meliputi gizi & TTD ibu hamil, IMD, ASI Eksklusif penuh 0–6 bulan, dan MP-ASI bergizi seimbang padat protein hewani mulai tepat usia 6 bulan (bersama ASI hingga >= 2 tahun).',
    oe: [
      'Salah: 1000 HPK dimulai sejak masa kehamilan (konsepsi), dan MP-ASI dini usia 2 bulan memicu risiko diare serta malnutrisi.',
      'Benar: 1000 HPK meliputi 270 hari dalam kandungan + 730 hari (usia 0–24 bulan), dengan MP-ASI dimulai tepat pada usia 6 bulan.',
      'Salah: usia sekolah sudah melewati periode emas pertumbuhan otak dan linear 1000 HPK.',
      'Salah: ASI eksklusif penuh berlangsung 6 bulan (MP-ASI dimulai usia 6 bulan, bukan 4 bulan secara rutin).',
      'Salah: dua tahun pertama pasca kelahiran (730 hari) adalah bagian tidak terpisahkan dari 1000 HPK.',
    ],
  },
  // 43
  {
    topic: 'Gizi Masyarakat — Gangguan Akibat Kekurangan Iodium (GAKI / TGR)',
    v: 'Survei anak sekolah usia 8–10 tahun di sebuah kecamatan dataran tinggi menunjukkan Total Goiter Rate (TGR) sebesar 28% disertai beberapa kasus anak mengalami hambatan kognitif dan pertumbuhan pendek, serta hasil uji yodium garam dapur rumah tangga menunjukkan hanya 35% warga memakai garam beryodium >= 30 ppm KIO3. Berdasarkan klasifikasi WHO endemisitas GAKI, kategori wilayah tersebut dan intervensi jangka panjang utamanya adalah?',
    o: [
      'Non-endemis; cukup diberikan tablet tambah darah mingguan',
      'Endemis Sedang (TGR 20–29,9%); intervensi utama universal salt iodization (garam beryodium >= 30 ppm KIO3), pengawasan pasar garam, serta suplementasi kapsul minyak beryodium pada kelompok sasaran bila endemis berat/terisolasi',
      'Endemis Ringan; cukup diberikan kapsul vitamin A merah',
      'KLB campak; dilakukan fogging fokus',
      'Hanya masalah genetik yang tidak bisa dicegah dengan iodium',
    ],
    c: 1,
    e: 'Klasifikasi endemisitas GAKI berdasar Total Goiter Rate (TGR) anak sekolah 6–12 tahun (WHO): < 5% (Non-endemis), 5,0–19,9% (Endemis Ringan), 20,0–29,9% (Endemis Sedang), >= 30% (Endemis Berat). Intervensi gizi masyarakat jangka panjang yang paling cost-effective adalah fortifikasi garam beriodium universal (>= 30 ppm KIO3 di tingkat konsumsi).',
    oe: [
      'Salah: angka TGR 28% jauh melampaui batas non-endemis (< 5%), dan tablet besi tidak mengoreksi defisiensi iodium.',
      'Benar: TGR 28% masuk kategori Endemis Sedang (20–29,9%) dengan intervensi utama fortifikasi garam beryodium universal >= 30 ppm KIO3.',
      'Salah: Endemis Ringan berada pada rentang TGR 5–19,9% dan vitamin A bukan terapi defisiensi iodium.',
      'Salah: GAKI adalah masalah defisiensi mikronutrien kronis, bukan penyakit vektor atau PD3I campak.',
      'Salah: GAKI di wilayah pegunungan murni akibat tanah miskin iodium dan dapat dicegah efektif dengan garam beriodium.',
    ],
  },
  // 44
  {
    topic: 'Kesling RS — Sterilisasi vs Disinfeksi vs Antisepsis',
    v: 'Pasca wabah Clostridioides difficile (bakteri pembentuk endospora yang kebal terhadap handrub alkohol) di ruang rawat penyakit dalam, tim Pencegahan dan Pengendalian Infeksi (PPI) mengedukasi seluruh perawat untuk membasmi spora pada tangan petugas maupun alat medis kritikal setelah merawat pasien diare tersebut. Prosedur apakah yang paling efektif membunuh spora bakteri pada tangan petugas dan alat medis bedah?',
    o: [
      'Mengusap tangan dengan handrub berbasis alkohol 70% saja tanpa air mengalir dan merendam alat bedah di air hangat biasa',
      'Mencuci tangan mekanis dengan air mengalir dan sabun untuk membilas spora secara fisik dari tangan, serta mensterilkan alat bedah kritikal dengan autoklaf uap bertekanan tinggi',
      'Menyemprotkan parfum ruangan agar bau diare hilang',
      'Cukup memakai sarung tangan tanpa perlu mencuci tangan setelah melepasnya',
      'Menjemur alat bedah di bawah sinar matahari halaman RS selama 30 menit',
    ],
    c: 1,
    e: 'Alkohol 70% TIDAK mampu membunuh endospora bakteri seperti C. difficile atau Bacillus. Pada kontak spora di tangan petugas, cuci tangan memakai air mengalir dan sabun wajib dilakukan untuk meluruhkan spora secara mekanis; sedangkan pada instrumen kritikal diperlukan STERILISASI (autoklaf uap panas bertekanan tinggi 121°C/134°C) yang membasmi seluruh mikroorganisme termasuk spora.',
    oe: [
      'Salah: handrub alkohol tidak efektif membunuh endospora C. difficile, dan air hangat biasa gagal mensterilkan alat bedah.',
      'Benar: bilasan mekanis air mengalir dan sabun menyingkirkan spora dari tangan, sedangkan sterilisasi autoklaf membasmi total endospora pada alat kritikal.',
      'Salah: pengharum ruangan tidak memiliki efek antimikroba sama sekali.',
      'Salah: mikroorganisme dan spora dapat mencemari tangan melalui mikropori atau saat melepas sarung tangan sehingga cuci tangan tetap wajib.',
      'Salah: penjemuran terbuka di luar ruangan tidak mencapai suhu sterilisasi dan justru mengontaminasi ulang alat bedah.',
    ],
  },
  // 45
  {
    topic: 'K3 — Toksikologi Benzena, Karbon Monoksida & Heat Stroke',
    v: 'Seorang perajin lem sepatu tertutup di ruangan tanpa ventilasi selama 7 tahun datang dengan pucat berat, gusi mudah berdarah, infeksi berulang, dan hasil lab menunjukkan pansitopenia (Hb 6,5 g/dL, leukosit 1.800/uL, trombosit 35.000/uL) yang mengarah pada anemia aplastik / risiko leukemia mieloid akut. Zat pelarut kimia kerja manakah yang menjadi penyebab utama kelainan hematologis tersebut?',
    o: [
      'Debu silika kuarsa',
      'Benzena (pelarut aromatik pada lem/cat/industri karet)',
      'Gas oksigen murni bertekanan',
      'Serat kapas tekstil',
      'Kadmium pada baterai nikel',
    ],
    c: 1,
    e: 'Benzena adalah pelarut organik aromatik (ditemukan pada lem sepatu, cat, industri percetakan, petrokimia) yang bersifat mielotoksik dan karsinogenik terhadap sumsum tulang sehingga memicu anemia aplastik (pansitopenia) hingga Acute Myeloid Leukemia (AML).',
    oe: [
      'Salah: debu silika menyebabkan fibrosis paru progresif (silikosis), bukan penekanan sumsum tulang.',
      'Benar: pajanan kronis uap Benzena di industri lem/sepatu merusak sel punca sumsum tulang hingga memicu pansitopenia/anemia aplastik dan leukemia.',
      'Salah: oksigen bukan zat pelarut mielotoksik.',
      'Salah: serat kapas memicu bisinosis saluran napas, bukan pansitopenia.',
      'Salah: kadmium merusak tubulus ginjal dan tulang (Itai-Itai), bukan toksin spesifik sumsum tulang.',
    ],
  },
  // 46
  {
    topic: 'K3 — Penyakit Dekompresi (Caisson Disease) & Barotrauma Penyelam',
    v: 'Seorang penyelam tradisional pencari teripang naik ke permukaan laut terlalu cepat (rapid ascent) dari kedalaman 35 meter tanpa melakukan henti dekompresi bertahap. Satu jam kemudian ia mengeluh nyeri hebat di kedua bahu dan lutut (the bends), kesemutan kedua tungkai hingga paraparesis akut, dan sesak napas. Mekanisme patofisiologi serta tata laksana definitif segera kondisi okupasi penyelaman ini adalah?',
    o: [
      'Pecahnya gelembung oksigen murni; cukup diberi pijatan tradisional dan kompres es',
      'Pembentukan gelembung gas Nitrogen (N2) di darah dan jaringan akibat penurunan tekanan mendadak (Penyakit Dekompresi / Caisson Disease); tata laksana oksigen aliran tinggi 100% dan segera terapi rekompresi dalam ruang hiperbarik (Hyperbaric Oxygen Therapy)',
      'Keracunan merkuri ikan laut; diberi antidotum atropin',
      'Hipoglikemia akut; diberi insulin cepat intravena',
      'Bisinosis laut; diberi salbutamol inhalasi saja lalu dipulangkan',
    ],
    c: 1,
    e: 'Pada penyelaman dalam, gas Nitrogen (N2) terlarut banyak dalam darah/jaringan sesuai hukum Henry. Bila naik terlalu cepat tanpa dekompresi bertahap, N2 berubah cepat menjadi gelembung mikro yang menyumbat pembuluh darah sendi (tipe I: the bends) maupun medula spinalis/paru/otak (tipe II). Tata laksana awal O2 100% masker non-rebreathing, rehidrasi, posisi supine, lalu segera rujuk ke fasilitas Hyperbaric Oxygen Therapy (HBOT) rekompresi.',
    oe: [
      'Salah: gas pembentuk emboli dekompresi adalah Nitrogen terlarut, dan pijatan lokal tidak menghilangkan gelembung intravaskular.',
      'Benar: naiknya tekanan mendadak melepaskan gelembung gas Nitrogen memicu Penyakit Dekompresi yang diterapi definitif dengan rekompresi oksigen hiperbarik (HBOT).',
      'Salah: atropin untuk keracunan organofosfat, bukan penyakit dekompresi penyelam.',
      'Salah: tidak ada hubungannya dengan hipoglikemia dan pemberian insulin justru fatal.',
      'Salah: salbutamol tidak melarutkan emboli gelembung nitrogen pada pembuluh darah medula spinalis.',
    ],
  },
  // 47
  {
    topic: 'Medikolegal — Informed Consent Anak / Dewasa Tidak Kompeten & Saksi',
    v: 'Seorang anak usia 12 tahun mengalami apendisitis akut dan membutuhkan operasi apendektomi segera di RSUD. Anak datang bersama kakak kandungnya yang berusia 17 tahun dan ayah kandung pasien yang berusia 45 tahun (sehat akal), sementara ibunya sedang berada di luar negeri. Siapakah pihak yang paling berhak menandatangani persetujuan tindakan kedokteran (Informed Consent) operasi anak tersebut secara hukum di Indonesia?',
    o: [
      'Pasien anak sendiri yang berusia 12 tahun',
      'Kakak kandung berusia 17 tahun saja',
      'Ayah kandung pasien (usia dewasa >= 21 tahun / sudah menikah sebagai orang tua kandung / wali sah)',
      'Sopir ambulans yang mengantar ke RSUD',
      'Kepala ruangan perawat bedah',
    ],
    c: 2,
    e: 'Sesuai Permenkes 290/2008 tentang Persetujuan Tindakan Kedokteran: persetujuan diberikan oleh pasien dewasa kompeten (>= 21 tahun atau telah menikah). Apabila pasien masih anak-anak (< 21 tahun & belum menikah) atau tidak kompeten, persetujuan wajib diberikan oleh keluarga terdekat/wali sah secara berurutan (suami/istri, ayah/ibu kandung, anak-anak kandung dewasa, saudara kandung dewasa, atau pengampu). Kakak berusia 17 tahun masih di bawah umur dewasa hukum, sehingga Ayah kandung (45 tahun) paling berhak.',
    oe: [
      'Salah: anak usia 12 tahun belum cakap hukum (belum dewasa < 21 tahun/belum menikah) untuk menandatangani persetujuan bedah sendiri.',
      'Salah: kakak berusia 17 tahun belum mencapai usia dewasa hukum (21 tahun/menikah) dan ayah kandung hadir di tempat.',
      'Benar: ayah kandung sebagai orang tua dewasa yang sah adalah pihak berwenang memberikan informed consent untuk anak usia 12 tahun.',
      'Salah: pengantar non-keluarga tidak memiliki kewenangan hukum menyetujui pembedahan.',
      'Salah: tenaga perawat RS tidak dapat menggantikan wali sah dalam menyetujui operasi berisiko.',
    ],
  },
  // 48
  {
    topic: 'Kesehatan Lingkungan — Standar Higiene Penjamah Makanan & Jasaboga',
    v: 'Puskesmas memeriksa laik higiene sanitasi sebuah katering penyedia makan siang karyawan pabrik pasca kejadian demam tifoid berulang. Manakah temuan pemeriksaan pada penjamah makanan atau dapur yang PALING BERISIKO menjadi sumber penularan dan wajib dihentikan sementara dari pengolahan makanan sampai sembuh/negatif?',
    o: [
      'Penjamah memakai celemek kain bersih dan penutup rambut (hairnet)',
      'Penjamah menderita diare akut atau karier kronis Salmonella typhi serta luka bernanah terbuka di jari tangan yang mengaduk makanan tanpa sarung tangan',
      'Penjamah memotong kuku secara pendek dan mencuci tangan pakai sabun',
      'Dapur memisahkan talenan bahan mentah dan makanan matang siap saji',
      'Makanan matang disimpan panas > 60°C atau dingin < 4°C di luar zona bahaya suhu',
    ],
    c: 1,
    e: 'Dalam higiene sanitasi pangan (Permenkes Jasa Boga): penjamah makanan tidak boleh mengidap penyakit menular (diare, hepatitis A, tifoid/karier, TB aktif, atau luka kulit bernanah terbuka) serta wajib memakai sarung tangan/penjepit saat menyentuh makanan siap saji dan menjalani pemeriksaan usap dubur berkala. Zona suhu bahaya bakteri makanan adalah 5–60°C.',
    oe: [
      'Salah: pemakaian celemek bersih dan hairnet adalah standar praktik higiene yang benar.',
      'Benar: penjamah yang sakit diare/karier tifoid atau memiliki luka infeksi terbuka di tangan adalah vektor langsung KLB keracunan pangan dan tifoid.',
      'Salah: kuku pendek dan CTPS merupakan syarat wajib penjamah makanan sehat.',
      'Salah: pemisahan talenan bahan mentah dan matang mencegah kontaminasi silang dengan tepat.',
      'Salah: menjaga makanan di luar zona bahaya (5–60°C) justru menghentikan perkembangbiakan bakteri.',
    ],
  },
  // 49
  {
    topic: 'K3 — Heat Stroke vs Heat Exhaustion di Tempat Kerja Panas',
    v: 'Seorang pekerja tungku peleburan baja dengan suhu lingkungan kerja panas terik tiba-tiba ambruk linglung mengalami disorientasi bicara meracau (penurunan kesadaran), kulit teraba sangat panas namun kering tidak lagi berkeringat, nadi 138 kali/menit, serta suhu inti rektal mencapai 41,2°C. Kondisi darurat K3 apakah ini dan tindakan pertolongan pertama tercepatnya?',
    o: [
      'Heat cramps; cukup beri minum air putih lalu lanjutkan bekerja di depan tungku',
      'Heat stroke (kegawatdaruratan kegagalan termoregulasi sentral); segera evakuasi ke tempat teduh/sejuk, lepaskan pakaian luar, lakukan pendinginan agresif cepat (kompres es/air dingin di leher-ketiak-selangkangan, semprot air + kipas angin / rendam air dingin) sambil stabilisasi ABC dan rujuk IGD',
      'Heat exhaustion ringan; hanya beri tablet parasetamol oral lalu biarkan tidur di dekat tungku',
      'Hipotermia kerja; berikan selimut tebal berlapis dan minuman jahe panas',
      'Bisinosis akut; berikan steroid topikal kulit',
    ],
    c: 1,
    e: 'Heat stroke ditandai suhu inti tubuh > 40°C disertai DISFUNGSI SISTEM SARAF PUSAT (delirium, kejang, koma) akibat kegagalan termoregulasi (keringat bisa berhenti/kering pada classic heat stroke atau tetap lembap pada exertional heat stroke). Berbeda dengan Heat exhaustion (masih sadar penuh, berkeringat hebat, suhu < 40°C). Tata laksana terpenting Heat stroke adalah RAPID COOLING secepat mungkin (penurunan suhu segera mencegah kerusakan otak-multiorgan); antipiretik parasetamol tidak efektif dan kontraindikasi.',
    oe: [
      'Salah: Heat cramps hanya berupa kejang otot tanpa penurunan kesadaran dan suhu inti > 40°C.',
      'Benar: suhu > 40°C disertai gangguan kesadaran adalah Heat stroke yang mengancam nyawa dan wajib segera dievakuasi serta didinginkan agresif.',
      'Salah: Heat exhaustion tidak menimbulkan gangguan kesadaran/delirium, dan parasetamol tidak bekerja menurunkan suhu pada heat stroke serta berisiko memperparah cedera hati.',
      'Salah: suhu tubuh pekerja adalah hipertermia ekstrem 41,2°C, bukan hipotermia.',
      'Salah: bisinosis adalah penyakit saluran napas pekerja kapas, bukan hipertermia lingkungan panas.',
    ],
  },
  // 50
  {
    topic: 'Integrasi K3 & Lingkungan RS — Kode Warna Darurat Rumah Sakit (Hospital Code)',
    v: 'Dalam sistem tanggap darurat keselamatan rumah sakit, alarm pengeras suara rumah sakit mengumumkan adanya kebocoran tabung bahan kimia beracun/tumpahan cairan sitotoksik dalam jumlah besar di gudang farmasi lantai 1 yang mengancam petugas dan lingkungan, sementara di pengumuman terpisah pada hari lain terdengar kode darurat kebakaran asap tebal di ruang arsip. Kode warna standar darurat RS untuk tumpahan B3/Kimia berbahaya dan bahaya kebakaran berturut-turut adalah?',
    o: [
      'Code Blue dan Code Pink',
      'Code Orange/Brown (atau Code Yellow/Brown tergantung sistem B3 — umumnya di Indonesia Code Brown/Orange untuk tumpahan B3 & Code Red untuk kebakaran)',
      'Code Black dan Code Green',
      'Code White dan Code Blue',
      'Code Red dan Code Blue',
    ],
    c: 1,
    e: 'Kode warna darurat standar Rumah Sakit (KARS/SNARS/K3RS): Code Red = Kebakaran/Asap; Code Blue = Henti Jantung/Medis Darurat dewasa; Code Pink = Penculikan/hilangnya bayi/anak; Code Black = Ancaman bom; Code Brown/Orange (sesuai kebijakan K3RS masing-masing untuk B3/Hazmat vs evakuasi eksternal; di Indonesia umumnya Code Red = Kebakaran dan Code Brown/Orange = Tumpahan Bahan Kimia B3/Hazmat); Code Grey = Gangguan keamanan/kekerasan; Code Green = Evakuasi.',
    oe: [
      'Salah: Code Blue adalah henti jantung medis dan Code Pink adalah penculikan bayi.',
      'Benar: Code Red secara universal menandakan bahaya kebakaran/asap di RS, sedangkan Code Brown/Orange menandakan insiden tumpahan bahan berbahaya beracun (Hazmat/B3).',
      'Salah: Code Black adalah ancaman bom dan Code Green adalah perintah evakuasi.',
      'Salah: Code White tidak digunakan untuk kebakaran maupun tumpahan B3 kimia di standar RS Indonesia.',
      'Salah: Code Blue menandakan henti jantung/napas medis darurat, bukan bahaya kebakaran.',
    ],
  },
];

export const IKM_P6_QUESTIONS: Question[] = CASES.map((c, idx) => ({
  id: `ikm6-${idx + 1}`,
  department: `IKM (${c.topic})`,
  vignette: c.v,
  options: c.o,
  correctIndex: c.c,
  explanation: c.e,
  optionExplanations: c.oe,
}));
