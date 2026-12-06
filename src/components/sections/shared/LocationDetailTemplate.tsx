import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { EnquiryButton } from '@/components/enquiry/EnquiryButton';
import { HomeFaqSection } from '@/components/sections/home/HomeFaqSection';
import { ButtonLink } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { MEAL_TIMES, MONTHLY_PRICES, POLICY, formatInr, perMealPrice, type MealsPerDay } from '@/data/pricing';
import { SITE_CONFIG } from '@/data/site';
import type { AreaItem, LocationDetail } from '@/types';

interface LocationDetailTemplateProps {
  location: LocationDetail;
  area: AreaItem;
}

const PROSE =
  'space-y-4 text-[0.9375rem] leading-relaxed text-copy sm:text-base [&_strong]:font-semibold [&_strong]:text-heading';

/** Renders trusted HTML strings from the locations data file as paragraphs. */
function HtmlParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((para, i) => (
        <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
      ))}
    </>
  );
}

const MEAL_ROWS: { meals: MealsPerDay; label: string }[] = [
  { meals: 1, label: '1 meal a day' },
  { meals: 2, label: '2 meals a day' },
  { meals: 3, label: '3 meals a day' },
];

export function LocationDetailTemplate({ location, area }: LocationDetailTemplateProps) {
  const waMessage = `Hi Student's Mess, I'm in ${area.name}, Ranchi and I'd like to know about your meal plans.`;

  return (
    <>
      <PageHero
        eyebrow={location.eyebrow}
        title={
          <>
            Mess &amp; tiffin service in <em>{area.name}</em>, Ranchi
          </>
        }
        subtitle={<span dangerouslySetInnerHTML={{ __html: location.heroSubtitle }} />}
        breadcrumbs={[{ label: 'Areas We Serve', href: '/areas' }, { label: area.name }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquiryButton
            intent="subscribe"
            title={`Monthly plan · ${area.name}`}
            source={`Area: ${area.slug}`}
            waMessage={waMessage}
            variant="accent"
            size="lg"
          >
            Request a call back
          </EnquiryButton>
          <ButtonLink href={location.waHref} variant="outline-light" size="lg">
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="ivory">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0 [overflow-wrap:anywhere]">
          {/* Article */}
          <article className="lg:col-span-7">
            <Eyebrow>{location.contentEyebrow}</Eyebrow>
            <h2 className="text-h2">{location.overviewTitle}</h2>

            <p
              className="text-lead mt-5 text-heading [&_strong]:font-semibold"
              dangerouslySetInnerHTML={{ __html: location.leadParagraph }}
            />

            <div className={`${PROSE} mt-4`}>
              <HtmlParagraphs paragraphs={location.preFocusParas} />
            </div>

            <aside className="my-7 rounded-[1.25rem] border border-gold-500/30 bg-gold-500/[0.06] p-5 sm:p-6">
              <p className="flex items-center gap-2 font-display text-lg text-brand-900">
                <MapPin className="size-4 shrink-0 text-gold-600" />
                {location.focusHeading.replace(/:$/, '')}
              </p>
              <div className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-copy [&_strong]:font-semibold [&_strong]:text-heading">
                <HtmlParagraphs paragraphs={location.focusParas} />
              </div>
            </aside>

            {location.subSectionTitle && <h3 className="text-h3 mb-4">{location.subSectionTitle}</h3>}
            <div className={PROSE}>
              <HtmlParagraphs paragraphs={location.postFocusParas} />
            </div>
          </article>

          {/* Sidebar */}
          <aside
            data-reveal
            className="on-dark rounded-[1.5rem] bg-brand-900 p-5 sm:p-7 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5"
          >
            <p className="eyebrow">{location.sidebarTitle}</p>
            <CheckList
              size="sm"
              className="mt-4 [&_li]:text-ivory/85"
              items={location.sidebarItems
                .filter((item) => !item.includes('₹'))
                .map((content) => ({ content, iconClassName: 'bg-gold-500/15 text-gold-300' }))}
            />

            <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Monthly plan prices</caption>
                <thead className="bg-white/[0.04] text-[0.6875rem] uppercase tracking-[0.12em] text-ivory/55">
                  <tr>
                    <th scope="col" className="px-3.5 py-2.5 font-semibold">Monthly plan</th>
                    <th scope="col" className="px-3.5 py-2.5 text-right font-semibold">Veg</th>
                    <th scope="col" className="px-3.5 py-2.5 text-right font-semibold">Non-veg</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {MEAL_ROWS.map(({ meals, label }) => (
                    <tr key={meals}>
                      <th scope="row" className="px-3.5 py-2.5 font-normal text-ivory/70">{label}</th>
                      <td className="px-3.5 py-2.5 text-right text-ivory">
                        {formatInr(MONTHLY_PRICES.veg[meals])}
                        <span className="block text-xs text-ivory/55">{formatInr(perMealPrice('veg', meals))}/meal</span>
                      </td>
                      <td className="px-3.5 py-2.5 text-right text-ivory">
                        {formatInr(MONTHLY_PRICES.nonveg[meals])}
                        <span className="block text-xs text-ivory/55">{formatInr(perMealPrice('nonveg', meals))}/meal</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-[0.8125rem] leading-relaxed text-ivory/60">
              Lunch {MEAL_TIMES.lunch} · Dinner {MEAL_TIMES.dinner}. Pickup from Hindpiri, or delivery in {area.name} for
              groups of {POLICY.deliveryMinGroup}+.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <EnquiryButton
                intent="subscribe"
                title={`Monthly plan · ${area.name}`}
                source={`Area: ${area.slug}`}
                waMessage={waMessage}
                variant="accent"
                size="md"
                block
              >
                Subscribe
              </EnquiryButton>
              <ButtonLink href="/monthly-meal-plans" variant="outline-light" size="md" block>
                Compare plans
              </ButtonLink>
            </div>
          </aside>
        </div>
      </Section>

      <HomeFaqSection
        items={location.faqs}
        eyebrow={`${area.name} FAQs`}
        title={
          <>
            Questions from <em>{area.name}</em>.
          </>
        }
        subtitle={location.faqSubtitle}
      />

      {/* Nearby */}
      <Section tone="ivory" compact>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-md">
            <Eyebrow>Nearby</Eyebrow>
            <h2 className="text-h3">Also serving near {area.name}</h2>
            <p className="mt-2 text-sm text-soft">{location.adjSubtitle}</p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {location.adjacent.map((adj) => (
              <li key={adj.slug}>
                <Link
                  href={`/mess-and-tiffin-service-in-${adj.slug}-ranchi`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-brand-900 transition-colors hover:border-gold-500/60"
                >
                  <MapPin className="size-3.5 text-gold-600" />
                  {adj.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/areas"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-gold-700 hover:text-brand-900"
              >
                All areas <ArrowRight className="size-3.5" />
              </Link>
            </li>
          </ul>
        </div>
      </Section>

      <CtaBanner
        title={<span className="[&_span]:text-gold-300" dangerouslySetInnerHTML={{ __html: location.ctaTitleHtml }} />}
        subtitle={location.ctaSubtitle}
        primaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
        secondaryCta={{ href: SITE_CONFIG.phoneHref, label: `Call ${SITE_CONFIG.phoneDisplay}` }}
      />
    </>
  );
}
