import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Filter,
  Flame,
  HelpCircle,
  RotateCcw,
  ThumbsUp,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { PASSING_GRADE } from '../data/sampleQuestions';
import {
  ExamSession,
  MaterialPack,
  Participant,
  ReviewStatusFilter,
} from '../types';
import {
  applyOptionOrder,
  evaluateExam,
  mapOriginalToDisplayIndex,
  OPTION_LETTERS,
} from '../utils/examUtils';
import { buildDetailedExplanation } from '../utils/explanationUtils';
import { ProfileAvatar } from './ProfileAvatar';

interface ResultReviewViewProps {
  participant: Participant;
  packs: MaterialPack[];
  activePackId: string;
  onChangeActivePack: (packId: string) => void;
  sessionsByPackId: Record<string, ExamSession>;
  showScorePopup: boolean;
  onCloseScorePopup: () => void;
  onBackToDashboard: () => void;
  onRetakeExam: (packId: string) => void;
}

function getScoreFeedback(score: number) {
  if (score >= 90) {
    return {
      title: 'Wah keren kamu cece, anak pinterr',
      subtitle: 'Pertahankan penguasaan materi klinis dan ketelitianmu!',
      tier: 'high' as const,
    };
  }
  if (score >= 80) {
    return {
      title: 'Udah bagus cee, tingkatkan lagi yakkk',
      subtitle: 'Sudah di atas rata-rata, sedikit lagi tembus nilai maksimal!',
      tier: 'mid' as const,
    };
  }
  return {
    title: 'Cupu kamu ceee, belajar lagiii',
    subtitle: 'Yuk pelajari kembali kunci jawaban dan pembahasan klinis di bawah ini.',
    tier: 'low' as const,
  };
}

