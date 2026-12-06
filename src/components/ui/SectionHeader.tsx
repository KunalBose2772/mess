import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Eyebrow } from './Eyebrow';

interface SectionHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left' | 'split';
  /** Heading level for the title. Styling stays identical. */
  as?: 'h2' | 'h3';
  /** Optional element shown at the right of a split header (e.g. a link). */
  action?: ReactNode;
  className?: string;
}

/**
 * Eyebrow + H2 + supporting line.
 * `split` puts the title left and the supporting copy (and action) right on desktop.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as: Tag = 'h2',
  action,
  className,
}: SectionHeaderProps) {
  if (align === 'split') {
    return (
      <div
        data-reveal
        className={cn('mb-8 grid gap-3 lg:mb-10 lg:grid-cols-12 lg:items-end lg:gap-12', className)}
      >
        <div className="lg:col-span-7">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Tag className="text-h2">{title}</Tag>
        </div>
        {(subtitle || action) && (
          <div className="lg:col-span-5 lg:pb-1.5">
            {subtitle && <p className="text-lead text-soft">{subtitle}</p>}
            {action && <div className="mt-3">{action}</div>}
          </div>
        )}
      </div>
    );
  }

  const centered = align === 'center';

  return (
    <div
      data-reveal
      className={cn('mb-8 max-w-3xl lg:mb-10', centered && 'mx-auto text-center', className)}
    >
      {eyebrow && <Eyebrow align={centered ? 'center' : 'left'}>{eyebrow}</Eyebrow>}
      <Tag className="text-h2">{title}</Tag>
      {subtitle && (
        <p className={cn('text-lead text-soft mt-3', centered && 'mx-auto max-w-2xl')}>{subtitle}</p>
      )}
      {action && <div className={cn('mt-5', centered && 'flex justify-center')}>{action}</div>}
    </div>
  );
}
