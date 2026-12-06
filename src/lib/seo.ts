import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = SITE_CONFIG.defaultKeywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === '/' ? `${SITE_CONFIG.baseUrl}/` : `${SITE_CONFIG.baseUrl}${path}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.baseUrl }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.siteName,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: SITE_CONFIG.ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Home-style thali with rice, dal, paneer, sabzi and rotis at Student's Mess, Ranchi",
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE_CONFIG.ogImageUrl],
    },
  };
}

