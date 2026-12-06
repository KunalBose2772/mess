import {
  Briefcase,
  Building2,
  Drumstick,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Home,
  Hotel,
  Leaf,
  Moon,
  PartyPopper,
  Sun,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  'fa-briefcase': Briefcase,
  'fa-building': Building2,
  'fa-home': Home,
  'fa-hotel': Hotel,
  'fa-graduation-cap': GraduationCap,
  'fa-leaf': Leaf,
  'fa-drumstick-bite': Drumstick,
  'fa-sun': Sun,
  'fa-moon': Moon,
  'fa-hard-hat': HardHat,
  'fa-briefcase-medical': HeartPulse,
  'fa-industry': Factory,
  'fa-glass-cheers': PartyPopper,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = MAP[name] ?? Utensils;
  return <Icon className={className} aria-hidden="true" />;
}
