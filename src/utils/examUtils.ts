import { ExamSession, Question } from '../types';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function formatCountdown(totalSeconds: number): {
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
} {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const hours = String(h).padStart(2, '0');
  const minutes = String(m).padStart(2, '0');
  const seconds = String(s).padStart(2, '0');
  return {
    hours,
    minutes,
    seconds,
    formatted: `${hours} : ${minutes} : ${seconds}`,
  };
}

export function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(dr\.?|prof\.?|drg\.?|h\.?|hj\.?)\s+/i, '')
    .trim();
  if (!cleaned) return 'DR';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function calculateDurationSeconds(durationMinutes = 60): number {
  return Math.max(60, Math.round(durationMinutes * 60));
}

export function isValidOptionOrder(
  order: unknown,
  length = 5
): order is number[] {
  if (!Array.isArray(order) || order.length !== length) return false;
  const seen = new Set<number>();
  for (const val of order) {
    if (typeof val !== 'number' || !Number.isInteger(val) || val < 0 || val >= length) {
      return false;
    }
    if (seen.has(val)) return false;
    seen.add(val);
  }
  return true;
}

export function shuffleIndices(length = 5): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function ordersEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * Generates a fresh random A-E option permutation for each question in a pack.
 * When previousOrders is supplied (e.g., retake), avoids repeating the same order
 * and tries to move the correct option to a different display letter (A-E).
 */
export function generateOptionOrdersForPack(
  questions: Question[],
  previousOrders?: Record<string, number[]>
): Record<string, number[]> {
  const nextOrders: Record<string, number[]> = {};
  for (const q of questions) {
    const len = q.options.length;
    const prevRaw = previousOrders?.[q.id];
    const prevOrder = isValidOptionOrder(prevRaw, len) ? prevRaw : undefined;
    const prevCorrectPos = prevOrder ? prevOrder.indexOf(q.correctIndex) : q.correctIndex;

    let candidate = shuffleIndices(len);
    for (let attempt = 0; attempt < 32; attempt++) {
      const sameOrder = prevOrder ? ordersEqual(candidate, prevOrder) : false;
      const sameCorrectPos =
        prevOrder !== undefined && candidate.indexOf(q.correctIndex) === prevCorrectPos;
      if (!sameOrder && !sameCorrectPos) {
        break;
      }
      candidate = shuffleIndices(len);
    }

    if (prevOrder && ordersEqual(candidate, prevOrder) && len >= 2) {
      candidate = [...candidate.slice(1), candidate[0]];
    }

    nextOrders[q.id] = candidate;
  }
  return nextOrders;
}

export function getEffectiveOptionOrder(
  question: Question,
  rawOrder?: number[]
): number[] {
  const len = question.options.length;
  if (isValidOptionOrder(rawOrder, len)) return rawOrder;
  return Array.from({ length: len }, (_, i) => i);
}

export function mapOriginalToDisplayIndex(
  question: Question,
  rawOrder: number[] | undefined,
  originalIndex: number | undefined
): number | undefined {
  if (originalIndex === undefined || originalIndex === null) return undefined;
  const order = getEffectiveOptionOrder(question, rawOrder);
  const idx = order.indexOf(originalIndex);
  return idx === -1 ? undefined : idx;
}

export function applyOptionOrder(
  question: Question,
  rawOrder?: number[]
): Question {
  const order = getEffectiveOptionOrder(question, rawOrder);
  const isIdentity = order.every((origIdx, dispIdx) => origIdx === dispIdx);
  if (isIdentity) return question;

  const reorderedOptions = order.map((origIdx) => question.options[origIdx]) as [
    string,
    string,
    string,
    string,
    string,
  ];
  const reorderedOptionExplanations = question.optionExplanations
    ? (order.map((origIdx) => question.optionExplanations![origIdx]) as [
        string,
        string,
        string,
        string,
        string,
      ])
    : undefined;
  const newCorrectIndex = order.indexOf(question.correctIndex) as 0 | 1 | 2 | 3 | 4;

  return {
    ...question,
    options: reorderedOptions,
    correctIndex: newCorrectIndex,
    optionExplanations: reorderedOptionExplanations,
  };
}

export interface TopicStat {
  department: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percentage: number;
}

export interface ExamEvaluation {
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  passed: boolean;
  departmentStats: TopicStat[];
}

export function evaluateExam(
  questions: Question[],
  answers: Record<string, number>,
  passingGrade = 66
): ExamEvaluation {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<
    string,
    { total: number; correct: number; incorrect: number; unanswered: number }
  >();

  for (const q of questions) {
    const existing = topicMap.get(q.department) ?? {
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
    };
    existing.total += 1;

    const selected = answers[q.id];
    if (selected === undefined || selected === null) {
      unansweredCount += 1;
      existing.unanswered += 1;
    } else if (selected === q.correctIndex) {
      correctCount += 1;
      existing.correct += 1;
    } else {
      incorrectCount += 1;
      existing.incorrect += 1;
    }

    topicMap.set(q.department, existing);
  }

  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const departmentStats: TopicStat[] = [];
  for (const [department, stat] of topicMap.entries()) {
    departmentStats.push({
      department,
      total: stat.total,
      correct: stat.correct,
      incorrect: stat.incorrect,
      unanswered: stat.unanswered,
      percentage: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    });
  }

  return {
    score,
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    passed: score >= passingGrade,
    departmentStats,
  };
}

