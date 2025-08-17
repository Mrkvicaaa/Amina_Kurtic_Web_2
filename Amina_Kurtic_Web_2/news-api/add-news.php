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

$naslov = $_POST['naslov'] ?? '';
$opis = $_POST['opis'] ?? '';
$slikaPath = null;

if (!$naslov || !$opis) {
  http_response_code(400);
  echo json_encode(['message' => 'Sva polja su obavezna.']);
  exit;
}

// Upload slike ako postoji
if (isset($_FILES['slika']) && $_FILES['slika']['error'] === UPLOAD_ERR_OK) {
  $uploadDir = 'uploads/';
  if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
  $fileName = uniqid() . '-' . basename($_FILES['slika']['name']);
  $targetFile = $uploadDir . $fileName;
  if (move_uploaded_file($_FILES['slika']['tmp_name'], $targetFile)) {
    $slikaPath = $targetFile;
  }
}

$stmt = $conn->prepare("INSERT INTO news (naslov, opis, slika) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $naslov, $opis, $slikaPath);

if ($stmt->execute()) {
  echo json_encode(['message' => 'Vijest dodana.']);
} else {
  http_response_code(400);
  echo json_encode(['message' => 'Greška pri unosu vijesti.']);
}

$stmt->close();
$conn->close();
?>