export const ResultReviewView: React.FC<ResultReviewViewProps> = ({
  participant,
  packs,
  activePackId,
  onChangeActivePack,
  sessionsByPackId,
  showScorePopup,
  onCloseScorePopup,
  onBackToDashboard,
  onRetakeExam,
}) => {
  const [statusFilter, setStatusFilter] = useState<ReviewStatusFilter>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [activeFilteredIdx, setActiveFilteredIdx] = useState(0);
  const reviewSectionRef = useRef<HTMLDivElement>(null);

  const activePack = packs.find((p) => p.id === activePackId) ?? packs[0];
  const questions = activePack?.questions ?? [];
  const session = activePack ? sessionsByPackId[activePack.id] : undefined;
  const answers = session?.answers ?? {};

  useEffect(() => {
    setStatusFilter('all');
    setTopicFilter('all');
    setActiveFilteredIdx(0);
  }, [activePackId]);

  const evaluation = useMemo(
    () => evaluateExam(questions, answers, PASSING_GRADE),
    [questions, answers]
  );

  const feedback = getScoreFeedback(evaluation.score);

  const topics = useMemo(() => {
    const unique = new Set<string>();
    questions.forEach((q) => unique.add(q.department));
    return Array.from(unique);
  }, [questions]);

  const optionOrders = session?.optionOrders;

  const indexedQuestions = useMemo(
    () =>
      questions.map((q, index) => {
        const rawOrder = optionOrders?.[q.id];
        const displayQuestion = applyOptionOrder(q, rawOrder);
        const rawUserChoice = answers[q.id];
        const userChoice = mapOriginalToDisplayIndex(q, rawOrder, rawUserChoice);
        const isUnanswered = rawUserChoice === undefined || rawUserChoice === null;
        const isCorrect = !isUnanswered && rawUserChoice === q.correctIndex;
        const isIncorrect = !isUnanswered && rawUserChoice !== q.correctIndex;
        return {
          question: displayQuestion,
          originalNumber: index + 1,
          userChoice,
          isUnanswered,
          isCorrect,
          isIncorrect,
        };
      }),
    [questions, answers, optionOrders]
  );

  const filteredQuestions = useMemo(() => {
    return indexedQuestions.filter((item) => {
      if (topicFilter !== 'all' && item.question.department !== topicFilter) {
        return false;
      }
      if (statusFilter === 'correct') return item.isCorrect;
      if (statusFilter === 'incorrect') return item.isIncorrect;
      if (statusFilter === 'unanswered') return item.isUnanswered;
      return true;
    });
  }, [indexedQuestions, topicFilter, statusFilter]);

  const safeIdx = Math.min(
    activeFilteredIdx,
    Math.max(0, filteredQuestions.length - 1)
  );
  const activeItem = filteredQuestions[safeIdx];
  const detailedExplanation = useMemo(
    () => (activeItem ? buildDetailedExplanation(activeItem.question) : null),
    [activeItem]
  );

  const handleTopicFilterChange = (topic: string) => {
    setTopicFilter(topic);
    setActiveFilteredIdx(0);
  };

  const handleStatusFilterChange = (next: ReviewStatusFilter) => {
    setStatusFilter(next);
    setActiveFilteredIdx(0);
  };

  const packGroups = useMemo(() => {
    const groups: { categoryName: string; items: MaterialPack[] }[] = [];
    const indexMap = new Map<string, number>();
    packs.forEach((p) => {
      const cat = p.categoryName ?? (p.id.startsWith('custom-') ? 'Paket Kustom' : p.name);
      if (!indexMap.has(cat)) {
        indexMap.set(cat, groups.length);
        groups.push({ categoryName: cat, items: [p] });
      } else {
        groups[indexMap.get(cat)!].items.push(p);
      }
    });
    return groups;
  }, [packs]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ProfileAvatar
              name={participant.name}
              avatarUrl={participant.avatarUrl}
              size="sm"
              className="border border-slate-200"
            />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Hasil & Pembahasan — {activePack?.name}
              </h1>
              <p className="text-xs text-slate-500 truncate">
                {participant.name}
                {participant.participantId ? ` (${participant.participantId})` : ''}
                {participant.institution ? ` · ${participant.institution}` : ''}
                {` · ${participant.category}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <select
              aria-label="Pilih Paket Materi"
              value={activePack?.id ?? ''}
              onChange={(e) => onChangeActivePack(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:border-blue-600 focus:outline-none max-w-[260px]"
            >
              {packGroups.map((group) => (
                <optgroup key={group.categoryName} label={group.categoryName}>
                  {group.items.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.questions.length} Soal)
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </button>
            {activePack && (
              <button
                type="button"
                onClick={() => onRetakeExam(activePack.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Tes Ulang
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 flex-1">
        {/* Summary Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Score & Passing Grade Card */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Skor Akhir ({activePack?.name})
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-slate-900 tabular-nums tracking-tight">
                    {evaluation.score}
                  </span>
                  <span className="text-sm font-medium text-slate-400">/ 100</span>
                </div>
              </div>

              <div className="text-right">
                {session?.status === 'completed' ? (
                  evaluation.passed ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Award className="w-4 h-4" />
                      LULUS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
                      <XCircle className="w-4 h-4" />
                      BELUM LULUS
                    </span>
                  )
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Mode Pembahasan
                  </span>
                )}
                <p className="text-xs text-slate-500 mt-2 tabular-nums">
                  Batas Lulus: <strong className="text-slate-800">{PASSING_GRADE}</strong>
                </p>
              </div>
            </div>

            {/* Correct / Incorrect / Unanswered Stat Strip */}
            <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-emerald-50/70 border border-emerald-200/80 p-3 text-center">
                <p className="text-xl font-bold text-emerald-700 tabular-nums">
                  {evaluation.correctCount}
                </p>
                <p className="text-xs font-semibold text-emerald-700 mt-0.5">Benar</p>
              </div>
              <div className="rounded-lg bg-red-50/70 border border-red-200/80 p-3 text-center">
                <p className="text-xl font-bold text-red-700 tabular-nums">
                  {evaluation.incorrectCount}
                </p>
                <p className="text-xs font-semibold text-red-700 mt-0.5">Salah</p>
              </div>
              <div className="rounded-lg bg-slate-100 border border-slate-200 p-3 text-center">
                <p className="text-xl font-bold text-slate-700 tabular-nums">
                  {evaluation.unansweredCount}
                </p>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">Kosong</p>
              </div>
            </div>
          </div>

          {/* Sub-topic Breakdown Card */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Rincian Skor per Sub-Topik ({activePack?.name})
              </h2>
              <span className="text-xs text-slate-500">
                Klik sub-topik untuk menyaring pembahasan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[210px] overflow-y-auto cbt-scroll pr-1">
              {evaluation.departmentStats.map((stat) => {
                const isActiveTopic = topicFilter === stat.department;
                return (
                  <button
                    key={stat.department}
                    type="button"
                    onClick={() => {
                      handleTopicFilterChange(
                        isActiveTopic ? 'all' : stat.department
                      );
                      reviewSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                    className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                      isActiveTopic
                        ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-slate-50/50 hover:border-blue-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-slate-800 truncate">
                        {stat.department}
                      </span>
                      <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
                        {stat.correct}/{stat.total} ({stat.percentage}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          stat.percentage >= PASSING_GRADE
                            ? 'bg-emerald-500'
                            : 'bg-blue-600'
                        }`}
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Review Pembahasan Section */}
        <section ref={reviewSectionRef} className="space-y-4">
          {/* Filter Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 mr-1">
                <Filter className="w-3.5 h-3.5 text-blue-600" />
                Filter Status:
              </span>
              {(
                [
                  { id: 'all', label: `Semua (${indexedQuestions.length})` },
                  { id: 'correct', label: `Benar (${evaluation.correctCount})` },
                  { id: 'incorrect', label: `Salah (${evaluation.incorrectCount})` },
                  { id: 'unanswered', label: `Kosong (${evaluation.unansweredCount})` },
                ] as { id: ReviewStatusFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleStatusFilterChange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="topic-filter-select"
                className="text-xs font-semibold text-slate-600"
              >
                Sub-Topik:
              </label>
              <select
                id="topic-filter-select"
                value={topicFilter}
                onChange={(e) => handleTopicFilterChange(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="all">Semua Topik</option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2-Column CBT Review Layout */}
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                Tidak ada soal yang cocok dengan filter yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setTopicFilter('all');
                  setActiveFilteredIdx(0);
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
              >
                Tampilkan Semua Soal
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {/* Left Column: Question Review Card */}
              <div className="w-full sm:flex-1 sm:min-w-0 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-slate-800">Soal No.</span>
                    <span className="inline-flex items-center justify-center min-w-8 px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-sm font-bold tabular-nums">
                      {activeItem.originalNumber}
                    </span>
                    {activeItem.isCorrect ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Benar
                      </span>
                    ) : activeItem.isIncorrect ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                        <XCircle className="w-3.5 h-3.5" />
                        Salah
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Tidak Dijawab
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Materi: {activeItem.question.department}
                  </span>
                </div>

                {/* Vignette & Options */}
                <div className="px-6 py-6 space-y-6">
                  <p className="text-[15px] sm:text-base leading-[1.75] text-slate-800 whitespace-pre-line">
                    {activeItem.question.vignette}
                  </p>

                  <div className="space-y-3">
                    {activeItem.question.options.map((optText, idx) => {
                      const letter = OPTION_LETTERS[idx];
                      const isCorrectOpt = idx === activeItem.question.correctIndex;
                      const isUserSelected = idx === activeItem.userChoice;
                      const isWrongUserOpt = isUserSelected && !isCorrectOpt;

                      let cardClass = 'bg-white border-slate-200 text-slate-700';
                      let circleClass =
                        'bg-slate-100 text-slate-700 border border-slate-200';

                      if (isCorrectOpt) {
                        cardClass =
                          'bg-emerald-50/80 border-emerald-500 ring-1 ring-emerald-500 text-slate-900';
                        circleClass = 'bg-emerald-600 text-white border-emerald-600';
                      } else if (isWrongUserOpt) {
                        cardClass =
                          'bg-red-50/80 border-red-400 ring-1 ring-red-400 text-slate-900';
                        circleClass = 'bg-red-600 text-white border-red-600';
                      }

                      return (
                        <div
                          key={letter}
                          className={`flex items-start justify-between gap-3 p-4 rounded-xl border ${cardClass}`}
                        >
                          <div className="flex items-start gap-3.5">
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${circleClass}`}
                            >
                              {letter}
                            </span>
                            <span className="text-sm sm:text-[15px] leading-relaxed pt-1">
                              {optText}
                            </span>
                          </div>

                          <div className="shrink-0 pt-1">
                            {isCorrectOpt && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600 text-white whitespace-nowrap">
                                <CheckCircle2 className="w-3 h-3" />
                                Jawaban Benar
                              </span>
                            )}
                            {isWrongUserOpt && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white whitespace-nowrap">
                                <XCircle className="w-3 h-3" />
                                Pilihan Anda
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detailed Clinical Explanation Box */}
                  {detailedExplanation && (
                    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-blue-200/70">
                        <div className="flex items-center gap-2 text-blue-900">
                          <BookOpenCheck className="w-5 h-5 shrink-0 text-blue-600" />
                          <div>
                            <h3 className="text-sm font-bold leading-tight">
                              Kunci Jawaban & Pembahasan Klinis Detail
                            </h3>
                            <p className="text-[11px] font-medium text-blue-700 mt-0.5">
                              Fokus Soal: {detailedExplanation.questionFocus}
                            </p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-bold">
                          Kunci: {detailedExplanation.correctLetter}
                        </span>
                      </div>

                      {/* Ringkasan Jawaban Benar */}
                      <div className="rounded-lg border border-emerald-200 bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                          Inti Pembahasan ({detailedExplanation.correctLetter}: {detailedExplanation.correctOptionText})
                        </p>
                        <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                          {detailedExplanation.clinicalSummary}
                        </p>
                      </div>

                      {/* Analisis Setiap Opsi A-E */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Analisis Setiap Pilihan Jawaban (A–E)
                        </h4>

                        <div className="space-y-2.5">
                          {detailedExplanation.optionAnalyses.map((opt) => {
                            const isUserPicked = opt.index === activeItem.userChoice;
                            const cardStyle = opt.isCorrect
                              ? 'border-emerald-300 bg-emerald-50/70'
                              : isUserPicked
                              ? 'border-red-300 bg-red-50/60'
                              : 'border-slate-200 bg-white';
                            const badgeLetterStyle = opt.isCorrect
                              ? 'bg-emerald-600 text-white'
                              : isUserPicked
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-200 text-slate-700';

                            return (
                              <div
                                key={opt.letter}
                                className={`rounded-lg border p-3.5 ${cardStyle}`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span
                                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${badgeLetterStyle}`}
                                    >
                                      {opt.letter}
                                    </span>
                                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                                      {opt.text}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {isUserPicked && !opt.isCorrect && (
                                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
                                        Pilihan Kamu
                                      </span>
                                    )}
                                    {isUserPicked && opt.isCorrect && (
                                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                        Pilihan Kamu
                                      </span>
                                    )}
                                    <span
                                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                        opt.isCorrect
                                          ? 'bg-emerald-600 text-white'
                                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                                      }`}
                                    >
                                      {opt.isCorrect ? (
                                        <>
                                          <CheckCircle2 className="w-3 h-3" />
                                          BENAR
                                        </>
                                      ) : (
                                        <>
                                          <XCircle className="w-3 h-3 text-red-500" />
                                          SALAH
                                        </>
                                      )}
                                    </span>
                                  </div>
                                </div>

                                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 pl-8">
                                  {opt.rationale}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Prev / Next Navigation */}
                <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={safeIdx === 0}
                    onClick={() => setActiveFilteredIdx((p) => Math.max(0, p - 1))}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-colors ${
                      safeIdx === 0
                        ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Sebelumnya
                  </button>

                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    Menampilkan {safeIdx + 1} dari {filteredQuestions.length} soal
                  </span>

                  <button
                    type="button"
                    disabled={safeIdx === filteredQuestions.length - 1}
                    onClick={() =>
                      setActiveFilteredIdx((p) =>
                        Math.min(filteredQuestions.length - 1, p + 1)
                      )
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      safeIdx === filteredQuestions.length - 1
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    }`}
                  >
                    Selanjutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Review Navigation Grid */}
              <aside className="w-full sm:w-60 md:w-72 lg:w-80 shrink-0 bg-white rounded-xl border border-slate-200 shadow-xs p-4 md:p-5 sm:sticky sm:top-20 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Navigasi Pembahasan
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {filteredQuestions.length} soal ditampilkan
                  </p>
                </div>

                <div className="grid grid-cols-5 gap-2 max-h-[340px] overflow-y-auto cbt-scroll pr-1 py-1">
                  {filteredQuestions.map((item, fIdx) => {
                    const isCurrent = fIdx === safeIdx;
                    let btnStyle =
                      'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
                    if (item.isCorrect) {
                      btnStyle =
                        'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700';
                    } else if (item.isIncorrect) {
                      btnStyle =
                        'bg-red-600 text-white border-red-600 hover:bg-red-700';
                    }

                    if (isCurrent) {
                      btnStyle += ' ring-2 ring-blue-600 ring-offset-1';
                    }

                    return (
                      <button
                        key={item.question.id}
                        type="button"
                        onClick={() => setActiveFilteredIdx(fIdx)}
                        className={`h-9 rounded-lg border text-xs font-bold tabular-nums transition-all cursor-pointer flex items-center justify-center ${btnStyle}`}
                        aria-label={`Pembahasan soal nomor ${item.originalNumber}`}
                      >
                        {item.originalNumber}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-emerald-600 shrink-0" />
                    <span>Benar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-red-600 shrink-0" />
                    <span>Salah</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-slate-200 border border-slate-300 shrink-0" />
                    <span>Kosong</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded border-2 border-blue-600 bg-white shrink-0" />
                    <span>Sedang Dibuka</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>
      </main>

      {/* Score Result Pop-up Modal */}
      {showScorePopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="score-popup-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div
              className={`px-6 pt-6 pb-5 text-center relative border-b ${
                feedback.tier === 'high'
                  ? 'bg-emerald-50/70 border-emerald-100'
                  : feedback.tier === 'mid'
                  ? 'bg-blue-50/70 border-blue-100'
                  : 'bg-amber-50/80 border-amber-100'
              }`}
            >
              <button
                type="button"
                onClick={onCloseScorePopup}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white/80 transition-colors cursor-pointer"
                aria-label="Tutup pop-up nilai"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3 shadow-xs ${
                  feedback.tier === 'high'
                    ? 'bg-emerald-600 text-white'
                    : feedback.tier === 'mid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-amber-500 text-white'
                }`}
              >
                {feedback.tier === 'high' ? (
                  <Trophy className="w-8 h-8" />
                ) : feedback.tier === 'mid' ? (
                  <ThumbsUp className="w-8 h-8" />
                ) : (
                  <Flame className="w-8 h-8" />
                )}
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Hasil Try Out · {activePack?.name}
              </p>

              <div className="mt-2 flex items-baseline justify-center gap-1.5">
                <span className="text-5xl font-bold text-slate-900 tabular-nums tracking-tight">
                  {evaluation.score}
                </span>
                <span className="text-sm font-semibold text-slate-400">/ 100</span>
              </div>

              <h2
                id="score-popup-title"
                className={`mt-3 text-lg sm:text-xl font-bold leading-snug ${
                  feedback.tier === 'high'
                    ? 'text-emerald-800'
                    : feedback.tier === 'mid'
                    ? 'text-blue-800'
                    : 'text-amber-900'
                }`}
              >
                {feedback.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                {feedback.subtitle}
              </p>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                  <p className="text-lg font-bold text-emerald-700 tabular-nums">
                    {evaluation.correctCount}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">Benar</p>
                </div>
                <div className="rounded-xl bg-red-50 border border-red-200 p-3">
                  <p className="text-lg font-bold text-red-700 tabular-nums">
                    {evaluation.incorrectCount}
                  </p>
                  <p className="text-[11px] font-semibold text-red-700">Salah</p>
                </div>
                <div className="rounded-xl bg-slate-100 border border-slate-200 p-3">
                  <p className="text-lg font-bold text-slate-700 tabular-nums">
                    {evaluation.unansweredCount}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600">Kosong</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onCloseScorePopup}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Lihat Pembahasan
                </button>
                {activePack && (
                  <button
                    type="button"
                    onClick={() => onRetakeExam(activePack.id)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Tes Ulang
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
