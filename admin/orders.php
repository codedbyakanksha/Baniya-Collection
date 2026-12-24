<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && bc_verify_csrf($_POST['csrf_token'] ?? null)) {
    $oid = (int) ($_POST['order_id'] ?? 0);
    $status = (string) ($_POST['order_status'] ?? 'Pending (Demo)');
    $allowed = ['Pending (Demo)', 'Confirmed (Demo)', 'Shipped (Demo)', 'Delivered (Demo)', 'Cancelled'];
    if ($oid > 0 && in_array($status, $allowed, true)) {
        $pdo->prepare('UPDATE orders SET order_status = ? WHERE id = ?')->execute([$status, $oid]);
    }
    header('Location: orders.php');
    exit;
}

$orders = $pdo->query('SELECT * FROM orders ORDER BY id DESC')->fetchAll();

bc_admin_header('Orders — Baniya Collection');
?>
<h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin-top:0;">Demo Orders (<?= count($orders) ?>)</h1>
<div class="adm-card" style="overflow-x:auto;">
  <?php if (empty($orders)): ?>
    <p style="color:#6B5E58;">No orders placed yet.</p>
  <?php else: ?>
  <table class="adm-table">
    <thead><tr><th>Order #</th><th>Customer</th><th>Email</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
    <tbody>
      <?php foreach ($orders as $o): ?>
      <tr>
        <td><?= e($o['order_number']) ?></td>
        <td><?= e($o['customer_name']) ?></td>
        <td><?= e($o['customer_email']) ?></td>
        <td>&#8377;<?= number_format((float) $o['total_inr'], 0) ?></td>
        <td>
          <form method="post" style="display:flex;gap:6px;">
            <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
            <input type="hidden" name="order_id" value="<?= (int) $o['id'] ?>" />
            <select name="order_status" class="adm-select" style="margin:0;padding:4px 8px;">
              <?php foreach (['Pending (Demo)', 'Confirmed (Demo)', 'Shipped (Demo)', 'Delivered (Demo)', 'Cancelled'] as $st): ?>
              <option value="<?= $st ?>" <?= ($o['order_status'] === $st) ? 'selected' : '' ?>><?= $st ?></option>
              <?php endforeach; ?>
            </select>
            <button type="submit" class="adm-btn" style="padding:4px 10px;">Save</button>
          </form>
        </td>
        <td><?= e($o['created_at']) ?></td>
      </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
  <?php endif; ?>
</div>
<?php bc_admin_footer(); ?>
