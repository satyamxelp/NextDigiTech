<?php
// Run on your computer: php hosting/set-password.php   (not uploaded to the site)
// Asks for your email app password without showing it, saves it in config.php and sends a test.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$file = __DIR__ . '/config.php';
if (!is_file($file)) {
    exit("hosting/config.php is missing. Copy config.sample.php to config.php first.\n");
}

$hide = stream_isatty(STDIN);
echo 'Paste your app password and press Return (it stays hidden): ';
if ($hide) {
    shell_exec('stty -echo');
}
$password = preg_replace('/\s+/', '', (string) fgets(STDIN));
if ($hide) {
    shell_exec('stty echo');
}
echo "\n";
if (strlen($password) < 8) {
    exit("That looks too short, so nothing was changed.\n");
}

$config = (string) file_get_contents($file);
$updated = preg_replace_callback(
    "/('smtp_password'\\s*=>\\s*)'(?:\\\\.|[^'\\\\])*'/",
    function (array $match) use ($password): string {
        return $match[1] . var_export($password, true);
    },
    $config,
    1,
    $count
);
if ($count !== 1 || file_put_contents($file, $updated) === false) {
    exit("Could not save it. Add it to the smtp_password line in hosting/config.php yourself.\n");
}
echo "Saved. Sending a test...\n";
require __DIR__ . '/test-alerts.php';
