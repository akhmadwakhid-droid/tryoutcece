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
    topic: 'Stroke Iskemik Akut & Jendela Trombolisis (rTPA)',
    v: 'Laki-laki 61 tahun datang ke IGD 90 menit setelah tiba-tiba mengalami kelemahan sisi tubuh kanan dan bicara pelo (afasia motorik) saat sarapan. TD 165/90 mmHg, GDS 125 mg/dL, CT scan kepala non-kontras dilakukan segera dan menunjukkan TIDAK ada perdarahan intrakranial maupun hipodensitas luas. Pasien tidak memiliki riwayat perdarahan aktif atau operasi besar baru-baru ini. Terapi reperfusi farmakologis pilihan utama adalah?',
    o: [
      'Mannitol 20% bolus intravena segera',
      'Aspirin 325 mg saja lalu observasi ketat',
      'Nikardipin IV turunkan TD ke 100/60 mmHg',
      'Heparin bolus penuh sesegera mungkin',
      'Trombolisis Alteplase IV dalam ≤ 4,5 jam',
    ],
    c: 4,
    e: 'Pada stroke iskemik akut dengan CT kepala menyingkirkan perdarahan, tanpa kontraindikasi, TD < 185/110 mmHg, dan onset ≤ 4,5 jam, trombolisis IV (Alteplase/Tenecteplase) adalah terapi standar utama penyelamat penumbra otak.',
  },
  // 2
  {
    topic: 'Target Tekanan Darah pada Stroke Iskemik Akut',
    v: 'Perempuan 64 tahun datang dengan hemiparesis kiri akibat stroke iskemik akut onset 6 jam (bukan kandidat trombolisis IV maupun trombektomi mekanik). Pada pemeriksaan TD didapatkan 195/105 mmHg. Kebijakan penurunan tekanan darah yang benar menurut pedoman AHA/ASA adalah?',
    o: [
      'Berikan diuretik furosemid IV dosis tinggi',
      'Turunkan tekanan darah 50% dalam 1 jam pertama',
      'Permissive hypertension (< 220/120)',
      'Jika kandidat trombolisis rTPA, TD < 240/140 mmHg',
      'Segera turunkan TD menjadi 120/70 mmHg sublingual',
    ],
    c: 2,
    e: 'Autoregulasi serebral hilang di zona penumbra sehingga perfusi bergantung langsung pada TD sistemik. Tanpa rTPA/komorbid emergensi, TD dibiarkan hingga < 220/120 mmHg (bila ≥ 220/120 turunkan hati-hati maks 15% dalam 24 jam); jika akan rTPA, TD harus < 185/110 mmHg sebelum infus dan < 180/105 setelahnya.',
  },
  // 3
  {
    topic: 'Trombektomi Mekanik (Oklusi Pembuluh Besar / LVO)',
    v: 'Laki-laki 58 tahun datang 5 jam setelah onset mendadak hemiplegia kiri total, deviasi tatapan mata ke kanan (gaze preference), dan neglect kiri (skor NIHSS 18). CT kepala non-kontras normal tanpa perdarahan, dan CT angiografi (CTA) menunjukkan oklusi proksimal arteri serebri media (MCA M1) kanan. Setelah melewati jendela rTPA 4,5 jam, terapi reperfusi endovaskular yang sangat efektif dilakukan hingga 6–24 jam pada pasien terseleksi adalah?',
    o: [
      'Warfarin dosis tinggi',
      'Tidak ada intervensi lagi selain aspirin',
      'Kraniektomi dekompresi tanpa melihat MRI',
      'Trombektomi mekanik endovaskular',
      'Steroid IV',
    ],
    c: 3,
    e: 'Oklusi pembuluh darah besar sirkulasi anterior (ICA distal atau MCA M1) dapat ditangani dengan trombektomi mekanik dalam 6 jam (dan hingga 16–24 jam bila masih ada penumbra salvable pada pencitraan perfusi DAWN/DEFUSE-3).',
  },
  // 4
  {
    topic: 'Perdarahan Intraserebral (ICH / Stroke Hemoragik)',
    v: 'Laki-laki 63 tahun dengan riwayat hipertensi lama tidak rutin minum obat tiba-tiba mengeluh sakit kepala hebat saat beraktivitas, muntah menyemprot, diikuti penurunan kesadaran cepat dan kelemahan sisi kanan. TD 215/115 mmHg, nadi 58 ×/menit. CT kepala non-kontras menunjukkan lesi hiperdens berbatas tegas di putamen/ganglia basalis kiri berukuran 25 mL. Tindakan pencitraan dan manajemen TD serta hemostatik awal yang tepat adalah?',
    o: [
      'Turunkan TDS ~140 mmHg, balikkan antikoagulan',
      'Berikan trombolisis rTPA IV segera',
      'Berikan Aspirin 325 mg + Clopidogrel 300 mg',
      'Lakukan tindakan pungsi lumbal cito',
      'Pulangkan pasien dengan amlodipin oral',
    ],
    c: 0,
    e: 'Perdarahan intraserebral hipertensif tersering terjadi di putamen/ganglia basalis, talamus, pons, dan serebelum; CT non-kontras menunjukkan area hiperdens putih terang. Tekanan darah sistolik diturunkan cepat-terkontrol (sekitar 140 mmHg bila awal 150–220 mmHg) dengan Nikardipin/Labetalol IV untuk mencegah ekspansi hematoma.',
  },
  // 5
  {
    topic: 'Perdarahan Subaraknoid (SAH)',
    v: 'Perempuan 42 tahun datang dengan keluhan nyeri kepala paling hebat seumur hidup yang muncul mendadak dalam hitungan detik seperti disambar petir ("thunderclap headache") saat sedang mengangkat barang, disertai muntah, fotofobia, penurunan kesadaran singkat, dan kaku kuduk (+) tanpa defisit motorik fokal jelas. CT kepala tanpa kontras memperlihatkan hiperdensitas mengisi sisterna basalis dan fisura Sylvii ("star sign"). Etiologi non-trauma tersering serta obat pencegahan vasospasme serebrinya adalah?',
    o: [
      'Migrain klasik; sumatriptan subkutan',
      'Stroke iskemik lakunar; aspirin 160 mg',
      'Ruptur aneurisma sakular; Nimodipin oral',
      'Meningitis bakterial; deksametason IV',
      'Malformasi vena serebral; mannitol saja',
    ],
    c: 2,
    e: 'Thunderclap headache + kaku kuduk + hiperdensitas di sisterna basalis/sulkus pada CT kepala non-kontras adalah Perdarahan Subaraknoid (SAH); 85% non-traumatik akibat ruptur aneurisma sakular. Nimodipin oral rutin diberikan untuk mengurangi iskemia serebral lambat akibat vasospasme.',
  },
  // 6
  {
    topic: 'Pungsi Lumbal pada Kecurigaan SAH dengan CT Kepala Negatif',
    v: 'Pasien dengan keluhan sangat khas thunderclap headache onset 14 jam lalu menjalani CT kepala non-kontras, namun hasilnya tampak normal (sensitivitas CT menurun seiring waktu). Langkah wajib selanjutnya untuk menyingkirkan perdarahan subaraknoid secara pasti sebelum memulangkan pasien adalah?',
    o: [
      'Pungsi lumbal cek eritrosit & xantokromia',
      'Langsung pulangkan dengan parasetamol oral',
      'Lakukan foto polos tengkorak AP/lateral',
      'Lakukan pemeriksaan EEG rutin elektif',
      'Berikan trombolisis rTPA intravena cito',
    ],
    c: 0,
    e: 'Bila klinis sangat mencurigai SAH (thunderclap headache) namun CT kepala non-kontras awal (terutama > 6 jam pasca onset) negatif, pungsi lumbal wajib dikerjakan untuk mendeteksi xantokromia (terbentuk ~6–12 jam pasca perdarahan) atau melakukan CTA sesuai protokol.',
  },
  // 7
  {
    topic: 'Lokasi Stroke: Arteri Serebri Media (MCA) vs Anterior (ACA)',
    v: 'Laki-laki 65 tahun tiba-tiba mengalami kelemahan dan baal lebih berat pada WAJAH dan LENGAN kanan dibandingkan tungkai kanan, disertai kesulitan berbicara ekspresif (afasia Broca) dan deviasi mata ke kiri. Cabang pembuluh darah otak yang mengalami sumbatan adalah?',
    o: [
      'Arteri serebri posterior (PCA) kiri',
      'Arteri serebri anterior (ACA) kiri',
      'Arteri basilaris',
      'Arteri serebri media (MCA) kiri',
      'Arteri serebelaris inferior posterior (PICA)',
    ],
    c: 3,
    e: 'Sumbatan MCA menyebabkan defisit kontralateral yang lebih menonjol di wajah dan ekstremitas atas dibanding tungkai (homunkulus kortikal lateral), plus afasia (bila hemisfer dominan/kiri) atau hemineglect (bila hemisfer non-dominan/kanan). Sebaliknya sumbatan ACA lebih berat menyerang tungkai kontralateral.',
  },
  // 8
  {
    topic: 'Lokasi Stroke: Arteri Serebri Anterior (ACA)',
    v: 'Perempuan 62 tahun datang mendadak mengalami kelumpuhan berat pada TUNGKAI KIRI, gangguan sensorik tungkai kiri, inkontinensia urin, dan apraxia/abulia ringan, sementara wajah dan lengan kirinya masih cukup kuat dapat digerakkan dengan baik. Pembuluh darah otak yang mengalami oklusi adalah?',
    o: [
      'Arteri vertebralis kiri',
      'Arteri oftalmika',
      'Arteri serebri anterior kanan',
      'Arteri serebri posterior kanan',
      'Arteri serebri media kanan',
    ],
    c: 2,
    e: 'Arteri serebri anterior memperdarahi aspek medial lobus frontal dan parietal (area representasi tungkai pada homunkulus motorik/sensorik serta pusat kontrol miksi medial frontal), sehingga oklusi ACA menimbulkan kelemahan dominan tungkai kontralateral dan inkontinensia urin.',
  },
  // 9
  {
    topic: 'Lokasi Stroke: Arteri Serebri Posterior (PCA)',
    v: 'Laki-laki 67 tahun mendadak kehilangan penglihatan di sisi lapangan pandang KANAN pada kedua mata secara simetris (hemianopsia homonim kanan dengan macular sparing), tanpa kelemahan lengan maupun tungkai. Saat mencoba membaca tulisan di koran, ia tidak bisa membaca kata-kata yang dilihatnya meskipun masih bisa menulis kalimat dengan lancar (aleksia tanpa agrafia bila mengenai korpus kalosum splenium kiri). Pembuluh darah yang tersumbat adalah?',
    o: [
      'Arteri basilaris proksimal',
      'Arteri serebri posterior kiri',
      'Arteri serebri media kanan',
      'Arteri karotis eksterna',
      'Arteri serebri anterior kiri',
    ],
    c: 1,
    e: 'Oklusi arteri serebri posterior (lobus oksipitalis) khas menimbulkan hemianopsia homonim kontralateral sering dengan macular sparing (akibat perfusi ganda kutub oksipital oleh MCA); bila mengenai korteks visual kiri + splenium korpus kalosum terjadi aleksia tanpa agrafia.',
  },
  // 10
  {
    topic: 'Sindrom Batang Otak: Wallenberg (Lateral Medullary / PICA)',
    v: 'Laki-laki 57 tahun tiba-tiba mengalami vertigo hebat berputar, mual muntah, suara serak (disfonia), sulit menelan (disfagia), cegukan persisten, ataksia sisi kiri, sindrom Horner KIRI (ptosis, miosis, anhidrosis), hilangnya sensasi nyeri-suhu di WAJAH KIRI, serta hilangnya sensasi nyeri-suhu di TUBUH dan EKSTREMITAS KANAN (defisit sensorik bersilang / crossed sensory loss), tanpa kelemahan motorik. Arteri yang tersumbat adalah?',
    o: [
      'Arteri PICA atau vertebralis kiri',
      'Arteri perforans lentikulostriata',
      'Arteri serebri media proksimal',
      'Arteri serebri anterior distal',
      'Arteri koroidalis anterior kiri',
    ],
    c: 0,
    e: 'Sindrom Medularis Lateralis (Wallenberg) akibat oklusi PICA/arteri vertebralis: merusak nukleus ambiguus (disfagia/serak), traktus simpatis desendens (Horner ipsilateral), nukleus trigeminalis spinalis (nyeri/suhu wajah ipsilateral), traktus spinotalamikus (nyeri/suhu tubuh kontralateral), pedunkulus serebeli inferior (ataksia), dan nukleus vestibularis (vertigo/nistagmus).',
  },
  // 11
  {
    topic: 'Stroke Lakunar (Pure Motor vs Pure Sensory)',
    v: 'Laki-laki 66 tahun penderita hipertensi kronis tidak terkontrol dan DM datang dengan kelemahan seragam pada wajah, lengan, dan tungkai sisi kanan secara bersamaan, TANPA afasia, TANPA gangguan lapangan pandang, dan TANPA gangguan sensorik (pure motor hemiparesis). Infark kecil (< 15 mm) akibat lipohialinosis arteri perforans kecil di kapsula interna krus posterior disebut?',
    o: [
      'Trombosis sinus vena serebral',
      'Stroke kardioemboli luas',
      'Transient Ischemic Attack',
      'Stroke iskemik lakunar',
      'Perdarahan subaraknoid',
    ],
    c: 3,
    e: 'Stroke lakunar terjadi akibat oklusi arteri perforans kecil (lipohialinosis terkait hipertensi/DM); pure motor hemiparesis tersering mengenai krus posterior kapsula interna (atau basis pons), sedangkan pure sensory stroke mengenai talamus (nukleus VPL/VPM).',
  },
  // 12
  {
    topic: 'Locked-in Syndrome (Oklusi Arteri Basilaris)',
    v: 'Pasien laki-laki 60 tahun setelah oklusi arteri basilaris dan infark pons ventral bilateral tampak tetap sadar penuh dan fungsi kognitif utuh, namun mengalami kelumpuhan total keempat ekstremitas (kuadriplegia), tidak dapat berbicara (anartria), dan tidak bisa menggerakkan bola mata secara horizontal; satu-satunya komunikasi yang tersisa hanyalah gerakan mata VERTIKAL dan berkedip atas perintah. Kondisi ini adalah?',
    o: [
      'Mati batang otak',
      'Locked-in syndrome',
      'Delirium',
      'Keadaan vegetatif persisten',
      'Katatonia psikiatrik',
    ],
    c: 1,
    e: 'Infark pons ventral merusak traktus kortikospinalis dan kortikobulbaris bilateral sementara formasi retikularis ascenden (kesadaran) dan pusat gerakan mata vertikal mesensefalon tetap utuh (Locked-in syndrome).',
  },
  // 13
  {
    topic: 'Transient Ischemic Attack (TIA) & Skor ABCD2',
    v: 'Laki-laki 62 tahun penderita hipertensi (TD 150/90 mmHg) mengalami kelemahan lengan kanan dan kesulitan bicara selama 35 menit kemarin malam lalu pulih 100% sempurna seperti sediakala. MRI difusi otak normal tanpa infark akut. Risiko tertinggi terjadinya stroke iskemik sesungguhnya adalah dalam 48 jam–7 hari ke depan. Selain pencitraan pembuluh darah karotis/intrakranial segera, terapi antiplatelet lini pertama pada TIA risiko tinggi (ABCD2 ≥ 4) atau stroke minor (NIHSS ≤ 3) tanpa indikasi antikoagulan dalam 24 jam pertama adalah?',
    o: [
      'Alteplase IV 3 hari setelah gejala pulih',
      'Kortikosteroid prednison oral dosis penuh',
      'Warfarin seumur hidup tanpa fibrilasi atrium',
      'DAPT jangka pendek + statin intensitas tinggi',
      'Tidak perlu obat apa pun karena sudah pulih',
    ],
    c: 3,
    e: 'Sesuai uji klinis CHANCE dan POINT, pasien TIA risiko tinggi (ABCD2 ≥ 4) atau stroke iskemik minor non-kardioemboli (NIHSS ≤ 3) mendapat manfaat besar dari DAPT (Aspirin + Clopidogrel) selama 21 hari lalu lanjut antiplatelet tunggal untuk mencegah stroke ulang dini.',
  },
  // 14
  {
    topic: 'Pencegahan Sekunder Stroke Kardioemboli (Fibrilasi Atrium)',
    v: 'Perempuan 69 tahun penderita fibrilasi atrium non-valvular (skor CHA₂DS₂-VASc = 5) baru mengalami stroke iskemik kecil akibat emboli jantung. Untuk mencegah stroke rekuren yang sangat berisiko pada fibrilasi atrium, terapi pencegahan sekunder antitrombotik jangka panjang yang paling efektif dibandingkan aspirin saja adalah?',
    o: [
      'Aspirin dosis tunggal 80 mg selamanya',
      'Tidak perlu obat pengencer darah sama sekali',
      'Suplementasi vitamin K dosis harian rutin',
      'Terapi antiplatelet Clopidogrel tunggal saja',
      'Antikoagulan oral setelah aman',
    ],
    c: 4,
    e: 'Pada stroke iskemik terkait fibrilasi atrium, antikoagulan oral (DOAC lebih disukai daripada warfarin pada AF non-valvular karena risiko perdarahan intrakranial lebih rendah) jauh lebih efektif dibanding antiplatelet untuk mencegah emboli ulang.',
  },
  // 15
  {
    topic: 'Stenosis Arteri Karotis Simtomatik (Endarterektomi Karotis / CEA)',
    v: 'Laki-laki 66 tahun baru mengalami TIA (kelemahan lengan kanan sementara dan kebutaan monokular sementara mata kiri seperti tirai menutup — amaurosis fugax). USG Doppler karotis dan CTA menunjukkan stenosis berat sebesar 80% pada arteri karotis interna KIRI. Selain terapi medis optimal (antiplatelet, statin, stop merokok), intervensi revaskularisasi pilihan utama adalah?',
    o: [
      'Operasi bypass koroner saja',
      'Ligasi arteri karotis kiri',
      'Observasi tanpa tindakan bila stenosis > 70%',
      'Endarterektomi Karotis (CEA)',
      'Trombolisis rTPA setiap minggu',
    ],
    c: 3,
    e: 'Stenosis karotis interna simtomatik berat (70–99%) merupakan indikasi kuat Carotid Endarterectomy (CEA) dalam 2 minggu sejak TIA/stroke minor untuk menurunkan drastis risiko stroke ipsilateral berat berikutnya.',
  },
  // 16
  {
    topic: 'Trombosis Sinus Vena Serebral (CVST)',
    v: 'Perempuan 28 tahun pengguna pil kontrasepsi oral kombinasi (atau sedang masa nifas pasca melahirkan) mengeluh nyeri kepala hebat progresif selama 5 hari disertai muntah, papiledema bilateral pada funduskopi, kejang fokal, dan hemiparesis ringan. CT non-kontras menunjukkan area infark hemoragik atipikal tidak mengikuti teritori arteri dengan tanda "empty delta sign" pada CT/MR venografi. Terapi pilihan lini pertama meski terdapat komponen perdarahan vena ringan di parenkim adalah?',
    o: [
      'Lanjutkan konsumsi pil KB kombinasi oral',
      'Terapi aspirin tunggal saja rawat jalan',
      'Trombolisis rTPA langsung pada semua pasien',
      'Hentikan cairan dan berikan diuretik paksa',
      'Antikoagulasi terapeutik meski kongesti vena',
    ],
    c: 4,
    e: 'Trombosis sinus vena serebral (CVST) sering mengenai wanita muda (pil KB, kehamilan/nifas, trombofilia). Antikoagulan (heparin/LMWH) adalah terapi utama meskipun terdapat infark hemoragik vena sekunder, untuk menghentikan propagasi trombus dan memulihkan drainase vena.',
  },
  // 17
  {
    topic: 'Amaurosis Fugax (Buta Sementara Monokular)',
    v: 'Laki-laki 65 tahun perokok datang karena 2 jam lalu penglihatan mata kanannya tiba-tiba gelap total seperti tertutup tirai hitam dari atas ke bawah selama 10 menit lalu kembali normal sepenuhnya. Pada pemeriksaan funduskopi kadang terlihat plak kolesterol kuning mengilap (plak Hollenhorst) menyumbat cabang arteri retina. Kondisi ini merupakan TIA yang berasal dari?',
    o: [
      'Massa tumor kelenjar hipofisis menekan kiasma',
      'Emboli karotis menuju arteri retina sentralis',
      'Serangan glaukoma sudut terbuka kronis',
      'Infark korteks lobus oksipitalis sisi kiri',
      'Kekeruhan lensa mata katarak senilis matur',
    ],
    c: 1,
    e: 'Amaurosis fugax (kebutaan monokular transien) adalah iskemia retina sementara akibat mikroemboli kolesterol/trombus dari bifurkasio arteri karotis interna ipsilateral melalui arteri oftalmika.',
  },
  // 18
  {
    topic: 'Oklusi Arteri Retina Sentralis (CRAO)',
    v: 'Laki-laki 68 tahun dengan riwayat hipertensi dan penyakit karotis tiba-tiba mengalami kehilangan penglihatan TOTAL dan MENETAP tanpa rasa nyeri pada mata kanan sejak 2 jam lalu, dengan defek pupil aferen relatif (RAPD +). Funduskopi menunjukkan retina tampak pucat keputihan edematosa dengan bintik merah terang di fovea ("cherry-red spot"). Diagnosis kegawatan vaskular mata ("eye stroke") ini adalah?',
    o: [
      'Neuritis saraf optik retrobulbar',
      'Glaukoma akut sudut tertutup',
      'Oklusi Vena Retina Sentralis',
      'Ablasio retina regmatogenosa',
      'Oklusi Arteri Retina Sentralis',
    ],
    c: 4,
    e: 'CRAO adalah kegawatan oftalmologi-neurologi akibat emboli/trombosis arteri retina sentralis (mendadak, tanpa nyeri, retina pucat iskemik dengan cherry-red spot di makula); memerlukan evaluasi stroke/karotis segera.',
  },
  // 19
  {
    topic: 'Edema Serebri Maligna pada Infark MCA Luas',
    v: 'Laki-laki 49 tahun dengan infark luas seluruh teritori arteri serebri media (MCA) kiri mengalami penurunan kesadaran cepat pada hari ke-2 rawat inap, pupil kiri melebar anisokor (4 mm tidak reaktif cahaya), dan CT ulang menunjukkan pergeseran garis tengah (midline shift) > 8 mm (herniasi unkus). Selain osmoterapi sementara (Manitol/NaCl hipertonik) dan elevasi kepala 30°, intervensi bedah yang terbukti menurunkan mortalitas dan menyelamatkan nyawa pada usia ≤ 60 tahun adalah?',
    o: [
      'Infus glukosa 5% 3 liter',
      'Observasi saja',
      'Pungsi lumbal berulang',
      'Pemberian kortikosteroid dosis tinggi',
      'Kraniektomi dekompresi dini (< 48 jam)',
    ],
    c: 4,
    e: 'Hemikraniektomi dekompresi dini dalam 48 jam pada pasien infark MCA maligna usia ≤ 60 tahun mengurangi mortalitas secara dramatis (dari ~80% menjadi ~25%); ingat steroid TIDAK berguna untuk edema sitotoksik stroke iskemik (hanya untuk edema vasogenik tumor/abses).',
  },
  // 20
  {
    topic: 'Pencegahan Aspirasi & Disfagia Pasca Stroke',
    v: 'Seorang pasien stroke iskemik akut baru tiba di ruang perawatan dan terlihat sadar penuh serta minta minum air putih. Tindakan keamanan paling penting sebelum mengizinkan pasien stroke minum atau makan obat oral apa pun adalah?',
    o: [
      'Skrining disfagia; NPO dan NGT bila gagal',
      'Berikan antiemetik IV lalu langsung makan',
      'Posisikan pasien telentang rata 0° saat minum',
      'Langsung berikan nasi padat dan air putih',
      'Berikan antibiotik profilaksis rutin semua stroke',
    ],
    c: 0,
    e: 'Pneumonia aspirasi merupakan salah satu penyebab kematian tersering pascastroke; setiap pasien stroke wajib menjalani skrining menelan sebelum asupan oral apa pun (makanan, minuman, maupun obat oral).',
  },
  // 21
  {
    topic: 'Indikasi Evakuasi Hematoma pada Stroke Hemoragik Serebelum',
    v: 'Laki-laki 60 tahun tiba-tiba pusing berputar hebat, muntah, ataksia, dan disartria, lalu mulai mengantuk dalam 6 jam. CT scan kepala memperlihatkan perdarahan serebelum (cerebellar hemorrhage) berdiameter 4,2 cm (> 3 cm) yang mulai menekan batang otak dan ventrikel IV memicu hidrosefalus obstruktif. Tata laksana paling mendesak yang menyelamatkan nyawa adalah?',
    o: [
      'Observasi konservatif di bangsal rawat biasa',
      'Berikan antiplatelet aspirin dosis loading',
      'Cukup jadwalkan fisioterapi gerak pasif',
      'Evakuasi hematoma & dekompresi fosa posterior',
      'Lakukan pemeriksaan pungsi lumbal segera',
    ],
    c: 3,
    e: 'Perdarahan serebelum berdiameter > 3 cm atau disertai perburukan neurologis/kompresi batang otak/hidrosefalus merupakan indikasi mutlak kraniotomi evakuasi hematoma segera karena ruang fosa posterior sangat sempit dan kompresi batang otak cepat fatal.',
  },
  // 22
  {
    topic: 'Diseksi Arteri Servikalis (Karotis/Vertebralis) pada Usia Muda',
    v: 'Laki-laki 34 tahun sehat tanpa hipertensi maupun diabetes datang dengan nyeri leher/sisi kepala unilateral tajam dan ptosis/miosis mata kanan (sindrom Horner parsial nyeri) 2 hari setelah latihan olahraga beladiri atau manipulasi kiropraktik leher, yang hari ini diikuti hemiparesis kiri mendadak. Penyebab stroke iskemik tersering pada dewasa muda dalam skenario ini adalah?',
    o: [
      'Diseksi karotis interna kanan',
      'Aterosklerosis koroner lanjut',
      'Meningitis viral',
      'Ruptur malformasi vaskular kaki',
      'Stroke lakunar',
    ],
    c: 0,
    e: 'Diseksi arteri karotis atau vertebralis merupakan penyebab utama stroke pada dewasa muda setelah trauma leher minor/manipulasi/batuk keras; khas ditandai nyeri kepala-leher ipsilateral + sindrom Horner + gejala iskemia serebral/retina tertunda.',
  },
  // 23
  {
    topic: 'Penurunan Kadar Kolesterol (Statin) pada Stroke Iskemik',
    v: 'Pasien laki-laki 59 tahun dengan riwayat stroke iskemik aterosklerotik (non-kardioemboli) memiliki kadar LDL kolesterol awal 135 mg/dL. Menurut pedoman pencegahan sekunder stroke (AHA/ASA), rejimen statin dan target LDL yang dianjurkan adalah?',
    o: [
      'Hanya modifikasi diet rendah lemak tanpa statin',
      'Simvastatin dosis rendah 5 mg tiap minggu',
      'Statin intensitas tinggi target LDL < 70',
      'Tidak perlu statin karena LDL < 160 mg/dL',
      'Terapi golongan fibrat gemfibrozil saja',
    ],
    c: 2,
    e: 'Statin intensitas tinggi menurunkan risiko stroke iskemik berulang serta kejadian kardiovaskular mayor pada stroke aterosklerotik (target LDL < 70 mg/dL sesuai studi SPARCL dan TST).',
  },
  // 24
  {
    topic: 'Kontrol Gula Darah pada Fase Akut Stroke',
    v: 'Pasien stroke iskemik akut masuk IGD dengan hasil glukosa darah sewaktu 235 mg/dL (bukan KAD). Target rentang glukosa darah yang aman pada 24–48 jam pertama fase akut stroke untuk mencegah perluasan kerusakan neuron tanpa memicu hipoglikemia berbahaya adalah?',
    o: [
      'Semua pasien stroke wajib infus dekstrosa 40%',
      'Ganti semua insulin dengan metformin langsung meski disfagia',
      'Turunkan agresif menjadi < 60 mg/dL dengan insulin bolus besar',
      'Pertahankan glukosa darah rentang 140–180 mg/dL',
      'Biarkan glukosa 400 mg/dL selama 1 minggu',
    ],
    c: 3,
    e: 'Hiperglikemia memperburuk asidosis laktat iskemik dan ukuran infark, sementara kontrol terlalu ketat (< 110 mg/dL) memicu hipoglikemia yang merusak otak; target optimal AHA/ASA adalah 140–180 mg/dL.',
  },
  // 25
  {
    topic: 'Antidotum Perdarahan Intraserebral pada Pengguna Antikoagulan',
    v: 'Laki-laki 70 tahun pengguna rutin Warfarin (untuk katup jantung mekanik) jatuh dan mengalami perdarahan intraserebral dengan hasil INR 3,6. Tindakan pembalikan koagulopati PALING CEPAT yang menjadi pilihan utama saat ini dibanding hanya menunggu FFP dan vitamin K adalah?',
    o: [
      'Pemberian antikoagulan heparin LMWH subkutan',
      'Vitamin K oral tunggal saja (butuh > 24 jam)',
      'Pemberian asam traneksamat oral tunggal saja',
      'Injeksi antidotum protamin sulfat intravena',
      '4F-PCC IV segera ditambah Vitamin K IV',
    ],
    c: 4,
    e: 'Untuk membalikkan efek warfarin pada perdarahan intrakranial yang mengancam nyawa, 4F-PCC IV mengoreksi INR dalam hitungan menit tanpa beban cairan besar seperti FFP, wajib disertai Vitamin K IV agar efek koreksi bertahan lama.',
  },
  // 26
  {
    topic: 'Pemeriksaan Penunjang Pertama Wajib pada Defisit Neurologis Akut',
    v: 'Ketika seorang pasien datang ke IGD dengan dugaan stroke akut (hemiparesis mendadak + pelo), dua pemeriksaan penunjang paling cepat dan wajib dilakukan sesegera mungkin sebelum memutuskan terapi antitrombotik/trombolisis adalah?',
    o: [
      'Pemeriksaan EEG dan pungsi lumbal',
      'GDS dan CT Kepala Non-Kontras',
      'MRI seluruh segmen tulang belakang',
      'Kateterisasi angiografi arteri koroner',
      'Foto polos tengkorak AP dan Lateral',
    ],
    c: 1,
    e: 'Hipoglikemia dapat meniru seluruh gejala stroke fokal ("stroke mimic") dan dapat dikoreksi dalam hitungan menit; diikuti CT kepala non-kontras secepatnya (door-to-CT < 20 menit) untuk menyingkirkan perdarahan intrakranial.',
  },
  // 27
  {
    topic: 'Hiponatremia / SIADH vs Cerebral Salt Wasting Pasca SAH',
    v: 'Pasien pasca perdarahan subaraknoid (SAH) hari ke-5 mengalami penurunan Natrium serum menjadi 124 mEq/L, Na urin tinggi > 40 mEq/L, namun pasien tampak DEHIDRASI (poliuria masif > 3,5 L/hari, balans cairan negatif, CVP rendah, mukosa kering, hematokrit naik). Membedakan Cerebral Salt Wasting (CSW) dari SIADH (euvolemik) sangat krusial karena terapi utama CSW adalah?',
    o: [
      'Resusitasi cairan dan garam',
      'Pemberian antagonis tolvaptan tunggal',
      'Restriksi cairan ketat 500 mL/hari',
      'Infus cairan manitol dosis tinggi',
      'Furosemid IV dosis besar berulang',
    ],
    c: 0,
    e: 'CSW dan SIADH sama-sama menunjukkan hiponatremia dengan Na urin tinggi, namun pasien CSW hipovolemik akibat natriuresis (peptida natriuretik pasca SAH). Restriksi cairan pada CSW memicu hipovolemia dan vasospasme serebral; terapinya justru rehidrasi salin isotonik/hipertonik.',
  },
  // 28
  {
    topic: 'Sistem Skor NIHSS pada Stroke',
    v: 'Dokter IGD menilai tingkat keparahan defisit neurologis pasien stroke akut secara objektif menggunakan skor NIHSS (National Institutes of Health Stroke Scale). Rentang skor dan interpretasi umumnya adalah?',
    o: [
      'Skor 15 berarti koma dalam seperti skala GCS',
      'Skor 0–42; makin tinggi makin berat defisitnya',
      'Skor 0 berarti mati batang otak; 42 berarti normal',
      'Skala hanya dipakai pada anak usia < 2 tahun',
      'Skor NIHSS hanya menilai ketukan refleks patela',
    ],
    c: 1,
    e: 'NIHSS memiliki skala 0–42 (berkebalikan arah dengan GCS): 0 = tanpa gejala defisit pada item skala, 1–4 = stroke minor, 5–15 = sedang, 16–20 = sedang-berat, 21–42 = stroke berat.',
  },
  // 29
  {
    topic: 'Sindrom Weber (Midbrain / Mesensefalon)',
    v: 'Laki-laki 64 tahun tiba-tiba mengalami kelumpuhan saraf okulomotorius (N. III) sisi KANAN (mata kanan ptosis, bola mata deviasi ke bawah-luar "down and out", pupil midriasis tak reaktif) disertai hemiparesis anggota gerak sisi KIRI (kontralateral). Lesi batang otak yang mengenai nervus III dan pedunkulus serebri ini terletak di?',
    o: [
      'Korteks lobus oksipitalis',
      'Mesensefalon (Sindrom Weber)',
      'Hemisfer serebelum ipsilateral',
      'Pons bagian lateral bawah',
      'Medula oblongata sisi dorsal',
    ],
    c: 1,
    e: 'Sindrom batang otak khas "crossed findings" (saraf kranial ipsilateral + traktus panjang kontralateral): Sindrom Weber mengenai N. III ipsilateral + pedunkulus serebri (hemiparesis kontralateral) di mesensefalon ventral akibat oklusi cabang paramedian PCA.',
  },
  // 30
  {
    topic: 'Sindrom Millard-Gubler (Pons Ventral)',
    v: 'Pasien stroke batang otak menunjukkan kelumpuhan saraf fasialis (N. VII) tipe perifer LMN sisi KIRI (wajah kiri atas-bawah tidak bisa mengernyit/menutup mata/tersenyum) dan kelumpuhan saraf abdusens (N. VI) KIRI (tidak bisa melirik ke lateral kiri), disertai hemiparesis lengan dan tungkai sisi KANAN. Lokasi lesi pada sindrom Millard-Gubler ini adalah?',
    o: [
      'Kapsula interna',
      'Medula oblongata',
      'Pons ventral/kaudal',
      'Korteks motorik primer',
      'Mesensefalon dorsal',
    ],
    c: 2,
    e: 'Oklusi cabang perforans arteri basilaris di pons kaudal ventral (Sindrom Millard-Gubler) merusak saraf kranial VI & VII ipsilateral disertai traktus kortikospinalis sebelum menyilang (hemiparesis kontralateral).',
  },
  // 31
  {
    topic: 'Kontraindikasi Pemberian Trombolisis IV (Alteplase)',
    v: 'Laki-laki 62 tahun datang 2 jam pasca onset hemiparesis kanan mendadak (NIHSS 11) dan CT kepala non-kontras tidak menunjukkan perdarahan. Namun keluarga melaporkan pasien baru menjalani operasi kraniotomi tumor jinak otak 10 hari lalu dan memiliki jumlah trombosit 55.000/µL serta INR 2,1. Sikap yang benar mengenai pemberian Alteplase IV adalah?',
    o: [
      'Berikan Streptokinase sebagai obat pengganti',
      'Kontraindikasi rTPA; nilai trombektomi mekanik',
      'Berikan antikoagulan Warfarin IV secepatnya',
      'Berikan setengah dosis Alteplase intravena saja',
      'Tetap berikan Alteplase karena masih < 4,5 jam',
    ],
    c: 1,
    e: 'Operasi intrakranial/intraspinal atau trauma kepala berat dalam 3 bulan terakhir, trombosit < 100.000/µL, penggunaan warfarin dengan INR > 1,7 (atau DOAC aktif), perdarahan GI < 21 hari, dan riwayat ICH sebelumnya adalah kontraindikasi rTPA IV.',
  },
  // 32
  {
    topic: 'Afasia Broca vs Afasia Wernicke vs Afasia Global',
    v: 'Laki-laki 60 tahun pasca stroke tampak mengerti semua instruksi dokter dengan baik ("angkat tangan kiri", "tutup mata", semua dikerjakan tepat), tetapi saat diminta berbicara ia hanya mengeluarkan kata-kata terputus-putus dengan usaha keras, tidak lancar, tanpa tata bahasa ("Saya... mau... rumah..."), dan tampak frustrasi karena sadar kesulitannya. Bila diminta mengulang kalimat pendek, ia tetap terbata-bata. Jenis afasia dan lokasi lesinya adalah?',
    o: [
      'Afasia transkortikal sensorik lobus parietal',
      'Disartria perifer akibat kelemahan otot lidah',
      'Afasia Wernicke; girus temporalis superior kiri',
      'Afasia konduksi akibat lesi fasikulus arkuatus',
      'Afasia Broca; girus frontalis inferior kiri',
    ],
    c: 4,
    e: 'Afasia Broca (area 44–45 girus frontalis inferior kiri): bicara tidak lancar/terputus-putus (non-fluent), pengulangan buruk, namun pemahaman auditorik relatif utuh. Sebaliknya Afasia Wernicke (area 22 temporalis superior): bicara lancar cepat tapi isi kacau/parafasia ("word salad") dengan pemahaman buruk.',
  },
  // 33
  {
    topic: 'Afasia Konduksi',
    v: 'Seorang pasien stroke iskemik ringan hemisfer kiri dapat berbicara dengan lancar dan artikulasi baik serta memahami seluruh perintah verbal/tulisan dengan sempurna, NAMUN ia sama sekali gagal mengulang kalimat sederhana yang diucapkan dokter ("tidak ada jika atau tetapi"). Kerusakan fasikulus arkuatus yang menghubungkan area Wernicke dan Broca ini menyebabkan?',
    o: [
      'Mutisme akinetik',
      'Afasia konduksi',
      'Afasia transkortikal motorik',
      'Afasia global',
      'Apraksia',
    ],
    c: 1,
    e: 'Fasikulus arkuatus menghubungkan area Wernicke dan Broca; lesinya menyebabkan Afasia Konduksi dengan karakteristik klasik: bicara lancar (fluent), pemahaman utuh, namun repetisi (mengulang kata) sangat terganggu.',
  },
  // 34
  {
    topic: 'Stroke Hemoragik vs Trombosis Sinus pada Pengguna Antikoagulan vs Trombositopenia',
    v: 'Seorang lansia 78 tahun penderita hipertensi kronis datang dengan perdarahan lobaris superfisial multipel di korteks-subkorteks lobus oksipitalis dan parietalis pada CT kepala (bukan di ganglia basalis/pons), tanpa riwayat trauma maupun metastasis tumor. Penyebab paling sering perdarahan lobaris spontan rekuren pada usia lanjut normotensif/hipertensi ringan adalah?',
    o: [
      'Abses otak',
      'Hipertensi maligna ganglia basalis',
      'Meningitis TB',
      'Malformasi arteriovenosa kongenital pada anak',
      'Angiopati amiloid serebral',
    ],
    c: 4,
    e: 'Berbeda dengan perdarahan hipertensif yang berlokasi di struktur dalam (putamen, talamus, pons, serebelum), Cerebral Amyloid Angiopathy (CAA) akibat deposisi beta-amiloid di pembuluh korteks/leptomeningeal merupakan penyebab tersering perdarahan lobaris (kortiko-subkortikal) pada lansia.',
  },
  // 35
  {
    topic: 'Perdarahan Subdural (SDH) Akut vs Kronis',
    v: 'Laki-laki 74 tahun datang dengan nyeri kepala progresif, bingung ringan, dan kelemahan lengan kanan bertahap selama 2 minggu. Keluarga teringat ia sempat terbentur lemari ringan 3 minggu lalu tanpa pingsan saat itu. CT scan kepala memperlihatkan lesi hipodens berbentuk bulan sabit (konkaf-konveks / crescent-shaped) di sisi hemisfer kiri yang melewati garis sutura kranialis. Kelainan ini akibat robekan?',
    o: [
      'Trombosis sinus sagitalis superior',
      'Ruptur aneurisma Berry sirkulus Willis',
      'Vena penghubung kortikal-dural',
      'Ruptur arteri meningea media',
      'Oklusi cabang arteri serebri anterior',
    ],
    c: 2,
    e: 'Hematoma subdural berbentuk bulan sabit (crescent) melintasi sutura akibat robekan bridging veins; pada lansia/alkoholik (atrofi otak meregangkan vena jembatan), trauma ringan dapat memicu SDH kronis (hipodens di CT setelah > 2–3 minggu).',
  },
  // 36
  {
    topic: 'Hematoma Epidural (EDH) & Lucid Interval',
    v: 'Pemuda 23 tahun mengalami kecelakaan motor, sempat pingsan 3 menit di TKP lalu sadar penuh berbicara normal di perjalanan (lucid interval), namun 2 jam kemudian di IGD mendadak mengantuk berat, pupil kanan melebar midriasis, dan hemiparesis kiri. CT kepala menunjukkan lesi hiperdens bikonveks / lentikular di regio temporoparietal kanan yang TIDAK melewati garis sutura disertai fraktur tulang temporal. Sumber perdarahan utamanya adalah?',
    o: [
      'Vena serebri interna',
      'Kapiler pia mater',
      'Bridging veins',
      'Aneurisma arteri basilaris',
      'Arteri meningea media',
    ],
    c: 4,
    e: 'Hematoma epidural (EDH) klasik akibat fraktur skuama tulang temporal merobek arteri meningea media menghasilkan bentuk bikonveks (lentiform) terbatas sutura dan fenomena lucid interval; membutuhkan evakuasi kraniotomi darurat.',
  },
  // 37
  {
    topic: 'Skor Siriraj untuk Skrining Klinis Awal Stroke (Fasilitas Terbatas)',
    v: 'Di fasilitas layanan primer terpencil yang belum memiliki CT scan kepala (bukan sebagai pengganti CT definitif untuk trombolisis), dokter menghitung Skor Stroke Siriraj menggunakan lima variabel klinis, yaitu?',
    o: [
      'Nilai GCS, leukosit, trombosit, SGOT, dan SGPT',
      'Kesadaran, muntah, nyeri kepala, TDD, ateroma',
      'Nadi, laju napas, suhu tubuh, SpO₂, dan kadar Hb',
      'Demam, kaku kuduk, fotofobia, kejang, dan ruam',
      'Usia, jenis kelamin, glukosa, kolesterol, asam urat',
    ],
    c: 1,
    e: 'Rumus Siriraj: (2,5 × kesadaran) + (2 × muntah) + (2 × nyeri kepala) + (0,1 × TD diastolik) − (3 × ateroma) − 12; > +1 mengarah hemoragik, < −1 mengarah iskemik, −1 s/d +1 meragukan. Namun baku emas mutlak tetap CT scan kepala non-kontras.',
  },
  // 38
  {
    topic: 'Evaluasi Jantung (Ekokardiografi & Holter) pada Stroke Kriptogenik',
    v: 'Laki-laki 56 tahun tanpa faktor risiko aterosklerosis jelas mengalami stroke iskemik kortikal di dua teritori vaskular berbeda (kanan dan kiri) dengan CTA karotis-intrakranial bersih tanpa stenosis dan EKG IGD 12 sadapan normal irama sinus. Dua pemeriksaan jantung utama untuk mencari sumber kardioemboli tersembunyi (seperti fibrilasi atrium paroksismal atau PFO/trombus atrium) adalah?',
    o: [
      'Holter dan Ekokardiografi',
      'Tes treadmill lari saat fase akut',
      'Foto rontgen polos toraks saja',
      'Pemeriksaan kadar enzim amilase',
      'Kateterisasi jantung kanan rutin',
    ],
    c: 0,
    e: 'Pada ESUS (Embolic Stroke of Undetermined Source) / stroke kriptogenik, pemantauan EKG berkepanjangan mendeteksi fibrilasi atrium paroksismal tersembunyi, sementara ekokardiografi menilai trombus intrakardiak, vegetasi, miksoma, atau PFO.',
  },
  // 39
  {
    topic: 'Profilaksis DVT pada Pasien Stroke Imobilisasi',
    v: 'Perempuan 72 tahun dirawat akibat stroke perdarahan (atau stroke iskemik luas) dengan kelumpuhan total tungkai sehingga hanya berbaring di tempat tidur. Untuk mencegah trombosis vena dalam (DVT) dan emboli paru yang mengancam nyawa pada hari-hari pertama sebelum antikoagulan aman diberikan, metode profilaksis fisik yang direkomendasikan adalah?',
    o: [
      'Intermittent Pneumatic Compression tungkai dini',
      'Memijat-mijat otot betis keras setiap jam',
      'Aspirin dosis tinggi pada stroke hemoragik',
      'Mobilisasi lari paksa pada hari pertama',
      'Tidak ada pencegahan trombosis yang diperlukan',
    ],
    c: 0,
    e: 'Menurut uji klinis CLOTS-3 dan AHA/ASA, Intermittent Pneumatic Compression (IPC) efektif mengurangi DVT dan mortalitas pada pasien stroke imobilisasi sejak hari ke-1 (terutama penting pada stroke hemoragik di mana pengencer darah awalnya dikontraindikasikan).',
  },
  // 40
  {
    topic: 'Pencegahan Aspirin Sebelum Trombolisis vs Setelah Trombolisis',
    v: 'Seorang pasien stroke iskemik akut baru selesai menerima terapi infus Alteplase (rTPA) IV pada pukul 10.00 pagi. Kapankah pemberian terapi antiplatelet (Aspirin) atau antikoagulan baru BOLEH dimulai setelah trombolisis?',
    o: [
      'Harus menunggu selama 1 bulan penuh pasca stroke',
      'Diberikan lebih dulu sebelum Alteplase masuk',
      'Setelah 24 jam DAN CT ulang bebas perdarahan',
      'Langsung 5 menit setelah infus Alteplase masuk',
      'Tidak perlu antiplatelet seumur hidup pasca rTPA',
    ],
    c: 2,
    e: 'Pemberian antiplatelet dan antikoagulan apa pun wajib ditunda minimal 24 jam pasca pemberian rTPA IV dan hanya dimulai setelah CT scan kontrol 24 jam menyingkirkan transformasi perdarahan.',
  },
  // 41
  {
    topic: 'Tanda Peningkatan Tekanan Intrakranial (Trias Cushing)',
    v: 'Pasien stroke perdarahan masif di ruang observasi tiba-tiba mengalami penurunan GCS menjadi 5 disertai peningkatan tekanan darah sistolik drastis menjadi 230/100 mmHg (tekanan nadi melebar), bradikardia 44 ×/menit, dan pola pernapasan ireguler (Biot/Cheyne-Stokes). Tanda gagal kompensasi intrakranial yang mendahului herniasi batang otak ini disebut?',
    o: [
      'Trias Cushing',
      'Trias Whipple',
      'Trias Beck',
      'Trias Virchow',
      'Trias Charcot',
    ],
    c: 0,
    e: 'Refleks Cushing merupakan tanda lanjut peningkatan tekanan intrakranial yang sangat berbahaya (ancaman herniasi tonsiler/batang otak): hipertensi sistolik dengan pulse pressure melebar, bradikardia refleks, dan depresi/pola napas ireguler.',
  },
  // 42
  {
    topic: 'Manajemen Darurat Peningkatan TIK (Osmoterapi)',
    v: 'Sebagai jembatan sementara sebelum tindakan bedah dekompresi atau evakuasi hematoma pada pasien dengan tanda awal herniasi otak (anisokoria mendadak), dua agen osmotik intravena utama untuk menarik cairan keluar dari parenkim otak secara cepat adalah?',
    o: [
      'Furosemid oral saja',
      'Manitol 20% atau Salin Hipertonik',
      'Spironolakton',
      'Infus NaCl 0,45% dan Dekstrosa 5%',
      'Ringer Laktat 3 liter bolus',
    ],
    c: 1,
    e: 'Manitol 20% IV atau Salin Hipertonik (NaCl 3%) bekerja cepat mengurangi volume air jaringan otak melalui gradien osmotik melewati sawar darah otak yang utuh; disertai elevasi kepala 30°, posisi leher lurus netral, dan kontrol demam/kejang.',
  },
  // 43
  {
    topic: 'Stroke Iskemik pada Kehamilan / Nifas',
    v: 'Ibu usia 30 tahun 1 minggu pasca persalinan (masa nifas) mengeluh nyeri kepala hebat lalu hemiparesis dan kejang fokal. Selain CVST, kondisi neurologis-obstetri spesifik masa nifas yang menyebabkan vasokonstriksi multifokal arteri serebral reversibel ("beading") dengan nyeri kepala petir berulang setiap kali beraktivitas/mandi/orgasme adalah?',
    o: [
      'Tumor jinak meningioma otak',
      'Hidrosefalus tekanan normal',
      'Penyakit sklerosis multipel',
      'Sindrom vasokonstriksi RCVS',
      'Demensia penyakit Alzheimer',
    ],
    c: 3,
    e: 'RCVS ditandai nyeri kepala thunderclap berulang selama 1–2 minggu (sering tercetus valsava/aktivitas/obat vasoaktif/masa postpartum), angiogram menunjukkan penyempitan segmental multifokal yang pulih dalam 12 minggu, dan sering memicu SAH konveksitas atau stroke; diterapi penghambat kanal kalsium (Nimodipin/Verapamil) tanpa steroid (steroid justru memperburuk!).',
  },
  // 44
  {
    topic: 'Stroke pada Anak dengan Penyakit Sel Sabit (Sickle Cell)',
    v: 'Anak laki-laki 8 tahun penderita anemia sel sabit datang dengan hemiparesis kanan akut dan afasia. CT kepala tidak menunjukkan perdarahan dan MRI mengonfirmasi infark iskemik serebral akut. Berbeda dengan pasien dewasa yang mendapat trombolisis dan aspirin, terapi spesifik terpenting pada stroke akut akibat penyakit sel sabit untuk menurunkan persentase HbS menjadi < 30% adalah?',
    o: [
      'Pemberian diuretik loop furosemid intravena',
      'Hentikan seluruh pemberian cairan infus',
      'Alteplase IV langsung pada anak usia 8 tahun',
      'Transfusi tukar/PRC turunkan HbS < 30%',
      'Terapi antiplatelet aspirin dosis tinggi saja',
    ],
    c: 3,
    e: 'Pada anak dengan Sickle Cell Disease yang mengalami stroke iskemik akut, transfusi tukar (target HbS < 30% dan Hb total ~10 g/dL) disertai hidrasi dan oksigenasi adalah tata laksana emergensi utama.',
  },
  // 45
  {
    topic: 'Hipertensi dalam Masa Akut Stroke: Obat Pilihan IV',
    v: 'Seorang pasien stroke iskemik akut memenuhi seluruh kriteria trombolisis Alteplase kecuali tekanan darahnya saat ini 198/112 mmHg (syarat rTPA harus < 185/110 mmHg). Obat antihipertensi IV kerja singkat yang mudah dititrasi dan direkomendasikan sebelum rTPA adalah?',
    o: [
      'Nikardipin / Labetalol IV',
      'Diuretik spironolakton oral',
      'Furosemid IV bolus 120 mg segera',
      'Nifedipin sublingual 10 mg ditelan',
      'Kaptopril 50 mg oral langsung',
    ],
    c: 0,
    e: 'Labetalol IV (10–20 mg selama 1–2 menit) atau infus Nikardipin IV (mulai 5 mg/jam dititrasi) adalah pilihan baku AHA/ASA untuk menurunkan TD secara halus dan terkontrol sebelum serta selama trombolisis.',
  },
  // 46
  {
    topic: 'Disfonia, Disfagia, & Sindrom Pseudobulbar vs Bulbar',
    v: 'Pasien pasca stroke bilateral kapsula interna/kortikobulbar mengalami kesulitan bicara dan menelan disertai ledakan tertawa atau menangis spontan secara tiba-tiba yang tidak sesuai suasana hatinya (emotional lability / pseudobulbar affect) dengan refleks rahang (jaw jerk) dan refleks muntah hiperaktif. Jenis kelumpuhan saraf kranial ini adalah?',
    o: [
      'Bell palsy bilateral',
      'Kelumpuhan bulbar tipe LMN',
      'Kelumpuhan pseudobulbar',
      'Sindrom Wallenberg',
      'Miastenia gravis',
    ],
    c: 2,
    e: 'Lesi kortikobulbaris bilateral (UMN) menimbulkan pseudobulbar palsy: disartria spastik, disfagia, refleks muntah/jaw jerk meningkat, dan pseudobulbar affect (emosi labil tak terkendali); sebaliknya lesi nukleus/saraf batang otak (LMN) menimbulkan bulbar palsy sejati dengan atrofi dan fasikulasi lidah.',
  },
  // 47
  {
    topic: 'Stroke Hemoragik vs Infark Venosa vs Transformasi Hemoragik',
    v: 'Seorang pasien stroke iskemik kardioemboli luas di teritori MCA menerima antikoagulan penuh secara terlalu dini pada hari pertama. Pada hari ke-3 kesadarannya menurun dan CT ulang menunjukkan bercak hiperdens di dalam area infark hipodens sebelumnya. Fenomena perubahan area infark pucat menjadi berdarah akibat reperfusi ke pembuluh kapiler yang rusak disebut?',
    o: [
      'Abses serebri',
      'Epidural hematoma',
      'Hidrosefalus normotensif',
      'Transformasi hemoragik',
      'Subdural higroma',
    ],
    c: 3,
    e: 'Transformasi hemoragik sering terjadi pada infark kardioemboli berukuran besar akibat pecahnya sawar darah otak iskemik saat aliran darah kembali atau diperberat antikoagulasi terlalu dini.',
  },
  // 48
  {
    topic: 'Pemulihan & Rehabilitasi Dini Pasca Stroke',
    v: 'Seorang pasien stroke iskemik derajat sedang-ringan sudah stabil secara hemodinamik dan neurologis setelah 24–48 jam pertama tanpa perburukan defisit. Terkait waktu memulai mobilisasi dan rehabilitasi fisik/wicara/okupasi yang dianjurkan?',
    o: [
      'Hanya beri pijat tradisional kuat di ekstremitas lumpuh',
      'Tirah baring total mutlak di tempat tidur selama 3 bulan',
      'Tidak ada rehabilitasi bermanfaat setelah minggu pertama',
      'Menunggu minimal 6 bulan setelah pasien keluar dari RS',
      'Rehabilitasi dini dimulai setelah 24–48 jam stabil',
    ],
    c: 4,
    e: 'Rehabilitasi multidisiplin (fisioterapi, terapi wicara, terapi okupasi) dimulai dini setelah 24–48 jam fase hiperakut stabil memanfaatkan neuroplastisitas optimal otak, sementara mobilisasi intensitas tinggi dalam < 24 jam pertama justru dikaitkan luaran lebih buruk.',
  },
  // 49
  {
    topic: 'Tanda Defisit Batang Otak vs Hemisfer pada Koma Akut',
    v: 'Seorang pasien berusia 66 tahun ditemukan tidak sadarkan diri mendadak dengan TD 220/120 mmHg, pernapasan apneu-ireguler, kuadriplegia dengan postur deserebrasi spontan, serta kedua pupil tampak SANGAT KECIL seperti titik jarum pentul ("pinpoint pupils" berdiameter ~1 mm) yang masih sedikit bereaksi terhadap cahaya sangat terang (bukan keracunan morfin). Lokasi perdarahan intrakranial yang patognomonik menimbulkan pinpoint pupils dan koma cepat adalah?',
    o: [
      'Korteks serebri lobus frontalis',
      'Korteks visual lobus oksipitalis',
      'Pons (jaras simpatis sentral)',
      'Hemisfer serebelum kiri saja',
      'Jaras kapsula eksterna serebri',
    ],
    c: 2,
    e: 'Perdarahan pons masif merusak traktus simpatis desendens bilateral (sementara arkus refleks cahaya parasimpatis mesensefalon tetap utuh), menghasilkan triad khas: koma mendadak, kuadriplegia/deserebrasi, dan pinpoint pupils (< 1–2 mm).',
  },
  // 50
  {
    topic: 'Herniasi Unkus (Herniasi Transtentorial Lateral) pada Stroke/Perdarahan Luas',
    v: 'Pasien dengan perdarahan intraserebral lobus temporoparietal kanan masif mengalami penurunan kesadaran cepat dari somnolen menjadi stupor disertai pelebaran pupil KANAN yang tidak bereaksi cahaya ("blown pupil" anisokor ipsilateral) dan hemiparesis KIRI (kontralateral) sebelum akhirnya jatuh ke postur deserebrasi. Struktur yang terkompresi oleh pergeseran unkus lobus temporalis melewati tepi tentorium serebeli ini adalah?',
    o: [
      'Nervus fasialis di kanalis auditorius',
      'Bulbus olfaktorius lobus frontal',
      'N. III & pedunkulus serebri',
      'Nervus abdusens (N. VI) bilateral',
      'Medula spinalis segmen lumbal',
    ],
    c: 2,
    e: 'Herniasi unkus (transtentorial) menekan N. III ipsilateral sehingga terjadi midriasis tetap ipsilateral terlebih dahulu diikuti penekanan pedunkulus serebri yang memicu hemiparesis kontralateral serta koma progresif; butuh manitol IV/hiperventilasi sementara dan dekompresi bedah segera.',
  },
];

export const NEUROLOGI_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `neurologi-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
