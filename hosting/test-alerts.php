<?php
// Run on your computer to check your settings: php hosting/test-alerts.php   (not uploaded to the site)
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
$_SERVER['DOCUMENT_ROOT'] = __DIR__;
$_SERVER['HTTP_HOST'] = 'localhost';
require __DIR__ . '/lib.php';

$body = "This is a test from your website settings.\nIf you can read it, enquiry emails work.";
if (nd_config('smtp_password') === '') {
    echo "Email:    not sent. Add smtp_password (an app password) in hosting/config.php.\n";
} else {
    $problem = nd_smtp(nd_config('notify_email'), 'Test: enquiry email', $body, '');
    echo $problem === '' ? 'Email:    sent to ' . nd_config('notify_email') . ". Check the inbox and spam.\n" : "Email:    failed, $problem\n";
}
$problem = nd_whatsapp_alert('Test visitor', '+910000000000', 'Test');
echo $problem === '' ? "WhatsApp: alert sent. Check your phone.\n" : "WhatsApp: not sent, $problem\n";
