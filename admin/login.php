<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_start_session();
if (bc_current_admin()) {
    header('Location: index.php');
    exit;
}

$pdo = bc_get_pdo();
$adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
if ($adminCount === 0) {
    header('Location: setup.php');
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!bc_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Invalid security token.';
    } else {
        $login = trim((string) ($_POST['login'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');

        $stmt = $pdo->prepare('SELECT id, username, email, password_hash, role, is_active FROM admin_users WHERE (username = ? OR email = ?) LIMIT 1');
        $stmt->execute([$login, strtolower($login)]);
        $admin = $stmt->fetch();

        if (!$admin || !$admin['is_active'] || !password_verify($password, $admin['password_hash'])) {
            $error = 'Invalid administrator credentials.';
        } else {
            session_regenerate_id(true);
            $_SESSION['bc_admin'] = [
                'id' => (int) $admin['id'],
                'username' => $admin['username'],
                'email' => $admin['email'],
                'role' => $admin['role'],
            ];
            $pdo->prepare('UPDATE admin_users SET last_login_at = NOW() WHERE id = ?')->execute([$admin['id']]);
            header('Location: index.php');
            exit;
        }
    }
}

bc_admin_header('Admin Sign In — Baniya Collection');
?>
<div class="adm-card" style="max-width:420px;margin:48px auto;">
  <h1 style="font-family:'Playfair Display',serif;color:#701C2B;margin-top:0;">Admin Sign In</h1>
  <?php if (!empty($_GET['setup'])): ?><div class="adm-alert">Admin account created. Sign in below.</div><?php endif; ?>
  <?php if ($error): ?><div class="adm-alert"><?= e($error) ?></div><?php endif; ?>
  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
    <label>Username or Email</label>
    <input class="adm-input" type="text" name="login" required />
    <label>Password</label>
    <input class="adm-input" type="password" name="password" required />
    <button type="submit" class="adm-btn" style="width:100%;">Sign In</button>
  </form>
</div>
<?php bc_admin_footer(); ?>
