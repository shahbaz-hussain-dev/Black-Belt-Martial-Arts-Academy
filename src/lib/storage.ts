// Phase 1 of the site stores submissions in the browser (demo only).
// Replace this with an API call when the backend exists.

export function appendSubmission(key: string, payload: Record<string, unknown>): boolean {
  try {
    const raw = window.localStorage.getItem(key);
    const submissions = raw ? (JSON.parse(raw) as unknown[]) : [];
    submissions.push({ ...payload, submittedAt: new Date().toISOString() });
    window.localStorage.setItem(key, JSON.stringify(submissions));
    return true;
  } catch {
    // Storage can be unavailable (private mode, blocked site data). The caller shows an error.
    return false;
  }
}
