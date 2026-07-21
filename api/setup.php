<?php
// ===== Lizelle Store - Database Setup =====
// Run this ONCE to create the database table and set the admin password.
// DELETE THIS FILE after setup is complete!

require_once __DIR__ . '/config.php';

$db = getDB();

// Create products table
$db->exec("
    CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        category VARCHAR(50) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        badge VARCHAR(20) DEFAULT '',
        stock INT DEFAULT 0,
        img VARCHAR(500) DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

// Check if products table is empty, seed with default data
$count = $db->query("SELECT COUNT(*) FROM products")->fetchColumn();

if ($count == 0) {
    $products = [
        ['Golden Serpent Chain', 'necklaces', 4500, 'Bestseller', 25, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop'],
        ['Pearl Drop Pendant', 'necklaces', 3500, '', 30, 'https://images.unsplash.com/photo-1515562141589-67f0d569b6fc?w=400&h=500&fit=crop'],
        ['Layered Bar Necklace', 'necklaces', 2800, 'New', 20, 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop'],
        ['Onyx Statement Collar', 'necklaces', 6500, '', 15, 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&h=500&fit=crop'],
        ['Crystal Hoop Earrings', 'earrings', 2200, 'Bestseller', 40, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop'],
        ['Gold Stud Set', 'earrings', 1800, '', 35, 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&h=500&fit=crop'],
        ['Dangle Pearl Drops', 'earrings', 2900, 'New', 18, 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=500&fit=crop'],
        ['Minimalist Cuff Earrings', 'earrings', 1500, '', 50, 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&h=500&fit=crop'],
        ['Gold Chain Bracelet', 'bracelets', 3200, '', 22, 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop'],
        ['Bangle Stack Set', 'bracelets', 3900, 'Bestseller', 28, 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=500&fit=crop'],
        ['Charm Link Bracelet', 'bracelets', 2500, '', 33, 'https://images.unsplash.com/photo-1602752250015-52934bc45613?w=400&h=500&fit=crop'],
        ['Tennis Bracelet', 'bracelets', 5200, 'New', 10, 'https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=400&h=500&fit=crop'],
        ['Signet Ring', 'rings', 2800, '', 20, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop'],
        ['Stacking Ring Set', 'rings', 2100, 'Bestseller', 45, 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=500&fit=crop'],
        ['Bold Dome Ring', 'rings', 2600, '', 16, 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=400&h=500&fit=crop'],
        ['Twisted Band Ring', 'rings', 1700, 'New', 38, 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=400&h=500&fit=crop'],
        ['Rainbow Charm Bracelet', 'kids', 999, 'Kids', 60, 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=400&h=500&fit=crop'],
        ['Butterfly Stud Earrings', 'kids', 799, 'Kids', 55, 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=500&fit=crop'],
        ['Star Pendant Necklace', 'kids', 1200, 'Kids', 42, 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=500&fit=crop'],
        ['Heart Locket', 'kids', 1350, 'Kids', 30, 'https://images.unsplash.com/photo-1576022162028-1f4f3b9e47c1?w=400&h=500&fit=crop'],
        ['Daisy Chain Anklet', 'kids', 750, 'Kids', 48, 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&h=500&fit=crop'],
        ['Unicorn Ring', 'kids', 650, 'Kids', 70, 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=400&h=500&fit=crop'],
        ['Beaded Friendship Set', 'kids', 1100, 'Kids', 35, 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop&q=80'],
        ['Mini Crown Tiara', 'kids', 1500, 'Kids', 25, 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=500&fit=crop'],
    ];

    $stmt = $db->prepare("INSERT INTO products (name, category, price, badge, stock, img) VALUES (?, ?, ?, ?, ?, ?)");
    foreach ($products as $p) {
        $stmt->execute($p);
    }
    echo "<p style='color:green'>Seeded " . count($products) . " products.</p>";
} else {
    echo "<p>Products table already has $count items. Skipping seed.</p>";
}

// Create orders table
$db->exec("
    CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(20) NOT NULL UNIQUE,
        customer_name VARCHAR(100) NOT NULL,
        customer_email VARCHAR(100) DEFAULT '',
        customer_phone VARCHAR(50) NOT NULL,
        address TEXT NOT NULL,
        city VARCHAR(100) NOT NULL,
        country VARCHAR(50) DEFAULT 'Pakistan',
        items JSON NOT NULL,
        subtotal DECIMAL(10,2) NOT NULL,
        shipping DECIMAL(10,2) NOT NULL,
        total DECIMAL(10,2) NOT NULL,
        payment_method VARCHAR(20) DEFAULT 'COD',
        status ENUM('pending','confirmed','shipped','delivered','cancelled') DEFAULT 'pending',
        notes TEXT DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");
echo '<p style=\"color:green\">Orders table ready.</p>';

// Create categories table
$db->exec("
    CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        slug VARCHAR(50) NOT NULL UNIQUE,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

// Seed default categories if empty
$catCount = $db->query("SELECT COUNT(*) FROM categories")->fetchColumn();
if ($catCount == 0) {
    $cats = [
        ['Necklaces', 'necklaces', 1],
        ['Earrings', 'earrings', 2],
        ['Bracelets', 'bracelets', 3],
        ['Rings', 'rings', 4],
        ['Kids', 'kids', 5],
    ];
    $stmt = $db->prepare("INSERT INTO categories (name, slug, sort_order) VALUES (?, ?, ?)");
    foreach ($cats as $c) {
        $stmt->execute($c);
    }
    echo "<p style='color:green'>Seeded default categories.</p>";
}

// Create settings table
$db->exec("
    CREATE TABLE IF NOT EXISTS settings (
        setting_key VARCHAR(50) PRIMARY KEY,
        setting_value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

// Seed default settings if empty
$settingsCount = $db->query("SELECT COUNT(*) FROM settings")->fetchColumn();
if ($settingsCount == 0) {
    $defaults = [
        ['email', 'business@lizelle.store'],
        ['phone', '+92-323-9380730'],
        ['whatsapp', '923239380730'],
        ['address', 'Islamabad, Pakistan'],
        ['hours', "Monday - Friday: 9AM - 6PM\nSaturday: 10AM - 4PM\nSunday: Closed"],
        ['facebook_url', ''],
        ['instagram_url', ''],
    ];
    $stmt = $db->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)");
    foreach ($defaults as $s) {
        $stmt->execute($s);
    }
    echo "<p style='color:green'>Seeded default settings.</p>";
}

// Create users table
$db->exec("
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        email VARCHAR(100) DEFAULT '',
        role ENUM('admin', 'editor') DEFAULT 'editor',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

// Seed default admin user if users table is empty
$userCount = $db->query("SELECT COUNT(*) FROM users")->fetchColumn();
$defaultPassword = 'LizGlam2026!';
$defaultHash = password_hash($defaultPassword, PASSWORD_BCRYPT, ['cost' => 12]);

if ($userCount == 0) {
    $stmt = $db->prepare("INSERT INTO users (username, password_hash, email, role) VALUES (?, ?, ?, 'admin')");
    $stmt->execute(['admin', $defaultHash, '']);
    $seededAdmin = true;
} else {
    $seededAdmin = false;
}
?>
<!DOCTYPE html>
<html>
<head><title>Lizelle Store - Setup</title>
<style>
    body { font-family: sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; background: #111; color: #eee; }
    h1 { color: #D4AF37; }
    code { background: #222; padding: 4px 8px; border-radius: 4px; color: #D4AF37; word-break: break-all; }
    .box { background: #1a1d21; border: 1px solid #333; border-radius: 8px; padding: 20px; margin: 20px 0; }
    .warning { color: #e74c3c; font-weight: bold; }
    .success { color: #27ae60; }
</style>
</head>
<body>
<h1>Lizelle Store Setup</h1>
<div class="box">
    <p class="success">Database tables created successfully!</p>
    <p>Products: <?= $count == 0 ? 'Seeded with 24 items' : "$count items already exist" ?></p>
    <?php if ($seededAdmin): ?>
    <p class="success">Default admin user created:</p>
    <p>Username: <code>admin</code></p>
    <p>Password: <code><?= $defaultPassword ?></code></p>
    <p>Change the password from the admin dashboard after first login!</p>
    <?php else: ?>
    <p>Users table already has <?= $userCount ?> user(s). Skipping seed.</p>
    <?php endif; ?>
</div>
<p class="warning">DELETE THIS FILE (setup.php) AFTER SETUP IS COMPLETE!</p>
</body>
</html>
