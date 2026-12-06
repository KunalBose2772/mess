import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface CheckListItem {
  content: ReactNode;
  icon?: ReactNode;
  /** Tailwind colour class for the icon. */
  iconClassName?: string;
}

interface CheckListProps {
  items: Array<CheckListItem | string>;
  className?: string;
  size?: 'sm' | 'md';
}

function Tick({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'mt-[0.3em] inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700',
        className
      )}
    >
      <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m2.5 6.2 2.3 2.3 4.7-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Vertical list with a leading tick (or custom icon) per row. */
export function CheckList({ items, className, size = 'md' }: CheckListProps) {
  return (
    <ul className={cn('space-y-3', size === 'sm' ? 'text-sm' : 'text-[0.9375rem] sm:text-base', className)}>
      {items.map((raw, i) => {
        const item: CheckListItem = typeof raw === 'string' ? { content: raw } : raw;

        return (
          <li key={i} className="flex items-start gap-3 text-copy">
            {item.icon ? (
              <span className={cn('mt-[0.2em] shrink-0 text-brand-700 [&_svg]:size-4', item.iconClassName)}>
                {item.icon}
              </span>
            ) : (
              <Tick className={item.iconClassName} />
            )}
            <span className="leading-relaxed">{item.content}</span>
          </li>
        );
      })}
    </ul>
  );
}
