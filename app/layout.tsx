import type { Metadata } from 'next';
import StructuredData from './components/StructuredData';
import '../src/index.css';

declare module 'next' {
  export interface Metadata {
    [key: string]: any;
  }
}

export const metadata: Metadata = {
  metadataBase: new URL('https://kavyagrawal.dev'),
  title: 'Kavya Agrawal | Principal Full Stack Developer & B2B SaaS Architect India',
  description:
    'Kavya Agrawal is a principal full-stack developer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. He builds production-grade React/Next.js web apps, Flutter mobile apps, and distributed SaaS systems with Node.js, Python, and PostgreSQL.',
  keywords: [
    'Kavya Agrawal',
    'Kavya Agrawal',
    'Principal Full Stack Developer',
    'B2B SaaS Architect Kanpur',
    'VectorCyb developer',
    'React developer India',
    'Next.js 14 developer Kanpur',
    'Flutter developer India',
    'Best website developer in Kanpur',
    'Application developer in Kanpur',
  ],
  authors: [{ name: 'Kavya Agrawal', url: 'https://kavyagrawal.dev' }],
  creator: 'Kavya Agrawal',
  publisher: 'Kavya Agrawal',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://kavyagrawal.dev',
    title: 'Kavya Agrawal | Principal Full Stack Developer & B2B SaaS Architect India',
    description:
      'Kavya Agrawal is a principal full-stack developer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. He builds production-grade React/Next.js web apps, Flutter mobile apps, and distributed SaaS systems.',
    siteName: 'Kavya Agrawal Portfolio',
    images: [
      {
        url: 'https://kavyagrawal.dev/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Kavya Agrawal — Principal Full Stack Developer & B2B SaaS Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kavya Agrawal | Principal Full Stack Developer & B2B SaaS Architect India',
    description:
      'Kavya Agrawal is a principal full-stack developer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. He builds production-grade React/Next.js web apps, Flutter mobile apps, and distributed SaaS systems.',
    creator: '@kavyagrawal',
    images: ['https://kavyagrawal.dev/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://kavyagrawal.dev',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Technical Specification" />
        <StructuredData />
      </head>
      <body className="bg-[#0B0C10] text-[#F5F5F7] antialiased selection:bg-[#F5C518] selection:text-[#0B0C10]">
        {children}
      </body>
    </html>
  );
}
