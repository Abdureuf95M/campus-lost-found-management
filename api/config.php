<?php
// XAMPP defaults. Change these on a real server.
$db = new PDO('mysql:host=localhost;dbname=amu_lostfound;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict']);
session_start();
date_default_timezone_set('Africa/Addis_Ababa');
header('Content-Type: application/json');

function send($data, $code = 200) { http_response_code($code); echo json_encode($data); exit; }
function input() {
    // Requiring JSON blocks plain cross-site form posts
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) send(['error' => 'JSON required'], 415);
    $d = json_decode(file_get_contents('php://input'), true);
    return is_array($d) ? $d : [];
}
function field($d, $k, $max = 2000) {
    $v = is_string($d[$k] ?? null) ? trim($d[$k]) : '';
    if ($v === '' || strlen($v) > $max) send(['error' => "Invalid $k"], 422);
    return $v;
}
function query($sql, $args = []) { global $db; $s = $db->prepare($sql); $s->execute($args); return $s; }
function user() {
    $u = query('SELECT id, full_name, email, role FROM users WHERE id = ?', [$_SESSION['uid'] ?? 0])->fetch();
    if (!$u) send(['error' => 'Please log in'], 401);
    return $u;
}
function admin() { $u = user(); if ($u['role'] !== 'admin') send(['error' => 'Admins only'], 403); return $u; }
