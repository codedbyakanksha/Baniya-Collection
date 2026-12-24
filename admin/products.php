<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete') {
    if (bc_verify_csrf($_POST['csrf_token'] ?? null)) {
        $delId = (int) ($_POST['id'] ?? 0);
        $pdo->prepare('DELETE FROM products WHERE id = ?')->execute([$delId]);
    }
    header('Location: products.php');
    exit;
}

$rows = $pdo->query(
    'SELECT p.id, p.sku, p.name, p.gender, c.name AS category_name, p.price_inr, p.discount_price_inr, p.is_active
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     ORDER BY p.id DESC'
)->fetchAll();

bc_admin_header('Products — Baniya Collection');
?>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
  <h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin:0;">Products (<?= count($rows) ?>)</h1>
  <a href="product-form.php" class="adm-btn">+ Add Product</a>
</div>
<div class="adm-card" style="overflow-x:auto;">
  <table class="adm-table">
    <thead>
      <tr><th>SKU</th><th>Name</th><th>Gender</th><th>Category</th><th>Price (INR)</th><th>Sale</th><th>Actions</th></tr>
    </thead>
    <tbody>
      <?php foreach ($rows as $r): ?>
      <tr>
        <td><?= e($r['sku']) ?></td>
        <td><?= e($r['name']) ?></td>
        <td><?= e($r['gender']) ?></td>
        <td><?= e($r['category_name']) ?></td>
        <td>&#8377;<?= number_format((float) $r['price_inr'], 0) ?></td>
        <td><?= $r['discount_price_inr'] !== null ? '&#8377;' . number_format((float) $r['discount_price_inr'], 0) : '—' ?></td>
        <td style="white-space:nowrap;">
          <a href="product-form.php?id=<?= (int) $r['id'] ?>" class="adm-btn adm-btn-outline" style="padding:5px 10px;">Edit</a>
          <form method="post" style="display:inline;" onsubmit="return confirm('Delete this product?');">
            <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
            <input type="hidden" name="action" value="delete" />
            <input type="hidden" name="id" value="<?= (int) $r['id'] ?>" />
            <button type="submit" class="adm-btn" style="padding:5px 10px;background:#9B1C2E;border-color:#9B1C2E;">Delete</button>
          </form>
        </td>
      </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
</div>
<?php bc_admin_footer(); ?>
