import { MaterialPack, Participant, Question } from '../types';
import { BEDAH_QUESTIONS } from './packs/bedah';
import { BEDAH_P2_QUESTIONS } from './packs/bedah_p2';
import { BEDAH_P3_QUESTIONS } from './packs/bedah_p3';
import { BEDAH_P4_QUESTIONS } from './packs/bedah_p4';
import { BEDAH_P5_QUESTIONS } from './packs/bedah_p5';
import { BEDAH_P6_QUESTIONS } from './packs/bedah_p6';
import { ENDOKRIN_QUESTIONS } from './packs/endokrin';
import { ENDOKRIN_P2_QUESTIONS } from './packs/endokrin_p2';
import { ENDOKRIN_P3_QUESTIONS } from './packs/endokrin_p3';
import { ENDOKRIN_P4_QUESTIONS } from './packs/endokrin_p4';
import { ENDOKRIN_P5_QUESTIONS } from './packs/endokrin_p5';
import { ENDOKRIN_P6_QUESTIONS } from './packs/endokrin_p6';
import { GEH_QUESTIONS } from './packs/geh';
import { GEH_P2_QUESTIONS } from './packs/geh_p2';
import { GEH_P3_QUESTIONS } from './packs/geh_p3';
import { GEH_P4_QUESTIONS } from './packs/geh_p4';
import { GEH_P5_QUESTIONS } from './packs/geh_p5';
import { GEH_P6_QUESTIONS } from './packs/geh_p6';
import { IKM_QUESTIONS } from './packs/ikm';
import { IKM_P2_QUESTIONS } from './packs/ikm_p2';
import { IKM_P3_QUESTIONS } from './packs/ikm_p3';
import { IKM_P4_QUESTIONS } from './packs/ikm_p4';
import { IKM_P5_QUESTIONS } from './packs/ikm_p5';
import { IKM_P6_QUESTIONS } from './packs/ikm_p6';
import { NEFROLOGI_QUESTIONS } from './packs/nefrologi';
import { NEFROLOGI_P2_QUESTIONS } from './packs/nefrologi_p2';
import { NEFROLOGI_P3_QUESTIONS } from './packs/nefrologi_p3';
import { NEFROLOGI_P4_QUESTIONS } from './packs/nefrologi_p4';
import { NEFROLOGI_P5_QUESTIONS } from './packs/nefrologi_p5';
import { NEFROLOGI_P6_QUESTIONS } from './packs/nefrologi_p6';
import { NEUROLOGI_QUESTIONS } from './packs/neurologi';
import { NEUROLOGI_P2_QUESTIONS } from './packs/neurologi_p2';
import { NEUROLOGI_P3_QUESTIONS } from './packs/neurologi_p3';
import { NEUROLOGI_P4_QUESTIONS } from './packs/neurologi_p4';
import { NEUROLOGI_P5_QUESTIONS } from './packs/neurologi_p5';
import { NEUROLOGI_P6_QUESTIONS } from './packs/neurologi_p6';
import { OBSGYN1_QUESTIONS } from './packs/obsgyn1';
import { OBSGYN1_P2_QUESTIONS } from './packs/obsgyn1_p2';
import { OBSGYN1_P3_QUESTIONS } from './packs/obsgyn1_p3';
import { OBSGYN1_P4_QUESTIONS } from './packs/obsgyn1_p4';
import { OBSGYN1_P5_QUESTIONS } from './packs/obsgyn1_p5';
import { OBSGYN1_P6_QUESTIONS } from './packs/obsgyn1_p6';
import { OBSGYN2_QUESTIONS } from './packs/obsgyn2';
import { OBSGYN2_P2_QUESTIONS } from './packs/obsgyn2_p2';
import { OBSGYN2_P3_QUESTIONS } from './packs/obsgyn2_p3';
import { OBSGYN2_P4_QUESTIONS } from './packs/obsgyn2_p4';
import { OBSGYN2_P5_QUESTIONS } from './packs/obsgyn2_p5';
import { OBSGYN2_P6_QUESTIONS } from './packs/obsgyn2_p6';
import { PSIKIATRI_QUESTIONS } from './packs/psikiatri';
import { PSIKIATRI_P2_QUESTIONS } from './packs/psikiatri_p2';
import { PSIKIATRI_P3_QUESTIONS } from './packs/psikiatri_p3';
import { PSIKIATRI_P4_QUESTIONS } from './packs/psikiatri_p4';
import { PSIKIATRI_P5_QUESTIONS } from './packs/psikiatri_p5';
import { PSIKIATRI_P6_QUESTIONS } from './packs/psikiatri_p6';
import { THT_QUESTIONS } from './packs/tht';
import { THT_P2_QUESTIONS } from './packs/tht_p2';
import { THT_P3_QUESTIONS } from './packs/tht_p3';
import { THT_P4_QUESTIONS } from './packs/tht_p4';
import { THT_P5_QUESTIONS } from './packs/tht_p5';
import { THT_P6_QUESTIONS } from './packs/tht_p6';

