export type EnquiryIntent = 'subscribe' | 'callback' | 'bulk';

export interface EnquiryDetail {
  intent: EnquiryIntent;
  /** Main line in the dialog header, e.g. "Non-vegetarian · Lunch + dinner". */
  title?: string;
  /** Price or other short context under the title, e.g. "₹4,500 / month". */
  summary?: string;
  /** Pre-written WhatsApp message for the "Continue on WhatsApp" option. */
  waMessage?: string;
  /** Where the enquiry came from, stored with the lead. */
  source?: string;
}

export const ENQUIRY_EVENT = 'sm:enquiry';

/** Opens the site-wide enquiry dialog (mounted once in the root layout). */
export function openEnquiry(detail: EnquiryDetail) {
  window.dispatchEvent(new CustomEvent<EnquiryDetail>(ENQUIRY_EVENT, { detail }));
}
