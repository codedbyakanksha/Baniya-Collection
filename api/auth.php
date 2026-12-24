<?php
/**
 * POST / GET /api/auth.php — User registration, login, logout & session status.
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

bc_start_session();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    bc_json([
        'ok' => true,
        'user' => $_SESSION['bc_user'] ?? null,
        'csrf_token' => bc_csrf_token(),
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    bc_json(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

$data = bc_read_json_body();
if (empty($data)) {
    $data = $_POST;
}

$action = (string) ($data['action'] ?? '');

try {
    $pdo = bc_get_pdo();

    if ($action === 'register') {
        $name = trim((string) ($data['full_name'] ?? ''));
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');

        if (mb_strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
            bc_json(['ok' => false, 'error' => 'Provide a valid name, email, and password (min 6 characters).'], 422);
        }

        $check = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
        $check->execute([$email]);
        if ($check->fetch()) {
            bc_json(['ok' => false, 'error' => 'An account with this email already exists.'], 409);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $ins = $pdo->prepare('INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)');
        $ins->execute([$name, $email, $hash]);
        $userId = (int) $pdo->lastInsertId();

        session_regenerate_id(true);
        $_SESSION['bc_user'] = ['id' => $userId, 'full_name' => $name, 'email' => $email];
        bc_json(['ok' => true, 'user' => $_SESSION['bc_user']]);
    }

    if ($action === 'login') {
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            bc_json(['ok' => false, 'error' => 'Invalid email or password.'], 422);
        }

        $stmt = $pdo->prepare('SELECT id, full_name, email, password_hash FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            bc_json(['ok' => false, 'error' => 'Incorrect email or password.'], 401);
        }

        session_regenerate_id(true);
        $_SESSION['bc_user'] = [
            'id' => (int) $user['id'],
            'full_name' => $user['full_name'],
            'email' => $user['email'],
        ];
        bc_json(['ok' => true, 'user' => $_SESSION['bc_user']]);
    }

    if ($action === 'logout') {
        unset($_SESSION['bc_user']);
        bc_json(['ok' => true]);
    }

    bc_json(['ok' => false, 'error' => 'Unknown action.'], 400);
} catch (Throwable $e) {
    bc_json(['ok' => false, 'error' => 'Authentication service error.'], 500);
}
