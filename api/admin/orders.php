<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// GET - List all orders (newest first)
if ($method === 'GET') {
    // Single order detail
    if (!empty($_GET['id'])) {
        $stmt = $db->prepare("SELECT * FROM orders WHERE id = ?");
        $stmt->execute([(int)$_GET['id']]);
        $order = $stmt->fetch();
        if (!$order) jsonResponse(['error' => 'Order not found'], 404);
        $order['id'] = (int)$order['id'];
        $order['items'] = json_decode($order['items'], true);
        $order['subtotal'] = (float)$order['subtotal'];
        $order['shipping'] = (float)$order['shipping'];
        $order['total'] = (float)$order['total'];
        echo json_encode($order);
        exit;
    }

    // List all orders
    $stmt = $db->query("SELECT * FROM orders ORDER BY created_at DESC");
    $orders = $stmt->fetchAll();
    foreach ($orders as &$o) {
        $o['id'] = (int)$o['id'];
        $o['items'] = json_decode($o['items'], true);
        $o['subtotal'] = (float)$o['subtotal'];
        $o['shipping'] = (float)$o['shipping'];
        $o['total'] = (float)$o['total'];
    }
    echo json_encode($orders);
    exit;
}

// PUT - Update order status/notes
if ($method === 'PUT') {
    verifyCsrf();
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Order ID required'], 400);

    $input = json_decode(file_get_contents('php://input'), true);

    $fields = [];
    $values = [];

    if (isset($input['status'])) {
        $allowed = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
        if (!in_array($input['status'], $allowed)) {
            jsonResponse(['error' => 'Invalid status'], 400);
        }
        $fields[] = 'status = ?';
        $values[] = $input['status'];
    }

    if (array_key_exists('notes', $input)) {
        $fields[] = 'notes = ?';
        $values[] = mb_substr(trim($input['notes']), 0, 1000);
    }

    if (empty($fields)) jsonResponse(['error' => 'No fields to update'], 400);

    $values[] = $id;
    $sql = "UPDATE orders SET " . implode(', ', $fields) . " WHERE id = ?";
    $db->prepare($sql)->execute($values);

    jsonResponse(['success' => true]);
}

// DELETE - Remove order
if ($method === 'DELETE') {
    verifyCsrf();
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Order ID required'], 400);

    $stmt = $db->prepare("SELECT id FROM orders WHERE id = ?");
    $stmt->execute([$id]);
    if (!$stmt->fetch()) jsonResponse(['error' => 'Order not found'], 404);

    $db->prepare("DELETE FROM orders WHERE id = ?")->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
