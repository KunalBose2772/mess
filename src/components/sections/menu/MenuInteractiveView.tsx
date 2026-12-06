'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Printer } from 'lucide-react';
import { WeeklyMenuTable, cleanDish } from '@/components/menu/WeeklyMenuTable';
import { Container } from '@/components/ui/Container';
import { NonVegBadgeIcon, VegBadgeIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { formatDayMenuShareText, formatWeeklyMenuShareText, WEEKLY_MENU_SCHEDULE } from '@/data/menu';
import {
  MEAL_LABEL,
  MEAL_TIMES,
  MONTHLY_PRICES,
  PLATES,
  formatInr,
  perMealPrice,
  type MealsPerDay,
} from '@/data/pricing';
import { cn } from '@/lib/cn';
import { istDayIndex } from '@/lib/today';
import type { DayMenuSchedule } from '@/types';

type View = 'day' | 'week';
const ORDER = [1, 2, 3, 4, 5, 6, 0];
const NONVEG_WORDS = /non-veg|chicken|fish|egg/i;

function stripNonVeg(text: string) {
  return text
    .split('\n')
    .filter((l) => !NONVEG_WORDS.test(l))
    .join('\n');
}

function MealCard({
  label,
  time,
  title,
  description,
  rows,
  nonVeg,
}: {
  label: string;
  time: string;
  title: string;
  description?: string;
  rows: Array<[string, string | undefined]>;
  nonVeg?: string;
}) {
  return (
    <article className="flex flex-col rounded-[1.25rem] border border-line bg-white p-5 sm:p-6">
      <header className="flex items-baseline justify-between gap-3">
        <span className="eyebrow">{label}</span>
        <span className="text-xs text-muted">{time}</span>
      </header>
      <h3 className="mt-3 font-display text-xl leading-snug text-brand-900">{title}</h3>
      {description && <p className="mt-1.5 text-sm leading-relaxed text-soft">{description}</p>}
      {nonVeg && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-nonveg/[0.07] px-3 py-2.5 text-sm font-medium leading-snug text-nonveg">
          <NonVegBadgeIcon size={14} className="mt-0.5 shrink-0" />
          <span>
            <span className="font-semibold">Non-veg plan:</span> {nonVeg}
          </span>
        </p>
      )}
      <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="grid grid-cols-[3.75rem_1fr] gap-2">
              <dt className="text-muted">{k}</dt>
              <dd className="text-copy">{v}</dd>
            </div>
          ))}
      </dl>
    </article>
  );
}

function DayMeals({ day, vegOnly }: { day: DayMenuSchedule; vegOnly: boolean }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <MealCard
        label="Breakfast"
        time={MEAL_TIMES.breakfast}
        title={cleanDish(day.breakfast.title)}
        description={day.breakfast.description}
        rows={[['With', day.breakfast.sides]]}
      />
      {(['lunch', 'dinner'] as const).map((m) => {
        const meal = day[m];
        return (
          <MealCard
            key={m}
            label={m === 'lunch' ? 'Lunch' : 'Dinner'}
            time={MEAL_TIMES[m]}
            title={cleanDish(meal.mainSabzi)}
            nonVeg={!vegOnly && meal.nonVegOption ? cleanDish(meal.nonVegOption) : undefined}
            rows={[
              ['Dal', cleanDish(meal.dal)],
              ['Bread', meal.bread],
              ['Rice', cleanDish(meal.rice)],
              ['Sides', meal.saladAndSides],
            ]}
          />
        );
      })}
    </div>
  );
}

