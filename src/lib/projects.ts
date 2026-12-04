export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

/**
 * Verified against the public repositories at github.com/abdulghaffarcode.
 * Descriptions are limited to functionality visible in the source, README
 * files and package manifests. No screenshots are bundled because none were
 * supplied, so the interface renders designed covers instead of fabricated UI.
 */
const projects: Project[] = [
  {
    id: 1,
    slug: 'liaise',
    title: 'Liaise Shop Ledger',
    type: 'Offline-first Mobile Ledger',
    role: 'Mobile & Full Stack Developer',
    tech: [
      'React Native',
      'Expo Router',
      'TypeScript',
      'Drizzle ORM',
      'SQLite',
      'Zustand',
      'React Hook Form',
      'Zod',
    ],
    description:
      'A daily sales and credit ledger for small shops. Shopkeepers record entries, customer payments and expenses on the phone, and the reports screen turns those entries into daily, monthly and per-customer totals.',
    overview:
      'Liaise is an Expo application built around the day-to-day record keeping of a small shop. Instead of a paper register, each sale on credit, customer payment and shop expense is stored locally in SQLite through Drizzle ORM, so the ledger keeps working without a network connection. Dedicated tabs cover the dashboard, customers, daily entries, expenses and reports.',
    architecture:
      'The app uses Expo Router file-based routes with a tab layout for the main workspace and stacked form routes for adding customers, entries, payments and expenses. Drizzle ORM defines the typed schema on top of expo-sqlite, while Zustand holds client state and React Hook Form with Zod validates every form before it reaches the database. Reports are derived from the same local records, with separate daily, monthly, yearly, customer and expense views.',
    implementation:
      'Screens include a customer directory with balances, a daily entry form for sales and credit, a payment form, categorised expense entry and five report views. The project also contains a Vitest setup and typed data access, keeping queries and UI state separate as the schema grows.',
    stats: [
      { value: 'Offline', label: 'SQLite-first data layer' },
      { value: '5', label: 'Report views' },
      { value: 'Typed', label: 'Drizzle + Zod schema' },
    ],
    myRole: [
      'Designed the local-first data model for customers, ledger entries, payments and expenses using Drizzle ORM and expo-sqlite.',
      'Built the Expo Router navigation structure, including tab screens and dedicated form flows for each record type.',
      'Implemented validated forms with React Hook Form and Zod so incomplete or malformed ledger entries are rejected before storage.',
      'Created daily, monthly, yearly, customer and expense reports from the same local records.',
      'Added a Zustand store for shared client state and a Vitest setup for testing the data layer.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/Liaise_App',
    liveUrl: '',
  },
  {
    id: 2,
    slug: 'loom-monitor',
    title: 'Loom Data Monitoring System',
    type: 'Industrial Telemetry Dashboard',
    role: 'Frontend & Realtime Developer',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'WebSocket',
      'Recharts',
      'SQLite',
      'ESP32',
    ],
    description:
      'A factory-floor dashboard for monitoring industrial looms over a local network. Live telemetry from an ESP32 controller reaches every open screen over WebSocket, and the plant can keep running without internet access.',
    overview:
      'LDMS is a real-time monitoring system for weaving units. It presents a 48-loom status grid, plant-wide efficiency cards, short and long stop summaries, and a per-loom screen with article, beam, warp and weft identity. The README describes an offline-first design where fonts, assets and dependencies are bundled locally and no CDN calls are made at runtime.',
    architecture:
      'A React and TypeScript single-page app is served alongside a small Node server. The server reads live machine telemetry, keeps history in SQLite and broadcasts updates over WebSocket, while the browser subscribes through a dedicated useLiveData hook. The ESP32 controller sends structured payloads that are documented separately in the repository.',
    implementation:
      'The interface includes dashboard panels, a loom grid and cell components, a per-loom detail page, analytics, reporting, beam parameters, quality setup, device management, access control and application settings. Efficiency metrics, shift data and stop reasons are modelled as typed data, and the layout is built to stay readable on large factory displays.',
    stats: [
      { value: '48', label: 'Looms per grid' },
      { value: 'Live', label: 'WebSocket telemetry' },
      { value: 'Offline', label: 'No CDN at runtime' },
    ],
    myRole: [
      'Built the React dashboard with a 48-loom status grid and per-loom detail screens.',
      'Implemented the live data hook that consumes WebSocket telemetry and keeps the dashboard in sync.',
      'Created efficiency, short-stop and long-stop panels with Recharts analytics views.',
      'Developed configuration screens for beams, quality setups, devices, shifts and access control.',
      'Kept the application fully self-hosted, including fonts and assets, for offline factory networks.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/loom_monitor',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'school-management',
    title: 'School Management System',
    type: 'Multi-campus Administration Platform',
    role: 'Full Stack Developer',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Neon',
      'Socket.io',
      'Cloudinary',
    ],
    description:
      'A single-school, multi-campus management system with a Next.js front end and an Express API. Records are stored in PostgreSQL on Neon, and create, update and delete operations are pushed to connected clients through Socket.io.',
    overview:
      'The system is organised as a Next.js 16 front end on Vercel and an Express 5 API on Render. It covers multi-campus administration, with Prisma providing the data layer over PostgreSQL and Cloudinary handling uploaded files. Realtime events keep dashboards current when records change.',
    architecture:
      'The repository is split into a backend and a frontend workspace. The Express API owns routes, controllers, services and middleware, and Prisma defines the PostgreSQL schema. The Next.js app consumes the API and uses Socket.io to receive live create, update and delete events. Uploads are sent to Cloudinary rather than stored on the API server.',
    implementation:
      'The backend includes structured error handling, a health-checkable API surface and Prisma migrations. The frontend is deployed on Vercel with the API on Render; the README documents the split deployment and notes that the free Render instance can spin down after inactivity. Because the repository is documented as a private deployment, the portfolio links to the public mirror instead of exposing internal credentials.',
    stats: [
      { value: 'Multi-campus', label: 'Single-school scope' },
      { value: 'Realtime', label: 'Socket.io updates' },
      { value: 'Neon', label: 'Managed PostgreSQL' },
    ],
    myRole: [
      'Built the Next.js front end and connected it to a separate Express API deployment.',
      'Modelled school records in Prisma and managed migrations against PostgreSQL on Neon.',
      'Implemented Socket.io events so create, update and delete actions reach connected dashboards.',
      'Integrated Cloudinary for file uploads and kept storage outside the API process.',
      'Documented the split Vercel and Render deployment, including cold-start behaviour.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/School_Management',
    liveUrl: 'https://school-management-beta-smoky.vercel.app/',
  },
  {
    id: 4,
    slug: 'codemation',
    title: 'Codemation Studio Site',
    type: 'Agency Website & Delivery Infrastructure',
    role: 'Full Stack Developer',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Node.js',
      'Terraform',
      'AWS',
    ],
    description:
      'A digital studio website with service and project pages, a contact workflow that sends through the Express API, and cloud infrastructure described as code for deployment.',
    overview:
      'Codemation presents software, mobile, embedded and design work through a set of focused pages. The front end is a Vite and React single-page application with Tailwind CSS, and a small Express backend handles contact submissions and email templates. The repository also contains the delivery infrastructure rather than treating deployment as an afterthought.',
    architecture:
      'The frontend is organised into shared layout, navigation, footer and SEO components with separate home, about, services and projects pages. The backend exposes contact routes, a contact model, email templates and centralised error middleware. Infrastructure is described with Terraform for load balancing, auto scaling, IAM, KMS, CloudWatch and provisioning scripts.',
    implementation:
      'The site includes project and service detail pages, a contact form pipeline, SEO metadata, a sitemap and scroll-to-top behaviour. The infrastructure directory adds an autoscaling group, application load balancer, encrypted storage keys and monitoring alarms, showing the full path from page to production environment.',
    stats: [
      { value: '3', label: 'App tiers documented' },
      { value: 'IaC', label: 'Terraform infrastructure' },
      { value: 'SEO', label: 'Sitemap and metadata' },
    ],
    myRole: [
      'Built the React and Vite site with shared layout, navigation, SEO and scroll behaviour.',
      'Implemented the Express contact endpoint, email templates and centralised error handling.',
      'Created service and project pages backed by a consistent content structure.',
      'Wrote Terraform for the load balancer, autoscaling group, IAM, KMS and CloudWatch alarms.',
      'Added provisioning scripts for repeatable server setup.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/Codemation',
    liveUrl: '',
  },
  {
    id: 5,
    slug: 'class-recorder',
    title: 'Class Recorder Uploader',
    type: 'Android App & Google Drive Pipeline',
    role: 'Android Developer',
    tech: [
      'Kotlin',
      'Android',
      'Jetpack Compose',
      'Room',
      'WorkManager',
      'Google Drive API',
      'OAuth 2.0',
      'Expo Router',
      'TypeScript',
    ],
    description:
      'An Android app that collects class recordings and uploads them to a single Google Drive inbox. It handles Google authorisation, folder access, retryable upload work and a local history of what has already been sent.',
    overview:
      'The repository contains two deliverables. The native Android application is the functional product: a white, emoji-free interface built with Kotlin and Material 3 Compose that uses Room for local records, WorkManager for reliable background work, SAF folder access, Google Drive authorisation and resumable uploads. A separate Expo Router interface previews the flows with sample recordings.',
    architecture:
      'The Kotlin application keeps upload metadata in Room and schedules transfers with WorkManager, so an interrupted upload can resume instead of starting over. Google OAuth grants access to Drive, and the Storage Access Framework selects the destination folder. The Expo preview mirrors the search, filters, retry queue, details, pagination and settings screens with local sample data and no credentials.',
    implementation:
      'The Android project includes resumable uploads to Google Drive, a retry queue, recording details and settings. The preview is explicitly documented as non-authenticated: it does not contact Google or upload files. Keeping that boundary visible in the repository makes the demo safe to explore without real student recordings.',
    stats: [
      { value: 'Resumable', label: 'Drive upload protocol' },
      { value: 'Room', label: 'Local upload records' },
      { value: '2', label: 'Deliverables documented' },
    ],
    myRole: [
      'Built the Kotlin Android application with Material 3 Compose screens and a local Room database.',
      'Implemented Google Drive OAuth and resumable uploads to a chosen Drive folder.',
      'Scheduled upload work with WorkManager and added retry handling for interrupted transfers.',
      'Used the Storage Access Framework for folder selection and persisted recording metadata.',
      'Built the Expo Router preview with search, filters, queue state, details, history and settings using sample data.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/audio_Voice_app',
    liveUrl: '',
  },
  {
    id: 6,
    slug: 'kharcha-manager',
    title: 'Kharcha Manager',
    type: 'Mobile Expense & Loan Tracker',
    role: 'Mobile Developer',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      'Zustand',
      'AsyncStorage',
      'React Navigation',
    ],
    description:
      'A personal money manager for tracking daily expenses, loans and salary, with report screens that summarise where the month went.',
    overview:
      'Kharcha Manager is a React Native application built with Expo for keeping household and personal spending in one place. It covers expenses, loans, salary settings and reports, with a small navigation stack and a persistent local store so entries survive app restarts.',
    architecture:
      'The app uses React Navigation for a bottom-tab and stack layout, Zustand for central state, and AsyncStorage through the persist middleware so records remain on the device. TypeScript types describe expenses, loans and salary data, while shared helpers handle grouping and totals for the report screens.',
    implementation:
      'Screens include a home summary, add-expense form, add-loan form, salary setup, reports and settings. The visual layer uses Expo Linear Gradient and icon sets for a compact mobile interface, and the state layer keeps the ledger available offline without an account.',
    stats: [
      { value: 'Local', label: 'AsyncStorage persistence' },
      { value: '6', label: 'Core screens' },
      { value: 'Typed', label: 'Zustand + TypeScript' },
    ],
    myRole: [
      'Built the Expo and React Native interface for expenses, loans, salary and settings.',
      'Implemented a typed Zustand store with AsyncStorage persistence for offline records.',
      'Created report screens that group spending into useful summaries.',
      'Set up the bottom-tab and stack navigation structure.',
      'Added reusable theme tokens and formatting helpers for amounts and dates.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/kharcha-manager',
    liveUrl: '',
  },
  {
    id: 7,
    slug: 'tfss-commerce',
    title: 'TFSS E-Commerce',
    type: 'Safety Equipment Storefront',
    role: 'Full Stack Developer',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Tailwind CSS',
      'React Three Fiber',
      'Framer Motion',
      'Zod',
    ],
    description:
      'A database-driven storefront and admin dashboard for an industrial safety and PPE supplier, with a cinematic 3D front end and server-side validation on every mutation.',
    overview:
      'Total Fire & Safety Solution is a production-oriented commerce application built with the Next.js App Router. The catalogue, stock levels and admin dashboard are database-backed, while the storefront uses React Three Fiber and Framer Motion for a darker industrial presentation.',
    architecture:
      'Next.js 15 with React 19 and TypeScript serves the storefront and admin areas. Prisma models the PostgreSQL catalogue, and custom database sessions use bcrypt password hashes with SHA-256 token hashes. Zod validates server actions, and product imagery is handled through the Next.js image pipeline.',
    implementation:
      'The project includes a seeded catalogue, a storefront, an authenticated admin dashboard and order flows. The repository clearly labels the seed catalogue as fictional demonstration data and avoids fabricated certifications, awards, client logos or reviews. That distinction between real business details and sample products is kept in the interface.',
    stats: [
      { value: 'DB-driven', label: 'Catalogue and admin' },
      { value: '3D', label: 'React Three Fiber hero' },
      { value: 'Zod', label: 'Server action validation' },
    ],
    myRole: [
      'Built the Next.js App Router storefront and admin dashboard with TypeScript.',
      'Modelled the catalogue and orders in Prisma against PostgreSQL.',
      'Implemented custom database sessions with bcrypt hashes and hashed session tokens.',
      'Added Zod validation to server actions and protected admin routes.',
      'Created the React Three Fiber and Framer Motion presentation for the storefront.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/tfss-ecommerce',
    liveUrl: 'https://firesefaty.vercel.app/',
  },
  {
    id: 8,
    slug: 'findparlour',
    title: 'FindParlour',
    type: 'Beauty Booking Marketplace',
    role: 'Full Stack Developer',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Socket.io',
      'Mapbox GL',
      'Cloudinary',
      'TanStack Query',
      'Zustand',
    ],
    description:
      'A platform for discovering beauty parlours and booking appointments, with map-based discovery, real-time booking status and separate flows for customers and parlour owners.',
    overview:
      'FindParlour connects customers with nearby beauty parlours. The product covers discovery, owner onboarding, service listings, appointment booking and live booking or notification updates. It is deployed at findparlour.com.',
    architecture:
      'The front end is Next.js 16 with React 19, TypeScript and Tailwind CSS v4. TanStack Query handles server state, Zustand stores persisted client state, and React Hook Form with Zod validates forms. Mapbox GL provides the interactive map. The Express 5 API uses Prisma 7 with PostgreSQL, httpOnly JWT access and refresh cookies, Cloudinary for uploads, and Socket.io for live updates.',
    implementation:
      'The API is hardened with Helmet, CORS and rate limiting, and validates requests with Zod. The dashboard uses Recharts for admin reporting, while Radix UI primitives and Framer Motion provide the interaction layer. Owner and customer areas are separated by role, and booking status changes are pushed to the client instead of requiring a refresh.',
    stats: [
      { value: 'Live', label: 'findparlour.com' },
      { value: 'Mapbox', label: 'Location discovery' },
      { value: 'JWT', label: 'httpOnly cookie sessions' },
    ],
    myRole: [
      'Built the Next.js front end with search, parlour profiles and booking flows.',
      'Implemented the Express and Prisma API over PostgreSQL, including owner and customer roles.',
      'Added httpOnly JWT access and refresh cookie authentication with bcrypt password hashing.',
      'Integrated Mapbox GL for location-based parlour discovery.',
      'Implemented Socket.io updates for booking and notification status, plus Cloudinary uploads and Zod request validation.',
    ],
    images: [],
    hoverImage: '',
    github: 'https://github.com/abdulghaffarcode/parlourghar',
    liveUrl: 'https://findparlour.com',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
