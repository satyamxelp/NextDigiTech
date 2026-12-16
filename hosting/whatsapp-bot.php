<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';

/*
 * WhatsApp Cloud API webhook: greets, asks for service, name and goal, saves the lead and emails you.
 * Webhook URL to give Meta: https://YOURDOMAIN/whatsapp-bot.php  (subscribe to "messages").
 */

// Keep the same as src/lib/validation/options.ts. WhatsApp list titles allow 24 characters at most.
const SERVICES = ['Performance Marketing', 'SEO Services', 'Social Media Marketing', 'Website Development', 'Business Automation', 'Complete growth strategy', 'Not sure yet'];
const WEBSITE_LINE = '(Sent from the website chat)';

$method = $_SERVER['REQUEST_METHOD'] ?? '';

// Meta checks the address once with a GET request.
if ($method === 'GET') {
    $token = nd_config('wa_verify_token');
    if ($token !== '' && ($_GET['hub_mode'] ?? '') === 'subscribe' && hash_equals($token, (string) ($_GET['hub_verify_token'] ?? ''))) {
        header('Content-Type: text/plain');
        echo preg_replace('/[^\w\-]/', '', (string) ($_GET['hub_challenge'] ?? ''));
        exit;
    }
    http_response_code(403);
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    exit;
}

$secret = nd_config('wa_app_secret');
$raw = (string) file_get_contents('php://input', false, null, 0, 262144);
if ($secret === '') {
    http_response_code(503);
    exit;
}
// Without this check anyone could send fake messages to the bot.
if (!hash_equals('sha256=' . hash_hmac('sha256', $raw, $secret), (string) ($_SERVER['HTTP_X_HUB_SIGNATURE_256'] ?? ''))) {
    http_response_code(401);
    exit;
}

function send(string $to, array $message): void
{
    $url = rtrim(nd_config('wa_graph_base', 'https://graph.facebook.com'), '/') . '/' . nd_config('wa_api_version', 'v23.0')
        . '/' . rawurlencode(nd_config('wa_phone_number_id')) . '/messages';
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . nd_config('wa_access_token'), 'Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode(['messaging_product' => 'whatsapp', 'to' => $to] + $message),
    ]);
    curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    if ($status < 200 || $status >= 300) {
        error_log("[whatsapp] send failed with status $status " . curl_error($curl));
    }
    curl_close($curl);
}

function say(string $to, string $text): void
{
    send($to, ['type' => 'text', 'text' => ['body' => $text]]);
}

function menu(string $to): void
{
    $rows = [];
    foreach (SERVICES as $i => $title) {
        $rows[] = ['id' => "service_$i", 'title' => $title];
    }
    send($to, [
        'type' => 'interactive',
        'interactive' => [
            'type' => 'list',
            'body' => ['text' => "Hi! Welcome to NEXT DIGITECH. I'm an automated assistant.\n\nWhat would you like help with? Type *agent* at any time to ask for a person."],
            'action' => ['button' => 'See services', 'sections' => [['title' => 'Services', 'rows' => $rows]]],
        ],
    ]);
}

function record(string $from, string $source, array $details): void
{
    $lead = ['source' => $source, 'phone' => "+$from"] + $details;
    nd_save_lead($lead);
    // A chatty or abusive number cannot flood the inbox.
    if (nd_allow('wa-mail', $from, 8, 3600)) {
        $body = '';
        foreach ($lead as $key => $value) {
            $body .= ucfirst($key) . ': ' . $value . "\n";
        }
        nd_mail("$source: +$from", $body);
        if (nd_config('notify_whatsapp') !== '') {
            nd_whatsapp_alert($lead['name'] ?? "+$from", "+$from", $lead['service'] ?? $source);
        }
    }
}

