import type { Metadata } from 'next'
import Script from 'next/script'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Maris Aesthetic Clinic | Brazilian Aesthetic Excellence · Jumeirah 1, Dubai',
  description:
    'The only Brazilian concept aesthetic clinic in the UAE. Founded by Mari Santos. DHA-licensed clinic in Jumeirah 1, Dubai. Face injectables, facials, semi-permanent makeup, laser, body treatments & more.',
  keywords:
    'aesthetic clinic dubai, Brazilian aesthetic clinic dubai, Maris Clinic, Mari Santos aesthetic, botox dubai, fillers dubai, semi-permanent makeup dubai, hydrafacial dubai, laser hair removal dubai, Jumeirah 1 aesthetic clinic, DHA licensed clinic',
  metadataBase: new URL('https://maris-clinic.vercel.app'),
  alternates: {
    canonical: 'https://maris-clinic.vercel.app',
  },
  openGraph: {
    title: 'Maris Aesthetic Clinic | Brazilian Concept · Jumeirah 1, Dubai',
    description:
      'Precision aesthetics inspired by Brazil, refined in Dubai. The only Brazilian concept aesthetic clinic in the UAE — founded by Mari Santos.',
    url: 'https://maris-clinic.vercel.app',
    siteName: 'Maris Aesthetic Clinic Dubai',
    images: [
      {
        url: 'https://maris-clinic.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Maris Aesthetic Clinic — Brazilian Aesthetic Excellence, Jumeirah 1 Dubai',
      },
    ],
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maris Aesthetic Clinic | Brazilian Concept · Jumeirah 1, Dubai',
    description:
      'The only Brazilian concept aesthetic clinic in the UAE. DHA-licensed. Founded by Mari Santos. Jumeirah 1, Dubai.',
    images: ['https://maris-clinic.vercel.app/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        {/* GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-PLACEHOLDER');
        `}</Script>
        {/* Inline SVG favicon */}
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='4' fill='%23C4845A'/><text x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' font-size='20' font-family='Georgia,serif' fill='%23FFFFFF'>M</text></svg>"
        />
      </head>
      <body className="font-sans bg-bg text-text-primary">{children}</body>
    </html>
  )
}
