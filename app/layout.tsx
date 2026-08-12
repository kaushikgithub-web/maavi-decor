import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { MoodboardProvider } from '@/lib/moodboard/MoodboardProvider';
import { MoodboardDrawer } from '@/components/moodboard/MoodboardDrawer';
import { SaveFlyDot } from '@/components/moodboard/SaveFlyDot';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Preloader } from '@/components/ui/Preloader';
import { Nav } from '@/components/nav/Nav';
import './globals.css';

/**
 * Cormorant Garamond at 300 is the single most important typographic decision
 * in this brand. At 400 it reads as a wedding invitation; at 300, very large,
 * it reads as Cabana. Italic is loaded for single-word emphasis inside headlines.
 */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://maavidecor.com'),
  title: {
    default: 'Maavi Decor — Curated Interiors for Modern Living',
    template: '%s · Maavi Decor',
  },
  description:
    'Objects made slowly, for rooms that are lived in. Ceramics, lighting, mirrors and decor accents, sourced and styled by Maavi, for homes across India.',
  openGraph: {
    type: 'website',
    siteName: 'Maavi Decor',
    locale: 'en_IN',
    title: 'Maavi Decor — Curated Interiors for Modern Living',
    description: 'Objects made slowly, for rooms that are lived in.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#051F20',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      // The inline script below strips `no-js` before hydration, which React
      // would otherwise report as a server/client attribute mismatch.
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} no-js`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js')`,
          }}
        />
      </head>
      <body className="bg-ink text-mist antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-[200] focus:bg-mist focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-ink"
        >
          Skip to content
        </a>

        {/* SmoothScrollProvider owns the scroll lock, so every overlay must sit
            inside it — otherwise each one manages `overflow` on its own and they
            fight over who unfreezes the page. */}
        <SmoothScrollProvider>
          <MoodboardProvider>
            <Preloader />
            <Nav />
            {children}
            <MoodboardDrawer />
            <SaveFlyDot />
          </MoodboardProvider>
        </SmoothScrollProvider>

        <CustomCursor />
      </body>
    </html>
  );
}
