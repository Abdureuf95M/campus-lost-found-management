<?php
require 'config.php';
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $u = user();
    $sql = 'SELECT c.*, i.name AS item_name, i.location FROM claims c JOIN items i ON i.id = c.item_id';
    if (($_GET['scope'] ?? '') === 'admin') { admin(); send(query("$sql ORDER BY c.id DESC")->fetchAll()); }
    send(query("$sql WHERE c.user_id = ? ORDER BY c.id DESC", [$u['id']])->fetchAll());
}
$d = input();
if (($_GET['action'] ?? '') === 'review') {
    admin();
    if (!in_array($d['status'] ?? '', ['APPROVED','REJECTED'], true)) send(['error' => 'Invalid status'], 422);
    $db->beginTransaction();
    $c = query("SELECT * FROM claims WHERE id = ? AND status = 'PENDING' FOR UPDATE", [(int)($d['id'] ?? 0)])->fetch();
    if (!$c) send(['error' => 'No pending claim found'], 404);
    if ($d['status'] === 'APPROVED') {
        // Lock the item so only one claim can win
        $item = query("SELECT status FROM items WHERE id = ? FOR UPDATE", [$c['item_id']])->fetch();
        if ($item['status'] !== 'APPROVED') send(['error' => 'Item is no longer available'], 409);
        query("UPDATE items SET status = 'CLOSED' WHERE id = ?", [$c['item_id']]);
    }
    query('UPDATE claims SET status = ?, admin_notes = ? WHERE id = ?', [$d['status'], substr((string)($d['notes'] ?? ''), 0, 2000), $c['id']]);
    $db->commit();
    send(['ok' => true]);
}
$u = user();
$item = query("SELECT id, user_id FROM items WHERE id = ? AND report_type = 'found' AND status = 'APPROVED'", [(int)($d['item_id'] ?? 0)])->fetch();
if (!$item || $item['user_id'] == $u['id']) send(['error' => 'This item cannot be claimed'], 422);
if (query('SELECT 1 FROM claims WHERE item_id = ? AND user_id = ?', [$item['id'], $u['id']])->fetch()) send(['error' => 'You already claimed this item'], 409);
query('INSERT INTO claims (item_id, user_id, proof) VALUES (?,?,?)', [$item['id'], $u['id'], field($d, 'proof')]);
send(['ok' => true], 201);
