// Appends one submission row to the Google Sheet via the Apps Script web app in sheets/Code.gs.
// Skipped when SHEET_WEBHOOK_URL is unset, so the service still works before the Sheet exists.
export async function appendToSheet(row) {
  const url = process.env.SHEET_WEBHOOK_URL?.trim();
  if (!url) return;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: process.env.SHEET_WEBHOOK_TOKEN, row }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(`Sheet append failed: ${res.status} ${data.error || ''}`.trim());
}
