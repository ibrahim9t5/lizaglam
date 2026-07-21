<?php
// Public order API — place new orders
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

// Rate limit order placement
checkRateLimit('order_' . $_SERVER['REMOTE_ADDR'], 5, 300);

$input = json_decode(file_get_contents('php://input'), true);

$name = sanitize($input['customer_name'] ?? '', 100);
$email = sanitize($input['customer_email'] ?? '', 100);
$phone = sanitize($input['customer_phone'] ?? '', 50);
$address = sanitize($input['address'] ?? '', 500);
$city = sanitize($input['city'] ?? '', 100);
$items = $input['items'] ?? [];

if (!$name || !$phone || !$address || !$city || empty($items)) {
    jsonResponse(['error' => 'Name, phone, address, city, and items are required'], 400);
}

// Validate items and calculate prices server-side from DB
$db = getDB();
$cleanItems = [];
$subtotal = 0;

foreach ($items as $item) {
    $itemId = (int)($item['id'] ?? 0);
    $qty = max(1, (int)($item['qty'] ?? 1));

    if ($itemId <= 0 || $qty <= 0) continue;

    // Look up actual price from database
    $stmt = $db->prepare("SELECT id, name, price, img, stock FROM products WHERE id = ?");
    $stmt->execute([$itemId]);
    $product = $stmt->fetch();

    if (!$product) continue;
    if ($product['stock'] < $qty) {
        jsonResponse(['error' => $product['name'] . ' only has ' . $product['stock'] . ' in stock'], 400);
    }

    $cleanItems[] = [
        'id' => $product['id'],
        'name' => $product['name'],
        'price' => (float)$product['price'],
        'qty' => $qty,
        'img' => $product['img'],
    ];
    $subtotal += (float)$product['price'] * $qty;
}

if (empty($cleanItems)) {
    jsonResponse(['error' => 'No valid items in order'], 400);
}

$shipping = $subtotal > 5000 ? 0 : 250;
$total = $subtotal + $shipping;

// Generate order number
$orderNumber = 'LZ-' . strtoupper(substr(uniqid(), -6)) . date('d');

$stmt = $db->prepare("
    INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, address, city, country, items, subtotal, shipping, total, payment_method, status)
    VALUES (?, ?, ?, ?, ?, ?, 'Pakistan', ?, ?, ?, ?, 'COD', 'pending')
");

$stmt->execute([
    $orderNumber,
    $name,
    $email,
    $phone,
    $address,
    $city,
    json_encode($cleanItems),
    $subtotal,
    $shipping,
    $total,
]);

jsonResponse([
    'success' => true,
    'order_number' => $orderNumber,
    'message' => "Order placed successfully! Your order number is $orderNumber",
], 201);
