import { useCallback, useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { ExamView } from './components/ExamView';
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
  ViewMode,
} from './types';
import { calculateDurationSeconds } from './utils/examUtils';

const STORAGE_KEYS = {
  PACKS: 'uknpdpd_cbt_packs_v5',
  SELECTED_PACK: 'ukmppd_cbt_selected_pack_v2',
  PARTICIPANT: 'uknpdpd_cbt_participant_v3',
  SESSIONS: 'uknpdpd_cbt_sessions_v4',
};

const LEGACY_KEYS = {
  PACKS_V4: 'uknpdpd_cbt_packs_v4',
  PACKS_V3: 'uknpdpd_cbt_packs_v3',
  PACKS_V2: 'ukmppd_cbt_packs_v2',
  SESSIONS_V3: 'uknpdpd_cbt_sessions_v3',
  SESSIONS_V2: 'ukmppd_cbt_sessions_v2',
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
  const [packs] = useState<MaterialPack[]>(() => {
    try {
      const customPacks: MaterialPack[] = [];
      const seenCustomIds = new Set<string>();
      for (const key of [
        STORAGE_KEYS.PACKS,
        LEGACY_KEYS.PACKS_V4,
        LEGACY_KEYS.PACKS_V3,
        LEGACY_KEYS.PACKS_V2,
      ]) {
        const saved = localStorage.getItem(key);
        if (!saved) continue;
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          parsed.forEach((p: MaterialPack) => {
            if (typeof p?.id === 'string' && p.id.startsWith('custom-') && !seenCustomIds.has(p.id)) {
              seenCustomIds.add(p.id);
              customPacks.push({
                ...p,
                categoryId: p.categoryId ?? 'custom',
                categoryName: p.categoryName ?? 'Paket Kustom',
              });
            }
          });
        }
      }
      if (customPacks.length > 0) {
        return [...DEFAULT_MATERIAL_PACKS, ...customPacks];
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
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Participant>;
        return {
          ...DEFAULT_PARTICIPANT,
          ...parsed,
          avatarUrl: parsed.avatarUrl || DEFAULT_PARTICIPANT.avatarUrl,
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_PARTICIPANT;
  });

  const [sessionsByPackId, setSessionsByPackId] = useState<
    Record<string, ExamSession>
  >(() => {
    try {
      const savedV4 = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (savedV4) return JSON.parse(savedV4);

      const savedV3 = localStorage.getItem(LEGACY_KEYS.SESSIONS_V3);
      if (savedV3) return JSON.parse(savedV3);

      const legacySaved = localStorage.getItem(LEGACY_KEYS.SESSIONS_V2);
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
