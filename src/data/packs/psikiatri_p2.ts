import { Question } from '../../types';

interface CompactCase {
  topic: string;
  v: string;
  o: [string, string, string, string, string];
  c: 0 | 1 | 2 | 3 | 4;
  e: string;
}

const CASES: CompactCase[] = [
  // 01
  {
    topic: 'Skizofrenia Paranoid — Gejala Positif Dominan & Durasi PPDGJ-III/DSM-5',
    v: 'Laki-laki 26 tahun dibawa keluarganya karena sejak 4 bulan terakhir sering mengunci diri di kamar, merasa yakin sekali bahwa tetangganya memasang kamera pengintai di televisi untuk meracuni makanannya (waham kejar/dikendalikan), dan terus-menerus mendengar suara dua orang laki-laki asing yang berdiskusi mengomentari setiap gerak-geriknya padahal tidak ada siapa-siapa. Tidak ada riwayat gangguan mood berat atau pemakaian zat. Diagnosis paling tepat adalah?',
    o: [
      'Gangguan psikotik akut',
      'Skizofrenia paranoid',
      'Gangguan waham menetap',
      'Gangguan skizotipal',
      'Delirium akut',
    ],
    c: 1,
    e: 'Skizofrenia menurut PPDGJ-III berlangsung minimal 1 bulan (DSM-5 >= 6 bulan termasuk prodromal/residual, dengan gejala aktif >= 1 bulan) dengan dominasi waham kejar/pengaruh dan halusinasi auditorik komentar/berdialog pada subtipe paranoid.',
  },
  // 02
  {
    topic: 'Skizofrenia Hebefrenik (Disorganized Schizophrenia)',
    v: 'Laki-laki 19 tahun sejak 6 bulan terakhir putus kuliah, sering tertawa cekikikan sendiri tanpa sebab jelas (afek tidak serasi/inappropriate affect), berbicara melantur kacau ("word salad"), menyeringai aneh, bertingkah kekanak-kanakan, tidak mau mandi, dan terkadang mengumpulkan sampah ke kamar tanpa adanya waham sistematis yang menonjol. Subtipe skizofrenia yang paling sesuai adalah?',
    o: [
      'Skizofrenia paranoid',
      'Skizofrenia hebefrenik',
      'Skizofrenia katatonik',
      'Skizofrenia residual',
      'Depresi pasca-skizofrenia',
    ],
    c: 1,
    e: 'Skizofrenia hebefrenik (onset khas usia muda 15–25 tahun) ditandai perilaku disorganisasi mencolok, pembicaraan inkoheren, afek dangkal/tidak wajar (cekikikan/mannerisme), dan kemunduran fungsi perawatan diri, dengan prognosis relatif lebih buruk dibanding tipe paranoid.',
  },
  // 03
  {
    topic: 'Skizofrenia Katatonik (Stupor Katatonik, Waxy Flexibility & Terapi Awal)',
    v: 'Perempuan 24 tahun dibawa ke IGD karena sejak 3 hari lalu hanya diam mematung menatap kosong, tidak mau berbicara sama sekali (mutisme), menolak makan dan minum, serta ketika dokter mengangkat lengannya ke atas, lengan tersebut bertahan cukup lama di posisi menggantung tersebut seperti lilin yang ditekuk ("waxy flexibility / fleksibilitas serea"). Tidak ada demam tinggi ataupun kaku otot pipa timah. Diagnosis dan terapi farmakologis lini pertama untuk meredakan sindrom katatonik akut sebelum antipsikotik penuh adalah?',
    o: [
      'Sindrom neuroleptik maligna; dantrolen langsung',
      'Skizofrenia katatonik; Benzodiazepin (Lorazepam/Diazepam IV atau IM dosis uji — sering menghasilkan perbaikan dramatis cepat!) dan bila refrakter atau mengancam jiwa (malnutrisi/dehidrasi berat) pertimbangkan ECT',
      'Gangguan konversi ringan; pulangkan tanpa terapi',
      'Skizofrenia simpleks; fluoksetin saja',
      'Demensia vaskular; donepezil',
    ],
    c: 1,
    e: 'Katatonia (stupor, mutisme, negativisme, posturing, waxy flexibility, ekolalia/ekopraksia) paling responsif terhadap benzodiazepin dosis tinggi (Lorazepam) dan Terapi Kejang Listrik (ECT); jangan langsung memberi haloperidol potensi tinggi tunggal saat katatonia berat karena bisa memicu sindrom neuroleptik maligna.',
  },
  // 04
  {
    topic: 'Skizofrenia Residual vs Depresi Pasca-Skizofrenia',
    v: 'Laki-laki 36 tahun yang didiagnosis skizofrenia sejak 8 tahun lalu dan rutin meminum obat antipsikotik kini sudah tidak lagi mengalami halusinasi suara maupun waham yang mencolok selama lebih dari 1 tahun terakhir. Namun keluarganya mengeluhkan ia tampak datar emosinya (afek tumpul), jarang berbicara (alogia), tidak memiliki minat atau dorongan beraktivitas sepanjang hari (avolition), dan menarik diri dari pergaulan sosial (gejala negatif menonjol) tanpa memenuhi kriteria episode depresi berat. Kondisi ini sesuai dengan?',
    o: [
      'Skizofrenia katatonik akut',
      'Skizofrenia residual',
      'Gangguan psikotik lir-skizofrenia akut',
      'Gangguan panik',
      'Gangguan bipolar tipe I',
    ],
    c: 1,
    e: 'Skizofrenia residual adalah stadium kronis di mana gejala positif psikotik sudah sangat berkurang atau menghilang minimal 1 tahun, menyisakan dominasi gejala negatif (afek tumpul, apatis, kemiskinan bicara, penarikan sosial).',
  },
  // 05
  {
    topic: 'Skizofrenia Simpleks (Simpel)',
    v: 'Seorang laki-laki 22 tahun perlahan-lahan selama lebih dari 1,5 tahun mengalami kemunduran prestasi kerja, kehilangan minat, menyendiri, menjadi apatis dan perawatan dirinya memburuk drastis. Namun sepanjang perjalanan penyakitnya, ia TIDAK PERNAH menunjukkan gejala halusinasi maupun waham secara jelas sama sekali. Menurut PPDGJ-III, diagnosis kondisi ini adalah?',
    o: [
      'Skizofrenia paranoid',
      'Skizofrenia simpleks',
      'Gangguan skizoafektif',
      'Gangguan psikotik akut',
      'Gangguan somatisasi',
    ],
    c: 1,
    e: 'Skizofrenia simpleks ditandai perkembangan progresif perilaku aneh, ketidakmampuan memenuhi tuntutan masyarakat, dan gejala negatif khas skizofrenia selama >= 1 tahun TANPA pernah didahului riwayat halusinasi atau waham.',
  },
  // 06
  {
    topic: 'Gangguan Psikotik Akut dan Sementara (PPDGJ-III < 1 Bulan)',
    v: 'Perempuan 25 tahun dibawa keluarganya ke IGD setelah mendadak 5 hari terakhir berteriak-teriak ketakutan merasa dikejar roh jahat, melihat bayangan hitam, berbicara kacau berubah-ubah dengan cepat, dan tidak tidur sama sekali sejak ayah kandungnya meninggal mendadak akibat kecelakaan 1 minggu lalu. Sebelumnya pasien sehat normal sepenuhnya dan tidak memakai narkoba. Menurut PPDGJ-III (onset akut <= 2 minggu, gejala < 1 bulan, ada stresor akut), diagnosisnya adalah?',
    o: [
      'Skizofrenia paranoid (butuh gejala aktif >= 1 bulan PPDGJ-III)',
      'Gangguan psikotik akut dan sementara (atau Brief Psychotic Disorder dalam DSM-5 jika < 1 bulan)',
      'Gangguan waham menetap (butuh >= 3 bulan PPDGJ-III)',
      'Skizofrenia residual',
      'Gangguan kepribadian skizoid',
    ],
    c: 1,
    e: 'Gangguan psikotik akut dan sementara (F23) memiliki onset mendadak (< 2 minggu), sering dipicu stresor akut berat, gejala psikotik polimorfik cepat berubah, dan berlangsung singkat (< 1 bulan) sebelum pulih sempurna ke fungsi pramorbid.',
  },
  // 07
  {
    topic: 'Gangguan Waham Menetap (Delusional Disorder)',
    v: 'Laki-laki 44 tahun seorang akuntan masih bekerja rapi setiap hari dan penampilannya wajar terawat, tetapi sejak 10 bulan terakhir ia sangat yakin istrinya berselingkuh dengan atasannya (waham cemburu yang tersistematis dan non-bizarre), terus mengumpulkan struk belanja serta memeriksa ponsel istrinya secara obsesif. Tidak pernah ada halusinasi auditorik menonjol, perilaku tidak kacau di luar tema kecemburuannya, dan afek tidak tumpul. Diagnosisnya adalah?',
    o: [
      'Skizofrenia hebefrenik',
      'Gangguan waham menetap (Delusional Disorder)',
      'Gangguan psikotik akut',
      'Gangguan obsesif-kompulsif (pada OCD pasien masih menyadari pikirannya irasional/tilikan baik, tidak diyakini mutlak seperti waham!)',
      'Delirium',
    ],
    c: 1,
    e: 'Gangguan waham menetap ditandai waham tunggal/terkait yang bertahan >= 3 bulan (PPDGJ-III) atau >= 1 bulan (DSM-5) tanpa halusinasi skizofrenik menonjol dan fungsi psikososial/kepribadian di luar lingkup waham tetap terpelihara baik.',
  },
  // 08
  {
    topic: 'Gangguan Skizoafektif (Tipe Manik vs Tipe Depresif)',
    v: 'Perempuan 27 tahun datang dengan gejala psikotik berupa keyakinan bahwa ia adalah utusan khusus pemilik stasiun televisi dan mendengar suara-suara penyiar menyuruhnya bernyanyi (gejala skizofrenia jelas) YANG MUNCUL BERSAMAAN dengan suasana hati sangat gembira meluap-luap (elevated/irritable mood), tidak butuh tidur selama 6 hari, bicara cepat tak terhenti, dan belanja berlebihan sejak 3 minggu lalu. Sebelumnya pernah juga ada periode halusinasi-waham saja selama 3 minggu saat mood-nya biasa saja (DSM-5 >= 2 minggu gejala psikotik tanpa gejala mood menonjol!). Diagnosisnya adalah?',
    o: [
      'Skizofrenia simpleks',
      'Gangguan skizoafektif tipe manik',
      'Gangguan waham menetap',
      'Depresi berat dengan ciri psikotik',
      'Fobia sosial',
    ],
    c: 1,
    e: 'Gangguan skizoafektif memenuhi kriteria penuh gejala khas skizofrenia bersamaan dengan episode afektif penuh (manik atau depresif) pada sebagian besar durasi sakit, disertai adanya periode >= 2 minggu waham/halusinasi murni tanpa gejala mood menonjol (yang membedakannya dari gangguan mood dengan ciri psikotik).',
  },
  // 09
  {
    topic: 'Sindrom Neuroleptik Maligna (SNM): Kegawatan Psikiatri Akibat Antipsikotik',
    v: 'Laki-laki 30 tahun yang baru 4 hari mendapat injeksi Haloperidol IM dosis tinggi berulang karena gaduh gelisah dibawa ke IGD dengan demam tinggi 40,2°C, kekakuan otot seluruh tubuh berat seperti pipa timah ("lead-pipe rigidity"), kesadaran delirium fluktuatif, berkeringat deras, takikardia 130 kali/menit, dan tekanan darah labil 165/100 mmHg turun ke 95/60 mmHg. Laboratorium: leukositosis 18.000/µL dan CK (kreatin kinase) melonjak 9.500 U/L! Diagnosis dan langkah PERTAMA penanganannya adalah?',
    o: [
      'Distonia akut; tambahkan injeksi haloperidol lagi',
      'Sindrom Neuroleptik Maligna (SNM); HENTIKAN SEGERA semua obat antipsikotik, rawat ICU, hidrasi IV agresif (mencegah gagal ginjal mioglobinuria), pendinginan fisik, dan berikan Dantrolen IV atau Bromokriptin (agonis dopamin)!',
      'Sindrom serotonin akibat SSRI; beri siproheptadin',
      'Akatisia ringan; cukup propranolol oral',
      'Infeksi demam berdarah; cukup parasetamol di rumah',
    ],
    c: 1,
    e: 'SNM (tetrad "FEVER": Fever tinggi, Encephalopathy/delirium, Vitals unstable/autonomic, Elevated CK + Rigiditas pipa timah) dipicu blokade D2 kuat; hentikan antipsikotik segera, suportif hidrasi agresif + pendinginan, serta dantrolen/bromokriptin.',
  },
  // 10
  {
    topic: 'Distonia Akut (Krisis Okulogirik / Tortikolis) Pasca Haloperidol',
    v: 'Remaja laki-laki 20 tahun baru saja mendapat suntikan Haloperidol 5 mg IM 4 jam lalu di IGD. Tiba-tiba pasien panik karena lehernya terpelintir kaku ke satu sisi (tortikolis spasmodik), lidah menjulur kaku sulit menelan, dan kedua bola matanya mendelik ke atas tidak bisa digerakkan turun ("oculogyric crisis"). Tanda vital normal dan tidak ada demam. Diagnosis dan terapi injeksi cepat pilihannya adalah?',
    o: [
      'Sindrom neuroleptik maligna; dantrolen',
      'Distonia akut (Efek Samping Ekstrapiramidal / EPS dini); berikan injeksi Difenhidramin (antihistamin antikolinergik) IM/IV atau Triheksifenidil / Benztropin dengan respons membaik dalam hitungan menit!',
      'Tardive dyskinesia; langsung ganti klozapin malam ini',
      'Tetanus berat; suntik HTIG dan metronidazol',
      'Stroke batang otak; trombolisis alteplase',
    ],
    c: 1,
    e: 'Distonia akut (spasme otot involunter akut leher, rahang/trismus, lidah, atau mata mendelik/okulogirik) muncul dalam jam–hari pertama pemberian antipsikotik potensi tinggi; segera teratasi dengan antikolinergik parenteral (difenhidramin/benztropin) diikuti triheksifenidil oral.',
  },
  // 11
  {
    topic: 'Akatisia Akut (Gelisah Motorik Subjektif) — Pilihan Terapi Lini Pertama',
    v: 'Perempuan 28 tahun dengan skizofrenia yang baru 10 hari mengonsumsi Risperidon 4 mg/hari datang ke poli mengeluh sangat tersiksa karena merasa gelisah di kakinya, tidak bisa duduk tenang sedetik pun, dan terus-menerus mondar-mandir atau menggoyangkan kaki saat duduk (sering salah dikira agitasi psikotik yang memburuk!). Tidak ada rigiditas maupun gerakan mata mendelik. Diagnosis EPS ini dan obat pilihannya adalah?',
    o: [
      'Naikkan dosis risperidon menjadi 8 mg/hari',
      'Akatisia; turunkan dosis antipsikotik (atau ganti antipsikotik atipikal risiko EPS lebih rendah seperti quetiapin) DAN berikan penghambat beta lipofilik Propranolol (lini pertama!) atau benzodiazepin jangka pendek (Triheksifenidil kurang efektif untuk akatisia!)',
      'Sindrom neuroleptik maligna; rawat ICU',
      'Parkinsonisme; beri levodopa dosis tinggi',
      'Tardive dyskinesia; lakukan ECT',
    ],
    c: 1,
    e: 'Akatisia adalah dorongan subjektif dan objektif gelisah tidak bisa diam (kaki bergerak terus) yang paling baik diterapi dengan penurunan dosis/penggantian antipsikotik + Propranolol (atau lorazepam/mirtazapin); jangan menaikkan dosis antipsikotik karena dikira gaduh gelisah!',
  },
  // 12
  {
    topic: 'Parkinsonisme Imbas Obat (Drug-Induced Parkinsonism) vs Penyakit Parkinson',
    v: 'Laki-laki 39 tahun yang rutin meminum Trifluoperazin dan Klorpromazin selama 2 bulan tampak berjalan dengan langkah kecil-kecil menyeret ("shuffling gait"), tubuh agak membungkuk, ayunan lengan hilang, ekspresi wajah datar seperti topeng ("mask-like face"), serta tremor kasar dan rigiditas roda gigi ("cogwheel rigidity") bilateral simetris. Penanganan yang tepat adalah?',
    o: [
      'Tambahkan Levodopa/Karbidopa (justru memicu kekambuhan gejala psikotik karena meningkatkan dopamin!)',
      'Berikan obat antikolinergik seperti Triheksifenidil (THP) 2 mg 2–3×/hari atau pertimbangkan menurunkan dosis / mengganti ke antipsikotik atipikal (risiko EPS minimal)',
      'Suntik haloperidol tambahan 5 mg IM',
      'Lakukan pungsi lumbal segera',
      'Berikan metoklopramid 3×10 mg (justru memperparah blokade dopamin!)',
    ],
    c: 1,
    e: 'Parkinsonisme akibat antipsikotik disebabkan blokade reseptor D2 nigrostriatal; ditangani dengan agen antikolinergik (triheksifenidil/benztropin) atau penggantian ke antipsikotik generasi kedua dengan afinitas D2 lebih lembut (quetiapin/olanzapin/klozapin).',
  },
  // 13
  {
    topic: 'Tardive Dyskinesia (TD) Akibat Antipsikotik Jangka Panjang',
    v: 'Perempuan 52 tahun penderita skizofrenia kronis yang telah meminum Haloperidol selama 7 tahun berturut-turut datang dengan gerakan involunter berulang yang aneh di sekitar mulut: bibir mengecap-ngecap ("lip smacking"), lidah menjulur memutar ("tongue protrusion"), mengunyah terus-menerus, dan jari-jari tangan bergerak meliuk koreoatetoid yang menetap meski dosis haloperidol diturunkan. Mekanisme dan penanganan tepat untuk kelainan ini adalah?',
    o: [
      'Tambahkan Triheksifenidil dosis tinggi (justru memperburuk Tardive Dyskinesia!)',
      'Tardive Dyskinesia akibat hipersensitivitas (upregulation) reseptor dopamin D2 striatal jangka panjang; hentikan/turunkan antipsikotik tipikal secara bertahap dan alihkan ke antipsikotik atipikal risiko TD minimal (seperti Klozapin atau Quetiapin) ± penghambat VMAT2 (Valbenazin/Deutetrabenazin)',
      'Suntik difenhidramin IM setiap hari',
      'Naikkan dosis haloperidol dua kali lipat untuk menutup gejalanya sementara',
      'Diagnosis Korea Huntington tanpa kaitannya dengan obat',
    ],
    c: 1,
    e: 'Berbeda dari EPS akut, Tardive Dyskinesia muncul setelah paparan antipsikotik kronis akibat supersensitivitas reseptor D2; antikolinergik (THP) TIDAK membantu bahkan memperburuk TD! Penanganannya alih terapi ke klozapin/quetiapin atau inhibitor VMAT2.',
  },
  // 14
  {
    topic: 'Skizofrenia Resisten Terapi (Treatment-Resistant Schizophrenia) & Pilihan Klozapin',
    v: 'Laki-laki 31 tahun dengan skizofrenia telah mencoba terapi adekuat dua jenis antipsikotik berbeda (Risperidon 6 mg/hari selama 8 minggu lalu Olanzapin 20 mg/hari selama 8 minggu dengan kepatuhan terjamin) namun waham kejar dan halusinasi perintah bunuh diri tetap aktif berat. Obat antipsikotik baku emas yang paling superior untuk kasus ini beserta pemantauan laboratorium WAJIB mingguannya adalah?',
    o: [
      'Kembali ke Klorpromazin 100 mg dan cek kreatinin',
      'Klozapin (Clozapine); WAJIB memantau Hitung Darah Lengkap / ANC (Absolute Neutrophil Count) secara berkala ketat (mingguan pada 6 bulan pertama!) karena risiko Agranulositosis yang fatal (serta waspada miokarditis, kejang, & sindrom metabolik)!',
      'Aripiprazol; wajib cek hormon tiroid mingguan',
      'Haloperidol depot; wajib cek kadar natrium harian',
      'Litium tunggal; tanpa perlu cek darah apapun',
    ],
    c: 1,
    e: 'Klozapin adalah satu-satunya antipsikotik paling efektif untuk skizofrenia resisten terapi (gagal >= 2 antipsikotik adekuat) dan efektif menurunkan perilaku bunuh diri, namun memiliki efek samping khusus agranulositosis (~1%) sehingga wajib pemantauan leukosit/ANC ketat.',
  },
  // 15
  {
    topic: 'Efek Samping Metabolik Antipsikotik Generasi Kedua (Atipikal)',
    v: 'Seorang pasien skizofrenia muda yang baru 6 bulan diterapi dengan Olanzapin 15 mg/hari mengalami kenaikan berat badan sebesar 11 kg, lingkar pinggang melebar, trigliserida meningkat menjadi 310 mg/dL, dan glukosa darah puasa naik menjadi 132 mg/dL. Antipsikotik atipikal manakah yang memiliki risiko paling TINGGI memicu sindrom metabolik/kenaikan berat badan vs mana yang paling RENDAH risikonya (weight-neutral)?',
    o: [
      'Aripiprazol risiko tertinggi; Klozapin risiko terendah',
      'Klozapin dan Olanzapin memiliki risiko sindrom metabolik TERTINGGI, sedangkan Aripiprazol, Ziprasidon, dan Lurasidon memiliki risiko kenaikan berat badan/metabolik PALING RENDAH',
      'Haloperidol selalu menaikkan berat badan 20 kg dalam 1 bulan',
      'Tidak ada satupun antipsikotik yang memengaruhi gula darah',
      'Semua antipsikotik menyebabkan penurunan berat badan berat',
    ],
    c: 1,
    e: 'Urutan risiko metabolik antipsikotik atipikal tertinggi: Klozapin ≈ Olanzapin > Quetiapin ≈ Risperidon > Aripiprazol/Ziprasidon/Lurasidon; pemantauan IMT, lingkar pinggang, tekanan darah, glukosa puasa, dan profil lipid berkala adalah standar wajib.',
  },
  // 16
  {
    topic: 'Folie a Deux (Gangguan Waham Terinduksi / Shared Psychotic Disorder)',
    v: 'Sepasang kakak-beradik perempuan yang hidup sangat terisolasi berdua di rumah terpencil datang ke IGD karena keduanya sama-sama bersikeras yakin bahwa seluruh tetangga desa sedang menyebarkan gas beracun melalui saluran air. Diketahui sang kakak sudah mengidap skizofrenia paranoid sejak lama (penderita primer dominan), sementara sang adik yang lebih pasif baru mengadopsi waham persis sama setelah tinggal terkurung bersama kakaknya selama 1 tahun. Langkah tata laksana utama bagi sang adik selain dukungan/antipsikotik ringan bila menetap adalah?',
    o: [
      'Kurung mereka berdua kembali dalam satu ruangan agar saling menenangkan',
      'Pemisahan fisik/lingkungan sementara antara penderita sekunder (adik) dengan penderita primer (kakak) disertai psikoterapi dan terapi farmakologi adekuat untuk sang kakak (sering kali waham pasien sekunder membaik atau hilang setelah dipisahkan!)',
      'Berikan ECT segera kepada sang adik saja tanpa memisahkan mereka',
      'Diagnosa gangguan konversi massal tanpa obat untuk kakaknya',
      'Hanya berikan vitamin B kompleks',
    ],
    c: 1,
    e: 'Gangguan waham terinduksi (folie a deux) terjadi ketika individu yang memiliki ketergantungan emosional terisolasi mengadopsi sistem waham dari individu dominan yang psikotik; pemisahan kedua individu dan pengobatan kasus indeks sering membuat waham kasus sekunder mereda cepat.',
  },
  // 17
  {
    topic: 'Terapi Gaduh Gelisah Akut (Agitasi Psikomotor Psikotik) di IGD',
    v: 'Laki-laki 29 tahun dibawa oleh keluarganya dan petugas keamanan ke IGD dalam kondisi mengamuk hebat, melempar kursi, mengancam memukul orang di sekitarnya karena merasa ada suara menyuruhnya melawan musuh. TD 130/80 mmHg, tidak tampak tanda cedera kepala atau intoksikasi alkohol jelas, dan pasien menolak minum obat tablet. Selain teknik de-eskalasi verbal dan pengamanan lingkungan yang aman bagi staf, kombinasi injeksi IM cepat yang lazim digunakan untuk menenangkan agitasi psikotik berat adalah?',
    o: [
      'Fluoksetin tablet 20 mg dipaksa telan',
      'Injeksi intramuskular Antipsikotik (misalnya Haloperidol 5 mg IM atau Olanzapin/Aripiprazol IM) DIKOMBINASI dengan Benzodiazepin (misalnya Diazepam atau Lorazepam IM — perhatian: JANGAN gabungkan Olanzapin IM dengan Benzodiazepin parenteral dalam waktu berdekatan karena risiko depresi napas dan hipotensi berat!)',
      'Metilfenidat IV',
      'Litium karbonat IM',
      'Triheksifenidil IM tunggal saja',
    ],
    c: 1,
    e: 'Haloperidol 5 mg IM (± Lorazepam/Diazepam IM atau Prometazin untuk cegah distonia akut) adalah standar manajemen agitasi psikotik akut; catatan farmakologi kritis: hindari pemberian Olanzapin IM bersamaan dengan benzodiazepin parenteral (< 1–2 jam) karena risiko kolaps kardiorespirasi.',
  },
  // 18
  {
    topic: 'Antipsikotik Injeksi Kerja Panjang (Long-Acting Injectable / LAI) untuk Ketidakpatuhan',
    v: 'Seorang pasien skizofrenia muda sudah 4 kali dirawat inap berulang dalam 2 tahun terakhir selalu karena alasan yang sama: merasa sudah sembuh setelah keluar RS lalu berhenti minum tablet obatnya di rumah. Strategi farmakoterapi paling efektif untuk menjaga kontinuitas terapi dan mencegah kekambuhan rawat inap ulang adalah?',
    o: [
      'Menghentikan semua antipsikotik selamanya karena pasien menolak tablet',
      'Beralih ke Antipsikotik Injeksi Kerja Panjang / Depot (Long-Acting Injectable / LAI seperti Flufenazin dekanoat, Haloperidol dekanoat, Risperidon/Paliperidon palmitat tiap 2–4 minggu setelah uji tolerabilitas oral) disertai psikoedukasi keluarga',
      'Mengganti antipsikotik dengan diazepam tablet saja',
      'Menyarankan minum 10 tablet sekaligus seminggu sekali',
      'Memberi suplemen herbal saja',
    ],
    c: 1,
    e: 'Ketidakpatuhan minum obat merupakan penyebab utama relaps pada skizofrenia; sediaan depot injeksi kerja panjang (LAI) memastikan kadar terapeutik stabil selama beberapa minggu dan secara bermakna menurunkan angka relaps serta rehospitalisasi.',
  },
  // 19
  {
    topic: 'Gejala Positif vs Gejala Negatif Skizofrenia dan Jalur Dopamin Otak',
    v: 'Dalam neurobiologi skizofrenia, keempat jalur dopamin utama otak menjelaskan efek terapi maupun efek samping obat antipsikotik. Jalur dopamin yang hiperaktif sehingga memicu GEJALA POSITIF (waham/halusinasi) serta jalur yang mengalami blokade D2 berlebihan oleh haloperidol sehingga memicu HIPERPROLAKTINEMIA (galaktorea-amenorea) secara berturut-turut adalah?',
    o: [
      'Jalur nigrostriatal (gejala positif) dan jalur mesokortikal (hiperprolaktinemia)',
      'Jalur MESOLIMBIK (hiperaktivitas dopamin → gejala positif) dan jalur TUBEROINFUNDIBULAR (blokade dopamin menghilangkan inhibisi sekresi prolaktin → hiperprolaktinemia)',
      'Jalur tuberoinfundibular (gejala positif) dan jalur mesolimbik (EPS)',
      'Jalur kortikospinal dan traktus spinotalamikus',
      'Jalur mesokortikal (EPS) dan jalur nigrostriatal (galaktorea)',
    ],
    c: 1,
    e: 'Empat jalur dopamin antipsikotik: (1) Mesolimbik (terlalu aktif → gejala positif), (2) Mesokortikal (hipoaktif → gejala negatif & kognitif), (3) Nigrostriatal (blokade → EPS), (4) Tuberoinfundibular (blokade → hiperprolaktinemia/galaktorea/amenorea).',
  },
  // 20
  {
    topic: 'Tilikan (Insight) Pasien Psikiatri — Penilaian Derajat 1 hingga 6',
    v: 'Saat wawancara psikiatri, seorang pasien skizofrenia berkata kepada dokter: "Saya sama sekali tidak sakit jiwa dok, saya dibawa ke sini karena ayah saya bersekongkol dengan tetangga ingin mencuri tanah saya. Saya tidak mau minum obat apapun!" Tingkat tilikan (insight) pasien tersebut adalah?',
    o: [
      'Tilikan derajat 6 (tilikan emosional sejati)',
      'Tilikan derajat 1 (penyangkalan total terhadap adanya penyakit/gangguan jiwa)',
      'Tilikan derajat 3 (mengakui sakit namun menyalahkan faktor luar tanpa menyadari akibat dari dirinya)',
      'Tilikan derajat 4 (menyadari sakit akibat sesuatu yang tidak diketahui dalam dirinya)',
      'Tilikan derajat 5 (tilikan intelektual namun tidak diterapkan pada tindakan nyata)',
    ],
    c: 1,
    e: 'Skala tilikan psikiatri 1–6: 1 = penyangkalan total; 2 = sedikit sadar sakit namun sekaligus menyangkal; 3 = sadar sakit tetapi menyalahkan orang/faktor luar; 4 = sadar sakit berasal dari hal tak diketahui dalam diri; 5 = tilikan intelektual; 6 = tilikan emosional sejati yang mendorong perubahan perilaku.',
  },
  // 21
  {
    topic: 'Jenis-Jenis Halusinasi Khusus: Halusinasi Auditorik Komando & Thought Broadcasting',
    v: 'Laki-laki 25 tahun dengan gangguan psikotik menceritakan bahwa setiap hari ia mendengar suara menyuruhnya melompat dari lantai 3 gedung karena semua orang di kereta sudah bisa membaca isi pikirannya secara langsung seperti siaran radio ("semua orang dengar apa yang sedang saya pikirkan sekarang"). Dua fenomena psikopatologi khas tersebut adalah?',
    o: [
      'Ilusi optik dan flight of ideas',
      'Halusinasi auditorik perintah (command hallucination — tanda bahaya tinggi risiko mencederai diri/orang lain!) dan Thought Broadcasting (penyiaran pikiran, salah satu gejala peringkat pertama Schneider)',
      'Sirkumstansialitas dan konfabulasi',
      'Depersonalisasi dan deja vu',
      'Tangensialitas dan obsesi murni',
    ],
    c: 1,
    e: 'Command hallucination (suara perintah bunuh diri/kekerasan) merupakan indikasi urgensi rawat inap psikiatri; Thought Broadcasting (keyakinan pikiran tersiar keluar dibaca orang lain), Thought Insertion, dan Thought Withdrawal termasuk gejala First-Rank Schneider pada skizofrenia.',
  },
  // 22
  {
    topic: 'Perbedaan Halusinasi vs Ilusi vs Waham (Delusi)',
    v: 'Seorang pasien demam tifoid di bangsal rawat inap malam hari melihat selang infus yang bergantung di tiang samping tempat tidurnya dan langsung berteriak ketakutan: "Awas, ada ular hijau merayap mau mematuk leher saya!" Apakah gangguan persepsi yang terjadi pada pasien tersebut karena ada stimulus nyata (selang infus) yang disalahtafsirkan?',
    o: [
      'Halusinasi visual murni (tanpa stimulus nyata sama sekali)',
      'Ilusi visual (salah persepsi/interpretasi terhadap stimulus sensorik nyata yang benar-benar ada)',
      'Waham somatik',
      'Obsesi kontaminasi',
      'Afek inapropriat',
    ],
    c: 1,
    e: 'Ilusi adalah persepsi yang salah terhadap stimulus eksternal nyata yang hadir (selang infus dipersepsikan sebagai ular — sering terjadi pada delirium), sedangkan halusinasi adalah persepsi sensorik nyata tanpa adanya stimulus eksternal apapun.',
  },
  // 23
  {
    topic: 'Psikosis Organik / Sekunder Akibat Kondisi Medis Umum (Singkirkan Dulu!)',
    v: 'Perempuan 58 tahun yang TIDAK PERNAH memiliki riwayat gangguan jiwa sebelumnya tiba-tiba dalam 1 minggu terakhir mengalami halusinasi visual melihat serangga kecil berwarna-warni, disorientasi waktu, mudah lupa, dan sakit kepala hebat berdenyut terutama pagi hari disertai muntah proyektil dan kelemahan sisi tubuh kiri. Pemeriksaan psikiatri/medis paling krusial yang harus segera dilakukan adalah?',
    o: [
      'Langsung diagnosis skizofrenia hebefrenik dan pulangkan dengan risperidon',
      'Evaluasi neurologis lengkap dan pencitraan otak cito (CT scan / MRI kepala dengan kontras) serta lab metabolik untuk menyingkirkan Gangguan Mental Organik / psikosis sekunder akibat tumor otak, perdarahan intrakranial, infeksi SSP, atau ensefalopati!',
      'Berikan terapi kejang listrik (ECT) pagi ini juga tanpa CT scan',
      'Lakukan tes Rorschach saja',
      'Diagnosis gangguan waham menetap',
    ],
    c: 1,
    e: 'Awitan psikosis usia lanjut (> 40–50 tahun), dominasi halusinasi visual/taktil (jarang pada psikosis primer murni), defisit neurologis fokal, nyeri kepala pagi hari, atau gangguan kesadaran/kognitif wajib dicurigai psikosis sekunder/organik sampai terbukti bukan.',
  },
  // 24
  {
    topic: 'Gangguan Psikotik Pascapersalinan (Postpartum Psychosis — Kegawatan Obstetri-Psikiatri)',
    v: 'Ibu berusia 26 tahun hari ke-6 pascamelahirkan anak pertama mendadak tidak bisa tidur selama 3 hari, berbicara kacau, merasa dirinya bukan ibu bayi tersebut atau yakin bayinya kerasukan setan dan harus "diselamatkan" dengan cara dihanyutkan, diselingi tangisan dan tawa mendadak serta kebingungan fluktuatif. Berbeda dengan baby blues atau depresi pascasalin biasa, tindakan paling darurat terhadap kondisi ini adalah?',
    o: [
      'Tenangkan ibu di rumah sendirian berdua bersama bayinya saja karena itu baby blues ringan',
      'Kegawatan psikiatri (Psikosis Pascapersalinan — risiko tinggi infantisida dan bunuh diri!); segera RAWAT INAP psikiatri, pisahkan bayi sementara dari pengawasan tanpa pendampingan ibu demi keselamatan bayi, periksa penyebab organik (tiroid/infeksi nifas/eklamsia), serta mulai terapi antipsikotik (+ penstabil mood/benzodiazepin atau ECT bila berat)',
      'Hanya berikan teh kamomil dan suruh tidur siang',
      'Beri antidepresan tunggal tanpa antipsikotik dan pulangkan',
      'Diagnosis skizofrenia residual',
    ],
    c: 1,
    e: 'Psikosis pascapersalinan muncul mendadak dalam 2 minggu pertama pascasalin (terkait erat dengan gangguan spektrum bipolar) dengan waham/halusinasi terkait bayi yang membawa risiko tinggi bunuh diri dan menyakiti bayi; wajib rawat inap segera dan proteksi bayi.',
  },
  // 25
  {
    topic: 'Asosiasi Longgar vs Tangensial vs Sirkumstansial vs Inkoheren ("Word Salad")',
    v: 'Ketika dokter bertanya: "Bapak tadi pagi sarapan apa sebelum ke sini?", pasien menjawab bertele-tele sangat panjang: "Saya bangun jam lima melihat ayam tetangga berkokok lalu ingat rumah nenek saya berwarna biru muda tahun 1998 yang gentengnya bocor kena hujan angin..." dan TIDAK PERNAH kembali menjawab apa menu sarapannya sama sekali sampai pembicaraan selesai. Gangguan bentuk pikir ini disebut?',
    o: [
      'Sirkumstansialitas (berputar-putar detail berlebihan namun pada akhirnya tetap kembali menjawab pertanyaan utama)',
      'Tangensialitas (menyimpang dari pokok pembicaraan dan tidak pernah kembali menjawab tujuan pertanyaan awal)',
      'Ekolalia (mengulang kata-kata dokter)',
      'Blocking (pikiran tiba-tiba berhenti putus di tengah kalimat)',
      'Neologisme (menciptakan kata baru tak bermakna)',
    ],
    c: 1,
    e: 'Perbedaan klasik gangguan arus pikir: Sirkumstansial = berputar-putar panjang tetapi akhirnya sampai ke jawaban; Tangensial = melenceng dan tidak pernah kembali ke jawaban tujuan; Asosiasi longgar = lompat antartopik tak berhubungan erat; Inkoherensi/word salad = susunan kata/tata bahasa hancur total tak bisa dipahami.',
  },
  // 26
  {
    topic: 'Kegunaan Antipsikotik Generasi Pertama (Tipikal) Potensi Rendah vs Potensi Tinggi',
    v: 'Pasangan karakteristik efek samping paling tepat antara antipsikotik tipikal potensi TINGGI (seperti Haloperidol, Flufenazin, Trifluoperazin) dibandingkan antipsikotik tipikal potensi RENDAH (seperti Klorpromazin / CPZ) adalah?',
    o: [
      'Haloperidol sangat menyebabkan sedasi dan hipotensi ortostatik hebat namun 0% EPS; Klorpromazin sangat tinggi EPS tanpa sedasi',
      'Haloperidol (potensi tinggi) sangat kuat memicu EPS (distonia, akatisia, parkinsonisme) dan hiperprolaktinemia namun sedasi/hipotensinya minimal; sebaliknya Klorpromazin (potensi rendah) memiliki risiko EPS lebih rendah tetapi tinggi efek sedasi (H1), hipotensi ortostatik (alfa-1), dan efek antikolinergik (mulut kering, konstipasi, retensi urin)!',
      'Keduanya bebas efek samping sama sekali',
      'Klorpromazin hanya dipakai untuk terapi depresi ringan',
      'Haloperidol menyebabkan agranulositosis pada 50% pasien',
    ],
    c: 1,
    e: 'Antipsikotik potensi tinggi (Haloperidol) memiliki afinitas D2 sangat kuat (EPS & prolaktin tinggi) dengan blokade H1/alfa-1/M1 rendah; antipsikotik potensi rendah (Klorpromazin) memiliki blokade H1/alfa-1/M1 kuat (kantuk, hipotensi ortostatik, antikolinergik, serta risiko kuning kolestatik/fotosensitivitas).',
  },
  // 27
  {
    topic: 'Antipsikotik Khusus: Aripiprazol sebagai Agonis Parsial Dopamin D2',
    v: 'Seorang pasien perempuan muda 23 tahun dengan episode psikotik pertama mengeluh ASI keluar deras dan haid berhenti (amenorea-galaktorea, prolaktin 92 ng/mL) setelah 3 bulan meminum Risperidon 4 mg/hari, sementara gejala psikotiknya membaik baik. Antipsikotik atipikal pengganti yang bekerja sebagai agonis parsial reseptor D2 sehingga TIDAK menaikkan (bahkan sering MENURUNKAN) kadar prolaktin serta ramah berat badan adalah?',
    o: [
      'Haloperidol dekanoat (justru menaikkan prolaktin sangat tinggi)',
      'Aripiprazol (agonis parsial D2 dan 5-HT1A, antagonis 5-HT2A — dapat menurunkan prolaktin sekaligus mempertahankan kontrol psikotik dengan risiko metabolik minimal!)',
      'Paliperidon (metabolit aktif risperidon, juga sangat menaikkan prolaktin!)',
      'Trifluoperazin',
      'Sulpirid (juga terkenal memicu hiperprolaktinemia berat!)',
    ],
    c: 1,
    e: 'Risperidon, paliperidon, amisulprid, dan haloperidol paling sering memicu hiperprolaktinemia; Aripiprazol bersifat agonis parsial D2 di jalur tuberoinfundibular sehingga menjadi pilihan favorit mengganti atau menormalisasi prolaktin.',
  },
  // 28
  {
    topic: 'Pemanjangan Interval QTc dan Risiko Torsades de Pointes pada Antipsikotik',
    v: 'Seorang pasien skizofrenia dengan riwayat aritmia jantung atau sedang mendapat obat pemanjang interval QT dirawat inap. Antipsikotik manakah yang terkenal memiliki risiko PALING TINGGI memperpanjang interval QTc pada EKG (terutama bila diberikan intravena dosis tinggi atau pada jenis tertentu seperti Tioridazin/Ziprasidon/Haloperidol IV) sehingga mewajibkan pemeriksaan EKG pra-terapi?',
    o: [
      'Triheksifenidil tunggal',
      'Tioridazin (paling berat, sering ditarik/dibatasi ketat), Ziprasidon, dan pemberian Haloperidol IV dosis tinggi (sedangkan Aripiprazol/Lurasidon memiliki efek minimal pada QTc)',
      'Lorazepam oral 1 mg',
      'Asam folat 400 mcg',
      'Metformin 500 mg',
    ],
    c: 1,
    e: 'Pemanjangan QTc > 500 ms meningkatkan risiko aritmia ventrikel fatal Torsades de Pointes; pantau EKG serta koreksi hipokalemia/hipomagnesemia terutama sebelum menggunakan tioridazin, ziprasidon, sertindol, atau haloperidol IV.',
  },
  // 29
  {
    topic: 'Depresi Pasca-Skizofrenia (Post-Schizophrenic Depression)',
    v: 'Laki-laki 30 tahun didiagnosis skizofrenia paranoid 1 tahun lalu. Setelah rutin minum antipsikotik, waham kejar dan halusinasinya hampir seluruhnya mereda (hanya tersisa gejala ringan tidak menonjol), tetapi selama 1 bulan terakhir pasien justru tampak sangat murung, menangis menyalahkan dirinya karena merasa membebani orang tua, insomnia dini hari, anhedonia berat, dan sempat menulis surat ingin mati. Menurut PPDGJ-III, diagnosis paling tepat dan penanganannya adalah?',
    o: [
      'Skizofrenia simpleks tanpa risiko bunuh diri',
      'Depresi pasca-skizofrenia (F20.4); pertahankan terapi antipsikotik sekaligus evaluasi keamanan bunuh diri ketat dan tambahkan antidepresan (SSRI seperti Sertralin/Fluoksetin)',
      'Gangguan psikotik akut',
      'Gangguan kepribadian antisosial',
      'Hentikan seluruh antipsikotik segera karena pasien sudah sembuh',
    ],
    c: 1,
    e: 'Depresi pasca-skizofrenia (F20.4) muncul setelah episode skizofrenia akut mereda dalam 12 bulan terakhir (gejala skizofrenia masih ada ringan tidak dominan, disertai episode depresi >= 2 minggu); kondisi ini membawa risiko bunuh diri sangat tinggi dan berespons baik dengan penambahan SSRI.',
  },
  // 30
  {
    topic: 'Psikotik Lir-Skizofrenia Akut (Acute Schizophrenia-Like Psychotic Disorder) vs Skizofreniform',
    v: 'Laki-laki 23 tahun dibawa karena selama tepat 18 hari terakhir mendengar suara menyuruhnya bersembunyi di kolong jembatan dan meyakini dirinya diincar agen rahasia, bicara kacau, dan tidak mau kerja. Sebelum 18 hari yang lalu ia benar-benar normal tanpa gejala prodromal maupun riwayat sakit jiwa sebelumnya. Menurut PPDGJ-III (gejala skizofrenik jelas, namun durasi < 1 bulan dan stabil tidak berubah-ubah cepat), diagnosis kerja saat ini adalah?',
    o: [
      'Skizofrenia paranoid (harus menunggu >= 1 bulan gejala aktif PPDGJ-III / >= 6 bulan DSM-5)',
      'Gangguan psikotik lir-skizofrenia akut (PPDGJ-III F23.2, setara Brief Psychotic Disorder DSM-5 jika < 1 bulan; nanti berubah menjadi Gangguan Skizofreniform jika 1–6 bulan atau Skizofrenia bila >= 6 bulan di DSM-5)',
      'Skizofrenia residual',
      'Gangguan waham menetap',
      'Gangguan cemas menyeluruh',
    ],
    c: 1,
    e: 'Dalam PPDGJ-III batas waktu Skizofrenia adalah gejala khas >= 1 bulan; apabila gejala khas mirip skizofrenia muncul akut dengan durasi < 1 bulan digunakan diagnosis Gangguan Psikotik Lir-Skizofrenia Akut (F23.2).',
  },
  // 31
  {
    topic: 'Waham Bizarre vs Waham Non-Bizarre',
    v: 'Seorang pasien berkata dengan sangat yakin dan serius: "Dok, kemarin malam kepala saya sudah dibuka diam-diam oleh alien dari Mars untuk mengganti otak saya dengan chip pengontrol cuaca tanpa meninggalkan bekas luka sama sekali!" Waham jenis ini tergolong sebagai?',
    o: [
      'Waham non-bizarre (seperti waham cemburu atau merasa diawasi polisi, yang secara fisik masih mungkin terjadi di dunia nyata meski tidak berdasar)',
      'Waham bizarre (waham aneh yang sama sekali mustahil secara logika, budaya, maupun hukum alam)',
      'Ide rujukan ringan yang wajar',
      'Fobia spesifik terhadap dokter',
      'Konfabulasi',
    ],
    c: 1,
    e: 'Waham bizarre adalah keyakinan palsu yang tetap dipertahankan kuat meski secara fisik mustahil (mis. organ diganti tanpa luka oleh alien, pikiran disedot keluar oleh satelit), berbeda dari waham non-bizarre (mis. pasangan selingkuh, diracuni rekan kerja) pada gangguan waham menetap.',
  },
  // 32
  {
    topic: 'Waham Kebesaran vs Waham Kejar vs Waham Referensi vs Waham Somatik',
    v: 'Perempuan 35 tahun datang dengan keluhan meyakini bahwa setiap kali penyiar berita malam mengedipkan mata atau mengenakan dasi merah di televisi, itu adalah kode rahasia pribadi yang ditujukan khusus untuk memberi petunjuk rahasia kepadanya. Jenis waham tersebut secara psikopatologi disebut?',
    o: [
      'Waham somatik (meyakini organ tubuhnya membusuk/tidak berfungsi)',
      'Waham rujukan / referensi (Delusion of reference)',
      'Waham nihilistik (Sindrom Cotard — meyakini dirinya sudah mati/organ dalam tidak ada lagi)',
      'Waham erotomania (Sindrom de Clerambault — meyakini figur penting/artis mencintai dirinya diam-diam)',
      'Waham kemiskinan',
    ],
    c: 1,
    e: 'Waham rujukan (delusion of reference) adalah keyakinan keliru bahwa peristiwa netral, siaran TV, lagu, atau gerak-gerik orang asing di lingkungan memiliki makna khusus yang ditujukan langsung kepada diri pasien.',
  },
  // 33
  {
    topic: 'Sindrom Cotard (Waham Nihilistik) dan Sindrom Capgras (Misidentifikasi)',
    v: 'Seorang laki-laki 48 tahun dengan gangguan psikotik berat meyakini secara mutlak bahwa istrinya yang asli telah diculik dan digantikan oleh seorang penipu/kloning asing yang wajah, suara, dan pakaiannya 100% mirip persis dengan istrinya sehingga ia menolak tinggal serumah dengannya. Sindrom waham misidentifikasi klasik ini disebut?',
    o: [
      'Sindrom Cotard (waham nihilistik merasa dirinya sudah mati atau organ dalamnya hilang membusuk)',
      'Sindrom Capgras (delusion of doubles — orang dekat diyakini telah diganti penyamar identik)',
      'Sindrom Fregoli (meyakini berbagai orang asing yang berbeda sebenarnya adalah satu penganiaya yang menyamar)',
      'Sindrom Charles Bonnet (halusinasi visual pada pasien gangguan penglihatan berat dengan kesadaran & tilikan penuh)',
      'Sindrom Korsakoff',
    ],
    c: 1,
    e: 'Sindrom Capgras adalah keyakinan waham bahwa orang terdekat telah digantikan oleh penipu identik (terjadi pada skizofrenia atau demensia/lesi lobus frontal-temporal); bedakan dengan Sindrom Cotard (merasa diri/tubuh mati/lenyap) dan Fregoli (orang berbeda dikira satu orang menyamar).',
  },
  // 34
  {
    topic: 'Prognosis Baik vs Buruk pada Skizofrenia',
    v: 'Dari berbagai faktor klinis di bawah ini, manakah gambaran pasien psikosis pertama kali yang memiliki PROGNOSIS PALING BAIK dalam perjalanan jangka panjangnya?',
    o: [
      'Laki-laki, onset perlahan bertahap sejak usia 15 tahun, tidak pernah bersekolah/bekerja, gejala negatif berat dominan, dan riwayat keluarga skizofrenia berat',
      'Onset akut mendadak dengan pencetus stresor jelas, usia awitan lebih dewasa, perempuan, fungsi pramorbid (sosial/kerja) sebelumnya baik, terdapat gejala afektif menonjol, serta dukungan keluarga baik dan patuh berobat',
      'Belum menikah, terisolasi sosial sejak kecil, tidak pernah ada gejala mood, onset tidak jelas bertahun-tahun',
      'Banyak tanda neurologis lunak dan pelebaran ventrikel otak berat sejak awal',
      'Menolak pengobatan dan menggunakan amfetamin/ganja rutin',
    ],
    c: 1,
    e: 'Faktor prognosis baik skizofrenia: onset akut cepat, ada stresor pencetus, fungsi sosial-pekerjaan sebelum sakit baik, ada gejala mood, menikah, dominasi gejala positif (vs negatif), dan tidak ada riwayat genetik skizofrenia kuat.',
  },
  // 35
  {
    topic: 'Psikosis Akibat Penyalahgunaan Ganja / Amfetamin (Substance-Induced Psychotic Disorder)',
    v: 'Mahasiswa 21 tahun dibawa karena 3 hari ini merasa dikejar mata-mata, melihat kilatan bayangan, dan sangat curiga gelisah tepat setelah pesta mengonsumsi sabu-sabu (metamfetamin) dosis besar berturut-turut tanpa tidur 3 malam. Sebelum memakai sabu-sabu tidak ada riwayat sakit jiwa, dan setelah detoksifikasi + antipsikotik jangka pendek selama 1 minggu gejala psikotik menghilang bersih sempurna. Diagnosis paling tepat adalah?',
    o: [
      'Skizofrenia residual permanen',
      'Gangguan psikotik akibat penggunaan zat stimulan (Substance-Induced Psychotic Disorder)',
      'Gangguan waham menetap',
      'Gangguan kepribadian paranoid',
      'Sindrom Cotard',
    ],
    c: 1,
    e: 'Intoksikasi atau putus zat tertentu (metamfetamin, kokain, kanabis potensi tinggi, halusinogen, alkohol) dapat memicu sindrom psikotik akut sementara yang sembuh setelah eliminasi zat (apabila gejala psikotik bertahan > 1 bulan pasca-abstinensia barulah dicurigai memicu skizofrenia primer).',
  },
  // 36
  {
    topic: 'Pemilihan Antipsikotik pada Ibu Hamil & Menyusui dengan Skizofrenia',
    v: 'Perempuan 28 tahun penyandang skizofrenia paranoid yang selama ini stabil terkontrol dengan antipsikotik kini dinyatakan hamil 8 minggu. Penghentian obat secara mendadak sangat berisiko memicu relaps psikosis berat yang membahayakan kehamilan dan janin. Prinsip penatalaksanaan psikiatri perinatal paling tepat adalah?',
    o: [
      'Hentikan langsung semua obat psikiatri secara mendadak hari ini dan jangan kontrol ke psikiater sampai melahirkan',
      'Lakukan diskusi risiko-manfaat bersama pasien/keluarga; pada umumnya Lanjutkan antipsikotik efektif (seperti Haloperidol, Olanzapin, Quetiapin, atau Risperidon pada dosis efektif terendah; hindari Valproat/Litium sebisa mungkin di trimester I bila bukan indikasi mutlak karena teratogenik!) disertai pemantauan metabolik DM gestasional dan pengawasan neonatus pascalahir',
      'Ganti seluruh obat dengan asam valproat dosis tinggi segera',
      'Berikan klozapin dosis maksimal sebagai obat pertama baru tanpa cek darah',
      'Lakukan terminasi kehamilan wajib pada semua pasien skizofrenia',
    ],
    c: 1,
    e: 'Relaps psikosis selama kehamilan membawa risiko tinggi perawatan diri buruk, malnutrisi, dan cedera ibu-janin sehingga antipsikotik umumnya tetap dipertahankan pada dosis efektif terendah (sering dipilih haloperidol, olanzapin, atau quetiapin dengan skrining DM gestasional; hindari valproat!).',
  },
  // 37
  {
    topic: 'Alogia, Avolition, Anhedonia, Asosialitas, dan Afek Tumpul (5 A Gejala Negatif)',
    v: 'Seorang pasien skizofrenia datang kontrol diantar adiknya. Sepanjang sesi konsultasi 20 menit, ekspresi wajahnya tidak berubah sama sekali bahkan ketika menceritakan kematian ibunya maupun lelucon lucu, ia menjawab pertanyaan hanya dengan satu-dua kata singkat saja tanpa elaborasi, dan sepanjang hari hanya berbaring di tempat tidur tidak melakukan aktivitas apapun termasuk hobi yang dulu disukainya. Dua gejala negatif yang tampak jelas dalam vignet di atas meliputi?',
    o: [
      'Flight of ideas dan waham kebesaran',
      'Afek datar/tumpul (blunted/flat affect), Alogia (miskin isi bicara), dan Avolition (hilang dorongan/kehendak beraktivitas)',
      'Halusinasi olfaktorik dan ekopraksia',
      'Ekolalia dan fleksibilitas serea',
      'Akatisia dan distonia',
    ],
    c: 1,
    e: 'Lima domain gejala negatif (5 A): Affective flattening (afek datar/tumpul), Alogia (kemiskinan bicara), Avolition (apatis/hilang inisiatif tujuan), Anhedonia (hilang kemampuan merasakan senang), dan Asociality (penarikan diri sosial).',
  },
  // 38
  {
    topic: 'Psikosis Sekunder Akibat Kortikosteroid Sistemik ("Steroid-Induced Psychosis")',
    v: 'Perempuan 34 tahun penderita Lupus Eritematosus Sistemik (SLE) berat yang baru 5 hari mendapat terapi Metilprednisolon IV dosis tinggi (1.000 mg/hari pulse dose) mendadak menjadi sangat gelisah, mengalami insomnia total, waham kebesaran merasa kebal peluru, dan bicara melantur berubah-ubah. Selain menyingkirkan Lupus SSP/neuropsikiatri SLE dan infeksi otak, manajemen utama psikosis imbas steroid adalah?',
    o: [
      'Naikkan dosis metilprednisolon menjadi 3 kali lipat',
      'Turunkan atau hentikan secara bertahap (tapering) kortikosteroid bila kondisi medis dasarnya memungkinkan, dan berikan antipsikotik jangka pendek (seperti Risperidon, Olanzapin, atau Haloperidol dosis rendah) untuk mengontrol gejala psikotik sementara',
      'Hanya berikan vitamin C',
      'Berikan antidepresan trisiklik dosis tinggi',
      'Diagnosis skizofrenia hebefrenik permanen',
    ],
    c: 1,
    e: 'Kortikosteroid sistemik dosis tinggi (> 40 mg prednison/hari) sering memicu mania, depresi, atau psikosis akut dalam 1–2 minggu pertama; gejala umumnya cepat pulih setelah tapering steroid dan terapi antipsikotik jangka pendek.',
  },
  // 39
  {
    topic: 'Gangguan Skizotipal vs Skizofrenia',
    v: 'Laki-laki 27 tahun datang karena sulit berteman sejak remaja. Ia berpakaian nyentrik aneh, sangat percaya takhayul serta meyakini memiliki indra keenam membaca aura warna orang (pikiran magis/magical thinking), pembicaraannya agak samar-samar puitis berputar-putar, dan selalu cemas paranoid saat berada di keramaian — namun ia TIDAK PERNAH mengalami waham tetap sejati maupun halusinasi yang nyata dalam hidupnya. Menurut PPDGJ-III (kelompok F21), diagnosis paling tepat adalah?',
    o: [
      'Skizofrenia katatonik',
      'Gangguan skizotipal',
      'Gangguan bipolar episode manik',
      'Gangguan waham menetap',
      'Gangguan somatisasi',
    ],
    c: 1,
    e: 'Gangguan skizotipal berada pada spektrum skizofrenia (di PPDGJ-III F21 dalam blok F20–F29, sedangkan di DSM-5 masuk klaster A kepribadian) dengan perilaku eksentrik, keyakinan magis/telepati, dan distorsi kognitif tanpa episode psikotik nyata yang persisten.',
  },
  // 40
  {
    topic: 'Etiologi Organik yang Menyerupai Skizofrenia: Ensefalitis Autoimun Anti-NMDA',
    v: 'Perempuan muda 22 tahun sebelumnya sehat dan mahasiswa berprestasi, dalam 2 minggu mendadak mengalami perubahan perilaku aneh, psikosis paranoia berat, diikuti kejang berulang, gerakan lidah/mulut mengecap aneh orofasial diskinesia, dan ketidakstabilan otonom (demam, takikardia, tekanan darah fluktuatif, hipoventilasi) yang memburuk saat diberi antipsikotik. Pada USG abdomen ditemukan teratoma ovarium (kista dermoid)! Diagnosis neurologi-psikiatri penting yang wajib dicurigai adalah?',
    o: [
      'Skizofrenia paranoid murni biasa',
      'Ensefalitis Autoimun Anti-Reseptor NMDA (sering bersifat paraneoplastik terkait teratoma ovarium pada wanita muda; butuh imunoterapi steroid/IVIG/plasmaferesis + pengangkatan tumor!)',
      'Distonia ringan biasa',
      'Gangguan panik',
      'Fobia spesifik',
    ],
    c: 1,
    e: 'Ensefalitis reseptor anti-NMDA pada wanita muda klasik diawali gejala psikiatrik akut/psikosis-katatonia yang cepat disusul kejang, diskinesia orofasial, dan disfungsi otonom berat serta berkaitan erat dengan teratoma ovarium.',
  },
  // 41
  {
    topic: 'Efek Antikolinergik & Retensi Urin / Ileus akibat Antipsikotik + Triheksifenidil',
    v: 'Laki-laki 60 tahun dengan skizofrenia yang mendapat terapi Klorpromazin 2×100 mg ditambah Triheksifenidil 3×2 mg datang ke IGD karena 24 jam tidak bisa buang air kecil, perut bawah tegang, mulut sangat kering, dan konstipasi 5 hari. Penyebab farmakologis tersering kondisi ini adalah?',
    o: [
      'Efek blokade dopamin terlalu rendah',
      'Efek samping ANTIKOLINERGIK (antimuskarinik M1) aditif dari kombinasi klorpromazin dan triheksifenidil (memicu retensi urin, konstipasi, penglihatan kabur, takikardia, dan risiko delirium pada lansia)',
      'Efek agonis serotonin berat',
      'Efek diuretik haloperidol',
      'Alergi laktosa tablet',
    ],
    c: 1,
    e: 'Triheksifenidil dan antipsikotik potensi rendah (klorpromazin, klozapin) memiliki aktivitas antimuskarinik kuat sehingga jangan diberikan rutin berlebih terutama pada pasien lanjut usia atau penderita BPH/glaukoma sudut tertutup.',
  },
  // 42
  {
    topic: 'Intervensi Psikososial Esensial pada Skizofrenia (Expressed Emotion Tinggi)',
    v: 'Seorang pasien skizofrenia yang sudah patuh minum obat Risperidon 4 mg/hari tetap sering kambuh dan mudah tegang setiap kali pulang ke rumah karena ibunya selalu mengkritik keras, memarahi kemalasannya, dan bersikap terlalu protektif secara emosional ("High Expressed Emotion"). Intervensi non-farmakologis berbasis bukti paling penting untuk keluarga ini adalah?',
    o: [
      'Mengusir pasien ke jalanan selamanya',
      'Psikoedukasi keluarga (Family Psychoeducation) untuk memahami penyakit otak skizofrenia, mengurangi kritik/permusuhan/keterlibatan emosional berlebih (menurunkan Expressed Emotion), dan melatih komunikasi suportif + rehabilitasi keterampilan sosial pasien',
      'Menyalahkan pasien karena kurang berdoa saja',
      'Menghentikan obat saat di rumah',
      'Mengunci pasien di gudang belakang',
    ],
    c: 1,
    e: 'Lingkungan keluarga dengan Expressed Emotion tinggi (kritik tajam, permusuhan, over-involvement emosional) terbukti sebagai prediktor kuat kekambuhan skizofrenia; terapi keluarga dan psikoedukasi secara signifikan menurunkan angka relaps.',
  },
  // 43
  {
    topic: 'Perbedaan Ekolalia vs Ekopraksia vs Neologisme vs Verbigarasi',
    v: 'Selama wawancara klinis, setiap kali dokter bertanya "Siapa nama Anda hari ini?", pasien skizofrenia katatonik hanya menjawab mengulang tepat kalimat dokter "Siapa nama Anda hari ini?", dan ketika dokter menggaruk kepala pasien langsung ikut menggaruk kepala persis seperti cermin. Kedua fenomena motorik-verbal ini berturut-turut disebut?',
    o: [
      'Neologisme dan mutisme',
      'Ekolalia (meniru ucapan orang lain) dan Ekopraksia (meniru gerakan orang lain)',
      'Flight of ideas dan clang association',
      'Waxy flexibility dan negativisme',
      'Sirkumstansial dan konfabulasi',
    ],
    c: 1,
    e: 'Ekolalia = meniru otomatis perkataan pemeriksa; Ekopraksia = meniru otomatis gerakan fisik pemeriksa (keduanya ciri khas katatonia); Neologisme = membuat kata baru tak dikenal; Verbigerasi = mengulang-ulang kata/frasa tanpa arti.',
  },
  // 44
  {
    topic: 'Clang Association (Asosiasi Bunyi) & Flight of Ideas',
    v: 'Seorang pasien berbicara sangat cepat tak terbendung sambil melompat-lompat antar ide berdasarkan kemiripan rima suara kata: "Saya makan ketan, lalu melihat setan, lari ke jembatan, bertemu mantan, langsung masuk hutan!" Asosiasi pikiran berdasarkan rima bunyi akhir kata tanpa hubungan makna logis disebut?',
    o: [
      'Blocking',
      'Clang association (asosiasi bunyi)',
      'Tangensialitas',
      'Mutisme selektif',
      'Konfabulasi',
    ],
    c: 1,
    e: 'Clang association terjadi ketika pemilihan kata dipandu oleh bunyi atau rima kata daripada makna logisnya (sering menyertai flight of ideas pada mania atau disorganisasi skizofrenia).',
  },
  // 45
  {
    topic: 'Gangguan Psikotik Akibat Penyakit Tiroid (Miksedema Madness / Tirotoksikosis)',
    v: 'Perempuan 46 tahun pascaoperasi tiroidektomi total 1 tahun lalu yang berhenti minum obat pengganti hormon tiroidnya sejak 4 bulan lalu datang dengan gejala paranoid berat, mendengar suara bisikan, tampak sangat lambat, kulit kasar dingin, rambut rontok, wajah sembab, dan bradikardia 48 kali/menit. Kadar TSH 95 mIU/L dan fT4 sangat rendah. Tata laksana definitif penyebab utama psikosis ini adalah?',
    o: [
      'Haloperidol 20 mg/hari tanpa memeriksa hormon tiroid',
      'Penggantian hormon tiroid Levotiroksin (secara bertahap hati-hati sambil memberikan antipsikotik atipikal dosis rendah sementara bila psikosis berat — "Myxedema madness" pulih setelah eutiroid!)',
      'Propiltiourasil (PTU) dosis tinggi',
      'Operasi lobektomi otak',
      'ECT segera tanpa koreksi hormon',
    ],
    c: 1,
    e: 'Hipotiroidisme berat ("myxedema madness") adalah penyebab organik klasik psikosis/depresi reversibel; pemulihan status eutiroid dengan levotiroksin merupakan terapi kuratif fundamental.',
  },
  // 46
  {
    topic: 'Indikasi Utama Terapi Kejang Listrik (ECT) pada Gangguan Psikiatri Berat',
    v: 'Dari situasi klinis psikiatri berat berikut, manakah yang merupakan indikasi PALING TEPAT dan mendesak untuk pemberian Electroconvulsive Therapy (ECT)?',
    o: [
      'Fobia spesifik terhadap jarum suntik ringan',
      'Katatonia berat yang mengancam nyawa (menolak makan-minum/dehidrasi), depresi berat dengan niat bunuh diri aktif iminen atau ciri psikotik yang gagal obat, serta psikosis/mania berat pada kehamilan trimester I atau pasien yang membutuhkan respons sangat cepat karena berisiko tinggi',
      'Insomnia ringan 2 hari akibat ujian',
      'Gangguan kepribadian obsesif-kompulsif ringan',
      'Skizofrenia residual stabil tanpa gejala mood',
    ],
    c: 1,
    e: 'ECT adalah modalitas paling cepat dan efektif untuk katatonia refrakter, depresi mayor berat dengan risiko bunuh diri tinggi/psikotik/penolakan makan, serta kegawatan mood/psikosis saat kehamilan di mana psikofarmaka berisiko.',
  },
  // 47
  {
    topic: 'Kegawatan Hiperprolaktinemia Jangka Panjang pada Antipsikotik',
    v: 'Seorang perempuan 27 tahun dengan skizofrenia tetap stabil tanpa halusinasi selama 3 tahun memakai Risperidon 6 mg/hari, tetapi ia mengeluh tidak mendapat haid sama sekali selama 2 tahun terakhir dan keluar susu dari payudara. Mengapa dokter tidak boleh mengabaikan amenorea akibat hiperprolaktinemia menahun tersebut?',
    o: [
      'Karena bisa menyebabkan kehamilan kembar empat spontan',
      'Hiperprolaktinemia kronis menekan GnRH dan estrogen sehingga memicu hipogonadisme berkepanjangan yang berisiko tinggi menimbulkan OSTEOPENIA/OSTEOPOROSIS dini dan fraktur tulang, disfungsi seksual, serta peningkatan risiko kanker payudara tertentu pada beberapa studi — sehingga sebaiknya beralih atau menambahkan aripiprazol dosis rendah',
      'Karena menyebabkan hipertensi pulmonal akut',
      'Karena berubah menjadi penyakit Addison dalam 1 minggu',
      'Tidak ada konsekuensi medis apapun selain ketidaknyamanan ringan',
    ],
    c: 1,
    e: 'Amenorea sekunder akibat hiperprolaktinemia persisten menyebabkan defisiensi estrogen kronis yang secara bermakna menurunkan densitas mineral tulang (osteoporosis dini); evaluasi kadar prolaktin dan modifikasi antipsikotik ke agen hemat-prolaktin sangat dianjurkan.',
  },
  // 48
  {
    topic: 'Halusinasi Olfaktorik dan Gustatorik: Wajib Curiga Epilepsi Lobus Temporal!',
    v: 'Seorang pasien datang ke poli mengeluh sejak 3 bulan terakhir setiap beberapa hari sekali mendadak mencium bau karet terbakar atau bau busuk menyengat selama 30–60 detik disertai rasa mual mengambang di ulu hati ("epigastric rising sensation") dan bengong menatap kosong mengecap bibir tanpa menjawab saat dipanggil. Selain evaluasi psikiatri, gangguan kejang fokal yang sangat khas menimbulkan "halusinasi olfaktorik" singkat berulang ini adalah?',
    o: [
      'Skizofrenia hebefrenik',
      'Kejang fokal epilepsi lobus temporalis (Uncinate fits — aura olfaktorik disertai otomatisme dan gangguan kesadaran sesaat!)',
      'Gangguan waham menetap',
      'Rinitis alergi musiman',
      'Akatisia akibat haloperidol',
    ],
    c: 1,
    e: 'Halusinasi olfaktorik paroksismal singkat (sering berbau tidak enak/karet terbakar) disertai sensasi epigastrik naik, deja vu, atau bengong dengan otomatisme merupakan ciri khas kejang fokal lobus temporal (medial temporal / uncus) yang butuh EEG dan MRI otak.',
  },
  // 49
  {
    topic: 'Efek Samping Khusus Klozapin: Hipersalivasi, Miokarditis & Penghentian Mendadak',
    v: 'Laki-laki 30 tahun baru 2 minggu memulai pengobatan Klozapin untuk skizofrenia resisten terapi. Selain memantau hitung neutrofil (ANC) tiap minggu, tiga efek samping khas Klozapin yang harus dikenali dokter agar pasien tidak panik atau celaka meliputi?',
    o: [
      'EPS sangat berat seperti distonia pada 90% pasien',
      '(1) Sialorea / hipersalivasi (mengiler saat tidur — paradox karena klozapin antikolinergik di tempat lain namun agonis M4 di kelenjar ludah!), (2) Miokarditis/kardiomiopati dini dalam bulan pertama (pantau nyeri dada, takikardia menetap, demam, troponin/CRP!), dan (3) Penurunan ambang kejang bergantung dosis + hipotensi ortostatik',
      'Hipertensi maligna dan berat badan turun drastis',
      'Katarak dalam 3 hari',
      'Tuli saraf mendadak',
    ],
    c: 1,
    e: 'Klozapin nyaris bebas EPS, tetapi khas memicu sialorea nokturnal, sedasi, hipotensi ortostatik (sehingga wajib titrasi lambat!), sindrom metabolik berat, risiko kejang pada dosis tinggi (> 600 mg/hr), agranulositosis, dan miokarditis pada 4–8 minggu pertama.',
  },
  // 50
  {
    topic: 'Pencegahan Kekambuhan & Prinsip Durasi Terapi Pemeliharaan Episode Pertama Skizofrenia',
    v: 'Laki-laki 24 tahun baru saja mengalami episode pertama skizofrenia yang saat ini sudah pulih sempurna tanpa halusinasi maupun waham setelah dirawat dan rutin minum Risperidon 4 mg/hari selama 2 bulan terakhir. Pasien bertanya kapan boleh menghentikan obatnya. Rekomendasi durasi terapi antipsikotik pemeliharaan untuk episode psikotik pertama skizofrenia setelah remisi agar risiko relaps tidak melonjak adalah?',
    o: [
      'Segera hentikan besok pagi begitu suara halusinasi hilang 1 minggu',
      'Lanjutkan terapi pemeliharaan antipsikotik secara teratur minimal 1–2 tahun setelah remisi penuh pada episode pertama (dan minimal 2–5 tahun atau jangka panjang/seumur hidup apabila sudah mengalami episode kambuh multipel!), sambil dipantau rutin sebelum mempertimbangkan penurunan perlahan dengan pengawasan ketat',
      'Cukup diminum hanya saat pasien merasa sedang mendengar suara saja (prn)',
      'Hentikan di bulan ke-3 dan ganti dengan kopi setiap pagi',
      'Semua pasien harus berhenti obat setelah 30 hari minum',
    ],
    c: 1,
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
