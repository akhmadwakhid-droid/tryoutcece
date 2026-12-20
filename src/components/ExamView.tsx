import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Send,
} from 'lucide-react';
import { ExamSession, MaterialPack, Participant } from '../types';
import {
  formatCountdown,
  getAnswerCounts,
  getEffectiveOptionOrder,
  OPTION_LETTERS,
} from '../utils/examUtils';
import { ProfileAvatar } from './ProfileAvatar';

interface ExamViewProps {
  participant: Participant;
  pack: MaterialPack;
  session: ExamSession;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onToggleDoubtful: (questionId: string) => void;
  onTickSecond: () => void;
  onFinishExam: () => void;
  onBackToDashboard: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  participant,
  pack,
  session,
  onSelectAnswer,
  onToggleDoubtful,
  onTickSecond,
  onFinishExam,
  onBackToDashboard,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const questions = pack.questions;
  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex];
  const { answered, unanswered, doubtful } = getAnswerCounts(questions, session);
  const progressPercent =
    questions.length > 0 ? Math.round((answered / questions.length) * 100) : 0;

  useEffect(() => {
    if (session.remainingSeconds <= 0) {
      onFinishExam();
      return;
    }
    const timer = window.setInterval(() => {
      onTickSecond();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session.remainingSeconds, onTickSecond, onFinishExam]);

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center max-w-md">
          <p className="text-sm text-slate-600 mb-4">Tidak ada soal tersedia pada paket ini.</p>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

  const selectedOption = session.answers[currentQuestion.id];
  const isCurrentDoubtful = Boolean(session.doubtful[currentQuestion.id]);
  const timeInfo = formatCountdown(session.remainingSeconds);
  const isLowTime = session.remainingSeconds <= 300;
  const isLastQuestion = safeIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Left: Avatar + Name + Exam Pack Title */}
          <div className="flex items-center gap-3 min-w-0">
            <ProfileAvatar
              name={participant.name}
              avatarUrl={participant.avatarUrl}
              size="md"
              className="border border-slate-200"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">
                {participant.name}
                {participant.participantId ? (
                  <span className="ml-1.5 text-xs font-medium text-slate-500 tabular-nums">
                    ({participant.participantId})
                  </span>
                ) : null}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {participant.institution ? `${participant.institution} · ` : ''}
                {participant.examTitle} — <span className="font-semibold text-blue-700">{pack.name}</span> ({questions.length} Soal)
              </p>
            </div>
          </div>

          {/* Right: Countdown Timer Box */}
          <div
            className={`flex items-center gap-3 px-4 py-2 rounded-xl border shrink-0 transition-colors ${
              isLowTime
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <Clock
              className={`w-4 h-4 shrink-0 ${
                isLowTime ? 'text-red-600' : 'text-blue-600'
              }`}
            />
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 leading-none">
                Sisa Waktu
              </p>
              <p className="font-mono text-sm sm:text-base font-bold tabular-nums leading-tight mt-0.5">
                {timeInfo.formatted}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Layout */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          {/* Left Column (Question Card) */}
          <section className="w-full sm:flex-1 sm:min-w-0 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            {/* Question Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-800">Soal No.</span>
                <span className="inline-flex items-center justify-center min-w-8 px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-sm font-bold tabular-nums">
                  {safeIndex + 1}
                </span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  / {questions.length}
                </span>
              </div>

              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                Materi: {currentQuestion.department}
              </span>
            </div>

            {/* Clinical Vignette */}
            <div className="px-6 py-6">
              <p className="text-[15px] sm:text-base leading-[1.75] text-slate-800 whitespace-pre-line">
                {currentQuestion.vignette}
              </p>

              {/* 5 Options A-E */}
              <div className="mt-6 space-y-3" role="radiogroup" aria-label="Pilihan Jawaban">
                {getEffectiveOptionOrder(
                  currentQuestion,
                  session.optionOrders?.[currentQuestion.id]
                ).map((origIdx, displayIdx) => {
                  const optText = currentQuestion.options[origIdx];
                  const isSelected = selectedOption === origIdx;
                  const letter = OPTION_LETTERS[displayIdx];
                  return (
                    <button
                      key={`${currentQuestion.id}-${origIdx}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectAnswer(currentQuestion.id, origIdx)}
                      className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/75 border-blue-600 ring-1 ring-blue-600'
                          : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50/80'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {letter}
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] leading-relaxed pt-1 ${
                          isSelected ? 'text-slate-900 font-medium' : 'text-slate-700'
                        }`}
                      >
                        {optText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
                  safeIndex === 0
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              <button
                type="button"
                onClick={() => onToggleDoubtful(currentQuestion.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                  isCurrentDoubtful
                    ? 'bg-amber-400 border-amber-500 text-amber-950 hover:bg-amber-500'
                    : 'bg-white border-amber-300 text-amber-700 hover:bg-amber-50'
                }`}
              >
                <Flag className="w-4 h-4" />
                {isCurrentDoubtful ? 'Ragu-ragu (Aktif)' : 'Tandai Ragu-ragu'}
              </button>

              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Selesai Ujian
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Selanjutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>

          {/* Right Column (Navigation Sidebar) */}
          <aside className="w-full sm:w-60 md:w-72 lg:w-80 shrink-0 bg-white rounded-xl border border-slate-200 shadow-xs p-4 md:p-5 sm:sticky sm:top-20 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Navigasi Soal ({pack.name})</h2>

              {/* Counters: Terjawab (green) & Belum (red) */}
              <div className="mt-3 flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
                  Terjawab: {answered}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-700 border border-red-200 tabular-nums">
                  Belum: {unanswered}
                </span>
              </div>

              {/* Thin Progress Bar */}
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* 5-Column Scrollable Grid (for 50 questions) */}
            <div className="grid grid-cols-5 gap-2 max-h-[340px] overflow-y-auto cbt-scroll pr-1 py-1">
              {questions.map((q, idx) => {
                const isCurrent = idx === safeIndex;
                const isAnswered = session.answers[q.id] !== undefined;
                const isDoubt = Boolean(session.doubtful[q.id]);

                let styleClass =
                  'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';

                if (isCurrent) {
                  styleClass =
                    'bg-blue-600 text-white border-blue-600 ring-2 ring-blue-600/25';
                } else if (isDoubt) {
                  styleClass =
                    'bg-amber-400 text-amber-950 border-amber-500 hover:bg-amber-500';
                } else if (isAnswered) {
                  styleClass =
                    'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative h-9 rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer flex items-center justify-center ${styleClass}`}
                    aria-label={`Soal nomor ${idx + 1}`}
                  >
                    {idx + 1}
                    {isCurrent && isDoubt && (
                      <span
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"
                        title="Ragu-ragu"
                      />
                    )}
                    {isCurrent && !isDoubt && isAnswered && (
                      <span
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white"
                        title="Terjawab"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Color Legend */}
            <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-blue-600 shrink-0" />
                <span>Sekarang</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-emerald-600 shrink-0" />
                <span>Terjawab</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-amber-400 shrink-0" />
                <span>Ragu-ragu</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-slate-200 border border-slate-300 shrink-0" />
                <span>Belum</span>
              </div>
            </div>

            {/* Sidebar Submit & Pause Actions */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Selesai Ujian
              </button>
              <button
                type="button"
                onClick={onBackToDashboard}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                Simpan & Kembali ke Dashboard
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Finish Exam Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6">
              <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Akhiri Ujian {pack.name}?
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">
                Pastikan Anda telah memeriksa seluruh jawaban sebelum menyelesaikan sesi Try Out CBT.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
                  <p className="text-lg font-bold text-emerald-700 tabular-nums">{answered}</p>
                  <p className="text-[11px] font-medium text-emerald-700">Terjawab</p>
                </div>
                <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5">
                  <p className="text-lg font-bold text-amber-700 tabular-nums">{doubtful}</p>
                  <p className="text-[11px] font-medium text-amber-700">Ragu-ragu</p>
                </div>
                <div className="rounded-lg bg-red-50 border border-red-200 p-2.5">
                  <p className="text-lg font-bold text-red-700 tabular-nums">{unanswered}</p>
                  <p className="text-[11px] font-medium text-red-700">Belum</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Lanjutkan Ujian
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onFinishExam();
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                Ya, Selesai Ujian
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
