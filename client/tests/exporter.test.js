import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeExternalUrl, formatDisplayUrl } from '../src/utils/url.js';
import { generatePortfolioHtml } from '../src/utils/htmlExporter.js';

test('normalizeExternalUrl accepts http/https and rejects unsafe schemes', () => {
  assert.equal(normalizeExternalUrl('github.com/alex'), 'https://github.com/alex');
  assert.equal(normalizeExternalUrl('https://example.com'), 'https://example.com/');
  assert.equal(normalizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(normalizeExternalUrl(''), null);
});

test('formatDisplayUrl strips scheme and www prefix', () => {
  assert.equal(formatDisplayUrl('https://www.github.com/alex/'), 'github.com/alex');
});

test('generatePortfolioHtml escapes HTML and omits missing sections', () => {
  const html = generatePortfolioHtml({
    name: 'Alex <script>alert(1)</script>',
    headline: 'Engineer',
    about: '',
    contact: {
      email: 'alex@example.com',
      phone: null,
      location: null,
      linkedin: null,
      github: null,
      website: null,
    },
    skills: [],
    experience: [],
    projects: [],
    education: [],
    certifications: [],
    achievements: [],
  });

  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!html.includes('id="experience"'));
  assert.ok(!html.includes('id="certifications"'));
  assert.ok(html.includes('id="contact"'));
});