export const DEFAULT_PARTICIPANT: Participant = {
  name: 'dr. Nia Thosimomia Tamimi',
  email: 'nia.thosimomia@fk-kedokteran.ac.id',
  category: 'Try Out CBT',
  accessStatus: 'Akses Penuh Aktif',
  examTitle: 'Try Out CBT UKNPDPD Kedokteran',
  avatarUrl: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_08.59.54_dce9b443.jpeg',
};

export const PASSING_GRADE = 66;
export const DEFAULT_PACK_DURATION_MINUTES = 60;

interface CategorySeed {
  categoryId: string;
  categoryName: string;
  packs: {
    packNumber: number;
    subtitle: string;
    questions: Question[];
  }[];
}

const CATEGORY_SEEDS: CategorySeed[] = [
  {
    categoryId: 'bedah',
    categoryName: 'Bedah',
    packs: [
      { packNumber: 1, subtitle: 'Digestif, Toraks, Ortopedi, Saraf, Urologi & Luka Bakar', questions: BEDAH_QUESTIONS },
      { packNumber: 2, subtitle: 'Trauma, ATLS, Syok, Toraks & Kepala-Leher', questions: BEDAH_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Bedah Digestif, Abdomen Akut, Hernia & Anorektal', questions: BEDAH_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Ortopedi, Fraktur, Dislokasi, Tulang Belakang & Tumor Tulang', questions: BEDAH_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Bedah Urologi, Ginjal, Prostat, Skrotum & Trauma Saluran Kemih', questions: BEDAH_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Bedah Plastik, Luka Bakar, Vaskular, Onkologi & Bedah Anak', questions: BEDAH_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'endokrin',
    categoryName: 'Endokrin',
    packs: [
      { packNumber: 1, subtitle: 'Diabetes, Tiroid, Adrenal, Hipofisis, Paratiroid & Metabolik', questions: ENDOKRIN_QUESTIONS },
      { packNumber: 2, subtitle: 'Diabetes Melitus, KAD, HHS, Hipoglikemia & Komplikasi Mikrovaskular', questions: ENDOKRIN_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Tiroid, Graves, Krisis Tiroid, Hipotiroidisme & Nodul Tiroid', questions: ENDOKRIN_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Kelenjar Adrenal, Cushing, Addison, Feokromositoma & Hiperaldosteronisme', questions: ENDOKRIN_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Hipofisis, Paratiroid, Kalsium, Tulang & Metabolisme Lipid', questions: ENDOKRIN_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Obesitas, Sindrom Metabolik, Nutrisi Klinis & Endokrin Anak/Reproduksi', questions: ENDOKRIN_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'geh',
    categoryName: 'GEH',
    packs: [
      { packNumber: 1, subtitle: 'Gastroenterologi, Hepatologi, Pankreas & Bilier', questions: GEH_QUESTIONS },
      { packNumber: 2, subtitle: 'Esofagus, GERD, Dispepsia, Ulkus Peptikum & Perdarahan SCBA', questions: GEH_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Diare Infeksius, IBD, IBS, Malabsorpsi & Perdarahan SCBB', questions: GEH_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Hepatitis Viral A–E, DILI, Abses Hati & Kelainan Bilier', questions: GEH_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Sirosis Hepatis, Asites, SBP, Ensefalopati Hepatikum & Pankreatitis', questions: GEH_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Keganasan Saluran Cerna, Kolonoskopi & Kegawatan Abdomen Medik', questions: GEH_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'nefrologi',
    categoryName: 'Nefrologi',
    packs: [
      { packNumber: 1, subtitle: 'Glomerulopati, AKI, PGK, Elektrolit, Asam Basa & ISK', questions: NEFROLOGI_QUESTIONS },
      { packNumber: 2, subtitle: 'Gangguan Ginjal Akut (AKI), ATN, Sindrom Kardiorenal & Hepatorenal', questions: NEFROLOGI_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Sindrom Nefrotik vs Nefritik, GNAPS, IgA Nefropati & Nefritis Lupus', questions: NEFROLOGI_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Penyakit Ginjal Kronis (PGK), Anemia Renal, CKD-MBD & Dialisis', questions: NEFROLOGI_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Gangguan Natrium, Kalium, Kalsium, RTA & Analisis Gas Darah Asam-Basa', questions: NEFROLOGI_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'ISK, Pielonefritis, Batu Saluran Kemih, Hipertensi Renal & ADPKD', questions: NEFROLOGI_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'neurologi',
    categoryName: 'Neurologi',
    packs: [
      { packNumber: 1, subtitle: 'Stroke, Epilepsi, Saraf Kranial, Infeksi SSP & Neuromuskular', questions: NEUROLOGI_QUESTIONS },
      { packNumber: 2, subtitle: 'Stroke Iskemik, Perdarahan Intraserebral, SAH, TIA & Trombolisis', questions: NEUROLOGI_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Epilepsi, Status Epileptikus, Kejang Demam Anak & Pemilihan OAE', questions: NEUROLOGI_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Nyeri Kepala Primer-Sekunder, Saraf Kranial, Vertigo & Oftalmoplegia', questions: NEUROLOGI_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Infeksi SSP, Meningitis, Ensefalitis, GBS, Miastenia Gravis & Tetanus', questions: NEUROLOGI_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Gangguan Gerak, Parkinson, Demensia, Medula Spinalis & Neuropati Tepi', questions: NEUROLOGI_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'obsgyn-1',
    categoryName: 'Obsgyn 1',
    packs: [
      { packNumber: 1, subtitle: 'Obstetri, ANC, Komplikasi Kehamilan, Persalinan & Nifas', questions: OBSGYN1_QUESTIONS },
      { packNumber: 2, subtitle: 'Asuhan Antenatal (ANC), Fisiologi Kehamilan, USG, CTG & Skrining', questions: OBSGYN1_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Perdarahan Kehamilan Muda (Abortus/KET/Mola) & Antepartum', questions: OBSGYN1_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Preeklampsia, Eklampsia, HELLP, DMG & Komplikasi Medis Kehamilan', questions: OBSGYN1_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Persalinan Normal, Partograf, Distosia, KPD, Induksi & Sungsang', questions: OBSGYN1_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Perdarahan Postpartum (4T), Kegawatan Kala III–IV, Nifas & Laktasi', questions: OBSGYN1_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'obsgyn-2',
    categoryName: 'Obsgyn 2',
    packs: [
      { packNumber: 1, subtitle: 'Ginekologi, Infeksi, Onkologi, Endokrin Reproduksi & KB', questions: OBSGYN2_QUESTIONS },
      { packNumber: 2, subtitle: 'Infeksi Saluran Reproduksi, Keputihan, PID & Infeksi Menular Seksual', questions: OBSGYN2_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Endokrinologi Reproduksi, PUA (PALM-COEIN), PCOS, Amenorea & Endometriosis', questions: OBSGYN2_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Tumor Jinak & Ganas Ginekologi (Mioma, Kista, Ca Serviks & Ovarium)', questions: OBSGYN2_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Infertilitas Pasangan, Analisis Sperma, HSG, Kontrasepsi & WHO MEC', questions: OBSGYN2_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Uroginekologi, Prolaps Organ Panggul, Inkontinensia Urin & Kongenital', questions: OBSGYN2_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'psikiatri',
    categoryName: 'Psikiatri',
    packs: [
      { packNumber: 1, subtitle: 'Psikosis, Mood, Cemas, Somatoform, Zat, Anak & Forensik', questions: PSIKIATRI_QUESTIONS },
      { packNumber: 2, subtitle: 'Spektrum Psikotik, Skizofrenia, Antipsikotik, EPS & SNM', questions: PSIKIATRI_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Gangguan Mood, Depresi Mayor, Distimia, Bipolar I/II & Penstabil Mood', questions: PSIKIATRI_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Gangguan Cemas, Panik, Fobia, OCD, PTSD, Somatoform & Disosiatif', questions: PSIKIATRI_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Adiksi Zat & Napza, Gangguan Tidur, Makan, Seksual & Parafilia', questions: PSIKIATRI_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Psikiatri Anak-Remaja, Kepribadian Klaster A/B/C, Delirium & Forensik', questions: PSIKIATRI_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'tht',
    categoryName: 'THT',
    packs: [
      { packNumber: 1, subtitle: 'Otologi, Rinologi, Faringolaringologi & Onkologi Kepala-Leher', questions: THT_QUESTIONS },
      { packNumber: 2, subtitle: 'Otologi Luar & Tengah: Otitis Eksterna, OMA, OME, OMSK & Mastoiditis', questions: THT_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Otologi Dalam & Vestibular: Garpu Tala, Audiometri, BPPV & Meniere', questions: THT_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'Rinologi & Sinusitis: Rinitis Alergi, Rinosinusitis, Polip & Epistaksis', questions: THT_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'Faringologi, Tonsil, Laringologi, Abses Leher Dalam & Benda Asing', questions: THT_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Onkologi Kepala-Leher (KNF/JNA), Kelenjar Ludah, Kista Leher & Trauma', questions: THT_P6_QUESTIONS },
    ],
  },
  {
    categoryId: 'ikm',
    categoryName: 'IKM',
    packs: [
      { packNumber: 1, subtitle: 'Metodologi Riset, Desain Studi, Uji Diagnostik & Terapeutik', questions: IKM_QUESTIONS },
      { packNumber: 2, subtitle: 'Biostatistik, Bias Penelitian, Surveilans, KLB & Imunisasi', questions: IKM_P2_QUESTIONS },
      { packNumber: 3, subtitle: 'Kedokteran Keluarga, Komunikasi (SPIKES), Promkes & Perilaku', questions: IKM_P3_QUESTIONS },
      { packNumber: 4, subtitle: 'SKN, Puskesmas & Posyandu ILP, Rujukan, RS & Manajemen Risiko', questions: IKM_P4_QUESTIONS },
      { packNumber: 5, subtitle: 'BPJS Kesehatan & TK, INA-CBG, KRIS, Fraud JKN & Jasa Raharja', questions: IKM_P5_QUESTIONS },
      { packNumber: 6, subtitle: 'Keselamatan Kerja (K3), Kesling, Gizi Komunitas, KIA & Medikolegal', questions: IKM_P6_QUESTIONS },
    ],
  },
];

export const DEFAULT_MATERIAL_PACKS: MaterialPack[] = CATEGORY_SEEDS.flatMap((cat) =>
  cat.packs.map((pack) => ({
    id: pack.packNumber === 1 ? cat.categoryId : `${cat.categoryId}-${pack.packNumber}`,
    name: `${cat.categoryName} — Paket ${pack.packNumber}`,
    subtitle: pack.subtitle,
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: pack.questions,
    categoryId: cat.categoryId,
    categoryName: cat.categoryName,
    packNumber: pack.packNumber,
  }))
);

export const JSON_TEMPLATE_EXAMPLE = [
  {
    id: 'soal-kustom-01',
    department: 'Obsgyn 1 (Hipertensi dalam Kehamilan)',
    vignette:
      'Seorang perempuan 29 tahun G1P0A0 hamil 35 minggu datang dengan TD 170/110 mmHg, nyeri ulu hati, pandangan kabur, dan proteinuria +3. Apakah terapi lini pertama untuk mencegah kejang?',
    options: [
      'Diazepam 10 mg IV bolus',
      'Magnesium Sulfat (MgSO4) IV',
      'Fenitoin 15 mg/kgBB IV',
      'Nifedipin sublingual tunggal',
      'Furosemid 40 mg IV',
    ],
    correctAnswer: 'B',
    explanation:
      'Pasien mengalami preeklampsia berat dengan tanda impending eklampsia. MgSO4 merupakan obat pilihan utama untuk pencegahan dan pengobatan kejang.',
  },
];
