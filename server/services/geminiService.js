import { GoogleGenAI, Type } from '@google/genai';
import { AppError } from '../utils/errors.js';

const DEFAULT_MODEL = 'gemini-3.1-flash-lite';

/**
 * Strict Gemini responseSchema enforcing exact portfolio JSON structure.
 */
export const PORTFOLIO_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: 'Full name of the candidate as written in the resume.',
    },
    headline: {
      type: Type.STRING,
      description:
        'Concise professional title or role headline grounded in the resume (e.g., "Full Stack Developer"). Empty string if none can be inferred.',
    },
    about: {
      type: Type.STRING,
      description:
        'Candidate summary/objective from the resume, or a brief grounded 2-sentence bio synthesized strictly from actual resume facts if no summary is present.',
    },
    contact: {
      type: Type.OBJECT,
      properties: {
        email: { type: Type.STRING, nullable: true },
        phone: { type: Type.STRING, nullable: true },
        location: { type: Type.STRING, nullable: true },
        linkedin: { type: Type.STRING, nullable: true },
        github: { type: Type.STRING, nullable: true },
        website: { type: Type.STRING, nullable: true },
      },
      required: ['email', 'phone', 'location', 'linkedin', 'github', 'website'],
    },
    skills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          items: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['category', 'items'],
      },
    },
    experience: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          role: { type: Type.STRING },
          company: { type: Type.STRING },
          duration: { type: Type.STRING, nullable: true },
          location: { type: Type.STRING, nullable: true },
          highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['role', 'company', 'duration', 'location', 'highlights'],
      },
    },
    projects: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
          liveUrl: { type: Type.STRING, nullable: true },
          repoUrl: { type: Type.STRING, nullable: true },
        },
        required: ['title', 'description', 'techStack', 'liveUrl', 'repoUrl'],
      },
    },
    education: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          degree: { type: Type.STRING },
          institution: { type: Type.STRING },
          duration: { type: Type.STRING, nullable: true },
          score: { type: Type.STRING, nullable: true },
        },
        required: ['degree', 'institution', 'duration', 'score'],
      },
    },
    certifications: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          issuer: { type: Type.STRING, nullable: true },
          date: { type: Type.STRING, nullable: true },
        },
        required: ['title', 'issuer', 'date'],
      },
    },
    achievements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'name',
    'headline',
    'about',
    'contact',
    'skills',
    'experience',
    'projects',
    'education',
    'certifications',
    'achievements',
  ],
};

const EXTRACTION_SYSTEM_INSTRUCTION = `You are a precise resume-to-portfolio structured data extractor.
Extract information strictly from the attached PDF resume document and output valid JSON matching the schema.

Strict grounding rules:
1. NEVER invent, fabricate, extrapolate, or guess facts, dates, metrics, URLs, employers, degrees, skills, or achievements not explicitly present in the PDF.
2. If a section (such as experience, projects, skills, education, certifications, or achievements) is missing from the resume, return an empty array [] for that field.
3. If an optional string field (such as email, phone, location, linkedin, github, website, duration, score, issuer, date, liveUrl, repoUrl) is not explicitly present in the PDF, return null for that field.
4. Preserve full URLs when present; if a bare handle or domain is given (e.g. "github.com/user" or "linkedin.com/in/user"), normalize it to start with "https://". Do not invent URLs.
5. For "about": use the candidate's explicit summary/profile/objective if present (concise, third- or first-person cleaned up without adding new facts). ONLY if no summary/objective exists in the PDF AND the resume contains factual profile data, synthesize a brief, grounded 2-sentence bio strictly from actual facts present in the resume.
6. If the PDF is blank, unreadable, corrupted, or clearly not a resume, return empty strings for name/headline/about and empty arrays for all sections.`;

const cleanString = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim();
};

const cleanNullableString = (value) => {
  const trimmed = cleanString(value);
  return trimmed.length > 0 ? trimmed : null;
};

const cleanStringArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map(cleanString).filter(Boolean);
};

/**
 * Normalizes and strips empty items from parsed Gemini JSON so the frontend
 * never renders blank cards or empty sections.
 */
