import type { ReactNode } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { FormCard } from '@/components/forms/FormCard';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { MEAL_TIMES } from '@/data/pricing';
import { SITE_CONFIG, whatsappUrl } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Contact Student's Mess Ranchi | Tiffin Service & Lunch Box Near Me",
  description: `Call or WhatsApp Student's Mess on ${SITE_CONFIG.phoneDisplay} for monthly tiffin plans, takeaway lunch boxes and bulk orders in Ranchi. Kitchen in Nizam Nagar, Hindpiri.`,
  keywords:
    'tiffin services near me, mess in ranchi, tiffin service in ranchi, lunch box service, mess menu, lunch box meals near me, lunch box ranchi, lunch service, best tiffin service ranchi, ranchi mess service',
  path: '/contact',
});

const HOURS = [
  ['Breakfast', MEAL_TIMES.breakfast],
  ['Lunch', MEAL_TIMES.lunch],
  ['Dinner', MEAL_TIMES.dinner],
] as const;

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3.5 py-3.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/10 text-gold-600 [&_svg]:size-[1.125rem]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
        <div className="mt-0.5 break-words text-[0.9375rem] font-medium text-heading [&_a:hover]:text-gold-700">
          {children}
        </div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to the <em>kitchen</em>.
          </>
        }
        breadcrumbs={[{ label: 'Contact' }]}
        subtitle={
          <>
            Questions about a monthly plan, a takeaway <strong>lunch box</strong> or a bulk order? WhatsApp is the
            quickest way to reach us.
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappUrl("Hi Student's Mess, I have a question.")} variant="accent" size="lg">
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.phoneHref} variant="outline-light" size="lg">
            <Phone className="size-4" /> Call {SITE_CONFIG.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="ivory">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              <Row icon={<Phone />} label="Phone & WhatsApp">
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
              </Row>
              <Row icon={<Mail />} label="Email">
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all">
                  {SITE_CONFIG.email}
                </a>
              </Row>
              <Row icon={<MapPin />} label="Kitchen">
                <address className="not-italic">{SITE_CONFIG.address}</address>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-10 items-center text-sm font-semibold text-gold-700 underline-offset-4 hover:underline"
                >
                  Get directions
                </a>
              </Row>
              <Row icon={<Clock />} label="Meal times · all 7 days">
                <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  {HOURS.map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-soft">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Row>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <FormCard
              eyebrow="Send a message"
              title="We’ll call you back"
              subtitle="Leave your details and we’ll usually call back within 15 minutes during kitchen hours."
            >
              <ContactForm variant="contact" />
            </FormCard>
          </div>
        </div>
      </Section>

      <Section tone="paper" compact>
        <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
          <iframe
            title="Map showing Student's Mess in Nizam Nagar, Hindpiri, Ranchi"
            src="https://maps.google.com/maps?q=Nizam+Nagar,+Hindpiri,+Ranchi,+Jharkhand+834001&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="block h-72 w-full border-0 lg:h-96"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-3 text-sm text-soft">
          Central Hindpiri, a short ride from Main Road, Lalpur, Doranda and Ranchi railway station.
        </p>
      </Section>
    </>
  );
}
