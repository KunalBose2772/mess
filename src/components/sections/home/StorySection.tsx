import Image from 'next/image';
import { ArrowLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';

const PROMISES = [
  {
    title: 'Cooked twice a day, never reheated',
    body: 'Lunch is cooked in the morning and dinner in the evening, so every tiffin leaves the kitchen hot.',
  },
  {
    title: 'RO water and sunflower oil',
    body: 'Purified water for cooking, light oil, no soda and no artificial colours — food you can eat every day.',
  },
  {
    title: 'Veg and non-veg kept apart',
    body: 'Separate counters, knives and kadhais for non-veg, so vegetarian food stays vegetarian.',
  },
  {
    title: 'A menu that changes every day',
    body: 'Seven days, seven menus — from Monday’s paratha to Sunday’s puri sabji and chicken curry.',
  },
];

export function StorySection() {
  return (
    <Section tone="ivory">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>Our kitchen, since 1999</Eyebrow>
            <h2 data-reveal className="text-h2">
              The food you miss from home, <em>made</em> in Ranchi.
            </h2>
            <p data-reveal className="text-lead text-soft mt-4">
              Student&apos;s Mess started as a small home kitchen in Hindpiri feeding students who missed their
              mother&apos;s cooking. More than 25 years later it is still family-run, and the food still tastes like home.
            </p>
            <div data-reveal className="mt-5">
              <ArrowLink href="/about-us">Read our story</ArrowLink>
            </div>

            <div data-reveal className="zoom-media relative mt-7 hidden aspect-[16/9] lg:block overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/thali_top.png"
                alt="A full thali from above: dal, paneer, sabzi, rice, rotis and salad"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {PROMISES.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
              className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr] lg:py-6"
            >
              <span className="font-display text-3xl font-light italic leading-none text-gold-500 sm:text-4xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-h4 sm:text-h3">{p.title}</h3>
                <p className="mt-1 max-w-md text-[0.9375rem] text-copy">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
