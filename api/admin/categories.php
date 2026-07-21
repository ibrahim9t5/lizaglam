<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

$db = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// GET - List all categories
if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM categories ORDER BY sort_order ASC, name ASC");
    $categories = $stmt->fetchAll();
    foreach ($categories as &$c) {
        $c['id'] = (int)$c['id'];
        $c['sort_order'] = (int)$c['sort_order'];
    }
    echo json_encode($categories);
    exit;
}

// All write operations need CSRF
verifyCsrf();
$input = json_decode(file_get_contents('php://input'), true);

// POST - Create category
if ($method === 'POST') {
    $name = sanitize($input['name'] ?? '', 50);
    $slug = sanitize($input['slug'] ?? '', 50);
    $sortOrder = (int)($input['sort_order'] ?? 0);

    if (!$name || !$slug) {
        jsonResponse(['error' => 'Name and slug are required'], 400);
    }

    // Slug must be lowercase, alphanumeric + hyphens
    $slug = preg_replace('/[^a-z0-9\-]/', '', strtolower($slug));
    if (!$slug) {
        jsonResponse(['error' => 'Invalid slug'], 400);
    }

    // Check unique slug
    $stmt = $db->prepare("SELECT id FROM categories WHERE slug = ?");
    $stmt->execute([$slug]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Category slug already exists'], 400);
    }

    $stmt = $db->prepare("INSERT INTO categories (name, slug, sort_order) VALUES (?, ?, ?)");
    $stmt->execute([$name, $slug, $sortOrder]);

    jsonResponse([
        'id' => (int)$db->lastInsertId(),
        'name' => $name,
        'slug' => $slug,
        'sort_order' => $sortOrder,
    ], 201);
}

// PUT - Update category
if ($method === 'PUT') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Category ID required'], 400);

    $stmt = $db->prepare("SELECT * FROM categories WHERE id = ?");
    $stmt->execute([$id]);
    $category = $stmt->fetch();
    if (!$category) jsonResponse(['error' => 'Category not found'], 404);

    $name = sanitize($input['name'] ?? '', 50);
    $slug = sanitize($input['slug'] ?? '', 50);
    $sortOrder = (int)($input['sort_order'] ?? 0);

    if (!$name || !$slug) {
        jsonResponse(['error' => 'Name and slug are required'], 400);
    }

    $slug = preg_replace('/[^a-z0-9\-]/', '', strtolower($slug));

    // Check unique slug (exclude self)
    $stmt = $db->prepare("SELECT id FROM categories WHERE slug = ? AND id != ?");
    $stmt->execute([$slug, $id]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Category slug already exists'], 400);
    }

    // Update products with old slug to new slug
    $oldSlug = $category['slug'];
    if ($oldSlug !== $slug) {
        $stmt = $db->prepare("UPDATE products SET category = ? WHERE category = ?");
        $stmt->execute([$slug, $oldSlug]);
    }

    $stmt = $db->prepare("UPDATE categories SET name = ?, slug = ?, sort_order = ? WHERE id = ?");
    $stmt->execute([$name, $slug, $sortOrder, $id]);

    jsonResponse(['success' => true]);
}

// DELETE - Remove category
if ($method === 'DELETE') {
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonResponse(['error' => 'Category ID required'], 400);

    $stmt = $db->prepare("SELECT * FROM categories WHERE id = ?");
    $stmt->execute([$id]);
    $category = $stmt->fetch();
    if (!$category) jsonResponse(['error' => 'Category not found'], 404);

    // Check if products use this category
    $stmt = $db->prepare("SELECT COUNT(*) FROM products WHERE category = ?");
    $stmt->execute([$category['slug']]);
    $count = (int)$stmt->fetchColumn();
    if ($count > 0) {
        jsonResponse(['error' => "Cannot delete: $count product(s) use this category"], 400);
    }

    $db->prepare("DELETE FROM categories WHERE id = ?")->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
