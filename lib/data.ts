export const siteConfig = {
  name: 'Md Arif Hossain',
  title: 'Mobile Software Engineer — Flutter & Android',
  tagline:
    'Flutter & Android engineer with 4+ years of shipping production apps — from a 500K-download vehicle tracker to AI-powered nutrition and speaking coaches. I own the app end to end, backend included.',
  email: 'arif.dev24@gmail.com',
  phone: '+880 1701585073',
  phoneHref: '+8801701585073',
  location: 'Dhaka, Bangladesh',
  availability: 'Open to roles across Europe · EU Blue Card',
  github: 'https://github.com/md-arif-hossainn',
  linkedin: 'https://www.linkedin.com/in/md-arif-hossainn/',
  /** General-purpose CV. */
  cvPath: '/Md_Arif_Hossain_CV.pdf',
  /** CV with the Europe relocation line. */
  cvEuropePath: '/Md_Arif_Hossain_CV_Europe.pdf',
  url: 'https://mdarifhossain.vercel.app',
} as const;

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Relocation', href: '#europe' },
] as const;

export const stats = [
  { value: '4+', label: 'Years building mobile apps' },
  { value: '10+', label: 'Apps shipped to both stores' },
  { value: '700K+', label: 'Combined downloads' },
  { value: '4.5★', label: 'Top store rating (Deen)' },
];

export type StoreLink = { label: string; href: string };

export type FeaturedProject = {
  name: string;
  tagline: string;
  badge: string;
  description: string;
  tech: string[];
  links: StoreLink[];
  /** Banner background. */
  banner: string;
  /** Glossy app-icon fill. */
  icon: string;
  iconGlyph: 'clock' | 'mic';
  /** Subtitle color on the banner. */
  taglineColor: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'DailyCal AI',
    tagline: 'Snap a meal, get the macros.',
    badge: 'AI · Full stack',
    description:
      'AI nutrition tracker: photograph a meal to get calories and macros, with diet plans, water and exercise logging, Apple Health sync, meal-reminder notifications and RevenueCat subscriptions. Built end to end, including the NestJS + Supabase backend.',
    tech: ['Flutter', 'Bloc', 'Clean Architecture', 'NestJS', 'Supabase', 'RevenueCat'],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.dailycalai.app',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/ie/app/daily-cal-track-your-bites/id6745953709',
      },
    ],
    banner:
      'radial-gradient(80% 120% at 85% 10%, #6EE7B7 0%, rgba(110,231,183,0) 55%), linear-gradient(135deg, #022C22, #065F46 55%, #10B981)',
    icon: 'linear-gradient(160deg, #6EE7B7, #059669 60%, #047857)',
    iconGlyph: 'clock',
    taglineColor: '#D1FAE5',
  },
  {
    name: 'FluentAI',
    tagline: 'Speak English with confidence.',
    badge: 'Voice AI · Full stack',
    description:
      'Voice-first AI speaking coach: roleplay, debate and daily missions, scored on pronunciation, fluency, grammar and vocabulary. Daily practice notifications, localized in English, Bengali and Portuguese, with RevenueCat subscriptions. Owned the app and its NestJS API on Supabase, deployed to Vercel.',
    tech: [
      'Flutter',
      'Bloc',
      'Clean Architecture',
      'Speech-to-text',
      'NestJS',
      'Supabase',
      'RevenueCat',
    ],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.atmlabs.fluentai',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/app/fluentai-learn-english-with-ai/id6759645526',
      },
    ],
    banner:
      'radial-gradient(80% 120% at 85% 10%, #F0ABFC 0%, rgba(240,171,252,0) 55%), linear-gradient(135deg, #1E0538, #6B21A8 55%, #C026D3)',
    icon: 'linear-gradient(160deg, #F0ABFC, #A855F7 55%, #7E22CE)',
    iconGlyph: 'mic',
    taglineColor: '#F5D0FE',
  },
];

export type Project = {
  name: string;
  mark: string;
  badge: string;
  description: string;
  tech: string;
  links: StoreLink[];
  /** Glossy app-icon fill and its colored shadow. */
  tile: string;
  tileShadow: string;
};

