import { ServiceLinkCard } from '@/components/services/ServiceLinkCard';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GROUP_SERVICES, PERSONAL_SERVICES } from '@/data/services';
import { LOWEST_PER_MEAL, POLICY, formatInr } from '@/data/pricing';
import { whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Tiffin, Mess & Catering Services in Ranchi | Student's Mess",
  description:
    "Every service from Student's Mess, Ranchi: student tiffin, daily lunch and dinner, veg and non-veg meals, office and corporate lunch, PG and hostel supply, and event catering.",
  keywords:
    'tiffin service in ranchi, mess in ranchi, corporate lunch ranchi, student tiffin ranchi, bulk catering ranchi, pg food supply ranchi, hostel mess ranchi',
  path: '/services',
});

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            One kitchen, <em>every kind of meal</em>.
          </>
        }
        breadcrumbs={[{ label: 'Services' }]}
        subtitle={`Daily tiffin for one person, or lunch for a whole office. Monthly plans from ${formatInr(LOWEST_PER_MEAL)} a meal, and custom quotes for groups of ${POLICY.deliveryMinGroup} or more.`}
      />

      <Section tone="ivory">
        <SectionHeader
          align="split"
          eyebrow="For you"
          title={
            <>
              Meals for <em>one person</em>.
            </>
          }
          subtitle="Monthly plans or single plates, with pickup from our Hindpiri kitchen."
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {PERSONAL_SERVICES.map((s, i) => (
            <ServiceLinkCard key={s.slug} service={s} delay={(i % 3) * 60} />
          ))}
        </ul>
      </Section>

      <Section tone="paper">
        <SectionHeader
          align="split"
          eyebrow="For groups"
          title={
            <>
              Teams, residents and <em>events</em>.
            </>
          }
          subtitle={`Delivered hot to your address, from ${POLICY.deliveryMinGroup} people upward. Priced on headcount and frequency.`}
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {GROUP_SERVICES.map((s, i) => (
            <ServiceLinkCard key={s.slug} service={s} delay={(i % 3) * 60} />
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={
          <>
            Not sure what fits? <span>Just ask</span>.
          </>
        }
        subtitle="Tell us how many people and which meals, and we'll suggest a plan and a price."
        primaryCta={{ href: '/bulk-orders#quote-form', label: 'Get a group quote' }}
        secondaryCta={{ href: whatsappUrl("Hi Student's Mess, which plan would suit me?"), label: 'Ask on WhatsApp' }}
      />
    </>
  );
}
