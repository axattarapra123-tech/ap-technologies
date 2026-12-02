import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/seo';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import WhatsApp from '@/components/WhatsApp';
import LiveChat from '@/components/LiveChat';
import CookieConsent from '@/components/CookieConsent';
import SmoothScroll from '@/components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'AP Technologies | Building Powerful Digital Solutions',
  description: 'Premium software development company helping startups, SMEs, and enterprises build fast, scalable, secure, and beautiful digital products.',
  keywords: 'Software development, Next.js developer, SaaS platform, Mobile application, Enterprise software, AI integrations, Custom CRM/ERP, Web design',
  authors: [{ name: 'AP Technologies' }],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: 'AP Technologies | Premium Software Development',
    description: 'We design and develop custom websites, SaaS platforms, AI systems, and enterprise tools that drive business value.',
    url: `${SITE_URL}/`,
    siteName: 'AP Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AP Technologies | Premium Software Development',
    description: 'We design and develop custom websites, SaaS platforms, AI systems, and enterprise tools.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark antialiased scroll-smooth`}
    >
      <body className="bg-[#050505] text-[#f3f4f6] overflow-x-hidden">
        {/* Core Layout Enhancements */}
        <ScrollProgress />
        <CustomCursor />
        <WhatsApp />
        <LiveChat />
        <CookieConsent />
        
        {/* Ambient Noise Texture Background */}
        <div className="noise-bg" />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Page content */}
        <SmoothScroll>
          <main className="flex-1 pt-24">
            {children}
          </main>
        </SmoothScroll>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
