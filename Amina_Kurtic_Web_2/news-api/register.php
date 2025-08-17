<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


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

// Parsiranje JSON inputa
$inputJSON = file_get_contents("php://input");
$data = json_decode($inputJSON, true);

if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['message' => 'Neispravan format podataka (JSON očekivan).']);
  exit;
}

// Validacija polja
$ime = $data['ime'] ?? '';
$prezime = $data['prezime'] ?? '';
$korisnickoIme = $data['korisnickoIme'] ?? '';
$email = $data['email'] ?? '';
$sifra = $data['sifra'] ?? '';

if (!$ime || !$prezime || !$korisnickoIme || !$email || !$sifra) {
  http_response_code(400);
  echo json_encode(['message' => 'Sva polja su obavezna.']);
  exit;
}

// Hashiranje i unos u bazu
$hash = password_hash($sifra, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO users (ime, prezime, korisnicko_ime, email, sifra, status, change_password, created_at)
VALUES (?, ?, ?, ?, ?, 'pending', 'no', NOW())");
$stmt->bind_param("sssss", $ime, $prezime, $korisnickoIme, $email, $hash);

if ($stmt->execute()) {
  echo json_encode(['message' => 'Registracija uspješna. Čeka odobrenje.']);
} else {
  http_response_code(400);
  echo json_encode(['message' => 'Korisničko ime ili email već postoji.']);
}

$stmt->close();
$conn->close();
?>
