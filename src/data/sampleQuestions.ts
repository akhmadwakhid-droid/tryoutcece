import { MaterialPack, Participant } from '../types';
import { BEDAH_QUESTIONS } from './packs/bedah';
import { ENDOKRIN_QUESTIONS } from './packs/endokrin';
import { GEH_QUESTIONS } from './packs/geh';
import { NEFROLOGI_QUESTIONS } from './packs/nefrologi';
import { NEUROLOGI_QUESTIONS } from './packs/neurologi';
import { OBSGYN1_QUESTIONS } from './packs/obsgyn1';
import { OBSGYN2_QUESTIONS } from './packs/obsgyn2';
import { PSIKIATRI_QUESTIONS } from './packs/psikiatri';
import { THT_QUESTIONS } from './packs/tht';

export const DEFAULT_PARTICIPANT: Participant = {
  name: 'dr. Nia Thosimomia Tamimi',
  email: 'nia.thosimomia@fk-kedokteran.ac.id',
  category: 'Try Out CBT',
  accessStatus: 'Akses Penuh Aktif',
  examTitle: 'Try Out CBT UKNPDPD Kedokteran',
};

export const PASSING_GRADE = 66;
export const DEFAULT_PACK_DURATION_MINUTES = 60;

export const DEFAULT_MATERIAL_PACKS: MaterialPack[] = [
  {
    id: 'bedah',
    name: 'Bedah',
    subtitle: 'Digestif, Toraks, Ortopedi, Saraf, Urologi & Luka Bakar',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: BEDAH_QUESTIONS,
  },
  {
    id: 'endokrin',
    name: 'Endokrin',
    subtitle: 'Diabetes, Tiroid, Adrenal, Hipofisis, Paratiroid & Metabolik',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: ENDOKRIN_QUESTIONS,
  },
  {
    id: 'geh',
    name: 'GEH',
    subtitle: 'Gastroenterologi, Hepatologi, Pankreas & Bilier',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: GEH_QUESTIONS,
  },
  {
    id: 'nefrologi',
    name: 'Nefrologi',
    subtitle: 'Glomerulopati, AKI, PGK, Elektrolit, Asam Basa & ISK',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: NEFROLOGI_QUESTIONS,
  },
  {
    id: 'neurologi',
    name: 'Neurologi',
    subtitle: 'Stroke, Epilepsi, Saraf Kranial, Infeksi SSP & Neuromuskular',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: NEUROLOGI_QUESTIONS,
  },
  {
    id: 'obsgyn-1',
    name: 'Obsgyn 1',
    subtitle: 'Obstetri, ANC, Komplikasi Kehamilan, Persalinan & Nifas',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: OBSGYN1_QUESTIONS,
  },
  {
    id: 'obsgyn-2',
    name: 'Obsgyn 2',
    subtitle: 'Ginekologi, Infeksi, Onkologi, Endokrin Reproduksi & KB',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: OBSGYN2_QUESTIONS,
  },
  {
    id: 'psikiatri',
    name: 'Psikiatri',
    subtitle: 'Psikosis, Mood, Cemas, Somatoform, Zat, Anak & Forensik',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: PSIKIATRI_QUESTIONS,
  },
  {
    id: 'tht',
    name: 'THT',
    subtitle: 'Otologi, Rinologi, Faringolaringologi & Onkologi Kepala-Leher',
    durationMinutes: DEFAULT_PACK_DURATION_MINUTES,
    questions: THT_QUESTIONS,
  },
];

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
