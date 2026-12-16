const configuredBackendUrl = (
  import.meta.env.BACKEND_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  import.meta.env.VITE_API_URL ||
  ''
)
  .trim()
  .replace(/\/$/, '');

const API_BASE_URL =
  configuredBackendUrl || (import.meta.env.DEV ? '' : 'http://localhost:5000');

/**
 * Uploads a PDF File object to POST /api/parse-resume and returns the structured portfolio data.
 */
export const parseResumeFile = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/parse-resume`, {
      method: 'POST',
      body: formData,
    });
  } catch {
    throw new Error(
      'Unable to reach the backend server. Please verify the API server is running and try again.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Server returned an unexpected response (HTTP ${response.status}).`);
  }

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.error || `Failed to parse resume (HTTP ${response.status}).`);
  }

  return payload.data;
};
