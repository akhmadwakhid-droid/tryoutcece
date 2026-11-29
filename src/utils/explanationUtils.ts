import { CLINICAL_CONCEPTS, ClinicalConceptEntry } from '../data/clinicalKnowledge';
import { Question } from '../types';
import { OPTION_LETTERS } from './examUtils';

export interface OptionAnalysis {
  index: number;
  letter: string;
  text: string;
  isCorrect: boolean;
  rationale: string;
}

export interface DetailedExplanation {
  questionFocus: string;
  correctLetter: string;
  correctOptionText: string;
  clinicalSummary: string;
  optionAnalyses: OptionAnalysis[];
}

function detectQuestionFocus(vignette: string): string {
  const v = vignette.toLowerCase();
  if (/mekanisme|patofisiologi|enzim|reseptor|neurotransmiter|penyebab utama proses/.test(v)) {
    return 'Patofisiologi & Mekanisme Klinis';
  }
  if (/diagnosis|kelainan|sindrom|penyakit apa|status hernia/.test(v)) {
    return 'Penegakan Diagnosis Banding';
  }
  if (
    /tatalaksana|terapi|obat|tindakan|penanganan|antibiotik|dosis|lini pertama|segera|indikasi selanjutnya|manajemen/.test(
      v
    )
  ) {
    return 'Pemilihan Tatalaksana / Tindakan Klinis';
  }
  if (/pemeriksaan|baku emas|gold standard|penanda tumor|radiologis|tanda khas|foto polos|usg|ct/.test(v)) {
    return 'Pemeriksaan Penunjang & Tanda Khas';
  }
  if (/kontraindikasi|dilarang|hindari|bahaya|komplikasi|efek samping/.test(v)) {
    return 'Keamanan Klinis, Kontraindikasi & Komplikasi';
  }
  if (/berapa|usia kehamilan|hpl|konjugata|skor|derajat|klasifikasi|stadium|kesetaraan|hodge|station/.test(v)) {
    return 'Klasifikasi, Derajat & Perhitungan Klinis';
  }
  if (/edukasi|pencegahan|vaksin|skrining|konseling/.test(v)) {
    return 'Edukasi, Skrining & Pencegahan';
  }
  return 'Analisis Kasus Klinis';
}

function splitSentences(text: string): string[] {
  // Protect medical abbreviations such as "N. VII", "M. sterno...", "A. meningea", "V. cava", "H. pylori", "dr."
  const placeholder = '\u0000';
  const protectedText = text
    .replace(/\b([A-Z]|dr|no|vs|dll|dst|hal)\.\s+/g, `$1${placeholder} `)
    .replace(/e\.g\.\s+/gi, `e${placeholder}g${placeholder} `);
  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(new RegExp(placeholder, 'g'), '.').trim())
    .filter(Boolean);
}

/**
 * Checks if question.explanation already contains a sentence specifically defining or
 * contrasting the distractor option (e.g., "Goodell sign adalah...", "Sebaliknya...", "Hindari...").
 */
function findDirectMentionInExplanation(
  optText: string,
  correctText: string,
  explanation: string
): string | null {
  const sentences = splitSentences(explanation);
  if (sentences.length <= 1) return null;

  // Build meaningful candidate phrases from optText (words >= 4 chars not already identical to correctText)
  const cleanOpt = optText.toLowerCase();
  const cleanCorrect = correctText.toLowerCase();
  const stopWords = new Set([
    'yang',
    'atau',
    'dengan',
    'pada',
    'untuk',
    'dari',
    'dalam',
    'akut',
    'kronis',
    'berat',
    'ringan',
    'sedang',
    'primer',
    'sekunder',
    'oral',
    'terapi',
    'saja',
    'tanpa',
    'hanya',
    'dosis',
    'hari',
    'minggu',
    'bulan',
    'tahun',
    'jam',
    'kanan',
    'kiri',
    'normal',
    'tinggi',
    'rendah',
    'sindrom',
    'penyakit',
    'gangguan',
    'tanda',
    'gejala',
    'kasus',
    'semua',
    'pasien',
  ]);

  const segments = cleanOpt
    .split(/[;,/()]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4 && !cleanCorrect.includes(s));

  const tokens = cleanOpt
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 5 && !stopWords.has(w) && !cleanCorrect.includes(w));

  for (const s of sentences) {
    const ls = s.toLowerCase();
    // Skip the first sentence if it mainly defines the correct answer unless it explicitly contrasts
    const hasContrastCue =
      /\b(sedangkan|sebaliknya|berbeda dengan|bukan|hindari|kontraindikasi|jangan)\b/i.test(
        ls
      );
    const matchesSegment = segments.some((seg) => seg.length >= 5 && ls.includes(seg));
    const matchesToken = tokens.some((tok) => ls.includes(tok));

    if ((matchesSegment || (matchesToken && hasContrastCue)) && (hasContrastCue || s !== sentences[0])) {
      return s;
    }
  }

  return null;
}

