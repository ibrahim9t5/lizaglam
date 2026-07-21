<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// GET - List all products (admin view with stock)
if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM products ORDER BY id ASC");
    $products = $stmt->fetchAll();
    foreach ($products as &$p) {
        $p['id'] = (int)$p['id'];
        $p['price'] = (float)$p['price'];
        $p['stock'] = (int)$p['stock'];
    }
    echo json_encode($products);
    exit;
}

// All write operations need CSRF
verifyCsrf();
$input = json_decode(file_get_contents('php://input'), true);

// POST - Create product
if ($method === 'POST') {
    $name = sanitize($input['name'] ?? '', 100);
    $category = sanitize($input['category'] ?? '', 50);
    $price = (float)($input['price'] ?? 0);
    $badge = sanitize($input['badge'] ?? '', 20);
    $stock = (int)($input['stock'] ?? 0);
    $img = sanitize($input['img'] ?? '', 500);

    if (!$name || !$category || $price <= 0) {
        jsonResponse(['error' => 'Name, category, and price are required'], 400);
    }

    $stmt = $db->prepare("INSERT INTO products (name, category, price, badge, stock, img) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $category, $price, $badge, max(0, $stock), $img]);

    jsonResponse([
        'id' => (int)$db->lastInsertId(),
        'name' => $name,
        'category' => $category,
        'price' => $price,
        'badge' => $badge,
        'stock' => max(0, $stock),
        'img' => $img,
    ], 201);
}

// PUT - Update product
if ($method === 'PUT') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Product ID required'], 400);

    // Check product exists
    $stmt = $db->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->execute([$id]);
    $product = $stmt->fetch();
    if (!$product) jsonResponse(['error' => 'Product not found'], 404);

    // Build dynamic update
    $fields = [];
    $values = [];

    if (isset($input['name'])) { $fields[] = 'name = ?'; $values[] = sanitize($input['name'], 100); }
    if (isset($input['category'])) { $fields[] = 'category = ?'; $values[] = sanitize($input['category'], 50); }
    if (isset($input['price'])) { $fields[] = 'price = ?'; $values[] = (float)$input['price']; }
    if (array_key_exists('badge', $input)) { $fields[] = 'badge = ?'; $values[] = sanitize($input['badge'], 20); }
    if (isset($input['stock'])) { $fields[] = 'stock = ?'; $values[] = max(0, (int)$input['stock']); }
    if (isset($input['img'])) { $fields[] = 'img = ?'; $values[] = sanitize($input['img'], 500); }

    if (empty($fields)) jsonResponse(['error' => 'No fields to update'], 400);

    $values[] = $id;
    $sql = "UPDATE products SET " . implode(', ', $fields) . " WHERE id = ?";
    $db->prepare($sql)->execute($values);

    // Return updated product
    $stmt = $db->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->execute([$id]);
    $updated = $stmt->fetch();
    $updated['id'] = (int)$updated['id'];
    $updated['price'] = (float)$updated['price'];
    $updated['stock'] = (int)$updated['stock'];

    echo json_encode($updated);
    exit;
}

// DELETE - Remove product
if ($method === 'DELETE') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Product ID required'], 400);

    $stmt = $db->prepare("SELECT img FROM products WHERE id = ?");
    $stmt->execute([$id]);
    $product = $stmt->fetch();

    if (!$product) jsonResponse(['error' => 'Product not found'], 404);

    // Delete uploaded image if local
    if ($product['img'] && strpos($product['img'], '/uploads/') === 0) {
        $imgPath = __DIR__ . '/../../' . ltrim($product['img'], '/');
        if (file_exists($imgPath)) unlink($imgPath);
    }

    $db->prepare("DELETE FROM products WHERE id = ?")->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
