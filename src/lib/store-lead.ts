import type { LeadRecord } from '@/lib/db';

/**
 * Saves a lead to the CRM database if it is available. The database is loaded
 * lazily so that a host without it (or without a writable disk) can still
 * deliver enquiries by email.
 */
export async function storeLead(
  lead: Omit<LeadRecord, 'id' | 'created_at' | 'updated_at'>
): Promise<boolean> {
  try {
    const { dbService } = await import('@/lib/db');
    dbService.createLead(lead);
    return true;
  } catch (err) {
    console.warn('Lead not saved to database:', err instanceof Error ? err.message : err);
    return false;
  }
}
