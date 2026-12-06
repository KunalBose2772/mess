'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { SITE_CONFIG } from '@/data/site';
import { trackEvent } from '@/lib/tracking';

/** Floating WhatsApp button (tablet/desktop) and a floating call/WhatsApp dock (mobile). */
export function FloatingActions() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <a
        href={SITE_CONFIG.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() =>
          trackEvent({ eventType: 'whatsapp_click', buttonLocation: 'desktop_float', intentTag: 'General Kitchen Chat' })
        }
        className="whatsapp-float group fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-0 overflow-hidden rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_18px_40px_-12px_rgb(18_140_75/0.65)] transition-[gap,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:gap-2.5 hover:pr-6 md:inline-flex"
      >
        <WhatsAppIcon className="size-6 shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-40">
          Chat with kitchen
        </span>
      </a>

      <div className="mobile-sticky-bar fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-2 gap-1.5 rounded-full bg-brand-950/95 p-1.5 shadow-[0_20px_40px_-12px_rgb(8_26_16/0.6)] ring-1 ring-white/10 backdrop-blur-xl md:hidden">
        <a
          href={SITE_CONFIG.phoneHref}
          onClick={() => trackEvent({ eventType: 'phone_call', buttonLocation: 'mobile_dock', intentTag: 'Direct Phone Dial' })}
          className="flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-ivory active:bg-white/10"
        >
          <Phone className="size-4 text-gold-300" /> Call
        </a>
        <a
          href={SITE_CONFIG.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent({ eventType: 'whatsapp_click', buttonLocation: 'mobile_dock', intentTag: 'Mobile Dock WhatsApp Order' })
          }
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-gold-400 text-sm font-semibold text-brand-950 active:bg-gold-300"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
