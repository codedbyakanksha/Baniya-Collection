<?php
/**
 * GET /api/health.php — Safe DB connectivity check (never exposes credentials or raw SQL).
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

try {
    $pdo = bc_get_pdo();
    $count = (int) $pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
    bc_json([
        'ok' => true,
        'database' => 'connected',
        'products_count' => $count,
        'php_version' => PHP_VERSION,
    ]);
} catch (Throwable $e) {
    bc_json([
        'ok' => false,
        'database' => 'unavailable',
        'error' => 'Database connection is not ready. Import database/schema.sql in phpMyAdmin.',
    ], 503);
}
