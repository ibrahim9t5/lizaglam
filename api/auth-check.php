<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

// Check session expiry (2 hours)
if (!empty($_SESSION['is_admin']) && !empty($_SESSION['login_time'])) {
    if (time() - $_SESSION['login_time'] > 7200) {
        $_SESSION = [];
        session_destroy();
        echo json_encode(['authenticated' => false]);
        exit;
    }
}

if (!empty($_SESSION['is_admin'])) {
    echo json_encode([
        'authenticated' => true,
        'csrfToken' => generateCsrfToken(),
    ]);
} else {
    echo json_encode(['authenticated' => false]);
}
