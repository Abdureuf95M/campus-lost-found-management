<?php
require 'config.php';
$action = $_GET['action'] ?? '';
if ($action === 'me') send(user());
if ($action === 'users') { admin(); send(query('SELECT full_name, email, phone, account_type, role FROM users ORDER BY id')->fetchAll()); }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') send(['error' => 'POST required'], 405);
$d = input();

if ($action === 'register') {
    $email = strtolower(field($d, 'email', 150));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) send(['error' => 'Invalid email'], 422);
    $pass = field($d, 'password', 72);
    if (strlen($pass) < 8) send(['error' => 'Password must be at least 8 characters'], 422);
    if (!in_array($d['account_type'] ?? '', ['student', 'staff'], true)) send(['error' => 'Invalid account type'], 422);
    if (query('SELECT 1 FROM users WHERE email = ?', [$email])->fetch()) send(['error' => 'Email already registered'], 409);
    query('INSERT INTO users (full_name, email, phone, account_type, password_hash) VALUES (?,?,?,?,?)',
        [field($d, 'full_name', 100), $email, field($d, 'phone', 20), $d['account_type'], password_hash($pass, PASSWORD_DEFAULT)]);
    send(['ok' => true], 201);
}
if ($action === 'login') {
    $u = query('SELECT * FROM users WHERE email = ?', [strtolower(field($d, 'email', 150))])->fetch();
    if (!$u || !password_verify(field($d, 'password', 72), $u['password_hash'])) send(['error' => 'Wrong email or password'], 401);
    session_regenerate_id(true);
    $_SESSION['uid'] = $u['id'];
    send(['role' => $u['role']]);
}
if ($action === 'logout') { $_SESSION = []; session_destroy(); send(['ok' => true]); }
send(['error' => 'Unknown action'], 404);
