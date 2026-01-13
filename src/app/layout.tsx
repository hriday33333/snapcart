import type { Metadata } from 'next';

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
      <body>{children}</body>
    </html>
  );
}