export const projects: Project[] = [
  {
    name: 'Vehicle Tracking Apps',
    mark: 'VT',
    badge: '500K+ · 4.1★',
    description:
      'GP VTS, M2M Vehicle Tracker and Nexdecade VTS: real-time GPS fleet tracking, remote engine blocking, geo-fence and over-speed alerts, and trip, fuel and expense reports.',
    tech: 'Flutter · Riverpod · Google Maps',
    links: [
      {
        label: 'GP VTS',
        href: 'https://play.google.com/store/apps/details?id=com.grameenphone.vts',
      },
      { label: 'M2M', href: 'https://play.google.com/store/apps/details?id=com.m2mbd.vts' },
      {
        label: 'Nexdecade',
        href: 'https://play.google.com/store/apps/details?id=com.nexdecade.vts',
      },
    ],
    tile: 'linear-gradient(160deg, #93C5FD, #2563EB 55%, #1D4ED8)',
    tileShadow: 'rgba(37,99,235,0.35)',
  },
  {
    name: 'Deen',
    mark: 'De',
    badge: '100K+ · 4.5★',
    description:
      'Prayer times with alerts, Quran audio and translations and a Qibla compass, localized in English, Arabic (right-to-left) and Bangla.',
    tech: 'Flutter · Localization · In-app purchase',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=tech.nagorik.deen',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/ie/app/deen-pro-quran-prayer-athan/id6450675915',
      },
    ],
    tile: 'linear-gradient(160deg, #5EEAD4, #0D9488 55%, #0F766E)',
    tileShadow: 'rgba(13,148,136,0.35)',
  },
  {
    name: 'Jeeto',
    mark: 'Je',
    badge: '100K+',
    description:
      'Competitive quiz platform with live daily quizzes, tournaments and friend challenges across 30+ categories and 250+ topics.',
    tech: 'Flutter · Clean Architecture · Firebase',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=tech.nagorik.jeeto',
      },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/jeeto/id1642685295' },
    ],
    tile: 'linear-gradient(160deg, #C4B5FD, #7C3AED 55%, #6D28D9)',
    tileShadow: 'rgba(124,58,237,0.35)',
  },
  {
    name: 'Deal Finder',
    mark: 'DF',
    badge: '10K+',
    description:
      'Nationwide deals across travel, hotels, dining, fashion and electronics, with bKash mobile payments and Robi telecom integrations.',
    tech: 'Flutter · Clean Architecture',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=bd.com.dealfinder.deals',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/dealfinder-offer-discount/id6504609108',
      },
    ],
    tile: 'linear-gradient(160deg, #FDBA74, #EA580C 55%, #C2410C)',
    tileShadow: 'rgba(234,88,12,0.35)',
  },
];

export const about =
  "I'm a Software Engineer II at Nagorik Technologies, leading mobile work end to end. Before that I rebuilt Bangladesh's leading vehicle tracking app at Nexdecade. I care about the unglamorous parts that keep apps alive at scale: clean architecture, secure payments and code that the next developer can read.";

export const relocation = [
  'Open to Germany and all of Europe',
  'EU Blue Card route',
  'English: fluent',
  'Remote interviews welcome',
];

export const experience = [
  {
    company: 'Nagorik Technologies',
    location: 'Dhaka',
    role: 'Software Engineer II',
    period: 'Feb 2025 – Present',
    current: true,
    points: [
      'Lead mobile development end to end on 10+ Flutter apps, from architecture to Play Store and App Store release.',
      'Migrated legacy apps to current Flutter stacks and Clean Architecture, improving stability and reducing crashes.',
      'Built secure bKash and international payment and subscription flows.',
    ],
  },
  {
    company: 'Nexdecade Technology',
    location: 'Dhaka',
    role: 'Jr. Flutter Developer',
    period: 'Aug 2023 – Jan 2025',
    current: false,
    points: [
      'Rebuilt the GP VTS vehicle tracking app from scratch in Flutter with Riverpod; it now has 500K+ downloads.',
      'Raised user satisfaction scores by 15% with a new UI built alongside product and design.',
      'Integrated third-party services that lifted customer engagement by 30% in four months.',
    ],
  },
  {
    company: 'Dynamic Megasoft',
    location: 'Dhaka',
    role: 'Software Developer',
    period: 'Oct 2022 – Jul 2023',
    current: false,
    points: [
      'Built an NGO management app in Kotlin (MVVM, Retrofit, Coroutines) for loans, installments, branches and staff.',
      'Designed the data layer of a multi-module Android app for faster create, update and fetch operations.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Mobile',
    color: '#10B981',
    skills: ['Flutter', 'Dart', 'Kotlin', 'Android SDK', 'Java', 'Platform Channels', 'Isolates'],
  },
  {
    title: 'Architecture & state',
    color: '#8B5CF6',
    skills: ['Clean Architecture', 'MVVM', 'SOLID', 'Bloc / Cubit', 'Riverpod', 'GetX', 'Coroutines'],
  },
  {
    title: 'Backend & web',
    color: '#3B82F6',
    skills: ['NestJS', 'Supabase', 'PostgreSQL', 'REST APIs', 'Vercel', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Product & delivery',
    color: '#F59E0B',
    skills: [
      'RevenueCat',
      'bKash & payments',
      'Push notifications',
      'Google Maps',
      'Firebase',
      'Testing',
      'CI/CD',
    ],
  },
];

export const education = {
  title: 'BSc in Computer Science and Engineering',
  org: 'Daffodil International University',
  period: '2018 – 2022',
  detail:
    'CGPA 3.54 / 4.00 · 50% academic excellence waiver held every semester · Mobile Application Development certification (SEIP)',
};

export const volunteering = {
  title: 'Executive Member, DIU Voluntary Service Club',
  period: '2021 – 2022',
  detail:
    'Planned campus volunteer initiatives, community outreach and student events. Certificate of Appreciation, 2021–2022 term.',
};
