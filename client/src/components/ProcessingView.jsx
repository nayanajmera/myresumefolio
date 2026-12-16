import { CheckCircle2, Loader2, FileText } from 'lucide-react';

const STEPS = [
  {
    title: 'Uploading PDF',
    description: 'Validating document format and sending securely in memory',
  },
  {
    title: 'Extracting & Structuring Profile',
    description: 'Mapping skills, experience, projects, and education without inventing facts',
  },
  {
    title: 'Building Portfolio',
    description: 'Assembling responsive sections and interactive navigation',
  },
];

export default function ProcessingView({ fileName, activeStep = 0 }) {
  const progressPercent = Math.min(100, Math.round(((activeStep + 1) / STEPS.length) * 100));

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 dark:bg-slate-950">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/70 dark:text-brand-400">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Generating Portfolio
            </p>
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {fileName || 'resume.pdf'}
            </p>
          </div>
        </div>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-600 to-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="mt-8 space-y-5">
          {STEPS.map((step, index) => {
            const isComplete = index < activeStep;
            const isCurrent = index === activeStep;

            return (
              <li key={step.title} className="flex items-start gap-3.5">
                <div className="mt-0.5 shrink-0">
                  {isComplete ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 animate-spin text-brand-600 dark:text-brand-400" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-slate-200 dark:border-slate-700" />
                  )}
                </div>

                <div>
                  <p
                    className={`text-sm font-semibold ${
                      isComplete || isCurrent
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p
                    className={`mt-0.5 text-xs leading-relaxed ${
                      isCurrent
                        ? 'text-slate-600 dark:text-slate-300'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
