<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Access-Control-Allow-Headers: *');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

$input = json_decode(file_get_contents("php://input"), true);
$userId = $input['user_id'] ?? '';

if (!$userId) {
  http_response_code(400);
  echo json_encode(['message' => 'Nedostaje user_id.']);
  exit;
}

$conn = new mysqli('localhost', 'root', '', 'news_portal');
if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(['message' => 'Greška sa bazom.']);
  exit;
}

// uzmi novu sifru iz password_requests
$stmt = $conn->prepare("SELECT nova_sifra FROM password_requests WHERE user_id = ?");
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();
$stmt->close();

if (!$row) {
  http_response_code(400);
  echo json_encode(['message' => 'Zahtjev za promjenu nije pronađen.']);
  exit;
}

$novaSifra = $row['nova_sifra'];

// promijeni sifru u users i resetuj change_password na 'no'
$stmt = $conn->prepare("UPDATE users SET sifra = ?, change_password = 'no' WHERE id = ?");
$stmt->bind_param("si", $novaSifra, $userId);
$stmt->execute();
$stmt->close();

// obriši zahtjev iz password_requests
$stmt = $conn->prepare("DELETE FROM password_requests WHERE user_id = ?");
$stmt->bind_param("i", $userId);
$stmt->execute();
$stmt->close();

echo json_encode(['message' => 'Šifra uspješno promijenjena i status resetovan.']);
$conn->close();
?>

