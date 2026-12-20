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
    topic: 'Nyeri Kepala Tegang (Tension-Type Headache / TTH)',
    v: 'Perempuan 30 tahun karyawan kantor mengeluh nyeri kepala tumpul di seluruh kepala terutama bagian dahi hingga tengkuk terasa seperti diikat pita atau ditekan beban berat secara bilateral (intensitas ringan-sedang, tidak berdenyut, tidak diperberat aktivitas naik tangga), muncul sore hari saat lembur sejak beberapa minggu tanpa mual hebat, muntah, maupun fotofobia dan fonofobia bersamaan. Terapi abortif akut lini pertama adalah?',
    o: [
      'Analgesik sederhana + relaksasi otot',
      'Kortikosteroid prednison dosis tinggi',
      'Sumatriptan injeksi dan oksigen 100%',
      'Karbamazepin dosis 3 × 200 mg',
      'Tindakan operasi kraniotomi dekompresi',
    ],
    c: 0,
    e: 'Tension-type headache (TTH) merupakan nyeri kepala primer tersering: bilateral, rasa tertekan/mengikat (pressing/tightening), intensitas ringan-sedang, tidak memberat oleh aktivitas rutin, tanpa mual/muntah; terapi akutnya OAINS atau parasetamol (profilaksis bila kronis: Amitriptilin).',
  },
  // 2
  {
    topic: 'Migrain Tanpa Aura & Dengan Aura',
    v: 'Perempuan 27 tahun mengeluh serangan nyeri kepala berdenyut hebat di satu sisi kepala (unilateral) berlangsung 8–24 jam yang sangat memburuk bila berjalan naik tangga, disertai mual, muntah, serta sangat terganggu oleh cahaya terang (fotofobia) dan suara bising (fonofobia) sehingga harus berbaring di kamar gelap. Sebelum nyeri kepala muncul, ia sering melihat garis cahaya zig-zag berkilau menyebar di lapang pandang selama 20 menit (aura visual). Terapi abortif spesifik lini pertama pada serangan sedang-berat adalah?',
    o: [
      'Golongan Triptan',
      'Verapamil dosis tinggi saat serangan',
      'Opioid morfin sebagai pilihan pertama rutin',
      'Antibiotik amoksisilin',
      'Oksigen 100% 15 L/menit saja',
    ],
    c: 0,
    e: 'Migrain ditandai nyeri berdenyut unilateral (bisa bilateral), durasi 4–72 jam, intensitas sedang-berat diperparah aktivitas fisik, disertai mual/muntah atau fotofobia+fonofobia; serangan sedang-berat diterapi spesifik dengan Triptan (agonis 5-HT1B/1D) atau Gepant.',
  },
  // 3
  {
    topic: 'Terapi Profilaksis Migrain',
    v: 'Seorang pasien perempuan 29 tahun mengalami serangan migrain berat sebanyak 7–8 hari setiap bulan yang sering membuatnya absen bekerja meski sudah mengonsumsi sumatriptan saat serangan. Untuk menurunkan frekuensi dan keparahan serangan migrain, golongan obat profilaksis migrain harian yang terbukti efektif meliputi?',
    o: [
      'Ergotamin tartrat diminum setiap hari',
      'Beta bloker, Antidepresan, Topiramat',
      'Sumatriptan diminum tiap hari sebagai profilaksis',
      'Kortikosteroid deksametason setiap pagi',
      'Analgetik opioid kodein dikonsumsi harian',
    ],
    c: 1,
    e: 'Indikasi profilaksis migrain: serangan ≥ 4 hari/bulan atau mengganggu aktivitas/kontraindikasi obat akut. Pilihan utamanya Propranolol (hindari pada asma), Amitriptilin (ideal bila ada insomnia/TTH), Topiramat, atau anti-CGRP; ingat triptan tidak dipakai sebagai profilaksis harian karena memicu MOH.',
  },
  // 4
  {
    topic: 'Nyeri Kepala Klaster (Cluster Headache)',
    v: 'Laki-laki 36 tahun perokok berat datang karena setiap malam tepat pukul 02.00 dini hari sejak 2 minggu terakhir ia terbangun akibat nyeri kepala menusuk-bor yang SANGAT HEBAT di belakang mata kanan berlangsung sekitar 45–60 menit, membuatnya gelisah mondar-mandir tak bisa diam. Saat serangan mata kanan tampak merah berair (injeksi konjungtiva, lakrimasi), hidung kanan tersumbat/berair, dan kelopak mata kanan sedikit turun (ptosis/miosis). Terapi ABORTIF akut paling efektif di IGD adalah?',
    o: [
      'Oksigen 100% / Sumatriptan',
      'Analgetik ibuprofen oral dosis tunggal',
      'Karbamazepin sebagai pereda akut 15 menit',
      'Tindakan pungsi lumbal diagnostik cito',
      'Parasetamol 500 mg tablet oral saja',
    ],
    c: 0,
    e: 'Cluster headache (nyeri kepala trigeminal otonom pada pria perokok) ditandai nyeri periorbital unilateral ekstrem durasi 15–180 menit disertai gejala otonom ipsilateral dan agitasi/gelisah. Terapi abortif lini pertama adalah Oksigen 100% high-flow (12–15 L/menit) + Sumatriptan subkutan; profilaksis pilihan utamanya Verapamil (atau steroid jangka pendek sebagai bridge).',
  },
  // 5
  {
    topic: 'Red Flags Nyeri Kepala ("SNOOP4")',
    v: 'Manakah pasien dengan keluhan sakit kepala berikut yang memiliki tanda bahaya ("red flag") paling kuat sehingga WAJIB segera menjalani pencitraan otak (CT/MRI kepala) dan evaluasi organik sebelum mendiagnosis nyeri kepala primer?',
    o: [
      'Mahasiswa 21 tahun sakit kepala tegang ringan saat ujian',
      'Migrain aura visual tipikal selama 10 tahun tak berubah',
      'Wanita 24 tahun nyeri berdenyut berulang sejak usia 17 tahun',
      'Pasien TTH yang sembuh total dalam 1 jam setelah tidur',
      'Laki-laki 60 thn sakit kepala baru progresif + papiledema',
    ],
    c: 4,
    e: 'Akronim SNOOP4 untuk red flags nyeri kepala: Systemic symptoms (demam/BB turun/kanker/HIV), Neurologic deficit/papiledema, Onset thunderclap mendadak, Older age (> 50 tahun awitan baru), Pattern change/progresif/tercetus valsava/posisional.',
  },
  // 6
  {
    topic: 'Arteritis Sel Raksasa (Giant Cell Arteritis / Arteritis Temporalis)',
    v: 'Perempuan 69 tahun mengeluh nyeri kepala baru di pelipis kanan sejak 3 minggu, kulit kepala nyeri saat menyisir rambut, rahang terasa pegal lelah saat mengunyah makanan (jaw claudication), nyeri bahu-panggul pagi hari (polimialgia reumatika), dan laju endap darah (LED) 98 mm/jam. Arteri temporalis kanan teraba menebal dan nyeri tekan. Langkah tindakan segera yang WAJIB langsung diberikan sebelum menunggu hasil biopsi arteri temporalis agar pasien tidak mengalami kebutaan permanen adalah?',
    o: [
      'Berikan antibiotik spektrum luas intravena',
      'Steroid tinggi + biopsi temporalis',
      'Berikan antikonvulsan karbamazepin oral',
      'Berikan obat migrain sumatriptan oral saja',
      'Tunggu hasil biopsi 2 minggu sebelum beri obat',
    ],
    c: 1,
    e: 'Giant Cell Arteritis pada usia > 50 tahun (LED/CRP tinggi, nyeri pelipis, jaw claudication) berisiko tinggi menimbulkan kebutaan ireversibel akibat neuropati optik iskemik anterior (AION); steroid dosis tinggi wajib dimulai SEGERA sebelum biopsi karena biopsi tetap positif hingga 1–2 minggu pasca steroid.',
  },
  // 7
  {
    topic: 'Neuralgia Trigeminal (Tic Douloureux)',
    v: 'Perempuan 55 tahun mengeluh nyeri wajah kanan bawah-pipi yang terasa seperti tersengat listrik sangat tajam dan menyayat, hanya berlangsung beberapa detik hingga < 2 menit per kali namun berulang berkali-kali dalam sehari. Nyeri sangat mudah terpicu oleh sentuhan ringan saat menyikat gigi, mencuci muka, mengunyah, atau terkena angin kipas. Obat lini pertama paling spesifik adalah?',
    o: [
      'Kortikosteroid prednison oral',
      'Analgetik ibuprofen 400 mg',
      'Inhalasi oksigen 100% tinggi',
      'Karbamazepin (blok N. V)',
      'Sumatriptan agonis serotonin',
    ],
    c: 3,
    e: 'Neuralgia trigeminal (umumnya akibat kompresi vaskular arteri serebelaris superior pada akar N. V; bila muncul pada dewasa muda bilateral curigai Sklerosis Multipel!) menghasilkan nyeri paroksismal seperti setrum di cabang V2/V3 dengan trigger zones; lini pertamanya Karbamazepin atau Okskarbazepin.',
  },
  // 8
  {
    topic: 'Bell Palsy vs Stroke Sentral pada Wajah (N. VII)',
    v: 'Laki-laki 34 tahun bangun pagi mendapati mulutnya mencong ke kiri, tidak bisa bersiul, makanan sering terselip di pipi kanan, dan MATA KANANNYA TIDAK BISA MENUTUP RAPAT disertai dahi kanan tidak bisa berkerut saat disuruh mengangkat alis, tanpa kelemahan lengan maupun tungkai. Tiga hari lalu ia sempat kehujanan/terpapar AC dingin. Diagnosis dan terapi farmakologis lini pertama dalam ≤ 72 jam onset adalah?',
    o: [
      'Bell Palsy; steroid oral + proteksi kornea',
      'Miastenia gravis; terapi piridostigmin',
      'Tumor parotis ganas langsung radiasi',
      'Neuralgia trigeminal; karbamazepin saja',
      'Stroke iskemik kiri; berikan Aspirin saja',
    ],
    c: 0,
    e: 'Lesi LMN N. VII (Bell palsy) melumpuhkan otot wajah ipsilateral BAIK bagian atas (dahi tak berkerut, lagophthalmos) maupun bawah, sedangkan lesi UMN sentral (stroke) hanya melumpuhkan wajah bawah kontralateral (dahi tetap simetris karena persarafan korteks bilateral). Prednison dalam 72 jam pertama meningkatkan pemulihan sempurna secara signifikan (asiklovir/valasiklovir tambahan opsional bila berat).',
  },
  // 9
  {
    topic: 'Sindrom Ramsay Hunt (Herpes Zoster Oticus)',
    v: 'Laki-laki 48 tahun datang dengan kelumpuhan wajah kanan tipe perifer berat (dahi dan mulut kanan lumpuh), nyeri telinga kanan sangat hebat, vertigo/penurunan pendengaran, dan ditemukan gerombolan vesikel eritematosa berisi cairan jernih di dalam liang telinga luar (concha aurikula) serta langit-langit mulut sisi kanan. Etiologi dan terapinya adalah?',
    o: [
      'Neuralgia trigeminal; karbamazepin oral',
      'Bell palsy idiopatik; kortikosteroid saja',
      'Stroke batang otak pons; berikan aspirin',
      'Reaktivasi VZV; Antivirus + Steroid oral',
      'Otitis eksterna bakterial; tetes kloramfenikol',
    ],
    c: 3,
    e: 'Sindrom Ramsay Hunt terjadi akibat reaktivasi VZV di ganglion genikulatum N. VII (dapat pula mengenai N. VIII menyebabkan vertigo/tinitus/tuli); vesikel di daun telinga/liang telinga + parese N. VII LMN berat membutuhkan kombinasi antivirus dosis zoster + kortikosteroid segera.',
  },
  // 10
  {
    topic: 'Vertigo Perifer (BPPV) vs Vertigo Sentral',
    v: 'Perempuan 42 tahun mengeluh pusing berputar sangat hebat namun hanya berlangsung singkat (< 30–60 detik) setiap kali ia berubah posisi kepala mendadak, seperti bangun dari tidur atau menoleh ke kanan di ranjang, disertai mual tanpa gangguan pendengaran maupun kelumpuhan/pelo. Uji provokasi Dix-Hallpike menunjukkan nistagmus rotatoar-upbeating yang muncul setelah masa laten beberapa detik dan mereda bila diulang (fatigable). Diagnosis dan terapi kuratif paling efektif tanpa ketergantungan obat jangka panjang adalah?',
    o: [
      'Migrain vestibular; sumatriptan subkutan',
      'Penyakit Meniere kronis; diuretik furosemid',
      'Stroke serebelum akut; terapi rTPA segera',
      'Neuritis vestibularis; prednison dosis tinggi',
      'BPPV kanalis posterior; manuver Epley',
    ],
    c: 4,
    e: 'BPPV (otokonia terlepas masuk ke kanalis semisirkularis, 85–90% kanalis posterior) menyebabkan vertigo episodik sangat singkat (< 1 menit) dipicu perubahan posisi kepala; dikonfirmasi uji Dix-Hallpike dan disembuhkan langsung dengan manuver reposisi kanalit Epley.',
  },
  // 11
  {
    topic: 'Penyakit Meniere',
    v: 'Laki-laki 40 tahun mengeluh serangan vertigo berputar hebat berulang yang berlangsung 1–4 jam per episode, disertai rasa penuh/tertekan di telinga kiri, telinga kiri berdenging keras (tinitus nada rendah), dan penurunan pendengaran sensorineural berfluktuasi terutama pada frekuensi rendah di telinga kiri. Patofisiologi dan tata laksana rumatan jangka panjangnya adalah?',
    o: [
      'BPPV kanalis horizontal bilateral kronis',
      'Massa tumor batang otak; terapi radioterapi',
      'Infeksi bakteri telinga tengah; amoksisilin 7 hari',
      'Hidrops endolimfatik; diet rendah garam & betahistin',
      'Kanalolitiasis posterior; lakukan manuver Epley',
    ],
    c: 3,
    e: 'Trias/Tetrad Penyakit Meniere akibat hidrops endolimfe: serangan vertigo spontan 20 menit–12 jam, tuli sensorineural berfluktuasi, tinitus, dan sensasi penuh di telinga (aural fullness).',
  },
  // 12
  {
    topic: 'Neuritis Vestibularis vs Labirintis',
    v: 'Laki-laki 33 tahun pasca batuk pilek virus 1 minggu lalu mendadak mengalami vertigo berputar hebat terus-menerus selama 2 hari disertai mual muntah berat dan nistagmus horizontal searah tanpa gangguan pendengaran maupun tinitus sama sekali. Uji Head Impulse Test (HIT) positif menunjukkan sakade korektif saat kepala diputar ke arah telinga yang sakit (dan tanpa tanda fokal batang otak lain). Diagnosisnya adalah?',
    o: [
      'Stroke serebelum',
      'BPPV',
      'Neuritis vestibularis',
      'Neuralgia trigeminal',
      'Penyakit Meniere',
    ],
    c: 2,
    e: 'Neuritis vestibularis (inflamasi pasca-viral saraf vestibularis) menimbulkan vertigo akut berkepanjangan (berhari-hari) tanpa gangguan pendengaran dan HINTS exam mengarah perifer (Head Impulse Test abnormal/sakade positif, nistagmus satu arah, tanpa skew deviation); diterapi kortikosteroid jangka pendek + antiemetik/vestibular supresan maksimal 3 hari lalu rehabilitasi vestibular.',
  },
  // 13
  {
    topic: 'Pemeriksaan HINTS pada Sindrom Vestibular Akut (Membedakan Stroke Serebelum)',
    v: 'Seorang pasien lansia hipertensi dan DM datang dengan vertigo hebat menetap terus-menerus sejak 12 jam lalu, muntah, dan berjalan sangat sempoyongan tidak bisa berdiri sendiri tanpa bantuan. Dokter melakukan pemeriksaan bedside HINTS (Head Impulse, Nystagmus, Test of Skew). Temuan manakah pada pemeriksaan HINTS yang SANGAT MENCURIGAKAN ke arah VERTIGO SENTRAL (Stroke Serebelum / Batang Otak) dan bukan neuritis vestibularis?',
    o: [
      'Keluhan berkeringat dingin sebentar saat berdiri',
      'Vertigo singkat 10 detik saat menoleh di tempat tidur',
      'Tuli konduktif unilateral akibat sumbatan serumen',
      'HIT abnormal, nistagmus satu arah, tanpa skew deviation',
      'HIT normal, nistagmus ubah arah, atau Skew Deviation',
    ],
    c: 4,
    e: 'Ingat akronim INFARCT untuk vertigo sentral pada HINTS: Impulse Normal, Fast-phase Alternating (nistagmus dua arah), or Refixation on Cover Test (Skew deviation +) — salah satu saja ada menunjukkan lesi sentral (stroke fosa posterior) dengan sensitivitas melebihi MRI dini < 24 jam!',
  },
  // 14
  {
    topic: 'Hipertensi Intrakranial Idiopatik (Pseudotumor Serebri)',
    v: 'Perempuan 25 tahun dengan obesitas (IMT 35 kg/m²) atau pengguna retinoid/isotretinoin/tetrasiklin mengeluh sakit kepala harian memburuk di pagi hari dan saat batuk, disertai pandangan kabur sejenak saat berubah posisi (transient visual obscurations) dan diplopia horisontal (parese N. VI palsu). Funduskopi menunjukkan papiledema bilateral berat. CT/MRI dan MR venografi otak NORMAL sempurna (tanpa massa, tanpa hidrosefalus, tanpa trombosis sinus), dan tekanan pembukaan pungsi lumbal mencapai 340 mmH₂O dengan komposisi LCS normal. Terapi utama lini pertamanya adalah?',
    o: [
      'Operasi kraniektomi dekompresi hari ke-1',
      'Turun BB + Asetazolamid',
      'Pemberian antibiotik spektrum luas IV',
      'Obat sumatriptan diminum rutin harian',
      'Deksametason dosis tinggi jangka panjang',
    ],
    c: 1,
    e: 'Idiopathic Intracranial Hypertension (Pseudotumor Cerebri) khas pada wanita usia subur dengan obesitas; terapi lini pertamanya menurunkan BB dan Asetazolamid untuk menyelamatkan nervus optikus dari atrofi kebutaan (bila penglihatan terancam berat dilakukan fenestrasi selubung N. II atau VP/LP shunt).',
  },
  // 15
  {
    topic: 'Medication-Overuse Headache (MOH / Nyeri Kepala Akibat Pemakaian Obat Berlebih)',
    v: 'Perempuan 38 tahun penderita migrain kronis mengeluh sakit kepalanya kini muncul hampir setiap hari (> 15 hari/bulan) selama 5 bulan terakhir sehingga ia mengonsumsi tablet kombinasi analgesik-kafein atau triptan hampir setiap hari (> 15 hari/bulan untuk analgesik biasa, atau ≥ 10 hari/bulan untuk triptan/opioid), namun nyeri selalu kambuh begitu efek obat habis. Diagnosis dan langkah terapi terpenting adalah?',
    o: [
      'Arteritis temporalis; kortikosteroid pulse',
      'Naikkan frekuensi analgesik kombinasi 6× sehari',
      'MOH; hentikan analgetik akut + mulai profilaksis',
      'Neuralgia trigeminal; terapi karbamazepin',
      'Tindakan operasi reseksi tumor otak primer',
    ],
    c: 2,
    e: 'Penggunaan berlebih obat sakit kepala akut (≥ 10 hari/bulan triptan/opioid/kombinasi atau ≥ 15 hari/bulan OAINS/parasetamol selama > 3 bulan) memicu siklus MOH; terapi definitifnya penghentian obat pencetus disertai terapi jembatan dan profilaksis migrain.',
  },
  // 16
  {
    topic: 'Kelumpuhan Saraf Kranial III (Okulomotorius): "Pupil-Sparing" vs "Blown Pupil"',
    v: 'Pasien A (64 tahun penderita DM tipe 2 lama) datang tiba-tiba dengan ptosis kanan, mata kanan bergeser ke bawah-luar, dan diplopia, NAMUN ukuran serta refleks cahaya pupil kanan tetap NORMAL ("pupil-sparing N. III palsy"). Pasien B (38 tahun) mengalami kelumpuhan N. III kanan serupa DISERTAI pupil kanan berdilatasi lebar 7 mm dan tidak bereaksi terhadap cahaya ("pupil-involving / blown pupil"). Perbedaan diagnostik kritis antara kedua pasien tersebut adalah?',
    o: [
      'Pasien A wajib segera menjalani operasi kraniotomi cito',
      'Kedua pasien mengalami kelumpuhan saraf wajah Bell palsy',
      'A: neuropati DM; B: kompresi aneurisma PCom (wajib CTA)',
      'Pasien B pasti hanya mengalami neuropati diabetes ringan',
      'Keduanya sama-sama cukup observasi tanpa pencitraan otak',
    ],
    c: 2,
    e: 'Serabut parasimpatis konstriktor pupil terletak di bagian paling superfisial saraf N. III (mendapat vaskularisasi kolateral pial baik sehingga tahan iskemia mikrovaskular DM/hipertensi, namun paling rentan terjepit kompresi luar). Oleh sebab itu, kelumpuhan N. III yang mengenai pupil wajib dicurigai kompresi aneurisma PCom dan segera dilakukan CTA/MRA darurat!',
  },
  // 17
  {
    topic: 'Kelumpuhan Saraf Kranial IV (Troklearis)',
    v: 'Pasien pasca trauma kepala ringan datang dengan keluhan penglihatan ganda VERTIKAL terutama saat melihat ke bawah dan ke dalam (sangat kesulitan menuruni tangga atau membaca buku di pangkuan), dan tampak memiringkan kepalanya secara otomatis ke bahu sisi yang SEHAT untuk mengompensasi diplopia (Bielschowsky head-tilt test positif ke sisi lesi). Saraf kranial yang mengalami lesi adalah?',
    o: [
      'N. V (Trigeminus)',
      'N. IV (Troklearis)',
      'N. III (Okulomotorius)',
      'N. VI (Abdusens)',
      'N. VII (Fasialis)',
    ],
    c: 1,
    e: 'Nervus troklearis (N. IV) mempersarafi otot obliquus superior (menggerakkan mata ke bawah saat aduksi dan intorsi). Lesi N. IV menimbulkan diplopia vertikal saat melihat ke bawah (turun tangga/membaca) dengan head tilt kompensasi menjauhi mata yang cedera.',
  },
  // 18
  {
    topic: 'Kelumpuhan Saraf Kranial VI (Abdusens)',
    v: 'Pasien dengan peningkatan tekanan intrakranial (atau trauma kepala/DM) mengeluh penglihatan ganda HORIZONTAL terutama saat melirik ke kanan atau melihat jauh ke depan; pemeriksaan bola mata menunjukkan mata kanan tidak dapat berabduksi melewati garis tengah ke arah lateral (esotropia). Saraf kranial yang paling rentan terganggu sebagai "false localizing sign" akibat perjalanan intrakranialnya yang panjang melalui kanal Dorello ini adalah?',
    o: [
      'N. IV (Troklearis)',
      'N. XI (Aksesorius)',
      'N. II (Optikus)',
      'N. VIII (Vestibulokoklearis)',
      'N. VI (Abdusens)',
    ],
    c: 4,
    e: 'Nervus abdusens (N. VI) menggerakkan mata ke lateral (M. rektus lateralis); lesinya menyebabkan diplopia horizontal dan keterbatasan abduksi, sering menjadi tanda palsu lokalisasi pada peningkatan TIK.',
  },
  // 19
  {
    topic: 'Sindrom Horner (Trias & Lokalisasi)',
    v: 'Laki-laki 60 tahun perokok berat dengan nyeri bahu kanan menjalar ke sisi ulnar lengan dan massa di apeks paru kanan (tumor Pancoast) tampak memiliki kelopak mata kanan sedikit turun (ptosis ringan akibat parese otot tarsal Muller), ukuran pupil kanan lebih kecil daripada kiri (miosis yang paling nyata terlihat di ruang gelap), dan kulit wajah kanan tidak berkeringat (anhidrosis). Trias sindrom Horner ini disebabkan kerusakan?',
    o: [
      'Nervus okulomotorius (N. III)',
      'Nervus vagus parasimpatis (N. X)',
      'Nervus optikus penglihatan (N. II)',
      'Jaras saraf simpatis otonom mata',
      'Nervus fasialis perifer (N. VII)',
    ],
    c: 3,
    e: 'Sindrom Horner (ptosis ringan, miosis, anhidrosis ipsilateral) akibat gangguan jaras simpatis; penyebab pentingnya termasuk tumor apeks paru (Pancoast, ordo 2), diseksi arteri karotis (ordo 3, tanpa anhidrosis wajah), dan sindrom Wallenberg (ordo 1).',
  },
  // 20
  {
    topic: 'Neuritis Optikus & Fenomena Uhthoff (Sklerosis Multipel)',
    v: 'Perempuan 28 tahun datang dengan penurunan penglihatan mata kiri secara progresif selama 4 hari disertai NYERI saat menggerakkan bola mata kiri, gangguan membedakan warna merah tampak pudar, dan defek pupil aferen relatif (RAPD / Marcus Gunn pupil +) pada mata kiri sementara funduskopi awalnya bisa tampak normal ("patient sees nothing, doctor sees nothing" bila retrobulbar). Penglihatan juga terasa makin kabur setiap selesai mandi air hangat (fenomena Uhthoff). Kondisi ini dan terapi akut yang mempercepat pemulihan adalah?',
    o: [
      'Glaukoma akut; tetes mata pilokarpin',
      'Katarak senilis matur; ekstraksi lensa',
      'Konjungtivitis alergi; tetes antihistamin',
      'Oklusi arteri retina sentral; rTPA IV',
      'Neuritis optik; Metilprednisolon IV tinggi',
    ],
    c: 4,
    e: 'Neuritis optik (penurunan tajam penglihatan subakut unilateral, nyeri gerak bola mata, diskromatopsia merah-hijau, RAPD+) merupakan manifestasi awal tersering Sklerosis Multipel; berdasarkan ONTT, metilprednisolon IV dosis tinggi mempercepat pemulihan visual sedangkan prednison oral dosis rendah tunggal justru meningkatkan angka relaps.',
  },
  // 21
  {
    topic: 'Defek Lapang Pandang: Lesi Kiasma Optikum vs Traktus Optikus',
    v: 'Laki-laki 42 tahun datang dengan keluhan sering menabrak kusen pintu di sisi kanan dan kirinya karena penglihatan tepi kanan dan kiri menyempit (hemianopsia bitemporal), disertai sakit kepala dan pembesaran ukuran sepatu/tangan. Letak lesi jalur penglihatan yang menekan serabut nasal yang menyilang adalah?',
    o: [
      'Korteks oksipital kanan',
      'Retina perifer',
      'Kiasma optikum',
      'Nervus optikus kanan',
      'Radiasio optika lobus temporal',
    ],
    c: 2,
    e: 'Serabut saraf retina nasal (yang menangkap lapang pandang temporal lateral) menyilang di kiasma optikum; kompresi di garis tengah kiasma (adenoma hipofisis) menyebabkan hemianopsia bitemporal.',
  },
  // 22
  {
    topic: 'Oftalmoplegia Internuklear (INO)',
    v: 'Perempuan 30 tahun penderita Sklerosis Multipel (atau lansia stroke batang otak) saat diminta melirik ke sisi KANAN: mata kanannya dapat berabduksi penuh disertai nistagmus horizontal di mata kanan tersebut, namun mata KIRINYA gagal beradduksi melewati garis tengah; sebaliknya saat diminta melihat dekat (konvergensi) kedua mata tetap mampu berkonvergensi dengan baik! Kelainan jalur saraf yang menghubungkan nukleus N. VI dan subnukleus N. III ini disebut?',
    o: [
      'Neuritis optik akut',
      'INO kiri (lesi MLF)',
      'Sindrom Horner',
      'Bell palsy perifer',
      'Parese N. III total',
    ],
    c: 1,
    e: 'INO disebabkan kerusakan MLF di pons/mesensefalon yang mengganggu komunikasi antara nukleus abdusens kontralateral dengan rektus medialis ipsilateral (gagal adduksi pada mata sisi lesi MLF dengan nistagmus abduksi mata kontralateral, konvergensi utuh). INO bilateral pada dewasa muda hampir patognomonik untuk Sklerosis Multipel.',
  },
  // 23
  {
    topic: 'Neuralgia Oksipital vs Nyeri Kepala Servikogenik',
    v: 'Pasien mengeluh nyeri tajam menusuk seperti tersetrum berulang dari tengkuk/leher bagian atas (basis oksiput) menjalar ke puncak kepala di satu sisi, disertai nyeri tekan hebat saat mempalpasi saraf oksipitalis mayor di punggung kepala dan membaik setelah blok anestesi lokal saraf oksipital. Kondisi nyeri saraf perifer kepala ini adalah?',
    o: [
      'Neuralgia oksipital',
      'Migrain dengan aura',
      'Aneurisma Berry',
      'Cluster headache',
      'Sinusitis maksilaris',
    ],
    c: 0,
    e: 'Neuralgia oksipital melibatkan iritasi/kompresi saraf oksipitalis mayor atau minor menghasilkan nyeri tajam menusuk atau terbakar dari suboksiput menjalar ke verteks dengan titik nyeri tekan khas di atas protuberansia oksipital.',
  },
  // 24
  {
    topic: 'Neuroma Akustik (Schwannoma Vestibularis)',
    v: 'Perempuan 47 tahun datang dengan keluhan penurunan pendengaran sensorineural progresif lambat hanya di telinga KANAN disertai telinga kanan berdenging (tinitus) terus-menerus sejak 1,5 tahun dan sedikit rasa goyang saat berjalan. Pemeriksaan fisik juga menemukan hilangnya refleks kornea kanan serta kesemutan ringan di pipi kanan. Lokasi lesi tumor jinak selubung saraf N. VIII ini berada di?',
    o: [
      'Sudut serebelopontin',
      'Sinus kavernosus',
      'Korteks frontalis',
      'Foramen magnum',
      'Kiasma optikum',
    ],
    c: 0,
    e: 'Schwannoma vestibularis (neuroma akustik) tumbuh di sudut serebelopontin (CPA): awalnya mengenai N. VIII (tuli sensorineural unilateral + tinitus), lalu menekan N. V (baal wajah & refleks kornea hilang), N. VII, dan serebelum; bila bilateral pada usia muda mencurigai Neurofibromatosis tipe 2 (NF2).',
  },
  // 25
  {
    topic: 'Lesi Saraf Kranial IX, X, XI, dan XII (Foramen Jugulare & Kanalis Hipoglosus)',
    v: 'Saat pasien diminta membuka mulut dan mengucapkan "Ahhh...", langit-langit lunak sisi kanan tampak tertinggal turun dan uvula tertarik menyimpang ke sisi KIRI (sisi sehat), disertai refleks muntah kanan menurun. Kemudian saat pasien diminta menjulurkan lidah ke luar lurus, lidah tampak atrofi dengan fasikulasi di sisi kanan dan ujung lidah menyimpang miring ke arah KANAN ("lidah menjilat sisi lesi"). Keterlibatan saraf kranial kanan yang terjadi berturut-turut adalah?',
    o: [
      'N. IV dan N. VI',
      'N. I dan N. II kanan',
      'N. VIII dan N. III kanan',
      'N. V dan N. VII kanan',
      'N. X dan N. XII kanan',
    ],
    c: 4,
    e: 'Pada lesi N. X (vagus), otot palatum sisi sehat menarik uvula menyimpang menjauhi sisi lesi; sebaliknya pada lesi LMN N. XII (hipoglosus), otot genioglossus sisi sehat mendorong lidah menyimpang menuju sisi yang lemah (sisi lesi).',
  },
  // 26
  {
    topic: 'Penyakit Meniere vs Migrain Vestibular',
    v: 'Perempuan 32 tahun dengan riwayat migrain sejak remaja datang dengan episode pusing berputar berlangsung beberapa jam disertai fotofobia, fonofobia, dan kadang nyeri kepala berdenyut, namun pemeriksaan audiometri menunjukkan fungsi pendengaran KEDUA telinga tetap NORMAL sempurna tanpa tuli progresif. Diagnosis yang paling sesuai adalah?',
    o: [
      'Migrain vestibular',
      'Penyakit Meniere lanjut',
      'Neuroma akustik besar',
      'Otitis media supuratif',
      'BPPV',
    ],
    c: 0,
    e: 'Migrain vestibular sangat sering meniru Penyakit Meniere (episode vertigo spontan/posisional berlangsung menit hingga jam); pembeda utamanya adalah riwayat migrain, adanya fotofobia/fonofobia saat vertigo, serta tidak adanya penurunan pendengaran sensorineural progresif pada audiometri.',
  },
  // 27
  {
    topic: 'Neuralgia Pascaherpes (Postherpetic Neuralgia)',
    v: 'Laki-laki 68 tahun yang 2 bulan lalu menderita herpes zoster di dada kanan (dermatom T4–T5) mengeluh meskipun lenting kulit sudah kering sembuh, area bekas ruam masih terasa sangat nyeri seperti terbakar terus-menerus dan tersengat hanya karena gesekan kain baju (alodinia). Terapi lini pertama untuk nyeri neuropatik ini adalah?',
    o: [
      'Antibiotik oral selama 14 hari',
      'Gabapentin atau Amitriptilin',
      'Parasetamol 250 mg tunggal saja',
      'Pemberian aspirin dosis rendah',
      'Asiklovir ulang selama 3 bulan',
    ],
    c: 1,
    e: 'Neuralgia pascaherpes (nyeri menetap > 3 bulan pasca ruam zoster) diterapi sebagai nyeri neuropatik dengan gabapentinoid (gabapentin/pregabalin), TCA/SNRI, atau lidokain/kapsaisin topikal (OAINS biasa umumnya tidak efektif).',
  },
  // 28
  {
    topic: 'Evaluasi Nistagmus: Perifer vs Sentral',
    v: 'Pada pemeriksaan mata pasien dengan vertigo hebat, manakah ciri khas nistagmus yang menunjukkan penyebab PERIFER (labirin/saraf vestibularis) dibandingkan lesi SENTRAL (batang otak/serebelum)?',
    o: [
      'Nistagmus vertikal murni atau berubah arah lirikan',
      'Nistagmus horizontal satu arah berkurang saat fiksasi',
      'Tidak ada hubungan sama sekali dengan fiksasi mata',
      'Nistagmus yang memburuk saat fiksasi mata pada target',
      'Nistagmus pendular kongenital sejak masa bayi',
    ],
    c: 1,
    e: 'Nistagmus vestibular perifer bersifat unidireksional, horizontal/torsional (tidak pernah vertikal murni), dan teredam bila mata memfiksasikan objek; sebaliknya nistagmus vertikal murni, arah berubah-ubah (bidirectional), atau tidak tersupresi oleh fiksasi menandakan lesi sentral.',
  },
  // 29
  {
    topic: 'Disfagia dan Perubahan Suara pada Disfungsi Saraf Kranial IX/X (Sindrom Bulbar)',
    v: 'Laki-laki 62 tahun datang dengan keluhan tersedak cairan saat minum (cairan sering keluar lewat hidung/regurgitasi nasal), suara menjadi sengau dan serak, serta refleks muntah kedua sisi hilang setelah infeksi virus/stroke medula. Dua saraf kranial utama yang menyusun lengkung refleks muntah (aferen dan eferennya) adalah?',
    o: [
      'N. II dan N. III',
      'N. V (aferen) dan N. VII (eferen)',
      'N. XI dan N. XII',
      'N. VIII dan N. XII',
      'N. IX dan N. X',
    ],
    c: 4,
    e: 'Refleks muntah (gag reflex) diperantarai aferen sensorik N. IX (glosofaringeus) dan eferen motorik N. X (vagus), sedangkan refleks kornea diperantarai aferen N. V1 (oftalmikus) dan eferen N. VII (fasialis).',
  },
  // 30
  {
    topic: 'Pencegahan Nyeri Kepala Akibat Trigeminal & Pemeriksaan MRI pada Pasien Muda',
    v: 'Seorang perempuan muda usia 24 tahun datang dengan keluhan nyeri menyengat seperti setrum di wajah kiri dan kanan secara bergantian (neuralgia trigeminal bilateral) disertai baal pada pipi menetap dan pernah mengalami pandangan mata kabur sementara 1 tahun lalu. Mengapa dokter tidak boleh menganggapnya neuralgia trigeminal idiopatik biasa dan wajib melakukan MRI otak dengan kontras?',
    o: [
      'Usia < 40 thn curiga sekunder (MS atau tumor)',
      'Untuk mencari sinusitis gigi bungsu saja',
      'Karena pasien baru berusia 24 tahun saja',
      'Karena MRI selalu menyembuhkan nyeri langsung',
      'Karena semua nyeri wajah adalah stroke akut',
    ],
    c: 0,
    e: 'Neuralgia trigeminal klasik idiopatik/kompresi vaskular umumnya unilateral pada usia > 50 tahun tanpa defisit sensorik. Awitan usia muda (< 40 tahun), keterlibatan bilateral, atau hilangnya refleks kornea/sensasi wajah menuntut MRI otak menyingkirkan Sklerosis Multipel atau massa CPA.',
  },
  // 31
  {
    topic: 'Anosmia Pasca Trauma / Infeksi (Nervus Olfaktorius N. I)',
    v: 'Laki-laki 29 tahun mengalami cedera kepala ringan akibat terbentur bagian belakang kepala saat terjatuh dari sepeda (mekanisme coup-contrecoup), lalu beberapa hari kemudian menyadari dirinya sama sekali tidak dapat mencium bau kopi, parfum, maupun masakan (anosmia) meskipun hidungnya tidak tersumbat. Mekanisme dan saraf yang cedera adalah?',
    o: [
      'Kerusakan nervus hipoglosus dasar tengkorak',
      'Jepitan nervus optikus di kanal optikum',
      'Robeknya filamen N. I di lempeng kribiformis',
      'Cedera nervus fasialis pars petrosa',
      'Cedera nervus trigeminus cabang maksilaris',
    ],
    c: 2,
    e: 'Gaya geser (shearing injury) antara bulbus olfaktorius dan tulang dasar tengkorak memutus akson N. I yang melewati lamina kribrosa tulang etmoid sehingga menimbulkan anosmia pascatrauma (ingat pula tes bau menguji N. I dengan kopi/vanila — JANGAN gunakan amonia karena amonia mengiritasi ujung nyeri N. V!).',
  },
  // 32
  {
    topic: 'Pupil Argyll Robertson (Sifilis Tersier / Neurosifilis)',
    v: 'Laki-laki 48 tahun datang dengan gangguan keseimbangan dan nyeri menusuk di tungkai. Pada pemeriksaan mata, kedua pupil berukuran kecil ireguler dan TIDAK berkontraksi sama sekali ketika disinari cahaya terang, TETAPI kedua pupil tersebut langsung mengecil (konstriksi) dengan baik ketika pasien diminta memfokuskan mata melihat jari yang mendekat ke hidung ("light-near dissociation"). Temuan pupil klasik pada neurosifilis (tabes dorsalis) ini disebut?',
    o: [
      'Pupil Marcus Gunn (RAPD)',
      'Pupil Adie (tonik dilatasi)',
      'Pupil Argyll Robertson',
      'Sindrom Horner',
      'Blown pupil kompresi N. III',
    ],
    c: 2,
    e: 'Pupil Argyll Robertson ("Prostitute pupil": accommodates but does not react) akibat lesi area pretektal dorsal mesensefalon khas untuk neurosifilis/tabes dorsalis (jarang akibat diabetes berat); berbeda dengan pupil tonik Adie yang berdilatasi unilateral dan bereaksi sangat lambat pada akomodasi.',
  },
  // 33
  {
    topic: 'Penyakit Benda Asing & Sinusitis sebagai Penyebab Sekunder Nyeri Kepala',
    v: 'Perempuan 32 tahun mengeluh nyeri tumpul tertekan di wajah bagian pipi/dahi kanan yang sangat memburuk saat membungkuk ke depan, disertai hidung tersumbat ingus kental kekuningan, demam subfebris, dan nyeri ketok di daerah pipi/supraorbita sejak 12 hari setelah pilek. Penanganan awal nyeri kepala sekunder akibat rinosinusitis bakterial akut ini adalah?',
    o: [
      'Inhalasi oksigen aliran tinggi 15 L/menit',
      'Tindakan pemeriksaan pungsi lumbal segera',
      'Sumatriptan SC dan penyekat beta propranolol',
      'Terapi antikonvulsan karbamazepin oral',
      'Cuci salin & steroid intranasal',
    ],
    c: 4,
    e: 'Nyeri wajah/kepala yang memburuk saat membungkuk disertai sekret nasal purulen > 10 hari atau memburuk kembali setelah sempat membaik (double sickening) menandakan rinosinusitis bakterial akut (bukan migrain atau klaster).',
  },
  // 34
  {
    topic: 'BPPV Kanalis Horizontal (Uji Supine Roll)',
    v: 'Seorang pasien mengeluh vertigo posisional singkat (< 1 menit) setiap kali berguling miring ke kanan atau kiri saat berbaring telentang. Uji Dix-Hallpike untuk kanalis posterior negatif, namun saat kepala pasien berbaring telentang 30° lalu diputar cepat 90° ke kanan dan ke kiri (Supine Roll Test / Pagnini-McClure), muncul nistagmus horizontal murni yang sangat kuat berubah arah ke bawah/bumi (geotropik). BPPV ini terletak pada?',
    o: [
      'Serabut saraf penglihatan optikus',
      'Kanalis semisirkularis anterior',
      'Kanalis semisirkularis horizontal',
      'Korteks otak besar lobus frontal',
      'Kanalis semisirkularis posterior',
    ],
    c: 2,
    e: 'Meski 85–90% BPPV mengenai kanalis posterior (diuji Dix-Hallpike, diterapi Epley), sekitar 5–15% mengenai kanalis horizontal (diuji Supine Roll Test menghasilkan nistagmus horizontal, diterapi manuver Barbecue Roll/Lempert atau Gufoni).',
  },
  // 35
  {
    topic: 'Pencegahan Keratitis Eksposur pada Bell Palsy',
    v: 'Pasien Bell palsy kanan mengalami kesulitan menutup kelopak mata kanannya secara penuh (lagophthalmos). Tindakan proteksi mata harian yang paling krusial untuk mencegah ulkus kornea dan kebutaan selama menunggu fungsi N. VII pulih adalah?',
    o: [
      'Menjahit permanen mata pada hari ke-1 semua pasien',
      'Mengompres mata dengan larutan air garam pekat',
      'Meneteskan antibiotik steroid kuat tiap jam 3 bulan',
      'Air mata buatan, salep lubrikan, plester saat tidur',
      'Membiarkan mata tetap terbuka di depan kipas angin',
    ],
    c: 3,
    e: 'Komplikasi okular terpenting Bell palsy adalah keratitis eksposur dan ulkus kornea akibat tidak berkedip/lagophthalmos; lubrikasi intensif siang hari dan salep + taping kelopak mata malam hari sangat efektif melindunginya.',
  },
  // 36
  {
    topic: 'Sindrom Tolosa-Hunt vs Trombosis Sinus Kavernosus',
    v: 'Laki-laki 42 tahun dengan bisul furunkel yang dipencet di sekitar hidung atas/bibir atas 5 hari lalu datang dengan demam tinggi 39,5°C, nyeri hebat di belakang mata, pembengkakan periorbital kemosis, proptosis, dan kelumpuhan multipel saraf mata (N. III, IV, V1, V2, dan N. VI yang berjalan di dalam sinus kavernosus) cepat menjalar dari mata kanan ke kiri. Terapi darurat infeksi mengancam nyawa (Trombosis Sinus Kavernosus Septik) ini adalah?',
    o: [
      'Manuver reposisi kanalit Epley segera',
      'Antibiotik IV dosis meningitic ± antikoagulan',
      'Kompres hangat dan salep mata antibiotik saja',
      'Terapi antikonvulsan karbamazepin oral',
      'Terapi obat migrain sumatriptan per oral',
    ],
    c: 1,
    e: 'Infeksi wajah segitiga berbahaya (danger triangle of the face: bibir atas-hidung) menyebar via vena angularis-oftalmika tanpa katup ke sinus kavernosus, menyebabkan demam sepsis, kemosis, proptosis, dan oftalmoplegia multipel (N. VI biasanya paling awal karena berada di tengah sinus dekat a. karotis interna).',
  },
  // 37
  {
    topic: 'Sakit Kepala Pasca Pungsi Dural (Post-Dural Puncture Headache / PDPH)',
    v: 'Perempuan 26 tahun baru saja menjalani anestesi spinal (atau pungsi lumbal diagnostik) 24 jam lalu. Kini ia mengeluh sakit kepala tumpul berat di dahi dan tengkuk yang SANGAT KHAS memburuk dalam 15 menit saat duduk atau berdiri tegak dan HAMPIR HILANG SAMA SEKALI saat ia berbaring telentang rata (nyeri kepala ortostatik). Bila terapi konservatif (baring rata, hidrasi, kafein/analgesik) gagal dalam > 24–48 jam, terapi definitif paling efektif adalah?',
    o: [
      'Epidural Blood Patch',
      'Oksigen 15 L/menit',
      'Operasi kraniektomi',
      'Sumatriptan IV',
      'Manitol IV dosis besar',
    ],
    c: 0,
    e: 'Post-Dural Puncture Headache terjadi akibat kebocoran LCS menurunkan tekanan intrakranial (hipotensi intrakranial) sehingga struktur peka nyeri tertarik saat berdiri; terapi definitif terbaik bila persisten adalah Epidural Blood Patch.',
  },
  // 38
  {
    topic: 'Nyeri Kepala Petir Berulang vs Pendarahan Subaraknoid',
    v: 'Seorang pasien datang dengan keluhan nyeri kepala hebat yang mencapai intensitas puncaknya dalam < 1 menit sejak awitan (thunderclap headache). Mengapa nyeri kepala ini tidak boleh langsung didiagnosis sebagai TTH atau migrain sebelum dilakukan pemeriksaan darurat?',
    o: [
      'Karena pasien hanya butuh parasetamol dan istirahat',
      'Karena sakit kepala TTH selalu berlangsung 2 detik',
      'Karena semua serangan migrain muncul dalam < 10 detik',
      'Thunderclap headache khas SAH yang fatal jika luput',
      'Karena CT kepala berisiko menimbulkan aneurisma otak',
    ],
    c: 3,
    e: 'Setiap thunderclap headache (< 1 menit mencapai puncak nyeri) dianggap SAH sampai terbukti bukan dengan CT kepala non-kontras cito (dan LP/CTA bila CT negatif), karena 10–25% kematian awal terjadi sebelum diagnosis jika terlewat.',
  },
  // 39
  {
    topic: 'Apopleksi Hipofisis (Pituitary Apoplexy)',
    v: 'Laki-laki 48 tahun dengan riwayat makroadenoma hipofisis yang tidak disadarinya tiba-tiba mengalami sakit kepala frontal-retroorbital hebat mendadak, muntah, penurunan tajam penglihatan mendadak dengan hemianopsia bitemporal, kelumpuhan gerakan bola mata (N. III/IV/VI karena menekan sinus kavernosus lateral), dan TD turun menjadi 75/45 mmHg. Kegawatan endokrin-bedah saraf ini wajib segera ditangani dengan?',
    o: [
      'Pemberian insulin intravena dosis tinggi',
      'Hidrokortison + bedah transsphenoid',
      'Observasi rawat jalan tanpa pemeriksaan lanjut',
      'Pemberian obat antitiroid propiltiourasil',
      'Sumatriptan oral dan antibiotik amoksisilin',
    ],
    c: 1,
    e: 'Infark/perdarahan akut ke dalam tumor hipofisis (pituitary apoplexy) menyebabkan nyeri kepala petir, gangguan lapang pandang/kiasma, oftalmoplegia, dan defisiensi ACTH mendadak (krisis adrenal fatal); Hidrokortison IV segera dan dekompresi transsphenoidal adalah terapi penyelamat.',
  },
  // 40
  {
    topic: 'Tinitus Pulsatil & Hipertensi Intrakranial / Malformasi Vaskular',
    v: 'Seorang perempuan muda obesitas selain mengalami sakit kepala kronis pagi hari dan papiledema juga mengeluh suara mendesis berdenyut seirama detak jantungnya sendiri di telinga (tinitus pulsatil) yang berkurang saat vena jugularis ditekan ringan. Berbeda dengan tinitus nada tinggi non-pulsatil akibat trauma bising/Menieres, tinitus pulsatil selalu mengarahkan pemeriksaan untuk menyingkirkan?',
    o: [
      'Presbikusis senilis',
      'Bell palsy',
      'Kelainan vaskular',
      'Serumen obsturan biasa',
      'BPPV kanalis posterior',
    ],
    c: 2,
    e: 'Tinitus pulsatil yang sinkron dengan denyut nadi harus dievaluasi untuk penyebab vaskular atau aliran darah turbulen di sekitar tulang temporal (IIH/stenosis sinus vena, fistula AV dural, paraganglioma glomus, stenosis karotis).',
  },
  // 41
  {
    topic: 'Klasifikasi Lesi Nervus Fasialis Berdasarkan Gejala Penyerta',
    v: 'Seorang pasien Bell palsy kanan tidak hanya mengalami kelumpuhan otot wajah kanan atas-bawah, tetapi juga mengeluh kehilangan rasa pengecapan di 2/3 anterior lidah sisi kanan dan suara biasa di telinga kanannya terasa terlalu nyaring menggema (hiperakusis). Letak lesi saraf fasialis kanan yang menyebabkan seluruh gejala tersebut adalah?',
    o: [
      'Di medula spinalis segmen servikal C4',
      'Pada korteks motorik primer hemisfer kiri',
      'Kanalis fasialis proksimal cabang stapedius-korda',
      'Pada ujung saraf motorik otot pipi saja',
      'Di luar tengkorak setelah keluar foramen stilomastoideus',
    ],
    c: 2,
    e: 'Cabang motorik N. VII keluar melalui foramen stilomastoideus; bila lesi berada lebih proksimal di dalam kanalis fasialis di atas percabangan N. stapedius (hiperakusis) dan korda timpani (pengecapan 2/3 anterior lidah), seluruh gejala penyerta tersebut muncul.',
  },
  // 42
  {
    topic: 'Penyakit Vertigo Sentral vs Sinkop Ortostatik pada Lansia',
    v: 'Laki-laki 72 tahun penderita BPH yang baru mulai minum Tamsulosin atau Prazosin mengeluh "pusing" setiap kali bangkit cepat dari posisi duduk atau berbaring, berupa kepala terasa ringan melayang (lightheadedness) dan mata berkunang-kunang seperti hendak pingsan (bukan ruangan berputar) yang segera membaik bila ia duduk/berbaring lagi. Pengukuran TD berbaring 135/80 mmHg dan TD setelah berdiri 3 menit turun menjadi 102/65 mmHg. Diagnosis kelainan ini adalah?',
    o: [
      'Penyakit Meniere',
      'Neuralgia trigeminal',
      'BPPV kanalis posterior',
      'Stroke serebelum',
      'Hipotensi ortostatik',
    ],
    c: 4,
    e: 'Membedakan "pusing" menjadi vertigo sejati (ilusi gerakan/berputar), presinkop (lightheadedness akibat hipoperfusi seperti hipotensi ortostatik), disekuilibrium (gangguan keseimbangan tungkai), dan pusing non-spesifik adalah langkah klinis awal terpenting.',
  },
  // 43
  {
    topic: 'Migrain dengan Aura Motorik (Migrain Hemiplegik)',
    v: 'Remaja 17 tahun dengan riwayat keluarga serupa mengalami episode aura berupa kesemutan lalu kelemahan sementara separuh tubuh kanan selama 45 menit diikuti sakit kepala berdenyut hebat dan mual, lalu kekuatan motorik kembali normal sempurna tanpa infark pada MRI. Tipe migrain langka di mana triptan secara tradisional dihindari karena kekhawatiran vasokonstriksi ini adalah?',
    o: [
      'Cluster headache',
      'Migrain tanpa aura',
      'Arteritis temporalis',
      'Migrain hemiplegik',
      'TTH episodik',
    ],
    c: 3,
    e: 'Migrain hemiplegik adalah varian migrain dengan aura kelemahan motorik reversibel (sering menyerupai stroke/TIA); secara klasik triptan dan ergotamin dihindari pada migrain hemiplegik dan migrain dengan aura batang otak.',
  },
  // 44
  {
    topic: 'Neuralgia Glosofaringeal (Nervus IX)',
    v: 'Laki-laki 57 tahun mengeluh serangan nyeri tajam menyengat seperti tersengat listrik berlangsung beberapa detik hingga 1 menit di daerah tonsil, pangkal lidah belakang, dan liang telinga dalam kiri setiap kali ia MENELAN ludah, mengunyah, atau batuk, terkadang disertai bradikardia mendadak atau sinkop. Pemeriksaan neurologis antarserangan normal. Diagnosis paling mungkin adalah?',
    o: [
      'Migrain tanpa aura',
      'Neuralgia glosofaringeal',
      'Cluster headache',
      'Bell palsy',
      'Sinusitis maksilaris akut',
    ],
    c: 1,
    e: 'Neuralgia glosofaringeal menimbulkan nyeri paroksismal hebat di daerah tonsil, dasar lidah, dan meatus akustikus yang dipicu menelan/mengunyah/berbicara (kadang disertai bradikardia/sinkop refleks vagal); diterapi Karbamazepin atau Oxkarbazepin seperti neuralgia trigeminal.',
  },
  // 45
  {
    topic: 'Kegawatan Oftalmoplegia Nyeri: Aneurisma PComA vs Neuropati Diabetik',
    v: 'Perempuan 45 tahun mengalami nyeri retroorbital kanan hebat sejak kemarin diikuti ptosis kanan total dan bola mata kanan bergulir ke luar-bawah ("down and out"). Pupil mata kanannya tampak melebar 7 mm dan tidak bereaksi terhadap cahaya ("pupil-involved N. III palsy"). Pemeriksaan paling mendesak yang harus dilakukan saat ini adalah?',
    o: [
      'CTA atau MRA otak segera',
      'Tes Schirmer untuk mata kering',
      'Fisioterapi kelopak mata',
      'Cek asam urat serum saja',
      'Cukup obat tetes mata air mata buatan dan kontrol 3 bulan',
    ],
    c: 0,
    e: 'Serabut parasimpatis konstriktor pupil berjalan di lapisan luar/superfisial N. III sehingga sangat rentan terhadap kompresi mekanik eksternal (seperti aneurisma PComA), berbeda dengan infark mikrovaskular diabetik yang umumnya mengenai inti saraf sentral sehingga pupil tetap normal ("pupil-sparing").',
  },
  // 46
  {
    topic: 'Sindrom Parinaud (Sindrom Mesensefalon Dorsal)',
    v: 'Remaja 16 tahun datang dengan sakit kepala progresif pagi hari, penglihatan ganda, dan saat diperiksa mata tidak mampu melirik ke ATAS ("upward gaze palsy"), kedua pupil agak besar yang TIDAK bereaksi terhadap cahaya tetapi masih mengecil saat melihat dekat ("light-near dissociation"), dan konvergen-retraksi nistagmus ketika berusaha melirik ke atas. MRI otak kemungkinan besar menunjukkan massa yang menekan tektum mesensefalon di?',
    o: [
      'Kelenjar ludah parotis bilateral',
      'Medula spinalis segmen torakal',
      'Daerah foramen magnum saja',
      'Kelenjar pineal / akuaduktus',
      'Korteks lobus temporal kanan',
    ],
    c: 3,
    e: 'Sindrom Parinaud (dorsal midbrain syndrome) disebabkan oleh kompresi daerah pretektal/kolikulus superior oleh tumor pineal atau hidrosefalus: paralisis lirikan vertikal ke atas, light-near dissociation pupil, convergence-retraction nystagmus, dan retraksi kelopak mata (Collier sign).',
  },
  // 47
  {
    topic: 'Kontraindikasi Sumatriptan & Ergotamin pada Nyeri Kepala Akut',
    v: 'Perempuan 54 tahun dengan keluhan sakit kepala migrain sedang-berat datang meminta obat pereda cepat. Ia memiliki riwayat infark miokard 1 tahun lalu (pasang ring koroner), hipertensi tidak terkontrol (TD 175/100 mmHg), dan penyakit arteri perifer. Mengapa Sumatriptan dan Ergotamin DIKONTRAINDIKASIKAN pada pasien ini, dan apa alternatif akut yang lebih aman?',
    o: [
      'Sumatriptan aman diberikan pada penyakit jantung koroner',
      'Berikan opioid morfin rutin setiap kali sakit kepala',
      'Triptan/Ergot vasokonstriksi koroner; pilih OAINS',
      'Berikan kortikosteroid inhalasi sebagai terapi abortif',
      'Ganti dengan ergotamin supositoria dosis ganda segera',
    ],
    c: 2,
    e: 'Triptan dan derivat ergot dikontraindikasikan pada penyakit jantung iskemik, riwayat stroke/TIA, hipertensi tak terkontrol, dan penyakit vaskular perifer karena efek vasokonstriksinya.',
  },
  // 48
  {
    topic: 'Sakit Kepala Batuk / Eksersional Primer vs Malformasi Chiari Tipe I',
    v: 'Laki-laki 29 tahun mengeluh nyeri kepala tajam di bagian belakang kepala (oksipital) setiap kali ia batuk keras, bersin, mengejan, atau tertawa terbahak-bahak, disertai sedikit kesemutan di kedua tangan dan ketidakseimbangan ringan. MRI otak potongan sagital wajib dilakukan untuk menyingkirkan kelainan struktural fosa posterior paling klasik berupa?',
    o: [
      'Kista duktus tiroglosus',
      'Glaukoma sudut terbuka',
      'BPPV kanalis lateral',
      'Sinusitis maksilaris kanan',
      'Malformasi Arnold-Chiari I',
    ],
    c: 4,
    e: 'Setiap nyeri kepala yang dipicu secara spesifik oleh batuk/mengejan (cough headache) wajib menjalani MRI otak untuk menyingkirkan lesi struktural fosa posterior — penyebab tersering pada cough headache sekunder adalah malformasi Chiari tipe I (herniasi tonsil serebelum ke kanalis servikalis).',
  },
  // 49
  {
    topic: 'Fenomena Marcus Gunn (Pupil Aferen Relatif / RAPD)',
    v: 'Pada pemeriksaan tes ayun senter ("swinging flashlight test") pasien dengan neuritis optikus mata KANAN akut, saat cahaya senter diarahkan ke mata kiri kedua pupil mengecil normal; namun ketika cahaya cepat digeser ke mata KANAN, kedua pupil tampak malah MELEBAR secara paradoksal! Tanda klinis objektif gangguan jaras aferen nervus optikus (N. II) kanan ini disebut?',
    o: [
      'Midriasis akibat tetes farmakologik',
      'Pupil Argyll Robertson bilateral',
      'Pupil tonik Adie jinak',
      'RAPD mata kanan',
      'Sindrom Horner sisi ipsilateral',
    ],
    c: 3,
    e: 'RAPD (pupil Marcus Gunn) merupakan tanda objektif penting kerusakan nervus optikus (N. II) atau penyakit retina luas unilateral; karena input cahaya ke mata yang sakit berkurang, mengayunkan senter dari mata sehat ke mata sakit memicu dilatasi relatif kedua pupil.',
  },
  // 50
  {
    topic: 'Meralgia Paresthetica (Neuropati N. Kutaneus Femoris Lateralis)',
    v: 'Laki-laki 44 tahun dengan obesitas sentral dan sering memakai sabuk kerja berat ketat mengeluh rasa panas terbakar, kesemutan, dan kebas terlokalisasi di sisi ANTEROLATERAL PAHA KIRI sejak 2 bulan tanpa kelemahan otot tungkai ataupun perubahan refleks patela/Achilles. Saraf kranial/perifer sensorik murni yang terjepit di bawah ligamentum inguinale pada kondisi ini adalah?',
    o: [
      'Radiks saraf S1',
      'Nervus peroneus komunis',
      'Nervus femoralis motorik',
      'N. kutaneus femoris lateralis',
      'Nervus ischiadikus',
    ],
    c: 3,
    e: 'Meralgia paresthetica disebabkan oleh kompresi N. kutaneus femoris lateralis (saraf sensorik murni) di dekat spina iliaka anterior superior / ligamentum inguinale akibat obesitas, pakaian/sabuk ketat, atau kehamilan; tidak ada defisit motorik maupun penurunan refleks tendon.',
  },
];

export const NEUROLOGI_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `neurologi-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
