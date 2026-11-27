import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { siteConfig, withBasePath } from '@/config/site.config';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${siteConfig.appName} — Launching Soon`,
  description:
    'Minomeet AI is launching soon. A privacy-first desktop meeting assistant that records audio, transcribes on-device, and generates Minutes of Meeting with no meeting bots.',
  icons: {
    icon: withBasePath('/favicon.ico'),
    apple: withBasePath('/apple-touch-icon.png'),
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.appName,
    title: `${siteConfig.appName} — Launching Soon`,
    description:
      'Meetings in. Minutes out. Privacy-first desktop meeting assistant launching soon for macOS.',
    url: `${siteConfig.siteUrl}${siteConfig.basePath}/`,
    images: [
      {
        url: withBasePath('/og-image.png'),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} — Launching Soon`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.appName} — Launching Soon`,
    description:
      'Meetings in. Minutes out. Privacy-first desktop meeting assistant launching soon for macOS.',
    images: [withBasePath('/og-image.png')],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink-primary antialiased selection:bg-brand-100 selection:text-brand-900">
        {children}
      </body>
    </html>
  );
}
