import { useRef, useState } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  AlertCircle,
  X,
  ShieldCheck,
  Zap,
  Download,
  Sun,
  Moon,
} from 'lucide-react';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Validates that the selected file is a non-empty PDF under 5 MB.
 */
const validatePdfFile = (file) => {
  if (!file) return 'No file selected.';

  const hasPdfExt = file.name?.toLowerCase().endsWith('.pdf');
  const isPdfMime = file.type === 'application/pdf' || file.type === '';

  if (!hasPdfExt || !isPdfMime) {
    return 'Invalid file format. Please upload a valid PDF (.pdf) resume.';
  }

  if (file.size === 0) {
    return 'The selected PDF file is empty. Please choose a valid resume.';
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File size exceeds the 5 MB maximum limit. Please upload a smaller PDF.';
  }

  return null;
};

export default function UploadView({
  onUploadFile,
  onTrySample,
  error,
  onClearError,
  theme,
  onToggleTheme,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleSelectedFile = (file) => {
    if (!file) return;
    const validationError = validatePdfFile(file);
    if (validationError) {
      onUploadFile(null, validationError);
      return;
    }
    onUploadFile(file, null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer?.files?.[0];
    handleSelectedFile(droppedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleFileInputChange = (e) => {
    const chosenFile = e.target.files?.[0];
    handleSelectedFile(chosenFile);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="w-full border-b border-slate-200/70 bg-white/70 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/25">
              <FileText className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              myresumefolio
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-12 sm:py-16">
        <div className="text-center max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800/60 dark:bg-brand-950/60 dark:text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Zero Manual Entry · Instant Portfolio</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Turn your PDF resume into a{' '}
            <span className="bg-gradient-to-r from-brand-600 to-indigo-500 bg-clip-text text-transparent dark:from-brand-400 dark:to-indigo-400">
              live portfolio
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Upload your resume PDF and get a clean, responsive digital portfolio in seconds —
            strictly grounded in your real experience with zero empty sections and one-click HTML export.
          </p>
        </div>

        <div className="mt-9 w-full max-w-2xl">
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800 shadow-sm dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-200"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={onClearError}
                aria-label="Dismiss error"
                className="rounded-lg p-1 text-red-600 hover:bg-red-100 dark:text-red-300 dark:hover:bg-red-900/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div
            role="button"
            tabIndex={0}
            aria-label="Upload PDF resume"
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 text-center transition-all duration-200 sm:p-14 ${
              isDragging
                ? 'border-brand-500 bg-brand-50/70 scale-[1.01] dark:border-brand-400 dark:bg-brand-950/30'
                : 'border-slate-300 bg-white shadow-sm hover:border-brand-400 hover:bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900/70 dark:hover:border-brand-500 dark:hover:bg-slate-900'
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileInputChange}
              className="sr-only"
            />

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-transform duration-200 group-hover:scale-105 dark:bg-brand-950/80 dark:text-brand-400">
              <UploadCloud className="h-8 w-8" />
            </div>

            <p className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
              {isDragging ? 'Drop your resume PDF here' : 'Drag & drop your resume PDF'}
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              or{' '}
              <span className="font-semibold text-brand-600 underline decoration-brand-300 underline-offset-2 dark:text-brand-400">
                click to browse files
              </span>
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              PDF only · Maximum 5 MB
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
              No PDF handy?
            </span>
            <button
              type="button"
              onClick={onTrySample}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-700 dark:hover:text-brand-400"
            >
              <Sparkles className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              Try with Sample Resume
            </button>
          </div>
        </div>

        <div className="mt-14 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800/80 dark:bg-slate-900/60">
            <Zap className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Native AI PDF Parsing
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Reads multi-column layouts cleanly with Gemini structured outputs and zero hallucinations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800/80 dark:bg-slate-900/60">
            <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              100% Stateless Privacy
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              No accounts, no databases, and no disk writes. Your PDF stays strictly in memory.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800/80 dark:bg-slate-900/60">
            <Download className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Export Static HTML
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Download a standalone <code className="font-mono">index.html</code> file ready to host anywhere.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
