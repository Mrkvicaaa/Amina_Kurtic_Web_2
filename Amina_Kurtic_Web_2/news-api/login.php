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
  echo json_encode(['message' => 'Greška sa bazom']);
  exit;
}

$inputJSON = file_get_contents("php://input");
$data = json_decode($inputJSON, true);

$korisnickoIme = $data['korisnickoIme'] ?? '';
$sifra = $data['sifra'] ?? '';

if (!$korisnickoIme || !$sifra) {
  http_response_code(400);
  echo json_encode(['message' => 'Nedostaju podaci']);
  exit;
}

$stmt = $conn->prepare("SELECT id, sifra, role, status, created_at FROM users WHERE korisnicko_ime = ?");
$stmt->bind_param("s", $korisnickoIme);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  http_response_code(401);
  echo json_encode(['message' => 'Neispravno korisničko ime ili šifra']);
  exit;
}

$user = $result->fetch_assoc();

if (!password_verify($sifra, $user['sifra'])) {
  http_response_code(401);
  echo json_encode(['message' => 'Neispravno korisničko ime ili šifra']);
  exit;
}

if ($user['status'] !== 'approved') {
  http_response_code(403);
  echo json_encode(['message' => 'Vaš nalog još nije odobren.']);
  exit;
}

echo json_encode([
  'message' => 'Uspješno prijavljeni',
  'userId' => $user['id'],
  'role' => $user['role'],
  'status' => $user['status'],
  'created_at' => $user['created_at']
]);


$stmt->close();
$conn->close();
?>
