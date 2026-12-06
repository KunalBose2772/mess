import type { ReactNode } from 'react';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SITE_CONFIG } from '@/data/site';

interface LegalPageProps {
  title: string;
  updated: string;
  summary: ReactNode;
  sections: { id: string; title: string; body: ReactNode }[];
}

/** Compact, readable layout for policy pages: summary box, contents, numbered sections. */
export function LegalPage({ title, updated, summary, sections }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} subtitle={`Last updated ${updated}`} breadcrumbs={[{ label: title }]} />

      <Section tone="ivory">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[14rem_1fr] lg:gap-14">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
              <p className="eyebrow">On this page</p>
              <ol className="mt-3 space-y-1 border-l border-line text-sm">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-soft hover:border-gold-500 hover:text-brand-900">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 max-w-[42rem]">
            <div className="rounded-[1.25rem] border border-gold-500/30 bg-gold-500/[0.06] p-5 text-[0.9375rem] leading-relaxed text-copy sm:p-6">
              <p className="mb-1.5 font-display text-lg text-brand-900">In short</p>
              {summary}
            </div>

            <div className="rich-text mt-8 text-copy">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-[calc(var(--header-h)+1rem)]">
                  <h2>
                    {i + 1}. {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </div>

            <p className="mt-10 border-t border-line pt-5 text-sm text-soft">
              Questions? Email{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-brand-900 underline decoration-gold-300 underline-offset-4">
                {SITE_CONFIG.email}
              </a>{' '}
              or call{' '}
              <a href={SITE_CONFIG.phoneHref} className="font-semibold text-brand-900 underline decoration-gold-300 underline-offset-4">
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
