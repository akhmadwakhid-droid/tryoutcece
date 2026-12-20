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
    topic: 'Hipertensi Kronis dalam Kehamilan',
    v: 'Ibu hamil G2P1A0 datang pada usia kehamilan 12 minggu dengan tekanan darah 152/96 mmHg yang sudah pernah tercatat sebelum ia hamil, tanpa proteinuria, trombosit normal, dan enzim hati normal. Diagnosis dan antihipertensi oral aman yang dapat dilanjutkan adalah?',
    o: [
      'Hipertensi gestasional; obat Valsartan',
      'Preeklampsia berat; diuretik Furosemid',
      'Hipertensi kronis; Metildopa/Nifedipin/Labetalol',
      'Eklampsia berat; MgSO₄ seumur hidup',
      'Preeklampsia dini; obat Kaptopril',
    ],
    c: 2,
    e: 'Hipertensi (≥ 140/90 mmHg) yang muncul sebelum kehamilan atau sebelum usia gestasi 20 minggu adalah hipertensi kronis; terapi aman meliputi Metildopa, Nifedipin, atau Labetalol.',
  },
  // 2
  {
    topic: 'Hipertensi Gestasional',
    v: 'Ibu hamil G1P0A0 usia kehamilan 33 minggu datang ANC dengan TD 148/94 mmHg pada dua pengukuran berjarak 4 jam (sebelumnya selalu 110/70 mmHg), tanpa sakit kepala, tanpa nyeri ulu hati, proteinuria negatif, dan lab darah lengkap/hati/ginjal normal semua. Diagnosisnya adalah?',
    o: [
      'Hipertensi kronis',
      'Hipertensi gestasional',
      'Sindrom HELLP',
      'Preeklampsia berat',
      'Eklampsia',
    ],
    c: 1,
    e: 'Hipertensi awitan baru pada usia kehamilan ≥ 20 minggu tanpa proteinuria dan tanpa gejala/tanda disfungsi organ target disebut hipertensi gestasional (wajib dipantau ketat karena ~25–50% berkembang menjadi preeklampsia).',
  },
  // 3
  {
    topic: 'Preeklampsia Tanpa Gejala Berat vs Dengan Gejala Berat',
    v: 'Ibu hamil G1P0A0 usia 35 minggu datang dengan TD 168/112 mmHg (diulang 15 menit kemudian tetap 170/110 mmHg), nyeri epigastrium hebat, pandangan mata berkunang-kunang kabur, dan proteinuria +3. Diagnosis dan tindakan pencegahan kejang lini pertama adalah?',
    o: [
      'Solusio plasenta tanpa komplikasi hipertensi',
      'Hipertensi gestasional; berikan Diazepam oral',
      'PEB; MgSO₄ IV + antihipertensi kerja cepat',
      'Preeklampsia ringan; kontrol 2 minggu lagi',
      'Hipertensi kronis; cukup observasi berkala',
    ],
    c: 2,
    e: 'TD ≥ 160/110 mmHg atau gejala impending eklampsia (nyeri kepala hebat persisten, gangguan visual, nyeri epigastrium/RUQ), trombosit < 100.000, kreatinin > 1,1, SGOT/SGPT ≥ 2×, atau edema paru menandakan preeklampsia berat; wajib MgSO₄ segera!',
  },
  // 4
  {
    topic: 'Preeklampsia Tanpa Proteinuria (Kriteria Baru)',
    v: 'Ibu hamil 34 minggu datang dengan TD 154/98 mmHg dan sakit kepala ringan, namun hasil dipstick urin menunjukkan proteinuria NEGATIF! Hasil laboratorium darah justru menunjukkan trombosit turun menjadi 85.000/µL dan SGPT naik 3× batas atas normal. Diagnosis pasien ini adalah?',
    o: [
      'Preeklampsia dengan fitur berat',
      'Hipertensi gestasional ringan saja karena protein urin negatif',
      'ITP murni',
      'Hepatitis A akut',
      'Normal',
    ],
    c: 0,
    e: 'Definisi modern preeklampsia adalah hipertensi ≥ 20 minggu disertai proteinuria ATAU tanpa proteinuria jika terdapat disfungsi organ target (trombosit < 100.000, Cr > 1,1, AST/ALT ≥ 2×, edema paru, atau gejala serebral/visual).',
  },
  // 5
  {
    topic: 'Syarat Pemberian MgSO₄ pada Preeklampsia/Eklampsia',
    v: 'Sebelum memberikan dosis awal dan selama mempertahankan infus rumatan Magnesium Sulfat (MgSO₄) 1 g/jam IV pada pasien preeklampsia berat, empat hal wajib yang harus selalu dipenuhi dan dipantau ketat oleh bidan/dokter adalah?',
    o: [
      'Hasil pemeriksaan proteinuria dipstick +4',
      'Suhu aksila pasien terukur di atas 39°C',
      'Kadar gula darah < 50 mg/dL sebelum infus',
      'Patela (+), napas ≥ 16, urin ≥ 30 mL/j, Ca glukonas',
      'Frekuensi nadi ibu di atas 150 kali/menit',
    ],
    c: 3,
    e: 'MgSO₄ diekskresikan lewat ginjal sehingga oliguria memicu akumulasi toksik; refleks patela (+), RR ≥ 16 ×/menit, diuresis ≥ 30 mL/jam, dan ketersediaan Kalsium Glukonas 10% (1 g IV) sebagai antidotum wajib dicek berkala.',
  },
  // 6
  {
    topic: 'Dosis Loading & Rumatan MgSO₄ (POGI / WHO)',
    v: 'Seorang ibu hamil preeklampsia berat (berat badan 65 kg) akan diberikan protokol MgSO₄ intravena standar sesuai pedoman POGI/Kemenkes. Dosis loading awal dan dosis rumatan yang benar dengan sediaan MgSO₄ 40% atau 20% adalah?',
    o: [
      'Cukup disuntikkan 0,5 gram secara subkutan',
      'Loading 1 gram lalu rumatan 10 gram per jam',
      'Loading 40 gram IV bolus cepat dalam 1 menit',
      'Diminum per oral dengan dosis 3 × 500 mg',
      'Loading 4 g IV pelan, lanjut rumatan 1 g/jam',
    ],
    c: 4,
    e: 'Protokol IV standar POGI/WHO: loading 4 g IV perlahan (15–20 menit), diikuti rumatan 1 g/jam IV kontinyu (atau protokol IM Pritchard bila tidak ada infus: +10 g IM bokong kanan-kiri lalu 5 g IM/4 jam) hingga minimal 24 jam pascapersalinan.',
  },
  // 7
  {
    topic: 'Antihipertensi pada Preeklampsia Berat',
    v: 'Ibu hamil preeklampsia berat datang dengan TD 185/120 mmHg dan riwayat asma bronkial. Selain MgSO₄, obat antihipertensi kerja cepat paling aman yang tersedia luas di layanan kesehatan primer/RS Indonesia untuk menurunkan tekanan darah ke target aman (140–150 / 90–100 mmHg) adalah?',
    o: [
      'Furosemid IV dosis besar sebagai lini pertama tunggal',
      'Valsartan',
      'Propranolol oral',
      'Kaptopril sublingual 25 mg',
      'Nifedipin oral kerja cepat 10 mg atau Nikardipin IV',
    ],
    c: 4,
    e: 'Nifedipin oral (10 mg) dan Nikardipin IV atau Hidralazin IV adalah lini pertama penurunan cepat hipertensi berat kehamilan; Labetalol IV dihindari pada ibu asma/gagal jantung/bradikardia.',
  },
  // 8
  {
    topic: 'Sindrom HELLP',
    v: 'Perempuan G2P1A0 usia kehamilan 33 minggu dengan preeklampsia berat mengeluh nyeri kuadran kanan atas abdomen yang makin hebat dan mual muntah. Lab: Hb 8,4 g/dL dengan fragmentosit/skistosit pada apusan darah tepi serta LDH 1.100 U/L, SGOT 240 U/L, SGPT 210 U/L, dan trombosit 42.000/µL. Diagnosis dan langkah definitif utamanya adalah?',
    o: [
      'Sindrom HELLP; stabilisasi lalu terminasi',
      'Kolelitiasis sederhana; kolesistektomi',
      'Anemia defisiensi besi kehamilan',
      'ITP kehamilan; pulangkan observasi',
      'Hepatitis A akut; tunggu 3 minggu',
    ],
    c: 0,
    e: 'Sindrom HELLP adalah varian preeklampsia berat berangka mortalitas maternal-perinatal tinggi akibat risiko ruptur hematoma subkapsular hati, DIC, dan solusio plasenta; terapi kuratif satu-satunya adalah terminasi kehamilan setelah stabilisasi.',
  },
  // 9
  {
    topic: 'Perlemakan Hati Akut dalam Kehamilan (AFLP)',
    v: 'Ibu hamil G1P0A0 usia kehamilan 36 minggu datang dengan mual muntah hebat 5 hari, nyeri ulu hati, ikterus kuning jelas, poliuria-polidipsia, dan mulai mengantuk bingung. Lab: SGOT/SGPT 280 U/L, bilirubin direk 7 mg/dL, hipoglikemia berat (GDS 38 mg/dL!), koagulopati (INR 2,5, fibrinogen sangat rendah), dan hiperamonemia. Berbeda dengan sindrom HELLP yang umumnya normoglikemik dan tanpa hiperamonemia, kegawatan obstetri ini adalah?',
    o: [
      'Kolestasis intrahepatik gravidarum ringan',
      'Pielonefritis akut dengan bakteremia ringan',
      'Hepatitis B kronis asimtomatik pada ibu hamil',
      'Hiperemesis gravidarum awitan trimester III',
      'AFLP; koreksi hipoglikemia & terminasi',
    ],
    c: 4,
    e: 'AFLP terjadi di trimester III akibat defek oksidasi asam lemak mitokondria (sering LCHAD janin) menyebabkan gagal hati akut: ikterus + hipoglikemia berat + koagulopati + ensefalopati; membutuhkan koreksi glukosa/koagulopati dan persalinan segera.',
  },
  // 10
  {
    topic: 'Kolestasis Intrahepatik Kehamilan (ICP)',
    v: 'Ibu hamil usia kehamilan 32 minggu mengeluh gatal hebat di seluruh tubuh terutama di TELAPAK TANGAN DAN TELAPAK KAKI yang memburuk pada malam hari tanpa adanya ruam kulit primer (hanya bekas garukan ekskoriasi). Kadar asam empedu total serum meningkat tajam (> 10–40 µmol/L) dan transaminase naik ringan. Terapi untuk meredakan pruritus dan menurunkan risiko kematian janin mendadak (stillbirth) pada ICP adalah?',
    o: [
      'Kortikosteroid prednison dosis tinggi saja',
      'Diuretik tiazid hidroklorotiazid oral',
      'UDCA oral + pantau janin & terminasi 36–37 mgg',
      'Obat pencahar laksatif dosis tinggi',
      'Tindakan evakuasi kuretase rongga rahim',
    ],
    c: 2,
    e: 'Intrahepatic Cholestasis of Pregnancy (ICP) ditandai pruritus intensif tanpa ruam primer terutama di telapak tangan/kaki pada TM III disertai kenaikan asam empedu serum; UDCA menjadi terapi pilihan dan terminasi lebih dini dipertimbangkan untuk mencegah IUFD.',
  },
  // 11
  {
    topic: 'Diabetes Melitus Gestasional (DMG): Skrining & Diagnosis',
    v: 'Ibu hamil usia kehamilan 26 minggu tanpa riwayat DM sebelumnya menjalani uji skrining TTGO (Tes Toleransi Glukosa Oral) 75 gram satu langkah (kriteria IADPSG/WHO/PERKENI). Hasilnya: GDP 96 mg/dL, glukosa 1 jam 188 mg/dL, dan glukosa 2 jam 158 mg/dL. Berdasarkan ambang diagnosis DMG (GDP ≥ 92, atau 1 jam ≥ 180, atau 2 jam ≥ 153 mg/dL), interpretasi dan langkah awal tata laksananya adalah?',
    o: [
      'Lakukan terminasi kehamilan usia 26 minggu',
      'Hasil normal karena belum mencapai 200 mg/dL',
      'Mulai obat SGLT2 inhibitor Empagliflozin',
      'DMG; Terapi Nutrisi Medis, olahraga, pantau GD',
      'Mulai Glibenklamid dosis maksimal hari ini',
    ],
    c: 3,
    e: 'Kriteria IADPSG/WHO TTGO 75 g: cukup 1 nilai terlampaui (puasa ≥ 92, 1 jam ≥ 180, atau 2 jam ≥ 153 mg/dL) menegakkan DMG. Tata laksana awalnya modifikasi diet dan aktivitas fisik; bila dalam 1–2 minggu target glikemik gagal dicapai, Insulin adalah farmakoterapi lini pertama pilihan.',
  },
  // 12
  {
    topic: 'Terapi Farmakologis Lini Pertama DMG / DM Pregestasional',
    v: 'Ibu hamil penderita DMG usia 29 minggu sudah menjalani pengaturan makan ketat dan jalan kaki rutin selama 2 minggu, namun kadar glukosa darah puasa tetap berkisar 108–118 mg/dL dan 2 jam pascamakan 145–160 mg/dL. Obat penurun glukosa lini pertama yang paling aman dan tidak menembus plasenta secara bermakna adalah?',
    o: [
      'Pioglitazon',
      'Insulin subkutan',
      'Sitagliptin',
      'Empagliflozin (SGLT2i)',
      'Akarbose dosis besar saja',
    ],
    c: 1,
    e: 'Insulin merupakan terapi farmakologis pilihan utama pada diabetes dalam kehamilan (ACOG/ADA/PERKENI) karena tidak melewati sawar plasenta dan dosisnya dapat dititrasi presisi.',
  },
  // 13
  {
    topic: 'Komplikasi Janin pada Ibu dengan Diabetes Tak Terkontrol',
    v: 'Ibu dengan diabetes gestasional/pregestasional tidak terkontrol hingga persalinan melahirkan bayi dengan berat lahir 4.400 gram (makrosomia). Pada jam ke-2 pasca lahir bayi tersebut tampak gemetar jittery, berkeringat dingin, dan sempat apneu dengan GDS 26 mg/dL. Patofisiologi hipoglikemia neonatal pada bayi dari ibu diabetik ini adalah?',
    o: [
      'Bayi mengalami defisiensi produksi insulin berat',
      'Insulin ibu menembus plasenta dalam jumlah besar',
      'Glukosa ibu tinggi picu hiperinsulinemia janin',
      'Bayi kekurangan asupan ASI selama 3 minggu',
      'Ibu mengalami kekurangan glukosa selama hamil',
    ],
    c: 2,
    e: 'Sesuai hipotesis Pedersen: hiperglikemia maternal → hiperglikemia janin → hiperinsulinemia janin (memicu makrosomia, polihidramnion, hambatan pematangan surfaktan paru/RDS, dan hipoglikemia neonatal cepat setelah lahir).',
  },
  // 14
  {
    topic: 'Klasifikasi Hipertensi: Preeklampsia Superimposed',
    v: 'Perempuan 35 tahun diketahui menderita hipertensi kronis sejak usia 28 tahun (TD awal hamil 145/90 mmHg dengan Metildopa, protein urin awal negatif). Pada usia kehamilan 31 minggu, TD mendadak melonjak menjadi 175/112 mmHg disertai munculnya proteinuria baru +3, sakit kepala hebat, dan trombosit turun menjadi 90.000/µL. Diagnosis yang tepat adalah?',
    o: [
      'Superimposed preeclampsia',
      'Pielonefritis akut',
      'Sindrom nefrotik primer',
      'Hipertensi gestasional murni',
      'Hipertensi kronis stabil',
    ],
    c: 0,
    e: 'Munculnya proteinuria baru, perburukan mendadak hipertensi yang sebelumnya terkontrol, atau timbulnya gejala/tanda kerusakan organ target setelah usia gestasi 20 minggu pada pasien hipertensi kronis disebut superimposed preeclampsia.',
  },
  // 15
  {
    topic: 'Waktu Terminasi pada Hipertensi & Preeklampsia',
    v: 'Ibu hamil G1P0A0 penderita preeklampsia TANPA gejala berat (TD stabil 145/92 mmHg, proteinuria +1, tanpa keluhan, lab normal, janin sejahtera) saat ini mencapai usia kehamilan 37 minggu 2 hari. Rencana waktu persalinan yang dianjurkan menurut pedoman POGI/ACOG adalah?',
    o: [
      'Observasi rawat jalan selama 1 bulan berikutnya',
      'Tunggu sampai terjadi kejang eklampsia terlebih dulu',
      'Terminasi pada ≥ 37 mgg (PE tanpa gejala berat)',
      'Langsung SC darurat di usia 28 minggu semua kasus',
      'Tunggu hingga usia kehamilan 42 minggu penuh',
    ],
    c: 2,
    e: 'Terminasi kehamilan: Hipertensi kronis terkontrol/gestasional tanpa komplikasi (37–39 minggu), Preeklampsia tanpa gejala berat (37+0 minggu), Preeklampsia dengan gejala berat (≥ 34+0 minggu atau segera setelah stabilisasi jika ada krisis organ/eklampsia/HELLP/gawat janin).',
  },
  // 16
  {
    topic: 'Hipertiroidisme (Penyakit Graves) dalam Kehamilan',
    v: 'Ibu hamil usia kehamilan 8 minggu (trimester I) didiagnosis penyakit Graves (FT4 sangat tinggi, TSH tersupresi, TRAb positif, eksoftalmus, nadi 118 ×/menit, BB tidak naik). Obat antitiroid pilihan khusus selama TRIMESTER PERTAMA kehamilan (untuk menghindari embriopati aplasia kutis/atresia koana akibat metimazol), serta kapan diganti ke obat pilihan trimester II–III (karena risiko hepatotoksisitas) adalah?',
    o: [
      'Tindakan operasi tiroidektomi di minggu ke-6',
      'Terapi Radioaktif Iodin I-131 di trimester I',
      'Pemberian hormon Levotiroksin dosis tinggi oral',
      'Propiltiourasil (PTU) TM I lalu ganti Metimazol TM II',
      'Metimazol sejak minggu ke-4 lalu PTU di trimester III',
    ],
    c: 3,
    e: 'Pada kehamilan: PTU dipilih pada trimester I (risiko cacat bawaan lebih ringan dibanding metimazol/MMI), lalu diganti ke Metimazol pada trimester II–III untuk mengurangi risiko gagal hati fulminan akibat PTU; I-131 dilarang mutlak pada kehamilan.',
  },
  // 17
  {
    topic: 'Hipotiroidisme pada Kehamilan & Penyesuaian Dosis Levotiroksin',
    v: 'Perempuan 29 tahun penderita hipotiroidisme autoimun (Hashimoto) yang rutin minum Levotiroksin 75 µg/hari datang membawa hasil tes kehamilan positif usia 6 minggu. Mengapa dosis Levotiroksin pada ibu hipotiroidisme justru sering perlu DINAIKKAN sekitar 25–30% segera setelah hamil dikonfirmasi?',
    o: [
      'Hormon TSH janin menekan sekresi T4 kelenjar ibu',
      'Levotiroksin menjadi sangat toksik di minggu ke-6',
      'Janin baru menyuplai tiroid ke ibu di minggu ke-4',
      'Obat wajib langsung dihentikan sampai melahirkan',
      'Kenaikan TBG & kebutuhan janin sebelum minggu 16',
    ],
    c: 4,
    e: 'Kebutuhan tiroksin meningkat drastis pada awal kehamilan akibat kenaikan Thyroxine-Binding Globulin (TBG) dan deiodinase plasenta; dosis LT4 dinaikkan ~25–30% (mis. minum 2 tablet ekstra per minggu) dengan pemantauan TSH trimester-spesifik agar neurokognitif janin optimal.',
  },
  // 18
  {
    topic: 'Penyakit Jantung Bawaan / Katup pada Kehamilan (Stenosis Mitral)',
    v: 'Ibu hamil G1P0A0 usia kehamilan 28 minggu dengan riwayat demam rematik dan stenosis mitral sedang-berat mengeluh sesak napas progresif saat beraktivitas ringan hingga terbangun malam hari (ortopnea) dan batuk berdahak merah muda (edema paru akut). Mekanisme mengapa kehamilan di trimester II–III sering memicu dekompensasi gagal jantung pada stenosis mitral dan kondisi jantung mana yang menjadi kontraindikasi mutlak kehamilan (mWHO kelas IV) adalah?',
    o: [
      'Volume darah intravaskular turun drastis saat hamil',
      'Kehamilan hanya membebani jantung pada minggu ke-4',
      'Curah jantung naik ~50%; mWHO IV kontraindikasi hamil',
      'Lakukan SC elektif pada semua pasien jantung tanpa alasan',
      'Berikan infus cairan 3 liter cepat agar katup terbuka',
    ],
    c: 2,
    e: 'Puncak beban hemodinamik kehamilan terjadi di usia 28–32 minggu dan segera pascapersalinan (autotransfusi uterus). Hipertensi pulmonal/Eisenmenger memiliki mortalitas maternal ~30–50% sehingga kehamilan sangat dikontraindikasikan; terapi edema paru pada stenosis mitral meliputi diuretik (furosemid), beta-bloker kardioselektif (metoprolol untuk memperpanjang diastolik), dan posisi tegak/oksigen.',
  },
  // 19
  {
    topic: 'Kardiomiopati Peripartum (PPCM)',
    v: 'Perempuan 32 tahun sebelumnya sehat tanpa riwayat sakit jantung tiba-tiba datang 3 minggu pasca melahirkan anak keduanya (dapat juga muncul di bulan terakhir kehamilan hingga 5 bulan postpartum) dengan sesak napas berat bila berbaring, bengkak kedua tungkai, ronki basah bilateral, JVP meningkat, dan ekokardiografi menunjukkan dilatasi ventrikel kiri dengan Fraksi Ejeksi (LVEF) 28% (< 45%). Diagnosis dan dua hal krusial penanganannya adalah?',
    o: [
      'Endokarditis infektif katup jantung akut',
      'Kardiomiopati Peripartum; terapi gagal jantung',
      'Emboli air ketuban derajat sangat ringan',
      'Asma bronkial baru; berikan salbutamol saja',
      'Preeklampsia ringan; beri nifedipin tunggal',
    ],
    c: 1,
    e: 'PPCM adalah gagal jantung sistolik (LVEF < 45%) yang timbul antara akhir bulan kehamilan hingga 5 bulan pascapersalinan tanpa penyebab lain yang jelas; bila EF tetap < 50%, kehamilan berikutnya berisiko sangat tinggi kambuh fatal.',
  },
  // 20
  {
    topic: 'Emboli Paru / DVT pada Kehamilan (Pemeriksaan & Terapi Aman)',
    v: 'Ibu hamil 30 tahun usia kehamilan 29 minggu mengeluh betis dan paha KIRI bengkak kemerahan, hangat, dan nyeri sejak 2 hari (sering terjadi di tungkai kiri karena vena iliaka komunis kiri tertekan arteri iliaka kanan + uterus = efek May-Thurner). Pemeriksaan penunjang lini pertama paling aman dan obat antikoagulan pilihan utama selama kehamilan adalah?',
    o: [
      'Cukup dilakukan pijat hangat pada betis kiri',
      'Venografi rontgen; berikan antiplatelet Aspirin',
      'USG Doppler vena tungkai; beri LMWH atau UFH',
      'Kadar D-dimer tunggal sudah pasti menegakkan DVT',
      'CT angiografi dulu lalu berikan Warfarin oral',
    ],
    c: 2,
    e: 'Tungkai kiri menyumbang ~85% DVT pada kehamilan. USG Doppler kompresi aman dan akurat sebagai langkah awal (D-dimer sering naik fisiologis di kehamilan); LMWH (Enoksaparin) tidak menembus plasenta sehingga menjadi terapi antikoagulan standar sepanjang kehamilan.',
  },
  // 21
  {
    topic: 'Asma dalam Kehamilan',
    v: 'Ibu hamil usia kehamilan 22 minggu penderita asma persisten mengalami peningkatan frekuensi sesak napas dan mengi di malam hari. Ia khawatir obat asma inhalasi akan membahayakan janin sehingga berniat menghentikan semua inhaler-nya. Edukasi tepat mengenai bahaya asma tak terkontrol dan obat aman asma saat hamil adalah?',
    o: [
      'Ganti inhaler dengan prednison tablet tinggi tiap hari',
      'Lakukan seksio sesarea elektif pada usia 22 minggu',
      'Hipoksia lebih berbahaya; lanjutkan ICS & Albuterol',
      'Hentikan seluruh inhaler karena semua steroid teratogenik',
      'Gunakan hanya obat aminofilin intravena sebagai kontrol',
    ],
    c: 2,
    e: 'Prinsip tata laksana asma dalam kehamilan adalah mengontrol penyakit secara agresif (hipoksia maternal → hipoksia janin, IUGR, preeklampsia, prematuritas); Budesonid inhalasi dan Salbutamol SABA memiliki profil keamanan kehamilan terbaik.',
  },
  // 22
  {
    topic: 'Pneumonia & Varisela pada Ibu Hamil',
    v: 'Ibu hamil usia kehamilan 26 minggu belum pernah cacar air maupun vaksin varisela mengalami kontak erat serumah dengan keponakannya yang sedang terkena cacar air (varisela akut). Mengapa infeksi varisela primer pada ibu hamil sangat ditakuti dan langkah pencegahan pascapajanan bila sempat < 96 jam (hingga 10 hari) adalah?',
    o: [
      'Berikan vaksin hidup MMR/Varisela pada ibu saat ini',
      'Observasi saja menunggu muncul ruam tanpa tindakan',
      'Berikan antibiotik doksisiklin profilaksis oral',
      'Risiko pneumonia berat; beri VariZIG ± Asiklovir',
      'Tidak berisiko sama sekali bagi ibu maupun janin',
    ],
    c: 3,
    e: 'Varisela pada kehamilan memicu pneumonia varisela fulminan maternal; VariZIG pascapajanan (atau Asiklovir IV/oral bila timbul ruam) mencegah komplikasi berat, sementara vaksin varisela (hidup) dikontraindikasikan selama kehamilan dan baru diberikan pascamelahirkan.',
  },
  // 23
  {
    topic: 'Infeksi HIV pada Ibu Hamil & Pencegahan Penularan ke Bayi (PPIA)',
    v: 'Ibu hamil usia kehamilan 18 minggu baru terdiagnosis HIV positif (CD4 320 sel/µL) dan belum pernah minum ARV sebelumnya. Kebijakan pemberian Terapi Antiretroviral (ART) dan pemilihan cara persalinan berdasarkan kadar viral load menjelang persalinan menurut Kemenkes/WHO adalah?',
    o: [
      'Berikan hanya monoterapi zidovudin 1 minggu',
      'Semua ibu HIV dilarang minum ARV pada TM I',
      'Mulai ART segera; VL < 1.000 boleh lahir normal',
      'Wajib dilakukan terminasi aborsi medis segera',
      'Tunda pemberian ARV sampai bayi lahir agar aman',
    ],
    c: 2,
    e: 'Pemberian ARV kombinasi sedini mungkin pada ibu hamil menekan viral load menjadi tak terdeteksi sehingga menurunkan transmisi vertikal dari ~25–40% menjadi < 1–2%; di Indonesia, bayi dari ibu HIV mendapat profilaksis Zidovudin/Nevirapin segera pasca lahir.',
  },
  // 24
  {
    topic: 'Herpes Simpleks Genitalis (HSV) Aktif Saat Persalinan',
    v: 'Ibu hamil usia kehamilan 39 minggu dengan riwayat herpes genital datang dalam fase awal persalinan (pembukaan 2 cm, ketuban masih utuh) dan pada pemeriksaan vulva tampak jelas adanya gerombolan vesikel dan ulkus nyeri herpes genital aktif (atau gejala prodromal rasa panas-kesemutan di lesi lama). Cara persalinan yang dianjurkan adalah?',
    o: [
      'Tunggu 48 jam setelah ketuban pecah baru tindakan SC',
      'Persalinan normal sambil mengoles salep asiklovir',
      'Lakukan induksi persalinan oksitosin dosis tinggi',
      'Seksio sesarea cegah penularan Herpes Neonatal',
      'Percepat persalinan dengan vakum ekstraksi segera',
    ],
    c: 3,
    e: 'Adanya lesi herpes genital aktif atau gejala prodromal saat persalinan merupakan indikasi Seksio Sesarea untuk melindungi bayi dari herpes diseminata/SSP neonatorum; profilaksis Asiklovir 3×400 mg mulai usia 36 minggu menurunkan angka lesi aktif saat aterm.',
  },
  // 25
  {
    topic: 'Trombositopenia dalam Kehamilan: Gestasional vs ITP vs Preeklampsia',
    v: 'Ibu hamil G1P0A0 usia kehamilan 35 minggu sehat tanpa keluhan perdarahan, tanpa hipertensi (TD 112/70 mmHg), tanpa proteinuria, dan tanpa kelainan hati/ginjal ditemukan secara kebetulan pada cek lab memiliki jumlah trombosit 118.000/µL (pada trimester I normal 190.000/µL). Diagnosis paling mungkin untuk penurunan trombosit ringan di akhir kehamilan ini adalah?',
    o: [
      'DIC masif',
      'Sindrom HELLP berat',
      'Leukemia akut',
      'TTP (Thrombotic Thrombocytopenic Purpura)',
      'Trombositopenia gestasional jinak',
    ],
    c: 4,
    e: 'Trombositopenia gestasional adalah penyebab tersering (~75%) penurunan trombosit ringan pada ibu hamil sehat di TM II/III akibat hemodilusi dan peningkatan bersihan trombosit di plasenta (biasanya > 80.000/µL, asimtomatik, tidak butuh steroid maupun SC).',
  },
  // 26
  {
    topic: 'Pencegahan Transmisi Hepatitis B Perinatal',
    v: 'Seorang ibu dengan HBsAg positif dan HBeAg positif baru saja melahirkan bayi cukup bulan secara normal dengan berat lahir 3.000 gram. Imunoprofilaksis kombinasi yang WAJIB diberikan pada bayi baru lahir secepat mungkin dalam 12 jam pertama setelah lahir (di dua paha yang berbeda) adalah?',
    o: [
      'HBIG dan Vaksin Hepatitis B dalam < 12 jam lahir',
      'Cukup berikan antibiotik profilaksis dosis tunggal',
      'Larang ibu menyusui bayinya dengan ASI selamanya',
      'Berikan Tenofovir oral pada bayi selama 1 tahun',
      'Cukup berikan vaksin Hepatitis B pada usia 2 bulan',
    ],
    c: 0,
    e: 'Pemberian kombinasi pasif-aktif (HBIG + vaksin HB0 dalam < 12 jam setelah lahir pada tempat suntik berbeda) mencegah ~90–95% penularan vertikal Hepatitis B; ibu HBsAg positif TETAP BOLEH menyusui setelah bayi menerima HBIG + HB0.',
  },
  // 27
  {
    topic: 'Komplikasi Hipertensi Berat: Edema Paru Akut pada Preeklampsia',
    v: 'Ibu hamil dengan preeklampsia berat yang mendapat infus cairan pemeliharaan agak cepat tiba-tiba mengalami sesak napas hebat, takipnea 36 ×/menit, SpO₂ turun ke 84%, batuk berbuih merah muda, dan ronki basah halus penuh di seluruh lapang paru bilateral. Selain menghentikan infus cairan berlebih, memberikan Oksigen, posisi duduk tegak, dan antihipertensi IV (Nikardipin/Nitrogliserin), obat diuretik yang paling segera melegakan bendungan paru adalah?',
    o: [
      'Pemberian tokolitik terbutalin secara intravena',
      'Injeksi uterotonika metilergometrin intravena',
      'Infus cairan NaCl 0,9% 1 liter diguyur cepat',
      'Furosemid IV, batasi cairan, lalu terminasi',
      'Pemberian infus albumin 25% sebanyak 500 mL',
    ],
    c: 3,
    e: 'Preeklampsia berat memiliki kebocoran kapiler dan tekanan onkotik rendah sehingga sangat rentan edema paru akibat overload cairan maupun krisis hipertensi; terapinya oksigen, posisi tegak, Furosemid IV, vasodilator IV, dan hentikan infus cairan berlebih.',
  },
  // 28
  {
    topic: 'Efek Terbutalin / Tokolitik Beta-Agonis vs Nifedipin pada Ibu Hamil DM/Jantung',
    v: 'Ibu hamil G2P1A0 dengan Diabetes Melitus Gestasional mengalami kontraksi prematur di usia 31 minggu. Dokter perlu memilih obat tokolitik sementara untuk menunda persalinan 48 jam agar kortikosteroid pematangan paru sempat bekerja. Mengapa Nifedipin oral (CCB) jauh lebih disukai daripada Terbutalin/Ritodrin (beta-2 agonis) khususnya pada ibu hamil dengan diabetes atau takikardia/penyakit jantung?',
    o: [
      'Nifedipin mempercepat pembukaan jadi 10 cm',
      'Terbutalin memicu bradikardia berat ibu-janin',
      'Terbutalin tidak menunda kontraksi sama sekali',
      'Beta-agonis picu hiperglikemia DKA & takikardia',
      'Nifedipin sekaligus bekerja sebagai antibiotik',
    ],
    c: 3,
    e: 'Beta-agonis (terbutalin/ritodrin) memicu takikardia, hipokalemia, edema paru, dan lonjakan gula darah/DKA pada ibu diabetik; Nifedipin (CCB) lebih aman dan efektif sebagai tokolitik lini pertama selama ibu tidak hipotensi.',
  },
  // 29
  {
    topic: 'Preeklampsia Postpartum (Muncul Setelah Melahirkan)',
    v: 'Perempuan 30 tahun baru saja melahirkan anak pertamanya secara normal 4 hari lalu dengan kehamilan dan persalinan yang awalnya normotensi sempurna. Hari ini ia datang ke IGD karena sakit kepala berdenyut hebat, pandangan berkunang-kunang, TD 172/110 mmHg, dan proteinuria +2. Tindakan paling tepat yang tidak boleh terlewat karena mengira preeklampsia hanya terjadi sebelum melahirkan adalah?',
    o: [
      'Pulangkan karena plasenta sudah lahir jadi aman',
      'Berikan metilergometrin untuk mencegah perdarahan',
      'Berikan agonis dopamin bromokriptin per oral',
      'Cukup berikan obat analgetik parasetamol 500 mg',
      'Preeklampsia Postpartum; MgSO₄ + antihipertensi',
    ],
    c: 4,
    e: 'Preeklampsia dan eklampsia dapat muncul de novo hingga 4–6 minggu postpartum (tersering minggu pertama pascapersalinan); tata laksananya identik (MgSO₄ + kontrol hipertensi) meski plasenta sudah lahir.',
  },
  // 30
  {
    topic: 'Kontraindikasi Obat Ergometrin pada Hipertensi dalam Kehamilan/Nifas',
    v: 'Seorang ibu dengan preeklampsia berat baru saja melahirkan bayi dan plasentanya dengan selamat, namun mengalami atonia uteri ringan. Mengapa dalam kondisi ini dokter memberikan Oksitosin dan Misoprostol (dan menghindari Metilergometrin / Ergometrin)?',
    o: [
      'Ergometrin menyebabkan relaksasi otot polos uterus',
      'Metilergometrin picu krisis hipertensi & eklampsia',
      'Ergometrin tidak membuat otot rahim berkontraksi',
      'Ergometrin hanya memberikan efek samping pada bayi',
      'Oksitosin memicu krisis hipertensi lebih berat lagi',
    ],
    c: 1,
    e: 'Alkaloid ergot (metilergometrin) memicu vasospasme arteri sistemik dan koroner sehingga dikontraindikasikan mutlak pada pasien hipertensi kronis, preeklampsia, penyakit jantung iskemik, dan fenomena Raynaud.',
  },
  // 31
  {
    topic: 'Hipertensi Kronis Ringan dalam Kehamilan: Target Tekanan Darah Baru (Uji CHAP)',
    v: 'Berdasarkan temuan uji klinis besar CHAP (Chronic Hypertension and Pregnancy) terbaru yang mengubah praktik obstetri modern pada ibu hamil dengan hipertensi kronis ringan-sedang (TD ≥ 140/90 mmHg sebelum gestasi 20 minggu), kebijakan target tekanan darah yang dianjurkan adalah?',
    o: [
      'Mulai terapi jaga TD < 140/90 mmHg',
      'Gunakan obat ACE inhibitor dosis rendah',
      'Jangan obati kecuali TD ≥ 180/120 mmHg',
      'Turunkan tekanan darah hingga < 90/50 mmHg',
      'Berikan diuretik tiazid dalam dosis tinggi',
    ],
    c: 0,
    e: 'Studi CHAP membuktikan bahwa menargetkan TD < 140/90 mmHg pada hipertensi kronis ringan selama kehamilan (dengan labetalol/nifedipin/metildopa) menurunkan risiko preeklampsia berat, solusio plasenta, dan kelahiran prematur tanpa mengganggu pertumbuhan janin.',
  },
  // 32
  {
    topic: 'Skrining Ulang Diabetes Gestasional Pascapersalinan',
    v: 'Seorang ibu yang menderita Diabetes Melitus Gestasional (DMG) baru saja melahirkan bayi 3.600 gram dengan selamat dan saat di ruang nifas gula darahnya langsung kembali normal tanpa insulin. Edukasi tindak lanjut jangka panjang yang wajib disampaikan sebelum pulang adalah?',
    o: [
      'Uji TTGO 75 g 4–12 mgg pascasalin & dorong ASI',
      'Cek gula darah ulang hanya di usia 75 tahun',
      'Anjurkan menghindari kehamilan lagi selamanya',
      'Teruskan suntik insulin penuh tanpa cek gula',
      'Pasien sembuh total dan bebas risiko DM tipe 2',
    ],
    c: 0,
    e: 'Riwayat DMG adalah prediktor sangat kuat terjadinya DM tipe 2 dan penyakit kardiovaskular di masa depan (~50% risiko seumur hidup); skrining TTGO 75 g pada 4–12 minggu postpartum dan pemantauan berkala setiap 1–3 tahun wajib dilakukan.',
  },
  // 33
  {
    topic: 'Anemia Megaloblastik pada Kehamilan (Defisiensi Asam Folat)',
    v: 'Ibu hamil G4P3A0 usia kehamilan 28 minggu dari keluarga kurang mampu jarang mengonsumsi sayuran hijau maupun daging segar, mengeluh pucat, lemas, dan lidah tampak licin kemerahan nyeri (glositis). Lab: Hb 8,0 g/dL, MCV 112 fL (makrositik), apusan darah tepi menunjukkan neutrofil hipersegmentasi (> 5 lobus) dan makrosit oval. Diagnosis dan terapinya adalah?',
    o: [
      'Anemia aplastik berat; kemoterapi',
      'Thalassemia mayor; splenektomi segera',
      'Sindrom HELLP kehamilan lanjut',
      'Anemia defisiensi besi murni; besi saja',
      'Anemia megaloblastik; asam folat + besi',
    ],
    c: 4,
    e: 'MCV > 100 fL dengan neutrofil hipersegmentasi pada kehamilan multipara/malnutrisi khas untuk anemia megaloblastik akibat peningkatan kebutuhan folat selama kehamilan dan eritropoiesis; diterapi asam folat oral 1–5 mg/hari (pastikan bukan defisiensi B12).',
  },
  // 34
  {
    topic: 'Thalassemia Beta Minor dalam Kehamilan',
    v: 'Ibu hamil G1P0A0 usia 18 minggu tanpa riwayat perdarahan memiliki Hb 10,2 g/dL, MCV sangat rendah 63 fL, MCHC 30%, hitung eritrosit tinggi 5,4 juta/µL (Indeks Mentzer = MCV/RBC = 11,6 < 13), apusan darah tepi sel target (+), dan kadar feritin serum justru NORMAL-TINGGI (140 ng/mL). Hal terpenting mengenai manajemen kehamilan dan konseling pasangan adalah?',
    o: [
      'Berikan tablet besi dosis maksimal 400 mg/hari selama 9 bulan dan besi IV setiap minggu',
      'Ini adalah pembawa sifat (trait) Thalassemia Beta Minor',
      'Lakukan splenektomi saat hamil',
      'Terminasi kehamilan segera',
      'Transfusi PRC 5 kantong sekarang juga',
    ],
    c: 1,
    e: 'Pada anemia mikrositik dengan RBC tinggi (Mentzer < 13) dan feritin normal/tinggi, curigai Thalassemia Minor (konfirmasi elektroforesis Hb: HbA2 > 3,5%). Suami wajib diskrining untuk konseling genetik risiko thalassemia mayor pada janin.',
  },
  // 35
  {
    topic: 'Ketoasidosis Diabetikum (KAD) pada Kehamilan',
    v: 'Ibu hamil G1P0A0 usia kehamilan 30 minggu penderita DM tipe 1 (atau DMG yang baru mendapat steroid pematangan paru + tokolitik) masuk IGD dengan muntah berulang, napas cepat dalam (Kussmaul), dehidrasi berat, keton darah/urin +4, pH arteri 7,18, HCO₃⁻ 10 mEq/L, dan GDS 245 mg/dL (KAD pada kehamilan sering muncul pada kadar glukosa lebih rendah dibanding non-hamil!). Langkah awal paling tepat untuk ibu DAN janinnya adalah?',
    o: [
      'Berikan diuretik loop Furosemid secara intravena',
      'Hentikan seluruh insulin dan beri infus glukosa IV',
      'Berikan obat antihiperglikemik oral Metformin',
      'Stabilisasi DKA ibu dulu (cairan, insulin, K⁺)',
      'Langsung bawa ke kamar operasi untuk SC cito segera',
    ],
    c: 3,
    e: 'Kehamilan adalah keadaan resistensi insulin dan ketogenesis dipercepat sehingga KAD dapat terjadi pada glukosa < 250 mg/dL! Resusitasi cairan + insulin IV + koreksi elektrolit pada ibu adalah penyelamat janin terbaik; jangan langsung SC saat ibu masih asidotik berat/dehidrasi kecuali gawat janin menetap setelah stabilisasi.',
  },
  // 36
  {
    topic: 'Penyakit Tiroid: Krisis Tiroid (Thyroid Storm) dalam Kehamilan',
    v: 'Ibu hamil usia kehamilan 31 minggu dengan penyakit Graves tidak minum obat mengalami infeksi saluran napas atas lalu masuk IGD dengan demam 40°C, nadi 155 ×/menit, gelisah delirium, muntah, dan tanda gagal jantung (skor Burch-Wartofsky > 45). Urutan pemberian obat yang benar pada krisis tiroid kehamilan adalah?',
    o: [
      'PTU dulu, tunggu 1 jam baru Iodin + Propranolol',
      'Tindakan operasi tiroidektomi darurat di IGD',
      'Pemberian analgetik aspirin dosis tinggi oral',
      'Pemberian hormon Levotiroksin secara intravena',
      'Iodin Lugol pada jam ke-0 lalu PTU 6 jam kemudian',
    ],
    c: 0,
    e: 'Tata laksana krisis tiroid mengikuti prinsip berurutan ("block synthesis → wait 1 hour → block release"): PTU dulu (atau metimazol) baru iodin 1 jam kemudian agar iodin tidak dipakai memproduksi hormon baru, plus beta-bloker, hidrokortison IV, dan pendinginan/parasetamol (hindari aspirin!).',
  },
  // 37
  {
    topic: 'Penyakit Jantung Iskemik & Katup Prostetik Mekanik: Pilihan Antikoagulan',
    v: 'Perempuan 31 tahun dengan katup jantung mekanik mitral yang berisiko sangat tinggi mengalami trombosis katup berencana hamil atau baru hamil 5 minggu. Mengingat Warfarin pada dosis tinggi (> 5 mg/hari) terutama di trimester I (minggu ke-6–12) berisiko menimbulkan embriopati warfarin namun tetap paling efektif mencegah trombosis katup mekanik dibanding regimen lain, konsultasi multidisiplin cardio-obstetrics umumnya memilih?',
    o: [
      'Ganti dengan aspirin dosis rendah tunggal 80 mg',
      'Warfarin ≤ 5 mg/LMWH anti-Xa ketat TM I, lalu UFH',
      'Cukup tirah baring total tanpa pengencer darah',
      'Hentikan seluruh antikoagulan selama 9 bulan hamil',
      'Ganti antikoagulan dengan obat oral Dabigatran',
    ],
    c: 1,
    e: 'Kehamilan pada pasien katup jantung mekanik sangat berisiko tinggi; penghentian total antikoagulan dapat menyebabkan trombosis katup mematikan. Regimen terkoordinasi (UFH/LMWH terpantau anti-Xa di TM I bila dosis warfarin tinggi, warfarin TM II–III, dan UFH/LMWH peripartum) menjadi standar.',
  },
  // 38
  {
    topic: 'Eklampsia: Langkah Pertolongan Pertama Saat Pasien Sedang Kejang',
    v: 'Seorang ibu hamil 36 minggu di ruang bersalin tiba-tiba mengalami kejang eklampsia tonik-klonik hebat. Selain segera memanggil bantuan (aktifkan tim PONEK) dan menyiapkan suntikan MgSO₄ 4 g IV, langkah pertolongan pertama non-farmakologis saat ibu sedang kejang agar terhindar dari trauma aspirasi dan hipoksia adalah?',
    o: [
      'Masukkan sendok besi atau jari ke mulut ganjal gigi',
      'Tekan perut ibu keras agar bayi keluar saat kejang',
      'Ikat keempat ekstremitas erat ke pagar tempat tidur',
      'Miring kiri, lindungi cedera, suction, O₂ sungkup',
      'Langsung suntikkan oksitosin dosis besar intravena',
    ],
    c: 3,
    e: 'Saat kejang berlangsung: miringkan ibu ke kiri (mencegah aspirasi & hipotensi supinasi), amankan dari cedera jatuh, pasang oksigen aliran tinggi, dan JANGAN memasukkan benda keras/jari ke mulut atau merestrain paksa; berikan MgSO₄ 4 g IV pelan segera.',
  },
  // 39
  {
    topic: 'Pencegahan Kejang Ulang (Eklampsia Rekuren Meski Sudah Dapat MgSO₄)',
    v: 'Pasien eklampsia telah menerima loading dose 4 g MgSO₄ IV dan sedang berjalan infus rumatan 1 g/jam, namun 45 menit kemudian ia kembali mengalami serangan kejang berulang. Langkah farmakologis yang benar sesuai pedoman POGI/WHO adalah?',
    o: [
      'Berikan tambahan bolus MgSO₄ 2 gram IV perlahan selama 5–15 menit',
      'Berikan nifedipin sublingual',
      'Naikkan kecepatan oksitosin',
      'Berikan kalsium glukonas IV untuk memicu kejang ulang',
      'Hentikan MgSO₄ selamanya dan biarkan kejang berhenti sendiri',
    ],
    c: 0,
    e: 'Jika kejang berulang terjadi meski sedang mendapat MgSO₄ rumatan, diberikan dosis ekstra MgSO₄ 2 gram IV pelan; bila tetap refrakter baru ditambahkan antikonvulsan lini kedua (benzodiazepin/fenitoin) dan evaluasi penyebab intrakranial lain.',
  },
  // 40
  {
    topic: 'Lupus Eritematosus Sistemik (SLE) dalam Kehamilan',
    v: 'Perempuan 28 tahun penderita SLE terkontrol baik yang memiliki antibodi anti-Ro (SSA) dan anti-La (SSB) positif berencana hamil dan saat ini mengonsumsi Hidroksiklorokuin (HCQ) dan Azatioprin, namun sebelumnya sempat diberi Mikofenolat Mofetil (MMF). Manajemen obat prakonsepsi dan risiko spesifik janin akibat antibodi anti-Ro/La yang harus dipantau adalah?',
    o: [
      'Ganti semua obat imunosupresan dengan Metotreksat',
      'Hentikan Hidroksiklorokuin saat hamil dan lanjut MMF',
      'Berikan siklofosfamid intravena sejak trimester I',
      'Ibu SLE dilarang hamil selamanya meski remisi 5 tahun',
      'Lanjut HCQ, ganti MMF ke Azatioprin, pantau DJJ',
    ],
    c: 4,
    e: 'MMF, Metotreksat, dan Siklofosfamid adalah teratogenik dan wajib distop prakonsepsi; Hidroksiklorokuin (HCQ) dan Azatioprin aman dan dianjurkan dilanjutkan saat hamil. Anti-Ro/SSA melewati plasenta sejak ~16 minggu berisiko menyebabkan blok jantung kongenital janin.',
  },
  // 41
  {
    topic: 'Pencegahan Trombositopenia & Preeklampsia: Kapan Obat Aspirin Dihentikan Sebelum Persalinan?',
    v: 'Ibu hamil risiko tinggi preeklampsia telah rutin mengonsumsi Aspirin dosis rendah 80–100 mg malam hari sejak usia kehamilan 13 minggu. Pada usia kehamilan berapakah aspirin dosis rendah tersebut umumnya direkomendasikan untuk dihentikan menjelang persalinan (atau dilanjutkan hingga persalinan sesuai pedoman spesifik)?',
    o: [
      'Harus dilanjutkan dosis 1.000 mg selama nifas',
      'Stop di minggu ke-20 sebelum preeklampsia muncul',
      'Harus distop pada usia kehamilan 16 minggu',
      'Aspirin selalu menyebabkan atonia uteri berat',
      'Umumnya dilanjutkan hingga usia kehamilan 36 minggu',
    ],
    c: 4,
    e: 'Aspirin dosis rendah untuk pencegahan preeklampsia diberikan mulai 12–16 minggu dan umumnya diteruskan hingga usia kehamilan 36 minggu atau persalinan (kebanyakan pedoman nasional menghentikan di usia 36 minggu sebelum awitan persalinan aterm).',
  },
  // 42
  {
    topic: 'Epilepsi pada Ibu Hamil: Pemberian Vitamin K1 Sebelum Persalinan?',
    v: 'Ibu hamil dengan epilepsi yang mengonsumsi obat penginduksi enzim hati (seperti Fenitoin atau Karbamazepin) atau ibu hamil penderita TB yang mengonsumsi Rifampisin mendekati persalinan (trimester III). Vitamin apa yang penting diberikan pada bayi baru lahir segera setelah lahir (serta perhatian pada ibu menjelang persalinan sesuai protokol) karena obat penginduksi CYP meningkatkan pemecahan faktor koagulasi bergantung vitamin K?',
    o: [
      'Fitomenadion (Vitamin K1)',
      'Asam askorbat (Vit C)',
      'Vitamin A dosis tinggi',
      'Sianokobalamin (B12)',
      'Suplemen Vitamin D',
    ],
    c: 0,
    e: 'Obat penginduksi enzim mikrosomal (Fenitoin, Fenobarbital, Karbamazepin, Rifampisin) mempercepat klirens Vitamin K dan meningkatkan risiko Vitamin K Deficiency Bleeding (VKDB / HDN) pada neonatus; injeksi Vitamin K1 1 mg IM saat bayi baru lahir wajib mutlak.',
  },
  // 43
  {
    topic: 'Komplikasi Hipertensi Berat pada Janin: Perubahan Doppler Arteri Umbilikalis',
    v: 'Ibu hamil 32 minggu penderita preeklampsia berat kronis dengan janin IUGR menjalani pemantauan USG Doppler arteri umbilikalis. Temuan aliran darah diastolik yang HILANG atau BAHKAN TERBALIK ("absent or reversed end-diastolic flow" / AEDF atau REDF) pada arteri umbilikalis mencerminkan?',
    o: [
      'Gambaran awal kondisi polihidramnion derajat ringan',
      'Variasi posisi janin letak sungsang fisiologis',
      'Plasenta dalam kondisi sehat dengan resistensi rendah',
      'Resistensi plasenta tinggi; risiko IUFD & lahir segera',
      'Temuan normal pada kehamilan kembar dikorionik',
    ],
    c: 3,
    e: 'Normalnya aliran diastolik maju di arteri umbilikalis tetap tinggi sepanjang siklus jantung berkat resistensi rendah vili plasenta; hilang (AEDF) atau terbaliknya aliran diastolik (REDF) menunjukkan obliterasi berat pembuluh plasenta yang menuntut persiapan kortikosteroid pematangan paru dan terminasi segera sesuai usia gestasi.',
  },
  // 44
  {
    topic: 'Komplikasi Preeklampsia pada Mata: Ablasio Retina Serosa vs Kebutaan Kortikal',
    v: 'Seorang ibu dengan preeklampsia berat/eklampsia mengeluh tiba-tiba pandangannya gelap total di kedua mata (amaurosis / kebutaan mendadak). Saat diperiksa, refleks cahaya pupil kedua mata masih bereaksi BAIK namun CT/MRI kepala memperlihatkan edema di lobus oksipital bilateral (PRES). Prognosis penglihatannya setelah tekanan darah terkendali dan kehamilan diterminasi adalah?',
    o: [
      'Harus langsung enukleasi bola mata',
      'Disebabkan katarak kongenital',
      'Wajib operasi transplantasi kornea segera',
      'Buta permanen 100% seumur hidup',
      'Umumnya reversibel',
    ],
    c: 4,
    e: 'Kebutaan pada preeklampsia/eklampsia (baik akibat kebutaan kortikal/PRES maupun ablasio retina eksudatif serosa) umumnya bersifat sementara dan pulih total dalam hari-minggu pasca pengendalian hipertensi dan persalinan.',
  },
  // 45
  {
    topic: 'Kehamilan dengan Penyakit Ginjal Kronis (PGK) & Risiko Obstetrik',
    v: 'Perempuan 32 tahun dengan Penyakit Ginjal Kronis (PGK) stadium 3 (kreatinin dasar 1,7 mg/dL, proteinuria 1 g/hari) hamil 10 minggu. Selama kehamilan normal, kreatinin serum ibu seharusnya sedikit TURUN (biasanya < 0,8 mg/dL) akibat hiperfiltrasi kehamilan. Apa risiko obstetrik utama pada ibu hamil dengan PGK sedang-berat serta peran aspirasi dosis rendah?',
    o: [
      'Risiko preeklampsia berat, persalinan prematur, IUGR, dan penurunan fungsi ginjal ibu sangat meningkat; wajib mendapat Aspirin dosis rendah sejak 12 minggu, kontrol TD ketat, dan pemantauan kreatinin/proteinuria serial',
      'PGK tidak pernah memengaruhi kehamilan sama sekali',
      'Lakukan hemodialisis hanya bila kreatinin > 20 mg/dL',
      'Lanjutkan Ramipril dan Valsartan sepanjang kehamilan',
      'Kreatinin normal pada ibu hamil adalah 2,5 mg/dL',
    ],
    c: 1,
    e: 'Pada kehamilan normal, peningkatan LFG 50% menurunkan kreatinin menjadi ~0,4–0,7 mg/dL; kreatinin ≥ 0,9–1,0 mg/dL saat hamil sudah menandakan penurunan fungsi ginjal bermakna. PGK meningkatkan risiko preeklampsia/preterm/IUGR sehingga memerlukan kolaborasi nefro-fetomaternal.',
  },
  // 46
  {
    topic: 'Kontrol Tekanan Darah Darurat: Ambang Krisis Hipertensi Obstetri',
    v: 'Menurut pedoman ACOG dan POGI mengenai penatalaksanaan krisis hipertensi akut pada kehamilan (sebagai pencegahan utama stroke hemoragik maternal — penyebab kematian terbanyak pada eklampsia!), berapakah nilai tekanan darah yang didefinisikan sebagai hipertensi berat akut (severe-range BP) dan dalam berapa menit antihipertensi kerja cepat harus sudah diberikan sejak terkonfirmasi?',
    o: [
      'Hanya diobati bila sudah kejang 3 kali',
      '≥ 160/110 mmHg; terapi dalam 30–60 menit',
      '≥ 220/140 mmHg saja baru diobati',
      '≥ 140/90 mmHg; diberikan dalam 7 hari',
      '≥ 130/80 mmHg sudah harus rawat ICU',
    ],
    c: 1,
    e: 'ACOG menetapkan tekanan darah sistolik ≥ 160 mmHg atau diastolik ≥ 110 mmHg yang bertahan > 15 menit sebagai hipertensi emergensi obstetri yang wajib mendapat terapi antihipertensi cepat dalam 30–60 menit untuk mencegah stroke perdarahan ibu.',
  },
  // 47
  {
    topic: 'Kapan Boleh Menggunakan Antihipertensi Golongan Diuretik atau Beta-Bloker pada Ibu Hamil?',
    v: 'Mengapa Furosemid (diuretik loop) dan Atenolol (penyekat beta selektif tertentu) TIDAK digunakan sebagai obat antihipertensi rutin jangka panjang untuk hipertensi kronis atau preeklampsia tanpa edema paru pada ibu hamil?',
    o: [
      'Karena atenolol hanya ditujukan untuk pasien pria',
      'Karena diuretik melunakkan serviks terlalu cepat',
      'Turunkan perfusi plasenta & risiko janin IUGR',
      'Karena furosemid memicu kehamilan kembar identik',
      'Karena keduanya menaikkan TD hingga 250 mmHg',
    ],
    c: 2,
    e: 'Pada preeklampsia terjadi hemokonsentrasi dan penurunan volume intravaskular meski tubuh edema; penggunaan diuretik rutin memperparah hipoperfusi plasenta (kecuali indikasi mutlak edema paru/gagal jantung). Atenolol dihindari karena risiko IUGR, sedangkan Labetalol aman.',
  },
  // 48
  {
    topic: 'Hematologi Kehamilan: Anemia Akibat Infeksi Malaria & Cacing Tambang pada Daerah Endemik',
    v: 'Ibu hamil usia kehamilan 22 minggu tinggal di daerah perkebunan pedesaan datang dengan Hb 6,8 g/dL, lemas berat, sesak saat beraktivitas, MCV 66 fL, dan hasil feses menemukan telur cacing tambang serta uji malaria negatif. Selain transfusi PRC terpantau untuk anemia berat simptomatik (Hb < 7 g/dL), apakah pemberian obat cacing Albendazol/Mebendazol aman diberikan pada ibu hamil trimester II–III?',
    o: [
      'Berikan antibiotik Metronidazol oral 7 hari',
      'Aman; Albendazol 400 mg tunggal mulai TM II',
      'Lakukan kuretase karena kadar Hb < 7 g/dL',
      'Dilarang keras sepanjang 9 bulan kehamilan',
      'Ganti dengan Ivermektin tinggi di trimester I',
    ],
    c: 1,
    e: 'Pada ibu hamil dengan kecacingan (atau program daerah endemik), Albendazol/Mebendazol dosis tunggal aman dan dianjurkan diberikan setelah melewati trimester I (pada trimester II atau III) bersama terapi besi dan transfusi bila Hb < 7 g/dL.',
  },
  // 49
  {
    topic: 'Eklampsia dan Sindrom Kompartemen / Hematom Subkapsular Hati pada HELLP',
    v: 'Ibu hamil G2P1A0 penderita sindrom HELLP berat (trombosit 28.000/µL, SGOT 680 U/L) mendadak mengalami nyeri kuadran kanan atas dan bahu kanan yang luar biasa tajam, diikuti penurunan drastis tekanan darah menjadi 70/40 mmHg, takikardia 138 ×/menit, Hb anjlok ke 5,8 g/dL, dan perut membesar tegang dengan tanda cairan bebas intraabdomen pada USG cepat. Komplikasi fatal sindrom HELLP yang baru saja terjadi adalah?',
    o: [
      'Sistitis akut',
      'Ruptur hematoma subkapsular hati',
      'Batu empedu kecil tanpa komplikasi',
      'Akalasia esofagus',
      'Kista ovarium fungsional',
    ],
    c: 1,
    e: 'Nyeri RUQ/epigastrium yang tiba-tiba memberat disertai syok hemoragik akut dan hemoperitoneum pada pasien Sindrom HELLP adalah ruptur hematoma subkapsular kapsul Glisson hati — kegawatan bedah-obstetri berangka kematian sangat tinggi yang butuh resusitasi masif, koreksi koagulopati, laparotomi packing/embolisasi, dan SC segera.',
  },
  // 50
  {
    topic: 'Profilaksis Tromboemboli Vena & Antikoagulan Aman Saat Hamil',
    v: 'Ibu hamil G1P0A0 usia gestasi 16 minggu dengan sindrom antifosfolipid dan riwayat DVT sebelumnya membutuhkan antikoagulan profilaksis sepanjang kehamilan. Obat antikoagulan yang menjadi PILIHAN UTAMA karena aman bagi janin (tidak menembus sawar plasenta) adalah?',
    o: [
      'LMWH subkutan atau UFH (tak tembus plasenta)',
      'Warfarin oral sepanjang trimester I hingga III',
      'Antikoagulan oral Rivaroxaban 20 mg sehari',
      'Klopidogrel dosis muatan setiap minggu rutin',
      'Aspirin dosis antiinflamasi 500 mg 3×/hari',
    ],
    c: 0,
    e: 'UFH dan LMWH tidak menembus sawar plasenta sehingga aman bagi janin dan menjadi antikoagulan standar kehamilan. Warfarin menembus plasenta dan berisiko embriopati warfarin (terutama usia 6–12 minggu) serta perdarahan janin.',
  },
];

export const OBSGYN1_P4_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn1-p4-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 1 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
