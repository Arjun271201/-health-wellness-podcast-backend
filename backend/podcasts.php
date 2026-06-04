<?php
// Allow CORS for React frontend
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$input  = json_decode(file_get_contents('php://input'), true);
$id     = isset($_GET['id']) ? (int)$_GET['id'] : null;

// ─── Validation Helpers ──────────────────────────────────────────
function validatePodcast($data) {
    $errors = [];

    // Title: required, 3–255 chars, no special chars except spaces & hyphens
    if (empty($data['title'])) {
        $errors[] = 'Podcast title is required.';
    } elseif (!preg_match('/^[a-zA-Z0-9\s\-&\'\.]{3,255}$/', $data['title'])) {
        $errors[] = 'Title must be 3–255 characters (letters, numbers, spaces, hyphens allowed).';
    }

    // Description: required, min 10 chars
    if (empty($data['description'])) {
        $errors[] = 'Podcast description is required.';
    } elseif (strlen(trim($data['description'])) < 10) {
        $errors[] = 'Description must be at least 10 characters.';
    }

    // Thumbnail URL or local image data URL: optional, but if provided must be valid
    if (!empty($data['thumbnail']) && !preg_match('/^(https?:\/\/|data:image\/[a-zA-Z0-9.+-]+;base64,)/', $data['thumbnail'])) {
        $errors[] = 'Thumbnail must be a valid URL (http/https) or a local image file.';
    }

    // File URL or local audio data URL: optional, but if provided must be valid
    if (!empty($data['file_url']) && !preg_match('/^(https?:\/\/|data:audio\/[a-zA-Z0-9.+-]+;base64,)/', $data['file_url'])) {
        $errors[] = 'File URL must be a valid URL (http/https) or a local audio file.';
    }

    // Category: optional, letters & spaces only
    if (!empty($data['category']) && !preg_match('/^[a-zA-Z\s\'\-]{2,100}$/', $data['category'])) {
        $errors[] = 'Category must contain only letters and spaces (2–100 chars).';
    }

    return $errors;
}

// ─── Route Handler ───────────────────────────────────────────────
switch ($method) {

    // GET: fetch all or single podcast
    case 'GET':
        $conn = getConnection();
        if ($id) {
            $stmt = $conn->prepare('SELECT * FROM podcasts WHERE id = ?');
            $stmt->bind_param('i', $id);
            $stmt->execute();
            $result = $stmt->get_result()->fetch_assoc();
            echo json_encode($result ?: ['success' => false, 'message' => 'Podcast not found']);
        } else {
            $result  = $conn->query('SELECT * FROM podcasts ORDER BY created_at DESC');
            $podcasts = [];
            while ($row = $result->fetch_assoc()) {
                $podcasts[] = $row;
            }
            echo json_encode(['success' => true, 'data' => $podcasts, 'total' => count($podcasts)]);
        }
        $conn->close();
        break;

    // POST: add new podcast
    case 'POST':
        $errors = validatePodcast($input);
        if (!empty($errors)) {
            echo json_encode(['success' => false, 'errors' => $errors]);
            break;
        }
        $conn  = getConnection();
        $title       = trim($input['title']);
        $description = trim($input['description']);
        $thumbnail   = trim($input['thumbnail'] ?? '');
        $file_url    = trim($input['file_url']  ?? '');
        $category    = trim($input['category']  ?? 'General');
        $date_added  = date('Y-m-d');

        $stmt = $conn->prepare(
            'INSERT INTO podcasts (title, description, thumbnail, file_url, category, date_added)
             VALUES (?, ?, ?, ?, ?, ?)'
        );
        $stmt->bind_param('ssssss', $title, $description, $thumbnail, $file_url, $category, $date_added);

        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Podcast added successfully!', 'id' => $conn->insert_id]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to add podcast.']);
        }
        $conn->close();
        break;

    // PUT: update existing podcast
    case 'PUT':
        if (!$id) {
            echo json_encode(['success' => false, 'message' => 'Podcast ID required.']);
            break;
        }
        $errors = validatePodcast($input);
        if (!empty($errors)) {
            echo json_encode(['success' => false, 'errors' => $errors]);
            break;
        }
        $conn        = getConnection();
        $title       = trim($input['title']);
        $description = trim($input['description']);
        $thumbnail   = trim($input['thumbnail'] ?? '');
        $file_url    = trim($input['file_url']  ?? '');
        $category    = trim($input['category']  ?? 'General');

        $stmt = $conn->prepare(
            'UPDATE podcasts SET title=?, description=?, thumbnail=?, file_url=?, category=? WHERE id=?'
        );
        $stmt->bind_param('sssssi', $title, $description, $thumbnail, $file_url, $category, $id);

        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['success' => true, 'message' => 'Podcast updated successfully!']);
        } else {
            echo json_encode(['success' => false, 'message' => 'No changes made or podcast not found.']);
        }
        $conn->close();
        break;

    // DELETE: remove a podcast
    case 'DELETE':
        if (!$id) {
            echo json_encode(['success' => false, 'message' => 'Podcast ID required.']);
            break;
        }
        $conn = getConnection();
        $stmt = $conn->prepare('DELETE FROM podcasts WHERE id = ?');
        $stmt->bind_param('i', $id);

        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['success' => true, 'message' => 'Podcast deleted successfully!']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Podcast not found.']);
        }
        $conn->close();
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
}
?>
