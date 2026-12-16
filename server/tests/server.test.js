import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';
import { sanitizePortfolioData, parseResumePdf } from '../services/geminiService.js';

const startTestServer = async () => {
  const app = createApp();
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
};

test('GET /api/health returns healthy status', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'myresumefolio-api');
  } finally {
    server.close();
  }
});

test('POST /api/parse-resume rejects missing file', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const form = new FormData();
    const res = await fetch(`${baseUrl}/api/parse-resume`, {
      method: 'POST',
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.code, 'MISSING_FILE');
  } finally {
    server.close();
  }
});

test('POST /api/parse-resume rejects non-PDF MIME types', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const form = new FormData();
    const blob = new Blob(['hello world'], { type: 'text/plain' });
    form.append('resume', blob, 'resume.txt');

    const res = await fetch(`${baseUrl}/api/parse-resume`, {
      method: 'POST',
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.code, 'INVALID_FILE_TYPE');
  } finally {
    server.close();
  }
});

test('POST /api/parse-resume rejects spoofed PDF without %PDF- header', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const form = new FormData();
    const blob = new Blob(['not actually a pdf'], { type: 'application/pdf' });
    form.append('resume', blob, 'fake.pdf');

    const res = await fetch(`${baseUrl}/api/parse-resume`, {
      method: 'POST',
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.code, 'INVALID_PDF_CONTENT');
  } finally {
    server.close();
  }
});

test('POST /api/parse-resume rejects files larger than 5 MB', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const oversize = Buffer.alloc(5 * 1024 * 1024 + 1024, 0x20);
    oversize.write('%PDF-1.4\n', 0, 'ascii');
    const form = new FormData();
    form.append('resume', new Blob([oversize], { type: 'application/pdf' }), 'big.pdf');

    const res = await fetch(`${baseUrl}/api/parse-resume`, {
      method: 'POST',
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 413);
    assert.equal(body.code, 'FILE_TOO_LARGE');
  } finally {
    server.close();
  }
});

test('sanitizePortfolioData strips empty items and preserves grounded data', () => {
  const result = sanitizePortfolioData({
    name: ' Alex Sharma ',
    headline: ' Full Stack Developer ',
    about: 'Builder of web apps.',
    contact: {
      email: ' alex@example.com ',
      phone: '',
      location: null,
      linkedin: 'https://linkedin.com/in/alex',
      github: ' ',
      website: null,
    },
    skills: [
      { category: 'Frontend', items: ['React', ' ', 'Tailwind CSS'] },
      { category: 'EmptyGroup', items: [''] },
    ],
    experience: [],
    projects: [
      {
        title: 'Analytics Dashboard',
        description: 'Real-time metrics tool.',
        techStack: ['React', ''],
        liveUrl: '',
        repoUrl: 'https://github.com/alex/analytics',
      },
    ],
    education: [],
    certifications: [{ title: '', issuer: 'AWS', date: '2024' }],
    achievements: ['Winner', ''],
  });

  assert.equal(result.name, 'Alex Sharma');
  assert.equal(result.contact.phone, null);
  assert.equal(result.contact.github, null);
  assert.equal(result.skills.length, 1);
  assert.deepEqual(result.skills[0].items, ['React', 'Tailwind CSS']);
  assert.equal(result.certifications.length, 0);
  assert.deepEqual(result.achievements, ['Winner']);
});

test('sanitizePortfolioData throws UNREADABLE_RESUME when resume is empty', () => {
  assert.throws(
    () =>
      sanitizePortfolioData({
        name: '',
        headline: '',
        about: '',
        contact: {},
        skills: [],
        experience: [],
        projects: [],
        education: [],
        certifications: [],
        achievements: [],
      }),
    (err) => err.code === 'UNREADABLE_RESUME' && err.statusCode === 422
  );
});

test('parseResumePdf sends inline base64 PDF to Gemini and sanitizes output', async () => {
  let capturedParams = null;
  const mockClient = {
    models: {
      generateContent: async (params) => {
        capturedParams = params;
        return {
          text: JSON.stringify({
            name: 'Priya Nair',
            headline: 'Backend Engineer',
            about: 'Designs resilient distributed APIs.',
            contact: {
              email: 'priya@example.com',
              phone: null,
              location: 'Bengaluru, India',
              linkedin: null,
              github: 'https://github.com/priyanair',
              website: null,
            },
            skills: [{ category: 'Languages', items: ['Go', 'Node.js'] }],
            experience: [],
            projects: [],
            education: [],
            certifications: [],
            achievements: [],
          }),
        };
      },
    },
  };

  const sampleBuffer = Buffer.from('%PDF-1.4\n%sample');
  const parsed = await parseResumePdf(sampleBuffer, { client: mockClient });

  assert.equal(parsed.name, 'Priya Nair');
  assert.equal(capturedParams.contents[0].parts[0].inlineData.mimeType, 'application/pdf');
  assert.equal(
    capturedParams.contents[0].parts[0].inlineData.data,
    sampleBuffer.toString('base64')
  );
  assert.equal(capturedParams.config.responseMimeType, 'application/json');
});

test('parseResumePdf surfaces high-demand 503 errors with clear reason', async () => {
  const mockClient = {
    models: {
      generateContent: async () => {
        const error = new Error(
          'This model is currently experiencing high demand. Spikes in demand are usually temporary.'
        );
        error.status = 503;
        throw error;
      },
    },
  };

  const sampleBuffer = Buffer.from('%PDF-1.4\n%sample');
  await assert.rejects(
    () => parseResumePdf(sampleBuffer, { client: mockClient }),
    (err) =>
      err.code === 'AI_HIGH_DEMAND' &&
      err.statusCode === 503 &&
      err.message.toLowerCase().includes('high demand')
  );
});
