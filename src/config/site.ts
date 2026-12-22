// One place for identity, links and integrations. Edit here; every page reads from it.
export const SITE = {
  name: 'Apurva Raj',
  title: 'Apurva Raj — Technology Leader, AI & Agentic Systems',
  description:
    'Apurva Raj, technology leader and former Co-Founder & CTO of FidelFolio Investments: 13+ years building enterprise platforms and AI systems across agentic AI, fintech, blockchain and data.',
  role: 'Technology leader · ex-Co-Founder & CTO, FidelFolio',
  availability: 'Available for remote CTO / VP Engineering roles and consulting · open to relocation',
  proof: '13 years: CTO of a SEBI-registered fintech, blockchain insurance for Berkshire Hathaway, public-health apps for the Government of Bihar.',
  headline: 'Building Intelligent Systems. Engineering Scalable Products.',
  supporting:
    '13+ years of engineering experience, building enterprise platforms and intelligent systems at the intersection of software, AI, data, and technology.',
  positioning: ['Technology Leader', 'AI & Agentic Systems', 'Enterprise Architecture'],
  location: 'Bengaluru, India',
  email: 'apurva_2306res06@iitp.ac.in',
  links: {
    linkedin: 'https://www.linkedin.com/in/apurva-raj-b3918b24/',
    github: 'https://github.com/apurvaRaj',
    toptal: 'https://www.toptal.com/developers/resume/apurva-raj#M5pLDl',
  },
  locale: 'en_IN',
};

// Integrations stay off until an ID is set as a build-time environment variable
// (GitHub: Settings → Secrets and variables → Actions → Variables).
export const INTEGRATIONS = {
  ga4: import.meta.env.PUBLIC_GA4_ID || '',
  googleVerification: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  bingVerification: import.meta.env.PUBLIC_BING_SITE_VERIFICATION || '',
};

export const NAV = [
  { href: '/projects/', label: 'Work' },
  { href: '/experience/', label: 'Experience' },
  { href: '/learning/', label: 'Learning' },
  { href: '/about/', label: 'About' },
];
