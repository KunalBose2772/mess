import { NonVegBadgeIcon } from '@/components/ui/Icons';
import { WEEKLY_MENU_SCHEDULE } from '@/data/menu';
import { MEAL_TIMES } from '@/data/pricing';
import { cn } from '@/lib/cn';
import type { DayMenuSchedule } from '@/types';

type Meal = 'breakfast' | 'lunch' | 'dinner';

/** Drop marketing suffixes like "(Veg Specialty)" so dish names read cleanly. */
export function cleanDish(name: string) {
  return name
    .replace(/\s*\((?!R\.D\.S\.B)[^)]*\)/g, '')
    .replace(/\s+with Gulab Jamun/i, '')
    .trim();
}

function shortSides(text: string) {
  return text.replace(/^\d+\s+/, '');
}

interface Props {
  meals?: Meal[];
  /** Show the non-veg special alongside the veg dish. */
  showNonVeg?: boolean;
  className?: string;
}

const ORDER = [1, 2, 3, 4, 5, 6, 0];
const LABEL: Record<Meal, string> = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };

function Cell({ day, meal, showNonVeg }: { day: DayMenuSchedule; meal: Meal; showNonVeg: boolean }) {
  if (meal === 'breakfast') {
    return (
      <>
        <p className="font-medium leading-snug text-heading">{cleanDish(day.breakfast.title)}</p>
        {day.breakfast.sides && <p className="mt-0.5 text-[0.8125rem] leading-snug text-soft">{day.breakfast.sides}</p>}
      </>
    );
  }
  const m = day[meal];
  return (
    <>
      <p className="font-medium leading-snug text-heading">{cleanDish(m.mainSabzi)}</p>
      <p className="mt-0.5 text-[0.8125rem] leading-snug text-soft">
        {[cleanDish(m.dal), cleanDish(shortSides(m.bread))].join(' · ')}
      </p>
      {showNonVeg && m.nonVegOption && (
        <p className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] font-medium leading-snug text-nonveg">
          <NonVegBadgeIcon size={13} className="mt-0.5 shrink-0" />
          {cleanDish(m.nonVegOption)}
        </p>
      )}
    </>
  );
}

/**
 * The 7-day rotation, rendered from WEEKLY_MENU_SCHEDULE (the rate-card menu).
 * Desktop: table. Mobile: one compact card per day.
 */
export function WeeklyMenuTable({ meals = ['lunch', 'dinner'], showNonVeg = true, className }: Props) {
  return (
    <div className={cn('overflow-hidden rounded-[1.25rem] border border-line bg-white', className)}>
      <table className="block w-full text-left text-[0.9375rem] md:table md:table-fixed">
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-line bg-paper/60">
            <th scope="col" className="w-28 px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Day
            </th>
            {meals.map((m) => (
              <th key={m} scope="col" className="px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                {LABEL[m]} <span className="ml-1 font-normal normal-case tracking-normal text-muted/80">{MEAL_TIMES[m]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-line md:table-row-group">
          {ORDER.map((idx) => {
            const day = WEEKLY_MENU_SCHEDULE.find((d) => d.dayIndex === idx)!;
            const special = !day.isPureVegDay && showNonVeg;
            return (
              <tr key={day.dayId} className="block px-4 py-4 sm:px-5 md:table-row md:p-0">
                <th scope="row" className="block pb-2 align-top font-normal md:table-cell md:px-5 md:py-4">
                  <span className="font-display text-lg text-brand-900">{day.dayName}</span>
                  {special && (
                    <span className="ml-2 inline-flex whitespace-nowrap rounded-full bg-nonveg/10 px-2 py-0.5 text-[0.6875rem] font-semibold text-nonveg md:ml-0 md:mt-1 md:flex md:w-fit">
                      Non-veg
                    </span>
                  )}
                </th>
                {meals.map((m) => (
                  <td key={m} className="block py-1.5 align-top md:table-cell md:px-5 md:py-4">
                    <span className="mb-0.5 block text-xs font-semibold uppercase tracking-[0.12em] text-gold-700 md:hidden">
                      {LABEL[m]}
                    </span>
                    <Cell day={day} meal={m} showNonVeg={showNonVeg} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
