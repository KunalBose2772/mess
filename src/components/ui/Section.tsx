import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

export type SectionTone = 'white' | 'cream' | 'brand' | 'surface' | 'subtle' | 'dark' | 'paper' | 'ivory';

const TONE_CLASSES: Record<SectionTone, string> = {
  white: 'bg-white',
  surface: 'bg-white',
  ivory: 'bg-ivory',
  cream: 'bg-ivory',
  subtle: 'bg-paper',
  paper: 'bg-paper',
  brand: 'on-dark bg-brand-900',
  dark: 'on-dark bg-brand-950',
};

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Render children without the page-width container (for full-bleed content). */
  bleed?: boolean;
  /** Smaller vertical padding for supporting sections. */
  compact?: boolean;
}

/**
 * Standard page section. Owns the vertical rhythm (120px desktop / 72px mobile)
 * and the background tone so individual sections never set their own padding.
 */
export function Section({
  children,
  tone = 'ivory',
  id,
  className,
  containerClassName,
  bleed = false,
  compact = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(compact ? 'section-y-sm' : 'section-y', 'relative isolate', TONE_CLASSES[tone], className)}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
