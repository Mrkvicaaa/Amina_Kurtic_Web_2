<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$host = 'localhost';
$db = 'news_portal';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
  die(json_encode(['error' => 'Greška sa bazom: ' . $conn->connect_error]));
}

$sql = "SELECT id, naslov, opis AS kratak_opis, datum, slika FROM news ORDER BY id DESC";
$result = $conn->query($sql);

if (!$result) {
  die(json_encode(['error' => 'SQL greška: ' . $conn->error]));
}

$news = [];
while ($row = $result->fetch_assoc()) {
  $news[] = $row;
}

echo json_encode($news);
$conn->close();
?>
