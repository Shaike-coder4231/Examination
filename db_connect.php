<?php
// Включаем отображение ошибок для отладки
error_reporting(E_ALL);
ini_set('display_errors', 1);

$servername = "localhost";
$username = "student4_dbuser";
$password = "P@ssw0rd_4";
$dbname = "student4_database";

// Создание подключения
$conn = new mysqli($servername, $username, $password, $dbname);

// Проверка подключения
if ($conn->connect_error) {
    die(json_encode([
        'success' => false,
        'message' => 'Ошибка подключения к БД: ' . $conn->connect_error
    ]));
}

// Установка кодировки
$conn->set_charset("utf8mb4");

// Для отладки - можно закомментировать после проверки
// echo "Подключение успешно!";
?>