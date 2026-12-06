import { MenuInteractiveView } from '@/components/sections/menu/MenuInteractiveView';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { MEAL_TIMES, PLATES } from '@/data/pricing';
import { whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Today's Mess Menu in Ranchi | Daily Tiffin Menu | Student's Mess",
  description:
    "Today's breakfast, lunch and dinner at Student's Mess, Ranchi, plus the full weekly mess menu, veg and non-veg specials and plate prices. Share it on WhatsApp in one tap.",
  keywords:
    'mess menu, tiffin services near me, mess in ranchi, tiffin service in ranchi, lunch box meals near me, lunch box service, lunch box ranchi, best tiffin service ranchi, mess khana, ranchi mess service, mess weekly menu',
  path: '/todays-menu',
});

const MENU_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: "Student's Mess weekly menu",
  description: 'Home-style veg and non-veg breakfast, lunch and dinner, changing every day of the week.',
  inLanguage: 'en',
  hasMenuSection: [
    { name: 'Vegetarian plates', diet: 'veg' as const },
    { name: 'Non-vegetarian plates', diet: 'nonveg' as const },
  ].map((section) => ({
    '@type': 'MenuSection',
    name: section.name,
    hasMenuItem: PLATES.filter((p) => p.diet === section.diet).map((p) => ({
      '@type': 'MenuItem',
      name: p.name,
      description: p.description,
      ...(section.diet === 'veg' ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
      offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'INR' },
    })),
  })),
};

export default function TodaysMenuPage() {
  return (
    <>
      <JsonLd data={MENU_SCHEMA} />

      <PageHero
        eyebrow="Today’s menu"
        title={
          <>
            What’s cooking <em>today</em>.
          </>
        }
        breadcrumbs={[{ label: "Today's Menu" }]}
        image="/images/hero.png"
        subtitle={
          <>
            Our <strong>mess menu</strong> changes every day of the week. Breakfast {MEAL_TIMES.breakfast}, lunch{' '}
            {MEAL_TIMES.lunch}, dinner {MEAL_TIMES.dinner}.
          </>
        }
      />

      <MenuInteractiveView />

      <CtaBanner
        title={
          <>
            Like what you see? Eat it <span>every day</span>.
          </>
        }
        subtitle="Subscribe to a monthly plan, or order a single plate for takeaway today."
        primaryCta={{ href: '/monthly-meal-plans', label: 'See monthly plans' }}
        secondaryCta={{ href: whatsappUrl("Hi, I'd like to order today's meal for takeaway."), label: 'Order today on WhatsApp' }}
      />
    </>
  );
}
