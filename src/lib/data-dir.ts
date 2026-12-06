import os from 'node:os';
import path from 'node:path';

/**
 * Folder for the lead database and CSV.
 * - DATA_DIR wins (point it outside the app folder on shared hosting).
 * - On Vercel the app folder is read-only, so fall back to the temp folder.
 *   That storage is temporary: every enquiry is also emailed, so nothing is lost.
 * - Otherwise ./data inside the app.
 */
export function dataDir(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  if (process.env.VERCEL) return path.join(os.tmpdir(), 'studentsmess');
  return path.join(process.cwd(), 'data');
}
