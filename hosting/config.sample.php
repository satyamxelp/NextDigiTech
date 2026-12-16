<?php
// Your private settings. "config.php" is uploaded with the site and blocked from visitors.
// Safer still: copy it to "nextdigitech-config.php" ONE FOLDER ABOVE public_html.
// Never share this file or put it on GitHub: it holds your passwords.
return [
    // ── Email: where enquiries are sent ──────────────────────────
    'notify_email'  => 'you@example.com',
    'from_email'    => '',                    // used only without SMTP: a mailbox on YOUR domain
    'smtp_host'     => 'smtp.mail.yahoo.com', // Gmail: smtp.gmail.com
    'smtp_port'     => '465',
    'smtp_user'     => 'you@example.com',
    'smtp_password' => '',                    // an "app password", not your normal password

    // ── WhatsApp ─────────────────────────────────────────────────
    'site_whatsapp'   => '',   // shown on the website, e.g. +919876543210
    'notify_whatsapp' => '',   // where enquiry alerts are sent (your own phone)

    // Alerts, easy way (free third-party service callmebot.com): paste the key it sends you.
    'callmebot_apikey' => '',
    'callmebot_url'    => 'https://api.callmebot.com/whatsapp.php',

    // Alerts and auto-reply bot, official way (Meta WhatsApp Cloud API).
    'wa_access_token'    => '',      // a permanent (system user) token
    'wa_phone_number_id' => '',      // Meta app → WhatsApp → API setup
    'wa_notify_template' => '',      // name of your approved alert template, e.g. new_enquiry
    'wa_notify_language' => 'en',
    'wa_verify_token'    => '',      // bot only: any long random text, typed into the webhook screen too
    'wa_app_secret'      => '',      // bot only: Meta app → Settings → Basic
    'wa_api_version'     => 'v23.0', // match the version your Meta dashboard shows
    'wa_graph_base'      => 'https://graph.facebook.com',

    'data_dir' => '',                // leave empty: ../nextdigitech-data
];
