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
    topic: 'Urologi',
    v: 'Laki-laki 68 tahun datang dengan keluhan sulit memulai BAK, pancaran urin melemah, menetes di akhir BAK (terminal dribbling), dan sering terbangun malam hari untuk berkemih sejak 1 tahun. Pada colok dubur teraba prostat membesar simetris, kenyal, permukaan rata, polus atas tidak teraba, dan tidak nyeri tekan. Terapi awal untuk merelaksasi otot polos prostat adalah?',
    o: [
      'Tamsulosin',
      'Finasterid',
      'Furosemid',
      'Siprofloksasin 14 hari',
      'Oksibutinin',
    ],
    c: 0,
    e: 'Gejala LUTS dengan prostat membesar kenyal dan rata merupakan Benign Prostatic Hyperplasia (BPH). Alpha-1 blocker selektif (tamsulosin) memberikan perbaikan gejala cepat dengan merelaksasi otot polos leher buli dan prostat.',
  },
  // 2
  {
    topic: 'Urologi',
    v: 'Laki-laki 72 tahun penderita BPH memiliki volume prostat sangat besar (65 mL) dan kadar PSA 2,1 ng/mL. Obat golongan 5-alpha reductase inhibitor manakah yang dapat mengecilkan ukuran prostat secara bertahap sekaligus menurunkan risiko retensi urin akut?',
    o: [
      'Tolterodin',
      'Dutasterid',
      'Terazosin',
      'Spironolakton',
      'Tadalafil',
    ],
    c: 1,
    e: 'Penghambat 5-alfa reduktase (finasterid/dutasterid) menghambat konversi testosteron menjadi DHT sehingga mengecilkan volume prostat > 30–40 gram dalam 3–6 bulan.',
  },
  // 3
  {
    topic: 'Urologi',
    v: 'Laki-laki 42 tahun datang dengan nyeri pinggang kanan hebat hilang-timbul (kolik) yang menjalar ke lipat paha kanan dan skrotum sejak 3 jam lalu, disertai mual dan nyeri ketok CVA kanan positif. Urinalisis menunjukkan eritrosit penuh tanpa leukosituria. Lokasi batu paling mungkin saat nyeri menjalar ke skrotum adalah?',
    o: [
      'Uretra pars bulbosa',
      'Korteks ginjal',
      'Kaliks superior ginjal',
      'Ureterovesical junction',
      'Prostat',
    ],
    c: 3,
    e: 'Nyeri kolik pinggang yang menjalar ke area inguinal, skrotum, atau labia mayora menandakan batu sudah turun ke ureter tengah/distal atau mendekati UVJ.',
  },
  // 4
  {
    topic: 'Urologi',
    v: 'Laki-laki 16 tahun tiba-tiba terbangun dari tidur pukul 04.00 dengan nyeri skrotum kiri sangat hebat dan mual muntah tanpa demam. Testis kiri tampak lebih tinggi, posisi melintang (bell-clapper), refleks kremaster kiri negatif, dan elevasi skrotum tidak mengurangi nyeri (Prehn sign negatif). Tindakan paling menentukan untuk menyelamatkan testis adalah?',
    o: [
      'Biopsi testis',
      'Detorsi manual diikuti orkidopeksi bedah segera',
      'Aspirasi cairan skrotum',
      'Kompres es dan tirah baring 7 hari',
      'Berikan antibiotik seftriakson dan pulangkan',
    ],
    c: 1,
    e: 'Nyeri skrotum akut mendadak, letak tinggi/horizontal, refleks kremaster (-), dan Prehn sign (-) khas Torsio Testis; butuh detorsi dan eksplorasi/orkidopeksi bilateral cito dalam 6 jam.',
  },
  // 5
  {
    topic: 'Urologi',
    v: 'Laki-laki 26 tahun datang dengan nyeri skrotum kanan progresif sejak 3 hari disertai demam 38,5°C dan nyeri saat berkemih. Skrotum kanan tampak membengkak, merah, refleks kremaster (+), dan nyeri berkurang saat skrotum diangkat ke atas (Prehn sign positif). Diagnosis dan etiologi tersering pada usia muda aktif seksual adalah?',
    o: [
      'Varikokel; insufisiensi katup vena',
      'Hidrokel; sumbatan limfatik',
      'Epididimo-orkitis; gonore/klamidia',
      'Torsio testis; kelainan anatomis',
      'Spermatokel; trauma',
    ],
    c: 2,
    e: 'Onset bertahap dengan demam, disuria, refleks kremaster utuh, dan Prehn sign (+) merupakan epididimo-orkitis; pada pria < 35 tahun paling sering akibat IMS (Chlamydia/Gonore).',
  },
  // 6
  {
    topic: 'Urologi',
    v: 'Laki-laki 24 tahun memeriksakan kesuburan setelah 2 tahun menikah belum punya anak. Pada inspeksi dan palpasi skrotum kiri saat pasien berdiri dan mengejan (Valsalva) teraba massa berkelok-kelok seperti kantong cacing (bag of worms) di atas testis kiri. Mengapa kondisi ini lebih sering terjadi di sisi kiri?',
    o: [
      'Karena duktus deferens kiri lebih pendek',
      'Karena tekanan arteri iliaka kanan',
      'Vena spermatika kiri bermuara tegak lurus',
      'Karena arteri testikularis kiri tidak ada',
      'Karena testis kiri lebih besar dua kali lipat',
    ],
    c: 2,
    e: 'Varikokel 85–90% terjadi di sisi kiri karena vena testikularis kiri bermuara tegak lurus ke vena renalis kiri (tekanan hidrostatik lebih tinggi dan efek nutcracker), mengganggu spermatogenesis.',
  },
  // 7
  {
    topic: 'Urologi',
    v: 'Bayi laki-laki 4 bulan dibawa karena skrotum kanan tampak membesar terutama saat menangis dan mengecil saat tidur tenang. Pada pemeriksaan transiluminasi, skrotum kanan memancarkan cahaya merah merata (transiluminasi positif). Diagnosis yang paling tepat?',
    o: [
      'Hernia inguinalis inkarserata',
      'Torsio apendiks testis',
      'Varikokel kongenital',
      'Seminoma testis',
      'Hidrokel komunikans',
    ],
    c: 4,
    e: 'Massa kistik skrotum tidak nyeri yang membesar saat menangis/mengedan (variabel) dengan tes transiluminasi positif menandakan hidrokel komunikans.',
  },
  // 8
  {
    topic: 'Urologi',
    v: 'Anak laki-laki 5 tahun datang karena saat BAK ujung penis menggelembung seperti balon (ballooning) dan pancaran urin kecil. Pada pemeriksaan, kulit preputium tidak dapat ditarik ke belakang melewati glans penis dan tampak cincin fibrotik sempit di ujung preputium tanpa kemerahan akut. Diagnosisnya?',
    o: [
      'Fimosis',
      'Balanopostitis ulseratif',
      'Hipospadia',
      'Parafimosis',
      'Epispadia',
    ],
    c: 0,
    e: 'Preputium yang tidak dapat diretraksi ke proksimal melewati glans penis dengan menggelembung saat miksi adalah fimosis (tata laksana: kortikosteroid topikal atau sirkumsisi elektif).',
  },
  // 9
  {
    topic: 'Urologi',
    v: 'Anak laki-laki 7 tahun dibawa ke IGD karena ujung penis membengkak biru kehitaman dan sangat nyeri sejak 4 jam setelah preputiumnya ditarik paksa ke belakang saat mandi dan tidak bisa dikembalikan ke depan. Terlihat cincin konstriksi ketat di sulkus koronalis. Tindakan segera yang tepat adalah?',
    o: [
      'Observasi 48 jam',
      'Kompres edema lalu reduksi manual preputium',
      'Berikan salep kortikosteroid dan tunggu 2 minggu',
      'Pasang kateter Foley dan pulangkan',
      'Berikan diuretik',
    ],
    c: 1,
    e: 'Parafimosis adalah kegawatan urologi karena preputium terjebak di belakang glans menyebabkan strangulasi vena/iskemia glans; butuh reduksi manual segera (dengan blok dorsal/gel lidokain) atau insisi dorsal.',
  },
  // 10
  {
    topic: 'Urologi',
    v: 'Bayi laki-laki baru lahir ditemukan memiliki lubang muara uretra (OUE) terletak di sisi bawah (ventral) batang penis dekat perbatasan skrotum, disertai penis melengkung ke bawah (chordee) dan preputium berlebih hanya di bagian dorsal (hooded prepuce). Tindakan apa yang DILARANG pada bayi ini sebelum koreksi bedah?',
    o: [
      'Pemasangan popok',
      'Vaksinasi hepatitis B',
      'Pemberian ASI eksklusif',
      'USG ginjal',
      'Sirkumsisi dini',
    ],
    c: 4,
    e: 'Hipospadia (muara uretra di ventral penis + chordee + dorsal hood) merupakan kontraindikasi sirkumsisi sebelum operasi repair karena jaringan preputium dipakai untuk merekonstruksi uretra.',
  },
  // 11
  {
    topic: 'Urologi',
    v: 'Laki-laki 35 tahun datang ke IGD karena ereksi keras yang sangat nyeri berlangsung terus-menerus selama 8 jam tanpa rangsangan seksual, setelah meminum obat kuat herbal. Korpus kavernosa teraba sangat kaku sementara glans penis tetap lunak. Diagnosis dan jenisnya?',
    o: [
      'Parafimosis',
      'Priapismus iskemik',
      'Penyakit Peyronie',
      'Priapismus non-iskemik',
      'Fraktur penis',
    ],
    c: 1,
    e: 'Ereksi berkepanjangan (> 4 jam) yang nyeri dengan korpus kavernosa kaku namun korpus spongiosum/glans lunak merupakan priapismus iskemik (low-flow), suatu kedaruratan karena risiko fibrosis dan disfungsi ereksi permanen.',
  },
  // 12
  {
    topic: 'Urologi',
    v: 'Laki-laki 30 tahun sedang berhubungan intim dalam posisi pasangan di atas lalu mendengar bunyi "krek/pop" keras, diikuti nyeri hebat, kehilangan ereksi mendadak, serta penis bengkak memar melengkung menyerupai terong ungu (eggplant deformity). Diagnosis dan tata laksananya?',
    o: [
      'Priapismus; kompres dingin',
      'Kista sebasea',
      'Ruptur vena dorsalis ringan saja; pulangkan',
      'Fraktur penis; repair tunika albuginea segera',
      'Orkitis; antibiotik',
    ],
    c: 3,
    e: 'Suara "snap", detumesensi cepat, nyeri hebat, dan hematoma batang penis (eggplant deformity) akibat ruptur tunika albuginea adalah Fraktur Penis yang membutuhkan repair bedah segera.',
  },
  // 13
  {
    topic: 'Urologi',
    v: 'Laki-laki 70 tahun mengeluh nyeri tulang punggung bawah progresif sejak 3 bulan dan sulit BAK. Colok dubur menemukan prostat teraba keras seperti batu, berbenjol-benjol (noduler), asimetris, dan sulkus medianus menghilang. Kadar PSA serum 48 ng/mL. Pemeriksaan baku emas untuk menegakkan diagnosis pasti adalah?',
    o: [
      'USG abdomen transabdominal',
      'Foto polos BNO',
      'Biopsi prostat TRUS',
      'Uroflowmetri',
      'Urinalisis rutin',
    ],
    c: 2,
    e: 'Nodul prostat keras asimetris dan peningkatan PSA sangat mencurigai karsinoma prostat (sering metastasis osteoblastik ke vertebra); diagnosis pasti ditegakkan dengan biopsi prostat.',
  },
  // 14
  {
    topic: 'Urologi',
    v: 'Laki-laki 62 tahun perokok berat bekerja di pabrik pewarna/karet datang dengan keluhan kencing berdarah merah segar (hematuria makroskopik) yang hilang-timbul tanpa disertai nyeri sama sekali (painless hematuria). Diagnosis yang paling harus disingkirkan adalah?',
    o: [
      'Sindrom nefrotik',
      'Batu ureter akut',
      'Karsinoma urotelial buli',
      'Prostatitis bakterialis',
      'Sistitis hemoragik akut',
    ],
    c: 2,
    e: 'Painless gross hematuria pada pria usia lanjut dengan riwayat merokok atau paparan amina aromatik (industri cat/karet/tekstil) sangat curiga kanker kandung kemih; evaluasi dengan sistoskopi.',
  },
  // 15
  {
    topic: 'Urologi',
    v: 'Laki-laki 29 tahun datang dengan benjolan padat tidak nyeri di testis kanan yang membesar lambat sejak 4 bulan. Pada palpasi, massa menyatu dengan testis kanan yang teraba berat dan tidak bertransiluminasi. Tindakan diagnostik yang DILARANG dilakukan karena risiko penyebaran sel tumor ke kelenjar inguinal adalah?',
    o: [
      'Orkidektomi radikal lewat pendekatan inguinal',
      'CT scan abdomen-pelvis',
      'USG skrotum',
      'Pemeriksaan penanda tumor',
      'Biopsi testis trans-skrotal',
    ],
    c: 4,
    e: 'Biopsi trans-skrotal merupakan kontraindikasi pada kecurigaan tumor testis karena mengubah aliran limfatik dan menyebarkan tumor ke KGB inguinal; diagnosis dan terapi awal adalah orkidektomi radikal melalui pendekatan inguinal.',
  },
  // 16
  {
    topic: 'Urologi',
    v: 'Laki-laki 60 tahun datang dengan keluhan hematuria, nyeri pinggang kanan, dan teraba massa di flank kanan (trias klasik). Pemeriksaan darah menunjukkan Hb 18,5 g/dL (polisitemia akibat eritropoietin ektopik) serta CT scan memperlihatkan massa padat hipervaskular di kutub atas ginjal kanan. Diagnosisnya?',
    o: [
      'Angiomiolipoma ginjal',
      'Polikistik ginjal',
      'Onkositoma',
      'Tumor Wilms',
      'Karsinoma sel renal',
    ],
    c: 4,
    e: 'Trias hematuria, nyeri pinggang, dan massa flank disertai sindrom paraneoplastik (polisitemia, hiperkalsemia) pada dewasa khas untuk Renal Cell Carcinoma (RCC).',
  },
  // 17
  {
    topic: 'Urologi',
    v: 'Anak perempuan 3 tahun dibawa ibunya karena perut sisi kiri membesar sejak 2 bulan saat dimandikan, tidak nyeri namun kadang kencing sedikit kemerahan dan TD 130/85 mmHg. Pemeriksaan teraba massa perut kiri berbatas tegas tidak melewati garis tengah tubuh. Diagnosis yang paling mungkin?',
    o: [
      'Hidrokel',
      'Nefroblastoma',
      'Hepatoblastoma',
      'Neuroblastoma',
      'Apendisitis infiltrat',
    ],
    c: 1,
    e: 'Massa abdomen asimtomatik berbatas tegas yang tidak melewati garis tengah (midline) pada anak usia 2–5 tahun khas untuk Tumor Wilms (Nefroblastoma), sedangkan neuroblastoma sering melewati garis tengah.',
  },
  // 18
  {
    topic: 'Urologi',
    v: 'Laki-laki 38 tahun dengan riwayat fraktur pelvis 1 jam lalu mengalami tidak bisa BAK, keluar darah dari meatus uretra, distensi kandung kemih, dan pada colok dubur prostat tidak teraba di tempatnya (high-riding prostate). Langkah penatalaksanaan awal di IGD adalah?',
    o: [
      'Pijat prostat per rektal',
      'Berikan diuretik furosemid IV',
      'Tunggu 24 jam tanpa drainase urin',
      'Pasang kateter Foley 18F berulang kali sampai tembus',
      'Sistostomi suprapubik dan uretrografi',
    ],
    c: 4,
    e: 'High-riding prostate pasca fraktur pelvis menandakan ruptur uretra posterior; kateterisasi uretra dilarang dan drainase urin dilakukan melalui sistostomi suprapubik.',
  },
  // 19
  {
    topic: 'Urologi',
    v: 'Bayi laki-laki baru lahir belum BAK hingga usia 36 jam, perut membesar, dan pada USG antenatal sudah tampak hidronefrosis bilateral berat serta dinding buli sangat menebal ("keyhole sign" pada uretra proksimal). Kelainan kongenital penyebab obstruksi saluran kemih bawah tersering pada bayi laki-laki ini adalah?',
    o: [
      'Refluks vesikoureter primer',
      'Hipospadia glandularis',
      'Fimosis fisiologis',
      'Katup uretra posterior',
      'Batu buli kongenital',
    ],
    c: 3,
    e: 'Posterior Urethral Valve (PUV) menyebabkan obstruksi aliran keluar buli pada janin/bayi laki-laki, tampak dilatasi uretra posterior + buli menebal (keyhole sign), hidronefrosis bilateral, dan oligohidramnion (sekuens Potter).',
  },
  // 20
  {
    topic: 'Urologi',
    v: 'Laki-laki 48 tahun dengan riwayat uretritis gonore berulang 5 tahun lalu mengeluh pancaran kencing bercabang, makin kecil, harus mengedan saat BAK, dan durasi miksi lama. Pada uretrografi retrograd tampak penyempitan lumen di uretra pars bulbosa. Diagnosis dan pemeriksaan penunjangnya?',
    o: [
      'Kanker buli; sitologi urin',
      'Sistitis interstisial; tes kalium',
      'BPH; PSA',
      'Striktur uretra; uretrografi',
      'Vesikolitiasis; BNO saja',
    ],
    c: 3,
    e: 'Riwayat infeksi uretra atau trauma kateterisasi disertai pancaran bercabang dan melemah pada pria usia produktif khas untuk striktur uretra.',
  },
  // 21
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir menangis sesak napas berat sejak lahir dengan sianosis, perut tampak cekung datar (skafoid), suara jantung terdengar bergeser ke hemitoraks kanan, dan terdengar bising usus di dada kiri. Diagnosis dan tindakan yang TIDAK boleh dilakukan saat resusitasi awal?',
    o: [
      'Hernia diafragmatika kongenital',
      'Pneumotoraks; needle decompression',
      'Penyakit membran hialin; CPAP',
      'Tetralogi Fallot; prostaglandin',
      'Atresia esofagus; NGT',
    ],
    c: 0,
    e: 'Trias sesak napas neonatus + abdomen skafoid + bising usus di toraks kiri adalah Hernia Diafragmatika Kongenital; bag-mask ventilation dilarang karena mengisi udara ke usus di dada dan makin menekan paru.',
  },
  // 22
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir terus mengeluarkan air liur berbusa berlebihan dari mulutnya dan tersedak serta batuk sianosis setiap kali mencoba menyusu pertama kali. Saat perawat mencoba memasukkan selang OGT, selang tertahan pada jarak 10 cm dan pada foto toraks tampak OGT melingkar di kantong esofagus atas disertai udara di lambung. Diagnosisnya?',
    o: [
      'Atresia esofagus',
      'Stenosis pilorus hipertrofi',
      'Malrotasi usus',
      'Atresia duodenum',
      'Akalasia kongenital',
    ],
    c: 0,
    e: 'Hipersalivasi, tersedak saat minum, OGT gagal masuk lambung (coiling), dan adanya udara di gaster menunjukkan atresia esofagus dengan fistula trakeoesofageal distal (tipe C, >85% kasus).',
  },
  // 23
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir memiliki usus yang keluar dari dinding perut di sebelah kanan tali pusat tanpa selaput pembungkus (usus tampak langsung terpapar, menebal/edematosa), sedangkan tali pusat terinsersi normal di sebelah kiri defek. Kelainan dinding abdomen ini adalah?',
    o: [
      'Hernia umbilikalis',
      'Ekstrofi buli',
      'Hernia inguinalis',
      'Omfalokel',
      'Gastroskisis',
    ],
    c: 4,
    e: 'Gastroskisis: defek paraumbilikal (biasanya kanan umbilikus) tanpa kantong selaput amnion/peritoneum (vs Omfalokel: defek tepat di cincin umbilikus dan terbungkus kantong membran).',
  },
  // 24
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir ditemukan memiliki massa organ hati dan usus yang menonjol tepat di tengah garis umbilikus, namun seluruh organ tersebut masih terbungkus dalam selaput membran transparan dengan tali pusat menempel di puncak selaput. Kondisi apakah yang sering menyertai kelainan ini dibanding gastroskisis?',
    o: [
      'Atresia ani saja',
      'Anomali kongenital multipel',
      'Torsio testis',
      'Infeksi kulit ringan saja',
      'Tidak pernah disertai kelainan lain',
    ],
    c: 1,
    e: 'Omfalokel memiliki hubungan sangat kuat (30–50%) dengan kelainan kromosom dan anomali kongenital mayor (jantung, GI, urogenital), sedangkan gastroskisis lebih jarang terkait kelainan kromosom.',
  },
  // 25
  {
    topic: 'Bedah Anak',
    v: 'Bayi laki-laki baru lahir dibawa karena tidak memiliki lubang anus. Pemeriksaan perineum tidak tampak muara anus namun ditemukan mekonium keluar melalui lubang kecil di raphe perineum tepat di depan lokasi anus seharusnya (fistula perineal). Pada foto invertogram / cross-table lateral jarak rektum ke kulit perineum < 1 cm. Termasuk malformasi anorektal letak apakah ini?',
    o: [
      'Divertikulum Meckel',
      'Malformasi anorektal letak tinggi; wajib kolostomi 3 tahap',
      'Atresia ani letak rendah; anoplasti primer',
      'Atresia jejunum',
      'Penyakit Hirschsprung',
    ],
    c: 2,
    e: 'Atresia ani dengan fistula kutaneus/perineal dan jarak udara rektum ke kulit < 1 cm termasuk letak rendah yang dapat ditatalaksana dengan anoplasti (mini-PSARP/cut-back) langsung tanpa kolostomi.',
  },
  // 26
  {
    topic: 'Bedah Anak',
    v: 'Bayi usia 18 hari dibawa karena masih mengalami ikterus yang semakin kuning sejak lahir, feses berwarna pucat dempul (akolik), urin berwarna gelap seperti teh, dan hepatomegali. Bilirubin total 12 mg/dL dengan bilirubin direk 9,8 mg/dL, serta USG tidak menemukan kantong empedu. Diagnosis yang paling mendesak dievaluasi sebelum usia 60 hari adalah?',
    o: [
      'Breast milk jaundice',
      'Atresia bilier ekstrahepatik',
      'Inkompatibilitas ABO',
      'Ikterus fisiologis neonatorum',
      'Sindrom Gilbert',
    ],
    c: 1,
    e: 'Kolestasis neonatus (bilirubin direk tinggi + tinja akolik + urin teh gelap) pada usia > 2 minggu harus segera dievaluasi atresia bilier karena operasi Kasai paling berhasil bila dilakukan sebelum usia 60 hari.',
  },
  // 27
  {
    topic: 'Bedah Anak',
    v: 'Bayi usia 2 minggu tiba-tiba mengalami muntah berwarna hijau tua (bilier) hebat berulang dan tampak rewel kesakitan, perut awalnya tidak terlalu kembung kemudian syok. Foto kontras saluran cerna atas menunjukkan duodenojejunal junction tidak menyeberangi garis tengah dengan gambaran "corkscrew sign" (pembuka botol). Diagnosis emergensi ini adalah?',
    o: [
      'Stenosis pilorus',
      'Atresia esofagus',
      'Kolesistitis',
      'Volvulus midgut',
      'Intususepsi',
    ],
    c: 3,
    e: 'Muntah bilier mendadak pada neonatus/bayi dengan gambaran corkscrew pada upper GI series adalah volvulus midgut akibat malrotasi usus, merupakan kegawatan bedah (prosedur Ladd) sebelum usus halus nekrosis seluruhnya.',
  },
  // 28
  {
    topic: 'Bedah Anak',
    v: 'Anak laki-laki 1 tahun dibawa orang tuanya karena testis kanannya tidak pernah teraba di dalam kantong skrotum sejak lahir, namun teraba di kanalis inguinalis dan tidak dapat ditarik turun ke skrotum. Kapan waktu ideal dilakukan operasi orkidopeksi pada kondisi kriptorkismus ini?',
    o: [
      'Usia 30 tahun setelah menikah',
      'Segera pada hari ke-1 kelahiran tanpa menunggu turun spontan',
      'Tidak perlu dioperasi sama sekali',
      'Menunggu hingga usia pubertas 15 tahun',
      'Usia 6–18 bulan agar fertilitas terjaga',
    ],
    c: 4,
    e: 'Undescended testis (kriptorkismus) yang belum turun spontan sampai usia 6 bulan jarang turun lagi; orkidopeksi dilakukan pada usia 6–18 bulan untuk preservasi spermatogenesis dan memudahkan deteksi tumor testis.',
  },
  // 29
  {
    topic: 'Bedah Anak',
    v: 'Seorang anak laki-laki 3 tahun datang dengan benjolan lunak di lipat paha kanan yang menonjol sampai ke skrotum saat anak menangis atau berlari, dan menghilang sempurna saat anak tidur tenang. Pada perabaan funikulus spermatikus teraba penebalan seperti "silk glove sign". Diagnosisnya?',
    o: [
      'Varikokel',
      'Lipoma funikuli',
      'Hernia inguinalis medialis',
      'Hernia inguinalis lateralis',
      'Torsio testis',
    ],
    c: 3,
    e: 'Pada anak, hernia inguinalis hampir selalu tipe lateralis/indirekta akibat prosesus vaginalis yang tetap terbuka; ditandai silk glove sign positif.',
  },
  // 30
  {
    topic: 'Bedah Anak',
    v: 'Seorang bayi baru lahir memiliki benjolan di leher sisi lateral anterior tepi otot sternokleidomastoideus yang lunak dan membesar saat menangis atau mengeluarkan cairan mukoid dari lubang kecil di leher lateral bawah. Kelainan kongenital sisa celah faring ke-2 ini adalah?',
    o: [
      'Limfadenitis TB',
      'Higroma kistik',
      'Kista duktus tiroglosus',
      'Laringomalasia',
      'Kista/fistula brankialis',
    ],
    c: 4,
    e: 'Kista brankialis terletak di leher lateral sepanjang tepi anterior m. sternokleidomastoideus, sedangkan kista duktus tiroglosus berada di garis tengah leher dan ikut bergerak saat menjulurkan lidah/menelan.',
  },
  // 31
  {
    topic: 'Bedah Anak',
    v: 'Anak laki-laki 8 tahun datang dengan benjolan bulat lunak berdiameter 2 cm tepat di garis tengah leher setinggi tulang hioid sejak 1 tahun. Saat anak diminta menelan dan menjulurkan lidah, benjolan tampak ikut bergerak naik ke atas. Diagnosisnya?',
    o: [
      'Struma nodosa',
      'Kista duktus tiroglosus',
      'Limfoma Hodgkin',
      'Lipoma servikalis subkutan',
      'Kista brankialis',
    ],
    c: 1,
    e: 'Massa di garis tengah leher yang ikut bergerak saat menjulurkan lidah dan menelan merupakan tanda patognomonik kista duktus tiroglosus (terapi: operasi Sistrunk).',
  },
  // 32
  {
    topic: 'Bedah Anak',
    v: 'Bayi baru lahir memiliki benjolan lunak sangat besar bersepta di trigonum posterior leher sisi kiri yang sangat terang bila disinari senter (transiluminasi sangat positif). Kelainan malformasi limfatik kongenital ini disebut?',
    o: [
      'Teratoma servikal',
      'Kista tiroglosus',
      'Higroma kistik',
      'Hemangioma kavernosa',
      'Goiter kongenital',
    ],
    c: 2,
    e: 'Higroma kistik adalah malformasi sistem limfatik yang paling sering berada di segitiga posterior leher, teraba lunak kistik berlobus dengan transiluminasi terang positif.',
  },
  // 33
  {
    topic: 'Bedah Anak',
    v: 'Bayi prematur usia 10 hari yang mendapat susu formula tiba-tiba mengalami perut kembung kemerahan, intoleransi minum, BAB berdarah, serta apnu dan letargi. Foto polos abdomen menunjukkan adanya garis-garis gelembung udara di dalam dinding usus (pneumatosis intestinalis) dan udara di vena porta. Diagnosis dan tata laksana awal?',
    o: [
      'NEC; NPO, OGT, antibiotik IV',
      'Diare virus; oralit saja',
      'Stenosis pilorus; piloromiotomi',
      'Intususepsi; barium enema',
      'Hirschsprung; klisma',
    ],
    c: 0,
    e: 'Prematuritas + intoleransi minum + BAB darah + pneumatosis intestinalis khas untuk NEC; terapi awal konservatif agresif (NPO, dekompresi, antibiotik IV) dan bedah bila terjadi perforasi (pneumoperitoneum).',
  },
  // 34
  {
    topic: 'Bedah Anak',
    v: 'Seorang anak perempuan 4 tahun datang dengan benjolan merah kecil di pusar yang mengeluarkan cairan jernih berbau feses atau urin terus-menerus sejak tali pusat lepas. Bila cairan yang keluar bersifat asam/mukus dan berasal dari saluran cerna, kelainan sisa duktus apakah ini?',
    o: [
      'Granuloma umbilikalis biasa',
      'Duktus vitelinus persisten',
      'Hernia epigastrika',
      'Omfalokel',
      'Paten urakus',
    ],
    c: 1,
    e: 'Duktus omfalomesenterikus yang tetap terbuka seluruhnya membentuk fistula enteroumbilikalis (keluar isi usus/feses), sedangkan paten urakus mengeluarkan urin dari buli.',
  },
  // 35
  {
    topic: 'Urologi',
    v: 'Laki-laki 46 tahun datang dengan keluhan nyeri pinggang kanan dan hasil USG menunjukkan batu staghorn (batu tanduk rusa) besar mengisi seluruh pelvis dan kaliks ginjal kanan. Jenis komposisi batu ginjal yang paling sering membentuk batu staghorn dan berhubungan dengan infeksi bakteri penghasil urease (Proteus mirabilis) adalah?',
    o: [
      'Batu struvit',
      'Batu asam urat',
      'Batu kalsium fosfat murni',
      'Batu sistin',
      'Batu kalsium oksalat',
    ],
    c: 0,
    e: 'Batu struvit (triple phosphate) terbentuk pada urin basa akibat infeksi bakteri pemecah urea seperti Proteus, Klebsiella, atau Pseudomonas dan sering tumbuh cepat menjadi batu staghorn.',
  },
  // 36
  {
    topic: 'Urologi',
    v: 'Laki-laki 54 tahun dengan riwayat gout artritis mengeluh nyeri kolik pinggang kiri. Pada foto polos BNO, batu tidak tampak terlihat (radiolusen), namun pada USG tampak batu ukuran 8 mm di pelvis renalis kiri dengan pH urin 5,0. Jenis batu ini adalah?',
    o: [
      'Batu kalsium oksalat',
      'Batu xantin saja',
      'Batu asam urat',
      'Batu struvit',
      'Batu kalsium fosfat',
    ],
    c: 2,
    e: 'Batu asam urat bersifat radiolusen pada foto polos BNO, terbentuk di urin asam (pH < 5,5), dan dapat diterapi medikamentosa dengan alkalinisasi urin (kalium sitrat/natrium bikarbonat) serta hidrasi.',
  },
  // 37
  {
    topic: 'Urologi',
    v: 'Laki-laki 64 tahun dengan BPH datang ke IGD karena sama sekali tidak bisa berkemih sejak 10 jam lalu disertai nyeri hebat di perut bawah. Pada palpasi suprapubik teraba kandung kemih penuh setinggi umbilikus dan sangat nyeri tekan. Tindakan darurat pertama di IGD adalah?',
    o: [
      'Berikan furosemid IV',
      'Injeksi antispasmodik saja',
      'Berikan tamsulosin dan tunggu besok',
      'Pemasangan kateter urin dekompresi',
      'Lakukan TURP langsung di ruang IGD',
    ],
    c: 3,
    e: 'Retensi urin akut memerlukan dekompresi kandung kemih segera dengan pemasangan kateter Foley (atau pungsi suprapubik bila gagal/kontraindikasi), kemudian baru diberikan alpha-blocker.',
  },
  // 38
  {
    topic: 'Urologi',
    v: 'Laki-laki 33 tahun datang dengan keluhan keluar darah di akhir berkemih disertai nyeri di ujung penis saat miksi berhenti tiba-tiba dan baru bisa kencing kembali jika mengubah posisi tubuh (berbaring). Keluhan ini khas untuk?',
    o: [
      'Vesikolitiasis',
      'Nefrolitiasis',
      'Epididimitis',
      'Karsinoma ginjal',
      'Prostatitis kronis',
    ],
    c: 0,
    e: 'Aliran urin yang tiba-tiba terhenti dan membaik bila pasien mengubah posisi tubuh karena batu bergeser dari leher buli merupakan gejala khas batu kandung kemih (vesikolitiasis).',
  },
  // 39
  {
    topic: 'Urologi',
    v: 'Perempuan 32 tahun mengeluh keluar urin terus-menerus menetes lewat vagina tanpa bisa ditahan, sejak 2 minggu setelah menjalani operasi histerektomi sulit (atau persalinan macet lama). Pada pemeriksaan spekulum dan tes metilen biru tampak cairan biru merembes dari dinding anterior vagina. Diagnosisnya?',
    o: [
      'Prolaps uteri derajat I',
      'Inkontinensia stres murni',
      'Overactive bladder',
      'Sistitis akut',
      'Fistula vesikovaginal',
    ],
    c: 4,
    e: 'Kebocoran urin kontinu lewat vagina pasca operasi pelvik atau partus lama dengan tes metilen biru positif di dinding vagina memastikan fistula vesikovaginal.',
  },
  // 40
  {
    topic: 'Urologi',
    v: 'Laki-laki 40 tahun datang dengan demam tinggi menggigil 39,5°C, nyeri perineum hebat menjalar ke skrotum, dan nyeri saat berkemih. Pada colok dubur, prostat teraba membengkak, hangat, dan sangat nyeri tekan (tender, boggy prostate). Tindakan yang HARUS DIHINDARI pada pasien ini adalah?',
    o: [
      'Pemasangan infus kristaloid',
      'Antibiotik IV spektrum luas',
      'Masase prostat',
      'Analgetik dan antipiretik',
      'Kultur urin sebelum antibiotik',
    ],
    c: 2,
    e: 'Prostatitis bakterialis akut (demam tinggi + nyeri perineum + prostat bengkak sangat nyeri) merupakan kontraindikasi mutlak masase prostat atau kateterisasi uretra kasar karena berisiko sepsis.',
  },
  // 41
  {
    topic: 'Urologi',
    v: 'Laki-laki 52 tahun menjalani reseksi prostat transuretral (TURP) dengan cairan irigasi hipotonik bebas elektrolit dalam waktu lama. Di ruang pemulihan pasien menjadi bingung, mual, pandangan kabur, bradikardia, dan natrium serum 116 mEq/L. Komplikasi ini disebut?',
    o: [
      'Emboli paru',
      'Sindrom TURP',
      'Intoksikasi lidokain',
      'Krisis tiroid',
      'Syok septik',
    ],
    c: 1,
    e: 'Sindrom TURP disebabkan oleh penyerapan berlebihan cairan irigasi hipotonik melalui sinus vena prostat yang terbuka saat operasi, memicu hiponatremia dilusional akut dan edema serebri.',
  },
  // 42
  {
    topic: 'Urologi',
    v: 'Laki-laki 30 tahun dengan batu ureter proksimal kanan berukuran 4 mm tanpa tanda infeksi, nyeri terkontrol dengan NSAID, dan fungsi ginjal normal. Berapa kemungkinan batu ukuran ≤ 4–5 mm tersebut keluar secara spontan dengan terapi ekspulsif medikamentosa (hidrasi + tamsulosin)?',
    o: [
      'Tinggi (>80%); observasi, hidrasi, tamsulosin',
      'Tidak pernah bisa keluar spontan',
      'Harus dilakukan nefrektomi',
      'Hanya bisa keluar dengan sistostomi',
      'Kurang dari 5%, harus operasi terbuka segera',
    ],
    c: 0,
    e: 'Batu ureter ukuran ≤ 4–5 mm tanpa infeksi/gagal ginjal/nyeri refrakter memiliki tingkat ekspulsi spontan sekitar 80–90% dan ditatalaksana dengan Medical Expulsive Therapy (MET) memakai tamsulosin.',
  },
  // 43
  {
    topic: 'Urologi',
    v: 'Seorang pasien datang dengan kolik ginjal kanan, demam tinggi 39,5°C, menggigil, TD 80/50 mmHg, dan USG menunjukkan batu 10 mm menyumbat total ureter proksimal kanan disertai hidronefrosis sedang (obstruktif pielonefritis / urosepsis). Apa prinsip tindakan daruratnya?',
    o: [
      'Dekompresi sistem kolektivus dan antibiotik IV',
      'Berikan obat peluruh batu oral saja dan observasi di rumah',
      'Langsung lakukan ESWL di IGD',
      'Berikan furosemid dosis tinggi agar batu terdorong',
      'Tunggu 2 minggu sampai demam turun sendiri',
    ],
    c: 0,
    e: 'Batu saluran kemih obstruktif disertai infeksi/urosepsis adalah kedaruratan urologi ("pus under pressure"); wajib drainase segera (nefrostomi atau DJ stent) + antibiotik IV, dan batu baru dipecahkan setelah sepsis teratasi.',
  },
  // 44
  {
    topic: 'Urologi',
    v: 'Bayi laki-laki 9 bulan dibawa ibunya karena kedua skrotum kosong, dan ibunya mengatakan terkadang testis terlihat turun di skrotum saat mandi air hangat namun naik lagi ke selangkangan saat kedinginan. Pada pemeriksaan yang hangat, dokter dapat menarik testis dengan mudah hingga dasar skrotum dan testis tetap diam sejenak di sana sebelum refleks kremaster menariknya kembali. Diagnosisnya?',
    o: [
      'Anorkia bilateral',
      'Torsio testis',
      'Kriptorkismus sejati (UDT)',
      'Testis retraktil',
      'Hernia strangulata',
    ],
    c: 3,
    e: 'Testis retraktil dapat dimanipulasi turun sampai dasar skrotum tanpa tarikan tegang dan tetap berada di skrotum sementara waktu; kondisi ini fisiologis akibat refleks kremaster kuat dan cukup diobservasi berkala.',
  },
  // 45
  {
    topic: 'Urologi',
    v: 'Seorang pria 25 tahun dengan nyeri skrotum akut dilakukan pemeriksaan fisik: saat testis kanan sedikit diangkat dan terasa pembesaran serta tampak bintik kebiruan ("blue dot sign") di kutub atas testis, refleks kremaster masih ada, dan nyeri tidak terlalu hebat seperti torsio testis. Diagnosis yang paling sesuai?',
    o: [
      'Torsio testis totalis',
      'Karsinoma testis',
      'Fournier gangrene',
      'Varikokel',
      'Torsio apendiks testis',
    ],
    c: 4,
    e: 'Torsio apendiks testis paling sering pada anak/remaja prepubertas, memiliki tanda patognomonik "blue dot sign" pada kulit skrotum kutub atas dengan refleks kremaster tetap utuh; umumnya membaik konservatif.',
  },
  // 46
  {
    topic: 'Bedah Anak',
    v: 'Seorang anak 6 bulan dibawa dengan keluhan benjolan di pusar berdiameter 1,5 cm yang menonjol saat anak batuk atau menangis, sangat lunak dan mudah masuk kembali, tanpa nyeri dan tanpa tanda obstruksi. Kapan kondisi hernia umbilikalis pada anak umumnya menutup spontan dan bila perlu operasi kapan dilakukan?',
    o: [
      'Wajib operasi darurat pada usia 6 bulan',
      'Operasi hanya saat usia 20 tahun',
      'Harus dipasang koin dan plester ketat selamanya',
      'Menutup spontan; operasi bila menetap >4–5 tahun',
      'Tidak pernah menutup spontan',
    ],
    c: 3,
    e: 'Hernia umbilikalis kongenital dengan defek cincin < 1,5–2 cm sebagian besar menutup spontan sebelum usia 4–5 tahun dan jarang mengalami inkarserasi sehingga cukup diobservasi.',
  },
  // 47
  {
    topic: 'Bedah Anak',
    v: 'Bayi usia 3 hari dengan riwayat tidak keluar mekonium > 48 jam menjalani biopsi hisap rektum untuk memastikan kecurigaan penyakit Hirschsprung. Temuan histopatologi diagnostik utama yang dicari adalah?',
    o: [
      'Metaplasia mukosa gaster',
      'Sel Reed-Sternberg',
      'Absen sel ganglion pleksus Meissner',
      'Granuloma kaseosa',
      'Infiltrasi eosinofil mukosa',
    ],
    c: 2,
    e: 'Penyakit Hirschsprung (megakolon aganglionik kongenital) ditegakkan secara baku emas melalui biopsi rektum yang menunjukkan absennya sel ganglion pada pleksus Meissner dan Auerbach.',
  },
  // 48
  {
    topic: 'Bedah Anak',
    v: 'Seorang bayi baru lahir dengan berat lahir 2.900 gram mengalami perut kembung progresif dan muntah hijau sejak hari pertama, pada pemeriksaan tampak lubang anus normal, namun foto barium enema menunjukkan zona transisi menyempit di rektosigmoid yang diikuti pelebaran kolon proksimal. Untuk mengurangi risiko komplikasi paling mematikan dari kondisi ini (Hirschsprung-associated enterocolitis), tindakan bedah awal sementara sebelum operasi definitif pull-through adalah?',
    o: [
      'Piloromiotomi',
      'Pemberian loperamid dosis tinggi',
      'Washout rektum atau kolostomi',
      'Appendektomi',
      'Reseksi seluruh usus halus',
    ],
    c: 2,
    e: 'Dekompresi dengan irigasi rektal (washout) atau pembuatan kolostomi di zona berganglion mencegah terjadinya enterokolitis toksik pada pasien Hirschsprung sebelum prosedur definitif pull-through.',
  },
  // 49
  {
    topic: 'Urologi',
    v: 'Perempuan 45 tahun datang dengan keluhan nyeri pinggang kanan dan demam menggigil, USG menunjukkan adanya ginjal kanan membesar penuh kantong-kantong berisi cairan pus dan batu staghorn dengan parenkim menipis (pielonefritis xantogranulomatosa/pionefrosis). Apakah arti dari kondisi pionefrosis dan tata laksananya?',
    o: [
      'Pionefrosis; nefrostomi + antibiotik',
      'Infeksi kulit pinggang; salep topikal',
      'Batu empedu; kolesistektomi',
      'Kista ginjal jinak; observasi',
      'Gagal ginjal kronis stabil',
    ],
    c: 0,
    e: 'Pionefrosis adalah infeksi purulen di sistem kolektivus ginjal yang tersumbat, berisiko cepat menimbulkan urosepsis dan kerusakan ginjal permanen sehingga wajib drainase segera dan antibiotik IV.',
  },
  // 50
  {
    topic: 'Urologi',
    v: 'Laki-laki 22 tahun datang untuk pemeriksaan kesehatan calon pilot, pada pemeriksaan fisik didapatkan testis kiri lebih kecil, teraba massa lembut di atasnya saat posisi berdiri yang menghilang saat berbaring terlentang. Menurut klasifikasi Dubin-Amelar, bila varikokel baru teraba hanya saat pasien melakukan manuver Valsalva dan tidak terlihat oleh mata, ini termasuk derajat?',
    o: [
      'Derajat II',
      'Derajat 0 (subklinis)',
      'Derajat III',
      'Derajat I',
      'Derajat IV',
    ],
    c: 3,
    e: 'Klasifikasi varikokel Dubin-Amelar: Derajat I (teraba hanya saat Valsalva), Derajat II (teraba tanpa Valsalva namun belum terlihat), Derajat III (terlihat jelas oleh mata pada kulit skrotum tanpa palpasi).',
  },
];

export const BEDAH_P5_QUESTIONS: Question[] = CASES.map((item, idx) => ({
  id: `bedah-p5-${String(idx + 1).padStart(2, '0')}`,
  department: `Bedah (${item.topic})`,
  vignette: item.v,
  options: item.o,
  correctIndex: item.c,
  explanation: item.e,
}));
