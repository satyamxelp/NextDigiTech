<?php
declare(strict_types=1);

/* Shared by contact.php and whatsapp-bot.php. Works on ordinary PHP 7.4+ hosting; no database needed. */

function nd_web_root(): string
{
    return rtrim((string) ($_SERVER['DOCUMENT_ROOT'] ?: __DIR__), '/');
}

function nd_config(string $key, string $default = ''): string
{
    static $config = null;
    if ($config === null) {
        $config = [];
        foreach ([dirname(nd_web_root()) . '/nextdigitech-config.php', __DIR__ . '/config.php'] as $file) {
            if (@is_file($file)) {
                $config = (array) require $file;
                break;
            }
        }
    }
    $value = trim((string) ($config[$key] ?? ''));
    return $value === '' ? $default : $value;
}

/** Private folder for leads and counters, or null if the host will not let us write. */
function nd_data_dir(): ?string
{
    $dir = nd_config('data_dir', dirname(nd_web_root()) . '/nextdigitech-data');
    if (!@is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return null;
    }
    if (!@is_file("$dir/.htaccess")) {
        @file_put_contents("$dir/.htaccess", "Require all denied\n");
    }
    return is_writable($dir) ? $dir : null;
}

/** Locks a small JSON file, lets $change edit its contents, and saves it. */
function nd_with_json(string $file, callable $change)
{
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        $data = [];
        return $change($data);
    }
    flock($handle, LOCK_EX);
    $data = json_decode((string) stream_get_contents($handle), true) ?: [];
    $result = $change($data);
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($data));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $result;
}

function nd_allow(string $bucket, string $key, int $max, int $window): bool
{
    $dir = nd_data_dir();
    if ($dir === null) {
        return true;
    }
    $file = "$dir/limit-" . hash('sha256', "$bucket|" . strtolower($key)) . '.json';
    return nd_with_json($file, function (array &$data) use ($max, $window): bool {
        if (($data['until'] ?? 0) < time()) {
            $data = ['until' => time() + $window, 'count' => 0];
        }
        return ++$data['count'] <= $max;
    });
}

/** Appends one row to leads.csv. */
function nd_save_lead(array $lead): bool
{
    $dir = nd_data_dir();
    if ($dir === null) {
        return false;
    }
    $columns = ['received', 'source', 'name', 'business', 'email', 'phone', 'website', 'service', 'budget', 'preferred', 'message'];
    $lead['received'] = gmdate('Y-m-d H:i') . ' UTC';
    $handle = @fopen("$dir/leads.csv", 'a');
    if (!$handle) {
        return false;
    }
    flock($handle, LOCK_EX);
    if (fstat($handle)['size'] === 0) {
        fputcsv($handle, $columns, ',', '"', '');
    }
    $row = array_map(function (string $column) use ($lead): string {
        $value = (string) ($lead[$column] ?? '');
        // Stop spreadsheet programs from running a value as a formula.
        return preg_match('/^[=+\-@\t\r]/', $value) ? "'" . $value : $value;
    }, $columns);
    $saved = fputcsv($handle, $row, ',', '"', '') !== false;
    flock($handle, LOCK_UN);
    fclose($handle);
    return $saved;
}

function nd_one_line(string $value): string
{
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

/** Sends through your mailbox provider. Returns '' on success, otherwise what went wrong. */
function nd_smtp(string $to, string $subject, string $body, string $replyTo): string
{
    $host = nd_config('smtp_host');
    $port = (int) nd_config('smtp_port', '465');
    $user = nd_config('smtp_user');
    $local = in_array($host, ['127.0.0.1', 'localhost'], true);
    if (!filter_var($user, FILTER_VALIDATE_EMAIL) || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
        return 'smtp_user and notify_email must be email addresses';
    }
    $socket = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . "$host:$port", $code, $error, 10);
    if (!$socket) {
        return "cannot connect to $host:$port $error";
    }
    stream_set_timeout($socket, 10);
    $say = function (?string $line, array $expected, string $step) use ($socket): void {
        if ($line !== null) {
            fwrite($socket, "$line\r\n");
        }
        do {
            $answer = (string) fgets($socket, 1024);
        } while (isset($answer[3]) && $answer[3] === '-');
        if (!in_array((int) substr($answer, 0, 3), $expected, true)) {
            throw new RuntimeException("$step failed: " . trim($answer));
        }
    };

    try {
        $say(null, [220], 'greeting');
        $say('EHLO website', [250], 'hello');
        // Never send a password over an unencrypted connection.
        if ($port !== 465 && !$local) {
            $say('STARTTLS', [220], 'encryption');
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('encryption failed');
            }
            $say('EHLO website', [250], 'hello');
        }
        $say('AUTH LOGIN', [334], 'sign-in');
        $say(base64_encode($user), [334], 'sign-in');
        $say(base64_encode(str_replace(' ', '', nd_config('smtp_password'))), [235], 'sign-in (check the app password)');
        $say("MAIL FROM:<$user>", [250], 'sender');
        $say("RCPT TO:<$to>", [250, 251], 'recipient');
        $say('DATA', [354], 'message');
        $headers = [
            'Date: ' . date('r'),
            "From: Next Digitech website <$user>",
            "To: <$to>",
            'Subject: =?UTF-8?B?' . base64_encode(nd_one_line($subject)) . '?=',
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@nextdigitech>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];
        if (filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . nd_one_line($replyTo);
        }
        $say(implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($body)) . '.', [250], 'delivery');
        fwrite($socket, "QUIT\r\n");
        return '';
    } catch (RuntimeException $problem) {
        return $problem->getMessage();
    } finally {
        fclose($socket);
    }
}

