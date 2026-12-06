import { LegalPage } from '@/components/ui/LegalPage';
import { SITE_CONFIG } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Privacy Policy | Student's Mess Ranchi",
  description: "How Student's Mess, Ranchi collects, uses and protects the details you share through our website.",
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="6 December 2026"
      summary={
        <p>
          We only ask for what we need to call you back and serve your meals. We never sell or share your details, and
          you can ask us to delete them at any time.
        </p>
      }
      sections={[
        {
          id: 'collect',
          title: 'What we collect',
          body: (
            <>
              <p>When you send an enquiry, request a call back or ask for a quote, we collect:</p>
              <ul>
                <li>your name and phone number;</li>
                <li>your area or address, and whether you want pickup or delivery;</li>
                <li>anything you choose to add, such as an email address, organisation name, headcount or a note.</li>
              </ul>
              <p>
                We also record simple, anonymous usage counts, such as which page a WhatsApp or call button was tapped on
                and whether it was a phone or computer. These counts don&apos;t identify you, and the website doesn&apos;t
                use advertising or tracking cookies.
              </p>
            </>
          ),
        },
        {
          id: 'use',
          title: 'How we use it',
          body: (
            <ul>
              <li>to call or message you about your enquiry;</li>
              <li>to set up and run your meal plan, delivery or bulk order;</li>
              <li>to understand which parts of the website are useful, so we can improve it.</li>
            </ul>
          ),
        },
        {
          id: 'share',
          title: 'Who we share it with',
          body: (
            <p>
              Nobody, apart from the services that run this website: our web host, and our email provider, which delivers
              your enquiry to our inbox. If you contact us on WhatsApp or by phone, those apps&apos; own privacy policies
              also apply. We never sell, rent or trade your details.
            </p>
          ),
        },
        {
          id: 'store',
          title: 'How we keep it safe',
          body: (
            <p>
              Enquiries are stored on our own server and in our business inbox, and only the family members who run the
              kitchen can see them. We keep your details while you are a customer, or for up to 12 months after an
              enquiry, and then delete them.
            </p>
          ),
        },
        {
          id: 'rights',
          title: 'Your choices',
          body: (
            <p>
              You can ask us to show, correct or delete the details we hold about you at any time. Email{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> or message us on WhatsApp and we&apos;ll do
              it promptly.
            </p>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>If we change how we handle your details, we&apos;ll update this page and the date at the top.</p>,
        },
      ]}
    />
  );
}
