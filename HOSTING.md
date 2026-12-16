# Hosting on PHP shared hosting (no Node.js, no VPS)

Works on ordinary cPanel / hPanel style hosting with PHP 7.4 or newer (with cURL), Apache or LiteSpeed, and HTTPS.

## What runs where

| On your hosting | Only on your computer |
|---|---|
| All public pages, the contact form, the website chat, the WhatsApp bot | The admin dashboard and database |

To change content or your WhatsApp number: edit in the local admin, export again, upload again.
Leads from the hosted site go to your email and to `nextdigitech-data/leads.csv` on the host, not into the admin.

## 1. Build the upload folder

1. Start the local database (`pnpm db:local`), then set your WhatsApp number in Admin → Settings (with `+` and country code).
2. Run, with your real domain:

       SITE_URL=https://yourdomain.com pnpm export:static

## 2. Upload

1. Upload `next-digitech-upload.zip` to `public_html` in your host's File Manager and extract it there.
   The site must be at the root of the domain or subdomain, not in a sub-folder. Check that `.htaccess` is there.
2. Enquiries go to the `notify_email` in `hosting/config.php`, which is uploaded with the site. Create a mailbox
   such as `website@yourdomain.com` in your hosting panel and set it as `from_email`, so mail is less likely
   to be treated as spam. For the WhatsApp keys, safest is to copy the file to
   **`nextdigitech-config.php` one folder above `public_html`**; that copy then takes priority.
3. Send a test enquiry from the Contact page. Check your inbox (and spam) and `nextdigitech-data/leads.csv`.

## 3. Turn on the WhatsApp bot

You need a Meta business account and a phone number for the WhatsApp Business Platform (Cloud API).
A number connected to the Cloud API normally cannot also be used in the regular WhatsApp app, so use a separate one.
Meta may charge for some messages; check their current pricing.

1. At developers.facebook.com create a Business app and add the **WhatsApp** product.
2. In `nextdigitech-config.php` fill in `wa_app_secret`, `wa_phone_number_id`, `wa_access_token`
   (a permanent system-user token; the test token expires within a day), `wa_api_version` and
   `wa_verify_token` (any long random text you make up).
3. In the app: WhatsApp → Configuration → Webhook. Callback URL `https://yourdomain.com/whatsapp-bot.php`,
   verify token as above, then subscribe to **messages**.
4. Publish the app (set it to Live), then send "hi" to the number.

The bot asks for the service, name and goal, emails you the lead, and stops when someone types `agent`.
Contact those people from your own phone.

**Simpler alternative:** without the bot, use your number in the free WhatsApp Business app and turn on its
greeting message. The website chat works with it the same way.

## Keep private

Never share or commit `nextdigitech-config.php`. Delete old entries from `leads.csv` when you no longer need them.
