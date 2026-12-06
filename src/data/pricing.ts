/**
 * Single source of truth for prices, meal times and policies.
 * Mirrors the official rate card: weekly-menu-and-pricing.pdf (project root).
 * Every page, FAQ answer and JSON-LD block should read from here, never hard-code a price.
 */
import menuJson from './menu.json';

export type Diet = 'veg' | 'nonveg';
export type MealsPerDay = 1 | 2 | 3;

export const MONTHLY_PRICES: Record<Diet, Record<MealsPerDay, number>> = {
  veg: { 1: 2200, 2: 4200, 3: 6000 },
  nonveg: { 1: 2500, 2: 4500, 3: 6300 },
};

/** Meals a month for a given plan (30-day month). */
export const mealsPerMonth = (meals: MealsPerDay) => meals * 30;

/** Per-meal price, rounded to the rupee as on the rate card (₹67, ₹70, ₹73, ₹75, ₹83). */
export const perMealPrice = (diet: Diet, meals: MealsPerDay) =>
  Math.round(MONTHLY_PRICES[diet][meals] / mealsPerMonth(meals));

/** Lowest per-meal price across all monthly plans (₹67, Full Board Veg). */
export const LOWEST_PER_MEAL = Math.min(
  ...(['veg', 'nonveg'] as Diet[]).flatMap((d) => ([1, 2, 3] as MealsPerDay[]).map((m) => perMealPrice(d, m)))
);

export const formatInr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const MEAL_LABEL: Record<MealsPerDay, string> = {
  1: 'Lunch or dinner',
  2: 'Lunch + dinner',
  3: 'Breakfast, lunch + dinner',
};

export const MEAL_TIMES = {
  breakfast: '7:30 – 10:00 AM',
  lunch: '11:30 AM – 3:30 PM',
  dinner: '7:30 – 10:30 PM',
} as const;

export const KITCHEN_HOURS = '7:30 AM – 10:30 PM';

export const POLICY = {
  payment: '100% advance, monthly',
  pauseNoticeHours: 12,
  /** "Before 8 PM for next day's lunch, before 8 AM for dinner" */
  pauseCutoff: 'before 8 PM for the next day’s lunch, or before 8 AM for that day’s dinner',
  maxPauseDaysPerMonth: 5,
  deliveryMinGroup: 5,
  pickup: 'Self-pickup from our kitchen in Nizam Nagar, Hindpiri',
} as const;

export interface Plate {
  name: string;
  price: number;
  diet: Diet;
  description: string;
  items: string[];
  badge?: string;
}

type RawPlate = { name: string; price: string; description: string; items: string[]; badge?: string };
const raw = menuJson as { veg: RawPlate[]; non_veg: RawPlate[] };

/** Per-plate (takeaway / walk-in) menu, cheapest first within each diet. */
export const PLATES: Plate[] = [
  ...raw.veg.map((p) => ({ ...p, price: Number(p.price), diet: 'veg' as const })),
  ...raw.non_veg.map((p) => ({ ...p, price: Number(p.price), diet: 'nonveg' as const })),
].sort((a, b) => (a.diet === b.diet ? a.price - b.price : a.diet === 'veg' ? -1 : 1));

export const LOWEST_PLATE = Math.min(...PLATES.map((p) => p.price));
export const LOWEST_THALI = Math.min(...PLATES.filter((p) => /thali/i.test(p.name)).map((p) => p.price));
