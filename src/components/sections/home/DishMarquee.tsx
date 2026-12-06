const DISHES = [
  'Dal Bhaat Chokha',
  'Dhuska & Ghugni',
  'Rohu Fish Curry',
  'Hyderabadi Chicken Biryani',
  'Shahi Paneer',
  'Puri Sabji & Halwa',
  'Dehati Chicken Curry',
  'Khasta Kachori',
  'Chole Bhature',
  'Idli Sambar',
];

/** Slow-moving ribbon of signature dishes between the hero and the story. */
export function DishMarquee() {
  const items = [...DISHES, ...DISHES];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-brand-900 py-5" aria-label="Signature dishes">
      <div className="marquee-track flex w-max animate-marquee items-center">
        {items.map((dish, i) => (
          <span key={i} aria-hidden={i >= DISHES.length} className="flex items-center">
            <span className="whitespace-nowrap px-7 font-display text-xl italic text-ivory/85 sm:text-2xl">{dish}</span>
            <svg viewBox="0 0 12 12" className="size-2.5 text-gold-400" aria-hidden="true">
              <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
