import React from 'react';
import { SITE_URL } from '../../lib/siteConfig.js';

export const metadata = {
  title: 'Curriculum & Subjects Guide | Edu Liaquatabad',
  description:
    'Browse the Sindh curriculum subjects taught from Kachi to Class 12 in Urdu, English, and Sindhi across government schools in Liaquatabad Town.',
  keywords:
    'Sindh Textbook Board, Sindh curriculum subjects, Kachi to Class 12 subjects, Urdu English Sindhi schools, Liaquatabad government schools',
  openGraph: {
    title: 'Curriculum & Subjects Guide | Edu Liaquatabad',
    description:
      'Explore class-by-class Sindh curriculum subjects in Urdu, English, and Sindhi for government schools in Liaquatabad Town.',
    type: 'website',
    url: `${SITE_URL}/ebooks`,
    images: [
      {
        url: `${SITE_URL}/og-liaquatabad-dmc.jpg`,
        width: 1200,
        height: 630,
        alt: 'Edu Liaquatabad — Curriculum and Subjects Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Curriculum & Subjects Guide | Edu Liaquatabad',
    description:
      'Browse Sindh curriculum subjects from Kachi to Class 12 for public schools in Liaquatabad Town.',
    images: [`${SITE_URL}/og-liaquatabad-dmc.jpg`],
  },
};

export default function EbooksLayout({ children }) {
  return <>{children}</>;
}
