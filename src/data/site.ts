export const SITE_CONFIG = {
  name: "Student's Mess",
  siteName: "Student's Mess Ranchi",
  baseUrl: 'https://studentsmessranchi.in',
  phoneDisplay: '+91 88934 89649',
  phoneHref: 'tel:+918893489649',
  telephoneSchema: '+918893489649',
  whatsappNumber: '918893489649',
  whatsappBase: 'https://wa.me/918893489649',
  whatsappDefaultUrl:
    "https://wa.me/918893489649?text=Hi,%20I'd%20like%20to%20know%20more%20about%20your%20meal%20plans",
  email: 'info@studentsmessranchi.in',
  /** FSSAI food registration number. Shown in the footer only; never publish the certificate image. */
  fssaiNumber: '21121016000390',
  address: 'Nizam Nagar, Hindpiri, Ranchi, Jharkhand 834001',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Student%27s+Mess+Nizam+Nagar+Hindpiri+Ranchi',
  /** Official Google Business Profile (opens the listing with all reviews). */
  googleReviewsUrl: 'https://share.google/LUy3lG1RSVFTSj9K1',
  /**
   * Opens the 'write a review' box directly. Replace with the link from
   * Google Business Profile > Ask for reviews (looks like https://g.page/r/XXXX/review).
   * Until then it falls back to the profile, which has a Review button.
   */
  googleWriteReviewUrl: 'https://share.google/LUy3lG1RSVFTSj9K1',
  defaultTitle: "Home Style Meals in Ranchi Since 1999 | Student's Mess",
  defaultDescription:
    "Family-run since 1999, Student's Mess serves fresh home style veg & non-veg meals, monthly tiffin plans, bulk orders & takeaway across Ranchi.",
  defaultKeywords:
    'tiffin services near me, mess menu, mess in ranchi, tiffin service in ranchi, lunch box meals near me, lunch box service, lunch service, lunch box ranchi, lunchbox ranchi, best tiffin service ranchi, ranchi mess service, mess khana',
  logoUrl: 'https://studentsmessranchi.in/images/logo.png',
};

export function whatsappUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['Restaurant', 'LocalBusiness'],
  name: "Student's Mess",
  image: SITE_CONFIG.logoUrl,
  url: `${SITE_CONFIG.baseUrl}/`,
  telephone: SITE_CONFIG.telephoneSchema,
  priceRange: '₹₹',
  servesCuisine: 'Indian, Home Style',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nizam Nagar, Hindpiri',
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    postalCode: '834001',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '23.3683',
    longitude: '85.3255',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '11:00',
    closes: '22:00',
  },
};

