<?php
/**
 * /api/cart.php — MySQL-backed shopping cart (GET, POST add/update/remove/clear).
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

bc_start_session();
$visitorToken = bc_visitor_token();
$userId = $_SESSION['bc_user']['id'] ?? null;

function bc_get_or_create_cart_id(PDO $pdo, ?int $userId, string $token): int
{
    $stmt = $pdo->prepare('SELECT id FROM carts WHERE session_token = ? LIMIT 1');
    $stmt->execute([$token]);
    $row = $stmt->fetch();
    if ($row) {
        return (int) $row['id'];
    }
    $ins = $pdo->prepare('INSERT INTO carts (user_id, session_token) VALUES (?, ?)');
    $ins->execute([$userId, $token]);
    return (int) $pdo->lastInsertId();
}

try {
    $pdo = bc_get_pdo();
    $cartId = bc_get_or_create_cart_id($pdo, $userId, $visitorToken);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->prepare(
            'SELECT ci.id, ci.product_id, p.sku, p.name, ci.size_label, ci.color_name, ci.quantity,
                    p.price_inr, p.discount_price_inr,
                    (SELECT image_path FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.is_primary DESC, pi.sort_order ASC LIMIT 1) AS image_path
             FROM cart_items ci
             INNER JOIN products p ON p.id = ci.product_id
             WHERE ci.cart_id = ?'
        );
        $stmt->execute([$cartId]);
        bc_json(['ok' => true, 'items' => $stmt->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        bc_json(['ok' => false, 'error' => 'Method not allowed.'], 405);
    }

    $data = bc_read_json_body();
    if (empty($data)) {
        $data = $_POST;
    }
    $action = (string) ($data['action'] ?? 'add');

    if ($action === 'add') {
        $sku = trim((string) ($data['sku'] ?? $data['product_id'] ?? ''));
        $size = substr(trim((string) ($data['size'] ?? 'M')), 0, 16);
        $color = substr(trim((string) ($data['color'] ?? 'Default')), 0, 60);
        $qty = max(1, min(20, (int) ($data['qty'] ?? 1)));

        $pStmt = $pdo->prepare('SELECT id FROM products WHERE (sku = ? OR id = ?) AND is_active = 1 LIMIT 1');
        $pStmt->execute([$sku, ctype_digit($sku) ? (int) $sku : 0]);
        $prod = $pStmt->fetch();
        if (!$prod) {
            bc_json(['ok' => false, 'error' => 'Product not found.'], 404);
        }

        $up = $pdo->prepare(
            'INSERT INTO cart_items (cart_id, product_id, size_label, color_name, quantity)
             VALUES (?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE quantity = LEAST(20, quantity + VALUES(quantity))'
        );
        $up->execute([$cartId, (int) $prod['id'], $size, $color, $qty]);
        bc_json(['ok' => true]);
    }

    if ($action === 'update') {
        $itemId = (int) ($data['item_id'] ?? 0);
        $qty = (int) ($data['qty'] ?? 1);
        if ($qty <= 0) {
            $del = $pdo->prepare('DELETE FROM cart_items WHERE id = ? AND cart_id = ?');
            $del->execute([$itemId, $cartId]);
        } else {
            $upd = $pdo->prepare('UPDATE cart_items SET quantity = LEAST(20, ?) WHERE id = ? AND cart_id = ?');
            $upd->execute([$qty, $itemId, $cartId]);
        }
        bc_json(['ok' => true]);
    }

    if ($action === 'remove') {
        $itemId = (int) ($data['item_id'] ?? 0);
        $del = $pdo->prepare('DELETE FROM cart_items WHERE id = ? AND cart_id = ?');
        $del->execute([$itemId, $cartId]);
        bc_json(['ok' => true]);
    }

    if ($action === 'clear') {
        $del = $pdo->prepare('DELETE FROM cart_items WHERE cart_id = ?');
        $del->execute([$cartId]);
        bc_json(['ok' => true]);
    }

    bc_json(['ok' => false, 'error' => 'Invalid cart action.'], 400);
} catch (Throwable $e) {
    bc_json(['ok' => false, 'error' => 'Cart service unavailable.'], 500);
}
