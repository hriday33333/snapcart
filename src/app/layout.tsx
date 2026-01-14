import type { Metadata } from 'next';

import Provider from '@/Provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'SnapCart | 10 minute grocery delivery',
  description: '10 minute grocery delivery service',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="w-full min-h-screen bg-linear-to-b from-green-100 to-white">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
