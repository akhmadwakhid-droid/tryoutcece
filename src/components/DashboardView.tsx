import React, { useState } from 'react';
import {
  Activity,
  Baby,
  BookOpen,
  Brain,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  Ear,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Pencil,
  Play,
  RotateCcw,
  Stethoscope,
  Trash2,
  UserPen,
  Users,
  X,
} from 'lucide-react';
import { ExamSession, MaterialPack, Participant } from '../types';
import {
  compressAvatarFile,
  evaluateExam,
  isSafeAvatarUrl,
} from '../utils/examUtils';
import { DEFAULT_PARTICIPANT, PASSING_GRADE } from '../data/sampleQuestions';
import { ProfileAvatar } from './ProfileAvatar';

interface DashboardViewProps {
  participant: Participant;
  onUpdateParticipant: (updated: Participant) => void;
  packs: MaterialPack[];
  selectedPackId: string;
  onSelectPack: (packId: string) => void;
  sessionsByPackId: Record<string, ExamSession>;
  onStartExam: (packId: string, restart?: boolean) => void;
  onViewResults: (packId: string) => void;
  onViewResultsWithPopup?: (packId: string) => void;
}

function getPackIcon(packId: string) {
  switch (packId) {
    case 'bedah':
      return <Activity className="w-5 h-5" />;
    case 'endokrin':
      return <FlaskConical className="w-5 h-5" />;
    case 'geh':
      return <Stethoscope className="w-5 h-5" />;
    case 'nefrologi':
      return <Droplets className="w-5 h-5" />;
    case 'neurologi':
      return <Brain className="w-5 h-5" />;
    case 'obsgyn-1':
      return <Baby className="w-5 h-5" />;
    case 'obsgyn-2':
      return <HeartPulse className="w-5 h-5" />;
    case 'psikiatri':
      return <HeartHandshake className="w-5 h-5" />;
    case 'tht':
      return <Ear className="w-5 h-5" />;
    case 'ikm':
      return <Users className="w-5 h-5" />;
    default:
      return <BookOpen className="w-5 h-5" />;
  }
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  participant,
  onUpdateParticipant,
  packs,
  selectedPackId,
  onSelectPack,
  sessionsByPackId,
  onStartExam,
  onViewResults,
  onViewResultsWithPopup,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(participant.name);
  const [draftEmail, setDraftEmail] = useState(participant.email);
  const [draftInstitution, setDraftInstitution] = useState(participant.institution ?? '');
  const [draftParticipantId, setDraftParticipantId] = useState(participant.participantId ?? '');
  const [draftCategory, setDraftCategory] = useState(participant.category);
  const [draftAvatarUrl, setDraftAvatarUrl] = useState(participant.avatarUrl ?? '');
  const [avatarUrlInput, setAvatarUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [processingAvatar, setProcessingAvatar] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [profileSavedToast, setProfileSavedToast] = useState<string | null>(null);

  const selectedPack = packs.find((p) => p.id === selectedPackId) ?? packs[0];
  const selectedSession = selectedPack ? sessionsByPackId[selectedPack.id] : undefined;
  const isCompleted = selectedSession?.status === 'completed';
  const isInProgress = selectedSession?.status === 'in_progress';

  const completedPacksCount = packs.filter(
    (p) => sessionsByPackId[p.id]?.status === 'completed'
  ).length;

  // Group packs into subject categories (Level 1 -> Level 2 Paket 1–6)
  const categories = React.useMemo(() => {
    const map = new Map<
      string,
      { id: string; name: string; packs: MaterialPack[] }
    >();
    packs.forEach((p) => {
      const catId = p.categoryId ?? (p.id.startsWith('custom-') ? 'custom' : p.id);
      const catName =
        p.categoryName ?? (p.id.startsWith('custom-') ? 'Paket Kustom' : p.name);
      if (!map.has(catId)) {
        map.set(catId, { id: catId, name: catName, packs: [p] });
      } else {
        map.get(catId)!.packs.push(p);
      }
    });
    return Array.from(map.values());
  }, [packs]);

  const activeCategoryId =
    selectedPack?.categoryId ??
    (selectedPack?.id.startsWith('custom-') ? 'custom' : selectedPack?.id) ??
    categories[0]?.id;

  const activeCategory =
    categories.find((c) => c.id === activeCategoryId) ?? categories[0];

  const handleSelectCategory = (catId: string) => {
    if (notice) setNotice(null);
    if (catId === activeCategoryId) return;
    const cat = categories.find((c) => c.id === catId);
    if (!cat || cat.packs.length === 0) return;
    const runningPack = cat.packs.find(
      (p) => sessionsByPackId[p.id]?.status === 'in_progress'
    );
    onSelectPack((runningPack ?? cat.packs[0]).id);
  };

  React.useEffect(() => {
    if (!editingProfile) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setEditingProfile(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingProfile]);

  React.useEffect(() => {
    if (!profileSavedToast) return;
    const t = window.setTimeout(() => setProfileSavedToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [profileSavedToast]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedAvatar = (
      showUrlInput && avatarUrlInput.trim() ? avatarUrlInput : draftAvatarUrl
    ).trim();
    if (cleanedAvatar && !isSafeAvatarUrl(cleanedAvatar)) {
      setAvatarError('Tautan foto tidak valid. Gunakan tautan http:// atau https://.');
      return;
    }
    onUpdateParticipant({
      ...participant,
      name: draftName.trim() || participant.name,
      email: draftEmail.trim() || participant.email,
      institution: draftInstitution.trim() || undefined,
      participantId: draftParticipantId.trim() || undefined,
      category: draftCategory.trim() || DEFAULT_PARTICIPANT.category,
      avatarUrl: cleanedAvatar,
    });
    setEditingProfile(false);
    setProfileSavedToast('Profil dan identitas berhasil diperbarui.');
  };

  const handleOpenEdit = () => {
    setDraftName(participant.name);
    setDraftEmail(participant.email);
    setDraftInstitution(participant.institution ?? '');
    setDraftParticipantId(participant.participantId ?? '');
    setDraftCategory(participant.category);
    setDraftAvatarUrl(participant.avatarUrl ?? '');
    setAvatarUrlInput(
      participant.avatarUrl && !participant.avatarUrl.startsWith('data:')
        ? participant.avatarUrl
        : ''
    );
    setShowUrlInput(false);
    setAvatarError(null);
    setEditingProfile(true);
  };

  const handleResetDraftToDefault = () => {
    setDraftName(DEFAULT_PARTICIPANT.name);
    setDraftEmail(DEFAULT_PARTICIPANT.email);
    setDraftInstitution(DEFAULT_PARTICIPANT.institution ?? '');
    setDraftParticipantId(DEFAULT_PARTICIPANT.participantId ?? '');
    setDraftCategory(DEFAULT_PARTICIPANT.category);
    setDraftAvatarUrl(DEFAULT_PARTICIPANT.avatarUrl ?? '');
    setAvatarUrlInput('');
    setAvatarError(null);
  };

  const handleApplyAvatarUrl = () => {
    const trimmed = avatarUrlInput.trim();
    if (!trimmed) {
      setDraftAvatarUrl('');
      setAvatarError(null);
      return;
    }
    if (!isSafeAvatarUrl(trimmed)) {
      setAvatarError('Tautan foto harus diawali http:// atau https://.');
      return;
    }
    setDraftAvatarUrl(trimmed);
    setAvatarError(null);
    setShowUrlInput(false);
  };

  const handleAvatarFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setAvatarError(null);
    setProcessingAvatar(true);
    try {
      const compressed = await compressAvatarFile(file, 320, 0.82);
      setDraftAvatarUrl(compressed);
      setAvatarUrlInput('');
    } catch (err) {
      setAvatarError(
        err instanceof Error ? err.message : 'Gagal memproses foto profil.'
      );
    } finally {
      setProcessingAvatar(false);
    }
  };

  const handleResultClick = () => {
    if (!selectedPack) return;
    const hasAnswers =
      selectedSession && Object.keys(selectedSession.answers).length > 0;
    if (!isCompleted && !hasAnswers) {
      setNotice(
        `Paket "${selectedPack.name}" belum dikerjakan. Klik "Mulai Tes" untuk mengerjakan ${selectedPack.questions.length} soal (${selectedPack.durationMinutes} menit), atau klik "Pembahasan" pada kartu paket untuk langsung belajar.`
      );
      return;
    }
    if (onViewResultsWithPopup) {
      onViewResultsWithPopup(selectedPack.id);
    } else {
      onViewResults(selectedPack.id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              CBT
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Try Out CBT UKNPDPD Kedokteran
              </h1>
              <p className="text-xs font-semibold text-rose-600 mt-0.5">
                TRY UNTUK CECEE, SEMANGATT ❤️
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Pilih materi & paket soal (50 soal · 60 menit · Pilihan ganda A–E)
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {profileSavedToast && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <span className="inline-flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              {profileSavedToast}
            </span>
            <button
              type="button"
              onClick={() => setProfileSavedToast(null)}
              className="p-1 rounded-md text-emerald-600 hover:bg-emerald-100 cursor-pointer"
              aria-label="Tutup pemberitahuan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {notice && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="p-1 rounded-md text-amber-600 hover:bg-amber-100 cursor-pointer"
              aria-label="Tutup pemberitahuan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Card: Data Peserta */}
          <section className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Data Peserta</h2>
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Ganti Profil
              </button>
            </div>

            <div className="p-6">
              {/* Avatar + Name + Email */}
              <div className="flex flex-col items-center text-center pb-6 border-b border-slate-100">
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="group relative rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 mb-4 cursor-pointer"
                  aria-label="Ganti foto profil dan identitas"
                  title="Klik untuk mengganti foto profil dan identitas"
                >
                  <ProfileAvatar
                    name={participant.name}
                    avatarUrl={participant.avatarUrl}
                    size="xl"
                    className="ring-4 ring-blue-50 border border-slate-200 shadow-sm transition-opacity group-hover:opacity-90"
                  />
                  <span className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white border-2 border-white shadow-sm flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                    <Camera className="w-3.5 h-3.5" />
                  </span>
                </button>
                <h3 className="text-lg font-bold text-slate-900">{participant.name}</h3>
                <p className="text-sm text-slate-500 mt-0.5 break-all">{participant.email}</p>
                {participant.institution && (
                  <p className="text-xs font-medium text-slate-600 mt-1">
                    {participant.institution}
                  </p>
                )}
              </div>

              {/* Pill-labeled Info Rows */}
              <div className="pt-5 space-y-3.5">
                {participant.participantId && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">No. Peserta / NIM</span>
                    <span className="text-xs font-semibold text-slate-800 tabular-nums text-right">
                      {participant.participantId}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">Kategori</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {participant.category}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">Status Akses</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {participant.accessStatus}
                  </span>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-slate-500">Paket Selesai</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {completedPacksCount} / {packs.length} Paket
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                >
                  <UserPen className="w-3.5 h-3.5" />
                  Ganti Foto & Identitas Peserta
                </button>
              </div>
            </div>
          </section>

          {/* Right Card: Detail Soal & Pilih Materi -> Pilih Paket */}
          <section className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Detail Soal, Materi & Pilihan Paket
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pilih bidang materi, lalu pilih Paket 1 sampai Paket 6 untuk Try Out CBT
                </p>
              </div>
              {selectedPack && (
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg tabular-nums">
                  Terpilih: {selectedPack.name}
                </span>
              )}
            </div>

            <div className="p-6 space-y-6">
              {/* Level 1: Pilih Materi */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-bold text-slate-800">
                    1. Pilih Materi Soal ({categories.length} Bidang)
                  </h3>
                  <span className="text-xs text-slate-500">
                    Setiap materi memiliki 6 paket soal (50 soal/paket)
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories.map((cat) => {
                    const isCatActive = activeCategory?.id === cat.id;
                    const catCompleted = cat.packs.filter(
                      (p) => sessionsByPackId[p.id]?.status === 'completed'
                    ).length;
                    const catRunning = cat.packs.some(
                      (p) => sessionsByPackId[p.id]?.status === 'in_progress'
                    );
                    const totalQuestions = cat.packs.reduce(
                      (acc, p) => acc + p.questions.length,
                      0
                    );

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`text-left rounded-xl border p-3.5 flex items-center gap-3 transition-all cursor-pointer ${
                          isCatActive
                            ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                            : 'border-slate-200 bg-slate-50/60 hover:border-blue-300 hover:bg-white'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isCatActive
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-blue-50 text-blue-600 border-blue-100'
                          }`}
                        >
                          {getPackIcon(cat.id)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-sm font-bold text-slate-900 truncate">
                              {cat.name}
                            </h4>
                            {catRunning && (
                              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" title="Ada paket berjalan" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                            {cat.packs.length} Paket · {totalQuestions} Soal
                          </p>
                          <p className="text-[10px] font-semibold mt-0.5 tabular-nums text-emerald-700">
                            {catCompleted}/{cat.packs.length} Selesai
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Level 2: Pilih Paket Soal dalam Materi Terpilih */}
              {activeCategory && (
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-sm font-bold text-slate-800">
                      2. Pilih Paket Soal — {activeCategory.name}
                    </h3>
                    <span className="text-xs text-slate-500">
                      Klik paket untuk mengaktifkan, atau langsung klik Pembahasan
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeCategory.packs.map((pack, idx) => {
                      const isSelected = selectedPack?.id === pack.id;
                      const packSession = sessionsByPackId[pack.id];
                      const packCompleted = packSession?.status === 'completed';
                      const packRunning = packSession?.status === 'in_progress';
                      const packEval = packCompleted
                        ? evaluateExam(pack.questions, packSession.answers, PASSING_GRADE)
                        : null;
                      const displayLabel = pack.packNumber
                        ? `Paket ${pack.packNumber}`
                        : pack.name;

                      return (
                        <div
                          key={pack.id}
                          onClick={() => {
                            onSelectPack(pack.id);
                            if (notice) setNotice(null);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectPack(pack.id);
                            }
                          }}
                          className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                              : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/60'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                {displayLabel}
                              </span>
                              {packCompleted && packEval ? (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 tabular-nums shrink-0">
                                  Skor {packEval.score}
                                </span>
                              ) : packRunning ? (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 shrink-0">
                                  Berjalan
                                </span>
                              ) : isSelected ? (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 shrink-0">
                                  Aktif
                                </span>
                              ) : null}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                              {pack.subtitle}
                            </p>
                            <p className="text-[11px] font-medium text-slate-600 mt-1.5 tabular-nums">
                              {pack.questions.length} Soal · {pack.durationMinutes} Menit
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span
                              className={`text-[11px] font-semibold ${
                                isSelected ? 'text-blue-700' : 'text-slate-400'
                              }`}
                            >
                              {isSelected ? 'Paket Terpilih' : `Pilih ${displayLabel}`}
                            </span>
                            <button
                              type="button"
                              disabled={pack.questions.length === 0}
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectPack(pack.id);
                                onViewResults(pack.id);
                              }}
                              className="inline-flex items-center gap-0.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                            >
                              Pembahasan
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Selected Pack Summary & Info Boxes */}
              {selectedPack && (
                <>
                  <div className="rounded-xl border border-blue-100 bg-blue-50/40 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-blue-700">
                        Paket Materi Terpilih: {selectedPack.name}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {selectedPack.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-slate-800 bg-white border border-slate-200 px-3 py-1 rounded-lg tabular-nums">
                      {selectedPack.questions.length} Soal Pilihan Ganda (A–E)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Box Durasi */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-lg bg-amber-50 text-amber-500 border border-amber-200/80 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500">Durasi</p>
                        <p className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                          {selectedPack.durationMinutes} Menit
                        </p>
                      </div>
                    </div>

                    {/* Box Status */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Status ({selectedPack.name})
                        </p>
                        <div className="mt-1.5">
                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Sudah Selesai
                            </span>
                          ) : isInProgress ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                              <Clock className="w-3.5 h-3.5" />
                              Sedang Berlangsung
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200/80 text-slate-700 border border-slate-300">
                              Belum Dikerjakan
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    {isInProgress ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onStartExam(selectedPack.id, false)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <Play className="w-4 h-4" />
                          Lanjutkan Tes ({selectedPack.name})
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartExam(selectedPack.id, true)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Tes Ulang
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartExam(selectedPack.id, true)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {isCompleted ? (
                          <>
                            <RotateCcw className="w-4 h-4" />
                            Tes Ulang ({selectedPack.name})
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Mulai Tes ({selectedPack.name})
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleResultClick}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Lihat Hasil
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Edit Participant Modal */}
      {editingProfile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingProfile(false);
          }}
        >
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div>
                <h3 id="edit-profile-title" className="text-base font-bold text-slate-900">
                  Ganti Profil & Identitas Peserta
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tersimpan otomatis di perangkat/browser ini.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Tutup dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              {/* Photo section */}
              <div className="pb-4 border-b border-slate-100 space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  <ProfileAvatar
                    name={draftName || participant.name}
                    avatarUrl={draftAvatarUrl || undefined}
                    size="lg"
                    className="ring-2 ring-blue-100 border border-slate-200"
                  />
                  <div className="flex-1 min-w-[200px] space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer">
                        <Camera className="w-3.5 h-3.5" />
                        {processingAvatar ? 'Memproses...' : 'Unggah Foto'}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarFileChange}
                          disabled={processingAvatar}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setShowUrlInput((v) => !v);
                          setAvatarError(null);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Pakai Tautan URL
                      </button>
                      {draftAvatarUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setDraftAvatarUrl('');
                            setAvatarUrlInput('');
                            setAvatarError(null);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus Foto
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Foto otomatis diperkecil agar cepat dan awet tersimpan. Tanpa foto akan memakai inisial nama.
                    </p>
                  </div>
                </div>

                {showUrlInput && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="url"
                      value={avatarUrlInput}
                      onChange={(e) => setAvatarUrlInput(e.target.value)}
                      placeholder="https://contoh.com/foto-profil.jpg"
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                    />
                    <button
                      type="button"
                      onClick={handleApplyAvatarUrl}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-white hover:bg-slate-900 cursor-pointer shrink-0"
                    >
                      Terapkan
                    </button>
                  </div>
                )}

                {avatarError && (
                  <p className="text-xs font-medium text-rose-600">{avatarError}</p>
                )}
              </div>

              {/* Identity fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Contoh: dr. Budi Santoso"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={draftEmail}
                    onChange={(e) => setDraftEmail(e.target.value)}
                    placeholder="nama@email.com"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    No. Peserta / NIM <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <input
                    type="text"
                    value={draftParticipantId}
                    onChange={(e) => setDraftParticipantId(e.target.value)}
                    placeholder="Contoh: 2026-00123"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={draftCategory}
                    onChange={(e) => setDraftCategory(e.target.value)}
                    placeholder="Try Out CBT"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Universitas / Instansi <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <input
                    type="text"
                    value={draftInstitution}
                    onChange={(e) => setDraftInstitution(e.target.value)}
                    placeholder="Contoh: FK Universitas Gadjah Mada"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResetDraftToDefault}
                className="px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
              >
                Reset ke Awal
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={processingAvatar}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                >
                  Simpan Profil
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
