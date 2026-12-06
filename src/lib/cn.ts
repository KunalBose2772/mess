import { extendTailwindMerge } from 'tailwind-merge';

type ClassValue = string | false | null | undefined;

/**
 * tailwind-merge, taught our custom type-scale utilities (globals.css) so that
 * `text-h2` counts as a font size, not a colour, and never cancels `text-ivory`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display', 'h1', 'h2', 'h3', 'h4', 'lead', 'small', 'caption'] }],
    },
  },
});

/**
 * Joins conditional class names and resolves Tailwind conflicts, so a
 * `className` override (e.g. `hidden`, `px-4`) reliably beats a component default.
 */
export function cn(...classes: ClassValue[]): string {
  return twMerge(classes.filter(Boolean).join(' '));
}
