import { useEffect, useState } from 'react';
import UploadView from './components/UploadView.jsx';
import ProcessingView from './components/ProcessingView.jsx';
import PortfolioView from './components/PortfolioView.jsx';
import FloatingActionBar from './components/FloatingActionBar.jsx';
import { SAMPLE_RESUME_DATA } from './data/sampleResume.js';
import { parseResumeFile } from './utils/api.js';
import { downloadPortfolioHtml } from './utils/htmlExporter.js';

const STAGE = {
  UPLOAD: 'upload',
  PROCESSING: 'processing',
  PORTFOLIO: 'portfolio',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [stage, setStage] = useState(STAGE.UPLOAD);
  const [portfolioData, setPortfolioData] = useState(null);
  const [processingStep, setProcessingStep] = useState(0);
  const [processingFileName, setProcessingFileName] = useState('');
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUploadFile = async (file, validationError) => {
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setProcessingFileName(file.name);
    setProcessingStep(0);
    setStage(STAGE.PROCESSING);

    // Advance step 0 -> 1 shortly after upload starts so the user sees live progression
    const stepTimer = setTimeout(() => setProcessingStep(1), 450);

    try {
      const parsed = await parseResumeFile(file);
      clearTimeout(stepTimer);
      setProcessingStep(2);
      await sleep(350);
      setPortfolioData(parsed);
      setStage(STAGE.PORTFOLIO);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (err) {
      clearTimeout(stepTimer);
      setError(err?.message || 'Unable to process this resume. Please try another PDF.');
      setStage(STAGE.UPLOAD);
    }
  };

  const handleTrySample = async () => {
    setError(null);
    setProcessingFileName('Alex_Sharma_Sample_Resume.pdf');
    setProcessingStep(0);
    setStage(STAGE.PROCESSING);

    await sleep(320);
    setProcessingStep(1);
    await sleep(420);
    setProcessingStep(2);
    await sleep(320);

    setPortfolioData(SAMPLE_RESUME_DATA);
    setStage(STAGE.PORTFOLIO);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReset = () => {
    setPortfolioData(null);
    setError(null);
    setProcessingStep(0);
    setProcessingFileName('');
    setStage(STAGE.UPLOAD);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleDownloadHtml = () => {
    if (!portfolioData) return;
    downloadPortfolioHtml(portfolioData, theme);
  };

  if (stage === STAGE.PROCESSING) {
    return <ProcessingView fileName={processingFileName} activeStep={processingStep} />;
  }

  if (stage === STAGE.PORTFOLIO && portfolioData) {
    return (
      <>
        <PortfolioView portfolio={portfolioData} />
        <FloatingActionBar
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadHtml={handleDownloadHtml}
          onReset={handleReset}
        />
      </>
    );
  }

  return (
    <UploadView
      onUploadFile={handleUploadFile}
      onTrySample={handleTrySample}
      error={error}
      onClearError={() => setError(null)}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  );
}
