import type { Metadata } from 'next';
import './globals.css';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import PageLoader from '@/components/PageLoader';
import ScrollProgress from '@/components/ScrollProgress';
import WhatsApp from '@/components/WhatsApp';
import LiveChat from '@/components/LiveChat';
import CookieConsent from '@/components/CookieConsent';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'AP Technologies | Building Powerful Digital Solutions',
  description: 'Premium software development company helping startups, SMEs, and enterprises build fast, scalable, secure, and beautiful digital products.',
  keywords: 'Software development, Next.js developer, SaaS platform, Mobile application, Enterprise software, AI integrations, Custom CRM/ERP, Web design',
  authors: [{ name: 'AP Technologies' }],
  openGraph: {
    title: 'AP Technologies | Premium Software Development',
    description: 'We design and develop custom websites, SaaS platforms, AI systems, and enterprise tools that drive business value.',
    url: 'https://aptech.com',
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
      className="dark antialiased scroll-smooth"
    >
      <body className="bg-[#050505] text-[#f3f4f6] overflow-x-hidden">
        {/* Core Layout Enhancements */}
        <PageLoader />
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
