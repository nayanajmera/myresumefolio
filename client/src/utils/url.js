/**
 * Validates and normalizes external URLs to safe http/https schemes.
 * Returns null if the URL is empty or uses an unsafe protocol (e.g., javascript:).
 */
export const normalizeExternalUrl = (rawUrl) => {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Formats a URL into a concise human-readable label (strips protocol & trailing slash).
 */
export const formatDisplayUrl = (rawUrl) => {
  const safe = normalizeExternalUrl(rawUrl);
  if (!safe) return '';
  return safe.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
};
