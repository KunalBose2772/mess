'use client';

import { useEffect } from 'react';
import { RotateCw, ArrowLeft } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error cleanly for telemetry/debugging
    console.error('Unhandled runtime error:', error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-ivory py-12">
      <Container>
        <div className="mx-auto max-w-xl rounded-[1.5rem] border border-line bg-white p-6 text-center sm:p-10">
          <div className="inline-flex size-14 items-center justify-center rounded-full bg-gold-500/10 text-gold-700 mb-4">
            <RotateCw className="size-6" />
          </div>
          <h1 className="text-h3">
            Something went wrong
          </h1>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft">
            This page didn&apos;t load properly. Try again, or message us on WhatsApp if you were placing an order.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => reset()} variant="primary" size="md" className="w-full sm:w-auto">
              <RotateCw className="size-4" /> Try again
            </Button>
            <ButtonLink href="/" variant="secondary" size="md" className="w-full sm:w-auto">
              <ArrowLeft className="size-4" /> Back to home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
