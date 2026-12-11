<?php
/**
 * ZBUS live relay (api.php)
 * ------------------------------------------------------------
 * - One tiny file, no database. Positions are stored in live_buses.json
 *   (same folder, created automatically on the first POST).
 * - GET  : returns all live buses + serverTime (ms).
 * - POST : driver.html sends its position (needs the correct PIN).
 *
 * IMPORTANT: change DRIVER_PIN below before going public.
 * The folder must be writable by PHP so live_buses.json can be created.
 */

define('DRIVER_PIN', '1234');                     // <-- change this
define('DATA_FILE', __DIR__ . '/live_buses.json');
define('KEEP_MS', 24 * 3600 * 1000);              // forget buses silent for > 24h

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Max-Age: 86400');
header('Cache-Control: no-store, no-cache, must-revalidate');

function now_ms() {
    return (int) round(microtime(true) * 1000);
}

function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

// Reads the "buses" map from an already opened (and locked) file handle.
function read_buses($fh) {
    rewind($fh);
    $raw = stream_get_contents($fh);
    $d = json_decode($raw === false ? '' : $raw, true);
    if (is_array($d) && isset($d['buses']) && is_array($d['buses'])) {
        return $d['buses'];
    }
    return [];
}

function num_or_null($v, $min, $max) {
    if (!is_numeric($v)) return null;
    $n = (float) $v;
    if (!is_finite($n)) return null;
    return round(max($min, min($max, $n)), 1);
}

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';

// ---------- CORS preflight ----------
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ---------- GET: list live buses ----------
if ($method === 'GET') {
    $buses = [];
    if (is_file(DATA_FILE)) {
        $fh = @fopen(DATA_FILE, 'r');
        if ($fh) {
            flock($fh, LOCK_SH);
            $buses = read_buses($fh);
            flock($fh, LOCK_UN);
            fclose($fh);
        }
    }
    respond(200, [
        'ok'         => true,
        'serverTime' => now_ms(),
        'buses'      => (object) $buses
    ]);
}

// ---------- POST: driver update ----------
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $in = json_decode($raw === false ? '' : $raw, true);
    if (!is_array($in)) {
        respond(400, ['ok' => false, 'error' => 'bad_json']);
    }

    // PIN check (kept on the server only)
    $pin = isset($in['pin']) ? (string) $in['pin'] : '';
    if (!hash_equals((string) DRIVER_PIN, $pin)) {
        usleep(500000); // slow down PIN guessing
        respond(403, ['ok' => false, 'error' => 'wrong_pin']);
    }

    // busId must be an integer > 0
    $bid = isset($in['busId']) ? $in['busId'] : null;
    $bidOk = is_int($bid) || (is_string($bid) && ctype_digit($bid));
    if (!$bidOk || (int) $bid <= 0) {
        respond(400, ['ok' => false, 'error' => 'bad_bus_id']);
    }
    $busId = (int) $bid;

    $stop = (isset($in['stop']) && $in['stop'] === true);

    $record = null;
    if (!$stop) {
        $lat = isset($in['lat']) ? $in['lat'] : null;
        $lng = isset($in['lng']) ? $in['lng'] : null;
        if (!is_numeric($lat) || !is_numeric($lng)) {
            respond(400, ['ok' => false, 'error' => 'bad_position']);
        }
        $lat = (float) $lat;
        $lng = (float) $lng;
        if (!is_finite($lat) || !is_finite($lng) || $lat < -90 || $lat > 90 || $lng < -180 || $lng > 180) {
            respond(400, ['ok' => false, 'error' => 'bad_position']);
        }

        $mode = (isset($in['mode']) && in_array($in['mode'], ['to', 'from'], true)) ? $in['mode'] : 'to';
        $occ  = (isset($in['occupancy']) && in_array($in['occupancy'], ['available', 'nearly', 'full'], true)) ? $in['occupancy'] : 'available';
        $stat = (isset($in['status']) && in_array($in['status'], ['active', 'delayed', 'inactive'], true)) ? $in['status'] : 'active';

        $record = [
            'busId'     => $busId,
            'lat'       => $lat,
            'lng'       => $lng,
            'accuracy'  => num_or_null(isset($in['accuracy']) ? $in['accuracy'] : null, 0, 100000),
            'speed'     => num_or_null(isset($in['speed']) ? $in['speed'] : null, 0, 200),
            'mode'      => $mode,
            'occupancy' => $occ,
            'status'    => $stat,
            'updatedAt' => now_ms()
        ];
    }

    $fh = @fopen(DATA_FILE, 'c+');
    if (!$fh) {
        respond(500, ['ok' => false, 'error' => 'storage_unavailable']);
    }
    flock($fh, LOCK_EX);

    $buses = read_buses($fh);
    $now = now_ms();

    // Drop broken or very old records so the file stays tiny
    foreach ($buses as $k => $b) {
        if (!is_array($b) || !isset($b['updatedAt']) || ($now - $b['updatedAt']) > KEEP_MS) {
            unset($buses[$k]);
        }
    }

    if ($stop) {
        unset($buses[$busId]);
    } else {
        $buses[$busId] = $record;
    }

    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode(['buses' => (object) $buses], JSON_UNESCAPED_UNICODE));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);

    respond(200, ['ok' => true, 'serverTime' => $now]);
}

respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
