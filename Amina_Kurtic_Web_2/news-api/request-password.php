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
$staraSifra = $input['stara_sifra'] ?? '';
$novaSifra = $input['nova_sifra'] ?? '';

$conn = new mysqli('localhost', 'root', '', 'news_portal');
if ($conn->connect_error) {
  http_response_code(500);
  exit;
}

// provjeri staru sifru
$stmt = $conn->prepare("SELECT sifra FROM users WHERE id = ?");
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user || !password_verify($staraSifra, $user['sifra'])) {
  http_response_code(400);
  echo json_encode(['message' => 'Stara šifra nije tačna.']);
  exit;
}

// dodaj u password_requests
$novaHash = password_hash($novaSifra, PASSWORD_DEFAULT);
$stmt = $conn->prepare("INSERT INTO password_requests (user_id, nova_sifra, status) VALUES (?, ?, 'requested')");
$stmt->bind_param("is", $userId, $novaHash);
$stmt->execute();

echo json_encode(['message' => 'Zahtjev poslan.']);
?>

