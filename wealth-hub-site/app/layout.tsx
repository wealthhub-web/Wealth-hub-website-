import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wealth Hub | Technology & Digital Solutions',
  description: 'Technology, digital growth solutions and wellness resources from Wealth Hub.',
  icons: {
    icon: '/wealth-hub-logo.png',
    shortcut: '/wealth-hub-logo.png',
    apple: '/wealth-hub-logo.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
