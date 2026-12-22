import { cn } from 'cn';
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';

import { BackToTop } from '@/components/layout/back-to-top/back-to-top';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar/navbar';
import { Toaster } from '@/components/ui/toast';
import appConfig from '@/config/app-config';

import './globals.css';
import { Providers } from './providers';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
});

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'id' }];
}

export const metadata: Metadata = {
  title: `${appConfig.brand.name}`,
  description: 'Portfolio website and blogs',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn('font-sans', geist.variable)}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
