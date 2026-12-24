<?php
/**
 * /api/orders.php — Demo checkout order creation & authenticated order history.
 * Never stores card numbers, CVV, or banking credentials.
 */
declare(strict_types=1);

require_once __DIR__ . '/../includes/security.php';
require_once __DIR__ . '/../config/database.php';

bc_start_session();
$user = $_SESSION['bc_user'] ?? null;

try {
    $pdo = bc_get_pdo();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        if (!$user) {
            bc_json(['ok' => false, 'error' => 'Sign in to view saved orders.'], 401);
        }
        $stmt = $pdo->prepare(
            'SELECT id, order_number, total_inr, payment_mode, order_status, created_at
             FROM orders
             WHERE user_id = ?
             ORDER BY id DESC'
        );
        $stmt->execute([(int) $user['id']]);
        bc_json(['ok' => true, 'orders' => $stmt->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        bc_json(['ok' => false, 'error' => 'Method not allowed.'], 405);
    }

    $data = bc_read_json_body();
    if (empty($data)) {
        $data = $_POST;
    }

    $name = trim((string) ($data['customer_name'] ?? ''));
    $email = strtolower(trim((string) ($data['customer_email'] ?? '')));
    $phone = trim((string) ($data['customer_phone'] ?? ''));
    $address = trim((string) ($data['shipping_address'] ?? ''));
    $city = trim((string) ($data['city'] ?? ''));
    $state = trim((string) ($data['state'] ?? ''));
    $postal = trim((string) ($data['postal_code'] ?? ''));
    $items = is_array($data['items'] ?? null) ? $data['items'] : [];

    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $phone === '' || $address === '' || empty($items)) {
        bc_json(['ok' => false, 'error' => 'Complete shipping details and at least one item are required.'], 422);
    }

    $pdo->beginTransaction();

    $subtotal = 0.0;
    $resolvedItems = [];
    $pLookup = $pdo->prepare('SELECT id, name, price_inr, discount_price_inr FROM products WHERE (sku = ? OR id = ?) AND is_active = 1 LIMIT 1');

    foreach ($items as $row) {
        $sku = trim((string) ($row['id'] ?? $row['sku'] ?? ''));
        $qty = max(1, min(20, (int) ($row['qty'] ?? 1)));
        $size = substr(trim((string) ($row['size'] ?? 'M')), 0, 16);
        $color = substr(trim((string) ($row['color'] ?? 'Default')), 0, 60);

        $pLookup->execute([$sku, ctype_digit($sku) ? (int) $sku : 0]);
        $prod = $pLookup->fetch();
        if (!$prod) {
            continue;
        }
        $unit = $prod['discount_price_inr'] !== null ? (float) $prod['discount_price_inr'] : (float) $prod['price_inr'];
        $subtotal += $unit * $qty;
        $resolvedItems[] = [
            'product_id' => (int) $prod['id'],
            'product_name' => $prod['name'],
            'size_label' => $size,
            'color_name' => $color,
            'unit_price_inr' => $unit,
            'quantity' => $qty,
        ];
    }

    if (empty($resolvedItems)) {
        $pdo->rollBack();
        bc_json(['ok' => false, 'error' => 'No valid catalog items in order.'], 422);
    }

    $shipping = $subtotal >= 999 ? 0.0 : 99.0;
    $total = $subtotal + $shipping;
    $orderNum = 'BC-' . date('Ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));

    $ordIns = $pdo->prepare(
        'INSERT INTO orders (order_number, user_id, customer_name, customer_email, customer_phone, shipping_address, city, state, postal_code, subtotal_inr, shipping_inr, total_inr, payment_mode, order_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $ordIns->execute([
        $orderNum,
        $user ? (int) $user['id'] : null,
        $name,
        $email,
        $phone,
        $address,
        $city,
        $state,
        $postal,
        $subtotal,
        $shipping,
        $total,
        'Demo Checkout',
        'Pending (Demo)',
    ]);
    $orderId = (int) $pdo->lastInsertId();

    $itemIns = $pdo->prepare(
        'INSERT INTO order_items (order_id, product_id, product_name, size_label, color_name, unit_price_inr, quantity)
         VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($resolvedItems as $ri) {
        $itemIns->execute([
            $orderId,
            $ri['product_id'],
            $ri['product_name'],
            $ri['size_label'],
            $ri['color_name'],
            $ri['unit_price_inr'],
            $ri['quantity'],
        ]);
    }

    $pdo->commit();
    bc_json([
        'ok' => true,
        'order_number' => $orderNum,
        'total_inr' => $total,
        'payment_mode' => 'Demo Checkout',
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    bc_json(['ok' => false, 'error' => 'Unable to place demo order right now.'], 500);
}
