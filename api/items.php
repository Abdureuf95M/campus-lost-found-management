<?php
require 'config.php';
// private_details is only ever returned to admins
$public = 'id, report_type, name, category, location, event_date, public_summary, status';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $scope = $_GET['scope'] ?? 'public';
    if ($scope === 'admin') { admin(); send(query('SELECT * FROM items ORDER BY id DESC')->fetchAll()); }
    if ($scope === 'mine') send(query("SELECT $public FROM items WHERE user_id = ? ORDER BY id DESC", [user()['id']])->fetchAll());
    send(query("SELECT $public FROM items WHERE status = 'APPROVED' ORDER BY id DESC")->fetchAll());
}
$d = input();
if (($_GET['action'] ?? '') === 'status') {
    admin();
    if (!in_array($d['status'] ?? '', ['PENDING','APPROVED','REJECTED','RETURNED','CLOSED'], true)) send(['error' => 'Invalid status'], 422);
    query('UPDATE items SET status = ? WHERE id = ?', [$d['status'], (int)($d['id'] ?? 0)]);
    send(['ok' => true]);
}
$u = user();
if (!in_array($d['report_type'] ?? '', ['lost','found'], true)) send(['error' => 'Invalid report type'], 422);
if (!in_array($d['category'] ?? '', ['electronics','id-cards','bags','wallets','books','other'], true)) send(['error' => 'Invalid category'], 422);
$date = field($d, 'event_date', 10);
$parsed = DateTime::createFromFormat('Y-m-d', $date);
if (!$parsed || $parsed->format('Y-m-d') !== $date || $date > date('Y-m-d')) send(['error' => 'Invalid date'], 422);
query('INSERT INTO items (user_id, report_type, name, category, location, event_date, public_summary, private_details) VALUES (?,?,?,?,?,?,?,?)',
    [$u['id'], $d['report_type'], field($d, 'name', 150), $d['category'], field($d, 'location', 200), $date,
     field($d, 'public_summary'), substr(trim((string)($d['private_details'] ?? '')), 0, 2000)]);
send(['id' => $db->lastInsertId()], 201);
