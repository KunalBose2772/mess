import servicesJson from './services.json';
import { ServiceItem } from '@/types';

export const SERVICES_MAP = servicesJson as Record<string, ServiceItem>;
export const SERVICES_LIST: ServiceItem[] = Object.values(SERVICES_MAP);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_MAP[slug];
}


/** Services for one person (monthly plan / takeaway) vs. groups (quoted). */
const PERSONAL = new Set([
  'student-tiffin-ranchi',
  'veg-meals-ranchi',
  'non-veg-meals-ranchi',
  'daily-lunch-ranchi',
  'daily-dinner-ranchi',
]);

export function isPersonalService(slug: string) {
  return PERSONAL.has(slug);
}

export const PERSONAL_SERVICES = SERVICES_LIST.filter((s) => PERSONAL.has(s.slug));
export const GROUP_SERVICES = SERVICES_LIST.filter((s) => !PERSONAL.has(s.slug));
