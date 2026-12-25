# Hosting on PHP shared hosting (no Node.js, no VPS)

Works on ordinary cPanel / hPanel style hosting with PHP 7.4 or newer (with cURL), Apache or LiteSpeed, and HTTPS.

## No database

The site is plain files plus PHP. PostgreSQL is not needed. Every enquiry is emailed to you, sent as a WhatsApp
alert if you set that up, and added to `nextdigitech-data/leads.csv` on the host.

Page text and prices are in `src/content/defaults.ts`. Edit, export, upload again.
(The old admin dashboard needs a database, so it is not part of this site.)

## 1. Your settings: `hosting/config.php`

| Setting | What to put |
|---|---|
| `notify_email` | where enquiries are sent |
| `smtp_password` | an app password from your email account (with `smtp_user`, `smtp_host`) |
| `site_whatsapp` | the number shown on the website, like `+919876543210` |
| `notify_whatsapp` | your own number, for alerts |
| `callmebot_apikey` | see below |

**WhatsApp alerts, easy way.** callmebot.com is a free third-party service meant for personal notifications.
Follow its WhatsApp setup page: you message their number once and it replies with your key. Alerts contain only the
visitor's name and the service; the rest stays in your email. It is not run by WhatsApp and can be unavailable,
so treat email as the reliable copy.

**Official way.** With the Meta account from section 3, create a message template named `new_enquiry` with the body
`New enquiry from {{1}}, phone {{2}}, about {{3}}. Check your email for details.` Once approved, put its name in
`wa_notify_template`. Meta may charge for these messages.

Check your settings before uploading:

    php hosting/test-alerts.php

## 2. Build and upload

1. Run, with your real domain:

       SITE_URL=https://yourdomain.com pnpm export:static

2. Upload `next-digitech-upload.zip` to `public_html` in your host's File Manager and extract it there.
   The site must be at the root of the domain or subdomain. Check that `.htaccess` is there.
3. Send a test enquiry from the Contact page and check your inbox (and spam) and WhatsApp.

To look at it on your computer first: `php -S localhost:3500 -t hosting-upload`

## 3. Turn on the WhatsApp bot

You need a Meta business account and a phone number for the WhatsApp Business Platform (Cloud API).
A number connected to the Cloud API normally cannot also be used in the regular WhatsApp app, so use a separate one.
Meta may charge for some messages; check their current pricing.

1. At developers.facebook.com create a Business app and add the **WhatsApp** product.
2. In `hosting/config.php` fill in `wa_app_secret`, `wa_phone_number_id`, `wa_access_token`
   (a permanent system-user token; the test token expires within a day), `wa_api_version` and
   `wa_verify_token` (any long random text you make up).
3. In the app: WhatsApp → Configuration → Webhook. Callback URL `https://yourdomain.com/whatsapp-bot.php`,
   the same verify token, then subscribe to **messages**.
4. Publish the app (set it to Live), then send "hi" to the number.

The bot asks for the service, name and goal, emails you the lead, and stops when someone types `agent`.
Contact those people from your own phone.

**Simpler alternative:** without the bot, use your number in the free WhatsApp Business app and turn on its
greeting message. The website chat works with it the same way.

## Keep private

Never share or commit `hosting/config.php`. Delete old entries from `leads.csv` when you no longer need them.

## Hosting on Render instead (Node, no database)

Render runs the Next.js app itself, so the PHP files are not used there. Leave `DATABASE_URL` unset.

1. Create a free account at resend.com **with the address that should receive enquiries**, and make an API key.
   Without a verified domain, Resend only delivers to that one address.
2. In Render → your service → Environment, add:

   | Key | Value |
   |---|---|
   | `RESEND_API_KEY` | the key from Resend (never put it in the code) |
   | `NEXT_PUBLIC_SITE_URL` | the site's address, such as `https://nextdigitech.in` |
   | `NOTIFY_WHATSAPP`, `CALLMEBOT_APIKEY` | optional WhatsApp alert (see section 1) |

   The email address and website WhatsApp number are in `src/content/contact-details.ts`.

3. Deploy, then send a test enquiry. If it fails, Render → Logs shows a line starting `[email]`.

Render's free plan blocks ordinary mail (SMTP) ports.

### Keeping the site awake

The free plan puts a site to sleep after 15 minutes without visitors. The server therefore requests its own
`/api/health` every 10 minutes (`src/instrumentation.ts`); there is nothing to set up.

A sleeping site cannot wake itself, so also add a free monitor at uptimerobot.com or cron-job.org that opens
`https://your-site.onrender.com/api/health` every 5 to 10 minutes. It brings the site back after a restart and tells
you when it is down. One service running all month fits within Render's 750 free hours; two would not.
The admin dashboard does not work without a database.