function matchClinicalConcepts(text: string): ClinicalConceptEntry[] {
  const matched: ClinicalConceptEntry[] = [];
  for (const entry of CLINICAL_CONCEPTS) {
    if (entry.patterns.some((re) => re.test(text))) {
      matched.push(entry);
    }
  }
  return matched;
}

function buildCorrectOptionRationale(
  question: Question,
  correctText: string,
  focus: string
): string {
  const exp = question.explanation.trim();
  const baseLead = `Opsi ini BENAR sebagai ${focus.toLowerCase()} pada kasus ${question.department}.`;
  if (exp.toLowerCase().includes(correctText.toLowerCase().slice(0, 12))) {
    return `${baseLead} ${exp}`;
  }
  return `${baseLead} "${correctText}" paling sesuai dengan keseluruhan temuan klinis pasien: ${exp}`;
}

function buildWrongOptionRationale(
  question: Question,
  optText: string,
  correctText: string,
  focus: string
): string {
  const exp = question.explanation.trim();
  const directMention = findDirectMentionInExplanation(optText, correctText, exp);

  // Check if option is a "A; B" pair
  const hasSemicolon = optText.includes(';') && correctText.includes(';');
  const [optLeft, optRight] = optText.split(';').map((s) => s.trim());
  const [corLeft, corRight] = correctText.split(';').map((s) => s.trim());

  // 1. Direct explicit contrast/definition present in question.explanation
  if (directMention) {
    return `Tidak tepat — ${directMention} Pilihan yang sesuai dengan data kasus ini adalah "${correctText}".`;
  }

  // 2. Paired option analysis ("Diagnosis; Terapi" or "Temuan; Tindakan")
  if (hasSemicolon && optLeft && optRight && corLeft && corRight) {
    const leftConcept = matchClinicalConcepts(optLeft);
    const rightConcept = matchClinicalConcepts(optRight);
    const sameLeft =
      optLeft.toLowerCase() === corLeft.toLowerCase() ||
      corLeft.toLowerCase().includes(optLeft.toLowerCase());

    if (sameLeft) {
      const rightNote = rightConcept[0] ? ` ${rightConcept[0].detail}` : '';
      return `Tidak tepat pada bagian tindakan/pasangannya — meskipun "${optLeft}" relevan, langkah "${optRight}" tidak sesuai pedoman kasus ini (seharusnya "${corRight}").${rightNote}`;
    }

    const leftNote = leftConcept[0]
      ? ` ${leftConcept[0].detail}`
      : '';
    return `Tidak tepat — baik identifikasi "${optLeft}" maupun langkah "${optRight}" belum sesuai dengan temuan klinis pasien; yang benar adalah "${corLeft}" dengan penanganan "${corRight}".${leftNote}`;
  }

  // 3. Restrictive / incomplete trap ("... saja", "tanpa ...", "hanya ...")
  if (/\b(saja|tanpa|hanya|tunggal)\b/i.test(optText) && !/\b(saja|tanpa|hanya)\b/i.test(correctText)) {
    const matched = matchClinicalConcepts(optText);
    const conceptNote = matched[0] ? ` (${matched[0].detail})` : '';
    return `Kurang tepat / tidak memadai — pendekatan "${optText}" bersifat parsial atau mengabaikan komponen utama yang wajib dilakukan pada kasus ini. Pilihan definitif yang lengkap adalah "${correctText}".${conceptNote}`;
  }

  // 4. Passive / delayed management trap when active treatment is needed
  if (
    /\b(observasi|tunggu|rawat jalan|kontrol ulang|kompres|parasetamol|edukasi)\b/i.test(optText) &&
    !/\b(observasi|rawat jalan|edukasi)\b/i.test(correctText)
  ) {
    return `Tidak tepat karena menunda penanganan — memilih "${optText}" berisiko memperburuk kondisi pasien karena temuan klinis sudah memenuhi indikasi tindakan aktif/definitif berupa "${correctText}".`;
  }

  // 5. Clinical entity knowledge lookup
  const optConcepts = matchClinicalConcepts(optText);
  const corConcepts = matchClinicalConcepts(correctText);
  const corIds = new Set(corConcepts.map((c) => c.id));
  const distinctConcept = optConcepts.find((c) => !corIds.has(c.id)) ?? optConcepts[0];

  if (distinctConcept) {
    return `Tidak tepat — ${distinctConcept.detail} Gambaran atau indikasi tersebut tidak sesuai dengan kasus ini, yang mengarah pada "${correctText}".`;
  }

  // 6. Numeric / Grading / Staging / Anatomical / Calculation comparison
  const hasMeasurementOrGrade =
    /\b(derajat|grade|stadium|stage|tipe|class|hodge|station)\b/i.test(optText) ||
    /\d+\s*(minggu|bulan|hari|jam|tahun|cm|mm|ml|mg|gram|%|mEq|mmHg|IU)\b/i.test(optText) ||
    /^\d/.test(optText.trim());

  if (hasMeasurementOrGrade) {
    return `Tidak tepat — nilai, klasifikasi, atau parameter "${optText}" tidak cocok dengan hasil perhitungan atau kriteria klinis pada skenario ini. Berdasarkan penegakan kasus (${exp}), jawaban yang tepat adalah "${correctText}".`;
  }

  // 7. Diagnostic test / imaging trap vs clinical action or alternative test
  if (
    /\b(foto|rontgen|ct[- ]?scan|mri|usg|biopsi|ekg|audiometri|kolonoskopi|endoskopi|kultur|serologi|igm|igg|pungsi lumbal|laparoskopi diagnostik)\b/i.test(
      optText
    )
  ) {
    return `Tidak tepat — "${optText}" bukan pemeriksaan pilihan utama atau tidak tepat dilakukan pada kondisi ini (bisa kurang sensitif/spesifik, menunda kegawatan, atau kontraindikasi). Untuk kasus ini, pilihan yang benar adalah "${correctText}".`;
  }

  // 8. Pharmacological class analyzer for drugs not listed individually above
  if (
    /\b(antibiotik|siprofloksasin|ciprofloxacin|amoksisilin|seftriakson|ceftriaxone|azitromisin|doksisiklin|kortikosteroid|steroid|prednison|deksametason|metoklopramid|ranitidin|sukralfat|antihistamin|ketokonazol|fluoksetin|litium|asam valproat|fenitoin|diazepam|captopril|amlodipin|laksatif|diuretik|kemoterapi)\b/i.test(
      optText
    )
  ) {
    const firstSentence = (splitSentences(exp)[0] ?? exp).replace(/\.+$/, '');
    return `Tidak tepat secara farmakologis — "${optText}" tidak sesuai target terapi atau bukan pilihan lini pertama pada kondisi pasien ini. Penanganan yang tepat adalah "${correctText}" (${firstSentence}).`;
  }

  // 9. Surgical / invasive procedure analyzer
  if (
    /\b(operasi|reseksi|eksisi|insisi|torakotomi|laparotomi|mastoidektomi|kolesistektomi|apendektomi|histerektomi|seksio sesarea|intubasi|kuretase|fundoplikasi|kraniotomi)\b/i.test(
      optText
    )
  ) {
    const firstSentence = (splitSentences(exp)[0] ?? exp).replace(/\.+$/, '');
    return `Tidak tepat secara indikasi tindakan — prosedur invasif/operatif "${optText}" tidak diindikasikan atau bukan langkah prioritas pada kondisi klinis pasien ini. Pilihan yang sesuai adalah "${correctText}" (${firstSentence}).`;
  }

  // 10. High-clarity case-anchored differential contrast
  const firstSentence = splitSentences(exp)[0] ?? exp;
  return `Tidak tepat untuk ${focus.toLowerCase()} pada kasus ini — "${optText}" tidak memenuhi kriteria utama yang ditemukan pada pasien. Kunci kasus mengarah kepada "${correctText}" karena ${
    firstSentence.charAt(0).toLowerCase() + firstSentence.slice(1)
  }`;
}

export function buildDetailedExplanation(question: Question): DetailedExplanation {
  const focus = detectQuestionFocus(question.vignette);
  const correctLetter = OPTION_LETTERS[question.correctIndex];
  const correctOptionText = question.options[question.correctIndex];

  const optionAnalyses: OptionAnalysis[] = question.options.map((optText, index) => {
    const letter = OPTION_LETTERS[index];
    const isCorrect = index === question.correctIndex;
    const customRationale = question.optionExplanations?.[index]?.trim();

    const rationale = customRationale
      ? customRationale
      : isCorrect
      ? buildCorrectOptionRationale(question, optText, focus)
      : buildWrongOptionRationale(question, optText, correctOptionText, focus);

    return {
      index,
      letter,
      text: optText,
      isCorrect,
      rationale,
    };
  });

  return {
    questionFocus: focus,
    correctLetter,
    correctOptionText,
    clinicalSummary: question.explanation.trim(),
    optionAnalyses,
  };
}
