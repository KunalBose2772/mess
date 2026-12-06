'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Field, FieldRow, FormError, Honeypot } from '@/components/ui/Field';
import { SITE_CONFIG } from '@/data/site';
import { normalizeIndianMobile, PHONE_ERROR } from '@/lib/phone';
import { trackEvent } from '@/lib/tracking';

interface ContactFormProps {
  variant?: 'contact' | 'callback';
}

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'message', string>>;

export function ContactForm({ variant = 'contact' }: ContactFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  const isCallback = variant === 'callback';
  const p = isCallback ? 'home_lead_' : 'contact_';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const data = new FormData(e.currentTarget);
    if (String(data.get('website_spamtrap') ?? '').trim() !== '') {
      router.push('/thank-you');
      return;
    }

    const name = String(data.get('name') ?? '').trim();
    const phone = normalizeIndianMobile(String(data.get('phone') ?? ''));
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const next: Errors = {};
    if (!name) next.name = 'Please enter your name.';
    if (!phone) next.phone = PHONE_ERROR;
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = 'This email address doesn’t look right.';
    if (!isCallback && !message) next.message = 'Please write a short message.';
    setErrors(next);

    const firstBad = (['name', 'phone', 'email', 'message'] as const).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`${p}${firstBad}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          subject: String(data.get('subject') ?? ''),
          message,
          source: isCallback ? 'Homepage call-back form' : 'Contact page form',
          website_spamtrap: String(data.get('website_spamtrap') ?? ''),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setError(json.error ?? `Something went wrong. Please call ${SITE_CONFIG.phoneDisplay}.`);
        setSubmitting(false);
        return;
      }
      trackEvent({ eventType: 'form_submission', buttonLocation: isCallback ? 'home_callback_form' : 'contact_form' });
      router.push(json.redirectTo ?? '/thank-you');
    } catch {
      setError(`Network error. Please call or WhatsApp ${SITE_CONFIG.phoneDisplay}.`);
      setSubmitting(false);
    }
  };

  const describedBy = (k: keyof Errors) => (errors[k] ? `${p}${k}-error` : undefined);

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-3.5">
      <FormError message={error} />
      <Honeypot />

      <FieldRow>
        <Field label="Your name" htmlFor={`${p}name`} required error={errors.name}>
          <input
            type="text"
            id={`${p}name`}
            name="name"
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className="field-control"
          />
        </Field>
        <Field label="Mobile number" htmlFor={`${p}phone`} required error={errors.phone}>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[0.9375rem] text-muted">
              +91
            </span>
            <input
              type="tel"
              id={`${p}phone`}
              name="phone"
              autoComplete="tel-national"
              inputMode="numeric"
              enterKeyHint="next"
              maxLength={18}
              placeholder="98765 43210"
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy('phone')}
              className="field-control !pl-12"
            />
          </div>
        </Field>
      </FieldRow>

      {!isCallback && (
        <Field label="Email" htmlFor={`${p}email`} optional error={errors.email}>
          <input
            type="email"
            id={`${p}email`}
            name="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            className="field-control"
          />
        </Field>
      )}

      <Field label={isCallback ? 'Interested in' : 'Subject'} htmlFor={`${p}subject`}>
        <select id={`${p}subject`} name="subject" className="field-control">
          {isCallback ? (
            <>
              <option value="Monthly Plan Subscription">Monthly meal plan</option>
              <option value="Bulk Order Query">Bulk or office meals</option>
              <option value="Takeaway Order">Takeaway order</option>
              <option value="General Query">Something else</option>
            </>
          ) : (
            <>
              <option value="General Query">General question</option>
              <option value="Monthly Plan Subscription">Monthly meal plan</option>
              <option value="Bulk Order Query">Bulk or office meals</option>
              <option value="Takeaway Order">Takeaway order</option>
              <option value="Feedback/Complaint">Feedback</option>
            </>
          )}
        </select>
      </Field>

      <Field
        label={isCallback ? 'Your area or a note' : 'Message'}
        htmlFor={`${p}message`}
        required={!isCallback}
        optional={isCallback}
        error={errors.message}
      >
        <textarea
          id={`${p}message`}
          name="message"
          rows={isCallback ? 2 : 4}
          placeholder={isCallback ? 'E.g. Lalpur, veg plan from Monday' : 'How can we help?'}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message')}
          className="field-control"
        />
      </Field>

      <Button type="submit" disabled={submitting} size="md" block className="!mt-5">
        {submitting ? 'Sending…' : isCallback ? 'Request a call back' : 'Send message'}
      </Button>
    </form>
  );
}
