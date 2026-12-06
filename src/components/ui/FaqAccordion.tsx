'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import { FaqItem } from '@/types';

interface FaqAccordionProps {
  items: FaqItem[];
  showIcons?: boolean;
  className?: string;
}

/** Hairline-divided accordion: quiet when closed, one answer open at a time. */
export function FaqAccordion({ items, className }: FaqAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={cn('mx-auto max-w-3xl border-t border-hairline', className)}>
      {items.map((item, idx) => {
        const isOpen = activeIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-button-${idx}`;

        return (
          <div key={item.q} className="border-b border-hairline">
            <h3 className="font-sans tracking-normal">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveIndex(isOpen ? null : idx)}
                className="group flex w-full cursor-pointer items-start gap-4 py-4 text-left sm:gap-6 sm:py-5"
              >
                <span
                  className={cn(
                    'flex-1 font-display text-[1.0625rem] leading-snug transition-colors sm:text-lg',
                    isOpen ? 'text-heading' : 'text-heading/85 group-hover:text-heading'
                  )}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color] duration-300',
                    isOpen ? 'border-brand-900 bg-brand-900 text-ivory' : 'border-hairline text-heading group-hover:border-heading/40'
                  )}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={cn(
                      'absolute h-3 w-px bg-current transition-transform duration-300',
                      isOpen && 'rotate-90 scale-0'
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <div
                  className="rich-text max-w-2xl pb-5 pr-0 text-[0.9375rem] text-copy sm:pr-12"
                  dangerouslySetInnerHTML={{ __html: item.a }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
