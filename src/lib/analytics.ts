/**
 * Google Analytics 4, used only after the visitor accepts it. The measurement ID is public.
 * It only runs on the live addresses, so development, previews and tests send nothing.
 * Only the page address, without its query or fragment, and the name of a sent form leave the site,
 * never calculator entries or what is typed into a form.
 */
const GA_ID = 'G-DDWRXMV228';
const LIVE_HOSTS = ['zakath.online', 'www.zakath.online'];
const STORAGE_KEY = 'zakath-analytics-consent';

export type Consent = 'unset' | 'granted' | 'denied';

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag } & Record<
    `ga-disable-${string}`,
    boolean | undefined
  >;

const listeners = new Set<() => void>();

/** The saved choice. When storage is blocked the choice cannot be kept, so it counts as declined. */
export function readConsent(): Consent {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'granted' || saved === 'denied' ? saved : 'unset';
  } catch {
    return 'denied';
  }
}

export function saveConsent(choice: 'granted' | 'denied'): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage is blocked: readConsent already reports "denied".
  }
  if (choice === 'denied') stopAnalytics();
  listeners.forEach((notify) => notify());
}

export function subscribeToConsent(notify: () => void): () => void {
  listeners.add(notify);
  window.addEventListener('storage', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', notify);
  };
}

const pageLocation = (path: string) => `${window.location.origin}${path}`;

/** Counts a page. The first call loads Google Analytics, which counts that page itself. */
export function trackPageView(path: string): void {
  const w = window as unknown as AnalyticsWindow;
  if (!LIVE_HOSTS.includes(w.location.hostname)) return;
  w[`ga-disable-${GA_ID}`] = false;

  if (w.gtag) {
    w.gtag('set', { page_location: pageLocation(path) });
    w.gtag('event', 'page_view', { page_title: document.title });
    return;
  }

  const dataLayer = (w.dataLayer ??= []);
  w.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('set', { page_location: pageLocation(path) });
  // No advertising features.
  w.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Stops sending and deletes the Google Analytics cookies. */
function stopAnalytics(): void {
  (window as unknown as AnalyticsWindow)[`ga-disable-${GA_ID}`] = true;
  const root = window.location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0] ?? '';
    if (!name.startsWith('_ga')) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${root}`;
  }
}

/** Counts a form that was really sent. Only the form's name leaves the site, never its contents. */
export function trackLead(formName: 'Contact' | 'Waitlist'): void {
  (window as unknown as AnalyticsWindow).gtag?.('event', 'generate_lead', { form_name: formName });
}

/** Ahrefs Web Analytics. The key is public. */
const VISIT_COUNTER = 'https://analytics.ahrefs.com/analytics.js';
const VISIT_COUNTER_KEY = 'BziNvUgt9T1inHq+x2n62w';

/**
 * Counts visits for everyone, whatever they choose in the banner: it sets no cookies and stores
 * nothing in the browser. It follows later page changes by itself. Safe to call more than once.
 */
export function startVisitCounter(): void {
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;
  if (document.querySelector(`script[src="${VISIT_COUNTER}"]`)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = VISIT_COUNTER;
  script.dataset.key = VISIT_COUNTER_KEY;
  document.head.appendChild(script);
}
