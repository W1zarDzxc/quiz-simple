<?php
header("Content-Type: application/json; charset=UTF-8");
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['answers'])) {
    foreach ($data['answers'] as $question_id => $answer) {
        $stmt = $conn->prepare("INSERT INTO answers (question_id, answer) VALUES (?, ?)");
        $stmt->bind_param("is", $question_id, $answer);
        $stmt->execute();
    }
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "no_data"]);
}

$conn->close();
?>
