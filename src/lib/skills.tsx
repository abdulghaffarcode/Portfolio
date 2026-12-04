import type { ComponentType, SVGProps } from 'react';
import type { IconType } from 'react-icons';
import {
  SiAmazonwebservices,
  SiAndroid,
  SiCloudinary,
  SiCss3,
  SiDrizzle,
  SiExpo,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiGoogledrive,
  SiGooglemaps,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiJetpackcompose,
  SiJsonwebtokens,
  SiKotlin,
  SiMapbox,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRender,
  SiResend,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTerraform,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiVite,
  SiZod,
  SiClaude,
  SiOpenai,
} from 'react-icons/si';

export type SkillIcon = IconType | ComponentType<SVGProps<SVGSVGElement>>;

export interface Skill {
  id: string;
  name: string;
  icon: SkillIcon;
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  technologies: Skill[];
}

export const AntigravityMark = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <ellipse cx="12" cy="12" rx="9.5" ry="3.4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    <circle cx="19.7" cy="10.4" r="1.3" fill="currentColor" />
  </svg>
);

export const LovableMark = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 20.3s-7.3-4.6-7.3-9.6C4.7 7.3 7 5 9.9 5c1.5 0 2.9.7 3.3 1.9.4-1.2 1.8-1.9 3.3-1.9 2.9 0 5.2 2.3 5.2 5.7 0 5-7.7 9.6-7.7 9.6Z" />
  </svg>
);

export const WASenderMark = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M4.5 6.5h15v10.5H8.2L4.5 20V6.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M8 10.5h8M8 13.5h5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18.5 6.5L21 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    technologies: [
      { id: 'react', name: 'React', icon: SiReact, color: '#61DAFB' },
      { id: 'nextjs', name: 'Next.js', icon: SiNextdotjs, color: '#F3EEE5' },
      { id: 'typescript', name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { id: 'tailwindcss', name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { id: 'tanstack-query', name: 'TanStack Query', icon: SiReactquery, color: '#FF4154' },
      { id: 'react-hook-form', name: 'React Hook Form', icon: SiReacthookform, color: '#EC5990' },
      { id: 'framer-motion', name: 'Framer Motion', icon: SiFramer, color: '#F3EEE5' },
      { id: 'gsap', name: 'GSAP', icon: SiGreensock, color: '#88CE02' },
      { id: 'threejs', name: 'Three.js / R3F', icon: SiThreedotjs, color: '#F3EEE5' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    technologies: [
      { id: 'nodejs', name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { id: 'express', name: 'Express', icon: SiExpress, color: '#F3EEE5' },
      { id: 'socketio', name: 'Socket.io', icon: SiSocketdotio, color: '#F3EEE5' },
      { id: 'rest-apis', name: 'REST APIs', icon: SiOpenapiinitiative, color: '#6BA539' },
      { id: 'jwt-sessions', name: 'JWT sessions', icon: SiJsonwebtokens, color: '#D63AFF' },
      { id: 'zod', name: 'Zod', icon: SiZod, color: '#3E67B1' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    technologies: [
      { id: 'typescript', name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { id: 'javascript', name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { id: 'kotlin', name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
      { id: 'html', name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { id: 'css', name: 'CSS', icon: SiCss3, color: '#1572B6' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & ORMs',
    technologies: [
      { id: 'postgresql', name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { id: 'prisma', name: 'Prisma', icon: SiPrisma, color: '#F3EEE5' },
      { id: 'drizzle', name: 'Drizzle ORM', icon: SiDrizzle, color: '#C5F74F' },
      { id: 'sqlite', name: 'SQLite', icon: SiSqlite, color: '#9CDCFE' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    technologies: [
      { id: 'expo', name: 'Expo', icon: SiExpo, color: '#F3EEE5' },
      { id: 'react-native', name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { id: 'android', name: 'Android', icon: SiAndroid, color: '#34A853' },
      { id: 'kotlin', name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
      { id: 'jetpack-compose', name: 'Jetpack Compose', icon: SiJetpackcompose, color: '#4285F4' },
    ],
  },
  {
    id: 'integrations',
    title: 'APIs & Integrations',
    technologies: [
      { id: 'socketio', name: 'Socket.io', icon: SiSocketdotio, color: '#F3EEE5' },
      { id: 'google-drive-api', name: 'Google Drive API', icon: SiGoogledrive, color: '#FFBA00' },
      { id: 'cloudinary', name: 'Cloudinary', icon: SiCloudinary, color: '#3448C5' },
      { id: 'mapbox', name: 'Mapbox GL', icon: SiMapbox, color: '#F3EEE5' },
      { id: 'google-maps', name: 'Google Maps', icon: SiGooglemaps, color: '#4285F4' },
      { id: 'wasender-api', name: 'WASender API', icon: WASenderMark, color: '#25D366' },
      { id: 'resend', name: 'Resend', icon: SiResend, color: '#F3EEE5' },
    ],
  },
  {
    id: 'ai',
    title: 'AI Tools',
    technologies: [
      { id: 'claude', name: 'Claude', icon: SiClaude, color: '#C96442' },
      { id: 'antigravity', name: 'Antigravity', icon: AntigravityMark, color: '#4285F4' },
      { id: 'codex', name: 'Codex', icon: SiOpenai, color: '#10A37F' },
      { id: 'lovable', name: 'Lovable', icon: LovableMark, color: '#FF5C8A' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Infrastructure',
    technologies: [
      { id: 'git', name: 'Git', icon: SiGit, color: '#F05032' },
      { id: 'github', name: 'GitHub', icon: SiGithub, color: '#F3EEE5' },
      { id: 'vercel', name: 'Vercel', icon: SiVercel, color: '#F3EEE5' },
      { id: 'render', name: 'Render', icon: SiRender, color: '#46E3B7' },
      { id: 'aws', name: 'AWS', icon: SiAmazonwebservices, color: '#FF9900' },
      { id: 'terraform', name: 'Terraform', icon: SiTerraform, color: '#7B42BC' },
      { id: 'vite', name: 'Vite', icon: SiVite, color: '#646CFF' },
      { id: 'vitest', name: 'Vitest', icon: SiVitest, color: '#6DAE54' },
    ],
  },
];
