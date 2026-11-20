import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { siteConfig } from '@/lib/data';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Space Grotesk carries headings and big numbers; Inter does everything else.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const description =
  'Flutter & Android engineer with 4+ years shipping production apps — 10+ apps, 700K+ downloads, backends included. Open to relocation across Europe.';

/**
 * Runs before first paint so the correct theme is applied with no flash of the
 * wrong colors. The design is dark-first: visitors get dark unless they've
 * picked light with the toggle. Kept tiny and dependency-free on purpose.
 */
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':true;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Md Arif Hossain — Mobile Software Engineer',
    template: '%s | Md Arif Hossain',
  },
  description,
  keywords: [
    'Md Arif Hossain',
    'Flutter Developer',
    'Android Developer',
    'Mobile Engineer',
    'Dart',
    'Kotlin',
    'Riverpod',
    'Bloc',
    'Clean Architecture',
    'NestJS',
    'Supabase',
    'Europe',
    'Germany',
    'EU Blue Card',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: 'Md Arif Hossain — Mobile Software Engineer',
    description,
    siteName: 'Md Arif Hossain',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md Arif Hossain — Mobile Software Engineer',
    description,
  },
  // Icons and social images come from app/icon.svg, app/apple-icon.tsx and
  // app/opengraph-image.tsx via Next's file conventions.
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F6F8' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0C10' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: 'Mobile Software Engineer — Flutter & Android',
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phoneHref,
  url: siteConfig.url,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Daffodil International University',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Nagorik Technologies Ltd',
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      // The theme script mutates <html> before React hydrates.
      suppressHydrationWarning
      className={`dark ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
