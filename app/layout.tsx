import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const siteUrl = 'https://grandcafeproductions.com';
const siteName = 'Grandcafe Productions';
const siteDescription =
  'Grandcafe Productions builds custom business platforms, CRM systems, WhatsApp API integrations, automation tools, and digital marketing solutions that help companies grow.';
const siteImage = '/image.png';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Business Technology Solutions`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'Grandcafe Productions',
    'business technology solutions',
    'custom business software',
    'CRM platform',
    'WhatsApp API integration',
    'business automation',
    'communication platform',
    'digital marketing',
    'enterprise software',
    'workflow automation',
    'business management system',
    'customer relationship management',
    'business process automation',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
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
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: `${siteName} | Business Technology Solutions`,
    description: siteDescription,
    images: [
      {
        url: siteImage,
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | Business Technology Solutions`,
    description: siteDescription,
    images: [siteImage],
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'en-US': siteUrl,
    },
  },
  icons: {
    icon: [{ url: '/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png', type: 'image/png' }],
    shortcut: '/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png',
    apple: '/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: siteName,
              url: siteUrl,
              logo: `${siteUrl}/ChatGPT_Image_Jul_1,_2026,_07_57_27_PM.png`,
              description: siteDescription,
              email: 'info@grandcafeproductions.com',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-94464-64195',
                contactType: 'customer service',
                email: 'info@grandcafeproductions.com',
              },
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'IN',
              },
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        <Navbar />
        <main className="relative z-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