export function getAnswerCounts(questions: Question[], session: ExamSession) {
  let answered = 0;
  let doubtful = 0;
  for (const q of questions) {
    const hasAnswer = session.answers[q.id] !== undefined;
    if (hasAnswer) answered += 1;
    if (session.doubtful[q.id]) doubtful += 1;
  }
  const unanswered = questions.length - answered;
  return { answered, unanswered, doubtful };
}

export function parseQuestionsFromJson(
  jsonString: string,
  fallbackDepartment = 'Materi Kustom'
): {
  questions?: Question[];
  error?: string;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return { error: 'Format JSON tidak valid. Periksa kembali tanda kurung, koma, atau tanda kutip.' };
  }

  let rawList: unknown[];
  if (Array.isArray(parsed)) {
    rawList = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.questions)) {
      rawList = obj.questions;
    } else if (Array.isArray(obj.soal)) {
      rawList = obj.soal;
    } else if (Array.isArray(obj.data)) {
      rawList = obj.data;
    } else {
      return {
        error: 'JSON harus berupa array soal [...] atau objek dengan properti "questions": [...].',
      };
    }
  } else {
    return { error: 'Struktur JSON tidak dikenali.' };
  }

  if (rawList.length === 0) {
    return { error: 'Daftar soal di dalam JSON tidak boleh kosong.' };
  }

  const normalized: Question[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const item = rawList[i];
    if (!item || typeof item !== 'object') {
      return { error: `Item soal ke-${i + 1} bukan objek JSON yang valid.` };
    }
    const rec = item as Record<string, unknown>;

    const rawDept =
      rec.department ?? rec.departemen ?? rec.kategori ?? rec.category ?? fallbackDepartment;
    const department = String(rawDept).trim() || fallbackDepartment;

    const rawVignette = rec.vignette ?? rec.question ?? rec.soal ?? rec.kasus ?? rec.text;
    if (typeof rawVignette !== 'string' || !rawVignette.trim()) {
      return { error: `Soal ke-${i + 1} tidak memiliki teks kasus ("vignette" atau "question").` };
    }

    const rawOptions = rec.options ?? rec.pilihan ?? rec.choices;
    let optionsList: string[] = [];
    if (Array.isArray(rawOptions)) {
      optionsList = rawOptions.map((o) => String(o ?? '').trim());
    } else if (rawOptions && typeof rawOptions === 'object') {
      const optObj = rawOptions as Record<string, unknown>;
      optionsList = ['A', 'B', 'C', 'D', 'E'].map((k) =>
        String(optObj[k] ?? optObj[k.toLowerCase()] ?? '').trim()
      );
    }

    if (optionsList.length !== 5 || optionsList.some((o) => !o)) {
      return {
        error: `Soal ke-${i + 1} harus memiliki tepat 5 pilihan jawaban (A–E) yang tidak kosong.`,
      };
    }

    let correctIndex: number | undefined;
    if (typeof rec.correctIndex === 'number' && rec.correctIndex >= 0 && rec.correctIndex <= 4) {
      correctIndex = rec.correctIndex;
    } else {
      const rawAns = rec.correctAnswer ?? rec.kunci ?? rec.answer ?? rec.kunciJawaban;
      if (typeof rawAns === 'number' && rawAns >= 0 && rawAns <= 4) {
        correctIndex = rawAns;
      } else if (typeof rawAns === 'string') {
        const letter = rawAns.trim().toUpperCase();
        const idx = OPTION_LETTERS.indexOf(letter as (typeof OPTION_LETTERS)[number]);
        if (idx !== -1) {
          correctIndex = idx;
        } else if (/^[0-4]$/.test(letter)) {
          correctIndex = Number(letter);
        }
      }
    }

    if (correctIndex === undefined || correctIndex < 0 || correctIndex > 4) {
      return {
        error: `Soal ke-${i + 1} harus memiliki "correctAnswer" (A–E) atau "correctIndex" (0–4).`,
      };
    }

    const rawExplanation = rec.explanation ?? rec.pembahasan ?? rec.discussion ?? '';
    const explanation =
      typeof rawExplanation === 'string' && rawExplanation.trim()
        ? rawExplanation.trim()
        : 'Pembahasan klinis belum disertakan pada soal ini.';

    const id =
      typeof rec.id === 'string' && rec.id.trim()
        ? rec.id.trim()
        : typeof rec.id === 'number'
        ? `q-${rec.id}`
        : `imported-${Date.now()}-${i + 1}`;

    normalized.push({
      id,
      department,
      vignette: rawVignette.trim(),
      options: optionsList as [string, string, string, string, string],
      correctIndex: correctIndex as 0 | 1 | 2 | 3 | 4,
      explanation,
    });
  }

  return { questions: normalized };
}

export function isSafeAvatarUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  if (trimmed.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export async function compressAvatarFile(
  file: File,
  maxSize = 320,
  quality = 0.82
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File yang dipilih harus berupa gambar (JPG, PNG, atau WebP).');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Gagal membaca file gambar.'));
      }
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Format gambar tidak dapat dimuat.'));
    el.src = rawDataUrl;
  });

  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;
  if (!width || !height) {
    throw new Error('Dimensi gambar tidak valid.');
  }

  const scale = Math.min(1, maxSize / Math.max(width, height));
  const targetW = Math.max(1, Math.round(width * scale));
  const targetH = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawDataUrl;

  // Center-fill white background for transparent PNGs converted to JPEG
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  return canvas.toDataURL('image/jpeg', quality);
}

