'use client';

import { useEffect, useState } from 'react';

/** Day of week (0 = Sunday) in Ranchi, regardless of the visitor's own time zone. */
export function istDayIndex(date = new Date()): number {
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short' }).format(date);
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekday);
}

/**
 * Today's day index, known only after the page has loaded in the browser.
 * Pages are pre-rendered at build time, so the server cannot know "today".
 */
export function useIstDay(): number | null {
  const [day, setDay] = useState<number | null>(null);
  useEffect(() => {
    setDay(istDayIndex());
  }, []);
  return day;
}
