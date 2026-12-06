import { StepCard } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

const STEPS = [
  {
    title: 'Pick a plan',
    body: 'Veg or non-veg, one, two or three meals a day. Not sure? Try a single takeaway thali first.',
  },
  {
    title: 'Message us on WhatsApp',
    body: 'Tell us your name, area and meal times, and pay the month in advance by UPI or cash.',
  },
  {
    title: 'Eat well from tomorrow',
    body: 'Collect hot from our Hindpiri kitchen, or get it delivered if your building has five or more members.',
  },
];

export function HowItWorksSection() {
  return (
    <Section tone="ivory" compact className="border-t border-line">
      <SectionHeader align="left" eyebrow="Getting started" title={<>Start in <em>three</em> simple steps.</>} />
      <div className="grid gap-6 md:grid-cols-3 md:gap-8 lg:gap-10">
        {STEPS.map((s, i) => (
          <StepCard key={s.title} step={i + 1} title={s.title}>
            {s.body}
          </StepCard>
        ))}
      </div>
    </Section>
  );
}
