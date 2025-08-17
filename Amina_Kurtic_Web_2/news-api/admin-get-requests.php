<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$host = 'localhost';
$db = 'news_portal';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
  die(json_encode(['error' => 'Greška sa bazom']));
}

$pendingUsers = [];
$pendingChanges = [];

// pending accounts
$result = $conn->query("SELECT id, ime, prezime, korisnicko_ime, email FROM users WHERE status='pending'");
while ($row = $result->fetch_assoc()) {
  $pendingUsers[] = $row;
}

// change password requests
$result = $conn->query("SELECT id, korisnicko_ime, email FROM users WHERE change_password='requested'");
while ($row = $result->fetch_assoc()) {
  $pendingChanges[] = $row;
}

echo json_encode([
  'pendingUsers' => $pendingUsers,
  'passwordRequests' => $pendingChanges
]);

$conn->close();
?>
