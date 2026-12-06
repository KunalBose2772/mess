import Image from 'next/image';
import { Clock, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { SITE_CONFIG } from '@/data/site';

const CONTACTS = [
  { icon: Phone, label: 'Call the kitchen', value: SITE_CONFIG.phoneDisplay, href: SITE_CONFIG.phoneHref },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Message us any time', href: SITE_CONFIG.whatsappDefaultUrl },
  { icon: MapPin, label: 'Kitchen & pickup', value: SITE_CONFIG.address },
  { icon: Clock, label: 'Open daily', value: '7:30 AM – 10:30 PM' },
];

export function HomeLeadSection() {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-brand-950">
      <Image src="/images/thali_top.png" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_26_16/0.85),rgb(8_26_16/0.97))]" />

      <div className="container-site section-y relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow>Start tomorrow</Eyebrow>
            <h2 className="text-h2">
              Get a call back in <em>15 minutes</em>.
            </h2>
            <p className="text-lead mt-4 text-ivory/70">
              Leave your number and we&apos;ll call you to set up your plan, answer questions or book a trial meal.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 lg:mt-8 lg:grid-cols-1 lg:gap-5">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className={label.startsWith("Kitchen") ? "col-span-2 flex gap-3 sm:gap-4 lg:col-span-1" : "flex gap-3 sm:gap-4"}>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-gold-300 sm:size-10 ring-1 ring-inset ring-white/15">
                    <Icon className="size-[1.125rem]" />
                  </span>
                  <div>
                    <p className="text-[0.8125rem] text-ivory/50">{label}</p>
                    {href ? (
                      <a href={href} className="block py-0.5 text-[0.9375rem] font-medium text-ivory transition-colors hover:text-gold-300">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-[0.9375rem] font-medium text-ivory">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="lg:col-span-6 lg:col-start-7">
            <div className="on-light rounded-[1.5rem] bg-white p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-8">
              <h3 className="text-h3">Request a call back</h3>
              <p className="mt-2 text-soft">We usually reply within 15 minutes during kitchen hours.</p>
              <div className="mt-6">
                <ContactForm variant="callback" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
