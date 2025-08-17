<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Access-Control-Allow-Headers: *');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

$host = 'localhost';
$db = 'news_portal';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(['message' => 'Database connection failed']);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$id = $data['id'] ?? '';
$sifra = $data['sifra'] ?? '';

$stmt = $conn->prepare("SELECT sifra FROM users WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
  if (password_verify($sifra, $row['sifra'])) {
    echo json_encode(['valid' => true]);
  } else {
    echo json_encode(['valid' => false]);
  }
} else {
  echo json_encode(['valid' => false]);
}

$stmt->close();
$conn->close();
?>
