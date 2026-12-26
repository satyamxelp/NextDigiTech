<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';

// Keep these lists the same as src/lib/validation/options.ts (a test checks this).
const SERVICES = ['Performance Marketing', 'SEO Services', 'Social Media Marketing', 'Website Development', 'Business Automation', 'Complete growth strategy', 'Not sure yet'];
const BUDGETS = ['Under ₹25,000 / $300', '₹25,000–₹75,000 / $300–$900', '₹75,000–₹2,00,000 / $900–$2,400', 'Above ₹2,00,000 / $2,400', 'Not decided yet'];
const TIMES = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–8)'];
const BUSINESS_TYPES = ['Real Estate', 'Interior Design', 'Dental Clinic', 'Healthcare', 'Gym or Fitness', 'Coaching Institute', 'Restaurant', 'Hotel', 'Solar Installation', 'Packers and Movers', 'Car Detailing', 'E-commerce', 'Local Service Business', 'B2B Company', 'Other'];
const AD_BUDGETS = ['Below ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', 'Above ₹1,00,000', 'Not decided yet'];
const PROJECT_BUDGETS = ['Below ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', 'Above ₹1,00,000', 'Not decided yet'];
const LANDING_SERVICES = ['Google Ads Management', 'Meta Ads Management', 'Lead Generation', 'Website Development', 'SEO Services', 'Social Media Marketing', 'Business Automation', 'Shopify Development'];

function reply(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['error' => 'Request not allowed.']);
}

// Only this website may post here.
$origin = parse_url((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
$originHost = ($origin['host'] ?? '') . (isset($origin['port']) ? ':' . $origin['port'] : '');
if ($originHost === '' || strcasecmp($originHost, (string) ($_SERVER['HTTP_HOST'] ?? '')) !== 0) {
    reply(403, ['error' => 'Request not allowed.']);
}

$raw = (string) file_get_contents('php://input', false, null, 0, 20001);
$input = strlen($raw) <= 20000 ? json_decode($raw, true) : null;
if (!is_array($input)) {
    reply(400, ['error' => 'Invalid request.']);
}

$get = function (string $key) use ($input): string {
    return is_string($input[$key] ?? null) ? trim($input[$key]) : '';
};
$length = function (string $value): int {
    return function_exists('mb_strlen') ? mb_strlen($value) : strlen(utf8_decode($value));
};

// A filled honeypot is a bot. Answer as if it worked so it learns nothing.
if ($get('company_fax') !== '') {
    reply(201, ['ok' => true]);
}

// The short form on the ad landing page asks only for name, phone and service.
// Service landing pages ask for name, phone, business type and budget.
$landing = $get('intent') === 'landing';
$audit = $get('intent') === 'audit';
$quick = $get('intent') === 'quick' || $landing || $audit;

$errors = [];
foreach (['full_name' => ['name', 100], 'business_name' => ['business name', 140]] as $field => [$label, $max]) {
    if ($quick && $field === 'business_name') {
        continue;
    }
    if ($length($get($field)) < 2) {
        $errors[$field] = "Please enter your $label";
    } elseif ($length($get($field)) > $max) {
        $errors[$field] = "That $label is too long";
    }
}
if (!$quick && (!filter_var($get('email'), FILTER_VALIDATE_EMAIL) || strlen($get('email')) > 200)) {
    $errors['email'] = 'Enter a valid email address';
}
if (strlen($get('phone')) > 30 || !preg_match('/^\+?[\d\s().\-]+$/', $get('phone')) || strlen(preg_replace('/\D/', '', $get('phone'))) < 7) {
    $errors['phone'] = 'Enter a valid phone number';
}
$website = $get('website_url');
if ($website !== '') {
    if (!preg_match('/^[a-z][a-z0-9+.\-]*:/i', $website)) {
        $website = "https://$website";
    }
    $parts = parse_url($website);
    if (strlen($website) > 310 || !in_array(strtolower($parts['scheme'] ?? ''), ['http', 'https'], true) || !preg_match('/\.[a-z]{2,}$/i', $parts['host'] ?? '')) {
        $errors['website_url'] = 'Enter a valid website address';
    }
}
if ($landing && $get('business_type') !== '' && !in_array($get('business_type'), BUSINESS_TYPES, true)) {
    $errors['business_type'] = 'Choose your business type';
}
if ($audit && !in_array($get('budget'), AD_BUDGETS, true)) {
    $errors['budget'] = 'Choose a budget range';
}
if ($landing && !in_array($get('budget'), array_merge(AD_BUDGETS, PROJECT_BUDGETS), true)) {
    $errors['budget'] = 'Choose a budget range';
}
if (!in_array($get('service'), $landing ? LANDING_SERVICES : SERVICES, true)) {
    $errors['service'] = 'Choose a service';
}
if (!$quick && !in_array($get('budget'), BUDGETS, true)) {
    $errors['budget'] = 'Choose a budget range';
}
if ($length($get('message')) > 3000) {
    $errors['message'] = 'Please keep this under 3,000 characters';
}
if (!in_array($get('intent'), ['general', 'consultation', 'quick', 'landing', 'audit'], true)) {
    $errors['intent'] = 'Choose what you would like to do';
}
if ($get('preferred_date') !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $get('preferred_date'))) {
    $errors['preferred_date'] = 'Choose a valid date';
}
if ($get('preferred_time') !== '' && !in_array($get('preferred_time'), TIMES, true)) {
    $errors['preferred_time'] = 'Choose a valid time';
}
if (($input['consent'] ?? null) !== true) {
    $errors['consent'] = 'Please agree so we can reply to you';
}
if ($errors) {
    reply(422, ['error' => 'Please check the highlighted fields.', 'fields' => $errors]);
}

$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!nd_allow('contact-ip', $ip, 8, 600) || !nd_allow('contact-email', $get('email') ?: preg_replace('/\D/', '', $get('phone')), 4, 3600)) {
    reply(429, ['error' => 'You have sent several enquiries already. Please try again later.']);
}

