<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// GET - Return all settings
if ($method === 'GET') {
    $stmt = $db->query("SELECT setting_key, setting_value FROM settings");
    $rows = $stmt->fetchAll();
    $settings = [];
    foreach ($rows as $row) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }
    echo json_encode($settings);
    exit;
}

// PUT - Update settings
if ($method === 'PUT') {
    verifyCsrf();
    $input = json_decode(file_get_contents('php://input'), true);

    if (!is_array($input) || empty($input)) {
        jsonResponse(['error' => 'No settings provided'], 400);
    }

    $allowed = ['email', 'phone', 'whatsapp', 'address', 'hours', 'facebook_url', 'instagram_url'];
    $stmt = $db->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)");

    foreach ($input as $key => $value) {
        if (in_array($key, $allowed)) {
            $stmt->execute([sanitize($key, 50), mb_substr(trim($value), 0, 500)]);
        }
    }

    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
