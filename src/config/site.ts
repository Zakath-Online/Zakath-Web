export const ORG_URL = 'https://github.com/Zakath-Online';

export const siteConfig = {
  name: 'Zakath Online',
  tagline: 'Transparent Zakat calculation and learning',
  description:
    'An open-source initiative building transparent, carefully reviewed tools for calculating and understanding Zakat.',
  /** Canonical public URL, used for canonical and Open Graph URLs. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://zakath.online',
  docsUrl: 'https://docs.zakath.online',
  /**
   * The signed-in app (Zakath-App). Links to it appear only when this is set, so the site
   * never points at an app that is not live yet.
   */
  appUrl: process.env.NEXT_PUBLIC_APP_URL || undefined,
  /**
   * Firebase project for the launch waitlist (ADR 0012). Both values are public web config.
   * The waitlist and contact forms appear only when the project ID is set. Production builds
   * default to the production project; both values are public (the Firestore rules guard writes).
   * Local development leaves them unset unless .env says otherwise, so it never writes to production.
   */
  waitlist: {
    projectId:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
      (process.env.NODE_ENV === 'production' ? 'zakath-online-production' : undefined),
    apiKey:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
      (process.env.NODE_ENV === 'production'
        ? 'AIzaSyARZcvDmTEvfVC0uXfQ7zku7qNXXb8P-Wk'
        : undefined),
  },
  /** Name of the signed-in app. */
  appName: 'Hawl',
  /** BCP 47 language of the content: British English. */
  locale: 'en-GB',
  links: {
    github: ORG_URL,
    engine: `${ORG_URL}/Zakath-Engine`,
    methodologies: `${ORG_URL}/Zakath-Methodologies`,
    web: `${ORG_URL}/Zakath-Web`,
    docs: `${ORG_URL}/Zakath-Docs`,
    integrations: `${ORG_URL}/Zakath-Integrations`,
    community: `${ORG_URL}/.github`,
    discussions: `${ORG_URL}/.github/discussions`,
    contributing: `${ORG_URL}/.github/blob/main/CONTRIBUTING.md`,
    security: `${ORG_URL}/Zakath-Web/security/advisories/new`,
    reviewProcess: `${ORG_URL}/Zakath-Methodologies/blob/main/governance/review-process.md`,
  },
} as const;

export const mainNav = [
  { href: '/calculator', label: 'Calculator' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/learn', label: 'Learn' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
] as const;

export const footerNav = {
  Platform: [
    { href: '/calculator', label: 'Zakat calculator' },
    { href: '/methodology', label: 'Methodology' },
    { href: '/learn', label: 'Learn' },
    { href: '/faq', label: 'FAQ' },
  ],
  Project: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: ORG_URL, label: 'GitHub' },
  ],
  Legal: [
    { href: '/legal/privacy', label: 'Privacy policy' },
    { href: '/legal/terms', label: 'Terms of use' },
  ],
} as const;
