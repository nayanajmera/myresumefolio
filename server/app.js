import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import resumeRoutes from './routes/resumeRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

/**
 * Builds and configures the stateless Express application.
 */
export const createApp = () => {
  const app = express();

  const rawOrigins = process.env.CLIENT_URL?.trim() || 'http://localhost:5173';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(
    cors({
      origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );
  app.use(express.json());

  app.use('/api', resumeRoutes);

  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      error: 'API route not found.',
      code: 'NOT_FOUND',
    });
  });

  app.use(errorHandler);

  return app;
};
