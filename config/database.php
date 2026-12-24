<?php
/**
 * BANIYA COLLECTION — PDO Database Connection
 * Uses prepared statements and safe error handling (never exposes raw SQL errors).
 */

declare(strict_types=1);

function bc_get_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $secretsPath = __DIR__ . '/secrets.php';
    $cfg = file_exists($secretsPath)
        ? require $secretsPath
        : [
            'db_host' => getenv('BC_DB_HOST') ?: '127.0.0.1',
            'db_port' => getenv('BC_DB_PORT') ?: '3306',
            'db_name' => getenv('BC_DB_NAME') ?: 'baniya_collection',
            'db_user' => getenv('BC_DB_USER') ?: 'root',
            'db_pass' => getenv('BC_DB_PASS') !== false ? getenv('BC_DB_PASS') : '',
            'db_charset' => 'utf8mb4',
        ];

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=%s',
        $cfg['db_host'],
        $cfg['db_port'],
        $cfg['db_name'],
        $cfg['db_charset'] ?? 'utf8mb4'
    );

    try {
        $pdo = new PDO($dsn, $cfg['db_user'], $cfg['db_pass'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $e) {
        error_log('[Baniya Collection DB Error] ' . $e->getMessage());
        throw new RuntimeException('Database service is currently unavailable.');
    }

    return $pdo;
}