/** One incoming message moves the conversation one step. */
function handle(array &$chat, string $from, string $type, string $text, string $choice): void
{
    $lower = strtolower(trim($text));

    if (strpos($text, WEBSITE_LINE) !== false) {
        record($from, 'WhatsApp (website chat)', ['message' => trim(str_replace(WEBSITE_LINE, '', $text))]);
        say($from, 'Thank you, we have your details. A person from our team will contact you on this number.');
        $chat = ['step' => 'quiet'] + $chat;
        return;
    }
    if (in_array($lower, ['menu', 'hi', 'hello', 'hey', 'start', 'restart'], true)) {
        $chat['step'] = 'service';
        menu($from);
        return;
    }
    if (in_array($lower, ['agent', 'human'], true)) {
        record($from, 'WhatsApp (asked for a person)', ['name' => $chat['name'] ?? '', 'service' => $chat['service'] ?? '']);
        say($from, 'Sure. A person from our team will contact you on this number. Type *menu* to use the assistant again.');
        $chat['step'] = 'quiet';
        return;
    }

    $step = $chat['step'] ?? '';
    if ($step === 'quiet') {
        return; // A person is taking over, so the bot stays out of the way.
    }
    if ($type !== 'text' && $type !== 'interactive') {
        say($from, 'Please send that as a text message, or type *menu*.');
        return;
    }

    if ($step === 'service') {
        $picked = null;
        foreach (SERVICES as $i => $title) {
            if ($choice === "service_$i" || $lower === strtolower($title) || $lower === (string) ($i + 1)) {
                $picked = $title;
            }
        }
        if ($picked === null) {
            menu($from);
            return;
        }
        $chat['service'] = $picked;
        $chat['step'] = 'name';
        say($from, "Great, *$picked*. What is your name?");
        return;
    }
    if ($step === 'name') {
        if (strlen($text) < 2 || strlen($text) > 200) {
            say($from, 'Please type your name.');
            return;
        }
        $chat['name'] = nd_one_line($text);
        $chat['step'] = 'goal';
        say($from, "Thanks, {$chat['name']}. In a line or two, what is your business and what would you like to achieve?");
        return;
    }
    if ($step === 'goal' || $step === 'done') {
        record($from, $step === 'goal' ? 'WhatsApp bot' : 'WhatsApp follow-up', [
            'name' => $chat['name'] ?? '',
            'service' => $chat['service'] ?? '',
            'message' => substr($text, 0, 3000),
        ]);
        say($from, $step === 'goal'
            ? 'Thank you. We have your details and will contact you on this number. Type *menu* to start again.'
            : 'Noted, we have added that. Type *menu* to start again.');
        $chat['step'] = 'done';
        return;
    }

    $chat['step'] = 'service';
    menu($from);
}

$payload = json_decode($raw, true);
foreach ((array) ($payload['entry'] ?? []) as $entry) {
    foreach ((array) ($entry['changes'] ?? []) as $change) {
        foreach ((array) ($change['value']['messages'] ?? []) as $message) {
            $from = preg_replace('/\D/', '', (string) ($message['from'] ?? ''));
            $id = (string) ($message['id'] ?? '');
            if ($from === '' || $id === '' || !nd_allow('wa-in', $from, 60, 600)) {
                continue;
            }
            $type = (string) ($message['type'] ?? '');
            $picked = $message['interactive']['list_reply'] ?? $message['interactive']['button_reply'] ?? [];
            $text = trim((string) ($message['text']['body'] ?? $picked['title'] ?? ''));
            $dir = nd_data_dir();
            if ($dir === null) {
                error_log('[whatsapp] data folder is not writable');
                http_response_code(500);
                exit;
            }
            $file = "$dir/chat-" . hash('sha256', $from) . '.json';
            nd_with_json($file, function (array &$chat) use ($from, $id, $type, $text, $picked): void {
                $seen = $chat['seen'] ?? [];
                if (in_array($id, $seen, true)) {
                    return; // Meta re-delivers messages; answer each one once.
                }
                // A conversation left for a day starts afresh.
                if (($chat['at'] ?? 0) < time() - 86400) {
                    $chat = [];
                }
                handle($chat, $from, $type, $text, (string) ($picked['id'] ?? ''));
                $chat['seen'] = array_slice(array_merge($seen, [$id]), -30);
                $chat['at'] = time();
            });
        }
    }
}
http_response_code(200);
