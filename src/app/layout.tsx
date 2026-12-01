import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Providers from './providers';
import DashboardLayout from '@/components/DashboardLayout';

export const metadata: Metadata = {
  title: 'Posts Dashboard',
  description: 'A responsive Next.js dashboard that lists and creates posts.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <body className='bg-slate-50 text-slate-900 antialiased'>
        <Providers>
          <DashboardLayout>{children}</DashboardLayout>
        </Providers>
      </body>
    </html>
  );
}
