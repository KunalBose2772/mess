import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  /** Marks the field "(optional)" next to the label. */
  optional?: boolean;
  /** Inline validation message shown under the control. */
  error?: string | null;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Label + control wrapper. Give the control inside the `field-control` class. */
export function Field({ label, htmlFor, required = false, optional = false, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', error && '[&_.field-control]:border-red-400', className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-brand-900">
        {label}
        {required && (
          <span aria-hidden="true" className="text-gold-600">
            {' '}
            *
          </span>
        )}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-[0.8125rem] font-medium text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[0.8125rem] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** Two fields side by side from tablet up. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
      {message}
    </div>
  );
}

/** Hidden spam-trap input. Real users never fill it. */
export function Honeypot() {
  return (
    <input
      type="text"
      name="website_spamtrap"
      className="hidden"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}
