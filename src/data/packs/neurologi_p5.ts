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
    topic: 'Meningitis Bakterial Akut (Trias & Profil LCS)',
    v: 'Laki-laki 24 tahun mahasiswa tinggal di asrama datang dengan demam tinggi 39,6°C, nyeri kepala hebat, kaku kuduk (+), Kernig dan Brudzinski (+), serta ruam petekie purpura di tungkai sejak 1 hari. Hasil pungsi lumbal (LCS) menunjukkan cairan keruh purulen, tekanan pembukaan meningkat, leukosit 2.400 sel/µL (92% neutrofil/PMN), protein 280 mg/dL, dan glukosa LCS 18 mg/dL (GDS serum 115 mg/dL). Diagnosis dan terapi antibiotik empiris + adjuvan awal adalah?',
    o: [
      'Meningitis viral; terapi asiklovir saja',
      'Encefalitis herpes; sefazolin intravena',
      'Meningitis TB; OAT saja tanpa antibiotik',
      'Perdarahan subaraknoid spontan',
      'Meningitis bakterial; Ceftriaxone',
    ],
    c: 4,
    e: 'Profil LCS meningitis bakterial: keruh, pleositosis PMN tinggi (> 1.000/µL), protein sangat tinggi, glukosa sangat rendah (< 40 mg/dL atau rasio LCS:serum < 0,4). Terapi empiris dewasa usia 18–50 tahun adalah Ceftriaxone + Vankomisin IV disertai Deksametason IV dini (khususnya menurunkan sekuele/mortalitas pneumokokus).',
  },
  // 2
  {
    topic: 'Kapan Wajib CT Kepala Sebelum Pungsi Lumbal pada Dugaan Meningitis?',
    v: 'Laki-laki 62 tahun dengan penurunan kesadaran ringan, demam tinggi, kaku kuduk, dan riwayat kanker paru datang dicurigai meningitis bakterial. Manakah situasi klinis di bawah ini yang mengharuskan CT Scan kepala SEBELUM pungsi lumbal (dan tetap harus beri antibiotik IV segera sebelum CT, JANGAN menunda antibiotik!)?',
    o: [
      'Semua pasien anak usia 5 tahun dengan demam tinggi',
      'Imunokompromais, papiledema, GCS < 12, defisit fokal',
      'Jika pasien belum mengonsumsi sarapan pada pagi hari',
      'Jika suhu tubuh aksila terukur mencapai angka 38,0°C',
      'Jika usia < 30 tahun dengan sakit kepala ringan biasa',
    ],
    c: 1,
    e: 'Bila ada kontraindikasi/risiko herniasi sebelum LP (imunokompromais, riwayat lesi SSP, kejang baru, papiledema, penurunan kesadaran berat, defisit fokal), ambil kultur darah → langsung beri antibiotik IV + deksametason → baru CT scan kepala → kemudian LP jika CT aman tanpa efek massa.',
  },
  // 3
  {
    topic: 'Meningitis Bakterial pada Lansia / Imunokompromais (Listeria)',
    v: 'Laki-laki 68 tahun penderita sirosis atau pasien penerima transplantasi ginjal yang mengonsumsi imunosupresan datang dengan demam, bingung, dan kaku kuduk. Selain Ceftriaxone dan Vankomisin, antibiotik IV tambahan yang WAJIB disertakan dalam regimen empiris pada pasien usia > 50 tahun, ibu hamil, atau imunokompromais untuk mencakup basil Gram-positif Listeria monocytogenes adalah?',
    o: [
      'Ampisilin 2 g/4 jam IV',
      'Klindamisin IV',
      'Gentamisin tunggal tanpa beta-laktam',
      'Metronidazol IV',
      'Azitromisin oral',
    ],
    c: 0,
    e: 'Listeria monocytogenes (tampak pada usia > 50 tahun, neonatus, ibu hamil, dan imunokompromais) resisten terhadap semua sefalosporin termasuk Ceftriaxone; sehingga Ampisilin IV wajib ditambahkan ke regimen empiris.',
  },
  // 4
  {
    topic: 'Profilaksis Kontak Erat Meningitis Meningokokus',
    v: 'Seorang mahasiswa asrama baru saja dirawat di ICU karena meningitis meningokokus (Neisseria meningitidis terbukti kultur darah/LCS). Teman sekamarnya yang sehat dan petugas IGD yang melakukan intubasi tanpa masker datang berkonsultasi untuk pencegahan penularan. Kemoprofilaksis antibiotik pilihan untuk kontak erat berisiko tinggi adalah?',
    o: [
      'Vaksinasi saja tanpa antibiotik karena butuh 2 minggu membentuk antibodi',
      'Rifampisin oral 2 hari',
      'Asiklovir 7 hari',
      'Tidak ada profilaksis yang tersedia',
      'Amoksisilin 3 hari',
    ],
    c: 1,
    e: 'Kontak erat (teman serumah/asrama, pasangan, atau paparan langsung sekret jalan napas tanpa APD saat intubasi/suction) pasien N. meningitidis wajib mendapat kemoprofilaksis dalam 24 jam dengan Rifampisin, Siprofloksasin, atau Ceftriaxone IM.',
  },
  // 5
  {
    topic: 'Meningitis Tuberkulosis (Meningitis TB)',
    v: 'Laki-laki 31 tahun mengeluh nyeri kepala yang memberat perlahan selama 3 minggu, demam subfebris, lemas, penurunan berat badan, dan dalam 3 hari terakhir mulai mengantuk, bingung, serta mengalami penglihatan ganda (parese N. VI). Kaku kuduk (+). LCS tampak agak keruh kekuningan (xantokromia) membentuk selaput jaring laba-laba (pellicle/cobweb clot) bila didiamkan, leukosit 240/µL (85% limfosit/MN), protein sangat tinggi 320 mg/dL, dan glukosa rendah 24 mg/dL. Tata laksana utamanya adalah?',
    o: [
      'OAT Kategori 1 + Kortikosteroid tapering',
      'Asiklovir IV 14 hari',
      'Amfoterisin B saja',
      'Ceftriaxone dan vankomisin 7 hari lalu pulang',
      'Parasetamol tunggal',
    ],
    c: 0,
    e: 'Meningitis TB (subakut, dominan limfosit, protein sangat tinggi, glukosa rendah, eksudat basiler pada CT/MRI kontras menyebabkan parese saraf kranial dan hidrosefalus) membutuhkan OAT durasi lebih panjang (9–12 bulan) plus Kortikosteroid ajuvan mutlak sejak awal terapi.',
  },
  // 6
  {
    topic: 'Meningitis Viral (Aseptik)',
    v: 'Mahasiswa 20 tahun datang dengan demam 38,4°C, nyeri kepala, mual ringan, dan kaku kuduk sejak 2 hari tanpa gangguan kesadaran ataupun kejang. LCS jernih dengan tekanan normal, leukosit 110/µL (90% limfosit), protein sedikit naik 65 mg/dL, dan glukosa LCS NORMAL (65 mg/dL dibanding GDS 100 mg/dL). Penyebab tersering kondisi ini adalah?',
    o: [
      'Parasit Toxoplasma gondii',
      'Enterovirus (Coxsackie / Echovirus)',
      'Bakteri Mycobacterium tuberculosis',
      'Jamur Cryptococcus neoformans',
      'Bakteri Neisseria meningitidis',
    ],
    c: 1,
    e: 'Profil LCS jernih, dominan limfosit, protein normal-naik ringan, dan GLUKOSA NORMAL khas untuk meningitis viral (tersering Enterovirus non-polio); prognosisnya sangat baik dengan terapi suportif.',
  },
  // 7
  {
    topic: 'Ensefalitis Herpes Simpleks (HSV-1)',
    v: 'Perempuan 35 tahun dibawa karena demam tinggi 39°C, sakit kepala, bingung mendadak (perubahan perilaku aneh dan halusinasi penciuman), afasia, dan kejang fokal-umum sejak 2 hari lalu. MRI otak T2/FLAIR menunjukkan lesi hiperintens asimetris di LOBUS TEMPORALIS mesial dan korteks frontalis inferior kiri dengan perdarahan petekie mikroskopis, serta LCS menunjukkan limfosit 85/µL, sedikit eritrosit, glukosa normal. Obat antivirus darurat yang wajib segera dimulai tanpa menunggu hasil PCR HSV adalah?',
    o: [
      'Oseltamivir kapsul per oral',
      'Gansiklovir tablet per oral',
      'Regimen OAT kategori 1 lengkap',
      'Antiretroviral tenofovir oral',
      'Asiklovir IV 10 mg/kg tiap 8 jam',
    ],
    c: 4,
    e: 'Ensefalitis HSV-1 paling sering menyerang lobus temporalis dan frontoinferior menyebabkan demam + ensefalopati (penurunan kesadaran/perubahan kepribadian) + kejang/defisit fokal + eritrosit pada LCS; Asiklovir IV empiris segera menurunkan drastis mortalitas dari > 70% menjadi < 20%.',
  },
  // 8
  {
    topic: 'Meningitis Kriptokokus pada HIV/AIDS',
    v: 'Laki-laki 33 tahun dengan HIV stadium lanjut (CD4 = 24 sel/µL) tidak rutin minum ARV datang dengan sakit kepala progresif hebat selama 2 minggu, demam subfebris, mual, dan pandangan kabur dengan papiledema. Pewarnaan tinta India (India Ink) pada LCS menunjukkan ragi berkapsul jernih tebal yang bertunas, dan tes CrAg (Cryptococcal Antigen) LCS positif. Terapi induksi antijamur pilihan beserta manajemen tekanan tinggi intrakranialnya adalah?',
    o: [
      'Mulai ARV hari ke-1 bersamaan dengan antijamur',
      'Induksi Amfoterisin B + Flusitosin & LP ulang',
      'Flukonazol dosis kecil 50 mg oral 3 hari saja',
      'Terapi antijamur itrakonazol tunggal oral',
      'Kortikosteroid dosis tinggi rutin di awal terapi',
    ],
    c: 1,
    e: 'Meningitis Cryptococcus neoformans pada HIV CD4 < 100 diterapi induksi Amfoterisin B + Flusitosin (atau Flukonazol dosis tinggi bila Flusitosin tak ada), evakuasi LCS terapeutik agresif untuk menurunkan TIK tinggi, dan PENUNDAAN inisiasi ARV selama 4–6 minggu guna mencegah Immune Reconstitution Inflammatory Syndrome (IRIS) yang mematikan.',
  },
  // 9
  {
    topic: 'Toksoplasmosis Serebral pada HIV',
    v: 'Laki-laki 36 tahun HIV positif dengan CD4 40 sel/µL datang dengan hemiparesis kanan bertahap, nyeri kepala, demam ringan, dan kejang. MRI/CT kepala dengan kontras menunjukkan LESI MULTIPEL menyangat cincin (multiple ring-enhancing lesions) dengan edema perifokal di ganglia basalis dan taut kortiko-subkortikal. IgG anti-Toksoplasma positif. Terapi lini pertama spesifiknya adalah?',
    o: [
      'Pirimetamin + Sulfadiazin + Asam Folinat',
      'Kemoterapi CHOP langsung tanpa uji terapi',
      'Regimen OAT 4 FDC lengkap',
      'Asiklovir intravena saja',
      'Albendazol dosis tunggal',
    ],
    c: 0,
    e: 'Lesi ring-enhancing multipel di ganglia basalis pada HIV dengan CD4 < 100 paling sering adalah Toksoplasmosis serebral; diterapi Pirimetamin + Sulfadiazin + Leucovorin (atau Kotrimoksazol). Jika tidak ada perbaikan klinis-radiologis dalam 1–2 minggu, curigai Limfoma SSP Primer (terkait EBV, biasanya lesi soliter periventrikular).',
  },
  // 10
  {
    topic: 'Abses Otak Bakterial (Trias & Kontraindikasi LP)',
    v: 'Laki-laki 41 tahun dengan riwayat otitis media supuratif kronis (OMSK) berbau busuk bertahun-tahun atau sinusitis kronis datang dengan demam subfebris, sakit kepala menetap memburuk 1 minggu terakhir, mual muntah, dan kelemahan lengan kiri. CT scan kepala dengan kontras menemukan lesi massa soliter berdinding tipis rata menyangat cincin di lobus temporalis kanan dengan edema perifokal luas dan pergeseran garis tengah. Langkah penanganan yang benar dan tindakan yang KONTRAINDIKASI adalah?',
    o: [
      'Berikan terapi OAT kategori 1 saja',
      'Berikan aspirin dan clopidogrel oral',
      'Pungsi lumbal segera di ruang IGD',
      'Tindakan biopsi sumsum tulang belakang',
      'Tunda LP; antibiotik IV + aspirasi',
    ],
    c: 4,
    e: 'Abses serebri (sering berasal dari otitis/mastoiditis ke lobus temporal/serebelum atau sinusitis ke lobus frontal, atau endokarditis/PJB sianotik) menimbulkan lesi massa ring-enhancing; pungsi lumbal dikontraindikasikan karena bahaya herniasi. Terapinya antibiotik IV (Ceftriaxone + Metronidazol) + drainase bedah saraf bila diameter > 2,5 cm.',
  },
  // 11
  {
    topic: 'Neurosistiserkosis (Taenia solium)',
    v: 'Laki-laki 34 tahun dari daerah endemik dengan kebiasaan makan daging babi kurang matang datang karena kejang fokal-umum awitan baru tanpa demam. CT/MRI kepala menunjukkan beberapa lesi kistik kecil di parenkim korteks dengan titik nodul kecil di dalamnya ("scolex inside cyst" / dot-in-hole) dan beberapa lesi kalsifikasi kecil. Terapi antihelmintik untuk membunuh kista hidup sekaligus mencegah kejang akibat inflamasi saat kista mati adalah?',
    o: [
      'Metronidazol intravena tunggal',
      'Tindakan operasi kolesistektomi',
      'Albendazol + Kortikosteroid + OAE',
      'Amfoterisin B liposomal',
      'Antibiotik vankomisin IV',
    ],
    c: 2,
    e: 'Neurosistiserkosis adalah penyebab tersering epilepsi dapatan di banyak wilayah endemik; saat kista parenkim viabel mati akibat Albendazol, respons inflamasi meningkat sehingga Kortikosteroid dan OAE wajib diberikan bersamaan (catatan: lesi yang sudah terkalsifikasi mati tidak butuh obat cacing lagi, cukup OAE).',
  },
  // 12
  {
    topic: 'Sindrom Guillain-Barre (GBS): Klinis & Diagnosis',
    v: 'Perempuan 31 tahun datang dengan kelemahan kedua kaki sejak 3 hari lalu yang kini merambat naik mengenai paha dan kedua lengan, disertai kesemutan ringan di ujung jari kaki-tangan, dua minggu setelah sembuh dari infeksi saluran cerna/ISPA. Pemeriksaan neurologis menunjukkan kelemahan simetris tipe LMN (flaksid, hiporefleksia hingga arefleksia tendon dalam bilateral), tanpa gangguan berkemih/defekasi awal dan tanpa demam. Hasil LCS yang khas muncul setelah minggu pertama adalah?',
    o: [
      'Pleositosis neutrofil 3.000/µL dengan glukosa 10 mg/dL',
      'Xantokromia darah segar',
      'Pewarnaan tinta India positif',
      'Disosiasi sitoalbuminemik',
      'Semua parameter LCS dan EMG normal seumur hidup',
    ],
    c: 3,
    e: 'GBS (AIDP) adalah poliradikuloneuropati demielinasi inflamasi akut pasca-infeksi (tersering Campylobacter jejuni): kelemahan simetris ascending + arefleksia + disosiasi sitoalbuminemik pada LCS.',
  },
  // 13
  {
    topic: 'GBS: Pemantauan Napas (Kapasitas Vital) & Terapi Definitif',
    v: 'Seorang pasien GBS di ruang perawatan mulai tampak berbicara terputus-putus tiap beberapa kata, batuknya lemah, dan kesulitan mengangkat kepala dari bantal (kelemahan otot leher/bulbar). Parameter uji sisi tempat tidur (bedside) paling sensitif untuk mendeteksi ancaman gagal napas akut neuromuskular sebelum SpO₂ sempat turun adalah?',
    o: [
      'Pemberian oksigen kanula hidung tanpa persiapan intubasi',
      'Hanya mengandalkan saturasi oksigen dari pulse oximeter',
      'Memberikan terapi kortikosteroid dosis tinggi tunggal',
      'Pantau FVC/Single Breath Count; terapi IVIG/PLEX',
      'Pemberian obat antikolinesterase piridostigmin oral',
    ],
    c: 3,
    e: 'Pemantauan serial FVC/MIP (aturan "20/30/40": FVC < 20 mL/kg, MIP > −30 cmH₂O, MEP < 40 cmH₂O) jauh lebih dini mendeteksi kelelahan diafragma daripada SpO₂ atau AGD. Terapi modifikasi penyakit GBS dengan efektivitas setara adalah IVIG (0,4 g/kg/hari × 5 hari) atau Plasmaferesis; ingat STEROID tidak bermanfaat pada GBS!',
  },
  // 14
  {
    topic: 'Varian GBS: Sindrom Miller Fisher',
    v: 'Laki-laki 37 tahun pasca infeksi saluran napas atas datang dengan keluhan penglihatan ganda (kelumpuhan gerakan semua bola mata / oftalmoplegia eksternal), jalan sempoyongan berat (ataksia), dan hilangnya seluruh refleks tendon lutut-pergelangan kaki (arefleksia), sementara kekuatan otot ekstremitas hampir normal. Varian GBS yang terkait kuat dengan antibodi anti-GQ1b ini disebut?',
    o: [
      'Sindrom Miller Fisher',
      'Miastenia gravis okular',
      'Penyakit Parkinson',
      'Poliomielitis',
      'Sklerosis lateral amiotrofik (ALS)',
    ],
    c: 0,
    e: 'Trias klasik Sindrom Miller Fisher adalah Oftalmoplegia, Ataksia, dan Arefleksia, berkaitan erat dengan antibodi IgG anti-GQ1b (~90%) dan ditangani mirip GBS (IVIG/PLEX).',
  },
  // 15
  {
    topic: 'Miastenia Gravis: Klinis & Patofisiologi',
    v: 'Perempuan 27 tahun mengeluh kedua kelopak mata sering turun (ptosis asimetris) dan pandangan ganda (diplopia) terutama pada sore hari setelah membaca/bekerja lama, serta suara menjadi pelan sengau saat berbicara panjang, yang semuanya MEMBAIK kembali setelah beristirahat tidur siang. Pemeriksaan saraf tidak ada gangguan sensorik dan refleks tendon normal. Patofisiologi penyakit taut neuromuskular ini dan pemeriksaan konfirmasinya adalah?',
    o: [
      'Antibodi terhadap kanal kalsium presinaps motorik',
      'Efek toksin bakteri Clostridium tetani sistemik',
      'Autoantibodi AChR; uji anti-AChR, RNS, CT toraks',
      'Neuropati akibat defisiensi vitamin B12 berat',
      'Demielinasi akson motorik sumsum tulang belakang',
    ],
    c: 2,
    e: 'Miastenia gravis (kelemahan fluktuatif/fatigable muscles, okular/bulbar/proksimal, membaik setelah istirahat atau tes kantong es/ice pack test di kelopak mata) disebabkan autoantibodi reseptor ACh pascasinaps; ~15% terkait timoma dan ~70% hiperplasia timus.',
  },
  // 16
  {
    topic: 'Krisis Miastenik vs Krisis Kolinergik',
    v: 'Perempuan 32 tahun penderita Miastenia Gravis yang rutin minum Piridostigmin mengalami demam tinggi akibat pneumonia dan mendapat antibiotik aminoglikosida/makrolida (yang memperburuk MG). Ia dibawa ke IGD dengan sesak napas berat gagal napas (FVC rendah), sulit menelan ludah, dan kelemahan seluruh tubuh ekstrem tanpa pupil pinpoint/hipersalivasi/diare hebat berlebih (bukan keracunan kelebihan obat). Kegawatan ini adalah Krisis Miastenik; tindakan utama yang tepat adalah?',
    o: [
      'Berikan atropin dosis besar sebagai obat tunggal',
      'Tambahkan antibiotik gentamisin dan propranolol',
      'Lakukan timomektomi darurat malam itu juga di IGD',
      'Berikan infus magnesium sulfat intravena segera',
      'Intubasi, atasi infeksi, dan beri IVIG/PLEX',
    ],
    c: 4,
    e: 'Krisis miastenik (sering dipicu infeksi, aminoglikosida, fluorokuinolon, makrolida, beta-bloker, magnesium sulfat, atau stres operasi) mengancam nyawa akibat gagal napas: utamakan intubasi dini + IVIG atau PLEX untuk membersihkan antibodi cepat (berbeda dengan krisis kolinergik akibat overdosis piridostigmin yang disertai gejala muskarinik SLUDGE: salivasi, lakrimasi, diare, bradikardia, miosis).',
  },
  // 17
  {
    topic: 'Terapi Simtomatik & Jangka Panjang Miastenia Gravis',
    v: 'Pasien perempuan 29 tahun baru terdiagnosis Miastenia Gravis ringan-sedang (anti-AChR positif, tanpa timoma). Obat lini pertama untuk meredakan gejala kelemahan otot secara cepat setiap hari, serta terapi imunosupresan jangka panjang dan peran timektomi pada pasien anti-AChR positif usia < 60–65 tahun adalah?',
    o: [
      'Antikonvulsan karbamazepin dosis terbagi',
      'Suplemen kalsium glukonas setiap hari',
      'Kombinasi Levodopa dan Karbidopa oral',
      'Piridostigmin + Prednison/Azatioprin',
      'Suplementasi vitamin B1 dosis pemeliharaan',
    ],
    c: 3,
    e: 'Piridostigmin memperpanjang ketersediaan ACh di celah sinaps secara simtomatik; untuk memodifikasi perjalanan penyakit digunakan kortikosteroid + steroid-sparing agent (Azatioprin/MMF) serta timektomi elektif (terbukti dari uji MGTX meningkatkan remisi bahkan pada MG non-timoma anti-AChR+).',
  },
  // 18
  {
    topic: 'Sindrom Miastenik Lambert-Eaton (LEMS)',
    v: 'Laki-laki 60 tahun perokok berat mengeluh kelemahan otot pangkal paha (proksimal tungkai) kesulitan bangkit dari kursi dan mulut kering (xerostomia), namun anehnya kekuatannya sedikit BERTAMBAH KUAT setelah beberapa kali kontraksi/berjalan beberapa langkah dan refleks patela yang awalnya hilang bisa muncul kembali sesaat pasca kontraksi maksimal. Penyakit autoantibodi terhadap kanal kalsium bergerbang voltase (VGCC) presinaps ini paling erat berkaitan dengan keganasan?',
    o: [
      'Kanker tiroid papiler',
      'Karsinoma paru sel kecil',
      'Timoma',
      'Meningioma',
      'Hemangioma hati',
    ],
    c: 1,
    e: 'Lambert-Eaton Myasthenic Syndrome (LEMS) akibat antibodi anti-VGCC presinaps menghambat pelepasan ACh (membaik dengan aktivitas berulang / incremental response pada stimulasi saraf frekuensi tinggi, gejala otonom mulut kering, refleks turun/hilang), > 50% merupakan sindrom paraneoplastik SCLC.',
  },
  // 19
  {
    topic: 'Sklerosis Multipel (Multiple Sclerosis / MS)',
    v: 'Perempuan 28 tahun datang dengan keluhan kesemutan dan baal dari pinggang ke bawah selama 10 hari (mielitis parsial), dan 8 bulan sebelumnya ia pernah mengalami mata kiri buram nyeri selama 2 minggu yang sembuh sendiri (neuritis optikus), serta episode penglihatan ganda (INO). MRI otak dan medula spinalis menunjukkan beberapa lesi plak hiperintens T2 berbentuk oval tegak lurus terhadap ventrikel lateral ("Dawson fingers") dengan penyangatan kontras hanya pada lesi baru ("dissemination in space and time"). LCS menunjukkan pita oligoklonal (oligoclonal bands) IgG. Terapi serangan relaps akutnya adalah?',
    o: [
      'Terapi antivirus asiklovir IV',
      'IVIG saja sebagai pilihan tunggal selalu',
      'Steroid IV dosis tinggi lalu lanjut DMT',
      'Obat simtomatik piridostigmin oral',
      'Antibiotik seftriakson 14 hari',
    ],
    c: 2,
    e: 'Sklerosis Multipel ditandai episode defisit neurologis SSP yang tersebar dalam ruang dan waktu (dissemination in space & time) dengan pita oligoklonal LCS dan lesi Dawson fingers di MRI; serangan relaps akut ditangani metilprednisolon IV dosis tinggi (plasmaferesis bila refrakter) dan dicegah dengan DMT.',
  },
  // 20
  {
    topic: 'Neuromyelitis Optica (NMO / Penyakit Devic)',
    v: 'Perempuan 34 tahun mengalami kebutaan berat kedua mata (neuritis optik bilateral parah) hampir bersamaan dengan paralisis kedua tungkai berat (mielitis transversa ekstensif memanjang melewati ≥ 3 segmen vertebra pada MRI servikotorakal) dan cegukan-muntah tak berhenti (area postrema syndrome). Pemeriksaan darah spesifik yang membedakan kondisi ini dari Sklerosis Multipel konvensional — karena obat MS tertentu seperti Interferon-beta justru MEMPERBURUK penyakit ini — adalah?',
    o: [
      'Anti-AChR',
      'Faktor reumatoid',
      'ASO',
      'Antibodi AQP4-IgG',
      'Anti-GQ1b',
    ],
    c: 3,
    e: 'Neuromyelitis Optica Spectrum Disorder (NMOSD) disebabkan autoantibodi terhadap saluran air astrosit Aquaporin-4 (AQP4-IgG), khas menimbulkan neuritis optik berat dan Longitudinally Extensive Transverse Myelitis (LETM ≥ 3 segmen); diterapi steroid IV pulse + plasmaferesis dini.',
  },
  // 21
  {
    topic: 'Tetanus Generalisata (Skor Dakar / Derajat & Tata Laksana)',
    v: 'Laki-laki 45 tahun petani datang dengan rahang terkunci kaku tidak bisa membuka mulut (trismus < 2 cm), wajah menyeringai kaku (risus sardonicus), leher dan perut kaku seperti papan, serta kejang kaku melengkung ke belakang (opistotonus) yang tercetus setiap kali ada suara keras atau sentuhan, tetap dalam keadaan sadar penuh. Sepuluh hari lalu telapak kakinya tertusuk paku berkarat. Empat pilar tata laksana utama tetanus selain ruang isolasi tenang-gelap adalah?',
    o: [
      'Berikan injeksi atropin sulfat sebagai antidotum',
      'Berikan fenitoin dan penisilin V oral lalu pulang',
      'Hanya parasetamol dan fisioterapi peregangan',
      'HTIG/ATS + Metronidazol + Diazepam IV',
      'Berikan kortikosteroid dosis tinggi intravena saja',
    ],
    c: 3,
    e: 'Toksin tetanospasmin memblok pelepasan neurotransmiter inhibisi (GABA dan glisin) di interneuron medula spinalis/batang otak. Terapi baku: HTIG segera (mengikat toksin bebas sebelum menempel ke saraf), Metronidazol IV (lebih disukai daripada penisilin karena penisilin dapat memblok reseptor GABA), debridemen luka, kontrol spasme (benzodiazepin/MgSO₄), dan pengamanan jalan napas.',
  },
  // 22
  {
    topic: 'Rabies (Ensefalomielitis Virus Rabies)',
    v: 'Laki-laki 30 tahun dibawa karena takut minum air hebat hingga kejang spasme faring menyakitkan setiap kali melihat air atau hembusan angin (hidrofobia dan aerofobia), agitasi ekstrem, hipersalivasi, dan demam. Dua bulan lalu betisnya digigit anjing liar namun luka hanya dicuci dengan air tanpa mencari vaksin maupun serum antirabies. Setelah gejala klinis SSP muncul, prognosis dan temuan histopatologi khas di otak (hipokampus/sel Purkinje) adalah?',
    o: [
      'Merupakan gambaran tetanus derajat ringan',
      'Hampir selalu fatal; Badan Negri di neuron',
      'Diterapi praziquantel; ditemukan plak amiloid',
      'Sembuh tuntas dengan HTIG dan metronidazol',
      'Sembuh sempurna 90% dengan asiklovir; badan Lewy',
    ],
    c: 1,
    e: 'Rabies begitu mencapai gejala klinis neurologis hampir 100% fatal (terdapat inklusi khas Negri bodies); oleh karenanya pencegahan pascapajanan (cuci luka sabun + air mengalir 15 menit segera, VAR + SAR pada gigitan kategori III risiko tinggi) mutlak menyelamatkan nyawa.',
  },
  // 23
  {
    topic: 'Poliomielitis vs GBS',
    v: 'Anak 4 tahun yang belum pernah diimunisasi polio mengalami demam, nyeri otot, dan 3 hari kemudian lumpuh layu (acute flaccid paralysis / AFP) pada tungkai KANAN saja secara ASIMETRIS dengan refleks patela kanan menghilang, sementara sensasi raba/nyeri pada tungkai kanan tersebut TETAP NORMAL sempurna (tanpa gangguan sensorik). Etiologi kerusakan sel kornu anterior medula spinalis ini adalah?',
    o: [
      'Mielitis transversa',
      'Miastenia gravis',
      'Sindrom Guillain-Barre',
      'Poliomielitis',
      'Stroke kapsula interna',
    ],
    c: 3,
    e: 'Poliomielitis menimbulkan paralisis flaksid akut ASIMETRIS tipe LMN tanpa defisit sensorik (karena hanya neuron motorik kornu anterior yang rusak); setiap kasus AFP pada anak < 15 tahun wajib dilaporkan untuk surveilans polio (sampel feses 2 kali dalam 14 hari).',
  },
  // 24
  {
    topic: 'Ensefalitis Jepang (Japanese Encephalitis)',
    v: 'Anak laki-laki 9 tahun tinggal di daerah persawahan dan peternakan babi (atau wilayah endemik Bali/Kalimantan) dibawa dengan demam tinggi, sakit kepala hebat, kejang, penurunan kesadaran cepat, dan muncul gejala mirip parkinsonisme (kekakuan/distonia) akibat kerusakan dominan pada talamus bilateral dan ganglia basalis. Vektor penular virus Flavivirus ini adalah?',
    o: [
      'Lalat pengisap darah tsetse',
      'Kutu tikus daerah perkotaan',
      'Siput air tawar endemik',
      'Nyamuk Aedes aegypti saja',
      'Nyamuk Culex',
    ],
    c: 4,
    e: 'Japanese Encephalitis ditularkan nyamuk Culex yang berkembang biak di area sawah dengan reservoir utama babi/burung; khas menyerang talamus dan ganglia basalis (gejala ekstrapiramidal/distonia/kejang) dan dapat dicegah dengan imunisasi JE.',
  },
  // 25
  {
    topic: 'Malaria Serebral (Plasmodium falciparum)',
    v: 'Laki-laki 32 tahun baru pulang bertugas dari Papua 10 hari lalu datang dengan demam tinggi 3 hari dan kini mengalami penurunan kesadaran (GCS 8 / koma > 30 menit pascakejang), anemia berat, ikterus ringan, dan hasil hapusan darah tepi tebal-tipis menunjukkan banyak parasit berbentuk cincin halus multipel dalam eritrosit (infeksi Plasmodium falciparum). Terapi pilihan lini pertama segera untuk malaria berat/serebral adalah?',
    o: [
      'Deksametason dosis tinggi',
      'Klorokuin oral tablet',
      'Artesunat intravena segera',
      'Albendazol',
      'Kinin oral saja',
    ],
    c: 2,
    e: 'Malaria serebral akibat sekuestrasi eritrosit terinfeksi P. falciparum di kapiler otak wajib ditangani segera dengan Artesunat IV (terbukti unggul menurunkan mortalitas dibanding kuinin pada uji SEAQUAMAT/AQUAMAT), koreksi hipoglikemia/kejang, dan JANGAN berikan steroid rutin.',
  },
  // 26
  {
    topic: 'Neuroborreliosis / Neurosifilis: Pemeriksaan LCS',
    v: 'Seorang laki-laki 44 tahun dengan riwayat sifilis tidak diobati 6 tahun lalu mengalami gangguan daya ingat, pupil Argyll Robertson, dan ataksia sensorik (tabes dorsalis). Pemeriksaan penunjang pada cairan serebrospinal (LCS) yang paling spesifik (meski sensitivitasnya sedang) untuk menegakkan diagnosis Neurosifilis serta antibiotik pilihannya adalah?',
    o: [
      'Cukup pemberian tetes mata atropin saja',
      'Pemberian antibiotik Ceftriaxone per oral',
      'VDRL LCS reaktif; Penisilin G kristal IV',
      'VDRL darah negatif selalu berarti neurosifilis',
      'Terapi antivirus asiklovir selama 10 hari',
    ],
    c: 2,
    e: 'VDRL-LCS memiliki spesifisitas sangat tinggi untuk neurosifilis (FTA-ABS LCS sangat sensitif untuk menyingkirkan bila negatif); karena Benzatin penisilin IM gagal menembus SSP secara memadai, neurosifilis wajib diobati Penisilin G kristal IV tiap 4 jam selama 10–14 hari.',
  },
  // 27
  {
    topic: 'Progressive Multifocal Leukoencephalopathy (PML)',
    v: 'Pasien HIV lanjut (CD4 < 100) atau pasien MS yang mendapat Natalizumab datang dengan defisit neurologis fokal progresif subakut (hemiparesis, gangguan bicara, ataksia) TANPA demam. MRI menunjukkan lesi substansia alba subkortikal asimetris multipel yang TIDAK menyangat kontras dan TIDAK memiliki efek massa (no mass effect), mengenai serat U subkortikal. Reaktivasi virus DNA yang menginfeksi oligodendrosit ini adalah?',
    o: [
      'Virus Rubela',
      'Enterovirus',
      'Virus Herpes Simpleks tipe 1',
      'Sitomegalovirus (CMV)',
      'Virus JC (JCV)',
    ],
    c: 4,
    e: 'PML disebabkan reaktivasi virus JC pada pasien imunokompromais berat (HIV/natalizumab/rituximab), merusak oligodendrosit memicu demielinasi progresif (lesi MRI putih subkortikal asimetris tanpa penyangatan kontras dan tanpa efek massa); terapi utamanya pemulihan imun (memulai/optimalkan ART pada HIV).',
  },
  // 28
  {
    topic: 'Kejang & Lesi Massa pada Pasien Imunokompromais: Toksoplasma vs Limfoma SSP',
    v: 'Pasien HIV CD4 35 sel/µL dengan beberapa lesi penyangatan cincin pada MRI sudah mendapat terapi penuh anti-toksoplasma (Pirimetamin + Sulfadiazin) selama 2 minggu dengan kepatuhan baik, namun klinis tidak membaik dan MRI ulang tidak mengecil. Diagnosis banding utama terkait virus Epstein-Barr (EBV) yang harus segera ditegakkan (via biopsi stereotaktik atau PCR EBV LCS) adalah?',
    o: [
      'Neurofibroma perifer',
      'Meningioma jinak',
      'Abses amuba',
      'Astrositoma pilositik',
      'Limfoma SSP primer',
    ],
    c: 4,
    e: 'Primary CNS Lymphoma (hampir 100% EBV-positif pada HIV lanjut) merupakan diagnosis banding utama toksoplasmosis serebral; gagal respons terapi toksoplasma empiris dalam 14 hari mengindikasikan pemeriksaan lanjutan ke arah limfoma SSP primer atau penyebab oportunistik lain.',
  },
  // 29
  {
    topic: 'Meningitis Listeria & Pencegahan pada Ibu Hamil',
    v: 'Ibu hamil usia kehamilan 30 minggu mengalami demam tinggi, nyeri otot, sakit kepala, dan mulai bingung setelah mengonsumsi keju lunak tidak terpasteurisasi atau daging olahan dingin siap santap 1 minggu lalu. Selain Ceftriaxone, antibiotik wajib pada kecurigaan meningitis/bakteremia akibat bakteri ini pada ibu hamil adalah?',
    o: [
      'Siprofloksasin',
      'Doksisiklin',
      'Klindamisin tunggal',
      'Ampisilin IV',
      'Metronidazol tunggal',
    ],
    c: 3,
    e: 'Ibu hamil sangat rentan terhadap infeksi Listeria monocytogenes (dari susu/keju tak terpasteurisasi atau daging siap saji) yang dapat memicu meningitis ibu dan listeriosis neonatal fatal; Ampisilin IV adalah terapi pilihan utama yang aman.',
  },
  // 30
  {
    topic: 'Encefalitis Autoimun (Anti-NMDAR)',
    v: 'Perempuan muda 22 tahun tanpa riwayat psikiatri sebelumnya mendadak mengalami perubahan perilaku akut, paranoid, halusinasi, diikuti penurunan kesadaran berfluktuasi, kejang refrakter, gerakan wajah-mulut aneh berulang (orofacial dyskinesia), serta instabilitas otonom (fluktuasi TD dan denyut jantung). LCS menunjukkan pleositosis limfositik ringan dan seluruh PCR virus/kultur negatif. Tumor ovarium jinak yang sangat klasik ditemukan pada ~40–50% pasien wanita muda dengan ensefalitis anti-reseptor NMDA ini adalah?',
    o: [
      'Kista folikel fungsional',
      'Karsinoma serviks',
      'Koriokarsinoma',
      'Mioma uteri',
      'Teratoma ovarium',
    ],
    c: 4,
    e: 'Ensefalitis anti-NMDAR khas mengenai wanita muda (sering terkait teratoma ovarium) dengan fase psikotik awal diikuti disfungsi otonom, diskinesia orofasial, hipoventilasi, dan kejang; diterapi imunoterapi agresif (steroid dosis tinggi + IVIG/PLEX) serta pengangkatan teratoma.',
  },
  // 31
  {
    topic: 'Infeksi Jamur Mucormycosis Rinoserebral pada Ketoasidosis Diabetikum',
    v: 'Laki-laki 52 tahun penderita DM tipe 2 dalam kondisi Ketoasidosis Diabetikum (KAD) berat datang dengan demam, nyeri wajah, bengkak kehitaman di sekitar rongga hidung/palatum (eskar nekrotik hitam), proptosis mata kanan, dan oftalmoplegia cepat menyebar ke otak. Biopsi menunjukkan hifa lebar tidak bersepta bercabang sudut 90° (tampak menginvasi pembuluh darah). Terapi darurat penyelamat nyawa untuk kondisi ini adalah?',
    o: [
      'Terapi antivirus asiklovir intravena',
      'Antijamur flukonazol oral dosis kecil',
      'Debridemen + Amfoterisin B',
      'Pemberian kortikosteroid dosis tinggi IV',
      'Antibiotik metronidazol tablet per oral',
    ],
    c: 2,
    e: 'Mukormikosis rino-orbito-serebral (Rhizopus/Mucor, hifa lebar tak bersepta sudut siku-siku) klasik menyerang pasien KAD atau neutropenia berat; bersifat sangat invasif pembuluh darah (eskar hitam), membutuhkan debridemen bedah darurat + Amfoterisin B liposomal + koreksi asidosis.',
  },
  // 32
  {
    topic: 'Sindrom Reye (Ensefalopati & Steatosis Hati Pasca-Aspirin Anak)',
    v: 'Anak 7 tahun yang 5 hari lalu mengalami cacar air (varisela) atau influenza diberi tablet aspirin oleh orang tuanya untuk menurunkan demam. Kini anak mendadak mengalami muntah-muntah hebat tak terkendali diikuti letargis cepat memburuk menjadi koma, pembesaran hati tanpa ikterus jelas, peningkatan amonia dan transaminase darah tinggi, serta hipoglikemia. Mekanisme sindrom yang kini sangat jarang karena larangan aspirin pada anak demam virus adalah?',
    o: [
      'Meningitis meningokokus fulminan akut',
      'Pielonefritis akut bakterial berat',
      'Sindrom Reye; kerusakan mitokondria difus',
      'Vaskulitis Purpura Henoch-Schonlein',
      'Infeksi ulang bakteri Streptococcus pyogenes',
    ],
    c: 2,
    e: 'Pemberian salisilat (aspirin) pada anak dengan infeksi virus (influenza, varisela) dapat memicu Sindrom Reye (disfungsi mitokondria akut, hiperamonemia, steatosis hepatis mikrovesikular, dan edema otak tanpa pleositosis LCS); oleh sebab itu aspirin dikontraindikasikan untuk demam anak (kecuali penyakit Kawasaki atau demam rematik tertentu).',
  },
  // 33
  {
    topic: 'Komplikasi Hidrosefalus Komunikans Pasca Meningitis',
    v: 'Seorang pasien pasca meningitis TB atau meningitis bakterial berat hari ke-14 yang sempat mulai membaik kembali mengalami nyeri kepala hebat, muntah, dan penurunan kesadaran disertai papiledema baru serta parese N. VI. CT scan kepala memperlihatkan seluruh sistem ventrikel otak (lateral, III, dan IV) melebar simetris (hidrosefalus komunikans akibat perlengketan eksudat di vili araknoid/sisterna basalis). Tindakan darurat yang paling tepat adalah?',
    o: [
      'Memberikan cairan infus 4 liter setiap hari',
      'Tindakan pungsi arteri karotis diagnostik',
      'Hanya memberikan antipiretik parasetamol oral',
      'Menurunkan dosis antibiotik atau OAT harian',
      'Diversi LCS segera + lanjut OAT dan steroid',
    ],
    c: 4,
    e: 'Hidrosefalus merupakan komplikasi tersering penyebab perburukan pada meningitis TB; eksudat inflamasi menyumbat aliran/resorpsi LCS di sisterna basalis/granulasi araknoid sehingga memerlukan diversi LCS (EVD/VP shunt) segera bila disertai peningkatan TIK berat.',
  },
  // 34
  {
    topic: 'Profilaksis Infeksi Opportunistik SSP pada HIV',
    v: 'Seorang pasien laki-laki 30 tahun baru terdiagnosis HIV dengan jumlah limfosit T CD4+ saat ini 75 sel/µL (< 100 sel/µL) dan IgG anti-Toksoplasma positif (seropositif laten) tanpa gejala neurologis saat ini. Obat profilaksis primer oral yang wajib diberikan bersama terapi ARV untuk mencegah reaktivasi Toksoplasmosis serebral maupun pneumonia Pneumocystis (PCP) adalah?',
    o: [
      'Kotrimoksazol 960 mg/hari',
      'Asiklovir oral 2 × 400 mg',
      'Amfoterisin B liposomal IV',
      'Metronidazol oral setiap hari',
      'Antibiotik vankomisin per oral',
    ],
    c: 0,
    e: 'Pada ODHA dengan CD4 < 100 sel/µL dan seropositif IgG Toksoplasma, Kotrimoksazol 960 mg (160/800 mg) 1×/hari merupakan profilaksis primer sangat efektif untuk mencegah Toksoplasmosis serebral sekaligus PCP (dihentikan bila CD4 bertahan > 200 sel/µL selama ≥ 3–6 bulan dengan ART).',
  },
  // 35
  {
    topic: 'Encefalomielitis Diseminata Akut (ADEM) Pasca-Infeksi/Vaksinasi',
    v: 'Anak laki-laki 8 tahun mengalami demam, muntah, kesadaran menurun (ensefalopati akut), kejang, dan kelemahan kedua tungkai 10 hari setelah sembuh dari campak/infeksi saluran napas viral. MRI otak T2/FLAIR menunjukkan lesi demielinasi multifokal besar asimetris melibatkan substansia alba subkortikal dan thalamus kedua hemisfer (monofasik, usia lesi seragam), bukan lesi periventrikular kronis berbagai usia. Diagnosis dan terapi lini pertama adalah?',
    o: [
      'Stroke iskemik',
      'Encefalomielitis ADEM',
      'Abses otak multipel',
      'Rabies',
      'Sklerosis multipel progresif primer',
    ],
    c: 1,
    e: 'ADEM adalah penyakit demielinasi SSP akut monofasik yang dimediasi imun pasca-infeksi/vaksinasi pada anak/dewasa muda, khas disertai ensefalopati (penurunan kesadaran/perubahan perilaku) dan lesi MRI subkortikal seragam. Lini pertama: Metilprednisolon IV dosis tinggi.',
  },
  // 36
  {
    topic: 'Miastenia Gravis Okular vs Generalisata & Uji Diagnostik Bedside',
    v: 'Perempuan 30 tahun mengeluh kelopak mata kirinya turun (ptosis) dan penglihatan ganda (diplopia) terutama di sore/malam hari setelah bekerja, membaik saat bangun pagi. Ketika diminta menatap ke atas terus-menerus selama 60 detik ("Simpson test"), kelopak mata makin jatuh; lalu setelah dikompres kantong es batu terbungkus kasa selama 2 menit di kelopak mata tersebut ("ice pack test"), ptosis membaik dramatis ≥ 2 mm! Selain tes antibodi anti-AChR, apa pemeriksaan pencitraan dada wajib pada pasien Miastenia Gravis?',
    o: [
      'CT/MRI toraks cari Timoma',
      'MRI tulang belakang segmen lumbal',
      'Ekokardiografi transesofageal saja',
      'Ultrasonografi abdomen bagian atas',
      'Foto rontgen polos panggul pelvis',
    ],
    c: 0,
    e: 'Uji kompres es (ice pack test) menghambat aktivitas enzim asetilkolinesterase di suhu dingin sehingga memperbaiki transmisi neuromuskular sementara. Semua pasien MG baru wajib CT-scan toraks untuk menyingkirkan timoma atau hiperplasia timus (karena timektomi sering memperbaiki luaran).',
  },
  // 37
  {
    topic: 'Antibodi Anti-MuSK pada Miastenia Gravis Seronegatif AChR',
    v: 'Seorang pasien perempuan 34 tahun mengalami kelemahan otot bulbar berat (disfagia, disartria sengau, kelemahan otot leher dan pernapasan) yang fluktuatif dan sering tidak membaik optimal dengan piridostigmin, serta hasil antibodi anti-AChR negatif. Autoantibodi alternatif terpenting yang sering ditemukan pada kasus MG bulbar predominan dengan hasil timektomi kurang efektif ini adalah?',
    o: [
      'Antibodi anti-MuSK',
      'Antibodi anti-AQP4',
      'Antibodi anti-gangliosida GQ1b',
      'Antibodi anti-dsDNA',
      'Antibodi anti-TG',
    ],
    c: 0,
    e: 'Sekitar 5–8% pasien MG (hampir separuh MG seronegatif anti-AChR) memiliki antibodi anti-MuSK. Khasnya predominan wanita, gejala okulobulbar-respirasi dominan, respons buruk/fasikulasi terhadap piridostigmin, tidak terkait timoma (timektomi umumnya tidak bermanfaat), namun sangat responsif terhadap Rituximab dan plasmaferesis.',
  },
  // 38
  {
    topic: 'Botulisme (Toksin Clostridium botulinum) vs GBS & Miastenia Gravis',
    v: 'Beberapa anggota keluarga mengalami penglihatan ganda, kelopak mata turun bilateral, mulut sangat kering, pupil melebar tidak reaktif, disfagia, dan kelemahan otot SIMETRIS MENURUN (descending paralysis) hingga sesak napas 24 jam setelah menyantap makanan kaleng rumah tangga yang tutupnya menggembung tanpa dipanaskan terlebih dahulu. Mekanisme dan tata laksana spesifik emergensi ini adalah?',
    o: [
      'Sindrom Guillain-Barre tipe AMAN',
      'Botulisme (blok ACh presinaps)',
      'Infeksi virus poliomielitis akut',
      'Krisis miastenia gravis okulobulbar',
      'Infeksi tetanus generalisata berat',
    ],
    c: 1,
    e: 'Botulisme menimbulkan paralisis flaksid simetris MENURUN (dari saraf kranial -> bulbar -> ekstremitas -> diafragma) disertai tanda antikolinergik (midriasis, mulut kering, ileus) tanpa demam dan tanpa gangguan sensorik! Antitoksin botulinum harus diberikan sedini mungkin untuk menetralkan toksin bebas yang beredar.',
  },
  // 39
  {
    topic: 'Kegawatan Tetanus: Tata Laksana Spasme, Antibiotik & Imunoglobulin',
    v: 'Laki-laki 48 tahun petani dirawat dengan diagnosis tetanus generalisata derajat sedang-berat akibat luka tusuk kayu kotor di telapak kaki 9 hari lalu (kejang refleks saat kena cahaya/suara, trismus 1 cm, opistotonus). Mana paket tata laksana baku emas yang paling tepat untuk menetralkan toksin bebas, mengeradikasi bakteri anaerob, dan mengendalikan spasme?',
    o: [
      'Pemberian vaksin rabies dan kotrimoksazol',
      'Pungsi lumbal segera lalu pasien dipulangkan',
      'Isolasi tenang, HTIG, Metronidazol, Diazepam',
      'Penisilin saja tanpa HTIG di ruangan terang',
      'Kortikosteroid dosis tinggi + piridostigmin',
    ],
    c: 2,
    e: 'Empat pilar terapi tetanus: (1) hentikan produksi toksin (debridemen luka + Metronidazol IV 500 mg tiap 6–8 jam — lebih disukai daripada penisilin karena penisilin bersifat antagonis GABA), (2) netralisasi toksin bebas (HTIG 500–3.000 IU IM), (3) kontrol spasme otot & disautonomia (benzodiazepin IV/MgSO4), dan (4) perawatan suportif jalan napas/ICU.',
  },
  // 40
  {
    topic: 'Profilaksis Pasca Pajanan Rabies (VAR & SAR Berdasarkan Kategori Luka WHO)',
    v: 'Seorang anak digigit anjing liar tidak divaksinasi hingga menimbulkan luka robek dalam berdarah di jari tangan dan pipi (luka risiko tinggi dekat SSP dan kaya saraf). Menurut pedoman WHO dan Kemenkes, tata laksana segera pada hari ke-0 yang WAJIB diberikan di IGD setelah mencuci luka dengan sabun dan air mengalir selama 15 menit adalah?',
    o: [
      'Cuci luka air mengalir + sabun 15 menit + povidon iodin',
      'Cukup jahit rapat luka lalu suruh observasi anjingnya selama 2 minggu tanpa vaksin',
      'Cukup antibiotik amoksisilin dan antitetanus saja',
      'Amputasi jari segera',
      'Hanya berikan VAR tanpa SAR karena anak masih kecil',
    ],
    c: 0,
    e: 'Gigitan kategori III (luka menembus kulit berdarah, jilatan pada mukosa, atau luka di kepala/leher/jari tangan/genitalia) wajib mendapat pencucian luka 15 menit, VAR (hari 0, 7, 21 atau 0, 3, 7, 14) PLUS SAR (infiltrasi sebanyak mungkin di dalam dan sekitar luka). Penjahitan primer rapat dihindari sebelum infiltrasi SAR.',
  },
  // 41
  {
    topic: 'Poliomielitis vs Sindrom Guillain-Barre (Perbedaan Klinis Klasik)',
    v: 'Anak 4 tahun yang tidak pernah mendapat imunisasi OPV/IPV mengalami demam 3 hari, nyeri otot, lalu mendadak tungkai kirinya lumpuh lemas (flaksid) dan refleks patela kiri menghilang, sedangkan tungkai kanan masih kuat penuh ("paralisis asimetris") dan sensasi raba/nyeri pada kedua tungkai tetap NORMAL utuh. Profil LCS menunjukkan pleositosis limfositik ringan dan peningkatan protein ringan. Diagnosis yang paling sesuai adalah?',
    o: [
      'Siringomielia',
      'Miastenia gravis',
      'Stroke kortikal bilateral',
      'Poliomielitis paralitik',
      'Sindrom Guillain-Barre',
    ],
    c: 3,
    e: 'Poliomielitis menyerang sel motorik kornu anterior secara tidak merata, menghasilkan lumpuh layuh akut (AFP) yang khas ASIMETRIS (lebih berat pada otot proksimal dan tungkai), arefleksia, demam pada onset, dan fungsi sensorik 100% utuh; wajib dilaporkan sebagai surveilans AFP.',
  },
  // 42
  {
    topic: 'Spondilitis Tuberkulosis (Penyakit Pott) dengan Defisit Neurologis',
    v: 'Laki-laki 33 tahun dengan riwayat batuk lama dan keringat malam mengeluh nyeri punggung tengah menahun, punggung tampak membungkuk tajam ke belakang ("gibbus" pada vertebra T9–T10), disertai kelemahan dan spastisitas kedua tungkai yang progresif sejak 3 minggu terakhir (paraparesis UMN dengan hipoestesia setinggi umbilikus T10 ke bawah). MRI menunjukkan destruksi dua korpus vertebra berdekatan disertai abses dingin paravertebral yang menekan medula spinalis namun diskus relatif terlibat belakangan atau menyempit. Tata laksana komprehensif paling tepat?',
    o: [
      'Kortikosteroid tunggal dosis tinggi jangka lama',
      'OAT 9–12 bln + dekompresi stabilisasi bedah',
      'Antibiotik siprofloksasin oral selama 5 hari',
      'Pemberian obat kemoterapi sitotoksik sistemik',
      'Cukup fisioterapi dan korset saja tanpa OAT',
    ],
    c: 1,
    e: 'Penyakit Pott (spondilitis TB) tersering di vertebra torakalis bawah/lumbal atas menimbulkan deformitas gibbus dan abses dingin paravertebral/psoas. Pengobatan utama adalah OAT jangka panjang (9–12 bulan), dengan indikasi operasi dekompresi-stabilisasi bila ada defisit neurologis berat/progresif, instabilitas berat, atau abses besar refrakter.',
  },
  // 43
  {
    topic: 'Abses Epidural Spinal (Kegawatan Nyeri Punggung + Demam)',
    v: 'Laki-laki 51 tahun penderita diabetes melitus dan pengguna obat suntik IV datang dengan trias: nyeri tulang belakang lumbal hebat berdenyut sejak 4 hari, demam tinggi 39,2°C, serta baru hari ini kedua kakinya mendadak lemas dan sulit buang air kecil! Pemeriksaan penunjang emergensi pilihan utama dan tindakan paling mendesak adalah?',
    o: [
      'MRI kontras cito, antibiotik IV, laminektomi',
      'Tindakan masase tulang belakang secara bertenaga',
      'Foto rontgen lumbal biasa lalu pulang dengan analgesik',
      'Pemberian injeksi steroid epidural berulang',
      'Pungsi lumbal tepat di area lumbal bengkak kemerahan',
    ],
    c: 0,
    e: 'Trias klasik Abses Epidural Spinal (SEA): nyeri punggung hebat + demam + defisit neurologis progresif (paraparesis/retensi urin). MRI kontras cito adalah baku emas; JANGAN melakukan pungsi lumbal menembus daerah lumbal yang terinfeksi; antibiotik IV + dekompresi bedah segera menentukan kesembuhan fungsi jalan.',
  },
  // 44
  {
    topic: 'Komplikasi Neurologis Infeksi Zoster: Mielitis & Vaskulopati Zoster (Stroke Pasca-HZO)',
    v: 'Kakek 74 tahun 6 minggu setelah sembuh dari ruam Herpes Zoster Oftalmikus (HZO) di dahi dan ujung hidung kanan (tanda Hutchinson positif) tiba-tiba mengalami hemiparesis KIRI dan afasia ringan; CT/MRI menunjukkan infark iskemik di teritori arteri serebri media KANAN disertai penyempitan fokal pembuluh darah proksimal akibat inflamasi virus varisela zoster yang menyebar lewat cabang oftalmika N. V1 ke pembuluh basis otak. Mekanisme vaskular khas ini adalah?',
    o: [
      'Emboli lemak pascafraktur femur',
      'Penyakit hidrops endolimfe Meniere',
      'Vaskulopati VZV pasca-HZO',
      'Komplikasi malaria serebral berat',
      'Serangan Bell palsy berulang',
    ],
    c: 2,
    e: 'Virus Varisela-Zoster dari ganglion trigeminal pasca Herpes Zoster Oftalmikus dapat menyebar sepanjang serabut saraf aferen pembuluh darah intrakranial ke a. karotis interna/MCA ipsilateral, memicu vaskulitis dan stroke iskemik atau aneurisma beberapa minggu hingga bulan kemudian.',
  },
  // 45
  {
    topic: 'Polineuropati Inflamasi Demielinisasi Kronis (CIDP) vs GBS',
    v: 'Laki-laki 46 tahun mengeluh kesemutan dan kelemahan simetris kedua tungkai dan lengan (baik otot proksimal maupun distal) disertai hilangnya seluruh refleks tendon dalam, yang terus MEMBURUK secara bertahap atau hilang timbul selama lebih dari 10 minggu terakhir (jauh melewati puncak 4 minggu pada GBS). LCS menunjukkan disosiasi sitoalbuminik (protein 165 mg/dL, sel 2/µL) dan ENMG membuktikan demielinisasi multifokal. Diagnosis dan terapi lini pertama berbeda dengan GBS adalah?',
    o: [
      'Poliomielitis akut',
      'Neuropati diabetik',
      'Sindrom GBS akut',
      'Penyakit ALS kronis',
      'Polineuropati CIDP',
    ],
    c: 4,
    e: 'Perbedaan kunci GBS vs CIDP: GBS mencapai puncak kelemahan dalam ≤ 4 minggu (monofasik, steroid TIDAK bermanfaat); CIDP berkembang progresif atau relaps selama ≥ 8 minggu dan SANGAT responsif terhadap kortikosteroid, IVIG, atau plasmaferesis.',
  },
  // 46
  {
    topic: 'Sklerosis Multipel: Perbedaan Terapi Serangan Akut (Relaps) vs Terapi Modifikasi Penyakit (DMT)',
    v: 'Perempuan 29 tahun yang telah terdiagnosis Sklerosis Multipel (MS) datang dengan serangan relaps akut baru berupa kelemahan tungkai kanan dan penglihatan buram nyeri gerak mata sejak 2 hari lalu tanpa infeksi penyerta. Terapi farmakologis pilihan utama untuk mempercepat pemulihan serangan relaps akut MS (setelah menyingkirkan pseudo-relaps akibat demam/ISK) adalah?',
    o: [
      'Pemberian piridostigmin oral seumur hidup',
      'Interferon beta tunggal meredakan serangan 1 hari',
      'Pemberian kombinasi levodopa dan karbidopa',
      'Kortikosteroid IV tinggi ± plasmaferesis',
      'Terapi antivirus asiklovir IV selama 21 hari',
    ],
    c: 3,
    e: 'Pada MS: serangan relaps akut diatasi dengan Metilprednisolon IV dosis tinggi 3–5 hari (bila gagal -> plasmaferesis), sedangkan Disease-Modifying Therapies (Interferon, Glatiramer, Fingolimod, Natalizumab, Ocrelizumab) dipakai jangka panjang untuk menekan frekuensi relaps dan progresivitas lesi.',
  },
  // 47
  {
    topic: 'Fenomena Uhthoff pada Sklerosis Multipel (Panas Memicu Perburukan Sementara)',
    v: 'Seorang pasien perempuan muda penderita Sklerosis Multipel yang sebelumnya stabil mengeluh penglihatannya mendadak kabur dan kakinya terasa sangat lemah setiap kali ia mandi air panas terlalu lama, berolahraga di terik matahari, atau mengalami demam flu ringan, lalu kembali pulih seperti semula 1–2 jam setelah tubuhnya mendingin! Fenomena blokade konduksi akson demielinisasi akibat suhu tubuh naik ini disebut?',
    o: [
      'Tanda Babinski',
      'Fenomena Marcus Gunn',
      'Fenomena Uhthoff',
      'Tanda Kernig',
      'Tanda Lhermitte',
    ],
    c: 2,
    e: 'Peningkatan suhu tubuh meski hanya 0,5°C memblokade konduksi impuls saraf pada akson yang mengalami demielinisasi (Fenomena Uhthoff); ini bukan relaps baru sejati melainkan pseudo-eksaserbasi yang membaik saat suhu turun.',
  },
  // 48
  {
    topic: 'Botulisme Infantil ("Floppy Baby" Terkait Konsumsi Madu)',
    v: 'Bayi usia 4 bulan dibawa karena tiba-tiba sulit menyusu (isapan melemah), tangisan melemah, konstipasi 4 hari sebelumnya, kelopak mata turun, leher terkulai tak mampu menyangga kepala ("floppy baby"), dan refleks pupil lambat, 5 hari setelah neneknya mengoleskan madu murni ke dot bayinya. Mengapa madu dilarang diberikan kepada bayi di bawah usia 1 tahun?',
    o: [
      'Karena madu selalu mengandung merkuri dosis tinggi',
      'Karena menyebabkan hiperkalemia fatal dalam sekejap',
      'Karena menyebabkan diabetes tipe 1 akut dalam 2 hari',
      'Spora C. botulinum berkecambah di usus bayi',
      'Karena memicu meningitis meningokokus secara langsung',
    ],
    c: 3,
    e: 'Usus bayi < 12 bulan belum memiliki mikrobiota pelindung lengkap sehingga spora C. botulinum dalam madu (atau debu tanah) dapat berkolonisasi memproduksi toksin menyebabkan infant botulism (konstipasi -> lemas flaksid simetris menurun / floppy baby). Diterapi Human Botulism Immune Globulin (BabyBIG) + rawat jalan napas (hindari aminoglikosida!).',
  },
  // 49
  {
    topic: 'Neuropati Vaskulitik / Mononeuritis Multipleks',
    v: 'Laki-laki 52 tahun penderita Poliarteritis Nodosa / GPA (vaskulitis sistemik) atau diabetes berat mengalami kelumpuhan mendadak pergelangan tangan kanan turun ("wrist drop" N. radialis kanan) 3 minggu lalu, dan hari ini tiba-tiba kaki kirinya jatuh tak bisa dorsofleksi ("foot drop" N. peroneus kiri) disertai nyeri neuropatik hebat. Pola keterlibatan dua atau lebih saraf perifer terpisah secara asimetris dan bertahap ini disebut?',
    o: [
      'Sindrom Guillain-Barre klasik',
      'Mononeuritis multipleks',
      'Polineuropati simetris distal',
      'Miastenia gravis',
      'Parkinsonisme',
    ],
    c: 1,
    e: 'Mononeuritis multipleks adalah kerusakan asimetris bertahap dari 2 atau lebih saraf perifer yang berbeda akibat infark vasa nervorum (tersering vaskulitis seperti PAN/EGPA/GPA, diabetes melitus, kusta/lepra, atau penyakit jaringan ikat); terapi diarahkan ke penyakit imunologi/infeksi penyebabnya.',
  },
  // 50
  {
    topic: 'Obat yang Memperburuk Kelemahan pada Miastenia Gravis (Obat Terlarang MG)',
    v: 'Perempuan 28 tahun penderita Miastenia Gravis yang terkontrol piridostigmin datang ke poli karena infeksi saluran kemih dan nyeri tenggorok. Manakah kelompok antibiotik atau obat yang HARUS DIHINDARI sebisa mungkin karena dapat memblokade transmisi neuromuskular dan memicu krisis miastenik gagal napas?',
    o: [
      'Aminoglikosida, kuinolon, MgSO₄',
      'Piridostigmin dosis pemeliharaan rutin',
      'Parasetamol oral dan Amoksisilin saja',
      'Suplemen Asam folat dosis harian oral',
      'Suplemen Vitamin C dan Zink harian',
    ],
    c: 0,
    e: 'Pasien Miastenia Gravis sangat rentan mengalami eksaserbasi krisis miastenik jika diberi aminoglikosida, fluorokuinolon, makrolida tertentu, magnesium sulfat, botulinum toksin, atau D-penisilamin karena mengganggu pelepasan ACh maupun sensitivitas reseptor motorik.',
  },
];

export const NEUROLOGI_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `neurologi-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Neurologi (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
