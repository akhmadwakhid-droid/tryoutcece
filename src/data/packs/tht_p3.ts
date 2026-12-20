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
    topic: 'Interpretasi Tes Garpu Tala Lengkap: Rinne, Weber, Schwabach (Tuli Konduktif)',
    v: 'Laki-laki 30 tahun mengeluh telinga KANAN terasa penuh dan kurang mendengar sejak 1 minggu (serumen obturan penuh atau OME kanan), telinga kiri sehat normal. Jika dokter melakukan pemeriksaan garpu tala 512 Hz pada pasien ini, hasil kombinasi tes Rinne, Weber, dan Schwabach yang paling tepat untuk Tuli Konduktif KANAN adalah?',
    o: [
      'Rinne kiri (-), Weber tidak ada lateralisasi, Schwabach memendek bilateral',
      'Rinne kanan (+), Weber lateralisasi ke kanan, Schwabach kiri memendek',
      'Rinne kanan (+), Weber lateralisasi ke kiri, Schwabach kanan memendek',
      'Rinne kanan negatif, Weber lateralisasi KE kanan, dan Schwabach kanan memanjang',
      'Rinne kanan (+), Weber tidak ada lateralisasi',
    ],
    c: 3,
    e: 'Pada Tuli Konduktif unilateral (kanan): gangguan hantar udara menyebabkan BC > AC (Rinne negatif di telinga sakit), hilangnya efek kebisingan luar + obstruksi membuat suara garpu tala tulang di dahi terdengar lebih keras di telinga yang tuli konduktif (Weber lateralisasi ke sisi sakit/kanan), dan Schwabach memanjang.',
  },
  // 2
  {
    topic: 'Interpretasi Tes Garpu Tala: Tuli Sensorineural (SNHL) Unilateral',
    v: 'Perempuan 42 tahun datang karena telinga KIRI mendadak kurang mendengar sejak 2 hari tanpa sumbatan serumen dan membran timpani utuh normal. Pada pemeriksaan garpu tala 512 Hz ditemukan Rinne telinga kiri POSITIF (tetap AC > BC meski kedua-duanya melemah), Weber LATERALISASI KE KANAN (telinga yang sehat!), dan Schwabach kiri MEMENDEK. Diagnosis gangguan dengar telinga kiri adalah?',
    o: [
      'Tuli konduktif telinga kiri',
      'Otosklerosis bilateral murni',
      'Malingering tanpa kelainan saraf',
      'Tuli konduktif telinga kanan',
      'SNHL telinga kiri',
    ],
    c: 4,
    e: 'Pada SNHL telinga kiri: AC dan BC menurun sejajar sehingga Rinne tetap positif (AC > BC) kecuali pada tuli total/berat di mana terdengar suara menyeberang ke koklea sehat ("false Rinne negative"), Weber ber-lateralisasi ke sisi SEHAT (kanan), dan Schwabach memendek.',
  },
  // 3
  {
    topic: 'Membaca Audiogram Nada Murni: Tuli Konduktif vs SNHL vs Tuli Campuran',
    v: 'Seorang pasien menjalani pemeriksaan audiometri nada murni dengan hasil telinga kanan: garis Air Conduction (AC) berada di ambang 50 dB, sedangkan garis Bone Conduction (BC) berada normal di 10 dB di seluruh frekuensi (terdapat Air-Bone Gap sebesar 40 dB > 10–15 dB). Sementara telinga kiri memiliki AC di 55 dB dan BC juga ikut turun berimpit di 50 dB tanpa Air-Bone Gap berarti. Interpretasi jenis gangguan pendengaran masing-masing telinga adalah?',
    o: [
      'Kanan tuli konduktif; Kiri SNHL',
      'Kanan SNHL sedang; Kiri normal',
      'Kanan normal; Kiri tuli sangat berat',
      'Kanan tuli campur; Kiri konduktif',
      'Kedua telinga tuli campuran berat',
    ],
    c: 0,
    e: 'Kaidah membaca audiogram: Normal bila AC & BC <= 25 dB; Tuli Konduktif = BC <= 25 dB + AC > 25 dB + Air-Bone Gap > 10–15 dB; Tuli Sensorineural (SNHL) = AC & BC turun > 25 dB berimpit (ABG <= 10 dB); Tuli Campuran = BC > 25 dB DAN AC lebih buruk dengan ABG > 10–15 dB.',
  },
  // 4
  {
    topic: 'Presbikusis (Tuli Sensorineural Akibat Penuaan)',
    v: 'Kakek 72 tahun dibawa keluarganya karena sejak 3 tahun terakhir sulit mendengar percakapan di tempat ramai seperti restoran atau saat cucu perempuan/anak kecil berbicara bernada tinggi ("saya dengar mereka berbicara, tapi kata-katanya seperti bergumam tak jelas — cocktail party deafness!"), sering menyalakan TV keras, kadang disertai tinitus halus. Kedua membran timpani utuh normal. Gambaran khas audiometri kondisi ini adalah?',
    o: [
      'Tuli sensorineural berfluktuasi frekuensi rendah unilateral',
      'Presbikusis; SNHL simetris frekuensi tinggi, pasang ABD',
      'Tampak Air-Bone Gap sebesar 50 dB pada frekuensi rendah 500 Hz',
      'Tuli konduktif unilateral frekuensi rendah dengan takik Carhart',
      'Takik dalam spesifik di 4.000 Hz dengan pemulihan di 8.000 Hz',
    ],
    c: 1,
    e: 'Presbikusis adalah SNHL bilateral progresif simetris di frekuensi tinggi yang menyebabkan pasien sulit membedakan konsonan berfrekuensi tinggi (s, t, f, k) terutama di lingkungan bising ("cocktail party effect"); ABD dini sangat membantu dan mencegah isolasi sosial/demensia!',
  },
  // 5
  {
    topic: 'Noise-Induced Hearing Loss (NIHL / Tuli Akibat Bising) — Takik 4.000 Hz',
    v: 'Laki-laki 44 tahun bekerja sebagai operator mesin generator pabrik tekstil sangat bising (98 dB) selama 12 tahun tanpa pelindung telinga. Ia mengeluh kedua telinganya sering berdengung dan mulai agak sulit menangkap percakapan di tempat ramai. Pada audiometri nada murni ditemukan Tuli Sensorineural bilateral simetris dengan gambaran lekukan takik penurunan paling dalam yang sangat khas pada satu frekuensi tertentu lalu sedikit membaik kembali di 8.000 Hz. Frekuensi "acoustic notch" patognomonik untuk NIHL adalah?',
    o: [
      '500 Hz',
      '125 Hz',
      '2.000 Hz dengan Air-Bone Gap 40 dB',
      '16.000 Hz saja',
      '4.000 Hz (takik khas 3.000–6.000 Hz)',
    ],
    c: 4,
    e: 'Paparan bising kronis (> 85 dB selama 8 jam/hari tanpa proteksi) merusak sel rambut luar koklea pada area sensitif resonansi liang telinga menghasilkan "4.000 Hz acoustic dip/notch" bilateral simetris yang bersifat ireversibel — pencegahan dengan earplug/earmuff dan rotasi kerja sangat penting!',
  },
  // 6
  {
    topic: 'Otosklerosis — Tanda Klinis Paracusis Willisii, Schwartz Sign & Carhart Notch',
    v: 'Perempuan 31 tahun datang mengeluh pendengaran kedua telinganya perlahan-lahan semakin menurun sejak 2 tahun terakhir dan terasa MEMBURUK CEPAT saat hamil anak pertamanya! Uniknya pasien merasa justru lebih mudah mendengar suara pembicaraan orang saat berada di lingkungan agak bising seperti di dalam bus/kereta dibanding di ruang sunyi ("Paracusis Willisii"). Membran timpani utuh normal (kadang tampak rona kemerahan di promontorium = "Schwartz sign"). Pada audiometri tampak tuli konduktif dengan lekukan BC khas di 2.000 Hz ("Carhart notch") dan timpanogram tipe As. Diagnosis dan terapinya adalah?',
    o: [
      'Otosklerosis; ABD / Stapedektomi',
      'Penyakit Meniere unilateral',
      'NIHL akibat bising mesin pabrik',
      'OMSK disertai massa kolesteatoma',
      'Presbikusis degeneratif dini',
    ],
    c: 0,
    e: 'Otosklerosis khas pada wanita muda-dewasa awal dengan tuli konduktif progresif (MT normal utuh), memburuk saat hamil, paracusis Willisii, timpanogram tipe As (kaku), dan Carhart notch pada hantaran tulang 2.000 Hz.',
  },
  // 7
  {
    topic: 'Tuli Mendadak (Sudden Sensorineural Hearing Loss / SSNHL) — Kedaruratan Otologi!',
    v: 'Laki-laki 39 tahun bangun tidur tadi pagi mendadak telinga kanannya hampir tidak bisa mendengar sama sekali (terjadi mendadak dalam < 24 jam) disertai suara denging keras dan rasa penuh, tanpa demam maupun riwayat trauma/bising. Otoskopi normal utuh, tes Rinne kanan (+) dan Weber lateralisasi ke kiri. Audiometri darurat memastikan penurunan SNHL >= 30 dB pada minimal 3 frekuensi berurutan. Langkah tata laksana PALING MENDESAK dalam jendela waktu emas (< 2 minggu) adalah?',
    o: [
      'Kedaruratan otologi; steroid dosis tinggi & MRI IAC',
      'Berikan antibiotik amoksisilin dan tetes ofloksasin saja',
      'Tunggu 3 bulan dulu baru dirujuk karena tidak mendesak',
      'Lakukan tindakan spuling liang telinga secara berulang',
      'Berikan suntikan antibiotik aminoglikosida intravena',
    ],
    c: 0,
    e: 'Sudden SNHL (>= 30 dB penurunan pada >= 3 frekuensi konsekutif dalam <= 72 jam) merupakan kedaruratan THT; pemberian kortikosteroid sistemik/intratimpanik dini dalam 14 hari pertama sangat menentukan peluang pemulihan pendengaran, dan semua SSNHL butuh MRI untuk mengeksklusi neuroma akustik (~1–3%).',
  },
  // 8
  {
    topic: 'Neuroma Akustik (Schwannoma Vestibularis)',
    v: 'Perempuan 49 tahun mengeluh telinga kirinya mengalami penurunan pendengaran sensorineural progresif lambat disertai tinitus menetap HANYA DI SATU SISI (unilateral) selama 1,5 tahun, gangguan keseimbangan ringan, dan sejak 2 bulan terakhir muncul kesemutan/baal di pipi kiri serta hilangnya refleks kornea kiri (kompresi n. V). Pada audiometri didapati SNHL asimetris dengan skor diskriminasi tutur ("speech discrimination score") SANGAT BURUK tidak sebanding dengan ambang nada murni. Pemeriksaan baku emas penunjangnya adalah?',
    o: [
      'Timpanometri saja',
      'Kultur sekret MAE',
      'CT scan sinus paranasalis tanpa kontras',
      'MRI CPA & kanalis internus',
      'Foto rontgen Schuller mastoid saja',
    ],
    c: 3,
    e: 'SNHL unilateral asimetris progresif (atau sudden SNHL) + tinitus unilateral + disproporsi skor diskriminasi bicara buruk merupakan tanda klasik Schwannoma Vestibularis di sudut serebelopontin (CPA); bila membesar menekan n. V (hilang refleks kornea dini!), n. VII, dan batang otak/serebelum.',
  },
  // 9
  {
    topic: 'Penyakit Meniere (Hidrops Endolimfatik)',
    v: 'Perempuan 38 tahun datang dengan keluhan sudah 6 kali dalam setahun ini mengalami serangan pusing berputar hebat mendadak selama 1–3 jam disertai mual muntah, yang SELALU didahului/disertai rasa penuh bertekanan di telinga kanan, suara berdengung keras (tinitus), dan pendengaran telinga kanan mendadak turun saat serangan (membaik lagi sebagian di antara serangan, namun lama-kelamaan makin menurun). Audiometri menunjukkan SNHL fluktuatif frekuensi RENDAH unilateral kanan. Diagnosis dan terapi akut vs pencegahan jangka panjangnya adalah?',
    o: [
      'Neuritis vestibularis',
      'BPPV; manuver Epley saja dan diet tinggi garam',
      'Penyakit Meniere; vestibulosupresan & rendah garam',
      'Neuroma akustik bilateral',
      'Labirinitis supuratif akibat kolesteatoma',
    ],
    c: 2,
    e: 'Penyakit Meniere ditandai episode vertigo berulang (durasi 20 menit – 12 jam), fluktuasi SNHL terutama frekuensi rendah pada tahap awal, tinitus, dan aural fullness; pembatasan garam + diuretik + betahistin menurunkan frekuensi serangan.',
  },
  // 10
  {
    topic: 'BPPV (Benign Paroxysmal Positional Vertigo) — Dix-Hallpike & Epley',
    v: 'Perempuan 45 tahun datang karena sejak kemarin setiap kali berbaring miring ke kanan, bangun dari kasur, atau menengadah melihat rak atas, ia langsung merasakan pusing berputar hebat singkat selama hanya 15–30 detik lalu berhenti sendiri bila diam tidak bergerak; tidak ada tinitus, tidak ada penurunan pendengaran, dan defisit neurologis fokal negatif. Saat dilakukan manuver Dix-Hallpike ke kanan, setelah jeda laten 3 detik muncul vertigo dan nistagmus geotropik ke atas-berputar (torsional) yang menghilang bila diulang ("fatigue"). Diagnosis dan terapi definitif non-obatnya adalah?',
    o: [
      'Penyakit Meniere; berikan furosemid dan diet rendah garam seumur hidup',
      'Stroke batang otak; trombolisis alteplase',
      'BPPV Kanalis Posterior Kanan; Manuver Epley',
      'Labirinitis supuratif',
      'Neuritis vestibularis; kortikosteroid dan antibiotik IV',
    ],
    c: 2,
    e: 'BPPV adalah penyebab vertigo perifer tersering dengan serangan singkat (< 1 menit) dipicu perubahan posisi kepala tanpa gangguan pendengaran; uji Dix-Hallpike memastikan sisi kanalis posterior (laten, torsional-upbeating, < 1 menit, fatigue) dan langsung disembuhkan dengan manuver Epley.',
  },
  // 11
  {
    topic: 'Neuritis Vestibularis vs Labirinitis Akut (Tanpa vs Dengan Tuli)',
    v: 'Laki-laki 31 tahun yang 1 minggu lalu sembuh dari pilek virus ISPA tiba-tiba sejak kemarin mengalami pusing berputar hebat KONTINU tidak berhenti selama > 24 jam penuh (makin parah bila menggerakkan kepala), mual muntah berulang, dan sempoyongan condong ke sisi kiri — NAMUN pendengaran dan kedua membran timpaninya 100% NORMAL tanpa tinitus! Tes impuls kepala (Head Impulse Test / vHIT) positif ke sisi kiri, nistagmus spontan horizontal searah ke kanan (menjauhi telinga lesi) tidak berubah arah saat melirik. Diagnosis dan perbedaannya dengan Labirinitis adalah?',
    o: [
      'Migren vestibular kronis dengan fotofobia berat',
      'Stroke iskemik serebelum akibat tromboemboli',
      'Penyakit Meniere dengan tuli saraf fluktuatif',
      'Neuritis Vestibularis; steroid & supresan ≤ 3 hari',
      'BPPV kanal horizontal dengan nistagmus geotropik',
    ],
    c: 3,
    e: 'Neuritis vestibularis menimbulkan sindrom vestibular akut (> 24 jam vertigo konstan + mual + nistagmus searah) TANPA gejala koklear (pendengaran utuh); batasi penekan vestibular (dimenhidrinat/betahistin) hanya 2–3 hari fase akut lalu dorong mobilisasi/rehabilitasi vestibular agar otak cepat beradaptasi.',
  },
  // 12
  {
    topic: 'Pemeriksaan HINTS (Membedakan Vertigo Perifer Neuritis Vestibularis vs Stroke Serebelum)',
    v: 'Pasien hipertensi dan DM usia 62 tahun datang ke IGD dengan vertigo mendadak berat menetap sejak 10 jam lalu, mual muntah, dan sulit berdiri sendiri. Untuk membedakan apakah sindrom vestibular akut ini berasal dari perifer jinak (Neuritis Vestibularis) atau sentral berbahaya (Stroke batang otak/serebelum pada fase sangat dini di mana CT scan awal sering masih tampak normal!), dokter melakukan 3 uji sisi tempat tidur HINTS (Head Impulse, Nystagmus, Test of Skew). Temuan HINTS mana yang SANGAT MENCURIGAI STROKE SENTRAL ("INFARCT") sehingga wajib MRI otak segera?',
    o: [
      'Pemeriksaan garpu tala tes Rinne positif hantaran udara kedua telinga',
      'Riwayat ISPA 1 minggu lalu disertai mual namun masih mampu duduk tegak',
      'HIT abnormal, nistagmus horizontal searah & Test of Skew negatif',
      'Nistagmus perifer langsung menghilang saat fiksasi visual menatap jari',
      'HIT normal, nistagmus ubah arah & Test of Skew (+)',
    ],
    c: 4,
    e: 'Pemeriksaan HINTS lebih sensitif daripada CT scan (bahkan MRI awal < 48 jam) pada Sindrom Vestibular Akut: adanya SALAH SATU dari tiga tanda "INFARCT" (Impulse test Normal, Fast-phase Alternating/ganti arah nistagmus, atau Refixation vertical pada Test of Skew) wajib dicurigai stroke fosa posterior!',
  },
  // 13
  {
    topic: 'Obat-Obatan Ototoksik Utama (Kokleotoksik & Vestibulotoksik)',
    v: 'Seorang pasien TB MDR yang mendapatkan suntikan Streptomisin/Kanamisin/Amikasin (atau pasien sepsis berat mendapat Gentamisin + Furosemid dosis tinggi IV, atau pasien kanker menerima Sisplatin) mengeluh tinitus nada tinggi di kedua telinga, pendengaran menurun, dan jalan terasa goyah melayang terutama di tempat gelap ("oscillopsia" — dunia terasa bergetar naik-turun saat berjalan akibat kerusakan labirin bilateral). Kelompok obat sistemik paling terkenal bersifat ototoksik adalah?',
    o: [
      'Antidiabetik Metformin dan Antihipertensi Amlodipin',
      'Aminoglikosida, Loop diuretik, Platinum & Salisilat',
      'Amoksisilin, Parasetamol, dan Antihistamin Loratadin',
      'Omeprazol, Ranitidin H2-bloker, dan Sukralfat oral',
      'Suplementasi Asam folat dan Vitamin B kompleks oral',
    ],
    c: 1,
    e: 'Pemantauan ketat audiometri/keluhan tinitus & osilopsia wajib dilakukan pada pasien yang mendapat aminoglikosida, loop diuretik (efek sinergis merusak stria vaskularis!), cisplatin, dan salisilat dosis tinggi (aspirin memicu tinitus & SNHL yang uniknya umumnya reversibel bila dihentikan).',
  },
  // 14
  {
    topic: 'Skrining Pendengaran Bayi Baru Lahir: OAE vs BERA/ABR (Target 1-3-6)',
    v: 'Ibu melahirkan bayinya dengan riwayat berat lahir 1.400 gram, hiperbilirubinemia berat hingga transfusi tukar, dan dirawat di NICU dengan antibiotik gentamisin selama 10 hari (risiko tinggi ketulian kongenital / neuropati auditorik). Dua alat skrining objektif pendengaran neonatus dan pedoman waktu emas "1-3-6" menurut Joint Committee on Infant Hearing adalah?',
    o: [
      'Tunggu apakah bayi menoleh saat dipanggil usia 3 tahun baru cek',
      'Lakukan pemeriksaan timpanometri saja pada bayi usia 1 hari',
      'Lakukan audiometri nada murni subjektif pada bayi usia 2 bulan',
      'Skrining OAE/BERA < 1 bln, diagnosis < 3 bln, terapi < 6 bln',
      'Tes garpu tala Rinne-Weber usia 5 thn; terapi mulai usia 7 tahun',
    ],
    c: 3,
    e: 'Target skrining pendengaran bayi universal "1-3-6": Skrining <= 1 bulan (OAE + wajib AABR untuk lulusan NICU), Diagnosis audiologis lengkap <= 3 bulan, Intervensi (ABD/implan koklea/habilitasi bicara) <= 6 bulan agar perkembangan bahasa optimal.',
  },
  // 15
  {
    topic: 'Interpretasi Timpanometri: Tipe A, Tipe As, Tipe Ad, Tipe B, dan Tipe C',
    v: 'Seorang dokter THT membaca hasil grafik timpanometri dari empat pasien berbeda. Manakah pencocokan kurva timpanogram dan patologi klinis telinga tengah yang PALING TEPAT?',
    o: [
      'Tipe C = putusnya rangkaian tulang pendengaran pascatrauma kepala',
      'Tipe Ad = cairan kental efusi penuh di dalam rongga kavum timpani',
      'A normal; As otosklerosis; Ad putus osikula; B cairan/OMSK; C tuba',
      'Tipe B = selalu menunjukkan kelainan tuli saraf koklea yang murni',
      'Tipe B = normal tanpa cairan; Tipe A = fiksasi osikula otosklerosis',
    ],
    c: 2,
    e: 'Ringkasan 5 kurva Jerger timpanometri: A = normal, As = stiff (otosklerosis), Ad = deep/flaccid (putus osikula/MT atrofi), B = flat (efusi OME, perforasi, serumen total — dibedakan dari volume kanal fisik!), C = tekanan negatif (disfungsi tuba Eustachius).',
  },
  // 16
  {
    topic: 'Tinitus Obyektif vs Tinitus Subyektif',
    v: 'Berbeda dengan tinitus subyektif (hanya didengar oleh pasien akibat kerusakan koklea/saraf atau paparan bising), seorang perempuan muda mengeluh mendengar bunyi berdenyut atau berdesir di telinga kanan yang ternyata SAAT DOKTER MENEMPELKAN STETOSKOP di area mastoid/leher/preaurikular, suara berdenyut itu IKUT TERDENGAR OLEH TELINGA DOKTER (Tinitus Obyektif!). Penyebab tersering tinitus obyektif pulsatil adalah?',
    o: [
      'Serumen obturan',
      'Presbikusis senilis',
      'Kelainan vaskular',
      'Ototoksisitas aspirin',
      'NIHL akibat mesin pabrik',
    ],
    c: 2,
    e: 'Tinitus obyektif menghasilkan bunyi fisik nyata di dalam kepala/leher yang bisa terdengar oleh pemeriksa (auskultasi), paling sering disebabkan aliran darah turbulen vaskular (pulsatil) atau spasme otot palatal/stapedius (klik berirama).',
  },
  // 17
  {
    topic: 'Kegawatan Vertigo Sentral vs Perifer (Pembeda Klinis Utama)',
    v: 'Di IGD, seorang pasien datang dengan keluhan pusing berputar mendadak. Manakah kombinasi tanda klinis yang sangat kuat menunjukkan asal VERTIGO SENTRAL (batang otak/serebelum — butuh pencitraan CT/MRI otak emergensi!) dibandingkan vertigo perifer?',
    o: [
      'Pendengaran telinga kanan fluktuatif dengan rasa penuh telinga dalam',
      'Nistagmus vertikal/ubah arah tak hilang fiksasi, ataksia berat & 4D',
      'Vertigo sangat berat hanya 20 detik saat menoleh di tempat tidur',
      'Tes Dix-Hallpike positif bermasa laten 4 detik dan habis dalam 30 detik',
      'Mual muntah hebat dan nistagmus searah menghilang saat fiksasi mata',
    ],
    c: 1,
    e: 'Vertigo sentral ditandai nistagmus non-fatigable vertikal atau berganti arah yang tak terhambat fiksasi visual, gangguan keseimbangan/ataksia truncal berat, dan defisit saraf kranial atau jaras panjang batang otak.',
  },
  // 18
  {
    topic: 'BPPV Kanalis Semisirkularis Horizontalis (Lateral) — Uji Supine Roll',
    v: 'Pasien dengan BPPV mengeluh pusing berputar hebat terutama setiap kali BERBALIK BADAN KE KANAN DAN KE KIRI SAAT BERBARING TELENTANG di kasur (tanpa banyak keluhan saat menengadah), dan uji Dix-Hallpike biasa kurang menonjolkan nistagmus torsional. Saat dokter melakukan "Supine Head Roll Test" (Pagnini-McClure test: kepala diangkat 30 derajat lalu dimiringkan 90 derajat ke kanan dan ke kiri), langsung muncul nistagmus HORIZONTAL murni yang kuat! Kanalis manakah yang terlibat dan apa manuver terapinya?',
    o: [
      'BPPV Kanalis Horizontal; Manuver Barbecue/Gufoni',
      'Neuritis vestibularis; steroid',
      'Stroke kapsula interna',
      'Penyakit Meniere; diet rendah garam',
      'Kanalis posterior; manuver Dix-Hallpike ulang',
    ],
    c: 0,
    e: 'BPPV kanalis horizontal didiagnosis memakai Supine Roll Test (menimbulkan nistagmus horizontal geotropik atau apogeotropik di kedua sisi — sisi terkuat adalah sisi lesi pada tipe geotropik!) dan diterapi dengan Lempert/Barbecue Roll atau Gufoni.',
  },
  // 19
  {
    topic: 'Degenerasi Tulang Pendengaran / Dislokasi Osikula Pasca Trauma Kepala',
    v: 'Laki-laki 26 tahun pascakecelakaan sepeda motor dengan benturan kepala mengalami tuli konduktif berat menetap pada telinga kiri sebesar 55 dB (maksimal air-bone gap ~50–60 dB!), namun membran timpaninya sudah utuh normal setelah hemarhagi awal mereda 2 bulan lalu. Pada timpanometri tampak kurva tipe Ad (puncak sangat tinggi tajam melebihi batas atas). Kelainan anatomis paling mungkin terjadi di telinga tengah adalah?',
    o: [
      'Presbikusis akibat benturan',
      'Otosklerosis fiksasi stapes',
      'Otitis media efusi ringan',
      'Dislokasi tulang pendengaran',
      'Schwannoma saraf vestibular',
    ],
    c: 3,
    e: 'Tuli konduktif berat (ABG 45–60 dB) dengan membran timpani utuh pascatrauma kepala disertai timpanogram Ad (compliance sangat tinggi karena hilangnya kekakuan sistem osikula) merupakan gambaran klasik dislokasi osikula (tersering incus).',
  },
  // 20
  {
    topic: 'Miringitis / Perilimfatik Fistula Pascatrauma / Barotrauma Menyelam',
    v: 'Seorang penyelam scuba (atau pengangkat beban sangat berat / trauma tusuk dalam ke telinga) mendadak mengalami sensasi "letupan" di telinga kanan diikuti vertigo hebat berulang setiap kali mengejan atau mendengar suara sangat keras ("Tullio phenomenon"), disertai penurunan pendengaran sensorineural progresif dan tes fistula positif meski tanpa kolesteatoma! Kebocoran cairan labirin ini disebut?',
    o: [
      'Presbikusis',
      'Otitis eksterna difusa',
      'Serumen obturan',
      'BPPV jinak',
      'Fistula Perilimfe',
    ],
    c: 4,
    e: 'Fistula perilimfe terjadi akibat robeknya membran tingkap bundar atau subluksasi kaki stapes pada tingkap lonjong akibat barotrauma/trauma berat sehingga perilimf bocor ke kavum timpani memicu SNHL + vertigo dicetuskan tekanan/suara keras (Tullio phenomenon).',
  },
  // 21
  {
    topic: 'Implan Koklea (Cochlear Implant) — Indikasi Utama',
    v: 'Seorang anak usia 2 tahun (atau pasien dewasa pascabahasa) menderita Tuli Sensorineural Bilateral SANGAT BERAT (profound SNHL > 90 dB pada kedua telinga) dan setelah menggunakan Alat Bantu Dengar (ABD) super-power paling optimal selama 3–6 bulan disertai terapi wicara tidak menunjukkan perkembangan respons suara maupun bicara sama sekali. MRI menunjukkan nervus VIII dan koklea paten terbuka. Intervensi definitif terbaik untuk memulihkan akses suara langsung merangsang serabut saraf pendengaran adalah?',
    o: [
      'Stapedektomi bilateral',
      'Mastoidektomi radikal',
      'Pemberian prednison selama 1 tahun',
      'Pemasangan tabung grommet bilateral',
      'Implan Koklea',
    ],
    c: 4,
    e: 'Berbeda dengan ABD yang hanya mengeraskan suara (membutuhkan sisa sel rambut koklea fungsional), Implan Koklea menggantikan fungsi transduksi koklea pada Tuli Sensorineural Berat–Sangat Berat bilateral yang gagal dengan ABD konvensional.',
  },
  // 22
  {
    topic: 'Migrain Vestibular (Vestibular Migraine)',
    v: 'Perempuan 29 tahun dengan riwayat sakit kepala sebelah berdenyut sejak remaja datang karena sejak 6 bulan terakhir sering mengalami episode pusing berputar atau melayang berlangsung 30 menit hingga beberapa jam yang kadang disertai nyeri kepala berdenyut, sangat silau melihat cahaya (fotofobia), dan sensitif suara (fonofobia), namun pendengaran dan otoskopi sepenuhnya normal (audiometri normal berulang). Diagnosis tersering penyebab vertigo episodik pada usia muda ini adalah?',
    o: [
      'Tuli mendadak',
      'Migrain Vestibular',
      'Neuroma akustik bilateral',
      'Penyakit Meniere stadium akhir',
      'Labirinitis supuratif',
    ],
    c: 1,
    e: 'Vestibular migraine merupakan penyebab vertigo episodik paling umum kedua setelah BPPV pada dewasa muda; berbeda dengan Meniere, gangguan pendengaran progresif signifikan biasanya absen dan terdapat gejala migrain penyerta.',
  },
  // 23
  {
    topic: 'Efek Pengukuran Masking pada Audiometri & "Shadow Curve"',
    v: 'Seorang pasien memiliki telinga kanan yang TULI TOTAL (dead ear / anacusis), sementara telinga kirinya normal (0 dB). Tanpa pemberian suara penyamar ("masking") pada telinga kiri yang sehat selama tes hantaran udara maupun tulang telinga kanan, alat audiometer tampak mencatat ambang dengar telinga kanan sekitar 50–60 dB (AC) dan 0 dB (BC)! Fenomena artefak ini disebut?',
    o: [
      'Carhart notch pada otosklerosis',
      'Cross-hearing ke koklea kiri',
      'Presbikusis palsu akibat lelah',
      'Tanda Brown tumor glomus positif',
      'Tuli campuran kanan yang sejati',
    ],
    c: 1,
    e: 'Atentasi interaural untuk konduksi tulang praktis 0 dB (suara langsung menggetarkan kedua koklea sekaligus), sehingga saat menguji telinga kanan yang tuli berat tanpa masking, telinga kiri sehat akan merespons ("false Rinne negative" / shadow curve).',
  },
  // 24
  {
    topic: 'Skrining Pendengaran Anak / Dewasa: Frekuensi Percakapan Utama',
    v: 'Dalam perhitungan Derajat Ketulian berdasarkan rata-rata ambang dengar hantaran udara (Pure Tone Average / PTA) standar WHO/Kemenkes untuk menentukan kemampuan menangkap percakapan manusia sehari-hari, empat frekuensi utama yang dirata-ratakan pada audiogram adalah?',
    o: [
      '125 Hz, 250 Hz, 6.000 Hz, dan 8.000 Hz',
      '250 Hz dan 500 Hz saja',
      '125 Hz dan 8.000 Hz saja',
      '500 Hz, 1.000 Hz, 2.000 Hz, dan 4.000 Hz',
      'Hanya 4.000 Hz saja',
    ],
    c: 3,
    e: 'PTA dihitung dari rata-rata ambang dengar AC pada 500, 1.000, 2.000, dan 4.000 Hz (atau 3 frekuensi 500–2.000 Hz pada sistem lama); frekuensi ini krusial untuk kejelasan vokal dan konsonan percakapan.',
  },
  // 25
  {
    topic: 'Pencegahan & Penanganan Awal Mabuk Perjalanan (Motion Sickness)',
    v: 'Perempuan 25 tahun selalu mengalami mual muntah, keringat dingin, menguap, dan pusing setiap kali naik kapal laut atau bus berliku akibat ketidaksinkronan input visual, proprioseptif, dan aparatus vestibular ("sensory conflict"). Obat pencegahan paling efektif bila diminum 30–60 menit SEBELUM perjalanan dimulai (atau koyo sebelum naik kapal) adalah?',
    o: [
      'Skopolamin transdermal atau Antihistamin gen I',
      'Furosemid dosis tinggi',
      'Amoksisilin 500 mg',
      'Ofloksasin tetes telinga sebelum naik kapal',
      'Manuver Epley di atas kapal',
    ],
    c: 0,
    e: 'Mabuk perjalanan dipicu konflik sinyal antara sistem vestibular dan visual-proprioseptif yang dimediasi jalur asetilkolin (M1) dan histamin (H1); skopolamin dan antihistamin H1 (dimenhidrinat/meklizin) paling efektif sebagai profilaksis sebelum terpapar gerakan.',
  },
  // 26
  {
    topic: 'Derajat Ketulian Menurut WHO / ISO vs Efek Klinis',
    v: 'Hasil pemeriksaan audiometri seorang guru berusia 52 tahun menunjukkan Pure Tone Average (PTA) telinga kanan 48 dB dan telinga kiri 52 dB (tuli sensorineural). Berdasarkan klasifikasi standar ASHA/WHO, derajat ketulian pasien ini masuk kategori apa dan bagaimana kemampuan mendengarnya tanpa alat bantu?',
    o: [
      'Tuli Derajat Sedang',
      'Tuli Berat (71–90 dB)',
      'Tuli Ringan (26–40 dB)',
      'Tuli Sangat Berat (> 90 dB)',
      'Pendengaran Normal (<= 25 dB)',
    ],
    c: 0,
    e: 'Klasifikasi derajat ketulian berdasarkan PTA: Normal (<= 25 dB), Ringan (26–40 dB), Sedang (41–55 dB), Sedang-Berat (56–70 dB), Berat (71–90 dB), Sangat Berat (> 90 dB).',
  },
  // 27
  {
    topic: 'Tes Bisik Modifikasi (Pemeriksaan Pendengaran Skrining Sederhana)',
    v: 'Di Puskesmas terpencil tanpa audiometer, dokter umum melakukan Tes Bisik sederhana dengan jarak standar 6 meter (ruangan cukup tenang, pasien menutup mata agar tak membaca gerak bibir sambil menekan tragus telinga yang tidak diperiksa, dokter membisikkan kata spondial/dua suku kata menggunakan udara cadangan ekspirasi biasa). Apabila pasien baru mampu mengulang >= 80% kata dengan benar maksimal pada jarak 4 meter (bukan 6 meter), hasil penilaian kasar tes bisiknya adalah?',
    o: [
      'Pasti menderita vertigo posisional BPPV',
      'Tuli sensorineural atau konduktif sangat berat',
      'Kemungkinan pasien melakukan malingering',
      'Tuli ringan (suara bisik terdengar ~3–4 meter)',
      'Ambang pendengaran telinga sempurna normal',
    ],
    c: 3,
    e: 'Tes bisik standar klinis Indonesia menilai kemampuan mengulang >= 80% kata bisikan pada jarak 6 meter (normal 5–6 m, tuli ringan 4 m, tuli sedang 2–3 m, tuli berat <= 1 m, tuli total bila tidak mendengar teriakan di samping telinga).',
  },
  // 28
  {
    topic: 'Tes Bing (Oklusi Meatus) dan Tes Stenger (Deteksi Tuli Pura-Pura / Malingering)',
    v: 'Seorang pekerja pabrik menuntut uang kompensasi asuransi kecelakaan kerja dengan mengaku telinga KANAN-nya TULI TOTAL 100% akibat suara ledakan ringan kemarin, padahal tidak ada cedera membran timpani dan BERA tampak meragukan. Dokter THT memakai dua garpu tala identik 512 Hz yang dibunyikan bersamaan di kanan dan kiri ("Tes Stenger") — garpu tala KIRI diletakkan 20 cm, sedangkan garpu tala KANAN (sisi yang diklaim tuli total!) didekatkan lebih dekat hanya 5 cm dari telinga kanan! Bila pasien benar-benar tuli total kanan ia pasti mendengar suara kiri 20 cm, TETAPI pasien ini malah diam mengatakan "Tidak dengar apa-apa!". Mengapa Tes Stenger ini membuktikan pasien BERPURA-PURA (Malingering)?',
    o: [
      'Karena prinsip tes Stenger hanya berlaku pada anak di bawah 5 tahun',
      'Karena kedua gelombang garpu tala saling meniadakan secara fisika',
      'Karena suara kanan menulikan telinga kirinya lewat batang otak',
      'Karena pasien sebenarnya menderita tuli konduktif telinga kiri berat',
      'Prinsip Stenger: telinga sehat tak sadar dengar nada 20 cm saat ditipu',
    ],
    c: 4,
    e: 'Tes Stenger adalah uji klinis brilian berbasis prinsip fisika-psikoakustik masking untuk mendeteksi klaim tuli unilateral anorganik/malingering (selain konfirmasi objektif memakai BERA/OAE yang tidak dipengaruhi kesadaran pasien!).',
  },
  // 29
  {
    topic: 'Neuropati Auditorik (Auditory Neuropathy Spectrum Disorder / ANSD)',
    v: 'Seorang bayi usia 6 bulan bekas perawatan NICU dengan riwayat ikterus neonatorum berat (kernikterus/bilirubin > 25 mg/dL) tidak merespons suara sama sekali dan terlambat mengoceh. Anehnya saat diperiksa, hasil OAE (Otoacoustic Emissions) KEDUA TELINGA TAMPAK NORMAL ("PASS"), NAMUN pemeriksaan BERA/ABR menunjukkan gelombang tidak terbentuk sama sekali / sangat abnormal ("REFER")! Kelainan spesifik jalur pendengaran pada kondisi ini terletak pada?',
    o: [
      'Fiksasi tulang stapes otosklerosis',
      'Neuropati Auditorik; wajib BERA',
      'Sumbatan serumen padat di MAE',
      'Perforasi besar membran timpani',
      'Otitis media efusi kronis tenang',
    ],
    c: 1,
    e: 'Pada bayi berisiko tinggi (NICU > 5 hari, hiperbilirubinemia berat/transfusi tukar, hipoksia, aminoglikosida), ANSD memiliki hasil OAE normal palsu namun BERA abnormal berat; karena itu AABR/BERA wajib menjadi skrining standar bayi NICU.',
  },
  // 30
  {
    topic: 'Infeksi Kongenital Penyebab Utama Tuli Sensorineural Anak (TORCH — CMV & Rubella)',
    v: 'Seorang bayi lahir tampak sehat secara fisik atau disertai bintik purpura, mikrosefali, hepatosplenomegali, dan kalsifikasi periventrikuler di otak, lalu gagal skrining pendengaran BERA bilateral (SNHL progresif). Penyebab infeksi kongenital NON-GENETIK PALING SERING di seluruh dunia yang menyebabkan tuli sensorineural pada anak (bahkan sering asimtomatik saat lahir lalu menjadi tuli progresif di usia batita!) adalah?',
    o: [
      'Infeksi rotavirus pascasalin',
      'Infeksi CMV kongenital',
      'OMA berulang usia 2 minggu',
      'Infeksi jamur Candida oral',
      'Infeksi Enterobius vermicularis',
    ],
    c: 1,
    e: 'Sitomegalovirus (CMV) kongenital merupakan penyebab infeksi tersering SNHL pediatrik (dapat berprogresi lambat hingga anak usia prasekolah), sedangkan Rubella kongenital menimbulkan trias klasik katarak, defek jantung (PDA), dan tuli sensorineural.',
  },
  // 31
  {
    topic: 'Sindrom Pendred & Sindrom Usher & Sindrom Alport (Tuli Genetik Sindromik Penting)',
    v: 'Dalam evaluasi penyebab genetik tuli sensorineural bawaan pada anak muda, pasangan sindrom beserta gejala organ penyerta khasnya yang BENAR adalah?',
    o: [
      'Sindrom Alport: hanya rambut putih; Sindrom Usher: gagal ginjal',
      'Sindrom Waardenburg: ikterus kolestatik disertai gagal hati berat',
      'Otosklerosis: selalu disertai kebutaan retinitis pigmentosa',
      'Sindrom Meniere: tuli sejak lahir disertai katarak kongenital',
      'Usher: retinitis pigmentosa; Pendred: struma; Alport: nefritis',
    ],
    c: 4,
    e: 'Empat sindrom klasik ketulian genetik: Usher (tuli + retinitis pigmentosa), Pendred (tuli + struma/EVAS), Alport (tuli + nefritis hematuria + kelainan lensa mata), dan Waardenburg (tuli + helai rambut putih depan/heterokromia iris/distopia kantorum).',
  },
  // 32
  {
    topic: 'Tinitus & Penggunaan Masking Suara / Terapi Pelatihan Tinitus (TRT)',
    v: 'Laki-laki 52 tahun dengan tinitus subyektif bilateral kronis akibat riwayat kerja bising sudah menjalani pemeriksaan THT lengkap, audiometri (SNHL ringan 4.000 Hz), dan MRI menyingkirkan tumor. Karena bunyi dengingnya mengganggu tidur malam di kamar yang hening dan membuatnya cemas, terapi berbasis bukti paling dianjurkan untuk membiasakan otak mengabaikan sinyal tinitus ("habituasi") adalah?',
    o: [
      'Memotong saraf pendengaran koklearis secara rutin',
      'Edukasi, CBT, Sound Enrichment/TRT & ABD bila tuli',
      'Suntikan gentamisin intratimpani merusak semua koklea',
      'Minum diazepam dosis tinggi tiap malam seumur hidup',
      'Spuling liang telinga dengan air hangat setiap hari',
    ],
    c: 1,
    e: 'Tidak ada satu pun pil ajaib penyembuh tinitus idiopatik kronis; tata laksana paling efektif berbasis bukti adalah CBT, sound therapy/white noise (menghindari keheningan mutlak), ABD bila ada gangguan dengar, dan edukasi habituasi (TRT).',
  },
  // 33
  {
    topic: 'Mengapa Tuli Sensorineural Berat pada Anak Harus Segera Diatasi Sebelum Usia 3–5 Tahun?',
    v: 'Orang tua seorang anak berusia 2 tahun yang terdiagnosis SNHL berat bilateral ragu memasang alat bantu dengar karena berpikir "nanti saja tunggu umur 6 tahun kalau sudah masuk SD biar tidak rusak alatnya". Mengapa penundaan tersebut sangat merugikan masa depan anak?',
    o: [
      'Tidak berpengaruh apapun, anak tetap lancar bicara di usia 7 tahun',
      'Karena di usia 6 tahun anak pasti langsung terkena presbikusis',
      'Karena gendang telinga akan menutup tulang keras di usia 6 tahun',
      'Periode kritis plastisitas korteks auditorik 2–3 tahun pertama',
      'Karena di usia 6 tahun alat bantu dengar menjadi tidak muat dipakai',
    ],
    c: 3,
    e: 'Periode kritis neuroplastisitas bahasa berlangsung hingga usia ~3–4 tahun; intervensi awal <= 6 bulan pada tuli kongenital menghasilkan luaran bicara dan kognitif hampir setara anak pendengaran normal.',
  },
  // 34
  {
    topic: 'Pemberian Kortikosteroid vs Betahistin vs Antihistamin pada Vertigo Akut',
    v: 'Seorang dokter merawat pasien muda dengan serangan vertigo perifer berat mendadak akibat Neuritis Vestibularis sejak 12 jam lalu. Mengapa obat penekan vestibular (seperti Dimenhidrinat, Meklizin, atau Diazepam) hanya dianjurkan selama 2–3 hari pertama dan HARUS DIHENTIKAN begitu mual muntah berat mereda?',
    o: [
      'Pemakaian kronis hambat proses kompensasi vestibular sentral',
      'Justru wajib diminum 1 tahun penuh agar otak tidak berkompensasi',
      'Karena pemakaian di atas 3 hari memicu osteomalasia dalam 1 mgg',
      'Karena obat berubah sifat menjadi antibiotik ototoksik di darah',
      'Karena dimenhidrinat menyebabkan ketulian total pada hari ke-4',
    ],
    c: 0,
    e: 'Kompensasi sentral memerlukan ketidaksinkronan sinyal yang dideteksi otak untuk beradaptasi ulang melalui latihan gerak (rehabilitasi vestibular); obat penekan vestibular lebih dari 3–5 hari memperlambat kompensasi alami ini.',
  },
  // 35
  {
    topic: 'Manuver Epley vs Manuver Brandt-Daroff pada BPPV Kanal Posterior',
    v: 'Pasien dengan BPPV kanalis posterior kanan telah menjalani Manuver Epley oleh dokter di klinik dengan baik. Selain latihan mandiri di rumah bila kadang kambuh ringan menggunakan latihan habituasi/reposisi duduk-rebah miring kanan-kiri bergantian ("Latihan Brandt-Daroff"), apa pesan perawatan penting pasca-manuver Epley terkini?',
    o: [
      'Jadwalkan operasi oklusi kanal telinga hari ini juga',
      'Minum obat diuretik furosemid rutin selama 3 bulan',
      'Langsung naik wahana roller coaster guncang telinga',
      'Edukasi pusing sisa ringan & kontrol bila berulang',
      'Wajib memakai penyangga leher kaku selama 48 jam',
    ],
    c: 3,
    e: 'Restriksi postural kaku seperti memakai neck collar atau tidur duduk tidak lagi terbukti wajib pasca-Epley pada mayoritas pedoman AAO-HNS terbaru, namun pasien tetap diingatkan untuk tidak mengemudi langsung sesudah manuver karena risiko episode vertigo singkat.',
  },
  // 36
  {
    topic: 'Gangguan Pendengaran Akibat Trauma Akustik Akut (Ledakan Petasan / Senjata Api)',
    v: 'Laki-laki 23 tahun datang 4 jam setelah sebuah petasan besar meledak sangat dekat dengan telinga kirinya. Ia langsung merasa telinga kiri berdengung sangat nyaring dan pendengarannya turun tajam (sakit ringan). Otoskopi: membran timpani masih utuh tampak sedikit hiperemis di sekitar maleus, tes garpu tala menunjukkan pola SNHL kiri (trauma akustik akut). Penanganan dini terbaik di IGD adalah?',
    o: [
      'Berikan tetes telinga neomisin tiga kali sehari',
      'Lakukan tindakan miringotomi membran timpani',
      'Istirahat bising, audiometri segera & Steroid oral',
      'Spuling air hangat bertekanan ke telinga kiri',
      'Suntikan gentamisin intramuskular selama 3 hari',
    ],
    c: 2,
    e: 'Trauma akustik akut (ledakan impuls tunggal > 130–140 dB) menyebabkan kerusakan mekanis dan metabolik sel rambut koklea (Temporary/Permanent Threshold Shift); terapi steroid dini dan proteksi bising memberikan peluang terbaik pemulihan sebagian ambang dengar.',
  },
  // 37
  {
    topic: 'Tuli Konduktif Kongenital vs SNHL pada Bayi: Penilaian Rantai Osikula & Telinga Dalam',
    v: 'Seorang anak usia 4 tahun datang dengan tuli konduktif berat unilateral kanan (ABG 55 dB) namun memiliki daun telinga, liang telinga, dan membran timpani yang sepenuhnya NORMAL utuh tanpa riwayat trauma maupun OMA/OME berulang sama sekali. Jika pencitraan CT scan tulang temporal dilakukan oleh Sp.THT, kelainan kongenital terisolasi paling mungkin di balik membran timpani utuh tersebut adalah?',
    o: [
      'Penyakit Meniere unilateral',
      'Presbikusis senilis dini',
      'Otomikosis jamur kongenital',
      'Fiksasi stapes kongenital',
      'NIHL akibat suara mainan',
    ],
    c: 3,
    e: 'Tuli konduktif maksimal sejak kecil dengan MT utuh normal tanpa riwayat infeksi/trauma/riwayat keluarga otosklerosis dewasa mengarah pada anomali kongenital osikula (fiksasi kaki stapes kongenital atau aplasia rantai tulang pendengaran).',
  },
  // 38
  {
    topic: 'Pemeriksaan Fungsi Vestibular Objektif: Tes Kalori (COWS) & VNG',
    v: 'Dalam pemeriksaan laboratorium keseimbangan (Videonistagmografi / Tes Kalori Bitermal) pada telinga dengan membran timpani utuh, air atau udara dingin (30°C) dan hangat (44°C) dialirkan bergantian ke masing-masing liang telinga untuk menguji respon kanalis semisirkularis horizontalis. Arah fase cepat nistagmus fisiologis normal yang mengikuti mnemonik klasik "COWS" adalah?',
    o: [
      'Tes kalori berfungsi menilai kelenturan membran timpani',
      'Air dingin membuat kelopak mata berhenti berkedip 1 jam',
      'COWS (Cold Opposite, Warm Same); nol = kelemahan labirin',
      'Prinsip CSWO (Cold Same, Warm Opposite) pada telinga normal',
      'Kedua suhu selalu memicu nistagmus arah vertikal ke atas',
    ],
    c: 2,
    e: 'Mnemonik COWS merujuk pada arah FASE CEPAT (fast phase, arah definisi klinis nistagmus!) pada telinga normal: Cold Opposite, Warm Same; hilangnya respons kalori unilateral ("canal paresis") membuktikan hipofungsi vestibular perifer sisi tersebut.',
  },
  // 39
  {
    topic: 'Efek Berbahaya Aspirin / Salisilat Dosis Tinggi Pada Pendengaran (Tinitus Reversibel)',
    v: 'Seorang pasien reumatoid artritis yang mengonsumsi Aspirin dosis sangat tinggi (4–5 gram/hari) selama 1 minggu datang mengeluh kedua telinganya mendadak berdengung nyaring (tinitus bilateral) dan pendengaran agak berkurang. Bagaimana prognosis gangguan koklea akibat salisilat dibandingkan aminoglikosida atau sisplatin?',
    o: [
      'Seluruh sel rambut mati permanen 100% dan tidak pernah bisa pulih meski obat dihentikan',
      'Hanya membaik jika dilakukan stapedektomi',
      'Ototoksisitas akibat salisilat/aspirin umumnya BERSIFAT reversibel',
      'Disebabkan oleh infeksi jamur',
      'Selalu berlanjut menjadi kolesteatoma',
    ],
    c: 2,
    e: 'Berbeda dengan aminoglikosida dan sisplatin yang merusak struktur sel rambut koklea secara ireversibel, ototoksisitas salisilat (mengganggu elektromotilitas sel rambut luar secara biokimiawi) dan diuretik loop tunggal umumnya reversibel pasca-penghentian obat.',
  },
  // 40
  {
    topic: 'Penyakit Autoimun Telinga Dalam (AIED — Tuli Sensorineural Progresif Cepat Bilateral)',
    v: 'Perempuan 34 tahun dengan riwayat artritis reumatoid/penyakit autoimun datang karena pendengaran KEDUA telinganya turun sangat cepat dalam kurun waktu 6 minggu (terlalu lambat untuk SSNHL < 72 jam, namun terlalu cepat untuk presbikusis yang bertahun-tahun!), disertai rasa penuh dan sedikit goyah. Audiometri memastikan SNHL bilateral progresif cepat, MRI otak menyingkirkan tumor. Kondisi jarang namun sangat responsif terhadap terapi imunologis ini adalah?',
    o: [
      'Presbikusis dini',
      'Otosklerosis murni',
      'BPPV bilateral',
      'NIHL',
      'Autoimmune Inner Ear Disease',
    ],
    c: 4,
    e: 'AIED dicurigai kuat pada penurunan SNHL bilateral progresif subakut (minggu–bulan, di antara SSNHL dan presbikusis) terutama pada wanita usia muda-paruh baya dengan penyakit autoimun sistemik; uji respons steroid dini sangat krusial.',
  },
  // 41
  {
    topic: 'Dehisensi Kanalis Semisirkularis Superior (Superior Canal Dehiscence Syndrome / SCDS)',
    v: 'Laki-laki 37 tahun datang dengan keluhan sangat aneh: ia bisa mendengar suara detak bola matanya sendiri bergerak maupun suara langkah kakinya beresonansi sangat keras di kepala ("autophony / bone conduction hyperacusis"), dan setiap kali mendengar suara keras atau meniup hidung/mengejan langsung mengalami vertigo sekejap dengan mata bergerak vertikal-torsional ("Tullio phenomenon & Hennebert sign"). Audiometri tampak seolah ada air-bone gap palsu frekuensi rendah dengan refleks stapedius tetap ADA normal, dan CT tulang temporal resolusi tinggi menunjukkan penipisan/lubang atap tulang di atas kanalis semisirkularis superior! Diagnosisnya adalah?',
    o: [
      'Dehisensi kanalis superior',
      'Neuritis vestibularis viral',
      'Otosklerosis klasik bilateral',
      'Sumbatan serumen obturan MAE',
      'BPPV kanalis posterior kanan',
    ],
    c: 0,
    e: 'SCDS menciptakan "third mobile window" di telinga dalam: khas ditandai autofoni suara internal tubuh (detak jantung/gerakan mata), vertigo akibat suara keras (Tullio) atau tekanan (Hennebert), ABG frekuensi rendah dengan BC supranormal (< 0 dB) dan refleks stapedius utuh.',
  },
  // 42
  {
    topic: 'Refleks Akustik / Stapedius: Pembeda Otosklerosis vs Putus Osikula vs Penyakit Koklea',
    v: 'Dalam timpanometri dan audiologi objektif, pemeriksaan Refleks Akustik (kontraksi otot stapedius sebagai respons suara keras melindungi telinga dalam) sangat membantu menyingkirkan kelainan konduktif. Pada pasien Otosklerosis (tulang stapes terfiksasi membatu), bagaimana hasil pemeriksaan Refleks Akustik pada telinga yang sakit?',
    o: [
      'Refleks akustik hilang / ABSEN',
      'Refleks akustik normal pada semua kondisi tuli konduktif 60 dB',
      'Hanya berubah warna pada otoskop',
      'Refleks akustik sangat menguat berlipat ganda',
      'Berhubungan dengan pupil mata',
    ],
    c: 0,
    e: 'Lengkung refleks akustik melibatkan n. VIII → nukleus koklearis → kompleks olivarius superior → n. VII → m. stapedius; pada tuli konduktif/otosklerosis/dislokasi osikula atau paresis n. VII proksimal, refleks stapedius menghilang.',
  },
  // 43
  {
    topic: 'Efek Berbahaya Penggunaan Cotton Bud Saat Membersihkan Telinga',
    v: 'Pasien datang mengeluh telinga mendadak tuli penuh setelah ia mencoba membersihkan sendiri serumen dengan cotton bud kapas. Edukasi anatomi-fisiologis telinga yang paling tepat mengenai mekanisme pembersihan diri (self-cleaning) liang telinga luar adalah?',
    o: [
      'Pemakaian cotton bud merangsang pertumbuhan tulang pendengaran baru',
      'Migrasi epitel alami keluar; cotton bud picu impaksi/trauma MT',
      'Serumen diproduksi langsung oleh otak sehingga harus disedot tiap minggu',
      'Serumen adalah nanah infeksi yang wajib dibersihkan total dengan alkohol',
      'Setiap orang wajib membersihkan dekat gendang telinga dengan korek tiap hari',
    ],
    c: 1,
    e: 'Kelenjar serumen hanya berada di 1/3 luar MAE dan berfungsi melumasi, mengasamkan pH, serta memerangkap debu/bakteri; migrasi epitel alami membawa serumen keluar sehingga pembersihan cukup menyeka daun telinga dan muara luar saja.',
  },
  // 44
  {
    topic: 'Vertigo Servikogenik vs Arteriosklerosis Vertebrobasilar (TIA Posterior)',
    v: 'Kakek 67 tahun dengan hipertensi, diabetes, dan kolesterol tinggi datang dengan riwayat sudah 3 kali dalam 2 minggu terakhir mengalami episode pusing berputar mendadak selama 10 menit setiap kali menoleh atau mendongak, disertai penglihatan mendadak buram gelap sesaat di kedua mata (hemianopsia/amaurosis bilateral), bicara cadel (disartria), dan lemas di kedua tungkai hingga hampir jatuh ("drop attack") lalu pulih lagi dalam < 1 jam! Kemungkinan vaskular sentral kritis yang wajib segera dievaluasi adalah?',
    o: [
      'Otomikosis berat',
      'BPPV kanalis posterior jinak biasa',
      'Penyakit Meniere bilateral',
      'Serumen obturan',
      'Insufisiensi Vertebrobasilar',
    ],
    c: 4,
    e: 'Episode vertigo singkat berulang pada lansia berfaktor risiko vaskular yang disertai gejala batang otak/oksipital sesaat (diplopia, disartria, kebutaan sesaat, drop attacks, kebas perioral) adalah TIA sirkulasi posterior (vertebrobasilar) yang mendahului stroke fatal jika diabaikan.',
  },
  // 45
  {
    topic: 'Benda Asing / Tuli Akibat Fistula Labirin Akut Pasca Stapedektomi vs OMSK',
    v: 'Dua hari setelah operasi Stapedektomi untuk otosklerosis (atau setelah mengalami OMA/trauma), pasien mengeluh pusing hebat saat mengunyah atau mendengar suara keras, dan pada tes Weber garpu tala yang SEBELUMNYA ber-lateralisasi ke telinga operasi (tuli konduktif), kini mendadak ber-lateralisasi menjauh ke telinga kontralateral yang sehat! Pergeseran arah Weber tersebut menandakan komplikasi serius apa pada telinga yang dioperasi?',
    o: [
      'Tumbuhnya gumpalan serumen baru pada sisi yang sehat',
      'Respons pascastapedektomi yang normal pada 100% pasien',
      'SNHL profound mendadak telinga operasi (dead ear)',
      'Kesembuhan sempurna pendengaran telinga yang dioperasi',
      'Pembentukan plak timpanosklerosis jinak di pars tensa',
    ],
    c: 2,
    e: 'Dalam pemantauan pascaoperasi telinga tengah (timpanoplasti/stapedektomi), Weber yang tiba-tiba berbalik dari sisi dioperasi menuju sisi sehat merupakan tanda bahaya klasik kerusakan koklea/labirin (SNHL iatrogenik/labirinitis).',
  },
  // 46
  {
    topic: 'Perbedaan Tes Schwabach Memanjang vs Memendek',
    v: 'Dalam pemeriksaan tes garpu tala Schwabach, dokter menggetarkan garpu tala 512 Hz, menempelkan pangkalnya di prosesus mastoideus pasien hingga pasien tidak mendengar lagi, lalu dokter segera memindahkan garpu tala ke prosesus mastoideusnya sendiri (dengan syarat pendengaran dokter normal!). Jika pasien masih terus mendengar dengungan saat dokter sudah tidak mendengar lagi ("memanjang"), hal itu terjadi pada?',
    o: [
      'Presbikusis berat',
      'Tuli Konduktif',
      'Pendengaran normal sempurna tanpa gangguan',
      'Tuli saraf akibat cisplatin',
      'Tuli Sensorineural (SNHL)',
    ],
    c: 1,
    e: 'Tes Schwabach membandingkan hantaran tulang (BC) pasien dengan pemeriksa normal: Memanjang = Tuli Konduktif (tangan/telinga luar tersumbat memblok suara bising lingkungan sehingga pasien mendengar BC lebih lama); Memendek = Tuli Sensorineural (kerusakan koklea/saraf).',
  },
  // 47
  {
    topic: 'Keracunan Karbon Monoksida / Hipoksia & Gangguan Pendengaran Sentral',
    v: 'Berbeda dengan gangguan telinga luar, tengah, atau koklea, pasien pasca-stroke korteks auditorik lobus temporalis bilateral (atau lesi jaras pendengaran sentral) mengalami kondisi di mana audiometri nada murni dan OAE-nya tampak cukup baik tetapi pasien sama sekali tidak mampu mengenali makna kata ucapan ataupun suara lingkungan di sekitarnya meski mendengar ada bunyi. Kondisi neurologis-audiologis sentral ini disebut?',
    o: [
      'Serumen obturan bilateral',
      'Tuli konduktif murni',
      'Vertigo posisional BPPV',
      'Otosklerosis stapes',
      'Tuli Kortikal / Agnosia',
    ],
    c: 4,
    e: 'Pada gangguan pendengaran sentral/kortikal (lesi bilateral korteks auditorik primer di girus temporalis superior/Heschl), refleks batang otak (OAE/BERA) masih utuh tetapi persepsi atau pemahaman suara ucapan dan lingkungan terganggu.',
  },
  // 48
  {
    topic: 'Kegunaan Pemberian Diuretik Tiazid vs Asetazolamid & Betahistin pada Meniere',
    v: 'Pada pasien Penyakit Meniere yang sudah patuh menjalani diet rendah garam ketat namun masih mengalami serangan vertigo fluktuatif setiap bulan, dokter memberikan terapi pemeliharaan farmakologi kombinasi. Mekanisme kerja obat Betahistin yang sering diresepkan di Asia/Eropa serta diuretik pada Penyakit Meniere adalah?',
    o: [
      'Betahistin tingkatkan aliran koklea; Diuretik kurangi endolimf',
      'Betahistin menghancurkan kristal otokonia kanalis posterior',
      'Keduanya mengencerkan sumbatan serumen liang telinga luar',
      'Membunuh seluruh sel rambut koklea dengan gentamisin oral',
      'Keduanya melebarkan tuba Eustachius untuk keluarkan nanah',
    ],
    c: 0,
    e: 'Terapi medis rumatan Penyakit Meniere menggabungkan modifikasi gaya hidup (rendah garam, cukup hidrasi merata, hindari kafein/stres) dengan betahistin dan/atau diuretik; bila gagal berat berulang baru dipertimbangkan steroid intratimpanik atau ablasi gentamisin intratimpanik selektif.',
  },
  // 49
  {
    topic: 'Skrining Toksisitas Pendengaran pada Pasien TB Resisten Obat (TB-RO)',
    v: 'Pasien laki-laki 35 tahun mendapat rejimen pengobatan TB-RO yang masih mengandung suntikan aminoglikosida Kanamisin/Amikasin (bila belum memakai rejimen oral BPaLM penuh). Pada bulan ke-3 pengobatan ia mengeluh telinga mulai berdengung halus dan pemeriksaan audiometri rutin berkala menunjukkan ambang dengar di frekuensi 6.000–8.000 Hz turun 25 dB dari garis dasar sebelum terapi. Keputusan klinis paling bijaksana adalah?',
    o: [
      'Tambahkan diuretik furosemid IV agar kanamisin cepat keluar',
      'Abaikan keluhan dan tetap suntikkan kanamisin sampai tuli total',
      'Ototoksisitas subklinis dini; konsul stop/ganti kanamisin',
      'Hentikan semua obat TB selamanya tanpa regimen pengganti oral',
      'Berikan tetes telinga hidrogen peroksida 3% setiap pagi hari',
    ],
    c: 2,
    e: 'Ototoksisitas aminoglikosida selalu merusak sel rambut luar daerah basal koklea terlebih dahulu (frekuensi sangat tinggi 4.000–8.000 Hz sebelum mengenai frekuensi bicara); pemantauan audiometri baseline dan bulanan memungkinkan penghentian obat sebelum kerusakan mengenai frekuensi percakapan.',
  },
  // 50
  {
    topic: 'Edukasi Pemilihan & Adaptasi Alat Bantu Dengar (ABD) pada Pasien Presbikusis',
    v: 'Kakek 74 tahun penderita presbikusis sedang-berat akhirnya setuju membeli Alat Bantu Dengar (ABD), tetapi 1 minggu kemudian ia mengembalikan ABD tersebut ke laci karena mengeluh "suara piring, kipas angin, dan jalanan terasa terlalu bising berisik dan suara saya sendiri terdengar aneh!". Konseling rehabilitasi auditorik terpenting agar pasien berhasil memakai ABD adalah?',
    o: [
      'Memang ABD tidak berguna untuk presbikusis, langsung buang saja ke tempat sampah',
      'Ganti penggunaan ABD dengan tetes telinga antibiotik setiap pagi dan malam',
      'Otak butuh adaptasi 4–8 mgg; pakai bertahap, fitting ulang & binaural',
      'Suruh kakek memutar volume ABD hingga maksimal 100% langsung di pasar ramai',
      'Lakukan tindakan miringotomi membran timpani terlebih dahulu sebelum pakai ABD',
    ],
    c: 2,
    e: 'Keberhasilan rehabilitasi ABD memerlukan fitting terkalibrasi sesuai pola audiogram (penguatan khusus frekuensi tinggi pada presbikusis, bukan amplifikasi seragam murah!) dan periode aklimatisasi bertahap selama beberapa minggu disertai konseling keluarga.',
  },
];

export const THT_P3_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `tht-p3-${String(idx + 1).padStart(2, '0')}`,
  department: `THT (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
