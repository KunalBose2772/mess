import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface EyebrowProps {
  children: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

/** Small uppercase label above a heading, led by a gold dot. */
export function Eyebrow({ children, align = 'left', className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'eyebrow mb-3 flex items-center gap-2.5',
        align === 'center' && 'justify-center',
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold-500" />
      {children}
    </span>
  );
}