/** Where the visitor came from, as one readable line. */
function nd_campaign($attribution): string
{
    if (!is_array($attribution)) {
        return '';
    }
    $parts = [];
    foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'landing_page', 'referrer'] as $key) {
        if (is_string($attribution[$key] ?? null) && $attribution[$key] !== '') {
            $parts[] = "$key=" . substr(nd_one_line($attribution[$key]), 0, 300);
        }
    }
    return implode('; ', $parts);
}

$lead = [
    'source' => $audit ? 'Consultation request' : ($quick ? ($landing ? 'Landing page' : 'Ad landing page') : ($get('intent') === 'consultation' ? 'Consultation request' : 'Contact form')),
    'name' => $get('full_name'),
    'business' => $get('business_name') ?: $get('business_type'),
    'email' => $get('email'),
    'phone' => $get('phone'),
    'website' => $website,
    'service' => $get('service'),
    'budget' => $get('budget'),
    'preferred' => trim($get('preferred_date') . ' ' . $get('preferred_time') . ' ' . substr($get('timezone'), 0, 80)),
    'message' => $get('message') ?: nd_campaign($input['attribution'] ?? null),
];

$saved = nd_save_lead($lead);
$body = '';
foreach ($lead as $key => $value) {
    if ($value !== '') {
        $body .= ucfirst($key) . ': ' . $value . "\n";
    }
}
$sent = nd_mail("{$lead['source']}: {$lead['name']}" . ($lead['business'] === '' ? '' : " ({$lead['business']})"), $body, $lead['email']);

if (nd_config('notify_whatsapp') !== '' && ($problem = nd_whatsapp_alert($lead['name'], $lead['phone'], $lead['service'])) !== '') {
    error_log("[whatsapp alert] $problem");
}

// Never claim success if the enquiry went nowhere.
if (!$saved && !$sent) {
    error_log('[contact] enquiry could not be saved or emailed');
    reply(503, ['error' => 'We could not save your enquiry just now. Please try again in a few minutes.']);
}
reply(201, ['ok' => true]);