function nd_mail(string $subject, string $body, string $replyTo = ''): bool
{
    $to = nd_config('notify_email');
    if ($to === '') {
        return false;
    }
    if (nd_config('smtp_host') !== '' && nd_config('smtp_password') !== '') {
        $problem = nd_smtp($to, $subject, $body, $replyTo);
        if ($problem === '') {
            return true;
        }
        error_log("[mail] $problem"); // then try the host's own mail below
    }
    $host = preg_replace('/[^a-z0-9.\-]/i', '', explode(':', (string) ($_SERVER['HTTP_HOST'] ?? 'localhost'))[0]);
    $headers = [
        'From: Next Digitech website <' . nd_one_line(nd_config('from_email', "website@$host")) . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    if (filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $headers[] = 'Reply-To: ' . nd_one_line($replyTo);
    }
    $encoded = '=?UTF-8?B?' . base64_encode(nd_one_line($subject)) . '?=';
    return @mail($to, $encoded, $body, implode("\r\n", $headers));
}

/** Sends a short alert to your own WhatsApp. Returns '' on success, otherwise what went wrong. */
function nd_whatsapp_alert(string $name, string $phone, string $service): string
{
    $to = preg_replace('/\D/', '', nd_config('notify_whatsapp'));
    if ($to === '') {
        return 'notify_whatsapp is empty';
    }
    // Template values may not contain line breaks or be empty.
    $clean = function (string $value): string {
        $value = trim((string) preg_replace('/\s+/', ' ', $value));
        return $value === '' ? '-' : substr($value, 0, 200);
    };

    if (nd_config('wa_access_token') !== '' && nd_config('wa_phone_number_id') !== '' && nd_config('wa_notify_template') !== '') {
        $url = rtrim(nd_config('wa_graph_base', 'https://graph.facebook.com'), '/') . '/' . nd_config('wa_api_version', 'v23.0')
            . '/' . rawurlencode(nd_config('wa_phone_number_id')) . '/messages';
        $parameters = array_map(function (string $value) use ($clean): array {
            return ['type' => 'text', 'text' => $clean($value)];
        }, [$name, $phone, $service]);
        $options = [
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . nd_config('wa_access_token'), 'Content-Type: application/json'],
            CURLOPT_POSTFIELDS => json_encode([
                'messaging_product' => 'whatsapp',
                'to' => $to,
                'type' => 'template',
                'template' => [
                    'name' => nd_config('wa_notify_template'),
                    'language' => ['code' => nd_config('wa_notify_language', 'en')],
                    'components' => [['type' => 'body', 'parameters' => $parameters]],
                ],
            ]),
        ];
    } elseif (nd_config('callmebot_apikey') !== '') {
        // A third-party service, so it gets no phone number or message: those stay in your email.
        $text = 'New website enquiry from ' . $clean($name) . ' about ' . $clean($service) . '. Check your email for details.';
        $url = nd_config('callmebot_url', 'https://api.callmebot.com/whatsapp.php') . '?'
            . http_build_query(['phone' => "+$to", 'text' => $text, 'apikey' => nd_config('callmebot_apikey')]);
        $options = [];
    } else {
        return 'no WhatsApp alert method is set up';
    }

    $curl = curl_init($url);
    curl_setopt_array($curl, $options + [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8]);
    $answer = (string) curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    $problem = $status >= 200 && $status < 300 ? '' : "status $status " . trim(substr(strip_tags($answer), 0, 200)) . curl_error($curl);
    curl_close($curl);
    return $problem;
}
