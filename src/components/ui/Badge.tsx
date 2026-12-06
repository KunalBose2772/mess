import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'gold' | 'brand' | 'emerald' | 'neutral' | 'outline' | 'outline-gold' | 'dark';

export type BadgeSize = 'xs' | 'sm' | 'md';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  pulse?: boolean;
  className?: string;
}

const VARIANTS: Record<BadgeVariant, string> = {
  gold: 'bg-gold-100 text-gold-700',
  brand: 'bg-brand-100 text-brand-800',
  emerald: 'bg-brand-100 text-brand-800',
  neutral: 'bg-paper text-body',
  outline: 'border border-line bg-white text-ink',
  'outline-gold': 'border border-gold-300 bg-gold-50 text-gold-700',
  dark: 'border border-white/15 bg-white/10 text-ivory backdrop-blur-sm',
};

const SIZES: Record<BadgeSize, string> = {
  xs: 'px-2 py-0.5 text-[0.625rem]',
  sm: 'px-2.5 py-1 text-[0.6875rem]',
  md: 'px-3 py-1.5 text-xs',
};

export function Badge({ children, variant = 'brand', size = 'sm', icon, pulse = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex select-none items-center gap-1.5 rounded-full font-semibold uppercase tracking-[0.12em]',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
    >
      {pulse && (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-current" />
        </span>
      )}
      {icon && <span className="flex shrink-0 items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
