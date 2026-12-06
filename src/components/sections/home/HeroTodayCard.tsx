'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WEEKLY_MENU_SCHEDULE } from '@/data/menu';
import { useIstDay } from '@/lib/today';
import { cn } from '@/lib/cn';

/** Glass card in the hero showing what the kitchen is cooking today. */
export function HeroTodayCard({ className }: { className?: string }) {
  const day = useIstDay();
  const today = day === null ? null : WEEKLY_MENU_SCHEDULE.find((d) => d.dayIndex === day);

  const rows = today
    ? [
        { label: 'Breakfast', time: '7:30 – 10 AM', dish: today.breakfast.title },
        { label: 'Lunch', time: '11:30 AM – 3:30 PM', dish: today.lunch.nonVegOption ? `${stripNote(today.lunch.mainSabzi)} · ${shortDish(today.lunch.nonVegOption)}` : stripNote(today.lunch.mainSabzi) },
        { label: 'Dinner', time: '7:30 – 10:30 PM', dish: today.dinner.nonVegOption ? `${stripNote(today.dinner.mainSabzi)} · ${shortDish(today.dinner.nonVegOption)}` : stripNote(today.dinner.mainSabzi) },
      ]
    : null;

  return (
    <div
      className={cn(
        'w-full max-w-sm rounded-[1.75rem] border border-white/15 bg-brand-950/55 p-6 text-ivory shadow-[0_30px_80px_-30px_rgb(0_0_0/0.7)] backdrop-blur-xl',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow !text-gold-300">On the stove today</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-ivory/60">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
          </span>
          {today ? today.dayName : 'Today'}
        </span>
      </div>

      <ul className="mt-5 divide-y divide-white/10">
        {(rows ?? [0, 1, 2].map(() => null)).map((row, i) => (
          <li key={i} className="py-3.5 first:pt-0 last:pb-0">
            {row ? (
              <>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-ivory">{row.label}</span>
                  <span className="text-xs text-ivory/45">{row.time}</span>
                </div>
                <p className="mt-1 font-display text-[1.0625rem] leading-snug text-ivory/85">{row.dish}</p>
              </>
            ) : (
              <div className="space-y-2" aria-hidden="true">
                <div className="h-3.5 w-20 rounded bg-white/10" />
                <div className="h-4 w-48 rounded bg-white/[0.07]" />
              </div>
            )}
          </li>
        ))}
      </ul>

      <Link
        href="/todays-menu"
        className="mt-6 flex items-center justify-between rounded-2xl bg-white/[0.07] px-4 py-3 text-sm font-medium text-ivory transition-colors hover:bg-white/[0.12]"
      >
        See this week&apos;s full menu
        <ArrowUpRight className="size-4 text-gold-300" />
      </Link>
    </div>
  );
}

function stripNote(text: string): string {
  return text.replace(/\s*\((?:R\.D\.S\.B|Pure Veg Specialty|R\.D\.S\.B Special)\)\s*/gi, ' ').trim();
}

function shortDish(text: string): string {
  return text.replace(/\s*\(.*?\)\s*/g, ' ').trim();
}
