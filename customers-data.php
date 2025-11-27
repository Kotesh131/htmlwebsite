<?php 
include 'db.php';
$sql = "SELECT * FROM customers";
$result = mysqli_query($conn, $sql);
$customers = mysqli_fetch_all($result, MYSQLI_ASSOC);
mysqli_free_result($result);
mysqli_close($conn);

// Display as HTML table
if (!empty($customers)) {
    echo "<table border='1'><tr>";
    // Table headers
    foreach (array_keys($customers[0]) as $header) {
        echo "<th>" . htmlspecialchars($header) . "</th>";
    }
    echo "</tr>";
    // Table rows
    foreach ($customers as $row) {
        echo "<tr>";
        foreach ($row as $cell) {
            echo "<td>" . htmlspecialchars($cell) . "</td>";
        }
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "No customers found.";
}
?>