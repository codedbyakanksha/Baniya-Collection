<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();
$users = $pdo->query('SELECT id, full_name, email, phone, created_at FROM users ORDER BY id DESC')->fetchAll();

bc_admin_header('Customers — Baniya Collection');
?>
<h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin-top:0;">Registered Customers (<?= count($users) ?>)</h1>
<div class="adm-card" style="overflow-x:auto;">
  <?php if (empty($users)): ?>
    <p style="color:#6B5E58;">No registered customers yet.</p>
  <?php else: ?>
  <table class="adm-table">
    <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr></thead>
    <tbody>
      <?php foreach ($users as $u): ?>
      <tr>
        <td><?= (int) $u['id'] ?></td>
        <td><?= e($u['full_name']) ?></td>
        <td><?= e($u['email']) ?></td>
        <td><?= e($u['phone'] ?? '—') ?></td>
        <td><?= e($u['created_at']) ?></td>
      </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
  <?php endif; ?>
</div>
<?php bc_admin_footer(); ?>
