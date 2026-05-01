import type { Metadata } from 'next';
import { DM_Sans, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/lib/providers';
import { ToastProvider } from '@/lib/hooks/use-toast';
import { AppLayout } from '@/components/layout/app-layout';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'hookd — Cast. Bite. Qualify. Reach.',
  description: 'AI-powered lead generation pipeline',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full flex overflow-hidden">
        <Providers>
          <ToastProvider>
            <AppLayout>{children}</AppLayout>
          </ToastProvider>
        </Providers>
      </body>
    </html>
  );
}
