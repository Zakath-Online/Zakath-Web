import type { Metadata } from 'next';
import Link from 'next/link';
import { AnalyticsChoice } from '@/components/common/AnalyticsConsent';
import { DraftLegalNotice } from '@/components/common/DraftLegalNotice';
import { PageHeader } from '@/components/common/PageHeader';
import { siteConfig } from '@/config/site';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/legal/privacy'),
  title: 'Privacy policy',
  description:
    'How Zakath Online handles your information: calculator entries, the waitlist, messages, cookies and analytics.',
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <DraftLegalNotice />
        <div className="prose-zo">
          <h2>Summary</h2>
          <p>
            We collect as little as possible. In the current preview, the information you enter in
            the calculator never leaves your device.
          </p>

          <h2>Calculator entries</h2>
          <p>
            Amounts and descriptions you enter are processed by code running in your browser. They
            are not sent to our servers, not stored by us and not shared with anyone. They are
            discarded when you reload or leave the page.
          </p>

          <h2>Accounts</h2>
          <p>
            This website has no accounts, sign-in or saved calculations. A separate app at
            app.zakath.online, when it launches, lets people who choose to create an account keep
            their records from year to year. If you use it:
          </p>
          <ul>
            <li>
              We store your name, email address, country, currency, Zakat year date, the things you
              record, your review answers, saved results and payments. You can sign in with Google,
              in which case Google tells us your name and email address.
            </li>
            <li>
              Financial values are encrypted with a key unique to you before they are stored. We
              hold the key that unlocks it, so we could technically read them, but we do not look at
              them and never use them for anything except showing them to you.
            </li>
            <li>
              Calculations still run in your browser. We send you emails only to confirm your
              address, reset your password and, if you leave them on, remind you of your Zakat year
              date. They never contain amounts.
            </li>
            <li>
              You can download all your data or delete your account at any time. Deleting it removes
              your records immediately and destroys your encryption key.
            </li>
            <li>
              The app runs on Cloudflare. Sign-in and stored records are handled by Google Firebase,
              with data kept in Singapore. Emails are delivered by an email provider. No
              advertising, no selling of data and no analytics on your financial values.
            </li>
          </ul>
          <p>
            Moving figures from this calculator to the app is your choice. They travel in the part
            of the link after <code>#</code>, which browsers never send to a server, and are saved
            only when you confirm.
          </p>

          <h2 id="waitlist">Waitlist</h2>
          <p>
            If you join the waitlist, we store your name, email address, phone number if you give
            one, and the time you joined. We use them only to tell you when the app opens. They are
            kept in Google Firebase, in Singapore, and are not shared with anyone else.
          </p>
          <p>
            We delete your entry once we have contacted you about the launch, or sooner if you ask
            us to. To be removed, use the contact page.
          </p>

          <h2 id="contact">Messages to us</h2>
          <p>
            If you send a message from the contact page, we store your name, email address, topic
            and message so the team can read and answer it, and keep the conversation for as long as
            we need it to help you. Messages are kept in Google Firebase, in Singapore. Ask us on
            the contact page if you want a message deleted.
          </p>

          <h2 id="analytics">Cookies, analytics and tracking</h2>
          <p>
            With your consent, we use Google Analytics to see which pages are visited, when a
            contact or waitlist form is sent, how visitors find us, and their approximate location,
            device and browser. It sets cookies to tell visits apart. It never receives what you
            enter in the calculator or our forms. Until you accept, nothing is loaded from Google
            and no cookies are set. There are no advertising trackers.
          </p>
          <p>
            We count every visit with Ahrefs Web Analytics, which sets no cookies and saves nothing
            in your browser. It shows us which pages are opened, which site a visitor came from, and
            their country, type of device and browser. Like any request your browser makes, it
            shares your IP address, which Ahrefs uses to work out the country. It never receives
            what you enter in the calculator or our forms.
          </p>
          <p>
            Your choice is saved in your browser. You can change it here at any time. Choosing
            Essential only also deletes the analytics cookies.
          </p>
          <AnalyticsChoice />

          <h2>Hosting and server logs</h2>
          <p>
            Any hosting provider we use may keep standard technical logs, such as IP addresses and
            requested pages, for security and reliability. This section will name the provider and
            its retention period before public launch.
          </p>

          <h2>Fonts and third-party requests</h2>
          <p>
            Fonts are served from our own site. Your browser does not contact third-party font
            services. Google Analytics is contacted only if you accept it.
          </p>

          <h2>Questions</h2>
          <p>
            See our <Link href="/contact">contact page</Link>, or read the source code on{' '}
            <a href={siteConfig.links.web}>GitHub</a>.
          </p>
        </div>
      </div>
    </>
  );
}
