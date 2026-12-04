export const site = {
  name: 'Abdul Ghaffar',
  firstName: 'Abdul',
  lastName: 'Ghaffar',
  handle: 'abdulghaffarcode',
  brand: 'abdulghaffar',
  /**
   * Placeholder: replace with your own domain or deployment URL.
   * It is used for canonical URLs, sitemap and Open Graph metadata.
   */
  url: 'https://abdulghaffarcode.vercel.app',
  location: 'Pakistan',
  timeZone: 'Asia/Karachi',
  timeZoneLabel: 'PKT',
  tagline: 'Full Stack Developer building practical software that solves real problems.',
  roles: [
    'Full Stack Developer',
    'React & Next.js Developer',
    'Systems & Dashboards',
    'Automation & Integrations',
  ],
  whatsapp: {
    display: '+92 337 309 6516',
    href: 'https://wa.me/923373096516',
  },
  resume: {
    href: '/resume/Abdul-Ghaffar-Resume.pdf',
    fileName: 'Abdul-Ghaffar-Resume.pdf',
  },
} as const;

export type SocialKey =
  | 'github'
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'whatsapp';

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
}

export const socials: Record<SocialKey, SocialLink> = {
  github: {
    key: 'github',
    label: 'GitHub',
    handle: '@abdulghaffarcode',
    href: 'https://github.com/abdulghaffarcode',
  },
  linkedin: {
    key: 'linkedin',
    label: 'LinkedIn',
    handle: 'abdulghaffarcode',
    href: 'https://www.linkedin.com/in/abdulghaffarcode/',
  },
  instagram: {
    key: 'instagram',
    label: 'Instagram',
    handle: '@abdulghaffarcode',
    href: 'https://www.instagram.com/abdulghaffarcode/',
  },
  facebook: {
    key: 'facebook',
    label: 'Facebook',
    handle: 'abdulghaffarcode',
    href: 'https://www.facebook.com/abdulghaffarcode',
  },
  tiktok: {
    key: 'tiktok',
    label: 'TikTok',
    handle: '@abdulghaffarcode',
    href: 'https://www.tiktok.com/@abdulghaffarcode',
  },
  whatsapp: {
    key: 'whatsapp',
    label: 'WhatsApp',
    handle: '+92 337 309 6516',
    href: 'https://wa.me/923373096516',
  },
};

export const socialList: SocialLink[] = [
  socials.github,
  socials.linkedin,
  socials.whatsapp,
  socials.instagram,
  socials.facebook,
  socials.tiktok,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Connect', href: '/#connect' },
  { name: 'Contact', href: '/#contact' },
] as const;
