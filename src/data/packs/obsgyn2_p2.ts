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
    topic: 'Vaginosis Bakterialis (BV)',
    v: 'Perempuan 28 tahun datang dengan keluhan keputihan encer homogen berwarna putih keabu-abuan yang berbau sangat amis seperti ikan busuk ("fishy odor"), terutama setelah berhubungan seksual tanpa kondom atau saat menjelang selesai haid, tanpa gatal atau nyeri hebat. Pemeriksaan spekulum: sekret tipis melekat rata di dinding vagina, pH vagina 5,2 (> 4,5), Whiff test (+ dengan KOH 10%), dan mikroskopis NaCl menemukan "clue cells" (> 20% sel epitel berselubung bakteri). Terapi lini pertamanya adalah?',
    o: [
      'Seftriakson 500 mg IM + Doksisiklin',
      'Itrakonazol 7 hari',
      'Metronidazol 2x500 mg 7 hari',
      'Flukonazol 150 mg dosis tunggal',
      'Asiklovir 5 × 200 mg',
    ],
    c: 2,
    e: 'Kriteria Amsel (minimal 3 dari 4): keputihan homogen putih keabu-abuan, pH > 4,5, Whiff test (+) bau amis dengan KOH 10%, dan clue cells pada sediaan basah. BV disebabkan pergeseran flora Lactobacillus menjadi Gardnerella vaginalis & anaerob; diterapi Metronidazol 2×500 mg 7 hari (tidak perlu mengobati pasangan pria secara rutin).',
  },
  // 2
  {
    topic: 'Kandidiasis Vulvovaginalis (VVC)',
    v: 'Perempuan 26 tahun penderita DM atau baru saja minum antibiotik amoksisilin selama 7 hari mengeluh gatal sangat hebat di kemaluan (pruritus vulvae), rasa perih saat kencing di kulit luar, dan keluar keputihan kental menggumpal putih seperti susu pecah / keju lembut ("cottage cheese") yang tidak berbau amis. Vulva tampak merah bengkak dengan lesi satelit. pH vagina masih normal asam (4,1), Whiff test (-), dan apusan KOH 10% menemukan pseudohifa serta sel ragi bertunas (budding yeast). Terapi lini pertama (bila tidak hamil) adalah?',
    o: [
      'Doksisiklin 7 hari',
      'Metronidazol 2 g dosis tunggal',
      'Seftriakson IM',
      'Asiklovir',
      'Flukonazol 150 mg oral dosis tunggal',
    ],
    c: 4,
    e: 'Kandidiasis vulvovaginalis (Candida albicans) khas sangat gatal, sekret kental menggumpal seperti keju, pH vagina normal (< 4,5), KOH (+) pseudohifa; non-hamil dapat diterapi Flukonazol 150 mg oral dosis tunggal atau azol topikal, sedangkan ibu hamil wajib menggunakan antijamur azol topikal 7 hari.',
  },
  // 3
  {
    topic: 'Trikomoniasis (Strawberry Cervix)',
    v: 'Perempuan 30 tahun mengeluh keputihan banyak berwarna kuning kehijauan, encer berbuih (frothy), berbau busuk, disertai nyeri saat berhubungan intim (dispareunia) dan iritasi vulvovagina. Pada pemeriksaan inspekulo tampak bintik-bintik perdarahan pungtata merah di serviks dan dinding vagina ("strawberry cervix / colpitis macularis"), pH vagina 6,0, dan sediaan basah NaCl segar menunjukkan mikroorganisme berflagela berbentuk pir yang bergerak cepat lincah. Tata laksana yang wajib mencakup pasangannya adalah?',
    o: [
      'Flukonazol oral saja',
      'Metronidazol 2 g + pasangan',
      'Doksisiklin oral 7 hari',
      'Bilas antiseptik rutin',
      'Klotrimazol vagina 7 hari',
    ],
    c: 1,
    e: 'Trikomoniasis (Trichomonas vaginalis — protozoa berflagela motil) adalah IMS sejati dengan sekret kuning-hijau berbuih, pH > 4,5, dan strawberry cervix; obat pilihannya Metronidazol (2×500 mg 7 hari atau 2 g dosis tunggal pada pria/kondisi kepatuhan) disertai terapi pasangan!',
  },
  // 4
  {
    topic: 'Servisitis Gonore & Klamidia (Penanganan Duh Tubuh Serviks)',
    v: 'Perempuan 24 tahun datang dengan keluhan keputihan mukopurulen kekuningan keluar dari ostium serviks, mudah berdarah saat disentuh swab (friabilitas serviks), disuria ringan, dan riwayat pasangan baru tanpa kondom. Pewarnaan Gram sekret endoserviks menemukan diplokokus Gram-negatif intraseluler di dalam leukosit PMN. Regimen terapi sindromik/etiologis lengkap yang tepat adalah?',
    o: [
      'Benzatin penisilin G 2,4 juta IU IM',
      'Siprofloksasin 500 mg oral dosis tunggal',
      'Metronidazol 2 gram oral dosis tunggal',
      'Flukonazol 150 mg oral dosis tunggal',
      'Seftriakson 500 mg IM + Doksisiklin',
    ],
    c: 4,
    e: 'Infeksi gonore serviks hampir selalu disertai koinfeksi klamidia (~30–50%), sehingga terapi N. gonorrhoeae (Seftriakson IM dosis tunggal) rutin digabung dengan anti-Chlamydia (Doksisiklin 7 hari pada tidak hamil atau Azitromisin 1 g tunggal pada ibu hamil) serta pengobatan pasangan.',
  },
  // 5
  {
    topic: 'Penyakit Radang Panggul (Pelvic Inflammatory Disease / PID)',
    v: 'Perempuan 23 tahun aktif secara seksual datang dengan demam 38,6°C, nyeri perut bagian bawah bilateral sejak 4 hari, keputihan purulen berbau, mual ringan, dan nyeri saat berhubungan. Pemeriksaan bimanual menunjukkan tiga tanda klinis minimal PID menurut CDC: nyeri tekan perut bawah/adneksa kanan-kiri DAN NYERI GOYANG SERVIKS ("Chandelier sign" positif) disertai peningkatan LED/CRP, plano test negatif. Regimen antibiotik rawat jalan pilihan pertama untuk PID ringan-sedang tanpa abses tubo-ovarium adalah?',
    o: [
      'Metronidazol oral tunggal selama 3 hari saja',
      'Amoksisilin oral 3 × 500 mg selama 5 hari',
      'Tindakan kuretase endometrium diagnostik',
      'Seftriakson + Doksisiklin + Metronidazol',
      'Kombinasi flukonazol dan parasetamol oral',
    ],
    c: 3,
    e: 'PID adalah infeksi asendens saluran genital atas (endometritis, salpingitis, ooforitis, peritonitis pelvik) yang berisiko tinggi infertilitas tuba, kehamilan ektopik, dan nyeri panggul kronis. CDC merekomendasikan Seftriakson IM + Doksisiklin 14 hari + Metronidazol 14 hari (tambahkan perawatan RS dengan antibiotik IV bila hamil, muntah berat, abses tubo-ovarium, atau gagal respons 72 jam).',
  },
  // 6
  {
    topic: 'Abses Tubo-Ovarium (TOA) & Sindrom Fitz-Hugh-Curtis',
    v: 'Perempuan 27 tahun dengan riwayat PID tidak tuntas sebelumnya datang dengan demam tinggi menggigil, nyeri hebat kuadran kanan atas abdomen yang menjalar ke bahu (perihepatitis/perlekatan "violin string" kapsul Glisson hati = Sindrom Fitz-Hugh-Curtis), serta teraba massa kistik sangat nyeri di adneksa kanan berukuran 7 cm pada USG dengan dinding tebal bersepta dan cairan internal keruh (Abses Tubo-Ovarium / TOA). Tata laksananya adalah?',
    o: [
      'Rawat inap, IV & drainase',
      'Terapi aspirin dosis tinggi',
      'Skrining Pap smear saja',
      'Pasang AKDR tembaga segera',
      'Pulangkan dengan flukonazol',
    ],
    c: 0,
    e: 'TOA (komplikasi berat PID) dan Sindrom Fitz-Hugh-Curtis (perihepatitis klamidia/gonore berbentuk perlekatan tali biola pada kapsul hati) membutuhkan rawat inap dan antibiotik IV agresif; TOA yang ruptur memicu syok sepsis fatal dan butuh laparotomi/laparoskopi darurat.',
  },
  // 7
  {
    topic: 'Ulkus Genitalis: Sifilis Primer (Chancre / Ulkus Durum)',
    v: 'Laki-laki atau perempuan 26 tahun datang dengan satu buah luka borok (ulkus) di labium/glans penis yang muncul 3 minggu setelah kontak seksual berisiko. Luka tersebut bersifat SOLITER, berbentuk bulat dengan dasar bersih rata, tepi mengeras seperti tulang rawan (indurasi), dan SAMA SEKALI TIDAK NYERI tekan ("painless hard chancre"), disertai pembesaran kelenjar getah bening inguinal bilateral yang kenyal tidak nyeri. Diagnosis dan terapi lini pertamanya adalah?',
    o: [
      'Sifilis; Benzatin Penisilin',
      'Herpes genital; asiklovir',
      'Donovanosis; flukonazol',
      'LGV; metronidazol oral',
      'Ulkus mole; siprofloksasin',
    ],
    c: 0,
    e: 'Ulkus durum (sifilis primer): soliter, dasar bersih, tepi keras teratur, tidak nyeri; didiagnosis mikroskop lapangan gelap/NAAT atau tes serologi nontreponemal (RPR/VDRL) + treponemal (TPHA/TP-PA) dan diterapi Benzatin Penisilin G 2,4 juta IU IM dosis tunggal.',
  },
  // 8
  {
    topic: 'Ulkus Genitalis: Ulkus Mole (Chancroid)',
    v: 'Laki-laki 29 tahun datang dengan dua buah luka borok sangat NYERI di penis/vulva sejak 5 hari setelah kontak seksual (masa inkubasi pendek 3–7 hari). Luka berukuran bervariasi dengan tepi tidak rata menggaung (undermined), dasar kotor tertutup eksudat purulen kuning-abu mudah berdarah bila disentuh ("soft chancre"), dan disertai pembengkakan KGB inguinal unilateral yang sangat nyeri merah serta berfluktuasi ("bubo supuratif"). Pewarnaan Gram memperlihatkan kokobasil Gram-negatif berderet menyerupai rel kereta ("school of fish"). Etiologi dan terapinya adalah?',
    o: [
      'HSV-2; asiklovir oral',
      'Klebsiella; klotrimazol',
      'Treponema; Penisilin G',
      'Chlamydia; metronidazol',
      'H. ducreyi; Azitromisin',
    ],
    c: 4,
    e: 'Perbedaan klasik: Ulkus Durum (sifilis = tidak nyeri, bersih, tepi keras, KGB kenyal tak nyeri) vs Ulkus Mole (Haemophilus ducreyi = sangat nyeri, dasar kotor mudah berdarah, tepi menggaung, bubo nyeri berfluktuasi); diterapi Azitromisin 1 g atau Seftriakson IM dosis tunggal.',
  },
  // 9
  {
    topic: 'Herpes Genitalis Primer vs Rekuren',
    v: 'Perempuan 24 tahun datang dengan keluhan demam subfebris, pegal linu seluruh badan, nyeri perih hebat di vulva, dan disuria sejak 3 hari lalu setelah berhubungan dengan pasangan baru. Pemeriksaan vulva menunjukkan gerombolan vesikel kecil di atas kulit eritematosa yang sebagian sudah pecah membentuk ulkus-ulkus dangkal multipel sangat nyeri disertai KGB inguinal bilateral nyeri tekan. Sediaan apus Tzanck menunjukkan sel raksasa berinti banyak (multinucleated giant cells). Terapi antivirus oral lini pertama pada episode primer adalah?',
    o: [
      'Asiklovir 3 × 400 mg selama 7–10 hari',
      'Benzatin penisilin G 2,4 juta IU IM',
      'Azitromisin 1 gram oral dosis tunggal',
      'Flukonazol 150 mg oral dosis tunggal',
      'Metronidazol 2 × 500 mg selama 7 hari',
    ],
    c: 0,
    e: 'Herpes genitalis (umumnya HSV-2, semakin banyak juga HSV-1) menimbulkan vesikel berkelompok di atas dasar eritematosa yang pecah menjadi ulkus dangkal sangat nyeri (pada episode primer disertai gejala konstitusional flu-like); Asiklovir/Valasiklovir oral 7–10 hari mempercepat penyembuhan.',
  },
  // 10
  {
    topic: 'Limfogranuloma Venereum (LGV) vs Granuloma Inguinale (Donovanosis)',
    v: 'Laki-laki 30 tahun datang dengan pembengkakan kelenjar getah bening inguinal dan femoral yang membesar menyatu di kedua sisi ligamentum inguinale membentuk lekukan khas di tengahnya ("Groove sign") disertai riwayat luka papul kecil yang cepat sembuh tak disadari 3 minggu sebelumnya (atau proktitis berdarah). Penyebab IMS oleh Chlamydia trachomatis serovar L1, L2, L3 ini serta obat pilihannya adalah?',
    o: [
      'Treponema pallidum; penisilin',
      'HSV-2; asiklovir',
      'Haemophilus ducreyi; seftriakson tunggal',
      'LGV; Doksisiklin 2×100 mg 21 hari',
      'Klebsiella granulomatis',
    ],
    c: 3,
    e: 'LGV (Chlamydia L1–L3) khas menunjukkan "groove sign" (pembesaran KGB di atas dan bawah ligamentum Poupart/inguinale) dan butuh terapi Doksisiklin 21 hari; berbeda dengan Granuloma Inguinale/Donovanosis (Klebsiella granulomatis → ulkus merah daging tak nyeri tanpa KGB besar, tampak Donovan bodies).',
  },
  // 11
  {
    topic: 'Kondiloma Akuminata (Kutil Kelamin / Genital Warts)',
    v: 'Perempuan 25 tahun mengeluh muncul beberapa benjolan kecil berwarna seperti daging/keabuan dengan permukaan kasar berjonjot menyerupai kembang kol ("cauliflower-like") di labia mayora dan perineum yang tidak nyeri namun makin membesar sejak 2 bulan terakhir. Etiologi virus tersering lesi jinak ini dan pilihan terapi topikalnya (bila tidak hamil vs bila hamil) adalah?',
    o: [
      'Molluscum contagiosum; kuretase dan podofilotoksin',
      'HPV 16/18 risiko tinggi; harus langsung histerektomi',
      'Herpes genitalis berulang; asiklovir topikal saja',
      'Kondiloma lata sifilis sekunder; penisilin IM',
      'HPV 6/11; TCA/krio aman saat hamil',
    ],
    c: 4,
    e: 'Kondiloma akuminata (~90% disebabkan HPV 6 & 11) berbentuk vegetasi berjonjot seperti jengger ayam/kembang kol. Podofilin/Podofilotoksin dan Imiquimod dikontraindikasikan pada kehamilan (teratogenik); TCA 80–90% dan krioterapi aman digunakan baik saat hamil maupun tidak.',
  },
  // 12
  {
    topic: 'Sifilis Sekunder (Kondiloma Lata & Ruam Telapak)',
    v: 'Perempuan 27 tahun datang dengan keluhan muncul benjolan-benjolan pipih lembap berwarna putih keabuan dengan permukaan DATAR seperti plakat lebar di daerah vulva dan perianal sejak 3 minggu, disertai demam ringan, limfadenopati generalisata, dan ruam makulopapular tembaga yang khas mengenai TELAPAK TANGAN DAN TELAPAK KAKI. Diagnosis dan hasil skrining serologisnya adalah?',
    o: [
      'Sifilis sekunder; Penisilin',
      'Kondiloma akuminata HPV 6',
      'Skabies genitalis akut',
      'Herpes zoster dermatomal',
      'Psoriasis vulgaris mukosa',
    ],
    c: 0,
    e: 'Kondiloma lata adalah lesi plakat datar basah sangat infeksius pada sifilis sekunder (dibedakan dari kondiloma akuminata yang berjonjot seperti kembang kol), sering disertai ruam palmoplantar, bercak mukosa, dan alopesia ngengat.',
  },
  // 13
  {
    topic: 'Abses Kelenjar Bartholin vs Kista Bartholin',
    v: 'Perempuan 29 tahun datang dengan keluhan benjolan di bibir kemaluan bawah sisi kiri bagian posterior (arah jam 4–5) yang sejak 3 hari terasa sangat nyeri berdenyut hingga tidak bisa duduk atau berjalan, teraba massa kistik berfluktuasi ukuran 4 cm, kemerahan, hangat, dan sangat nyeri tekan. Tata laksana definitif terbaik agar tidak mudah kambuh sekaligus mengeluarkan nanah adalah?',
    o: [
      'Antibiotik oral saja atau eksisi saat fase akut',
      'Lakukan biopsi insisi tanpa drainase abses',
      'Insisi drainase + kateter Word ± antibiotik',
      'Tunggu abses pecah sendiri selama 3 minggu',
      'Berikan salep antijamur klotrimazol topikal',
    ],
    c: 2,
    e: 'Kista Bartholin kecil asimtomatik cukup diobservasi; bila terinfeksi menjadi Abses Bartholin (arah jam 4–5 atau 7–8 introitus posterior), diperlukan drainase dengan pemasangan kateter Word atau Marsupialisasi (insisi sederhana tanpa kateter/marsupialisasi cepat menutup dan kambuh lagi). Pada wanita > 40 tahun pertimbangkan biopsi menyingkirkan adenokarsinoma kelenjar Bartholin.',
  },
  // 14
  {
    topic: 'Moluskum Kontagiosum Genital pada Dewasa',
    v: 'Perempuan 23 tahun aktif secara seksual datang dengan beberapa bintil kecil berukuran 2–5 mm berwarna sewarna kulit/mutiara mengilap dengan lekukan pusat khas di tengahnya ("central umbilication") di area mons pubis dan labia mayora. Jika dipencet keluar massa putih seperti nasi. Etiologi Poxvirus ini umumnya ditangani dengan?',
    o: [
      'Flukonazol 150 mg oral',
      'Asiklovir oral 10 hari',
      'Benzatin penisilin G IM',
      'Kuretase, krio, atau KOH',
      'Doksisiklin oral 21 hari',
    ],
    c: 3,
    e: 'Papul berbentuk kubah licin dengan umbilikasi sentral berisi badan moluskum (Henderson-Paterson bodies) disebabkan Poxvirus; pada orang dewasa di area pubis/genital menular lewat kontak kulit intim dan paling cepat disembuhkan dengan kuretase/krioterapi.',
  },
  // 15
  {
    topic: 'Reaksi Jarisch-Herxheimer Pasca Terapi Sifilis',
    v: 'Enam jam setelah menerima suntikan Benzatin Penisilin G 2,4 juta IU IM untuk sifilis primer/sekunder, pasien kembali ke IGD dengan demam 38,9°C, menggigil, sakit kepala, nyeri otot seluruh tubuh, dan ruam kulit tampak lebih merah sementara, dengan tanda vital stabil tanpa urtikaria/sesak bronkospasme/angioedema. Fenomena yang sering salah dikira alergi penisilin ini adalah?',
    o: [
      'Sindrom Stevens-Johnson',
      'Meningitis bakterial akut',
      'Syok anafilaksis; stop obat',
      'Jarisch-Herxheimer; hidrasi',
      'Sepsis jarum terkontaminasi',
    ],
    c: 3,
    e: 'Reaksi Jarisch-Herxheimer terjadi dalam 2–24 jam setelah terapi spiroketa (sifilis, leptospirosis, Lyme) akibat lisis bakteri masif memicu sitokin demam/mialgia sementara; bukan alergi penisilin dan cukup ditangani suportif dengan parasetamol.',
  },
  // 16
  {
    topic: 'Vaginitis Atrofik (Sindrom Genitourinari Menopause / GSM)',
    v: 'Perempuan 59 tahun yang sudah menopause 8 tahun lalu datang dengan keluhan vagina terasa sangat kering, perih terbakar, sering lecet berdarah ringan setelah berhubungan intim, disuria ringan berulang tanpa infeksi bakteri (kultur urin steril), dan keputihan encer kekuningan ringan. Pemeriksaan spekulum: mukosa vagina tampak pucat tipis, kering, licin (rugae menghilang), mudah berdarah dengan pH vagina 6,2. Terapi definitif paling efektif adalah?',
    o: [
      'Metronidazol oral selama 14 hari',
      'Estrogen topikal vagina + pelembap',
      'Kortikosteroid sistemik',
      'Flukonazol mingguan selama 1 tahun',
      'Antibiotik siprofloksasin jangka panjang',
    ],
    c: 1,
    e: 'Defisiensi estrogen pascamenopause menyebabkan atrofi epitel vagina, hilangnya glikogen/Lactobacillus, naiknya pH > 5,0, kekeringan, dan dispareunia (Genitourinary Syndrome of Menopause); estrogen topikal lokal intravagina merupakan terapi pilihan utama.',
  },
  // 17
  {
    topic: 'Skabies vs Pedikulosis Pubis (Kutu Kemaluan)',
    v: 'Perempuan 25 tahun mengeluh gatal hebat di rambut kemaluan sejak 2 minggu setelah menginap di penginapan/kontak intim baru, disertai bintik-bintik kebiruan kecil di kulit paha/perut bawah ("maculae caeruleae") dan bercak darah kecil di celana dalam. Pemeriksaan lup menemukan parasit kecil pendek mirip kepiting ("crab louse") mencengkeram pangkal rambut pubis beserta telur (nits) menempel di batang rambut. Terapi pilihannya adalah?',
    o: [
      'Krim antijamur klotrimazol tiga kali sehari',
      'Metronidazol oral 2 × 500 mg selama 7 hari',
      'Salep hidrokortison tunggal dua kali sehari',
      'Tablet asiklovir 5 × 200 mg selama 5 hari',
      'Permetrin 1% + cuci linen + obati pasangan',
    ],
    c: 4,
    e: 'Pedikulosis pubis (Pthirus pubis) menular via kontak intim/sprei, menimbulkan gatal hebat dan makula serulea; diterapi permetrin 1% atau piretrin topikal (diulang hari ke-9–10 untuk membunuh telur menetas) serta edukasi pasangan dan dekontaminasi linen.',
  },
  // 18
  {
    topic: 'Servisitis Mukopurulen pada Ibu Hamil: Pilihan Obat Aman',
    v: 'Ibu hamil usia kehamilan 18 minggu didiagnosis infeksi Chlamydia trachomatis serviks dari skrining NAAT (atau servisitis gonore). Berbeda dengan wanita tidak hamil yang umumnya diberi Doksisiklin 2×100 mg 7 hari, antibiotik anti-klamidia yang AMAN dan dianjurkan pada kehamilan adalah?',
    o: [
      'Tetrasiklin 7 hari',
      'Kloramfenikol 7 hari',
      'Levofloksasin 7 hari',
      'Doksisiklin 14 hari',
      'Azitromisin 1 g tunggal',
    ],
    c: 4,
    e: 'Doksisiklin/Tetrasiklin dan Fluorokuinolon dikontraindikasikan pada kehamilan; Azitromisin 1 g oral dosis tunggal merupakan lini pertama infeksi Chlamydia pada ibu hamil (dilakukan test-of-cure 4 minggu kemudian karena angka kegagalan lebih tinggi saat hamil).',
  },
  // 19
  {
    topic: 'Vaksinasi HPV (Pencegahan Primer Kanker Serviks & Kutil Kelamin)',
    v: 'Seorang remaja perempuan 13 tahun (dan perempuan muda 22 tahun yang belum menikah) datang bersama ibunya untuk vaksinasi pencegahan kanker serviks dan kondiloma akuminata. Vaksin HPV kuadrivalen (HPV 6, 11, 16, 18) atau nonavalen idealnya diberikan sebelum dimulainya aktivitas seksual. Bila vaksinasi dimulai pada usia < 15 tahun (anak kelas 5–6 SD program BIAS Indonesia), berapa dosis yang diperlukan?',
    o: [
      'Vaksin HPV hanya untuk pria berusia di atas 60 tahun',
      '2 dosis (< 15 thn), 3 dosis (≥ 15 thn)',
      'Wajib diberikan setelah kanker serviks stadium IV',
      'Harus diberikan 5 dosis ulang setiap tahunnya',
      'Cukup 1 dosis lalu bebas skrining seumur hidup',
    ],
    c: 1,
    e: 'Vaksin HPV paling efektif diberikan sebelum paparan seksual pertama (usia 9–14 tahun cukup 2 dosis; ≥ 15 tahun atau HIV/imunokompromais 3 dosis). Ingat: skrining kanker serviks berkala (IVA/Pap smear/HPV DNA) tetap wajib dilakukan meski sudah divaksin karena vaksin tidak mencakup 100% seluruh subtipe onkogenik.',
  },
  // 20
  {
    topic: 'Faktor Risiko & Pencegahan Infeksi Berulang Kandung Kemih/Vagina (Douching)',
    v: 'Seorang perempuan 29 tahun sering mengeluhkan vaginosis bakterialis berulang setiap 2 bulan sekali meskipun selalu sembuh setelah minum metronidazol dan pasangannya tetap setia. Dari anamnesis kebiasaan higienitas, ia ternyata rutin melakukan pembilasan dalam vagina ("vaginal douching") memakai cairan antiseptik/sabun wangi setiap habis haid dan habis berhubungan intim. Nasihat medis terpenting adalah?',
    o: [
      'Lakukan douching lebih sering memakai alkohol encer',
      'Gunakan tampon berpewangi setiap hari saat haid',
      'Konsumsi metronidazol 500 mg setiap hari selamanya',
      'Hentikan vaginal douching agar Lactobacillus pulih',
      'Ganti sabun pembersih vagina dengan pemutih cair',
    ],
    c: 3,
    e: 'Vaginal douching merusak ekosistem alami Lactobacillus vaginalis (penjaga pH asam normal 3,8–4,5), terbukti kuat meningkatkan kekambuhan vaginosis bakterialis, infeksi jamur, hingga risiko naiknya infeksi menjadi PID.',
  },
  // 21
  {
    topic: 'Syok Toksik Stafilokokus (Toxic Shock Syndrome / TSS) Terkait Tampon/Pascabedah',
    v: 'Perempuan 22 tahun yang menggunakan tampon vagina berdaya serap tinggi terlalu lama lupa mengganti selama > 18 jam (atau tampon kasa pascaoperasi) tiba-tiba mengalami demam sangat tinggi 40°C, muntah-diare cair, nyeri otot hebat, ruam kulit merah merata seperti terbakar matahari ("sunburn erythroderma") yang diikuti pengelupasan kulit telapak tangan-kaki 1–2 minggu kemudian, injeksi konjungtiva, bingung, dan TD anjlok 70/40 mmHg. Selain melepas tampon segera dan resusitasi cairan, kombinasi antibiotik pilihan untuk menekan produksi toksin superantigen TSST-1 Staphylococcus aureus adalah?',
    o: [
      'Asiklovir 5 × 200 mg selama 7 hari',
      'Metronidazol oral 2 × 500 mg saja',
      'Vankomisin + Klindamisin IV ± IVIG',
      'Amoksisilin oral 3 × 500 mg rawat jalan',
      'Flukonazol oral dosis tunggal 150 mg',
    ],
    c: 2,
    e: 'Toxic Shock Syndrome (TSST-1 S. aureus atau eksotoksin Streptococcus grup A) menimbulkan syok cepat dengan gagal multiorgan dan ruam difus; pelepasan sumber benda asing (tampon), resusitasi agresif, dan kombinasi bakterisidal + Klindamisin (penghambat sintesis toksin) sangat krusial.',
  },
  // 22
  {
    topic: 'Prosedur Diagnostik Koinfeksi IMS & Konseling Tes HIV',
    v: 'Seorang pasien perempuan muda baru saja terdiagnosis positif menderita salah satu Infeksi Menular Seksual (misalnya trikomoniasis, sifilis primer, gonore, atau ulkus mole). Menurut prinsip penatalaksanaan IMS komprehensif CDC/Kemenkes, pemeriksaan penapisan IMS lain yang WAJIB ditawarkan kepada pasien tersebut adalah?',
    o: [
      'Biopsi serviks langsung',
      'Foto polos abdomen tegak',
      'Cek profil lipid darah',
      'Pemeriksaan HSG segera',
      'Skrining HIV, sifilis & Hep B',
    ],
    c: 4,
    e: 'Kehadiran satu IMS (khususnya penyakit ulkus genital seperti sifilis, chancroid, dan herpes) sangat meningkatkan kerentanan penularan HIV; setiap pasien IMS wajib ditawari konseling dan tes HIV serta skrining sifilis/hepatitis B dan notifikasi pasangan.',
  },
  // 23
  {
    topic: 'Kegagalan Terapi Sifilis vs Infeksi Ulang (Pemantauan Titer RPR/VDRL)',
    v: 'Pasien sifilis primer/sekunder yang memiliki titer RPR awal 1:64 mendapat terapi Benzatin Penisilin G 2,4 juta IU IM secara tuntas. Pada kontrol evaluasi serologis bulan ke-6 pascaterapi, bagaimana kriteria keberhasilan penyembuhan sifilis pada tes nontreponemal (RPR/VDRL)?',
    o: [
      'Penurunan titer RPR ≥ 4× dalam 6–12 bulan',
      'Titer RPR naik menjadi 1:256',
      'Titer TPHA harus turun menjadi negatif dalam 1 minggu',
      'Cukup cek leukosit darah rutin',
      'Tidak perlu kontrol serologi lagi seumur hidup',
    ],
    c: 0,
    e: 'Tes treponemal (TPHA/TP-PA) umumnya tetap reaktif seumur hidup meski sudah sembuh ("serological scar"), sedangkan aktivitas penyakit dan respons terapi dipantau memakai titer kuantitatif nontreponemal (RPR/VDRL): respons adekuat ditandai turunnya titer ≥ 4 kali lipat dalam 6–12 bulan.',
  },
  // 24
  {
    topic: 'Kontrasepsi AKDR/IUD dan Risiko Penyakit Radang Panggul (PID)',
    v: 'Seorang perempuan pengguna AKDR/IUD selama 2 tahun mengalami PID ringan tanpa abses tubo-ovarium dan memulai pengobatan antibiotik lengkap Seftriakson IM + Doksisiklin + Metronidazol 14 hari. Terkait keberadaan AKDR/IUD di dalam rahim saat ini, rekomendasi CDC adalah?',
    o: [
      'Wajib cabut paksa AKDR pada menit ke-1 sebelum antibiotik',
      'Cabut AKDR segera lalu lanjutkan histerektomi total',
      'AKDR dipertahankan; beri antibiotik & pantau 48–72 jam',
      'Hentikan semua antibiotik selama AKDR masih terpasang',
      'Tambahkan AKDR kedua tanpa mengeluarkan yang lama',
    ],
    c: 2,
    e: 'Risiko PID akibat AKDR hanya sedikit meningkat dalam 20 hari pertama pascapemasangan (terkait flora serviks saat insersi); bila PID terjadi saat AKDR terpasang, pengobatan antibiotik dapat dimulai tanpa mencabut AKDR terlebih dahulu kecuali gagal membaik dalam 48–72 jam.',
  },
  // 25
  {
    topic: 'Aktinomikosis Pelvis pada Pengguna AKDR Lama',
    v: 'Perempuan 45 tahun memakai IUD plastik/tembaga yang lupa tidak pernah diganti atau dikontrol selama 14 tahun datang dengan nyeri panggul kronis, penurunan berat badan, massa padat infiltratif panggul yang awalnya dikira kanker ovarium ganas stadium lanjut, dan hasil Pap smear/biopsi menunjukkan koloni bakteri filamen Gram-positif anaerob membentuk granula belerang kuning ("sulfur granules"). Penyebab dan terapinya adalah?',
    o: [
      'Kanker ovarium; kemoterapi',
      'Tuberkulosis; OAT 6 bulan',
      'BV berat; metronidazol',
      'Aktinomikosis; cabut IUD',
      'Kandidiasis; flukonazol IV',
    ],
    c: 3,
    e: 'Actinomyces israelii adalah bakteri anaerob filamen Gram-positif yang dapat berkolonisasi pada penggunaan IUD jangka panjang dan menimbulkan massa abses/fibrotik panggul menyerupai keganasan dengan khas sulfur granules; sangat sensitif terhadap Penisilin/Amoksisilin jangka panjang.',
  },
  // 26
  {
    topic: 'Liken Sklerosus Vulva (Lichen Sclerosus)',
    v: 'Perempuan 62 tahun pascamenopause mengeluh gatal vulva kronis yang sangat mengganggu selama 1 tahun sehingga kulit labia tampak memutih pucat mengilap tipis keriput seperti kertas rokok atau perkamen ("cigarette-paper / porcelain-white plaques") membentuk pola angka 8 mengelilingi vulva dan anus, disertai penyempitan introitus vagina (hilangnya arsitektur labia minora). Selain risiko kecil berkembang menjadi karsinoma sel skuamosa vulva (~4–5% sehingga butuh biopsi bila ada area menebal/ulkus membandel!), terapi lini pertama paling efektif adalah?',
    o: [
      'Vulvektomi total langsung meski tanpa keganasan',
      'Krim antijamur klotrimazol digunakan seumur hidup',
      'Terapi hormon estrogen oral dosis tinggi harian',
      'Kortikosteroid topikal poten tapering & pantau',
      'Antibiotik siprofloksasin oral selama 6 minggu',
    ],
    c: 3,
    e: 'Lichen sclerosus vulva (dermatosis inflamasi kronis khas wanita pascamenopause atau prapubertas) membentuk plak putih pucat atrofi tipis berbentuk angka 8; terapi lini pertamanya kortikosteroid ultra-poten topikal (Clobetasol 0,05%) sambil memantau tanda transformasi SCC vulva.',
  },
  // 27
  {
    topic: 'Kandidiasis Vulvovaginalis Rekuren (RVVC)',
    v: 'Perempuan 31 tahun sehat (tes glukosa dan HIV negatif) mengalami 5 kali episode kandidiasis vulvovaginalis terbukti kultur dalam 1 tahun terakhir yang selalu kambuh 1–2 minggu setelah terapi dosis tunggal. Setelah memastikan bukan spesies non-albicans (mis. C. glabrata) dan bukan alergi/dermatitis, rejimen terapi supresif pemeliharaan jangka panjang yang dianjurkan adalah?',
    o: [
      'Induksi lalu Flukonazol 150 mg/minggu 6 bln',
      'Amfoterisin B intravena selama 3 bulan berturut',
      'Kortikosteroid oral dosis tinggi selama 6 bulan',
      'Flukonazol 150 mg tunggal berulang tanpa induksi',
      'Metronidazol oral 2 × 500 mg selama 6 bulan penuh',
    ],
    c: 0,
    e: 'Recurrent VVC (≥ 3–4 episode simtomatik terkonfirmasi dalam 1 tahun) membutuhkan induksi azol dilanjutkan dosis supresif Flukonazol 150 mg 1×/minggu selama 6 bulan (dan singkirkan DM atau spesies Candida resisten flukonazol seperti C. glabrata).',
  },
  // 28
  {
    topic: 'Vaginitis Deskuamatif Inflamatorik (DIV) vs Benda Asing Vagina Anak',
    v: 'Anak perempuan usia 5 tahun dibawa ibunya karena mengalami keputihan cair berbau sangat busuk disertai bercak kecokelatan-darah dari vagina sejak 1 minggu terakhir, tanpa riwayat demam. Penyebab paling sering keluhan keluar cairan vagina berbau busuk bercampur darah pada anak perempuan prapubertas yang wajib diperiksa hati-hati adalah?',
    o: [
      'Karsinoma sel skuamosa serviks',
      'Benda asing tertinggal di vagina',
      'Endometriosis pelvik stadium berat',
      'Pubertas prekoks dengan menarke dini',
      'Kista kelenjar Bartholin ganas',
    ],
    c: 1,
    e: 'Keputihan berbau busuk persisten sering bercampur darah pada anak prapubertas paling sering disebabkan benda asing intravagina (gulungan tisu toilet) yang dievakuasi dengan irigasi salin lembut atau vaginoskopi pediatrik, sambil tetap waspada kemungkinan IMS/pelecehan seksual anak.',
  },
  // 29
  {
    topic: 'Pencegahan Kekambuhan & Edukasi Umum Infeksi Saluran Reproduksi',
    v: 'Seorang pasien perempuan yang baru sembuh dari trikomoniasis dan servisitis klamidia datang kontrol. Manakah nasihat edukasi pencegahan sekunder yang paling tepat agar tidak terjadi infeksi berulang ("ping-pong phenomenon")?',
    o: [
      'Obati pasangan, tunda hubungan 7 hari, kondom & tes 3 bln',
      'Hanya pasien wanita yang minum obat, pasangan tidak perlu',
      'Tidak perlu memakai kondom saat berganti pasangan baru',
      'Lakukan vaginal douching antiseptik tiap usai berhubungan',
      'Simpan dan minum sisa antibiotik bila keluhan kambuh',
    ],
    c: 0,
    e: 'Mayoritas infeksi klamidia/gonore/trikomoniasis pada pria atau wanita bersifat asimtomatik; mengobati hanya satu pihak menyebabkan reinfeksi berulang (fenomena ping-pong), sehingga terapi pasangan dan tes ulang ~3 bulan kemudian sangat penting.',
  },
  // 30
  {
    topic: 'Vaksinasi & Uji TPHA vs RPR pada Sifilis Kongenital / Dewasa',
    v: 'Pasangan laki-laki pasien sifilis primer baru saja datang ke poli atas anjuran notifikasi pasangan setelah berhubungan seksual tanpa kondom 2 minggu lalu. Pada pemeriksaan fisik hari ini belum ada luka dan tes RPR darah hari ini masih negatif (kemungkinan masih dalam masa inkubasi 10–90 hari). Sikap dokter yang benar menurut pedoman CDC untuk kontak seksual dalam 90 hari terakhir dari pasien sifilis dini adalah?',
    o: [
      'Tunggu 6 bulan baru diobati bila muncul ruam kulit',
      'Terapi presumtif Benzatin Penisilin G IM',
      'Pulangkan tanpa terapi karena hasil RPR masih negatif',
      'Berikan metronidazol 2 gram oral dosis tunggal',
      'Berikan asiklovir oral 5 × 200 mg selama 5 hari',
    ],
    c: 1,
    e: 'Kontak seksual dalam 90 hari terakhir dengan penderita sifilis primer, sekunder, atau laten dini berpotensi terinfeksi dalam jendela seronegatif sehingga wajib diobati secara presumtif dengan Benzatin Penisilin G 2,4 juta IU IM dosis tunggal segera.',
  },
  // 31
  {
    topic: 'Sifilis Laten Dini vs Sifilis Laten Lanjut (Regimen Benzatin Penisilin G)',
    v: 'Perempuan 28 tahun tanpa gejala klinis saat ini menjalani skrining pranikah dan didapati RPR reaktif 1:16 serta TPHA positif, tidak memiliki dokumentasi tes negatif dalam 1 tahun terakhir (durasi infeksi tidak diketahui / > 1 tahun). Regimen Benzatin Penisilin G yang tepat untuk Sifilis Laten Lanjut atau durasi tak diketahui adalah?',
    o: [
      'Metronidazol 2 gram oral dosis tunggal satu kali',
      'Benzatin Penisilin G 2,4 juta IU IM dosis tunggal',
      'Benzatin Penisilin G 3× dosis mingguan',
      'Sefiksim 400 mg oral dosis tunggal satu kali saja',
      'Flukonazol 150 mg oral dosis tunggal satu kali',
    ],
    c: 2,
    e: 'Sifilis primer, sekunder, dan laten dini (< 1 tahun) diterapi Benzatin Penisilin G 2,4 juta IU IM dosis tunggal; sedangkan Sifilis laten lanjut (> 1 tahun) atau durasi tak diketahui serta sifilis tersier non-neuro membutuhkan 3 dosis mingguan (total 7,2 juta IU).',
  },
  // 32
  {
    topic: 'Servisitis Klamidia vs Gonore: Regimen Terapi Dual Empiris (WHO/CDC/Kemenkes)',
    v: 'Perempuan 25 tahun datang dengan keputihan mukopurulen kental keluar dari ostium serviks, nyeri perut bawah ringan, dan serviks rapuh mudah berdarah saat swab. Pada pewarnaan Gram sekret endoserviks ditemukan diplokokus Gram-negatif intraseluler (Neisseria gonorrhoeae). Karena tingkat koinfeksi Chlamydia trachomatis sangat tinggi, terapi kombinasi dosis tunggal/singkat yang paling tepat adalah?',
    o: [
      'Sefiksim 400 mg oral tunggal tanpa terapi klamidia',
      'Metronidazol 2 gram oral tunggal + Nistatin ovula',
      'Seftriakson 500 mg IM + Doksisiklin 7 hari',
      'Asiklovir 5 × 200 mg oral selama 7 hari penuh',
      'Penisilin G prokain injeksi IM dosis tunggal saja',
    ],
    c: 2,
    e: 'Setiap gonore serviks wajib diberikan terapi ganda (atau doksisiklin 7 hari setelah gonore diobati seftriakson) untuk menuntaskan koinfeksi klamidia yang kerap menyertai dan mengatasi resistensi fluorokuinolon.',
  },
  // 33
  {
    topic: 'Tanda Bahaya Abses Tubo-Ovarium (TOA) Ruptur (Kegawatan Ginekologi)',
    v: 'Perempuan 29 tahun yang sedang dirawat hari ke-2 karena Penyakit Radang Panggul (PID) dan massa adneksa kiri 7 cm mendadak mengeluh nyeri perut hebat di seluruh lapang perut, demam 39,8°C, takikardia 136 ×/menit, TD turun 75/45 mmHg, perut teraba keras seperti papan (defans muskuler difus), dan bising usus menghilang. Komplikasi fatal dan tindakan emergensi yang harus dilakukan adalah?',
    o: [
      'Lakukan kuretase endometrium tajam di ruang tindakan',
      'Lakukan pemijatan perut hangat di ruang perawatan',
      'Segera pasang AKDR tembaga di poliklinik kebidanan',
      'Tunggu respons antibiotik oral selama 5 hari lagi',
      'Ruptur TOA memicu peritonitis & syok septik',
    ],
    c: 4,
    e: 'Ruptur TOA adalah kegawatdaruratan bedah-ginekologi dengan mortalitas tinggi akibat syok septik dan peritonitis difus; intervensi pembedahan segera + resusitasi + antibiotik IV mutlak dilakukan.',
  },
  // 34
  {
    topic: 'Limfogranuloma Venereum (LGV) — Chlamydia trachomatis L1-L3 ("Groove Sign")',
    v: 'Laki-laki 30 tahun datang dengan pembengkakan kelenjar getah bening lipat paha (bubo inguinal) besar yang sangat nyeri dan memanjang di atas maupun di bawah ligamentum inguinale sehingga membentuk cekungan parit khas ("sign of groove"), didahului luka kecil tidak nyeri di genitalia 3 minggu lalu yang sudah sembuh sendiri. Etiologi penyakit IMS ini adalah?',
    o: [
      'Herpes simpleks tipe 1',
      'Human papillomavirus 6',
      'Chlamydia trachomatis L1–L3',
      'Klebsiella granulomatis',
      'Haemophilus ducreyi',
    ],
    c: 2,
    e: 'LGV (C. trachomatis serotipe L1–L3) khas menunjukkan ulkus primer kecil tak nyeri yang cepat hilang diikuti limfadenopati inguinal-femoral berkonfluensi dengan lekukan ligamentum Poupart ("groove sign") dan diterapi Doksisiklin 21 hari.',
  },
  // 35
  {
    topic: 'Granuloma Inguinale (Donovanosis) — Donovan Bodies',
    v: 'Pasien dari daerah tropis datang dengan ulkus genital kronis yang membesar progresif berwarna merah daging segar ("beefy red ulcer"), tepi bergulung bergranulasi, TIDAK nyeri sama sekali, SANGAT mudah berdarah saat disentuh, dan UNIKNYA tanpa disertai pembesaran KGB inguinal bermakna (pseudobubo subkutan). Biopsi kerokan tepi ulkus memperlihatkan badan inklusi intraseluler makrofag ("Donovan bodies" menyerupai peniti tertutup). Penyebabnya adalah?',
    o: [
      'Trichomonas vaginalis',
      'Treponema pallidum',
      'Candida glabrata',
      'Klebsiella granulomatis',
      'Haemophilus ducreyi',
    ],
    c: 3,
    e: 'Donovanosis memberi gambaran khas ulkus "beefy red" tak nyeri, sangat vaskular mudah berdarah, tanpa limfadenopati sejati, dan ditemukannya Donovan bodies dalam makrofag; lini pertama WHO/CDC adalah Azitromisin 1 g/minggu atau 500 mg/hari selama ≥ 3 minggu.',
  },
  // 36
  {
    topic: 'Vaginosis Bakterialis pada Ibu Hamil: Risiko Obstetri & Terapi Aman',
    v: 'Ibu hamil usia kehamilan 18 minggu datang dengan keluhan keputihan homogen putih keabuan encer berbau amis terutama setelah berhubungan seksual; tes amin (whiff test) positif dan di apusan basah tampak "clue cells" (> 20%). Selain mengobati keluhan, mengapa BV simtomatik pada ibu hamil perlu diterapi dengan Metronidazol atau Klindamisin oral?',
    o: [
      'Tidak boleh diterapi antibiotik selama kehamilan',
      'Mencegah terjadinya kelainan kromosom Down',
      'Mencegah preeklampsia berat dalam waktu 1 jam',
      'Cegah KPD/prematur; beri Metronidazol',
      'Mencegah kehamilan ektopik di usia 18 minggu',
    ],
    c: 3,
    e: 'BV selama kehamilan berhubungan kuat dengan persalinan preterm dan KPD/infeksi intrauterin. Metronidazol oral 2×500 mg 7 hari atau Klindamisin oral 2×300 mg 7 hari dianjurkan untuk ibu hamil bergejala.',
  },
  // 37
  {
    topic: 'Kista Bartholin vs Abses Bartholin: Marsupialisasi vs Word Catheter',
    v: 'Perempuan 26 tahun mengeluh benjolan sangat nyeri berdenyut di bibir kemaluan sisi kanan bagian bawah (arah jam 7–8 introitus vagina) sehingga tidak bisa duduk maupun berjalan. Pemeriksaan menunjukkan massa ukuran 4 cm merah, hangat, sangat nyeri tekan, dan berfluktuasi. Tindakan definitif paling tepat selain antibiotik bila ada selulitis/risiko IMS adalah?',
    o: [
      'Insisi drainase + kateter Word/marsupialisasi',
      'Lakukan histerektomi total lewat jalur abdomen',
      'Kompres es saja lalu pulangkan tanpa drainase',
      'Cukup aspirasi jarum sekali tanpa pasang drainase',
      'Lakukan kuretase endoserviks di ruang tindakan',
    ],
    c: 0,
    e: 'Insisi sederhana atau aspirasi jarum saja pada abses kelenjar Bartholin hampir selalu kambuh karena luka menutup kembali. Pemasangan kateter Word (4 minggu) atau marsupialisasi mempertahankan saluran drainase paten.',
  },
  // 38
  {
    topic: 'Vagina Discharge pada Anak Prapubertas (Vulvovaginitis Anak vs Benda Asing)',
    v: 'Anak perempuan usia 5 tahun dibawa ibunya karena celana dalam sering bernoda sekret kecokelatan-kehijauan berbau SANGAT BUSUK dan kadang bercak darah sejak 2 minggu, tanpa riwayat demam. Pada inspeksi vulva tampak eritema ringan introitus. Selain mengevaluasi kemungkinan pelecehan seksual (bila ada kecurigaan IMS!), penyebab lokal mekanik tersering keputihan berdarah berbau busuk menetap pada anak prapubertas adalah?',
    o: [
      'Mioma uteri submukosum',
      'Karsinoma serviks stadium lanjut',
      'Benda asing intravagina',
      'Endometriosis pelvis',
      'Menopause dini',
    ],
    c: 2,
    e: 'Keputihan purulen campur darah dan sangat bau busuk yang persisten pada anak kecil paling klasik disebabkan oleh benda asing vagina (tersering serpihan kertas tisu toilet). Irigasi lembut hangat atau vaginoskopi mengeluarkan benda asing akan menyembuhkan keluhan seketika.',
  },
  // 39
  {
    topic: 'Vulvovaginitis Iritatif / Alergi vs Lichen Planus Erosif',
    v: 'Perempuan 49 tahun mengeluh gatal kronis vulva, rasa terbakar hebat, kulit labia minora tampak pucat putih mengkilap tipis berkerut seperti kertas perkamen ("cigarette paper skin"), terjadi fusi/penyatuan labia minora dan hilangnya arsitektur klitoris membentuk pola angka 8 di sekitar vulva dan anus. Terapi lini pertama baku emas untuk menghentikan progresivitas jaringan parut serta menekan risiko karsinoma sel skuamosa vulva adalah?',
    o: [
      'Steroid topikal poten',
      'Antibiotik doksisiklin',
      'Operasi histerektomi',
      'Sabun antiseptik pemutih',
      'Antijamur flukonazol',
    ],
    c: 0,
    e: 'Liken sklerosus vulva ditandai plak putih atrofik "cigarette paper" dengan hilangnya labia minora/klitoris dan distribusi figur-8 perianal-vulva, berisiko ~4–5% berubah menjadi KSS vulva. Terapi standar adalah salep kortikosteroid superpoten (Clobetasol 0,05%).',
  },
  // 40
  {
    topic: 'Herpes Genitalis Primer vs Supresi Akhir Kehamilan (ACOG)',
    v: 'Perempuan hamil G1P0A0 mengalami episode pertama Herpes Genitalis (HSV-2 terkonfirmasi PCR) pada usia kehamilan 22 minggu dan telah diterapi asiklovir hingga lesi sembuh total. Untuk menurunkan risiko reaktivasi lesi aktif atau viral shedding subklinis menjelang persalinan sehingga ibu dapat bersalin normal tanpa Seksio Sesarea, mulai usia kehamilan berapa profilaksis supresif Asiklovir/Valasiklovir oral diberikan?',
    o: [
      'Hanya 1 jam sebelum bayi lahir',
      'Berikan krim kortikosteroid di usia 36 minggu',
      'Sejak usia kehamilan 4 minggu tanpa henti',
      'Tidak perlu profilaksis; wajib SC pada semua wanita riwayat HSV walau tanpa lesi aktif',
      'Mulai usia kehamilan 36 minggu hingga saat persalinan',
    ],
    c: 4,
    e: 'Semua ibu hamil dengan riwayat herpes genitalis rekuren maupun infeksi primer selama kehamilan direkomendasikan mendapat terapi supresif asiklovir/valasiklovir sejak usia gestasi 36 minggu sampai persalinan; SC hanya diindikasikan bila masih ada lesi aktif atau gejala prodromal saat inpartu.',
  },
  // 41
  {
    topic: 'Klasifikasi Lesi Pra-Kanker Serviks (HSIL / CIN 2–3) dan Tes Inspeksi Visual Asam Asetat (IVA)',
    v: 'Seorang perempuan 34 tahun mengikuti program skrining kanker serviks di puskesmas dengan metode IVA (aplikasi asam asetat 3–5% selama 1 menit). Tampak bercak putih pekat berbatas tegas ("acetowhite lesion") pada zona transformasi dekat sambungan skuamokolumnar berukuran < 75% porsio dan seluruh tepinya terlihat jelas (tanpa masuk jauh ke kanalis endoserviks dan tidak rapuh curiga kanker invasif). Tindakan "See and Treat" di fasilitas primer/sekunder adalah?',
    o: [
      'Berikan antibiotik metronidazol lalu pulang tanpa tindakan',
      'Krioterapi atau Thermal Ablation pada kunjungan yang sama',
      'Langsung histerektomi radikal di tempat',
      'Vaksinasi HPV sebagai obat penghilang lesi yang sudah ada',
      'Pasang tampon Bellocq',
    ],
    c: 1,
    e: 'Pendekatan Single-Visit ("See and Treat") WHO/Kemenkes untuk skrining IVA positif tanpa kecurigaan kanker invasif dan memenuhi kriteria (lesi < 75% ektoserviks, SSK terlihat seluruhnya, tidak masuk endoserviks) langsung ditatalaksana dengan Krioterapi atau Thermal Ablation.',
  },
  // 42
  {
    topic: 'Ulkus Mole (Chancroid) vs Herpes vs Sifilis: Uji Mikrobiologi Khas',
    v: 'Laki-laki 27 tahun memiliki dua ulkus genital sangat nyeri, dasar kotor kekuningan mudah berdarah, tepi bergaung tidak rata dan lunak (tidak ada indurasi keras), disertai pembesaran KGB inguinal unilateral sangat nyeri yang mulai berfluktuasi (supurasi bubo). Pada pewarnaan Gram kerokan dasar ulkus tampak kokobasil Gram-negatif berderet memanjang seperti gerombolan kawanan ikan ("school of fish / railroad track"). Diagnosis dan terapi pilihan?',
    o: [
      'Sifilis primer',
      'Ulkus mole',
      'LGV',
      'Donovanosis',
      'Herpes genitalis',
    ],
    c: 1,
    e: 'Chancroid (H. ducreyi): ulkus lunak nyeri dengan dasar kotor dan tepi bergaung, bubo inguinal nyeri yang mudah pecah suppuratif, serta gambaran mikroskopis "school of fish". Terapi tunggal efektif: Azitromisin 1 g oral atau Seftriakson 250 mg IM.',
  },
  // 43
  {
    topic: 'Terapi Kondiloma Akuminata pada Ibu Hamil',
    v: 'Ibu hamil usia kehamilan 20 minggu datang dengan benjolan multipel bertangkai berjonjot seperti jengger ayam/kembang kol di daerah labia mayora dan perineum. Pasien meminta obat oles untuk di rumah. Mengapa Podofilin / Podofilotoksin dan Imiquimod TIDAK aman diberikan pada kehamilan, dan apakah terapi aman untuk kutil kelamin selama hamil?',
    o: [
      'Podofilin aman selama hamil; cukup oles tiap hari',
      'Oleskan salep klobetasol poten setiap jam sekali',
      'Podofilin teratogenik; pilih TCA/krio',
      'Wajib seksio sesarea meski kutil kecil tak menyumbat',
      'Berikan terapi metotreksat sistemik dosis tunggal',
    ],
    c: 2,
    e: 'Podofilin/podofiloks dan sinekatekin/imiquimod tidak direkomendasikan selama kehamilan (teratogenik/data keamanan tak cukup). Gunakan krioterapi atau larutan TCA 80–90% oleh dokter, atau eksisi bedah. SC pada kondiloma hanya jika massa raksasa menyumbat jalan lahir atau berisiko laserasi-perdarahan hebat.',
  },
  // 44
  {
    topic: 'Penularan Vertikal HSV Neonatal: Risiko Tertinggi pada Infeksi Primer Saat Persalinan',
    v: 'Manakah kondisi ibu bersalin dengan Herpes Simpleks Genitalis yang membawa risiko PENULARAN NEONATAL PALING TINGGI (mencapai ~30–50%) ke bayinya bila dilahirkan secara pervaginam?',
    o: [
      'Kandidiasis vulvovaginalis saat pembukaan 5 cm',
      'Infeksi HSV primer trimester III berlesi aktif',
      'Vaginosis bakterialis asimtomatik di trimester II',
      'Riwayat HSV 5 tahun lalu tanpa lesi aktif saat lahir',
      'Kutil kelamin kecil akibat HPV-6 pada area paha luar',
    ],
    c: 1,
    e: 'Ibu dengan infeksi HSV primer di akhir trimester III memiliki viral load servikovaginal sangat tinggi dan BELUM memiliki antibodi IgG protektif untuk ditransfer ke janin, sehingga transmisi vertikal mencapai 30–50% (dibanding < 1–3% pada HSV rekuren!). Wajib SC bila ada lesi aktif/prodromal saat persalinan.',
  },
  // 45
  {
    topic: 'Sindrom Fitz-Hugh-Curtis (Perihepatitis Terkait PID)',
    v: 'Perempuan 23 tahun yang memiliki keluhan keputihan mukopurulen dan nyeri perut bawah sejak 1 minggu (PID akibat klamidia/gonore) datang ke IGD mengeluh nyeri tajam mendadak di perut kuadran KANAN ATAS (seperti kolesistitis!) terutama saat menarik napas dalam atau bergerak, namun USG kantung empedu normal dan tes fungsi hati hanya naik minimal. Gambaran laparoskopi menunjukkan perlekatan fibrosa seperti senar biola ("violin-string adhesions") antara kapsul Glisson hati dan peritoneum parietal. Kondisi ini disebut?',
    o: [
      'Sindrom Asherman',
      'Sindrom Meigs',
      'Sindrom Fitz-Hugh-Curtis',
      'Sindrom Sheehan',
      'Sindrom Rokitansky',
    ],
    c: 2,
    e: 'Fitz-Hugh-Curtis syndrome terjadi pada ~5–15% kasus PID akibat penyebaran klamidia/gonore sepanjang sulkus parakolika kanan ke kapsul hati, menimbulkan nyeri RUQ pleuritik menyerupai kolik bilier/kolesistitis serta perlengketan "violin-string"; diterapi dengan regimen standar PID.',
  },
  // 46
  {
    topic: 'Vaksinasi HPV: Target Usia, Jumlah Dosis (WHO/CDC), dan Jenis Kanker Tercegah',
    v: 'Seorang ibu membawa anak perempuannya yang sehat berusia 11 tahun untuk vaksinasi HPV guna mencegah kanker serviks. Menurut pedoman terbaru CDC dan WHO (untuk anak usia 9–14 tahun imunokompeten yang belum aktif secara seksual), berapa jadwal jumlah dosis vaksin HPV standar yang direkomendasikan di praktik klinis Indonesia/CDC vs individu usia ≥ 15 tahun?',
    o: [
      'Vaksin HPV hanya berfungsi mencegah penyakit sifilis',
      'Usia 9–14 tahun 2 dosis; ≥ 15 tahun 3 dosis',
      'Hanya boleh diberikan setelah menikah usia 30 tahun',
      'Anak usia 11 tahun wajib mendapat 4 dosis tiap minggu',
      'Harus diberikan 5 dosis setiap tahun sampai menopause',
    ],
    c: 1,
    e: 'Respons imun anak usia 9–14 tahun sangat kuat sehingga cukup 2 dosis (0 dan 6–12 bulan; dan program BIAS Indonesia mengadopsi 2 dosis SD kelas 5 & 6), sedangkan remaja ≥ 15 tahun hingga 26 tahun (dan pasien HIV/imunokompromais) memerlukan 3 dosis.',
  },
  // 47
  {
    topic: 'Aktinomikosis Pelvis Terkait Penggunaan IUD Jangka Panjang',
    v: 'Perempuan 46 tahun menggunakan AKDR/IUD yang sama tanpa pernah kontrol atau diganti selama 14 tahun datang dengan keluhan demam subfebris, penurunan berat badan, nyeri perut bawah kronis, massa adneksa keras terfiksasi menyerupai keganasan ovarium lanjut, dan hasil apusan Pap menunjukkan struktur filamentosa bercabang berkelompok seperti "sulfur granules". Mikroorganisme penyebab dan terapinya?',
    o: [
      'Actinomyces israelii',
      'HPV-16',
      'Neisseria gonorrhoeae',
      'Candida albicans',
      'Trichomonas vaginalis',
    ],
    c: 0,
    e: 'Actinomyces israelii (bakteri anaerob Gram-positif berfilamen) sering berkolonisasi pada IUD terpasang lama tanpa diganti; bila menimbulkan massa infiltratif pelvis menyerupai tumor ganas dengan abses kronis, terapi utamanya pelepasan IUD dan antibiotik beta-laktam (penisilin/amoksisilin) jangka panjang.',
  },
  // 48
  {
    topic: 'Pendekatan Sindromik Duh Tubuh Vagina vs Duh Tubuh Serviks (Kemenkes/WHO)',
    v: 'Di puskesmas tanpa mikroskop memadai, seorang perempuan berusia 24 tahun belum pernah melahirkan datang mengeluh keputihan kental kuning-hijau sejak 5 hari disertai nyeri perut bawah ringan dan nyeri saat koitus; pemeriksaan inspekulo tidak tersedia atau hanya terlihat sekret mukopurulen keluar dari os serviks dengan faktor risiko IMS tinggi (pasangan baru). Pada pendekatan sindromik duh tubuh vagina dengan kecurigaan SERVISITIS + VAGINITIS sekaligus, antibiotik sindromik lengkap mencakup?',
    o: [
      'Hanya nistatin ovula tunggal',
      'Hanya asiklovir 5 hari',
      'Hanya amoksisilin 3 hari',
      'Hanya vitamin C',
      'Terapi kombinasi Gonore, Klamidia & BV',
    ],
    c: 4,
    e: 'Bila tidak ada fasilitas laboratorium untuk membedakan etiologi dan ada risiko servisitis/IMS, terapi sindromik menyeluruh mencakup agen anti-gonore, anti-klamidia, dan anti-trikomonas/BV (+ anti-kandida hanya bila keluhan gatal/keputihan bergumpal khas).',
  },
  // 49
  {
    topic: 'Pencegahan Kekambuhan Kandidiasis Vulvovaginalis Rekuren (RVVC)',
    v: 'Perempuan 32 tahun penderita diabetes melitus tipe 2 mengalami serangan keputihan gatal bergumpal seperti keju hancur (terkonfirmasi Candida albicans di kultur) untuk ke-5 kalinya dalam 12 bulan terakhir (RVVC: ≥ 3–4 episode/tahun). Selain kontrol ketat gula darah (HbA1c) dan menghentikan kebiasaan memakai pakaian dalam sintetis ketat/douching, rejimen terapi supresif standar untuk RVVC adalah?',
    o: [
      'Doksisiklin 2×100 mg oral selama 6 bulan penuh',
      'Salep kortikosteroid klobetasol selama 6 bulan',
      'Metronidazol oral setiap hari selama 1 tahun',
      'Induksi 3× Flukonazol lalu mingguan 6 bln',
      'Tindakan operasi pengangkatan rahim total',
    ],
    c: 3,
    e: 'Recurrent Vulvovaginal Candidiasis (≥ 3–4 episode/tahun) membutuhkan terapi induksi flukonazol 3 dosis (hari 1, 4, 7) dilanjutkan flukonazol pemeliharaan 150 mg seminggu sekali selama 6 bulan, sambil menyingkirkan Candida non-albicans (seperti C. glabrata yang resisten azol) dan kontrol DM.',
  },
  // 50
  {
    topic: 'Skrining HIV & Konseling Penapisan Infeksi Menular Seksual Terintegrasi',
    v: 'Seorang laki-laki dan perempuan datang dengan diagnosis baru ulkus genitalis (sifilis/herpes) dan kondiloma akuminata. Mengapa pedoman nasional maupun WHO menekankan pentingnya menawarkan skrining HIV, sifilis, dan hepatitis B kepada SEMUA pasien yang datang dengan infeksi menular seksual (IMS) lainnya?',
    o: [
      'Agar seluruh pasien IMS selalu dirawat inap 14 hari',
      'Luka IMS naikkan akuisisi HIV 2–5 kali lipat',
      'Tes HIV langsung menggantikan vaksinasi HPV',
      'Pemeriksaan HIV otomatis menyembuhkan sifilis primer',
      'Antibiotik penisilin hanya bekerja sesudah tes HIV',
    ],
    c: 1,
    e: 'Infeksi menular seksual ulseratif maupun non-ulseratif merusak barier epitel mukosa dan menarik sel limfosit CD4+ ke area inflamasi, melipatgandakan kerentanan transmisi HIV; oleh karena itu setiap kasus IMS merupakan kesempatan krusial untuk penawaran tes HIV (PITC), sifilis, dan hepatitis B serta notifikasi pasangan.',
  },
];

export const OBSGYN2_P2_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `obsgyn2-p2-${String(idx + 1).padStart(2, '0')}`,
  department: `Obsgyn 2 (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
