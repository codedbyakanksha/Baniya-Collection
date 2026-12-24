<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && bc_verify_csrf($_POST['csrf_token'] ?? null)) {
    $name = trim((string) ($_POST['name'] ?? ''));
    $desc = trim((string) ($_POST['description'] ?? ''));
    if ($name !== '') {
        $slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));
        $pdo->prepare('INSERT IGNORE INTO categories (name, slug, description) VALUES (?, ?, ?)')->execute([$name, $slug, $desc]);
    }
    header('Location: categories.php');
    exit;
}

$cats = $pdo->query('SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS prod_count FROM categories c ORDER BY c.id ASC')->fetchAll();

bc_admin_header('Categories — Baniya Collection');
?>
<h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin-top:0;">Categories</h1>
<div class="adm-card" style="max-width:520px;">
  <h2 style="font-family:'Playfair Display',serif;margin-top:0;">Add Category</h2>
  <form method="post">
    <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
    <input class="adm-input" type="text" name="name" placeholder="Category Name" required />
    <input class="adm-input" type="text" name="description" placeholder="Short description" />
    <button type="submit" class="adm-btn">Add Category</button>
  </form>
</div>
<div class="adm-card">
  <table class="adm-table">
    <thead><tr><th>ID</th><th>Name</th><th>Slug</th><th>Products</th></tr></thead>
    <tbody>
      <?php foreach ($cats as $c): ?>
      <tr>
        <td><?= (int) $c['id'] ?></td>
        <td><?= e($c['name']) ?></td>
        <td><?= e($c['slug']) ?></td>
        <td><?= (int) $c['prod_count'] ?></td>
      </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
</div>
<?php bc_admin_footer(); ?>
