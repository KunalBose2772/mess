import Image from 'next/image';
import { ArrowLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/cn';

const TILES = [
  { src: '/images/gallery_prep.png', alt: 'Dal being portioned into meal trays', caption: 'Portioned by hand', className: 'col-span-2 lg:col-span-7 lg:row-span-2 aspect-[16/10] lg:aspect-auto' },
  { src: '/images/takeaway.png', alt: 'Packed lunch box with rice, dal and sabzi', caption: 'Sealed hot for the road', className: 'lg:col-span-5 aspect-square sm:aspect-[16/10]' },
  { src: '/images/gallery_kitchen.png', alt: 'Cooks preparing food in the kitchen', caption: 'Cooked fresh, twice a day', className: 'lg:col-span-5 aspect-square sm:aspect-[16/10]' },
];

export function GalleryBentoSection() {
  return (
    <Section tone="ivory" className="border-t border-line">
      <SectionHeader
        align="split"
        eyebrow="Inside the kitchen"
        title={
          <>
            Nothing to hide, <em>everything</em> to show.
          </>
        }
        subtitle="You are always welcome to visit our kitchen in Nizam Nagar, Hindpiri and see how your food is made."
        action={<ArrowLink href="/gallery">Open the gallery</ArrowLink>}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:grid-rows-2">
        {TILES.map((t, i) => (
          <figure
            key={t.src}
            data-reveal
            style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            className={cn('zoom-media group relative overflow-hidden rounded-[var(--radius-card)] bg-paper', t.className)}
          >
            <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm text-brand-900 backdrop-blur-md">
              {t.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
