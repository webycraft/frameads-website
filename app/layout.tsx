import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Frameads Photography — Something Beautiful Is Coming',
  description:
    'Frameads Photography captures honest moments and turns them into memories to keep. Our new experience is coming soon.',
  openGraph: {
    title: 'Frameads Photography',
    description: 'Capturing moments. Creating memories.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
