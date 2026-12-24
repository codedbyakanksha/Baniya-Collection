<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/_layout.php';

bc_require_admin();
$pdo = bc_get_pdo();
$categories = $pdo->query('SELECT id, name FROM categories ORDER BY name ASC')->fetchAll();

$editId = (int) ($_GET['id'] ?? 0);
$product = null;
if ($editId > 0) {
    $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
    $stmt->execute([$editId]);
    $product = $stmt->fetch();
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!bc_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Invalid security token.';
    } else {
        $sku = trim((string) ($_POST['sku'] ?? ''));
        $name = trim((string) ($_POST['name'] ?? ''));
        $gender = in_array($_POST['gender'] ?? '', ['Men', 'Women', 'Unisex'], true) ? $_POST['gender'] : 'Men';
        $catId = (int) ($_POST['category_id'] ?? 1);
        $desc = trim((string) ($_POST['description'] ?? ''));
        $fabric = trim((string) ($_POST['fabric'] ?? ''));
        $care = trim((string) ($_POST['care'] ?? ''));
        $price = (float) ($_POST['price_inr'] ?? 0);
        $discount = $_POST['discount_price_inr'] !== '' ? (float) $_POST['discount_price_inr'] : null;
        $badge = trim((string) ($_POST['badge'] ?? '')) ?: null;
        $isBest = !empty($_POST['is_bestseller']) ? 1 : 0;
        $isNew = !empty($_POST['is_new_arrival']) ? 1 : 0;
        $slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));

        if ($sku === '' || $name === '' || $price <= 0) {
            $error = 'SKU, Product Name, and a valid Price are required.';
        } else {
            try {
                $uploadedPath = bc_handle_image_upload($_FILES['image_file'] ?? [], __DIR__ . '/../assets/images/products');
                if ($product) {
                    $upd = $pdo->prepare(
                        'UPDATE products SET sku=?, gender=?, category_id=?, name=?, slug=?, description=?, fabric=?, care=?, price_inr=?, discount_price_inr=?, badge=?, is_bestseller=?, is_new_arrival=? WHERE id=?'
                    );
                    $upd->execute([$sku, $gender, $catId, $name, $slug, $desc, $fabric, $care, $price, $discount, $badge, $isBest, $isNew, $product['id']]);
                    $pid = (int) $product['id'];
                } else {
                    $ins = $pdo->prepare(
                        'INSERT INTO products (sku, gender, category_id, name, slug, description, fabric, care, price_inr, discount_price_inr, badge, is_bestseller, is_new_arrival) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)'
                    );
                    $ins->execute([$sku, $gender, $catId, $name, $slug, $desc, $fabric, $care, $price, $discount, $badge, $isBest, $isNew]);
                    $pid = (int) $pdo->lastInsertId();
                    foreach (['S', 'M', 'L', 'XL'] as $sz) {
                        $pdo->prepare('INSERT IGNORE INTO product_sizes (product_id, size_label, stock_qty) VALUES (?, ?, 20)')->execute([$pid, $sz]);
                    }
                }
                if ($uploadedPath) {
                    $pdo->prepare('UPDATE product_images SET is_primary = 0 WHERE product_id = ?')->execute([$pid]);
                    $pdo->prepare('INSERT INTO product_images (product_id, image_path, sort_order, is_primary) VALUES (?, ?, 0, 1)')->execute([$pid, $uploadedPath]);
                }
                header('Location: products.php');
                exit;
            } catch (Throwable $ex) {
                $error = $ex->getMessage();
            }
        }
    }
}

bc_admin_header(($product ? 'Edit' : 'Add') . ' Product — Baniya Collection');
?>
<h1 style="font-family:'Playfair Display',serif;color:#3B0D16;margin-top:0;"><?= $product ? 'Edit Product' : 'Add New Product' ?></h1>
<div class="adm-card" style="max-width:720px;">
  <?php if ($error): ?><div class="adm-alert"><?= e($error) ?></div><?php endif; ?>
  <form method="post" enctype="multipart/form-data">
    <input type="hidden" name="csrf_token" value="<?= e(bc_csrf_token()) ?>" />
    <label>SKU</label>
    <input class="adm-input" type="text" name="sku" value="<?= e($product['sku'] ?? '') ?>" required />
    <label>Product Name</label>
    <input class="adm-input" type="text" name="name" value="<?= e($product['name'] ?? '') ?>" required />
    <label>Gender</label>
    <select class="adm-select" name="gender">
      <?php foreach (['Men', 'Women', 'Unisex'] as $g): ?>
      <option value="<?= $g ?>" <?= (($product['gender'] ?? 'Men') === $g) ? 'selected' : '' ?>><?= $g ?></option>
      <?php endforeach; ?>
    </select>
    <label>Category</label>
    <select class="adm-select" name="category_id">
      <?php foreach ($categories as $c): ?>
      <option value="<?= (int) $c['id'] ?>" <?= ((int) ($product['category_id'] ?? 1) === (int) $c['id']) ? 'selected' : '' ?>><?= e($c['name']) ?></option>
      <?php endforeach; ?>
    </select>
    <label>Price (INR)</label>
    <input class="adm-input" type="number" step="0.01" name="price_inr" value="<?= e((string) ($product['price_inr'] ?? '')) ?>" required />
    <label>Discount Price (INR, optional)</label>
    <input class="adm-input" type="number" step="0.01" name="discount_price_inr" value="<?= e((string) ($product['discount_price_inr'] ?? '')) ?>" />
    <label>Badge (optional)</label>
    <input class="adm-input" type="text" name="badge" value="<?= e($product['badge'] ?? '') ?>" />
    <label>Description</label>
    <textarea class="adm-textarea" name="description" rows="4" required><?= e($product['description'] ?? '') ?></textarea>
    <label>Fabric</label>
    <input class="adm-input" type="text" name="fabric" value="<?= e($product['fabric'] ?? '') ?>" />
    <label>Care Instructions</label>
    <input class="adm-input" type="text" name="care" value="<?= e($product['care'] ?? '') ?>" />
    <label>Product Image (JPG/PNG/WebP, max 3 MB)</label>
    <input class="adm-input" type="file" name="image_file" accept="image/jpeg,image/png,image/webp" />
    <div style="display:flex;gap:20px;margin-bottom:18px;">
      <label><input type="checkbox" name="is_bestseller" value="1" <?= !empty($product['is_bestseller']) ? 'checked' : '' ?> /> Bestseller</label>
      <label><input type="checkbox" name="is_new_arrival" value="1" <?= !empty($product['is_new_arrival']) ? 'checked' : '' ?> /> New Arrival</label>
    </div>
    <button type="submit" class="adm-btn">Save Product</button>
    <a href="products.php" class="adm-btn adm-btn-outline" style="margin-left:8px;">Cancel</a>
  </form>
</div>
<?php bc_admin_footer(); ?>
