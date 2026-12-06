import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type IconBadgeTone = 'brand' | 'soft' | 'gold' | 'glass';
type IconBadgeSize = 'sm' | 'md' | 'lg';

const TONES: Record<IconBadgeTone, string> = {
  brand: 'bg-brand-900 text-gold-300',
  soft: 'bg-paper text-brand-800 ring-1 ring-inset ring-line',
  gold: 'bg-gold-100 text-gold-700',
  glass: 'bg-white/[0.07] text-gold-300 ring-1 ring-inset ring-white/10',
};

const SIZES: Record<IconBadgeSize, string> = {
  sm: 'size-10 rounded-xl [&_svg]:size-[1.125rem]',
  md: 'size-12 rounded-2xl [&_svg]:size-5',
  lg: 'size-14 rounded-2xl [&_svg]:size-6',
};

interface IconBadgeProps {
  icon: ReactNode;
  tone?: IconBadgeTone;
  size?: IconBadgeSize;
  className?: string;
}

/** Rounded square holding a single icon. */
export function IconBadge({ icon, tone = 'soft', size = 'md', className }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex shrink-0 items-center justify-center [&_svg]:stroke-[1.6]', TONES[tone], SIZES[size], className)}
    >
      {icon}
    </span>
  );
}
