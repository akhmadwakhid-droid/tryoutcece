import { useCallback, useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { ExamView } from './components/ExamView';
import { ImportJsonModal } from './components/ImportJsonModal';
import { ResultReviewView } from './components/ResultReviewView';
import { StartExamConfirmModal } from './components/StartExamConfirmModal';
import {
  DEFAULT_MATERIAL_PACKS,
  DEFAULT_PARTICIPANT,
} from './data/sampleQuestions';
import {
  ExamSession,
  MaterialPack,
  Participant,
  Question,
  ViewMode,
} from './types';
import { calculateDurationSeconds } from './utils/examUtils';

const STORAGE_KEYS = {
  PACKS: 'uknpdpd_cbt_packs_v3',
  SELECTED_PACK: 'ukmppd_cbt_selected_pack_v2',
  PARTICIPANT: 'uknpdpd_cbt_participant_v3',
  SESSIONS: 'uknpdpd_cbt_sessions_v3',
};

const LEGACY_KEYS = {
  PACKS: 'ukmppd_cbt_packs_v2',
  SESSIONS: 'ukmppd_cbt_sessions_v2',
};

function createFreshSession(pack: MaterialPack): ExamSession {
  const durationSeconds = calculateDurationSeconds(pack.durationMinutes);
  return {
    packId: pack.id,
    status: 'not_started',
    answers: {},
    doubtful: {},
    remainingSeconds: durationSeconds,
    totalDurationSeconds: durationSeconds,
  };
}

export default function App() {
  const [packs, setPacks] = useState<MaterialPack[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PACKS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      const legacySaved = localStorage.getItem(LEGACY_KEYS.PACKS);
      if (legacySaved) {
        const parsedLegacy = JSON.parse(legacySaved);
        if (Array.isArray(parsedLegacy)) {
          const customPacks = parsedLegacy.filter(
            (p: MaterialPack) => typeof p?.id === 'string' && p.id.startsWith('custom-')
          );
          return [...DEFAULT_MATERIAL_PACKS, ...customPacks];
        }
      }
    } catch {
      // ignore invalid storage
    }
    return DEFAULT_MATERIAL_PACKS;
  });

  const [selectedPackId, setSelectedPackId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SELECTED_PACK);
      if (saved) return saved;
    } catch {
      // ignore
    }
    return DEFAULT_MATERIAL_PACKS[0].id;
  });

  const [participant, setParticipant] = useState<Participant>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PARTICIPANT);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_PARTICIPANT;
  });

  const [sessionsByPackId, setSessionsByPackId] = useState<
    Record<string, ExamSession>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (saved) return JSON.parse(saved);
      const legacySaved = localStorage.getItem(LEGACY_KEYS.SESSIONS);
      if (legacySaved) {
        const parsedLegacy = JSON.parse(legacySaved) as Record<string, ExamSession>;
        const migrated = { ...parsedLegacy };
        delete migrated['obsgyn-1'];
        return migrated;
      }
    } catch {
      // ignore
    }
    return {};
  });

  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [showScorePopup, setShowScorePopup] = useState(false);
  const [pendingExamStart, setPendingExamStart] = useState<{
    packId: string;
    restart: boolean;
  } | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PACKS, JSON.stringify(packs));
    } catch {
      // ignore
    }
  }, [packs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SELECTED_PACK, selectedPackId);
    } catch {
      // ignore
    }
  }, [selectedPackId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PARTICIPANT, JSON.stringify(participant));
    } catch {
      // ignore
    }
  }, [participant]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SESSIONS,
        JSON.stringify(sessionsByPackId)
      );
    } catch {
      // ignore
    }
  }, [sessionsByPackId]);

  const activePack = packs.find((p) => p.id === selectedPackId) ?? packs[0];
  const activeSession = activePack
    ? sessionsByPackId[activePack.id] ?? createFreshSession(activePack)
    : undefined;

  const handleRequestStartExam = useCallback(
    (packId: string, restart = true) => {
      setPendingExamStart({ packId, restart });
    },
    []
  );

  const handleConfirmStartExam = useCallback(() => {
    if (!pendingExamStart) return;
    const { packId, restart } = pendingExamStart;
    const pack = packs.find((p) => p.id === packId);
    if (!pack) {
      setPendingExamStart(null);
      return;
    }

    setShowScorePopup(false);
    setSelectedPackId(packId);
    setSessionsByPackId((prev) => {
      const existing = prev[packId];
      if (
        !restart &&
        existing &&
        existing.status === 'in_progress' &&
        existing.remainingSeconds > 0
      ) {
        return prev;
      }
      const duration = calculateDurationSeconds(pack.durationMinutes);
      return {
        ...prev,
        [packId]: {
          packId,
          status: 'in_progress',
          answers: {},
          doubtful: {},
          remainingSeconds: duration,
          totalDurationSeconds: duration,
        },
      };
    });
    setPendingExamStart(null);
    setViewMode('exam');
  }, [packs, pendingExamStart]);

  const handleSelectAnswer = useCallback(
    (questionId: string, optionIndex: number) => {
      if (!activePack) return;
      setSessionsByPackId((prev) => {
        const current = prev[activePack.id] ?? createFreshSession(activePack);
        return {
          ...prev,
          [activePack.id]: {
            ...current,
            answers: {
              ...current.answers,
              [questionId]: optionIndex,
            },
          },
        };
      });
    },
    [activePack]
  );

  const handleToggleDoubtful = useCallback(
    (questionId: string) => {
      if (!activePack) return;
      setSessionsByPackId((prev) => {
        const current = prev[activePack.id] ?? createFreshSession(activePack);
        return {
          ...prev,
          [activePack.id]: {
            ...current,
            doubtful: {
              ...current.doubtful,
              [questionId]: !current.doubtful[questionId],
            },
          },
        };
      });
    },
    [activePack]
  );

  const handleTickSecond = useCallback(() => {
    if (!activePack) return;
    setSessionsByPackId((prev) => {
      const current = prev[activePack.id];
      if (!current || current.remainingSeconds <= 0) return prev;
      return {
        ...prev,
        [activePack.id]: {
          ...current,
          remainingSeconds: current.remainingSeconds - 1,
        },
      };
    });
  }, [activePack]);

  const handleFinishExam = useCallback(() => {
    if (!activePack) return;
    setSessionsByPackId((prev) => {
      const current = prev[activePack.id] ?? createFreshSession(activePack);
      return {
        ...prev,
        [activePack.id]: {
          ...current,
          status: 'completed',
          completedAt: new Date().toISOString(),
        },
      };
    });
    setShowScorePopup(true);
    setViewMode('results');
  }, [activePack]);

  const handleViewResults = useCallback((packId: string, openPopup = false) => {
    setSelectedPackId(packId);
    setShowScorePopup(openPopup);
    setViewMode('results');
  }, []);

  const handleImportQuestions = useCallback(
    ({
      questions,
      targetPackId,
      newPackName,
      mode,
      durationMinutes,
    }: {
      questions: Question[];
      targetPackId: string;
      newPackName?: string;
      mode: 'replace' | 'append';
      durationMinutes: number;
    }) => {
      if (targetPackId === '__new__' && newPackName) {
        const newId = `custom-${Date.now()}`;
        const createdPack: MaterialPack = {
          id: newId,
          name: newPackName,
          subtitle: `Paket Materi Kustom (${questions.length} Soal)`,
          durationMinutes,
          questions,
        };
        setPacks((prev) => [...prev, createdPack]);
        setSelectedPackId(newId);
        return;
      }

      setPacks((prev) =>
        prev.map((pack) => {
          if (pack.id !== targetPackId) return pack;
          let updatedQuestions: Question[];
          if (mode === 'replace') {
            updatedQuestions = questions;
          } else {
            const existingIds = new Set(pack.questions.map((q) => q.id));
            const deduped = questions.map((q, idx) =>
              existingIds.has(q.id)
                ? { ...q, id: `${q.id}-${Date.now()}-${idx}` }
                : q
            );
            updatedQuestions = [...pack.questions, ...deduped];
          }
          return {
            ...pack,
            durationMinutes,
            questions: updatedQuestions,
          };
        })
      );

      // Reset session for that modified pack
      setSessionsByPackId((prev) => {
        const copy = { ...prev };
        delete copy[targetPackId];
        return copy;
      });
      setSelectedPackId(targetPackId);
    },
    []
  );

  const handleResetDefaultPacks = useCallback(() => {
    setPacks(DEFAULT_MATERIAL_PACKS);
    setSessionsByPackId({});
    setSelectedPackId(DEFAULT_MATERIAL_PACKS[0].id);
  }, []);

  return (
    <>
      {viewMode === 'dashboard' && (
        <DashboardView
          participant={participant}
          onUpdateParticipant={setParticipant}
          packs={packs}
          selectedPackId={selectedPackId}
          onSelectPack={setSelectedPackId}
          sessionsByPackId={sessionsByPackId}
          onStartExam={handleRequestStartExam}
          onViewResults={(packId) => handleViewResults(packId, false)}
          onViewResultsWithPopup={(packId) => handleViewResults(packId, true)}
          onOpenImportModal={() => setImportModalOpen(true)}
        />
      )}

      {viewMode === 'exam' && activePack && activeSession && (
        <ExamView
          participant={participant}
          pack={activePack}
          session={activeSession}
          onSelectAnswer={handleSelectAnswer}
          onToggleDoubtful={handleToggleDoubtful}
          onTickSecond={handleTickSecond}
          onFinishExam={handleFinishExam}
          onBackToDashboard={() => setViewMode('dashboard')}
        />
      )}

      {viewMode === 'results' && activePack && (
        <ResultReviewView
          participant={participant}
          packs={packs}
          activePackId={activePack.id}
          onChangeActivePack={(packId) => {
            setSelectedPackId(packId);
            setShowScorePopup(sessionsByPackId[packId]?.status === 'completed');
          }}
          sessionsByPackId={sessionsByPackId}
          showScorePopup={showScorePopup}
          onCloseScorePopup={() => setShowScorePopup(false)}
          onBackToDashboard={() => {
            setShowScorePopup(false);
            setViewMode('dashboard');
          }}
          onRetakeExam={(packId) => {
            handleRequestStartExam(packId, true);
          }}
        />
      )}

      <ImportJsonModal
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        packs={packs}
        selectedPackId={selectedPackId}
        onImport={handleImportQuestions}
        onResetDefault={handleResetDefaultPacks}
      />

      <StartExamConfirmModal
        isOpen={Boolean(pendingExamStart)}
        pack={
          pendingExamStart
            ? packs.find((p) => p.id === pendingExamStart.packId) ?? null
            : null
        }
        session={
          pendingExamStart
            ? sessionsByPackId[pendingExamStart.packId]
            : undefined
        }
        restart={pendingExamStart?.restart ?? true}
        onCancel={() => setPendingExamStart(null)}
        onConfirm={handleConfirmStartExam}
      />
    </>
  );
}
