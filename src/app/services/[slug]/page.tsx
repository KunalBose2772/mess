import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EnquiryButton } from '@/components/enquiry/EnquiryButton';
import { HomeFaqSection } from '@/components/sections/home/HomeFaqSection';
import { ServiceLinkCard } from '@/components/services/ServiceLinkCard';
import { ButtonLink } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { JsonLd } from '@/components/ui/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LOWEST_PER_MEAL, LOWEST_THALI, MEAL_TIMES, POLICY, formatInr } from '@/data/pricing';
import { GROUP_SERVICES, PERSONAL_SERVICES, SERVICES_LIST, getServiceBySlug, isPersonalService } from '@/data/services';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return SERVICES_LIST.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: `${service.title} | Student's Mess`,
    description: `${service.description} Family-run kitchen in Hindpiri, Ranchi, since 1999.`,
    keywords:
      'tiffin service in ranchi, mess in ranchi, tiffin services near me, lunch box service, mess menu, lunch service, lunch box ranchi, best tiffin service ranchi, ranchi mess service',
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const personal = isPersonalService(slug);
  const related = (personal ? PERSONAL_SERVICES : GROUP_SERVICES).filter((s) => s.slug !== slug).slice(0, 3);
  const waMsg = `Hi Student's Mess, I'd like to know more about your ${service.title.replace(/ in Ranchi$/, '').toLowerCase()}.`;

  const facts: [string, string][] = personal
    ? [
        ['Monthly plans', `From ${formatInr(LOWEST_PER_MEAL)} a meal`],
        ['Single thali', `From ${formatInr(LOWEST_THALI)}`],
        ['Lunch', MEAL_TIMES.lunch],
        ['Dinner', MEAL_TIMES.dinner],
        ['Pickup', 'Nizam Nagar, Hindpiri'],
      ]
    : [
        ['Minimum', `${POLICY.deliveryMinGroup} people for delivery`],
        ['Pricing', 'Quoted on headcount and frequency'],
        ['Meals', 'Breakfast, lunch and/or dinner'],
        ['Payment', 'In advance, billed monthly'],
        ['Trial', 'Short paid trial available'],
      ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.baseUrl}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_CONFIG.baseUrl}/services/${slug}` },
    ],
  };

  const faqSchema = service.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <PageHero
        eyebrow={personal ? 'For you' : 'For groups'}
        title={service.title}
        subtitle={service.angle}
        breadcrumbs={[{ label: 'Services', href: '/services' }, { label: service.title.replace(/ in Ranchi$/, '') }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          {personal ? (
            <ButtonLink href="/monthly-meal-plans" variant="accent" size="lg">
              See monthly plans
            </ButtonLink>
          ) : (
            <EnquiryButton
              intent="bulk"
              title={service.title.replace(/ in Ranchi$/, '')}
              source={`Service: ${service.slug}`}
              waMessage={waMsg}
              variant="accent"
              size="lg"
            >
              Get a quote
            </EnquiryButton>
          )}
          <ButtonLink href={whatsappUrl(waMsg)} variant="outline-light" size="lg">
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="ivory">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader align="left" eyebrow="What you get" title={<>The <em>details</em>.</>} className="!mb-5" />
            <p className="text-lead text-copy">{service.description}</p>
            <CheckList className="mt-6" items={service.includes} />
          </div>

          <aside data-reveal className="on-dark rounded-[1.5rem] bg-brand-900 p-5 sm:p-7 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-4 divide-y divide-white/10 border-y border-white/10 text-[0.9375rem]">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-ivory/60">{k}</dt>
                  <dd className="text-right text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-2.5">
              {personal ? (
                <EnquiryButton
                  intent="subscribe"
                  title={service.title.replace(/ in Ranchi$/, '')}
                  source={`Service: ${service.slug}`}
                  waMessage={waMsg}
                  variant="accent"
                  size="md"
                  block
                >
                  Request a call back
                </EnquiryButton>
              ) : (
                <ButtonLink href="/bulk-orders#quote-form" variant="accent" size="md" block>
                  Fill the quote form
                </ButtonLink>
              )}
              <ButtonLink href={SITE_CONFIG.phoneHref} variant="outline-light" size="md" block>
                Call {SITE_CONFIG.phoneDisplay}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </Section>

      {service.faqs.length > 0 && (
        <HomeFaqSection
          items={service.faqs}
          eyebrow="Questions"
          title={<>Good to <em>know</em>.</>}
          subtitle="The questions we get asked most about this service."
        />
      )}

      <Section tone="ivory" compact>
        <SectionHeader align="split" eyebrow="Related" title={<>You might also <em>need</em>.</>} className="!mb-6" />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {related.map((s, i) => (
            <ServiceLinkCard key={s.slug} service={s} delay={i * 60} />
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={
          <>
            Home food, <span>without the cooking</span>.
          </>
        }
        subtitle="Family-run in Hindpiri since 1999. Tell us what you need and we'll take it from there."
        primaryCta={personal ? { href: '/monthly-meal-plans', label: 'See monthly plans' } : { href: '/bulk-orders#quote-form', label: 'Get a quote' }}
        secondaryCta={{ href: '/todays-menu', label: 'Today’s menu' }}
      />
    </>
  );
}
