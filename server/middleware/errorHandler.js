import multer from 'multer';
import { AppError } from '../utils/errors.js';

/**
 * Centralized Express error-handling middleware returning consistent JSON errors.
 */
export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        error: 'File size exceeds the 5 MB limit. Please upload a smaller PDF.',
        code: 'FILE_TOO_LARGE',
      });
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        error: 'Unexpected file field. Please upload a single PDF using the "resume" field.',
        code: 'UNEXPECTED_FILE_FIELD',
      });
    }

    return res.status(400).json({
      success: false,
      error: err.message || 'File upload failed.',
      code: err.code || 'UPLOAD_ERROR',
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
      code: err.code,
    });
  }

  console.error('[Unhandled Server Error]', err);

  return res.status(500).json({
    success: false,
    error: 'An unexpected error occurred while processing your request. Please try again.',
    code: 'INTERNAL_SERVER_ERROR',
  });
};
