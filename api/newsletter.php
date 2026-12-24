<?php
/**
 * POST /api/newsletter.php — Save validated newsletter email to MySQL.
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    bc_json(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

$data = bc_read_json_body();
if (empty($data)) {
    $data = $_POST;
}

$email = strtolower(trim((string) ($data['email'] ?? '')));
$source = substr(trim((string) ($data['source'] ?? 'Website')), 0, 50);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    bc_json(['ok' => false, 'error' => 'Please enter a valid email address.'], 422);
}

try {
    $pdo = bc_get_pdo();
    $stmt = $pdo->prepare('INSERT IGNORE INTO newsletter_subscribers (email, source) VALUES (?, ?)');
    $stmt->execute([$email, $source]);
    bc_json(['ok' => true, 'message' => 'Subscribed to Baniya Collection.']);
} catch (Throwable $e) {
    bc_json(['ok' => false, 'error' => 'Unable to save subscription right now.'], 500);
}
