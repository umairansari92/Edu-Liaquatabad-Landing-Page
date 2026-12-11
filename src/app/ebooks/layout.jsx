import React from 'react';
import { SITE_URL } from '../../lib/siteConfig.js';

export const metadata = {
  title: 'Free STBB E-Books & Digital Textbooks | Sindh Universal Education Resource Hub',
  description:
    'Download and read free official Sindh Textbook Board (STBB Jamshoro) e-books for Class ECCE/Kachi to Class XII in Urdu, English, and Sindhi mediums. Approved by Sindh Curriculum Council — available free for all government schools of Liaquatabad Town.',
  keywords:
    'STBB ebooks, Sindh Textbook Board, free textbooks Sindh, class 1 to 12 books, Sindhi medium books, Urdu medium textbooks, government school books download, Liaquatabad education',
  openGraph: {
    title: 'Free STBB Digital Textbooks | Edu Liaquatabad',
    description:
      'Access all official Sindh curriculum textbooks free online. Class I–XII, all mediums. Hosted by Education Department Liaquatabad Town.',
    type: 'website',
    url: `${SITE_URL}/ebooks`,
    images: [
      {
        url: `${SITE_URL}/og-liaquatabad-dmc.jpg`,
        width: 1200,
        height: 630,
        alt: 'Edu Liaquatabad — Free Sindh Textbook Board Digital Library',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free STBB Digital Textbooks | Edu Liaquatabad',
    description:
      'Access official Sindh curriculum textbooks free online for all government schools in Liaquatabad Town.',
    images: [`${SITE_URL}/og-liaquatabad-dmc.jpg`],
  },
};

export default function EbooksLayout({ children }) {
  return <>{children}</>;
}
