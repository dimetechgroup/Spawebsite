import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_ENTITY, type LegalSection } from './LegalPage'

const Email = () => <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>

/**
 * Keep this in step with what the site actually does. The data flows described
 * here live in: api.ts and public/api/contact.php (contact form, newsletter),
 * analytics/clarity.ts (Clarity), index.html (Google Fonts), and the CMS
 * (articles, demo video embed).
 */
const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          MySpa is spa and salon management software built and operated by {LEGAL_ENTITY} ("Dimetech",
          "we", "us"), a company registered in Kenya with offices at {LEGAL_ADDRESS}.
        </p>
        <p>
          For personal data collected through this website (myspa.co.ke), we are the data controller
          under the Kenya Data Protection Act, 2019. For the data our customers store in the MySpa
          software, see <a href='#customer-data'>Data in the MySpa software</a> below.
        </p>
      </>
    )
  },
  {
    id: 'what-we-collect',
    title: 'What we collect and why',
    body: (
      <>
        <h3>When you contact us</h3>
        <p>
          The contact form asks for your name, email address, phone number, a subject and your message.
          We email them to our sales team so we can answer your enquiry, arrange a demo or prepare a
          quote. Our legal basis is your consent and the steps you ask us to take before entering into a
          contract. To stop automated abuse, the form briefly records a one-way hash of your IP address;
          it is used only to limit repeated submissions.
        </p>

        <h3>When you subscribe to our newsletter</h3>
        <p>
          We collect your first name and email address, along with the page you signed up from, and
          store them in HubSpot, our email marketing platform. We use them to send spa management
          guides and product news. Our legal basis is your consent, which you can withdraw at any time
          using the unsubscribe link in every email.
        </p>

        <h3>When you browse the site</h3>
        <p>
          We use Microsoft Clarity to understand how visitors use the site, through heatmaps and
          session recordings of clicks, scrolling and mouse movement. Clarity masks text you type into
          forms. It sets cookies and collects device and browser details, an approximate location
          derived from your IP address, and the pages you visit. Our legal basis is our legitimate
          interest in improving the site. Clarity only runs on the live site.
        </p>
        <p>
          Like any website, our hosting provider keeps standard server logs (IP address, browser type,
          the page requested and the time) for security and troubleshooting.
        </p>
      </>
    )
  },
  {
    id: 'cookies',
    title: 'Cookies and third-party content',
    body: (
      <>
        <p>We do not use advertising cookies. The cookies and third-party requests on this site are:</p>
        <ul>
          <li>
            <strong>Microsoft Clarity</strong> (analytics): cookies such as <code>_clck</code>,{' '}
            <code>_clsk</code>, <code>CLID</code> and <code>MUID</code>, which recognise a returning
            browser and link page views into a session. See the{' '}
            <a href='https://privacy.microsoft.com/privacystatement' target='_blank' rel='noopener noreferrer'>
              Microsoft Privacy Statement
            </a>
            .
          </li>
          <li>
            <strong>Google Fonts</strong>: your browser downloads our typefaces from Google, which
            receives your IP address. See{' '}
            <a href='https://policies.google.com/privacy' target='_blank' rel='noopener noreferrer'>
              Google's Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong>Embedded media</strong>: our demo video plays in an embedded player from our
            video-hosting provider, and some images are served from third-party image hosts. These
            providers receive your IP address and browser details when the content loads.
          </li>
        </ul>
        <p>
          You can block or delete cookies in your browser settings. The site works without them.
        </p>
      </>
    )
  },
  {
    id: 'sharing',
    title: 'Who we share data with',
    body: (
      <>
        <p>We do not sell your personal data. We share it only with:</p>
        <ul>
          <li>service providers who process it on our behalf: our web and email host, HubSpot (newsletter) and Microsoft (Clarity analytics); and</li>
          <li>authorities, where Kenyan law requires it or to protect our rights and those of our customers.</li>
        </ul>
        <p>
          Some of these providers, including HubSpot and Microsoft, process data outside Kenya. Where
          that happens we rely on the safeguards permitted by the Data Protection Act, including the
          providers' contractual data protection commitments.
        </p>
      </>
    )
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <ul>
        <li>Enquiries from the contact form: as long as needed to handle your enquiry and any resulting customer relationship, and no longer than 24 months after our last contact if you do not become a customer.</li>
        <li>Newsletter subscriptions: until you unsubscribe.</li>
        <li>Clarity analytics: according to Microsoft's retention settings, currently up to 13 months for cookies and about 30 days for session recordings.</li>
        <li>Contact-form rate-limit records: about an hour.</li>
      </ul>
    )
  },
  {
    id: 'customer-data',
    title: 'Data in the MySpa software',
    body: (
      <>
        <p>
          When a spa or salon subscribes to MySpa, it stores its own data in the software: client
          profiles, bookings, sales, staff and payroll records. The business is the data controller for
          that data, and we process it on the business's behalf as a data processor, under our{' '}
          <Link to='/terms'>Terms of Service</Link> and any agreement with that business.
        </p>
        <p>
          We use customer data only to provide, secure and support the service. It is stored on secure
          cloud infrastructure with encryption, role-based access control and regular backups. If you
          are a client of a spa that uses MySpa and want to access or correct your details, please
          contact the spa directly; we will help them respond.
        </p>
      </>
    )
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Under the Kenya Data Protection Act, 2019, you have the right to:</p>
        <ul>
          <li>be told how your personal data is used;</li>
          <li>access the personal data we hold about you;</li>
          <li>object to processing, including for marketing;</li>
          <li>have inaccurate data corrected and unlawful or unnecessary data deleted;</li>
          <li>receive your data in a portable format; and</li>
          <li>withdraw consent at any time, without affecting processing that already took place.</li>
        </ul>
        <p>
          To exercise any of these rights, email <Email />. We will respond within the time the law
          allows. If you are not satisfied with our response, you can complain to the{' '}
          <a href='https://www.odpc.go.ke/' target='_blank' rel='noopener noreferrer'>
            Office of the Data Protection Commissioner
          </a>
          .
        </p>
      </>
    )
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <p>
        The site is served only over HTTPS, the contact form validates and filters what it receives,
        and access to enquiries and customer data is limited to staff who need it. No system is
        perfectly secure, but if a breach affects your personal data we will notify you and the Data
        Protection Commissioner as the law requires.
      </p>
    )
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        This website and the MySpa software are for businesses. We do not knowingly collect personal
        data from children under 18 through this site.
      </p>
    )
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy as the site or the law changes. The date at the top of this page
        shows when it last changed. For material changes affecting customers, we will also notify them
        directly.
      </p>
    )
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        Questions about this policy or your data: email <Email />, or write to {LEGAL_ENTITY},{' '}
        {LEGAL_ADDRESS}.
      </p>
    )
  }
]

const PrivacyPage: React.FC = () => (
  <LegalPage
    path='/privacy'
    eyebrow='Legal'
    heading='Privacy Policy'
    intro={
      <p>
        This policy explains what personal data MySpa collects through this website, why, who we share
        it with, and the choices you have. It is written to comply with the Kenya Data Protection Act,
        2019.
      </p>
    }
    sections={sections}
  />
)

export default PrivacyPage
