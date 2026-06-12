import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rahul-a-dev.vercel.app'),

  title: {
    default: 'Rahul A | Software Developer & ML Engineer',
    template: '%s | Rahul A',
  },

  description:
    'Rahul A is a Computer Science undergraduate specializing in Full Stack Development and Machine Learning. Experienced in Next.js, React, Firebase, CNNs, and Vision Transformers.',

  keywords: [
    'Rahul A',
    'Software Developer',
    'Full Stack Developer',
    'Machine Learning Engineer',
    'Next.js Portfolio',
    'React Developer',
    'AI Engineer',
    'Computer Science Student',
  ],

  authors: [{ name: 'Rahul A' }],
  creator: 'Rahul A',

  icons: {
    icon: '/my-photo.jpg',
  },

  openGraph: {
    title: 'Rahul A | Software Developer & ML Engineer',
    description:
      'Portfolio of Rahul A — Computer Science undergraduate working in Full Stack Development and Machine Learning.',
    url: 'https://rahul-a-dev.vercel.app',
    siteName: 'Rahul A Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rahul A Portfolio',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Rahul A | Software Developer & ML Engineer',
    description:
      'Computer Science undergraduate | Full Stack | Machine Learning | AI',
    images: ['/og-image.png'], 
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
