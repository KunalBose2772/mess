import type { ReactNode } from 'react';
import Image from 'next/image';
import { ButtonLink } from './Button';
import { Section, type SectionTone } from './Section';

interface CtaConfig {
  label: ReactNode;
  href: string;
}

interface CtaBannerProps {
  title: ReactNode;
  subtitle: ReactNode;
  primaryCta: CtaConfig;
  secondaryCta?: CtaConfig;
  /** Background of the section the banner card sits in. */
  tone?: Exclude<SectionTone, 'brand'>;
  image?: string;
}

/** Closing call-to-action: a photographic dark panel. Used at the bottom of most pages. */
export function CtaBanner({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  tone = 'ivory',
  image = '/images/hero.png',
}: CtaBannerProps) {
  return (
    <Section tone={tone} compact>
      <div
        data-reveal
        className="on-dark grain relative isolate overflow-hidden rounded-[1.5rem] bg-brand-950 px-5 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16"
      >
        <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-45" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(8_26_16/0.96)_0%,rgb(8_26_16/0.82)_45%,rgb(8_26_16/0.35)_100%)]"
        />
        <div className="relative max-w-2xl">
          <h2 className="text-h2 text-ivory [&_.text-accent]:text-gold-300 [&_span]:text-gold-300">{title}</h2>
          <p className="text-lead mt-3 text-ivory/70">{subtitle}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={primaryCta.href} variant="accent" size="lg" className="w-full sm:w-auto">
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta && (
              <ButtonLink href={secondaryCta.href} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {secondaryCta.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
