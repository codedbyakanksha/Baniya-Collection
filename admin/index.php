<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();

$stats = [
    'products'    => (int) $pdo->query('SELECT COUNT(*) FROM products')->fetchColumn(),
    'categories'  => (int) $pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn(),
    'orders'      => (int) $pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn(),
    'customers'   => (int) $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'subscribers' => (int) $pdo->query('SELECT COUNT(*) FROM newsletter_subscribers')->fetchColumn(),
];

bc_admin_header('Dashboard — Baniya Collection');
?>
<h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin-top:0;">Atelier Dashboard</h1>
<div class="adm-stats">
  <div class="adm-stat"><span>Products</span><strong><?= $stats['products'] ?></strong></div>
  <div class="adm-stat"><span>Categories</span><strong><?= $stats['categories'] ?></strong></div>
  <div class="adm-stat"><span>Demo Orders</span><strong><?= $stats['orders'] ?></strong></div>
  <div class="adm-stat"><span>Customers</span><strong><?= $stats['customers'] ?></strong></div>
  <div class="adm-stat"><span>Newsletter</span><strong><?= $stats['subscribers'] ?></strong></div>
</div>

<div class="adm-card">
  <h2 style="font-family:'Playfair Display',serif;margin-top:0;">Quick Management</h2>
  <div style="display:flex;gap:12px;flex-wrap:wrap;">
    <a href="product-form.php" class="adm-btn">+ Add New Product</a>
    <a href="products.php" class="adm-btn adm-btn-outline">Manage Products</a>
    <a href="categories.php" class="adm-btn adm-btn-outline">Manage Categories</a>
    <a href="orders.php" class="adm-btn adm-btn-outline">View Orders</a>
    <a href="customers.php" class="adm-btn adm-btn-outline">View Customers</a>
  </div>
</div>
<?php bc_admin_footer(); ?>
