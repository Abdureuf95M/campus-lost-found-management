<?php
require 'config.php';
header('Content-Type: application/javascript');
$types = ['electronics'=>['Electronics','electronics'], 'id-cards'=>['Identification Cards','id-card'], 'bags'=>['Bags','bag'],
  'wallets'=>['Wallets','wallet'], 'books'=>['Books','book'], 'other'=>['Other Belongings','keys']];
$out = [];
foreach (query("SELECT * FROM items WHERE status='APPROVED' AND report_type='found' ORDER BY id DESC") as $r) {
  [$label, $img] = $types[$r['category']];
  $out[] = ['id'=>(string)$r['id'], 'name'=>$r['name'], 'category'=>$r['category'], 'categoryLabel'=>$label,
    'location'=>$r['location'], 'campus'=>trim(explode('—', $r['location'])[0]), 'publicDescription'=>$r['public_summary'],
    'dateFound'=>$r['event_date'], 'image'=>"assets/images/items/$img.svg", 'imageAlt'=>$label, 'handoverOffice'=>'Campus Lost & Found desk'];
}
echo 'window.AMUSampleData = ' . json_encode(['foundItems'=>$out], JSON_HEX_TAG) . ';';
