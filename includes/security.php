<?php
/**
 * BANIYA COLLECTION — Session, CSRF, Escaping & Upload Security Helpers
 */

declare(strict_types=1);

function bc_start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'domain'   => '',
        'secure'   => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_name('BC_SESSID');
    session_start();
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function bc_csrf_token(): string
{
    bc_start_session();
    if (empty($_SESSION['bc_csrf_token'])) {
        $_SESSION['bc_csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['bc_csrf_token'];
}

function bc_verify_csrf(?string $token): bool
{
    bc_start_session();
    if (empty($_SESSION['bc_csrf_token']) || empty($token)) {
        return false;
    }
    return hash_equals($_SESSION['bc_csrf_token'], $token);
}

function bc_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function bc_read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function bc_visitor_token(): string
{
    bc_start_session();
    if (empty($_SESSION['bc_visitor_token'])) {
        $_SESSION['bc_visitor_token'] = bin2hex(random_bytes(16));
    }
    return $_SESSION['bc_visitor_token'];
}

/**
 * Validates and moves an uploaded product image safely using finfo MIME checks.
 */
function bc_handle_image_upload(array $file, string $targetDir): ?string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Image upload failed.');
    }
    if (($file['size'] ?? 0) > 3 * 1024 * 1024) {
        throw new RuntimeException('Image exceeds 3 MB maximum limit.');
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    $allowed = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
    ];
    if (!isset($allowed[$mime])) {
        throw new RuntimeException('Only JPG, PNG, and WebP images are permitted.');
    }

    if (!is_dir($targetDir)) {
        mkdir($targetDir, 0755, true);
    }

    $filename = 'prod-' . bin2hex(random_bytes(8)) . '.' . $allowed[$mime];
    $dest = rtrim($targetDir, '/\\') . DIRECTORY_SEPARATOR . $filename;
    if (!move_uploaded_file($file['tmp_name'], $dest)) {
        throw new RuntimeException('Unable to save uploaded image.');
    }

    return 'assets/images/products/' . $filename;
}
