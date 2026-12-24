<?php
/**
 * One-Time Admin Setup — Only runs when admin_users table has 0 rows.
 * Never hardcodes any admin password in source code.
 */
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_start_session();
$pdo = bc_get_pdo();
$count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
if ($count > 0) {
    header('Location: login.php');
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!bc_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Invalid security token.';
    } else {
        $username = trim((string) ($_POST['username'] ?? ''));
        $email = strtolower(trim((string) ($_POST['email'] ?? '')));
        $password = (string) ($_POST['password'] ?? '');

        if (strlen($username) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8) {
            $error = 'Username (3+ chars), valid email, and password (8+ chars) are required.';
        } else {
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $ins = $pdo->prepare('INSERT INTO admin_users (username, email, password_hash, role) VALUES (?, ?, ?, ?)');
            $ins->execute([$username, $email, $hash, 'superadmin']);
            header('Location: login.php?setup=1');
            exit;
        }
    }
}

bc_admin_header('Initial Admin Setup — Baniya Collection');
?>
<div class="adm-card" style="max-width:460px;margin:40px auto;">
  <h1 style="font-family:'Playfair Display',serif;color:#701C2B;margin-top:0;">Create First Admin</h1>
  <p style="font-size:0.875rem;color:#6B5E58;">No administrator exists yet. Create your initial admin account below. This page locks automatically once created.</p>
  <?php if ($error): ?><div class="adm-alert"><?= e($error) ?></div><?php endif; ?>
  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
    <label>Username</label>
    <input class="adm-input" type="text" name="username" required minlength="3" />
    <label>Email</label>
    <input class="adm-input" type="email" name="email" required />
    <label>Password (min 8 characters)</label>
    <input class="adm-input" type="password" name="password" required minlength="8" />
    <button type="submit" class="adm-btn" style="width:100%;">Create Admin Account</button>
  </form>
</div>
<?php bc_admin_footer(); ?>
