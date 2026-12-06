import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { IconBadge } from './IconBadge';

type CardTone = 'white' | 'cream' | 'glass';

const CARD_TONES: Record<CardTone, string> = {
  white: 'on-light border border-line bg-white shadow-card',
  cream: 'on-light border border-line bg-paper',
  glass: 'border border-white/10 bg-white/[0.04] backdrop-blur-sm',
};

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  /** Lift on hover — use for cards that are, or contain, a primary link. */
  interactive?: boolean;
  as?: 'div' | 'article' | 'li';
  className?: string;
}

/** Base surface: 24px radius, hairline border, generous padding. */
export function Card({ children, tone = 'white', interactive = false, as: Tag = 'div', className }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-[var(--radius-card)] p-5 sm:p-6',
        CARD_TONES[tone],
        interactive &&
          'cursor-pointer transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lift',
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface FeatureCardProps {
  icon: ReactNode;
  title: ReactNode;
  children: ReactNode;
  tone?: CardTone;
  className?: string;
}

/** Icon + title + body copy. Used for benefits & guarantees. */
export function FeatureCard({ icon, title, children, tone = 'white', className }: FeatureCardProps) {
  const isDark = tone === 'glass';

  return (
    <div
      data-reveal
      className={cn(
        'group rounded-[var(--radius-card)] p-5 sm:p-6 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1',
        CARD_TONES[tone],
        !isDark && 'hover:shadow-lift',
        className
      )}
    >
      <IconBadge icon={icon} tone={isDark ? 'glass' : 'soft'} size="md" />
      <h3 className={cn('text-h4 mt-4', isDark ? 'text-ivory' : 'text-brand-900')}>{title}</h3>
      <p className={cn('mt-2 text-[0.9375rem] leading-relaxed', isDark ? 'text-ivory/65' : 'text-body')}>
        {children}
      </p>
    </div>
  );
}

interface StepCardProps {
  step: string | number;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

export function StepCard({ step, title, children, className }: StepCardProps) {
  return (
    <div data-reveal className={cn('relative border-t border-hairline pt-5', className)}>
      <span className="font-display text-4xl font-light italic leading-none text-gold-500">
        {String(step).padStart(2, '0')}
      </span>
      <h3 className="text-h4 mt-3">{title}</h3>
      <div className="mt-2 text-[0.9375rem] leading-relaxed text-copy">{children}</div>
    </div>
  );
}
