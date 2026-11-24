import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_ENTITY, type LegalSection } from './LegalPage'

const Email = () => <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'About these terms',
    body: (
      <>
        <p>
          These Terms of Service ("Terms") govern your use of the myspa.co.ke website and the MySpa
          spa and salon management software (the "Service"), provided by {LEGAL_ENTITY} ("Dimetech",
          "we", "us"), {LEGAL_ADDRESS}.
        </p>
        <p>
          By using the website or subscribing to the Service, you agree to these Terms. If you accept
          them on behalf of a business, you confirm that you are authorised to bind that business, and
          "you" means the business. Where you have signed a separate order form or agreement with us,
          that document takes precedence over these Terms where the two conflict.
        </p>
      </>
    )
  },
  {
    id: 'service',
    title: 'The Service',
    body: (
      <p>
        MySpa is a cloud-based system for running a spa or salon, including bookings, point of sale,
        client management, inventory, HR and payroll, accounting and reporting. The modules available
        to you depend on your plan. We may improve, change or retire features over time; we will not
        materially reduce the core functionality of your plan during a paid subscription period.
      </p>
    )
  },
  {
    id: 'accounts',
    title: 'Accounts and access',
    body: (
      <ul>
        <li>You must give accurate business and contact details and keep them up to date.</li>
        <li>You are responsible for the users you create, the access levels you give them, and keeping login credentials confidential.</li>
        <li>Tell us promptly at <Email /> if you suspect unauthorised access to your account.</li>
        <li>The Service is for business use. Users must be at least 18 years old.</li>
      </ul>
    )
  },
  {
    id: 'trial-and-fees',
    title: 'Free trial, fees and payment',
    body: (
      <>
        <p>
          New customers may receive a 15-day free trial of any plan on their first subscription; no
          credit card is required. At the end of the trial the Service continues only if you choose a
          paid plan.
        </p>
        <p>
          Paid plans are billed in advance, monthly or annually, at the prices shown on our{' '}
          <Link to='/pricing'>pricing page</Link> or in your quote. Prices are in Kenya Shillings and
          exclude VAT and other applicable taxes unless stated otherwise. Invoices are payable within
          the period stated on them.
        </p>
        <p>
          If payment is overdue, we may suspend access after giving you notice and a reasonable
          opportunity to pay. We may change our prices by giving at least 30 days' notice; changes apply
          from your next billing period.
        </p>
      </>
    )
  },
  {
    id: 'cancellation',
    title: 'Cancellation and termination',
    body: (
      <>
        <p>
          You may cancel at any time by contacting us. Cancellation takes effect at the end of your
          current billing period, and fees already paid are not refunded unless the law requires it or
          we agree otherwise in writing.
        </p>
        <p>
          We may suspend or terminate your access if you materially breach these Terms and do not fix the
          breach within 14 days of our notice, or immediately where your use threatens the security or
          stability of the Service or breaks the law.
        </p>
      </>
    )
  },
  {
    id: 'your-data',
    title: 'Your data',
    body: (
      <>
        <p>
          You own the data you and your users enter into the Service ("Customer Data"). You grant us
          permission to host, process and back it up only as needed to provide, secure and support the
          Service.
        </p>
        <p>
          You are the data controller for personal data in your Customer Data, including your clients'
          and staff's details, and you are responsible for having a lawful basis to collect it and for
          telling them how it is used. We act as your data processor: we process it only on your
          instructions, keep it confidential, protect it with appropriate security measures, and notify
          you without undue delay of any breach affecting it. Our{' '}
          <Link to='/privacy'>Privacy Policy</Link> describes how we handle personal data more broadly.
        </p>
        <p>
          After your subscription ends, you may request an export of your Customer Data within 30
          days. After that period we may delete it, except where the law requires us to keep it.
        </p>
      </>
    )
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>use the Service for anything unlawful, fraudulent or harmful;</li>
          <li>send spam or unsolicited messages to clients who have not agreed to receive them;</li>
          <li>attempt to gain unauthorised access to the Service, other customers' data, or our systems;</li>
          <li>interfere with or overload the Service, or introduce malicious code;</li>
          <li>copy, resell, reverse engineer or build a competing product from the Service; or</li>
          <li>share your account with people outside your business.</li>
        </ul>
      </>
    )
  },
  {
    id: 'availability',
    title: 'Availability and support',
    body: (
      <p>
        We work to keep the Service available and to schedule maintenance outside peak business hours
        where we can, but we do not guarantee uninterrupted or error-free operation. Internet outages,
        third-party services such as payment providers, and events outside our reasonable control may
        affect availability. Support is available through the channels on our{' '}
        <Link to='/contact'>contact page</Link>.
      </p>
    )
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: (
      <p>
        The Service can connect to third-party services such as payment gateways, booking platforms
        and messaging providers. Your use of those services is governed by their own terms, and we are
        not responsible for them.
      </p>
    )
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    body: (
      <p>
        We own the MySpa software, website, brand and content, and all related intellectual property.
        While your subscription is active, we grant you a non-exclusive, non-transferable right to use
        the Service for your internal business purposes. If you send us feedback or suggestions, we may
        use them without obligation to you.
      </p>
    )
  },
  {
    id: 'website',
    title: 'Website content',
    body: (
      <p>
        Articles, guides and other content on this website are for general information and are not
        professional, legal, tax or financial advice. Links to other websites are provided for
        convenience; we are not responsible for their content.
      </p>
    )
  },
  {
    id: 'liability',
    title: 'Warranties and liability',
    body: (
      <>
        <p>
          Except as expressly stated in these Terms, the Service is provided "as is" and "as available",
          to the fullest extent the law allows.
        </p>
        <p>
          Neither party is liable to the other for indirect or consequential loss, or for loss of
          profit, revenue or goodwill. Our total liability arising out of or in connection with the
          Service in any 12-month period is limited to the fees you paid us for the Service in that
          period. Nothing in these Terms limits liability that cannot be limited under Kenyan law.
        </p>
        <p>
          You agree to indemnify us against claims arising from your Customer Data or your breach of
          these Terms.
        </p>
      </>
    )
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these Terms from time to time. The date at the top of this page shows when they
        last changed. For material changes we will notify paying customers at least 30 days in advance,
        and continued use of the Service after that date means you accept the updated Terms.
      </p>
    )
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    body: (
      <p>
        These Terms are governed by the laws of Kenya. We will first try to resolve any dispute in good
        faith through discussion. If that fails, the dispute will be subject to the exclusive
        jurisdiction of the courts of Kenya.
      </p>
    )
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        Questions about these Terms: email <Email />, or write to {LEGAL_ENTITY}, {LEGAL_ADDRESS}.
      </p>
    )
  }
]

const TermsPage: React.FC = () => (
  <LegalPage
    path='/terms'
    eyebrow='Legal'
    heading='Terms of Service'
    intro={
      <p>
        Please read these Terms carefully. They set out the rules for using the MySpa website and
        software, and the commitments we make to you in return.
      </p>
    }
    sections={sections}
  />
)

export default TermsPage
