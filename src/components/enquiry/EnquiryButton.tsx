'use client';

import type { ReactNode } from 'react';
import { buttonClasses, type ButtonSize, type ButtonVariant } from '@/components/ui/Button';
import { openEnquiry, type EnquiryDetail } from './enquiry-events';

interface EnquiryButtonProps extends EnquiryDetail {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  className?: string;
}

/** A button that opens the enquiry dialog. Usable from server components. */
export function EnquiryButton({ children, variant, size, block, className, ...detail }: EnquiryButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openEnquiry(detail)}
      className={buttonClasses({ variant, size, block, className })}
    >
      {children}
    </button>
  );
}
