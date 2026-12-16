import multer from 'multer';
import { AppError } from '../utils/errors.js';

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const PDF_MAGIC_HEADER = Buffer.from('%PDF-');

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  const isPdfMime = file.mimetype === 'application/pdf';
  const hasPdfExt = file.originalname?.toLowerCase().endsWith('.pdf');

  if (!isPdfMime || !hasPdfExt) {
    return cb(
      new AppError(
        'Invalid file type. Only PDF (.pdf) resume files are accepted.',
        400,
        'INVALID_FILE_TYPE'
      )
    );
  }

  return cb(null, true);
};

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
  fileFilter,
});

/**
 * Multer middleware accepting a single PDF resume under the "resume" field.
 * Validates MIME type, extension, non-empty buffer, and PDF magic header.
 */
export const uploadResume = (req, res, next) => {
  const singleUpload = upload.single('resume');

  singleUpload(req, res, (err) => {
    if (err) {
      return next(err);
    }

    if (!req.file) {
      return next(
        new AppError(
          'No resume file provided. Please upload a PDF file under the "resume" field.',
          400,
          'MISSING_FILE'
        )
      );
    }

    if (!req.file.buffer || req.file.buffer.length === 0) {
      return next(
        new AppError(
          'The uploaded PDF file is empty. Please upload a valid resume.',
          400,
          'EMPTY_FILE'
        )
      );
    }

    // Guard against spoofed MIME types by checking for the PDF magic bytes near the start of the file.
    const headerSlice = req.file.buffer.subarray(0, 1024);
    if (!headerSlice.includes(PDF_MAGIC_HEADER)) {
      return next(
        new AppError(
          'The uploaded file does not appear to be a valid PDF document.',
          400,
          'INVALID_PDF_CONTENT'
        )
      );
    }

    return next();
  });
};
