import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'outline'
  | 'outline-light'
  | 'white'
  | 'whatsapp'
  | 'brand'
  | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

const BASE =
  'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none tracking-[-0.005em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 cursor-pointer [&_svg]:shrink-0';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-900 text-ivory hover:bg-brand-800 shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_10px_24px_-12px_rgb(14_42_26/0.6)]',
  brand:
    'bg-brand-900 text-ivory hover:bg-brand-800 shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_10px_24px_-12px_rgb(14_42_26/0.6)]',
  accent:
    'bg-gold-400 text-brand-950 hover:bg-gold-300 shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_12px_28px_-12px_rgb(196_151_58/0.7)]',
  secondary: 'border border-line bg-white text-ink hover:border-brand-900/30 hover:bg-paper',
  white: 'bg-white text-ink hover:bg-ivory shadow-[0_10px_24px_-14px_rgb(14_42_26/0.35)]',
  outline: 'border border-brand-900/25 bg-transparent text-brand-900 hover:border-brand-900 hover:bg-brand-900 hover:text-ivory',
  'outline-light': 'border border-white/25 bg-white/[0.06] text-white backdrop-blur-sm hover:bg-white hover:text-brand-900',
  ghost: 'text-brand-900 hover:bg-brand-900/5',
  whatsapp: 'bg-[#128C4B] text-white hover:bg-[#0F7A40] shadow-[0_12px_28px_-14px_rgb(18_140_75/0.8)]',
};

const SIZES: Record<ButtonSize, string> = {
  xs: 'h-8 px-3.5 text-xs',
  sm: 'h-10 px-4.5 text-sm',
  md: 'h-12 px-6 text-[0.9375rem]',
  lg: 'h-14 px-8 text-base',
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the full width of the parent. */
  block?: boolean;
  className?: string;
}

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  block = false,
  className,
}: StyleProps = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], block && 'w-full', className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, StyleProps {
  children: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, block, className })} {...rest}>
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends StyleProps {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  title?: string;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  className,
  target,
  rel,
  onClick,
  title,
}: ButtonLinkProps) {
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const classes = buttonClasses({ variant, size, block, className });

  if (external) {
    const opensNewTab = href.startsWith('http');
    return (
      <a
        href={href}
        target={target ?? (opensNewTab ? '_blank' : undefined)}
        rel={rel ?? (opensNewTab ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        title={title}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} target={target} rel={rel} onClick={onClick} title={title} className={classes}>
      {children}
    </Link>
  );
}

/** Text link with an animated arrow — the quiet secondary action. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group/arrow inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-heading',
        className
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover/arrow:bg-[length:100%_1px]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex size-7 items-center justify-center rounded-full border border-current/20 transition-transform duration-300 group-hover/arrow:translate-x-1"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
