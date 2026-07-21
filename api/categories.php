<?php
// Public categories API
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$db = getDB();
$stmt = $db->query("SELECT name, slug FROM categories ORDER BY sort_order ASC, name ASC");
echo json_encode($stmt->fetchAll());
