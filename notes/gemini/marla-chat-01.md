
[a]: <https://gemini.google.com/app/5797eee3bccadfde?pli=1>
[b]: <https://share.gemini.google/XRrvvK2DK4kL>

----------------------------------------------------------------

# PHP JSON Memo Saver

----------------------------------------------------------------

> [Gemini Chat][a]
> [Chat Invitation][b]

----------------------------------------------------------------

## Prompt 1

----------------------------------------------------------------

```
I need a php file that can receive a json file
and write it to a subdirectory named "posts".

The php file should generate a new GUID for the
received file and give it the .json extension.

Maximum file length should be observed. For now,
100 k-Bytes should be adequate.

The return content should also be json. Three properties:

{ status, filename, error }

The status value is either "ok" or "error".

The filename is filled only for success ( status : "ok" ).

The error is filled only for failure ( status : "error" ).
This should be the php error message result from the file
save operation or "File too long" in case our length rule is
broken.
```

----------------------------------------------------------------

## Response 1

----------------------------------------------------------------

```php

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

$fieldName = array_key_first($_FILES);
if ($fieldName === null || !isset($_FILES[$fieldName])) {
    respond('error', null, 'No file uploaded', 400);
}

$file = $_FILES[$fieldName];

if ($file['error'] !== UPLOAD_ERR_OK) {
    $uploadErrors = [
        UPLOAD_ERR_INI_SIZE   => 'File too long',
        UPLOAD_ERR_FORM_SIZE  => 'File too long',
        UPLOAD_ERR_PARTIAL    => 'The uploaded file was only partially downloaded',
        UPLOAD_ERR_NO_FILE    => 'No file was uploaded',
        UPLOAD_ERR_NO_TMP_DIR => 'Missing a temporary folder',
        UPLOAD_ERR_CANT_WRITE => 'Failed to write file to disk',
        UPLOAD_ERR_EXTENSION  => 'A PHP extension stopped the file upload',
    ];
    $message = $uploadErrors[$file['error']] ?? 'Unknown upload error';
    respond('error', null, $message, 400);
}

if ($file['size'] > MAX_BYTES) {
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

$saved = false;
try {
    $saved = move_uploaded_file($file['tmp_name'], $destination);
} finally {
    restore_error_handler();
}

if (!$saved) {
    $lastError = error_get_last();
    $errorMsg = $phpError ?? ($lastError['message'] ?? 'Failed to save file');
    respond('error', null, $errorMsg, 500);
}

respond('ok', $guidFilename, null, 200);

```

----------------------------------------------------------------

# Prompt 2

----------------------------------------------------------------

```
I'd like to be able to use this with a very simple web page
as client. An HTML FORM element should do the trick. For the
JSON input, a TEXTAREA element.

I have my own CSS, so style requirements are more about
layout than color or font. A nice centered rectangle would do
for the FORM.
```

----------------------------------------------------------------

# Response 2 - Part 1 ~ Server

----------------------------------------------------------------

```psp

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

```

----------------------------------------------------------------

# Response 2 - Part 2 ~ Client

----------------------------------------------------------------

```html

```

----------------------------------------------------------------
