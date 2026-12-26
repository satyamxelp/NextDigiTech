# Running Google Ads to this website

## 1. What works with and without a database

| | No database (Render today) | With PostgreSQL |
|---|---|---|
| Landing pages, form, thank-you page, tracking | Yes | Yes |
| Enquiry emailed to you, with campaign and click ID | Yes | Yes |
| Admin dashboard, lead statuses, spend, CSV and offline conversion export | **No** | Yes |

For the dashboard, create a PostgreSQL database (Neon and Supabase have free tiers; Render's free database is
deleted after a trial period, so check its current terms before using it).

## 2. Environment variables (Render → your service → Environment)

Values starting `NEXT_PUBLIC_` are built into the pages: **redeploy after changing them.** None of those are secrets.

| Variable | Needed | What it is |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://www.nextdigitech.in` |
| `RESEND_API_KEY` | Yes | Enquiry email. Verify your domain at Resend to send to other addresses |
| `LEAD_NOTIFY_EMAIL` | Recommended | Where enquiries go |
| `MAIL_FROM` | Optional | Sender on your verified domain |
| `DATABASE_URL`, `DATABASE_SSL=require` | For the dashboard | Connection string |
| `APP_SECRET` | With database | `openssl rand -hex 32` |
| `ADMIN_TIME_ZONE` | Optional | Default `Asia/Kolkata` |
| `NEXT_PUBLIC_GTM_ID` | Choose GTM **or** the next three | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_GA_ID` | Without GTM | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Without GTM | `AW-XXXXXXXXX` |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Without GTM | The lead conversion's label |
| `NEXT_PUBLIC_ENHANCED_CONVERSIONS` | Optional | `true` after you accept Google's terms in Google Ads |
| `NEXT_PUBLIC_META_PIXEL_ID` | Later | Meta Pixel digits |
| `NEXT_PUBLIC_PHONE_NUMBER` | Optional | Call number, if different from WhatsApp |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Business email shown to visitors |
| `GOOGLE_ADS_QUALIFIED_CONVERSION_NAME` | Optional | Default `qualified_lead` |
| `GOOGLE_ADS_CONVERTED_CONVERSION_NAME` | Optional | Default `converted_customer` |

With a database, Admin → Settings overrides the phone, email and WhatsApp values.

## 3. Database setup and migration

Run from your computer, once, **before** deploying this code to a site that already has a database.
Put the live `DATABASE_URL` in the command line so it is not saved in a file:

    DATABASE_URL='postgresql://…' DATABASE_SSL=require pnpm db:migrate
    DATABASE_URL='postgresql://…' DATABASE_SSL=require pnpm db:seed
    DATABASE_URL='postgresql://…' DATABASE_SSL=require ADMIN_EMAIL='you@example.com' ADMIN_PASSWORD='…' pnpm admin:create

`002_ad_leads.sql` only adds columns, statuses and an `ad_spend` table. Take a backup first if there is data.
`db:seed` fills empty tables only. After seeding, page content such as pricing is read from the database.

## 4. Tracking

Nothing loads until the visitor presses **Accept**. Visitors who decline are not counted, but their enquiry and
campaign details still reach you.

### Events

| Event | When | Use in Google Ads |
|---|---|---|
| `generate_lead` | Thank-you page, after the server accepted a form. Once per enquiry | **Primary** |
| `form_submit_success` | Same moment | Do not import (would double count) |
| `consultation_booking` | Same moment, for consultation requests | Observation only |
| `form_start` | First focus in a form | Observation only |
| `whatsapp_click`, `phone_click` | Link clicked (not a confirmed contact) | Secondary |
| `pricing_click` | A plan button | Observation only |
| `qualified_lead`, `converted_customer` | Not browser events. Set the lead status in the admin, then export | Offline import |

GA4 receives only the event name, service and a random enquiry ID. Never a name, phone or email.

### Option A: direct tags (simpler)
1. Google Ads → Goals → Conversions → new website conversion, category *Submit lead form*, count **One**, set up with code.
2. From the event snippet `send_to: 'AW-123456789/AbCdEf'`, the ID is `AW-123456789` and the label `AbCdEf`.
3. Set the variables above and redeploy. Do **not** also import GA4 `generate_lead` as primary.

### Option B: Google Tag Manager
Set only `NEXT_PUBLIC_GTM_ID` (the direct IDs are then ignored, so nothing loads twice). In the container:
1. Google tag for GA4 on all pages, and a GA4 event tag triggered by the custom events above.
2. Conversion Linker on all pages.
3. Google Ads conversion tag triggered by the custom event `generate_lead`, with `transaction_id` as Transaction ID.
4. For enhanced conversions, use data layer variable `user_data` (pushed with event `lead_user_data`) and trigger
   the conversion tag on that event instead. Do not send `user_data` to GA4.

### Enhanced conversions for leads
Accept the customer data terms in Google Ads, turn the feature on for the conversion, then set
`NEXT_PUBLIC_ENHANCED_CONVERSIONS=true`. Keep GA4's "user-provided data collection" **off**.

### Offline conversions
1. Create two conversion actions of type *Import from clicks*, named exactly `qualified_lead` and `converted_customer`.
2. Admin → Leads → **Google Ads offline conversions** downloads the file; upload it in Google Ads.
   Only leads with a `gclid` are included (not `gbraid`/`wbraid`). Keep auto-tagging on.

### Campaign links
Add to the Final URL suffix: `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}`.
Use the same campaign value when you enter Ad spend, so cost per campaign lines up.

## 5. Deployment (Render)
1. Database steps (section 3), if you use one.
2. Add the variables (section 2).
3. Commit and push; Render builds and deploys. Build: `pnpm install && pnpm build`. Start: `pnpm start`.
4. Check `/google-ads-agency`, send a real test enquiry and confirm the email arrives.

## 6. Pre-launch checklist
- [ ] Test enquiry arrives by email (and appears in the admin, if used)
- [ ] Call and WhatsApp buttons reach you from a real phone
- [ ] Google Tag Assistant shows one lead conversion, and none after refreshing the thank-you page
- [ ] Prices, plan features and FAQ answers are what you will honour
- [ ] Business email, legal business name and address confirmed; Privacy Policy and Terms reviewed by a lawyer
- [ ] Lighthouse / PageSpeed Insights run on the live page
- [ ] Ad destination is `https://www.nextdigitech.in/google-ads-agency`, with auto-tagging on
- [ ] Budget and daily limits set; location targeting set to people *in* your areas
- [ ] Someone is responsible for answering leads quickly

## Editing content
Google Ads page and prices: `src/content/landing/google-ads.ts`. Other service pages: `src/content/landing/services.ts`
(their plans show "Custom quote" until you set a `price`).

## Extra events

| Event | When | Use in Google Ads |
|---|---|---|
| `book_audit_click` | A "Free Audit" button is pressed | Secondary |
| `portfolio_view` | A portfolio page is opened | Do not import |
| `case_study_view` | The case studies page is opened | Do not import |

Only `generate_lead` (sent from the thank-you page after the server accepts the form) should be a primary conversion.