function Prices({ vegOnly }: { vegOnly: boolean }) {
  const plates = PLATES.filter((p) => !vegOnly || p.diet === 'veg');
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8 [&>*]:min-w-0">
      <div className="lg:col-span-7">
        <h2 className="text-h3">Single plates</h2>
        <p className="mt-1 text-sm text-soft">Takeaway or eat-in, no subscription needed.</p>
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-white">
          {plates.map((p) => (
            <li key={p.name} className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
              <span className="flex min-w-0 items-center gap-2.5">
                {p.diet === 'veg' ? <VegBadgeIcon size={14} /> : <NonVegBadgeIcon size={14} />}
                <span className="truncate text-[0.9375rem] text-heading">{p.name}</span>
              </span>
              <span className="shrink-0 font-display text-lg text-brand-900">{formatInr(p.price)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-5">
        <h2 className="text-h3">Monthly plans</h2>
        <p className="mt-1 text-sm text-soft">Same menu, every day, at a lower price per meal.</p>
        <div className="mt-4 overflow-hidden rounded-[1.25rem] bg-brand-900 text-ivory">
          <table className="w-full text-left text-[0.9375rem]">
            <thead>
              <tr className="border-b border-white/10 text-[0.6875rem] uppercase tracking-[0.12em] text-ivory/55">
                <th className="py-3 pl-4 pr-2 sm:px-5 font-semibold">Meals a day</th>
                <th className="px-2 py-3 sm:px-3 text-right font-semibold">Veg</th>
                {!vegOnly && <th className="py-3 pl-2 pr-4 sm:px-5 text-right font-semibold">Non-veg</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {([1, 2, 3] as MealsPerDay[]).map((m) => (
                <tr key={m}>
                  <th scope="row" className="py-3 pl-4 pr-2 sm:px-5 font-normal">
                    <span className="block text-ivory">{m === 1 ? 'One' : m === 2 ? 'Two' : 'Three'}</span>
                    <span className="text-xs text-ivory/55">{MEAL_LABEL[m]}</span>
                  </th>
                  <td className="px-2 py-3 sm:px-3 text-right">
                    <span className="block font-display text-lg">{formatInr(MONTHLY_PRICES.veg[m])}</span>
                    <span className="text-xs text-ivory/55">{formatInr(perMealPrice('veg', m))}/meal</span>
                  </td>
                  {!vegOnly && (
                    <td className="py-3 pl-2 pr-4 sm:px-5 text-right">
                      <span className="block font-display text-lg">{formatInr(MONTHLY_PRICES.nonveg[m])}</span>
                      <span className="text-xs text-ivory/55">{formatInr(perMealPrice('nonveg', m))}/meal</span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <Link
            href="/monthly-meal-plans"
            className="flex min-h-12 items-center justify-between border-t border-white/10 px-5 text-sm font-semibold text-gold-300 transition-colors hover:bg-white/[0.05]"
          >
            Compare monthly plans <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/** One-page A4 menu, shown only when printing. */
function PrintSheet({ vegOnly }: { vegOnly: boolean }) {
  const plates = PLATES.filter((p) => !vegOnly || p.diet === 'veg');
  return (
    <div className="print-only">
      <div style={{ textAlign: 'center', borderBottom: '2px solid #0e2a1a', paddingBottom: 6, marginBottom: 8 }}>
        <p style={{ fontSize: '15pt', fontWeight: 'bold', margin: 0, color: '#0e2a1a' }}>STUDENT&apos;S MESS · RANCHI</p>
        <p style={{ fontSize: '8.5pt', margin: '2px 0 0', color: '#82611a', fontWeight: 600 }}>
          {vegOnly ? 'Weekly vegetarian menu' : 'Weekly menu'} · Breakfast {MEAL_TIMES.breakfast} · Lunch {MEAL_TIMES.lunch} ·
          Dinner {MEAL_TIMES.dinner}
        </p>
        <p style={{ fontSize: '7.5pt', margin: '2px 0 0', color: '#526055' }}>
          Nizam Nagar, Hindpiri, Ranchi · +91 88934 89649 · studentsmessranchi.in
        </p>
      </div>
      <table className="print-table">
        <thead>
          <tr>
            <th style={{ width: '11%' }}>Day</th>
            <th style={{ width: '23%' }}>Breakfast</th>
            <th style={{ width: '33%' }}>Lunch</th>
            <th style={{ width: '33%' }}>Dinner</th>
          </tr>
        </thead>
        <tbody>
          {ORDER.map((idx) => {
            const day = WEEKLY_MENU_SCHEDULE.find((d) => d.dayIndex === idx)!;
            return (
              <tr key={day.dayId}>
                <td style={{ fontWeight: 'bold' }}>{day.dayName}</td>
                <td>
                  <strong>{cleanDish(day.breakfast.title)}</strong>
                  <div style={{ fontSize: '6.5pt', color: '#526055' }}>{day.breakfast.sides}</div>
                </td>
                {(['lunch', 'dinner'] as const).map((m) => (
                  <td key={m}>
                    <strong>{cleanDish(day[m].mainSabzi)}</strong>
                    {!vegOnly && day[m].nonVegOption && (
                      <div style={{ fontSize: '7pt', fontWeight: 'bold', color: '#8a1c14' }}>
                        Non-veg: {cleanDish(day[m].nonVegOption!)}
                      </div>
                    )}
                    <div style={{ fontSize: '6.5pt', color: '#334139' }}>
                      {cleanDish(day[m].dal)} · {day[m].bread} · {cleanDish(day[m].rice)} · {day[m].saladAndSides}
                    </div>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ marginTop: 8, borderTop: '1px solid #c4973a', paddingTop: 5, fontSize: '7pt', color: '#0e2a1a' }}>
        <p style={{ margin: 0 }}>
          <strong>Plates:</strong> {plates.map((p) => `${p.name} ${formatInr(p.price)}`).join(' · ')}
        </p>
        <p style={{ margin: '3px 0 0' }}>
          <strong>Monthly:</strong>{' '}
          {([1, 2, 3] as MealsPerDay[])
            .map(
              (m) =>
                `${MEAL_LABEL[m]} ${formatInr(MONTHLY_PRICES.veg[m])}${vegOnly ? '' : ` / ${formatInr(MONTHLY_PRICES.nonveg[m])} non-veg`}`
            )
            .join(' · ')}
        </p>
      </div>
    </div>
  );
}

export function MenuInteractiveView() {
  const [today, setToday] = useState<number | null>(null);
  const [selected, setSelected] = useState<number>(1);
  const [view, setView] = useState<View>('day');
  const [vegOnly, setVegOnly] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = istDayIndex();
    setToday(d);
    setSelected(d);
  }, []);

  const day = WEEKLY_MENU_SCHEDULE.find((d) => d.dayIndex === selected) ?? WEEKLY_MENU_SCHEDULE[0];

  const shareText = () => {
    const t = view === 'week' ? formatWeeklyMenuShareText() : formatDayMenuShareText(day);
    return vegOnly ? stripNonVeg(t) : t;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText());
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const toolBtn =
    'inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium text-brand-900 transition-colors hover:border-brand-900/30 hover:bg-paper';

  return (
    <>
      <PrintSheet vegOnly={vegOnly} />

      <section className="screen-only section-y bg-ivory">
        <Container>
          {/* Controls */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div role="tablist" aria-label="Menu view" className="inline-flex rounded-full bg-white p-1 ring-1 ring-line">
                {(['day', 'week'] as View[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="tab"
                    aria-selected={view === v}
                    onClick={() => setView(v)}
                    className={cn(
                      'h-10 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors',
                      view === v ? 'bg-brand-900 text-ivory' : 'text-body hover:text-brand-900'
                    )}
                  >
                    {v === 'day' ? 'By day' : 'Whole week'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={vegOnly}
                onClick={() => setVegOnly((x) => !x)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium text-body"
              >
                <span className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', vegOnly ? 'bg-veg' : 'bg-sand')}>
                  <span
                    className={cn(
                      'absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform',
                      vegOnly ? 'translate-x-5' : 'translate-x-0'
                    )}
                  />
                </span>
                Veg only
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText())}`}
                target="_blank"
                rel="noopener noreferrer"
                className={toolBtn}
              >
                <WhatsAppIcon className="size-4 text-[#128C4B]" /> Share
              </a>
              <button type="button" onClick={copy} className={toolBtn}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? 'Copied' : 'Copy'}
              </button>
              <button type="button" onClick={() => window.print()} className={cn(toolBtn, 'max-sm:hidden')}>
                <Printer className="size-4" /> Print
              </button>
            </div>
          </div>

          {view === 'day' ? (
            <>
              <div
                role="tablist"
                aria-label="Day of the week"
                className="no-scrollbar -mx-[var(--gutter)] mt-6 flex gap-1.5 overflow-x-auto border-b border-line px-[var(--gutter)] pb-4 md:mx-0 md:px-0"
              >
                {ORDER.map((idx) => {
                  const d = WEEKLY_MENU_SCHEDULE.find((x) => x.dayIndex === idx)!;
                  const active = idx === selected;
                  return (
                    <button
                      key={d.dayId}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelected(idx)}
                      className={cn(
                        'flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[0.9375rem] font-medium transition-colors sm:px-5',
                        active ? 'bg-brand-900 text-ivory' : 'text-body hover:bg-paper hover:text-brand-900'
                      )}
                    >
                      {d.shortName}
                      {idx === today && (
                        <span className="rounded-full bg-gold-400 px-2 py-px text-[0.6875rem] font-bold uppercase tracking-wide text-brand-950">
                          Today
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mb-5 mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="text-h2">
                  {day.dayName}
                  {selected === today && <em> today</em>}
                </h2>
                {!day.isPureVegDay && !vegOnly ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-nonveg">
                    <NonVegBadgeIcon size={13} /> Non-veg special day
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-veg">
                    <VegBadgeIcon size={13} /> Pure veg day
                  </span>
                )}
              </div>
              <DayMeals day={day} vegOnly={vegOnly} />
            </>
          ) : (
            <div className="mt-6">
              <WeeklyMenuTable meals={['breakfast', 'lunch', 'dinner']} showNonVeg={!vegOnly} />
            </div>
          )}

          <Prices vegOnly={vegOnly} />
        </Container>
      </section>
    </>
  );
}
