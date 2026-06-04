<?php
// Database Configuration
define('DB_HOST',     'localhost');
define('DB_USER',     'root');        // Change to your MySQL username
define('DB_PASSWORD', '');            // Change to your MySQL password
define('DB_NAME',     'hw_podcast_db');
define('DB_PORT',     3306);

function getConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT);
    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
        exit();
    }
    $conn->set_charset('utf8mb4');
    return $conn;
}
?>
