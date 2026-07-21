<?php
// Public products API - returns in-stock products (no stock count exposed)
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$db = getDB();
$stmt = $db->query("SELECT id, name, category, price, badge, img FROM products WHERE stock > 0 ORDER BY id ASC");
$products = $stmt->fetchAll();

// Cast numeric fields
foreach ($products as &$p) {
    $p['id'] = (int)$p['id'];
    $p['price'] = (float)$p['price'];
}

echo json_encode($products);
