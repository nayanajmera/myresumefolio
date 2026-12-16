import express from 'express';
import rateLimit from 'express-rate-limit';
import { uploadResume } from '../middleware/upload.js';
import { parseResumePdf } from '../services/geminiService.js';

const router = express.Router();

const parseResumeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      error: 'Too many requests from this IP. Please wait 15 minutes and try again.',
      code: 'RATE_LIMIT_EXCEEDED',
    });
  },
});

router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'myresumefolio-api',
    timestamp: new Date().toISOString(),
  });
});

router.post('/parse-resume', parseResumeLimiter, uploadResume, async (req, res, next) => {
  try {
    const portfolio = await parseResumePdf(req.file.buffer);
    res.status(200).json({
      success: true,
      data: portfolio,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
