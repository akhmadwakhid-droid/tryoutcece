export interface ClinicalConceptEntry {
  id: string;
  label: string;
  patterns: RegExp[];
  detail: string;
}

export const CLINICAL_CONCEPTS: ClinicalConceptEntry[] = [
  // =========================================================================
  // BEDAH
  // =========================================================================
  {
    id: 'apendisitis_akut',
    label: 'Apendisitis akut',
    patterns: [/\bapendisitis\b/i],
    detail:
      'Apendisitis akut ditandai nyeri periumbilikal yang bermigrasi ke kuadran kanan bawah (titik McBurney), disertai Rovsing/Psoas/Obturator sign positif dan demam ringan.',
  },
  {
    id: 'kolesistitis_akut',
    label: 'Kolesistitis akut',
    patterns: [/\bkolesistitis\b/i],
    detail:
      'Kolesistitis akut ditandai nyeri kuadran kanan atas menetap menjalar ke bahu/skapula kanan, demam, leukositosis, dan Murphy sign positif (nyeri saat inspirasi dalam).',
  },
  {
    id: 'kolelitiasis',
    label: 'Kolelitiasis / Kolik bilier',
    patterns: [/\bkolelitiasis\b|\bkoledokolitiasis\b|\bkolik bilier\b/i],
    detail:
      'Kolelitiasis (kolik bilier) memicu nyeri epigastrium/RUQ pasca makan berlemak tanpa demam atau tanda inflamasi; koledokolitiasis disertai ikterus obstruktif.',
  },
  {
    id: 'kolangitis_akut',
    label: 'Kolangitis akut',
    patterns: [/\bkolangitis\b/i],
    detail:
      'Kolangitis akut ditandai Trias Charcot (demam menggigil, ikterus, nyeri kuadran kanan atas) hingga Pentad Reynolds bila disertai syok dan penurunan kesadaran.',
  },
  {
    id: 'pankreatitis_akut',
    label: 'Pankreatitis akut',
    patterns: [/\bpankreatitis\b/i],
    detail:
      'Pankreatitis akut ditandai nyeri epigastrium hebat menembus ke punggung, muntah profus, peningkatan amilase/lipase > 3 kali batas normal, serta Cullen/Grey Turner sign.',
  },
  {
    id: 'perforasi_ulkus',
    label: 'Perforasi ulkus / organ berongga',
    patterns: [/\bperforasi (ulkus|gaster|usus|organ)\b/i],
    detail:
      'Perforasi gaster/ulkus peptikum bermanifestasi nyeri mendadak seperti ditusuk pisau, defans muskuler (perut papan), pekak hepar menghilang, dan udara bebas subdiafragma.',
  },
  {
    id: 'ileus_obstruktif',
    label: 'Ileus obstruktif',
    patterns: [/\bileus obstruktif\b|\bobstruksi usus\b/i],
    detail:
      'Ileus obstruktif disebabkan sumbatan mekanik dengan bising usus meningkat/metallic sound, kolik, muntah fekaloid, dan gambaran step-ladder / herringbone pada foto abdomen.',
  },
  {
    id: 'ileus_paralitik',
    label: 'Ileus paralitik',
    patterns: [/\bileus paralitik\b/i],
    detail:
      'Ileus paralitik terjadi akibat gangguan motilitas fungsional (misal pascaoperasi atau hipokalemia) dengan perut kembung difus, bising usus menurun/menghilang, tanpa nyeri kolik hebat.',
  },
  {
    id: 'intususepsi',
    label: 'Intususepsi (invaginasi)',
    patterns: [/\bintususepsi\b|\binvaginasi\b/i],
    detail:
      'Intususepsi khas pada bayi 6–12 bulan berupa nyeri kolik episodik, red currant jelly stool, massa sausage-shaped di kanan atas, dan Dance sign.',
  },
  {
    id: 'hirschsprung',
    label: 'Penyakit Hirschsprung',
    patterns: [/\bhirschsprung\b|\bmegakolon aganglionik\b/i],
    detail:
      'Penyakit Hirschsprung adalah megakolon kongenital akibat tidak adanya sel ganglion pleksus Meissner/Auerbach, khas keterlambatan mekonium > 24–48 jam dan feses menyemprot saat colok dubur.',
  },
  {
    id: 'stenosis_pilorus',
    label: 'Stenosis pilorus hipertrofi',
    patterns: [/\bstenosis pilorus\b|\bstring sign\b/i],
    detail:
      'Stenosis pilorus hipertrofi muncul usia 3–6 minggu dengan muntah proyektil non-bilier, massa berbentuk buah zaitun di epigastrium/kanan atas, dan alkalosis metabolik hipokloremik.',
  },
  {
    id: 'atresia_duodenum',
    label: 'Atresia duodenum',
    patterns: [/\batresia duodenum\b|\bdouble bubble\b/i],
    detail:
      'Atresia duodenum menyebabkan muntah bilier sejak hari-hari pertama lahir tanpa distensi abdomen bermakna, dengan tanda radiologis khas double bubble sign.',
  },
  {
    id: 'atresia_esofagus',
    label: 'Atresia esofagus',
    patterns: [/\batresia esofagus\b|\bfistula trakeoesofageal\b/i],
    detail:
      'Atresia esofagus muncul pada neonatus dengan hipersalivasi/mulut berbuih, tersedak dan sianosis saat menyusu, serta kegagalan memasukkan kateter OGT/NGT ke lambung.',
  },
  {
    id: 'divertikulum_meckel',
    label: 'Divertikulitis Meckel',
    patterns: [/\bmeckel\b/i],
    detail:
      'Divertikulum Meckel merupakan sisa duktus omfalomesenterikus (rule of 2s) yang sering menyebabkan perdarahan rektal tanpa nyeri pada anak atau menyerupai apendisitis.',
  },
  {
    id: 'hernia_reponibilis',
    label: 'Hernia reponibilis / ireponibilis / inkarserata / strangulata',
    patterns: [/\bhernia (reponibilis|ireponibilis|inkarserata|strangulata|femoralis|inguinalis)\b/i],
    detail:
      'Hernia reponibilis masih dapat keluar-masuk tanpa nyeri; ireponibilis tidak dapat masuk tanpa ileus; inkarserata disertai obstruksi usus; strangulata menunjukkan iskemia/nekrosis (nyeri hebat, demam, kulit kemerahan).',
  },
  {
    id: 'torsio_testis',
    label: 'Torsio testis',
    patterns: [/\btorsio testis\b/i],
    detail:
      'Torsio testis merupakan kegawatdaruratan urologi akibat terpuntirnya funikulus spermatikus: nyeri skrotum mendadak hebat, testis letak tinggi/horisontal, refleks kremaster (-), Phren sign (-), dan golden period detorsi < 6 jam.',
  },
  {
    id: 'epididimitis',
    label: 'Epididimitis / Epididimoorchitis',
    patterns: [/\bepididim/i, /\borkitis\b|\borchitis\b/i],
    detail:
      'Epididimoorchitis merupakan infeksi dengan onset bertahap, demam, disuria, refleks kremaster (+), dan nyeri berkurang saat skrotum diangkat (Phren sign positif).',
  },
  {
    id: 'hidrokel',
    label: 'Hidrokel',
    patterns: [/\bhidrokel\b/i],
    detail:
      'Hidrokel merupakan akumulasi cairan di tunika vaginalis yang bermanifestasi pembengkakan skrotum tidak nyeri dengan tes transiluminasi positif.',
  },
  {
    id: 'varikokel',
    label: 'Varikokel',
    patterns: [/\bvarikokel\b/i],
    detail:
      'Varikokel adalah dilatasi pleksus pampiniformis (tersering kiri) yang teraba seperti kantong cacing ("bag of worms"), membesar saat manuver Valsalva.',
  },
  {
    id: 'bph',
    label: 'Benign Prostatic Hyperplasia (BPH)',
    patterns: [/\bBPH\b|\bhiperplasia prostat\b/i],
    detail:
      'BPH menimbulkan LUTS obstruktif/iritatif pada pria usia lanjut dengan pembesaran prostat konsistensi kenyal, permukaan rata, simetris, tanpa nodul keras atau nyeri tekan.',
  },
  {
    id: 'ruptur_uretra',
    label: 'Ruptur uretra',
    patterns: [/\bruptur uretra\b/i],
    detail:
      'Ruptur uretra dicurigai bila terdapat darah di meatus uretra eksterna, retensi urin, hematoma perineum (butterfly) atau prostat melayang (floating prostate); kateterisasi transuretra dikontraindikasikan sebelum uretrografi retrograd.',
  },
  {
    id: 'tension_pneumothorax',
    label: 'Tension pneumothorax',
    patterns: [/\btension pneumothorax\b/i],
    detail:
      'Tension pneumothorax adalah kegawatan klinis (syok obstruktif, distensi JVP, deviasi trakea ke kontralateral, hemitoraks hipersonor, suara napas hilang) yang harus segera didekompresi jarum sebelum foto toraks.',
  },
  {
    id: 'tamponade_jantung',
    label: 'Tamponade jantung',
    patterns: [/\btamponade jantung\b|\bperikardiosentesis\b/i],
    detail:
      'Tamponade jantung ditandai Trias Beck (hipotensi, distensi JVP, bunyi jantung menjauh/muffled) dengan perkusi paru tetap sonor, dan ditangani segera dengan perikardiosentesis.',
  },
  {
    id: 'hematotoraks',
    label: 'Hematotoraks masif',
    patterns: [/\bhematotoraks\b|\bhemotoraks\b/i],
    detail:
      'Hematotoraks ditandai perkusi redup dan suara napas menurun akibat akumulasi darah di rongga pleura; keluaran WSD awal > 1.500 mL atau > 200 mL/jam selama 2–4 jam menjadi indikasi torakotomi eksplorasi.',
  },
  {
    id: 'kontusio_paru',
    label: 'Kontusio paru / Flail chest',
    patterns: [/\bkontusio paru\b|\bflail chest\b/i],
    detail:
      'Flail chest terjadi akibat fraktur multipel >= 2 iga berurutan pada >= 2 tempat dengan napas paradoksal; kontusio paru menimbulkan hipoksemia akibat memar parenkim paru.',
  },
  {
    id: 'osteosarkoma',
    label: 'Osteosarkoma',
    patterns: [/\bosteosarkoma\b|\bsunburst\b|\bcodman\b/i],
    detail:
      'Osteosarkoma adalah tumor tulang ganas primer tersering pada metafisis tulang panjang (distal femur/proksimal tibia) remaja, khas gambaran radiologis Codman triangle dan sunburst appearance.',
  },
  {
    id: 'sarkoma_ewing',
    label: 'Sarkoma Ewing',
    patterns: [/\bsarkoma ewing\b|\bonion skin\b/i],
    detail:
      'Sarkoma Ewing menyerang diafisis tulang panjang/pelvis pada anak-remaja disertai demam, leukositosis menyerupai osteomielitis, dan gambaran radiologis onion-skin periosteal reaction.',
  },
  {
    id: 'fraktur_lengan',
    label: 'Fraktur antebrachii / radius spesifik',
    patterns: [/\b(galeazzi|monteggia|colles|smith)\b/i],
    detail:
      'Monteggia: fraktur ulna proksimal + dislokasi kaput radius; Galeazzi: fraktur 1/3 distal radius + dislokasi radioulnar distal; Colles: fraktur radius distal dengan angulasi dorsal (dinner fork); Smith: angulasi volar (garden spade).',
  },
  {
    id: 'saraf_perifer_bedah',
    label: 'Cedera pleksus/saraf ekstremitas',
    patterns: [/\bnervus (aksilaris|radialis|ulnaris|medianus|peroneus)\b/i],
    detail:
      'N. aksilaris (dislokasi bahu -> regimental badge anesthesia & abduksi terganggu); N. radialis (fraktur humerus -> wrist drop); N. medianus (CTS/ape hand); N. ulnaris (claw hand); N. peroneus komunis (foot drop).',
  },
  {
    id: 'anorektal_bedah',
    label: 'Kelainan anorektal',
    patterns: [/\bfisura ani\b|\bfistula ani\b|\bhemoroid\b/i],
    detail:
      'Fisura ani menimbulkan nyeri tajam seperti teriris saat BAB + darah merah segar; hemoroid interna biasanya perdarahan menetes tanpa nyeri; fistula ani ditandai muara eksternal bernanah kronis.',
  },
  {
    id: 'trigger_finger',
    label: 'Trigger finger / De Quervain',
    patterns: [/\btrigger finger\b|\bde quervain\b/i],
    detail:
      'Trigger finger (stenosing tenosynovitis fleksor) menyebabkan jari terkunci saat fleksi/ekstensi; tenosinovitis De Quervain melibatkan kompartemen ekstensor pertama dengan tes Finkelstein positif.',
  },
  {
    id: 'lipoma_ateroma',
    label: 'Lipoma / Kista ateroma / Ganglion',
    patterns: [/\blipoma\b|\bkista ateroma\b|\bganglion\b/i],
    detail:
      'Lipoma teraba lunak berlobus pseudofluktuatif mobile (slippage sign +); kista ateroma khas memiliki pungta sentral menempel di dermis; kista ganglion berasal dari selubung tendon/sendi.',
  },

  // =========================================================================
  // ENDOKRIN & METABOLIK
  // =========================================================================
  {
    id: 'metformin',
    label: 'Metformin (Biguanid)',
    patterns: [/\bmetformin\b/i],
    detail:
      'Metformin adalah OHO lini pertama DMT2 yang menekan glukoneogenesis hati (minim risiko hipoglikemia), tetapi dikontraindikasikan bila eGFR < 30 mL/menit/1,73m2 atau kondisi syok/hipoksia karena risiko asidosis laktat.',
  },
  {
    id: 'sitagliptin',
    label: 'DPP-4 Inhibitor (Sitagliptin/Vildagliptin)',
    patterns: [/\bsitagliptin\b|\bvildagliptin\b|\blinagliptin\b|\bdpp-?4\b/i],
    detail:
      'Penghambat DPP-4 memperpanjang kerja inkretin secara glukosa-dependen sehingga netral terhadap berat badan dan rendah risiko hipoglikemia, namun potensi penurunan HbA1c moderat dan perlu penyesuaian dosis pada gangguan ginjal (kecuali linagliptin).',
  },
  {
    id: 'pioglitazon',
    label: 'Tiazolidindion (Pioglitazon)',
    patterns: [/\bpioglitazon\b|\brosiglitazon\b|\btiazolidindion\b/i],
    detail:
      'Pioglitazon meningkatkan sensitivitas insulin lewat PPAR-gamma, tetapi menyebabkan retensi cairan/edema dan dikontraindikasikan pada pasien gagal jantung kongestif (NYHA III–IV).',
  },
  {
    id: 'acarbose',
    label: 'Penghambat Alfa-Glukosidase (Acarbose)',
    patterns: [/\bacarbose\b/i],
    detail:
      'Acarbose menghambat pemecahan karbohidrat kompleks di brush border usus halus untuk menurunkan lonjakan glukosa postprandial (efek samping tersering flatulens/kembung), bukan terapi kegawatan hiperglikemia.',
  },
  {
    id: 'sulfonylurea',
    label: 'Sulfonilurea (Glibenklamid/Glimepirid)',
    patterns: [/\bsulfonilurea\b|\bglibenklamid\b|\bglimepirid\b|\bglipizid\b/i],
    detail:
      'Sulfonilurea merangsang sekresi insulin sel beta secara independen kadar glukosa sehingga berisiko tinggi memicu hipoglikemia berat (terutama glibenklamid pada lansia/gangguan ginjal).',
  },
  {
    id: 'graves',
    label: 'Penyakit Graves',
    patterns: [/\bpenyakit graves\b|\bgraves\b/i],
    detail:
      'Penyakit Graves adalah hipertiroidisme autoimun akibat antibodi TRAb/TSI dengan trias khas tirotoksikosis difus, oftalmopati (eksoftalmus), dan miksedema pretibial.',
  },
  {
    id: 'hashimoto',
    label: 'Tiroiditis Hashimoto',
    patterns: [/\bhashimoto\b/i],
    detail:
      'Tiroiditis Hashimoto merupakan penyebab tersering hipotiroidisme kronis autoimun (anti-TPO positif) dengan goiter difus kenyal tidak nyeri.',
  },
  {
    id: 'feokromositoma',
    label: 'Feokromositoma',
    patterns: [/\bfeokromositoma\b/i],
    detail:
      'Feokromositoma adalah tumor medula adrenal penghasil katekolamin dengan trias episodik sakit kepala, berkeringat banyak, dan palpitasi disertai hipertensi paroksismal berat.',
  },
  {
    id: 'addison',
    label: 'Penyakit Addison / Insufisiensi adrenal',
    patterns: [/\baddison\b|\binsufisiensi adrenal\b/i],
    detail:
      'Penyakit Addison (insufisiensi adrenal primer) ditandai hipotensi, hiponatremia, hiperkalemia, hipoglikemia, dan hiperpigmentasi kulit/mukosa akibat peningkatan ACTH.',
  },
  {
    id: 'cushing',
    label: 'Sindrom Cushing',
    patterns: [/\bcushing\b/i],
    detail:
      'Sindrom Cushing ditandai kelebihan kortisol kronis (moon face, buffalo hump, striae violaseus, hipertensi, hiperglikemia, dan osteoporosis).',
  },
  {
    id: 'conn',
    label: 'Sindrom Conn (Hiperaldosteronisme primer)',
    patterns: [/\bsindrom conn\b|\bhiperaldosteronisme\b/i],
    detail:
      'Sindrom Conn disebabkan hipersekresi aldosteron dengan ciri hipertensi resisten, hipokalemia, alkalosis metabolik, serta rasio aldosteron/renin tinggi.',
  },
  {
    id: 'diabetes_insipidus',
    label: 'Diabetes insipidus',
    patterns: [/\bdiabetes insipidus\b/i],
    detail:
      'Diabetes insipidus adalah defisiensi atau resistensi ADH (vasopresin) yang memicu poliuria sangat encer (osmolalitas urin rendah), polidipsia, dan hipernatremia.',
  },
  {
    id: 'siadh',
    label: 'SIADH',
    patterns: [/\bSIADH\b/i],
    detail:
      'SIADH ditandai sekresi ADH berlebih sehingga terjadi retensi air bebas, hiponatremia euvolemik, hipoosmolalitas serum, namun urin justru hiperosmolar/natrium urin tinggi.',
  },
  {
    id: 'kad',
    label: 'Ketoasidosis Diabetikum (KAD)',
    patterns: [/\bketoasidosis diabetikum\b|\bKAD\b/i],
    detail:
      'KAD ditandai hiperglikemia (> 250 mg/dL), ketonemia/ketonuria positif, dan asidosis metabolik anion gap lebar (pH < 7,3, bikarbonat < 18 mEq/L, napas Kussmaul).',
  },
  {
    id: 'hhs',
    label: 'Status Hiperglikemia Hiperosmolar (HHS)',
    patterns: [/\bHHS\b|\bhiperosmolar\b/i],
    detail:
      'HHS ditandai hiperglikemia sangat berat (> 600 mg/dL), hiperosmolalitas serum (> 320 mOsm/kg), dehidrasi berat, dan penurunan kesadaran tanpa ketosis atau asidosis bermakna.',
  },
  {
    id: 'levotiroksin',
    label: 'Levotiroksin',
    patterns: [/\blevotiroksin\b/i],
    detail:
      'Levotiroksin (T4 sintetik) adalah terapi sulih hormon untuk hipotiroidisme; dikonsumsi pagi hari dalam kondisi perut kosong sebelum makan.',
  },
  {
    id: 'wolff_chaikoff_jod_basedow',
    label: 'Efek Wolff-Chaikoff vs Jod-Basedow',
    patterns: [/\bwolff-?chaikoff\b|\bjod-?basedow\b/i],
    detail:
      'Efek Wolff-Chaikoff adalah inhibisi sintesis hormon tiroid akibat beban iodin akut (memicu hipotiroidisme), sedangkan fenomena Jod-Basedow adalah hipertiroidisme yang dipicu beban iodin pada nodul otonom.',
  },

  // =========================================================================
  // GASTROENTEROHEPATOLOGI (GEH)
  // =========================================================================
  {
    id: 'akalasia',
    label: 'Akalasia esofagus',
    patterns: [/\bakalasia\b|\bbird-?beak\b/i],
    detail:
      'Akalasia ditandai disfagia baik terhadap makanan padat maupun cair sejak awal akibat gagal relaksasi sfingter esofagus bawah, dengan gambaran radiologis bird-beak appearance.',
  },
  {
    id: 'penyakit_crohn',
    label: 'Penyakit Crohn',
    patterns: [/\bcrohn\b/i],
    detail:
      'Penyakit Crohn merupakan IBD yang dapat mengenai seluruh saluran cerna (mulut hingga anus) secara segmental (skip lesions), inflamasi transmural, ulkus dalam/cobblestone, dan sering membentuk fistula.',
  },
  {
    id: 'kolitis_ulseratif',
    label: 'Kolitis ulseratif',
    patterns: [/\bkolitis ulseratif\b/i],
    detail:
      'Kolitis ulseratif hanya menyerang mukosa-submukosa kolon secara kontinu mulai dari rektum ke proksimal (diare berdarah dominan, pseudopolip, lead-pipe sign pada barium enema).',
  },
  {
    id: 'varises_esofagus',
    label: 'Varises esofagus',
    patterns: [/\bvarises esofagus\b/i],
    detail:
      'Ruptur varises esofagus akibat hipertensi portal (sirosis) menimbulkan hematemesis-melena masif; ditangani dengan resusitasi, vasoaktif (oktreotid/terlipressin), profilaksis antibiotik, dan ligasi endoskopik (EVL).',
  },
  {
    id: 'sindrom_gilbert',
    label: 'Sindrom Gilbert',
    patterns: [/\bgilbert\b/i],
    detail:
      'Sindrom Gilbert adalah defek ringan konjugasi bilirubin (UGT1A1) jinak berupa ikterus ringan bilirubin indirek yang muncul saat stres/puasa dengan enzim hati normal.',
  },
  {
    id: 'hepatitis_a',
    label: 'Hepatitis A akut',
    patterns: [/\bhepatitis a\b/i],
    detail:
      'Hepatitis A ditularkan fekal-oral, bersifat akut self-limiting (IgM anti-HAV +) dengan peningkatan tajam transaminase (ALT/AST), dan tidak pernah menjadi kronis atau sirosis.',
  },
  {
    id: 'gerd',
    label: 'GERD',
    patterns: [/\bGERD\b|\brefluks gastroesofageal\b/i],
    detail:
      'GERD ditandai heartburn dan regurgitasi asam terutama setelah makan/berbaring; terapi lini pertama adalah modifikasi gaya hidup dan PPI (omeprazol/lansoprazol).',
  },
  {
    id: 'sbp',
    label: 'Spontaneous Bacterial Peritonitis (SBP)',
    patterns: [/\bSBP\b|\bspontaneous bacterial peritonitis\b/i],
    detail:
      'SBP ditegakkan bila neutrofil (PMN) cairan asites >= 250 sel/uL tanpa sumber perforasi bedah; diterapi sefalosporin generasi ke-3 IV + albumin.',
  },
  {
    id: 'tumor_markers',
    label: 'Penanda Tumor GI/Urologi/Ginekologi',
    patterns: [/\bCA ?19-9\b|\bCEA\b|\bCA-?125\b|\bPSA\b|\bAFP\b/i],
    detail:
      'AFP untuk karsinoma hepatoseluler/yolk sac; CEA untuk kolorektal; CA 19-9 untuk pankreas/bilier; CA-125 untuk kanker ovarium epitelial; PSA spesifik untuk prostat.',
  },
  {
    id: 'parasit_gi',
    label: 'Infeksi Parasit Saluran Cerna',
    patterns: [/\bascaris\b|\benterobius\b|\bentamoeba\b|\bankilostoma\b|\bcacing tambang\b|\btaenia\b|\btrichuris\b/i],
    detail:
      'Ascaris (batuk/sindrom Loeffler, obstruksi); Enterobius (pruritus ani malam hari, Scotch tape); Ancylostoma (anemia defisiensi besi mikrositik); Entamoeba histolytica (disentri amuba berdarah berlendir + trofozoit eritrosit); Taenia (proglotid, sistiserkosis).',
  },
  {
    id: 'metronidazol',
    label: 'Metronidazol',
    patterns: [/\bmetronidazol\b/i],
    detail:
      'Metronidazol menargetkan bakteri anaerob dan protozoa (Giardia, Entamoeba, Trichomonas, Gardnerella, serta bagian eradikasi H. pylori atau C. difficile ringan-sedang bila vankomisin/fidaksomisin tidak tersedia).',
  },

  // =========================================================================
  // NEFROLOGI
  // =========================================================================
  {
    id: 'gnaps',
    label: 'GNAPS (Glomerulonefritis Akut Pascastreptokokus)',
    patterns: [/\bGNAPS\b|\bpascastreptokokus\b/i],
    detail:
      'GNAPS terjadi 1–3 minggu pasca infeksi tenggorok/kulit Streptococcus beta-hemolitikus grup A dengan sindrom nefritik (hematuria gross/dismorfik, hipertensi, edema periorbita, komplemen C3 turun, ASO meningkat).',
  },
  {
    id: 'sindrom_nefrotik',
    label: 'Sindrom nefrotik',
    patterns: [/\bsindrom nefrotik\b|\bminimal change\b/i],
    detail:
      'Sindrom nefrotik ditandai proteinuria masif (> 3,5 g/24 jam atau +3/+4), hipoalbuminemia (< 2,5 g/dL), edema anasarka, dan hiperkolesterolemia tanpa hipertensi/hematuria bermakna pada Minimal Change Disease.',
  },
  {
    id: 'sindrom_alport',
    label: 'Sindrom Alport',
    patterns: [/\balport\b/i],
    detail:
      'Sindrom Alport adalah kelainan kolagen tipe IV herediter (X-linked) dengan trias klasik hematuria progresif/gagal ginjal, tuli sensorineural bilateral, dan kelainan okular (lentikonus anterior).',
  },
  {
    id: 'nefropati_iga',
    label: 'Nefropati IgA (Penyakit Berger)',
    patterns: [/\bnefropati IgA\b|\bberger\b/i],
    detail:
      'Nefropati IgA ditandai episode hematuria makroskopik berulang yang muncul sangat cepat (1–2 hari, synpharyngitic) bersamaan ISPA dengan kadar komplemen C3 normal.',
  },
  {
    id: 'goodpasture',
    label: 'Sindrom Goodpasture',
    patterns: [/\bgoodpasture\b/i],
    detail:
      'Sindrom Goodpasture disebabkan autoantibodi anti-membran basal glomerulus dan alveolus (anti-GBM) yang memicu glomerulonefritis progresif cepat disertai hemoptisis/perdarahan alveolar.',
  },
  {
    id: 'pielonefritis_akut',
    label: 'Pielonefritis akut',
    patterns: [/\bpielonefritis\b/i],
    detail:
      'Pielonefritis akut (ISK atas) ditandai demam tinggi menggigil, nyeri ketok sudut kostovertebra (CVA +), mual-muntah, serta silinder leukosit (WBC cast) pada urinalisis.',
  },
  {
    id: 'sistitis_akut',
    label: 'Sistitis akut',
    patterns: [/\bsistitis\b/i],
    detail:
      'Sistitis akut (ISK bawah) hanya menimbulkan disuria, frekuensi, urgensi, dan nyeri suprapubik tanpa demam sistemik ataupun nyeri ketok CVA.',
  },
  {
    id: 'batu_saluran_kemih',
    label: 'Nefrolitiasis / Ureterolitiasis / Vesikolitiasis',
    patterns: [/\bbatu ginjal\b|\bbatu buli\b|\bnefrolitiasis\b|\bureterolitiasis\b|\bvesikolitiasis\b/i],
    detail:
      'Nefro/ureterolitiasis memicu kolik pinggang menjalar ke lipat paha; batu buli (vesikolitiasis) khas dengan kencing terputus tiba-tiba yang membaik saat berubah posisi.',
  },
  {
    id: 'nefropati_diabetik',
    label: 'Nefropati diabetik',
    patterns: [/\bnefropati diabetik\b/i],
    detail:
      'Nefropati diabetik berkembang kronis bertahap pada DM lama mulai dari mikroalbuminuria hingga makroalbuminuria/CKD (Kimmelstiel-Wilson nodules), bukan sindrom akut mendadak.',
  },
  {
    id: 'spironolakton',
    label: 'Spironolakton',
    patterns: [/\bspironolakton\b/i],
    detail:
      'Spironolakton adalah diuretik hemat kalium antagonis aldosteron yang dapat memperberat hiperkalemia (kontraindikasi pada K+ tinggi atau anuria/gagal ginjal berat).',
  },
  {
    id: 'furosemid',
    label: 'Furosemid',
    patterns: [/\bfurosemid\b/i],
    detail:
      'Furosemid adalah loop diuretic kuat untuk overload cairan/edema paru akut (membuang K+/Na+/Ca2+), namun dikontraindikasikan bila pasien mengalami hipovolemia atau syok.',
  },

  // =========================================================================
  // NEUROLOGI
  // =========================================================================
  {
    id: 'miastenia_gravis',
    label: 'Miastenia gravis',
    patterns: [/\bmiastenia gravis\b|\bpiridostigmin\b/i],
    detail:
      'Miastenia gravis disebabkan autoantibodi terhadap reseptor asetilkolin pascasinaps, ditandai kelemahan otot fluktuatif yang memberat saat beraktivitas/sore hari (ptosis, diplopia) dan membaik setelah istirahat.',
  },
  {
    id: 'gbs',
    label: 'Sindrom Guillain-Barre (GBS)',
    patterns: [/\bguillain-?barre\b|\bGBS\b/i],
    detail:
      'Sindrom Guillain-Barre adalah polineuropati demielinisasi akut pasca-infeksi dengan kelemahan motorik simetris asendens (dari tungkai naik ke atas), arefleksia, dan disosiasi sitoalbumin pada LCS.',
  },
  {
    id: 'poliomielitis',
    label: 'Poliomielitis',
    patterns: [/\bpoliomielitis\b/i],
    detail:
      'Poliomielitis menyerang kornu anterior medula spinalis menyebabkan paralisis flaksid LMN asimetris akut disertai demam tanpa gangguan sensorik.',
  },
  {
    id: 'parkinson',
    label: 'Penyakit Parkinson',
    patterns: [/\bparkinson\b|\blevodopa\b/i],
    detail:
      'Penyakit Parkinson ditandai bradikinesia disertai resting tremor (pill-rolling), rigiditas cogwheel, dan instabilitas postural akibat degenerasi dopaminergik substansia nigra.',
  },
  {
    id: 'neuralgia_trigeminal',
    label: 'Neuralgia trigeminal & Karbamazepin',
    patterns: [/\bneuralgia trigeminal\b|\bkarbamazepin\b/i],
    detail:
      'Neuralgia trigeminal memicu nyeri wajah unilateral tajam seperti tersengat listrik beberapa detik di area N. V yang dipicu sentuhan ringan; terapi pilihannya karbamazepin.',
  },
  {
    id: 'cluster_headache',
    label: 'Cluster headache',
    patterns: [/\bcluster headache\b|\bsakit kepala klaster\b/i],
    detail:
      'Cluster headache berupa nyeri orbita/temporal unilateral sangat hebat berlangsung 15–180 menit dengan gejala otonom ipsilateral (lakrimasi, rinorea, sindrom Horner); terapi akutnya O2 100% dan sumatriptan.',
  },
  {
    id: 'psa',
    label: 'Perdarahan subaraknoid (PSA)',
    patterns: [/\bperdarahan subaraknoid\b|\bPSA\b/i],
    detail:
      'Perdarahan subaraknoid (tersering ruptur aneurisma Berry) menimbulkan thunderclap headache ("nyeri kepala terhebat seumur hidup"), kaku kuduk, dan hiperdensitas di sisterna basalis/sulkus pada CT scan.',
  },
  {
    id: 'edh_sdh',
    label: 'EDH vs SDH',
    patterns: [/\bperdarahan epidural\b|\bEDH\b|\bperdarahan subdural\b|\bSDH\b/i],
    detail:
      'EDH akibat ruptur A. meningea media menunjukkan lucid interval dan lesi bikonveks (lensa) tidak melewati sutura; SDH akibat ruptur bridging vein menunjukkan lesi bulan sabit (crescent) yang dapat melewati sutura.',
  },
  {
    id: 'meningitis_ensefalitis',
    label: 'Meningitis vs Ensefalitis HSV',
    patterns: [/\bmeningitis (viral|bakterial|tb)\b|\basiklovir\b|\bensefalitis\b/i],
    detail:
      'Meningitis bakterial: LCS keruh, PMN tinggi, glukosa sangat rendah; Meningitis TB: dominan limfosit, protein sangat tinggi, glukosa rendah; Ensefalitis HSV: perubahan perilaku/kejang fokal lobus temporal (terapi Asiklovir IV).',
  },
  {
    id: 'alteplase',
    label: 'Trombolisis IV (Alteplase / rTPA)',
    patterns: [/\balteplase\b|\brtpa\b|\btrombolisis\b/i],
    detail:
      'Alteplase IV diindikasikan pada stroke iskemik akut onset < 4,5 jam tanpa perdarahan intrakranial dan TD terkontrol < 185/110 mmHg; kontraindikasi mutlak pada stroke hemoragik.',
  },
  {
    id: 'manitol',
    label: 'Manitol 20%',
    patterns: [/\bmanitol\b/i],
    detail:
      'Manitol 20% adalah diuretik osmotik untuk menurunkan tekanan intrakranial (TIK) akut pada edema serebri/herniasi, bukan pengganti terapi definitif spesifik etiologi bila tidak ada tanda peningkatan TIK.',
  },

  // =========================================================================
  // OBSGYN 1 & 2
  // =========================================================================
  {
    id: 'solusio_plasenta',
    label: 'Solusio plasenta',
    patterns: [/\bsolusio plasenta\b/i],
    detail:
      'Solusio plasenta adalah lepasnya plasenta sebelum waktunya: perdarahan pervaginam kehitaman disertai nyeri perut hebat terus-menerus, uterus tegang seperti papan, syok, dan gawat janin.',
  },
  {
    id: 'plasenta_previa',
    label: 'Plasenta previa',
    patterns: [/\bplasenta previa\b/i],
    detail:
      'Plasenta previa menimbulkan perdarahan merah segar tanpa rasa nyeri (painless) pada kehamilan > 20 minggu dengan uterus tetap relaks/lunak; pemeriksaan dalam (VT) dikontraindikasikan.',
  },
  {
    id: 'vasa_previa',
    label: 'Vasa previa',
    patterns: [/\bvasa previa\b/i],
    detail:
      'Vasa previa terjadi saat pembuluh darah janin melintasi ostium uteri internum; perdarahan muncul segera setelah ketuban pecah diikuti bradikardia janin/sinusoidal yang mengancam nyawa janin.',
  },
  {
    id: 'ruptur_uteri',
    label: 'Ruptur uteri',
    patterns: [/\bruptur uteri\b/i],
    detail:
      'Ruptur uteri khas pada riwayat parut SC/persalinan macet: nyeri perut mendadak hebat diikuti hilangnya his, bagian janin mudah teraba di abdomen, syok maternal, dan DJJ menghilang.',
  },
  {
    id: 'mola_hidatidosa',
    label: 'Mola hidatidosa',
    patterns: [/\bmola hidatidosa\b/i],
    detail:
      'Mola hidatidosa ditandai ukuran uterus lebih besar dari usia kehamilan, hiperemesis berat, keluar jaringan menyerupai anggur, kadar beta-hCG sangat tinggi, dan gambaran snowstorm pada USG.',
  },
  {
    id: 'abortus_tipe',
    label: 'Klasifikasi Abortus',
    patterns: [/\babortus (iminens|insipiens|inkomplit|komplit|missed|septik)\b/i],
    detail:
      'Iminens (OUE tertutup, hasil konsepsi utuh); Insipiens (OUE terbuka, ketuban menonjol, hasil konsepsi belum keluar); Inkomplit (OUE terbuka, sebagian jaringan keluar); Komplit (seluruh jaringan keluar, OUE menutup); Missed (janin mati tertahan, OUE tertutup).',
  },
  {
    id: 'preeklampsia',
    label: 'Preeklampsia / PEB / Eklampsia',
    patterns: [/\bpreeklampsia\b|\beklampsia\b|\bmgso4\b/i],
    detail:
      'Preeklampsia ditegakkan pada usia kehamilan >= 20 minggu dengan TD >= 140/90 mmHg + proteinuria atau disfungsi organ (PEB bila >= 160/110 atau gejala berat); pencegahan/terapi kejang adalah MgSO4.',
  },
  {
    id: 'oksitosin',
    label: 'Oksitosin',
    patterns: [/\boksitosin\b/i],
    detail:
      'Oksitosin digunakan untuk induksi/akselerasi his bila tidak ada CPD/ruptur uteri serta pencegahan/terapi atonia uteri pascapersalinan (10 IU IM/drip IV), dikontraindikasikan bila ada gawat janin atau disproporsi panggul.',
  },
  {
    id: 'asherman',
    label: 'Sindrom Asherman',
    patterns: [/\basherman\b/i],
    detail:
      'Sindrom Asherman menyebabkan amenorea sekunder akibat sinekia/perlengketan intrauterin pasca kuretase atau endometritis dengan kadar hormon gonadotropin/estrogen normal.',
  },
  {
    id: 'turner',
    label: 'Sindrom Turner (45,XO)',
    patterns: [/\bturner\b/i],
    detail:
      'Sindrom Turner (kariotipe 45,XO) adalah penyebab disgenesis gonad dengan ciri perawakan pendek, webbed neck, shield chest, kubitus valgus, amenorea primer, dan FSH/LH sangat tinggi.',
  },
  {
    id: 'mrkh',
    label: 'Sindrom MRKH',
    patterns: [/\bMRKH\b|\bmayer-?rokitansky\b/i],
    detail:
      'Sindrom MRKH (agenesis duktus Mulleri, kariotipe 46,XX) menunjukkan perkembangan payudara dan rambut pubis normal serta fungsi ovarium utuh, namun uterus dan 2/3 proksimal vagina tidak terbentuk.',
  },
  {
    id: 'sheehan',
    label: 'Sindrom Sheehan',
    patterns: [/\bsheehan\b/i],
    detail:
      'Sindrom Sheehan adalah nekrosis hipofisis anterior akibat perdarahan postpartum masif dan syok hipovolemik, ditandai kegagalan laktasi (agalaktia) dan amenorea sekunder pascamelahirkan.',
  },
  {
    id: 'kallmann',
    label: 'Sindrom Kallmann',
    patterns: [/\bkallmann\b/i],
    detail:
      'Sindrom Kallmann adalah hipogonadisme hipogonadotropik kongenital akibat kegagalan migrasi neuron GnRH dan bulbus olfaktorius, khas dengan amenorea primer disertai anosmia/hiposmia.',
  },
  {
    id: 'pcos',
    label: 'Sindrom Ovarium Polikistik (PCOS)',
    patterns: [/\bPCOS\b|\bpolikistik\b/i],
    detail:
      'PCOS ditegakkan berdasarkan kriteria Rotterdam (minimal 2 dari 3: oligo/anovulasi, hiperandrogenisme klinis/biokimiawi seperti hirsutisme/jerawat, dan gambaran polikistik ovarium pada USG).',
  },
  {
    id: 'meigs',
    label: 'Sindrom Meigs',
    patterns: [/\bmeigs\b/i],
    detail:
      'Sindrom Meigs ditandai trias tumor ovarium padat jinak (tersering fibroma ovarium), asites, dan efusi pleura kanan yang sembuh setelah pengangkatan tumor.',
  },
  {
    id: 'adenomiosis_endometriosis',
    label: 'Adenomiosis vs Endometriosis vs Mioma',
    patterns: [/\badenomiosis\b|\bendometriosis\b|\bmioma\b/i],
    detail:
      'Adenomiosis: uterus membesar difus merata, lunak nyeri saat haid dengan menoragia-dismenorea; Mioma uteri: massa berbatas tegas kenyal berbenjol; Endometriosis: implan di luar kavum uteri (kista cokelat/nodul sakrouterina).',
  },
  {
    id: 'bartholin_himen',
    label: 'Kista Bartholin vs Himen Imperforata',
    patterns: [/\bbartholin\b|\bhimen imperforata\b/i],
    detail:
      'Kista/abses Bartholin berupa benjolan di labium mayus posterolateral arah jam 4–5 atau 7–8; Himen imperforata menyebabkan amenorea primer dengan nyeri siklik bulanan, hematokolpos kebiruan menonjol, dan retensi urin.',
  },
  {
    id: 'ims_obsgyn',
    label: 'Infeksi Menular Seksual & Keputihan',
    patterns: [/\btreponema pallidum\b|\bhsv-?2\b|\bulkus mole\b|\bvaginosis bakterialis\b|\bcandida albicans\b|\btrikomoniasis\b/i],
    detail:
      'Treponema pallidum: ulkus durum bersih tidak nyeri (terapi Penisilin G benzatin); H. ducreyi/ulkus mole: ulkus kotor sangat nyeri; HSV-2: vesikel multipel nyeri; BV: bau amis/clue cells; Candida: putih bergumpal/pseudohifa; Trichomonas: kuning kehijauan berbusa/strawberry cervix.',
  },

  // =========================================================================
  // PSIKIATRI
  // =========================================================================
  {
    id: 'skizofrenia_subtipe',
    label: 'Skizofrenia & Subtipenya',
    patterns: [/\bskizofrenia\b/i],
    detail:
      'Skizofrenia memerlukan gejala psikotik aktif >= 1 bulan (PPDGJ-III) atau total >= 6 bulan (DSM-5): Paranoid (waham kejar/halusinasi dominan), Hebefrenik (afek dangkal/inappropriate, disorganisasi perilaku usia muda), Katatonik (stupor, fleksibilitas serea, negativisme), Simpleks (penurunan fungsi perlahan tanpa waham/halusinasi jelas).',
  },
  {
    id: 'gangguan_waham',
    label: 'Gangguan waham menetap',
    patterns: [/\bwaham menetap\b/i],
    detail:
      'Gangguan waham menetap ditandai satu atau lebih waham terorganisasi selama >= 1–3 bulan tanpa halusinasi menonjol ataupun disorganisasi perilaku berat.',
  },
  {
    id: 'psikotik_akut',
    label: 'Gangguan psikotik akut',
    patterns: [/\bpsikotik akut\b/i],
    detail:
      'Gangguan psikotik akut muncul mendadak (< 2 minggu) dengan gejala psikotik polimorfik dan pulih penuh dalam < 1–3 bulan.',
  },
  {
    id: 'skizoafektif',
    label: 'Gangguan skizoafektif',
    patterns: [/\bskizoafektif\b/i],
    detail:
      'Gangguan skizoafektif memperlihatkan gejala skizofrenia dan episode mood mayor (mania/depresi) secara bersamaan dan menonjol, serta harus ada >= 2 minggu gejala psikotik tanpa mood.',
  },
  {
    id: 'gangguan_panik',
    label: 'Gangguan panik',
    patterns: [/\bgangguan panik\b/i],
    detail:
      'Gangguan panik ditandai serangan ketakutan intens mendadak memuncak dalam beberapa menit (palpitasi, sesak, rasa akan mati) berulang tanpa pemicu spesifik disertai kecemasan antisipatorik.',
  },
  {
    id: 'ocd',
    label: 'Obsessive-Compulsive Disorder (OCD)',
    patterns: [/\bOCD\b|\bobsesif\b/i],
    detail:
      'OCD ditandai pikiran/dorongan obsesif berulang yang bersifat egodistonik dan menimbulkan kecemasan, diredakan oleh perilaku kompulsif berulang.',
  },
  {
    id: 'konversi_malingering',
    label: 'Gangguan konversi vs Malingering vs Somatisasi',
    patterns: [/\bkonversi\b|\bmalingering\b|\bsomatisasi\b|\bfactitious\b/i],
    detail:
      'Gangguan konversi: defisit neurologis fungsional tidak disadari tanpa kelainan organik pasca stresor (sering la belle indifference); Malingering: pura-pura sakit secara sadar demi keuntungan eksternal (izin/uang/hukum); Factitious: mencari peran pasien tanpa insentif eksternal.',
  },
  {
    id: 'kepribadian',
    label: 'Gangguan kepribadian (Klaster A/B/C)',
    patterns: [/\bkepribadian (skizoid|paranoid|skizotipal|antisosial|ambang|histrionik|narsistik|menghindar|dependen|anankastik)\b/i],
    detail:
      'Skizoid: penyendiri/afek datar tidak berminat relasi sosial; Paranoid: pencuriga kronis; Antisosial: melanggar hak orang lain tanpa penyesalan; Ambang: instabilitas emosi/impulsif/ancaman bunuh diri; Menghindar: ingin bergaul tetapi takut ditolak; Anankastik: perfeksionis kaku.',
  },
  {
    id: 'siklotimia_fobia',
    label: 'Siklotimia vs Fobia sosial',
    patterns: [/\bsiklotimia\b|\bfobia sosial\b/i],
    detail:
      'Siklotimia adalah fluktuasi kronis (>= 2 tahun) episode hipomanik ringan dan depresi ringan tanpa memenuhi episode penuh; Fobia sosial adalah ketakutan bermakna terhadap situasi sosial/dinilai orang lain.',
  },
  {
    id: 'sindrom_serotonin_snm',
    label: 'Sindrom Serotonin vs SNM',
    patterns: [/\bsindrom serotonin\b|\bSNM\b|\bneuroleptik maligna\b/i],
    detail:
      'Sindrom serotonin (akibat SSRI/kombinasi serotonergik) khas hiperrefleksia, klonus, tremor, dan diare; Sindrom Neuroleptik Maligna (akibat antipsikotik) khas rigiditas pipa timah (lead-pipe), demam sangat tinggi, instabilitas otonom, dan CPK melonjak drastis.',
  },

  // =========================================================================
  // THT-KL
  // =========================================================================
  {
    id: 'meniere',
    label: 'Penyakit Meniere',
    patterns: [/\bmeniere\b/i],
    detail:
      'Penyakit Meniere (hidrops endolimfe) ditandai trias klasik: vertigo berputar episodik (menit–jam), tinitus, dan tuli sensorineural fluktuatif (terutama frekuensi rendah) disertai rasa penuh di telinga.',
  },
  {
    id: 'neuritis_vestibularis',
    label: 'Neuritis vestibularis',
    patterns: [/\bneuritis vestibularis\b/i],
    detail:
      'Neuritis vestibularis memicu vertigo akut berat menetap beberapa hari pasca infeksi virus TANPA keluhan pendengaran (berbeda dengan labirintitis yang disertai tuli).',
  },
  {
    id: 'kolesteatoma',
    label: 'Kolesteatoma / OMSK tipe bahaya',
    patterns: [/\bkolesteatoma\b|\bOMSK tipe bahaya\b/i],
    detail:
      'Kolesteatoma pada OMSK tipe bahaya menimbulkan otorea kronis berbau sangat busuk, perforasi atik/marginal, dan erosi tulang yang membutuhkan mastoidektomi.',
  },
  {
    id: 'serumen_otomikosis',
    label: 'Serumen obturan vs Otomikosis',
    patterns: [/\bserumen\b|\botomikosis\b/i],
    detail:
      'Serumen obturan merupakan sumbatan kotoran telinga tanpa inflamasi atau hifa; Otomikosis ditandai telinga sangat gatal dengan debris hifa berfilamen/spora hitam ("wet newspaper").',
  },
  {
    id: 'otosklerosis_presbikusis',
    label: 'Otosklerosis vs Presbikusis',
    patterns: [/\botosklerosis\b|\bpresbikusis\b/i],
    detail:
      'Otosklerosis menyebabkan tuli konduktif progresif (fiksasi stapes, parakusis Willisii, Carhart notch 2000 Hz, Schwartze sign) pada usia muda; Presbikusis adalah tuli sensorineural simetris nada tinggi progresif pada usia lanjut.',
  },
  {
    id: 'kista_leher',
    label: 'Kista duktus tiroglosus vs Kista brankialis',
    patterns: [/\btiroglosus\b|\bbrankialis\b/i],
    detail:
      'Kista duktus tiroglosus terletak di garis tengah leher dan ikut bergerak ke atas saat menelan atau menjulurkan lidah; Kista celah brankialis berada di leher lateral sepanjang tepi anterior m. sternokleidomastoideus.',
  },
  {
    id: 'rinitis_tipe',
    label: 'Rinitis alergi / vasomotor / medikamentosa',
    patterns: [/\brinitis (alergi|vasomotor|medikamentosa)\b/i],
    detail:
      'Rinitis alergi (IgE-mediated, mukosa pucat livid, riwayat atopi); Rinitis vasomotor (dipicu perubahan suhu/iritan tanpa atopi); Rinitis medikamentosa (kongesti rebound akibat pemakaian dekongestan topikal > 5 hari).',
  },
  {
    id: 'croup_epiglotitis',
    label: 'Steeple sign (Croup) vs Thumbprint sign (Epiglotitis)',
    patterns: [/\bsteeple sign\b|\bthumbprint sign\b|\bepiglotitis\b|\bcroup\b/i],
    detail:
      'Steeple sign adalah penyempitan subglotis pada Croup (batuk menggonggong); Thumbprint sign adalah pembengkakan epiglotis pada Epiglotitis akut (H. influenzae, posisi tripod, drooling, hindari depresan lidah).',
  },
  {
    id: 'angiofibroma_knf',
    label: 'Angiofibroma nasofaring (JNA) vs KNF',
    patterns: [/\bangiofibroma\b|\bholman-?miller\b|\bfossa rosenmuller\b/i],
    detail:
      'Angiofibroma nasofaring belia (JNA) khas pada remaja laki-laki dengan epistaksis masif dan Holman-Miller sign (kontraindikasi biopsi poli); KNF khas orang dewasa dengan benjolan leher, OME unilateral, diplopia N. VI, dan biopsi nasoendoskopi.',
  },
  {
    id: 'herpes_zoster_otikus',
    label: 'Herpes zoster otikus (Sindrom Ramsay Hunt)',
    patterns: [/\bherpes zoster otikus\b|\bramsay hunt\b/i],
    detail:
      'Sindrom Ramsay Hunt disebabkan reaktivasi VZV di ganglion genikulatum dengan trias otalgia hebat, vesikel di daun telinga/liang telinga, dan paresis N. VII perifer ipsilateral.',
  },
  {
    id: 'polip_antrokoanal',
    label: 'Polip antrokoanal',
    patterns: [/\bpolip antrokoanal\b/i],
    detail:
      'Polip antrokoanal merupakan polip soliter unilateral yang tumbuh dari sinus maksilaris menembus ostium menuju koana/nasofaring, tersering pada dewasa muda/anak.',
  },

  // =========================================================================
  // TAMBAHAN KONSEP HIGH-YIELD LINTAS BIDANG
  // =========================================================================
  {
    id: 'trias_virchow',
    label: 'Trias Virchow',
    patterns: [/\btrias virchow\b/i],
    detail:
      'Trias Virchow menjelaskan faktor risiko trombosis vena dalam (DVT) maupun emboli paru: stasis aliran darah, cedera endotel pembuluh darah, dan hiperkoagulabilitas.',
  },
  {
    id: 'ulkus_duodenum_gaster',
    label: 'Ulkus duodenum vs Ulkus gaster',
    patterns: [/\bulkus duodenum\b|\bulkus gaster\b|\bgastritis erosif\b/i],
    detail:
      'Ulkus duodenum umumnya nyeri epigastrium 2–3 jam pascamakan/malam hari yang membaik setelah makan; ulkus gaster justru nyeri memberat segera saat makan; gastritis erosif ditandai erosi mukosa superfisial.',
  },
  {
    id: 'antidotum_toksikologi',
    label: 'Antidotum spesifik (Flumazenil, Nalokson, Atropin, NAC)',
    patterns: [/\bflumazenil\b|\bnalokson\b|\batropin\b|\bn-?asetilsistein\b|\bmisoprostol\b/i],
    detail:
      'Flumazenil adalah antagonis benzodiazepin; Nalokson adalah antagonis opioid (depresi napas/pinpoint pupil); Atropin adalah antimuskarinik untuk keracunan organofosfat atau bradikardia simtomatik; Misoprostol adalah analog PGE1 untuk induksi/atonia/proteksi mukosa.',
  },
  {
    id: 'vitamin_defisiensi',
    label: 'Vitamin & Defisiensi Mikronutrien',
    patterns: [/\bvitamin b12\b|\bvitamin c\b|\bskorbut\b|\basam folat\b|\bvitamin k\b|\brakitis\b|\bkalsium\b/i],
    detail:
      'Defisiensi Vitamin B12 menimbulkan anemia megaloblastik + neuropati perifer/kolumna dorsalis; Asam folat menimbulkan anemia megaloblastik tanpa gejala neurologis; Vitamin C (Skorbut) memicu gusi berdarah & penyembuhan luka buruk; Vitamin K diperlukan faktor koagulasi II, VII, IX, X; Defisiensi Vitamin D/kalsium memicu rakitis/osteomalasia.',
  },
  {
    id: 'sglt2i_insulin',
    label: 'SGLT2 Inhibitor (Empagliflozin) & Insulin',
    patterns: [/\bempagliflozin\b|\bdapagliflozin\b|\bsglt-?2\b|\binsulin (basal|iv)\b|\bketoasidosis euglikemik\b/i],
    detail:
      'SGLT2i (Empagliflozin/Dapagliflozin) menurunkan reabsorpsi glukosa ginjal (risiko ISK/kandidiasis genital & ketoasidosis euglikemik); Insulin basal dimulai pada DMT2 bila HbA1c >= 9–10% atau gagal OHO kombinasi, sedangkan Insulin IV khusus kegawatan KAD/HHS.',
  },
  {
    id: 'krisis_tiroid_miksedema',
    label: 'Krisis tiroid & Koma miksedema',
    patterns: [/\bkrisis tiroid\b|\bthyroid storm\b|\bkoma miksedema\b|\bhipertiroidisme\b|\bhipotiroidisme\b|\badenoma toksik\b/i],
    detail:
      'Krisis tiroid (hipertiroid mengancam nyawa: demam tinggi, takikardia berat, delirium) membutuhkan PTU, propranolol, iodin, dan hidrokortison; Koma miksedema (hipotiroid berat: hipotermia, bradikardia, hipoventilasi) membutuhkan levotiroksin IV + hidrokortison.',
  },
  {
    id: 'karsinoma_tiroid',
    label: 'Karsinoma tiroid (Papiler/Folikuler/Meduler/Anaplastik)',
    patterns: [/\bkarsinoma.*tiroid\b|\bkalsitonin\b/i],
    detail:
      'Papiler (tersering, Orphan Annie eye nuclei, psammoma bodies); Folikuler (metastasis hematogen, tidak bisa dibedakan dari adenoma lewat FNAB saja); Meduler (sel parafolikuler C, penanda kalsitonin meningkat, MEN 2); Anaplastik (usia tua, tumbuh sangat cepat, prognosis buruk).',
  },
  {
    id: 'paratiroid_elektrolit',
    label: 'Hiperparatiroidisme vs Hipoparatiroidisme',
    patterns: [/\b(hiper|hipo)paratiroidisme\b/i],
    detail:
      'Hiperparatiroidisme primer meningkatkan PTH dan kalsium serum (stones, bones, abdominal groans, psychiatric moans); Hipoparatiroidisme (sering pasca tiroidektomi) menurunkan PTH menyebabkan hipokalsemia dengan Chvostek dan Trousseau sign positif.',
  },
  {
    id: 'gangguan_asam_basa_elektrolit',
    label: 'Asam Basa & Sindrom Tubulus Ginjal',
    patterns: [/\balkalosis (metabolik|respiratorik)\b|\bhiperkalemia\b|\bsindrom bartter\b|\bnatrium bikarbonat\b/i],
    detail:
      'Alkalosis metabolik (pH & HCO3- naik, misal muntah persisten/diuretik); Alkalosis respiratorik (pH naik, PaCO2 turun akibat hiperventilasi); Sindrom Bartter menyerupai efek loop diuretic (hipokalemia, alkalosis metabolik, TD normal); Hiperkalemia berat (K+ > 6,5 atau perubahan EKG) diterapi Ca glukonas IV terlebih dahulu untuk stabilisasi membran jantung.',
  },
  {
    id: 'peutz_jeghers_lynch',
    label: 'Poliposis & Kanker GI Herediter (Peutz-Jeghers, Lynch)',
    patterns: [/\bpeutz-?jeghers\b|\bsindrom lynch\b/i],
    detail:
      'Sindrom Peutz-Jeghers ditandai polip hamartoma saluran cerna disertai makula hiperpigmentasi mukokutan (bibir/mukosa bukal); Sindrom Lynch (HNPCC) disebabkan mutasi gen mismatch repair DNA tanpa poliposis masif.',
  },
  {
    id: 'wilson_hemokromatosis',
    label: 'Penyakit Wilson & Hemokromatosis',
    patterns: [/\bpenyakit wilson\b|\bhemokromatosis\b/i],
    detail:
      'Penyakit Wilson adalah penumpukan tembaga (seruloplasmin rendah, cincin Kayser-Fleischer di kornea, gangguan hati & ekstrapiramidal); Hemokromatosis adalah penumpukan besi berlebih (feritin & saturasi transferin sangat tinggi, sirosis, diabetes, kulit perunggu).',
  },
  {
    id: 'higroma_dermoid_leher',
    label: 'Higroma kistik & Kista dermoid',
    patterns: [/\bhigroma kistik\b|\bkista dermoid\b/i],
    detail:
      'Higroma kistik (limfangioma) terletak di trigonum posterior leher bayi/anak bersifat lunak berfluktuasi dan transiluminasi sangat positif; Kista dermoid berisi elemen ektodermal padat (rambut/sebum) dengan transiluminasi negatif.',
  },
  {
    id: 'volvulus_divertikulitis_boerhaave',
    label: 'Volvulus, Divertikulitis & Sindrom Boerhaave',
    patterns: [/\bvolvulus\b|\bdivertikulitis\b|\bboerhaave\b/i],
    detail:
      'Volvulus sigmoid khas gambaran coffee bean sign pada foto abdomen; Divertikulitis akut menimbulkan nyeri perut kiri bawah disertai demam dan leukositosis; Sindrom Boerhaave adalah ruptur esofagus transmural pasca muntah hebat (trias Mackler: muntah, nyeri dada, emfisema subkutis).',
  },
  {
    id: 'hepar_abscess_budd_chiari_atresia',
    label: 'Abses hepar amuba, Budd-Chiari & Atresia bilier',
    patterns: [/\babses.*(amuba|hepar|hati)\b|\bbudd-?chiari\b|\batresia bilier\b|\bhepatitis autoimun\b|\bsirosis bilier\b/i],
    detail:
      'Abses hepar amuba menimbulkan demam + nyeri RUQ + pus cokelat ("anchovy paste"); Sindrom Budd-Chiari adalah trombosis vena hepatika (nyeri RUQ, asites, hepatomegali); Atresia bilier menimbulkan ikterus kolestatik neonatus > 2 minggu dengan feses akolik.',
  },
  {
    id: 'prolaktinoma_hipofisis',
    label: 'Tumor hipofisis & Prolaktinoma',
    patterns: [/\btumor hipofisis\b|\bprolaktinoma\b|\bhiperprolaktinemia\b/i],
    detail:
      'Prolaktinoma/tumor hipofisis memicu peningkatan prolaktin (galaktorea, amenorea) dan bila menekan kiasma optikum menyebabkan hemianopsia bitemporal; terapi lini pertama prolaktinoma adalah agonis dopamin (kabergolin/bromokriptin).',
  },
  {
    id: 'zon_zollinger_insulinoma',
    label: 'Sindrom Zollinger-Ellison & Insulinoma',
    patterns: [/\bzollinger-?ellison\b|\binsulinoma\b/i],
    detail:
      'Sindrom Zollinger-Ellison disebabkan gastrinoma pankreas/duodenum yang memicu ulkus peptikum multipel refrakter + diare kronis; Insulinoma ditandai Trias Whipple (hipoglikemia saat puasa, gejala neuroglikopenik, membaik setelah pemberian glukosa).',
  },
  {
    id: 'neurologi_signs_ syndromes',
    label: 'Bell palsy, BPPV, Horner, Siringomielia & NPH',
    patterns: [/\bbell'?s? palsy\b|\bBPPV\b|\bsindrom horner\b|\bsiringomielia\b|\bhidrosefalus tekanan normal\b|\bneuritis optik\b/i],
    detail:
      'Bell palsy: paresis N. VII perifer ipsilateral (dahi tak bisa berkerut); BPPV: vertigo posisi singkat < 1 menit (Dix-Hallpike +, terapi Epley); Sindrom Horner: ptosis, miosis, anhidrosis; NPH: trias demensia, gangguan jalan (magnetic gait), dan inkontinensia urin; Siringomielia: hilangnya nyeri/suhu bilateral pola jubah (cape-like).',
  },
  {
    id: 'psikiatri_tambahan',
    label: 'PTSD, Gangguan penyesuaian, Haloperidol & Metilfenidat',
    patterns: [/\bPTSD\b|\bgangguan penyesuaian\b|\bhaloperidol\b|\bmetilfenidat\b/i],
    detail:
      'PTSD ditandai kilas balik/mimpi buruk & hiperarousal > 1 bulan pasca trauma berat; Gangguan penyesuaian muncul <= 3 bulan pasca stresor ringan-sedang tanpa kriteria gangguan mayor; Haloperidol adalah antipsikotik tipikal berisiko tinggi efek ekstrapiramidal; Metilfenidat adalah stimulan untuk ADHD.',
  },
  {
    id: 'tumor_uro_ortho_kulit',
    label: 'Tumor Wilms, Osteokondroma, Artritis septik & Basal sel',
    patterns: [/\btumor wilms\b|\bosteokondroma\b|\bartritis septik\b|\bkarsinoma sel basal\b|\blimfoma hodgkin\b/i],
    detail:
      'Tumor Wilms (nefroblastoma): massa abdomen anak yang tidak melewati garis tengah; Osteokondroma: tumor tulang jinak bertangkai (exostosis); Artritis septik: sendi bengkak, merah, sangat nyeri saat gerak pasif & demam (butuh artrosentesis + antibiotik IV); Karsinoma sel basal: nodul mutiara tepi meninggi dengan telangiektasis di wajah.',
  },
  {
    id: 'obsgyn_tambahan_2',
    label: 'Kanker serviks, Koriokarsinoma, Mastitis & Hiperemesis',
    patterns: [/\bkanker serviks\b|\bkoriokarsinoma\b|\bmastitis\b|\bhiperemesis gravidarum\b|\bkondiloma\b|\booforektomi\b/i],
    detail:
      'Kanker serviks khas perdarahan pascasanggama & serviks rapuh mudah berdarah; Koriokarsinoma merupakan keganasan trofoblas pasca mola/kehamilan dengan beta-hCG melonjak & metastasis paru (cannonball); Mastitis adalah infeksi payudara menyusui (tetap lanjutkan menyusui + antibiotik); Hiperemesis gravidarum ditandai muntah berat kehamilan dengan ketonuria & dehidrasi.',
  },
  {
    id: 'batu_struvit_oksalat_syok',
    label: 'Batu struvit vs Kalsium oksalat & Syok',
    patterns: [/\bbatu struvit\b|\bkalsium oksalat\b|\bsyok anafilaktik\b|\bsyok septik\b/i],
    detail:
      'Batu struvit (MgNH4PO4) berbentuk staghorn di urin basa akibat bakteri penghasil urease (Proteus); Kalsium oksalat tersering bersifat radioopak berbentuk amplop; Syok anafilaktik ditangani segera dengan epinefrin 0,3–0,5 mg IM di paha anterolateral; Syok septik membutuhkan resusitasi kristaloid & norepinefrin.',
  },
  {
    id: 'autoantibodi_serologi',
    label: 'Penanda Serologi & Autoantibodi',
    patterns: [/\banti-?dsDNA\b|\bHBsAg\b|\btes widal\b|\basetazolamid\b|\bnifedipin\b/i],
    detail:
      'Anti-dsDNA spesifik untuk SLE aktif (nefritis lupus); HBsAg menandakan infeksi Hepatitis B aktif; Tes Widal memiliki sensitivitas/spesifisitas terbatas untuk demam tifoid dibanding kultur darah/tubex; Asetazolamid menghambat karbonik anhidrase (glaukoma/TIK); Nifedipin adalah CCB dihidropiridin untuk tokolitik atau antihipertensi.',
  },
  {
    id: 'saraf_otak_tambahan',
    label: 'Saraf Perifer & Lobus Otak',
    patterns: [/\bnervus (fasialis|muskulokutaneus|femoralis|obturatorius|frenikus)\b|\blobus oksipitalis\b|\bserebelum\b|\bstroke batang otak\b/i],
    detail:
      'N. fasialis (otot ekspresi wajah); N. muskulokutaneus (fleksor lengan atas); N. femoralis (ekstensi lutut); N. obturatorius (adduksi paha); N. frenikus (diafragma); Lobus oksipitalis (korteks visual/hemianopsia homonim); Serebelum (ataksia, dismetria, disdiadokokinesia).',
  },
  {
    id: 'antiplatelet_antikoagulan',
    label: 'Aspirin / Clopidogrel / Heparin / Warfarin',
    patterns: [/\baspirin\b|\bklopidogrel\b|\bclopidogrel\b|\bheparin\b|\bwarfarin\b/i],
    detail:
      'Aspirin dan klopidogrel adalah antiplatelet untuk stroke iskemik non-kardioemboli/sindrom koroner akut; heparin dan warfarin adalah antikoagulan untuk tromboemboli/fibrilasi atrium (kontraindikasi pada perdarahan aktif).',
  },
  {
    id: 'tanda_kehamilan_tidak_pasti',
    label: 'Tanda Presumptif & Probable Kehamilan',
    patterns: [/\bamenorea\b|\bmual muntah\b|\blinea nigra\b|\bchadwick\b|\bhegar\b|\bgoodell\b|\bhartman\b|\bbraxton hicks\b|\bbeta-?hcg\b|\bβ-?hcg\b/i],
    detail:
      'Amenorea, mual muntah, dan linea nigra termasuk tanda presumptif (tidak pasti); Chadwick, Hegar, Goodell sign, kontraksi Braxton Hicks, dan kadar beta-hCG positif termasuk tanda mungkin/probable yang masih bisa ditemukan pada kondisi lain (misal mola/tumor).',
  },
  // =========================================================================
  // IKM (EPIDEMIOLOGI, BIOSTATISTIK, KESMAS, BIOETIKA & K3)
  // =========================================================================
  {
    id: 'ikm_study_designs',
    label: 'Desain Penelitian Epidemiologi',
    patterns: [/\bkohort\b|\bkasus-?kontrol\b|\bpotong lintang\b|\bcross-?sectional\b|\bekologis\b|\buji klinis\b/i],
    detail:
      'Potong lintang (cross-sectional) mengukur paparan & penyakit bersamaan (ukuran PR); Kasus-kontrol berawal dari sakit vs sehat ke masa lalu (ukuran OR); Kohort mengikuti paparan ke penyakit (ukuran RR); Uji klinis merupakan studi eksperimental acak.',
  },
  {
    id: 'ikm_biostatistik_uji',
    label: 'Uji Statistik Parametrik vs Non-Parametrik',
    patterns: [/\bchi-?square\b|\bfisher exact\b|\bmcnemar\b|\bwilcoxon\b|\bmann-?whitney\b|\bkruskal-?wallis\b|\banova\b|\bpearson\b|\bspearman\b|\bt-?test\b/i],
    detail:
      'T-test independen/ANOVA untuk numerik normal antar kelompok berbeda (non-parametriknya Mann-Whitney/Kruskal-Wallis); Paired T-test/Repeated ANOVA untuk numerik normal berpasangan (non-parametriknya Wilcoxon/Friedman); Chi-Square/Fisher Exact untuk kategorik tidak berpasangan; McNemar untuk kategorik berpasangan; Pearson/Spearman untuk korelasi.',
  },
  {
    id: 'ikm_biases',
    label: 'Bias Penelitian Epidemiologi',
    patterns: [/\brecall bias\b|\bhawthorne\b|\blead-?time\b|\blength-?time\b|\bberkson\b|\bselection bias\b/i],
    detail:
      'Recall bias terjadi karena perbedaan daya ingat kasus vs kontrol; Hawthorne effect terjadi karena subjek berubah saat diamati; Berkson bias terjadi akibat perbedaan probabilitas dirawat di RS; Lead-time bias membuat survival tampak lebih lama akibat deteksi dini tanpa menunda kematian; Length-time bias menjaring tumor tumbuh lambat.',
  },
  {
    id: 'ikm_puskesmas_manajemen',
    label: 'Manajemen Puskesmas & Posyandu',
    patterns: [/\bRUK\b|\bRPK\b|\blokakarya mini\b|\bposyandu\b|\bPIS-?PK\b|\bIKS\b|\bkapitasi\b|\bINA-?CBG/i],
    detail:
      'RUK disusun untuk usulan tahun N+1 sedangkan RPK untuk pelaksanaan tahun berjalan; Lokmin bulanan bersifat internal sedangkan tribulanan lintas sektor; Posyandu Mandiri memiliki dana sehat >= 50% KK; Kapitasi adalah pembayaran prospektif FKTP sedangkan INA-CBGs di RS.',
  },
  {
    id: 'ikm_bioetika_kaidah',
    label: '4 Kaidah Dasar Bioetika',
    patterns: [/\bautonomy\b|\bbeneficence\b|\bnon-?maleficence\b|\bjustice\b|\bpaternalisme\b|\beuthanasia\b/i],
    detail:
      'Autonomy menghormati hak keputusan pasien kompeten; Beneficence berbuat terbaik bagi kebaikan pasien; Non-maleficence mencegah bahaya/primum non nocere; Justice menjamin keadilan distribusi layanan tanpa diskriminasi.',
  },
  {
    id: 'ikm_family_tools',
    label: 'Instrumen Kedokteran Keluarga',
    patterns: [/\bgenogram\b|\bfamily apgar\b|\bSCREEM\b|\becomap\b|\bfamily lifeline\b|\bfamily circle\b/i],
    detail:
      'Genogram memetakan riwayat biologis-herediter >= 3 generasi; Family APGAR mengukur fungsi dukungan internal keluarga (8-10 fungsional, 4-7 sedang, 0-3 berat); SCREEM mengidentifikasi sumber daya & hambatan; Family Circle memetakan interaksi & cakupan penyakit infeksius keluarga; Lifeline mencatat kronologi stresor hidup.',
  },
  {
    id: 'ikm_jkn_fraud_cmg_kris',
    label: 'JKN (Special CMG, Fraud PMK 16/2019, KRIS & Jasa Raharja)',
    patterns: [/\bspecial cmg\b|\bupcoding\b|\bphantom billing\b|\bKRIS\b|\bjasa raharja\b/i],
    detail:
      'Special CMG adalah top-up klaim INA-CBG (special drug/procedure/prosthese/investigation, subacute, chronic); Upcoding menaikkan kode diagnosis ringan menjadi berat sedangkan Phantom billing menagihkan layanan fiktif; KRIS (Perpres 59/2024) mengecualikan perinatologi, ICU, jiwa, dan fasilitas khusus; Jasa Raharja menjamin KLL angkutan umum/ganda/tabrak lari (maks 20 jt rawat, 50 jt meninggal/cacat) dan mengecualikan laka tunggal.',
  },
  {
    id: 'ikm_ilp_risiko_komunikasi',
    label: 'Posyandu ILP, FMEA, SPIKES & Five-Star Doctor',
    patterns: [/\bposyandu ilp\b|\bFMEA\b|\bSPIKES\b|\bfive-?star doctor\b/i],
    detail:
      'Posyandu ILP (Permendagri 13/2024) menempatkan Pelayanan Kesehatan di Meja 4 dan Penyuluhan di Meja 5; FMEA adalah analisis risiko prospektif (Severity x Occurrence x Detectability) berbeda dari RCA retrospektif; SPIKES adalah protokol menyampaikan berita buruk; Five-Star Doctor mencakup Care provider, Communicator, Community leader, Decision-maker, dan Manager.',
  },
];

