<?php
/**
 * /api/wishlist.php — MySQL-backed wishlist (GET, POST toggle).
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

bc_start_session();
$visitorToken = bc_visitor_token();
$userId = $_SESSION['bc_user']['id'] ?? null;

try {
    $pdo = bc_get_pdo();
    $wRow = null;
    if ($userId) {
        $uStmt = $pdo->prepare('SELECT id, user_id FROM wishlists WHERE user_id = ? LIMIT 1');
        $uStmt->execute([$userId]);
        $wRow = $uStmt->fetch();
    }
    if (!$wRow) {
        $wStmt = $pdo->prepare('SELECT id, user_id FROM wishlists WHERE session_token = ? LIMIT 1');
        $wStmt->execute([$visitorToken]);
        $wRow = $wStmt->fetch();
    }
    if ($wRow) {
        $wishlistId = (int) $wRow['id'];
        if ($userId && empty($wRow['user_id'])) {
            $upd = $pdo->prepare('UPDATE wishlists SET user_id = ? WHERE id = ?');
            $upd->execute([$userId, $wishlistId]);
        }
    } else {
        $ins = $pdo->prepare('INSERT INTO wishlists (user_id, session_token) VALUES (?, ?)');
        $ins->execute([$userId, $visitorToken]);
        $wishlistId = (int) $pdo->lastInsertId();
    }

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->prepare(
            'SELECT p.id, p.sku, p.name, p.price_inr, p.discount_price_inr,
                    (SELECT image_path FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.is_primary DESC, pi.sort_order ASC LIMIT 1) AS image_path
             FROM wishlist_items wi
             INNER JOIN products p ON p.id = wi.product_id
             WHERE wi.wishlist_id = ?'
        );
        $stmt->execute([$wishlistId]);
        bc_json(['ok' => true, 'items' => $stmt->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        bc_json(['ok' => false, 'error' => 'Method not allowed.'], 405);
    }

    $data = bc_read_json_body();
    if (empty($data)) {
        $data = $_POST;
    }
    $sku = trim((string) ($data['sku'] ?? $data['product_id'] ?? ''));

    $pStmt = $pdo->prepare('SELECT id FROM products WHERE (sku = ? OR id = ?) AND is_active = 1 LIMIT 1');
    $pStmt->execute([$sku, ctype_digit($sku) ? (int) $sku : 0]);
    $prod = $pStmt->fetch();
    if (!$prod) {
        bc_json(['ok' => false, 'error' => 'Product not found.'], 404);
    }

    $pid = (int) $prod['id'];
    $chk = $pdo->prepare('SELECT id FROM wishlist_items WHERE wishlist_id = ? AND product_id = ? LIMIT 1');
    $chk->execute([$wishlistId, $pid]);
    if ($chk->fetch()) {
        $del = $pdo->prepare('DELETE FROM wishlist_items WHERE wishlist_id = ? AND product_id = ?');
        $del->execute([$wishlistId, $pid]);
        bc_json(['ok' => true, 'saved' => false]);
    } else {
        $add = $pdo->prepare('INSERT INTO wishlist_items (wishlist_id, product_id) VALUES (?, ?)');
        $add->execute([$wishlistId, $pid]);
        bc_json(['ok' => true, 'saved' => true]);
    }
} catch (Throwable $e) {
    bc_json(['ok' => false, 'error' => 'Wishlist service unavailable.'], 500);
}
