<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// GET - List all users
if ($method === 'GET') {
    $stmt = $db->query("SELECT id, username, email, role, created_at FROM users ORDER BY id ASC");
    $users = $stmt->fetchAll();
    foreach ($users as &$u) {
        $u['id'] = (int)$u['id'];
    }
    echo json_encode($users);
    exit;
}

// All write operations need CSRF
verifyCsrf();
$input = json_decode(file_get_contents('php://input'), true);

// POST - Create user
if ($method === 'POST') {
    $username = sanitize($input['username'] ?? '', 50);
    $password = $input['password'] ?? '';
    $email = sanitize($input['email'] ?? '', 100);
    $role = in_array($input['role'] ?? '', ['admin', 'editor']) ? $input['role'] : 'editor';

    if (!$username || !$password) {
        jsonResponse(['error' => 'Username and password are required'], 400);
    }

    if (strlen($password) < 6) {
        jsonResponse(['error' => 'Password must be at least 6 characters'], 400);
    }

    // Check if username already exists
    $stmt = $db->prepare("SELECT id FROM users WHERE username = ?");
    $stmt->execute([$username]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Username already exists'], 409);
    }

    $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
    $stmt = $db->prepare("INSERT INTO users (username, password_hash, email, role) VALUES (?, ?, ?, ?)");
    $stmt->execute([$username, $hash, $email, $role]);

    jsonResponse([
        'id' => (int)$db->lastInsertId(),
        'username' => $username,
        'email' => $email,
        'role' => $role,
    ], 201);
}

// PUT - Update user
if ($method === 'PUT') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'User ID required'], 400);

    $stmt = $db->prepare("SELECT * FROM users WHERE id = ?");
    $stmt->execute([$id]);
    $user = $stmt->fetch();
    if (!$user) jsonResponse(['error' => 'User not found'], 404);

    $fields = [];
    $values = [];

    if (isset($input['username'])) {
        $newUsername = sanitize($input['username'], 50);
        // Check uniqueness
        $check = $db->prepare("SELECT id FROM users WHERE username = ? AND id != ?");
        $check->execute([$newUsername, $id]);
        if ($check->fetch()) {
            jsonResponse(['error' => 'Username already taken'], 409);
        }
        $fields[] = 'username = ?';
        $values[] = $newUsername;
    }

    if (!empty($input['password'])) {
        if (strlen($input['password']) < 6) {
            jsonResponse(['error' => 'Password must be at least 6 characters'], 400);
        }
        $fields[] = 'password_hash = ?';
        $values[] = password_hash($input['password'], PASSWORD_BCRYPT, ['cost' => 12]);
    }

    if (array_key_exists('email', $input)) {
        $fields[] = 'email = ?';
        $values[] = sanitize($input['email'], 100);
    }

    if (isset($input['role']) && in_array($input['role'], ['admin', 'editor'])) {
        // Prevent removing the last admin
        if ($input['role'] !== 'admin' && $user['role'] === 'admin') {
            $adminCount = $db->query("SELECT COUNT(*) FROM users WHERE role = 'admin'")->fetchColumn();
            if ($adminCount <= 1) {
                jsonResponse(['error' => 'Cannot remove the last admin'], 400);
            }
        }
        $fields[] = 'role = ?';
        $values[] = $input['role'];
    }

    if (empty($fields)) jsonResponse(['error' => 'No fields to update'], 400);

    $values[] = $id;
    $sql = "UPDATE users SET " . implode(', ', $fields) . " WHERE id = ?";
    $db->prepare($sql)->execute($values);

    $stmt = $db->prepare("SELECT id, username, email, role, created_at FROM users WHERE id = ?");
    $stmt->execute([$id]);
    $updated = $stmt->fetch();
    $updated['id'] = (int)$updated['id'];

    echo json_encode($updated);
    exit;
}

// DELETE - Remove user
if ($method === 'DELETE') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'User ID required'], 400);

    // Prevent deleting yourself
    if ($id === (int)($_SESSION['user_id'] ?? 0)) {
        jsonResponse(['error' => 'Cannot delete your own account'], 400);
    }

    // Prevent deleting the last admin
    $stmt = $db->prepare("SELECT role FROM users WHERE id = ?");
    $stmt->execute([$id]);
    $user = $stmt->fetch();
    if (!$user) jsonResponse(['error' => 'User not found'], 404);

    if ($user['role'] === 'admin') {
        $adminCount = $db->query("SELECT COUNT(*) FROM users WHERE role = 'admin'")->fetchColumn();
        if ($adminCount <= 1) {
            jsonResponse(['error' => 'Cannot delete the last admin'], 400);
        }
    }

    $db->prepare("DELETE FROM users WHERE id = ?")->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
