<?php
/**
 * BANIYA COLLECTION — Server-Side Authentication & Authorization Guards
 */

declare(strict_types=1);

require_once __DIR__ . '/security.php';

function bc_current_user(): ?array
{
    bc_start_session();
    return $_SESSION['bc_user'] ?? null;
}

function bc_current_admin(): ?array
{
    bc_start_session();
    return $_SESSION['bc_admin'] ?? null;
}

function bc_require_user(bool $jsonMode = false): array
{
    $user = bc_current_user();
    if (!$user || empty($user['id'])) {
        if ($jsonMode) {
            bc_json(['ok' => false, 'error' => 'Authentication required.'], 401);
        }
        header('Location: login.html');
        exit;
    }
    return $user;
}

function bc_require_admin(): array
{
    $admin = bc_current_admin();
    if (!$admin || empty($admin['id'])) {
        header('Location: login.php');
        exit;
    }
    return $admin;
}
