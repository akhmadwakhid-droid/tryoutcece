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
    topic: 'Skizofrenia Paranoid — Gejala Positif Dominan & Durasi PPDGJ-III/DSM-5',
    v: 'Laki-laki 26 tahun dibawa keluarganya karena sejak 4 bulan terakhir sering mengunci diri di kamar, merasa yakin sekali bahwa tetangganya memasang kamera pengintai di televisi untuk meracuni makanannya (waham kejar/dikendalikan), dan terus-menerus mendengar suara dua orang laki-laki asing yang berdiskusi mengomentari setiap gerak-geriknya padahal tidak ada siapa-siapa. Tidak ada riwayat gangguan mood berat atau pemakaian zat. Diagnosis paling tepat adalah?',
    o: [
      'Skizofrenia paranoid',
      'Gangguan psikotik akut',
      'Gangguan skizotipal',
      'Delirium akut',
      'Gangguan waham menetap',
    ],
    c: 0,
    e: 'Skizofrenia menurut PPDGJ-III berlangsung minimal 1 bulan (DSM-5 >= 6 bulan termasuk prodromal/residual, dengan gejala aktif >= 1 bulan) dengan dominasi waham kejar/pengaruh dan halusinasi auditorik komentar/berdialog pada subtipe paranoid.',
  },
  // 2
  {
    topic: 'Skizofrenia Hebefrenik (Disorganized Schizophrenia)',
    v: 'Laki-laki 19 tahun sejak 6 bulan terakhir putus kuliah, sering tertawa cekikikan sendiri tanpa sebab jelas (afek tidak serasi/inappropriate affect), berbicara melantur kacau ("word salad"), menyeringai aneh, bertingkah kekanak-kanakan, tidak mau mandi, dan terkadang mengumpulkan sampah ke kamar tanpa adanya waham sistematis yang menonjol. Subtipe skizofrenia yang paling sesuai adalah?',
    o: [
      'Depresi pasca-skizofrenia',
      'Skizofrenia residual',
      'Skizofrenia katatonik',
      'Skizofrenia paranoid',
      'Skizofrenia hebefrenik',
    ],
    c: 4,
    e: 'Skizofrenia hebefrenik (onset khas usia muda 15–25 tahun) ditandai perilaku disorganisasi mencolok, pembicaraan inkoheren, afek dangkal/tidak wajar (cekikikan/mannerisme), dan kemunduran fungsi perawatan diri, dengan prognosis relatif lebih buruk dibanding tipe paranoid.',
  },
  // 3
  {
    topic: 'Skizofrenia Katatonik (Stupor Katatonik, Waxy Flexibility & Terapi Awal)',
    v: 'Perempuan 24 tahun dibawa ke IGD karena sejak 3 hari lalu hanya diam mematung menatap kosong, tidak mau berbicara sama sekali (mutisme), menolak makan dan minum, serta ketika dokter mengangkat lengannya ke atas, lengan tersebut bertahan cukup lama di posisi menggantung tersebut seperti lilin yang ditekuk ("waxy flexibility / fleksibilitas serea"). Tidak ada demam tinggi ataupun kaku otot pipa timah. Diagnosis dan terapi farmakologis lini pertama untuk meredakan sindrom katatonik akut sebelum antipsikotik penuh adalah?',
    o: [
      'Gangguan konversi ringan; pulangkan tanpa obat',
      'Skizofrenia katatonik; Benzodiazepin / ECT',
      'Sindrom neuroleptik maligna; dantrolen segera',
      'Demensia vaskular lanjut; berikan donepezil',
      'Skizofrenia simpleks; terapi fluoksetin tunggal',
    ],
    c: 1,
    e: 'Katatonia (stupor, mutisme, negativisme, posturing, waxy flexibility, ekolalia/ekopraksia) paling responsif terhadap benzodiazepin dosis tinggi (Lorazepam) dan Terapi Kejang Listrik (ECT); jangan langsung memberi haloperidol potensi tinggi tunggal saat katatonia berat karena bisa memicu sindrom neuroleptik maligna.',
  },
  // 4
  {
    topic: 'Skizofrenia Residual vs Depresi Pasca-Skizofrenia',
    v: 'Laki-laki 36 tahun yang didiagnosis skizofrenia sejak 8 tahun lalu dan rutin meminum obat antipsikotik kini sudah tidak lagi mengalami halusinasi suara maupun waham yang mencolok selama lebih dari 1 tahun terakhir. Namun keluarganya mengeluhkan ia tampak datar emosinya (afek tumpul), jarang berbicara (alogia), tidak memiliki minat atau dorongan beraktivitas sepanjang hari (avolition), dan menarik diri dari pergaulan sosial (gejala negatif menonjol) tanpa memenuhi kriteria episode depresi berat. Kondisi ini sesuai dengan?',
    o: [
      'Gangguan panik',
      'Skizofrenia residual',
      'Gangguan psikotik lir-skizofrenia akut',
      'Skizofrenia katatonik akut',
      'Gangguan bipolar tipe I',
    ],
    c: 1,
    e: 'Skizofrenia residual adalah stadium kronis di mana gejala positif psikotik sudah sangat berkurang atau menghilang minimal 1 tahun, menyisakan dominasi gejala negatif (afek tumpul, apatis, kemiskinan bicara, penarikan sosial).',
  },
  // 5
  {
    topic: 'Skizofrenia Simpleks (Simpel)',
    v: 'Seorang laki-laki 22 tahun perlahan-lahan selama lebih dari 1,5 tahun mengalami kemunduran prestasi kerja, kehilangan minat, menyendiri, menjadi apatis dan perawatan dirinya memburuk drastis. Namun sepanjang perjalanan penyakitnya, ia TIDAK PERNAH menunjukkan gejala halusinasi maupun waham secara jelas sama sekali. Menurut PPDGJ-III, diagnosis kondisi ini adalah?',
    o: [
      'Gangguan somatisasi',
      'Gangguan skizoafektif',
      'Skizofrenia paranoid',
      'Skizofrenia simpleks',
      'Gangguan psikotik akut',
    ],
    c: 3,
    e: 'Skizofrenia simpleks ditandai perkembangan progresif perilaku aneh, ketidakmampuan memenuhi tuntutan masyarakat, dan gejala negatif khas skizofrenia selama >= 1 tahun TANPA pernah didahului riwayat halusinasi atau waham.',
  },
  // 6
  {
    topic: 'Gangguan Psikotik Akut dan Sementara (PPDGJ-III < 1 Bulan)',
    v: 'Perempuan 25 tahun dibawa keluarganya ke IGD setelah mendadak 5 hari terakhir berteriak-teriak ketakutan merasa dikejar roh jahat, melihat bayangan hitam, berbicara kacau berubah-ubah dengan cepat, dan tidak tidur sama sekali sejak ayah kandungnya meninggal mendadak akibat kecelakaan 1 minggu lalu. Sebelumnya pasien sehat normal sepenuhnya dan tidak memakai narkoba. Menurut PPDGJ-III (onset akut <= 2 minggu, gejala < 1 bulan, ada stresor akut), diagnosisnya adalah?',
    o: [
      'Skizofrenia residual',
      'Gangguan kepribadian skizoid',
      'Gangguan waham menetap',
      'Skizofrenia paranoid',
      'Gangguan psikotik akut',
    ],
    c: 4,
    e: 'Gangguan psikotik akut dan sementara (F23) memiliki onset mendadak (< 2 minggu), sering dipicu stresor akut berat, gejala psikotik polimorfik cepat berubah, dan berlangsung singkat (< 1 bulan) sebelum pulih sempurna ke fungsi pramorbid.',
  },
  // 7
  {
    topic: 'Gangguan Waham Menetap (Delusional Disorder)',
    v: 'Laki-laki 44 tahun seorang akuntan masih bekerja rapi setiap hari dan penampilannya wajar terawat, tetapi sejak 10 bulan terakhir ia sangat yakin istrinya berselingkuh dengan atasannya (waham cemburu yang tersistematis dan non-bizarre), terus mengumpulkan struk belanja serta memeriksa ponsel istrinya secara obsesif. Tidak pernah ada halusinasi auditorik menonjol, perilaku tidak kacau di luar tema kecemburuannya, dan afek tidak tumpul. Diagnosisnya adalah?',
    o: [
      'Gangguan obsesif-kompulsif',
      'Gangguan waham menetap',
      'Delirium',
      'Skizofrenia hebefrenik',
      'Gangguan psikotik akut',
    ],
    c: 1,
    e: 'Gangguan waham menetap ditandai waham tunggal/terkait yang bertahan >= 3 bulan (PPDGJ-III) atau >= 1 bulan (DSM-5) tanpa halusinasi skizofrenik menonjol dan fungsi psikososial/kepribadian di luar lingkup waham tetap terpelihara baik.',
  },
  // 8
  {
    topic: 'Gangguan Skizoafektif (Tipe Manik vs Tipe Depresif)',
    v: 'Perempuan 27 tahun datang dengan gejala psikotik berupa keyakinan bahwa ia adalah utusan khusus pemilik stasiun televisi dan mendengar suara-suara penyiar menyuruhnya bernyanyi (gejala skizofrenia jelas) YANG MUNCUL BERSAMAAN dengan suasana hati sangat gembira meluap-luap (elevated/irritable mood), tidak butuh tidur selama 6 hari, bicara cepat tak terhenti, dan belanja berlebihan sejak 3 minggu lalu. Sebelumnya pernah juga ada periode halusinasi-waham saja selama 3 minggu saat mood-nya biasa saja (DSM-5 >= 2 minggu gejala psikotik tanpa gejala mood menonjol!). Diagnosisnya adalah?',
    o: [
      'Depresi berat dengan ciri psikotik',
      'Skizofrenia simpleks',
      'Fobia sosial',
      'Gangguan waham menetap',
      'Gangguan skizoafektif tipe manik',
    ],
    c: 4,
    e: 'Gangguan skizoafektif memenuhi kriteria penuh gejala khas skizofrenia bersamaan dengan episode afektif penuh (manik atau depresif) pada sebagian besar durasi sakit, disertai adanya periode >= 2 minggu waham/halusinasi murni tanpa gejala mood menonjol (yang membedakannya dari gangguan mood dengan ciri psikotik).',
  },
  // 9
  {
    topic: 'Sindrom Neuroleptik Maligna (SNM): Kegawatan Psikiatri Akibat Antipsikotik',
    v: 'Laki-laki 30 tahun yang baru 4 hari mendapat injeksi Haloperidol IM dosis tinggi berulang karena gaduh gelisah dibawa ke IGD dengan demam tinggi 40,2°C, kekakuan otot seluruh tubuh berat seperti pipa timah ("lead-pipe rigidity"), kesadaran delirium fluktuatif, berkeringat deras, takikardia 130 kali/menit, dan tekanan darah labil 165/100 mmHg turun ke 95/60 mmHg. Laboratorium: leukositosis 18.000/µL dan CK (kreatin kinase) melonjak 9.500 U/L! Diagnosis dan langkah PERTAMA penanganannya adalah?',
    o: [
      'Infeksi demam berdarah; parasetamol di rumah',
      'SNM; hentikan antipsikotik, ICU, Dantrolen',
      'Sindrom serotonin akibat SSRI; siproheptadin',
      'Akatisia ringan; cukup beri propranolol oral',
      'Distonia akut; tambahkan injeksi haloperidol',
    ],
    c: 1,
    e: 'SNM (tetrad "FEVER": Fever tinggi, Encephalopathy/delirium, Vitals unstable/autonomic, Elevated CK + Rigiditas pipa timah) dipicu blokade D2 kuat; hentikan antipsikotik segera, suportif hidrasi agresif + pendinginan, serta dantrolen/bromokriptin.',
  },
  // 10
  {
    topic: 'Distonia Akut (Krisis Okulogirik / Tortikolis) Pasca Haloperidol',
    v: 'Remaja laki-laki 20 tahun baru saja mendapat suntikan Haloperidol 5 mg IM 4 jam lalu di IGD. Tiba-tiba pasien panik karena lehernya terpelintir kaku ke satu sisi (tortikolis spasmodik), lidah menjulur kaku sulit menelan, dan kedua bola matanya mendelik ke atas tidak bisa digerakkan turun ("oculogyric crisis"). Tanda vital normal dan tidak ada demam. Diagnosis dan terapi injeksi cepat pilihannya adalah?',
    o: [
      'Tardive dyskinesia; ganti ke klozapin malam ini',
      'Distonia akut; Difenhidramin / THP parenteral',
      'Tetanus generalisata berat; HTIG dan metronidazol',
      'Stroke batang otak akut; trombolisis alteplase',
      'Sindrom neuroleptik maligna; dantrolen IV',
    ],
    c: 1,
    e: 'Distonia akut (spasme otot involunter akut leher, rahang/trismus, lidah, atau mata mendelik/okulogirik) muncul dalam jam–hari pertama pemberian antipsikotik potensi tinggi; segera teratasi dengan antikolinergik parenteral (difenhidramin/benztropin) diikuti triheksifenidil oral.',
  },
  // 11
  {
    topic: 'Akatisia Akut (Gelisah Motorik Subjektif) — Pilihan Terapi Lini Pertama',
    v: 'Perempuan 28 tahun dengan skizofrenia yang baru 10 hari mengonsumsi Risperidon 4 mg/hari datang ke poli mengeluh sangat tersiksa karena merasa gelisah di kakinya, tidak bisa duduk tenang sedetik pun, dan terus-menerus mondar-mandir atau menggoyangkan kaki saat duduk (sering salah dikira agitasi psikotik yang memburuk!). Tidak ada rigiditas maupun gerakan mata mendelik. Diagnosis EPS ini dan obat pilihannya adalah?',
    o: [
      'Parkinsonisme obat; beri levodopa dosis tinggi',
      'Sindrom neuroleptik maligna; rawat ruang ICU',
      'Akatisia; turunkan dosis & beri Propranolol',
      'Tardive dyskinesia; jadwalkan terapi ECT segera',
      'Naikkan dosis risperidon menjadi 8 mg/hari',
    ],
    c: 2,
    e: 'Akatisia adalah dorongan subjektif dan objektif gelisah tidak bisa diam (kaki bergerak terus) yang paling baik diterapi dengan penurunan dosis/penggantian antipsikotik + Propranolol (atau lorazepam/mirtazapin); jangan menaikkan dosis antipsikotik karena dikira gaduh gelisah!',
  },
  // 12
  {
    topic: 'Parkinsonisme Imbas Obat (Drug-Induced Parkinsonism) vs Penyakit Parkinson',
    v: 'Laki-laki 39 tahun yang rutin meminum Trifluoperazin dan Klorpromazin selama 2 bulan tampak berjalan dengan langkah kecil-kecil menyeret ("shuffling gait"), tubuh agak membungkuk, ayunan lengan hilang, ekspresi wajah datar seperti topeng ("mask-like face"), serta tremor kasar dan rigiditas roda gigi ("cogwheel rigidity") bilateral simetris. Penanganan yang tepat adalah?',
    o: [
      'Beri Triheksifenidil atau ganti atipikal',
      'Berikan metoklopramid oral 3 × 10 mg harian',
      'Suntik haloperidol tambahan dosis 5 mg IM',
      'Tambahkan terapi kombinasi Levodopa/Karbidopa',
      'Lakukan tindakan pungsi lumbal segera di IGD',
    ],
    c: 0,
    e: 'Parkinsonisme akibat antipsikotik disebabkan blokade reseptor D2 nigrostriatal; ditangani dengan agen antikolinergik (triheksifenidil/benztropin) atau penggantian ke antipsikotik generasi kedua dengan afinitas D2 lebih lembut (quetiapin/olanzapin/klozapin).',
  },
  // 13
  {
    topic: 'Tardive Dyskinesia (TD) Akibat Antipsikotik Jangka Panjang',
    v: 'Perempuan 52 tahun penderita skizofrenia kronis yang telah meminum Haloperidol selama 7 tahun berturut-turut datang dengan gerakan involunter berulang yang aneh di sekitar mulut: bibir mengecap-ngecap ("lip smacking"), lidah menjulur memutar ("tongue protrusion"), mengunyah terus-menerus, dan jari-jari tangan bergerak meliuk koreoatetoid yang menetap meski dosis haloperidol diturunkan. Mekanisme dan penanganan tepat untuk kelainan ini adalah?',
    o: [
      'Tardive Dyskinesia; ganti SGA / inhibitor VMAT2',
      'Naikkan dosis haloperidol dua kali lipat segera',
      'Berikan suntikan difenhidramin IM setiap hari',
      'Tambahkan terapi antikolinergik THP dosis tinggi',
      'Diagnosis Korea Huntington tanpa kaitan dengan obat',
    ],
    c: 0,
    e: 'Berbeda dari EPS akut, Tardive Dyskinesia muncul setelah paparan antipsikotik kronis akibat supersensitivitas reseptor D2; antikolinergik (THP) TIDAK membantu bahkan memperburuk TD! Penanganannya alih terapi ke klozapin/quetiapin atau inhibitor VMAT2.',
  },
  // 14
  {
    topic: 'Skizofrenia Resisten Terapi (Treatment-Resistant Schizophrenia) & Pilihan Klozapin',
    v: 'Laki-laki 31 tahun dengan skizofrenia telah mencoba terapi adekuat dua jenis antipsikotik berbeda (Risperidon 6 mg/hari selama 8 minggu lalu Olanzapin 20 mg/hari selama 8 minggu dengan kepatuhan terjamin) namun waham kejar dan halusinasi perintah bunuh diri tetap aktif berat. Obat antipsikotik baku emas yang paling superior untuk kasus ini beserta pemantauan laboratorium WAJIB mingguannya adalah?',
    o: [
      'Litium karbonat tunggal tanpa cek darah apapun',
      'Aripiprazol; wajib cek hormon tiroid tiap minggu',
      'Kembali ke Klorpromazin 100 mg dan cek kreatinin',
      'Klozapin; pantau ketat ANC cegah agranulositosis',
      'Haloperidol depot; wajib cek kadar natrium harian',
    ],
    c: 3,
    e: 'Klozapin adalah satu-satunya antipsikotik paling efektif untuk skizofrenia resisten terapi (gagal >= 2 antipsikotik adekuat) dan efektif menurunkan perilaku bunuh diri, namun memiliki efek samping khusus agranulositosis (~1%) sehingga wajib pemantauan leukosit/ANC ketat.',
  },
  // 15
  {
    topic: 'Efek Samping Metabolik Antipsikotik Generasi Kedua (Atipikal)',
    v: 'Seorang pasien skizofrenia muda yang baru 6 bulan diterapi dengan Olanzapin 15 mg/hari mengalami kenaikan berat badan sebesar 11 kg, lingkar pinggang melebar, trigliserida meningkat menjadi 310 mg/dL, dan glukosa darah puasa naik menjadi 132 mg/dL. Antipsikotik atipikal manakah yang memiliki risiko paling TINGGI memicu sindrom metabolik/kenaikan berat badan vs mana yang paling RENDAH risikonya (weight-neutral)?',
    o: [
      'Haloperidol selalu naikkan berat badan 20 kg per bulan',
      'Semua antipsikotik menyebabkan penurunan berat badan drastis',
      'Aripiprazol risiko tertinggi; Klozapin risiko terendah',
      'Klozapin/Olanzapin risiko metabolik tinggi; Aripiprazol rendah',
      'Tidak ada satupun antipsikotik yang memengaruhi glukosa',
    ],
    c: 3,
    e: 'Urutan risiko metabolik antipsikotik atipikal tertinggi: Klozapin ≈ Olanzapin > Quetiapin ≈ Risperidon > Aripiprazol/Ziprasidon/Lurasidon; pemantauan IMT, lingkar pinggang, tekanan darah, glukosa puasa, dan profil lipid berkala adalah standar wajib.',
  },
  // 16
  {
    topic: 'Folie a Deux (Gangguan Waham Terinduksi / Shared Psychotic Disorder)',
    v: 'Sepasang kakak-beradik perempuan yang hidup sangat terisolasi berdua di rumah terpencil datang ke IGD karena keduanya sama-sama bersikeras yakin bahwa seluruh tetangga desa sedang menyebarkan gas beracun melalui saluran air. Diketahui sang kakak sudah mengidap skizofrenia paranoid sejak lama (penderita primer dominan), sementara sang adik yang lebih pasif baru mengadopsi waham persis sama setelah tinggal terkurung bersama kakaknya selama 1 tahun. Langkah tata laksana utama bagi sang adik selain dukungan/antipsikotik ringan bila menetap adalah?',
    o: [
      'Pisahkan sementara; psikoterapi & obat kasus primer',
      'Kurung mereka berdua bersama agar saling menenangkan',
      'Hanya berikan suplementasi vitamin B kompleks harian',
      'Berikan terapi ECT kepada adik tanpa memisahkan mereka',
      'Diagnosis gangguan konversi massal tanpa obat apapun',
    ],
    c: 0,
    e: 'Gangguan waham terinduksi (folie a deux) terjadi ketika individu yang memiliki ketergantungan emosional terisolasi mengadopsi sistem waham dari individu dominan yang psikotik; pemisahan kedua individu dan pengobatan kasus indeks sering membuat waham kasus sekunder mereda cepat.',
  },
  // 17
  {
    topic: 'Terapi Gaduh Gelisah Akut (Agitasi Psikomotor Psikotik) di IGD',
    v: 'Laki-laki 29 tahun dibawa oleh keluarganya dan petugas keamanan ke IGD dalam kondisi mengamuk hebat, melempar kursi, mengancam memukul orang di sekitarnya karena merasa ada suara menyuruhnya melawan musuh. TD 130/80 mmHg, tidak tampak tanda cedera kepala atau intoksikasi alkohol jelas, dan pasien menolak minum obat tablet. Selain teknik de-eskalasi verbal dan pengamanan lingkungan yang aman bagi staf, kombinasi injeksi IM cepat yang lazim digunakan untuk menenangkan agitasi psikotik berat adalah?',
    o: [
      'Injeksi litium karbonat intramuskular segera',
      'Injeksi stimulan metilfenidat intravena cito',
      'Injeksi triheksifenidil intramuskular tunggal',
      'Fluoksetin tablet 20 mg dipaksa telan oral',
      'Injeksi IM Antipsikotik + Benzodiazepin',
    ],
    c: 4,
    e: 'Haloperidol 5 mg IM (± Lorazepam/Diazepam IM atau Prometazin untuk cegah distonia akut) adalah standar manajemen agitasi psikotik akut; catatan farmakologi kritis: hindari pemberian Olanzapin IM bersamaan dengan benzodiazepin parenteral (< 1–2 jam) karena risiko kolaps kardiorespirasi.',
  },
  // 18
  {
    topic: 'Antipsikotik Injeksi Kerja Panjang (Long-Acting Injectable / LAI) untuk Ketidakpatuhan',
    v: 'Seorang pasien skizofrenia muda sudah 4 kali dirawat inap berulang dalam 2 tahun terakhir selalu karena alasan yang sama: merasa sudah sembuh setelah keluar RS lalu berhenti minum tablet obatnya di rumah. Strategi farmakoterapi paling efektif untuk menjaga kontinuitas terapi dan mencegah kekambuhan rawat inap ulang adalah?',
    o: [
      'Ganti antipsikotik depot + psikoedukasi',
      'Mengganti seluruh antipsikotik dengan diazepam tablet',
      'Hentikan semua antipsikotik selamanya karena menolak',
      'Menyarankan minum 10 tablet sekaligus seminggu sekali',
      'Menghentikan medis dan memberi suplemen herbal saja',
    ],
    c: 0,
    e: 'Ketidakpatuhan minum obat merupakan penyebab utama relaps pada skizofrenia; sediaan depot injeksi kerja panjang (LAI) memastikan kadar terapeutik stabil selama beberapa minggu dan secara bermakna menurunkan angka relaps serta rehospitalisasi.',
  },
  // 19
  {
    topic: 'Gejala Positif vs Gejala Negatif Skizofrenia dan Jalur Dopamin Otak',
    v: 'Dalam neurobiologi skizofrenia, keempat jalur dopamin utama otak menjelaskan efek terapi maupun efek samping obat antipsikotik. Jalur dopamin yang hiperaktif sehingga memicu GEJALA POSITIF (waham/halusinasi) serta jalur yang mengalami blokade D2 berlebihan oleh haloperidol sehingga memicu HIPERPROLAKTINEMIA (galaktorea-amenorea) secara berturut-turut adalah?',
    o: [
      'Jalur nigrostriatal dan jalur mesokortikal',
      'Jalur kortikospinal dan traktus spinotalamikus',
      'Jalur MESOLIMBIK dan jalur TUBEROINFUNDIBULAR',
      'Jalur mesokortikal (EPS) dan jalur nigrostriatal',
      'Jalur tuberoinfundibular dan jalur mesolimbik (EPS)',
    ],
    c: 2,
    e: 'Empat jalur dopamin antipsikotik: (1) Mesolimbik (terlalu aktif → gejala positif), (2) Mesokortikal (hipoaktif → gejala negatif & kognitif), (3) Nigrostriatal (blokade → EPS), (4) Tuberoinfundibular (blokade → hiperprolaktinemia/galaktorea/amenorea).',
  },
  // 20
  {
    topic: 'Tilikan (Insight) Pasien Psikiatri — Penilaian Derajat 1 hingga 6',
    v: 'Saat wawancara psikiatri, seorang pasien skizofrenia berkata kepada dokter: "Saya sama sekali tidak sakit jiwa dok, saya dibawa ke sini karena ayah saya bersekongkol dengan tetangga ingin mencuri tanah saya. Saya tidak mau minum obat apapun!" Tingkat tilikan (insight) pasien tersebut adalah?',
    o: [
      'Tilikan derajat 6',
      'Tilikan derajat 5',
      'Tilikan derajat 1',
      'Tilikan derajat 4',
      'Tilikan derajat 3',
    ],
    c: 2,
    e: 'Skala tilikan psikiatri 1–6: 1 = penyangkalan total; 2 = sedikit sadar sakit namun sekaligus menyangkal; 3 = sadar sakit tetapi menyalahkan orang/faktor luar; 4 = sadar sakit berasal dari hal tak diketahui dalam diri; 5 = tilikan intelektual; 6 = tilikan emosional sejati yang mendorong perubahan perilaku.',
  },
  // 21
  {
    topic: 'Jenis-Jenis Halusinasi Khusus: Halusinasi Auditorik Komando & Thought Broadcasting',
    v: 'Laki-laki 25 tahun dengan gangguan psikotik menceritakan bahwa setiap hari ia mendengar suara menyuruhnya melompat dari lantai 3 gedung karena semua orang di kereta sudah bisa membaca isi pikirannya secara langsung seperti siaran radio ("semua orang dengar apa yang sedang saya pikirkan sekarang"). Dua fenomena psikopatologi khas tersebut adalah?',
    o: [
      'Halusinasi auditorik perintah & Thought Broadcasting',
      'Ilusi optik sesaat dan gejala flight of ideas',
      'Fenomena depersonalisasi dan pengalaman deja vu',
      'Pembicaraan sirkumstansialitas dan konfabulasi',
      'Pembicaraan tangensialitas dan obsesi murni',
    ],
    c: 0,
    e: 'Command hallucination (suara perintah bunuh diri/kekerasan) merupakan indikasi urgensi rawat inap psikiatri; Thought Broadcasting (keyakinan pikiran tersiar keluar dibaca orang lain), Thought Insertion, dan Thought Withdrawal termasuk gejala First-Rank Schneider pada skizofrenia.',
  },
  // 22
  {
    topic: 'Perbedaan Halusinasi vs Ilusi vs Waham (Delusi)',
    v: 'Seorang pasien demam tifoid di bangsal rawat inap malam hari melihat selang infus yang bergantung di tiang samping tempat tidurnya dan langsung berteriak ketakutan: "Awas, ada ular hijau merayap mau mematuk leher saya!" Apakah gangguan persepsi yang terjadi pada pasien tersebut karena ada stimulus nyata (selang infus) yang disalahtafsirkan?',
    o: [
      'Afek inapropriat',
      'Obsesi kontaminasi',
      'Halusinasi visual murni',
      'Ilusi visual',
      'Waham somatik',
    ],
    c: 3,
    e: 'Ilusi adalah persepsi yang salah terhadap stimulus eksternal nyata yang hadir (selang infus dipersepsikan sebagai ular — sering terjadi pada delirium), sedangkan halusinasi adalah persepsi sensorik nyata tanpa adanya stimulus eksternal apapun.',
  },
  // 23
  {
    topic: 'Psikosis Organik / Sekunder Akibat Kondisi Medis Umum (Singkirkan Dulu!)',
    v: 'Perempuan 58 tahun yang TIDAK PERNAH memiliki riwayat gangguan jiwa sebelumnya tiba-tiba dalam 1 minggu terakhir mengalami halusinasi visual melihat serangga kecil berwarna-warni, disorientasi waktu, mudah lupa, dan sakit kepala hebat berdenyut terutama pagi hari disertai muntah proyektil dan kelemahan sisi tubuh kiri. Pemeriksaan psikiatri/medis paling krusial yang harus segera dilakukan adalah?',
    o: [
      'Tetapkan diagnosis gangguan waham menetap kronis',
      'Lakukan terapi ECT pagi ini juga tanpa CT scan',
      'Cukup lakukan pemeriksaan psikologi tes Rorschach',
      'Evaluasi neurologis, CT/MRI & lab singkirkan GMO',
      'Langsung diagnosis skizofrenia dan beri risperidon',
    ],
    c: 3,
    e: 'Awitan psikosis usia lanjut (> 40–50 tahun), dominasi halusinasi visual/taktil (jarang pada psikosis primer murni), defisit neurologis fokal, nyeri kepala pagi hari, atau gangguan kesadaran/kognitif wajib dicurigai psikosis sekunder/organik sampai terbukti bukan.',
  },
  // 24
  {
    topic: 'Gangguan Psikotik Pascapersalinan (Postpartum Psychosis — Kegawatan Obstetri-Psikiatri)',
    v: 'Ibu berusia 26 tahun hari ke-6 pascamelahirkan anak pertama mendadak tidak bisa tidur selama 3 hari, berbicara kacau, merasa dirinya bukan ibu bayi tersebut atau yakin bayinya kerasukan setan dan harus "diselamatkan" dengan cara dihanyutkan, diselingi tangisan dan tawa mendadak serta kebingungan fluktuatif. Berbeda dengan baby blues atau depresi pascasalin biasa, tindakan paling darurat terhadap kondisi ini adalah?',
    o: [
      'Psikosis postpartum; rawat inap, pisahkan bayi & SGA',
      'Berikan antidepresan tunggal lalu pulangkan ke rumah',
      'Tetapkan diagnosis skizofrenia residual kronis',
      'Tenangkan ibu berdua dengan bayinya karena baby blues',
      'Hanya berikan teh kamomil dan suruh ibu tidur siang',
    ],
    c: 0,
    e: 'Psikosis pascapersalinan muncul mendadak dalam 2 minggu pertama pascasalin (terkait erat dengan gangguan spektrum bipolar) dengan waham/halusinasi terkait bayi yang membawa risiko tinggi bunuh diri dan menyakiti bayi; wajib rawat inap segera dan proteksi bayi.',
  },
  // 25
  {
    topic: 'Asosiasi Longgar vs Tangensial vs Sirkumstansial vs Inkoheren ("Word Salad")',
    v: 'Ketika dokter bertanya: "Bapak tadi pagi sarapan apa sebelum ke sini?", pasien menjawab bertele-tele sangat panjang: "Saya bangun jam lima melihat ayam tetangga berkokok lalu ingat rumah nenek saya berwarna biru muda tahun 1998 yang gentengnya bocor kena hujan angin..." dan TIDAK PERNAH kembali menjawab apa menu sarapannya sama sekali sampai pembicaraan selesai. Gangguan bentuk pikir ini disebut?',
    o: [
      'Sirkumstansialitas',
      'Blocking (pikiran tiba-tiba berhenti putus di tengah kalimat)',
      'Neologisme (menciptakan kata baru tak bermakna)',
      'Tangensialitas',
      'Ekolalia (mengulang kata-kata dokter)',
    ],
    c: 3,
    e: 'Perbedaan klasik gangguan arus pikir: Sirkumstansial = berputar-putar panjang tetapi akhirnya sampai ke jawaban; Tangensial = melenceng dan tidak pernah kembali ke jawaban tujuan; Asosiasi longgar = lompat antartopik tak berhubungan erat; Inkoherensi/word salad = susunan kata/tata bahasa hancur total tak bisa dipahami.',
  },
  // 26
  {
    topic: 'Kegunaan Antipsikotik Generasi Pertama (Tipikal) Potensi Rendah vs Potensi Tinggi',
    v: 'Pasangan karakteristik efek samping paling tepat antara antipsikotik tipikal potensi TINGGI (seperti Haloperidol, Flufenazin, Trifluoperazin) dibandingkan antipsikotik tipikal potensi RENDAH (seperti Klorpromazin / CPZ) adalah?',
    o: [
      'Klorpromazin hanya diindikasikan sebagai terapi depresi ringan saja',
      'Haloperidol tinggi sedasi/hipotensi & 0% EPS; Klorpromazin tinggi EPS',
      'Kedua jenis antipsikotik tipikal bebas efek samping sama sekali',
      'Haloperidol tinggi EPS/prolaktin; Klorpromazin tinggi sedasi/alfa-1',
      'Haloperidol menyebabkan agranulositosis fatal pada separuh pasien',
    ],
    c: 3,
    e: 'Antipsikotik potensi tinggi (Haloperidol) memiliki afinitas D2 sangat kuat (EPS & prolaktin tinggi) dengan blokade H1/alfa-1/M1 rendah; antipsikotik potensi rendah (Klorpromazin) memiliki blokade H1/alfa-1/M1 kuat (kantuk, hipotensi ortostatik, antikolinergik, serta risiko kuning kolestatik/fotosensitivitas).',
  },
  // 27
  {
    topic: 'Antipsikotik Khusus: Aripiprazol sebagai Agonis Parsial Dopamin D2',
    v: 'Seorang pasien perempuan muda 23 tahun dengan episode psikotik pertama mengeluh ASI keluar deras dan haid berhenti (amenorea-galaktorea, prolaktin 92 ng/mL) setelah 3 bulan meminum Risperidon 4 mg/hari, sementara gejala psikotiknya membaik baik. Antipsikotik atipikal pengganti yang bekerja sebagai agonis parsial reseptor D2 sehingga TIDAK menaikkan (bahkan sering MENURUNKAN) kadar prolaktin serta ramah berat badan adalah?',
    o: [
      'Haloperidol dekanoat',
      'Trifluoperazin',
      'Paliperidon (metabolit aktif risperidon, juga sangat menaikkan prolaktin)',
      'Sulpirid (juga terkenal memicu hiperprolaktinemia berat)',
      'Aripiprazol (agonis parsial D2 dan 5-HT1A, antagonis 5-HT2A)',
    ],
    c: 4,
    e: 'Risperidon, paliperidon, amisulprid, dan haloperidol paling sering memicu hiperprolaktinemia; Aripiprazol bersifat agonis parsial D2 di jalur tuberoinfundibular sehingga menjadi pilihan favorit mengganti atau menormalisasi prolaktin.',
  },
  // 28
  {
    topic: 'Pemanjangan Interval QTc dan Risiko Torsades de Pointes pada Antipsikotik',
    v: 'Seorang pasien skizofrenia dengan riwayat aritmia jantung atau sedang mendapat obat pemanjang interval QT dirawat inap. Antipsikotik manakah yang terkenal memiliki risiko PALING TINGGI memperpanjang interval QTc pada EKG (terutama bila diberikan intravena dosis tinggi atau pada jenis tertentu seperti Tioridazin/Ziprasidon/Haloperidol IV) sehingga mewajibkan pemeriksaan EKG pra-terapi?',
    o: [
      'Suplemen asam folat 400 mcg',
      'Triheksifenidil oral tunggal',
      'Tioridazin & Haloperidol IV',
      'Metformin tablet 500 mg oral',
      'Lorazepam tablet oral 1 mg',
    ],
    c: 2,
    e: 'Pemanjangan QTc > 500 ms meningkatkan risiko aritmia ventrikel fatal Torsades de Pointes; pantau EKG serta koreksi hipokalemia/hipomagnesemia terutama sebelum menggunakan tioridazin, ziprasidon, sertindol, atau haloperidol IV.',
  },
  // 29
  {
    topic: 'Depresi Pasca-Skizofrenia (Post-Schizophrenic Depression)',
    v: 'Laki-laki 30 tahun didiagnosis skizofrenia paranoid 1 tahun lalu. Setelah rutin minum antipsikotik, waham kejar dan halusinasinya hampir seluruhnya mereda (hanya tersisa gejala ringan tidak menonjol), tetapi selama 1 bulan terakhir pasien justru tampak sangat murung, menangis menyalahkan dirinya karena merasa membebani orang tua, insomnia dini hari, anhedonia berat, dan sempat menulis surat ingin mati. Menurut PPDGJ-III, diagnosis paling tepat dan penanganannya adalah?',
    o: [
      'Depresi pasca-skizofrenia; lanjut SGA + antidepresan',
      'Gangguan kepribadian antisosial awitan dewasa',
      'Skizofrenia simpleks tanpa risiko bunuh diri bermakna',
      'Gangguan psikotik polimorfik akut dan sementara',
      'Hentikan seluruh antipsikotik segera karena sudah sembuh',
    ],
    c: 0,
    e: 'Depresi pasca-skizofrenia (F20.4) muncul setelah episode skizofrenia akut mereda dalam 12 bulan terakhir (gejala skizofrenia masih ada ringan tidak dominan, disertai episode depresi >= 2 minggu); kondisi ini membawa risiko bunuh diri sangat tinggi dan berespons baik dengan penambahan SSRI.',
  },
  // 30
  {
    topic: 'Psikotik Lir-Skizofrenia Akut (Acute Schizophrenia-Like Psychotic Disorder) vs Skizofreniform',
    v: 'Laki-laki 23 tahun dibawa karena selama tepat 18 hari terakhir mendengar suara menyuruhnya bersembunyi di kolong jembatan dan meyakini dirinya diincar agen rahasia, bicara kacau, dan tidak mau kerja. Sebelum 18 hari yang lalu ia benar-benar normal tanpa gejala prodromal maupun riwayat sakit jiwa sebelumnya. Menurut PPDGJ-III (gejala skizofrenik jelas, namun durasi < 1 bulan dan stabil tidak berubah-ubah cepat), diagnosis kerja saat ini adalah?',
    o: [
      'Skizofrenia paranoid',
      'Skizofrenia residual',
      'Gangguan waham menetap',
      'Gangguan psikotik lir-skizofrenia akut',
      'Gangguan cemas menyeluruh',
    ],
    c: 3,
    e: 'Dalam PPDGJ-III batas waktu Skizofrenia adalah gejala khas >= 1 bulan; apabila gejala khas mirip skizofrenia muncul akut dengan durasi < 1 bulan digunakan diagnosis Gangguan Psikotik Lir-Skizofrenia Akut (F23.2).',
  },
  // 31
  {
    topic: 'Waham Bizarre vs Waham Non-Bizarre',
    v: 'Seorang pasien berkata dengan sangat yakin dan serius: "Dok, kemarin malam kepala saya sudah dibuka diam-diam oleh alien dari Mars untuk mengganti otak saya dengan chip pengontrol cuaca tanpa meninggalkan bekas luka sama sekali!" Waham jenis ini tergolong sebagai?',
    o: [
      'Konfabulasi',
      'Waham non-bizarre',
      'Waham bizarre',
      'Ide rujukan ringan yang wajar',
      'Fobia spesifik terhadap dokter',
    ],
    c: 2,
    e: 'Waham bizarre adalah keyakinan palsu yang tetap dipertahankan kuat meski secara fisik mustahil (mis. organ diganti tanpa luka oleh alien, pikiran disedot keluar oleh satelit), berbeda dari waham non-bizarre (mis. pasangan selingkuh, diracuni rekan kerja) pada gangguan waham menetap.',
  },
  // 32
  {
    topic: 'Waham Kebesaran vs Waham Kejar vs Waham Referensi vs Waham Somatik',
    v: 'Perempuan 35 tahun datang dengan keluhan meyakini bahwa setiap kali penyiar berita malam mengedipkan mata atau mengenakan dasi merah di televisi, itu adalah kode rahasia pribadi yang ditujukan khusus untuk memberi petunjuk rahasia kepadanya. Jenis waham tersebut secara psikopatologi disebut?',
    o: [
      'Waham nihilistik kehancuran',
      'Waham rujukan / referensi',
      'Waham erotomania percintaan',
      'Waham kemiskinan finansial',
      'Waham somatik tentang organ',
    ],
    c: 1,
    e: 'Waham rujukan (delusion of reference) adalah keyakinan keliru bahwa peristiwa netral, siaran TV, lagu, atau gerak-gerik orang asing di lingkungan memiliki makna khusus yang ditujukan langsung kepada diri pasien.',
  },
  // 33
  {
    topic: 'Sindrom Cotard (Waham Nihilistik) dan Sindrom Capgras (Misidentifikasi)',
    v: 'Seorang laki-laki 48 tahun dengan gangguan psikotik berat meyakini secara mutlak bahwa istrinya yang asli telah diculik dan digantikan oleh seorang penipu/kloning asing yang wajah, suara, dan pakaiannya 100% mirip persis dengan istrinya sehingga ia menolak tinggal serumah dengannya. Sindrom waham misidentifikasi klasik ini disebut?',
    o: [
      'Sindrom Cotard',
      'Sindrom Charles Bonnet',
      'Sindrom Fregoli',
      'Sindrom Korsakoff',
      'Sindrom Capgras',
    ],
    c: 4,
    e: 'Sindrom Capgras adalah keyakinan waham bahwa orang terdekat telah digantikan oleh penipu identik (terjadi pada skizofrenia atau demensia/lesi lobus frontal-temporal); bedakan dengan Sindrom Cotard (merasa diri/tubuh mati/lenyap) dan Fregoli (orang berbeda dikira satu orang menyamar).',
  },
  // 34
  {
    topic: 'Prognosis Baik vs Buruk pada Skizofrenia',
    v: 'Dari berbagai faktor klinis di bawah ini, manakah gambaran pasien psikosis pertama kali yang memiliki PROGNOSIS PALING BAIK dalam perjalanan jangka panjangnya?',
    o: [
      'Onset akut dengan stresor, fungsi pramorbid baik & afek kuat',
      'Banyak tanda neurologis lunak dan pelebaran ventrikel otak sejak awal',
      'Laki-laki onset perlahan usia 15 thn dengan gejala negatif berat',
      'Belum menikah, terisolasi sejak kecil, tanpa gejala afektif sama sekali',
      'Menolak pengobatan dan menggunakan amfetamin/ganja secara rutin',
    ],
    c: 0,
    e: 'Faktor prognosis baik skizofrenia: onset akut cepat, ada stresor pencetus, fungsi sosial-pekerjaan sebelum sakit baik, ada gejala mood, menikah, dominasi gejala positif (vs negatif), dan tidak ada riwayat genetik skizofrenia kuat.',
  },
  // 35
  {
    topic: 'Psikosis Akibat Penyalahgunaan Ganja / Amfetamin (Substance-Induced Psychotic Disorder)',
    v: 'Mahasiswa 21 tahun dibawa karena 3 hari ini merasa dikejar mata-mata, melihat kilatan bayangan, dan sangat curiga gelisah tepat setelah pesta mengonsumsi sabu-sabu (metamfetamin) dosis besar berturut-turut tanpa tidur 3 malam. Sebelum memakai sabu-sabu tidak ada riwayat sakit jiwa, dan setelah detoksifikasi + antipsikotik jangka pendek selama 1 minggu gejala psikotik menghilang bersih sempurna. Diagnosis paling tepat adalah?',
    o: [
      'Skizofrenia residual permanen',
      'Gangguan psikotik akibat zat stimulan',
      'Sindrom Cotard',
      'Gangguan waham menetap',
      'Gangguan kepribadian paranoid',
    ],
    c: 1,
    e: 'Intoksikasi atau putus zat tertentu (metamfetamin, kokain, kanabis potensi tinggi, halusinogen, alkohol) dapat memicu sindrom psikotik akut sementara yang sembuh setelah eliminasi zat (apabila gejala psikotik bertahan > 1 bulan pasca-abstinensia barulah dicurigai memicu skizofrenia primer).',
  },
  // 36
  {
    topic: 'Pemilihan Antipsikotik pada Ibu Hamil & Menyusui dengan Skizofrenia',
    v: 'Perempuan 28 tahun penyandang skizofrenia paranoid yang selama ini stabil terkontrol dengan antipsikotik kini dinyatakan hamil 8 minggu. Penghentian obat secara mendadak sangat berisiko memicu relaps psikosis berat yang membahayakan kehamilan dan janin. Prinsip penatalaksanaan psikiatri perinatal paling tepat adalah?',
    o: [
      'Lakukan terminasi kehamilan wajib pada semua kasus skizofrenia',
      'Ganti seluruh obat dengan asam valproat dosis tinggi segera',
      'Berikan klozapin dosis maksimal sebagai lini pertama tanpa lab',
      'Hentikan langsung semua obat psikiatri secara mendadak',
      'Lanjutkan antipsikotik efektif + pantau metabolik & bayi',
    ],
    c: 4,
    e: 'Relaps psikosis selama kehamilan membawa risiko tinggi perawatan diri buruk, malnutrisi, dan cedera ibu-janin sehingga antipsikotik umumnya tetap dipertahankan pada dosis efektif terendah (sering dipilih haloperidol, olanzapin, atau quetiapin dengan skrining DM gestasional; hindari valproat!).',
  },
  // 37
  {
    topic: 'Alogia, Avolition, Anhedonia, Asosialitas, dan Afek Tumpul (5 A Gejala Negatif)',
    v: 'Seorang pasien skizofrenia datang kontrol diantar adiknya. Sepanjang sesi konsultasi 20 menit, ekspresi wajahnya tidak berubah sama sekali bahkan ketika menceritakan kematian ibunya maupun lelucon lucu, ia menjawab pertanyaan hanya dengan satu-dua kata singkat saja tanpa elaborasi, dan sepanjang hari hanya berbaring di tempat tidur tidak melakukan aktivitas apapun termasuk hobi yang dulu disukainya. Dua gejala negatif yang tampak jelas dalam vignet di atas meliputi?',
    o: [
      'Akatisia dan distonia',
      'Ekolalia dan fleksibilitas serea',
      'Afek datar/tumpul, Alogia, dan Avolition',
      'Halusinasi olfaktorik dan ekopraksia',
      'Flight of ideas dan waham kebesaran',
    ],
    c: 2,
    e: 'Lima domain gejala negatif (5 A): Affective flattening (afek datar/tumpul), Alogia (kemiskinan bicara), Avolition (apatis/hilang inisiatif tujuan), Anhedonia (hilang kemampuan merasakan senang), dan Asociality (penarikan diri sosial).',
  },
  // 38
  {
    topic: 'Psikosis Sekunder Akibat Kortikosteroid Sistemik ("Steroid-Induced Psychosis")',
    v: 'Perempuan 34 tahun penderita Lupus Eritematosus Sistemik (SLE) berat yang baru 5 hari mendapat terapi Metilprednisolon IV dosis tinggi (1.000 mg/hari pulse dose) mendadak menjadi sangat gelisah, mengalami insomnia total, waham kebesaran merasa kebal peluru, dan bicara melantur berubah-ubah. Selain menyingkirkan Lupus SSP/neuropsikiatri SLE dan infeksi otak, manajemen utama psikosis imbas steroid adalah?',
    o: [
      'Tapering kortikosteroid jika bisa + antipsikotik singkat',
      'Hanya berikan suplementasi vitamin C dosis tinggi',
      'Berikan antidepresan trisiklik dosis maksimal harian',
      'Naikkan dosis metilprednisolon menjadi tiga kali lipat',
      'Diagnosis skizofrenia hebefrenik permanen seumur hidup',
    ],
    c: 0,
    e: 'Kortikosteroid sistemik dosis tinggi (> 40 mg prednison/hari) sering memicu mania, depresi, atau psikosis akut dalam 1–2 minggu pertama; gejala umumnya cepat pulih setelah tapering steroid dan terapi antipsikotik jangka pendek.',
  },
  // 39
  {
    topic: 'Gangguan Skizotipal vs Skizofrenia',
    v: 'Laki-laki 27 tahun datang karena sulit berteman sejak remaja. Ia berpakaian nyentrik aneh, sangat percaya takhayul serta meyakini memiliki indra keenam membaca aura warna orang (pikiran magis/magical thinking), pembicaraannya agak samar-samar puitis berputar-putar, dan selalu cemas paranoid saat berada di keramaian — namun ia TIDAK PERNAH mengalami waham tetap sejati maupun halusinasi yang nyata dalam hidupnya. Menurut PPDGJ-III (kelompok F21), diagnosis paling tepat adalah?',
    o: [
      'Gangguan waham menetap',
      'Gangguan skizotipal',
      'Skizofrenia katatonik',
      'Gangguan somatisasi',
      'Gangguan bipolar episode manik',
    ],
    c: 1,
    e: 'Gangguan skizotipal berada pada spektrum skizofrenia (di PPDGJ-III F21 dalam blok F20–F29, sedangkan di DSM-5 masuk klaster A kepribadian) dengan perilaku eksentrik, keyakinan magis/telepati, dan distorsi kognitif tanpa episode psikotik nyata yang persisten.',
  },
  // 40
  {
    topic: 'Etiologi Organik yang Menyerupai Skizofrenia: Ensefalitis Autoimun Anti-NMDA',
    v: 'Perempuan muda 22 tahun sebelumnya sehat dan mahasiswa berprestasi, dalam 2 minggu mendadak mengalami perubahan perilaku aneh, psikosis paranoia berat, diikuti kejang berulang, gerakan lidah/mulut mengecap aneh orofasial diskinesia, dan ketidakstabilan otonom (demam, takikardia, tekanan darah fluktuatif, hipoventilasi) yang memburuk saat diberi antipsikotik. Pada USG abdomen ditemukan teratoma ovarium (kista dermoid)! Diagnosis neurologi-psikiatri penting yang wajib dicurigai adalah?',
    o: [
      'Gangguan panik',
      'Skizofrenia paranoid murni biasa',
      'Distonia ringan biasa',
      'Fobia spesifik',
      'Ensefalitis Anti-NMDA',
    ],
    c: 4,
    e: 'Ensefalitis reseptor anti-NMDA pada wanita muda klasik diawali gejala psikiatrik akut/psikosis-katatonia yang cepat disusul kejang, diskinesia orofasial, dan disfungsi otonom berat serta berkaitan erat dengan teratoma ovarium.',
  },
  // 41
  {
    topic: 'Efek Antikolinergik & Retensi Urin / Ileus akibat Antipsikotik + Triheksifenidil',
    v: 'Laki-laki 60 tahun dengan skizofrenia yang mendapat terapi Klorpromazin 2×100 mg ditambah Triheksifenidil 3×2 mg datang ke IGD karena 24 jam tidak bisa buang air kecil, perut bawah tegang, mulut sangat kering, dan konstipasi 5 hari. Penyebab farmakologis tersering kondisi ini adalah?',
    o: [
      'Alergi laktosa tablet',
      'Efek diuretik haloperidol',
      'Efek antikolinergik aditif kedua obat',
      'Efek blokade dopamin terlalu rendah',
      'Efek agonis serotonin berat',
    ],
    c: 2,
    e: 'Triheksifenidil dan antipsikotik potensi rendah (klorpromazin, klozapin) memiliki aktivitas antimuskarinik kuat sehingga jangan diberikan rutin berlebih terutama pada pasien lanjut usia atau penderita BPH/glaukoma sudut tertutup.',
  },
  // 42
  {
    topic: 'Intervensi Psikososial Esensial pada Skizofrenia (Expressed Emotion Tinggi)',
    v: 'Seorang pasien skizofrenia yang sudah patuh minum obat Risperidon 4 mg/hari tetap sering kambuh dan mudah tegang setiap kali pulang ke rumah karena ibunya selalu mengkritik keras, memarahi kemalasannya, dan bersikap terlalu protektif secara emosional ("High Expressed Emotion"). Intervensi non-farmakologis berbasis bukti paling penting untuk keluarga ini adalah?',
    o: [
      'Menghentikan seluruh obat antipsikotik saat di rumah',
      'Psikoedukasi keluarga turunkan ekspresi emosi & rehabilitasi',
      'Mengusir pasien dari rumah karena dianggap membahayakan',
      'Menyalahkan pasien karena dinilai kurang beribadah saja',
      'Mengunci pasien di gudang tertutup agar tidak gelisah',
    ],
    c: 1,
    e: 'Lingkungan keluarga dengan Expressed Emotion tinggi (kritik tajam, permusuhan, over-involvement emosional) terbukti sebagai prediktor kuat kekambuhan skizofrenia; terapi keluarga dan psikoedukasi secara signifikan menurunkan angka relaps.',
  },
  // 43
  {
    topic: 'Perbedaan Ekolalia vs Ekopraksia vs Neologisme vs Verbigarasi',
    v: 'Selama wawancara klinis, setiap kali dokter bertanya "Siapa nama Anda hari ini?", pasien skizofrenia katatonik hanya menjawab mengulang tepat kalimat dokter "Siapa nama Anda hari ini?", dan ketika dokter menggaruk kepala pasien langsung ikut menggaruk kepala persis seperti cermin. Kedua fenomena motorik-verbal ini berturut-turut disebut?',
    o: [
      'Flight of ideas dan clang association',
      'Neologisme dan mutisme',
      'Sirkumstansial dan konfabulasi',
      'Ekolalia dan Ekopraksia',
      'Waxy flexibility dan negativisme',
    ],
    c: 3,
    e: 'Ekolalia = meniru otomatis perkataan pemeriksa; Ekopraksia = meniru otomatis gerakan fisik pemeriksa (keduanya ciri khas katatonia); Neologisme = membuat kata baru tak dikenal; Verbigerasi = mengulang-ulang kata/frasa tanpa arti.',
  },
  // 44
  {
    topic: 'Clang Association (Asosiasi Bunyi) & Flight of Ideas',
    v: 'Seorang pasien berbicara sangat cepat tak terbendung sambil melompat-lompat antar ide berdasarkan kemiripan rima suara kata: "Saya makan ketan, lalu melihat setan, lari ke jembatan, bertemu mantan, langsung masuk hutan!" Asosiasi pikiran berdasarkan rima bunyi akhir kata tanpa hubungan makna logis disebut?',
    o: [
      'Konfabulasi',
      'Clang association',
      'Blocking',
      'Mutisme selektif',
      'Tangensialitas',
    ],
    c: 1,
    e: 'Clang association terjadi ketika pemilihan kata dipandu oleh bunyi atau rima kata daripada makna logisnya (sering menyertai flight of ideas pada mania atau disorganisasi skizofrenia).',
  },
  // 45
  {
    topic: 'Gangguan Psikotik Akibat Penyakit Tiroid (Miksedema Madness / Tirotoksikosis)',
    v: 'Perempuan 46 tahun pascaoperasi tiroidektomi total 1 tahun lalu yang berhenti minum obat pengganti hormon tiroidnya sejak 4 bulan lalu datang dengan gejala paranoid berat, mendengar suara bisikan, tampak sangat lambat, kulit kasar dingin, rambut rontok, wajah sembab, dan bradikardia 48 kali/menit. Kadar TSH 95 mIU/L dan fT4 sangat rendah. Tata laksana definitif penyebab utama psikosis ini adalah?',
    o: [
      'ECT segera tanpa koreksi hormon',
      'Haloperidol 20 mg/hari tanpa memeriksa hormon tiroid',
      'Operasi lobektomi otak',
      'Propiltiourasil (PTU) dosis tinggi',
      'Penggantian hormon tiroid Levotiroksin',
    ],
    c: 4,
    e: 'Hipotiroidisme berat ("myxedema madness") adalah penyebab organik klasik psikosis/depresi reversibel; pemulihan status eutiroid dengan levotiroksin merupakan terapi kuratif fundamental.',
  },
  // 46
  {
    topic: 'Indikasi Utama Terapi Kejang Listrik (ECT) pada Gangguan Psikiatri Berat',
    v: 'Dari situasi klinis psikiatri berat berikut, manakah yang merupakan indikasi PALING TEPAT dan mendesak untuk pemberian Electroconvulsive Therapy (ECT)?',
    o: [
      'Skizofrenia residual stabil tanpa gejala depresi atau katatonia',
      'Gangguan kepribadian obsesif-kompulsif derajat ringan',
      'Katatonia mengancam jiwa, bunuh diri iminen & psikosis hamil berat',
      'Fobia spesifik ringan terhadap jarum suntik di poliklinik',
      'Insomnia situasional ringan selama 2 hari menjelang ujian',
    ],
    c: 2,
    e: 'ECT adalah modalitas paling cepat dan efektif untuk katatonia refrakter, depresi mayor berat dengan risiko bunuh diri tinggi/psikotik/penolakan makan, serta kegawatan mood/psikosis saat kehamilan di mana psikofarmaka berisiko.',
  },
  // 47
  {
    topic: 'Kegawatan Hiperprolaktinemia Jangka Panjang pada Antipsikotik',
    v: 'Seorang perempuan 27 tahun dengan skizofrenia tetap stabil tanpa halusinasi selama 3 tahun memakai Risperidon 6 mg/hari, tetapi ia mengeluh tidak mendapat haid sama sekali selama 2 tahun terakhir dan keluar susu dari payudara. Mengapa dokter tidak boleh mengabaikan amenorea akibat hiperprolaktinemia menahun tersebut?',
    o: [
      'Karena berubah menjadi penyakit Addison dalam 1 minggu',
      'Tidak ada konsekuensi medis apapun selain pegal ringan',
      'Karena bisa menyebabkan kehamilan kembar empat spontan',
      'Karena menyebabkan hipertensi pulmonal akut yang fatal',
      'Hiperprolaktinemia picu hipogonadisme & osteoporosis dini',
    ],
    c: 4,
    e: 'Amenorea sekunder akibat hiperprolaktinemia persisten menyebabkan defisiensi estrogen kronis yang secara bermakna menurunkan densitas mineral tulang (osteoporosis dini); evaluasi kadar prolaktin dan modifikasi antipsikotik ke agen hemat-prolaktin sangat dianjurkan.',
  },
  // 48
  {
    topic: 'Halusinasi Olfaktorik dan Gustatorik: Wajib Curiga Epilepsi Lobus Temporal!',
    v: 'Seorang pasien datang ke poli mengeluh sejak 3 bulan terakhir setiap beberapa hari sekali mendadak mencium bau karet terbakar atau bau busuk menyengat selama 30–60 detik disertai rasa mual mengambang di ulu hati ("epigastric rising sensation") dan bengong menatap kosong mengecap bibir tanpa menjawab saat dipanggil. Selain evaluasi psikiatri, gangguan kejang fokal yang sangat khas menimbulkan "halusinasi olfaktorik" singkat berulang ini adalah?',
    o: [
      'Gangguan waham menetap',
      'Akatisia akibat haloperidol',
      'Epilepsi lobus temporalis',
      'Rinitis alergi musiman',
      'Skizofrenia hebefrenik',
    ],
    c: 2,
    e: 'Halusinasi olfaktorik paroksismal singkat (sering berbau tidak enak/karet terbakar) disertai sensasi epigastrik naik, deja vu, atau bengong dengan otomatisme merupakan ciri khas kejang fokal lobus temporal (medial temporal / uncus) yang butuh EEG dan MRI otak.',
  },
  // 49
  {
    topic: 'Efek Samping Khusus Klozapin: Hipersalivasi, Miokarditis & Penghentian Mendadak',
    v: 'Laki-laki 30 tahun baru 2 minggu memulai pengobatan Klozapin untuk skizofrenia resisten terapi. Selain memantau hitung neutrofil (ANC) tiap minggu, tiga efek samping khas Klozapin yang harus dikenali dokter agar pasien tidak panik atau celaka meliputi?',
    o: [
      'Pembentukan katarak bilateral dalam waktu 3 hari',
      'Ketulian sensorineural bilateral yang terjadi mendadak',
      'Hipertensi maligna dan penurunan berat badan drastis',
      'Sialorea, miokarditis dini & penurunan ambang kejang',
      'Gejala EPS distonia berat pada 90% pasien pengguna',
    ],
    c: 3,
    e: 'Klozapin nyaris bebas EPS, tetapi khas memicu sialorea nokturnal, sedasi, hipotensi ortostatik (sehingga wajib titrasi lambat!), sindrom metabolik berat, risiko kejang pada dosis tinggi (> 600 mg/hr), agranulositosis, dan miokarditis pada 4–8 minggu pertama.',
  },
  // 50
  {
    topic: 'Pencegahan Kekambuhan & Prinsip Durasi Terapi Pemeliharaan Episode Pertama Skizofrenia',
    v: 'Laki-laki 24 tahun baru saja mengalami episode pertama skizofrenia yang saat ini sudah pulih sempurna tanpa halusinasi maupun waham setelah dirawat dan rutin minum Risperidon 4 mg/hari selama 2 bulan terakhir. Pasien bertanya kapan boleh menghentikan obatnya. Rekomendasi durasi terapi antipsikotik pemeliharaan untuk episode psikotik pertama skizofrenia setelah remisi agar risiko relaps tidak melonjak adalah?',
    o: [
      'Hentikan di bulan ke-3 lalu ganti kopi hitam setiap pagi',
      'Cukup diminum seperlunya saat pasien sedang mendengar suara',
      'Lanjutkan antipsikotik rumatan min 1–2 tahun usai remisi',
      'Semua pasien episode pertama wajib stop obat setelah 30 hari',
      'Segera hentikan besok pagi begitu halusinasi hilang 1 minggu',
    ],
    c: 2,
    e: 'Penghentian dini antipsikotik pada tahun pertama pasca-episode pertama menyebabkan > 60–70% pasien relaps dalam 1 tahun; konsensus psikiatri merekomendasikan pemeliharaan teratur minimal 1–2 tahun pasca-remisi episode pertama (dan lebih lama/seumur hidup bila relaps berulang).',
  },
];

export const PSIKIATRI_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `psikiatri-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Psikiatri (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
