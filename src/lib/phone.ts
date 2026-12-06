/**
 * Indian mobile number helpers, shared by forms (client) and API routes (server).
 * Accepts "98765 43210", "+91 98765-43210", "09876543210" and similar.
 */
export function normalizeIndianMobile(input: string): string | null {
  let digits = String(input ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export const PHONE_ERROR = 'Enter a 10-digit mobile number, e.g. 98765 43210.';
