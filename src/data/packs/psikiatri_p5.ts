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
    topic: 'Delirium Tremens (Putus Alkohol Berat — Kegawatan Mengancam Nyawa)',
    v: 'Laki-laki 46 tahun peminum alkohol berat harian 15 tahun terakhir dirawat inap karena patah tulang kaki 3 hari lalu sehingga mendadak berhenti minum alkohol. Hari ke-3 rawat ia tiba-tiba sangat bingung disorientasi berat, berkeringat deras, takikardia 134×/menit, TD 175/105 mmHg, demam 38,8°C, tremor kasar, dan berteriak ketakutan melihat ratusan kecoa merayap di dinding (halusinasi visual). Diagnosis dan terapi utama pilihannya adalah?',
    o: [
      'Intoksikasi opioid akut; antidotum nalokson IV',
      'Demensia Alzheimer awitan cepat pascaoperasi',
      'Skizofrenia paranoid; haloperidol tanpa tiamin',
      'Delirium Tremens; Benzodiazepin IV & Tiamin',
      'Sindrom Wernicke; glukosa 40% tanpa tiamin dulu',
    ],
    c: 3,
    e: 'Delirium Tremens muncul 48–96 jam pascahenti alkohol dengan trias delirium berat, hiperaktivitas otonom, dan halusinasi visual/taktil (formikasi); benzodiazepin IV adalah terapi penyelamat nyawa (bukan antipsikotik tunggal!), wajib disertai Tiamin sebelum glukosa.',
  },
  // 2
  {
    topic: 'Ensefalopati Wernicke vs Psikosis Korsakoff pada Alkoholik Kronis',
    v: 'Laki-laki 52 tahun peminum alkohol kronis malnutrisi dibawa ke IGD dalam keadaan bingung berat, jalan sempoyongan (ataksia serebelar), dan kedua bola mata lumpuh melirik ke samping disertai nistagmus (oftalmoplegia). Setelah diberi infus dekstrosa tanpa vitamin terlebih dahulu, kondisinya justru memburuk drastis dan berminggu-minggu kemudian menetap menjadi amnesia anterograd berat dengan suka mengarang cerita palsu untuk menutupi lupa ("konfabulasi"). Dua fase sindrom defisiensi vitamin ini beserta penyebabnya adalah?',
    o: [
      'Defisiensi vitamin B12; cukup diberi asam folat saja',
      'Sindrom serotonin',
      'Ensefalopati Wernicke menjadi Psikosis Korsakoff',
      'Intoksikasi amfetamin',
      'Defisiensi vitamin C; skorbut',
    ],
    c: 2,
    e: 'Ingat trias Ensefalopati Wernicke ("COAT": Confusion, Ophthalmoplegia/nystagmus, Ataxia) akibat defisiensi Tiamin (B1); pemberian glukosa IV tanpa Tiamin terlebih dahulu menghabiskan sisa tiamin sel neuron sehingga mencetuskan kerusakan permanen Sindrom Korsakoff.',
  },
  // 3
  {
    topic: 'Intoksikasi Opioid Akut (Overdosis Heroin / Morfin / Fentanil)',
    v: 'Laki-laki 26 tahun ditemukan tidak sadarkan diri di kamar mandi dengan bekas suntikan di lengan. Pemeriksaan di IGD menunjukkan trias klasik overdosis zat: koma (GCS 6), depresi napas berat (RR 6×/menit dangkal sianotik), dan kedua pupil sangat mengecil seperti ujung jarum ("pinpoint pupils / miosis"). Tindakan prioritas sekaligus antidotum spesifiknya adalah?',
    o: [
      'Amankan jalan napas/ventilasi & beri Nalokson',
      'Flumazenil IV tanpa memberikan bantuan ventilasi',
      'Suntikan antipsikotik haloperidol 5 mg IM segera',
      'Suntikan diazepam 10 mg intravena bolus cepat',
      'Pemberian antidotum N-asetilsistein oral segera',
    ],
    c: 0,
    e: 'Trias overdosis opioid: depresi SSP/koma, depresi napas (RR < 12×/menit — penyebab kematian utama!), dan miosis pinpoint; dibalikkan cepat dengan oksigenasi/ventilasi + Nalokson (hati-hati dosis titrasi rendah pada pecandu agar tidak langsung memicu putus opioid hebat).',
  },
  // 4
  {
    topic: 'Sindrom Putus Opioid (Opioid Withdrawal) — Klinis & Penanganan',
    v: 'Laki-laki 29 tahun pengguna heroin rutin datang dengan keluhan sangat kesakitan tidak nyaman: menguap terus-menerus, mata dan hidung berair (lakrimasi-rinorea), pupil melebar (midriasis), merinding seperti kulit angsa ("gooseflesh / cold turkey"), mual muntah, diare, kram perut hebat, dan nyeri otot menyeluruh sejak 18 jam berhenti menyuntik. Bagaimana sifat ancaman nyawanya dan terapi substitusi/simtomatiknya?',
    o: [
      'Diagnosis gastroenteritis tifoid dan beri seftriakson',
      'Berikan suntikan haloperidol 20 mg intravena langsung',
      'Paling mematikan lewat kejang seperti putus alkohol',
      'Putus opioid tak mengancam nyawa; substitusi / Klonidin',
      'Wajib disuntik antidotum Nalokson dosis besar segera',
    ],
    c: 3,
    e: 'Putus opioid menimbulkan gejala mirip flu berat + midriasis + piloereksi + diare/kram, umumnya non-fatal (kecuali dehidrasi berat bayi/lansia); terapi detoksifikasi/rumatan memakai Metadon, Buprenorfin, atau Klonidin.',
  },
  // 5
  {
    topic: 'Intoksikasi Stimulan (Amfetamin / Sabu / Kokain) vs Putus Zatnya',
    v: 'Laki-laki 24 tahun dibawa dari kelab malam dalam kondisi sangat bersemangat agresif, berbicara cepat tanpa henti, berkeringat deras, TD 185/110 mmHg, nadi 138×/menit, suhu 38,5°C, pupil DILATASI MIDRIASIS simetris, nyeri dada, dan curiga paranoid (pada pengguna kokain juga sering ada sensasi serangga merayap di bawah kulit — "formication / cocaine bugs"). Langkah tata laksana akut di IGD yang paling tepat dan obat yang HARUS DIHINDARI pada nyeri dada kokain adalah?',
    o: [
      'Berikan antidotum Flumazenil IV pada kasus intoksikasi',
      'Ruang tenang, hidrasi, pendinginan & Benzodiazepin IV',
      'Suntikan antidotum Nalokson intramuskular sesegera mungkin',
      'Tambahkan kafein intravena untuk menjaga kesadaran pasien',
      'Berikan Propranolol IV tunggal untuk takikardia kokain',
    ],
    c: 1,
    e: 'Intoksikasi amfetamin/kokain memicu badai simpatomimetik (midriasis, takikardia, hipertensi, hipertermia, agitasi/psikosis); benzodiazepin adalah terapi awal terbaik untuk menenangkan SSP sekaligus menurunkan tonus simpatis, sementara beta-blocker non-selektif dihindari pada kokain akut.',
  },
  // 6
  {
    topic: 'Gejala Putus Stimulan ("Crash")',
    v: 'Laki-laki 27 tahun yang baru saja menghentikan pemakaian metamfetamin (sabu) setelah pesta 5 hari berturut-turut datang dengan kondisi sangat lemas, tidur hampir sepanjang hari hingga 16 jam (hipersomnia), nafsu makan sangat besar (hiperfagia), mimpi sangat hidup, mood sangat tertekan murung (disforia berat), serta ideasi bunuh diri. Fase putus zat stimulan ini disebut?',
    o: [
      'Stimulant withdrawal',
      'Intoksikasi opioid',
      'Delirium tremens',
      'Sindrom serotonin',
      'Putus benzodiazepin',
    ],
    c: 0,
    e: 'Kebalikan dari intoksikasi stimulan, sindrom putus amfetamin/kokain ("crash") ditandai disforia depresif berat, kelelahan, hiperfagia, dan hipersomnia sehingga pemantauan risiko bunuh diri sangat penting.',
  },
  // 7
  {
    topic: 'Intoksikasi Kanabis (Ganja / Mariyuana)',
    v: 'Remaja 19 tahun dibawa temannya ke IGD karena tertawa-tawa tanpa sebab lalu tiba-tiba panik merasa waktu berjalan sangat lambat, persepsi warna lebih terang, mulut sangat kering, nafsu makan meningkat mendadak ("munchies"), takikardia ringan 105×/menit, dan KEDUA MATA TAMPAK MERAH (injeksi konjungtiva) tanpa perubahan ukuran pupil mencolok. Zat yang paling mungkin dikonsumsi adalah?',
    o: [
      'Heroin (pupil pinpoint)',
      'Benzodiazepin dosis tinggi',
      'Kanabis / Ganja',
      'Organofosfat',
      'Metanol',
    ],
    c: 2,
    e: 'Injeksi konjungtiva bilateral, mulut kering, peningkatan nafsu makan, perlambatan persepsi waktu, dan relaksasi atau kecemasan paranoid akut merupakan tanda klasik intoksikasi kanabis (tetrahidrokanabinol/THC).',
  },
  // 8
  {
    topic: 'Overdosis & Sindrom Putus Benzodiazepin / Barbiturat',
    v: 'Perempuan 45 tahun yang meminum Alprazolam dosis tinggi 4–6 mg/hari selama 5 tahun mendadak menghentikan seluruh obatnya 3 hari lalu karena kehabisan resep. Kini ia datang dengan cemas ekstrem, tremor tangan, berkeringat, kepekaan berlebih terhadap cahaya/suara, takikardia, dan mengalami KEJANG TONIK-KLONIK UMUM di IGD! Sebaliknya, pada kasus overdosis benzodiazepin murni tanpa alkohol/TCA, antidotum spesifiknya (yang dilarang pada pemakai kronis karena justru memicu kejang putus obat!) adalah?',
    o: [
      'Antidotum nalokson digunakan untuk kedua kondisi tersebut',
      'Berikan haloperidol 20 mg untuk kejang putus benzodiazepin',
      'Berikan injeksi atropin IV untuk putus benzodiazepin akut',
      'Suntik flumazenil pada pasien kejang putus alprazolam kronis',
      'Putus BZD bisa kejang fatal (tapering); overdosis = Flumazenil',
    ],
    c: 4,
    e: 'Putus zat depresan GABAergik (alkohol, benzodiazepin, barbiturat) dapat berakibat fatal karena kejang dan status epileptikus; pemberian Flumazenil pada pasien dependen benzodiazepin kronis atau overdosis campuran TCA sangat berbahaya karena memicu kejang refrakter!',
  },
  // 9
  {
    topic: 'Intoksikasi Halusinogen (LSD / Psilocybin) & PCP (Fensiklidin)',
    v: 'Mahasiswa 22 tahun datang ke IGD sangat gaduh dengan kekuatan fisik luar biasa hingga butuh beberapa petugas untuk menahannya, berkeringat, kebal terhadap rasa sakit, berhalusinasi, dan pada pemeriksaan mata ditemukan NISTAGMUS VERTIKAL DAN HORIZONTAL MENCOLOK! Zat halusinogen disosiatif antagonis reseptor NMDA yang klasik menimbulkan gejala nistagmus vertikal + perilaku agresif kebal nyeri ini adalah?',
    o: [
      'Ganja (injeksi konjungtiva)',
      'Kafein',
      'Opioid (pupil pinpoint)',
      'Nikotin',
      'Phencyclidine',
    ],
    c: 4,
    e: 'PCP (antagonis reseptor NMDA serupa ketamin) memiliki ciri khas klasik berupa nistagmus vertikal/horizontal, analgesia/kebal nyeri, agitasi agresif berat, hipertensi, dan takikardia (diterapi di ruang tenang rendah stimulus + benzodiazepin).',
  },
  // 10
  {
    topic: 'Intoksikasi Alkohol Akut & Skrining Penyalahgunaan Alkohol (CAGE / AUDIT)',
    v: 'Dalam skrining singkat penyalahgunaan alkohol di klinik dokter umum memakai kuesioner klasik CAGE (4 pertanyaan), keempat huruf C-A-G-E tersebut secara berurutan mewakili pertanyaan mengenai?',
    o: [
      'Cut down, Annoyed, Guilty, dan Eye-opener',
      'Cepat marah, Anak, Gaji, dan Emosi',
      'Cek darah, Alkohol tes, Gula darah, dan EKG',
      'Cemas, Amnesia, Gagal hati, dan Edema',
      'Cidera kepala, Agitasi, Gelisah, dan Ensefalopati',
    ],
    c: 0,
    e: 'Kuesioner CAGE (Cut down, Annoyed, Guilty, Eye-opener) adalah alat skrining cepat alkoholisme (skor >= 2 sensitivitas dan spesifisitas tinggi untuk Alcohol Use Disorder).',
  },
  // 11
  {
    topic: 'Intoksikasi Inhalansia (Lem Aibon / Bensin / Toluena) pada Remaja',
    v: 'Remaja jalanan 15 tahun dibawa warga dalam keadaan bicara pelo, sempoyongan seperti mabuk alkohol, euforia singkat, dan tampak bercak ruam kering kemerahan serta bau bahan kimia menyengat di sekitar hidung dan mulutnya ("glue sniffer’s rash"). Penyalahgunaan pelarut organik volatil (inhalansia) ini membawa risiko kematian mendadak paling fatal segera saat menghirup akibat mekanisme?',
    o: [
      'Osteoporosis dini',
      'Katarak akut',
      'Hipoglikemia berat setelah 3 hari',
      'Trombosis vena retina',
      '"Sudden Sniffing Death Syndrome"',
    ],
    c: 4,
    e: 'Inhalansia (toluena, bensin, lem, propelan) merupakan depresan SSP cepat dengan tanda bau kimia/ruam perioral; bahaya akut paling mematikan adalah Sudden Sniffing Death akibat aritmia ventrikel yang dipicu sensitisasi miokard terhadap katekolamin.',
  },
  // 12
  {
    topic: 'Terapi Farmakologi Rumatan Gangguan Penggunaan Alkohol (Alcohol Use Disorder)',
    v: 'Laki-laki 42 tahun penderita ketergantungan alkohol yang sudah berhasil melewati fase detoksifikasi akut kini sangat termotivasi mencegah kambuh minum lagi ("relapse prevention") bersamaan dengan konseling/Alcoholics Anonymous. Selain Naltrekson (antagonis opioid mengurangi craving & efek euforia) dan Disulfiram (memicu reaksi muntah hebat asetaldehida bila minum alkohol), obat pilihannya yang aman pada pasien dengan PENYAKIT HATI KRONIS karena diekskresikan lewat ginjal adalah?',
    o: [
      'Metadon dosis tinggi',
      'Akamprosat (Acamprosate)',
      'Amfetamin oral',
      'Haloperidol depot',
      'Diazepam 3×10 mg seumur hidup',
    ],
    c: 1,
    e: 'Tiga obat lini utama mencegah relaps alkoholisme: Naltrekson (hindari bila masih pakai opioid atau hepatitis akut berat), Akamprosat (aman untuk hati, hindari di gagal ginjal berat), dan Disulfiram (menghambat aldehid dehidrogenase sehingga menumpuk asetaldehida toksik bila minum alkohol).',
  },
  // 13
  {
    topic: 'Tahapan Perubahan Perilaku Prochaska-DiClemente (Motivational Interviewing)',
    v: 'Seorang perokok berat dan peminum alkohol datang berobat hipertensi, dan ketika dokter menanyakan kebiasaan minumnya pasien berkata: "Saya tahu sih minum tiap malam mulai merusak lever saya dan bikin darah tinggi, jadi kadang saya kepikiran ingin berhenti bulan depan, tapi jujur masih berat ninggalin teman nongkrong." Tahap kesiapan berubah pasien ini menurut model Transtheoretical Prochaska-DiClemente adalah?',
    o: [
      'Aksi (sudah mulai melakukan perubahan aktif)',
      'Kontemplasi (sadar masalah, menimbang berubah)',
      'Pemeliharaan (mempertahankan perubahan lama)',
      'Persiapan (sudah merencanakan langkah nyata)',
      'Prekontemplasi (belum merasa ada masalah)',
    ],
    c: 1,
    e: 'Tahapan perubahan perilaku: Prekontemplasi (belum sadar/tak berniat berubah) → Kontemplasi (ambivalen sadar untung-rugi) → Persiapan (berencana segera dalam 30 hari) → Aksi (perubahan nyata < 6 bln) → Pemeliharaan (>= 6 bln) → Relaps.',
  },
  // 14
  {
    topic: 'Gangguan Tidur: Insomnia Primer & Prinsip Higiene Tidur / CBT-I',
    v: 'Perempuan 35 tahun mengeluh selama 4 bulan terakhir minimal 4 malam seminggu sulit sekali memulai tidur (> 1 jam berbaring gelisah) dan sering terbangun malam, menyebabkan lelah serta mengantuk saat bekerja siang hari. Tidak ada depresi, gangguan cemas berat, sleep apnea, atau pemakaian zat. Selain CBT-I (Cognitive Behavioral Therapy for Insomnia — terapi lini pertama paling dianjurkan!), aturan "Stimulus Control" dalam higiene tidur yang benar bagi pasien adalah?',
    o: [
      'Kasur hanya untuk tidur/seks; keluar bila > 20 mnt tak tidur',
      'Minum alkohol 1 gelas tepat sebelum tidur sebagai obat tidur',
      'Minum kopi kental sore hari disertai tidur siang 3 jam',
      'Tetap berbaring berjam-jam bermain ponsel dan melihat jam',
      'Langsung konsumsi diazepam 10 mg setiap malam seumur hidup',
    ],
    c: 0,
    e: 'CBT-I (termasuk stimulus control, sleep restriction, relaksasi, dan higiene tidur) merupakan terapi lini pertama insomnia kronis sebelum farmakoterapi (hipnotik seperti zolpidem/ramelteon hanya jangka pendek).',
  },
  // 15
  {
    topic: 'Narkolepsi (Tetrad Klasik & Defisiensi Hipokretin/Orexin)',
    v: 'Mahasiswa 22 tahun mengeluh sejak 1 tahun lalu sering mengalami serangan kantuk siang hari tak tertahankan hingga tiba-tiba tertidur saat kuliah/mengobrol, disertai gejala aneh: setiap kali ia tertawa terbahak-bahak atau terkejut gembira, kedua lututnya dan rahangnya mendadak lemas kehilangan tonus otot seketika hingga terjatuh terduduk selama beberapa detik dalam kondisi masih SADAR PENUH ("katapleksi")! Juga sering mengalami kelumpuhan sesaat saat baru bangun tidur ("sleep paralysis") dan halusinasi hipnagogik. Diagnosis dan kelainan neurokimiawinya adalah?',
    o: [
      'Obstructive Sleep Apnea akibat obesitas sentral berat',
      'Narkolepsi (defisiensi Hipokretin); Modafinil & Oksibat',
      'Epilepsi mioklonik juvenil dengan serangan pagi hari',
      'Insomnia psikofisiologis kronis akibat kurang tidur',
      'Gangguan konversi disosiatif pascakonflik interpersonal',
    ],
    c: 1,
    e: 'Tetrad klasik Narkolepsi: kantuk siang hari berlebihan (serangan tidur mendadak), Katapleksi (hilangnya tonus otot mendadak dipicu emosi kuat seperti tertawa, patognomonik narkolepsi tipe 1 akibat hilangnya neuron orexin/hipokretin), sleep paralysis, dan halusinasi hipnagogik/hipnopompik.',
  },
  // 16
  {
    topic: 'Parasomnia Tidur REM: REM Sleep Behavior Disorder (RBD) vs Somnambulisme',
    v: 'Laki-laki 64 tahun dibawa istrinya karena selama 6 bulan terakhir saat tidur menjelang subuh ia sering berteriak, meninju, dan menendang ke udara seolah-olah sedang bertarung membela diri (memerankan langsung isi mimpinya!) hingga tak sengaja memukul istrinya — saat dibangunkan ia langsung sadar penuh dan ingat persis mimpi bertarung tersebut. Kondisi akibat hilangnya atonia otot normal saat tidur REM ini sangat sering menjadi tanda awal penyakit neurodegeneratif apa beberapa tahun kemudian?',
    o: [
      'REM Sleep Behavior Disorder (RBD)',
      'Night terror pada tidur NREM',
      'Somnambulisme biasa yang sepenuhnya jinak seperti pada anak SD',
      'Narkolepsi tipe 1',
      'Skizofrenia paranoid',
    ],
    c: 0,
    e: 'Normalnya tidur REM disertai atonia otot total agar kita tidak memeragakan mimpi; hilangnya atonia ini menimbulkan RBD (biasanya pria > 50 tahun yang memeragakan mimpi agresif menjelang pagi) dan sering mendahului Penyakit Parkinson/Lewy Body Dementia (berbeda dari somnambulisme tidur berjalan yang terjadi di NREM N3 awal malam dengan amnesia).',
  },
  // 17
  {
    topic: 'Anoreksia Nervosa (Tipe Restriktif & Binge-Purging) + Komplikasi Medis',
    v: 'Remaja perempuan 16 tahun (tinggi 162 cm, berat badan turun drastis menjadi 36 kg — IMT 13,7 kg/m2) tetap merasa dirinya "terlalu gemuk dan perutnya buncit" sehingga menolak makan nasi/lemak, berolahraga 3 jam sehari, dan tidak mendapat haid selama 7 bulan (amenorea sekunder). Pemeriksaan: bradikardia 46×/menit, hipotensi 85/55 mmHg, kulit kering, rambut lanugo halus di punggung, serta hipotermia. Dua diagnosis dan prioritas bahaya paling mematikan saat memulai makan kembali adalah?',
    o: [
      'Skizofrenia hebefrenik; berikan antipsikotik haloperidol',
      'Obesitas morbid sekunder akibat gangguan metabolik',
      'Hipertiroidisme berat; berikan terapi propiltiourasil',
      'Bulimia nervosa; langsung berikan antidepresan bupropion',
      'Anoreksia Nervosa; rawat inap & refeeding pantau elektrolit',
    ],
    c: 4,
    e: 'Anoreksia Nervosa ditandai berat badan jauh di bawah normal (< persentil 5 / IMT < 17–18,5), ketakutan intens gemuk, dan distorsi citra tubuh; memiliki mortalitas tertinggi (bunuh diri & gagal jantung/aritmia), dan pemberian makan terlalu cepat berisiko hipofosfatemia berat Refeeding Syndrome!',
  },
  // 18
  {
    topic: 'Bulimia Nervosa vs Anoreksia Nervosa Tipe Binge-Purging',
    v: 'Perempuan 22 tahun datang karena sering makan dalam porsi sangat besar tanpa kendali dalam 2 jam (binge eating) dua kali seminggu selama 4 bulan terakhir, lalu karena sangat bersalah takut gemuk ia selalu memuntahkan makanannya secara paksa di kamar mandi atau minum obat pencahar. IMT pasien NORMAL (21 kg/m2), namun terdapat tanda khas berupa pembengkakan kelenjar parotis bilateral ("chipmunk cheeks"), erosi email gigi belakang, kalus kapalan di punggung jari tangan ("Russell sign"), serta alkalosis metabolik hipokalemik-hipokloremik. Diagnosis dan farmakoterapi pilihannya adalah?',
    o: [
      'Bulimia Nervosa; CBT + Fluoksetin',
      'Gastritis kronis; omeprazol saja',
      'Binge-Eating Disorder',
      'Parotitis mumps akut',
      'Anoreksia nervosa; langsung beri bupropion',
    ],
    c: 0,
    e: 'Trias kompensasi muntah kronis bulimia: Russell sign (kapalan dorsum jari akibat merangsang muntah), erosi email gigi lingual akibat asam lambung, hipertrofi kelenjar parotis, dan hipokalemia/alkalosis metabolik; terapi terbaik CBT + Fluoksetin 60 mg/hari.',
  },
  // 19
  {
    topic: 'Binge-Eating Disorder (Gangguan Makan Berlebihan Tanpa Perilaku Kompensasi)',
    v: 'Perempuan 32 tahun dengan IMT 33 kg/m2 datang mengeluh minimal 2 kali seminggu selama 6 bulan terakhir mengalami episode makan sangat cepat dalam jumlah amat besar hingga perut terasa nyeri penuh padahal tidak lapar, sering makan sembunyi-sembunyi karena malu, dan sangat tertekan setelahnya — NAMUN ia TIDAK PERNAH memuntahkan makanan, menyalahgunakan pencahar, berpuasa ekstrem, maupun berolahraga kompulsif berlebihan. Diagnosisnya adalah?',
    o: [
      'Bulimia nervosa',
      'Sindrom Prader-Willi',
      'Hipotiroidisme',
      'Binge-Eating Disorder',
      'Anoreksia nervosa',
    ],
    c: 3,
    e: 'Binge-Eating Disorder dibedakan dari Bulimia Nervosa oleh tidak adanya perilaku kompensasi rutin (self-induced vomiting, laksatif, puasa, olahraga berlebihan) pasca episode binge eating.',
  },
  // 20
  {
    topic: 'Disfungsi Seksual: Disfungsi Ereksi Organik vs Psikogenik',
    v: 'Laki-laki 36 tahun mengeluh sejak 3 bulan terakhir gagal mempertahankan ereksi setiap kali hendak berhubungan intim dengan istrinya setelah ia dimutasi turun jabatan di kantor. Namun saat ditanya lebih lanjut, pasien mengaku MASIH SERING mengalami ereksi pagi hari yang keras normal saat bangun tidur ("nocturnal penile tumescence / morning erection") dan ereksi normal saat masturbasi. Kesimpulan etiologi dan pendekatan terapi utamanya adalah?',
    o: [
      'Disfungsi ereksi psikogenik; psikoterapi seks ± PDE-5i',
      'Kerusakan vaskular penis permanen akibat diabetes berat; prostesis',
      'Infertilitas pria akibat azoospermia obstruktif bilateral',
      'Hipogonadisme primer dengan kadar testosteron sangat rendah',
      'Karsinoma prostat stadium lanjut dengan invasi saraf pelvis',
    ],
    c: 0,
    e: 'Adanya ereksi nokturnal atau pagi hari yang kuat, awitan mendadak terkait stresor/pasangan tertentu, serta usia muda mengarah kuat pada Disfungsi Ereksi Psikogenik (berbeda dari DE organik vaskular/neuropati DM yang bertahap dan meniadakan ereksi pagi/nokturnal sekalipun).',
  },
  // 21
  {
    topic: 'Kontraindikasi Mutlak Obat Sildenafil / Tadalafil (Inhibitor PDE-5)',
    v: 'Laki-laki 58 tahun dengan disfungsi ereksi organik datang meminta resep Sildenafil (Viagra). Pasien juga menderita penyakit jantung koroner dan rutin mengantongi tablet Isosorbid Dinitrat (ISDN) / Nitrogliserin sublingual untuk nyeri dada anginanya. Mengapa dokter MUTLAK DILARANG meresepkan Sildenafil bersama obat Nitrat?',
    o: [
      'Karena menyebabkan priapismus pada 100% pasien jantung',
      'Sinergi cGMP picu vasodilatasi masif & hipotensi fatal',
      'Karena kombinasi memicu hipertensi maligna 260/140 mmHg',
      'Karena merusak saraf retina permanen pada dosis pertama',
      'Karena Sildenafil memicu kejang hebat bila bertemu ISDN',
    ],
    c: 1,
    e: 'Kombinasi inhibitor PDE-5 (sildenafil, tadalafil, vardenafil) dengan nitrat organik (nitrogliserin, ISDN, isosorbid mononitrat) adalah kontraindikasi absolut akibat risiko syok hipotensi refrakter.',
  },
  // 22
  {
    topic: 'Ejakulasi Dini (Premature Ejaculation) — Terapi Perilaku & Farmakologi',
    v: 'Laki-laki 29 tahun sehat mengeluh selalu mengalami ejakulasi dalam waktu < 30–60 detik setelah penetrasi vagina sejak pertama kali menikah sehingga tidak mampu menundanya dan menyebabkan distres dalam rumah tangga. Selain teknik perilaku "Start-Stop" dan "Squeeze Technique" (Masters & Johnson), golongan obat oral off-label/khusus paling efektif untuk memperpanjang latensi ejakulasi adalah?',
    o: [
      'Testosteron injeksi tinggi',
      'Sildenafil sebagai pengganti teknik perilaku',
      'SSRI atau lidokain-prilokain topikal',
      'Metilfenidat',
      'Haloperidol 5 mg 3×/hari',
    ],
    c: 2,
    e: 'Ejakulasi dini (IELT < 1 menit persisten) ditangani kombinasi latihan perilaku (metode squeeze / start-stop) dan SSRI (dapoksetin on-demand atau paroksetin/sertralin dosis rendah) atau anestesi topikal ringan.',
  },
  // 23
  {
    topic: 'Gangguan Parafilia: Eksibisionisme vs Voyeurisme vs Fetishisme vs Froteurisme',
    v: 'Laki-laki 31 tahun ditangkap warga karena selama 8 bulan terakhir secara berulang mencari kepuasan seksual intens dengan cara membuka ritsleting celana dan memamerkan alat kelaminnya secara tiba-tiba kepada perempuan asing yang tidak menduganya di taman sepi, tanpa berniat memperkosa lebih lanjut, justru merasa puas melihat ekspresi terkejut/takut korban. Gangguan preferensi seksual (parafilia) ini disebut?',
    o: [
      'Voyeurisme (mengintip orang telanjang/berhubungan tanpa sepengetahuan korban)',
      'Transvestisme fetisistik',
      'Fetishisme (gairah seksual berpusat pada benda mati seperti sepatu atau pakaian dalam)',
      'Froteurisme (menggesek-gesekkan alat kelamin ke tubuh orang lain tanpa izin di keramaian seperti kereta penuh sesak)',
      'Eksibisionisme',
    ],
    c: 4,
    e: 'Definisi parafilia utama: Eksibisionisme (memamerkan genital ke orang asing tak menduga), Voyeurisme (mengintip privasi orang lain), Froteurisme (menggesekkan tubuh/genital di tempat ramai), Fetishisme (benda mati), Pedofilia (anak prapubertas >= 13 thn ke bawah, pelaku >= 16 thn dan beda >= 5 thn).',
  },
  // 24
  {
    topic: 'Putus Nikotin (Tembakau) & Pilihan Terapi Berhenti Merokok',
    v: 'Laki-laki 40 tahun perokok 2 bungkus/hari selama 20 tahun berniat kuat berhenti merokok bulan ini namun takut gagal karena pernah mencoba berhenti mendadak lalu mengalami gelisah, mudah marah, sulit konsentrasi, nafsu makan naik, dan ngidam rokok berat. Tiga pilihan farmakoterapi lini pertama berbasis bukti yang menggandakan tingkat keberhasilan berhenti merokok adalah?',
    o: [
      'Metadon dosis rendah',
      '(1) Nicotine Replacement Therapy, (2) Vareniklin, dan (3) Bupropion SR',
      'Kortikosteroid oral dan antibiotik',
      'Rokok elektrik berkadar nikotin ganda seumur hidup tanpa target berhenti',
      'Alprazolam jangka panjang dan haloperidol',
    ],
    c: 1,
    e: 'Vareniklin (agonis parsial reseptor nikotinik asetilkolin), Bupropion SR, dan NRT kombinasi (patch + kerja pendek) adalah tiga farmakoterapi lini pertama paling efektif ditambah konseling perilaku.',
  },
  // 25
  {
    topic: 'Intoksikasi Metanol (Oplosan Miras) — Kebutaan & Antidotum Fomepizol / Etanol',
    v: 'Laki-laki 31 tahun datang ke IGD 18 jam setelah pesta minuman keras oplosan bersama teman-temannya (dua temannya sudah meninggal!) dengan keluhan penglihatan mendadak buram kabur seperti melihat badai salju ("snowfield vision"), sakit kepala, mual muntah, nyeri perut, serta napas cepat dalam (Kussmaul) akibat asidosis metabolik anion gap tinggi berat (pH 7,05, bikarbonat 8 mEq/L, osmolal gap meningkat). Antidotum penghambat alkohol dehidrogenase spesifik untuk mencegah metabolisme menjadi asam format perusak saraf optik adalah?',
    o: [
      'Antidotum nalokson intravena dosis tunggal saja',
      'Arang aktif dosis tunggal lewat selang nasogastrik',
      'Injeksi atropin IV dan reaktivator pralidoksim',
      'Pemberian antidotum flumazenil intravena segera',
      'Fomepizol/Etanol IV, Asam Folinat, NaHCO3 & HD cito',
    ],
    c: 4,
    e: 'Metanol dimetabolisme alkohol dehidrogenase menjadi formaldehida lalu ASAM FORMAT yang sangat toksik terhadap retina/nervus optikus dan memicu asidosis metabolik anion gap lebar; Fomepizol (atau etanol) memblok alkohol dehidrogenase dan hemodialisis segera membuang metanol & asam format.',
  },
  // 26
  {
    topic: 'Rumatan Metadon vs Buprenorfin pada Ketergantungan Opioid (Harm Reduction)',
    v: 'Dalam program terapi rumatan opioid (Opioid Substitution Therapy) bagi pecandu heroin suntik guna mencegah overdosis dan penularan HIV/Hepatitis C melalui jarum suntik bergantian, perbedaan farmakologis praktis paling penting antara Metadon vs Buprenorfin-Nalokson adalah?',
    o: [
      'Buprenorfin harus disuntikkan ke vena setiap jam',
      'Metadon adalah antagonis murni seperti nalokson; buprenorfin adalah stimulan seperti kokain',
      'Metadon tidak boleh diminum secara oral',
      'Metadon agonis penuh; Buprenorfin parsial',
      'Keduanya hanya diberikan sekali seumur hidup lalu sembuh total',
    ],
    c: 3,
    e: 'Buprenorfin (agonis parsial afinitas tinggi) memiliki ceiling effect mencegah depresi napas fatal, namun karena afinitasnya tinggi menggusur agonis penuh ia baru boleh dimulai setelah pasien menunjukkan gejala putus zat ringan-sedang agar tidak memicu precipitated withdrawal.',
  },
  // 27
  {
    topic: 'Naltrekson vs Nalokson pada Manajemen Ketergantungan Opioid & Alkohol',
    v: 'Kedua nama obat ini hampir mirip: Nalokson dan Naltrekson (keduanya antagonis reseptor opioid). Apa perbedaan fungsi klinis paling mendasar antara Nalokson dengan Naltrekson?',
    o: [
      'Nalokson tablet bulanan; Naltrekson injeksi harian untuk nyeri',
      'Nalokson digunakan sebagai pengganti nikotin agar berhenti merokok',
      'Nalokson kerja singkat untuk overdosis; Naltrekson cegah relaps',
      'Naltrekson hanya diindikasikan untuk keracunan parasetamol akut',
      'Kedua obat tersebut merupakan agonis opioid kuat seperti morfin',
    ],
    c: 2,
    e: 'Nalokson = gawat darurat membalikkan overdosis opioid (t1/2 pendek 30–90 menit); Naltrekson = oral/depot jangka panjang mencegah relaps setelah detoksifikasi alkohol/opioid tuntas (memberi naltrekson pada pasien yang masih aktif memakai opioid akan memicu putus zat hebat!).',
  },
  // 28
  {
    topic: 'Obstructive Sleep Apnea (OSA) vs Insomnia Primer',
    v: 'Laki-laki 48 tahun dengan IMT 34 kg/m2, lingkar leher lebar, dan hipertensi resisten mengeluh selalu bangun pagi dengan mulut kering, sakit kepala tumpul, dan sangat mengantuk di siang hari hingga tertidur saat menyetir di lampu merah. Istrinya melaporkan suaminya mendengkur sangat keras setiap malam diselingi jeda napas berhenti 15–20 detik lalu tersentak terengah ("gasping"). Langkah diagnostik baku emas dan terapi utamanya adalah?',
    o: [
      'Insomnia psikofisiologis; berikan zolpidem dan alprazolam dosis tinggi sebelum tidur',
      'Sleep terror NREM',
      'OSA; polisomnografi, CPAP & turunkan berat badan',
      'Narkolepsi dengan katapleksi',
      'Depresi melankolis; amitriptilin',
    ],
    c: 2,
    e: 'OSA klasik pada pria paruh baya obesitas mendengkur keras dengan jeda apnea terobservasi dan kantuk siang berat; sedatif/benzodiazepin dan alkohol memperparah kolaps jalan napas sehingga kontraindikasi sebelum CPAP.',
  },
  // 29
  {
    topic: 'Pika (Pica) & Rumination Disorder (Gangguan Makan Spesifik)',
    v: 'Seorang anak usia 6 tahun (atau ibu hamil dengan anemia berat) secara menetap selama > 1 bulan memiliki kebiasaan aneh memakan benda-benda bukan makanan tidak bergizi seperti tanah liat, kapur tulis, serpihan cat tembok, atau kertas secara berulang bukan bagian dari praktik budaya setempat. Kondisi ini beserta dua pemeriksaan penting yang perlu dilakukan pada anak adalah?',
    o: [
      'Pika; cek kadar feritin/Fe, timbal & parasit usus',
      'Gangguan binge-eating disorder tanpa kompensasi',
      'Skizofrenia hebefrenik dengan perilaku aneh',
      'Bulimia nervosa; berikan antidepresan fluoksetin',
      'Anoreksia nervosa; rawat inap untuk refeeding',
    ],
    c: 0,
    e: 'Pika adalah konsumsi menetap bahan non-nutritif/non-makanan >= 1 bulan pada usia perkembangan di mana hal itu tidak wajar (> 2 tahun); wajib mengecek anemia defisiensi besi, defisiensi zinc, dan intoksikasi timbal/bezoar.',
  },
  // 30
  {
    topic: 'Somnambulisme (Sleepwalking) pada Anak — Penanganan Aman & Edukasi',
    v: 'Anak laki-laki 7 tahun dibawa orang tuanya karena sudah 4 kali dalam 2 bulan terakhir sekitar 1–2 jam setelah tertidur malam ia tiba-tiba bangun duduk lalu berjalan keliling ruang tamu dengan mata terbuka menatap kosong, tidak menjawab jelas saat diajak bicara, lalu kembali ke kasur dan paginya SAMA SEKALI TIDAK INGAT pernah berjalan malam. Nasihat penanganan terbaik untuk orang tua adalah?',
    o: [
      'Ikat tubuh anak di tempat tidur setiap malam menjelang tidur',
      'Berikan haloperidol 5 mg setiap malam agar tidak jalan',
      'Somnambulisme; amankan lingkungan & bimbing lembut kembali',
      'Diagnosis epilepsi grand mal dan berikan fenitoin rutin',
      'Lakukan CT scan kepala dan operasi bedah saraf segera',
    ],
    c: 2,
    e: 'Somnambulisme terjadi pada tidur NREM awal malam dengan amnesia pagi hari; pada anak umumnya jinak membaik seiring maturasi sistem saraf — prioritasnya adalah pengamanan fisik rumah (kunci jendela/pintu/tangga) dan higiene tidur cukup.',
  },
  // 31
  {
    topic: 'Penyakit Medis vs Gangguan Tidur: Restless Legs Syndrome (RLS)',
    v: 'Perempuan 45 tahun penderita penyakit ginjal kronis atau anemia defisiensi besi mengeluh setiap malam menjelang tidur kakinya terasa sangat tidak nyaman (seperti ada yang merayap/berdenyut di dalam betis) disertai dorongan tak tertahankan untuk menggerak-gerakkan kakinya — keluhan memburuk saat diam berbaring malam hari dan MEREDA SESAAT ketika bangun berjalan atau menggoyangkan kaki! Diagnosis dan evaluasi awal wajibnya adalah?',
    o: [
      'Neuropati motorik perifer berat akibat defisiensi B1',
      'Akatisia akibat haloperidol meski tidak minum obat jiwa',
      'Tardive dyskinesia akibat hipersensitivitas reseptor D2',
      'Restless Legs Syndrome; cek feritin & agonis dopamin',
      'Varises vena tungkai berat yang butuh operasi segera',
    ],
    c: 3,
    e: 'Empat kriteria kunci RLS (akronim URGE): Urge to move legs dengan sensasi tak nyaman, Rest memperburuk, Getting up/berjalan langsung meredakan, dan Evening/malam hari memburuk; sangat erat kaitannya dengan defisiensi besi (cek feritin!), PGK, dan kehamilan.',
  },
  // 32
  {
    topic: 'Kegawatan Overdosis Parasetamol pada Usaha Bunuh Diri di IGD',
    v: 'Remaja perempuan 19 tahun datang ke IGD 5 jam setelah menelan 25 tablet Parasetamol 500 mg (12,5 gram) karena putus cinta; saat ini pasien masih sadar penuh, hanya mual ringan (enzim hati SGOT/SGPT jam ke-5 biasanya masih normal!). Langkah paling menentukan untuk mencegah gagal hati fulminan fatal beberapa hari kemudian adalah?',
    o: [
      'Tunggu 3 hari di rumah baru periksa apakah mata jadi kuning',
      'Arang aktif, cek kadar jam ≥ 4 (Rumack-Matthew) & NAC',
      'Berikan injeksi flumazenil intravena sebagai antidotum utama',
      'Pulangkan pasien karena tampak sehat dan SGOT masih normal',
      'Berikan injeksi nalokson intravena segera tiap 15 menit',
    ],
    c: 1,
    e: 'Overdosis parasetamol pada fase I (< 24 jam) sering hanya mual-muntah atau asimtomatik sementara metabolit toksik NAPQI mulai menghancurkan hati; N-asetilsistein (NAC) mengisi ulang glutation hati dan menyelamatkan nyawa bila diberikan dini (ideal < 8 jam).',
  },
  // 33
  {
    topic: 'Disforia Gender vs Gangguan Transvestisme vs Orientasi Seksual',
    v: 'Dalam panduan psikiatri kontemporer (DSM-5-TR & ICD-11), apakah perbedaan mendasar antara Disforia Gender (Gender Dysphoria / ketidaksesuaian identitas gender yang dirasakan dengan jenis kelamin biologis saat lahir yang disertai distres psikologis bermakna) dengan Homoseksualitas / variasi orientasi seksual?',
    o: [
      'Homoseksualitas tergolong gangguan psikotik berat di DSM-5',
      'Disforia gender identik dengan fetishisme memakai sepatu hak',
      'Semua pasien disforia gender pasti mengalami halusinasi berat',
      'Orientasi vs Disforia Gender (distres identitas lahir)',
      'Keduanya wajib diobati dengan terapi kejang listrik (ECT)',
    ],
    c: 3,
    e: 'Orientasi seksual merujuk pada ketertarikan romantis/seksual terhadap orang lain dan bukan gangguan mental, sedangkan identitas gender merujuk pada penghayatan diri sebagai laki-laki/perempuan/lainnya; layanan psikiatri fokus pada dukungan kesehatan mental, mengatasi distres/stigma, dan mencegah depresi/bunuh diri.',
  },
  // 34
  {
    topic: 'Komplikasi Medis Khas Penyalahgunaan Zat Suntik (IVDU)',
    v: 'Laki-laki 30 tahun pengguna heroin suntik (IVDU) datang ke IGD dengan demam tinggi menggigil 10 hari, sesak napas, batuk nyeri dada pleuritik, bising jantung sistolik baru yang mengeras saat inspirasi (Carvallo sign +) di batas sternum kiri bawah, dan foto toraks memperlihatkan nodul-nodul kavitas multipel di kedua paru. Diagnosis kardiovaskular paling khas pada pengguna jarum suntik tidak steril ini adalah?',
    o: [
      'Diseksi aorta torakalis',
      'Endokarditis Infektif Katup Trikuspid',
      'Kardiomiopati takotsubo',
      'Aneurisma ventrikel kiri saja',
      'Perikarditis konstriktiva tuberkulosis',
    ],
    c: 1,
    e: 'Bakteri kulit (tersering S. aureus) yang masuk via jarum suntik tidak steril pertama kali menuju atrium & ventrikel kanan sehingga khas menginfeksi KATUP TRIKUSPID, menimbulkan regurgitasi trikuspid (bising mengeras saat inspirasi) dan emboli septik paru multipel.',
  },
  // 35
  {
    topic: 'Zat Berbahaya Lain: Intoksikasi MDMA (Ekstasi) — Hiponatremia Berat & Hipertermia',
    v: 'Remaja 21 tahun setelah pesta dansa semalaman mengonsumsi tablet Ekstasi (MDMA) minum air mineral berliter-liter untuk mendinginkan badan, lalu kejang tonik-klonik dan koma di IGD. Suhu 39,8°C, pupil midriasis, dan hasil natrium serum ternyata 114 mEq/L! Mengapa MDMA secara unik sering memicu hiponatremia berat yang mengancam edema serebri fatal pada pesta rave?',
    o: [
      'MDMA langsung menghancurkan sel kelenjar paratiroid',
      'MDMA menyumbat langsung seluruh glomerulus ginjal',
      'Karena pasien mengalami diabetes insipidus sentral',
      'MDMA picu sekresi ADH & konsumsi air berlebih',
      'Karena tablet ekstasi selalu dicampur garam dapur',
    ],
    c: 3,
    e: 'MDMA (3,4-metilendioksimetamfetamin) memiliki efek gabungan simpatomimetik + serotonergik kuat (risiko hipertermia berat/rabdomiolisis) serta merangsang sekresi ADH sehingga minum air putih berlebihan memicu hiponatremia dilusional akut dan herniasi otak.',
  },
  // 36
  {
    topic: 'Penyalahgunaan Obat Batuk / Ketamin / Kafein: Intoksikasi Dekstrometorfan (DMP)',
    v: 'Sekelompok remaja menyalahgunakan obat batuk bebas Dekstrometorfan (DMP) dosis sangat tinggi (puluhan tablet sekaligus — "robotripping") yang menimbulkan efek disosiasi mirip ketamin/PCP. Bahaya fatal tambahan bila remaja tersebut meminumnya bersamaan dengan SSRI (seperti Fluoksetin/Sertralin) atau meminum produk batuk kombinasi berisi parasetamol/klorfeniramin adalah?',
    o: [
      'Menimbulkan katarak bilateral dalam hitungan jam',
      'Tidak ada interaksi bermakna pada dosis tinggi',
      'Risiko Sindrom Serotonin, gagal hati & antikolinergik',
      'Langsung mencetuskan penyakit diabetes melitus',
      'Menyebabkan anemia defisiensi besi awitan akut',
    ],
    c: 2,
    e: 'Dekstrometorfan dosis supraterapeutik bersifat antagonis NMDA disosiatif sekaligus serotonergik sehingga rentan memicu sindrom serotonin bila digabung SSRI/MAOI serta toksisitas hepatik/antikolinergik dari bahan campuran tablet komersial.',
  },
  // 37
  {
    topic: 'Gangguan Seksual Nyeri (Dispareunia / Gangguan Penetrasi) pada Laki-Laki vs Perempuan',
    v: 'Perempuan 26 tahun sehat yang sangat mencintai suaminya mengeluh setiap kali akan dilakukan penetrasi vagina muncul ketakutan nyeri hebat dan kontraksi otot panggul tak sadar menutup rapat lubang vagina, sementara pelukan dan foreplay luar berjalan normal menyenangkan. Pemeriksaan panggul normal (bukan septum/endometriosis). Dalam DSM-5, gangguan ini dikelompokkan sebagai?',
    o: [
      'Parafilia masokisme',
      'Genito-Pelvic Pain/Penetration Disorder',
      'Gangguan keinginan/ketertarikan seksual',
      'Gangguan orgasme pria',
      'Disforia gender',
    ],
    c: 1,
    e: 'DSM-5 menggabungkan vaginismus dan dispareunia ke dalam Genito-Pelvic Pain/Penetration Disorder, diterapi dengan edukasi anatomi, relaksasi otot dasar panggul, desensitisasi dilator bertahap, dan terapi seks/CBT pasangan.',
  },
  // 38
  {
    topic: 'Gangguan Tidur Ritme Sirkadian (Delayed Sleep Phase Disorder pada Remaja)',
    v: 'Mahasiswa 20 tahun mengeluh "insomnia berat" selama 1 tahun karena tidak pernah bisa tertidur sebelum jam 03.00–04.00 dini hari dan selalu sangat sulit dibangunkan untuk kuliah jam 07.00 pagi. Namun saat liburan di mana ia bebas tidur jam 04.00 pagi dan bangun jam 12.00 siang, kualitas tidurnya SEMPURNA 8 jam tanpa terbangun dan ia merasa segar bugar! Diagnosis dan intervensinya adalah?',
    o: [
      'Delayed Sleep Phase; Melatonin sore & cahaya terang pagi',
      'Obstructive sleep apnea pada usia dewasa muda kurus',
      'Narkolepsi tipe 1 dengan defisiensi hipokretin berat',
      'Parasomnia gangguan perilaku tidur REM awitan dini',
      'Insomnia kronis primer berat; zolpidem jangka panjang',
    ],
    c: 0,
    e: 'Delayed Sleep Phase Syndrome khas pada remaja/dewasa muda dengan pergeseran fase tidur-bangun mundur beberapa jam namun kualitas & durasi tidur tetap normal bila dibiarkan tidur sesuai jadwal biologisnya; dikoreksi dengan cahaya terang pagi hari dan melatonin sore.',
  },
  // 39
  {
    topic: 'Efek Penggunaan Ganja Kronis pada Remaja Terhadap Risiko Psikosis',
    v: 'Remaja laki-laki 17 tahun dengan riwayat paman menderita skizofrenia sering merokok ganja berkadar THC tinggi setiap hari. Edukasi psikiatri berbasis bukti ilmiah terkuat mengenai dampak penggunaan ganja berat pada masa remaja yang masih berkembang adalah?',
    o: [
      'Ganja terbukti secara klinis meningkatkan skor IQ 20 poin',
      'Ganja mencegah 100% seluruh penyakit jiwa di masa depan',
      'Ganja menyembuhkan episode depresi pada gangguan bipolar',
      'Konsumsi ganja rutin hanya menyebabkan karies gigi ringan',
      'Ganja THC tinggi tingkatkan risiko psikosis & amotivasional',
    ],
    c: 4,
    e: 'Paparan THC kronis pada remaja berhubungan kuat dengan peningkatan risiko awitan lebih dini dan relaps psikosis/skizofrenia, penurunan fungsi kognitif, serta Cannabis Hyperemesis Syndrome (muntah hebat berulang yang uniknya membaik dengan mandi air panas!).',
  },
  // 40
  {
    topic: 'Cannabis Hyperemesis Syndrome (Sindrom Hiperemesis Kanabinoid)',
    v: 'Laki-laki 26 tahun pengguna ganja berat harian selama 4 tahun datang ke IGD untuk ke-6 kalinya dengan episode mual muntah hebat tak terkendali selama 2 hari dan nyeri ulu hati (semua lab, USG, dan endoskopi normal). Petunjuk anamnesis sangat unik dan patognomonik adalah pasien mengaku muntahnya hanya mereda sesaat bila ia MANDI AIR PANAS BERJAM-JAM di kamar mandi! Tata laksana paling definitif sindrom ini adalah?',
    o: [
      'Naikkan pemakaian ganja untuk menghilangkan mual',
      'Berikan morfin rutin',
      'Gastrekstomi parsial',
      'Kolesistektomi segera',
      'Penghentian total penggunaan kanabis',
    ],
    c: 4,
    e: 'Cannabis Hyperemesis Syndrome ditandai muntah siklik refrakter antiemetik biasa pada perokok ganja kronis dengan perilaku kompulsif mandi air panas (hot shower relief); haloperidol/kapsaisin meredakan fase akut dan berhenti ganja menyembuhkan total.',
  },
  // 41
  {
    topic: 'Penanganan Awal Pasien Kecanduan Berat: Prinsip Pendekatan Tidak Menghakimi',
    v: 'Seorang pasien datang ke dokter umum mengaku takut dihakimi karena ia kecanduan morfin/tramadol ilegal dan ingin mencari bantuan berhenti. Sikap klinis dan etis dokter yang sesuai standar kedokteran adiksi modern adalah?',
    o: [
      'Memarahi pasien secara terbuka dan menolak memberikan perawatan medis',
      'Mengumumkan status kecanduan pasien kepada keluarga di ruang tunggu',
      'Pendekatan tak menghakimi, Motivational Interviewing & rehabilitasi',
      'Langsung menelepon polisi saat itu juga meski tak ada bahaya mendesak',
      'Memberikan resep opioid dosis ganda sepuasnya tanpa pengawasan ketat',
    ],
    c: 2,
    e: 'Gangguan penggunaan zat diakui sebagai kondisi medis kronis berulang yang membutuhkan empati, Motivational Interviewing, detoksifikasi aman, pencegahan relaps, dan kerahasiaan pasien guna menjaga retensi pengobatan.',
  },
  // 42
  {
    topic: 'Disfungsi Seksual Wanita: Gangguan Gairah / Minat Seksual (FSIAD) & Obat',
    v: 'Perempuan 34 tahun sehat yang sebelumnya memiliki kehidupan rumah tangga harmonis mengeluh sejak 8 bulan terakhir nyaris kehilangan seluruh ketertarikan dan fantasi seksual terhadap pasangannya hingga membuatnya sedih dan bertengkar. Sebelum menyimpulkan gangguan minat/gairah seksual primer, dua faktor yang WAJIB dievaluasi terlebih dahulu oleh dokter adalah?',
    o: [
      'Menetapkan diagnosis gangguan kepribadian ambang (BPD)',
      'Melakukan tindakan histerektomi elektif secara laparoskopi',
      'Memberikan sildenafil 100 mg tiga kali sehari pada wanita',
      'Hanya menganjurkan pasien makan tiram mentah tiap hari',
      'Evaluasi depresi/cemas, efek obat, relasi & endokrin',
    ],
    c: 4,
    e: 'Penurunan libido pada wanita maupun pria paling sering bersifat sekunder akibat faktor psikososial/konflik pasangan, depresi, kelelahan pengasuhan, atau efek samping obat (SSRI, antidopaminergik); atasi penyebab dasarnya bersama terapi seks/pasangan.',
  },
  // 43
  {
    topic: 'Perbedaan Mimpi Buruk (Nightmare Disorder) vs Night Terror',
    v: 'Anak perempuan 8 tahun sering terbangun jam 04.30 pagi menangis ketakutan lalu langsung berlari ke kamar orang tuanya, mengenali ibunya dengan jelas, langsung tenang saat dipeluk, dan dapat menceritakan dengan detail mimpinya dikejar monster raksasa (namun jadi takut tidur lagi). Kondisi parasomnia ini terjadi pada fase tidur dan memiliki sifat?',
    o: [
      'Tidur REM dengan kesadaran penuh & ingat mimpi buruk',
      'Kejang nokturnal epilepsi lobus frontal saat tidur',
      'Tidur NREM N3 awal malam disertai amnesia pagi hari',
      'Episode somnambulisme berjalan saat tidur NREM dalam',
      'Serangan katapleksi narkolepsi pada anak usia sekolah',
    ],
    c: 0,
    e: 'Nightmare disorder terjadi saat tidur REM (paruh akhir malam), mudah dibangunkan, cepat sadar penuh, dan mimpi diingat gamblang; pada anak sering berhubungan dengan kecemasan/trauma, dan pada dewasa dengan PTSD atau efek samping obat.',
  },
  // 44
  {
    topic: 'Keracunan / Putus Kafein (Caffeine Withdrawal Headache)',
    v: 'Seorang dokter muda yang terbiasa minum 4 cangkir kopi kental setiap hari memutuskan berpuasa kopi mendadak selama 2 hari saat akhir pekan. Pada hari ke-2 ia mengalami sakit kepala berdenyut hebat di seluruh kepala, sangat mengantuk lesu, sulit konsentrasi, dan mudah tersinggung, yang ajaibnya langsung hilang dalam 30 menit setelah minum setengah cangkir kopi. Diagnosis gejala ini adalah?',
    o: [
      'Migrain hemiplegik familial',
      'Tumor hipofisis',
      'Sindrom Putus Kafein',
      'Meningitis bakterial',
      'Perdarahan subaraknoid',
    ],
    c: 2,
    e: 'Kafein adalah antagonis reseptor adenosin vasokonstriktor ringan; penghentian mendadak pada peminum rutin memicu rebound vasodilatasi serebral berupa sakit kepala putus kafein yang memuncak 24–48 jam.',
  },
  // 45
  {
    topic: 'Komplikasi Neuropsikiatri Gizi Buruk pada Anoreksia vs Kanker: Amenorea Hipotalamik',
    v: 'Pada pasien Anoreksia Nervosa yang berat badannya anjlok di bawah 85% berat ideal atau IMT < 17 kg/m2, mengapa sering terjadi komplikasi amenorea sekunder dan osteoporosis dini bahkan pada usia remaja 18 tahun?',
    o: [
      'Karena komplikasi sekunder dari kista kelenjar Bartholin',
      'Karena jaringan korteks ovarium berubah menjadi tulang keras',
      'Karena peningkatan kadar prolaktin hingga di atas 500 ng/mL',
      'Defisit energi tekan GnRH & naikkan kortisol picu osteoporosis',
      'Karena lonjakan berlebihan hormon estrogen bebas dalam darah',
    ],
    c: 3,
    e: 'Penurunan berat badan dan massa lemak ekstrem pada anoreksia menekan aksis HPO dan IGF-1 disertai peningkatan kortisol, mengakibatkan kehilangan massa tulang cepat yang paling efektif dipulihkan lewat restorasi berat badan nutrisi (pil KB kombinasi oral saja gagal memulihkan densitas tulang pada anoreksia aktif!).',
  },
  // 46
  {
    topic: 'Ketergantungan Zat Sedatif: Bahaya "Date Rape Drug" (Flunitrazepam / GHB)',
    v: 'Perempuan 22 tahun dibawa temannya ke IGD setelah pingsan mendadak di pesta setelah minum minuman tak bertutup yang ditawarkan orang asing, mengalami amnesia anterograd total selama 4 jam (tidak ingat sama sekali kejadian semalam), hipotonia, bradikardia ringan, dan mengantuk dalam namun bangun cepat beberapa jam kemudian. Dua zat yang paling klasik disalahgunakan sebagai "drug-facilitated sexual assault" karena tidak berwarna/berasa dan memicu amnesia cepat adalah?',
    o: [
      'Kafein dan nikotin',
      'Flunitrazepam dan GHB',
      'Parasetamol dan ibuprofen',
      'Metformin dan glimepirid',
      'Haloperidol dan triheksifenidil',
    ],
    c: 1,
    e: 'GHB, Flunitrazepam, dan Ketamin kerap disalahgunakan dalam kejahatan seksual karena larut cepat dan memicu sedasi mendadak plus amnesia anterograd berat; selain tata laksana suportif jalan napas, wajib protokol PEP HIV, kontrasepsi darurat, dan swab forensik.',
  },
  // 47
  {
    topic: 'Skrining dan Penanganan Awal Gangguan Tidur pada Lansia',
    v: 'Kakek 74 tahun mengeluh "tidak bisa tidur nyenyak seperti waktu muda", sering terbangun 2–3 kali ke kamar mandi dan bangun jam 04.30 pagi, lalu tidur siang 2 jam setiap hari. Mengapa dokter HARUS menghindari langsung meresepkan obat tidur Benzodiazepin (mis. Diazepam/Alprazolam) atau Difenhidramin (CTM) pada lansia dengan keluhan tidur?',
    o: [
      'Karena obat tidur membuat lansia mengalami episode mania akut',
      'Karena benzodiazepin memicu demam tifoid berat pada lansia',
      'Karena lansia berusia di atas 70 tahun tidak butuh tidur lagi',
      'BZD/antikolinergik lansia picu delirium & jatuh; pilih CBT-I',
      'Karena difenhidramin menyebabkan kebotakan permanen total',
    ],
    c: 3,
    e: 'Menurut Beers Criteria AGS, benzodiazepin, Z-drugs (zolpidem), dan antihistamin generasi I berisiko sangat tinggi memicu jatuh, fraktur, dan gangguan kognitif pada lansia; intervensi perilaku dan higiene tidur selalu menjadi pilihan utama.',
  },
  // 48
  {
    topic: 'Disulfiram Reaction — Peringatan Konsumsi Obat/Makanan Mengandung Alkohol',
    v: 'Pasien alkoholisme dalam terapi pemeliharaan Disulfiram datang mendadak ke IGD dengan wajah merah panas menyala ("flushing"), sakit kepala berdenyut hebat, mual muntah berat berulang, takikardia, berkeringat, dan hipotensi tepat 20 menit setelah tidak sengaja mengonsumsi obat batuk sirup yang mengandung alkohol atau saus masakan beralkohol. Reaksi ini disebabkan penumpukan senyawa metabolit antara apa di dalam darah?',
    o: [
      'Kreatinin tinggi',
      'Bilirubin direk',
      'Asam urat',
      'Glukosa berlebih',
      'Asetaldehida',
    ],
    c: 4,
    e: 'Etanol diubah alkohol dehidrogenase menjadi asetaldehida, lalu dipecah oleh aldehid dehidrogenase menjadi asetat; blokade enzim ini oleh disulfiram (atau metronidazol!) menumpukkan asetaldehida yang memicu flushing hebat, muntah, takikardia, hingga hipotensi.',
  },
  // 49
  {
    topic: 'Priapismus Akibat Trazodon (Obat Tidur/Antidepresan Antagonis Alfa-1)',
    v: 'Laki-laki 37 tahun yang diberi Trazodon (SARI) 100 mg sebelum tidur untuk mengatasi insomnia terkait depresi datang ke IGD pagi harinya dengan keluhan ereksi penis yang sangat keras dan sangat nyeri bertahan lebih dari 5 jam tanpa ada rangsangan seksual ("priapismus iskemik aliran rendah"). Tata laksana darurat urologi-psikiatri yang wajib segera dilakukan agar tidak terjadi nekrosis jaringan erektil dan disfungsi ereksi permanen adalah?',
    o: [
      'Berikan obat sildenafil tambahan agar aliran darah menjadi lancar',
      'Lakukan kompres air panas selama 12 jam di area kemaluan',
      'Berikan tablet diazepam oral saja dan evaluasi minggu depan',
      'Stop Trazodon & rujuk emergensi urologi < 4–6 jam (aspirasi)',
      'Suruh tunggu di rumah 24 jam lagi dengan minum air putih banyak',
    ],
    c: 3,
    e: 'Trazodon terkenal memicu priapismus akibat blokade reseptor alfa-1 adrenergik (serta beberapa antipsikotik seperti klorpromazin); priapismus > 4 jam adalah kegawatan iskemik yang membutuhkan aspirasi darah + fenilefrin intrakavernosa segera.',
  },
  // 50
  {
    topic: 'Definisi Toleransi, Ketergantungan Fisik, dan Adiksi (Substance Use Disorder)',
    v: 'Seorang pasien kanker tulang kronis yang mendapatkan morfin terjadwal dengan baik selama 4 bulan mulai membutuhkan dosis morfin lebih tinggi dari bulan ke-1 untuk mencapai kontrol nyeri yang sama (dan akan mengalami diare/gemetar bila dihentikan mendadak), TETAPI ia minum obat persis sesuai jadwal resep dokter tanpa perilaku mencari obat ilegal atau merusak hidupnya. Memahami perbedaan adiksi sejati vs adaptasi fisiologis di atas sangat penting agar dokter tidak menelantarkan nyeri pasien kanker. Kedua fenomena fisiologis normal pada pasien tersebut disebut?',
    o: [
      'Ensefalopati Wernicke akut',
      'Malingering dan factitious',
      'Toleransi dan dependensi fisik',
      'Intoksikasi akut dan psikosis',
      'Sindrom putus alkohol delirium',
    ],
    c: 2,
    e: 'Dalam DSM-5 dan kedokteran nyeri, toleransi dan ketergantungan fisik yang muncul wajar pada terapi medis terjadwal (misal morfin kanker atau kortikosteroid) adalah adaptasi fisiologis normal dan tidak otomatis dikategorikan sebagai Substance Use Disorder/adiksi tanpa hilangnya kendali perilaku penggunaan.',
  },
];

export const PSIKIATRI_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `psikiatri-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
