import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import '@fontsource-variable/figtree';
import '@fontsource/marcellus';
import './globals.css';
import {Footer} from '@/components/Footer';
import {TabBar} from '@/components/TabBar';
import {Toast} from '@/components/Toast';
import {TopBar} from '@/components/TopBar';
import {BOUTIQUE, WINDOW_PHOTO} from '@/data/boutique';
import {StoreProvider} from '@/lib/store';

const description =
  'Discover sarees, suits, gowns and Indo-Western wear at Designer Villa – Collection & Boutique in Tilak Nagar, New Delhi. Call or chat on WhatsApp to enquire.';

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live address so shared links show a picture
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Designer Villa | Sarees, Suits and Gowns in Tilak Nagar',
    template: '%s | Designer Villa, Tilak Nagar',
  },
  description,
  openGraph: {type: 'website', siteName: BOUTIQUE.fullName, images: [WINDOW_PHOTO.src.src]},
  appleWebApp: {capable: true, title: BOUTIQUE.brandName, statusBarStyle: 'black-translucent'},
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#141826',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: BOUTIQUE.fullName,
  telephone: '+91-96676-69314',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Tilak Nagar Makan Complex, Mall Rd, opposite Shree and Cantabil, Old Market, Central Market, Tilak Nagar',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110018',
    addressCountry: 'IN',
  },
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}} />
        <StoreProvider>
          <TopBar />
          {children}
          <Footer />
          <TabBar />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