export const sanitizePortfolioData = (raw) => {
  if (!raw || typeof raw !== 'object') {
    throw new AppError(
      'Unable to extract structured data from this PDF.',
      422,
      'UNPROCESSABLE_RESUME'
    );
  }

  const contactRaw = raw.contact && typeof raw.contact === 'object' ? raw.contact : {};
  const contact = {
    email: cleanNullableString(contactRaw.email),
    phone: cleanNullableString(contactRaw.phone),
    location: cleanNullableString(contactRaw.location),
    linkedin: cleanNullableString(contactRaw.linkedin),
    github: cleanNullableString(contactRaw.github),
    website: cleanNullableString(contactRaw.website),
  };

  const skills = Array.isArray(raw.skills)
    ? raw.skills
        .map((group) => ({
          category: cleanString(group?.category) || 'Skills',
          items: cleanStringArray(group?.items),
        }))
        .filter((group) => group.items.length > 0)
    : [];

  const experience = Array.isArray(raw.experience)
    ? raw.experience
        .map((item) => ({
          role: cleanString(item?.role),
          company: cleanString(item?.company),
          duration: cleanNullableString(item?.duration),
          location: cleanNullableString(item?.location),
          highlights: cleanStringArray(item?.highlights),
        }))
        .filter((item) => item.role || item.company || item.highlights.length > 0)
    : [];

  const projects = Array.isArray(raw.projects)
    ? raw.projects
        .map((proj) => ({
          title: cleanString(proj?.title),
          description: cleanString(proj?.description),
          techStack: cleanStringArray(proj?.techStack),
          liveUrl: cleanNullableString(proj?.liveUrl),
          repoUrl: cleanNullableString(proj?.repoUrl),
        }))
        .filter((proj) => proj.title || proj.description)
    : [];

  const education = Array.isArray(raw.education)
    ? raw.education
        .map((edu) => ({
          degree: cleanString(edu?.degree),
          institution: cleanString(edu?.institution),
          duration: cleanNullableString(edu?.duration),
          score: cleanNullableString(edu?.score),
        }))
        .filter((edu) => edu.degree || edu.institution)
    : [];

  const certifications = Array.isArray(raw.certifications)
    ? raw.certifications
        .map((cert) => ({
          title: cleanString(cert?.title),
          issuer: cleanNullableString(cert?.issuer),
          date: cleanNullableString(cert?.date),
        }))
        .filter((cert) => cert.title)
    : [];

  const achievements = cleanStringArray(raw.achievements);

  const sanitized = {
    name: cleanString(raw.name),
    headline: cleanString(raw.headline),
    about: cleanString(raw.about),
    contact,
    skills,
    experience,
    projects,
    education,
    certifications,
    achievements,
  };

  const hasAnySection =
    sanitized.skills.length > 0 ||
    sanitized.experience.length > 0 ||
    sanitized.projects.length > 0 ||
    sanitized.education.length > 0 ||
    sanitized.certifications.length > 0 ||
    sanitized.achievements.length > 0;

  if (!sanitized.name && !hasAnySection) {
    throw new AppError(
      'No readable resume content was found in this PDF. Please verify the file is a valid, legible resume.',
      422,
      'UNREADABLE_RESUME'
    );
  }

  return sanitized;
};

/**
 * Parses a PDF resume buffer directly with Gemini native PDF understanding and structured outputs.
 */
export const parseResumePdf = async (pdfBuffer, { client } = {}) => {
  if (!Buffer.isBuffer(pdfBuffer) || pdfBuffer.length === 0) {
    throw new AppError('The uploaded PDF file is empty.', 400, 'EMPTY_FILE');
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!client && (!apiKey || apiKey === 'your_gemini_api_key_here')) {
    throw new AppError(
      'Server AI configuration is incomplete: GEMINI_API_KEY is not set.',
      500,
      'AI_CONFIG_MISSING'
    );
  }

  const ai = client || new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            {
              inlineData: {
                data: pdfBuffer.toString('base64'),
                mimeType: 'application/pdf',
              },
            },
            {
              text: 'Extract all resume details into the structured portfolio JSON schema. Follow every grounding rule strictly.',
            },
          ],
        },
      ],
      config: {
        systemInstruction: EXTRACTION_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: PORTFOLIO_RESPONSE_SCHEMA,
        temperature: 0.1,
      },
    });

    const responseText = response?.text;
    if (!responseText) {
      throw new AppError(
        'The AI parser returned an empty response. Please try uploading your PDF again.',
        502,
        'AI_EMPTY_RESPONSE'
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      throw new AppError(
        'The AI parser returned malformed data. Please try again.',
        502,
        'AI_INVALID_JSON'
      );
    }

    return sanitizePortfolioData(parsed);
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }

    const status = err?.status || err?.statusCode;
    const message = err?.message || '';
    const lowerMessage = message.toLowerCase();

    if (
      status === 503 ||
      status === 504 ||
      lowerMessage.includes('high demand') ||
      lowerMessage.includes('overloaded') ||
      lowerMessage.includes('unavailable') ||
      lowerMessage.includes('capacity')
    ) {
      throw new AppError(
        'The Gemini AI model is currently experiencing high demand and is temporarily unavailable. Please try again shortly, or use "Try with Sample Resume" below to preview the portfolio.',
        503,
        'AI_HIGH_DEMAND'
      );
    }

    if (status === 429 || lowerMessage.includes('quota') || lowerMessage.includes('rate')) {
      throw new AppError(
        'AI service rate limit or quota reached. Please wait a moment and try again, or use "Try with Sample Resume" below.',
        429,
        'AI_RATE_LIMITED'
      );
    }

    if (status === 400 || lowerMessage.includes('unable to process input')) {
      throw new AppError(
        'The uploaded PDF could not be read or processed. Please ensure it is not encrypted or corrupted.',
        400,
        'UNREADABLE_PDF'
      );
    }

    if (status === 401 || status === 403 || lowerMessage.includes('api key')) {
      throw new AppError(
        'Gemini API authentication failed. Please check the server GEMINI_API_KEY configuration.',
        502,
        'AI_AUTH_FAILED'
      );
    }

    console.error('[Gemini Service Error]', err);
    throw new AppError(
      'Failed to parse resume with the AI service (the model may be experiencing temporary high demand or an upstream error). Please try again shortly.',
      502,
      'AI_SERVICE_ERROR'
    );
  }
};
