import { Metadata } from 'next';
import { site } from './site';

export const siteMetadata: Metadata = {
  title: {
    default: 'Abdul Ghaffar | Full Stack Developer',
    template: '%s | Abdul Ghaffar',
  },
  description:
    'Abdul Ghaffar is a Full Stack Developer in Pakistan building web applications, management systems, dashboards, automation tools and mobile apps with Next.js, React, Node.js, Prisma and PostgreSQL.',
  keywords: [
    'Abdul Ghaffar',
    'Full Stack Developer',
    'Web Developer',
    'Next.js Developer',
    'React Developer',
    'Node.js',
    'Prisma',
    'PostgreSQL',
    'Management Systems',
    'Dashboard Development',
    'Pakistan',
    'Portfolio',
  ],
  authors: [{ name: 'Abdul Ghaffar', url: 'https://github.com/abdulghaffarcode' }],
  creator: 'Abdul Ghaffar',
  metadataBase: new URL(site.url),
  icons: {
    icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Abdul Ghaffar | Full Stack Developer',
    description:
      'Practical web applications, management systems, automation tools and dashboards built with Next.js, React, Node.js, Prisma and PostgreSQL.',
    url: site.url,
    siteName: 'Abdul Ghaffar Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abdul Ghaffar | Full Stack Developer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Ghaffar | Full Stack Developer',
    description:
      'Practical web applications, management systems, automation tools and dashboards built with Next.js, React, Node.js, Prisma and PostgreSQL.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
