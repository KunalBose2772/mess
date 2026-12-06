import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

const AUDIENCES = [
  {
    title: 'Students & aspirants',
    desc: 'Wholesome food for long study days, at a student price.',
    href: '/services/student-tiffin-ranchi',
    image: '/images/serve_students.png',
    alt: "A student enjoying a home-style tiffin with roti, dal and sabzi",
  },
  {
    title: 'Working professionals',
    desc: 'A light, hot lunch box that’s ready when you are.',
    href: '/services/daily-lunch-ranchi',
    image: '/images/serve_professionals.png',
    alt: "Lunch box meal for working professionals in Ranchi",
  },
  {
    title: 'PGs & hostels',
    desc: 'Daily meal supply for your residents, on contract.',
    href: '/services/pg-food-supply-ranchi',
    image: '/images/serve_hostels.png',
    alt: "Daily meals for PG and hostel residents in Ranchi",
  },
  {
    title: 'Offices & teams',
    desc: 'Scheduled team lunches with veg and non-veg options.',
    href: '/services/corporate-lunch-ranchi',
    image: '/images/serve_companies.png',
    alt: "Office team lunch from Student's Mess, Ranchi",
  },
  {
    title: 'Events & poojas',
    desc: 'Birthdays, poojas and family gatherings, catered with care.',
    href: '/services/event-catering-ranchi',
    image: '/images/serve_events.png',
    alt: "Food catered for a family event or pooja in Ranchi",
  },
  {
    title: 'Bachelors',
    desc: 'No cooking, no dishes — just good food every day.',
    href: '/services/veg-meals-ranchi',
    image: '/images/serve_bachelors.png',
    alt: "Home-style meal for bachelors in Ranchi",
  },
];

export function WhoWeServeSection() {
  return (
    <Section tone="ivory" className="overflow-hidden">
      <SectionHeader
        align="split"
        eyebrow="Who we cook for"
        title={
          <>
            From hostel rooms to <em>boardrooms</em>.
          </>
        }
        subtitle="Whether it’s one tiffin or five hundred plates, it comes out of the same kitchen and the same pots."
      />

      <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 sm:gap-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
        {AUDIENCES.map((a, i) => (
          <li
            key={a.title}
            data-reveal
            style={{ ['--reveal-delay' as string]: `${(i % 3) * 80}ms` }}
            className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto"
          >
            <Link
              href={a.href}
              className="zoom-media group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-brand-900 sm:aspect-[4/3] lg:aspect-[3/2]"
            >
              <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 30vw, 78vw" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(8_26_16/0.92)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-xl leading-tight text-ivory">{a.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-ivory/70">{a.desc}</p>
                </div>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-ivory ring-1 ring-inset ring-white/20 backdrop-blur-md transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-brand-950 group-hover:ring-gold-400">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
