import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '../components/providers';

export const metadata: Metadata = {
  title: {
    default: 'InvestCore — Build Your Investment Knowledge',
    template: '%s | InvestCore',
  },
  description:
    'InvestCore makes investing easier to understand with clear market insights, practical education, and tools for informed decisions.',
  keywords: ['investing', 'investment education', 'financial literacy', 'markets', 'portfolio basics'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'InvestCore',
    title: 'InvestCore — Build Your Investment Knowledge',
    description: 'Understand markets, explore investment concepts, and make more informed financial decisions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InvestCore — Your Visa. Simplified.',
    description: 'Understand markets, explore investment concepts, and make more informed financial decisions.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
