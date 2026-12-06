<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

const MAX_BYTES = 100 * 1024; // 100 KB (102,400 bytes)
const POSTS_DIR = __DIR__ . '/posts';

function respond(string $status, ?string $filename, ?string $error, int $httpCode = 200): never
{
    http_response_code($httpCode);
    echo json_encode([
        'status'   => $status,
        'filename' => $filename,
        'error'    => $error,
    ], JSON_UNESCAPED_SLASHES);
    exit;
}

function generateGuid(): string
{
    $data = random_bytes(16);
    $data[6] = chr((ord($data[6]) & 0x0f) | 0x40); // Version 4
    $data[8] = chr((ord($data[8]) & 0x3f) | 0x80); // Variant RFC 4122

    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond('error', null, 'Method not allowed', 405);
}

$rawJson = $_POST['json_content'] ?? null;
if (!is_string($rawJson) || trim($rawJson) === '') {
    respond('error', null, 'No JSON content provided', 400);
}

if (strlen($rawJson) > MAX_BYTES) {
    respond('error', null, 'File too long', 413);
}

if (!is_dir(POSTS_DIR)) {
    $created = false;
    $dirError = null;
    set_error_handler(static function (int $severity, string $message) use (&$dirError): bool {
        $dirError = $message;
        return true;
    });
    try {
        $created = mkdir(POSTS_DIR, 0755, true);
    } finally {
        restore_error_handler();
    }

    if (!$created) {
        respond('error', null, $dirError ?? 'Failed to create posts directory', 500);
    }
}

$guidFilename = generateGuid() . '.json';
$destination = POSTS_DIR . '/' . $guidFilename;

$phpError = null;
set_error_handler(static function (int $severity, string $message) use (&$phpError): bool {
    $phpError = $message;
    return true;
});

$written = false;
try {
    $written = file_put_contents($destination, $rawJson, LOCK_EX) !== false;
} finally {
    restore_error_handler();
}

if (!$written) {
    $lastError = error_get_last();
    $errorMsg = $phpError ?? ($lastError['message'] ?? 'Failed to save file');
    respond('error', null, $errorMsg, 500);
}

respond('ok', $guidFilename, null, 200);

?>

