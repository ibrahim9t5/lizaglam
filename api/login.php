<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$input = json_decode(file_get_contents('php://input'), true);
$username = $input['username'] ?? '';
$password = $input['password'] ?? '';

if (!$username || !$password) {
    jsonResponse(['error' => 'Username and password required'], 400);
}

// Rate limit by IP
checkRateLimit('login_' . $_SERVER['REMOTE_ADDR']);

// Authenticate against database
$db = getDB();
$stmt = $db->prepare("SELECT id, username, password_hash, role FROM users WHERE username = ?");
$stmt->execute([$username]);
$user = $stmt->fetch();

if ($user && password_verify($password, $user['password_hash'])) {
    session_regenerate_id(true);
    $_SESSION['is_admin'] = true;
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['username'] = $user['username'];
    $_SESSION['role'] = $user['role'];
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    $_SESSION['login_time'] = time();

    jsonResponse(['success' => true, 'csrfToken' => $_SESSION['csrf_token'], 'username' => $user['username'], 'role' => $user['role']]);
} else {
    jsonResponse(['error' => 'Invalid credentials'], 401);
}
