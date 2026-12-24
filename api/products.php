<?php
/**
 * GET /api/products.php — Product listing, filtering, search, or single product (?sku= / ?id=).
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

try {
    $pdo = bc_get_pdo();

    $sku = trim((string) ($_GET['sku'] ?? $_GET['id'] ?? ''));
    if ($sku !== '') {
        $stmt = $pdo->prepare(
            'SELECT p.*, c.name AS category_name, c.slug AS category_slug
             FROM products p
             INNER JOIN categories c ON c.id = p.category_id
             WHERE (p.sku = :sku OR p.id = :id_num) AND p.is_active = 1
             LIMIT 1'
        );
        $stmt->execute([':sku' => $sku, ':id_num' => ctype_digit($sku) ? (int) $sku : 0]);
        $product = $stmt->fetch();
        if (!$product) {
            bc_json(['ok' => false, 'error' => 'Product not found.'], 404);
        }

        $imgStmt = $pdo->prepare('SELECT image_path FROM product_images WHERE product_id = ? ORDER BY sort_order ASC, id ASC');
        $imgStmt->execute([$product['id']]);
        $sizeStmt = $pdo->prepare('SELECT size_label, stock_qty FROM product_sizes WHERE product_id = ? ORDER BY id ASC');
        $sizeStmt->execute([$product['id']]);

        $product['images'] = $imgStmt->fetchAll(PDO::FETCH_COLUMN);
        $product['sizes'] = $sizeStmt->fetchAll();
        bc_json(['ok' => true, 'product' => $product]);
    }

    $where = ['p.is_active = 1'];
    $params = [];

    $gender = trim((string) ($_GET['gender'] ?? ''));
    if (in_array($gender, ['Men', 'Women', 'Unisex'], true)) {
        $where[] = 'p.gender = :gender';
        $params[':gender'] = $gender;
    }

    $category = trim((string) ($_GET['category'] ?? ''));
    if ($category !== '' && $category !== 'All') {
        $where[] = '(c.name = :category OR c.slug = :category_slug)';
        $params[':category'] = $category;
        $params[':category_slug'] = $category;
    }

    $q = trim((string) ($_GET['q'] ?? ''));
    if ($q !== '') {
        $where[] = '(p.name LIKE :q1 OR p.description LIKE :q2 OR c.name LIKE :q3)';
        $like = '%' . $q . '%';
        $params[':q1'] = $like;
        $params[':q2'] = $like;
        $params[':q3'] = $like;
    }

    if (!empty($_GET['new_arrivals'])) {
        $where[] = 'p.is_new_arrival = 1';
    }
    if (!empty($_GET['bestsellers'])) {
        $where[] = 'p.is_bestseller = 1';
    }
    if (!empty($_GET['sale'])) {
        $where[] = 'p.discount_price_inr IS NOT NULL AND p.discount_price_inr < p.price_inr';
    }

    $sort = (string) ($_GET['sort'] ?? 'featured');
    $orderSql = match ($sort) {
        'price-asc'  => 'COALESCE(p.discount_price_inr, p.price_inr) ASC',
        'price-desc' => 'COALESCE(p.discount_price_inr, p.price_inr) DESC',
        'newest'     => 'p.is_new_arrival DESC, p.id DESC',
        default      => 'p.is_bestseller DESC, p.id ASC',
    };

    $sql = 'SELECT p.*, c.name AS category_name,
                   (SELECT image_path FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.is_primary DESC, pi.sort_order ASC LIMIT 1) AS primary_image
            FROM products p
            INNER JOIN categories c ON c.id = p.category_id
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY ' . $orderSql;

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    bc_json(['ok' => true, 'products' => $stmt->fetchAll()]);
} catch (Throwable $e) {
    bc_json(['ok' => false, 'error' => 'Unable to load products right now.'], 500);
}
