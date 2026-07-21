<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');
requireAuth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

if (empty($_FILES['image'])) {
    jsonResponse(['error' => 'No file uploaded'], 400);
}

$file = $_FILES['image'];

// Validate file
if ($file['error'] !== UPLOAD_ERR_OK) {
    jsonResponse(['error' => 'Upload error'], 400);
}

if ($file['size'] > MAX_FILE_SIZE) {
    jsonResponse(['error' => 'File too large (max 5MB)'], 400);
}

// Check MIME type
$allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mimeType = $finfo->file($file['tmp_name']);

if (!in_array($mimeType, $allowed)) {
    jsonResponse(['error' => 'Invalid file type. Allowed: JPG, PNG, WebP, GIF'], 400);
}

// Check file extension
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$allowedExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
if (!in_array($ext, $allowedExt)) {
    jsonResponse(['error' => 'Invalid file extension'], 400);
}

// Create uploads directory
if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0755, true);
}

// Generate safe filename
$filename = 'product-' . time() . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
$destination = UPLOAD_DIR . $filename;

if (move_uploaded_file($file['tmp_name'], $destination)) {
    jsonResponse(['url' => UPLOAD_URL . $filename]);
} else {
    jsonResponse(['error' => 'Failed to save file'], 500);
}
