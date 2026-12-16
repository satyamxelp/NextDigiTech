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

function nd_mail(string $subject, string $body, string $replyTo = ''): bool
{
    $to = nd_config('notify_email');
    if ($to === '') {
        return false;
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
