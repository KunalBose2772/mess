# Student's Mess — Operations CRM Plan

Status: planned, not started. The website redesign goes live first; the CRM follows.

## Should we build it?

Yes. Today the admin panel at `/admin` only lists website leads and button-click counts.
Subscriptions, payments, pauses, the daily cooking count and staff are all run by hand,
on WhatsApp and paper. A mess with a few hundred monthly subscribers loses real money to:

- meals cooked for people who had paused, or not cooked for people who renewed
- renewals that are missed or collected late
- disputes over how many pause days are left
- no clear daily count of veg, non-veg and breakfast plates per area and delivery run

The CRM should fix those first. Everything else is secondary.

## Who uses it

| User | Logs in with | Can do |
|---|---|---|
| Owner | username + password (+ 2-step later) | everything, including money reports and staff pay |
| Manager | username + password | subscribers, pauses, payments, menu, leads, daily sheet |
| Kitchen staff | shared kitchen login or PIN | see today's production sheet only |
| Delivery staff | phone + PIN | see their delivery list and mark meals delivered |
| Subscriber (customer) | mobile number + one-time code | view plan, pause/resume, skip a meal, renew, pay, see history |

## Phases

### Phase 1 — Operations core (build first, about 3–4 weeks)

1. **Subscribers.** Name, phone, area, address, pickup or delivery, veg or non-veg, notes.
2. **Subscriptions.** Plan (1, 2 or 3 meals; veg or non-veg; corporate), start date, end date,
   meals per day, price paid, pause days used out of 5, status (active, paused, expired, cancelled).
   End date moves automatically when days are paused.
3. **Payments.** Record advance payments (UPI, cash, bank), print or WhatsApp a receipt,
   list of who is due for renewal in the next 3 days, and who is overdue.
4. **Pauses and skips.** Manager or customer marks dates off. The 12-hour cutoff is enforced
   (before 8 PM for next day's lunch, before 8 AM for that day's dinner).
5. **Daily production sheet.** For any date: how many breakfasts, veg lunches, non-veg lunches,
   veg dinners and non-veg dinners to cook, after pauses. Split by pickup and by delivery area,
   with a printable delivery list per run.
6. **Menu manager.** Edit the weekly rotation and today's special/sold-out status from the panel,
   so the website menu updates without a developer. (The database table for this already exists.)
7. **Leads.** Keep the current leads list, add "convert to subscriber".

### Phase 2 — Customer portal (about 2–3 weeks)

1. Login with mobile number and a one-time code (SMS or WhatsApp; both cost a little per message).
2. My plan: meals left, end date, pause days left, today's menu.
3. Pause, resume or skip a meal, with the cutoff shown clearly.
4. Renew and pay online (Razorpay or a UPI payment link), with receipts.
5. Switch veg / non-veg for the next cycle; rate a meal or send feedback.

### Phase 3 — Staff and money (about 2–3 weeks)

1. Staff list with roles, phone and monthly salary.
2. Attendance (present, absent, half day) and salary advances; month-end salary sheet.
3. Delivery staff view: today's list in route order, mark delivered or not delivered.
4. Expenses: groceries, gas, packaging, rent, with a simple daily and monthly profit view
   (money collected minus expenses).

### Phase 4 — Automation (as needed)

1. WhatsApp messages for renewal reminders, pause confirmations and the daily menu.
   Needs a WhatsApp Business API provider; charged per message.
2. Weekly owner report: active subscribers, renewals, churn, collections, food cost per plate.

## Technical decisions to make before Phase 1

1. **Hosting.** The current site needs a Node.js server with a disk that keeps its data between
   restarts. Shared PHP hosting is not enough. A small VPS (Hostinger VPS or similar) runs both
   the website and the CRM. Serverless hosts like Vercel cannot keep a SQLite file.
2. **Database.** SQLite is fine for one mess with a few hundred customers if it runs on one VPS
   with daily off-site backups. Once customers log in and pay online, a managed Postgres database
   (Neon, Supabase) is safer: backups and point-in-time restore come built in. Recommendation:
   move to Postgres at the start of Phase 1.
3. **Login security.** The current admin login uses one shared password with a fixed salt and
   no limit on wrong attempts. Phase 1 should replace it with per-user accounts, properly salted
   password hashes, rate limiting and an audit log of who changed what.
4. **Payments.** Razorpay (cards, UPI, netbanking; about 2% per transaction) or plain UPI links
   with manual confirmation. Decide before Phase 2.

## What the owner needs to provide

- Current subscriber list (name, phone, plan, start date, amount paid), even as a spreadsheet,
  so it can be imported on day one.
- Delivery areas and runs, with the staff on each.
- Staff list with roles and salaries (Phase 3).
- Who should get which login.
