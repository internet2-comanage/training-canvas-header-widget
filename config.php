<?php
header('Content-Type: application/javascript');

// Define mappings for topic and param2
$topicValues = array(
    '1install' => '1. Installing COmanage Using Docker Images',
    '2people' => '2. Modeling People in COmanage',
    // Add more mappings as needed for topic
);

$param2Values = array(
    'someOtherValueToReplace' => 'newValueA',
    'yetAnotherValueToReplace' => 'newValueB',
    // Add more mappings as needed for param2
);

// Convert PHP arrays to JavaScript objects
echo 'var topicConfig = ' . json_encode($topicValues) . ';';
echo 'var param2Config = ' . json_encode($param2Values) . ';';
?>