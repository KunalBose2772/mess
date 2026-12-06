import { LegalPage } from '@/components/ui/LegalPage';
import { MEAL_TIMES, POLICY } from '@/data/pricing';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: "Terms of Service | Student's Mess Ranchi",
  description: "Terms for Student's Mess monthly meal plans, takeaway and bulk orders in Ranchi: payment, pausing, pickup and delivery.",
  path: '/terms-of-service',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="6 December 2026"
      summary={
        <p>
          Monthly plans are paid in full in advance and are non-refundable. You can pause up to {POLICY.maxPauseDaysPerMonth} days a month with{' '}
          {POLICY.pauseNoticeHours} hours&apos; notice. Individual plans are picked up from our Hindpiri kitchen, and
          delivery is for groups of {POLICY.deliveryMinGroup} or more.
        </p>
      }
      sections={[
        {
          id: 'plans',
          title: 'Monthly plans & payment',
          body: (
            <>
              <p>
                Monthly plans are paid 100% in advance, before the plan starts. We accept UPI, bank transfer or cash at
                our counter. The prices on this website are current. If they change, the new price applies from your
                next renewal, never in the middle of a paid month.
              </p>
              <p>A plan runs for one month from its start date, plus any days you have paused.</p>
            </>
          ),
        },
        {
          id: 'pause',
          title: 'Pausing meals',
          body: (
            <p>
              To pause, message us on WhatsApp at least {POLICY.pauseNoticeHours} hours ahead: {POLICY.pauseCutoff}. You
              can pause up to {POLICY.maxPauseDaysPerMonth} days in a month, and those days are added to the end of your
              plan. Meals missed without notice can&apos;t be carried forward.
            </p>
          ),
        },
        {
          id: 'pickup',
          title: 'Pickup & delivery',
          body: (
            <>
              <p>
                Individual plans and takeaway orders are collected from our kitchen in Nizam Nagar, Hindpiri. Lunch is
                served {MEAL_TIMES.lunch} and dinner {MEAL_TIMES.dinner}, all seven days.
              </p>
              <p>
                Delivery is available for {POLICY.deliveryMinGroup} or more people at the same address, at a time agreed
                with us. We deliver to the agreed point, such as a PG entrance, office reception or security desk. If
                we can&apos;t reach anyone there, the meal counts as served.
              </p>
            </>
          ),
        },
        {
          id: 'menu',
          title: 'Menu & food',
          body: (
            <p>
              We follow the weekly menu shown on this website, but a dish may occasionally change depending on what&apos;s
              fresh and available. Non-veg dishes are served on set days. If you have an allergy or a dietary need, please
              tell us before you subscribe.
            </p>
          ),
        },
        {
          id: 'bulk',
          title: 'Bulk & group orders',
          body: (
            <p>
              Bulk orders and group contracts follow the menu, price, timing and payment terms we agree with you in
              writing (on WhatsApp or email) before we start. Changes to the daily count need {POLICY.pauseNoticeHours}{' '}
              hours&apos; notice.
            </p>
          ),
        },
        {
          id: 'refunds',
          title: 'No refunds',
          body: (
            <>
              <p>
                All payments, for monthly plans, takeaway and bulk orders, are final. We don&apos;t offer refunds,
                including for meals that are missed, not collected or cancelled.
              </p>
              <p>
                If you can&apos;t eat with us for a few days, pause instead: up to {POLICY.maxPauseDaysPerMonth} days a
                month with {POLICY.pauseNoticeHours} hours&apos; notice, added to the end of your plan.
              </p>
            </>
          ),
        },
        {
          id: 'website',
          title: 'This website',
          body: (
            <p>
              We try to keep the information on this website accurate and up to date. If anything on the site differs
              from what we have confirmed with you directly, what we confirmed with you applies.
            </p>
          ),
        },
      ]}
    />
  );
}
