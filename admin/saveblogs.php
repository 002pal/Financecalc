<!--  =============== ID-GEM : 10-12-27  ===============  -->
<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$ADMIN_PASSCODE = 'admin1234'; // Must match ADMIN_PASSCODE in admin/index.html

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload) || ($payload['passcode'] ?? '') !== $ADMIN_PASSCODE) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Unauthorized']);
    exit;
}

$blogs = $payload['blogs'] ?? null;
if (!is_array($blogs)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid blogs payload']);
    exit;
}

$dataDir = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

$targetFile = $dataDir . '/blogs.json';
$encoded = json_encode($blogs, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if ($encoded === false || file_put_contents($targetFile, $encoded, LOCK_EX) === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Failed to write blogs.json']);
    exit;
}

echo json_encode(['ok' => true, 'count' => count($blogs)]);
// <!--  =============== ID-GEM : 10-12-27  ===============  -->

// <!--  =============== ID-GEM : 13-12-31  ===============  -->
<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$ADMIN_PASSCODE = 'admin1234'; // Must match ADMIN_PASSCODE in admin/index.html

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload) || ($payload['passcode'] ?? '') !== $ADMIN_PASSCODE) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Unauthorized']);
    exit;
}

$bankRates = $payload['bankRates'] ?? null;
if (!is_array($bankRates)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid bankRates payload']);
    exit;
}

$dataDir = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

$targetFile = $dataDir . '/bank-rates.json';
$encoded = json_encode($bankRates, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if ($encoded === false || file_put_contents($targetFile, $encoded, LOCK_EX) === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Failed to write bank-rates.json']);
    exit;
}

echo json_encode(['ok' => true, 'banks' => count($bankRates)]);
