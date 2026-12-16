<?php
// Copy to "nextdigitech-config.php" ONE FOLDER ABOVE public_html (safest), or to "config.php" next to this file.
// Never share this file or commit it: it holds your WhatsApp access token.
return [
    // ── Contact form and lead emails ─────────────────────────────
    'notify_email' => '',            // where new enquiries are sent, e.g. you@yourdomain.com
    'from_email'   => '',            // a mailbox on YOUR domain, e.g. website@yourdomain.com
    'data_dir'     => '',            // leave empty to use ../nextdigitech-data (outside public_html)

    // ── WhatsApp bot (Meta WhatsApp Cloud API) ───────────────────
    'wa_verify_token'    => '',      // any long random text; type the same into the Meta webhook screen
    'wa_app_secret'      => '',      // Meta app → Settings → Basic → App secret
    'wa_access_token'    => '',      // a permanent (system user) token
    'wa_phone_number_id' => '',      // Meta app → WhatsApp → API setup
    'wa_api_version'     => 'v23.0', // match the version your Meta dashboard shows
    'wa_graph_base'      => 'https://graph.facebook.com',
];
