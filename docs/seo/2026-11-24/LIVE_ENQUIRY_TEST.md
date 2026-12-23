# Controlled live enquiry test (production)

**Purpose:** confirm that production enquiries reach the database, the admin view and the sales inbox, with the service and team identified. Run once now, to diagnose the email gap, and again after `main` is aligned and redeployed.

**Tester:** a KARGAR staff member on a mobile phone (4G, not office Wi-Fi), using their own work email.
**Data:** non-sensitive only. Never enter a real customer's details.

| Field | Value to enter |
|---|---|
| Full name | `QA TEST - please ignore` |
| Phone | the tester's own work number |
| Email | the tester's own work email |
| Company or society name | `KARGAR QA TEST` |
| Locality | `Baner` |
| Message | `QA TEST <date> <time> - <service>. Please ignore and mark resolved.` |

## Runs

Start each run on the landing page, tap its main CTA, check the preselected service, fill in the form, and send.

| # | Start page | Expected preselected service | Fill one optional detail | Expected team |
|---|---|---|---|---|
| 1 | /security-services-pune | Security guard services | Hours of coverage: Day only | Security |
| 2 | /housekeeping-services-pune | Housekeeping contract (managed service) | Area: 1000 | Housekeeping |
| 3 | /housekeeping-staff-pune | Housekeeping staff (manpower supply) | Roles: 1 housekeeping staff | Housekeeping |
| 4 | /facility-management-company-pune | Integrated facility management | Vendors: One vendor | Facility management |
| 5 | /hvac-maintenance-services-pune | HVAC maintenance | Units: 1 AHU | Technical maintenance |

Run 1 alone is enough for the first diagnostic. Runs 2–5 cover the remaining routing after `main` is redeployed.

## What to record for each run

1. **On screen:** the green message names the team.
   - Toast **"Enquiry sent. Our team will contact you shortly."** means the email was sent.
   - Toast **"Enquiry received. Our team has your request."** means the lead was saved but **the email was not sent** (EmailJS not configured in this build).
2. **Admin** (`/admin/contacts`): the row shows Service requested, Team, Enquiry page = the start page, First page visited, and the optional detail.
3. **Inbox** (bd@kargar.co.in): an email arrives within 5 minutes with subject `[Team] Proposal request: …`, and the body includes phone, email, service and details.
4. **GA4** → Admin → DebugView, or Realtime → Events: `contact_form_submit` with `enquiry_service`. It will not appear until a GA4 ID is in the build.
5. Afterwards, mark each test lead **Resolved** in admin and delete the test emails.

## Pass criteria

All five runs pass on items 1 (with the "Enquiry sent" toast), 2, 3 and 4. Any "Enquiry received" toast, or no email, means EmailJS variables are missing from the production build.
