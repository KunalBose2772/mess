import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GoogleGIcon } from '@/components/ui/GoogleGIcon';
import { SITE_CONFIG } from '@/data/site';
import { LOWEST_PER_MEAL, formatInr } from '@/data/pricing';
import { HeroTodayCard } from './HeroTodayCard';

const FACTS = [
  { value: '1999', label: 'Cooking for Ranchi since' },
  { value: formatInr(LOWEST_PER_MEAL), label: 'Lowest per-meal price, monthly' },
  { value: '15', label: 'Areas across Ranchi' },
  { value: '3', label: 'Fresh meals, every day' },
];

export function HeroSection() {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-brand-950">
      {/* Photograph */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero.png"
          alt="Home-style thali with dal, sabzi, rice and fresh phulkas at Student's Mess, Ranchi"
          fill
          priority
          quality={55}
          // Phones see this under a dark overlay, so a smaller file looks the same and loads faster.
          sizes="(max-width: 768px) 60vw, 100vw"
          className="object-cover object-[70%_center]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(8_26_16/0.97)_0%,rgb(8_26_16/0.88)_38%,rgb(8_26_16/0.35)_75%,rgb(8_26_16/0.2)_100%)] max-lg:bg-[linear-gradient(180deg,rgb(8_26_16/0.55)_0%,rgb(8_26_16/0.9)_55%,rgb(8_26_16/0.98)_100%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 pb-8 pt-10 sm:pb-10 sm:pt-14 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-7">
            <p className="eyebrow flex animate-fade-up items-center gap-2.5 !text-gold-300">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-400" />
              Family kitchen · Hindpiri, Ranchi
            </p>

            <h1 className="text-display mt-4 max-w-[15ch] animate-rise text-ivory">
              Best Tiffin Service in Ranchi &amp; <em>ghar jaisa</em> mess
            </h1>

            <p className="text-lead mt-5 max-w-xl animate-rise text-ivory/70 [animation-delay:60ms]">
              Fresh, home-style breakfast, lunch and dinner for students, working professionals and teams — cooked
              every morning and evening in our own kitchen, the way it has been since 1999.
            </p>

            <div className="mt-7 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:items-center">
              <ButtonLink href="/monthly-meal-plans" variant="accent" size="lg">
                See monthly plans
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="/todays-menu" variant="outline-light" size="lg">
                This week&apos;s menu
              </ButtonLink>
            </div>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 animate-fade-up items-center gap-2.5 text-sm text-ivory/60 transition-colors [animation-delay:320ms] hover:text-ivory"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-white">
                <GoogleGIcon size={14} />
              </span>
              Read our reviews on Google
            </a>
          </div>

          <div className="hidden animate-fade-up justify-end [animation-delay:400ms] lg:col-span-5 lg:flex">
            <HeroTodayCard />
          </div>
        </div>

        {/* Facts strip */}
        <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={
                'flex flex-col gap-1 py-4 sm:py-5 ' +
                (i % 2 === 1 ? 'pl-5 sm:pl-8 border-l border-white/10 ' : 'pr-5 ') +
                (i >= 2 ? 'max-lg:border-t max-lg:border-white/10 ' : '') +
                (i === 2 ? 'lg:pl-8 lg:border-l lg:border-white/10 ' : '') +
                (i > 0 ? 'lg:pl-8' : '')
              }
            >
              <dt className="order-2 text-[0.8125rem] text-ivory/55">{fact.label}</dt>
              <dd className="order-1 font-display text-[1.625rem] leading-none tracking-tight text-ivory sm:text-[2rem]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
