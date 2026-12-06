'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { cn } from '@/lib/cn';

const GALLERY_ITEMS = [
  {
    image: '/images/thali_top.png',
    alt: "Veg thali with rice, roti, dal and sabzi at Student's Mess, Ranchi",
    title: 'The everyday veg thali',
    caption: 'Rice, roti, dal and a seasonal sabzi.',
    span: 'col-span-2 row-span-2',
  },
  {
    image: '/images/nonveg_plan.png',
    alt: 'Home-style chicken curry served with rice',
    title: 'Sunday chicken curry',
    caption: 'Home-style, on Sunday dinner.',
    span: '',
  },
  {
    image: '/images/gallery_kitchen.png',
    alt: "Cooking stations in the Student's Mess kitchen, Hindpiri",
    title: 'Our kitchen',
    caption: 'Nizam Nagar, Hindpiri, since 1999.',
    span: '',
  },
  {
    image: '/images/gallery_boxes.png',
    alt: 'Sealed lunch boxes packed for an office order',
    title: 'Packed for offices',
    caption: 'Individually sealed lunch boxes.',
    span: '',
  },
  {
    image: '/images/veg_plan.png',
    alt: 'Vegetarian meal with paneer, dal and roti',
    title: 'Veg specials',
    caption: 'Matar paneer, shahi paneer, veg biryani.',
    span: '',
  },
  {
    image: '/images/gallery_prep.png',
    alt: 'Fresh vegetables being prepared in the kitchen',
    title: 'Fresh prep, every day',
    caption: 'Vegetables cut and cooked the same day.',
    span: 'col-span-2',
  },
  {
    image: '/images/takeaway.png',
    alt: 'Takeaway lunch box with rice, dal and sabzi',
    title: 'Takeaway lunch box',
    caption: 'Packed hot for pickup.',
    span: '',
  },
  {
    image: '/images/gallery_pack.png',
    alt: 'Meal trays packed for a bulk order',
    title: 'Bulk orders',
    caption: 'For hostels, PGs, offices and events.',
    span: '',
  },
];

export function GalleryFilterGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const count = GALLERY_ITEMS.length;

  const show = useCallback((i: number) => setOpen(((i % count) + count) % count), [count]);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
    if (open === null) {
      if (d.open) d.close();
      document.documentElement.style.overflow = '';
    }
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') show(open + 1);
      if (e.key === 'ArrowLeft') show(open - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, show]);

  const current = open !== null ? GALLERY_ITEMS[open] : null;

  return (
    <Section tone="ivory">
      <ul className="grid auto-rows-[9.5rem] grid-cols-2 gap-2.5 sm:auto-rows-[12rem] sm:gap-3 lg:auto-rows-[14rem] lg:grid-cols-4 lg:gap-4">
        {GALLERY_ITEMS.map((item, i) => (
          <li key={item.image} data-reveal style={{ ['--reveal-delay' as string]: `${(i % 4) * 50}ms` }} className={item.span}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`Open photo: ${item.title}`}
              className="group relative block size-full overflow-hidden rounded-[1.25rem] bg-paper text-left"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="block font-display text-[0.9375rem] leading-snug text-white sm:text-lg">{item.title}</span>
                <span className="mt-0.5 hidden text-[0.8125rem] leading-snug text-white/75 sm:block">{item.caption}</span>
              </span>
              <span className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-3.5" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current?.title ?? 'Photo'}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-brand-950/90 backdrop:backdrop-blur-sm"
      >
        {current && open !== null && (
          <div
            className="relative w-[min(92vw,64rem)]"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) show(open + (dx < 0 ? 1 : -1));
              touchX.current = null;
            }}
          >
            <div className="relative aspect-[4/3] max-h-[78vh] w-full overflow-hidden rounded-[1.25rem] bg-brand-950">
              <Image src={current.image} alt={current.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <div className="mt-3 flex items-start justify-between gap-4 text-white">
              <div>
                <p className="font-display text-lg">{current.title}</p>
                <p className="text-sm text-white/70">{current.caption}</p>
              </div>
              <p className="shrink-0 text-sm tabular-nums text-white/60">
                {open + 1} / {count}
              </p>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70"
            >
              <X className="size-5" />
            </button>
            {(['prev', 'next'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => show(open + (dir === 'next' ? 1 : -1))}
                aria-label={dir === 'next' ? 'Next photo' : 'Previous photo'}
                className={cn(
                  'absolute top-[38%] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70',
                  dir === 'next' ? 'right-2' : 'left-2'
                )}
              >
                {dir === 'next' ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}
              </button>
            ))}
          </div>
        )}
      </dialog>
    </Section>
  );
}
