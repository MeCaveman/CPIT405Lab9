<?php
header('Content-Type: application/json; charset=utf-8');

$students = [
    ['Name' => 'Mohammad', 'Total' => 4],
    ['Name' => 'Fahad', 'Total' => 3.5]
];

echo json_encode($students);
