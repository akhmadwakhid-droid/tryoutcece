import React from 'react';
import { AlertCircle, BookOpen, Clock, Play, RotateCcw, X } from 'lucide-react';
import { ExamSession, MaterialPack } from '../types';
import { formatCountdown } from '../utils/examUtils';

interface StartExamConfirmModalProps {
  isOpen: boolean;
  pack: MaterialPack | null;
  session?: ExamSession;
  restart: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const StartExamConfirmModal: React.FC<StartExamConfirmModalProps> = ({
  isOpen,
  pack,
  session,
  restart,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen || !pack) return null;

  const isResuming =
    !restart &&
    session?.status === 'in_progress' &&
    session.remainingSeconds > 0;
  const isRetake =
    restart &&
    (session?.status === 'completed' || session?.status === 'in_progress');

  const timeDisplay = isResuming && session
    ? formatCountdown(session.remainingSeconds).formatted
    : `${pack.durationMinutes} Menit`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-exam-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              {isRetake ? (
                <RotateCcw className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2
                id="start-exam-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900"
              >
                {isResuming
                  ? 'Siap Melanjutkan Ujian?'
                  : isRetake
                  ? 'Persiapan Tes Ulang'
                  : 'Persiapan Mulai Ujian'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Paket Materi: <span className="font-semibold text-blue-700">{pack.name}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Jumlah Soal</p>
                <p className="text-sm font-bold text-slate-900 tabular-nums">
                  {pack.questions.length} Soal A–E
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  {isResuming ? 'Sisa Waktu' : 'Durasi Waktu'}
                </p>
                <p className="text-sm font-bold text-slate-900 tabular-nums">
                  {timeDisplay}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-blue-50/60 border border-blue-200 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            Tarik napas dulu cee dan ucapkan bismillah. Timer hitung mundur baru akan mulai berjalan setelah kamu menekan tombol <strong className="text-blue-800">{isResuming ? 'Lanjutkan Sekarang' : 'Siap, Mulai Sekarang'}</strong>.
          </div>

          {isRetake && (
            <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>
                Mengulang tes akan menghapus jawaban sebelumnya pada paket{' '}
                <strong>{pack.name}</strong>, mengacak ulang posisi opsi jawaban
                (A–E), dan mengatur ulang waktu menjadi{' '}
                <strong>{pack.durationMinutes} menit</strong>.
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Belum Siap
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" />
            {isResuming ? 'Lanjutkan Sekarang' : 'Siap, Mulai Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
};
