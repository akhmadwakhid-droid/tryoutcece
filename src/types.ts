export interface Question {
  id: string;
  department: string;
  vignette: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  optionExplanations?: [string, string, string, string, string];
}

export interface MaterialPack {
  id: string;
  name: string;
  subtitle: string;
  durationMinutes: number;
  questions: Question[];
  categoryId?: string;
  categoryName?: string;
  packNumber?: number;
}

export interface Participant {
  name: string;
  email: string;
  category: string;
  accessStatus: string;
  examTitle: string;
  avatarUrl?: string;
}

export type ExamStatus = 'not_started' | 'in_progress' | 'completed';

export interface ExamSession {
  packId: string;
  status: ExamStatus;
  answers: Record<string, number>;
  doubtful: Record<string, boolean>;
  remainingSeconds: number;
  totalDurationSeconds: number;
  completedAt?: string;
}

export type ViewMode = 'dashboard' | 'exam' | 'results';

export type ReviewStatusFilter = 'all' | 'correct' | 'incorrect' | 'unanswered';
