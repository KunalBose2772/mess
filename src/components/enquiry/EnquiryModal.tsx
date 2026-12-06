'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Phone, X } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Field, FormError, Honeypot } from '@/components/ui/Field';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { AREAS_LIST } from '@/data/areas';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { cn } from '@/lib/cn';
import { normalizeIndianMobile, PHONE_ERROR } from '@/lib/phone';
import { trackEvent } from '@/lib/tracking';
import { ENQUIRY_EVENT, type EnquiryDetail } from './enquiry-events';

const HEADINGS: Record<EnquiryDetail['intent'], { eyebrow: string; title: string; sub: string }> = {
  subscribe: {
    eyebrow: 'Subscribe',
    title: 'Start your monthly plan',
    sub: 'We’ll call to confirm timings. No payment now.',
  },
  callback: {
    eyebrow: 'Call back',
    title: 'We’ll call you back',
    sub: 'Usually within 15 minutes during kitchen hours, 7:30 AM to 10:30 PM.',
  },
  bulk: {
    eyebrow: 'Bulk & corporate',
    title: 'Get a bulk quote',
    sub: 'Tell us roughly how many people and where. We’ll call with a menu and price.',
  },
};

type Mode = 'pickup' | 'delivery';

export function EnquiryModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<EnquiryDetail | null>(null);
  const [mode, setMode] = useState<Mode>('pickup');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ phone: string } | null>(null);
  const [draft, setDraft] = useState({ name: '', area: '' });

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<EnquiryDetail>).detail;
      setDetail(d);
      setErrors({});
      setFormError(null);
      setDone(null);
      setSubmitting(false);
      setMode('pickup');
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
        document.documentElement.style.overflow = 'hidden';
      }
    };
    window.addEventListener(ENQUIRY_EVENT, onOpen);
    return () => window.removeEventListener(ENQUIRY_EVENT, onOpen);
  }, []);

  const onClose = () => {
    document.documentElement.style.overflow = '';
  };

  const intent = detail?.intent ?? 'callback';
  const heading = HEADINGS[intent];

  const waText = () => {
    const base = detail?.waMessage ?? 'Hi Student’s Mess, I have a question about your meals.';
    const extras = [draft.name && `Name: ${draft.name}`, draft.area && `Area: ${draft.area}`].filter(Boolean);
    return extras.length ? `${base}\n${extras.join('\n')}` : base;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const phone = normalizeIndianMobile(String(data.get('phone') ?? ''));
    const nextErrors = {
      name: name ? undefined : 'Please enter your name.',
      phone: phone ? undefined : PHONE_ERROR,
    };
    setErrors(nextErrors);
    setFormError(null);
    if (nextErrors.name || nextErrors.phone) {
      const firstBad = nextErrors.name ? 'enq_name' : 'enq_phone';
      document.getElementById(firstBad)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const subject = [heading.eyebrow, detail?.title, detail?.summary].filter(Boolean).join(' · ');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          area: String(data.get('area') ?? ''),
          subject,
          message: [
            intent === 'subscribe' ? `Wants: ${mode === 'pickup' ? 'Self-pickup' : 'Group delivery (5+)'}` : '',
            String(data.get('note') ?? ''),
          ]
            .filter(Boolean)
            .join('\n'),
          source: `Website popup: ${detail?.source ?? intent}`,
          website_spamtrap: String(data.get('website_spamtrap') ?? ''),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setFormError(json.error ?? `Something went wrong. Please call ${SITE_CONFIG.phoneDisplay}.`);
        return;
      }
      trackEvent({ eventType: 'form_submission', buttonLocation: `enquiry_modal_${intent}`, intentTag: detail?.title });
      setDone({ phone: phone! });
    } catch {
      setFormError(`Network error. Please call or WhatsApp ${SITE_CONFIG.phoneDisplay}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
      aria-labelledby="enq_title"
      className={cn(
        'on-light m-0 mt-auto max-h-[calc(100dvh-0.75rem)] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-[1.5rem] bg-white p-0 text-body shadow-[0_-20px_60px_-20px_rgb(8_26_16/0.5)]',
        'sm:m-auto sm:max-h-[calc(100dvh-3rem)] sm:max-w-[28rem] sm:rounded-[1.5rem]',
        'backdrop:bg-brand-950/60 backdrop:backdrop-blur-[2px]',
        'open:animate-fade-up'
      )}
    >
      {detail && (
        <div className="relative px-5 pb-5 pt-4 sm:px-7 sm:pb-7 sm:pt-6">
          {/* Grab handle on phones */}
          <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden" />

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper hover:text-brand-900 sm:right-4 sm:top-4"
          >
            <X className="size-5" />
          </button>

          {done ? (
            <div className="py-4 text-center" role="status">
              <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-brand-900 text-gold-300">
                <Check className="size-7" />
              </span>
              <h2 id="enq_title" className="text-h3 mt-4">
                Thank you, we&apos;ve got it.
              </h2>
              <p className="mx-auto mt-2 max-w-xs text-[0.9375rem] text-soft">
                We&apos;ll call you on <strong>{done.phone.replace(/(\d{5})(\d{5})/, '$1 $2')}</strong> shortly. Kitchen
                hours are 7:30 AM to 10:30 PM.
              </p>
              <div className="mt-6 grid gap-2.5">
                <ButtonLink href={whatsappUrl(waText())} variant="whatsapp" size="md" block>
                  <WhatsAppIcon className="size-4" /> Also message us on WhatsApp
                </ButtonLink>
                <Button type="button" variant="secondary" size="md" block onClick={close}>
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className="eyebrow pr-10">{heading.eyebrow}</p>
              <h2 id="enq_title" className="text-h3 mt-1.5 pr-10">
                {detail.title ?? heading.title}
              </h2>
              {detail.summary && <p className="mt-1 font-display text-lg text-gold-700">{detail.summary}</p>}
              <p className="mt-2 text-sm leading-relaxed text-soft">{heading.sub}</p>

              <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-3">
                <FormError message={formError} />
                <Honeypot />

                <Field label="Your name" htmlFor="enq_name" required error={errors.name}>
                  <input
                    id="enq_name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={draft.name}
                    onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'enq_name-error' : undefined}
                    className="field-control"
                  />
                </Field>

                <Field label="Mobile number" htmlFor="enq_phone" required error={errors.phone}>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[0.9375rem] text-muted">
                      +91
                    </span>
                    <input
                      id="enq_phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      enterKeyHint="next"
                      maxLength={18}
                      placeholder="98765 43210"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'enq_phone-error' : undefined}
                      className="field-control !pl-12"
                    />
                  </div>
                </Field>

                <Field label="Your area in Ranchi" htmlFor="enq_area" optional={intent !== 'bulk'}>
                  <select
                    id="enq_area"
                    name="area"
                    value={draft.area}
                    onChange={(e) => setDraft((d) => ({ ...d, area: e.target.value }))}
                    className="field-control"
                  >
                    <option value="">Select your area</option>
                    {AREAS_LIST.map((a) => (
                      <option key={a.slug} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                    <option value="Other">Somewhere else</option>
                  </select>
                </Field>

                {intent === 'subscribe' && (
                  <fieldset>
                    <legend className="mb-1.5 text-sm font-medium text-brand-900">How will you get your meals?</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          ['pickup', 'Self-pickup', 'Hindpiri kitchen'],
                          ['delivery', 'Delivery', 'Groups of 5+'],
                        ] as const
                      ).map(([value, label, hint]) => (
                        <label
                          key={value}
                          className={cn(
                            'flex cursor-pointer flex-col rounded-xl border px-3.5 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-500',
                            mode === value ? 'border-brand-900 bg-brand-900 text-ivory' : 'border-line hover:border-brand-900/40'
                          )}
                        >
                          <input
                            type="radio"
                            name="mode"
                            value={value}
                            checked={mode === value}
                            onChange={() => setMode(value)}
                            className="sr-only"
                          />
                          <span className="text-sm font-semibold">{label}</span>
                          <span className={cn('text-xs', mode === value ? 'text-ivory/65' : 'text-muted')}>{hint}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {intent === 'bulk' && (
                  <Field label="People / plates per day, and anything else" htmlFor="enq_note" optional>
                    <textarea id="enq_note" name="note" rows={2} className="field-control" placeholder="E.g. 40 lunches, Mon–Sat" />
                  </Field>
                )}

                <Button type="submit" size="md" block disabled={submitting} className="!mt-5">
                  <Phone className="size-4" />
                  {submitting ? 'Sending…' : 'Request a call back'}
                </Button>
              </form>

              <div className="my-3.5 flex items-center gap-3 text-xs text-muted">
                <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
              </div>

              <ButtonLink
                href={whatsappUrl(waText())}
                variant="secondary"
                size="md"
                block
                className="text-brand-900"
              >
                <WhatsAppIcon className="size-4 text-[#128C4B]" /> Continue on WhatsApp
              </ButtonLink>

              <p className="mt-4 text-center text-xs text-muted">
                Prefer to talk now?{' '}
                <a href={SITE_CONFIG.phoneHref} className="font-semibold text-brand-900 underline decoration-gold-300 underline-offset-2">
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
