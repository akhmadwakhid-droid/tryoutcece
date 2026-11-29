import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { JSON_TEMPLATE_EXAMPLE } from '../data/sampleQuestions';
import { MaterialPack, Question } from '../types';
import { parseQuestionsFromJson } from '../utils/examUtils';

interface ImportJsonModalProps {
  isOpen: boolean;
  onClose: () => void;
  packs: MaterialPack[];
  selectedPackId: string;
  onImport: (options: {
    questions: Question[];
    targetPackId: string;
    newPackName?: string;
    mode: 'replace' | 'append';
    durationMinutes: number;
  }) => void;
  onResetDefault: () => void;
}

export const ImportJsonModal: React.FC<ImportJsonModalProps> = ({
  isOpen,
  onClose,
  packs,
  selectedPackId,
  onImport,
  onResetDefault,
}) => {
  const [jsonText, setJsonText] = useState<string>('');
  const [targetPackId, setTargetPackId] = useState<string>(selectedPackId);
  const [newPackName, setNewPackName] = useState<string>('');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [importMode, setImportMode] = useState<'replace' | 'append'>('replace');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTargetPackId(selectedPackId);
      const pack = packs.find((p) => p.id === selectedPackId);
      setDurationMinutes(pack?.durationMinutes ?? 60);
    }
  }, [isOpen, selectedPackId, packs]);

  if (!isOpen) return null;

  const templateString = JSON.stringify(JSON_TEMPLATE_EXAMPLE, null, 2);
  const targetPack = packs.find((p) => p.id === targetPackId);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target?.result;
      if (typeof content === 'string') {
        setJsonText(content);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Gagal membaca file JSON. Pastikan file dapat diakses.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyTemplate = () => {
    navigator.clipboard?.writeText(templateString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([templateString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template-soal-uknpdpd.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUseTemplate = () => {
    setErrorMsg(null);
    setJsonText(templateString);
  };

  const handleSubmit = () => {
    if (targetPackId === '__new__' && !newPackName.trim()) {
      setErrorMsg('Masukkan nama paket materi baru (misal: Kardiologi atau Obsgyn 3).');
      return;
    }
    if (!jsonText.trim()) {
      setErrorMsg('Tempel data JSON atau unggah file .json terlebih dahulu.');
      return;
    }
    const fallbackName =
      targetPackId === '__new__' ? newPackName.trim() : targetPack?.name ?? 'Materi';
    const result = parseQuestionsFromJson(jsonText, fallbackName);
    if (result.error || !result.questions) {
      setErrorMsg(result.error ?? 'Gagal memproses JSON.');
      return;
    }
    onImport({
      questions: result.questions,
      targetPackId,
      newPackName: targetPackId === '__new__' ? newPackName.trim() : undefined,
      mode: targetPackId === '__new__' ? 'replace' : importMode,
      durationMinutes: Math.max(5, Number(durationMinutes) || 60),
    });
    setJsonText('');
    setNewPackName('');
    setErrorMsg(null);
    onClose();
  };

  const handleReset = () => {
    onResetDefault();
    setJsonText('');
    setNewPackName('');
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileJson className="w-5 h-5" />
            </div>
            <div>
              <h2 id="import-modal-title" className="text-base font-semibold text-slate-900">
                Import Soal per Paket Materi (JSON)
              </h2>
              <p className="text-xs text-slate-500">
                Masukkan soal ke paket yang sudah ada atau buat paket materi baru
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto cbt-scroll">
          {/* Target pack selector + Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="target-pack-select"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Tujuan Paket Materi
              </label>
              <select
                id="target-pack-select"
                value={targetPackId}
                onChange={(e) => {
                  const val = e.target.value;
                  setTargetPackId(val);
                  const found = packs.find((p) => p.id === val);
                  if (found) setDurationMinutes(found.durationMinutes);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                {packs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.questions.length} Soal)
                  </option>
                ))}
                <option value="__new__">+ Buat Paket Materi Baru</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pack-duration-input"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Durasi (Menit)
              </label>
              <input
                id="pack-duration-input"
                type="number"
                min={5}
                max={300}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>
          </div>

          {targetPackId === '__new__' && (
            <div>
              <label
                htmlFor="new-pack-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Nama Paket Materi Baru
              </label>
              <input
                id="new-pack-name"
                type="text"
                placeholder="Contoh: Kardiologi, Pulmonologi, atau Obsgyn 3"
                value={newPackName}
                onChange={(e) => setNewPackName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>
          )}

          {/* Action bar for file upload & template */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                Pilih File .json
              </button>
              <button
                type="button"
                onClick={handleUseTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Isi Contoh JSON
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Tersalin' : 'Salin Template'}
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Template
              </button>
            </div>
          </div>

          {targetPackId !== '__new__' && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">Mode Import ke Paket:</span>
              <div className="inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setImportMode('replace')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    importMode === 'replace'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Ganti Soal Paket Ini
                </button>
                <button
                  type="button"
                  onClick={() => setImportMode('append')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    importMode === 'append'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tambahkan ke Paket Ini
                </button>
              </div>
            </div>
          )}

          {/* JSON Textarea */}
          <div>
            <label htmlFor="json-input-area" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tempel Data JSON Soal UKNPDPD
            </label>
            <textarea
              id="json-input-area"
              rows={8}
              value={jsonText}
              onChange={(e) => {
                setJsonText(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={templateString}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
            <p className="mt-1.5 text-[11px] text-slate-500">
              Field yang didukung: <code className="font-mono text-slate-700">department</code>,{' '}
              <code className="font-mono text-slate-700">vignette</code>,{' '}
              <code className="font-mono text-slate-700">options</code> (array 5 pilihan A–E),{' '}
              <code className="font-mono text-slate-700">correctAnswer</code> (A–E atau index 0–4), dan{' '}
              <code className="font-mono text-slate-700">explanation</code>.
            </p>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Kembalikan 9 Paket Default (450 Soal)
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-4 py-2 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Simpan & Muat Soal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
