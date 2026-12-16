import { useState } from 'react';
import { Sun, Moon, Download, Check, Upload } from 'lucide-react';

export default function FloatingActionBar({ theme, onToggleTheme, onDownloadHtml, onReset }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    onDownloadHtml();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5">
      <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-md dark:border-slate-700/90 dark:bg-slate-900/90 dark:shadow-black/40 sm:flex-nowrap sm:gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-3"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-600" />
          )}
          <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        <div className="h-5 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 sm:px-3.5"
        >
          {downloaded ? <Check className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
          <span className="whitespace-nowrap">{downloaded ? 'Downloaded!' : 'Download HTML'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:px-3.5"
        >
          <Upload className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap sm:hidden">New Resume</span>
          <span className="hidden whitespace-nowrap sm:inline">Upload Another Resume</span>
        </button>
      </div>
    </div>
  );
}
