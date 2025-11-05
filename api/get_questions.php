<?php
header("Content-Type: application/json; charset=UTF-8");
include "db.php";

$sql = "SELECT id, text, option_a, option_b, option_c, option_d FROM questions";
$result = $conn->query($sql);

$questions = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $questions[] = $row;
    }
}

echo json_encode($questions, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
