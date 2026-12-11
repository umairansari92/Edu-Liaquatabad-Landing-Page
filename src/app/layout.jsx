import { Inter } from 'next/font/google';
import './globals.css';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CivicNavbar from '../components/CivicNavbar.jsx';
import CivicFooter from '../components/CivicFooter.jsx';
import { fetchTownStats } from '../lib/fetchTownStats.js';
import { SITE_URL } from '../lib/siteConfig.js';

const interFont = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter-next',
});

export const viewport = {
  themeColor: '#29572D',
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Edu Liaquatabad — Town Municipal Corporation (TMC) • Education Department',
    template: '%s | Edu Liaquatabad — TMC Education',
  },
  description:
    'Official digital government education gateway for Town Municipal Corporation (TMC) Liaquatabad Town. Verified school directory, free Sindh textbooks, official circulars, and portal access.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  keywords: [
    'Liaquatabad Town',
    'TMC Karachi Education',
    'Town Municipal Corporation Liaquatabad',
    'Sindh Education Department',
    'Liaquatabad Schools Directory',
    'Government School Management System',
    'Sindh Textbooks PDF Download',
    'Liaquatabad Education Portal',
    'DDO Education Liaquatabad',
  ],
  authors: [{ name: 'Town Municipal Corporation (TMC) Liaquatabad' }],
  creator: 'Education Department Liaquatabad Town',
  publisher: 'Government of Sindh / TMC Liaquatabad',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${SITE_URL}/`,
    siteName: 'Edu Liaquatabad — TMC Education Department',
    title: 'Edu Liaquatabad — Public Education Gateway (TMC Liaquatabad)',
    description:
      'Official public education portal for government schools in Liaquatabad Town: verified school directory, public notices, curriculum guides, and digital portal access.',
    images: [
      {
        url: `${SITE_URL}/og-liaquatabad-dmc.jpg`,
        width: 1200,
        height: 630,
        alt: 'Edu Liaquatabad — Town Municipal Corporation (TMC) Education Department Public Gateway',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edu Liaquatabad — Public Education Gateway (TMC Liaquatabad)',
    description:
      'Official public education gateway for government schools in Liaquatabad Town: school directory, official circulars, and free Sindh textbooks.',
    images: [`${SITE_URL}/og-liaquatabad-dmc.jpg`],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GovernmentOrganization',
  name: 'Town Municipal Corporation (TMC) • Education Department Liaquatabad Town',
  alternateName: 'Education Department TMC Liaquatabad',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/official_logo.png`,
  department: {
    '@type': 'EducationalOrganization',
    name: 'Education Department Liaquatabad Town',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Liaquatabad Town',
      addressRegion: 'Karachi, Sindh',
      addressCountry: 'PK',
    },
  },
  sameAs: [
    'https://twitter.com/DMCLiaquatabad',
    'https://facebook.com/DMCLiaquatabadEducation',
  ],
};

export default async function RootLayout({ children }) {
  const townStats = await fetchTownStats();

  return (
    <html lang="en" className={`scroll-smooth ${interFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="font-sans antialiased flex flex-col min-h-screen" style={{ backgroundColor: '#F8FAF7', color: '#102033' }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:font-semibold focus:text-sm focus:text-white focus:shadow-lg"
          style={{ backgroundColor: '#1B3E20' }}
        >
          Skip to main content
        </a>

        {/* Dynamic Announcement Bar (Top) */}
        <AnnouncementBar
          initialAnnouncement={townStats.activeAnnouncement}
          initialHoliday={townStats.upcomingHoliday}
        />

        {/* Civic Sticky Navbar */}
        <CivicNavbar />

        {/* Page Content */}
        <main id="main-content" className="flex-1">{children}</main>

        {/* Official Civic Footer */}
        <CivicFooter totalSchools={townStats.metrics?.totalSchools ?? null} />
      </body>
    </html>
  );
}
